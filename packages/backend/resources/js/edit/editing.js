/**
 * Editing of fields on the website (decision 0122): headline and text
 * right in the element, rich text with Tiptap, links and images with a
 * dialog of the bar (decision 0126). Every change is saved on its own with page.update-field,
 * or site.update-field for fields of the website (decision 0128), a second after the last
 * input and when the field is left. Until the server confirms a value, it stays in the
 * browser and is offered again after loading the page (decision 0330). A field marked
 * data-fb-refresh rebuilds the page once it is saved and left, because other parts of
 * the block depend on its value, e.g. a video that shows once its address is entered.
 */

import { follow, linkOf } from './field-tools.js';
import { Unsaved } from './unsaved.js';
import { linkHref, linkValue } from './links.js';

const PLAIN = ['headline', 'text'];
const DELAY = 1000;

/** The stored value of a marked field, from data-fb-value. */
export function storedValue(element) {
    if (element.dataset.fbValue === undefined) {
        return null;
    }

    try {
        return JSON.parse(element.dataset.fbValue);
    } catch {
        return null;
    }
}

/** Whether two values are the same as JSON, whatever the order of keys. */
export function same(a, b) {
    return JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
}

function sorted(value) {
    if (Array.isArray(value)) {
        return value.map(sorted);
    }

    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])]));
    }

    return value ?? null;
}

/**
 * The text as written, line breaks as \n. Not innerText: that gives the
 * text as shown, in capitals where CSS sets text-transform.
 */
function writtenText(node) {
    let text = '';

    for (const child of node.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
            text += child.nodeValue;
        } else if (child.nodeName === 'BR') {
            text += '\n';
        } else if (child.nodeType === Node.ELEMENT_NODE) {
            // A browser may wrap a new line in a block of its own.
            const block = ['DIV', 'P', 'LI'].includes(child.nodeName) && text !== '' && !text.endsWith('\n');
            text += (block ? '\n' : '') + writtenText(child);
        }
    }

    return text;
}

/** The text of a plain field as the type stores it, null when empty. */
function plainValue(element) {
    const single = element.dataset.fbType === 'headline';
    let text = writtenText(element).replace(/ /g, ' ').replace(/\n+$/, '');

    if (single && element.dataset.fbPart !== undefined) {
        // The eyebrow and subline of a heading are one line (decision 0415).
        text = text.replace(/\s*\n\s*/g, ' ').trim();
    } else if (single) {
        // A heading keeps breaks set by hand (decision 0398), never an empty line.
        text = text.replace(/[^\S\n]*\n\s*/g, '\n').replace(/^\n+|\n+$/g, '');
    }

    return text === '' ? null : text;
}

/** The names of the parts a headline offers, e.g. ["eyebrow", "subline"] (decision 0415). */
function headlineParts(element) {
    return element.dataset.fbType === 'headline' ? (element.dataset.fbParts ?? '').split(' ').filter(Boolean) : [];
}

/**
 * The value of a headline with parts from its elements on the page
 * (decision 0415): the heading itself and the parts that hold text, as
 * a string when only the heading is filled, null when nothing is.
 */
function headlineValue(twins, parts) {
    let text = null;
    const value = {};

    for (const twin of twins) {
        const part = twin.dataset.fbPart;
        const typed = plainValue(twin);

        if (part === undefined) {
            text = typed;
        } else if (typed !== null && parts.includes(part)) {
            value[part] = typed;
        }
    }

    if (Object.keys(value).length === 0) {
        return text;
    }

    return text === null ? value : { text, ...value };
}

/** What an element of a plain field shows for a value: for a part of a headline that part. */
function shownText(element, value) {
    if (value && typeof value === 'object') {
        return value[element.dataset.fbPart ?? 'text'] ?? '';
    }

    return element.dataset.fbPart !== undefined ? '' : value ?? '';
}

export class Editing {
    constructor(bar) {
        this.bar = bar;
        this.saved = new WeakMap();
        this.timers = new Map();
        this.queues = new WeakMap();
        this.editors = new WeakMap();
        this.contents = new WeakMap();
        this.loading = null;
        this.pointer = null;
        this.unsaved = new Unsaved(bar.config.user ?? null);
        this.dueRefresh = new WeakSet();

        this.onFocus = (event) => this.focus(event);
        this.onBlur = (event) => this.blur(event);
        this.onInput = (event) => this.input(event);
        this.onKey = (event) => this.key(event);
        this.onClick = (event) => this.click(event);
        this.onPointer = (event) => { this.pointer = { left: event.clientX, top: event.clientY, at: Date.now() }; };
        this.onLeave = (event) => this.leave(event);
    }

