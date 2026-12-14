/**
 * Editing of fields on the website (decision 0122): headline and text
 * right in the element, rich text with Tiptap, links and images with a
 * dialog of the bar (decision 0126). Every change is saved on its own with page.update-field,
 * or site.update-field for fields of the website (decision 0128), a second after the last
 * input and when the field is left. Until the server confirms a value, it stays in the
 * browser and is offered again after loading the page (decision 0330). A field marked
 * data-fb-refresh rebuilds the page once it is saved and left, because other parts of
 * the block depend on its value, e.g. a video that shows once its address is entered.
 *
 * A file dropped on an image, video or file field is uploaded and becomes its
 * medium (decision 0420); further files dropped on the field of a list entry
 * become entries of their own after it.
 *
 * An image pasted from the clipboard goes the same way (decision 0421):
 * onto the field with the focus, else onto the one under the mouse, as
 * long as no text is being typed elsewhere.
 */

import { follow, linkOf } from './field-tools.js';
import { Unsaved } from './unsaved.js';
import { linkHref, linkValue } from './links.js';
import { DOCUMENT_TYPES, VIDEO_TYPES } from '../ui/parts.js';

const PLAIN = ['headline', 'text'];
/** Fields that take a file dropped on them (decision 0420). */
const DROPPABLE = ['image', 'video', 'file'];
const DELAY = 1000;

/** Whether a dropped file is one the field takes: images as the library does, videos and documents by their types. */
function accepts(type, file) {
    if (type === 'image') {
        return file.type.startsWith('image/') || /\.(heic|heif|svg)$/i.test(file.name);
    }

    if (type === 'video') {
        return VIDEO_TYPES.includes(file.type);
    }

    return DOCUMENT_TYPES.some((extension) => file.name.toLowerCase().endsWith(extension));
}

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

/**
 * Text pasted into a field: a word selected by double click often brings
 * the break after it along. Such breaks at the start and end go, with the
 * spaces next to them; breaks inside stay. The same in richtext.js: a module
 * shared with the lazy editor would load this script a second time.
 */
