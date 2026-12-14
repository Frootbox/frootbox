/*
 * SPDX-License-Identifier: MIT
 */

import { expect, test, type Page, type Route } from '@playwright/test';
import { action, signIn } from './admin';
import { axeBuilder } from './axe';

// Writing with the AI in the editing mode (decisions 0296, 0430). The
// installation of the tests has no provider, so the page says the AI is
// there and the answers of the AI actions come from here; applying and
// saving go to the server as always.

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

/** A JPEG drawn by the browser, each one different (the library finds the same file again, decision 0146). */
async function photo(page: Page, name: string): Promise<{ name: string; mimeType: string; buffer: Buffer }> {
    const data = await page.evaluate((corner) => {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 500;
        const context = canvas.getContext('2d')!;
        context.fillStyle = '#8a4b2a';
        context.fillRect(0, 0, 800, 500);
        context.fillStyle = corner;
        context.fillRect(0, 0, 40, 40);

        return canvas.toDataURL('image/jpeg', 0.9);
    }, `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`);

    return { name, mimeType: 'image/jpeg', buffer: Buffer.from(data.split(',')[1], 'base64') };
}

/** Answers an action of the AI from here and keeps what the bar sent. */
async function answer(page: Page, name: string, reply: (input: Record<string, unknown>) => { status?: number; body: unknown }): Promise<Record<string, unknown>[]> {
    const sent: Record<string, unknown>[] = [];
    await page.route(`**/${name}`, async (route: Route) => {
        const input = route.request().postDataJSON() as Record<string, unknown>;
        sent.push(input);
        const { status = 200, body } = reply(input);
        await route.fulfill({ status, contentType: status === 200 ? 'application/json' : 'application/problem+json', body: JSON.stringify(body) });
    });

    return sent;
}

