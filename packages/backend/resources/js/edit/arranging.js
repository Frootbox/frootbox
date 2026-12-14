import { css, html, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { endFromEnd } from './edges.js';
import { entryAt, fieldsOf, markEntries, ownerOf, sideBySide } from './entries.js';
import { icon } from './icons.js';
import { lineAt } from './dragging.js';
import { linkHref, linkValue } from './links.js';

/**
 * Arranging blocks on the website (decision 0123): buttons at the block
 * under the pointer or focus, a dialog to pick a new block and a side
 * panel with variant, options, fields and list entries. Every change is
 * one action; after it the page loads again and the focus goes back to
 * the block, so the page always looks the way visitors get it.
 */

const RESTORE = 'fb-edit-restore:';
const BLOCK = '[data-fb-block]';
const PANEL_FIELDS = ['headline', 'text', 'link', 'image', 'video', 'icon', 'file'];

/** Up to this many blocks the picker shows them without groups (decision 0148). */
const FEW_BLOCKS = 8;

/** Entries of the history in the panel; the backend shows all (decision 0174). */
const HISTORY_ENTRIES = 20;

/** Entries above the groups of the picker; group names never start with a hash (decision 0202). */
const SITE_GROUP = '#site';
const ALL_GROUP = '#all';

/** The symbol of a group, for blocks without a preview. */
const GROUP_ICONS = { header: 'header', heading: 'heading', text: 'text', media: 'image', teaser: 'teaser', callout: 'callout', list: 'list', form: 'form', structure: 'columns' };

/**
 * The preview of a block or variant (decision 0148): an SVG drawn in the
 * colours of the website through <use>, so it inherits the tokens of the
 * page, a picture, or else the symbol of its group. Previews are
 * decoration; the title stays text.
 */
export function preview(url, group) {
    if (!url) {
        return html`<span class="preview none">${icon(GROUP_ICONS[group] ?? 'block')}</span>`;
    }

    if (new URL(url, location.href).pathname.endsWith('.svg')) {
        return html`<span class="preview"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false"><use href="${url}#preview"></use></svg></span>`;
    }

    return html`<span class="preview"><img src=${url} alt="" loading="lazy" decoding="async"></span>`;
}

/** The block around an element, null for the layout. */
function parentOf(element) {
    return element.parentElement?.closest(BLOCK) ?? null;
}

/** The blocks of the same area of the same parent, in their order. */
function siblingsOf(parent, area) {
    const blocks = (parent ?? document).querySelectorAll(`${BLOCK}[data-fb-area="${CSS.escape(area)}"]`);

    return [...blocks].filter((block) => parentOf(block) === parent);
}

/** A block of the content by its id, at any depth, the view of a plugin included (decision 0232). */
function findBlock(node, id) {
    if (node?.plugin?.id === id) {
        return node.plugin;
    }

    for (const blocks of Object.values(node?.areas ?? {})) {
        for (const block of Array.isArray(blocks) ? blocks : []) {
            if (block?.id === id) {
                return block;
            }

            const inner = findBlock(block, id);

            if (inner) {
                return inner;
            }
        }
    }

    return null;
}

function readRestore(key) {
    try {
        const value = sessionStorage.getItem(key);
        sessionStorage.removeItem(key);

        return value ? JSON.parse(value) : null;
    } catch {
        return null;
    }
}

function writeRestore(key, value) {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
        // The focus then stays where the browser puts it.
    }
}

/**
 * The value of a headline with parts after one input changed (decision
 * 0415): the heading itself with text (null keeps it), or one part. Empty
 * parts go; with none left the value is the text alone.
 */
export function headlineValue(text, current, part, partText) {
    const object = current && typeof current === 'object' ? { ...current } : { text: typeof current === 'string' ? current : null };

    if (text !== null || part === null) {
        object.text = text;
    }

    if (part !== null) {
        object[part] = partText;
    }

    const parts = Object.fromEntries(Object.entries(object).filter(([key, item]) => key !== 'text' && typeof item === 'string' && item.trim() !== ''));

    if (Object.keys(parts).length === 0) {
        return object.text ?? null;
    }

    return object.text === null || object.text === undefined ? parts : { text: object.text, ...parts };
}

/** How a list entry is named in the panel: its first text, else its number. */
function entryLabel(entry, fields, number, labels) {
    for (const field of fields) {
        // A headline with parts holds its text in an object (decision 0415).
        const value = field.type === 'headline' && entry?.[field.name] && typeof entry[field.name] === 'object' ? entry[field.name].text : entry?.[field.name];

        if ((field.type === 'headline' || field.type === 'text') && typeof value === 'string' && value.trim() !== '') {
            return value.replace(/\s*\n\s*/g, ' ');
        }
    }

    return labels.entry.replace('{number}', String(number));
}

/** The room the buttons of a block take above its top end. */
const TOOLS_HEIGHT = 48;

