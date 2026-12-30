{
/* films: silent loops that load only when they come into view, with still pictures for anyone who turns motion or data use down */
const $$=q=>[...document.querySelectorAll(q)],films=$$('video[data-film]');
let held=matchMedia('(prefers-reduced-motion:reduce)').matches||!!navigator.connection?.saveData;
try{const k=localStorage.getItem('film');if(k)held=k==='held'}catch{}
const load=v=>{if(!v.getAttribute('src'))v.src='./film/'+v.dataset.film+(v.clientWidth<=560?'-s':'')+'.mp4'};
const label=()=>$$('.hold').forEach(b=>{b.textContent=held?'Play motion':'Pause motion'});
const sync=v=>{if(v.near&&!held){load(v);v.play()?.catch(e=>{if(e.name==='NotAllowedError'){held=true;label()}})}else if(v.getAttribute('src'))v.pause()};
const eye=new IntersectionObserver(es=>es.forEach(e=>{e.target.near=e.isIntersecting;sync(e.target)}),{rootMargin:'80px'});
films.forEach(v=>{v.muted=true;eye.observe(v)});label();
$$('.hold').forEach(b=>b.addEventListener('click',()=>{const v=b.parentNode.querySelector('#skyfilm');dispatchEvent(new Event('film-toggle'));if(v&&!held&&v.paused&&v.near){label();sync(v);return}held=!held;try{localStorage.setItem('film',held?'held':'play')}catch{}label();films.forEach(sync)}));
window.film={load,label,get held(){return held}};
}
