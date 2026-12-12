/*
 * SPDX-License-Identifier: MIT
 */

import { css, html, nothing } from 'lit';
import { icon } from './icons.js';

const HASH = '#fb-preview-';

/** The screens of the preview; the widths come from the theme (decision 0410). */
const SCREENS = ['desktop', 'tablet', 'phone'];

/**
 * The preview by screen size (decision 0410): a shell over the whole
 * window with the screens and "Leave the preview", and in it an iframe
 * with the same page in the same mode, as wide as a tablet or a phone,
 * with a bar of its own. Only a real window of that width shows media
 * queries, vw units and child themes right, and editing in the frame
 * goes as it does elsewhere; no bar speaks across frames. The page in
 * the frame never offers the preview again.
 */
export class Preview {
    constructor(bar) {
        this.bar = bar;
        this.state = null;
    }

    get labels() {
        return this.bar.labels;
    }

    /** The page in the frame of a preview, or embedded anywhere else. */
    get framed() {
        return window.parent !== window;
    }

    get available() {
        return !this.framed && Boolean(this.bar.config?.page);
    }

    widthOf(screen) {
        return screen === 'desktop' ? null : (this.bar.config?.screens?.[screen] ?? null);
    }

    /** Opens the preview from the hash of the address, so a reload keeps it. */
    start() {
        const screen = location.hash.startsWith(HASH) ? location.hash.slice(HASH.length) : null;

        if (screen && SCREENS.includes(screen) && this.available) {
            this.show(screen);
        }
    }

    show(screen = 'tablet') {
        if (!this.available) {
            return;
        }

        const first = this.state === null;
        this.state = { screen, url: this.state?.url ?? location.pathname + location.search };
        history.replaceState(null, '', location.pathname + location.search + HASH + screen);

        if (first) {
            document.documentElement.style.setProperty('overflow', 'hidden');
            this.bar.menu = false;
        }

        this.bar.requestUpdate();
        this.bar.updateComplete.then(() => this.bar.renderRoot.querySelector('.preview-screens [aria-pressed="true"]')?.focus());
    }

    /** Leaves to the page the frame shows now, with everything changed there. */
    leave() {
        const frame = this.bar.renderRoot.querySelector('.preview-frame');
        let url = location.pathname + location.search;

        try {
            const inner = frame?.contentWindow?.location;

            if (inner && inner.origin === location.origin) {
                url = inner.pathname + inner.search;
            }
        } catch {
            // Another origin: the page of the website went elsewhere, stay here.
        }

        this.state = null;
        document.documentElement.style.removeProperty('overflow');
        history.replaceState(null, '', location.pathname + location.search);
        location.replace(url);
    }

    key(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.leave();
        }
    }

    view() {
        const state = this.state;

        if (!state) {
            return nothing;
        }

        const labels = this.labels;
        const width = this.widthOf(state.screen);
        const names = { desktop: labels.previewDesktop, tablet: labels.previewTablet, phone: labels.previewPhone };

        return html`<div class="preview-shell" role="dialog" aria-modal="true" aria-label=${labels.preview} @keydown=${(event) => this.key(event)}>
            <div class="preview-bar" role="region" aria-label=${labels.preview}>
                <span class="preview-title">${icon('devices')}${labels.preview}</span>
                <div class="preview-screens" role="group" aria-label=${labels.preview}>
                    ${SCREENS.map((screen) => html`<button type="button" aria-pressed=${screen === state.screen ? 'true' : 'false'}
                        title=${this.widthOf(screen) ? labels.previewWidth.replace('%width%', String(this.widthOf(screen))) : names[screen]}
                        @click=${() => this.show(screen)}>${names[screen]}</button>`)}
                </div>
                <span class="preview-width" role="status">${width ? labels.previewWidth.replace('%width%', String(width)) : nothing}</span>
                <button type="button" class="preview-leave" @click=${() => this.leave()}>${icon('close')}${labels.previewLeave}</button>
            </div>
            <div class="preview-stage" data-screen=${state.screen}>
                <iframe class="preview-frame" title=${labels.previewFrame} src=${state.url} style=${width ? `inline-size: ${width}px` : nothing}></iframe>
            </div>
        </div>`;
    }
}

export const previewStyles = css`
    .preview-shell {
        position: fixed;
        inset: 0;
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        pointer-events: auto;
        background: var(--fb-bg);
        color: var(--fb-text);
    }

    .preview-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--fb-space-3);
        padding: var(--fb-space-2) var(--fb-space-4);
        background: var(--fb-surface);
        border-block-end: var(--fb-size-border) solid var(--fb-border);
        box-shadow: var(--fb-shadow-sm);
    }

    .preview-title {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-2);
        font-weight: var(--fb-weight-semibold);
    }

    .preview-screens {
        display: inline-flex;
        margin-inline: auto;
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-full);
        overflow: hidden;
    }

    .preview-screens button, .preview-leave {
        display: inline-flex;
        align-items: center;
        gap: var(--fb-space-1);
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-0) var(--fb-space-3);
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    .preview-screens button + button { border-inline-start: var(--fb-size-border) solid var(--fb-border); }

    .preview-screens button[aria-pressed="true"] { background: var(--fb-accent); color: var(--fb-on-accent); }

    .preview-screens button:focus-visible, .preview-leave:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }

    .preview-width { color: var(--fb-text-muted); font-size: var(--fb-text-xs); }

    .preview-leave { border: var(--fb-size-border) solid var(--fb-border); border-radius: var(--fb-radius-md); }

    .preview-leave:hover { background: var(--fb-surface-2); }

    .preview-stage {
        display: grid;
        justify-items: center;
        align-items: stretch;
        padding: var(--fb-space-4);
        overflow: auto;
    }

    .preview-stage[data-screen="desktop"] { padding: 0; }

    .preview-frame {
        inline-size: 100%;
        max-inline-size: 100%;
        block-size: 100%;
        border: 0;
        background: var(--fb-surface);
    }

    .preview-stage:not([data-screen="desktop"]) .preview-frame {
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-lg);
        box-shadow: var(--fb-shadow-lg);
    }
`;
