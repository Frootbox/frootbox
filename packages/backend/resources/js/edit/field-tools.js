/**
 * Buttons on the tab of a field, by field type (decision 0150). A factory
 * gets the field and the bar and returns its buttons:
 *
 *     { icon: 'external', label: 'Open the link', title?, run(), disabled?, tone? }
 *
 * or a choice, shown as a select:
 *
 *     { label: 'Size', choices: [{ value: '', label: 'Normal' }, …], value: '', change(value) }
 *
 * Field types of extensions add theirs with
 * customElements.get('fb-editor-bar').fieldTools('acme/shop/price', factory).
 * Clicking the field still edits it; the buttons are further ways.
 */

import { writable } from './writing.js';

const FACTORIES = new Map();

export function registerFieldTools(type, factory) {
    FACTORIES.set(type, [...(FACTORIES.get(type) ?? []), factory]);
}

/** The buttons of a field, none for types without any. */
export function toolsOf(field, bar) {
    return (FACTORIES.get(field.dataset.fbType) ?? []).flatMap((factory) => factory(field, bar) ?? []);
}

/** The address a link field leads to, from its element as visitors get it. */
export function linkOf(field) {
    const anchor = field.closest('a[href]') ?? field.querySelector('a[href]');

    return anchor ? new URL(anchor.getAttribute('href'), location.href) : null;
}

/**
 * Follows a link: a page of this website in the same tab, where the
 * editing mode goes on; another address, or on request, in a new tab.
 */
export function follow(url, newTab = false) {
    if (!url) {
        return;
    }

    if (newTab || url.origin !== location.origin) {
        window.open(url.href, '_blank', 'noopener');
    } else {
        location.assign(url.href);
    }
}

function removable(field) {
    return field.hasAttribute('data-fb-optional') && field.dataset.fbValue !== undefined;
}

registerFieldTools('link', (field, bar) => {
    const labels = bar.labels;
    const url = linkOf(field);

    return [
        { icon: 'pencil', label: labels.editLink, run: () => bar.editing?.editLink(field) },
        { icon: 'external', label: labels.openLink, title: labels.openLinkHint, run: () => follow(url), disabled: !url },
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeLink, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});

registerFieldTools('image', (field, bar) => {
    const labels = bar.labels;
    const chosen = field.dataset.fbValue !== undefined;
    // An SVG has no focus point, it is never cut (decisions 0346, 0427).
    const svg = field.querySelector('img')?.getAttribute('src')?.split('?')[0].endsWith('.svg') ?? false;

    return [
        { icon: 'image', label: chosen ? labels.imageChosen : labels.chooseImage, run: () => bar.editing?.editImage(field) },
        // Shortcuts into the same dialog (decision 0346).
        ...(chosen ? [{ icon: 'alt', label: labels.altHere, run: () => bar.editing?.editImage(field, 'alt') }] : []),
        ...(chosen && !svg && bar.config.mayUpdateMedia ? [{ icon: 'focus', label: labels.setFocusPoint, run: () => bar.editing?.editImage(field, 'focus') }] : []),
        // The part shown here is a value of the place, no right to change media needed (decision 0427).
        ...(chosen && !svg ? [{ icon: 'crop', label: labels.cropImage, run: () => bar.editing?.editImage(field, 'crop') }] : []),
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeImage, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});

// A plain text field of a page may have a text size of the theme (decision 0399).
registerFieldTools('text', (field, bar) => {
    const offered = (field.dataset.fbSizes ?? '').split(' ').filter(Boolean);
    const sizes = (bar.config.textSizes ?? []).filter((size) => offered.includes(size.name));

    if (sizes.length === 0 || field.dataset.fbSite !== undefined || field.dataset.fbObject !== undefined || !bar.config.page) {
        return [];
    }

    return [{
        label: bar.labels.textSize,
        choices: [{ value: '', label: bar.labels.normalSize }, ...sizes.map((size) => ({ value: size.name, label: size.label }))],
        value: offered.includes(field.dataset.fbSize) ? field.dataset.fbSize : '',
        change: (value) => bar.editing?.size(field, value || null),
    }];
});

// Texts empty an optional field with a value (decision 0346); rich text has its toolbar besides.
// The AI writes a text of the page when it is there for the person (decision 0430).
for (const type of ['headline', 'text', 'richtext']) {
    registerFieldTools(type, (field, bar) => [
        ...(writable(field, bar) ? [{ icon: 'sparkles', label: bar.labels.aiWriteField, run: () => bar.writing?.open(field) }] : []),
        ...(removable(field) ? [{ icon: 'eraser', label: bar.labels.clearField, run: () => bar.editing?.clear(field), tone: 'danger' }] : []),
    ]);
}

registerFieldTools('video', (field, bar) => {
    const labels = bar.labels;

    return [
        { icon: 'video', label: field.dataset.fbValue === undefined ? labels.chooseVideo : labels.videoChosen, run: () => bar.editing?.editImage(field) },
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeVideo, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});

registerFieldTools('file', (field, bar) => {
    const labels = bar.labels;

    return [
        { icon: 'file', label: field.dataset.fbValue === undefined ? labels.chooseDocument : labels.documentChosen, run: () => bar.editing?.editImage(field) },
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeDocument, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});

// Raw HTML opens a dialog, only for those with the permission (decision 0403).
registerFieldTools('html', (field, bar) => {
    const labels = bar.labels;

    if (!bar.config.mayEditHtml) {
        return [];
    }

    return [
        { icon: 'code', label: labels.editHtml, run: () => bar.editing?.editHtml(field) },
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeHtml, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});

registerFieldTools('icon', (field, bar) => {
    const labels = bar.labels;

    return [
        { icon: 'symbol', label: labels.chooseIcon, run: () => bar.editing?.editIcon(field) },
        ...(removable(field) ? [{ icon: 'trash', label: labels.removeIcon, run: () => bar.editing?.save(field, null), tone: 'danger' }] : []),
    ];
});