export const arrangingStyles = css`
    .block-tools {
        position: absolute;
        display: flex;
        align-items: center;
        gap: var(--fb-space-0);
        padding: var(--fb-space-0);
        pointer-events: auto;
        background: var(--fb-surface);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        box-shadow: var(--fb-shadow-sm);
        translate: 0 -100%;
    }

    .block-tools.inside { translate: none; }

    /* Inside the corner of the entry, so it does not cover the buttons of the block. */
    .entry-tools { margin-inline-end: var(--fb-space-1); translate: 0 var(--fb-space-1); }

    .block-tools button {
        justify-content: center;
        min-inline-size: var(--fb-size-control-sm);
        padding-inline: var(--fb-space-1);
    }

    .block-tools button[disabled] { cursor: default; opacity: 0.4; }
    .block-tools .note { white-space: nowrap; }

    /* Asking before deleting: the question with room, then two buttons with text. */
    .block-tools.confirming { gap: var(--fb-space-1); padding-inline-start: var(--fb-space-3); }

    .block-tools.confirming .note {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-2);
        margin-inline-end: var(--fb-space-2);
        font-size: var(--fb-text-sm);
    }

    .block-tools.confirming .note .icon { color: var(--fb-danger-text); }
    .block-tools.confirming button.text { padding-inline: var(--fb-space-3); font-size: var(--fb-text-sm); }

    dialog.picker { inline-size: min(100% - var(--fb-space-8), var(--fb-size-form)); }
    dialog.picker.grouped { inline-size: min(100% - var(--fb-space-8), var(--fb-size-content)); }

    .picker-body {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: var(--fb-space-4);
        align-items: start;
    }

    /* Same height for every group, so the dialog does not jump. */
    .grouped .picker-body {
        grid-template-columns: auto minmax(0, 1fr);
        block-size: min(60vh, calc(var(--fb-space-16) * 8));
    }

    .grouped .picker-body > ul { max-block-size: 100%; }

    @media (max-width: 40rem) {
        .grouped .picker-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
        .grouped .picker-groups { display: flex; overflow-x: auto; }
        .grouped .picker-groups button { white-space: nowrap; }

        .grouped .picker-groups .lead + li:not(.lead) {
            margin-block-start: 0;
            padding-block-start: 0;
            border-block-start: 0;
            margin-inline-start: var(--fb-space-1);
            padding-inline-start: var(--fb-space-1);
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
        }
    }

    .picker-groups, .picker-cards {
        margin: 0;
        padding: var(--fb-space-1);
        overflow-y: auto;
        list-style: none;
        max-block-size: min(60vh, calc(var(--fb-space-16) * 8));
    }

    .picker-groups { display: grid; align-content: start; gap: var(--fb-space-0); }

    .picker-groups button {
        justify-content: space-between;
        gap: var(--fb-space-4);
        inline-size: 100%;
        border-color: transparent;
        font-weight: var(--fb-weight-regular);
        text-align: start;
    }

    .picker-groups button[aria-pressed="true"] {
        background: var(--fb-accent-soft);
        color: var(--fb-accent-text);
        font-weight: var(--fb-weight-semibold);
    }

    .picker-groups .count { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

    /* A line between "For this website" and "Show all" and the groups (decision 0202). */
    .picker-groups .lead + li:not(.lead) {
        margin-block-start: var(--fb-space-1);
        padding-block-start: var(--fb-space-1);
        border-block-start: var(--fb-size-border) solid var(--fb-border);
    }

    .picker-cards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(calc(var(--fb-space-16) * 3), 1fr));
        gap: var(--fb-space-3);
        align-content: start;
    }

    .picker-cards button {
        display: grid;
        align-content: start;
        gap: var(--fb-space-1);
        inline-size: 100%;
        block-size: 100%;
        padding: var(--fb-space-2);
        border-color: var(--fb-border);
        text-align: start;
    }

    .picker-cards small {
        color: var(--fb-text-muted);
        font-weight: var(--fb-weight-regular);
        line-height: var(--fb-leading-snug);
    }

    /* 16:10, cut at the bottom; it shows the website's own colours, so it gets a frame. */
    .preview {
        display: grid;
        place-items: center;
        overflow: hidden;
        aspect-ratio: 16 / 10;
        margin-block-end: var(--fb-space-1);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-surface-2);
        color: var(--fb-text-muted);
    }

    .preview svg:not(.icon), .preview img {
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
        object-position: top;
    }

    .preview.none .icon { inline-size: var(--fb-space-8); block-size: var(--fb-space-8); }

    .panel label.choice .preview { inline-size: 100%; margin: 0; }

    .panel {
        position: absolute;
        inset-block-start: var(--fb-space-4);
        inset-block-end: calc(var(--bar-block-size, 0px) + 2 * var(--fb-space-4));
        inset-inline-end: var(--fb-space-4);
        display: flex;
        flex-direction: column;
        inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-narrow));
        pointer-events: auto;
        background: var(--fb-surface);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-lg);
        box-shadow: var(--fb-shadow-lg);
    }

    .panel header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--fb-space-2);
        padding: var(--fb-space-3) var(--fb-space-3) var(--fb-space-3) var(--fb-space-5);
        border-block-end: var(--fb-size-border) solid var(--fb-border);
    }

    .panel h2 {
        margin: 0;
        font-size: var(--fb-text-lg);
        font-weight: var(--fb-weight-bold);
    }

    .panel h2:focus { outline: none; }

    .panel form {
        display: grid;
        align-content: start;
        gap: var(--fb-space-5);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .panel fieldset {
        display: grid;
        gap: var(--fb-space-3);
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    .panel legend, .panel h3 {
        margin: 0 0 var(--fb-space-2);
        padding: 0;
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        letter-spacing: var(--fb-tracking-caps);
        text-transform: uppercase;
    }

    .block-tools button.drag { cursor: grab; touch-action: none; }

    .panel .tabs {
        display: flex;
        gap: var(--fb-space-1);
        padding: var(--fb-space-1);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    /* Like ui.segmented: equal parts, the label in the middle of each. */
    .panel .tabs [role="tab"] {
        flex: 1;
        justify-content: center;
        text-align: center;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-1) var(--fb-space-3);
        border: 0;
        border-radius: var(--fb-radius-sm);
        background: none;
        color: var(--fb-text-muted);
        font: inherit;
        font-weight: var(--fb-weight-semibold);
        cursor: pointer;
    }

    .panel .tabs [role="tab"]:hover { color: var(--fb-text); }

    .panel .tabs [role="tab"][aria-selected="true"] { background: var(--fb-surface); color: var(--fb-text); box-shadow: var(--fb-shadow-sm); }

    .panel .tabs [role="tab"]:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }

    .panel .tab-panel { display: grid; gap: var(--fb-space-5); }

    .panel label { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }
    .panel label.check { display: flex; align-items: flex-start; gap: var(--fb-space-2); }

    /* Radio, preview and text each in a column of their own, so they line up from one variant to the next. */
    .panel label.choice {
        grid-template-columns: auto minmax(0, 1fr);
        align-items: start;
        gap: var(--fb-space-2);
    }

    .panel label.choice:has(.preview) { grid-template-columns: auto calc(var(--fb-space-16) * 1.5) minmax(0, 1fr); }
    .panel label.choice span { display: grid; gap: var(--fb-space-0); }
    .panel label.choice small { color: var(--fb-text-muted); font-weight: var(--fb-weight-regular); }
    .panel .choices { display: grid; gap: var(--fb-space-1); }
    .panel .choices > span { font-weight: var(--fb-weight-semibold); }
    .panel .choices label.check { font-weight: var(--fb-weight-regular); }

    .panel input[type="text"], .panel input[type="number"], .panel select, .panel textarea {
        min-block-size: var(--fb-size-control);
        padding: var(--fb-space-2) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
    }

    .panel textarea { resize: vertical; line-height: var(--fb-leading-normal); }

    .panel input[type="checkbox"], .panel input[type="radio"] {
        inline-size: var(--fb-size-check);
        block-size: var(--fb-size-check);
        margin: 0;
        accent-color: var(--fb-accent);
    }

    .panel :is(input, select, textarea):focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    .panel .link-field {
        justify-content: space-between;
        min-block-size: var(--fb-size-control);
        border-color: var(--fb-border-strong);
        font-weight: var(--fb-weight-regular);
    }

    .panel .icon-choice svg {
        flex: none;
        inline-size: var(--fb-space-6);
        block-size: var(--fb-space-6);
    }

    .entries {
        display: grid;
        gap: var(--fb-space-2);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .entries > li {
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
    }

    .entries .entry-head {
        display: flex;
        align-items: center;
        gap: var(--fb-space-0);
        padding: var(--fb-space-1);
    }

    .entries .entry-toggle {
        display: flex;
        flex: 1;
        align-items: center;
        gap: var(--fb-space-2);
        min-inline-size: 0;
        padding-inline: var(--fb-space-2);
        font-weight: var(--fb-weight-regular);
        text-align: start;
    }

    .entries .entry-toggle span, span.entry-toggle {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .entries .entry-fields { display: grid; gap: var(--fb-space-3); padding: var(--fb-space-2) var(--fb-space-3) var(--fb-space-3); }
    .entries .entry-head button:not(.entry-toggle) { min-inline-size: var(--fb-size-control-sm); justify-content: center; padding-inline: var(--fb-space-1); }
    .entries .entry-head button[disabled] { cursor: default; opacity: 0.4; }
    .panel .add { justify-self: start; border-color: var(--fb-border); }

    /* The history of a block (decision 0174). */
    .panel .history { display: grid; gap: var(--fb-space-4); margin: 0; padding: 0; list-style: none; }
    .panel .history li { display: grid; gap: var(--fb-space-2); }
    .panel .history p { margin: 0; }
    .panel .history-title { font-weight: var(--fb-weight-semibold); }
    .panel .history-badge { color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }
    .panel .change { display: grid; gap: var(--fb-space-1); }
    .panel .change :is(.old, .new) {
        padding-inline-start: var(--fb-space-2);
        border-inline-start: calc(var(--fb-size-border) * 2) solid currentcolor;
        white-space: pre-line;
        overflow-wrap: anywhere;
    }
    .panel .change .old { color: var(--fb-danger-text); text-decoration: line-through; }
    .panel .change .new { color: var(--fb-success-text); }
    .panel .history-link { justify-self: start; border-color: var(--fb-border); }

    /* The objects of a plugin at its block (decision 0412). */
    .panel .objects-new { justify-self: start; display: inline-flex; align-items: center; gap: var(--fb-space-2); }
    .panel .objects-new svg { inline-size: 1rem; block-size: 1rem; }
    .panel .objects { display: grid; gap: var(--fb-space-3); margin: 0; padding: 0; list-style: none; }
    .panel .object { display: grid; gap: var(--fb-space-2); padding-block-end: var(--fb-space-3); border-block-end: var(--fb-size-border) solid var(--fb-border); }
    .panel .object-title { margin: 0; font-weight: var(--fb-weight-semibold); }
    .panel .object-title a { color: inherit; }
    .panel .object-badge { display: inline-block; padding: 0 var(--fb-space-2); border-radius: var(--fb-radius-full); background: var(--fb-surface-2); color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }
    .panel .object-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--fb-space-1); }
    .panel .object-actions .note { flex-basis: 100%; font-size: var(--fb-text-sm); }
    .panel .object-actions button { min-block-size: calc(var(--fb-size-control) * 0.8); padding-inline: var(--fb-space-2); font-size: var(--fb-text-sm); }
`;

export class Arranging {
    constructor(bar) {
        this.bar = bar;
        /** The block whose buttons show. */
        this.block = null;
        /** The list entry whose buttons show, inside that block (decision 0145). */
        this.entry = null;
        this.confirming = false;
        /** The open dialog to pick a block: where it goes. */
        this.picker = null;
        /** The open side panel: block, its content and its description. */
        this.panel = null;
        this.blocks = null;
        this.layouts = null;
        this.busy = false;

        this.onKey = (event) => this.key(event);
        this.onClick = (event) => this.click(event);
    }

    get labels() {
        return this.bar.labels;
    }

    get restoreKey() {
        return RESTORE + (this.bar.config.page?.id ?? '');
    }

    start() {
        for (const element of document.querySelectorAll(`${BLOCK}, fb-area[data-fb-area]`)) {
            if (element.tabIndex < 0) {
                element.tabIndex = 0;
            }
        }

        markEntries();
        this.holdEmptyLists();
        document.addEventListener('keydown', this.onKey, true);
        document.addEventListener('click', this.onClick, true);
        this.restore();
    }

    /**
     * A list without entries shows nothing on the page; a placeholder at
     * the end of its block adds the first one (decision 0336).
     */
    holdEmptyLists() {
        for (const block of document.querySelectorAll(`${BLOCK}[data-fb-empty-lists]`)) {
            let lists = {};

            try {
                lists = JSON.parse(block.dataset.fbEmptyLists ?? '{}');
            } catch {
                continue;
            }

            for (const [name, label] of Object.entries(lists)) {
                if (block.querySelector(`:scope > fb-list[data-fb-list="${CSS.escape(name)}"]`)) {
                    continue;
                }

                const holder = document.createElement('fb-list');
                holder.dataset.fbList = name;
                holder.dataset.fbLabel = label;
                holder.dataset.fbHint = this.labels.emptyList.replace('{list}', label);
                holder.dataset.fbEmpty = '';
                holder.tabIndex = 0;
                holder.setAttribute('role', 'button');
                holder.setAttribute('aria-label', holder.dataset.fbHint);
                block.append(holder);
            }
        }
    }