    start() {
        for (const element of document.querySelectorAll('[data-fb-field]')) {
            if (PLAIN.includes(element.dataset.fbType)) {
                element.contentEditable = 'plaintext-only';
            }
        }

        document.addEventListener('focusin', this.onFocus, true);
        document.addEventListener('focusout', this.onBlur, true);
        document.addEventListener('input', this.onInput, true);
        document.addEventListener('keydown', this.onKey, true);
        document.addEventListener('click', this.onClick, true);
        document.addEventListener('pointerdown', this.onPointer, true);
        addEventListener('beforeunload', this.onLeave);
        this.offer();
    }

    stop() {
        document.removeEventListener('focusin', this.onFocus, true);
        document.removeEventListener('focusout', this.onBlur, true);
        document.removeEventListener('input', this.onInput, true);
        document.removeEventListener('keydown', this.onKey, true);
        document.removeEventListener('click', this.onClick, true);
        document.removeEventListener('pointerdown', this.onPointer, true);
        removeEventListener('beforeunload', this.onLeave);
    }

    field(target) {
        return target instanceof Element ? target.closest('[data-fb-field]') : null;
    }

    /**
     * The elements of one field: itself and those of its parts, in the
     * same block (decision 0203); a field of an object wherever the page
     * shows that object (decision 0241).
     */
    twins(element) {
        const site = element.dataset.fbSite !== undefined;
        const object = element.dataset.fbObject;
        const block = element.closest('[data-fb-block]');
        const all = [...document.querySelectorAll(`[data-fb-field="${CSS.escape(element.dataset.fbField)}"]`)]
            .filter((item) => object !== undefined
                ? item.dataset.fbObject === object
                : item.dataset.fbObject === undefined && (item.dataset.fbSite !== undefined) === site && (site || item.closest('[data-fb-block]') === block));

        return all.includes(element) ? all : [element, ...all];
    }

    /** Which field an element is, the same on every load of the page. */
    fieldKey(element) {
        const object = element.dataset.fbObject;
        const site = element.dataset.fbSite !== undefined;
        const kind = object ? `object:${object}` : site ? 'site' : `page:${this.bar.config.page?.id ?? ''}`;
        const language = object ? element.dataset.fbLanguage ?? this.bar.config.language : this.bar.config.language;
        const block = object || site ? '' : element.closest('[data-fb-block]')?.dataset.fbBlock ?? '';

        return [kind, language, block, element.dataset.fbField].join('|');
    }

    /**
     * Changes of fields on this page the server never confirmed, offered
     * again; those it saved after all go without a word.
     */
    offer() {
        const entries = this.unsaved.all();
        const found = new Map();

        for (const element of document.querySelectorAll('[data-fb-field]')) {
            const key = this.fieldKey(element);
            const entry = entries[key];

            if (!entry || element.dataset.fbPart !== undefined || found.has(key)) {
                continue;
            }

            const stored = storedValue(element);

            if (same(stored, entry.value)) {
                this.unsaved.forget(key);
                continue;
            }

            found.set(key, { key, element, value: entry.value, changed: !same(stored, entry.previous) });
        }

        if (found.size > 0) {
            this.bar.offerUnsaved([...found.values()]);
        }
    }

    /** Saves a change from before as if it was typed now. */
    restore(item) {
        return this.save(item.element, item.value, true);
    }

    /** Forgets changes from before. */
    forgetUnsaved(items) {
        for (const item of items) {
            this.unsaved.forget(item.key);
        }
    }

    /** The value saved last, at first the one the page came with. */
    savedValue(element) {
        return this.saved.has(element) ? this.saved.get(element) : storedValue(element);
    }

    focus(event) {
        const element = this.field(event.target);

        if (['richtext', 'table'].includes(element?.dataset.fbType) && !this.editors.has(element)) {
            this.richText(element);
        }
    }

    blur(event) {
        const element = this.field(event.target);

        if (element && PLAIN.includes(element.dataset.fbType)) {
            this.flush(element).then(() => this.refreshIfDue(element));
        }
    }

