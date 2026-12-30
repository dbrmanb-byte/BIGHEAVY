/* The line on the front page that says which watch it is now. Needs watches.js first. */
{const e=document.getElementById('nowline'),tick=()=>{const d=new Date(),w=W[Math.floor(d.getHours()/6)];e.textContent=`Right now it's ${d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}, in the ${w.n}: ${w.t}.`};tick();setInterval(tick,30000)}