    /** The first entry of an empty list, from its placeholder. */
    addFirstEntry(holder) {
        const block = holder.closest(BLOCK);

        return this.change('page.add-list-entry', { block: block?.dataset.fbBlock, path: holder.dataset.fbList }, () => block?.dataset.fbBlock ?? null, false, `${holder.dataset.fbList}/0/`);
    }

    stop() {
        document.removeEventListener('keydown', this.onKey, true);
        document.removeEventListener('click', this.onClick, true);
    }

    /** After loading again: the focus back on the block, the panel open again. */
    restore() {
        const state = readRestore(this.restoreKey);
        const block = state?.block ? document.querySelector(`${BLOCK}[data-fb-block="${CSS.escape(state.block)}"]`) : null;
        // After a change of a list: the field of the entry in question.
        // A path ending in "/" means the first field of that entry.
        const match = state?.field?.endsWith('/') ? '^=' : '=';
        const field = state?.field
            ? [...(block ?? document).querySelectorAll(`[data-fb-field${match}"${CSS.escape(state.field)}"]:not([data-fb-site]):not([data-fb-object])`)].find((item) => ownerOf(item) === block)
            : null;
        const element = field ?? block;

        if (!element) {
            return;
        }

        const rect = element.getBoundingClientRect();
        // The bar at the bottom would cover the buttons of a block that starts behind it.
        const barTop = this.bar.renderRoot.querySelector('.bar')?.getBoundingClientRect().top ?? innerHeight;

        if (rect.bottom < 0 || rect.top > barTop - TOOLS_HEIGHT) {
            element.scrollIntoView({ block: 'center' });
        }

        element.focus({ preventScroll: true });
        this.select(element);

        if (state.panel && !element.hasAttribute('data-fb-missing')) {
            this.openPanel(element, state.tab ?? 'content');
        }
    }

    /**
     * What the next bar restores after the page is swapped (decision 0336):
     * the block with the focus, its panel and the tab of the panel.
     */
    remember(block, panel = false, tab = null) {
        writeRestore(this.restoreKey, { block, panel, tab });
    }

    /** Follows pointer and focus on the page; the bar itself changes nothing. */
    select(target) {
        if (!(target instanceof Element) || target === this.bar || this.picker || this.bar.drag?.active) {
            return;
        }

        const block = target.closest(BLOCK);
        const found = entryAt(target);
        const entry = found && found.owner === block ? found : null;

        if (block !== this.block) {
            this.block = block;
            this.confirming = false;
            this.bar.requestUpdate();
        }

        if (entry?.element !== this.entry?.element) {
            this.entry = entry;
            this.bar.requestUpdate();

            if (entry) {
                this.describe().then(() => this.bar.requestUpdate());
            }
        }
    }

    key(event) {
        const target = event.target instanceof Element ? event.target : null;

        if (!target || target === this.bar) {
            return;
        }

        // Alt+F10 reaches the buttons of the field, then of the entry and the block; in rich text its toolbar.
        if (event.key === 'F10' && event.altKey && !target.closest('[data-fb-type="richtext"], [data-fb-type="table"]')) {
            // A navigation has its button on the tab as well (decision 0349).
            const field = target.closest('[data-fb-field]') ?? target.closest('[data-fb-navigation]');

            if (field && this.bar.hasFieldTools(field)) {
                event.preventDefault();
                this.bar.focusFieldTools(field);
            } else if (this.reachTools(target)) {
                event.preventDefault();
            }

            return;
        }

        if (target.matches('fb-list[data-fb-list]') && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            this.addFirstEntry(target);

            return;
        }

        const area = target.matches('fb-area[data-fb-area]') ? target : null;

        if (area && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            this.openPicker(this.targetIn(area));
        }
    }

    /**
     * Focuses the buttons of the entry around an element, else of its
     * block. In an entry they come first; from there Alt+F10 again
     * reaches those of the block.
     */
    reachTools(target) {
        const block = target.closest(BLOCK);
        const entry = entryAt(target);

        if (entry && entry.owner === block) {
            this.select(target);
            this.entryReturn = target;
            this.focusTools('.entry-tools');

            return true;
        }

        if (block) {
            this.select(block);
            this.focusTools();

            return true;
        }

        return false;
    }

    click(event) {
        const holder = event.target instanceof Element ? event.target.closest('fb-list[data-fb-list]') : null;

        if (holder) {
            event.preventDefault();
            this.addFirstEntry(holder);

            return;
        }

        const area = event.target instanceof Element ? event.target.closest('fb-area[data-fb-area]') : null;

        if (area) {
            event.preventDefault();
            this.openPicker(this.targetIn(area));
        }
    }

    /** Where a block goes into an empty area. */
    targetIn(area) {
        const parent = parentOf(area);

        return { parent: parent?.dataset.fbBlock ?? null, parentName: parent?.dataset.fbName ?? null, area: area.dataset.fbArea, after: null };
    }

    /** Where a block goes at the start of the area of another one. */
    targetAbove(block) {
        return { ...this.targetBelow(block), after: null };
    }

    /** Where a block goes below another one. */
    targetBelow(block) {
        const parent = parentOf(block);

        return { parent: parent?.dataset.fbBlock ?? null, parentName: parent?.dataset.fbName ?? null, area: block.dataset.fbArea, after: block.dataset.fbBlock };
    }

    focusTools(tools = '.block-tools') {
        this.bar.updateComplete.then(() => this.bar.renderRoot.querySelector(`${tools} button:not([disabled])`)?.focus());
    }

    /** The buttons at the selected block, above its top end. */
    tools() {
        const block = this.block;

        if (!block?.isConnected || this.panel?.id === block.dataset.fbBlock && this.panel.busy) {
            return nothing;
        }

        const rect = block.getBoundingClientRect();

        if (rect.bottom < 0 || rect.top > innerHeight || rect.width === 0) {
            return nothing;
        }

        const labels = this.labels;
        const inside = rect.top < TOOLS_HEIGHT;
        const top = inside ? Math.max(rect.top, 0) : rect.top;
        const end = endFromEnd(this.bar, rect);
        const parent = parentOf(block);
        const siblings = siblingsOf(parent, block.dataset.fbArea);
        const index = siblings.indexOf(block);
        const title = block.dataset.fbTitle ?? '';
        // A block whose extension is gone can only be moved or removed (decision 0276).
        const missing = block.hasAttribute('data-fb-missing');
        // A hidden block stays in the draft, off the website (decision 0414).
        const hidden = block.hasAttribute('data-fb-hidden');
        const button = (name, label, action, disabled = false, tone = '') => html`<button type="button" class=${tone}
            aria-label=${label} title=${label} ?disabled=${disabled || this.busy} @click=${action}>${icon(name)}</button>`;

        const content = this.confirming
            // Cancel comes first and takes the focus, so a second Enter does not delete.
            ? html`<span class="note">${icon('trash')}${labels.removeConfirm.replace('{block}', title)}</span>
                <button type="button" class="text" @click=${() => this.confirm(false)}>${labels.cancel}</button>
                <button type="button" class="text danger solid" ?disabled=${this.busy} @click=${() => this.remove(block)}>${labels.removeYes}</button>`
            : block.hasAttribute('data-fb-fixed')
            // The view of a plugin stays at its place and goes with the plugin of the page (decision 0232);
            // its objects are created right here (decision 0412).
            ? html`${this.pluginOf(block)?.create ? button('plus', this.pluginOf(block).create, () => this.createEntry()) : nothing}
                ${button('settings', labels.blockSettings, () => this.openPanel(block))}`
            : html`
                <button type="button" class="drag" aria-label=${labels.dragBlock} title=${labels.dragBlockHint} ?disabled=${this.busy}
                    @pointerdown=${(event) => this.startDrag(event, block)} @click=${() => this.bar.structure?.show(block.dataset.fbBlock)}>${icon('drag')}</button>
                ${parent ? button('parent', labels.parentBlock, () => this.selectParent(parent)) : nothing}
                ${button('up', labels.moveUp, () => this.move(block, siblings, index - 1), index <= 0)}
                ${button('down', labels.moveDown, () => this.move(block, siblings, index + 1), index >= siblings.length - 1)}
                ${missing ? nothing : button('copy', labels.copyBlock, () => this.copy(block))}
                ${missing ? nothing : button(hidden ? 'eyeOff' : 'eye', hidden ? labels.showBlock : labels.hideBlock, () => this.hide(block, !hidden))}
                ${missing ? nothing : button('settings', labels.blockSettings, () => this.openPanel(block))}
                ${this.bar.config.history ? button('history', labels.blockHistory, () => this.openHistory(block)) : nothing}
                ${index === 0 ? button('insertAbove', labels.insertAbove, () => this.openPicker(this.targetAbove(block))) : nothing}
                ${button('plus', labels.insertBelow, () => this.openPicker(this.targetBelow(block)))}
                ${button('trash', labels.removeBlock, () => this.confirm(true), false, 'danger')}`;

        return html`<div class="block-tools ${inside ? 'inside' : ''} ${this.confirming ? 'confirming' : ''}" role="toolbar"
            aria-label=${labels.blockTools.replace('{block}', title)}
            style="inset-block-start: ${top}px; inset-inline-end: ${end}px"
            @keydown=${(event) => this.toolsKey(event, block)}>${content}</div>`;
    }

