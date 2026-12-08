(function(){
  const aboutData={
    experience:[
      ['2024 — Present','Product Designer','Northstar Labs','Leading end-to-end design for B2B and consumer product surfaces.'],
      ['2024 — 2025','UX Designer','Independent','Partnered with early-stage teams on research, flows, and launch-ready UI.'],
      ['2024 — 2028','B.Tech, Information Technology','Education','Built a foundation in visual systems, interaction, and editorial thinking.']
    ],
    interests:[['Wayfinding','I collect good wayfinding.'],['City notes','I read about cities.'],['Useful critique','I believe the best critique is specific enough to be useful.']]
  };
  function el(tag, cls, html){const node=document.createElement(tag);if(cls)node.className=cls;if(html!==undefined)node.innerHTML=html;return node;}
  function enhance(){
    const isAbout=location.hash.replace('#/','')==='about';
    const main=document.querySelector('main');
    if(!isAbout||!main)return;
    const shell=main.querySelector('.site-shell');
    const intro=shell?.querySelector('.page-intro');
    const detail=shell?.querySelector('.detail-layout');
    if(!shell||!intro||!detail||detail.dataset.enhanced==='true')return;
    detail.dataset.enhanced='true';shell.classList.add('about-page');detail.classList.add('about-editorial');
    const side=detail.querySelector('.detail-side');const content=detail.querySelector('.detail-content');
    side.className='about-profile-card';
    side.innerHTML='';
    side.append(el('span','about-label','Profile'));
    side.append(el('h2','profile-name','Jeevanantham V'));
    side.append(el('p','profile-role','UI/UX Designer'));
    const meta=el('dl','profile-meta');
    [['Location','Chennai, India'],['Experience','1+ years'],['Focus','UI/UX DESIGN']].forEach(([term,value])=>{const wrap=el('div');wrap.append(el('dt','meta-label',term));wrap.append(el('dd','',value));meta.append(wrap)});
    side.append(meta);
    const socials=el('div','profile-socials');
    [['LinkedIn','https://www.linkedin.com/in/jeevanantham-v-/'],['Dribbble','https://dribbble.com/jeevanantham-jeevanantham-vina'],['Behance','https://www.behance.net/jeevanajeevana6/editor'],['Email','mailto:jeeva2152007@gmail.com']].forEach(([label,href])=>{const a=el('a','profile-social',`${label}<span>↗</span>`);a.href=href;a.target=href.startsWith('http')?'_blank':'';a.rel=href.startsWith('http')?'noreferrer':'';socials.append(a)});
    side.append(socials);
    const cta=el('a','button-primary profile-cta','Let’s connect ↗');cta.href='#/contact';side.append(cta);
    content.classList.add('about-content');
    intro.classList.add('about-intro');
    content.prepend(intro);
    const introEyebrow=intro.querySelector('.eyebrow');if(introEyebrow)introEyebrow.textContent='A little about me';
    const experienceHeading=[...content.querySelectorAll('h3')].find(h=>h.textContent.includes('Experience'));
    const oldInsights=experienceHeading?.nextElementSibling;
    if(experienceHeading&&oldInsights){
      experienceHeading.classList.add('timeline-heading');
      const timeline=el('div','about-timeline');
      aboutData.experience.forEach(([date,role,org,desc])=>{const item=el('article','timeline-item');item.append(el('span','timeline-date',date));item.append(el('h3','timeline-role',role));item.append(el('p','timeline-org',org));item.append(el('p','timeline-desc',desc));timeline.append(item)});
      oldInsights.replaceWith(timeline);
    }
    const outsideHeading=[...content.querySelectorAll('h3')].find(h=>h.textContent.includes('Outside'));
    const outsideCopy=outsideHeading?.nextElementSibling;
    if(outsideHeading&&outsideCopy){
      outsideHeading.classList.add('outside-heading');
      const outside=el('div','outside-canvas');
      const introCopy=el('p','outside-copy','I collect good wayfinding, read about cities, and believe the best critique is specific enough to be useful.');
      outside.append(introCopy);
      const interestGrid=el('div','interest-grid');
      aboutData.interests.forEach(([title,copy],i)=>{const card=el('div','interest-card');card.append(el('span','interest-index',`0${i+1}`));card.append(el('h4','interest-title',title));card.append(el('p','interest-copy',copy));interestGrid.append(card)});
      outside.append(interestGrid);outsideCopy.replaceWith(outside);
    }
    const oldButton=content.querySelector('.button-primary');if(oldButton)oldButton.remove();
    const closing=el('section','about-closing-cta');
    closing.innerHTML='<div><span class="eyebrow">Currently</span><h2>Currently exploring opportunities in product design, UX design, and UI/UX roles.</h2></div><div class="closing-actions"><a class="button-primary" href="#/contact">Let’s connect ↗</a><a class="closing-secondary" href="#/work">View selected work <span>↗</span></a></div>';
    shell.append(closing);
  }
  window.addEventListener('hashchange',()=>setTimeout(enhance,0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
})();
