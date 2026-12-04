/* The visible catalog follows the current Shopify First Look collection. */
const products = [...storeProducts, {
 id:'mr-ghost',name:'Mr. Ghost',series:'lighting',category:'lighting',
 image:'ghost',images:['ghost'],colors:['Opal White / Yellow'],price:45,
 description:'A little company. A softer light. Meet the ghost with an office attitude and a warm side.',
 detail:'A frosted translucent lampshade, sculptural black details and signature yellow shoes.'
}];
const comingSoonIds=new Set();
const families={
 eastern:{name:'Eastern Culture',description:'Cobalt floral artwork for phones, AirPods and AirPods Max.'},
 lighting:{name:'Lighting',description:'Characterful light for the desk and the everyday.'},
 cases:{name:'Phone cases',description:'Petal Drift and Orchid Flutter. Original floral artwork for your phone.'},
 earbuds:{name:'AirPods & Max',description:'Matching AirPods charging-case covers and AirPods Max ear cup covers.'}
};
const statusText=p=>p.id==='mr-ghost'?'ORDER TO PRINT':'Shopify shop';
const productPrice=p=>money(p.price);
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',currencyDisplay:'code'}).format(n);
const main=document.querySelector('main'), drawer=document.querySelector('#drawer'), drawerContent=document.querySelector('#drawer-content');
let saved=[];try{saved=JSON.parse(localStorage.getItem('zozo-saved')||'[]');if(!Array.isArray(saved))saved=[];saved=saved.filter(id=>products.some(p=>p.id===id));}catch{saved=[];}
let filterCategory='all',sortOrder='editorial',largeGrid=false,activeSeries='all',returnFocus=null,toastTimer;
let catalogImageSequence=0;
function crop(key,alt='',extra='') {
 if(key==='ghost')return ghostPhoto(alt,extra);
 const product=storeProducts.find(product=>product.image===key);
 const cutout=product&&catalogCutouts[product.id];
 if(cutout){
  const clip='catalog-cutout-'+(++catalogImageSequence);
  return `<svg class="crop catalog-cutout ${extra}" viewBox="${cutout.viewBox}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${cutout.path?`<defs><clipPath id="${clip}"><path d="${cutout.path}" clip-rule="evenodd"/></clipPath></defs>`:''}<image href="assets/products/originals/${cutout.file}" width="${cutout.width}" height="${cutout.height}"${cutout.path?` clip-path="url(#${clip})"`:''}/></svg>`;
 }
 return `<img class="crop catalog-photo ${extra}" src="${key}" alt="${alt}" loading="lazy">`;
}
function saveText(id){return saved.includes(id)?'Saved to your cart −':'Save to your cart +';}
function card(p){if(p.id==='mr-ghost')return ghostCard(p);return `<article class="product-card"><a class="visual" href="#/product/${p.id}" aria-label="View ${p.name}">${crop(p.image,p.name+' design preview')}${!comingSoonIds.has(p.id)&&p.alternate?crop(p.alternate,p.name+' alternate view','alternate'):''}</a><div class="card-topline"><span class="card-badge">Eastern Culture</span><span class="card-price" aria-label="${productPrice(p)}">${comingSoonIds.has(p.id)?'<span class="price-pending">Price at<br>launch</span>':`<span class="price-currency">USD</span><span class="price-amount">${p.price.toFixed(2)}</span>`}</span></div><p class="card-series">${families[p.series].name} series</p><div class="metadata"><h3><a href="#/product/${p.id}">${p.name}</a></h3><span>${comingSoonIds.has(p.id)?'Coming soon':'Explore ↗'}</span></div><button class="save-small" data-save="${p.id}" aria-label="Save ${p.name} to your cart" aria-pressed="${saved.includes(p.id)}">${saveText(p.id)}</button></article>`;}
function homeCard(p){
 const content=card(p).replace(/<button class="save-small"[^>]*>[\s\S]*?<\/button>/g,'').replace(/<p class="card-series">[\s\S]*?<\/p>/g,'').replace(/<a\b[^>]*>/g,tag=>{const cls=tag.match(/class="([^"]*)"/);return cls?'<span class="'+cls[1]+'">':'<span>';}).replaceAll('</a>','</span>').replace(/<span>Explore ↗<\/span>/g,'');
 return content.replace(/<article class="([^"]+)">/,'<a class="$1 home-product-card" href="#/product/'+p.id+'" aria-label="'+p.name+' — '+productPrice(p)+' · '+statusText(p)+'">').replace('</article>','</a>');
}
function grid(items){return `<div class="product-grid">${items.map(card).join('')}</div>`;}
function home(){return showcaseHome();}
function listing(series){const aliases={accessories:'earbuds'};series=aliases[series]||series;activeSeries=series==='cases'||Object.hasOwn(families,series)?series:'all';return `<section class="listing"><div class="listing-top"><div><p class="eyebrow">ZOZO Lab / Objects</p><h1>${activeSeries==='all'?'All products':activeSeries==='cases'?'Phone cases':families[activeSeries].name}</h1><p class="catalog-intro">${activeSeries==='all'?'Discover Petal Drift and Orchid Flutter accessories, plus Mr. Ghost lighting.':activeSeries==='cases'?'Original cobalt floral artwork for your phone.':families[activeSeries].description}</p></div><p><span id="result-count"></span><br>Objects & design previews</p></div><div class="catalog-tools"><nav class="category-tabs" aria-label="Design families">${[['all','All products'],['cases','Phone cases'],['earbuds','AirPods & Max'],['lighting','Lighting']].map(([id,label])=>`<a href="#/shop${id==='all'?'':'/'+id}" ${id===activeSeries?'aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="tool-actions"><button id="view-toggle" aria-pressed="${largeGrid}">View: ${largeGrid?'Large':'Grid'}</button><button data-panel="filter">Status / Sort</button></div></div><p class="active-filter" id="active-filter"></p><div class="product-grid ${largeGrid?'large-grid':''}" id="catalog"></div></section>`;}
function updateCatalog(){const catalog=document.querySelector('#catalog');if(!catalog)return;let items=products.filter(p=>(activeSeries==='all'||p.category===activeSeries||p.series===activeSeries)&&(filterCategory==='all'||(filterCategory==='featured'?!comingSoonIds.has(p.id):comingSoonIds.has(p.id))));if(sortOrder==='az')items.sort((a,b)=>a.name.localeCompare(b.name));if(sortOrder==='za')items.sort((a,b)=>b.name.localeCompare(a.name));catalog.innerHTML=items.length?items.map(homeCard).join(''):'<div class="empty"><h2>No designs in this selection.</h2><p>Try another status or clear your filters.</p><button class="text-link" id="clear-filters">Clear filters</button></div>';document.querySelector('#result-count').textContent=items.length+(items.length===1?' object':' objects');document.querySelector('#active-filter').innerHTML=filterCategory==='all'?'':`Showing ${filterCategory==='featured'?'featured designs':'coming soon'} <button id="clear-filters">Clear ×</button>`;}
function productPage(p) {
  if (p.id === 'mr-ghost') return ghostPage();

  const views = p.viewLabels;
  return `<section class="detail store-detail">
    <div class="gallery detail-media" aria-label="${p.name} image gallery">
      <div class="gallery-stage">${crop(p.images[0], p.name + " — " + views[0], "fit")}</div>
      <span class="gallery-counter" aria-hidden="true">01 / ${String(p.images.length).padStart(2,'0')}</span>
    </div>
    <div class="detail-info">
      <p class="eyebrow">${families[p.series].name} series</p>
      <h1>${p.name}</h1>
      <p class="price">${productPrice(p)}</p>
      <p class="purchase-status">Complete your order in our Shopify shop.</p>
      <form class="shop-purchase" action="${shopUrl}"><label class="field-label" for="device-model">${p.category==='cases'?'Phone model':'Device compatibility'}</label>
      <select class="device-select" id="device-model" required><option value="" disabled selected>Select a model</option>${p.models.map(model=>`<option>${model}</option>`).join('')}</select>
      <p class="release-note">Gallery shown for ${p.models.includes('AirPods Max')?'AirPods Max':p.category==='cases'?'iPhone 17 Pro':'AirPods Pro (2nd generation)'}. </p>
      <button class="primary-link shop-checkout" type="submit">Continue to Shopify <span aria-hidden="true">↗</span></button><p class="release-note">Confirm this product and your model again in the shop before payment.</p></form><p class="release-note">US standard shipping included in the listed price.</p>
    </div>
    <div class="gallery-thumbnails detail-thumbnails" role="group" aria-label="Choose product view">
      ${p.images.map((key, i) => `<button data-gallery-view="${i}" data-product="${p.id}" aria-label="${views[i]}" aria-pressed="${i === 0}">${crop(key, "")}<span>${views[i]}</span></button>`).join("")}
    </div>
    <div class="detail-notes">
      <p class="product-description">${p.description}</p>
      <details><summary>Design &amp; details</summary><p>${p.detail}</p><p>Shown in ${p.colors[0]}.</p></details>
      <details><summary>Shipping &amp; returns</summary><p>Shipping destinations, delivery times and return terms will be available when ordering opens.</p></details>
      <button class="outline-button" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}">${saveText(p.id)}</button>
    </div>
  </section><section class="related"><div class="section-title"><h2>Continue exploring</h2><a class="text-link" href="#/shop">All products</a></div>${grid(products.filter(x => x.id !== p.id && !comingSoonIds.has(x.id)))}</section>`;
}
function collections(){return listing('all');}
function about(){return `<section class="about"><p class="eyebrow">About ZOZO Lab</p><h1>Everyday objects.<br>Individual expression.</h1><p>ZOZO Lab creates original graphic cases and accessories, alongside characterful objects for everyday living.</p><p>Explore the cobalt floral artwork of Petal Drift and Orchid Flutter, or meet Mr. Ghost, our desk companion with a softer side.</p><a class="text-link" href="#/shop">Explore all products</a>${crop(products[0].images[1],'Petal Drift in a cobalt studio setting')}</section>`;}
function render(){stopShowcase();if(drawer.open)drawer.close();const [route,id]=(location.hash==='#main'?'':location.hash.replace(/^#\/?/,'')).split('/');document.querySelector('.header').classList.toggle('over-hero',!route);let title='Objects for everyday expression';if(!route){main.innerHTML=home();}else if(route==='shop'){main.innerHTML=listing(id);updateCatalog();title=activeSeries==='all'?'All products':activeSeries==='cases'?'Phone cases':families[activeSeries].name;}else if(route==='collections'){main.innerHTML=collections();updateCatalog();title='Phone case series';}else if(route==='product'){const p=products.find(x=>x.id===id);main.innerHTML=p?productPage(p):`<section class="about"><h1>Object not found.</h1><p><a class="text-link" href="#/shop">Explore all objects</a></p></section>`;title=p?p.name:'Object not found';}else if(route==='about'){main.innerHTML=about();title='About';}else{main.innerHTML=`<section class="about"><h1>Page not found.</h1><p><a class="text-link" href="#/">Return home</a></p></section>`;}document.title=`ZOZO Lab Store — ${title}`;window.scrollTo({top:0,behavior:'instant'});updateSaved();initShowcase();siteMotion.refresh();}
function updateSaved(){document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=`[${saved.length}]`);document.querySelectorAll('[data-save]').forEach(el=>{const yes=saved.includes(el.dataset.save);el.setAttribute('aria-pressed',String(yes));el.textContent=el.classList.contains('outline-button')?(yes?'Saved to your cart −':'Save to your cart +'):saveText(el.dataset.save);});}
function toggleSave(id){if(!products.some(p=>p.id===id))return;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];try{localStorage.setItem('zozo-saved',JSON.stringify(saved));}catch{}updateSaved();const toast=document.querySelector('.toast');toast.textContent=saved.includes(id)?'Added to your cart':'Removed from your cart';toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);if(drawer.open&&drawer.dataset.panel==='saved')savedPanel();}
function miniProduct(p,remove=false){return `<article class="mini-product"><a href="#/product/${p.id}" aria-label="View ${p.name}">${crop(p.image,p.name)}</a><div><a href="#/product/${p.id}">${p.name}</a><p>${productPrice(p)}</p><small>${families[p.series].name} · ${statusText(p)}</small>${remove?`<button data-save="${p.id}" aria-label="Remove ${p.name} from your cart">Remove</button>`:''}</div></article>`;}
function savedPanel(){drawerContent.innerHTML=`<p class="drawer-description">Your cart is stored on this device.</p>${saved.length?products.filter(p=>saved.includes(p.id)).map(p=>miniProduct(p,true)).join(''):'<div class="empty"><h3>Your cart is empty.</h3><p>Save objects to your cart to keep them together.</p><a class="text-link" href="#/shop">Explore all objects</a></div>'}`;}
function searchResults(query=''){const q=query.trim().toLowerCase();const items=products.filter(p=>`${p.name} ${p.series} ${p.category==='cases'?'phone case':p.category==='earbuds'?'airpods earbud covers':'desk lamp light ghost'} ${p.colors.join(' ')}`.toLowerCase().includes(q));document.querySelector('.search-results').innerHTML=`<p class="eyebrow" role="status">${items.length} objects</p>${items.length?items.map(p=>miniProduct(p)).join(''):'<p>No matching objects. Try “Petal Drift”, “Orchid Flutter” or “AirPods”.</p>'}`;}
function openPanel(type){returnFocus=document.activeElement;drawer.dataset.panel=type;const title=document.querySelector('#drawer-title');const titles={menu:'Explore',search:'Search',saved:'Your cart',filter:'Status / Sort',availability:'Collection availability',privacy:'Privacy'};title.textContent=titles[type]||'Information';if(type==='menu'){drawerContent.innerHTML=`<nav class="drawer-nav"><a href="#/shop">All products</a><a href="#/shop/cases">Phone cases</a><a href="#/shop/earbuds">AirPods &amp; Max</a><a href="#/shop/lighting">Lighting</a><a href="#/about" class="small">About ZOZO Lab</a></nav>`;}else if(type==='search'){drawerContent.innerHTML='<label class="field-label" for="search-input">Find an object</label><input class="search-input" id="search-input" type="search" placeholder="Search the collection" autocomplete="off"><div class="search-results"></div>';searchResults();}else if(type==='saved'){savedPanel();}else if(type==='filter'){drawerContent.innerHTML=`<form class="filter-form"><label>Design status<select name="category"><option value="all">All designs</option><option value="featured">Featured designs</option><option value="upcoming">Coming soon</option></select></label><label>Sort<select name="sort"><option value="editorial">Featured first</option><option value="az">Name: A to Z</option><option value="za">Name: Z to A</option></select></label><button class="outline-button" type="submit">Apply</button><button type="button" id="reset-filter">Reset filters</button></form>`;drawerContent.querySelector('[name=category]').value=filterCategory;drawerContent.querySelector('[name=sort]').value=sortOrder;}else if(type==='availability'){drawerContent.innerHTML='<p class="drawer-description">Mr. Ghost is USD 45.00, ORDER TO PRINT. Contact hello@zozo-lab.com to arrange an order. Order Petal Drift and Orchid Flutter accessories in our Shopify shop.</p><p><a href="https://ic2yln0ves5eg0rw-84451459309.shopifypreview.com/">Continue to our Shopify shop ↗</a></p>';}else if(type==='privacy'){drawerContent.innerHTML='<p class="drawer-description">This website uses Google Analytics to measure visits and engagement. Your cart stays in this browser’s local storage.</p><p>Our optional waitlist opens in Google Forms. ZOZO Lab stores your email, product preferences and consent choices in Google Forms and Sheets to send the updates you choose. Other promotional emails require separate, optional consent. To leave the waitlist or withdraw marketing consent, email <a href="mailto:hello@zozo-lab.com">hello@zozo-lab.com</a>. You can remove objects from your cart individually or clear this website’s data in your browser settings.</p>';}if(!drawer.open)drawer.showModal();if(type==='search')drawerContent.querySelector('input').focus();}
document.addEventListener('click',event=>{const button=event.target.closest('button');if(button?.dataset.panel)openPanel(button.dataset.panel);if(button?.dataset.save)toggleSave(button.dataset.save);if(button?.id==='view-toggle'){largeGrid=!largeGrid;document.querySelector('#catalog').classList.toggle('large-grid',largeGrid);button.textContent=`View: ${largeGrid?'Large':'Grid'}`;button.setAttribute('aria-pressed',String(largeGrid));}if(button?.id==='clear-filters'){filterCategory='all';sortOrder='editorial';updateCatalog();}if(button?.id==='reset-filter'){drawerContent.querySelector('[name=category]').value='all';drawerContent.querySelector('[name=sort]').value='editorial';}const anchor=event.target.closest('a');if(anchor?.getAttribute('href')==='#main'){event.preventDefault();siteMotion.stopWheel();main.scrollIntoView({behavior:siteMotion.reduced.matches?'instant':'smooth'});main.focus({preventScroll:true});}if(anchor&&drawer.open)drawer.close();});
drawerContent.addEventListener('input',e=>{if(e.target.id==='search-input')searchResults(e.target.value);});
drawerContent.addEventListener('submit',e=>{if(e.target.matches('.filter-form')){e.preventDefault();filterCategory=e.target.elements.category.value;sortOrder=e.target.elements.sort.value;updateCatalog();drawer.close();}});
document.querySelector('#close-drawer').addEventListener('click',()=>drawer.close());drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close();}});drawer.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus();});
function updateHeader(){document.querySelector('.header').classList.toggle('over-hero',Boolean(document.querySelector('.showcase'))&&window.scrollY<40);}
window.addEventListener('scroll',updateHeader,{passive:true});
window.addEventListener('hashchange',()=>{render();updateHeader();if(location.hash!=='#main')main.focus({preventScroll:true});});document.querySelector('#year').textContent=new Date().getFullYear();render();updateHeader();

document.addEventListener('submit', event => {
 if (!event.target.matches('.shop-purchase')) return;
 event.preventDefault();
 window.location.assign(shopUrl);
});
