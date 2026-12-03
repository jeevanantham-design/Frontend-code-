(function(){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0;

  function clamp(value,min=0,max=1){return Math.min(max,Math.max(min,value))}

  function setupWorkStack(){
    const section=[...document.querySelectorAll('#app .section')].find(item=>item.querySelector('.project-grid'));
    if(!section)return;
    section.classList.add('selected-work-section');
    const cards=[...section.querySelectorAll('.project-card')];
    cards.forEach((card,index)=>{
      card.classList.remove('reveal','reveal-delay');
      card.classList.add('work-step-card');
      card.style.setProperty('--work-index',index);
      card.style.setProperty('--work-total',cards.length);
    });
    if(reduce.matches){cards.forEach(card=>card.classList.add('work-step-visible'));return}
    update(section,cards);
  }

  function update(section,cards){
    const rect=section.getBoundingClientRect();
    const viewport=window.innerHeight||1;
    const sectionProgress=clamp((viewport*.82-rect.top)/(Math.max(1,rect.height-viewport*.18)));
    cards.forEach((card,index)=>{
      const reveal=clamp(sectionProgress*(cards.length+1)-index*.86);
      const eased=reveal*reveal*(3-2*reveal);
      card.classList.toggle('work-step-visible',reveal>.02);
      card.style.setProperty('--work-reveal',eased.toFixed(3));
      card.style.setProperty('--work-rise',`${((1-eased)*80).toFixed(1)}px`);
      card.style.setProperty('--work-tilt',`${((1-eased)*(index%2?-5:5)).toFixed(2)}deg`);
      card.style.setProperty('--work-scale',(0.92+eased*.08).toFixed(3));
    });
  }

  function tick(){
    frame=0;
    const section=document.querySelector('.selected-work-section');
    if(section)update(section,[...section.querySelectorAll('.work-step-card')]);
  }

  function requestUpdate(){if(!frame)frame=requestAnimationFrame(tick)}
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate);
  window.addEventListener('hashchange',()=>setTimeout(setupWorkStack,0));
  setupWorkStack();
})();

