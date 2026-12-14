/*
 * SPDX-License-Identifier: MIT
 */

import { expect, test, type Page } from '@playwright/test';
import { action, signIn } from './admin';

// Fields edited on the website (decision 0122): headline, rich text and
// link save themselves into the draft, undo reverts the last change and
// guests see nothing until it is published. The page is unique, so
// retries find no leftovers.

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

/** Creates and publishes a page with a text and a call to action, and opens it in the mode. */
async function openPage(page: Page, slug: string, heading: string): Promise<string> {
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Rösterei', slug, content: {
            fields: { title: heading, intro: 'Klein und langsam.' },
            areas: { main: [
                { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Rösten', body: { type: 'doc', content: [
                    { type: 'paragraph', content: [{ type: 'text', text: 'Wir rösten langsam.' }] },
                ] } } },
                { block: 'frootbox/theme-base/CallToAction', fields: { title: 'Fragen?', link: { url: 'mailto:hallo@example.test', text: 'Schreib uns' } } },
            ] },
        } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    expect((await action(page, 'page.publish', { ids: [id] })).status).toBe(200);

    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);

    // The script of the mode is loaded once the fields are editable.
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');

    return id;
}

async function removePage(page: Page, id: string): Promise<void> {
    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.unpublish', { id })).status).toBe(200);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
}

/** Waits for the next saved field. */
function saved(page: Page) {
    return page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
}

test('edits fields on the website', async ({ page, request }) => {
    const slug = `roesterei-${unique()}`;
    // Short, so it stays on one line and End reaches its end.
    const heading = `Rösterei ${Math.floor(Math.random() * 1000)}`;
    const id = await openPage(page, slug, heading);
    const bar = page.locator('fb-editor-bar');

    // A headline: typed in place, Enter ends it, it saves itself.
    const title = page.locator('h1[data-fb-field="title"]');
    await title.click();
    await page.keyboard.press('End');
    let save = saved(page);
    await page.keyboard.type(' am Hafen');
    await page.keyboard.press('Enter');
    await save;
    await expect(title).toHaveText(`${heading} am Hafen`);
    await expect(bar.getByRole('status')).toHaveText('Gespeichert');
    await expect(bar.locator('.state .visually-hidden')).toHaveText('Status: Änderungen offen');
    expect(await (await request.get(`/${slug}`)).text()).not.toContain('am Hafen');

    // Shift+Enter breaks a headline by hand; the break stays after loading again.
    await title.click();
    // End would stop at the end of the first line the heading wraps into.
    await title.evaluate((element) => getSelection()?.collapse(element, element.childNodes.length));
    save = saved(page);
    await page.keyboard.press('Shift+Enter');
    await page.keyboard.type('seit 1999');
    await page.keyboard.press('Enter');
    await save;
    await page.reload();
    await expect(title.locator('br')).toHaveCount(1);
    expect(await title.innerText()).toBe(`${heading} am Hafen\nseit 1999`);

    // Escape takes back what is not saved yet.
    const intro = page.locator('[data-fb-field="intro"]');
    await intro.click();
    await page.keyboard.press('End');
    await page.keyboard.type(' Nein');
    await page.keyboard.press('Escape');
    await expect(intro).toHaveText('Klein und langsam.');

    // Rich text with the toolbar at the selection.
    const body = page.locator('[data-fb-field="body"]');
    await body.click();
    const toolbar = bar.getByRole('toolbar', { name: 'Formatierung' });
    await expect(toolbar).toBeVisible();
    // On a Mac, End scrolls the page; Cmd+Right goes to the end of the line.
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+ArrowRight' : 'End');
    await page.keyboard.press('Shift+ArrowLeft', { delay: 10 });
    for (let i = 0; i < 7; i++) {
        await page.keyboard.press('Shift+ArrowLeft');
    }
    save = saved(page);
    await toolbar.getByRole('button', { name: 'Fett' }).click();
    await save;
    await expect(body.locator('strong')).toHaveText('langsam.');

    await toolbar.getByRole('button', { name: 'Link', exact: true }).click();
    const dialog = bar.getByRole('dialog', { name: 'Link' });
    await dialog.getByLabel('Adresse oder Seite').fill('example.com');
    save = saved(page);
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await save;
    await expect(body.locator('a')).toHaveAttribute('href', 'https://example.com');

    // A link field with its dialog.
    const button = page.locator('.base-cta [data-fb-field="link"]');
    await button.click();
    await dialog.getByLabel('Text').fill('Mail an uns');
    save = saved(page);
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await save;
    await expect(button).toHaveText('Mail an uns');

    // Undo takes back the last change.
    await bar.getByRole('button', { name: 'Rückgängig' }).click();
    await expect(button).toHaveText('Schreib uns');
    await expect(body.locator('a')).toHaveAttribute('href', 'https://example.com');

    // Published, guests see it.
    await bar.getByRole('button', { name: 'Veröffentlichen' }).click();
    await expect(bar.getByRole('status')).toHaveText('Die Seite ist veröffentlicht.');
    const html = await (await request.get(`/${slug}`)).text();
    expect(html).toContain(`${heading} am Hafen`);
    expect(html).toContain('<strong>langsam.</strong>');
    expect(html).toContain('Schreib uns');
    expect(html).not.toContain('data-fb-');

    await removePage(page, id);
});