    /**
     * Rebuilds the page after a saved change to a field other parts of
     * the block depend on, once the field is left: not while typing.
     */
    async refreshIfDue(element) {
        if (!this.dueRefresh.has(element) || element.contains(document.activeElement)) {
            return;
        }

        this.dueRefresh.delete(element);
        await this.bar.refresh();
    }

    input(event) {
        const element = this.field(event.target);

        if (element && PLAIN.includes(element.dataset.fbType)) {
            // Browsers leave a <br> in a field emptied by hand; without it the placeholder shows again.
            if (plainValue(element) === null && element.childNodes.length > 0) {
                element.replaceChildren();
            }

            this.later(element, () => this.read(element));
        }
    }

    /** The value of a plain field as typed, a headline with parts from all its elements. */
    read(element) {
        const parts = headlineParts(element);

        return parts.length > 0 ? headlineValue(this.twins(element), parts) : plainValue(element);
    }

    key(event) {
        const element = this.field(event.target);

        if (!element) {
            return;
        }

        const type = element.dataset.fbType;

        if (PLAIN.includes(type)) {
            if (event.key === 'Escape') {
                event.preventDefault();
                this.cancel(element);
                element.innerText = shownText(element, this.savedValue(element));
                element.blur();
            } else if (event.key === 'Enter' && type === 'headline' && (!event.shiftKey || element.dataset.fbPart !== undefined)) {
                // Enter ends a heading, Shift+Enter breaks it by hand (decision 0398), its parts never break (decision 0415).
                event.preventDefault();

                if (!event.shiftKey) {
                    element.blur();
                }
            }
        } else if (type === 'link' && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            this.editLink(element);
        } else if (['image', 'video', 'file'].includes(type) && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            this.editImage(element);
        } else if (type === 'icon' && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            this.editIcon(element);
        } else if (type === 'html' && event.key === 'Enter') {
            event.preventDefault();
            this.editHtml(element);
        } else if (['richtext', 'table'].includes(type) && event.key === 'F10' && event.altKey) {
            // Alt+F10 reaches the toolbar from the keyboard.
            event.preventDefault();
            this.bar.focusToolbar();
        } else if (['richtext', 'table'].includes(type) && event.key === 'Escape') {
            const editor = this.editors.get(element);

            if (editor) {
                event.preventDefault();
                this.cancel(element);
                editor.commands.setContent(this.contents.get(element)(this.savedValue(element)), { emitUpdate: false });
                editor.commands.blur();
                element.blur();
            }
        }
    }

    click(event) {
        const element = this.field(event.target);
        const anchor = event.target instanceof Element ? event.target.closest('a') : null;

        // Links lead nowhere in the mode where they hold or are a field.
        if (anchor && (element || anchor.querySelector('[data-fb-field]'))) {
            event.preventDefault();
        }

        if (element?.dataset.fbType === 'link' && (event.ctrlKey || event.metaKey)) {
            // Ctrl-click or Cmd-click follows the link like in the browser (decision 0150).
            event.preventDefault();
            follow(linkOf(element), true);
        } else if (element?.dataset.fbType === 'link') {
            event.preventDefault();
            this.editLink(element);
        } else if (['image', 'video', 'file'].includes(element?.dataset.fbType)) {
            event.preventDefault();
            this.editImage(element);
        } else if (element?.dataset.fbType === 'icon') {
            event.preventDefault();
            this.editIcon(element);
        } else if (element?.dataset.fbType === 'html') {
            // Nothing in raw HTML does anything in the editing mode, the field opens instead.
            event.preventDefault();
            this.editHtml(element);
        }
    }

    leave(event) {
        const pending = this.timers.size > 0;
        this.flushAll();

        if (pending || this.bar.saving > 0) {
            event.preventDefault();
        }
    }

    /** Saves all pending changes, e.g. before undo or publishing. */
    flushAll() {
        const saves = [...this.timers.keys()].map((element) => this.flush(element));

        return Promise.all(saves);
    }

    /** Saves a second after the last change. */
    later(element, read) {
        clearTimeout(this.timers.get(element)?.timer);
        this.timers.set(element, { read, timer: setTimeout(() => this.flush(element), DELAY) });
        this.unsaved.keep(this.fieldKey(element), read(), this.savedValue(element));
    }