    /** Asks before deleting, in place of the buttons. */
    /** The summary of the list of an entry from block.list or layout.list, once loaded. */
    listOf(entry) {
        const owner = entry.owner
            ? this.blocks?.find((block) => block.name === entry.owner.dataset.fbName)
            : this.layouts?.find((layout) => layout.name === this.bar.config.page?.layout);
        let fields = owner?.fields ?? [];
        let list = null;

        for (const segment of entry.list.split('/')) {
            if (/^\d+$/.test(segment)) {
                continue;
            }

            list = fields.find((field) => field.name === segment) ?? null;
            fields = list?.fields ?? [];
        }

        return list;
    }

    /**
     * The buttons at the entry under the pointer or with the focus, at
     * its top end (decision 0145): move it, add one after it, remove it.
     */
    entryTools() {
        const entry = this.entry;

        if (!entry?.element.isConnected || this.picker || this.panel?.busy) {
            return nothing;
        }

        const rect = entry.element.getBoundingClientRect();

        if (rect.bottom < 0 || rect.top > innerHeight || rect.width === 0) {
            return nothing;
        }

        const labels = this.labels;
        const list = this.listOf(entry);
        const name = list?.label || labels.entry.replace('{number}', '').trim();
        const number = String(entry.index + 1);
        const full = list?.max != null && entry.count >= list.max;
        const needed = (list?.min ?? 0) >= entry.count;
        const across = sideBySide(entry);
        const button = (glyph, label, action, disabled = false, why = '', tone = '') => html`<button type="button" class=${tone}
            aria-label=${label} title=${disabled && why ? why : label} ?disabled=${disabled || this.busy} @click=${action}>${icon(glyph)}</button>`;

        return html`<div class="block-tools entry-tools" role="toolbar"
            aria-label=${labels.entryTools.replace('{number}', number).replace('{list}', name)}
            style="inset-block-start: ${Math.max(rect.top, 0)}px; inset-inline-end: ${endFromEnd(this.bar, rect)}px"
            @keydown=${(event) => this.entryToolsKey(event)}>
            ${button(across ? 'left' : 'up', labels.moveEarlier, () => this.moveEntry(entry, entry.index - 1), entry.index === 0)}
            ${button(across ? 'right' : 'down', labels.moveLater, () => this.moveEntry(entry, entry.index + 1), entry.index >= entry.count - 1)}
            ${button('plus', labels.insertEntry, () => this.addEntry(entry), full, labels.entriesMax.replace('{count}', String(list?.max)))}
            ${button('trash', labels.removeEntry, () => this.removeEntry(entry), needed, labels.entriesMin.replace('{count}', String(list?.min)), 'danger')}
        </div>`;
    }

    entryToolsKey(event) {
        const buttons = [...this.bar.renderRoot.querySelectorAll('.entry-tools button:not([disabled])')];
        const at = buttons.indexOf(this.bar.renderRoot.activeElement);

        if (event.key === 'Escape') {
            event.preventDefault();
            const back = this.entryReturn?.isConnected ? this.entryReturn : this.entry ? fieldsOf(this.entry)[0] : null;
            back?.focus();
        } else if (event.key === 'F10' && event.altKey) {
            event.preventDefault();
            this.focusTools();
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            const step = event.key === 'ArrowRight' ? 1 : -1;
            buttons[(at + step + buttons.length) % buttons.length]?.focus();
        }
    }

    /** Where a field of an entry lies after the entry moved to another position. */
    fieldAt(entry, index, field = null) {
        const fields = fieldsOf(entry);
        const list = this.listOf(entry);
        const required = list ? fields.find((item) => !list.fields.find((summary) => item.dataset.fbField === `${entry.path}/${summary.name}`)?.optional) : null;
        const chosen = field ?? required ?? fields[0];

        return chosen ? `${entry.list}/${index}/${chosen.dataset.fbField.slice(entry.path.length + 1)}` : null;
    }

    entryInput(entry) {
        return entry.owner ? { block: entry.owner.dataset.fbBlock } : {};
    }

    focusedField(entry) {
        const active = document.activeElement?.closest?.('[data-fb-field]');

        return active && entry.element.contains(active) ? active : null;
    }

    moveEntry(entry, to) {
        const field = this.fieldAt(entry, to, this.focusedField(entry));

        return this.change('page.move-list-entry', { ...this.entryInput(entry), path: entry.path, to }, () => entry.owner?.dataset.fbBlock ?? null, false, field);
    }

    addEntry(entry) {
        const field = this.fieldAt(entry, entry.index + 1);

        return this.change('page.add-list-entry', { ...this.entryInput(entry), path: entry.list, index: entry.index + 1 }, () => entry.owner?.dataset.fbBlock ?? null, false, field);
    }

    removeEntry(entry) {
        const next = entry.index < entry.count - 1 ? entry.index : entry.index - 1;
        const field = next >= 0 ? this.fieldAt(entry, next) : null;

        return this.change('page.remove-list-entry', { ...this.entryInput(entry), path: entry.path }, () => entry.owner?.dataset.fbBlock ?? null, false, field);
    }

    confirm(asking) {
        this.confirming = asking;
        this.bar.requestUpdate();
        this.focusTools();
    }

    toolsKey(event, block) {
        const buttons = [...this.bar.renderRoot.querySelectorAll('.block-tools button:not([disabled])')];
        const at = buttons.indexOf(this.bar.renderRoot.activeElement);

        if (event.key === 'Escape') {
            event.preventDefault();
            this.confirming = false;
            this.bar.requestUpdate();
            block.focus();
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            const step = event.key === 'ArrowRight' ? 1 : -1;
            buttons[(at + step + buttons.length) % buttons.length]?.focus();
        }
    }

    selectParent(parent) {
        parent.focus({ preventScroll: true });
        this.select(parent);
        this.focusTools();
    }

    async move(block, siblings, to) {
        const parent = parentOf(block);
        const others = siblings.filter((sibling) => sibling !== block);
        const after = to > 0 ? others[to - 1].dataset.fbBlock : null;

        await this.change('page.move-block', {
            block: block.dataset.fbBlock,
            parent: parent?.dataset.fbBlock ?? null,
            area: block.dataset.fbArea,
            after,
        }, () => block.dataset.fbBlock);
    }

    /**
     * Every area the page shows, of the layout and of each block, with
     * what layout.list or block.list say about it and the blocks in it
     * (decision 0410). The page knows its areas only by the blocks and
     * the <fb-area> placeholders in them.
     */
    areasOnPage() {
        const layout = this.layouts?.find((item) => item.name === this.bar.config.page?.layout) ?? null;
        const found = [];
        const visit = (parent, summary) => {
            const scope = parent ?? document;
            const blocks = [...scope.querySelectorAll(BLOCK)].filter((block) => parentOf(block) === parent);
            const empties = [...scope.querySelectorAll('fb-area[data-fb-area]')].filter((area) => parentOf(area) === parent);
            const names = [...new Set([...(summary?.areas ?? []).map((area) => area.name), ...[...blocks, ...empties].map((element) => element.dataset.fbArea)])].filter(Boolean);

            for (const name of names) {
                const info = summary?.areas?.find((area) => area.name === name) ?? null;
                found.push({
                    parent,
                    parentName: parent?.dataset.fbName ?? null,
                    area: name,
                    label: info?.label || empties.find((empty) => empty.dataset.fbArea === name)?.dataset.fbLabel || name,
                    allow: info?.allow ?? null,
                    max: info?.max ?? null,
                    empty: empties.find((empty) => empty.dataset.fbArea === name) ?? null,
                    blocks: blocks.filter((block) => block.dataset.fbArea === name),
                });
            }

            for (const block of blocks) {
                visit(block, this.blocks?.find((item) => item.name === block.dataset.fbName) ?? null);
            }
        };

        visit(null, layout);

        return found;
    }

    /** Whether a block may go into an area, as far as the page knows; the core checks again. */
    fitsArea(moving, area) {
        const count = area.blocks.filter((block) => block !== moving.element).length;

        if (area.max !== null && count >= area.max) {
            return false;
        }

        if (moving.element && (area.parent === moving.element || moving.element.contains(area.parent))) {
            return false;
        }

        return area.allow ? area.allow.includes(moving.name) : !moving.widget;
    }

