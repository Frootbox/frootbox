import { LitElement, css, html, nothing } from 'lit';
import { Search } from '../ui/search.js';
import '../ui/help.js';
import { Arranging, arrangingStyles } from './arranging.js';
import { CommentsPanel, commentStyles } from './comments.js';
import { DesignPanel, designStyles } from './design.js';
import { Editing } from './editing.js';
import { follow, registerFieldTools, toolsOf } from './field-tools.js';
import { fromStart } from './edges.js';
import { inputWithIds } from './entries.js';
import { icon } from './icons.js';
import { IconPicker, iconPickerStyles } from './icon-picker.js';
import { Writing, writingStyles } from './writing.js';
import { MediaPicker, mediaStyles } from './media.js';
import { OutlinePanel, outlineStyles } from './outline.js';
import { StructurePanel, structureStyles } from './structure.js';
import { ElementsPanel, elementsStyles } from './elements.js';
import { Drag, draggingStyles } from './dragging.js';
import { Preview, previewStyles } from './preview.js';
import { NavigationPanel, navigationStyles } from './navigation.js';
import { PAGE_HASH, PagePanel, pageStyles } from './page.js';
import { placesOf } from './problems.js';
import { refreshPage, unmoved } from './refresh.js';
import { SharePreview, shareStyles } from './share.js';

const COLLAPSED = 'fb-editor-bar-collapsed';
const THEME = 'fb-theme';
const UNDO = 'fb-edit-undo:';


/** Whether the block at the cursor runs the other way than its field (decision 0133). */
/**
 * Whether the first row and the first column of a table are heads
 * (decision 0187); the row of heads does not count for the column.
 */
function tableHeaders(editor) {
    const table = editor.state.doc.firstChild;
    const rows = [];
    table?.forEach((row) => rows.push(row));
    const head = (cell) => cell?.type.name === 'tableHeader';
    const row = rows.length > 0 && rows[0].childCount > 0 && Array.from({ length: rows[0].childCount }, (_, index) => rows[0].child(index)).every(head);
    const body = rows.slice(row ? 1 : 0);

    return { row, column: body.length > 0 && body.every((item) => head(item.firstChild)) };
}

function otherDirection(editor) {
    const { $from } = editor.state.selection;

    for (let depth = $from.depth; depth > 0; depth--) {
        if ($from.node(depth).attrs.dir) {
            return true;
        }
    }

    return false;
}

/** The text size of the paragraph at the cursor (decision 0397), null for normal text. */
function textSizeOf(editor) {
    const { parent } = editor.state.selection.$from;

    return parent.type.name === 'paragraph' ? parent.attrs.size ?? null : null;
}

/** The alignment of the paragraph or heading at the cursor (decision 0426), null as designed. */
function alignmentOf(editor) {
    const { parent } = editor.state.selection.$from;

    return ['paragraph', 'heading'].includes(parent.type.name) ? parent.attrs.align ?? null : null;
}

/**
 * Left, centered and right as the editor sees them: start and end by the
 * direction of the text at the cursor, so the icons fit what happens.
 */
function alignmentButtons(editor, labels, run) {
    if (!editor.commands.setTextAlignment) {
        return [];
    }

    const { node, offset } = editor.view.domAtPos(editor.state.selection.from);
    const element = node.nodeType === Node.ELEMENT_NODE ? node.childNodes[offset] ?? node : node.parentElement;
    const rtl = getComputedStyle(element instanceof Element ? element : editor.view.dom).direction === 'rtl';
    const current = alignmentOf(editor);
    // Pressed again, the text goes back to the alignment of the design.
    const button = (name, align, label) => [name, () => current === align, label, () => run((chain) => chain.setTextAlignment(current === align ? null : align))];

    return [
        button('alignLeft', rtl ? 'end' : 'start', labels.alignLeft),
        button('alignCenter', 'center', labels.alignCenter),
        button('alignRight', rtl ? 'start' : 'end', labels.alignRight),
    ];
}

/** What the bar marks: fields, blocks and empty areas (decision 0119). */
const MARKED = '[data-fb-field], [data-fb-block], fb-area[data-fb-area], fb-list[data-fb-list]';

function read(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function write(key, value) {
    try {
        if (value === null) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, value);
        }
    } catch {
        // Private windows may refuse; the bar works without it.
    }
}

/** The name a marked place shows in its label. */
function labelOf(element) {
    return element.dataset.fbLabel ?? element.dataset.fbTitle ?? element.dataset.fbArea ?? '';
}

/** All pages of page.tree as a flat list with title and path. */
function flatten(nodes, language, parents = [], list = []) {
    for (const node of nodes) {
        const slug = node.slugs?.[language] ?? Object.values(node.slugs ?? {})[0] ?? '';
        const segments = slug ? [...parents, slug] : parents;
        const title = node.titles?.[language] ?? Object.values(node.titles ?? {})[0] ?? node.id;
        list.push({ id: node.id, title, path: '/' + segments.join('/') });
        flatten(node.children ?? [], language, segments, list);
    }

    return list;
}

