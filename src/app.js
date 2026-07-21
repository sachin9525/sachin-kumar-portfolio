const root=document.documentElement,nav=document.querySelector('#nav'),menu=document.querySelector('#menu'),links=document.querySelector('#navlinks'),theme=document.querySelector('#theme');
const saved=localStorage.getItem('theme');if(saved==='dark'||(!saved&&matchMedia('(prefers-color-scheme: dark)').matches))root.classList.add('dark');
const sync=()=>{if(theme)theme.textContent=root.classList.contains('dark')?'☀':'◐'};sync();
theme?.addEventListener('click',()=>{root.classList.toggle('dark');localStorage.setItem('theme',root.classList.contains('dark')?'dark':'light');sync()});
addEventListener('scroll',()=>nav.classList.toggle('nav-glass',scrollY>20));
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.textContent=open?'×':'☰';menu.setAttribute('aria-expanded',open)});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.textContent='☰'}));
