/*
 * SPDX-License-Identifier: MIT
 */

import { css, html, nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { icon } from './icons.js';

/** The tasks with a button of their own; "translate" and "instruct" have their own controls. */
const TASKS = ['rephrase', 'shorten', 'expand', 'correct'];

/**
 * Asks an action of the AI (decisions 0296, 0430) without the messages
 * of the bar: a suggestion saves nothing. Gives {ok, data} or {ok: false,
 * error} with the reason in the words of the server.
 */
export async function suggest(bar, name, input) {
    const response = await bar.action(name, input);
    const body = response ? await response.json().catch(() => null) : null;

    if (response?.ok) {
        return { ok: true, data: body?.data };
    }

    return { ok: false, error: body?.errors?.[0]?.message ?? body?.detail ?? bar.labels.failed };
}

/** Whether the AI writes this field: a headline, text or rich text of the page itself (decision 0430). */
export function writable(field, bar) {
    return Boolean(bar.config.ai && bar.config.page?.id)
        && ['headline', 'text', 'richtext'].includes(field.dataset.fbType)
        && field.dataset.fbSite === undefined
        && field.dataset.fbObject === undefined
        && field.dataset.fbPart === undefined;
}

/**
 * The dialog "Write with AI" at a field (decision 0430): what the field
 * holds now, the tasks of ai.field-write, a translation from another
 * version of the page and an own instruction; then the suggestion with
 * "Apply", "Again" and "Discard". Applying saves like an own input.
 */
export class Writing {
    constructor(bar) {
        this.bar = bar;
        this.state = null;
    }

    get labels() {
        return this.bar.labels;
    }

    /** The other languages the page has a version in, to translate from. */
    sources() {
        return (this.bar.config.page?.settings?.languages ?? [])
            .filter((language) => language.exists && language.code !== this.bar.config.language);
    }

    open(element) {
        const sources = this.sources();
        this.state = {
            element,
            label: this.bar.labelAt(element),
            current: element.innerText.trim(),
            from: sources[0]?.code ?? '',
            instruction: '',
            asking: false,
            last: null,
            suggestion: null,
            error: null,
        };
        this.bar.requestUpdate();
        this.bar.updateComplete.then(() => {
            this.bar.renderRoot.querySelector('dialog.writing')?.showModal();
            this.bar.renderRoot.querySelector(`dialog.writing ${this.state.current === '' ? 'textarea' : '.tasks button'}`)?.focus();
        });
    }

    update(changes) {
        this.state = { ...this.state, ...changes };
        this.bar.requestUpdate();
    }

    /** One request of ai.field-write; the draft gets open inputs first, so the AI reads what the person sees. */
    async ask(task) {
        const state = this.state;
        const element = state.element;
        const request = { task, instruction: state.instruction.trim() || null, from: task === 'translate' ? state.from : null };
        this.update({ asking: true, error: null, suggestion: null, last: request });
        await this.bar.editing?.flushAll();
        await this.bar.editing?.queues.get(element);

        const result = await suggest(this.bar, 'ai.field-write', {
            id: this.bar.config.page.id,
            language: this.bar.config.language,
            path: element.dataset.fbField,
            block: element.closest('[data-fb-block]')?.dataset.fbBlock ?? null,
            task,
            ...(request.instruction ? { instruction: request.instruction } : {}),
            ...(request.from ? { from: request.from } : {}),
        });

        // Closed meanwhile, or another request won.
        if (this.state?.last !== request) {
            return;
        }

        this.update(result.ok
            ? { asking: false, suggestion: result.data, current: element.innerText.trim() }
            : { asking: false, error: result.error });
        this.bar.updateComplete.then(() => this.bar.renderRoot.querySelector(result.ok ? 'dialog.writing .suggestion-actions .primary' : 'dialog.writing .writing-error')?.focus());
    }

    again() {
        const last = this.state.last;

        if (last) {
            this.update({ instruction: last.instruction ?? '', from: last.from ?? this.state.from });
            this.ask(last.task);
        }
    }

    discard() {
        this.update({ suggestion: null, error: null });
        this.bar.updateComplete.then(() => this.bar.renderRoot.querySelector('dialog.writing .tasks button, dialog.writing textarea')?.focus());
    }

    apply() {
        const { element, suggestion } = this.state;
        this.close();
        this.bar.editing?.save(element, suggestion.value, true);
    }

    close() {
        const element = this.state?.element;
        this.bar.renderRoot.querySelector('dialog.writing')?.close();
        this.state = null;
        this.bar.requestUpdate();
        element?.focus();
    }

    dialog() {
        const state = this.state;

        if (!state) {
            return nothing;
        }

        const labels = this.labels;
        const empty = state.current === '';
        const sources = this.sources();
        const busy = state.asking;
        const rich = state.element.dataset.fbType === 'richtext';

        return html`<dialog class="writing" aria-labelledby="fb-writing-title" @cancel=${(event) => { event.preventDefault(); this.close(); }}>
            <header>
                <h2 id="fb-writing-title">${icon('sparkles')}<span>${labels.aiWriteAt.replace('{field}', state.label)}</span></h2>
                <button type="button" class="close" aria-label=${labels.close} title=${labels.close} @click=${() => this.close()}>${icon('close')}</button>
            </header>
            <section class="texts">
                <div class="text">
                    <h3>${labels.aiCurrent}</h3>
                    ${empty ? html`<p class="hint">${labels.aiEmptyField}</p>` : html`<div class="plain">${state.current}</div>`}
                </div>
                ${state.suggestion ? html`<div class="text suggestion" tabindex="-1">
                    <h3>${labels.aiSuggestion}</h3>
                    ${rich ? html`<div class="rich">${unsafeHTML(state.suggestion.text)}</div>` : html`<div class="plain">${state.suggestion.text}</div>`}
                </div>` : nothing}
            </section>
            <p class="hint" role="status">${busy ? labels.aiWriting : ''}</p>
            ${state.error ? html`<p class="writing-error" role="alert" tabindex="-1">${icon('warning')}<span>${state.error}</span></p>` : nothing}
            ${state.suggestion
                ? html`<div class="actions suggestion-actions">
                    <button type="button" ?disabled=${busy} @click=${() => this.discard()}>${labels.aiDiscard}</button>
                    <button type="button" ?disabled=${busy} @click=${() => this.again()}>${labels.aiAgain}</button>
                    <button type="button" class="primary" ?disabled=${busy} @click=${() => this.apply()}>${labels.aiApply}</button>
                </div>`
                : html`${empty ? nothing : html`<div class="tasks" role="group" aria-label=${labels.aiTasks}>
                        ${TASKS.map((task) => html`<button type="button" ?disabled=${busy} @click=${() => this.ask(task)}>${labels[{ rephrase: 'aiRephrase', shorten: 'aiShorten', expand: 'aiExpand', correct: 'aiCorrect' }[task]]}</button>`)}
                    </div>
                    ${sources.length > 0 ? html`<div class="translate">
                        <label>${labels.aiTranslateFrom}
                            <select .value=${state.from} ?disabled=${busy} @change=${(event) => this.update({ from: event.target.value })}>
                                ${sources.map((language) => html`<option value=${language.code} ?selected=${language.code === state.from}>${language.title}</option>`)}
                            </select></label>
                        <button type="button" ?disabled=${busy} @click=${() => this.ask('translate')}>${labels.aiTranslate}</button>
                    </div>` : nothing}`}
                    <form class="instruct" @submit=${(event) => { event.preventDefault(); this.ask('instruct'); }}>
                        <label>${labels.aiInstruction}
                            <textarea rows="3" maxlength="2000" .value=${state.instruction} ?disabled=${busy} aria-describedby="fb-writing-hint"
                                placeholder=${empty ? labels.aiInstructionEmpty : labels.aiInstructionExample}
                                @input=${(event) => this.update({ instruction: event.target.value })}
                                @keydown=${(event) => { if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) { event.preventDefault(); this.ask('instruct'); } }}></textarea></label>
                        <div class="actions">
                            <button type="submit" class="primary" ?disabled=${busy || state.instruction.trim() === ''}>${labels.aiWrite}</button>
                        </div>
                    </form>`}
            <p class="hint" id="fb-writing-hint">${labels.aiCostHint}</p>
        </dialog>`;
    }
}

