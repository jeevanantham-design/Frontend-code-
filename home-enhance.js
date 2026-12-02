(function(){
  function refineHero(){
    if((location.hash.replace('#/','')||'')!=='')return;
    const hero=document.querySelector('.hero h1');
    if(hero)hero.textContent='Designing clear, confident digital products.';
  }
  window.addEventListener('hashchange',()=>setTimeout(refineHero,0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refineHero);else refineHero();
})();
