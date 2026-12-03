(function(){
  let activeTriggers=[];
  function setup(){
    const grids=[...document.querySelectorAll('.project-grid')];
    grids.forEach(grid=>{
      const heading=grid.closest('.section')?.querySelector('.section-head h2');
      if(!heading||!heading.textContent.includes('A few things I’ve helped make'))return;
      grid.classList.add('stacked-work-grid');
      const cards=[...grid.querySelectorAll('.project-card')];
      cards.forEach((card,index)=>{card.classList.add('stacked-work-card');card.style.setProperty('--stack-index',index)});
      if(!window.gsap||!window.ScrollTrigger||window.matchMedia('(max-width: 800px)').matches)return;
      activeTriggers.forEach(trigger=>trigger.kill());activeTriggers=[];
      window.gsap.registerPlugin(window.ScrollTrigger);
      cards.forEach((card,index)=>{
        const targetScale=1-(cards.length-index)*0.035;
        const trigger=window.ScrollTrigger.create({trigger:card,start:'top 18%',end:'bottom 18%',scrub:1,onUpdate:self=>window.gsap.set(card,{scale:Math.max(window.gsap.utils.interpolate(1,targetScale,self.progress),targetScale)})});
        activeTriggers.push(trigger);
      });
    });
  }
  const observer=new MutationObserver(setup);
  function start(){const app=document.getElementById('app');if(!app)return;observer.observe(app,{childList:true,subtree:true});setup()}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
  window.addEventListener('hashchange',()=>setTimeout(setup,0));
})();

