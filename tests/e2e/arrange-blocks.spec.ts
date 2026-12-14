/*
 * SPDX-License-Identifier: MIT
 */

import { expect, test, type Page } from '@playwright/test';
import { action, signIn } from './admin';

// Blocks arranged on the website (decision 0123): buttons at the block, the
// dialog to pick a block, the side panel with variant, options and list
// entries. Each change loads the page again with the focus on the block.
// The page is unique, so retries find no leftovers.

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

/** Creates and publishes a page with these blocks in "main" and opens it in the mode. */
async function openPage(page: Page, slug: string, main: object[]): Promise<string> {
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Anordnen', slug, content: { fields: { title: 'Anordnen' }, areas: { main } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    expect((await action(page, 'page.publish', { ids: [id] })).status).toBe(200);

    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    await ready(page);

    return id;
}

/** The script of the mode is loaded once the fields are editable. */
async function ready(page: Page): Promise<void> {
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
}

async function removePage(page: Page, id: string): Promise<void> {
    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.unpublish', { id })).status).toBe(200);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
}

function text(body: string) {
    return { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: body }] }] };
}

test('adds, moves and sets up blocks on the website', async ({ page, browser }, info) => {
    const slug = `anordnen-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Rösten', body: text('Wir rösten langsam.') } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const textBlock = page.locator('[data-fb-name="frootbox/theme-base/TextWithHeading"]');
    const section = page.locator('[data-fb-name="frootbox/theme-base/Section"]');
    const picker = bar.getByRole('dialog', { name: 'Block einfügen' });

    // A section below the text, from the dialog.
    await textBlock.hover();
    await bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' }).getByRole('button', { name: 'Block darunter einfügen' }).click();
    // The library is large, the picker shows it in groups.
    await picker.getByRole('button', { name: /^Struktur/ }).click();
    await expect(picker.getByRole('button', { name: /^Abschnitt/ })).toBeVisible();
    await expect(picker.getByRole('button', { name: /^Überschrift Eine/ })).toHaveCount(0);

    // Each card shows the preview from the block folder in the colours of the theme (decision 0148).
    const preview = picker.getByRole('button', { name: /^Abschnitt/ }).locator('.preview use');
    const href = await preview.getAttribute('href');
    expect(href).toMatch(/^\/previews\/frootbox\/theme-base\/blocks\/Section\/preview\.svg\?v=\d+#preview$/);
    const file = await page.request.get(href!.replace('#preview', ''));
    expect(file.status()).toBe(200);
    expect(file.headers()['content-type']).toBe('image/svg+xml');
    await expect.poll(() => preview.evaluate((use: SVGUseElement) => use.getBBox().width)).toBeGreaterThan(0);
    await picker.getByLabel('Suchen').fill('kundenstimme');
    await expect(picker.getByRole('button', { name: /^Zitat/ })).toBeVisible();
    await expect(picker.getByRole('button', { name: /^Abschnitt/ })).toHaveCount(0);
    await picker.getByLabel('Suchen').fill('');

    // The page is swapped, not loaded again: what the window holds stays.
    await page.evaluate(() => { (window as unknown as { kept: boolean }).kept = true; });
    await picker.getByRole('button', { name: /^Abschnitt/ }).click();
    await expect(section).toBeFocused();
    expect(await page.evaluate(() => (window as unknown as { kept?: boolean }).kept)).toBe(true);
    await expect(bar.locator('.state .visually-hidden')).toHaveText('Status: Änderungen offen');

    // Two columns from the panel, which stays open after loading again.
    await bar.getByRole('toolbar', { name: 'Block Abschnitt' }).getByRole('button', { name: 'Einstellungen des Blocks' }).click();
    const panel = bar.getByRole('region', { name: 'Einstellungen: Abschnitt' });
    await panel.getByRole('radio', { name: /^Zwei Spalten/ }).check();
    await expect(section.locator('.base-section__grid--two')).toHaveCount(1);
    await expect(panel.getByRole('radio', { name: /^Zwei Spalten/ })).toBeChecked();
    await panel.getByRole('button', { name: 'Schließen' }).click();
    await expect(panel).toHaveCount(0);

    // One heading in each empty column, typed in place.
    for (const [area, heading] of [['first', 'Links'], ['second', 'Rechts']]) {
        await section.locator(`fb-area[data-fb-area="${area}"]`).click();
        await expect(picker.getByRole('button', { name: /^Überschrift Eine/ })).toBeVisible();
        await expect(picker.getByRole('button', { name: /^Abschnitt/ })).toHaveCount(0);
        await picker.getByRole('button', { name: /^Überschrift Eine/ }).click();
        await ready(page);
        // The heading itself, not its eyebrow above it, which is a part of the same field (decision 0415).
        const field = section.locator(`[data-fb-area="${area}"][data-fb-name="frootbox/theme-base/Heading"]`)
            .locator(':scope[data-fb-field]:not([data-fb-part]), [data-fb-field]:not([data-fb-part])').first();
        await expect(field).toHaveAttribute('contenteditable', 'plaintext-only');
        await field.click();
        const save = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
        await page.keyboard.type(heading);
        await page.keyboard.press('Enter');
        await save;
    }

    // The section up, over the text.
    await section.focus();
    await bar.getByRole('toolbar', { name: 'Block Abschnitt' }).getByRole('button', { name: 'Nach oben' }).click();
    await expect(page.locator('[data-fb-block][data-fb-area="main"]').first()).toHaveAttribute('data-fb-name', 'frootbox/theme-base/Section');
    await expect(section).toBeFocused();

    // Alt+F10 reaches the buttons, Escape goes back to the block.
    await textBlock.focus();
    await page.keyboard.press('Alt+F10');
    const tools = bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' });
    // The handle to drag comes first (decision 0410), the arrow keys walk on.
    await expect(tools.getByRole('button', { name: 'Verschieben' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(tools.getByRole('button', { name: 'Nach oben' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(textBlock).toBeFocused();

    await bar.getByRole('button', { name: 'Veröffentlichen' }).click();
    await expect(bar.getByRole('status')).toHaveText('Die Seite ist veröffentlicht.');

    // Guests get the columns side by side, on a phone one below the other.
    const baseURL = info.project.use.baseURL;
    for (const [width, stacked] of [[1280, false], [375, true]] as const) {
        const guest = await browser.newPage({ baseURL, viewport: { width, height: 900 } });
        await guest.goto(`/${slug}`);
        const left = await guest.getByRole('heading', { name: 'Links' }).boundingBox();
        const right = await guest.getByRole('heading', { name: 'Rechts' }).boundingBox();
        expect(left && right).toBeTruthy();
        expect(right!.y > left!.y + left!.height - 1).toBe(stacked);
        expect(await guest.locator('[data-fb-block]').count()).toBe(0);
        await guest.close();
    }

    await removePage(page, id);
});

test('inserts a block at the very top of a filled area', async ({ page }) => {
    const id = await openPage(page, `oben-${unique()}`, [
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Erster', body: text('Bisher oben.') } },
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Zweiter', body: text('Darunter.') } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const blocks = page.locator('[data-fb-block][data-fb-area="main"]');
    const picker = bar.getByRole('dialog', { name: 'Block einfügen' });

    // Only the first block of an area offers the top; below the others is enough.
    await blocks.nth(1).focus();
    await expect(bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' }).getByRole('button', { name: 'Block darunter einfügen' })).toBeVisible();
    await expect(bar.getByRole('button', { name: 'Block ganz oben einfügen' })).toHaveCount(0);

    await blocks.first().focus();
    await bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' }).getByRole('button', { name: 'Block ganz oben einfügen' }).click();
    await picker.getByLabel('Suchen').fill('Hero');
    await picker.getByRole('button', { name: /^Hero/ }).click();
    await expect(blocks).toHaveCount(3);
    await expect(blocks.first()).toHaveAttribute('data-fb-name', 'frootbox/theme-base/Hero');
    await expect(blocks.first()).toBeFocused();
    await expect(blocks.nth(1)).toContainText('Erster');

    await removePage(page, id);
});

test('holds the place of an empty list and adds its first entry', async ({ page }) => {
    const slug = `leer-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/Features', fields: { title: 'Warum wir', items: [{ title: 'Frisch' }] } },
    ]);
    const features = page.locator('[data-fb-name="frootbox/theme-base/Features"]');
    // A draft may be unfinished: the last entry gone, e.g. through the API.
    const block = await features.getAttribute('data-fb-block');
    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.remove-list-entry', { id, language: 'de', block, path: 'items/0' })).status).toBe(200);
    await page.goto(`/${slug}`);
    await ready(page);
    const holder = features.getByRole('button', { name: 'Vorteile: Eintrag hinzufügen' });

    await expect(holder).toBeVisible();
    await holder.click();
    await expect(features.locator('.base-features__item')).toHaveCount(1);
    await expect(holder).toHaveCount(0);
    // The focus on the first field of the new entry, its symbol.
    await expect(features.locator('[data-fb-field^="items/0/"]').first()).toBeFocused();

    await removePage(page, id);
});

