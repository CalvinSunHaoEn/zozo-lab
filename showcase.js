/* Product presentation, authored for ZOZO Lab. No Framer runtime required. */
const showcaseDesigns = [
  { id: 'petal-drift', label: 'Petal Drift', word: 'PETAL', tone: 'originals', accent: '#3269bc' },
  { id: 'orchid-flutter', label: 'Orchid Flutter', word: 'ORCHID', tone: 'originals', accent: '#e8a6c3' },
  { id: 'mr-ghost', label: 'Mr. Ghost', word: 'GHOST', tone: 'ghost', accent: '#ffc329', image: ghostHeroImage }
];
let showcaseUserPlay = false;
let showcaseIndex = 0, showcaseTimer, showcasePlaying = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function showcaseHome() {
  return `<section class="showcase" aria-label="Featured designs" aria-roledescription="carousel">
    <div class="showcase-top"><div class="design-tabs" role="tablist" aria-label="Featured designs">${showcaseDesigns.map((d,i)=>`<button id="design-tab-${i}" role="tab" data-design="${i}" aria-controls="design-panel" aria-selected="${i===showcaseIndex}" tabindex="${i===showcaseIndex?0:-1}">${d.label}</button>`).join('')}</div></div>
    <div id="design-panel" role="tabpanel" aria-labelledby="design-tab-${showcaseIndex}"></div>
  </section>
  <section class="home-section launch-products" aria-labelledby="launch-products-title"><div class="section-heading"><h2 id="launch-products-title">SHOP <span>ZOZO LAB.</span></h2></div><div class="featured-grid">${products.map(homeCard).join('')}</div><a class="pill-link" href="#/shop">View all products <span aria-hidden="true">↗</span></a></section>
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

function renderShowcasePanel() {
  const panel = document.querySelector('#design-panel');
  if (!panel) return;
  const d = showcaseDesigns[showcaseIndex], p = products.find(p=>p.id===d.id);
  document.querySelector('.showcase').dataset.tone = d.tone;
  document.querySelectorAll('[data-design]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===showcaseIndex));b.tabIndex=i===showcaseIndex?0:-1;});
  panel.setAttribute('aria-labelledby',`design-tab-${showcaseIndex}`);
  const productUrl = `#/product/${p.id}`;
  const image = d.image
    ? `<img class="crop hero-ghost-art" src="${d.image}" alt="Mr. Ghost with a softly glowing shade and yellow shoes">`
    : crop(p.images[0], p.name + ' — Product view');
  panel.innerHTML = `<div class="product-stage">
    <span class="stage-word" data-word="${d.word}" style="--shimmer-accent:${d.accent}" aria-hidden="true">${d.word}</span>
    <a href="${productUrl}" class="stage-product" aria-label="Explore ${p.name}">${image}</a>
    <div class="slide-controls"><button data-showcase="previous" aria-label="Previous design">←</button><span class="slide-count">01 / ${String(showcaseDesigns.length).padStart(2,'0')}</span><button data-showcase="next" aria-label="Next design">→</button></div>
  </div>
  <div class="showcase-bottom">
    <div class="showcase-description"><h1>${p.name}</h1><p>${productPrice(p)} · ${statusText(p)}</p></div>
    <div class="showcase-actions"><a class="pill-link dark" href="${productUrl}">View product <span aria-hidden="true">↗</span></a></div>
  </div>`;
  syncShowcaseControls();
}
function syncShowcaseControls(){
  if(!document.querySelector('.slide-count'))return;
  document.querySelector('.slide-count').textContent=`${String(showcaseIndex+1).padStart(2,'0')} / ${String(showcaseDesigns.length).padStart(2,'0')}`;
  const pause=document.querySelector('[data-showcase="pause"]');
  if(pause){pause.textContent=showcasePlaying?'Ⅱ':'▷';pause.setAttribute('aria-label',`${showcasePlaying?'Pause':'Play'} product slideshow`);}
}
let showcaseRevision=0,showcaseAnimations=[];
function stopShowcase(){clearInterval(showcaseTimer);showcaseRevision++;showcaseAnimations.forEach(a=>a.cancel());showcaseAnimations=[];}
function animateShowcaseElement(el,keyframes,options){
 if(!el)return null;
 const animation=el.animate(keyframes,{easing:'cubic-bezier(.2,.7,.1,1)',fill:'both',...options});
 showcaseAnimations.push(animation);return animation;
}
async function paintShowcase({animate=false,direction=1,enter=false}={}){
 const panel=document.querySelector('#design-panel');if(!panel)return;
 const revision=++showcaseRevision;
 showcaseAnimations.forEach(a=>a.cancel());showcaseAnimations=[];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=240;
 if(animate&&!reduced&&panel.children.length){
  panel.setAttribute('aria-busy','true');
  const exit=animateShowcaseElement(panel.querySelector('.stage-product .crop'),[{opacity:1,transform:'translateX(0) rotate(0deg) scale(1)'},{opacity:0,transform:'translateX('+(-direction*55)+'px) rotate('+(-direction*6)+'deg) scale(.94)'}],{duration});
  animateShowcaseElement(panel.querySelector('.stage-word'),[{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -20px'}],{duration});animateShowcaseElement(panel.querySelector('.showcase-description'),[{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -8px'}],{duration});
  await exit?.finished.catch(()=>{});
  if(revision!==showcaseRevision||!panel.isConnected)return;
 }
 renderShowcasePanel();panel.removeAttribute('aria-busy');
 if((animate||enter)&&!reduced){
  const img=panel.querySelector('.stage-product .crop');
  animateShowcaseElement(img,[{opacity:0,transform:'translateX('+(direction*70)+'px) rotate('+(direction*6)+'deg) scale(.94)'},{opacity:1,transform:'translateX(0) rotate(0deg) scale(1)'}],{duration:850});
  animateShowcaseElement(panel.querySelector('.stage-word'),[{opacity:0,translate:'0 28px',scale:'.97'},{opacity:1,translate:'0 0',scale:'1'}],{duration:850,delay:65});
  for(const [i,el] of [...panel.querySelectorAll('.showcase-description,.showcase-actions')].entries())animateShowcaseElement(el,[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:600,delay:80+i*65});
 }
}

