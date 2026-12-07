(function(){
  const identity={
    name:'Jeevanantham V',
    email:'jeeva2152007@gmail.com',
    linkedin:'https://www.linkedin.com/in/jeevanantham-v-/',
    dribbble:'https://dribbble.com/jeevanantham-jeevanantham-vina',
    behance:'https://www.behance.net/jeevanajeevana6/editor'
  };
  function link(label,href){const a=document.createElement('a');a.href=href;a.textContent=label+' ↗';if(href.startsWith('http')){a.target='_blank';a.rel='noreferrer'}return a}
  function apply(){
    document.querySelectorAll('.brand').forEach(node=>{node.innerHTML='Jeevanantham<span>.</span>'});
    document.querySelectorAll('.footer-bottom span').forEach(node=>{node.textContent='© 2024 '+identity.name});
    document.querySelectorAll('.footer-links a[href^="mailto:"]').forEach(node=>{node.href='mailto:'+identity.email});
    const heroCopy=document.querySelector('.hero-copy');
    if(heroCopy)heroCopy.textContent='I’m Jeevanantham V, a UI/UX designer helping teams turn complex problems into intuitive, useful experiences through research, systems thinking, and polished interface design.';
    const heroLinks=document.querySelector('.hero-links');
    if(heroLinks){heroLinks.innerHTML='';heroLinks.append(link('LinkedIn',identity.linkedin),link('Dribbble',identity.dribbble),link('Behance',identity.behance),link('Email','mailto:'+identity.email))}
    const visualMeta=document.querySelectorAll('.visual-grid > div');
    if(visualMeta[1])visualMeta[1].innerHTML='<small>Focus</small><br/><span>UI/UX<br/>Design</span>';
    if(visualMeta[2])visualMeta[2].innerHTML='<small>Based in</small><br/><span>Chennai,<br/>India</span>';
    const aboutHeading=document.querySelector('.about-intro h1');
    if(aboutHeading)aboutHeading.textContent='Hi, I’m Jeevanantham V.';
    const contactEmail=document.querySelector('.contact-aside a[href^="mailto:"]');
    if(contactEmail){contactEmail.href='mailto:'+identity.email;contactEmail.textContent=identity.email}
    const contactLinks=document.querySelector('.contact-aside .contact-list > div:nth-child(2)');
    if(contactLinks){contactLinks.innerHTML='<span class="meta-label">Elsewhere</span><br/>';contactLinks.append(link('LinkedIn',identity.linkedin),document.createElement('br'),link('Dribbble',identity.dribbble),document.createElement('br'),link('Behance',identity.behance))}
  }
  window.addEventListener('hashchange',()=>setTimeout(apply,0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();

