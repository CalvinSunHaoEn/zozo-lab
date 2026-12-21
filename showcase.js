/* Add new, approved campaign artwork to this list to enable the carousel. */
const brandCollectionSlides = [
  {title:'Silent Pine',image:'assets/silent-pine-collection.webp',alt:'Silent Pine indigo woodblock winter pine phone case in a warm Christmas living room',categories:'MagSafe iPhone case',link:'https://zozolab.myshopify.com/products/silent-pine'},
  {title:'Midnight Plum',image:'assets/midnight-plum-collection.webp',alt:'Midnight Plum ink wash phone case on a tea table',categories:'MagSafe iPhone case',link:'https://zozolab.myshopify.com/products/midnight-plum'},
  {title:'Petal Drift',image:'assets/petal-drift-collection.webp',alt:'Petal Drift floral phone case, AirPods case and AirPods Max covers displayed in a blue studio',wordmark:'assets/petal-drift-wordmark.webp',categories:'iPhone cases, AirPods cases and AirPods Max covers'}
];

function brandCollectionHero() {
  return `<section class="collection-hero collection-hero--brand" aria-label="Featured collections" data-collection-hero><div class="collection-hero-viewport"><div class="collection-hero-track" data-collection-track>
    ${brandCollectionSlides.map((slide, i) => {
      const heading = i === 0 ? 'h1' : 'h2';
      return `<div class="collection-hero-slide ${slide.title==='Midnight Plum'?'is-dark':''}" data-collection-slide data-title="${slide.title}" >
        <img class="collection-hero-image" src="${slide.image}" alt="${slide.alt}" width="1672" height="941" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
        <div class="collection-hero-copy">
          <${heading} class="${slide.wordmark ? 'collection-hero-sr' : 'collection-hero-title'}">${slide.title}</${heading}>
          ${slide.wordmark ? `<img class="collection-hero-wordmark" src="${slide.wordmark}" alt="${slide.categories}" width="2172" height="724">` : ''}
          <a class="collection-hero-link" href="${slide.link || shopDestinations.all}">Explore the collection</a>
        </div>
      </div>`;
    }).join('')}</div></div>
    <div class="collection-hero-controls" data-collection-controls hidden></div>
    <span class="collection-hero-sr" data-collection-announcer aria-live="polite"></span>
  </section>`;
}

function showcaseHome() {
  return `${brandCollectionHero()}
  <section class="home-section launch-products" aria-labelledby="launch-products-title"><div class="section-heading"><h2 id="launch-products-title">SHOP <span>ZOZO LAB.</span></h2></div><div class="featured-grid">${products.map(product => homeCard(product)).join('')}</div><a class="pill-link" href="${shopDestinations.all}">View all products <span aria-hidden="true">↗</span></a></section>
  <section class="manifesto" aria-label="Everyday objects, individual expression"><p class="capsule-sentence"><span class="sentence-copy">Bring a little </span><span class="media-capsule capsule-life" aria-hidden="true"><img src="assets/products/originals/petal-drift-party-table.webp" alt="" width="1200" height="400" loading="lazy"></span><span class="sentence-copy"> personality to the everyday, with </span><span class="media-capsule capsule-metal" style="--capsule-delay:150ms" aria-hidden="true"><img src="assets/products/originals/petal-drift-03-floral-detail.webp" alt="" width="1000" height="333" loading="lazy"></span><span class="sentence-copy"> expressive artwork and </span><span class="media-capsule capsule-cheese" style="--capsule-delay:300ms" aria-hidden="true"><img src="assets/products/originals/orchid-suite-iphone-17-pro-03-orchid-print.webp" alt="" width="1000" height="333" loading="lazy"></span><span class="sentence-copy"> playful details. Make it your own.</span></p></section>
  ${ghostFeature()}
  <section class="buying-guide" aria-labelledby="guide-title"><div><h2 id="guide-title">Good to know.</h2><a class="text-link" href="#/about">Meet ZOZO Lab ↗</a></div><div><details><summary>Can I order now?</summary><p>Shop Petal Drift and Orchid Flutter in our <a href="${shopDestinations.all}">Shopify store</a>. <a href="${ghostInquiry}">Email us about Mr. Ghost</a>.</p></details><details><summary>Which models can I buy?</summary><p>Choose your exact model on the Shopify product page to see live availability.</p><ul>${storeProducts.map(product => `<li><a href="${productHref(product)}">${product.name}</a> · ${product.models.length} ${product.models.length === 1 ? "model" : "models"}</li>`).join("")}</ul></details><details><summary>Shipping & returns</summary><p>Shipping options are shown at Shopify checkout.</p></details></div></section>`;
}


function initShowcase() { window.ZozoCollectionHero.mount(document.querySelector('[data-collection-hero]')); }
function stopShowcase() { window.ZozoCollectionHero.destroy(document.querySelector('[data-collection-hero]')); }
