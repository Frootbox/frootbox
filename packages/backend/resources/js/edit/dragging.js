/*
 * SPDX-License-Identifier: MIT
 */

import { css, html, nothing } from 'lit';

/** Pixels the pointer moves before a press becomes a drag. */
const THRESHOLD = 6;

/** Within this many pixels of an edge the page or panel scrolls while dragging. */
const EDGE = 48;

/** Distance from a point to a rectangle, 0 inside it. */
function distance(x, y, rect) {
    const dx = Math.max(rect.left - x, 0, x - rect.right);
    const dy = Math.max(rect.top - y, 0, y - rect.bottom);

    return Math.hypot(dx, dy);
}

/**
 * Dragging with pointer events (decision 0410): a block of the page, a
 * row of the panel "Page structure" or a card of the panel "Blocks" goes
 * to one of the places a block can be. The places come from the source
 * as rectangles in the viewport, each with the target it stands for; the
 * nearest to the pointer is marked, letting go there hands the target to
 * the source. Mouse, pen and finger work alike. Near an edge the page,
 * or the panel the source names, scrolls, and the places are read again,
 * because they moved with it. Escape cancels.
 *
 * A source is { label, places(), drop(target), scroller?() }: places()
 * returns [{ rect, horizontal, target }], rect as {left, top, width,
 * height} or a DOMRect, horizontal for a line that runs along the inline
 * axis (between stacked blocks), else a line across (between columns);
 * a place with box: true is drawn as a box, e.g. an empty area.
 */
export class Drag {
    constructor(bar) {
        this.bar = bar;
        this.state = null;
        this.onMove = (event) => this.move(event);
        this.onUp = (event) => this.end(event);
        this.onCancel = () => this.cancel();
        this.onKey = (event) => {
            if (event.key === 'Escape' && this.state) {
                event.preventDefault();
                event.stopPropagation();
                this.cancel();
            }
        };
    }

    /** Whether a drag is under way, beyond the threshold. */
    get active() {
        return this.state?.active === true;
    }

    /** Starts watching a press; the drag begins once the pointer moves. */
    start(event, source) {
        if (this.state || event.button > 0 || !event.isPrimary) {
            return;
        }

        event.preventDefault();
        this.state = { source, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY, active: false, places: [], place: null, frame: 0 };
        addEventListener('pointermove', this.onMove, { capture: true, passive: false });
        addEventListener('pointerup', this.onUp, { capture: true });
        addEventListener('pointercancel', this.onCancel, { capture: true });
        addEventListener('keydown', this.onKey, { capture: true });
    }

    move(event) {
        const state = this.state;

        if (!state || event.pointerId !== state.pointerId) {
            return;
        }

        state.x = event.clientX;
        state.y = event.clientY;

        if (!state.active) {
            if (Math.hypot(state.x - state.startX, state.y - state.startY) < THRESHOLD) {
                return;
            }

            state.active = true;
            state.places = state.source.places();
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'grabbing';
            this.bar.requestUpdate();
            this.tick();
        }

        event.preventDefault();
        this.choose();
    }

    /** Marks the place nearest to the pointer. */
    choose() {
        const state = this.state;
        let best = null;
        let least = Infinity;

        for (const place of state.places) {
            const far = distance(state.x, state.y, place.rect);

            if (far < least) {
                least = far;
                best = place;
            }
        }

        if (best !== state.place) {
            state.place = best;
        }

        this.bar.requestUpdate();
    }

    /** Scrolls near an edge while the drag lasts and reads the places again. */
    tick() {
        const state = this.state;

        if (!state?.active) {
            return;
        }

        const scroller = state.source.scroller?.() ?? null;
        const box = scroller ? scroller.getBoundingClientRect() : { top: 0, bottom: innerHeight, left: 0, right: innerWidth };
        let step = 0;

        if (state.y < box.top + EDGE && state.y >= box.top - EDGE) {
            step = -Math.ceil((box.top + EDGE - state.y) / 4);
        } else if (state.y > box.bottom - EDGE && state.y <= box.bottom + EDGE) {
            step = Math.ceil((state.y - (box.bottom - EDGE)) / 4);
        }

        if (step !== 0) {
            const before = scroller ? scroller.scrollTop : scrollY;
            (scroller ?? window).scrollBy(0, step);

            if ((scroller ? scroller.scrollTop : scrollY) !== before) {
                state.places = state.source.places();
                this.choose();
            }
        }

        state.frame = requestAnimationFrame(() => this.tick());
    }

