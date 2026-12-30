/* Sign-up forms. Netlify collects them, as it does the contact form; this only keeps the visitor on the page.
   With scripts off the form still posts and lands on thanks.html. */
document.querySelectorAll('form[data-inline]').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();
  const said=f.querySelector('.said'),b=f.querySelector('button');b.disabled=true;said.textContent='Sending...';
  try{
    const r=await fetch('./',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});
    if(!r.ok)throw new Error(r.status);
    f.reset();said.textContent=f.dataset.inline;
  }catch{said.textContent="That didn't go through. Please try again, or use the contact page."}
  b.disabled=false;
}));
