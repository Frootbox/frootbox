/*
 * SPDX-License-Identifier: MIT
 */

import { LitElement } from 'lit';

/** A step of the arrow keys, in shares of the image. */
const STEP = 0.01;

/** The smallest side of the frame, in shares of the image. */
const MIN = 0.02;

/**
 * <fb-crop>: chooses the part of an image shown at one place (decision
 * 0427). A frame lies on the image: dragging it moves it, its corners
 * change its size, dragging outside draws a new one. The arrow keys move
 * the focused frame, with Shift they change its size. With a ratio
 * (width through height in pixels) the frame keeps it. The part goes out
 * with the event fb-crop-change as shares from 0 to 1 of the image.
 *
 *     <fb-crop x="0" y="0" width="1" height="1" ratio="1.5" image-width="1200" image-height="800"
 *              label="Part of the image" position="{x} % from the left, …">
 *         <img src="…" alt="">
 *     </fb-crop>
 */
export class Crop extends LitElement {
    static properties = {
        x: { type: Number },
        y: { type: Number },
        width: { type: Number },
        height: { type: Number },
        ratio: { type: Number },
        imageWidth: { type: Number, attribute: 'image-width' },
        imageHeight: { type: Number, attribute: 'image-height' },
        label: {},
        position: {},
    };

    constructor() {
        super();
        this.x = 0;
        this.y = 0;
        this.width = 1;
        this.height = 1;
        this.ratio = null;
        this.imageWidth = 1;
        this.imageHeight = 1;
        this.label = 'Part of the image';
        this.position = '{x} % from the left, {y} % from the top, {width} % wide, {height} % high';
        this.frame = null;
        this.hole = null;
        this.drag = null;
        this.onPointerDown = this.onPointerDown.bind(this);
        this.onPointerMove = this.onPointerMove.bind(this);
        this.onPointerUp = this.onPointerUp.bind(this);
        this.onKeyDown = this.onKeyDown.bind(this);
    }

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();

        if (!this.frame) {
            // The dimmed rest in its own layer, so the handles are not cut at the edge.
            const shade = document.createElement('span');
            shade.className = 'fb-crop__shade';
            this.hole = document.createElement('span');
            this.hole.className = 'fb-crop__hole';
            shade.append(this.hole);
            this.append(shade);

            this.frame = document.createElement('button');
            this.frame.type = 'button';
            this.frame.className = 'fb-crop__frame';

            for (const corner of ['nw', 'ne', 'sw', 'se']) {
                const handle = document.createElement('span');
                handle.className = 'fb-crop__handle';
                handle.dataset.corner = corner;
                this.frame.append(handle);
            }

            this.append(this.frame);
        }

