/*
 * SPDX-License-Identifier: MIT
 */

import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { axeBuilder } from './axe';
import { action, signIn } from './admin';

// The media library (decision 0126): upload, focus point and texts in the
// backend, choosing the image on the website, and what visitors get once
// the page is published. Names are unique, so retries find no leftovers.

const unique = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

/**
 * A JPEG drawn by the browser: brown with a light square at the right and
 * a corner of a random color, so each one differs (the library finds the
 * same file again, decision 0146).
 */
async function photo(page: Page, name: string): Promise<{ name: string; mimeType: string; buffer: Buffer }> {
    const data = await page.evaluate((corner) => {
        const canvas = document.createElement('canvas');
        canvas.width = 1600;
        canvas.height = 1000;
        const context = canvas.getContext('2d')!;
        context.fillStyle = '#8a4b2a';
        context.fillRect(0, 0, 1600, 1000);
        context.fillStyle = '#f5efe6';
        context.fillRect(1000, 200, 300, 300);
        context.fillStyle = corner;
        context.fillRect(0, 0, 40, 40);

        return canvas.toDataURL('image/jpeg', 0.9);
    }, `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')}`);

    return { name, mimeType: 'image/jpeg', buffer: Buffer.from(data.split(',')[1], 'base64') };
}

/**
 * The clip of the sample website with an empty EBML element of random
 * bytes at the end, so each run uploads another file (decision 0146).
 */
function clip(name: string): { name: string; mimeType: string; buffer: Buffer } {
    const film = readFileSync('packages/themes/base/assets/examples/roasting.webm');
    const filler = Buffer.from([0xec, 0x84, ...Array.from({ length: 4 }, () => Math.floor(Math.random() * 256))]);

    return { name, mimeType: 'video/webm', buffer: Buffer.concat([film, filler]) };
}