    /**
     * The places a block can go while it is dragged (decision 0410): the
     * edges between the blocks of each area that takes it and every empty
     * area, as rectangles in the viewport with the input of page.add-block
     * or page.move-block. moving: { name, widget, element } with element
     * null for a new block.
     */
    dropPlaces(moving) {
        const places = [];

        for (const area of this.areasOnPage()) {
            if (!this.fitsArea(moving, area)) {
                continue;
            }

            const target = (after) => ({ parent: area.parent?.dataset.fbBlock ?? null, parentName: area.parentName, area: area.area, after });
            const shown = area.blocks.map((block) => ({ block, rect: block.getBoundingClientRect() })).filter(({ rect }) => rect.width > 0 && rect.height > 0);

            if (shown.length === 0) {
                // An empty area is a place only where the view shows its placeholder.
                const rect = area.empty?.getBoundingClientRect();

                if (rect && rect.width > 0) {
                    places.push({ ...lineAt(rect, 'top'), box: true, rect: { left: rect.left, top: rect.top, width: rect.width, height: Math.max(rect.height, 24), right: rect.right, bottom: rect.top + Math.max(rect.height, 24) }, target: target(null) });
                }

                continue;
            }

            // Blocks side by side, e.g. columns, get a line across between them.
            const row = shown.length > 1 && shown[1].rect.top < shown[0].rect.bottom - 1 && Math.abs(shown[1].rect.top - shown[0].rect.top) < shown[0].rect.height;
            const rtl = getComputedStyle(shown[0].block).direction === 'rtl';
            const start = row ? (rtl ? 'right' : 'left') : 'top';
            const end = row ? (rtl ? 'left' : 'right') : 'bottom';
            const ids = shown.map(({ block }) => block);
            const at = ids.indexOf(moving.element);

            // Before the first block, unless the moving block is that one.
            if (at !== 0) {
                places.push({ ...lineAt(shown[0].rect, start), target: target(null) });
            }

            shown.forEach(({ block, rect }, index) => {
                // Not after itself, and not after the block before it: both leave it where it is.
                if (block === moving.element || index === at - 1) {
                    return;
                }

                places.push({ ...lineAt(rect, end), target: target(block.dataset.fbBlock) });
            });
        }

        return places;
    }

    /** The handle at the block: dragging it moves the block to one of the places (decision 0410). */
    startDrag(event, block) {
        const id = block.dataset.fbBlock;
        const moving = { name: block.dataset.fbName ?? '', widget: this.blocks?.find((item) => item.name === block.dataset.fbName)?.widget === true, element: block };

        this.describe().then(() => this.bar.requestUpdate());
        this.bar.drag?.start(event, {
            label: block.dataset.fbTitle ?? '',
            places: () => this.dropPlaces(moving),
            drop: (target) => this.change('page.move-block', { block: id, parent: target.parent, area: target.area, after: target.after }, () => id),
        });
    }

    /** Takes the block off the website or puts it back; it stays selected (decision 0414). */
    async hide(block, hidden) {
        await this.change('page.hide-block', { block: block.dataset.fbBlock, hidden }, () => block.dataset.fbBlock);
    }

    async copy(block) {
        await this.change('page.copy-block', { block: block.dataset.fbBlock }, (data) => data.block);
    }

    async remove(block) {
        const parent = parentOf(block);
        const siblings = siblingsOf(parent, block.dataset.fbArea);
        const index = siblings.indexOf(block);
        const next = siblings[index + 1] ?? siblings[index - 1] ?? parent;

        await this.change('page.remove-block', { block: block.dataset.fbBlock }, () => next?.dataset.fbBlock ?? null);
    }

    /**
     * Runs an action that changes the structure and shows the page again (decision 0336),
     * with the focus on the block it names and the panel open if it was.
     */
    async change(name, input, focus, panel = false, field = null) {
        this.busy = true;
        this.bar.requestUpdate();
        await this.bar.editing?.flushAll();
        const result = await this.bar.run(name, { id: this.bar.config.page.id, language: this.bar.config.language, ...input });

        if (!result.ok) {
            this.busy = false;
            this.confirming = false;

            if (this.panel) {
                this.panel = { ...this.panel, busy: false };
            }

            this.bar.requestUpdate();

            return false;
        }

        this.bar.changed(result.data?.entry ?? null);
        writeRestore(this.restoreKey, { block: focus(result.data ?? {}), panel, field });
        // The panels "Page structure" and "Blocks" stay open over the swap (decision 0410).
        const open = ['structure', 'elements'].filter((name) => this.bar[name]?.state).map((name) => [name, this.bar[name].state]);
        const next = await this.bar.refresh();

        for (const [name, kept] of open) {
            await next?.[name]?.show(null, kept);
        }

        return next ?? true;
    }

    async query(name, params = null) {
        const search = params ? '?' + new URLSearchParams(params) : '';

        try {
            const response = await fetch(this.bar.config.queries + name + search, { headers: { Accept: 'application/json' }, credentials: 'same-origin' });

            return response.ok ? (await response.json()).data : null;
        } catch {
            return null;
        }
    }

    /** The blocks and layouts with what they allow, once per page view. */
    async describe() {
        if (!this.blocks) {
            const [blocks, layouts, groups] = await Promise.all([this.query('block.list'), this.query('layout.list'), this.query('block.groups')]);
            this.blocks = blocks ?? [];
            this.layouts = layouts ?? [];
            this.groups = groups ?? [];
        }
    }

    /** The draft or published state of the page, fresh for each use. */
    async pageData() {
        const details = await this.query('page.show', { id: this.bar.config.page.id });

        return details?.draft ?? details?.published ?? null;
    }

    async openPicker(target) {
        this.picker = { ...target, query: '', loading: true, info: null };
        this.bar.requestUpdate();
        await this.bar.updateComplete;
        this.bar.renderRoot.querySelector('dialog.picker')?.showModal();

        const [, page] = await Promise.all([this.describe(), target.parentName ? null : this.pageData()]);

        if (!this.picker) {
            return;
        }

        const owner = target.parentName
            ? this.blocks.find((block) => block.name === target.parentName)
            : this.layouts.find((layout) => layout.name === page?.layout);
        const info = owner?.areas?.find((item) => item.name === target.area) ?? null;
        const count = siblingsOf(target.parent ? document.querySelector(`${BLOCK}[data-fb-block="${CSS.escape(target.parent)}"]`) : null, target.area).length;
        // Blocks the theme hides stay on pages, but are not offered (decision 0162).
        const choices = this.blocks.filter((block) => block.offered !== false && (info?.allow ? info.allow.includes(block.name) : !block.widget));
        const groups = choices.length > FEW_BLOCKS ? this.groupsOf(choices) : [];

        this.picker = { ...this.picker, loading: false, info, full: info?.max != null && count >= info.max, choices, groups, group: groups.find((group) => group.name === SITE_GROUP || !group.lead)?.name ?? null };
        this.bar.requestUpdate();
        await this.bar.updateComplete;
        this.bar.renderRoot.querySelector('dialog.picker :is(input, .picker-cards button)')?.focus();
    }

    closePicker() {
        const target = this.picker;
        this.bar.renderRoot.querySelector('dialog.picker')?.close();
        this.picker = null;
        this.bar.requestUpdate();

        const back = target?.after ?? target?.parent;
        const element = back ? document.querySelector(`${BLOCK}[data-fb-block="${CSS.escape(back)}"]`) : null;
        element?.focus({ preventScroll: true });
    }

    /**
     * The blocks by group in the order of block.groups, those without a
     * known group under "Other" at the end. One group alone is no group.
     * Above them "For this website" with the blocks the theme of the site
     * made or adapted, if some but not all are, and "Show all"
     * (decision 0202). The picker opens on "For this website", else on
     * the first group.
     */
    groupsOf(blocks) {
        const labels = this.labels;
        const known = new Set((this.groups ?? []).map((group) => group.name));
        const groups = (this.groups ?? []).map((group) => ({
            name: group.name,
            title: labels.groups?.[group.name] ?? group.title,
            blocks: blocks.filter((block) => block.group === group.name),
        }));
        groups.push({ name: '', title: labels.otherGroup, blocks: blocks.filter((block) => !known.has(block.group)) });
        const filled = groups.filter((group) => group.blocks.length > 0);

        if (filled.length < 2) {
            return [];
        }

        const tailored = blocks.filter((block) => block.tailored);
        const all = filled.flatMap((group) => group.blocks);
        const lead = [
            ...(tailored.length > 0 && tailored.length < blocks.length ? [{ name: SITE_GROUP, title: labels.siteGroup, blocks: all.filter((block) => block.tailored), lead: true }] : []),
            { name: ALL_GROUP, title: labels.allGroup, blocks: all, lead: true },
        ];

        return [...lead, ...filled];
    }

    pickGroup(name) {
        this.picker = { ...this.picker, group: name, query: '' };
        this.bar.requestUpdate();
    }