test('tells when someone else changed the field', async ({ page }) => {
    const slug = `konflikt-${unique()}`;
    const heading = `Konflikt ${Math.floor(Math.random() * 1000)}`;
    const id = await openPage(page, slug, heading);
    const bar = page.locator('fb-editor-bar');

    // Meanwhile someone else changes the headline.
    const other = await page.evaluate(async ([id, heading]) => {
        const bar = document.querySelector('fb-editor-bar') as any;
        const response = await bar.action('page.update-field', { id, language: 'de', path: 'title', value: 'Von jemand anderem', previous: heading });

        return response.status;
    }, [id, heading] as const);
    expect(other).toBe(200);

    const title = page.locator('h1[data-fb-field="title"]');
    await title.click();
    await page.keyboard.press('End');
    await page.keyboard.type('!');
    await page.keyboard.press('Enter');
    await expect(bar.getByRole('status')).toContainText('Jemand hat das Feld inzwischen geändert.');

    // The status only says "Error"; its button shows what went wrong (decision 0140).
    const error = bar.getByRole('button', { name: 'Status: Fehler' });
    await expect(error).toHaveAttribute('aria-expanded', 'false');
    await error.click();
    await expect(error).toHaveAttribute('aria-expanded', 'true');
    await expect(bar.locator('#fb-state-details')).toContainText('Jemand hat das Feld inzwischen geändert.');
    await bar.getByRole('button', { name: 'Neu laden' }).click();
    await expect(title).toHaveText('Von jemand anderem');

    await removePage(page, id);
});

test('keeps a change the server never got and offers it again', async ({ page }) => {
    const slug = `ungespeichert-${unique()}`;
    // Short, so it stays on one line and End reaches its end.
    const heading = `Offen ${Math.floor(Math.random() * 1000)}`;
    const id = await openPage(page, slug, heading);
    const bar = page.locator('fb-editor-bar');
    const title = page.locator('h1[data-fb-field="title"]');
    const details = bar.locator('#fb-state-details');

    // The connection drops: the change stays in the browser (decision 0330).
    await page.route('**/page.update-field', (route) => route.abort());
    await title.click();
    await page.keyboard.press('End');
    await page.keyboard.type(' offline');
    await page.keyboard.press('Enter');
    await expect(bar.getByRole('status')).toContainText('Dieser Browser behält Deine Änderung');
    await page.unroute('**/page.update-field');

    // After loading again the status offers it, with the explanation open.
    await page.reload();
    await expect(details).toContainText('Eine Änderung von Deinem letzten Besuch ist nicht gespeichert.');
    await expect(title).toHaveText(heading);
    const save = saved(page);
    await details.getByRole('button', { name: 'Jetzt speichern' }).click();
    await save;
    await expect(title).toHaveText(`${heading} offline`);
    await expect(bar.getByRole('button', { name: 'Status: Fehler' })).toHaveCount(0);

    // Saved once, nothing is offered again.
    await page.reload();
    await expect(title).toHaveText(`${heading} offline`);
    await expect(details).toHaveCount(0);

    // Discarded, it is gone for good.
    await page.route('**/page.update-field', (route) => route.abort());
    const intro = page.locator('[data-fb-field="intro"]');
    await intro.click();
    await page.keyboard.press('End');
    await page.keyboard.type(' Weg');
    await title.click();
    await expect(bar.getByRole('status')).toContainText('Dieser Browser behält Deine Änderung');
    await page.unroute('**/page.update-field');
    await page.reload();
    await details.getByRole('button', { name: 'Verwerfen' }).click();
    await expect(details).toHaveCount(0);
    await page.reload();
    await expect(intro).toHaveText('Klein und langsam.');
    await expect(bar.getByRole('button', { name: 'Status: Fehler' })).toHaveCount(0);

    await removePage(page, id);
});

