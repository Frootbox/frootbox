/*
 * SPDX-License-Identifier: MIT
 */

import { expect, test } from '@playwright/test';
import { action, signIn } from './admin';

// Headings get their level from where they stand (decision 0129): a hero
// further down is an h2, headings in rich text keep their rank and get
// the level below the block, the toolbar offers ranks instead of levels,
// and the panel "Gliederung" lists them and goes to them. The page is
// unique, so retries find no leftovers.

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

test('gives headings the level of their place and shows the outline', async ({ page, browser }) => {
    const slug = `gliederung-${unique()}`;

    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Gliederung', slug, content: {
            fields: { title: 'Unsere Rösterei' },
            areas: { main: [
                { block: 'frootbox/theme-base/Hero', fields: { title: 'Ein Hero weiter unten' } },
                { block: 'frootbox/theme-base/TextWithHeading', fields: { title: 'Wie wir rösten', body: { type: 'doc', content: [
                    { type: 'heading', attrs: { level: 1 }, content: [{ type: 'text', text: 'Langsam' }] },
                    { type: 'paragraph', content: [{ type: 'text', text: 'Jede Sorte hat ihr Profil.' }] },
                ] } } },
            ] },
        } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    expect((await action(page, 'page.publish', { ids: [id] })).status).toBe(200);

    // Visitors: one h1, the hero as h2, rich text below the heading of its block.
    const visitorContext = await browser.newContext();
    const visitor = await visitorContext.newPage();
    await visitor.goto(`/${slug}`);
    await expect(visitor.locator('main :is(h1, h2, h3, h4, h5, h6)')).toHaveText(['Unsere Rösterei', 'Ein Hero weiter unten', 'Wie wir rösten', 'Langsam']);
    await expect(visitor.locator('h1')).toHaveCount(1);
    await expect(visitor.locator('h2.base-hero__title')).toHaveText('Ein Hero weiter unten');
    await expect(visitor.locator('h3[data-rank="1"]')).toHaveText('Langsam');
    await visitorContext.close();

    // The editor in the mode.
    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    const bar = page.locator('fb-editor-bar');

    // The toolbar offers ranks; the editor shows the level the page gives,
    // without skipping one: a small heading after "Langsam" is an h4.
    const body = page.locator('[data-fb-field="body"]');
    await body.getByText('Jede Sorte hat ihr Profil.').click();
    const toolbar = bar.getByRole('toolbar', { name: 'Formatierung' });
    const style = toolbar.getByRole('combobox', { name: 'Textart' });
    await expect(style).toHaveValue('size:');
    const saved = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await style.selectOption({ label: 'Unterüberschrift' });
    await expect(body.locator('h4[data-rank="2"]')).toHaveText('Jede Sorte hat ihr Profil.');
    await page.keyboard.press('ControlOrMeta+Alt+0');
    await expect(body.locator('p')).toHaveText('Jede Sorte hat ihr Profil.');
    await page.keyboard.press('ControlOrMeta+Alt+3');
    await expect(body.locator('h4[data-rank="3"]')).toHaveText('Jede Sorte hat ihr Profil.');
    await expect(style).toHaveValue('heading:3');
    // Without "Langsam" before it, it keeps the level after the block title.
    await page.keyboard.press('ArrowUp');
    await expect(style).toHaveValue('heading:1');
    await page.keyboard.press('ControlOrMeta+Alt+0');
    await expect(body.locator('p')).toHaveText('Langsam');
    await expect(body.locator('h3[data-rank="3"]')).toHaveText('Jede Sorte hat ihr Profil.');
    await page.keyboard.press('ControlOrMeta+Alt+1');
    await expect(body.locator('h3[data-rank="1"]')).toHaveText('Langsam');
    await expect(body.locator('h4[data-rank="3"]')).toHaveText('Jede Sorte hat ihr Profil.');
    await page.locator('h1[data-fb-field="title"]').click();
    await saved;

    // The page gives the same levels.
    await page.reload();
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    await expect(body.locator('h4[data-rank="3"]')).toHaveText('Jede Sorte hat ihr Profil.');

    // The panel "Gliederung" from the menu "More", section "This page".
    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menu', { name: 'Mehr' }).getByRole('group', { name: 'Diese Seite' }).getByRole('menuitem', { name: 'Gliederung' }).click();
    const panel = bar.getByRole('region', { name: 'Gliederung' });
    const items = panel.locator('.outline-list button');
    await expect(items).toHaveText([/H1\s*Unsere Rösterei/, /H2\s*Ein Hero weiter unten/, /H2\s*Wie wir rösten/, /H3\s*Langsam/, /H4\s*Jede Sorte hat ihr Profil\./]);
    await expect(panel.locator('.outline-list li').last()).toContainText('Die Ebene ist angepasst');

    // A click goes to the heading.
    await page.evaluate(() => scrollTo(0, 0));
    await items.filter({ hasText: 'Langsam' }).click();
    await expect(body.locator('h3', { hasText: 'Langsam' })).toBeInViewport();
    await expect(body).toBeFocused();

    // "Show all places" names the level of each heading.
    // Escape leaves the text; the editor lets go of the focus a frame
    // later, which would otherwise close the menu right after it opens.
    // Under load the focus from the outline may arrive after the first
    // Escape, so it is pressed again until the text lets go.
    await expect(async () => {
        await page.keyboard.press('Escape');
        await expect(body).not.toBeFocused({ timeout: 500 });
    }).toPass();
    await bar.getByRole('button', { name: 'Mehr' }).click();
    await bar.getByRole('menuitemcheckbox', { name: 'Alle Stellen zeigen' }).click();
    await expect(bar.locator('.level-badge')).toHaveText(['H1', 'H2', 'H2', 'H3', 'H4']);

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.unpublish', { id })).status).toBe(200);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});

test('gives headings that want the same level the same level, also in the editor', async ({ page, browser }) => {
    const slug = `geschwister-${unique()}`;
    const text = (heading: string, paragraph: string) => ({ block: 'frootbox/theme-base/Text', fields: { body: { type: 'doc', content: [
        { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: heading }] },
        { type: 'paragraph', content: [{ type: 'text', text: paragraph }] },
    ] } } });

    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Geschwister', slug, content: {
            fields: { title: 'Kontakt' },
            areas: { main: [{ block: 'frootbox/theme-base/Section', variant: 'Two', areas: {
                first: [text('Öffnungszeiten', 'Montags bis freitags.')],
                second: [text('Anfahrt', 'Mit dem Bus bis zur Mühle.')],
            } }] },
        } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    expect((await action(page, 'page.publish', { ids: [id] })).status).toBe(200);

    // Two subheadings in columns without a heading above them are both h2,
    // not h2 and h3.
    const visitorContext = await browser.newContext();
    const visitor = await visitorContext.newPage();
    await visitor.goto(`/${slug}`);
    await expect(visitor.locator('main h2[data-rank="2"]')).toHaveText(['Öffnungszeiten', 'Anfahrt']);
    await visitorContext.close();

    // The editor of the second column gives the same level.
    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    // Click only once the edit mode runs, else the click goes nowhere.
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    const second = page.locator('[data-fb-field="body"]').nth(1);
    const toolbar = page.locator('fb-editor-bar').getByRole('toolbar', { name: 'Formatierung' });
    await expect(async () => {
        await second.getByText('Mit dem Bus bis zur Mühle.').click();
        await expect(toolbar).toBeVisible({ timeout: 1000 });
    }).toPass();
    await expect(second.locator('h2[data-rank="2"]')).toHaveText('Anfahrt');

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.unpublish', { id })).status).toBe(200);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});