    /** The dialog to pick a block for an area. */
    pickerDialog() {
        const picker = this.picker;

        if (!picker) {
            return nothing;
        }

        const labels = this.labels;
        const needle = picker.query.trim().toLowerCase();
        const groups = picker.groups ?? [];
        const groupTitle = (block) => groups.find((group) => !group.lead && group.blocks.includes(block))?.title ?? '';
        const matches = (block) => [block.title, block.description, ...(block.keywords ?? []), groupTitle(block)]
            .some((text) => text.toLowerCase().includes(needle));
        let choices = picker.choices ?? [];

        if (needle !== '') {
            choices = choices.filter(matches);
        } else if (groups.length > 0) {
            choices = groups.find((group) => group.name === picker.group)?.blocks ?? [];
        }

        const areaLabel = picker.info?.label || picker.area;
        const shownGroup = needle === '' ? groups.find((group) => group.name === picker.group) : null;
        let body;

        if (picker.loading) {
            body = html`<p class="hint">${labels.loading}</p>`;
        } else if (picker.full) {
            body = html`<p class="hint">${labels.areaFull.replace('{area}', areaLabel)}</p>`;
        } else if ((picker.choices ?? []).length === 0) {
            body = html`<p class="hint">${labels.noBlocks}</p>`;
        } else {
            body = html`
                ${picker.choices.length > 6 ? html`<label>${labels.search}
                    <input type="text" .value=${picker.query} autocomplete="off"
                        @input=${(event) => { this.picker = { ...this.picker, query: event.target.value }; this.bar.requestUpdate(); }}></label>` : nothing}
                <div class="picker-body">
                    ${groups.length > 0 ? html`<ul class="picker-groups" aria-label=${labels.blockGroups}>
                        ${groups.map((group) => html`<li class=${group.lead ? 'lead' : nothing}><button type="button" aria-pressed=${String(group === shownGroup)} @click=${() => this.pickGroup(group.name)}>
                            <span>${group.title}</span><span class="count">${group.blocks.length}</span></button></li>`)}
                    </ul>` : nothing}
                    <ul class="picker-cards" aria-label=${shownGroup?.title ?? labels.addBlock}>
                        ${choices.map((block) => html`<li><button type="button" ?disabled=${this.busy} @click=${() => this.add(block)}>
                            ${preview(block.preview, block.group)}
                            <span>${block.title}</span>${block.description ? html`<small>${block.description}</small>` : nothing}</button></li>`)}
                        ${choices.length === 0 ? html`<li class="hint">${labels.noBlocks}</li>` : nothing}
                    </ul>
                </div>`;
        }

        return html`<dialog class="picker ${(picker.groups ?? []).length > 0 ? 'grouped' : ''}" aria-labelledby="fb-picker-title" @cancel=${(event) => { event.preventDefault(); this.closePicker(); }}>
            <form @submit=${(event) => event.preventDefault()}>
                <h2 id="fb-picker-title">${labels.addBlock}</h2>
                ${areaLabel ? html`<p class="hint">${labels.intoArea.replace('{area}', areaLabel)}</p>` : nothing}
                ${body}
                <div class="actions"><button type="button" @click=${() => this.closePicker()}>${labels.cancel}</button></div>
            </form>
        </dialog>`;
    }

    async add(block) {
        const picker = this.picker;

        await this.change('page.add-block', {
            name: block.name,
            parent: picker.parent,
            area: picker.area,
            after: picker.after,
        }, (data) => data.block);
    }

    async openPanel(element, tab = 'content') {
        const id = element.dataset.fbBlock;
        this.bar.design?.hide();
        this.bar.pagePanel?.hide();
        this.bar.navigationPanel?.hide();
        this.bar.comments?.hide();
        this.bar.outline?.hide();
        this.bar.structure?.hide();
        this.bar.elements?.hide();
        this.panel = { id, title: element.dataset.fbTitle ?? '', tab, loading: true, busy: false };
        this.bar.requestUpdate();

        const [, page] = await Promise.all([this.describe(), this.pageData()]);
        const content = page?.translations?.[this.bar.config.language]?.content ?? null;
        const data = findBlock(content, id);
        const summary = this.blocks.find((block) => block.name === (data?.block ?? element.dataset.fbName)) ?? null;

        if (this.panel?.id !== id) {
            return;
        }

        this.panel = { ...this.panel, loading: false, data, summary };
        this.bar.requestUpdate();
        await this.bar.updateComplete;
        this.bar.renderRoot.querySelector('.panel h2')?.focus();
    }

    /** The side panel with the history of a block (decision 0174), from page.history. */
    async openHistory(element) {
        const id = element.dataset.fbBlock;
        this.bar.design?.hide();
        this.bar.pagePanel?.hide();
        this.bar.navigationPanel?.hide();
        this.bar.comments?.hide();
        this.bar.outline?.hide();
        this.bar.structure?.hide();
        this.bar.elements?.hide();
        this.panel = { id, title: element.dataset.fbTitle ?? '', mode: 'history', loading: true, busy: false };
        this.bar.requestUpdate();

        const history = await this.query('page.history', { id: this.bar.config.page?.id ?? '', block: id, language: this.bar.config.language, limit: String(HISTORY_ENTRIES) });

        if (this.panel?.id !== id || this.panel.mode !== 'history') {
            return;
        }

        this.panel = { ...this.panel, loading: false, entries: history?.entries ?? null, more: Boolean(history?.next) };
        this.bar.requestUpdate();
        await this.bar.updateComplete;
        this.bar.renderRoot.querySelector('.panel h2')?.focus();
    }

    /** The entries of the history in the panel, each with what changed. */
    historyView(panel) {
        const labels = this.labels;

        if (panel.loading) {
            return html`<p class="hint">${labels.loading}</p>`;
        }

        if (!panel.entries) {
            return html`<p class="hint">${labels.historyFailed}</p>`;
        }

        const names = this.bar.config.history.names;
        const time = new Intl.DateTimeFormat(this.bar.config.ui?.language || undefined, { dateStyle: 'medium', timeStyle: 'short' });
        const link = this.bar.config.history.screen + '?block=' + encodeURIComponent(panel.id);
        const entries = panel.entries.length === 0
            ? html`<p class="hint">${labels.noHistory}</p>`
            : html`<ol class="history">${panel.entries.map((entry) => html`<li>
                <p class="history-title">${names.actions[entry.action] ?? entry.action}${entry.undone ? html` <span class="history-badge">${labels.undone}</span>` : nothing}</p>
                <p class="hint">${time.format(new Date(entry.createdAt))} · ${entry.actorType === 'system' ? labels.system : (entry.actorName ?? labels.unknown)} · ${names.channels[entry.channel] ?? entry.channel}${entry.device ? ` · ${entry.device}` : ''}</p>
                ${entry.changes.filter((change) => change.block !== null || change.path !== '').map((change) => this.changeView(change, names))}
            </li>`)}</ol>`;

        return html`${entries}${panel.more ? html`<p class="hint">${labels.moreHistory}</p>` : nothing}
            <a class="history-link" href=${link}>${labels.wholeHistory}</a>`;
    }

    /** One change: the field, the old value struck through and the new one. */
    changeView(change, names) {
        const labels = this.labels;
        // The block of the panel itself needs no name; blocks inside it do.
        const parts = [change.block === this.panel?.id ? null : change.blockTitle, change.field].filter(Boolean);

        if (change.block !== null && change.path === '') {
            parts.push(change.old === null ? labels.historyAdded : (change.new === null ? labels.historyRemoved : labels.historyChanged));
        }

        const state = names.states[change.state];

        return html`<div class="change">
            ${parts.length || state ? html`<p class="hint">${[...parts, state].filter(Boolean).join(' · ')}</p>` : nothing}
            ${change.oldText ? html`<p class="old"><span class="visually-hidden">${labels.before} </span>${change.oldText}</p>` : nothing}
            ${change.newText ? html`<p class="new"><span class="visually-hidden">${labels.after} </span>${change.newText}</p>` : nothing}
        </div>`;
    }

    closePanel() {
        const id = this.panel?.id;
        this.panel = null;
        this.bar.requestUpdate();
        const element = id ? document.querySelector(`${BLOCK}[data-fb-block="${CSS.escape(id)}"]`) : null;
        element?.focus({ preventScroll: true });
    }

    /** The side panel with the settings of a block. */
    panelView() {
        const panel = this.panel;

        if (!panel) {
            return nothing;
        }

        const labels = this.labels;
        let body;

        if (panel.mode === 'history') {
            body = this.historyView(panel);
        } else if (panel.loading) {
            body = html`<p class="hint">${labels.loading}</p>`;
        } else if (!panel.data || !panel.summary) {
            body = html`<p class="hint">${labels.blockGone}</p>`;
        } else {
            body = this.settings(panel.data, panel.summary);
        }

        return html`<section class="panel" role="region" aria-labelledby="fb-panel-title"
            @keydown=${(event) => { if (event.key === 'Escape') { event.preventDefault(); this.closePanel(); } }}>
            <header>
                <h2 id="fb-panel-title" tabindex="-1">${(panel.mode === 'history' ? labels.historyOf : labels.settingsOf).replace('{block}', panel.title)}</h2>
                <button type="button" aria-label=${labels.close} title=${labels.close} @click=${() => this.closePanel()}>${icon('close')}</button>
            </header>
            <form @submit=${(event) => event.preventDefault()}>
                <fieldset ?disabled=${panel.busy}>${body}</fieldset>
            </form>
        </section>`;
    }