function trimPasted(text) {
    return text.replace(/^\s*\n|\s*\n\s*$/g, '');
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
        this.onDrag = (event) => this.drag(event);
        this.onDrop = (event) => this.drop(event);
        this.onHover = (event) => { this.hovered = event.type === 'mouseout' && !event.relatedTarget ? null : this.droppable(event.target); };
        this.onPaste = (event) => this.paste(event);
        // The field a file is dragged over.
        this.dropping = null;
        // The field under the mouse that takes a pasted file (decision 0421).
        this.hovered = null;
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
        document.addEventListener('dragenter', this.onDrag, true);
        document.addEventListener('dragover', this.onDrag, true);
        document.addEventListener('dragleave', this.onDrag, true);
        document.addEventListener('drop', this.onDrop, true);
        document.addEventListener('mouseover', this.onHover, true);
        document.addEventListener('mouseout', this.onHover, true);
        // Not captured: the media dialog takes a paste first and marks it handled.
        document.addEventListener('paste', this.onPaste);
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
        document.removeEventListener('dragenter', this.onDrag, true);
        document.removeEventListener('dragover', this.onDrag, true);
        document.removeEventListener('dragleave', this.onDrag, true);
        document.removeEventListener('drop', this.onDrop, true);
        document.removeEventListener('mouseover', this.onHover, true);
        document.removeEventListener('mouseout', this.onHover, true);
        document.removeEventListener('paste', this.onPaste);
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

    /** The field a dragged file would land on. */
    dropTarget(event) {
        return this.droppable(event.target);
    }

    /** The image, video or file field of a node, a part such as the caption counts as the field. */
    droppable(target) {
        const element = this.field(target);

        if (!element || !DROPPABLE.includes(element.dataset.fbType)) {
            return null;
        }

        return element.dataset.fbPart === undefined ? element : this.twins(element).find((twin) => twin.dataset.fbPart === undefined) ?? element;
    }

    drag(event) {
        if (!event.dataTransfer?.types?.includes('Files')) {
            return;
        }

        // A file that misses a field would open in the browser and lose the page.
        event.preventDefault();
        const target = event.type === 'dragleave' ? null : this.dropTarget(event);

        if (event.type === 'dragleave' && this.dropping && event.relatedTarget instanceof Node && this.dropping.contains(event.relatedTarget)) {
            return;
        }

        event.dataTransfer.dropEffect = target ? 'copy' : 'none';

        if (this.dropping && this.dropping !== target) {
            delete this.dropping.dataset.fbDropping;
            this.dropping = null;
        }

        if (target) {
            target.dataset.fbDropping = '';
            this.dropping = target;
        }
    }

    async drop(event) {
        if (!event.dataTransfer?.types?.includes('Files')) {
            return;
        }

        event.preventDefault();
        const target = this.dropTarget(event);
        const files = [...event.dataTransfer.files];

        if (this.dropping) {
            delete this.dropping.dataset.fbDropping;
            this.dropping = null;
        }

        if (target && files.length > 0) {
            await this.receive(target, files);
        }
    }

    /**
     * Files pasted from the clipboard (decision 0421), e.g. a screenshot:
     * onto the image, video or file field with the focus, else onto the one
     * under the mouse, unless the focus is where text is typed. A paste
     * without files stays the browser's.
     */
    async paste(event) {
        const files = [...(event.clipboardData?.files ?? [])];

        if (event.defaultPrevented) {
            return;
        }

        if (files.length === 0) {
            this.pasteText(event);

            return;
        }

        let active = document.activeElement;

        while (active?.shadowRoot?.activeElement) {
            active = active.shadowRoot.activeElement;
        }

        const typing = active instanceof HTMLElement && (active.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName));
        const target = this.droppable(active) ?? (typing ? null : this.hovered);

        if (!target?.isConnected || target.dataset.fbUploading !== undefined) {
            return;
        }

        event.preventDefault();
        await this.receive(target, files);
    }

    /**
     * Text pasted into a headline or text field without the break a double
     * click copies along at its end. Inserted as typed, so undo still works.
     */
    pasteText(event) {
        const element = this.field(event.target);
        const text = event.clipboardData?.getData('text/plain') ?? '';

        if (!element || !PLAIN.includes(element.dataset.fbType) || !element.isContentEditable) {
            return;
        }

        const trimmed = trimPasted(text);

        if (trimmed !== text) {
            event.preventDefault();
            document.execCommand('insertText', false, trimmed);
        }
    }

    /**
     * Files dropped on a field (decision 0420): the first becomes the medium
     * of the field, a caption stays. On the field of a list entry further
     * files become entries of their own after it, with the file in the same
     * field, e.g. several photos on one picture of a gallery.
     */
    async receive(element, files) {
        const type = element.dataset.fbType;
        const labels = this.bar.labels;
        const fitting = files.filter((file) => accepts(type, file));

        if (fitting.length === 0) {
            this.bar.message = { tone: 'danger', text: { image: labels.dropImagesOnly, video: labels.dropVideosOnly }[type] ?? labels.dropDocumentsOnly };

            return;
        }

        const ofPage = element.dataset.fbSite === undefined && element.dataset.fbObject === undefined;
        const entry = ofPage ? /^(?<list>.+)\/(?<index>\d+)\/(?<name>[^/]+)$/.exec(element.dataset.fbField) : null;
        const uploads = entry ? fitting : fitting.slice(0, 1);
        const media = [];
        element.dataset.fbUploading = '';

        for (const [index, file] of uploads.entries()) {
            const text = (percent) => labels.uploading.replace('{done}', String(index + 1)).replace('{total}', String(uploads.length)).replace('{percent}', String(percent));
            this.bar.message = { tone: 'info', text: text(0) };
            const medium = await this.bar.media.receive(file, (percent) => { this.bar.message = { tone: 'info', text: text(percent) }; });

            if (medium) {
                media.push(medium);
            }
        }

        delete element.dataset.fbUploading;

        if (media.length === 0) {
            return;
        }

        const previous = this.savedValue(element);
        const caption = type === 'image' && typeof previous?.caption === 'string' && previous.caption !== '' ? { caption: previous.caption } : {};
        await this.save(element, { media: media[0].id, ...caption });

        // The medium the field has already: its file may have come back (decision 0425).
        if (media.length === 1 && previous?.media === media[0].id) {
            await this.bar.refresh();

            return;
        }

        if (media.length === 1 || !entry) {
            return;
        }

        const block = element.closest('[data-fb-block]')?.dataset.fbBlock ?? null;

        for (const [offset, medium] of media.slice(1).entries()) {
            const added = await this.bar.run('page.add-list-entry', {
                id: this.bar.config.page.id,
                language: this.bar.config.language,
                block,
                path: entry.groups.list,
                index: Number(entry.groups.index) + 1 + offset,
                fields: { [entry.groups.name]: { media: medium.id } },
            });

            if (!added.ok) {
                break;
            }

            this.bar.changed(added.data?.entry ?? null);
        }

        await this.bar.refresh();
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

                if (data.value !== null) {
                    delete twin.dataset.fbEmpty;
                }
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
        } else if (element.dataset.fbType === 'image' && data.value === null) {
            // An image removed gets its placeholder back from the page (decision 0420).
            await this.bar.refresh();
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