test('copies and deletes blocks and edits list entries', async ({ page }) => {
    const slug = `liste-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/Accordion', variant: 'Faq', fields: { title: 'Fragen', items: [{ title: 'Eins?', body: text('Ja.') }] } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const faq = page.locator('[data-fb-name="frootbox/theme-base/Accordion"]');
    const tools = bar.getByRole('toolbar', { name: 'Block Akkordeon' });

    // A copy goes right below and gets the focus.
    await faq.hover();
    await tools.getByRole('button', { name: 'Block kopieren' }).click();
    await expect(faq).toHaveCount(2);
    await expect(faq.nth(1)).toBeFocused();

    // Deleting asks first.
    await tools.getByRole('button', { name: 'Block löschen' }).click();
    await expect(tools).toContainText('„Akkordeon“ löschen?');
    await tools.getByRole('button', { name: 'Löschen', exact: true }).click();
    await expect(faq).toHaveCount(1);

    // List entries in the panel: add one, fill it, move it up, remove the other.
    await faq.focus();
    await tools.getByRole('button', { name: 'Einstellungen des Blocks' }).click();
    const panel = bar.getByRole('region', { name: 'Einstellungen: Akkordeon' });
    await panel.getByRole('button', { name: 'Eintrag hinzufügen' }).click();
    await expect(faq.locator('details')).toHaveCount(2);
    await panel.getByRole('button', { name: 'Eintrag 2', exact: true }).click();
    await panel.getByPlaceholder('Eine Frage oder ein Thema').fill('Zwei?');
    await panel.getByPlaceholder('Eine Frage oder ein Thema').press('Enter');
    await expect(faq.locator('summary').nth(1)).toHaveText('Zwei?');

    await panel.getByRole('button', { name: 'Nach oben: Zwei?' }).click();
    await expect(faq.locator('summary').first()).toHaveText('Zwei?');
    await panel.getByRole('button', { name: 'Eintrag entfernen: Eins?' }).click();
    await expect(faq.locator('summary')).toHaveText(['Zwei?']);

    // An option on the tab "Gestaltung", then undo takes it back.
    await panel.getByRole('tab', { name: 'Gestaltung' }).click();
    await panel.getByRole('checkbox', { name: 'Ersten Eintrag öffnen' }).check();
    await expect(faq.locator('details').first()).toHaveAttribute('open', '');
    await panel.getByRole('button', { name: 'Schließen' }).click();
    await bar.getByRole('button', { name: 'Rückgängig' }).click();
    await expect(faq.locator('details').first()).not.toHaveAttribute('open', '');
    await expect(faq.locator('summary')).toHaveText(['Zwei?']);

    await removePage(page, id);
});

test('gives a new block its start entries with placeholders', async ({ page, browser }) => {
    const slug = `start-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Rösten', body: text('Wir rösten langsam.') } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const textBlock = page.locator('[data-fb-name="frootbox/theme-base/TextWithHeading"]');
    const features = page.locator('[data-fb-name="frootbox/theme-base/Features"]');
    const picker = bar.getByRole('dialog', { name: 'Block einfügen' });

    // Right after inserting, the block looks like itself (decision 0142).
    await textBlock.hover();
    await bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' }).getByRole('button', { name: 'Block darunter einfügen' }).click();
    await picker.getByRole('button', { name: /^Listen/ }).click();
    await picker.getByRole('button', { name: /^Vorteile/ }).click();
    await expect(features.locator('.base-features__item')).toHaveCount(3);
    // After loading again the new block has the focus; only then click into it.
    await expect(features).toBeFocused();
    const title = features.locator('[data-fb-field="items/0/title"]');
    await expect(title).toHaveAttribute('data-fb-placeholder', 'Was dafür spricht');
    await expect(title).toBeEmpty();

    // Typed right into the placeholder.
    const save = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await title.click();
    await page.keyboard.type('Frisch geröstet');
    await page.keyboard.press('Enter');
    await save;
    await expect(title).toHaveText('Frisch geröstet');

    // The second entry gets a text, but no heading yet.
    const typed = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await features.locator('[data-fb-field="items/1/text"]').click();
    await page.keyboard.type('Jeden Morgen');
    await page.keyboard.press('Tab');
    await typed;

    // Empty required fields keep the page from going live and are marked (decision 0143);
    // entries nobody touched and optional fields do not (decision 0144).
    await bar.getByRole('button', { name: 'Veröffentlichen' }).click();
    await expect(bar.getByRole('region', { name: 'Redaktionsleiste' }).getByRole('status')).toHaveText('Prüf die markierten Felder. Bei einem Feld fehlt noch etwas.');
    await expect(bar.locator('.outline[data-kind="problem"]')).toHaveCount(1);

    // The way to the first one; with a value its mark goes.
    const heading = features.locator('[data-fb-field="items/1/title"]');
    await bar.getByRole('button', { name: 'Zum ersten Feld' }).click();
    await expect(heading).toBeFocused();
    const saved = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await page.keyboard.type('Morgens frisch');
    await page.keyboard.press('Enter');
    await saved;
    await expect(bar.locator('.outline[data-kind="problem"]')).toHaveCount(0);
    await expect(bar.locator('.state .visually-hidden')).toHaveText('Status: Änderungen offen');

    // Emptied by hand, a field shows its placeholder again.
    const second = features.locator('[data-fb-field="items/2/title"]');
    await second.click();
    await page.keyboard.type('x');
    await page.keyboard.press('Backspace');
    await expect(second).toBeEmpty();

    // Buttons at the entry add, move and remove entries (decision 0145).
    await title.hover();
    const tools = bar.getByRole('toolbar', { name: 'Eintrag 1 von „Vorteile“' });
    await tools.getByRole('button', { name: 'Eintrag danach einfügen' }).click();
    await expect(features.locator('.base-features__item')).toHaveCount(4);
    await expect(features.locator('[data-fb-field="items/1/title"]')).toBeFocused();
    await bar.getByRole('toolbar', { name: 'Eintrag 2 von „Vorteile“' }).getByRole('button', { name: 'Nach vorne' }).click();
    await expect(features.locator('[data-fb-field="items/1/title"]')).toHaveText('Frisch geröstet');
    await expect(features.locator('[data-fb-field="items/0/title"]')).toBeFocused();
    const first = bar.getByRole('toolbar', { name: 'Eintrag 1 von „Vorteile“' });
    await expect(first.getByRole('button', { name: 'Nach vorne' })).toBeDisabled();
    // The bar names the entry by its id (decision 0344).
    const removing = page.waitForRequest((request) => request.url().endsWith('/page.remove-list-entry'));
    await first.getByRole('button', { name: 'Eintrag entfernen' }).click();
    expect(JSON.parse((await removing).postData() ?? '{}').path).toMatch(/^items\/[a-z0-9]{8}$/);
    await expect(features.locator('.base-features__item')).toHaveCount(3);
    await expect(features.locator('[data-fb-field="items/0/title"]')).toBeFocused();
    await expect(features.locator('[data-fb-field="items/0/title"]')).toHaveText('Frisch geröstet');

    // Visitors get the entries with a value only, without empty elements.
    const published = page.waitForResponse((response) => response.url().endsWith('/page.publish') && response.ok());
    await bar.getByRole('button', { name: 'Veröffentlichen' }).click();
    await published;
    const guest = await browser.newPage();
    await guest.goto(`/${slug}`);
    await expect(guest.locator('.base-features__item')).toHaveCount(2);
    await expect(guest.locator('.base-features__heading')).toHaveText(['Frisch geröstet', 'Morgens frisch']);
    expect(await guest.locator('.base-features').innerHTML()).not.toMatch(/<(p|span)[^>]*><\/\1>|fb:empty/);
    await guest.close();

    await removePage(page, id);
});