    /**
     * The settings of a block behind two tabs (decision 0410): "Content"
     * with fields and lists, "Appearance" with variant and options. A
     * block with only one of them gets no tabs.
     */
    settings(data, summary) {
        const labels = this.labels;
        const variantName = data.variant ?? 'Default';
        const variant = summary.variants.find((item) => item.name === variantName) ?? summary.variants[0];
        const options = variant?.options ?? [];
        const fields = summary.fields.filter((field) => PANEL_FIELDS.includes(field.type));
        const lists = summary.fields.filter((field) => field.type === 'list');
        const withPreviews = summary.variants.some((item) => item.preview);
        const hasAppearance = summary.variants.length > 1 || options.length > 0;
        const hasContent = fields.length > 0 || lists.length > 0;
        // The objects of the plugin whose view this block is (decision 0412).
        const plugin = this.bar.config.plugin?.block === summary.name ? this.bar.config.plugin : null;

        if (!hasAppearance && !hasContent && !plugin) {
            return html`<p class="hint">${labels.noSettings}</p>`;
        }

        const appearance = html`
            ${summary.variants.length > 1 ? html`<fieldset>
                <legend>${labels.variant}</legend>
                ${summary.variants.map((item) => html`<label class="choice">
                    <input type="radio" name="variant" .value=${item.name} .checked=${item.name === variant?.name}
                        @change=${() => this.setVariant(data, summary, item)}>
                    ${withPreviews ? preview(item.preview, summary.group) : nothing}
                    <span>${item.title}${item.description ? html`<small>${item.description}</small>` : nothing}</span>
                </label>`)}
            </fieldset>` : nothing}
            ${options.length > 0 ? html`<fieldset>
                <legend>${labels.options}</legend>
                ${options.map((option) => this.optionInput(data, option))}
            </fieldset>` : nothing}`;
        const content = html`
            ${fields.length > 0 ? html`<fieldset>
                ${hasAppearance ? nothing : html`<legend>${labels.content}</legend>`}
                ${fields.map((field) => this.fieldInput(data, field, field.name, data.fields?.[field.name] ?? null))}
            </fieldset>` : nothing}
            ${lists.map((list) => this.listView(data, list))}`;

        const tabs = [
            ...(plugin ? [['entries', plugin.label]] : []),
            ...(hasContent ? [['content', labels.contentTab]] : []),
            ...(hasAppearance ? [['appearance', labels.appearance]] : []),
        ];

        if (tabs.length === 1) {
            return plugin ? this.entriesView(plugin) : hasContent ? content : appearance;
        }

        const tab = tabs.some(([name]) => name === this.panel?.tab) ? this.panel.tab : tabs[0][0];

        return html`<div class="tabs" role="tablist" aria-label=${labels.settingsOf.replace('{block}', this.panel?.title ?? '')}
                @keydown=${(event) => this.tabsKey(event, tabs.map(([name]) => name), tab)}>
                ${tabs.map(([name, label]) => html`<button type="button" role="tab" id=${`fb-panel-tab-${name}`} aria-selected=${name === tab ? 'true' : 'false'}
                    aria-controls=${`fb-panel-${name}`} tabindex=${name === tab ? '0' : '-1'} @click=${() => this.showTab(name)}>${label}</button>`)}
            </div>
            <div class="tab-panel" role="tabpanel" id=${`fb-panel-${tab}`} aria-labelledby=${`fb-panel-tab-${tab}`}>
                ${tab === 'entries' ? this.entriesView(plugin) : tab === 'content' ? content : appearance}
            </div>`;
    }

    /** The plugin whose view a block is, null for any other block (decision 0412). */
    pluginOf(block) {
        const plugin = this.bar.config.plugin;

        return plugin && block?.dataset.fbName === plugin.block ? plugin : null;
    }

    /** The form of the backend for a new object of the plugin, in a dialog (decision 0412). */
    createEntry() {
        const plugin = this.bar.config.plugin;

        if (plugin?.create) {
            this.bar.openEmbed(plugin.new, plugin.create);
        }
    }

    /**
     * The objects of the plugin the page shows (decision 0412): each
     * with its state and what the person may do with it. Changes go
     * through the actions of the module; afterwards the page is swapped
     * like after a change to its structure (decision 0336), and the
     * panel opens again on this tab.
     */
    entriesView(plugin) {
        const labels = this.labels;
        const state = (entry) => !entry.published ? labels.entryDraft : entry.draft ? labels.entryChanged : null;
        const confirming = this.panel?.confirmDelete ?? null;
        const small = (label, action, tone = '') => html`<button type="button" class=${tone} ?disabled=${this.panel?.busy} @click=${action}>${label}</button>`;

        return html`
            ${plugin.create ? html`<button type="button" class="objects-new" @click=${() => this.createEntry()}>${icon('plus')}${plugin.create}</button>` : nothing}
            ${plugin.entries.length === 0
                ? html`<p class="hint">${labels.noEntries}</p>`
                : html`<ul class="objects">${plugin.entries.map((entry) => html`<li class="object">
                    <p class="object-title">
                        ${entry.url ? html`<a href=${entry.url}>${entry.title || labels.entryUntitled}</a>` : html`<span>${entry.title || labels.entryUntitled}</span>`}
                        ${state(entry) ? html` <span class="object-badge">${state(entry)}</span>` : nothing}
                    </p>
                    ${confirming === entry.id
                        ? html`<div class="object-actions">
                            <span class="note">${labels.entryDeleteConfirm.replace('{title}', entry.title || labels.entryUntitled)}</span>
                            ${small(labels.entryDelete, () => this.entryAction(`${plugin.type}.delete`, { id: entry.id }), 'danger solid')}
                            ${small(labels.cancel, () => this.confirmDelete(null))}
                        </div>`
                        : html`<div class="object-actions">
                            ${small(labels.entryEdit, () => this.bar.openEmbed(entry.edit, entry.title || labels.entryUntitled))}
                            ${entry.publish ? small(labels.entryPublish, () => this.entryAction(`${plugin.type}.publish`, { ids: [entry.id] }), 'primary') : nothing}
                            ${entry.unpublish ? small(labels.entryUnpublish, () => this.entryAction(`${plugin.type}.unpublish`, { id: entry.id })) : nothing}
                            ${entry.discard ? small(labels.entryDiscard, () => this.entryAction(`${plugin.type}.discard`, { id: entry.id })) : nothing}
                            ${entry.delete ? small(labels.entryDelete, () => this.confirmDelete(entry.id), 'danger') : nothing}
                        </div>`}
                </li>`)}</ul>`}`;
    }

    confirmDelete(id) {
        if (this.panel) {
            this.panel = { ...this.panel, confirmDelete: id };
            this.bar.requestUpdate();
        }
    }

    async entryAction(name, input) {
        if (!this.panel) {
            return;
        }

        this.panel = { ...this.panel, busy: true, confirmDelete: null };
        this.bar.requestUpdate();
        const response = await this.bar.action(name, input);

        if (!response?.ok) {
            this.panel = { ...this.panel, busy: false };
            this.bar.requestUpdate();
            this.bar.fail(response);

            return;
        }

        this.remember(this.panel.id, true, 'entries');
        await this.bar.refresh();
    }

    showTab(name) {
        if (this.panel && this.panel.tab !== name) {
            this.panel = { ...this.panel, tab: name };
            this.bar.requestUpdate();
        }
    }

    /** Arrow keys switch the tab and move the focus with it, Home and End jump. */
    tabsKey(event, names, current) {
        const index = names.indexOf(current);
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        const target = step ? names[(index + step + names.length) % names.length] : { Home: names[0], End: names.at(-1) }[event.key];

        if (!target) {
            return;
        }

        event.preventDefault();
        this.showTab(target);
        this.bar.updateComplete.then(() => this.bar.renderRoot.querySelector(`#fb-panel-tab-${target}`)?.focus());
    }

    optionInput(data, option) {
        const value = data.options?.[option.name] ?? option.default;
        const set = (next) => this.setOption(data, option.name, next);
        const description = option.description ? html`<small class="hint">${option.description}</small>` : nothing;
        const labels = this.labels;

        switch (option.type) {
            case 'boolean':
                return html`<label class="check"><input type="checkbox" .checked=${value === true}
                    @change=${(event) => set(event.target.checked)}>${option.label}</label>`;
            case 'choice':
                if (option.multiple) {
                    return this.choicesInput(option, value, set, description);
                }

                return html`<label>${option.label}
                    <select @change=${(event) => set(event.target.value)}>
                        ${option.default === '' ? html`<option value="" ?selected=${value === ''}>${labels.noChoice}</option>` : nothing}
                        ${option.choices.map((choice) => html`<option .value=${String(choice.value)} ?selected=${String(choice.value) === String(value)}>${choice.label}</option>`)}
                    </select>${description}</label>`;
            case 'number':
                return html`<label>${option.label}
                    <input type="number" .value=${String(value ?? '')} min=${option.min ?? nothing} max=${option.max ?? nothing}
                        @change=${(event) => set(event.target.value === '' ? option.default : Number(event.target.value))}>${description}</label>`;
            default:
                return html`<label>${option.label}
                    <input type="text" .value=${String(value ?? '')}
                        @change=${(event) => set(event.target.value)}>${description}</label>`;
        }
    }

