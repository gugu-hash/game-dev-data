'use strict';
(()=>{
const q=sel=>document.querySelector(sel);
const doc=document.documentElement,locations=Array.from(document.querySelectorAll('#directory nav a'));
const progress=q('#progress'),dir=q('#directory'),mobile=q('.toc-mobile button'),sections=locations.map(el=>q(el.hash));
const zh=doc.lang.startsWith('zh'),lang=q('.lang');
const gallery=q('#plate'),preview=q('#plate img');
let current=-1;
if(location.protocol!=='file:'){
 document.querySelectorAll('a[href*="index.html"]').forEach(el=>el.href=el.href.replace(/index\.html(?=#|$)/,''));
}
function position(){
 const edge=window.innerWidth<=920?130:102;
 let index=0;
 for(let i=0;i<sections.length;i++){if(sections[i].getBoundingClientRect().top<=edge)index=i}
 progress.style.transform='scaleX('+Math.min(1,window.scrollY/Math.max(1,doc.scrollHeight-window.innerHeight))+')';
 if(index===current)return;
 current=index;
 locations.forEach((a,i)=>{a.classList.toggle('active',i===index);if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 const target=locations[current];
 if(window.innerWidth>920&&target.offsetParent){
   const node=target.getBoundingClientRect(),box=dir.getBoundingClientRect();
   if(node.bottom>box.bottom-50||node.top<box.top+10)dir.scrollTop+=node.top-box.top-Math.max(25,box.height/2);
 }
 lang.hash=target.hash;
 q('.toc-mobile span').textContent=(zh?'目录　/　':'Contents　/　')+target.textContent;
}
function menu(value){
 dir.classList.toggle('visible',value);
 mobile.setAttribute('aria-expanded',String(value));
}
mobile.onclick=()=>menu(!dir.classList.contains('visible'));
document.addEventListener('click',e=>{if(!mobile.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
for(const el of document.querySelectorAll('[data-image]')){
 el.onclick=()=>{
  const img=el.querySelector('img');
  preview.src=img.src;preview.alt=img.alt;preview.classList.remove('full');
  q('#plate span').textContent=img.alt;
  gallery.showModal();gallery.scrollTo(0,0);document.body.classList.add('open');
 }
}
gallery.addEventListener('click',e=>{if(e.target===gallery||e.target.closest('button'))gallery.close()});
preview.onclick=()=>preview.classList.toggle('full');
gallery.addEventListener('close',()=>document.body.classList.remove('open'));
window.addEventListener('scroll',position,{passive:true});
window.addEventListener('resize',position);
window.addEventListener('hashchange',position);
lang.addEventListener('click',position);
function locate(){const el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView({behavior:'instant'});position()}
window.addEventListener('load',locate,{once:true});
position()
})();