// The tabs of the block panel and the panel "Aufbau" (decision 0410): the
// areas and blocks of the page as a tree, a click goes to the block, Alt
// with the arrow keys moves it, also into a column and out again.
test('shows the page structure and moves blocks from the tree', async ({ page }) => {
    const slug = `aufbau-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/Hero', fields: { title: 'Willkommen' } },
        { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Quote', fields: { quote: 'Langsam.' } }] } },
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Brühen', body: text('Wir brühen frisch.') } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const hero = page.locator('[data-fb-name="frootbox/theme-base/Hero"]');
    const quote = page.locator('[data-fb-name="frootbox/theme-base/Quote"]');
    const topLevel = () => page.evaluate(() => [...document.querySelectorAll('[data-fb-block][data-fb-area="main"]')]
        .filter((block) => !block.parentElement?.closest('[data-fb-block]')).map((block) => block.getAttribute('data-fb-title')));

    // The settings of a block with fields and options have two tabs.
    await hero.click();
    await bar.getByRole('toolbar', { name: 'Block Hero' }).getByRole('button', { name: 'Einstellungen des Blocks' }).click();
    const panel = bar.getByRole('region', { name: 'Einstellungen: Hero' });
    const tabs = panel.getByRole('tablist');
    await expect(tabs.getByRole('tab')).toHaveText(['Inhalt', 'Gestaltung']);
    await expect(tabs.getByRole('tab', { name: 'Inhalt' })).toHaveAttribute('aria-selected', 'true');
    await expect(panel.getByRole('tabpanel')).toContainText('Überschrift');
    await tabs.getByRole('tab', { name: 'Gestaltung' }).click();
    await expect(panel.getByRole('tabpanel').locator('legend').first()).toHaveText('Variante');
    // Arrow keys switch back.
    await page.keyboard.press('ArrowLeft');
    await expect(tabs.getByRole('tab', { name: 'Inhalt' })).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.getByRole('tab', { name: 'Inhalt' })).toBeFocused();
    await page.keyboard.press('Escape');

    // The panel "Aufbau" from the menu "More" lists areas and blocks as a tree.
    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menu', { name: 'Mehr' }).getByRole('group', { name: 'Diese Seite' }).getByRole('menuitem', { name: 'Aufbau' }).click();
    const structure = bar.getByRole('region', { name: 'Aufbau' });
    const rows = structure.getByRole('treeitem');
    const blocks = structure.locator('[role="treeitem"].block');
    await expect(blocks).toHaveText(['Hero', 'Abschnitt', 'Zitat', 'Text mit Überschrift']);
    // The areas of the layout and of the section, in their order; the layout may have more.
    await expect(structure.locator('[role="treeitem"].area')).toContainText([/Main/, /Erste Spalte/, /Zweite Spalte/, /Dritte Spalte/]);
    await expect(blocks.nth(2)).toHaveAttribute('aria-level', '4');

    // A click goes to the block and marks it in the tree.
    await structure.getByRole('treeitem', { name: 'Zitat' }).click();
    await expect(quote).toBeFocused();
    await expect(quote).toBeInViewport();
    await expect(structure.locator('[role="treeitem"][aria-current="true"]')).toHaveText('Zitat');

    // Alt with the arrow keys moves it: out of the section, below it, then up above the section.
    await structure.getByRole('treeitem', { name: 'Zitat' }).focus();
    await page.keyboard.press('Alt+ArrowLeft');
    await expect(structure.getByRole('status')).toHaveText('„Zitat“ liegt jetzt in „Main“, Stelle 3 von 4.');
    expect(await topLevel()).toEqual(['Hero', 'Abschnitt', 'Zitat', 'Text mit Überschrift']);
    await expect(bar.getByRole('region', { name: 'Aufbau' }).getByRole('treeitem', { name: 'Zitat' })).toBeFocused();
    await page.keyboard.press('Alt+ArrowUp');
    await expect(bar.getByRole('region', { name: 'Aufbau' }).getByRole('status')).toHaveText('„Zitat“ liegt jetzt in „Main“, Stelle 2 von 4.');
    // Right takes it into the block above only if that one has an area for it: the hero has none.
    await page.keyboard.press('Alt+ArrowRight');
    await page.waitForTimeout(300);
    expect(await topLevel()).toEqual(['Hero', 'Zitat', 'Abschnitt', 'Text mit Überschrift']);
    await page.keyboard.press('Alt+ArrowDown');
    await expect(bar.getByRole('region', { name: 'Aufbau' }).getByRole('status')).toHaveText('„Zitat“ liegt jetzt in „Main“, Stelle 3 von 4.');
    await page.keyboard.press('Alt+ArrowRight');
    await expect(bar.getByRole('region', { name: 'Aufbau' }).getByRole('status')).toHaveText('„Zitat“ liegt jetzt in „Erste Spalte“, Stelle 1 von 1.');
    expect(await topLevel()).toEqual(['Hero', 'Abschnitt', 'Text mit Überschrift']);

    // Enter on an area opens the dialog to insert a block there.
    await bar.getByRole('region', { name: 'Aufbau' }).getByRole('treeitem', { name: 'Bereich „Zweite Spalte“' }).click();
    const picker = bar.getByRole('dialog', { name: 'Block einfügen' });
    await expect(picker).toBeVisible();
    await page.keyboard.press('Escape');

    await removePage(page, id);
});

/** Drags with the mouse in steps, so the pointer moves and the places get read. */
async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }): Promise<void> {
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x, from.y + 12, { steps: 3 });
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.mouse.up();
}

async function center(locator: ReturnType<Page['locator']>): Promise<{ x: number; y: number }> {
    const box = await locator.boundingBox();
    expect(box).not.toBeNull();

    return { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 };
}

// Dragging with the pointer (decision 0410): the handle at a block takes it
// to a line between blocks or into an empty area, a row of the panel
// "Aufbau" moves the block as well, and a card of the panel "Blöcke" adds a
// new block where it is dropped; Enter on a card adds it below the chosen block.
test('drags blocks on the page, in the tree and from the panel of blocks', async ({ page }) => {
    const slug = `ziehen-${unique()}`;
    const id = await openPage(page, slug, [
        { block: 'frootbox/theme-base/Hero', fields: { title: 'Willkommen' } },
        { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Rösten', body: text('Wir rösten langsam.') } },
        { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Quote', fields: { quote: 'Langsam.' } }] } },
    ]);
    const bar = page.locator('fb-editor-bar');
    const hero = page.locator('[data-fb-name="frootbox/theme-base/Hero"]');
    const textBlock = page.locator('[data-fb-name="frootbox/theme-base/TextWithHeading"]');
    const section = page.locator('[data-fb-name="frootbox/theme-base/Section"]');
    const topLevel = () => page.evaluate(() => [...document.querySelectorAll('[data-fb-block][data-fb-area="main"]')]
        .filter((block) => !block.parentElement?.closest('[data-fb-block]')).map((block) => block.getAttribute('data-fb-title')));

    // The handle at the text block: dragged above the hero, the text comes first.
    await textBlock.hover();
    const handle = bar.getByRole('toolbar', { name: 'Block Text mit Überschrift' }).getByRole('button', { name: 'Verschieben' });
    await expect(handle).toBeVisible();
    const heroBox = (await hero.boundingBox())!;
    await drag(page, await center(handle), { x: heroBox.x + heroBox.width / 2, y: heroBox.y + 2 });
    await expect.poll(topLevel).toEqual(['Text mit Überschrift', 'Hero', 'Abschnitt']);
    await expect(textBlock).toBeFocused();

    // Dragged to the lower edge of the quote, it goes into the first column of the section, after the quote.
    await textBlock.hover();
    const quote = page.locator('[data-fb-name="frootbox/theme-base/Quote"]');
    const quoteBox = (await quote.boundingBox())!;
    await drag(page, await center(handle), { x: quoteBox.x + quoteBox.width / 2, y: quoteBox.y + quoteBox.height - 2 });
    await expect.poll(topLevel).toEqual(['Hero', 'Abschnitt']);
    await expect(section.locator('[data-fb-area="first"][data-fb-block]')).toHaveCount(2);
    await expect(section.locator('[data-fb-area="first"][data-fb-block]').last()).toHaveAttribute('data-fb-title', 'Text mit Überschrift');

    // A row of the panel "Aufbau": the quote dragged below the hero leaves the section.
    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menu', { name: 'Mehr' }).getByRole('group', { name: 'Diese Seite' }).getByRole('menuitem', { name: 'Aufbau' }).click();
    const structure = bar.getByRole('region', { name: 'Aufbau' });
    const heroRow = structure.getByRole('treeitem', { name: 'Hero' });
    const heroRowBox = (await heroRow.boundingBox())!;
    await drag(page, await center(structure.getByRole('treeitem', { name: 'Zitat' })), { x: heroRowBox.x + 30, y: heroRowBox.y + heroRowBox.height - 1 });
    await expect(bar.getByRole('region', { name: 'Aufbau' }).getByRole('status')).toHaveText('„Zitat“ liegt jetzt in „Main“, Stelle 2 von 3.');
    expect(await topLevel()).toEqual(['Hero', 'Zitat', 'Abschnitt']);

    // The panel "Blöcke" lists what fits on the page; a card dragged between hero and quote adds a block there.
    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menu', { name: 'Mehr' }).getByRole('group', { name: 'Diese Seite' }).getByRole('menuitem', { name: 'Blöcke' }).click();
    const elements = bar.getByRole('region', { name: 'Blöcke' });
    await elements.getByLabel('Suchen').fill('Hinweis');
    const card = elements.locator('.elements-cards button', { hasText: 'Hinweis' });
    await expect(card).toBeVisible();
    const heroBox2 = (await hero.boundingBox())!;
    await drag(page, await center(card), { x: heroBox2.x + heroBox2.width / 2, y: heroBox2.y + heroBox2.height - 2 });
    await expect.poll(topLevel).toEqual(['Hero', 'Hinweis', 'Zitat', 'Abschnitt']);
    await expect(page.locator('[data-fb-name="frootbox/theme-base/Notice"]')).toBeFocused();
    // The panel keeps its search over the swap.
    await expect(bar.getByRole('region', { name: 'Blöcke' }).getByLabel('Suchen')).toHaveValue('Hinweis');

    // Enter on a card adds the block below the chosen one: the quote.
    await page.locator('[data-fb-name="frootbox/theme-base/Quote"]').click();
    await bar.getByRole('region', { name: 'Blöcke' }).getByLabel('Suchen').fill('Zitat');
    await bar.getByRole('region', { name: 'Blöcke' }).locator('.elements-cards button', { hasText: 'Zitat' }).focus();
    await page.keyboard.press('Enter');
    await expect.poll(topLevel).toEqual(['Hero', 'Hinweis', 'Zitat', 'Zitat', 'Abschnitt']);

    await removePage(page, id);
});

// The preview by screen size (decision 0410): a shell with the screens and
// an iframe with the same page in edit mode, as wide as the theme says,
// with a bar of its own that offers no preview again; leaving returns to
// the page the frame shows.
test('shows the page as wide as a tablet or a phone with a bar of its own', async ({ page }) => {
    const slug = `vorschau-${unique()}`;
    const id = await openPage(page, slug, [{ block: 'frootbox/theme-base/Hero', fields: { title: 'Willkommen' } }]);
    const bar = page.locator('fb-editor-bar');

    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menu', { name: 'Mehr' }).getByRole('group', { name: 'Diese Seite' }).getByRole('menuitem', { name: 'Vorschau', exact: true }).click();
    const shell = bar.getByRole('dialog', { name: 'Vorschau' });
    const frame = shell.locator('iframe[title="Die Seite in der Vorschau"]');
    await expect(frame).toBeVisible();
    expect((await frame.boundingBox())!.width).toBe(820);
    await expect(shell.getByRole('status')).toHaveText('820 Pixel breit');
    await expect(shell.getByRole('button', { name: 'Tablet' })).toBeFocused();
    await expect(page).toHaveURL(/#fb-preview-tablet$/);

    // The page in the frame has a bar of its own, in edit mode, without the preview.
    const inner = page.frameLocator('iframe[title="Die Seite in der Vorschau"]');
    const innerBar = inner.locator('fb-editor-bar');
    await expect(innerBar.getByRole('switch', { name: 'Bearbeiten' })).toHaveAttribute('aria-checked', 'true');
    await innerBar.getByRole('button', { name: 'Mehr' }).click();
    await expect(innerBar.getByRole('menu', { name: 'Mehr' }).getByRole('menuitem', { name: 'Aufbau' })).toBeVisible();
    await expect(innerBar.getByRole('menu', { name: 'Mehr' }).getByRole('menuitem', { name: 'Vorschau', exact: true })).toHaveCount(0);
    await page.keyboard.press('Escape');

    // The phone keeps the same frame, the desktop takes the whole width.
    await shell.getByRole('button', { name: 'Smartphone' }).click();
    await expect.poll(async () => (await frame.boundingBox())!.width).toBe(390);
    expect(await inner.locator('body').evaluate(() => window.innerWidth)).toBeLessThan(400);
    await shell.getByRole('button', { name: 'Desktop' }).click();
    await expect(shell.getByRole('status')).toHaveText('');
    expect((await frame.boundingBox())!.width).toBe(page.viewportSize()!.width);

    // Leaving goes back to the page without the hash.
    await shell.getByRole('button', { name: 'Vorschau beenden' }).click();
    await expect(page).toHaveURL(new RegExp(`/${slug}$`));
    await expect(bar.getByRole('dialog', { name: 'Vorschau' })).toHaveCount(0);
    await expect(bar.getByRole('switch', { name: 'Bearbeiten' })).toBeVisible();

    await removePage(page, id);
});