test('writes a heading, an alternative text and the texts for search engines with the AI', async ({ page }) => {
    const name = `ki-${unique()}`;
    await signIn(page, '/cms/media');
    await page.waitForFunction(() => customElements.get('fb-upload') !== undefined);
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await chooser).setFiles(await photo(page, `${name}.jpg`));
    await expect(page.getByText('Die Dateien sind hochgeladen.')).toBeVisible();
    await page.getByRole('link', { name: `${name}.jpg` }).click();
    const medium = page.url().match(/\/cms\/media\/([0-9A-Z]{26})/)![1];

    await page.goto('/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `ki-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Rösterei', slug, content: { fields: { title: 'Die Rösterei' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Image', fields: { image: { media: medium } } }] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;

    // The page says the AI is there for the person, as ai.status would with a provider.
    await page.route(`**/${slug}`, async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace('"ai":false', '"ai":true');
        await route.fulfill({ response, body });
    });
    const writes = await answer(page, 'ai.field-write', (input) => (input.task === 'shorten'
        ? { status: 422, body: { title: 'Invalid input', status: 422, errors: [{ pointer: '', message: 'Der Vorschlag der KI passt nicht ins Feld. Versuch es noch einmal.' }] } }
        : { body: { data: { text: 'Unsere Rösterei am Hafen', value: 'Unsere Rösterei am Hafen' } } }));

    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    // A redirect passes the route by, the page loaded once more meets it.
    await page.goto(`/${slug}`);
    const heading = page.locator('h1[data-fb-field="title"]');
    await expect(heading).toHaveAttribute('contenteditable', 'plaintext-only');
    const bar = page.locator('fb-editor-bar');

    // A typed change reaches the draft before the AI reads it.
    await heading.click();
    await page.keyboard.press('End');
    await page.keyboard.type(' am Hafen');
    // The mouse away, so the field under it does not become the current one.
    await page.mouse.move(0, 0);
    await page.keyboard.press('Alt+F10');
    const write = bar.getByRole('toolbar', { name: 'Feld Überschrift' }).getByRole('button', { name: 'Mit KI schreiben' });
    await expect(write).toBeFocused();
    const dialog = bar.getByRole('dialog', { name: 'Mit KI schreiben: Überschrift' });
    // The label is drawn anew while the typed change is saved; the button may be a new one by then.
    await expect(async () => {
        if (!(await dialog.isVisible())) {
            await write.dispatchEvent('click');
        }

        await expect(dialog).toBeVisible({ timeout: 1000 });
    }).toPass();
    await expect(dialog.getByRole('button', { name: 'Umformulieren' })).toBeFocused();
    await expect(dialog).toContainText('Die Rösterei am Hafen');

    // A failure stays in the dialog.
    await dialog.getByRole('button', { name: 'Kürzen' }).click();
    await expect(dialog.getByRole('alert')).toContainText('passt nicht ins Feld');

    // A suggestion is shown beside the text, "Again" asks the same once more.
    await dialog.getByRole('button', { name: 'Umformulieren' }).click();
    await expect(dialog.locator('.suggestion')).toContainText('Unsere Rösterei am Hafen');
    await expect(dialog.getByRole('button', { name: 'Übernehmen' })).toBeFocused();
    const results = await (await axeBuilder(page)).include('fb-editor-bar').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations).toEqual([]);
    await dialog.getByRole('button', { name: 'Noch einmal' }).click();
    await expect(dialog.locator('.suggestion')).toContainText('Unsere Rösterei am Hafen');
    expect(writes.map((input) => input.task)).toEqual(['shorten', 'rephrase', 'rephrase']);
    expect(writes[1]).toMatchObject({ id, language: 'de', path: 'title', block: null });

    // "Discard" goes back to the choice; an own instruction goes along.
    await dialog.getByRole('button', { name: 'Verwerfen' }).click();
    await expect(dialog.locator('.suggestion')).toHaveCount(0);
    await dialog.getByLabel('Was soll sich ändern?').fill('freundlicher');
    await dialog.getByRole('button', { name: 'Schreiben' }).click();
    await expect(dialog.locator('.suggestion')).toBeVisible();
    expect(writes.at(-1)).toMatchObject({ task: 'instruct', instruction: 'freundlicher' });

    // Applying saves like an own input.
    const applied = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await applied).request().postDataJSON()).toMatchObject({ path: 'title', value: 'Unsere Rösterei am Hafen' });
    await expect(dialog).toBeHidden();
    await expect(heading).toHaveText('Unsere Rösterei am Hafen');
    await expect(heading).toBeFocused();

    // The alternative text of this place, suggested in the media dialog and saved with "Apply".
    const describes = await answer(page, 'ai.alt-text', () => ({ body: { data: { text: 'Brauner Kaffee in der Rösterei', value: 'Brauner Kaffee in der Rösterei' } } }));
    const field = page.locator('main [data-fb-type="image"]:not([data-fb-part])');
    await field.focus();
    await page.keyboard.press('Alt+F10');
    await page.keyboard.press('ArrowRight');
    await expect(bar.getByRole('toolbar', { name: 'Feld Bild' }).getByRole('button', { name: 'Alternativtext' })).toBeFocused();
    await page.keyboard.press('Enter');
    const media = bar.getByRole('dialog', { name: 'Bild auswählen' });
    await media.getByRole('button', { name: 'Vorschlag der KI' }).click();
    const alt = media.getByRole('textbox', { name: 'Alternativtext' });
    await expect(alt).toHaveValue('Brauner Kaffee in der Rösterei');
    await expect(alt).toBeFocused();
    expect(describes[0]).toMatchObject({ id: medium, language: 'de', page: id });
    const altSaved = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await media.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await altSaved).request().postDataJSON().value).toMatchObject({ media: medium, alt: 'Brauner Kaffee in der Rösterei' });

    // Title and description for search engines fill the panel "Page"; "Save" keeps them.
    await answer(page, 'ai.page-snippet', () => ({ body: { data: { title: 'Rösterei am Hafen', description: 'Kaffee, langsam geröstet und frisch gemahlen, direkt am Hafen.' } } }));
    await bar.getByRole('button', { name: 'Seite', exact: true }).click();
    const panel = bar.getByRole('region', { name: 'Einstellungen der Seite' });
    await panel.getByRole('button', { name: 'Titel und Beschreibung von der KI' }).click();
    await expect(panel.getByLabel('Titel für Suchmaschinen')).toHaveValue('Rösterei am Hafen');
    await expect(panel.getByLabel('Beschreibung für Suchmaschinen')).toHaveValue('Kaffee, langsam geröstet und frisch gemahlen, direkt am Hafen.');
    const updated = page.waitForResponse((response) => response.url().endsWith('/page.update') && response.request().method() === 'POST');
    await panel.getByRole('button', { name: 'Speichern' }).click();
    expect((await updated).ok()).toBe(true);

    await page.unrouteAll({ behavior: 'ignoreErrors' });
    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});

test('offers no button of the AI without it', async ({ page }) => {
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `ohne-ki-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Ohne KI', slug, content: { fields: { title: 'Ohne KI' } } } },
    });
    const id: string = created.body.data.id;

    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    const heading = page.locator('h1[data-fb-field="title"]');
    await expect(heading).toHaveAttribute('contenteditable', 'plaintext-only');
    await heading.hover();
    await expect(page.locator('fb-editor-bar').getByRole('button', { name: 'Mit KI schreiben' })).toHaveCount(0);

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});
