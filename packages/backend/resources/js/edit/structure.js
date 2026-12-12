/*
 * SPDX-License-Identifier: MIT
 */

import { css, html, nothing } from 'lit';
import { icon } from './icons.js';
import { lineAt } from './dragging.js';

const BLOCK = '[data-fb-block]';
const ROW = '[role="treeitem"]';

/** The block an element lies in, null at the top of the page. */
function parentOf(element) {
    return element.parentElement?.closest(BLOCK) ?? null;
}

/** Elements in the order of the page. */
function byPosition(a, b) {
    return a === b ? 0 : (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
}

/**
 * The panel "Page structure" (decision 0410): the areas of the layout,
 * their blocks, the areas of those blocks and so on, read from the page
 * itself, with names from layout.list and block.list. A click on a block
 * goes to it on the page; the block under the pointer or focus is marked
 * here. Alt with the arrow keys moves a block, so every place a block
 * can go is reachable without a mouse, and Enter on an area opens the
 * dialog to insert a block there.
 */
export class StructurePanel {
    constructor(bar) {
        this.bar = bar;
        this.state = null;
    }

    get labels() {
        return this.bar.labels;
    }

    get arranging() {
        return this.bar.arranging ?? null;
    }

    /**
     * Opens the panel. focus: 'title' for its heading, the id of a block
     * for its row, null to leave the focus where it is (after a swap).
     */
    async show(focus = 'title') {
        if (!this.arranging || !this.bar.config?.page) {
            return;
        }

        this.bar.design?.hide();
        this.bar.pagePanel?.hide();
        this.bar.navigationPanel?.hide();
        this.bar.comments?.hide();
        this.bar.outline?.hide();
        this.bar.elements?.hide();
        this.arranging.panel && this.arranging.closePanel();
        this.state = { loading: true, status: '' };
        this.bar.requestUpdate();
        await this.arranging.describe();

        if (!this.state) {
            return;
        }

        this.state = { ...this.state, loading: false };
        this.bar.requestUpdate();
        await this.bar.updateComplete;

        if (focus === 'title') {
            this.bar.renderRoot.querySelector('#fb-structure-title')?.focus();
        } else if (focus) {
            this.rowOf(focus)?.focus();
        }
    }

    hide() {
        this.state = null;
        this.bar.requestUpdate();
    }

    async close() {
        this.hide();
        await this.bar.updateComplete;
        this.bar.renderRoot.querySelector('[data-fb-more]')?.focus();
    }

    rowOf(id) {
        return this.bar.renderRoot.querySelector(`.structure-tree ${ROW}[data-id="${CSS.escape(id)}"]`);
    }

    rows() {
        return [...this.bar.renderRoot.querySelectorAll(`.structure-tree ${ROW}`)];
    }

    /** The areas of the layout with their blocks, as the page shows them. */
    tree() {
        const layout = this.arranging?.layouts?.find((item) => item.name === this.bar.config.page?.layout) ?? null;

        return this.areasOf(null, layout);
    }

    /**
     * The areas of a block (null: of the layout): those its definition
     * names first, then any the page shows besides. An empty area is on
     * the page as <fb-area>.
     */
    areasOf(parent, summary) {
        const scope = parent ?? document;
        const blocks = [...scope.querySelectorAll(BLOCK)].filter((block) => parentOf(block) === parent);
        const empties = [...scope.querySelectorAll('fb-area[data-fb-area]')].filter((area) => parentOf(area) === parent);
        const names = [];
        const add = (name) => {
            if (name && !names.includes(name)) {
                names.push(name);
            }
        };

        for (const area of summary?.areas ?? []) {
            add(area.name);
        }

        for (const element of [...blocks, ...empties].sort(byPosition)) {
            add(element.dataset.fbArea);
        }

        return names.map((name) => {
            const info = summary?.areas?.find((area) => area.name === name) ?? null;
            const label = info?.label || empties.find((empty) => empty.dataset.fbArea === name)?.dataset.fbLabel || name;

            return {
                name,
                label,
                allow: info?.allow ?? null,
                max: info?.max ?? null,
                parent,
                parentName: parent?.dataset.fbName ?? null,
                blocks: blocks.filter((block) => block.dataset.fbArea === name).map((block) => this.nodeOf(block)),
            };
        });
    }

    nodeOf(block) {
        const summary = this.arranging?.blocks?.find((item) => item.name === block.dataset.fbName) ?? null;

        return {
            element: block,
            id: block.dataset.fbBlock,
            title: block.dataset.fbTitle ?? '',
            name: block.dataset.fbName ?? '',
            widget: summary?.widget === true,
            fixed: block.hasAttribute('data-fb-fixed'),
            missing: block.hasAttribute('data-fb-missing'),
            hidden: block.hasAttribute('data-fb-hidden'),
            areas: this.areasOf(block, summary),
        };
    }

    /** Every block of the tree with the area it lies in and its place there. */
    places(areas, found = []) {
        for (const area of areas) {
            area.blocks.forEach((node, index) => {
                found.push({ node, area, index });
                this.places(node.areas, found);
            });
        }

        return found;
    }

    /** Whether a block may go into an area, as far as the page knows; the core checks again. */
    fits(node, area) {
        const count = area.blocks.filter((other) => other.id !== node.id).length;

        if (node.missing || (area.max !== null && count >= area.max)) {
            return false;
        }

        return area.allow ? area.allow.includes(node.name) : !node.widget;
    }

    /** Goes to the block on the page; the panel stays open. */
    jump(node) {
        const element = node.element;

        if (!element?.isConnected) {
            return;
        }

        element.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        element.focus({ preventScroll: true });
        this.arranging?.select(element);
    }

    /** The dialog to insert a block at the end of an area. */
    insert(area) {
        this.arranging?.openPicker({
            parent: area.parent?.dataset.fbBlock ?? null,
            parentName: area.parentName,
            area: area.name,
            after: area.blocks.at(-1)?.id ?? null,
        });
    }

    /**
     * Moves a block; the page is swapped and the panel opens again on the
     * new bar with the focus on the row of the block and a note where it is.
     */
    async move(node, target) {
        const arranging = this.arranging;
        const next = await arranging.change('page.move-block', {
            block: node.id,
            parent: target.parent?.dataset.fbBlock ?? null,
            area: target.area,
            after: target.after,
        }, () => null);

        const panel = next && next !== true ? next.structure : null;

        if (!panel?.state) {
            return;
        }

        const place = panel.places(panel.tree()).find((item) => item.node.id === node.id);

        if (place) {
            panel.state = { ...panel.state, status: panel.labels.structureMoved
                .replace('{block}', place.node.title)
                .replace('{area}', place.area.label)
                .replace('{position}', String(place.index + 1))
                .replace('{count}', String(place.area.blocks.length)) };
            next.requestUpdate();
        }

        await next.updateComplete;
        panel.rowOf(node.id)?.focus();
    }

    areaRowOf(area) {
        return this.bar.renderRoot.querySelector(`.structure-tree ${ROW}[data-area="${CSS.escape(area.name)}"][data-parent="${CSS.escape(area.parent?.dataset.fbBlock ?? '')}"]`);
    }

    /**
     * The places a block can go in the tree (decision 0410): the edges
     * between the rows of each area that takes it and the row of each
     * empty one, as rectangles in the viewport, within the panel.
     */
    treePlaces(node) {
        const places = [];
        const body = this.bar.renderRoot.querySelector('.structure-body')?.getBoundingClientRect();
        const inside = (rect) => body && rect.bottom > body.top && rect.top < body.bottom;
        const visit = (areas) => {
            for (const area of areas) {
                const own = area.parent === node.element || node.element.contains(area.parent);

                if (!own && this.fits(node, area)) {
                    const target = (after) => ({ parent: area.parent, area: area.name, after });
                    const rows = area.blocks.map((child) => ({ child, rect: this.rowOf(child.id)?.getBoundingClientRect() })).filter(({ rect }) => rect && inside(rect));

                    if (area.blocks.length === 0) {
                        const rect = this.areaRowOf(area)?.getBoundingClientRect();

                        if (rect && inside(rect)) {
                            places.push({ box: true, rect, horizontal: true, target: target(null) });
                        }
                    } else {
                        const at = area.blocks.indexOf(node);

                        if (at !== 0 && rows[0]?.child === area.blocks[0]) {
                            places.push({ ...lineAt(rows[0].rect, 'top'), target: target(null) });
                        }

                        for (const { child, rect } of rows) {
                            const index = area.blocks.indexOf(child);

                            if (child === node || index === at - 1) {
                                continue;
                            }

                            // Below the last row of the child's own subtree, so the line sits where the next block starts.
                            const last = [...(this.rowOf(child.id)?.closest('li')?.querySelectorAll(ROW) ?? [])].at(-1);
                            const bottom = last?.getBoundingClientRect() ?? rect;
                            places.push({ ...lineAt({ left: rect.left, right: rect.right, width: rect.width, top: bottom.top, bottom: bottom.bottom, height: bottom.height }, 'bottom'), target: target(child.id) });
                        }
                    }
                }

                for (const child of area.blocks) {
                    if (child !== node) {
                        visit(child.areas);
                    }
                }
            }
        };

        visit(this.tree());

        return places;
    }

    /** A row pressed: dragging it moves the block, in the tree and on the page alike. */
    startDrag(event, node) {
        if (node.fixed || this.arranging?.busy) {
            return;
        }

        this.bar.drag?.start(event, {
            label: node.title,
            places: () => this.treePlaces(node),
            drop: (target) => this.move(node, target),
            scroller: () => this.bar.renderRoot.querySelector('.structure-body'),
        });
    }

    /** Where Alt with an arrow key takes a block, null if nowhere. */
    moveTarget(key, place) {
        const { node, area, index } = place;
        const others = area.blocks.filter((other) => other.id !== node.id);
        const within = (position) => ({ parent: area.parent, area: area.name, after: position > 0 ? others[position - 1].id : null });

        if (key === 'ArrowUp') {
            return index > 0 ? within(index - 1) : null;
        }

        if (key === 'ArrowDown') {
            return index < area.blocks.length - 1 ? within(index + 1) : null;
        }

        if (key === 'ArrowRight') {
            const above = area.blocks[index - 1];
            const into = above?.areas.find((candidate) => this.fits(node, candidate));

            return into ? { parent: above.element, area: into.name, after: into.blocks.at(-1)?.id ?? null } : null;
        }

        if (key === 'ArrowLeft' && area.parent) {
            const outer = this.places(this.tree()).find((item) => item.node.element === area.parent);

            return outer && this.fits(node, outer.area) ? { parent: outer.area.parent, area: outer.area.name, after: outer.node.id } : null;
        }

        return null;
    }

    /** Right and left swapped where the bar runs from right to left. */
    inlineKey(key) {
        if (this.bar.dir !== 'rtl') {
            return key;
        }

        return { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[key] ?? key;
    }

    key(event) {
        const row = event.target instanceof Element ? event.target.closest(ROW) : null;

        if (!row) {
            return;
        }

        const rows = this.rows();
        const index = rows.indexOf(row);
        const key = this.inlineKey(event.key);

        if (event.altKey) {
            if (!row.dataset.id || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key) || this.arranging?.busy) {
                return;
            }

            event.preventDefault();
            const place = this.places(this.tree()).find((item) => item.node.id === row.dataset.id);

            if (!place || place.node.fixed) {
                return;
            }

            const target = this.moveTarget(key, place);

            if (target) {
                this.move(place.node, target);
            }

            return;
        }

        let target = null;

        if (key === 'ArrowDown') {
            target = rows[index + 1];
        } else if (key === 'ArrowUp') {
            target = rows[index - 1];
        } else if (event.key === 'Home') {
            target = rows[0];
        } else if (event.key === 'End') {
            target = rows.at(-1);
        } else if (key === 'ArrowRight') {
            // Into the first row below this one.
            target = row.closest('li')?.querySelector(`ul ${ROW}`) ?? null;
        } else if (key === 'ArrowLeft') {
            target = row.closest('li')?.parentElement?.closest('li')?.querySelector(ROW) ?? null;
        }

        if (target) {
            event.preventDefault();
            target.focus();
        }
    }

    view() {
        const state = this.state;

        if (!state) {
            return nothing;
        }

        const labels = this.labels;
        const areas = state.loading ? [] : this.tree();
        const current = this.arranging?.block?.dataset.fbBlock ?? null;
        const ids = this.places(areas).map((place) => place.node.id);
        // One row takes the focus from the Tab key: the marked block, else the first row.
        const focusable = ids.includes(current) ? current : null;
        const empty = !state.loading && ids.length === 0;

        return html`<section class="panel structure-panel" role="region" aria-labelledby="fb-structure-title"
            @keydown=${(event) => { if (event.key === 'Escape') { event.preventDefault(); this.close(); } }}>
            <header>
                <h2 id="fb-structure-title" tabindex="-1">${labels.structure}</h2>
                <button type="button" aria-label=${labels.close} title=${labels.close} @click=${() => this.close()}>${icon('close')}</button>
            </header>
            <div class="structure-body" aria-busy=${state.loading ? 'true' : 'false'}>
                <p class="hint">${labels.structureHint}</p>
                <p class="hint structure-status" role="status">${state.status}</p>
                ${state.loading ? html`<p class="hint">${labels.loading}</p>` : nothing}
                ${empty ? html`<p class="hint">${labels.structureEmpty}</p>` : nothing}
                ${areas.length > 0 ? html`<ul class="structure-tree" role="tree" aria-label=${labels.structure} @keydown=${(event) => this.key(event)}>
                    ${areas.map((area, index) => this.areaView(area, 1, current, focusable ?? (index === 0 ? 'first' : null)))}
                </ul>` : nothing}
            </div>
        </section>`;
    }

    /** An area as a row that inserts a block, with its blocks below. */
    areaView(area, level, current, focusable) {
        const labels = this.labels;

        return html`<li role="none">
            <button type="button" class="row area" role="treeitem" aria-level=${level} aria-expanded="true"
                tabindex=${focusable === 'first' ? '0' : '-1'} style="--depth: ${level - 1}" data-area=${area.name} data-parent=${area.parent?.dataset.fbBlock ?? ''}
                aria-label=${labels.structureArea.replace('{area}', area.label)} title=${labels.structureInsert.replace('{area}', area.label)}
                @click=${() => this.insert(area)}>
                <span class="row-label">${area.label}</span>${icon('plus')}
            </button>
            ${area.blocks.length > 0 ? html`<ul role="group">
                ${area.blocks.map((node) => this.blockView(node, level + 1, current, focusable))}
            </ul>` : nothing}
        </li>`;
    }

    blockView(node, level, current, focusable) {
        const marked = node.id === current;

        return html`<li role="none">
            <button type="button" class="row block ${marked ? 'current' : ''} ${node.missing ? 'missing' : ''} ${node.hidden ? 'hidden-block' : ''}" role="treeitem" aria-level=${level}
                aria-expanded=${node.areas.length > 0 ? 'true' : nothing} aria-current=${marked ? 'true' : nothing}
                tabindex=${focusable === node.id ? '0' : '-1'} data-id=${node.id} style="--depth: ${level - 1}"
                @pointerdown=${(event) => this.startDrag(event, node)} @click=${() => this.jump(node)}>
                ${icon(node.areas.length > 0 ? 'columns' : 'block')}<span class="row-label">${node.title}</span>
                ${node.hidden ? html`<span class="row-note">${this.bar.labels.hiddenBlock}</span>` : nothing}
            </button>
            ${node.areas.length > 0 ? html`<ul role="group">
                ${node.areas.map((area) => this.areaView(area, level + 1, current, focusable))}
            </ul>` : nothing}
        </li>`;
    }
}

export const structureStyles = css`
    .panel.structure-panel .structure-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-3);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .structure-status:empty { display: none; }

    .structure-tree, .structure-tree ul { margin: 0; padding: 0; list-style: none; }

    .structure-tree { display: grid; gap: var(--fb-space-0); }

    .structure-tree .row {
        display: flex;
        gap: var(--fb-space-2);
        align-items: center;
        inline-size: 100%;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-1) var(--fb-space-2);
        padding-inline-start: calc(var(--fb-space-2) + var(--depth) * var(--fb-space-4));
        border: 0;
        border-radius: var(--fb-radius-sm);
        background: none;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    .structure-tree .row svg { flex: none; inline-size: var(--fb-space-4); block-size: var(--fb-space-4); color: var(--fb-text-muted); }

    .structure-tree .row-label { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }

    .structure-tree .row.area {
        color: var(--fb-text-muted);
        font-size: var(--fb-text-xs);
        font-weight: var(--fb-weight-semibold);
        letter-spacing: var(--fb-tracking-caps);
        text-transform: uppercase;
    }

    .structure-tree .row.area svg { opacity: 0; }

    .structure-tree .row.area:is(:hover, :focus-visible) svg { opacity: 1; }

    .structure-tree .row.block { font-weight: var(--fb-weight-semibold); cursor: grab; }

    .structure-tree .row.missing { color: var(--fb-danger-text); }

    .structure-tree .row.hidden-block .row-label { opacity: 0.55; }

    .structure-tree .row-note { flex: none; color: var(--fb-text-muted); font-size: var(--fb-text-xs); font-weight: var(--fb-weight-regular); }

    .structure-tree .row:hover { background: var(--fb-surface-2); }

    .structure-tree .row.current { background: var(--fb-accent-soft); color: var(--fb-text); }

    .structure-tree .row.current svg { color: var(--fb-accent); }

    .structure-tree .row:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: calc(-1 * var(--fb-size-focus)); }
`;
