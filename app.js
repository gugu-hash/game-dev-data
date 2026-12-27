'use strict';
const $=(s,c=document)=>c.querySelector(s),all=(s,c=document)=>Array.from(c.querySelectorAll(s));
const zh=document.documentElement.lang.startsWith('zh');
const dlg=$('#pop'), view=$('#viewer'), master=$('#master');
function press(button,selector,root=document) {
 all(selector,root).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}
function reveal(title,child,compact=false) {
 if(master) master.pause();
 $('.dialoghead strong').textContent=title;
 view.replaceChildren(child);
 dlg.classList.toggle('compact',compact);
 document.body.classList.add('open');
 dlg.showModal();dlg.scrollTop=0;
}
function play(v) {v.play().catch(()=>{v.controls=true;});}
dlg.addEventListener('close',()=>{
 const movie=$('video',view);
 if(movie){movie.pause();movie.removeAttribute('src');movie.load();}
 view.replaceChildren();
 document.body.classList.remove('open');
});
$('[data-close]').onclick=()=>dlg.close();
dlg.addEventListener('click',evt=>{
 const {x,y,width,height}=dlg.getBoundingClientRect();
 if (evt.target===dlg && (evt.clientX<x||evt.clientX>x+width||evt.clientY<y||evt.clientY>y+height))dlg.close();
});
all('[data-video]').forEach(b=>b.onclick=()=>{
 const v=document.createElement('video');
 v.playsInline=true;v.controls=true;v.src=b.dataset.video;
 reveal(b.dataset.title,v);
 play(v);
});
all('[data-image]').forEach(b=>b.onclick=()=>{
 const src=$('img',b),img=new Image();
 img.src=src.src;img.alt=src.alt;
 img.onclick=()=>img.classList.toggle('full');
 reveal(src.alt+(zh?'　·　点击图片缩放':' · Click to zoom'),img);
});
const samples=JSON.parse($('#samples').textContent);
all('[data-json]').forEach(b=>b.onclick=()=>{
 const k=b.dataset.json, target=$('[data-trace="'+k+'"]');
 const id=Number($('[data-step][aria-pressed=true]',target).dataset.step);
 const pre=document.createElement('pre');
 pre.textContent=JSON.stringify(samples[k].reference.sampled_events[id],null,2);
 reveal(k+'.json  /  reference.sampled_events['+id+']', pre, true);
});
all('[data-select]').forEach(b=>b.onclick=()=>{
 press(b,'[data-select]');
 all('[data-trace]').forEach(p=>p.hidden=p.dataset.trace!==b.dataset.select);
 for(const key of Object.keys(samples))$('#trace').classList.toggle(key,key===b.dataset.select);
});
all('[data-step]').forEach(b=>b.onclick=()=>{
 const panel=b.closest('.trace');
 press(b,'[data-step]',panel);
 all('[data-view]',panel).forEach(v=>v.hidden=v.dataset.view!==b.dataset.step);
});
function showTab(b) {
 press(b,'[data-tab]');
 all('.tabpanel').forEach(s=>s.hidden=s.id!==b.dataset.tab);
}
all('[data-tab]').forEach(b=>b.onclick=()=>{
 showTab(b);
 if(location.protocol!=='file:') history.replaceState(null,'','#'+b.dataset.tab);
});
function startTab(){
 const tab=all('[data-tab]').find(t=>'#'+t.dataset.tab===location.hash);
 if(tab) {showTab(tab);$('#brief').scrollIntoView({behavior:'instant'});}
}
if(master){
 startTab();
 window.addEventListener('hashchange',startTab);
 const overlay=$('.centerplay'),chapters=all('[data-time]');
 master.addEventListener('playing',()=>{overlay.hidden=true;});
 master.addEventListener('ended',()=>{overlay.hidden=false;});
 overlay.onclick=()=>play(master);
 chapters.forEach(b=>b.onclick=()=>{
  master.currentTime=Number(b.dataset.time);press(b,'[data-time]');play(master);
 });
 master.addEventListener('timeupdate',()=>{
  const b=chapters.filter(b=>Number(b.dataset.time)<=master.currentTime).pop();
  if(b && b.getAttribute('aria-pressed')!=='true'){
   press(b,'[data-time]');
   const rail=b.parentElement;
   if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=b.offsetLeft-rail.offsetLeft;
  }
 });
 const btn=$('[data-share]');
 btn.onclick=async()=>{
  const link=new URL($('link[rel=canonical]').href);
  link.hash='';link.search='';link.pathname=link.pathname.replace(/index\.html$/,'');
  try{
   await navigator.clipboard.writeText(link.href);
   $('#notice').textContent=zh?'案例链接已复制':'Link copied';
   setTimeout(()=>$('#notice').textContent='',2500)
  }catch{window.prompt(zh?'复制链接':'Copy link',link.href)}
 };
}
if(location.protocol==='https:'||location.protocol==='http:'){
 all('a[href*="index.html"]').forEach(a=>a.href=a.href.replace(/index\.html(?=#|$)/,''));
}
if(location.protocol==='file:'){
 all('a[download$=".json"]').forEach(a=>{
  const key=a.download.replace('.json','');
  const data=new Blob([JSON.stringify(samples[key],null,2)+'\n'],{type:'application/json'});
  a.href=URL.createObjectURL(data);
 });
}

// A still identifies a moment in the edited clip, separate from the game clock.
for (const panel of all('[data-trace]')) {
 const sample = samples[panel.dataset.trace].reference;
 const button = $('[data-replay]', panel);
 const clip = new URL(sample.video, $('link[rel=icon]').href);
 function syncReplay() {
  const i = +$('[data-step][aria-pressed=true]', panel).dataset.step;
  const event = sample.sampled_events[i];
  const at = event.event_video_s ?? event.illustrative_frame_s;
  const time = [Math.floor(at/60), Math.floor(at%60)].map(n => String(n).padStart(2,'0')).join(':');
  $('small',button).textContent = time;
  button.onclick = () => {
   const video = document.createElement('video');
   video.controls = true;
   video.playsInline = true;
   video.src = clip.href;
   video.currentTime = Math.max(0, at - 1.25);
   reveal(sample.build + '　/　' + (zh ? event.action.zh : event.action.en) + '　·　' + time, video);
   play(video);
  };
 }
 all('[data-step]', panel).forEach(b=>b.addEventListener('click', syncReplay));
 syncReplay();
}