        this.addEventListener('pointerdown', this.onPointerDown);
        this.addEventListener('pointermove', this.onPointerMove);
        this.addEventListener('pointerup', this.onPointerUp);
        this.addEventListener('pointercancel', this.onPointerUp);
        this.frame.addEventListener('keydown', this.onKeyDown);
    }

    disconnectedCallback() {
        this.removeEventListener('pointerdown', this.onPointerDown);
        this.removeEventListener('pointermove', this.onPointerMove);
        this.removeEventListener('pointerup', this.onPointerUp);
        this.removeEventListener('pointercancel', this.onPointerUp);
        this.frame?.removeEventListener('keydown', this.onKeyDown);
        super.disconnectedCallback();
    }

    updated() {
        const percent = (share) => `${Math.round(share * 10000) / 100}%`;
        // The part is on the image, so left and top even in right-to-left text.
        const box = { left: percent(this.x), top: percent(this.y), width: percent(this.width), height: percent(this.height) };
        Object.assign(this.frame.style, box);
        Object.assign(this.hole.style, box);
        const text = this.position
            .replace('{x}', String(Math.round(this.x * 100)))
            .replace('{y}', String(Math.round(this.y * 100)))
            .replace('{width}', String(Math.round(this.width * 100)))
            .replace('{height}', String(Math.round(this.height * 100)));
        this.frame.setAttribute('aria-label', `${this.label}: ${text}`);
    }

    /** The ratio of the frame in shares of the image, null when it is free. */
    get shareRatio() {
        return this.ratio > 0 ? this.ratio * this.imageHeight / this.imageWidth : null;
    }

    /** Sets the part and tells the dialog. */
    set(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.dispatchEvent(new CustomEvent('fb-crop-change', { detail: { x, y, width, height }, bubbles: true }));
    }

    /** The pointer as shares of the image, kept inside it. */
    point(event) {
        const box = this.querySelector('img')?.getBoundingClientRect();

        if (!box || box.width === 0 || box.height === 0) {
            return null;
        }

        return {
            x: Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)),
            y: Math.min(1, Math.max(0, (event.clientY - box.top) / box.height)),
        };
    }

    onPointerDown(event) {
        const point = this.point(event);

        if (!point || event.button !== 0) {
            return;
        }

        const corner = event.target.closest?.('.fb-crop__handle')?.dataset.corner;
        const inFrame = event.target.closest?.('.fb-crop__frame');

        if (corner) {
            // The opposite corner stays where it is.
            const anchor = { x: corner.includes('w') ? this.x + this.width : this.x, y: corner.includes('n') ? this.y + this.height : this.y };
            this.drag = { kind: 'resize', anchor };
        } else if (inFrame) {
            this.drag = { kind: 'move', start: point, from: { x: this.x, y: this.y } };
        } else {
            this.drag = { kind: 'resize', anchor: point };
        }

        event.preventDefault();
        this.setPointerCapture(event.pointerId);
        this.frame.focus({ preventScroll: true });
    }

    onPointerMove(event) {
        const point = this.drag ? this.point(event) : null;

        if (!point) {
            return;
        }

        if (this.drag.kind === 'move') {
            const x = Math.min(1 - this.width, Math.max(0, this.drag.from.x + point.x - this.drag.start.x));
            const y = Math.min(1 - this.height, Math.max(0, this.drag.from.y + point.y - this.drag.start.y));
            this.set(x, y, this.width, this.height);

            return;
        }

        this.resize(this.drag.anchor, point);
    }

    onPointerUp(event) {
        if (this.drag) {
            this.drag = null;
            this.releasePointerCapture?.(event.pointerId);
        }
    }

    /** The frame between a corner that stays and the point, in the ratio if there is one. */
    resize(anchor, point) {
        const east = point.x >= anchor.x;
        const south = point.y >= anchor.y;
        const room = { width: east ? 1 - anchor.x : anchor.x, height: south ? 1 - anchor.y : anchor.y };
        let width = Math.min(room.width, Math.max(MIN, Math.abs(point.x - anchor.x)));
        let height = Math.min(room.height, Math.max(MIN, Math.abs(point.y - anchor.y)));
        const ratio = this.shareRatio;

        if (ratio) {
            ({ width, height } = fit(Math.max(width, height * ratio), ratio, room));
        }

        this.set(east ? anchor.x : anchor.x - width, south ? anchor.y : anchor.y - height, width, height);
    }

    onKeyDown(event) {
        const moves = { ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP] };
        const step = moves[event.key];

        if (!step) {
            return;
        }

        event.preventDefault();

        if (!event.shiftKey) {
            this.set(
                Math.min(1 - this.width, Math.max(0, this.x + step[0])),
                Math.min(1 - this.height, Math.max(0, this.y + step[1])),
                this.width,
                this.height,
            );

            return;
        }

        // Shift: the start corner stays, the frame grows or shrinks.
        const ratio = this.shareRatio;
        const room = { width: 1 - this.x, height: 1 - this.y };
        let width = Math.min(room.width, Math.max(MIN, this.width + step[0] + (ratio ? step[1] * ratio : 0)));
        let height = Math.min(room.height, Math.max(MIN, this.height + step[1]));

        if (ratio) {
            ({ width, height } = fit(width, ratio, room));
        }

        this.set(this.x, this.y, width, height);
    }
}

/** A frame of the ratio from a width, as large as the room allows and not below MIN. */
function fit(width, ratio, room) {
    let height = width / ratio;

    if (width > room.width) {
        width = room.width;
        height = width / ratio;
    }

    if (height > room.height) {
        height = room.height;
        width = height * ratio;
    }

    return { width: Math.max(Math.min(MIN, room.width), width), height: Math.max(Math.min(MIN, room.height), height) };
}

/**
 * The largest frame of a ratio (width through height in pixels) around a
 * point, as the core cuts around the focus point; the whole image
 * without a ratio.
 */
export function initialCrop(imageWidth, imageHeight, ratio, focus = { x: 0.5, y: 0.5 }) {
    if (!(ratio > 0)) {
        return { x: 0, y: 0, width: 1, height: 1 };
    }

    const shareRatio = ratio * imageHeight / imageWidth;
    const width = Math.min(1, shareRatio);
    const height = width / shareRatio;

    return {
        x: Math.min(1 - width, Math.max(0, focus.x - width / 2)),
        y: Math.min(1 - height, Math.max(0, focus.y - height / 2)),
        width,
        height,
    };
}

customElements.define('fb-crop', Crop);
