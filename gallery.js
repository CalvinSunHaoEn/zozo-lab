/* Shared, native touch gallery for accessories and Mr. Ghost. */
function productGallery(id, name, images, labels) {
  return `<div class="product-gallery detail-media" data-gallery-product="${id}">
    <div class="gallery-stage">
      <div class="gallery-track" role="region" aria-label="${name} photos. Swipe left or right to browse." tabindex="0">
        ${images.map((image, index) => `<div class="gallery-slide" role="group" aria-label="${labels[index]} · ${index + 1} of ${images.length}">${crop(image, name + ' — ' + labels[index], 'fit')}</div>`).join('')}
      </div>
      <span class="gallery-counter" aria-live="polite" aria-atomic="true">01 / ${String(images.length).padStart(2, '0')}</span>
    </div>
    <div class="gallery-thumbnails detail-thumbnails" role="group" aria-label="Choose product photo">
      ${images.map((image, index) => `<button type="button" data-photo-index="${index}" aria-label="${labels[index]}" aria-pressed="${index === 0}">${crop(image, '')}<span>${labels[index]}</span></button>`).join('')}
    </div>
  </div>`;
}

let productGalleryCleanup = () => {};
function stopProductGallery() {
  productGalleryCleanup();
  productGalleryCleanup = () => {};
}
function initProductGallery() {
  const gallery = document.querySelector('.product-gallery');
  if (!gallery) return;
  const track = gallery.querySelector('.gallery-track');
  const buttons = [...gallery.querySelectorAll('[data-photo-index]')];
  const counter = gallery.querySelector('.gallery-counter');
  const controller = new AbortController();
  let active = 0;
  let frame;

  function select(index) {
    active = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(buttons.length).padStart(2, '0')}`;
    const button = buttons[active], strip = button.parentElement;
    // Keep the chosen thumbnail visible without moving the document.
    const left = button.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (left + button.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = left + button.offsetWidth - strip.clientWidth;
    }
  }
  function go(index) {
    const next = Math.max(0, Math.min(index, buttons.length - 1));
    track.scrollTo({
      left: next * track.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }
  gallery.addEventListener('click', event => {
    const button = event.target.closest('[data-photo-index]');
    if (button) go(Number(button.dataset.photoIndex));
  }, { signal: controller.signal });
  track.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      select(Math.max(0, Math.min(Math.round(track.scrollLeft / track.clientWidth), buttons.length - 1)));
    });
  }, { passive: true, signal: controller.signal });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const directions = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: buttons.length - 1 };
    if (!(event.key in directions)) return;
    event.preventDefault();
    go(directions[event.key]);
  }, { signal: controller.signal });
  const resize = new ResizeObserver(() => track.scrollTo({ left: active * track.clientWidth, behavior: 'instant' }));
  resize.observe(track);
  productGalleryCleanup = () => {
    controller.abort();
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}