test('uploads a video in parts and asks for a file every browser plays', async ({ page }) => {
    const name = `roestung-${unique()}`;
    await signIn(page, '/cms/media');
    await page.waitForFunction(() => customElements.get('fb-upload') !== undefined);

    // Small parts, as on a server with a small post_max_size (decision 0177).
    await page.evaluate(() => document.querySelector('meta[name="fb-upload-part"]')?.setAttribute('content', '4096'));
    const parts: string[] = [];
    page.on('request', (request) => {
        if (request.method() === 'POST' && new URL(request.url()).pathname === '/cms/uploads') {
            parts.push(request.url());
        }
    });

    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await chooser).setFiles(clip(`${name}.webm`));
    await expect(page.getByText('Die Dateien sind hochgeladen.')).toBeVisible();
    expect(parts.length).toBeGreaterThanOrEqual(3);

    await page.getByRole('link', { name: `${name}.webm` }).click();
    await expect(page.getByRole('heading', { name: `${name}.webm` })).toBeVisible();
    await expect(page.getByText('WebM (vp9) · 640 × 360 px')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Weitere Dateien' })).toBeVisible();
    await expect(page.getByText('Ergänz eine Datei als MP4 mit H.264 (avc1).')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Datei hinzufügen' })).toBeVisible();
    await expect(page.locator('fb-focus')).toHaveCount(0);
});

test('uploads an image, sets its focus and shows it on a published page', async ({ page, browser }) => {
    const name = `hafen-${unique()}`;
    await signIn(page, '/cms/media');
    await expect(page.getByRole('heading', { level: 1, name: 'Medien' })).toBeVisible();

    // Upload with the button and the file dialog of the browser, once the
    // script runs (before that the button does nothing).
    await page.waitForFunction(() => customElements.get('fb-upload') !== undefined);
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    const file = await photo(page, `${name}.jpg`);
    await (await chooser).setFiles(file);
    await expect(page.getByText('Die Dateien sind hochgeladen.')).toBeVisible();
    const tile = page.getByRole('link', { name: `${name}.jpg` });
    await expect(tile).toBeVisible();

    // The same file again under another name is not added a second time.
    const again = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await again).setFiles({ ...file, name: `${name}-kopie.jpg` });
    await expect(page.getByRole('status').filter({ hasText: `„${name}.jpg“ liegt schon in den Medien und wurde nicht noch einmal angelegt.` })).toBeVisible();
    await expect(page.getByRole('link', { name: `${name}-kopie.jpg` })).toHaveCount(0);

    // A file that is no image says so.
    const refused = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await refused).setFiles({ name: 'notiz.html', mimeType: 'text/html', buffer: Buffer.from('<p>Kaffee</p>') });
    await expect(page.getByRole('alert')).toContainText('notiz.html: Die Datei ist weder Bild (JPEG, PNG, WebP, GIF, HEIC, SVG) noch Video (MP4, WebM) noch Dokument (PDF, Office, OpenDocument, Text, CSV, ZIP).');

    // Focus point by click, alternative text, tags.
    await tile.click();
    await expect(page.getByRole('heading', { name: `${name}.jpg` })).toBeVisible();
    const image = page.locator('fb-focus img');
    // The marker exists once the component runs, before that a click does nothing.
    await expect(page.getByRole('button', { name: /^Fokuspunkt: 50 % von links, 50 % von oben/ })).toBeVisible();
    const box = (await image.boundingBox())!;
    await image.click({ position: { x: box.width * 0.72, y: box.height * 0.35 } });
    const marker = page.getByRole('button', { name: /^Fokuspunkt: 72 % von links, 35 % von oben/ });
    await expect(marker).toBeFocused();
    await marker.press('ArrowDown');
    await expect(page.getByRole('button', { name: /^Fokuspunkt: 72 % von links, 40 % von oben/ })).toBeVisible();
    await page.getByRole('group', { name: 'Deutsch' }).getByLabel('Alternativtext').fill('Die Rösterei am Hafen');
    await page.getByLabel('Schlagwörter').fill('hafen\nröstung');
    await page.getByRole('button', { name: 'Speichern' }).click();
    await expect(page.getByText('Das Bild ist gespeichert.')).toBeVisible();
    await expect(image).toHaveAttribute('src', /\/2\/hafen-[0-9-]+-480x0-[0-9a-f]{16}\.(webp|jpg)$/);

    // On a new page: a section with the image widget, chosen in the editing mode.
    await page.goto('/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `bild-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Bild', slug, content: { fields: { title: 'Bild' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Image' }] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);

    // The script of the mode listens once the fields are editable; a click before it opens nothing.
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    const field = page.locator('main [data-fb-type="image"]:not([data-fb-part])');
    await field.click();
    const bar = page.locator('fb-editor-bar');
    const dialog = bar.getByRole('dialog', { name: 'Bild auswählen' });
    await dialog.getByLabel('Suchen').fill(name);
    await dialog.getByRole('button', { name: `${name}.jpg` }).click();
    await expect(dialog.getByRole('button', { name: `${name}.jpg` })).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(field.locator('img')).toHaveAttribute('alt', 'Die Rösterei am Hafen');
    await expect(field).toBeFocused();

    // Not public before the page is published.
    const guest = await browser.newPage();
    const preview = await field.locator('img').getAttribute('src');
    expect((await guest.request.get(preview!)).status()).toBe(404);

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.publish', { ids: [id] })).status).toBe(200);
    await guest.goto(`/${slug}`);
    const picture = guest.locator('.base-image picture');
    await expect(picture.locator('source').first()).toHaveAttribute('srcset', /\/media\/[0-9A-Z]{26}\/2\/hafen-[0-9-]+-160x0-[0-9a-f]{16}\.\w+ 160w/);
    const visible = picture.locator('img');
    await expect(visible).toHaveAttribute('alt', 'Die Rösterei am Hafen');
    await visible.scrollIntoViewIfNeeded();
    await expect.poll(() => visible.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const fallback = await visible.getAttribute('src');
    const response = await guest.request.get(fallback!);
    expect(response.status()).toBe(200);
    expect(response.headers()['cache-control']).toContain('immutable');
    await guest.close();

    // Clean up: the page goes, the image stays in the library.
    expect((await action(page, 'page.unpublish', { id })).status).toBe(200);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});

test('takes a photo dropped on the placeholder of an image, several on a gallery', async ({ page }) => {
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `ablegen-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Ablegen', slug, content: { fields: { title: 'Ablegen' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [
                { block: 'frootbox/theme-base/Image' },
                { block: 'frootbox/theme-base/Gallery', fields: { items: [{}, {}] } },
            ] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');

    // An image not chosen yet shows a placeholder in the size of its place (decision 0420).
    const field = page.locator('.base-image [data-fb-type="image"]:not([data-fb-part])');
    await expect(field).toHaveAttribute('data-fb-empty', '');
    const placeholder = field.locator('img[data-fb-placeholder-image]');
    await expect(placeholder).toBeVisible();
    expect(await placeholder.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

    /** Drops files on an element, as the browser does from the desktop. */
    const dropOn = async (target: typeof field, files: { name: string; mimeType: string; buffer: Buffer }[]) => {
        const transfer = await page.evaluateHandle((items) => {
            const data = new DataTransfer();

            for (const item of items) {
                data.items.add(new File([Uint8Array.from(atob(item.base64), (char) => char.charCodeAt(0))], item.name, { type: item.mimeType }));
            }

            return data;
        }, files.map((file) => ({ name: file.name, mimeType: file.mimeType, base64: file.buffer.toString('base64') })));
        await target.dispatchEvent('dragover', { dataTransfer: transfer });
        await expect(target).toHaveAttribute('data-fb-dropping', '');
        await target.dispatchEvent('drop', { dataTransfer: transfer });
    };

    const name = `tropfen-${unique()}`;
    const savedField = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await dropOn(field, [await photo(page, `${name}.jpg`)]);
    await savedField;
    await expect(field).not.toHaveAttribute('data-fb-empty');
    await expect(field.locator('img')).toHaveAttribute('src', /\/media\//);
    await expect(field.locator('img[data-fb-placeholder-image]')).toHaveCount(0);

    // A text file is not an image.
    await dropOn(field, [{ name: 'notiz.txt', mimeType: 'text/plain', buffer: Buffer.from('Hallo') }]);
    await expect(page.locator('fb-editor-bar').getByText('Hierher passen nur Bilder.')).toBeVisible();

    // Several photos on one picture of the gallery: the first fills it, the others become entries after it.
    const gallery = page.locator('.base-gallery');
    await expect(gallery.locator('.base-gallery__item')).toHaveCount(2);
    const first = gallery.locator('.base-gallery__item').first().locator('[data-fb-type="image"]:not([data-fb-part])');
    await dropOn(first, [await photo(page, `${name}-a.jpg`), await photo(page, `${name}-b.jpg`), await photo(page, `${name}-c.jpg`)]);
    await expect(page.locator('.base-gallery .base-gallery__item')).toHaveCount(4);
    await expect(page.locator('.base-gallery .base-gallery__item img:not([data-fb-placeholder-image])')).toHaveCount(3);
    await expect(page.locator('.base-gallery .base-gallery__item').nth(3).locator('img[data-fb-placeholder-image]')).toHaveCount(1);

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});

test('takes an image pasted from the clipboard on the field under the mouse and in the dialog', async ({ page }) => {
    await signIn(page, '/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `einfuegen-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Einfügen', slug, content: { fields: { title: 'Einfügen' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [
                { block: 'frootbox/theme-base/Image' },
                { block: 'frootbox/theme-base/Gallery', fields: { items: [{}] } },
            ] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const id: string = created.body.data.id;
    await page.goto(`/cms/pages/${id}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page).toHaveURL(`/${slug}`);
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');

    /** Pastes a file at the element with the focus, as Cmd+V does with a screenshot in the clipboard (decision 0421). */
    const paste = async (file: { name: string; mimeType: string; buffer: Buffer }) => {
        await page.evaluate((item) => {
            const data = new DataTransfer();
            data.items.add(new File([Uint8Array.from(atob(item.base64), (char) => char.charCodeAt(0))], item.name, { type: item.mimeType }));
            let target: Element | null = document.activeElement ?? document.body;

            while (target?.shadowRoot?.activeElement) {
                target = target.shadowRoot.activeElement;
            }

            target!.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true, composed: true }));
        }, { name: file.name, mimeType: file.mimeType, base64: file.buffer.toString('base64') });
    };

    const name = `ablage-${unique()}`;

    // On the placeholder under the mouse, with nothing focused.
    const field = page.locator('.base-image [data-fb-type="image"]:not([data-fb-part])');
    await expect(field).toHaveAttribute('data-fb-empty', '');
    await field.hover();
    const savedField = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await paste(await photo(page, `${name}.jpg`));
    await savedField;
    await expect(field).not.toHaveAttribute('data-fb-empty');
    await expect(field.locator('img')).toHaveAttribute('src', /\/media\//);

    // Typing in the title, a pasted image does not go to the field under the mouse.
    await page.locator('h1[data-fb-field="title"]').focus();
    const picture = page.locator('.base-gallery__item [data-fb-type="image"]:not([data-fb-part])');
    await picture.hover();
    await paste(await photo(page, `${name}-ignoriert.jpg`));
    await expect(picture).toHaveAttribute('data-fb-empty', '');

    // In the open dialog the pasted image is uploaded and chosen.
    await picture.click();
    const dialog = page.locator('fb-editor-bar').getByRole('dialog', { name: 'Bild auswählen' });
    await expect(dialog).toBeVisible();
    await paste(await photo(page, `${name}-dialog.jpg`));
    await expect(dialog.getByRole('button', { name: `${name}-dialog.jpg` })).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(picture).not.toHaveAttribute('data-fb-empty');
    await expect(picture.locator('img')).toHaveAttribute('src', /\/media\//);

    await page.goto(`/cms/pages/${id}`);
    expect((await action(page, 'page.delete', { id })).status).toBe(200);
});

test('labels an image made with AI and shows a badge to visitors', async ({ page, browser }) => {
    const name = `kunst-${unique()}`;
    await signIn(page, '/cms/media');
    await page.waitForFunction(() => customElements.get('fb-upload') !== undefined);
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await chooser).setFiles(await photo(page, `${name}.jpg`));
    await expect(page.getByText('Die Dateien sind hochgeladen.')).toBeVisible();

    // The label in the details of the medium (decision 0251).
    await page.getByRole('link', { name: `${name}.jpg` }).click();
    await expect(page.getByRole('heading', { name: `${name}.jpg` })).toBeVisible();
    const id = page.url().match(/\/cms\/media\/([0-9A-Z]{26})/)![1];
    await page.getByLabel('KI', { exact: true }).selectOption({ label: 'Mit KI erzeugt' });
    await page.getByRole('button', { name: 'Speichern' }).click();
    await expect(page.getByText('Das Bild ist gespeichert.')).toBeVisible();

    await page.goto('/cms/media?ai=1');
    await expect(page.getByRole('link', { name: `${name}.jpg` })).toContainText('KI');

    // On a published page, visitors see the badge on the image.
    await page.goto('/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `ki-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'KI-Bild', slug, content: { fields: { title: 'KI-Bild' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Image', fields: { image: { media: id, alt: 'Ein Bild aus der KI' } } }] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const pageId: string = created.body.data.id;
    expect((await action(page, 'page.publish', { ids: [pageId] })).status).toBe(200);

    // axe needs a page of its own context.
    const context = await browser.newContext();
    const guest = await context.newPage();
    await guest.goto(`/${slug}`);
    const badge = guest.locator('.base-image .ai-image__badge');
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText('KIMit KI erzeugt');
    await expect(guest.locator('.ai-image__label')).toHaveCSS('clip-path', 'inset(50%)');
    const results = await (await axeBuilder(guest)).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).include('.base-image').analyze();
    expect(results.violations).toEqual([]);
    await context.close();

    // The dialog "Choose an image" shows the label of the medium.
    await page.goto(`/cms/pages/${pageId}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    await page.locator('main [data-fb-type="image"]:not([data-fb-part])').click();
    const dialog = page.locator('fb-editor-bar').getByRole('dialog', { name: 'Bild auswählen' });
    await expect(dialog.getByRole('combobox', { name: 'KI', exact: true })).toHaveValue('generated');
    await expect(page.locator('main .ai-image__badge')).toBeVisible();

    // Changed there, the badge on the page follows without reloading it.
    await dialog.getByRole('combobox', { name: 'KI', exact: true }).selectOption('none');
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator('main [data-fb-type="image"]:not([data-fb-part]) img')).toBeVisible();
    await expect(page.locator('main .ai-image__badge')).toHaveCount(0);

    await page.goto(`/cms/pages/${pageId}`);
    expect((await action(page, 'page.unpublish', { id: pageId })).status).toBe(200);
    expect((await action(page, 'page.delete', { id: pageId })).status).toBe(200);
});

test('sets the focus point, the alternative text and the part from the buttons at the image', async ({ page }) => {
    const name = `fokus-${unique()}`;
    await signIn(page, '/cms/media');
    await page.waitForFunction(() => customElements.get('fb-upload') !== undefined);
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Hochladen' }).click();
    await (await chooser).setFiles(await photo(page, `${name}.jpg`));
    await expect(page.getByText('Die Dateien sind hochgeladen.')).toBeVisible();
    await page.getByRole('link', { name: `${name}.jpg` }).click();
    await expect(page.getByRole('heading', { name: `${name}.jpg` })).toBeVisible();
    const id = page.url().match(/\/cms\/media\/([0-9A-Z]{26})/)![1];

    await page.goto('/cms/pages');
    const start = await page.locator('#page-tree .fb-tree__item').first().getAttribute('data-id');
    const slug = `fokus-${unique()}`;
    const created = await action(page, 'page.create', {
        layout: 'frootbox/theme-base/Page',
        parentId: start,
        translations: { de: { title: 'Fokus', slug, content: { fields: { title: 'Fokus' }, areas: { main: [
            { block: 'frootbox/theme-base/Section', areas: { first: [{ block: 'frootbox/theme-base/Image', fields: { image: { media: id } } }] } },
        ] } } } },
    });
    expect(created.status).toBe(200);
    const pageId: string = created.body.data.id;

    await page.goto(`/cms/pages/${pageId}`);
    await page.getByRole('button', { name: 'Auf der Website bearbeiten' }).click();
    await expect(page.locator('h1[data-fb-field="title"]')).toHaveAttribute('contenteditable', 'plaintext-only');
    const bar = page.locator('fb-editor-bar');
    const field = page.locator('main [data-fb-type="image"]:not([data-fb-part])');

    // The label of the image has them as buttons (decisions 0346, 0427); the image is required, so no remove.
    await field.hover();
    const tools = bar.getByRole('toolbar', { name: 'Feld Bild' });
    await expect(tools.getByRole('button')).toHaveCount(4);
    // A tall image near the top carries its label at its lower edge; the keyboard reaches it anyway.
    await field.focus();
    await page.keyboard.press('Alt+F10');
    await expect(tools.getByRole('button', { name: 'Bild ändern' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(tools.getByRole('button', { name: 'Fokuspunkt setzen' })).toBeFocused();
    await page.keyboard.press('Enter');
    const dialog = bar.getByRole('dialog', { name: 'Bild auswählen' });
    const marker = dialog.getByRole('button', { name: /^Fokuspunkt: 50 % von links, 50 % von oben$/ });
    await expect(marker).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowUp');
    await expect(dialog.getByRole('button', { name: 'Fokuspunkt: 70 % von links, 45 % von oben' })).toBeFocused();

    // It goes to the medium, and the page shows the new cut.
    const updated = page.waitForResponse((response) => response.url().endsWith('/media.update') && response.ok());
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await updated).request().postDataJSON()).toMatchObject({ id, focusX: 0.7, focusY: 0.45 });
    await expect(dialog).toBeHidden();
    await expect(page.locator('main .base-image img')).toHaveAttribute('style', /object-position: 70% 45%/);

    // The other button starts at the alternative text.
    await field.focus();
    await page.keyboard.press('Alt+F10');
    await page.keyboard.press('ArrowRight');
    await expect(tools.getByRole('button', { name: 'Alternativtext' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(dialog.getByRole('textbox', { name: 'Alternativtext' })).toBeFocused();
    await page.keyboard.type('Rösterei von innen');
    const save = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await save).request().postDataJSON().value).toMatchObject({ media: id, alt: 'Rösterei von innen' });
    await expect(page.locator('main .base-image img')).toHaveAttribute('alt', 'Rösterei von innen');

    // The last one crops the image at this place only (decision 0427), with the keyboard as well.
    await field.focus();
    await page.keyboard.press('Alt+F10');

    for (let step = 0; step < 3; step++) {
        await page.keyboard.press('ArrowRight');
    }

    await expect(tools.getByRole('button', { name: 'Zuschneiden' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(dialog.getByRole('button', { name: 'Ausschnitt: 0 % von links, 0 % von oben, 100 % breit, 100 % hoch' })).toBeFocused();

    for (let step = 0; step < 50; step++) {
        await page.keyboard.press('Shift+ArrowLeft');
    }

    for (let step = 0; step < 10; step++) {
        await page.keyboard.press('ArrowRight');
    }

    await expect(dialog.getByRole('button', { name: 'Ausschnitt: 10 % von links, 0 % von oben, 50 % breit, 100 % hoch' })).toBeFocused();
    expect((await (await axeBuilder(page)).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).include('fb-editor-bar').analyze()).violations).toEqual([]);
    // Escape leaves the frame first, the preview shows the part.
    await page.keyboard.press('Escape');
    await expect(dialog.getByRole('button', { name: 'Zuschneiden' })).toBeFocused();
    await expect(dialog.getByText('Nur an dieser Stelle zugeschnitten')).toBeVisible();

    const cropped = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await cropped).request().postDataJSON().value).toMatchObject({ media: id, alt: 'Rösterei von innen', crop: { x: 0.1, y: 0, width: 0.5, height: 1 } });
    const image = page.locator('main .base-image img');
    await expect(image).toHaveAttribute('src', /-c1000_0_5000_10000-[0-9a-f]{16}\./);
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);

    // "Whole image" takes the part away again.
    await field.focus();
    await page.keyboard.press('Alt+F10');

    for (let step = 0; step < 3; step++) {
        await page.keyboard.press('ArrowRight');
    }

    await page.keyboard.press('Enter');
    await expect(dialog.getByRole('button', { name: 'Ausschnitt: 10 % von links, 0 % von oben, 50 % breit, 100 % hoch' })).toBeFocused();
    await page.keyboard.press('Escape');
    await dialog.getByRole('button', { name: 'Ganzes Bild' }).click();
    const whole = page.waitForResponse((response) => response.url().endsWith('/page.update-field') && response.ok());
    await dialog.getByRole('button', { name: 'Übernehmen' }).click();
    expect((await whole).request().postDataJSON().value.crop).toBeUndefined();
    await expect(image).not.toHaveAttribute('src', /-c[0-9_]+-/);

    await page.goto(`/cms/pages/${pageId}`);
    expect((await action(page, 'page.delete', { id: pageId })).status).toBe(200);
});