    /** Saves a pending change right away. */
    flush(element) {
        const pending = this.timers.get(element);

        if (!pending) {
            return Promise.resolve(true);
        }

        clearTimeout(pending.timer);
        this.timers.delete(element);

        return this.save(element, pending.read());
    }

    cancel(element) {
        clearTimeout(this.timers.get(element)?.timer);
        this.timers.delete(element);
        this.unsaved.forget(this.fieldKey(element));
    }

    /**
     * One save after the other per field, each with the value saved
     * before; a restored change also shows in the field.
     */
    save(element, value, restored = false) {
        this.unsaved.keep(this.fieldKey(element), value, this.savedValue(element));
        const queue = (this.queues.get(element) ?? Promise.resolve()).then(() => this.send(element, value, restored));
        this.queues.set(element, queue.catch(() => {}));

        return queue;
    }

    async send(element, value, restored = false) {
        const previous = this.savedValue(element);
        const key = this.fieldKey(element);

        if (same(previous, value)) {
            this.unsaved.saved(key, value, same);

            return true;
        }

        // Fields of the website, e.g. in the footer, are the same on every page (decision 0128).
        const site = element.dataset.fbSite !== undefined;
        // Further fields of an object go into its draft (decision 0241).
        const object = element.dataset.fbObject ?? null;
        const result = object
            ? await this.bar.run('object.update-field', {
                target: object,
                language: element.dataset.fbLanguage ?? this.bar.config.language,
                name: element.dataset.fbField,
                value,
                previous,
            })
            : site
            ? await this.bar.run('site.update-field', {
                language: this.bar.config.language,
                path: element.dataset.fbField,
                value,
                previous,
            })
            : await this.bar.run('page.update-field', {
                id: this.bar.config.page.id,
                language: this.bar.config.language,
                path: element.dataset.fbField,
                block: element.closest('[data-fb-block]')?.dataset.fbBlock ?? null,
                value,
                previous,
            });

        if (!result.ok) {
            this.bar.keptUnsaved();

            return false;
        }

        const data = result.data;
        this.unsaved.saved(key, value, same);

        // The field itself and its parts, e.g. the caption of an image (decision 0203).
        for (const twin of this.twins(element)) {
            this.saved.set(twin, data.value);

            if (data.value === null) {
                delete twin.dataset.fbValue;
            } else {
                twin.dataset.fbValue = JSON.stringify(data.value);
            }

            if (twin.dataset.fbPart !== undefined && !PLAIN.includes(twin.dataset.fbType)) {
                twin.innerHTML = data.parts?.[twin.dataset.fbPart] ?? '';
            } else if (['link', 'image', 'video', 'icon', 'file', 'html'].includes(twin.dataset.fbType)) {
                twin.innerHTML = data.html;
            } else if (restored) {
                this.show(twin, data);
            }
        }

        this.bar.changed(data.entry, site, object);

        // A field publishing found missing is no longer marked once it has a value (decision 0143).
        if (data.value !== null) {
            this.bar.solved(element);
        }

        // A script in raw HTML runs only in a page the browser parses itself (decision 0403).
        if (element.dataset.fbType === 'html' && /<script\b/i.test(data.html ?? '')) {
            location.reload();
        }

        if (element.dataset.fbRefresh !== undefined) {
            this.dueRefresh.add(element);
            await this.refreshIfDue(element);
        }

        return true;
    }

    /**
     * Gives a plain text field one of the text sizes of the theme, null
     * for the normal size (decision 0399). The class shows it right away.
     */
    async size(element, size) {
        const result = await this.bar.run('page.size-field', {
            id: this.bar.config.page.id,
            language: this.bar.config.language,
            path: element.dataset.fbField,
            block: element.closest('[data-fb-block]')?.dataset.fbBlock ?? null,
            size,
        });

        if (!result.ok) {
            return false;
        }

        for (const twin of this.twins(element)) {
            twin.classList.remove(...[...twin.classList].filter((name) => name.startsWith('text-size-')));

            if (result.data.class) {
                twin.classList.add(result.data.class);
                twin.dataset.fbSize = result.data.size;
            } else {
                delete twin.dataset.fbSize;
            }
        }

        if (result.data.entry !== null) {
            this.bar.changed(result.data.entry, false, null);
        }

        this.bar.requestUpdate();

        return true;
    }