function initShowcase(){
  stopShowcase();
  const panel=document.querySelector('#design-panel');
  if(!panel)return;
  initShowcaseSwipe(panel);
  for (const design of showcaseDesigns) {
    const product = products.find(item => item.id === design.id);
    const sources = design.image ? [design.image] : [product.images[0]];
    for (const source of sources) {
      const image = new Image();
      image.src = source;
    }
  }
  paintShowcase({enter:true});
  scheduleShowcaseRotation();
}
function initShowcaseSwipe(panel) {
  let start = null;
  let suppressClickUntil = 0;
  panel.addEventListener('pointerdown', event => {
    suppressClickUntil = 0;
    if (!event.isPrimary || !['touch', 'pen'].includes(event.pointerType)) {
      start = null;
      return;
    }
    if (!event.target.closest('.product-stage') || event.target.closest('button')) return;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  panel.addEventListener('pointermove', event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25 && event.cancelable) {
      event.preventDefault();
    }
  });
  panel.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) <= 12 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
    suppressClickUntil = performance.now() + 500;
    if (Math.abs(dx) < 44) return;
    const direction = dx < 0 ? 1 : -1;
    showcaseIndex = (showcaseIndex + direction + showcaseDesigns.length) % showcaseDesigns.length;
    showcasePlaying = false;
    showcaseUserPlay = false;
    paintShowcase({ animate: true, direction });
  });
  panel.addEventListener('pointercancel', () => { start = null; });
  panel.addEventListener('click', event => {
    if (event.detail && performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { capture: true });
}

function scheduleShowcaseRotation(){
  clearInterval(showcaseTimer);
  if(!showcasePlaying)return;
  showcaseTimer=setInterval(()=>{
    const hero=document.querySelector('.showcase');
    if(!hero||!showcasePlaying||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden||(!showcaseUserPlay&&((matchMedia('(hover: hover) and (pointer: fine)').matches&&hero.matches(':hover'))||hero.contains(document.activeElement)))||drawer.open||hero.getBoundingClientRect().bottom<0||hero.getBoundingClientRect().top>innerHeight)return;
    showcaseIndex=(showcaseIndex+1)%showcaseDesigns.length;paintShowcase({animate:true});
  },5000);
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.design!==undefined){const next=Number(b.dataset.design);showcasePlaying=false;showcaseUserPlay=false;if(next===showcaseIndex){syncShowcaseControls();return;}const direction=next>showcaseIndex?1:-1;showcaseIndex=next;await paintShowcase({animate:true,direction});}
  if(b.dataset.showcase){
    if(b.dataset.showcase==='pause'){showcasePlaying=!showcasePlaying;showcaseUserPlay=showcasePlaying;syncShowcaseControls();scheduleShowcaseRotation();return;}
    else{showcaseIndex=(showcaseIndex+(b.dataset.showcase==='next'?1:-1)+showcaseDesigns.length)%showcaseDesigns.length;showcasePlaying=false;showcaseUserPlay=false;}
    await paintShowcase({animate:true,direction:b.dataset.showcase==='previous'?-1:1});
  }

});
document.addEventListener('keydown',e=>{
  if(!e.target.matches('[data-design]'))return;
  let next=showcaseIndex;
  if(e.key==='ArrowRight')next=(next+1)%showcaseDesigns.length;
  else if(e.key==='ArrowLeft')next=(next+showcaseDesigns.length-1)%showcaseDesigns.length;
  else if(e.key==='Home')next=0;else if(e.key==='End')next=showcaseDesigns.length-1;else return;
  e.preventDefault();document.querySelector(`[data-design="${next}"]`).click();document.querySelector(`[data-design="${next}"]`).focus();
});
