/*
 * SPDX-License-Identifier: MIT
 */

const ITEMS = '.fb-dropdown__item:not([aria-disabled="true"])';
const EDGE = 8;

/**
 * <fb-dropdown>: a button with a short menu of further actions on the
 * native popover (ui.dropdown). The server renders it, the component
 * places the menu below the button, at its end, and adds the keys of a
 * menu:
 *
 *     <fb-dropdown class="fb-dropdown">
 *         <button class="fb-button …" popovertarget="pages-more" aria-haspopup="menu" aria-expanded="false">…</button>
 *         <div class="fb-dropdown__menu" id="pages-more" popover role="menu">
 *             <a class="fb-dropdown__item" role="menuitem" href="…" tabindex="-1">…</a>
 *         </div>
 *     </fb-dropdown>
 *
 * Opening focuses the first item; arrow keys, Home and End move between
 * the items, Escape and a click outside close the menu (the popover
 * does that), Tab closes it and goes on from the button. Choosing an
 * item closes it too. Scrolling that moves the button, or resizing,
 * closes it, so it never floats away from its button; scrolling elsewhere,
 * e.g. in a list that loads after the page, leaves it open.
 */
export class Dropdown extends HTMLElement {
    connectedCallback() {
        this.addEventListener('toggle', this.onToggle, true);
        this.addEventListener('keydown', this.onKeydown);
        this.addEventListener('click', this.onClick);

        // The popover works without this script: a click before it loaded opened the menu already.
        if (this.menu?.matches(':popover-open')) {
            this.onToggle({ target: this.menu, newState: 'open' });
        }
    }

    disconnectedCallback() {
        this.unwatch();
    }

    get button() {
        return this.querySelector('[popovertarget]');
    }

    get menu() {
        return this.querySelector('.fb-dropdown__menu');
    }

    onToggle = (event) => {
        const menu = this.menu;

        if (event.target !== menu) {
            return;
        }

        const open = event.newState === 'open';
        this.button?.setAttribute('aria-expanded', String(open));

        if (!open) {
            this.unwatch();

            return;
        }

        this.place(menu);
        menu.querySelector(ITEMS)?.focus({ preventScroll: true });
        this.watch();
    };

    onClick = (event) => {
        if (event.target instanceof Element && event.target.closest(ITEMS)) {
            // After the default action of the item: a dialog it opens stays.
            setTimeout(() => this.hide());
        }
    };

    onKeydown = (event) => {
        const menu = this.menu;

        if (!menu?.matches(':popover-open') || !menu.contains(event.target)) {
            return;
        }

        const items = [...menu.querySelectorAll(ITEMS)];
        const index = items.indexOf(document.activeElement);
        let next = null;

        switch (event.key) {
            case 'ArrowDown':
                next = items[(index + 1) % items.length];
                break;
            case 'ArrowUp':
                next = items[(index - 1 + items.length) % items.length];
                break;
            case 'Home':
                next = items[0];
                break;
            case 'End':
                next = items.at(-1);
                break;
            case 'Tab':
                this.hide();
                this.button?.focus();

                return;
            default:
                return;
        }

        event.preventDefault();
        next?.focus();
    };

    /** Below the button, its end at the button's end; above it where it would not fit. */
    place(menu) {
        const button = this.button;

        if (!button) {
            return;
        }

        const rect = button.getBoundingClientRect();
        const rtl = getComputedStyle(this).direction === 'rtl';
        const width = menu.offsetWidth;
        const height = menu.offsetHeight;
        let left = rtl ? rect.left : rect.right - width;
        let top = rect.bottom;

        left = Math.max(EDGE, Math.min(left, window.innerWidth - width - EDGE));

        if (top + height > window.innerHeight - EDGE && rect.top - height > EDGE) {
            top = rect.top - height - EDGE;
        }

        menu.style.top = `${top}px`;
        menu.style.left = `${left}px`;
        this.placedAt = { top: rect.top, left: rect.left };
    }

    hide() {
        const menu = this.menu;

        if (menu?.matches(':popover-open')) {
            menu.hidePopover();
        }
    }

    close = () => this.hide();

    /** Closes once the button moved away from where the menu was placed. */
    follow = () => {
        const rect = this.button?.getBoundingClientRect();

        if (!rect || !this.placedAt || Math.abs(rect.top - this.placedAt.top) > 1 || Math.abs(rect.left - this.placedAt.left) > 1) {
            this.hide();
        }
    };

    watch() {
        window.addEventListener('scroll', this.follow, { capture: true, passive: true });
        window.addEventListener('resize', this.close, { passive: true });
    }

    unwatch() {
        window.removeEventListener('scroll', this.follow, { capture: true });
        window.removeEventListener('resize', this.close);
    }
}

customElements.define('fb-dropdown', Dropdown);