    /**
     * Checkboxes for an option with any number of choices (decision 0355). A
     * choice with the value "" such as "All" stands for none ticked.
     */
    choicesInput(option, value, set, description) {
        const chosen = (Array.isArray(value) ? value : []).map(String);
        const empty = option.choices.find((choice) => String(choice.value) === '');
        const choices = option.choices.filter((choice) => String(choice.value) !== '');
        const toggle = (choice, on) => {
            const next = on ? [...chosen, String(choice.value)] : chosen.filter((item) => item !== String(choice.value));

            // As text like a select: values from a query are text, fixed keys such as 400 come back as numbers
            set(choices.filter((item) => next.includes(String(item.value))).map((item) => String(item.value)));
        };

        return html`<div class="choices" role="group" aria-label=${option.label}>
            <span>${option.label}</span>
            ${empty ? html`<label class="check"><input type="checkbox" .checked=${chosen.length === 0}
                @change=${(event) => event.target.checked ? set([]) : (event.target.checked = true)}>${empty.label}</label>` : nothing}
            ${choices.map((choice) => html`<label class="check"><input type="checkbox" .checked=${chosen.includes(String(choice.value))}
                @change=${(event) => toggle(choice, event.target.checked)}>${choice.label}</label>`)}
            ${description}
        </div>`;
    }

    fieldInput(data, field, path, value) {
        if (field.type === 'link') {
            const text = value ? value.text || value.target || (value.media ? this.labels.linkFile : null) || value.url : this.labels.noLink;

            return html`<div><span class="hint">${field.label}</span>
                <button type="button" class="link-field" @click=${() => this.editLink(data, path, value)}>
                    <span>${text}</span>${icon('link')}</button></div>`;
        }

        if (field.type === 'image') {
            return html`<div><span class="hint">${field.label}</span>
                <button type="button" class="link-field" @click=${() => this.editImage(data, path, value, 'image', field.caption === true, field.recommended ?? null)}>
                    <span>${value?.media ? this.labels.imageChosen : this.labels.noImage}</span>${icon('image')}</button></div>`;
        }

        if (field.type === 'video') {
            return html`<div><span class="hint">${field.label}</span>
                <button type="button" class="link-field" @click=${() => this.editImage(data, path, value, 'video')}>
                    <span>${value?.media ? this.labels.videoChosen : this.labels.noVideo}</span>${icon('video')}</button></div>`;
        }

        if (field.type === 'file') {
            return html`<div><span class="hint">${field.label}</span>
                <button type="button" class="link-field" @click=${() => this.editImage(data, path, value, 'file')}>
                    <span>${value?.media ? (value.text || this.labels.documentChosen) : this.labels.noDocument}</span>${icon('file')}</button></div>`;
        }

        if (field.type === 'icon') {
            // The dialog of the symbols (decision 0182); the chosen one shows here.
            const chosen = this.bar.icons.describe(value);

            return html`<div><span class="hint">${field.label}</span>
                <button type="button" class="link-field icon-choice" @click=${() => this.editIcon(data, path, value)}>
                    <span>${value ? (chosen?.label ?? value) : this.labels.noIcon}</span>${chosen ? unsafeSVG(chosen.svg) : icon('symbol')}</button></div>`;
        }

        // A headline with parts holds its text in an object (decision 0415).
        const parts = field.type === 'headline' && Array.isArray(field.settings?.parts) ? field.settings.parts : [];
        const text = parts.length > 0 && value && typeof value === 'object' ? value.text ?? null : value;
        const save = (event) => {
            const typed = event.target.value.trim() === '' ? null : event.target.value;
            this.setField(data, path, value, parts.length > 0 ? headlineValue(typed, value, null, null) : typed);
        };

        // Enter ends a heading; Shift+Enter breaks it by hand (decision 0398).
        const end = (event) => { if (event.key === 'Enter' && !(event.shiftKey && event.target.tagName === 'TEXTAREA')) { event.preventDefault(); event.target.blur(); } };

        // A heading broken by hand needs a text area: a line of input would drop the break.
        return html`<label>${field.label}
            ${field.type === 'text'
                ? html`<textarea rows="3" .value=${value ?? ''} placeholder=${field.placeholder || nothing} @change=${save}></textarea>`
                : typeof text === 'string' && text.includes('\n')
                    ? html`<textarea rows="2" .value=${text} placeholder=${field.placeholder || nothing} @change=${save} @keydown=${end}></textarea>`
                    : html`<input type="text" .value=${text ?? ''} placeholder=${field.placeholder || nothing} @change=${save} @keydown=${end}>`}
        </label>
        ${parts.map((part) => html`<label class="part">${this.labels[part] ?? part}
            <input type="text" .value=${value && typeof value === 'object' ? value[part] ?? '' : ''} @keydown=${end}
                @change=${(event) => this.setField(data, path, value, headlineValue(null, value, part, event.target.value.trim() === '' ? null : event.target.value.trim()))}>
        </label>`)}`;
    }

    listView(data, list) {
        const labels = this.labels;
        const entries = Array.isArray(data.fields?.[list.name]) ? data.fields[list.name] : [];
        const inner = list.fields.filter((field) => PANEL_FIELDS.includes(field.type));
        const open = this.panel.open ?? [];
        const last = entries.length - 1;
        const toggle = (path) => {
            this.panel = { ...this.panel, open: open.includes(path) ? open.filter((item) => item !== path) : [...open, path] };
            this.bar.requestUpdate();
        };

        return html`<fieldset>
            <legend>${list.label}</legend>
            <ol class="entries">
                ${entries.map((entry, index) => {
                    const label = entryLabel(entry, list.fields, index + 1, labels);
                    const path = `${list.name}/${index}`;
                    const expanded = open.includes(path);

                    return html`<li>
                        <div class="entry-head">
                            ${inner.length > 0
                                ? html`<button type="button" class="entry-toggle" aria-expanded=${expanded ? 'true' : 'false'}
                                    @click=${() => toggle(path)}>${icon(expanded ? 'collapse' : 'expand')}<span>${label}</span></button>`
                                : html`<span class="entry-toggle">${label}</span>`}
                            <button type="button" aria-label="${labels.moveUp}: ${label}" title=${labels.moveUp} ?disabled=${index === 0}
                                @click=${() => this.listChange('page.move-list-entry', data, { path, to: index - 1 })}>${icon('up')}</button>
                            <button type="button" aria-label="${labels.moveDown}: ${label}" title=${labels.moveDown} ?disabled=${index === last}
                                @click=${() => this.listChange('page.move-list-entry', data, { path, to: index + 1 })}>${icon('down')}</button>
                            <button type="button" class="danger" aria-label="${labels.removeEntry}: ${label}" title=${labels.removeEntry}
                                @click=${() => this.listChange('page.remove-list-entry', data, { path })}>${icon('trash')}</button>
                        </div>
                        ${expanded ? html`<div class="entry-fields">
                            ${inner.map((field) => this.fieldInput(data, field, `${path}/${field.name}`, entry?.[field.name] ?? null))}
                        </div>` : nothing}
                    </li>`;
                })}
            </ol>
            <button type="button" class="add" @click=${() => this.listChange('page.add-list-entry', data, { path: list.name })}>${icon('plus')}${labels.addEntry}</button>
        </fieldset>`;
    }

    /** Changes in the panel load the page again and keep the panel open. */
    panelChange(name, input) {
        this.panel = { ...this.panel, busy: true };
        this.bar.requestUpdate();

        return this.change(name, input, () => this.panel.id, true);
    }

    setVariant(data, summary, variant) {
        // Options the new variant does not have would not fit it.
        const names = variant.options.map((option) => option.name);
        const options = Object.fromEntries(Object.entries(data.options ?? {}).filter(([name]) => names.includes(name)));

        return this.panelChange('page.update-block', { block: data.id, variant: variant.name, options });
    }

    setOption(data, name, value) {
        return this.panelChange('page.update-block', { block: data.id, options: { ...(data.options ?? {}), [name]: value } });
    }

    setField(data, path, previous, value) {
        if ((previous ?? null) === (value ?? null)) {
            return null;
        }

        return this.panelChange('page.update-field', { block: data.id, path, value, previous });
    }

    listChange(name, data, input) {
        return this.panelChange(name, { block: data.id, ...input });
    }

    editImage(data, path, value, kind = 'image', caption = false, recommended = null) {
        const button = this.bar.renderRoot.activeElement;

        this.bar.media.open({
            kind,
            value,
            caption,
            recommended,
            apply: (chosen) => this.panelChange('page.update-field', { block: data.id, path, value: chosen, previous: value }),
            remove: () => this.panelChange('page.update-field', { block: data.id, path, value: null, previous: value }),
            done: () => button?.focus(),
        });
    }

    editIcon(data, path, value) {
        const button = this.bar.renderRoot.activeElement;

        this.bar.icons.open({
            value,
            apply: (chosen) => this.panelChange('page.update-field', { block: data.id, path, value: chosen, previous: value }),
            remove: () => this.panelChange('page.update-field', { block: data.id, path, value: null, previous: value }),
            done: () => button?.focus(),
        });
    }

    editLink(data, path, value) {
        const button = this.bar.renderRoot.activeElement;

        this.bar.openLink({
            withText: true,
            text: value?.text ?? '',
            href: linkHref(value),
            withFile: true,
            newWindow: value?.newWindow === true,
            apply: ({ text, href, newWindow }) => {
                const link = linkValue(href);

                if (text) {
                    link.text = text;
                }

                if (newWindow) {
                    link.newWindow = true;
                }

                this.panelChange('page.update-field', { block: data.id, path, value: link, previous: value });
            },
            remove: () => this.panelChange('page.update-field', { block: data.id, path, value: null, previous: value }),
            done: () => button?.focus(),
        });
    }
}
