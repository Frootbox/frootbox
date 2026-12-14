// SPDX-License-Identifier: MIT
import { LitElement, css, html, nothing } from 'lit';
import { proseStyles } from './help.js';

const LABELS = {
    assistant: 'Assistant',
    close: 'Close',
    restart: 'New conversation',
    intro: 'Ask how something works, or say what to change. Changes land in drafts, you publish them.',
    message: 'Your message',
    placeholder: 'E.g. Which pages have no description?',
    send: 'Send',
    thinking: 'Thinking …',
    failed: 'The assistant could not answer. Try again.',
    tooMany: 'The assistant stopped after many steps. Write how it should go on.',
    tooLong: 'The answer got too long and was cut.',
    refused: 'The AI declined this request.',
    confirm: 'Confirm: {name}',
    run: 'Run',
    decline: 'Decline',
    declined: 'Declined',
    undo: 'Undo',
    undone: 'Undone',
    searching: 'Searches for “{query}”',
    finding: 'Looks for tools: {query}',
    helpList: 'Looks into the help',
    helpShow: 'Reads the help',
    tree: 'Reads the sitemap',
    runs: 'Runs {name}',
    reads: 'Reads {name}',
    error: 'failed',
    costs: 'Every answer costs and counts towards the monthly limit of the AI.',
};

/** Rounds of the model for one message of the person (decision 0432). */
const MAX_ROUNDS = 25;

/** Results are cut to this length, the core cuts them too. */
const MAX_RESULT = 30000;

const STORE = 'fb-assistant';

/** The person declined a tool, in the words the model reads. */
const DECLINED = 'The person declined to run this. Do not try it again unless they ask.';

const UNKNOWN = 'This tool does not exist or the person may not run it. Find tools with action_find.';

/**
 * Escapes text and turns plain Markdown into HTML: paragraphs, lists,
 * bold, code and links to http(s) or paths of this website.
 */
export function markdown(text) {
    const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const inline = (value) => escape(value)
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
            const safe = /^(https?:\/\/|\/(?!\/))/i.test(href.replace(/&amp;/g, '&'));

            return safe ? `<a href="${href}">${label}</a>` : label;
        });
    const blocks = [];
    let list = null;

    for (const line of String(text).split('\n')) {
        const item = line.match(/^\s*(?:[-*]|(\d+)\.)\s+(.*)$/);

        if (item) {
            const tag = item[1] ? 'ol' : 'ul';

            if (!list || list.tag !== tag) {
                list = { tag, items: [] };
                blocks.push(list);
            }

            list.items.push(inline(item[2]));
            continue;
        }

        list = null;
        const heading = line.match(/^#{1,6}\s+(.*)$/);

        if (heading) {
            blocks.push({ tag: 'p', text: `<strong>${inline(heading[1])}</strong>` });
        } else if (line.trim() === '') {
            blocks.push(null);
        } else if (blocks.length > 0 && blocks[blocks.length - 1]?.tag === 'p' && !blocks[blocks.length - 1].heading) {
            blocks[blocks.length - 1].text += '<br>' + inline(line);
        } else {
            blocks.push({ tag: 'p', text: inline(line) });
        }
    }

    return blocks.filter(Boolean).map((block) => block.items
        ? `<${block.tag}>${block.items.map((item) => `<li>${item}</li>`).join('')}</${block.tag}>`
        : `<p>${block.text}</p>`).join('');
}

/** Input of a query as a query string, nested values as a[b]=c and a[]=c. */
function queryString(input, prefix = '', params = new URLSearchParams()) {
    for (const [key, value] of Object.entries(input ?? {})) {
        const name = prefix ? `${prefix}[${Array.isArray(input) ? '' : key}]` : key;

        if (value === null || value === undefined) {
            continue;
        }

        if (typeof value === 'object') {
            queryString(value, name, params);
        } else {
            params.append(name, typeof value === 'boolean' ? (value ? 'true' : 'false') : String(value));
        }
    }

    return params;
}