    /** Empties a text, headline or rich text field from its button (decision 0346). */
    clear(element) {
        const current = this.savedValue(element);

        // On a part of a headline only that part goes (decision 0415).
        if (element.dataset.fbPart !== undefined && current && typeof current === 'object') {
            const { [element.dataset.fbPart]: gone, ...rest } = current;
            const parts = Object.keys(rest).filter((key) => key !== 'text');

            return this.save(element, parts.length === 0 ? rest.text ?? null : rest, true);
        }

        return this.save(element, null, true);
    }

    /** A restored value in a text or rich text field. */
    show(element, data) {
        const editor = this.editors.get(element);

        if (PLAIN.includes(element.dataset.fbType)) {
            element.innerText = shownText(element, data.value);
        } else if (editor) {
            editor.commands.setContent(this.contents.get(element)(data.value), { emitUpdate: false });
        } else {
            element.innerHTML = data.html;
        }
    }

    editLink(element) {
        const value = this.savedValue(element) ?? {};

        this.bar.openLink({
            withText: true,
            text: value.text ?? '',
            href: linkHref(value),
            withFile: true,
            newWindow: value.newWindow === true,
            apply: ({ text, href, newWindow }) => {
                const link = linkValue(href);

                if (text) {
                    link.text = text;
                }

                if (newWindow) {
                    link.newWindow = true;
                }

                this.save(element, link);
            },
            remove: () => this.save(element, null),
            done: () => element.focus(),
            openUrl: linkOf(element),
        });
    }

    /** Images, videos (decision 0177) and documents (decision 0179) all come from the media library. */
    editImage(element, start = null) {
        this.bar.media.open({
            kind: ['video', 'file'].includes(element.dataset.fbType) ? element.dataset.fbType : 'image',
            value: this.savedValue(element),
            // Caption and copyright are parts of an image field (decision 0203).
            caption: (element.dataset.fbParts ?? '').split(' ').includes('caption'),
            // A part, or a button at the field: "alt" or "focus" (decision 0346).
            focus: start ?? element.dataset.fbPart ?? null,
            // The size an image should have here (decision 0416), at the field itself, not its parts.
            recommended: JSON.parse(this.twins(element).find((twin) => twin.dataset.fbImage)?.dataset.fbImage ?? 'null'),
            apply: (value) => this.save(element, value),
            remove: () => this.save(element, null),
            done: () => element.focus(),
        });
    }

    /** Raw HTML in a dialog with a text area (decision 0403); without the permission nothing opens. */
    editHtml(element) {
        if (!this.bar.config.mayEditHtml) {
            return;
        }

        this.bar.openHtml({
            value: this.savedValue(element) ?? '',
            optional: element.hasAttribute('data-fb-optional') && this.savedValue(element) !== null,
            apply: (html) => this.save(element, html.trim() === '' ? null : html),
            remove: () => this.save(element, null),
            done: () => element.focus(),
        });
    }

    /** A symbol of the theme (decision 0179). */
    editIcon(element) {
        this.bar.icons.open({
            value: this.savedValue(element),
            apply: (name) => this.save(element, name),
            remove: () => this.save(element, null),
            done: () => element.focus(),
        });
    }

    /** Rich text with Tiptap, a table with Tiptap and prosemirror-tables (decision 0187). */
    async richText(element) {
        const table = element.dataset.fbType === 'table';
        const module = table ? (this.tableLoading ??= import('./table.js')) : (this.loading ??= import('./richtext.js'));
        const { createEditor, valueOf, contentOf } = await module;

        if (this.editors.has(element)) {
            return;
        }

        // Only a click that just happened, not one before a Tab.
        const pointer = this.pointer && Date.now() - this.pointer.at < 2000 ? this.pointer : null;
        const editor = createEditor(element, this.savedValue(element), {
            update: () => this.later(element, () => valueOf(editor)),
            selection: () => this.bar.showToolbar(editor),
            blur: (event) => {
                // Focus that moves into the bar keeps the toolbar.
                if (event.relatedTarget === this.bar) {
                    return;
                }

                this.flush(element);
                this.bar.hideToolbar(editor);
            },
        });

        this.editors.set(element, editor);
        this.contents.set(element, contentOf);

        // The element had the focus before Tiptap listened: focus it anew,
        // with the cursor where the click was and without scrolling.
        const position = pointer ? editor.view.posAtCoords(pointer) : null;
        element.blur();
        editor.commands.focus(position ? position.pos : 'end', { scrollIntoView: false });
    }
}
