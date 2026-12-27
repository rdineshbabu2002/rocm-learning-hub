const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav'),links=[...nav.querySelectorAll('a')];
const setOpen=o=>{nav.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o)};
menuBtn.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
links.forEach(a=>a.addEventListener('click',()=>setOpen(false)));
// Highlight the module currently on screen
const mods=links.map(a=>document.querySelector(a.getAttribute('href')));
const mark=()=>{let n=-1;mods.forEach((m,i)=>{if(m.getBoundingClientRect().top<innerHeight*.35)n=i});links.forEach((a,i)=>{a.classList.toggle('active',i===n);if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})};
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