/**
 * <fb-assistant>: the chat with the AI in the backend (decision 0432). A
 * button inside opens it as a panel at the side:
 *
 *     <fb-assistant queries="/cms/queries/" labels='{…}'>
 *         <button type="button">Assistant</button>
 *     </fb-assistant>
 *
 * Each round runs ai.chat. The tools the model asks for run as the person
 * through the actions and queries of the backend, marked with the header
 * "Frootbox-Channel: ai"; actions a person confirms wait for "Run". The
 * conversation stays in the sessionStorage across screens.
 */
export class Assistant extends LitElement {
    static properties = {
        queries: {},
        labels: { type: Object },
        static: { type: Boolean },
        sample: { type: Object },
        messages: { state: true },
        calls: { state: true },
        busy: { state: true },
        problem: { state: true },
    };

    static styles = [proseStyles, css`
        :host { display: contents; }

        dialog {
            position: fixed;
            inset: 0 0 0 auto;
            width: min(calc(var(--fb-size-dialog) * 0.8), 100%);
            max-width: 100%;
            height: 100%;
            max-height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            border-inline-start: var(--fb-size-border) solid var(--fb-border);
            background: var(--fb-surface);
            color: var(--fb-text);
            font-family: var(--fb-font-family);
            font-size: var(--fb-text-base);
            box-shadow: var(--fb-shadow-lg);
        }

        :host(:dir(rtl)) dialog { inset: 0 auto 0 0; }

        dialog[open], .static { display: flex; flex-direction: column; }

        .static {
            max-width: calc(var(--fb-size-dialog) * 0.8);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: var(--fb-text);
        }

        dialog::backdrop { background: var(--fb-backdrop); }

        header {
            display: flex;
            gap: var(--fb-space-2);
            align-items: center;
            padding: var(--fb-space-3) var(--fb-space-4) var(--fb-space-3) var(--fb-space-6);
            border-bottom: var(--fb-size-border) solid var(--fb-border);
        }

        h2 { flex: 1; margin: 0; font-size: var(--fb-text-xl); font-weight: var(--fb-weight-bold); line-height: var(--fb-leading-snug); }

        .log { display: flex; flex: 1; flex-direction: column; gap: var(--fb-space-3); min-height: 0; padding: var(--fb-space-4) var(--fb-space-6); overflow-y: auto; }

        .intro, .hint { margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        .user {
            align-self: flex-end;
            max-width: 85%;
            margin: 0;
            padding: var(--fb-space-2) var(--fb-space-3);
            border-radius: var(--fb-radius-md);
            background: var(--fb-accent-soft);
            white-space: pre-wrap;
        }

        .step { display: flex; gap: var(--fb-space-2); align-items: center; margin: 0; color: var(--fb-text-muted); font-size: var(--fb-text-sm); }

        .step--failed { color: var(--fb-danger-text); }

        .card {
            display: flex;
            flex-direction: column;
            gap: var(--fb-space-2);
            padding: var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-warning-border);
            border-radius: var(--fb-radius-md);
            background: var(--fb-warning-bg);
            color: var(--fb-warning-text);
        }

        .card p { margin: 0; font-weight: var(--fb-weight-semibold); }

        .card dl { display: grid; grid-template-columns: auto 1fr; gap: var(--fb-space-1) var(--fb-space-3); margin: 0; font-size: var(--fb-text-sm); }

        .card dt { font-weight: var(--fb-weight-medium); }

        .card dd { margin: 0; overflow-wrap: anywhere; }

        .actions { display: flex; gap: var(--fb-space-2); }

        .status, .alert { margin: 0; font-size: var(--fb-text-sm); }

        .alert { color: var(--fb-danger-text); }

        form { display: flex; flex-direction: column; gap: var(--fb-space-2); padding: var(--fb-space-3) var(--fb-space-6) var(--fb-space-4); border-top: var(--fb-size-border) solid var(--fb-border); }

        label { font-size: var(--fb-text-sm); font-weight: var(--fb-weight-medium); }

        textarea {
            box-sizing: border-box;
            width: 100%;
            min-height: calc(var(--fb-size-control) * 2);
            padding: var(--fb-space-2) var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border-strong);
            border-radius: var(--fb-radius-md);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
            resize: vertical;
        }

        .row { display: flex; gap: var(--fb-space-2); align-items: center; justify-content: space-between; }

        button {
            min-height: var(--fb-size-control-sm);
            padding: 0 var(--fb-space-3);
            border: var(--fb-size-border) solid var(--fb-border);
            border-radius: var(--fb-radius-sm);
            background: var(--fb-surface);
            color: var(--fb-text);
            font: inherit;
            font-size: var(--fb-text-sm);
            cursor: pointer;
        }

        button:hover { background: var(--fb-surface-2); }

        button.primary { border-color: var(--fb-accent); background: var(--fb-accent); color: var(--fb-on-accent); }

        button.primary:hover { background: var(--fb-accent-hover); }

        button:disabled { cursor: default; opacity: 0.6; }

        button.link { min-height: auto; padding: 0; border: 0; background: none; color: var(--fb-accent-text); text-decoration: underline; }

        button:focus-visible, textarea:focus-visible, a:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }
    `];

