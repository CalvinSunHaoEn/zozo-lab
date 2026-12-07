(() => {
  const instances = new WeakMap();
  // Chevron paths: Lucide, ISC license. https://lucide.dev/license
  const chevron = direction => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${direction === 'previous' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}"/></svg>`;

  function mount(root) {
    if (!root || instances.has(root)) return;
    const slides = [...root.querySelectorAll('[data-collection-slide]')];
    const controls = root.querySelector('[data-collection-controls]');
    if (!controls || slides.length < 2) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let requestedPlay = !reduced.matches;
    let hovered = false;
    let timer;
    controls.innerHTML = `<button type="button" data-move="-1" aria-label="Previous collection">${chevron('previous')}</button><span class="collection-hero-count" data-count></span><button type="button" data-move="1" aria-label="Next collection">${chevron('next')}</button><button type="button" data-play></button>`;
    controls.hidden = false;
    const count = controls.querySelector('[data-count]');
    const play = controls.querySelector('[data-play]');
    const live = root.querySelector('[data-collection-announcer]');

    function show(index, announce = false) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      count.textContent = `${current + 1} / ${slides.length}`;
      if (announce && live) live.textContent = `${slides[current].dataset.title}, ${current + 1} of ${slides.length}`;
    }

    function resetTimer() {
      clearInterval(timer);
      play.textContent = requestedPlay ? 'Pause' : 'Play';
      play.setAttribute('aria-label', requestedPlay ? 'Pause slideshow' : 'Play slideshow');
      if (!requestedPlay || hovered || document.hidden) return;
      timer = setInterval(() => {
        if (!root.isConnected) return destroy(root);
        show(current + 1);
      }, 7000);
    }

    controls.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button === play) requestedPlay = !requestedPlay;
      else { requestedPlay = false; show(current + Number(button.dataset.move), true); }
      resetTimer();
    }, options);
    root.addEventListener('focusin', event => {
      if (root.contains(event.relatedTarget)) return;
      requestedPlay = false;
      resetTimer();
    }, options);
    root.addEventListener('mouseenter', () => { hovered = true; resetTimer(); }, options);
    root.addEventListener('mouseleave', () => { hovered = false; resetTimer(); }, options);
    document.addEventListener('visibilitychange', resetTimer, options);
    reduced.addEventListener('change', () => {
      if (reduced.matches) { requestedPlay = false; resetTimer(); }
    }, options);
    root.addEventListener('shopify:block:select', event => {
      const index = slides.indexOf(event.target.closest('[data-collection-slide]'));
      if (index >= 0) { requestedPlay = false; show(index); resetTimer(); }
    }, options);
    instances.set(root, () => { clearInterval(timer); controller.abort(); });
    show(0);
    resetTimer();
  }

  function destroy(root) {
    if (!root) return;
    instances.get(root)?.();
    instances.delete(root);
  }

  window.ZozoCollectionHero = { mount, destroy };
  document.querySelectorAll('[data-collection-hero]').forEach(mount);
  document.addEventListener('shopify:section:load', event => event.target.querySelectorAll('[data-collection-hero]').forEach(mount));
  document.addEventListener('shopify:section:unload', event => event.target.querySelectorAll('[data-collection-hero]').forEach(destroy));
})();
