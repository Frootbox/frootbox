/*
 * SPDX-License-Identifier: MIT
 */

import { css, html, nothing } from 'lit';
import { preview } from './arranging.js';
import { icon } from './icons.js';

const BLOCK = '[data-fb-block]';

/**
 * The panel "Blocks" (decision 0410): every block that fits somewhere on
 * this page, in the groups of the picker with search and previews, in a
 * narrow column at the side. A card is dragged onto the page to one of
 * the places the block can go; Enter or a click inserts it below the
 * chosen block, else at the end of the first area that takes it, so the
 * keyboard reaches the same result. The dialog "Insert a block" stays
 * the equal way with its place given first.
 */
export class ElementsPanel {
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
     * focus: 'title', null to leave the focus where it is (after a swap).
     * kept: the search and group of the panel before the swap, so they stay.
     */
    async show(focus = 'title', kept = null) {
        if (!this.arranging || !this.bar.config?.page) {
            return;
        }

        this.bar.design?.hide();
        this.bar.pagePanel?.hide();
        this.bar.navigationPanel?.hide();
        this.bar.comments?.hide();
        this.bar.outline?.hide();
        this.bar.structure?.hide();
        this.arranging.panel && this.arranging.closePanel();
        this.state = { loading: true, query: '', group: null, choices: [], groups: [], message: '' };
        this.bar.requestUpdate();
        await this.arranging.describe();

        if (!this.state) {
            return;
        }

        const areas = this.arranging.areasOnPage();
        // Blocks the theme hides stay on pages, but are not offered (decision 0162).
        const choices = (this.arranging.blocks ?? []).filter((block) => block.offered !== false
            && areas.some((area) => this.arranging.fitsArea({ name: block.name, widget: block.widget, element: null }, area)));
        const groups = this.arranging.groupsOf(choices);
        const group = groups.some((item) => item.name === kept?.group) ? kept.group : (groups.find((item) => item.name === '#site' || !item.lead)?.name ?? null);
        this.state = { ...this.state, loading: false, choices, groups, group, query: kept?.query ?? '' };
        this.bar.requestUpdate();
        await this.bar.updateComplete;

        if (focus === 'title') {
            this.bar.renderRoot.querySelector('#fb-elements-title')?.focus();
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

    moving(block) {
        return { name: block.name, widget: block.widget === true, element: null };
    }

    /** A card pressed: dragging it takes the block to a place on the page. */
    startDrag(event, block) {
        this.bar.drag?.start(event, {
            label: block.title,
            places: () => this.arranging.dropPlaces(this.moving(block)),
            drop: (target) => this.insert(block, target),
        });
    }

    /**
     * Enter or a click: below the chosen block if the block fits there,
     * else at the end of the first area of the page that takes it.
     */
    insertByClick(block) {
        const arranging = this.arranging;
        const chosen = arranging.block;
        const areas = arranging.areasOnPage();
        const moving = this.moving(block);
        let area = null;

        if (chosen?.isConnected) {
            const parent = chosen.parentElement?.closest(BLOCK) ?? null;
            const own = areas.find((item) => item.parent === parent && item.area === chosen.dataset.fbArea);
            area = own && arranging.fitsArea(moving, own) ? own : null;

            if (area) {
                return this.insert(block, { parent: parent?.dataset.fbBlock ?? null, area: area.area, after: chosen.dataset.fbBlock });
            }
        }

        area = areas.find((item) => arranging.fitsArea(moving, item)) ?? null;

        if (!area) {
            this.state = { ...this.state, message: this.labels.elementsNowhere };
            this.bar.requestUpdate();

            return null;
        }

        return this.insert(block, { parent: area.parent?.dataset.fbBlock ?? null, area: area.area, after: area.blocks.at(-1)?.dataset.fbBlock ?? null });
    }

    insert(block, target) {
        return this.arranging.change('page.add-block', { name: block.name, parent: target.parent, area: target.area, after: target.after }, (data) => data.block);
    }

    pickGroup(name) {
        this.state = { ...this.state, group: name, query: '' };
        this.bar.requestUpdate();
    }

    view() {
        const state = this.state;

        if (!state) {
            return nothing;
        }

        const labels = this.labels;
        const needle = state.query.trim().toLowerCase();
        const groups = state.groups;
        const groupTitle = (block) => groups.find((group) => !group.lead && group.blocks.includes(block))?.title ?? '';
        const matches = (block) => [block.title, block.description, ...(block.keywords ?? []), groupTitle(block)].some((text) => text.toLowerCase().includes(needle));
        let choices = state.choices;

        if (needle !== '') {
            choices = choices.filter(matches);
        } else if (groups.length > 0) {
            choices = groups.find((group) => group.name === state.group)?.blocks ?? [];
        }

        const shownGroup = needle === '' ? groups.find((group) => group.name === state.group) : null;
        const busy = this.arranging?.busy === true;

        return html`<section class="panel elements-panel" role="region" aria-labelledby="fb-elements-title"
            @keydown=${(event) => { if (event.key === 'Escape') { event.preventDefault(); this.close(); } }}>
            <header>
                <h2 id="fb-elements-title" tabindex="-1">${labels.elements}</h2>
                <button type="button" aria-label=${labels.close} title=${labels.close} @click=${() => this.close()}>${icon('close')}</button>
            </header>
            <div class="elements-body" aria-busy=${state.loading ? 'true' : 'false'}>
                <p class="hint">${labels.elementsHint}</p>
                <p class="hint elements-message" role="status">${state.message}</p>
                ${state.loading ? html`<p class="hint">${labels.loading}</p>` : nothing}
                ${!state.loading && state.choices.length === 0 ? html`<p class="hint">${labels.elementsNone}</p>` : nothing}
                ${state.choices.length > 0 ? html`
                    <label class="elements-search">${labels.search}
                        <input type="search" .value=${state.query} autocomplete="off"
                            @input=${(event) => { this.state = { ...this.state, query: event.target.value }; this.bar.requestUpdate(); }}></label>
                    ${groups.length > 0 ? html`<ul class="elements-groups" aria-label=${labels.blockGroups}>
                        ${groups.map((group) => html`<li class=${group.lead ? 'lead' : nothing}><button type="button" aria-pressed=${String(group === shownGroup)} @click=${() => this.pickGroup(group.name)}>
                            <span>${group.title}</span><span class="count">${group.blocks.length}</span></button></li>`)}
                    </ul>` : nothing}
                    <ul class="picker-cards elements-cards" aria-label=${shownGroup?.title ?? labels.elements}>
                        ${choices.map((block) => html`<li><button type="button" ?disabled=${busy} title=${block.description || block.title}
                            @pointerdown=${(event) => this.startDrag(event, block)} @click=${() => this.insertByClick(block)}>
                            ${preview(block.preview, block.group)}
                            <span>${block.title}</span></button></li>`)}
                        ${choices.length === 0 ? html`<li class="hint">${labels.noBlocks}</li>` : nothing}
                    </ul>` : nothing}
            </div>
        </section>`;
    }
}

export const elementsStyles = css`
    .panel.elements-panel .elements-body {
        display: grid;
        align-content: start;
        gap: var(--fb-space-3);
        padding: var(--fb-space-5);
        overflow-y: auto;
    }

    .elements-message:empty { display: none; }

    .elements-search { display: grid; gap: var(--fb-space-1); font-weight: var(--fb-weight-semibold); }

    .elements-search input {
        inline-size: 100%;
        min-block-size: var(--fb-size-control);
        padding: var(--fb-space-1) var(--fb-space-3);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-md);
        background: var(--fb-surface);
        color: inherit;
        font: inherit;
    }

    .elements-search input:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

    .elements-groups {
        display: flex;
        flex-wrap: wrap;
        gap: var(--fb-space-1);
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .elements-groups button {
        display: flex;
        gap: var(--fb-space-1);
        align-items: baseline;
        min-block-size: var(--fb-size-control-sm);
        padding: var(--fb-space-0) var(--fb-space-2);
        border: var(--fb-size-border) solid var(--fb-border);
        border-radius: var(--fb-radius-full, 999px);
        background: none;
        color: inherit;
        font: inherit;
        font-size: var(--fb-text-xs);
        cursor: pointer;
    }

    .elements-groups button[aria-pressed="true"] { border-color: var(--fb-accent); background: var(--fb-accent-soft); }

    .elements-groups button:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }

    .elements-groups .count { color: var(--fb-text-muted); }

    .elements-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }

    .elements-cards button { cursor: grab; touch-action: none; font-size: var(--fb-text-sm); }

    .elements-cards button:focus-visible { outline: var(--fb-size-focus) solid var(--fb-focus); outline-offset: var(--fb-size-focus-offset); }
`;
