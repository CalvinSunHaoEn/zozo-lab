/* Add new, approved campaign artwork to this list to enable the carousel. */
const brandCollectionSlides = [
  {
    title: 'Petal Drift',
    image: 'assets/petal-drift-collection.webp',
    alt: 'Petal Drift floral phone case, AirPods case and AirPods Max covers displayed in a blue studio',
    wordmark: 'assets/petal-drift-wordmark.webp',
    categories: 'iPhone cases, AirPods cases and AirPods Max covers'
  }
];

function brandCollectionHero() {
  return `<section class="collection-hero collection-hero--brand" aria-label="Featured collections" data-collection-hero>
    ${brandCollectionSlides.map((slide, i) => {
      const heading = i === 0 ? 'h1' : 'h2';
      return `<div class="collection-hero-slide" data-collection-slide data-title="${slide.title}" ${i ? 'hidden' : ''}>
        <img class="collection-hero-image" src="${slide.image}" alt="${slide.alt}" width="1672" height="941" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
        <div class="collection-hero-copy">
          <${heading} class="${slide.wordmark ? 'collection-hero-sr' : 'collection-hero-title'}">${slide.title}</${heading}>
          ${slide.wordmark ? `<img class="collection-hero-wordmark" src="${slide.wordmark}" alt="${slide.categories}" width="2172" height="724">` : ''}
          <a class="collection-hero-link" href="${slide.link || '#/shop'}">Explore the collection</a>
        </div>
      </div>`;
    }).join('')}
    <div class="collection-hero-controls" data-collection-controls hidden></div>
    <span class="collection-hero-sr" data-collection-announcer aria-live="polite"></span>
  </section>`;
}

function showcaseHome() {
  return `${brandCollectionHero()}
  <section class="home-section launch-products" aria-labelledby="launch-products-title"><div class="section-heading"><h2 id="launch-products-title">SHOP <span>ZOZO LAB.</span></h2></div><div class="featured-grid">${products.map(product => homeCard(product, true)).join('')}</div><a class="pill-link" href="#/shop">View all products <span aria-hidden="true">↗</span></a></section>
  <section class="manifesto" aria-label="Everyday objects, individual expression"><p class="capsule-sentence"><span class="sentence-copy">Bring a little </span><span class="media-capsule capsule-life" aria-hidden="true"><img src="assets/products/originals/petal-drift-party-table.webp" alt="" width="1200" height="400" loading="lazy"></span><span class="sentence-copy"> personality to the everyday, with </span><span class="media-capsule capsule-metal" style="--capsule-delay:150ms" aria-hidden="true"><img src="assets/products/originals/petal-drift-03-floral-detail.webp" alt="" width="1000" height="333" loading="lazy"></span><span class="sentence-copy"> expressive artwork and </span><span class="media-capsule capsule-cheese" style="--capsule-delay:300ms" aria-hidden="true"><img src="assets/products/originals/orchid-suite-iphone-17-pro-03-orchid-print.webp" alt="" width="1000" height="333" loading="lazy"></span><span class="sentence-copy"> playful details. Make it your own.</span></p></section>
  ${ghostFeature()}
  <section class="studio-teaser" aria-labelledby="studio-teaser-title">
    <div class="studio-teaser-copy">
      <p class="studio-teaser-label">ZOZO Lab Studio <span>Concept preview</span></p>
      <h2 id="studio-teaser-title">Want to design<br class="studio-teaser-break"> your own case?</h2>
      <p>Swipe through case concepts, see the artwork up close, and meet the creators behind the designs. The design tools are still to come.</p>
      <a class="pill-link dark" href="discovery-preview/index.html">Explore Studio preview <span aria-hidden="true">↗</span></a>
    </div>
    <div class="studio-teaser-media">
      <img src="assets/editorial/studio-preview.webp" width="780" height="1520" loading="lazy" alt="ZOZO Lab Studio mobile preview showing an illustrated floral case in the discovery feed">
    </div>
  </section>
  <section class="buying-guide" aria-labelledby="guide-title"><div><h2 id="guide-title">Good to know.</h2><a class="text-link" href="#/about">Meet ZOZO Lab ↗</a></div><div><details><summary>Can I order now?</summary><p>Mr. Ghost is USD 45.00, ORDER TO PRINT. Continue to our Shopify shop to order and confirm your product, model and payment.</p></details><details><summary>Will it fit my phone?</summary><p>Supported models are listed on each product page. Gallery images show the model stated alongside the compatibility options.</p></details><details><summary>Shipping & returns</summary><p>Shipping destinations, delivery times and return terms will be available when ordering opens.</p></details></div></section>`;
}


function initShowcase() { window.ZozoCollectionHero.mount(document.querySelector('[data-collection-hero]')); }
function stopShowcase() { window.ZozoCollectionHero.destroy(document.querySelector('[data-collection-hero]')); }
