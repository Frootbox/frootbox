/*
 * SPDX-License-Identifier: MIT
 */

import { expect, test, type Route } from '@playwright/test';
import { action, ready, signIn } from './admin';
import { axeBuilder } from './axe';

// The assistant in the backend (decision 0432). The installation of the
// tests has no provider: the screen gets the assistant added and the rounds
// of ai.chat are answered from here. The tools run on the server as always,
// as the person and on the channel "ai".

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

type Part = { type: string; [key: string]: unknown };
type Message = { role: string; parts: Part[] };

const call = (id: string, tool: string, name: string, input: object, isAction = false, confirm = false) => ({
    part: { type: 'call', id, name: tool, input },
    call: { id, tool, name, action: isAction, confirm, input },
});

test('answers, runs tools as the person, asks before publishing and undoes a change', async ({ page }) => {
    test.setTimeout(90_000);
    const title = `Assistent ${unique()}`;
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title, slug: `assistent-${unique()}`, content: { fields: {}, areas: { main: [] } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;

    // The screen as with a provider ready: the button of the assistant in the sidebar.
    await page.route(/\/cms\/pages(\/[0-9A-Z]{26})?$/, async (route: Route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace(
            '<div class="fb-sidebar__footer">',
            '<div class="fb-sidebar__footer"><fb-assistant queries="/cms/queries/"><button class="fb-nav__item fb-nav__item--small" type="button" aria-haspopup="dialog"><span>Assistant</span></button></fb-assistant>',
        );
        await route.fulfill({ response, body });
    });

    const update = call('c2', 'page_update', 'page.update', { id, translations: { de: { title: `${title} neu` } } }, true);
    const publish = call('c3', 'page_publish', 'page.publish', { ids: [id] }, true, true);
    const rounds: Message[][] = [];
    await page.route('**/cms/actions/ai.chat', async (route: Route) => {
        expect(route.request().headers()['frootbox-channel']).toBe('ai');
        const messages = (route.request().postDataJSON() as { messages: Message[] }).messages;
        rounds.push(messages);
        const reply = [
            () => {
                const search = call('c1', 'search_find', 'search.find', { q: title });

                return { message: { role: 'assistant', parts: [{ type: 'opaque', provider: 'acme/fake', data: { signature: 's1' } }, search.part] }, text: '', calls: [search.call], stop: 'tools' };
            },
            () => ({ message: { role: 'assistant', parts: [{ type: 'text', text: 'Ich ändere den Titel.' }, update.part, publish.part] }, text: 'Ich ändere den Titel.', calls: [update.call, publish.call], stop: 'tools' }),
            () => ({ message: { role: 'assistant', parts: [{ type: 'text', text: `Erledigt:\n\n- **Titel** geändert\n- nicht veröffentlicht\n\n[Zur Seite](/cms/pages/${id}) <script>alert(1)</script>` }] }, text: '', calls: [], stop: 'done' }),
        ][rounds.length - 1];
        await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: reply() }) });
    });

    await page.goto('/cms/pages');
    await ready(page, 'fb-assistant');
    await page.getByRole('button', { name: 'Assistant' }).click();
    const chat = page.getByRole('dialog', { name: 'Assistant' });
    await expect(chat).toBeVisible();
    await expect(chat.getByLabel('Your message')).toBeFocused();
    await page.keyboard.type('Ändere den Titel der neuen Seite.');
    await page.keyboard.press('Enter');

    // The search ran for real and the change too; publishing waits for the person.
    await expect(chat.getByText(`Searches for “${title}”`)).toBeVisible();
    await expect(chat.getByText('Runs page.update')).toBeVisible();
    const card = chat.getByRole('group', { name: 'Confirm: page.publish' });
    await expect(card).toBeVisible();
    expect(rounds).toHaveLength(2);
    const results = rounds[1][rounds[1].length - 1];
    expect(String(results.parts[0].content)).toContain(id);
    expect(results.parts[0]).toMatchObject({ type: 'result', call: 'c1', error: false });
    expect(rounds[1][1].parts[0]).toMatchObject({ type: 'opaque', provider: 'acme/fake' });
    const shown = async () => JSON.stringify(await page.evaluate(async (pageId) => (await (await fetch(`/cms/queries/page.show?id=${pageId}`, { headers: { Accept: 'application/json' } })).json()).data, id));
    expect(await shown()).toContain(`${title} neu`);

    const audit = await (await axeBuilder(page)).include('fb-assistant').analyze();
    expect(audit.violations.map((violation) => violation.id)).toEqual([]);

    await card.getByRole('button', { name: 'Decline' }).click();
    await expect(chat.getByText('(Declined)')).toBeVisible();
    expect(rounds).toHaveLength(3);
    const answered = rounds[2][rounds[2].length - 1].parts;
    expect(answered.map((part) => part.call)).toEqual(['c2', 'c3']);
    expect(answered[1]).toMatchObject({ error: true });
    expect(String(answered[1].content)).toContain('declined');

    // The answer as Markdown, without the script.
    const answer = chat.locator('.prose').last();
    await expect(answer.locator('strong')).toHaveText('Titel');
    await expect(answer.locator('li')).toHaveCount(2);
    await expect(answer.getByRole('link', { name: 'Zur Seite' })).toHaveAttribute('href', `/cms/pages/${id}`);
    await expect(answer).toContainText('<script>alert(1)</script>');

    // The change by the assistant stands in the log on the channel ai and can be undone.
    const log = await page.evaluate(async () => (await (await fetch('/cms/queries/action.log?action=page.update&channel=ai', { headers: { Accept: 'application/json' } })).json()).data);
    expect(JSON.stringify(log)).toContain(id);
    await chat.getByRole('button', { name: 'Undo' }).click();
    await expect(chat.getByText('(Undone)')).toBeVisible();
    expect(await shown()).not.toContain(`${title} neu`);

    // A link of the answer leads there and the chat goes on on that screen.
    await answer.getByRole('link', { name: 'Zur Seite' }).click();
    await expect(page).toHaveURL(`/cms/pages/${id}`);
    await expect(chat.getByText('Ändere den Titel der neuen Seite.')).toBeVisible();

    // Loaded again it stays closed, but keeps the conversation; "New conversation" empties it.
    await page.reload();
    await ready(page, 'fb-assistant');
    await expect(chat).toBeHidden();
    await page.getByRole('button', { name: 'Assistant' }).click();
    await expect(chat.getByText('Ändere den Titel der neuen Seite.')).toBeVisible();
    await chat.getByRole('button', { name: 'New conversation' }).click();
    await expect(chat.getByText('Ask how something works')).toBeVisible();
    await chat.getByRole('button', { name: 'Close' }).click();
    await expect(chat).toBeHidden();

    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});
