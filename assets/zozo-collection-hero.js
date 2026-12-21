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
    controls.innerHTML = `<span class="collection-hero-dots">${slides.map((_,i)=>`<button type="button" data-dot="${i}" aria-label="Go to slide ${i+1}"></button>`).join('')}</span>`;
    controls.hidden = false;
    const live = root.querySelector('[data-collection-announcer]');

    function show(index, announce = false) {
      current = (index + slides.length) % slides.length;
      const track=root.querySelector('[data-collection-track]'); if(track) track.style.transform=`translateX(-${current*100}%)`; slides.forEach((slide,i)=>slide.setAttribute('aria-hidden',i!==current)); controls.querySelectorAll('[data-dot]').forEach((d,i)=>d.classList.toggle('is-active',i===current));
      if (announce && live) live.textContent = `${slides[current].dataset.title}, ${current + 1} of ${slides.length}`;
    }

    function resetTimer() {
      clearInterval(timer);
      if (!requestedPlay || hovered || document.hidden) return;
      timer = setInterval(() => {
        if (!root.isConnected) return destroy(root);
        show(current + 1);
      }, 3000);
    }

    controls.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.dot!==undefined) show(Number(button.dataset.dot),true);
      resetTimer();
    }, options);
    root.addEventListener('focusin', event => {
      if (root.contains(event.relatedTarget)) return;
      requestedPlay = false;
      resetTimer();
    }, options);
    let startX=null; root.addEventListener('pointerdown',e=>startX=e.clientX,options); root.addEventListener('pointerup',e=>{if(startX===null)return; const dx=e.clientX-startX; startX=null; if(Math.abs(dx)>40){show(current+(dx<0?1:-1),true);resetTimer();}},options);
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
