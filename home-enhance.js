(function(){
  function removeStrayNewline(){
    document.body.childNodes.forEach(node=>{
      if(node.nodeType===Node.TEXT_NODE && node.nodeValue.replace(/\s/g,'')==='\\n')node.remove();
    });
  }
  function ensureHeroImage(){
    if((location.hash.replace('#/','')||'')!=='')return;
    const visual=document.querySelector('.hero-visual');
    if(!visual||visual.querySelector('.hero-portrait-image'))return;
    const image=document.createElement('img');
    image.className='hero-portrait-image';
    image.src='/assets/hero-portrait.png';
    image.alt='A product designer working at a desk in a calm studio setting';
    image.decoding='async';
    visual.prepend(image);
  }
  function refineHero(){
    removeStrayNewline();
    if((location.hash.replace('#/','')||'')!=='')return;
    ensureHeroImage();
    const hero=document.querySelector('.hero h1');
    if(hero)hero.textContent='Designing clear, confident digital products.';
  }
  window.addEventListener('hashchange',()=>setTimeout(()=>{removeStrayNewline();refineHero();},0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refineHero);else refineHero();
})();