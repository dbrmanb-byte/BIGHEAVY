/* The dial and the sky film. Noon at the top, midnight at the bottom, as in the book. Needs watches.js and film.js first. */
{
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const pt=(h,r)=>{const a=(h-12)/24*2*Math.PI;return[(230+r*Math.sin(a)).toFixed(1),(230-r*Math.cos(a)).toFixed(1)]};
let cur;
const hourNow=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
const draw=()=>{const h=hourNow(),[x,y]=pt(h,196),[x0,y0]=pt(h,56);
$('#dial').innerHTML=W.map((w,i)=>{const s=i*6,[a,b]=pt(s,i===cur?186:176),[c,d]=pt(s+6,i===cur?186:176),r=i===cur?186:176,[tx,ty]=pt(s+3,116);
return `<path data-w="${i}" d="M230 230L${a} ${b}A${r} ${r} 0 0 1 ${c} ${d}Z" fill="${w.c}" stroke="#0F1226" stroke-width="3" opacity="${i===cur?1:.62}"/><g text-anchor="middle" fill="${w.k}" pointer-events="none"><text x="${tx}" y="${+ty-2}" font-family="Cormorant Garamond,Georgia,serif" font-size="25" font-weight="600">${w.n.split(' ')[0]}</text><text x="${tx}" y="${+ty+20}" font-family="Cormorant Garamond,Georgia,serif" font-size="21">Watch</text></g>`}).join('')+
`<g fill="#C9CDD6" font-family="Bricolage Grotesque,system-ui,sans-serif" font-size="16" text-anchor="middle"><text x="230" y="24">Noon</text><text x="230" y="448">Midnight</text><text x="20" y="235">6 AM</text><text x="440" y="235">6 PM</text></g><circle cx="230" cy="230" r="50" fill="#0F1226"/><path d="M230 194a36 36 0 0 1 0 72z" fill="#E0A52A"/><path d="M230 194a36 36 0 0 0 0 72 45 45 0 0 1 0-72z" fill="#C9CDD6"/><path d="M${x0} ${y0}L${x} ${y}" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#0F1226" stroke-width="2"/>`};
const pickW=i=>{cur=i;const w=W[i];draw();$$('#wbtn button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
$('#watch').innerHTML=`<p class="small">${w.n}, ${w.h}</p><h3 class="bt">${w.t}</h3><p>${w.a}</p><p style="margin-top:12px"><b>Two-minute practice:</b> ${w.p}</p>`};
$('#wbtn').innerHTML=W.map(w=>`<button type="button">${w.n}</button>`).join('');
$('#wbtn').addEventListener('click',e=>{const i=$$('#wbtn button').indexOf(e.target);if(i>=0){pickW(i);showWatch(i)}});
$('#dial').addEventListener('click',e=>{const p=e.target.closest('[data-w]');if(p){pickW(+p.dataset.w);showWatch(+p.dataset.w)}});
const tick=()=>{const w=W[Math.floor(hourNow()/6)],t=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
$('#clock').textContent=`It's ${t} where you are, in the ${w.n}.`;draw()};
pickW(Math.floor(hourNow()/6));tick();setInterval(tick,30000);
const sky=$('#skyfilm');let stopAt=null;
addEventListener('film-toggle',()=>{stopAt=null;sky.playbackRate=1});
/* the sky film is one whole day, midnight to midnight, so each watch is a quarter of it */
const stamp=()=>{const m=Math.floor(sky.currentTime/(sky.duration||8)*96)%96*15,h=Math.floor(m/60);$('#skytime').textContent=`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}, ${W[Math.floor(h/6)].n}`};
sky.addEventListener('timeupdate',()=>{if(stopAt!==null&&sky.currentTime>=stopAt){sky.pause();stopAt=null;sky.parentNode.querySelector('.hold').textContent='Play the whole day'}stamp()});
sky.addEventListener('seeked',stamp);stamp();
const showWatch=i=>{film.load(sky);film.label();const run=()=>{const q=sky.duration/4;if(film.held){sky.currentTime=q*(i+.5);return}stopAt=q*(i+1)-.3;sky.playbackRate=.5;sky.currentTime=q*i+.02;sky.play()?.catch(()=>{})};
const ready=()=>{const k=sky.seekable;if(!k||k.length&&k.end(0)>=sky.duration*.9||sky.src.startsWith('blob:'))return run();
/* a host that can't jump inside a film: fetch it whole, then jump */
fetch(sky.src).then(r=>r.blob()).then(b=>{sky.addEventListener('loadedmetadata',run,{once:true});sky.src=URL.createObjectURL(b)}).catch(run)};
if(sky.readyState>0)ready();else{sky.addEventListener('loadedmetadata',ready,{once:true});sky.load()}};
}
