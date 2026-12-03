(function(){
  const configuredApiUrl=(window.PORTFOLIO_API_URL||'').trim();
  const apiBaseUrl=(configuredApiUrl||((location.hostname!=='localhost'&&location.hostname!=='127.0.0.1')?'https://backend-production-77e4d2b6.up.railway.app':'')).replace(/\/$/,'');
  async function submitContact(event){
    const form=event.target;
    if(!form||form.id!=='contactForm')return;
    event.preventDefault();event.stopImmediatePropagation();
    const button=form.querySelector('button[type="submit"]');
    const success=document.getElementById('formSuccess');
    let error=document.getElementById('formError');
    if(!error){error=document.createElement('div');error.id='formError';error.className='form-success';error.setAttribute('role','alert');form.append(error)}
    button.disabled=true;button.textContent='Sending…';success?.classList.remove('show');error.classList.remove('show');
    const payload={name:form.querySelector('#name')?.value.trim(),email:form.querySelector('#email')?.value.trim(),company_or_project_type:form.querySelector('#project')?.value.trim(),message:form.querySelector('#message')?.value.trim()};
    try{
      const response=await fetch(`${apiBaseUrl}/api/contacts`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.error||'Unable to send your message.');
      if(success){success.textContent='Thank you for reaching out. I’ll get back to you shortly.';success.classList.add('show')}
      form.reset();
    }catch(err){error.textContent=err.message||'Something went wrong. Please try again or email hello@arimehta.design.';error.classList.add('show')}
    finally{button.disabled=false;button.textContent='Send message ↗'}
  }
  document.addEventListener('submit',submitContact,true);
})();