test('offers the buttons of a field on its label', async ({ page, context }) => {
    const slug = `knoepfe-${unique()}`;
    const id = await openPage(page, slug, `Knöpfe ${Math.floor(Math.random() * 1000)}`);
    const bar = page.locator('fb-editor-bar');

    // The button of the call to action leads to the start page.
    const button = page.locator('.base-cta [data-fb-field="link"]');
    await button.click();
    const dialog = bar.getByRole('dialog', { name: 'Link' });
    await dialog.getByLabel('Adresse oder Seite').fill('/');
    let save = saved(page);
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await save;
    await expect(button.locator('a')).toHaveAttribute('href', '/');

    // On hover its label carries the buttons; it is required, so no remove.
    await button.hover();
    const tools = bar.getByRole('toolbar', { name: 'Feld Button' });
    await expect(tools.getByRole('button')).toHaveCount(2);
    await expect(tools.getByRole('button', { name: 'Link bearbeiten' })).toBeVisible();
    await expect(tools.getByRole('button', { name: 'Link öffnen' })).toHaveAttribute('title', /Strg- oder Cmd-Klick/);

    // The keyboard reaches them from the field, Escape goes back.
    await button.focus();
    await page.keyboard.press('Alt+F10');
    await expect(tools.getByRole('button', { name: 'Link bearbeiten' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(tools.getByRole('button', { name: 'Link öffnen' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();

    // Ctrl-click follows the link in a new tab instead of editing it.
    const opened = context.waitForEvent('page');
    await button.click({ modifiers: ['ControlOrMeta'] });
    const tab = await opened;
    await tab.waitForLoadState();
    expect(new URL(tab.url()).pathname).toBe('/');
    await tab.close();
    await expect(dialog).toBeHidden();

    // "Open the link" follows a page of the website in this tab, still in the mode.
    await button.hover();
    await tools.getByRole('button', { name: 'Link öffnen' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('fb-editor-bar')).toBeAttached();
    await expect(page.locator('[data-fb-field]').first()).toBeAttached();

    await removePage(page, id);
});

/** Pastes text into the focused field as the clipboard would. */
async function paste(page: Page, selector: string, text: string): Promise<void> {
    await page.evaluate(([selector, text]) => {
        const data = new DataTransfer();
        data.setData('text/plain', text);
        document.querySelector(selector)?.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
    }, [selector, text]);
}

test('pastes a word without the break a double click copies along', async ({ page }) => {
    const slug = `einfuegen-${unique()}`;
    const heading = `Einfügen ${Math.floor(Math.random() * 1000)}`;
    const id = await openPage(page, slug, heading);

    // A headline takes the word, not the break after it.
    const title = page.locator('h1[data-fb-field="title"]');
    await title.click();
    await title.evaluate((element) => getSelection()?.collapse(element, element.childNodes.length));
    let save = saved(page);
    await paste(page, 'h1[data-fb-field="title"]', ' Hafen\n');
    await page.keyboard.press('Enter');
    expect((await save).request().postDataJSON().value).toBe(`${heading} Hafen`);

    // Rich text takes it into the paragraph instead of making a new one.
    const body = page.locator('[data-fb-field="body"]');
    await body.click();
    // The editor is loaded on the first click.
    await expect(page.locator('fb-editor-bar').getByRole('toolbar', { name: 'Formatierung' })).toBeVisible();
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+ArrowRight' : 'End');
    save = saved(page);
    await paste(page, '[data-fb-field="body"]', ' Gern\n');
    await save;
    await expect(body.locator('p')).toHaveCount(1);
    await expect(body.locator('p')).toHaveText('Wir rösten langsam. Gern');

    await removePage(page, id);
});

test('empties an optional text from its label', async ({ page }) => {
    const slug = `leeren-${unique()}`;
    const id = await openPage(page, slug, `Leeren ${Math.floor(Math.random() * 1000)}`);
    const bar = page.locator('fb-editor-bar');

    // The introduction is optional and has a value: its label offers to empty it (decision 0346).
    const intro = page.locator('[data-fb-field="intro"]');
    await intro.hover();
    const tools = bar.getByRole('toolbar', { name: 'Feld Einleitung' });
    const save = saved(page);
    await tools.getByRole('button', { name: 'Feld leeren' }).click();
    expect((await save).request().postDataJSON().value).toBeNull();
    await expect(intro).toHaveText('');

    // Without a value the button is gone; a required heading never has it.
    await intro.hover();
    await expect(tools.getByRole('button', { name: 'Feld leeren' })).toHaveCount(0);
    await page.locator('h1[data-fb-field="title"]').hover();
    await expect(bar.getByRole('button', { name: 'Feld leeren' })).toHaveCount(0);

    await removePage(page, id);
});

test('edits the eyebrow and subline of a heading in place', async ({ page, request }) => {
    const slug = `dreiklang-${unique()}`;
    const id = await openPage(page, slug, `Dreiklang ${Math.floor(Math.random() * 1000)}`);
    const bar = page.locator('fb-editor-bar');

    // Text with heading offers both parts (decision 0415); empty, they show their name as a placeholder.
    const group = page.locator('.base-prose hgroup.heading-group');
    const eyebrow = group.locator('[data-fb-part="eyebrow"]');
    const subline = group.locator('[data-fb-part="subline"]');
    await expect(eyebrow).toHaveAttribute('contenteditable', 'plaintext-only');
    await expect(eyebrow).toHaveText('');

    // Typed in place like the heading; the value becomes an object around the heading.
    await eyebrow.click();
    let save = saved(page);
    await page.keyboard.type('Unser Handwerk');
    await page.keyboard.press('Enter');
    expect((await save).request().postDataJSON().value).toEqual({ text: 'Rösten', eyebrow: 'Unser Handwerk' });

    await subline.click();
    save = saved(page);
    await page.keyboard.type('Langsam und mit Zeit');
    // A part never breaks, Shift+Enter does nothing here.
    await page.keyboard.press('Shift+Enter');
    await page.keyboard.type(' seit 1999');
    await page.keyboard.press('Enter');
    const value = (await save).request().postDataJSON().value;
    expect(value).toEqual({ text: 'Rösten', eyebrow: 'Unser Handwerk', subline: 'Langsam und mit Zeit seit 1999' });

    // After loading again all three stand in the group, the heading keeps its level.
    await page.reload();
    await expect(group.locator('h2[data-fb-field="title"]')).toHaveText('Rösten');
    await expect(eyebrow).toHaveText('Unser Handwerk');
    await expect(subline).toHaveText('Langsam und mit Zeit seit 1999');

    // Emptying a part from its label leaves the rest.
    await eyebrow.hover();
    save = saved(page);
    await bar.getByRole('toolbar', { name: 'Feld Überschrift' }).getByRole('button', { name: 'Feld leeren' }).click();
    expect((await save).request().postDataJSON().value).toEqual({ text: 'Rösten', subline: 'Langsam und mit Zeit seit 1999' });
    await expect(eyebrow).toHaveText('');

    // Guests get the group without the empty part.
    await bar.getByRole('button', { name: 'Veröffentlichen' }).click();
    await expect(bar.getByRole('status')).toHaveText('Die Seite ist veröffentlicht.');
    const html = await (await request.get(`/${slug}`)).text();
    expect(html).toContain('<hgroup class="heading-group"><h2 class="base-prose__title">Rösten</h2><p class="heading-group__subline">Langsam und mit Zeit seit 1999</p></hgroup>');
    expect(html).not.toContain('heading-group__eyebrow');

    await removePage(page, id);
});

test('shows the lines of a text with several lines once', async ({ page }) => {
    const slug = `zeilen-${unique()}`;
    const id = await openPage(page, slug, `Zeilen ${Math.floor(Math.random() * 1000)}`);

    // In the mode a line break next to the <br> would count twice.
    const address = page.locator('[data-fb-site][data-fb-field="address"]');
    await expect(address).toHaveAttribute('contenteditable', 'plaintext-only');
    expect(await address.evaluate((element: HTMLElement) => element.innerText)).toBe('Bohnenglück Kaffeerösterei\nHafenstraße 12\n20457 Hamburg');

    await removePage(page, id);
});