    constructor() {
        super();
        this.queries = '';
        this.labels = {};
        this.messages = [];
        this.calls = {};
        this.busy = false;
        this.problem = null;
        this.rounds = 0;
        this.static = false;
        this.sample = null;
    }

    get text() {
        return { ...LABELS, ...this.labels };
    }

    say(key, values = {}) {
        return String(this.text[key] ?? key).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
    }

    connectedCallback() {
        super.connectedCallback();

        if (this.static) {
            this.messages = this.sample?.messages ?? [];
            this.calls = this.sample?.calls ?? {};

            return;
        }

        try {
            const stored = JSON.parse(sessionStorage.getItem(STORE) ?? 'null');

            if (stored && Array.isArray(stored.messages)) {
                this.messages = stored.messages;
                this.calls = stored.calls ?? {};
                this.reopen = stored.open === true;
            }
        } catch {
            // A broken store starts a new conversation.
        }
    }

    firstUpdated() {
        // A link in the chat led here: the conversation goes on.
        if (this.reopen) {
            this.store();
            this.open();
        }
    }

    /** open: whether the next screen opens the chat again, only after a link in it. */
    store(open = false) {
        if (this.static) {
            return;
        }

        try {
            sessionStorage.setItem(STORE, JSON.stringify({ messages: this.messages, calls: this.calls, open }));
        } catch {
            // Full or blocked: the conversation lives on this page only.
        }
    }

    get dialog() {
        return this.renderRoot?.querySelector('dialog');
    }

    async open() {
        await this.updateComplete;

        if (!this.dialog.open) {
            this.dialog.showModal();
        }

        this.scrollDown();
        this.renderRoot.querySelector('textarea')?.focus();
    }

    close() {
        this.dialog?.close();
        this.store(false);
    }

    restart() {
        this.messages = [];
        this.calls = {};
        this.problem = null;
        this.store();
        this.renderRoot.querySelector('textarea')?.focus();
    }

    onTrigger(event) {
        if (event.composedPath().some((element) => element instanceof HTMLButtonElement || element instanceof HTMLAnchorElement)) {
            event.preventDefault();
            this.open();
        }
    }