export const writingStyles = css`
    dialog.writing {
        inline-size: min(calc(100vw - 2 * var(--fb-space-4)), var(--fb-size-dialog-wide, 48rem));
    }

    dialog.writing[open] { display: grid; gap: var(--fb-space-3); }

    dialog.writing header { display: flex; align-items: center; gap: var(--fb-space-3); }

    dialog.writing h2 { display: flex; flex: 1; align-items: center; gap: var(--fb-space-2); }

    dialog.writing h2 svg { flex: none; inline-size: 1.25rem; block-size: 1.25rem; color: var(--fb-accent); }

    dialog.writing .close {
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

    dialog.writing .close:hover { background: var(--fb-surface-2); }

    dialog.writing .close svg { inline-size: 1.25rem; block-size: 1.25rem; }

    dialog.writing .texts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--fb-space-16) * 4)), 1fr));
        gap: var(--fb-space-3);
    }

    dialog.writing .text {
        display: grid;
        align-content: start;
        gap: var(--fb-space-2);
        max-block-size: calc(var(--fb-space-16) * 5);
        padding: var(--fb-space-3);
        overflow-y: auto;
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface-2);
    }

    dialog.writing .suggestion { border-color: var(--fb-accent); background: var(--fb-accent-soft); }

    dialog.writing h3 {
        margin: 0;
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        text-transform: uppercase;
    }

    dialog.writing .plain { white-space: pre-line; overflow-wrap: anywhere; }

    dialog.writing .rich :is(p, ul, ol, blockquote, h2, h3, h4, h5, h6) { margin-block: 0 var(--fb-space-2); }

    dialog.writing .rich :is(h2, h3, h4, h5, h6) { font-size: var(--fb-text-md); }

    dialog.writing .tasks, dialog.writing .translate { display: flex; flex-wrap: wrap; align-items: end; gap: var(--fb-space-2); }

    dialog.writing .instruct { display: grid; gap: var(--fb-space-2); }

    dialog.writing textarea {
        padding: var(--fb-space-2) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border-strong);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
        font-weight: var(--fb-weight-regular);
        resize: vertical;
    }

    dialog.writing textarea:focus-visible {
        outline: var(--fb-size-focus) solid var(--fb-focus);
        outline-offset: var(--fb-size-focus-offset);
    }

    :is(dialog.writing, dialog.media) .writing-error {
        display: flex;
        gap: var(--fb-space-2);
        margin: 0;
        color: var(--fb-danger-text);
        font-size: var(--fb-text-sm);
    }

    :is(dialog.writing, dialog.media) .writing-error svg { flex: none; }

    dialog.media .alt-ai { align-items: center; }
`;
