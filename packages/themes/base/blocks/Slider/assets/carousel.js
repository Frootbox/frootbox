/*
 * <base-carousel>: buttons for a row that scrolls with scroll-snap
 * (decision 0167). Only behaviour, no look: it finds the row by
 * [data-carousel-track], shows [data-carousel-controls] if there is one
 * and moves by one width per click of [data-carousel-previous] or
 * [data-carousel-next].
 * Without this script the row can still be swiped and scrolled. It never
 * moves on by itself (WCAG 2.2.2). A [data-carousel-dots] element gets
 * one button per slide, the current one marked with aria-current; its
 * data-label names a slide, {number} stands for its number.
 * With data-fade the slides lie on top of each other and fade into one
 * another: the script marks the current slide with data-current, makes
 * the others inert and turns a swipe or an arrow key into a step. The
 * look of the fade is in the CSS of the block.
 */
class BaseCarousel extends HTMLElement {
  connectedCallback() {
    this.track = this.querySelector('[data-carousel-track]');
    const controls = this.querySelector('[data-carousel-controls]');

    if (!this.track || this.dataset.ready) {
      return;
    }

    this.dataset.ready = '';
    this.fade = this.hasAttribute('data-fade');
    this.current = 0;
    this.previous = this.querySelector('[data-carousel-previous]');
    this.next = this.querySelector('[data-carousel-next]');
    this.previous?.addEventListener('click', () => this.move(-1));
    this.next?.addEventListener('click', () => this.move(1));
    if (this.fade) {
      this.listenForSteps();
    } else {
      this.track.addEventListener('scroll', () => this.queue(), { passive: true });
    }
    new ResizeObserver(() => this.queue()).observe(this.track);
    if (controls) controls.hidden = false;
    this.dots = this.buildDots();
    this.update();
  }

  buildDots() {
    const container = this.querySelector('[data-carousel-dots]');

    if (!container) {
      return [];
    }

    const label = container.dataset.label || '{number}';
    const dots = [...this.track.children].map((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', label.replace('{number}', String(index + 1)));
      dot.addEventListener('click', () => {
        if (this.fade) {
          this.show(index);

          return;
        }

        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        slide.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest', inline: 'start' });
      });
      container.append(dot);

      return dot;
    });
    container.hidden = false;

    return dots;
  }

  move(step) {
    if (this.fade) {
      this.show(this.current + step);

      return;
    }

    // scrollLeft runs negative from right to left.
    const direction = getComputedStyle(this.track).direction === 'rtl' ? -1 : 1;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.track.scrollBy({ left: step * direction * this.track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  }

  show(index) {
    const target = Math.max(0, Math.min(index, this.track.children.length - 1));
    const images = [...this.track.children[target].querySelectorAll('img')];

    this.current = target;
    this.update();
    // A hidden slide has not loaded its lazy image yet: it fades in once the image is there.
    images.forEach((image) => (image.loading = 'eager'));
    Promise.all(images.map((image) => image.complete || new Promise((done) => {
      image.addEventListener('load', done, { once: true });
      image.addEventListener('error', done, { once: true });
      setTimeout(done, 2000);
    }))).then(() => {
      if (this.current === target) this.reveal();
    });
  }

  // The current slide over the others, its neighbours loaded ahead.
  reveal() {
    [...this.track.children].forEach((slide, index) => {
      slide.toggleAttribute('data-current', index === this.current);
      slide.inert = index !== this.current;

      if (Math.abs(index - this.current) === 1) {
        slide.querySelectorAll('img').forEach((image) => (image.loading = 'eager'));
      }
    });
  }

  // Arrow keys and a swipe step through the slides; the row no longer scrolls when they fade.
  listenForSteps() {
    const forward = () => (getComputedStyle(this.track).direction === 'rtl' ? -1 : 1);
    let start = null;

    this.track.addEventListener('keydown', (event) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];

      if (step) {
        event.preventDefault();
        this.move(step * forward());
      }
    });
    this.track.addEventListener('pointerdown', (event) => {
      start = event.clientX;
    });
    this.track.addEventListener('pointerup', (event) => {
      const distance = start === null ? 0 : event.clientX - start;
      start = null;

      if (Math.abs(distance) > 40) {
        this.move(distance < 0 ? forward() : -forward());
      }
    });
    this.track.addEventListener('pointercancel', () => {
      start = null;
    });
  }

  queue() {
    if (!this.waiting) {
      this.waiting = true;
      requestAnimationFrame(() => {
        this.waiting = false;
        this.update();
      });
    }
  }

  update() {
    if (this.fade) {
      const last = this.track.children.length - 1;

      if (!this.track.querySelector(':scope > [data-current]')) this.reveal();
      if (this.previous) this.previous.disabled = this.current <= 0;
      if (this.next) this.next.disabled = this.current >= last;
      this.dots.forEach((dot, index) => dot.toggleAttribute('aria-current', index === this.current));

      return;
    }

    const position = Math.abs(this.track.scrollLeft);
    const end = this.track.scrollWidth - this.track.clientWidth;

    if (this.previous) this.previous.disabled = position <= 1;
    if (this.next) this.next.disabled = position >= end - 1;

    const current = this.track.clientWidth ? Math.round(position / this.track.clientWidth) : 0;
    this.dots.forEach((dot, index) => dot.toggleAttribute('aria-current', index === current));
  }
}

if (!customElements.get('base-carousel')) {
  customElements.define('base-carousel', BaseCarousel);
}