    onKey(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            this.close();
        }
    }

    /** Enter sends, Shift+Enter makes a new line. */
    onInputKey(event) {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            this.renderRoot.querySelector('form').requestSubmit();
        }
    }

    /** A link of an answer leads the backend there; the chat opens again on the next screen. */
    onLogClick(event) {
        const link = event.composedPath().find((element) => element instanceof HTMLAnchorElement);

        if (link && new URL(link.href, location.href).origin === location.origin) {
            this.store(true);
        }
    }

    async submit(event) {
        event.preventDefault();
        const field = this.renderRoot.querySelector('textarea');
        const text = field.value.trim();

        if (text === '' || this.busy || this.static) {
            return;
        }

        field.value = '';
        this.rounds = 0;
        this.problem = null;
        this.messages = [...this.messages, { role: 'user', parts: [{ type: 'text', text }] }];
        this.store();
        await this.round();
    }

    /** One round of the model, then the tools it asked for. */
    async round() {
        if (++this.rounds > MAX_ROUNDS) {
            this.problem = this.say('tooMany');

            return;
        }

        this.busy = true;
        this.scrollDown();
        const response = await this.request('POST', this.action('ai.chat'), { messages: this.messages });
        this.busy = false;

        if (!response.ok) {
            this.problem = response.detail ?? this.say('failed');
            this.scrollDown();

            return;
        }

        const answer = response.data;
        this.messages = [...this.messages, answer.message];

        for (const call of answer.calls) {
            this.calls = { ...this.calls, [call.id]: { ...call, state: 'waiting' } };
        }

        if (answer.stop === 'limit') {
            this.problem = this.say('tooLong');
        } else if (answer.stop === 'refused') {
            this.problem = this.say('refused');
        }

        this.store();
        this.scrollDown();
        await this.runCalls(answer.calls.map((call) => call.id));
    }

    /** Runs what needs no confirmation; the round goes on once every call has a result. */
    async runCalls(ids) {
        for (const id of ids) {
            const call = this.calls[id];

            if (call.state !== 'waiting') {
                continue;
            }

            if (call.name === null) {
                this.finish(id, { content: UNKNOWN, error: true, state: 'failed' });
            } else if (call.confirm) {
                this.finish(id, { state: 'confirm' });
            } else {
                await this.run(id);
            }
        }

        await this.next(ids);
    }

    /** When every call of the last answer has a result, they go to the model. */
    async next(ids = this.lastCalls()) {
        if (ids.length === 0 || ids.some((id) => !('content' in this.calls[id]))) {
            this.store();

            return;
        }

        this.messages = [...this.messages, { role: 'user', parts: ids.map((id) => ({ type: 'result', call: id, content: this.calls[id].content, error: this.calls[id].error })) }];
        this.store();
        await this.round();
    }

    lastCalls() {
        const last = this.messages[this.messages.length - 1];

        return last?.role === 'assistant' ? last.parts.filter((part) => part.type === 'call').map((part) => part.id) : [];
    }

    async run(id) {
        const call = this.calls[id];
        this.finish(id, { state: 'running' });
        const response = call.action
            ? await this.request('POST', this.action(call.name), call.input)
            : await this.request('GET', this.queries + call.name + '?' + queryString(call.input));

        if (!response.ok) {
            const errors = response.errors && typeof response.errors === 'object' ? Object.entries(response.errors).map(([at, text]) => `${at}: ${text}`).join('\n') : '';
            this.finish(id, { content: [response.detail ?? this.say('failed'), errors].filter(Boolean).join('\n'), error: true, state: 'failed' });

            return;
        }

        this.finish(id, { content: JSON.stringify({ data: response.data }).slice(0, MAX_RESULT), error: false, state: 'done', entry: response.entry ?? null });
    }

    async decide(id, run) {
        if (this.static) {
            return;
        }

        if (run) {
            await this.run(id);
        } else {
            this.finish(id, { content: DECLINED, error: true, state: 'declined' });
        }

        await this.next();
    }

    async undo(id) {
        if (this.static) {
            return;
        }

        const response = await this.request('POST', this.action('action.undo'), { id: this.calls[id].entry }, false);

        if (response.ok) {
            this.finish(id, { undone: true });
            this.store();
        } else {
            this.problem = response.detail ?? this.say('failed');
        }
    }

    /** Changes the state of a call; not update(), which is Lit's. */
    finish(id, values) {
        this.calls = { ...this.calls, [id]: { ...this.calls[id], ...values } };
    }

    action(name) {
        return document.querySelector('meta[name="fb-actions"]')?.content + name;
    }

    async request(method, url, input = null, ai = true) {
        const headers = { Accept: 'application/json', 'X-CSRF-Token': document.querySelector('meta[name="fb-csrf"]')?.content ?? '' };

        if (ai) {
            headers['Frootbox-Channel'] = 'ai';
        }

        if (method === 'POST') {
            headers['Content-Type'] = 'application/json';
        }

        try {
            const response = await fetch(url, { method, headers, credentials: 'same-origin', body: method === 'POST' ? JSON.stringify(input ?? {}) : undefined });
            const body = await response.json().catch(() => null);

            return response.ok
                ? { ok: true, data: body?.data ?? null, entry: body?.entry ?? null }
                : { ok: false, detail: body?.detail ?? null, errors: body?.errors ?? null };
        } catch {
            return { ok: false, detail: null };
        }
    }

    async scrollDown() {
        await this.updateComplete;
        const log = this.renderRoot.querySelector('.log');

        if (log) {
            log.scrollTop = log.scrollHeight;
        }
    }

    /** What a call does, in words of the person. */
    describe(call) {
        const input = call.input ?? {};

        switch (call.name) {
            case 'search.find': return this.say('searching', { query: input.query ?? input.q ?? '' });
            case 'action.find': return this.say('finding', { query: input.query ?? '' });
            case 'help.list': return this.say('helpList');
            case 'help.show': return this.say('helpShow');
            case 'page.tree': return this.say('tree');
            default: return this.say(call.action ? 'runs' : 'reads', { name: call.name ?? call.tool });
        }
    }

    renderCall(call) {
        if (call.state === 'confirm') {
            return html`
                <div class="card" role="group" aria-label=${this.say('confirm', { name: call.name })}>
                    <p>${this.say('confirm', { name: call.name })}</p>
                    ${Object.keys(call.input ?? {}).length > 0 ? html`<dl>${Object.entries(call.input).map(([key, value]) => html`<dt>${key}</dt><dd>${typeof value === 'object' ? JSON.stringify(value) : String(value)}</dd>`)}</dl>` : nothing}
                    <div class="actions">
                        <button class="primary" type="button" @click=${() => this.decide(call.id, true)}>${this.say('run')}</button>
                        <button type="button" @click=${() => this.decide(call.id, false)}>${this.say('decline')}</button>
                    </div>
                </div>
            `;
        }

        const failed = call.state === 'failed';

        return html`
            <p class="step ${failed ? 'step--failed' : ''}">
                <span>${this.describe(call)}${call.state === 'running' ? ' …' : ''}${failed ? ` (${this.say('error')})` : ''}${call.state === 'declined' ? ` (${this.say('declined')})` : ''}</span>
                ${call.entry && !call.undone ? html`<button class="link" type="button" @click=${() => this.undo(call.id)}>${this.say('undo')}</button>` : nothing}
                ${call.undone ? html`<span>(${this.say('undone')})</span>` : nothing}
            </p>
        `;
    }

    renderMessage(message) {
        if (message.role === 'user') {
            const text = message.parts.filter((part) => part.type === 'text').map((part) => part.text).join('\n');

            return text ? html`<p class="user">${text}</p>` : nothing;
        }

        return message.parts.map((part) => {
            if (part.type === 'text' && part.text.trim() !== '') {
                // Safe: markdown() escapes the text before it adds its few tags.
                return html`<div class="prose" .innerHTML=${markdown(part.text)}></div>`;
            }

            if (part.type === 'call' && this.calls[part.id]) {
                return this.renderCall(this.calls[part.id]);
            }

            return nothing;
        });
    }

    panel() {
        const text = this.text;

        return html`
            <header>
                <h2 id="title">${text.assistant}</h2>
                ${this.messages.length > 0 ? html`<button type="button" @click=${this.restart} ?disabled=${this.busy}>${text.restart}</button>` : nothing}
                ${this.static ? nothing : html`<button type="button" @click=${this.close}>${text.close}</button>`}
            </header>
            <div class="log" @click=${this.onLogClick} aria-live="polite">
                ${this.messages.length === 0 ? html`<p class="intro">${text.intro}</p>` : nothing}
                ${this.messages.map((message) => this.renderMessage(message))}
                ${this.busy ? html`<p class="status" role="status">${text.thinking}</p>` : nothing}
                ${this.problem ? html`<p class="alert" role="alert">${this.problem}</p>` : nothing}
            </div>
            <form @submit=${this.submit}>
                <label for="message">${text.message}</label>
                <textarea id="message" rows="2" placeholder=${text.placeholder} @keydown=${this.onInputKey}></textarea>
                <div class="row">
                    <p class="hint">${text.costs}</p>
                    <button class="primary" type="submit" ?disabled=${this.busy}>${text.send}</button>
                </div>
            </form>
        `;
    }

    render() {
        // On the pattern page: the panel in the flow with a conversation as an example.
        if (this.static) {
            return html`<section class="static" aria-labelledby="title">${this.panel()}</section>`;
        }

        return html`
            <slot @click=${this.onTrigger}></slot>
            <dialog aria-labelledby="title" @keydown=${this.onKey} @close=${() => this.store(false)}>${this.panel()}</dialog>
        `;
    }
}

customElements.define('fb-assistant', Assistant);