/** Whether the input of the link dialog is an address rather than a search. */
function isAddress(text) {
    return /^([a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(text) || isDomain(text);
}

/** The address typed into the link dialog as a URL, "example.com" as https. */
function addressUrl(text) {
    try {
        return new URL(isDomain(text) && !/^[a-z][a-z0-9+.-]*:/i.test(text) ? `https://${text}` : text, location.href);
    } catch {
        return null;
    }
}

function isDomain(text) {
    return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(text);
}

function readSession(key) {
    try {
        return JSON.parse(sessionStorage.getItem(key) ?? '[]');
    } catch {
        return [];
    }
}

function writeSession(key, list) {
    try {
        if (list.length === 0) {
            sessionStorage.removeItem(key);
        } else {
            sessionStorage.setItem(key, JSON.stringify(list));
        }
    } catch {
        // Undo then lasts until the page is loaded again.
    }
}

function kindOf(element) {
    if (element.hasAttribute('data-fb-field')) {
        return 'field';
    }

    if (element.hasAttribute('data-fb-block')) {
        return 'block';
    }

    if (element.hasAttribute('data-fb-navigation')) {
        return 'navigation';
    }

    return element.hasAttribute('data-fb-entry') ? 'entry' : 'area';
}

/** The direction of a marked place, so its tab stands at its start (decision 0133). */
function directionOf(element) {
    return getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr';
}

/** Room a tab takes at the start corner of its outline, roughly. */
const TAB = { block: 28, inline: 240 };

/** Whether the tab of a field lies where the tab of the block around it does. */
function crowds(field, frame, rtl) {
    const start = rtl ? frame.right - field.right : field.left - frame.left;

    return Math.abs(field.top - frame.top) < TAB.block && start < TAB.inline;
}

/**
 * <fb-editor-bar>: the editor bar of the editing mode on the website
 * (decisions 0119, 0137). It floats at the bottom over the theme, lives
 * in its own shadow DOM with the tokens of the backend and draws the
 * outlines of the marked places itself, so no CSS of the theme touches
 * it. Its data come from the JSON block #fb-edit-config that the backend
 * puts into the head.
 */
export class EditorBar extends LitElement {
    /** Buttons for the tab of a field type, e.g. of an extension (decision 0150). */
    static fieldTools(type, factory) {
        registerFieldTools(type, factory);
    }

    static properties = {
        config: { attribute: false },
        collapsed: { state: true },
        busy: { state: true },
        message: { state: true },
        confirming: { state: true },
        confirmingPublish: { state: true },
        showAll: { state: true },
        current: { state: true },
        undo: { state: true },
        link: { state: true },
        htmlEdit: { state: true },
        embed: { state: true },
        toolbar: { state: true },
        menu: { state: true },
        flash: { state: true },
        details: { state: true },
        problems: { state: true },
        unsaved: { state: true },
    };

    // Rules of the theme for the host win over normal ones in :host, but
    // not over important ones, so everything here is important (decision 0151).
    static styles = [css`
        :host {
            all: initial !important;
            display: block !important;
            position: fixed !important;
            inset: 0 !important;
            z-index: var(--fb-layer-edit) !important;
            pointer-events: none !important;
            font-family: var(--fb-font-family) !important;
            font-size: var(--fb-text-sm) !important;
            line-height: var(--fb-leading-tight) !important;
            color: var(--fb-text) !important;
        }

        *, *::before, *::after { box-sizing: border-box; }

        .bar, .round {
            position: absolute;
            inset-block-end: var(--fb-space-4);
            inset-inline-start: 50%;
            translate: -50% 0;
            pointer-events: auto;
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            box-shadow: var(--fb-shadow-lg);
        }

        .bar {
            --pad: var(--fb-space-2);
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: var(--fb-space-2);
            inline-size: max-content;
            max-inline-size: calc(100vw - 2 * var(--fb-space-4));
            padding: var(--pad);
            border-radius: var(--fb-radius-lg);
        }

        .round {
            display: grid;
            place-items: center;
            inline-size: var(--fb-size-control);
            block-size: var(--fb-size-control);
            padding: 0;
            border-radius: var(--fb-radius-full);
            color: var(--fb-accent-text);
            cursor: pointer;
        }

        button, a {
            display: inline-flex;
            align-items: center;
            gap: var(--fb-space-2);
            min-block-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-3);
            border: var(--fb-size-border) solid transparent;
            border-radius: var(--fb-radius-md);
            background: transparent;
            color: inherit;
            font: inherit;
            font-weight: var(--fb-weight-semibold);
            text-decoration: none;
            cursor: pointer;
            transition: background-color var(--fb-motion-fast);
        }

        button:hover, a:hover { background: var(--fb-surface-2); }

        button:focus-visible, a:focus-visible, .round:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        button[disabled] { cursor: progress; opacity: 0.6; }

        .primary { background: var(--fb-accent); color: var(--fb-on-accent); }
        .primary:hover { background: var(--fb-accent-hover); }

        .danger { color: var(--fb-danger-text); }
        .danger:hover { background: var(--fb-danger-bg); }
        .danger.solid { background: var(--fb-danger); color: var(--fb-on-danger); }
        .danger.solid:hover { background: var(--fb-danger-text); }

        [aria-pressed="true"] { background: var(--fb-accent-soft); color: var(--fb-accent-text); }

        .icon {
            inline-size: var(--fb-size-icon-sm);
            block-size: var(--fb-size-icon-sm);
            flex: none;
        }

        .switch-track {
            position: relative;
            inline-size: calc(2 * var(--fb-size-check));
            block-size: var(--fb-size-check);
            border-radius: var(--fb-radius-full);
            background: var(--fb-border-strong);
            transition: background-color var(--fb-motion-fast);
        }

        .switch-track::after {
            content: "";
            position: absolute;
            inset-block-start: var(--fb-space-0);
            inset-inline-start: var(--fb-space-0);
            inline-size: calc(var(--fb-size-check) - 2 * var(--fb-space-0));
            block-size: calc(var(--fb-size-check) - 2 * var(--fb-space-0));
            border-radius: var(--fb-radius-full);
            background: var(--fb-surface);
            transition: translate var(--fb-motion-fast);
        }

        [role="switch"][aria-checked="true"] .switch-track { background: var(--fb-accent); }
        [role="switch"][aria-checked="true"] .switch-track::after { translate: var(--fb-size-check) 0; }

        .note { padding-inline: var(--fb-space-2); color: var(--fb-text-muted); }

        /*
         * The status docks at the end of the bar (decision 0140). All its
         * texts lie on top of each other in one grid cell and only the
         * current one is visible, so its width is that of the longest text
         * in every language and the bar never jumps.
         */
        .state-wrap {
            position: relative;
            display: flex;
            align-self: stretch;
            margin-block: calc(-1 * var(--pad));
            margin-inline-end: calc(-1 * var(--pad));
        }

        .state {
            display: flex;
            align-items: center;
            gap: var(--fb-space-2);
            padding-inline: var(--fb-space-4);
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
            border-radius: 0;
            border-start-end-radius: var(--fb-radius-lg);
            border-end-end-radius: var(--fb-radius-lg);
            font-weight: var(--fb-weight-semibold);
            cursor: default;
            transition: background-color var(--fb-motion-fast), color var(--fb-motion-fast);
        }

        button.state { cursor: pointer; }

        .state[data-tone="success"] { background: var(--fb-success-bg); color: var(--fb-success-text); }
        .state[data-tone="warning"] { background: var(--fb-warning-bg); color: var(--fb-warning-text); }
        .state[data-tone="danger"], .state[data-tone="danger"]:hover { background: var(--fb-danger-bg); color: var(--fb-danger-text); }

        .state-labels { display: grid; }

        .state-labels > span {
            grid-area: 1 / 1;
            display: flex;
            align-items: center;
            gap: var(--fb-space-2);
            white-space: nowrap;
            visibility: hidden;
        }

        .state-labels > .current { visibility: visible; }

        /* Dot, check and warning take the same room, so the check does not widen the bar. */
        .state-mark {
            display: grid;
            place-items: center;
            inline-size: var(--fb-size-icon-sm);
            block-size: var(--fb-size-icon-sm);
            flex: none;
        }

        .state-dot {
            inline-size: var(--fb-size-dot);
            block-size: var(--fb-size-dot);
            flex: none;
            border-radius: var(--fb-radius-full);
            background: currentcolor;
        }

        .state-dot.ring { background: transparent; box-shadow: inset 0 0 0 var(--fb-size-focus) currentcolor; }

        /* Saving is no state of its own, the mark pulses (decision 0141). */
        .state-dot.pulse { animation: fb-pulse calc(5 * var(--fb-motion-normal)) ease-in-out infinite; }

        @keyframes fb-pulse {
            50% { opacity: 0.25; }
        }

        .details {
            position: absolute;
            inset-block-end: calc(100% + var(--fb-space-2));
            inset-inline-end: 0;
            display: grid;
            gap: var(--fb-space-2);
            inline-size: max-content;
            max-inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-narrow));
            padding: var(--fb-space-3);
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            box-shadow: var(--fb-shadow-lg);
            color: var(--fb-text);
            font-weight: var(--fb-weight-regular);
        }

        .details[data-tone="danger"] { color: var(--fb-danger-text); }
        .details p, .details ul { margin: 0; }
        .details ul { padding-inline-start: var(--fb-space-4); }
        .details button { justify-self: start; color: var(--fb-text); }
        .details .choices { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); }

        [aria-disabled="true"] { cursor: default; opacity: 0.5; }
        [aria-disabled="true"]:hover { background: transparent; }
        .primary[aria-disabled="true"], .primary[aria-disabled="true"]:hover { background: var(--fb-surface-2); color: var(--fb-text-muted); opacity: 1; }

        .outline {
            position: absolute;
            border: var(--fb-size-focus) solid var(--fb-accent);
            border-radius: var(--fb-radius-sm);
        }

        .outline[data-kind="block"], .outline[data-kind="area"], .outline[data-kind="entry"] { border-style: dashed; }
        .outline[data-kind="entry"] .label { display: none; }

        /* The corner under the tab is square, so frame and tab meet as one (decision 0204). */
        .outline:not([data-kind="entry"]) { border-start-start-radius: 0; }
        .outline.below:not([data-kind="entry"]) { border-start-start-radius: var(--fb-radius-sm); border-end-start-radius: 0; }
        .outline[data-kind="area"] { background: var(--fb-accent-soft); opacity: 0.8; }
        .outline[data-kind="problem"] { border-color: var(--fb-danger); }
        .outline[data-kind="problem"] .label { background: var(--fb-danger); color: var(--fb-on-danger); }

        .label {
            position: absolute;
            inset-block-end: 100%;
            inset-inline-start: calc(-1 * var(--fb-size-focus));
            padding: var(--fb-space-0) var(--fb-space-2);
            border-radius: var(--fb-radius-sm) var(--fb-radius-sm) 0 0;
            background: var(--fb-accent);
            color: var(--fb-on-accent);
            font-size: var(--fb-text-2xs);
            font-weight: var(--fb-weight-semibold);
            white-space: nowrap;
        }

        /* The tab of the field under the pointer or with the focus carries its buttons (decision 0150). */
        .label.tools {
            display: flex;
            align-items: center;
            padding: 0;
            pointer-events: auto;
        }

        .label.tools > span { padding-inline: var(--fb-space-2); }

        .label.tools button {
            display: grid;
            place-items: center;
            min-inline-size: var(--fb-space-6);
            min-block-size: var(--fb-space-6);
            padding: 0;
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-accent-hover);
            border-radius: 0;
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        .label.tools button:last-child { border-start-end-radius: var(--fb-radius-sm); }
        .label.tools button:hover { background: var(--fb-accent-hover); }
        .label.tools button:focus-visible { outline-offset: calc(-1 * var(--fb-size-focus)); outline-color: var(--fb-on-accent); }
        .label.tools button[disabled] { cursor: default; opacity: 0.5; }
        .label.tools .icon { inline-size: var(--fb-size-icon-sm); block-size: var(--fb-size-icon-sm); }

        /* A choice on the tab, e.g. the text size of a field (decision 0399). */
        .label.tools select {
            min-block-size: var(--fb-space-6);
            padding-block: 0;
            padding-inline: var(--fb-space-1);
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-accent-hover);
            border-radius: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
        }

        .label.tools select:hover { background: var(--fb-accent-hover); }
        .label.tools select:focus-visible { outline-offset: calc(-1 * var(--fb-size-focus)); outline-color: var(--fb-on-accent); }
        .label.tools select option { color: var(--fb-text); }
        .outline.below .label.tools button:last-child { border-start-end-radius: 0; border-end-end-radius: var(--fb-radius-sm); }

        .outline.below .label {
            inset-block: 100% auto;
            border-radius: 0 0 var(--fb-radius-sm) var(--fb-radius-sm);
        }

        .visually-hidden {
            position: absolute;
            inline-size: 1px;
            block-size: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }


        .more { position: relative; display: flex; }

        .more > button { padding-inline: var(--fb-space-2); }

        .menu {
            position: absolute;
            inset-block-end: calc(100% + 2 * var(--fb-space-2));
            inset-inline-end: calc(-1 * var(--fb-space-2));
            display: grid;
            gap: var(--fb-space-0);
            min-inline-size: calc(var(--fb-size-narrow) / 2);
            padding: var(--fb-space-1);
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            box-shadow: var(--fb-shadow-lg);
        }

        .menu [role="group"], .menu form { display: grid; gap: var(--fb-space-0); margin: 0; }

        .menu [role="group"] + [role="group"] {
            margin-block-start: var(--fb-space-1);
            padding-block-start: var(--fb-space-1);
            border-block-start: var(--fb-size-border) solid var(--fb-border);
        }

        .menu-heading {
            padding: var(--fb-space-1) var(--fb-space-3);
            color: var(--fb-text-muted);
            font-size: var(--fb-text-xs);
            font-weight: var(--fb-weight-semibold);
        }

        .menu [role^="menuitem"] {
            justify-content: flex-start;
            inline-size: 100%;
            font-weight: var(--fb-weight-regular);
            white-space: nowrap;
        }

        .menu .narrow-only { display: none; }

        .menu [role="menuitemcheckbox"][aria-checked="true"] { background: var(--fb-accent-soft); color: var(--fb-accent-text); }

        .toolbar {
            position: absolute;
            /* Over the bar when the selection is at the foot of the window, else the bar takes its clicks. */
            z-index: 1;
            display: flex;
            gap: var(--fb-space-1);
            padding: var(--fb-space-1);
            pointer-events: auto;
            background: var(--fb-surface);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-md);
            box-shadow: var(--fb-shadow-sm);
            translate: 0 calc(-100% - var(--fb-space-2));
        }

        .toolbar.below { translate: 0 var(--fb-space-2); }

        .toolbar button {
            justify-content: center;
            min-inline-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-1);
        }

        .toolbar select {
            min-block-size: var(--fb-size-control-sm);
            padding-inline: var(--fb-space-2);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: inherit;
            font: inherit;
            font-size: var(--fb-text-sm);
        }

        .toolbar select:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        dialog {
            pointer-events: auto;
            inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog));
            padding: var(--fb-space-5);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-lg);
            background: var(--fb-surface);
            color: var(--fb-text);
            box-shadow: var(--fb-shadow-lg);
            font: inherit;
        }

        dialog::backdrop { background: var(--fb-backdrop); }

        dialog form { display: grid; gap: var(--fb-space-3); }

        dialog h2 {
            margin: 0;
            font-size: var(--fb-text-lg);
            font-weight: var(--fb-weight-bold);
        }

        dialog label { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }

        dialog input:not([type]), dialog input[type="text"], dialog select {
            min-block-size: var(--fb-size-control);
            padding-inline: var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: inherit;
            font: inherit;
            font-weight: var(--fb-weight-regular);
        }

        dialog :is(input, select):focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        dialog .check { display: flex; align-items: center; gap: var(--fb-space-2); font-weight: var(--fb-weight-regular); }

        .hint { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

        .results {
            display: grid;
            gap: var(--fb-space-0);
            max-block-size: calc(6 * var(--fb-size-control));
            margin: 0;
            padding: 0;
            overflow-y: auto;
            list-style: none;
        }

        .results button {
            inline-size: 100%;
            justify-content: space-between;
            font-weight: var(--fb-weight-regular);
            text-align: start;
        }

        .results small, .chosen small { color: var(--fb-text-muted); }

        .chosen {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--fb-space-2);
            min-block-size: var(--fb-size-control);
            padding-inline: var(--fb-space-3);
            border-radius: var(--fb-radius-md);
            background: var(--fb-accent-soft);
        }

        dialog.link .file { justify-self: start; }

        /* Raw HTML in a text area with a fixed-width font (decision 0403). */
        dialog.html { inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog-wide, 48rem)); }

        /* A screen of the backend in a frame, e.g. the form of a job (decision 0412). */
        dialog.embed {
            inline-size: min(calc(100vw - 2 * var(--fb-space-4)), 64rem);
            block-size: min(calc(100dvh - 2 * var(--fb-space-4)), 60rem);
            padding: 0;
            overflow: hidden;
        }

        dialog.embed[open] { display: grid; grid-template-rows: auto minmax(0, 1fr); }

        dialog.embed header {
            display: flex;
            align-items: center;
            gap: var(--fb-space-3);
            padding: var(--fb-space-3) var(--fb-space-3) var(--fb-space-3) var(--fb-space-5);
            border-block-end: var(--fb-size-border) solid var(--fb-border);
        }

        dialog.embed header h2 { flex: 1; }
        dialog.embed header .hint { flex: 2; margin: 0; }

        dialog.embed header button {
            display: inline-grid;
            place-items: center;
            inline-size: var(--fb-size-control);
            block-size: var(--fb-size-control);
            padding: 0;
            border: 0;
            border-radius: var(--fb-radius-md);
            background: transparent;
            color: inherit;
            cursor: pointer;
        }

        dialog.embed header button:hover { background: var(--fb-surface-2); }
        dialog.embed header button svg { inline-size: 1.25rem; block-size: 1.25rem; }
        dialog.embed iframe { inline-size: 100%; block-size: 100%; border: 0; background: var(--fb-surface); }

        dialog.html textarea {
            min-block-size: 14rem;
            padding: var(--fb-space-2) var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: inherit;
            font-family: var(--fb-font-mono, ui-monospace, monospace);
            font-size: var(--fb-text-sm);
            font-weight: var(--fb-weight-regular);
            line-height: 1.5;
            resize: vertical;
            tab-size: 2;
            white-space: pre;
        }

        dialog.html textarea:focus-visible {
            outline: var(--fb-size-focus) solid var(--fb-focus);
            outline-offset: var(--fb-size-focus-offset);
        }

        .actions { display: flex; flex-wrap: wrap; gap: var(--fb-space-2); justify-content: flex-end; }
        .actions .open { margin-inline-end: auto; }

        /*
         * On a phone the bar stays one line: the status is a dot like in
         * the sitemap, the switch and "Undo" are icons (their text stays
         * for screen readers and in the tooltip), and only "Publish" may
         * shorten its text if the screen is very narrow.
         */
        @media (max-width: 30rem) {
            .bar { --pad: var(--fb-space-1); flex-wrap: nowrap; gap: var(--fb-space-1); }
            .bar > * { flex-shrink: 0; }
            .bar > [data-fb-page] { display: none; }
            .menu .narrow-only { display: flex; }
            .bar > button, .bar > fb-search > button, .bar > fb-help > button { padding-inline: var(--fb-space-2); }
            .state { padding-inline: var(--fb-space-1); }

            .bar > .primary {
                display: block;
                flex-shrink: 1;
                min-inline-size: 0;
                overflow: hidden;
                line-height: var(--fb-size-control-sm);
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .state-text, .button-text {
                position: absolute;
                inline-size: 1px;
                block-size: 1px;
                overflow: hidden;
                clip-path: inset(50%);
                white-space: nowrap;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            * { transition: none !important; animation: none !important; }
        }
    `, arrangingStyles, mediaStyles, iconPickerStyles, designStyles, shareStyles, commentStyles, outlineStyles, structureStyles, elementsStyles, draggingStyles, previewStyles, pageStyles, navigationStyles, writingStyles];

    constructor() {
        super();
        this.config = null;
        this.collapsed = read(COLLAPSED) === '1';
        this.busy = false;
        this.message = null;
        this.confirming = false;
        this.confirmingPublish = false;
        this.showAll = false;
        this.current = null;
        this.undo = [];
        this.link = null;
        this.htmlEdit = null;
        this.embed = null;
        this.toolbar = null;
        this.menu = false;
        this.flash = false;
        this.flashTimer = 0;
        this.details = false;
        // What publishing found missing, with the places to mark (decision 0143).
        this.problems = [];
        this.problemsText = '';
        // Changes from before the server never confirmed (decision 0330).
        this.unsaved = [];
        // A screen of the backend in the dialog says that a form was saved (decision 0412).
        this.onMessage = (event) => {
            if (event.origin === location.origin && event.data?.type === 'fb-form-success' && this.embed) {
                this.embed = { ...this.embed, changed: true };
            }
        };
        this.onOutside = (event) => {
            const path = event.composedPath();

            if (this.menu && !path.includes(this.renderRoot.querySelector('.more'))) {
                this.menu = false;
            }

            if (this.details && !path.includes(this.renderRoot.querySelector('.state-wrap'))) {
                this.details = false;
            }
        };
        this.saving = 0;
        this.pages = null;
        this.editing = null;
        this.arranging = null;
        this.media = new MediaPicker(this);
        this.icons = new IconPicker(this);
        // Writing at a field with the AI (decision 0430).
        this.writing = new Writing(this);
        this.design = new DesignPanel(this);
        this.share = new SharePreview(this);
        this.comments = new CommentsPanel(this);
        this.outline = new OutlinePanel(this);
        this.structure = new StructurePanel(this);
        this.elements = new ElementsPanel(this);
        this.drag = new Drag(this);
        this.preview = new Preview(this);
        this.pagePanel = new PagePanel(this);
        this.navigationPanel = new NavigationPanel(this);
        this.frame = 0;
        this.redraw = () => {
            if (this.frame === 0 && (this.current || this.showAll || this.toolbar || this.arranging?.block || this.drag?.active || this.problems.length > 0 || this.comments.threads.length > 0)) {
                this.frame = requestAnimationFrame(() => {
                    this.frame = 0;
                    this.requestUpdate();
                });
            }
        };
        this.onPoint = (event) => {
            if (unmoved(event, this.held ?? null)) {
                return;
            }

            this.held = null;
            this.point(event.target);
        };
        this.onLeave = (event) => {
            if (!event.relatedTarget) {
                this.current = null;
            }
        };
        this.onFocus = (event) => this.point(event.target);
        // A popover of the theme that opens later, e.g. its menu, lies above
        // the bar in the top layer and would cover its frames and tabs.
        this.onToggle = (event) => {
            if (event.newState === 'open' && event.target !== this && event.target.matches?.(':popover-open')) {
                this.raise(true);
            }
        };
    }

    createRenderRoot() {
        const root = super.createRenderRoot();
        const tokens = new CSSStyleSheet();
        tokens.replaceSync(this.config?.tokens ?? '');
        root.adoptedStyleSheets = [tokens, ...root.adoptedStyleSheets];

        return root;
    }

    connectedCallback() {
        super.connectedCallback();
        this.raise();
        document.addEventListener('pointerdown', this.onOutside, true);
        document.addEventListener('toggle', this.onToggle, true);
        addEventListener('message', this.onMessage);
        const theme = read(THEME);

        if (theme === 'light' || theme === 'dark') {
            this.dataset.theme = theme;
        }

        if (this.marking) {
            this.undo = readSession(this.undoKey);
            this.editing = new Editing(this);
            this.editing.start();
            this.arranging = new Arranging(this);
            this.arranging.start();
            document.addEventListener('pointerover', this.onPoint, true);
            document.addEventListener('pointerout', this.onLeave, true);
            document.addEventListener('focusin', this.onFocus, true);
            addEventListener('scroll', this.redraw, { passive: true, capture: true });
            addEventListener('resize', this.redraw, { passive: true });
        } else if (this.config?.editing && this.config?.comments) {
            // Pins of comments follow their places on pages one may not change as well.
            addEventListener('scroll', this.redraw, { passive: true, capture: true });
            addEventListener('resize', this.redraw, { passive: true });
        }

        // Comments of the page, for the counter and the pins (decision 0156).
        if (this.config?.editing) {
            this.comments.load();
        }

        // The menu entry "Design" of the backend opens the website with the panel.
        if (location.hash === '#fb-design' && this.config?.design && this.config.editing) {
            history.replaceState(null, '', location.pathname + location.search);
            this.updateComplete.then(() => this.design.show());
        }

        // A new address or a new version opens the panel "Page" again there (decision 0347).
        if (location.hash === PAGE_HASH && this.pagePanel.available) {
            history.replaceState(null, '', location.pathname + location.search);
            this.updateComplete.then(() => this.pagePanel.show());
        }

        // The preview by screen size stays over a reload (decision 0410).
        this.preview.start();
    }

    /**
     * Puts the bar into the top layer, where the window is its frame even
     * if the theme sets a transform or filter on html or body (decision 0151).
     * A manual popover closes neither with Escape nor with other popovers.
     * Again on top raises it above a popover of the theme opened after it.
     */
    raise(again = false) {
        if (typeof this.showPopover !== 'function') {
            return;
        }

        this.popover = 'manual';

        if (again && this.matches(':popover-open')) {
            this.hidePopover();
        }

        if (!this.matches(':popover-open')) {
            this.showPopover();
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        document.removeEventListener('pointerdown', this.onOutside, true);
        document.removeEventListener('toggle', this.onToggle, true);
        removeEventListener('message', this.onMessage);
        this.editing?.stop();
        this.arranging?.stop();
        this.comments.stopPicking();
        document.removeEventListener('pointerover', this.onPoint, true);
        document.removeEventListener('pointerout', this.onLeave, true);
        document.removeEventListener('focusin', this.onFocus, true);
        removeEventListener('scroll', this.redraw, { capture: true });
        removeEventListener('resize', this.redraw);
    }

    /**
     * Panels end above the bar, whose height changes with its content,
     * and the page gets as much room at its end, so the bar never covers
     * the footer. The room goes into the last element of the page, so its
     * background runs on below it (decision 0204).
     */
    updated() {
        const bar = this.renderRoot.querySelector('.bar, .round');
        const height = bar ? `${Math.ceil(bar.getBoundingClientRect().height)}px` : '0px';

        if (this.style.getPropertyValue('--bar-block-size') !== height) {
            this.style.setProperty('--bar-block-size', height);
            this.makeRoom(bar ? `${height} + 2rem` : null);
        }
    }

    /** Pads the last element of the page by the room, or gives back its own padding without. */
    makeRoom(room) {
        if (this.room) {
            this.room.element.style.paddingBlockEnd = this.room.inline;
            this.room = null;
        }

        if (!room) {
            return;
        }

        const element = [...document.body.children].reverse().find((child) => child !== this
            && !['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE', 'DIALOG'].includes(child.tagName)
            && !child.tagName.startsWith('FB-')
            && !['none', 'contents'].includes(getComputedStyle(child).display)
            && !['absolute', 'fixed'].includes(getComputedStyle(child).position)) ?? document.body;
        const own = getComputedStyle(element).paddingBlockEnd;

        this.room = { element, inline: element.style.paddingBlockEnd };
        element.style.paddingBlockEnd = `calc(${own} + ${room})`;
    }

    get marking() {
        return Boolean(this.config?.editing && this.config?.marking);
    }

    get undoKey() {
        return UNDO + (this.config?.page?.id ?? '');
    }

    get labels() {
        return this.config?.labels ?? {};
    }

    render() {
        if (!this.config) {
            return nothing;
        }

        const arranging = this.arranging;

        // The preview covers the window; the page in its frame has a bar of its own (decision 0410).
        if (this.preview.state) {
            return this.preview.view();
        }

        return html`${this.outlines()}${this.config.editing ? this.comments.pins() : nothing}${this.comments.pickHint()}${arranging?.tools() ?? nothing}${arranging?.entryTools() ?? nothing}${this.toolbarView()}${arranging?.panelView() ?? nothing}${this.design.view()}${this.pagePanel.view()}${this.navigationPanel.view()}${this.comments.view()}${this.outline.view()}${this.structure.view()}${this.elements.view()}${this.collapsed ? this.round() : this.bar()}${arranging?.pickerDialog() ?? nothing}${this.linkDialog()}${this.htmlDialog()}${this.embedDialog()}${this.media.dialog()}${this.icons.dialog()}${this.writing.dialog()}${this.share.dialog()}${this.drag.view()}`;
    }

    round() {
        return html`<button type="button" class="round" aria-label=${this.labels.expand} title=${this.labels.expand}
            aria-expanded="false" @click=${() => this.collapse(false)}>${icon('pencil')}</button>`;
    }

    bar() {
        const { editing, page } = this.config;
        const labels = this.labels;

        return html`<div class="bar" role="region" aria-label=${labels.bar}>
            <button type="button" role="switch" aria-checked=${editing ? 'true' : 'false'} ?disabled=${this.busy} title=${labels.edit}
                @click=${() => this.toggle(!editing)}>
                <span class="switch-track" aria-hidden="true"></span><span class="button-text">${labels.edit}</span>
            </button>
            ${editing ? this.pageControls(page) : nothing}
            ${editing && !this.confirming && !this.confirmingPublish ? this.pagePanel.button() : nothing}
            ${editing ? this.comments.button() : nothing}
            ${this.search()}
            ${this.help()}
            ${this.more()}
            <button type="button" aria-label=${labels.collapse} title=${labels.collapse} aria-expanded="true"
                @click=${() => this.collapse(true)}>${icon('collapse')}</button>
            ${this.stateView()}
            <p class="visually-hidden" role="status">${this.message?.text ?? ''}</p>
        </div>`;
    }

    /**
     * What the status shows: only whether visitors see what one sees
     * (decision 0141), an error first.
     */
    get state() {
        const page = this.config.editing ? this.config.page : null;

        if (this.message?.tone === 'danger' || this.problems.length > 0 || this.unsaved.length > 0) {
            return 'error';
        }

        return page ? this.drafts(page).status : null;
    }

    stateView() {
        const state = this.state;

        if (state === null) {
            return nothing;
        }

        const labels = this.labels;
        const tones = { published: 'success', changed: 'warning', draft: 'warning', error: 'danger' };
        const locked = this.config.editing && this.config.page?.locked;
        const text = labels[state] ?? state;

        // Saving only shows in the mark: it pulses, then a check stays for a moment.
        const mark = (key) => {
            if (key === 'error') {
                return icon('warning');
            }

            if (key === state && this.flash && this.saving === 0) {
                return icon('check');
            }

            return html`<span class="state-dot ${key === 'draft' ? 'ring' : ''} ${key === state && this.saving > 0 ? 'pulse' : ''}"></span>`;
        };

        return html`<div class="state-wrap" @keydown=${(event) => this.detailsKey(event)}>
            <button type="button" class="state" data-state=${state} data-tone=${tones[state]}
                title=${state === 'error' ? labels.showError : labels.explainStatus}
                aria-expanded=${this.details ? 'true' : 'false'} aria-controls="fb-state-details"
                @click=${() => { this.details = !this.details; }}>
                <span class="visually-hidden">${labels.status}: ${text}${locked ? `, ${labels.locked}` : ''}</span>
                ${locked ? icon('lock') : nothing}
                <span class="state-labels" aria-hidden="true">${Object.keys(tones).map((key) => html`<span class=${key === state ? 'current' : ''}><span class="state-mark">${mark(key)}</span><span class="state-text">${labels[key] ?? key}</span></span>`)}</span>
            </button>
            ${this.details ? html`<div class="details" id="fb-state-details" data-tone=${tones[state]}>${this.explanation(state, locked)}</div>` : nothing}
        </div>`;
    }

    /** What the status means, in a sentence or two (decision 0141). */
    explanation(state, locked) {
        const labels = this.labels;

        if (state === 'error' && this.unsaved.length > 0 && this.message?.tone !== 'danger') {
            return this.unsavedView();
        }

        if (state === 'error' && this.problems.length > 0) {
            return this.problemsView();
        }

        if (state === 'error') {
            return html`<p>${this.message.text}</p>
                ${this.message.reload ? html`<button type="button" @click=${() => location.reload()}>${labels.reload}</button>` : nothing}`;
        }

        const saved = state === 'published' ? nothing : html`<p>${this.saving > 0 ? labels.saving : labels.allSaved}</p>`;

        return html`<p>${labels[`explain${state[0].toUpperCase()}${state.slice(1)}`]}</p>
            ${saved}
            ${locked ? html`<p>${labels.locked}.</p>` : nothing}
            ${this.config.editing && this.config.page?.protected ? html`<p>${labels.protectedPage}</p>` : nothing}
            ${this.config.protection ? html`<p>${labels.protectedSite}</p>` : nothing}`;
    }

    /**
     * What publishing found missing: how many, a way to the first marked
     * field, and those the page does not show by block and field.
     */
    problemsView() {
        const labels = this.labels;
        const count = this.problems.length;
        const shown = this.problems.filter((problem) => problem.element?.isConnected);
        const hidden = this.problems.filter((problem) => !problem.element?.isConnected);
        const inPanel = this.problems.filter((problem) => problem.panel);
        const where = (problem) => [problem.block?.dataset.fbTitle, problem.path].filter(Boolean).join(' · ');

        return html`<p>${this.problemsText}</p>
            <p>${count === 1 ? labels.oneProblem : labels.problems.replace('{count}', count)}</p>
            ${hidden.length > 0 ? html`<ul>${hidden.map((problem) => html`<li>${where(problem) ? `${where(problem)}: ` : ''}${problem.message}</li>`)}</ul>` : nothing}
            ${shown.length > 0 ? html`<button type="button" data-fb-first-problem @click=${() => this.showProblem(shown[0].element)}>${labels.firstProblem}</button>` : nothing}
            ${inPanel.length > 0 && this.pagePanel.available ? html`<button type="button" data-fb-page-problem @click=${() => this.showPageProblems(inPanel)}>${labels.pageShowProblem}</button>` : nothing}`;
    }

    /** Opens the panel "Page" with the fields that publishing named (decision 0347). */
    showPageProblems(problems) {
        this.details = false;
        this.pagePanel.show(Object.fromEntries(problems.map((problem) => [problem.panel, problem.message])));
    }

    /**
     * Changes from the last visit that never reached the server, by block
     * and field, to save now or to drop (decision 0330).
     */
    unsavedView() {
        const labels = this.labels;
        const count = this.unsaved.length;
        const name = (item) => [item.element.closest('[data-fb-block]')?.dataset.fbTitle, item.element.dataset.fbLabel].filter(Boolean).join(' · ') || item.element.dataset.fbField;

        return html`<p>${count === 1 ? labels.oneUnsaved : labels.unsaved.replace('{count}', count)}</p>
            <ul>${this.unsaved.map((item) => html`<li>${name(item)}${item.changed ? ` (${labels.unsavedChanged})` : ''}</li>`)}</ul>
            <div class="choices">
                <button type="button" data-fb-restore @click=${() => this.restoreUnsaved()}>${labels.restoreUnsaved}</button>
                <button type="button" data-fb-forget @click=${() => this.forgetUnsaved()}>${labels.forgetUnsaved}</button>
            </div>`;
    }

    /** Offers changes from before, with the explanation open. */
    offerUnsaved(items) {
        this.unsaved = items;
        this.details = true;
    }

    async restoreUnsaved() {
        const items = this.unsaved;
        this.unsaved = [];
        this.details = false;

        for (const item of items) {
            await this.editing.restore(item);
        }
    }

    forgetUnsaved() {
        this.editing.forgetUnsaved(this.unsaved);
        this.unsaved = [];
        this.details = false;
    }

    /** A field did not save: the error says the browser keeps the change. */
    keptUnsaved() {
        if (this.message?.tone === 'danger' && this.editing?.unsaved.key) {
            this.message = { ...this.message, text: `${this.message.text} ${this.labels.keptUnsaved}` };
        }
    }

    /** Scrolls to a marked field and puts the focus into it. */
    showProblem(element) {
        this.details = false;
        element.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        element.focus({ preventScroll: true });
    }

    /** A field got a value: its mark goes, and with the last one the error. */
    solved(element) {
        if (!this.problems.some((problem) => problem.element === element)) {
            return;
        }

        this.problems = this.problems.filter((problem) => problem.element !== element);

        if (this.problems.length === 0) {
            this.details = false;
        }
    }

    detailsKey(event) {
        if (event.key === 'Escape' && this.details) {
            event.preventDefault();
            event.stopPropagation();
            this.details = false;
            this.renderRoot.querySelector('.state')?.focus();
        }
    }

    /** "Saved" stays a moment, then the status of the page comes back. */
    saved() {
        clearTimeout(this.flashTimer);
        this.flash = true;
        this.flashTimer = setTimeout(() => { this.flash = false; }, 2000);
    }

    /**
     * What the drafts of the page, of the fields of the website (decision
     * 0128) and of the media the page uses (decision 0147) allow.
     */
    drafts(page) {
        const site = this.siteDraft;
        const media = this.mediaDrafts.length > 0;
        // Media drafts count for those who may publish them; others publish only the page.
        const mediaOpen = media && this.config.media.publish;
        // So do the drafts of objects whose fields the page shows (decision 0241).
        const objectsOpen = this.objectDrafts.some((object) => object.publish);
        // And the drafts of the navigations of the theme (decision 0349).
        const navigations = this.navigationDrafts.length > 0;

        return {
            status: page.status === 'published' && (site || mediaOpen || objectsOpen || navigations) ? 'changed' : page.status,
            canPublish: page.canPublish || (site && this.config.site.publish) || mediaOpen || objectsOpen || (navigations && this.config.navigations.publish),
            canDiscard: page.canDiscard || (site && this.config.site.discard) || (media && this.config.media.discard) || this.objectDrafts.some((object) => object.discard) || (navigations && this.config.navigations.discard),
        };
    }

    /**
     * The menu "More" (decision 0139): what is needed less often, in
     * sections for this page and for the whole website, each entry only
     * with its right. Without entries there is no menu.
     */
    /** The help about editing on the website as a panel at the side (decision 0218). */
    help() {
        const help = this.config.help;

        return help ? html`<fb-help src=${help.src} base=${help.base} .labels=${help.labels}>
            <button type="button" aria-label=${help.labels.help} title=${help.labels.help}>${icon('info')}</button>
        </fb-help>` : nothing;
    }

    /** The search of the backend, also with Ctrl+K or ⌘+K (decision 0217). */
    search() {
        const search = this.config.search;

        return search ? html`<fb-search src=${search.src} shortcut .labels=${search.labels}>
            <button type="button" aria-label=${search.labels.search} title=${`${search.labels.search} (${Search.keys()})`}
                aria-keyshortcuts="Control+K Meta+K">${icon('search')}</button>
        </fb-search>` : nothing;
    }

    more() {
        const { editing, page } = this.config;
        const labels = this.labels;
        const canDiscard = editing && page && !this.confirming && this.drafts(page).canDiscard;
        const forPage = [
            this.marking ? html`<button type="button" role="menuitemcheckbox" aria-checked=${this.showAll ? 'true' : 'false'}
                @click=${() => this.choose(() => { this.showAll = !this.showAll; })}>${icon('places')}${labels.showAll}</button>` : nothing,
            editing && page ? html`<button type="button" role="menuitem"
                @click=${() => this.choose(() => this.outline.show())}>${icon('outline')}${labels.outline}</button>` : nothing,
            editing && page ? html`<button type="button" role="menuitem"
                @click=${() => this.choose(() => this.structure.show())}>${icon('structure')}${labels.structure}</button>` : nothing,
            editing && page ? html`<button type="button" role="menuitem"
                @click=${() => this.choose(() => this.elements.show())}>${icon('elements')}${labels.elements}</button>` : nothing,
            this.preview.available ? html`<button type="button" role="menuitem" title=${labels.previewHint}
                @click=${() => this.choose(() => this.preview.show())}>${icon('devices')}${labels.preview}</button>` : nothing,
            // On a phone the panel "Page" is here instead of in the bar (decision 0347).
            this.pagePanel.available ? html`<button type="button" role="menuitem" class="narrow-only"
                @click=${() => this.choose(() => this.pagePanel.show())}>${icon('file')}${labels.pageTitle}</button>` : nothing,
            page ? html`<a role="menuitem" href=${page.backend}>${icon('external')}${labels.backend}</a>` : nothing,
            canDiscard ? html`<button type="button" role="menuitem" class="danger" ?disabled=${this.busy}
                @click=${() => this.choose(() => this.confirm())}>${icon('trash')}${labels.discard}</button>` : nothing,
        ].filter((item) => item !== nothing);
        const forSite = [
            this.config.design && editing ? html`<button type="button" role="menuitem"
                @click=${() => this.choose(() => this.design.show())}>${icon('palette')}${labels.design}</button>` : nothing,
            this.navigationPanel.menuEntry(),
            this.config.preview ? html`<button type="button" role="menuitem"
                @click=${() => this.choose(() => this.share.show(() => this.renderRoot.querySelector('[data-fb-more]')?.focus()))}>${icon('link')}${labels.share}</button>` : nothing,
            this.config.access ? html`<a role="menuitem" href=${this.config.access}>${icon('lock')}${labels.access}</a>` : nothing,
        ].filter((item) => item !== nothing);
        // Account and signing out at the end (decision 0347).
        const forYou = [
            this.config.account ? html`<a role="menuitem" href=${this.config.account}>${icon('user')}${labels.account}</a>` : nothing,
            this.config.logout ? html`<form method="post" action=${this.config.logout}><input type="hidden" name="_csrf" .value=${this.config.csrf ?? ''}>
                <button type="submit" role="menuitem">${icon('signOut')}${labels.signOut}</button></form>` : nothing,
        ].filter((item) => item !== nothing);

        if (forPage.length === 0 && forSite.length === 0 && forYou.length === 0) {
            return nothing;
        }

        const group = (id, heading, items) => items.length === 0 ? nothing : html`<div role="group" aria-labelledby=${id}>
            <div class="menu-heading" id=${id} role="presentation">${heading}</div>${items}</div>`;

        // A click keeps the focus where it is: Safari would otherwise move it to the page on
        // pressing the mouse, the menu would close, and the click would hit nothing.
        return html`<div class="more" @focusout=${(event) => this.leaveMenu(event)} @mousedown=${(event) => event.preventDefault()}>
            <button type="button" data-fb-more aria-haspopup="menu" aria-expanded=${this.menu ? 'true' : 'false'} aria-controls="fb-more-menu"
                aria-label=${labels.more} title=${labels.more} @click=${() => (this.menu ? this.closeMenu() : this.openMenu(true))}
                @keydown=${(event) => this.moreKey(event)}>${icon('more')}</button>
            ${this.menu ? html`<div class="menu" id="fb-more-menu" role="menu" aria-label=${labels.more} @keydown=${(event) => this.menuKey(event)}>
                ${group('fb-more-page', labels.thisPage, forPage)}${group('fb-more-site', labels.website, forSite)}${group('fb-more-you', labels.you, forYou)}
            </div>` : nothing}
        </div>`;
    }

    get menuItems() {
        // Only the shown ones: some are there for small screens only.
        return [...this.renderRoot.querySelectorAll('.menu [role^="menuitem"]')].filter((item) => item.getClientRects().length > 0);
    }

    async openMenu(open, last = false) {
        this.menu = open;

        if (open) {
            await this.updateComplete;
            const items = this.menuItems;
            (last ? items.at(-1) : items[0])?.focus();
        }
    }

    async closeMenu() {
        this.menu = false;
        await this.updateComplete;
        this.renderRoot.querySelector('[data-fb-more]')?.focus();
    }

    /** Runs an entry and closes the menu; the entry decides where the focus goes. */
    choose(run) {
        this.menu = false;
        run();
    }

    moreKey(event) {
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            this.openMenu(true, event.key === 'ArrowUp');
        }
    }

    /** Arrow keys, Home and End move through the entries, Escape closes (menu pattern of the ARIA guide). */
    menuKey(event) {
        const items = this.menuItems;
        const index = items.indexOf(this.renderRoot.activeElement);
        const next = {
            ArrowDown: (index + 1) % items.length,
            ArrowUp: (index - 1 + items.length) % items.length,
            Home: 0,
            End: items.length - 1,
        }[event.key];

        if (next !== undefined) {
            event.preventDefault();
            items[next]?.focus();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            this.closeMenu();
        } else if (event.key === 'Tab') {
            this.menu = false;
        }
    }

    leaveMenu(event) {
        if (this.menu && !event.currentTarget.contains(event.relatedTarget)) {
            this.menu = false;
        }
    }

    /** "Discard the draft" asks in the bar first; the focus waits on "Cancel". */
    async confirm() {
        this.confirming = true;
        await this.updateComplete;
        this.renderRoot.querySelector('[data-fb-cancel]')?.focus();
    }

    async cancelConfirm() {
        this.confirming = false;
        await this.updateComplete;
        this.renderRoot.querySelector('[data-fb-more]')?.focus();
    }

    pageControls(page) {
        const labels = this.labels;

        if (!page) {
            return html`<span class="note">${this.config.designPage ? labels.designPage : labels.readOnly}</span>`;
        }

        if (this.confirmingPublish) {
            return html`<span class="note">${labels.mediaElsewhere.replace('{images}', this.imageNames(this.mediaDrafts.filter((draft) => draft.elsewhere > 0)))}</span>
                <button type="button" class="primary" ?disabled=${this.busy} @click=${() => this.publish(true)}>${labels.publish}</button>
                <button type="button" data-fb-cancel @click=${() => this.cancelPublish()}>${labels.cancel}</button>`;
        }

        if (this.confirming) {
            return html`<span class="note">${labels.discardConfirm}</span>
                <button type="button" class="danger solid" ?disabled=${this.busy} @click=${() => this.discard()}>${labels.discardYes}</button>
                <button type="button" data-fb-cancel @click=${() => this.cancelConfirm()}>${labels.cancel}</button>`;
        }

        const { canPublish } = this.drafts(page);
        const mayPublish = page.mayPublish || this.config.site?.publish || this.config.media?.publish;
        const undo = this.undo.length > 0;

        // Both stay in place without anything to do, so the bar keeps its width (decision 0140).
        return html`
            ${this.config.marking ? nothing : html`<span class="note">${labels.readOnly}</span>`}
            ${this.config.marking ? html`<button type="button" ?disabled=${this.busy} aria-disabled=${undo ? 'false' : 'true'}
                title=${undo ? labels.undo : labels.nothingToUndo}
                @click=${() => { if (undo) { this.undoLast(); } }}>${icon('undo')}<span class="button-text">${labels.undo}</span></button>` : nothing}
            ${mayPublish ? html`<button type="button" class="primary" ?disabled=${this.busy} aria-disabled=${canPublish ? 'false' : 'true'}
                title=${!canPublish ? labels.allPublished : page.canPublish && page.offlineParents.length ? labels.offlineParents.replace('{pages}', page.offlineParents.join(', ')) : nothing}
                @click=${() => { if (canPublish) { this.publish(); } }}>${labels.publish}</button>` : nothing}`;
    }

    /** Outlines with labels over the marked places, fixed to the viewport. */
    outlines() {
        if (!this.marking) {
            return nothing;
        }

        const selected = this.arranging?.block;
        const entry = this.arranging?.entry?.element;
        const elements = this.showAll
            ? [...document.querySelectorAll(`${this.markedSelector}, [data-fb-entry]`)]
            : [...new Set([selected, entry, this.current].filter((element) => element?.isConnected))];

        // A field with a problem has its own outline.
        const marked = new Set(this.problems.map((problem) => problem.element));

        const shown = elements.filter((element) => !marked.has(element));
        // Blocks and areas shown, whose tabs a field at their top corner would cover.
        const frames = shown.filter((element) => kindOf(element) !== 'field' && kindOf(element) !== 'entry')
            .map((element) => ({ element, rect: element.getBoundingClientRect() }));

        return html`${this.showAll ? this.outline.badges() : nothing}${this.problemOutlines()}${shown.map((element) => {
            const rect = element.getBoundingClientRect();

            if (rect.width === 0 && rect.height === 0) {
                return nothing;
            }

            const kind = kindOf(element);
            // A field at the top corner of its block shows its tab below, so both stay readable.
            const below = rect.top < 24 || (kind === 'field' && frames.some((frame) => frame.element !== element && frame.element.contains(element) && crowds(rect, frame.rect, directionOf(element) === 'rtl')));

            return html`<div class="outline ${below ? 'below' : ''}" data-kind=${kind}
                dir=${directionOf(element)} style="top: ${rect.top}px; left: ${rect.left}px; width: ${rect.width}px; height: ${rect.height}px">
                ${this.fieldTab(element, this.labelAt(element))}
            </div>`;
        })}`;
    }

    /**
     * Fields that publishing found missing, in danger (decision 0143). The
     * one under the pointer or with the focus says why, the others only
     * their name, so labels in narrow places do not cover each other.
     */
    problemOutlines() {
        return this.problems.filter((problem) => problem.element?.isConnected).map(({ element, message }) => {
            const rect = element.getBoundingClientRect();

            if (rect.width === 0 && rect.height === 0) {
                return nothing;
            }

            return html`<div class="outline ${rect.top < 24 ? 'below' : ''}" data-kind="problem"
                dir=${directionOf(element)} style="top: ${rect.top}px; left: ${rect.left}px; width: ${rect.width}px; height: ${rect.height}px">
                ${this.fieldTab(element, element === this.current ? `${this.labelAt(element)}: ${message}` : this.labelAt(element))}
            </div>`;
        });
    }

    /**
     * The tab over a marked place; for the current field with buttons it
     * is a toolbar (decision 0150).
     */
    fieldTab(element, text) {
        const tools = element === this.current ? this.toolsAt(element) : [];

        if (tools.length === 0) {
            return html`<span class="label">${text}</span>`;
        }

        return html`<div class="label tools" role="toolbar" aria-label=${this.labels.fieldTools.replace('{field}', this.labelAt(element))}
            @keydown=${(event) => this.fieldToolsKey(event, element)}>
            <span>${text}</span>
            ${tools.map((tool) => tool.choices
                ? html`<select aria-label=${tool.label} title=${tool.title ?? tool.label} ?disabled=${tool.disabled || this.busy}
                    @change=${(event) => tool.change(event.target.value)}>
                    ${tool.choices.map((choice) => html`<option value=${choice.value} ?selected=${choice.value === tool.value}>${choice.label}</option>`)}
                </select>`
                : html`<button type="button" class=${tool.tone ?? ''} aria-label=${tool.label} title=${tool.title ?? tool.label}
                    ?disabled=${tool.disabled || this.busy} @click=${() => tool.run()}>${icon(tool.icon)}</button>`)}
        </div>`;
    }

    /** What the bar marks on the page; navigations only for those who may change them (decision 0349). */
    get markedSelector() {
        return this.navigationPanel?.available ? `${MARKED}, [data-fb-navigation]` : MARKED;
    }

    /** The name on the tab of a marked place. */
    labelAt(element) {
        const label = element.dataset.fbNavigation ? this.navigationPanel.title(element.dataset.fbNavigation) : labelOf(element);

        // A hidden block says so on its tab (decision 0414).
        return element.hasAttribute('data-fb-hidden') ? `${label} · ${this.labels.hiddenBlock}` : label;
    }

    /** The buttons on the tab of a field (decision 0150) or a navigation (decision 0349). */
    toolsAt(element) {
        if (element.hasAttribute('data-fb-field')) {
            return this.editing ? toolsOf(element, this) : [];
        }

        if (element.dataset.fbNavigation && this.navigationPanel.available) {
            const name = element.dataset.fbNavigation;

            return [{ icon: 'pencil', label: this.labels.navEdit.replace('{navigation}', this.navigationPanel.title(name)), run: () => this.navigationPanel.show(name) }];
        }

        return [];
    }

    /** Whether a field or navigation has buttons on its tab, for Alt+F10. */
    hasFieldTools(field) {
        return this.toolsAt(field).length > 0;
    }

    focusFieldTools(field) {
        this.current = field;
        this.requestUpdate();
        this.updateComplete.then(() => this.renderRoot.querySelector('.label.tools :is(button, select):not([disabled])')?.focus());
    }

    fieldToolsKey(event, field) {
        const buttons = [...this.renderRoot.querySelectorAll('.label.tools :is(button, select):not([disabled])')];
        const at = buttons.indexOf(this.renderRoot.activeElement);

        if (event.key === 'Escape') {
            event.preventDefault();
            // A navigation itself takes no focus, its first link does.
            (field.dataset.fbNavigation ? field.querySelector('a[href], summary') : field)?.focus();
        } else if (event.key === 'F10' && event.altKey) {
            // On to the buttons of the entry and the block.
            event.preventDefault();
            this.arranging?.reachTools(field);
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            const step = event.key === 'ArrowRight' ? 1 : -1;
            buttons[(at + step + buttons.length) % buttons.length]?.focus();
        }
    }

    point(target) {
        // The pointer on the bar, e.g. on the buttons of a tab, keeps the current place; a drag too.
        if (target === this || this.drag?.active || this.preview?.state) {
            return;
        }

        this.arranging?.select(target);
        const element = target instanceof Element ? target.closest(this.markedSelector) : null;

        if (element !== this.current) {
            this.current = element;
        }
    }

    collapse(collapsed) {
        this.collapsed = collapsed;
        write(COLLAPSED, collapsed ? '1' : null);
        this.updateComplete.then(() => this.renderRoot.querySelector(collapsed ? '.round' : '[role="switch"]')?.focus());
    }

    async toggle(on) {
        this.busy = true;
        const response = await this.send(this.config.toggle, new URLSearchParams({ on: on ? '1' : '0' }));

        if (response?.ok) {
            this.go(on);

            return;
        }

        this.fail(response);
    }

    /**
     * After switching: the address of the page may differ between draft
     * and published state; a page that was never published has none.
     */
    go(on) {
        const page = this.config.page;
        const target = !page ? null : on ? page.draftUrl : page.visitorUrl ?? page.backend;

        if (target && new URL(target, location.href).pathname !== location.pathname) {
            location.assign(target);
        } else {
            location.reload();
        }
    }

    /** Whether the fields of the website have a draft (decision 0128). */
    get siteDraft() {
        return Boolean(this.config?.site?.draft);
    }

    /** The navigations of the theme that have a draft (decision 0349). */
    get navigationDrafts() {
        return (this.config?.navigations?.list ?? []).filter((navigation) => navigation.draft);
    }

    /** The objects whose fields the page shows that have a draft: [{ target, type, id, name, publish, discard }] (decision 0241). */
    get objectDrafts() {
        return (this.config?.objects ?? []).filter((object) => object.draft);
    }

    /** The media the page uses that have a draft: [{ id, name, elsewhere }] (decision 0147). */
    get mediaDrafts() {
        return this.config?.media?.drafts ?? [];
    }

    /** After choosing an image with a draft for a field: it counts for the page now. */
    mediaChosen(medium) {
        if (!medium?.draft || !this.config.media || this.mediaDrafts.some((draft) => draft.id === medium.id)) {
            return;
        }

        this.config = { ...this.config, media: { ...this.config.media, drafts: [...this.mediaDrafts, { id: medium.id, name: medium.fileName, elsewhere: 0 }] } };
    }

    imageNames(drafts) {
        return drafts.map((draft) => `„${draft.name}“`).join(', ');
    }

    async cancelPublish() {
        this.confirmingPublish = false;
        await this.updateComplete;
        this.renderRoot.querySelector('button.primary')?.focus();
    }

    /**
     * Publishes the page, the fields of the website and the media the page
     * uses, whichever has a draft. If a medium changes other published
     * pages as well, the bar says so first (decision 0147).
     */
    async publish(confirmed = false) {
        const page = this.config.page;
        const media = this.config.media;
        const publishMedia = media?.publish && this.mediaDrafts.length > 0;

        if (!confirmed && publishMedia && this.mediaDrafts.some((draft) => draft.elsewhere > 0)) {
            this.confirmingPublish = true;
            await this.updateComplete;
            this.renderRoot.querySelector('[data-fb-cancel]')?.focus();

            return;
        }

        this.confirmingPublish = false;
        this.busy = true;
        this.problems = [];
        await this.editing?.flushAll();
        // Only the footer or an image may have changed: then the page itself was published before.
        const pagePublished = page.canPublish;

        if (page.canPublish) {
            const response = await this.action('page.publish', { ids: page.publish });

            if (!response?.ok) {
                this.busy = false;
                this.fail(response, true);

                return;
            }

            // Visitors now find the page where the draft is.
            this.config = { ...this.config, page: { ...page, status: 'published', published: true, canPublish: false, canDiscard: false, offlineParents: [], visitorUrl: page.draftUrl } };
        }

        if (this.siteDraft && this.config.site.publish) {
            const response = await this.action('site.publish', {});

            if (!response?.ok) {
                this.busy = false;
                this.fail(response, true);

                return;
            }

            this.config = { ...this.config, site: { ...this.config.site, draft: false } };
        }

        if (this.navigationDrafts.length > 0 && this.config.navigations.publish) {
            const response = await this.action('navigation.publish', { names: this.navigationDrafts.map((navigation) => navigation.name) });

            if (!response?.ok) {
                this.busy = false;
                this.fail(response, true);

                return;
            }

            const navigations = this.config.navigations;
            this.config = { ...this.config, navigations: { ...navigations, list: navigations.list.map((navigation) => ({ ...navigation, draft: false })) } };
        }

        if (publishMedia) {
            const response = await this.action('media.publish', { ids: this.mediaDrafts.map((draft) => draft.id) });

            if (!response?.ok) {
                this.busy = false;
                this.fail(response, true);

                return;
            }

            this.config = { ...this.config, media: { ...media, drafts: [] } };
        }

        // The objects in one call per type, e.g. "frootbox/news/article.publish" (decision 0241).
        const types = new Map();

        for (const object of this.objectDrafts.filter((item) => item.publish)) {
            types.set(object.type, [...(types.get(object.type) ?? []), object]);
        }

        for (const [type, objects] of types) {
            const response = await this.action(`${type}.publish`, { ids: objects.map((object) => object.id) });

            if (!response?.ok) {
                this.busy = false;
                this.fail(response, true);

                return;
            }

            this.objectsSettled(objects);
        }

        this.busy = false;
        this.forget();
        // Without the right to publish media or objects, their drafts stay open; the bar names them.
        this.message = this.mediaDrafts.length > 0
            ? { tone: 'info', text: this.labels.mediaStayOpen.replace('{images}', this.imageNames(this.mediaDrafts)) }
            : this.objectDrafts.length > 0
                ? { tone: 'info', text: this.labels.objectsStayOpen.replace('{objects}', this.imageNames(this.objectDrafts)) }
                : { tone: 'info', text: pagePublished ? this.labels.publishDone : this.labels.changesPublished };
    }

    /** Discards the drafts of the page, of the fields of the website and of the media the page uses. */
    async discard() {
        const page = this.config.page;
        this.busy = true;
        const steps = [
            ...(page.canDiscard ? [['page.discard', { id: page.id }]] : []),
            ...(this.siteDraft && this.config.site.discard ? [['site.discard', {}]] : []),
            ...(this.config.navigations?.discard ? this.navigationDrafts.map((navigation) => ['navigation.discard', { name: navigation.name }]) : []),
            ...(this.config.media?.discard ? this.mediaDrafts.map((draft) => ['media.discard', { id: draft.id }]) : []),
            ...this.objectDrafts.filter((object) => object.discard).map((object) => [`${object.type}.discard`, { id: object.id }]),
        ];

        for (const [name, input] of steps) {
            const response = await this.action(name, input);

            if (!response?.ok) {
                this.busy = false;
                this.confirming = false;
                this.fail(response);

                return;
            }
        }

        this.forget();

        // A page that was never published is gone then.
        if (page.published && page.visitorUrl && new URL(page.visitorUrl, location.href).pathname !== location.pathname) {
            // The draft had another address; the published page lives at the old one.
            location.assign(page.visitorUrl);
        } else if (page.published || !page.canDiscard) {
            await this.refresh();
        } else {
            location.assign(this.config.pages);
        }
    }

    /**
     * Runs an action for a field and tells how it went: "Saving …",
     * "Saved" or why not, with "Load again" on a conflict (decision 0122).
     */
    async run(name, input) {
        // Details of an error would turn into those of the page.
        if (this.state === 'error') {
            this.details = false;
        }

        this.saving++;
        this.message = { tone: 'info', text: this.labels.saving };
        const response = await this.action(name, input);
        const body = response ? await response.json().catch(() => null) : null;
        this.saving--;

        if (response?.ok) {
            if (this.saving === 0) {
                this.message = { tone: 'info', text: this.labels.saved };
                this.saved();
            }

            return { ok: true, data: body?.data };
        }

        const reason = body?.errors?.[0]?.message ?? body?.detail ?? this.labels.failed;
        this.message = { tone: 'danger', text: reason, reload: response?.status === 409 };

        return { ok: false, status: response?.status ?? 0 };
    }

    /** Objects whose drafts are published now. */
    objectsSettled(objects) {
        const done = new Set(objects.map((object) => object.target));
        this.config = { ...this.config, objects: (this.config.objects ?? []).map((object) => done.has(object.target) ? { ...object, draft: false } : object) };
    }

    /**
     * After a saved change: the page, with $site the fields of the
     * website, or with $object that object (decision 0241), have a draft
     * now, which may be undone.
     */
    changed(entry, site = false, object = null) {
        const page = this.config.page;

        if (entry) {
            this.undo = [...this.undo, entry];
            writeSession(this.undoKey, this.undo);
        }

        if (object) {
            this.config = { ...this.config, objects: (this.config.objects ?? []).map((item) => item.target === object ? { ...item, draft: true } : item) };

            return;
        }

        if (site) {
            this.config = { ...this.config, site: { ...this.config.site, draft: true } };

            return;
        }

        this.config = {
            ...this.config,
            page: { ...page, status: page.published ? 'changed' : 'draft', canPublish: page.mayPublish, canDiscard: page.mayDiscard },
        };
    }

    async undoLast() {
        this.busy = true;
        await this.editing?.flushAll();
        const entry = this.undo.at(-1);
        const response = await this.action('action.undo', { id: entry });

        if (!response?.ok) {
            this.fail(response);

            return;
        }

        writeSession(this.undoKey, this.undo.slice(0, -1));
        await this.refresh();
    }

    /** The page again without loading it: the content is swapped, and a new bar takes over (decision 0336). */
    refresh() {
        return refreshPage(this);
    }

    /** Publishing or discarding leaves nothing to undo here. */
    forget() {
        this.undo = [];
        writeSession(this.undoKey, []);
    }

    showToolbar(editor) {
        if (editor.view.hasFocus() || this.link) {
            this.toolbar = editor;
            this.requestUpdate();
        }
    }

    hideToolbar(editor) {
        if (this.toolbar === editor && !this.link) {
            this.toolbar = null;
        }
    }

    focusToolbar() {
        this.renderRoot.querySelector('.toolbar :is(button, select)')?.focus();
    }

    /** The floating toolbar of rich text, above the selection (decision 0122). */
    toolbarView() {
        const editor = this.toolbar;

        if (!editor || editor.isDestroyed) {
            return nothing;
        }

        const labels = this.labels;
        const coords = editor.view.coordsAtPos(editor.state.selection.from);
        const below = coords.top < 64;
        const top = below ? coords.bottom : coords.top;
        // Kept inside the window by the width it had last time, 320 before it ever showed.
        const width = this.renderRoot.querySelector('.toolbar')?.offsetWidth || 320;
        const left = Math.max(8, Math.min(fromStart(this, coords.left), this.clientWidth - width - 8));
        const run = (command) => command(editor.chain().focus()).run();
        const has = (type) => Boolean(editor.schema.nodes[type] ?? editor.schema.marks[type]);
        const table = has('table') ? tableHeaders(editor) : null;
        const items = [
            ['bold', 'bold', labels.bold, () => run((chain) => chain.toggleBold())],
            ['italic', 'italic', labels.italic, () => run((chain) => chain.toggleItalic())],
            ['list', 'bulletList', labels.bulletList, () => run((chain) => chain.toggleBulletList())],
            ['ordered', 'orderedList', labels.orderedList, () => run((chain) => chain.toggleOrderedList())],
            ['quote', 'blockquote', labels.quote, () => run((chain) => chain.toggleBlockquote())],
            ['link', 'link', labels.link, () => this.richLink(editor)],
            ...alignmentButtons(editor, labels, run),
            // For a paragraph in another language, e.g. English in Arabic (decision 0133).
            ...editor.commands.toggleBlockDirection ? [['direction', () => otherDirection(editor), labels.otherDirection, () => run((chain) => chain.toggleBlockDirection())]] : [],
            // The heads of a table (decision 0187).
            ...table ? [
                ['headerRow', () => table.row, labels.headerRow, () => run((chain) => chain.toggleHeaderRow())],
                ['headerColumn', () => table.column, labels.headerColumn, () => run((chain) => chain.toggleHeaderColumn())],
            ] : [],
        ].filter(([, active]) => typeof active !== 'string' || has(active));

        return html`<div class="toolbar ${below ? 'below' : ''}" role="toolbar" aria-label=${labels.formatting}
            style="inset-block-start: ${top}px; inset-inline-start: ${left}px"
            @keydown=${(event) => this.toolbarKey(event, editor)}
            @focusout=${(event) => this.toolbarLeft(event, editor)}>
            ${this.headingSelect(editor, run)}
            ${this.tableSelect(editor, run)}
            ${items.map(([name, active, label, action]) => {
                const pressed = typeof active === 'function' ? active() : Array.isArray(active) ? editor.isActive(...active) : editor.isActive(active);

                return html`<button type="button" aria-label=${label} title=${label} aria-pressed=${pressed ? 'true' : 'false'}
                    @mousedown=${(event) => event.preventDefault()} @click=${action}>${icon(name)}</button>`;
            })}
        </div>`;
    }

    /**
     * Text in one of the sizes of the theme (decision 0397) or a heading
     * by its rank (decision 0129), as many as the field offers. The page
     * decides the level of a heading.
     */
    headingSelect(editor, run) {
        const extension = (name) => editor.extensionManager.extensions.find((item) => item.name === name);
        const ranks = extension('heading')?.options.levels ?? [];
        const offered = extension('textSize')?.options.sizes ?? [];
        const sizes = (this.config?.textSizes ?? []).filter((size) => offered.includes(size.name));

        if (ranks.length === 0 && sizes.length === 0) {
            return nothing;
        }

        const labels = this.labels;
        const names = { 1: labels.heading, 2: labels.subheading, 3: labels.smallHeading };
        const rank = ranks.find((item) => editor.isActive('heading', { level: item }));
        const current = rank ? `heading:${rank}` : `size:${textSizeOf(editor) ?? ''}`;
        const change = (event) => {
            const [kind, value] = event.target.value.split(':');
            run((chain) => {
                if (kind === 'heading') {
                    return chain.setHeading({ level: Number(value) });
                }

                return editor.commands.setTextSize ? chain.setTextSize(value || null) : chain.setParagraph();
            });
        };
        const option = (value, label) => html`<option value=${value} ?selected=${current === value}>${label}</option>`;

        return html`<select aria-label=${labels.textStyle} title=${labels.textStyleHint} @change=${change}>
            ${option('size:', labels.normalText)}
            ${sizes.map((size) => option(`size:${size.name}`, size.label))}
            ${ranks.map((item) => option(`heading:${item}`, names[item]))}
        </select>`;
    }

    /** Rows and columns of a table to add or remove (decision 0187). */
    tableSelect(editor, run) {
        if (!editor.schema.nodes.table) {
            return nothing;
        }

        const labels = this.labels;
        const actions = [
            ['addRowBefore', labels.rowAbove],
            ['addRowAfter', labels.rowBelow],
            ['addColumnBefore', labels.columnBefore],
            ['addColumnAfter', labels.columnAfter],
            ['deleteRow', labels.deleteRow],
            ['deleteColumn', labels.deleteColumn],
        ];
        const can = editor.can();
        const change = (event) => {
            const name = event.target.value;
            event.target.value = '';

            if (name) {
                run((chain) => chain[name]());
            }
        };

        return html`<select aria-label=${labels.rowsAndColumns} title=${labels.rowsAndColumns} @change=${change}>
            <option value="" selected>${labels.rowsAndColumns}</option>
            ${actions.map(([name, label]) => html`<option value=${name} ?disabled=${!can[name]()}>${label}</option>`)}
        </select>`;
    }

    toolbarKey(event, editor) {
        const buttons = [...this.renderRoot.querySelectorAll('.toolbar :is(button, select)')];
        const at = buttons.indexOf(this.renderRoot.activeElement);

        if (event.key === 'Escape') {
            event.preventDefault();
            editor.commands.focus();
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            const step = event.key === 'ArrowRight' ? 1 : -1;
            buttons[(at + step + buttons.length) % buttons.length]?.focus();
        }
    }

    toolbarLeft(event, editor) {
        const next = event.relatedTarget;

        if (!this.link && !(next instanceof Node && (this.renderRoot.contains(next) || editor.view.dom.contains(next)))) {
            this.toolbar = null;
        }
    }

    /** The link dialog for the selection in rich text. */
    richLink(editor) {
        const attributes = editor.getAttributes('link');
        const existing = editor.isActive('link');

        this.openLink({
            withText: false,
            href: attributes.href ?? '',
            newWindow: attributes.target === '_blank',
            existing,
            apply: ({ href, newWindow, label }) => {
                const link = { href, target: newWindow ? '_blank' : null };
                const chain = editor.chain().focus();

                if (editor.state.selection.empty && !existing) {
                    chain.insertContent({ type: 'text', text: label, marks: [{ type: 'link', attrs: link }] });
                } else {
                    chain.extendMarkRange('link').setLink(link);
                }

                chain.run();
            },
            remove: () => editor.chain().focus().extendMarkRange('link').unsetLink().run(),
            done: () => editor.commands.focus(),
        });
    }

    /**
     * Opens the link dialog: text if the field has one, an address or a
     * page from the search, and whether it opens in a new window.
     */
    openLink(options) {
        const page = options.href.startsWith('page:') ? { id: options.href.slice(5), title: '', path: '' } : null;
        // withFile: whether the link may lead to a file of the media library (decision 0383).
        const file = options.withFile && options.href.startsWith('media:') ? { id: options.href.slice(6), name: '' } : null;
        this.link = { existing: options.href !== '', ...options, query: page || file ? '' : options.href, page, file };
        this.loadPages();

        if (file) {
            this.loadFileName(file.id);
        }

        this.showLink();
    }

    showLink() {
        this.updateComplete.then(() => {
            this.renderRoot.querySelector('dialog.link')?.showModal();
            this.renderRoot.querySelector('dialog.link input')?.focus();
        });
    }

    async loadFileName(id) {
        try {
            const response = await fetch(this.config.queries + 'media.show?' + new URLSearchParams({ id }), { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
            const body = response.ok ? await response.json() : null;

            if (this.link?.file?.id === id && body?.data?.fileName) {
                this.link = { ...this.link, file: { id, name: body.data.fileName } };
            }
        } catch {
            // The id stands in for the name.
        }
    }

    /** Chooses the file of a link in the media library; the link dialog waits behind it. */
    chooseLinkFile() {
        const link = this.link;
        this.renderRoot.querySelector('dialog.link')?.close();
        this.media.open({
            kind: 'file',
            value: link.file ? { media: link.file.id } : null,
            picked: (medium) => {
                if (this.link === link && medium) {
                    link.file = { id: medium.id, name: medium.fileName ?? '' };
                }
            },
            apply: () => {
                if (this.link === link) {
                    this.link = { ...link, query: '', page: null };
                }
            },
            done: () => {
                if (this.link) {
                    this.showLink();
                }
            },
        });
    }

    async loadPages() {
        if (this.pages) {
            return;
        }

        try {
            const response = await fetch(this.config.queries + 'page.tree', { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
            const body = response.ok ? await response.json() : null;
            this.pages = flatten(body?.data ?? [], this.config.language);
        } catch {
            this.pages = [];
        }

        this.requestUpdate();
    }

    linkDialog() {
        const link = this.link;

        if (!link) {
            return nothing;
        }

        const labels = this.labels;
        const page = link.page ? this.pages?.find((item) => item.id === link.page.id) ?? link.page : null;
        const query = link.query.trim();
        const search = !page && !link.file && query !== '' && !isAddress(query);
        const needle = query.toLowerCase();
        const results = search && this.pages
            ? this.pages.filter((item) => item.title.toLowerCase().includes(needle) || item.path.includes(needle)).slice(0, 8)
            : [];
        const file = link.file ?? null;
        const valid = page !== null || file !== null || (query !== '' && isAddress(query));
        // Open what is saved or typed, in a new tab, so the dialog stays (decision 0150).
        const openUrl = page || link.file
            ? (link.openUrl && link.href === (page ? `page:${page.id}` : `media:${link.file.id}`) ? link.openUrl : null)
            : (valid ? addressUrl(query) : null);
        const update = (changes) => {
            this.link = { ...this.link, ...changes };
        };

        return html`<dialog class="link" aria-labelledby="fb-link-title" @cancel=${(event) => { event.preventDefault(); this.closeLink(); }}>
            <form @submit=${(event) => { event.preventDefault(); this.applyLink(page, query, file); }}>
                <h2 id="fb-link-title">${labels.link}</h2>
                ${link.withText ? html`<label>${labels.linkText}
                    <input type="text" .value=${link.text ?? ''} @input=${(event) => update({ text: event.target.value })}></label>` : nothing}
                ${page
                    ? html`<div><span class="hint">${labels.linkTarget}</span><div class="chosen">
                        <span>${labels.linkPage}: ${page.title || page.id} <small>${page.path}</small></span>
                        <button type="button" aria-label=${labels.removeLink} title=${labels.removeLink}
                            @click=${() => update({ page: null, query: '' })}>${icon('close')}</button></div></div>`
                    : file
                    ? html`<div><span class="hint">${labels.linkTarget}</span><div class="chosen">
                        <span>${labels.linkFile}: ${file.name || file.id}</span>
                        <button type="button" aria-label=${labels.removeLink} title=${labels.removeLink}
                            @click=${() => update({ file: null, query: '' })}>${icon('close')}</button></div></div>`
                    : html`<label>${labels.linkTarget}
                        <input type="text" .value=${link.query} autocomplete="off" aria-describedby="fb-link-hint"
                            @input=${(event) => update({ query: event.target.value })}></label>
                        <p class="hint" id="fb-link-hint">${labels.linkHint}</p>
                        ${link.withFile ? html`<button type="button" class="file" @click=${() => this.chooseLinkFile()}>${icon('file')}${labels.linkChooseFile}</button>` : nothing}`}
                ${search ? html`<ul class="results" aria-label=${labels.linkPage}>
                    ${this.pages && results.length === 0 ? html`<li class="hint">${labels.noPages}</li>` : nothing}
                    ${results.map((item) => html`<li><button type="button" @click=${() => update({ page: item, query: '' })}>
                        <span>${item.title}</span><small>${item.path}</small></button></li>`)}
                </ul>` : nothing}
                <label class="check"><input type="checkbox" .checked=${link.newWindow}
                    @change=${(event) => update({ newWindow: event.target.checked })}>${labels.newWindow}</label>
                <div class="actions">
                    ${openUrl ? html`<button type="button" class="open" @click=${() => follow(openUrl, true)}>${icon('external')}${labels.openLink}</button>` : nothing}
                    ${link.existing ? html`<button type="button" class="danger" @click=${() => this.closeLink(link.remove)}>${labels.removeLink}</button>` : nothing}
                    <button type="button" @click=${() => this.closeLink()}>${labels.cancel}</button>
                    <button type="submit" class="primary" ?disabled=${!valid}>${labels.apply}</button>
                </div>
            </form>
        </dialog>`;
    }

    /**
     * Raw HTML of a field in a dialog (decision 0403). value: the stored
     * string; apply(html) and remove() save, done() gives the focus back.
     */
    openHtml(options) {
        this.htmlEdit = { ...options, text: options.value ?? '' };
        this.updateComplete.then(() => {
            this.renderRoot.querySelector('dialog.html')?.showModal();
            this.renderRoot.querySelector('dialog.html textarea')?.focus();
        });
    }

    htmlDialog() {
        const edit = this.htmlEdit;

        if (!edit) {
            return nothing;
        }

        const labels = this.labels;

        return html`<dialog class="html" aria-labelledby="fb-html-title" @cancel=${(event) => { event.preventDefault(); this.closeHtml(); }}>
            <form @submit=${(event) => { event.preventDefault(); this.closeHtml(() => edit.apply(this.htmlEdit?.text ?? edit.text)); }}>
                <h2 id="fb-html-title">${labels.html}</h2>
                <label>${labels.html}
                    <textarea rows="12" spellcheck="false" autocomplete="off" autocapitalize="off" aria-describedby="fb-html-hint" .value=${edit.text}
                        @input=${(event) => { this.htmlEdit = { ...this.htmlEdit, text: event.target.value }; }}></textarea></label>
                <p class="hint" id="fb-html-hint">${labels.htmlHint}</p>
                <div class="actions">
                    ${edit.optional ? html`<button type="button" class="danger" @click=${() => this.closeHtml(edit.remove)}>${labels.removeHtml}</button>` : nothing}
                    <button type="button" @click=${() => this.closeHtml()}>${labels.cancel}</button>
                    <button type="submit" class="primary">${labels.apply}</button>
                </div>
            </form>
        </dialog>`;
    }

    closeHtml(then = null) {
        const edit = this.htmlEdit;
        this.renderRoot.querySelector('dialog.html')?.close();
        this.htmlEdit = null;
        then?.();
        edit?.done?.();
    }

    /**
     * A screen of the backend in a dialog, e.g. the form of a new job
     * (decision 0412). The screen sees that it is in a frame and leaves
     * out its sidebar; every form it saves reports to the bar, and
     * closing after a change swaps the page for the new state (decision
     * 0336), with the block of the plugin and its panel as they were.
     */
    openEmbed(url, title) {
        this.embed = { url, title, changed: false };
        this.updateComplete.then(() => {
            this.renderRoot.querySelector('dialog.embed')?.showModal();
            this.renderRoot.querySelector('dialog.embed iframe')?.focus();
        });
    }

    embedDialog() {
        const embed = this.embed;

        if (!embed) {
            return nothing;
        }

        const labels = this.labels;

        return html`<dialog class="embed" aria-labelledby="fb-embed-title" @cancel=${(event) => { event.preventDefault(); this.closeEmbed(); }}>
            <header>
                <h2 id="fb-embed-title">${embed.title}</h2>
                <p class="hint">${labels.formDialog}</p>
                <button type="button" aria-label=${labels.close} title=${labels.close} @click=${() => this.closeEmbed()}>${icon('close')}</button>
            </header>
            <iframe src=${embed.url} title=${embed.title}></iframe>
        </dialog>`;
    }

    async closeEmbed() {
        const embed = this.embed;
        this.renderRoot.querySelector('dialog.embed')?.close();
        this.embed = null;

        if (!embed?.changed) {
            return;
        }

        const panel = this.arranging?.panel;
        const block = panel?.id ?? document.querySelector(`[data-fb-block][data-fb-name="${CSS.escape(this.config.plugin?.block ?? '')}"]`)?.dataset.fbBlock ?? null;

        if (block) {
            this.arranging?.remember(block, Boolean(panel), panel ? 'entries' : null);
        }

        await this.refresh();
    }

    applyLink(page, query, file = null) {
        const link = this.link;

        if (file) {
            this.closeLink(() => link.apply({ text: (link.text ?? '').trim(), href: 'media:' + file.id, newWindow: link.newWindow, label: file.name || file.id }));

            return;
        }

        const href = page ? 'page:' + page.id : isDomain(query) ? 'https://' + query : query;

        if (!page && !isAddress(query)) {
            return;
        }

        this.closeLink(() => link.apply({ text: (link.text ?? '').trim(), href, newWindow: link.newWindow, label: page?.title || query }));
    }

    closeLink(then = null) {
        const link = this.link;
        this.renderRoot.querySelector('dialog.link')?.close();
        this.link = null;
        then?.();
        link?.done?.();
    }

    action(name, input) {
        // Entries by id, so a change meets its entry even after a move (decision 0344).
        return this.send(this.config.actions + name, JSON.stringify(inputWithIds(name, input)), 'application/json');
    }

    async send(url, body, type = null) {
        const headers = { Accept: 'application/json', 'X-CSRF-Token': this.config.csrf ?? '' };

        if (type) {
            headers['Content-Type'] = type;
        }

        try {
            return await fetch(url, { method: 'POST', headers, body, credentials: 'same-origin' });
        } catch {
            return null;
        }
    }

    /**
     * Shows why an action failed. For publishing, the fields it names are
     * marked on the page (decision 0143).
     */
    async fail(response, places = false) {
        this.busy = false;
        const problem = response ? await response.json().catch(() => null) : null;
        const text = problem?.detail ?? this.labels.failed;
        const errors = Array.isArray(problem?.errors) ? problem.errors : [];

        if (places && errors.length > 0) {
            this.problemsText = text;
            this.problems = placesOf(errors, this.config.page, this.config.language);
            this.message = { tone: 'info', text: `${text} ${errors.length === 1 ? this.labels.oneProblem : this.labels.problems.replace('{count}', errors.length)}` };
            this.details = true;

            return;
        }

        this.message = { tone: 'danger', text };
    }
}