    end(event) {
        const state = this.state;

        if (!state || event.pointerId !== state.pointerId) {
            return;
        }

        const drop = state.active && state.place ? state.place.target : null;
        const source = state.source;
        this.cleanup();

        if (drop) {
            // The press ended as a drag: the click that follows must not count.
            const swallow = (click) => { click.stopPropagation(); click.preventDefault(); };
            addEventListener('click', swallow, { capture: true, once: true });
            setTimeout(() => removeEventListener('click', swallow, { capture: true }), 0);
            source.drop(drop);
        }
    }

    cancel() {
        this.cleanup();
    }

    cleanup() {
        const state = this.state;

        if (!state) {
            return;
        }

        cancelAnimationFrame(state.frame);
        removeEventListener('pointermove', this.onMove, { capture: true });
        removeEventListener('pointerup', this.onUp, { capture: true });
        removeEventListener('pointercancel', this.onCancel, { capture: true });
        removeEventListener('keydown', this.onKey, { capture: true });
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        this.state = null;
        this.bar.requestUpdate();
    }

    /** The marked place and a label at the pointer, while dragging. */
    view() {
        const state = this.state;

        if (!state?.active) {
            return nothing;
        }

        const place = state.place;
        const rect = place?.rect;
        let mark = nothing;

        if (rect && place.box) {
            mark = html`<div class="drop-box" style="top: ${rect.top}px; left: ${rect.left}px; width: ${rect.width}px; height: ${rect.height}px"></div>`;
        } else if (rect) {
            mark = html`<div class="drop-line ${place.horizontal ? 'horizontal' : 'vertical'}" style="top: ${rect.top}px; left: ${rect.left}px; width: ${rect.width}px; height: ${rect.height}px"></div>`;
        }

        return html`${mark}<div class="drag-label" style="top: ${state.y}px; left: ${state.x}px">${state.source.label}</div>`;
    }
}

/**
 * The rectangle of a line between two stacked elements: along the top
 * or bottom edge of a block, or along its start or end edge when the
 * blocks stand side by side.
 */
export function lineAt(rect, edge) {
    const size = 4;

    switch (edge) {
        case 'top':
            return { rect: { left: rect.left, top: rect.top - size / 2, width: rect.width, height: size, right: rect.right, bottom: rect.top + size / 2 }, horizontal: true };
        case 'bottom':
            return { rect: { left: rect.left, top: rect.bottom - size / 2, width: rect.width, height: size, right: rect.right, bottom: rect.bottom + size / 2 }, horizontal: true };
        case 'left':
            return { rect: { left: rect.left - size / 2, top: rect.top, width: size, height: rect.height, right: rect.left + size / 2, bottom: rect.bottom }, horizontal: false };
        default:
            return { rect: { left: rect.right - size / 2, top: rect.top, width: size, height: rect.height, right: rect.right + size / 2, bottom: rect.bottom }, horizontal: false };
    }
}

export const draggingStyles = css`
    .drop-line, .drop-box, .drag-label { position: fixed; z-index: 3; pointer-events: none; }

    .drop-line {
        border-radius: var(--fb-radius-sm);
        background: var(--fb-accent);
        box-shadow: 0 0 0 var(--fb-size-border) var(--fb-surface);
    }

    .drop-box {
        box-sizing: border-box;
        border: var(--fb-size-focus) dashed var(--fb-accent);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-accent-soft);
        opacity: 0.8;
    }

    .drag-label {
        max-inline-size: calc(var(--fb-space-16) * 3);
        padding: var(--fb-space-1) var(--fb-space-2);
        border-radius: var(--fb-radius-sm);
        background: var(--fb-text);
        color: var(--fb-surface);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        transform: translate(var(--fb-space-3), var(--fb-space-3));
        box-shadow: var(--fb-shadow-md);
    }

    :host([dir="rtl"]) .drag-label { transform: translate(calc(-100% - var(--fb-space-3)), var(--fb-space-3)); }
`;
