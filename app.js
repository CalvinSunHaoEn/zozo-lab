const products = [...storeProducts, {id:'mr-ghost', name:'Mr. Ghost', price:45}];
const shopDestinations = {
  all: new URL('#cases', shopUrl).href,
  cases: new URL('?category=phone#cases', shopUrl).href,
  earbuds: new URL('?category=airpods#cases', shopUrl).href,
  lighting: '/#mr-ghost'
};
const productHref = product => product.shopifyHandle ? new URL('products/' + product.shopifyHandle, shopUrl).href : shopDestinations.lighting;
const priceLabel = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', currencyDisplay:'code'});
const main = document.querySelector('main');
const drawer = document.querySelector('#drawer');
const drawerContent = document.querySelector('#drawer-content');
let returnFocus;
let catalogImageSequence = 0;
function crop(key,alt='',extra='') {
 const product=storeProducts.find(product=>product.image===key);
 const cutout=product&&catalogCutouts[product.id];
 if(cutout){
  const clip='catalog-cutout-'+(++catalogImageSequence);
  return `<svg class="crop catalog-cutout ${extra}" viewBox="${cutout.viewBox}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${cutout.path?`<defs><clipPath id="${clip}"><path d="${cutout.path}" clip-rule="evenodd"/></clipPath></defs>`:''}<image href="${cutout.file.startsWith('data:')?cutout.file:'assets/products/originals/'+cutout.file}" width="${cutout.width}" height="${cutout.height}"${cutout.path?` clip-path="url(#${clip})"`:''}/></svg>`;
 }
 return `<img class="crop catalog-photo ${extra}" src="${key}" alt="${alt}" loading="lazy">`;
}

function homeCard(product) {
  const isLamp = product.id === 'mr-ghost';
  const art = isLamp
    ? `<img class="crop art-ghost" src="${ghostHeroImage}" alt="Mr. Ghost lamp" width="1086" height="1448" loading="lazy">`
    : crop(product.image, product.name + ' design preview');
  const productClass = isLamp ? ' ghost-card' : product.category === 'cases' ? ' phone-case-card' : '';
  const price = product.price.toFixed(2);
  return `<a class="product-card home-product-card${productClass}" href="${productHref(product)}" aria-label="${product.name} — ${priceLabel.format(product.price)}">
    <span class="visual">${art}</span>
    <span class="metadata"><h3>${product.name}</h3></span>
    <span class="card-topline"><span class="card-price"><span class="price-amount">${price}</span></span></span>
  </a>`;
}

function about(){return `<section class="about"><p class="eyebrow">About ZOZO Lab</p><h1>Everyday objects.<br>Individual expression.</h1><p>ZOZO Lab creates original graphic cases and accessories, alongside characterful objects for everyday living.</p><p>Explore the cobalt floral artwork of Petal Drift and Orchid Flutter, or meet Mr. Ghost, our desk companion with a softer side.</p><a class="text-link" href="${shopDestinations.all}">Explore all products</a>${crop(products[0].images[1],'Petal Drift in a cobalt studio setting')}</section>`;}

function redirectLegacyRoute(route, id) {
  if (route === 'product') {
    const product = products.find(item => item.id === id);
    const destination = product ? productHref(product) : shopDestinations.all;
    if (destination === shopDestinations.lighting) {
      history.replaceState(null, '', destination);
      return false;
    }
    location.replace(destination);
    return true;
  }
  if (route === 'shop' || route === 'collections') {
    const destination = id === 'accessories' ? shopDestinations.earbuds : shopDestinations[id] || shopDestinations.all;
    if (destination === shopDestinations.lighting) {
      history.replaceState(null, '', destination);
      return false;
    }
    location.replace(destination);
    return true;
  }
  return false;
}

function render() {
  const [route, id] = location.hash.replace(/^#\//, '').split('/');
  if (redirectLegacyRoute(route, id)) return;
  if (drawer.open) drawer.close();
  stopShowcase();
  const isAbout = route === 'about';
  main.innerHTML = isAbout ? about() : showcaseHome();
  document.title = isAbout ? 'About ZOZO Lab' : 'ZOZO Lab Store — Objects for everyday expression';
  document.querySelector('.header').classList.toggle('over-hero', !isAbout);
  initShowcase();
  siteMotion.refresh();
  const anchor = location.hash === '#mr-ghost' ? document.querySelector('#mr-ghost') : null;
  if (anchor) anchor.scrollIntoView();
  else if (location.hash !== '#main') window.scrollTo({top:0, behavior:'instant'});
}

function openPanel(type) {
  returnFocus = document.activeElement;
  document.querySelector('#drawer-title').textContent = type === 'menu' ? 'Explore' : 'Privacy';
  drawerContent.innerHTML = type === 'menu'
    ? `<nav class="drawer-nav"><a href="${shopDestinations.all}">All products</a><a href="${shopDestinations.cases}">Phone cases</a><a href="${shopDestinations.earbuds}">AirPods &amp; Max</a><a href="/#mr-ghost">Lighting</a><a href="#/about" class="small">About ZOZO Lab</a></nav>`
    : '<p class="drawer-description">This website uses Google Analytics to measure visits and engagement. Shopify manages your shopping cart and checkout.</p><p>Our optional waitlist opens in Google Forms. ZOZO Lab stores your email, product preferences and consent choices in Google Forms and Sheets to send the updates you choose. Other promotional emails require separate, optional consent. To leave the waitlist or withdraw marketing consent, email <a href="mailto:hello@zozo-lab.com">hello@zozo-lab.com</a>.</p>';
  if (!drawer.open) drawer.showModal();
}

document.addEventListener('click', event => {
  const panel = event.target.closest('button[data-panel]');
  if (panel) openPanel(panel.dataset.panel);
  const anchor = event.target.closest('a');
  if (!anchor) return;
  if (anchor.getAttribute('href') === '#main') {
    event.preventDefault();
    siteMotion.stopWheel();
    main.scrollIntoView({behavior:siteMotion.reduced.matches?'instant':'smooth'});
    main.focus({preventScroll:true});
  }
  if (drawer.open) drawer.close();
});
document.querySelector('#close-drawer').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', event => {
  if (event.target !== drawer) return;
  const rect = drawer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) drawer.close();
});
drawer.addEventListener('close', () => {
  if (returnFocus?.isConnected) returnFocus.focus();
});
window.addEventListener('hashchange', render);
document.querySelector('#year').textContent = new Date().getFullYear();
render();
