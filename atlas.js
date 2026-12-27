'use strict';
(()=>{
 const hub=$('#levels');
 const pageLang=zh?'zh':'en';
 const t=x=>x[pageLang];
 const root=document.querySelector('link[rel="icon"]').getAttribute('href').split('mark.svg')[0];
 const path=document.body.classList.contains('home')?'./':'../';
 const local=location.protocol==='file:'?'index.html':'';

 const entry=new Map();
 for(const [k,d] of Object.entries(samples)){
  d.level_design.stages.forEach((s,i)=>entry.set(k+'-'+s.slug,{k,s,i,d}));
 }
 let current=hub.dataset.default,mode='concept',chosen=0;
 const tc=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
 const one=x=>$(x,hub),many=x=>all(x,hub);
 const photo=one('.photo img');
 const controls=one('.callouts');
 const targets=one('.spots');
 const pinButton=document.createElement('button');
 let hidePins=false;
 pinButton.className='hidepins';pinButton.setAttribute('aria-pressed','true');
 function mark(){
  pinButton.textContent=hidePins?(zh?'显示标注':'Show markers'):(zh?'隐藏标注':'Hide markers');
  pinButton.setAttribute('aria-pressed',String(!hidePins));
  targets.hidden=hidePins;
 }
 pinButton.onclick=()=>{hidePins=!hidePins;mark()};
 one('.plate').append(pinButton);mark();
 const active=(sel,ok)=>many(sel).forEach(el=>el.setAttribute('aria-pressed',String(ok(el))));
 const fromHash=()=>location.hash.slice(1);
 function point(idx){
  chosen=+idx;
  const {s}=entry.get(current);
  active('[data-point]',el=>+el.dataset.point===chosen);
  one('.detailText').textContent=t(s.details[chosen].detail);
 }
 function focusImage(){
  const {s,i,k}=entry.get(current);
  const foto=mode==='concept',drawing=mode==='figure';
  const markedStill=s.annotation_source==='prototype_still';
  const credit=drawing?(zh?'设计原图':'Design diagram'):foto&&!markedStill?(zh?'AI 概念图':'AI concept art'):entry.get(current).d.reference.build+(zh?' 实机':' gameplay');
  const url=root+(foto?s[s.annotation_source]:drawing?s.figure:s.prototype_still);
  one('[data-lens=concept]').textContent=markedStill?(zh?'实机标注':'Annotated'):(zh?'概念图':'Concept');
  one('[data-lens=still]').textContent=markedStill?(zh?'原始帧':'Still'):(zh?'实机帧':'Game frame');
  active('[data-lens]',el=>el.dataset.lens===mode);
  one('.credit').textContent=credit;
  targets.hidden=!foto||hidePins;pinButton.hidden=!foto;
  one('.plate').classList.toggle('drawing',drawing);
  const heading=t(s.name)+' · '+credit;
  photo.alt=heading;
  one('.photo').setAttribute('aria-label',(zh?'放大 · ':'Enlarge · ')+heading);
  if(photo.getAttribute('src')!==url){
   photo.classList.add('loading');
   photo.onload=()=>photo.classList.remove('loading');
   photo.src=url;
   if(photo.complete)photo.classList.remove('loading');
  }
  if(!foto)one('.annot').classList.add('textmode');
  else one('.annot').classList.remove('textmode');
  if(!foto){
   one('.detailText').textContent=drawing?t(s.staging):t(s.recovery);
   one('.annot').dataset.heading=drawing?(zh?'空间与视线':'Spatial design'):(zh?'设计中的失误与恢复':'Recovery in the GDD');
  } else point(chosen);
 }
 function paint(id){
  const {s,d,k,i}=entry.get(id);
  current=id;chosen=0;
  for(const key of Object.keys(samples))hub.classList.toggle(key,key===k);
  active('[data-game]',el=>el.dataset.game===k);
  many('[data-line]').forEach(el=>{el.hidden=el.dataset.line!==k});
  active('[data-stop]',el=>el.dataset.stop===id);
  if(!hub.dataset.id)one('h2').textContent=k!=='ridgewind'?(zh?'关卡设计':'Level design'):(zh?'赛道设计':'Track design');
  one('.pageNo').textContent=(zh?'核心玩法和设计大纲　§ ':'Design outline　§ ')+s.section;
  one('.stagename').textContent=t(s.name);
  one('.themes b').textContent=t(s.theme);
  one('.themes span span').textContent=t(s.light);
  one('.goal').textContent=t(s.goal);
  controls.replaceChildren();targets.replaceChildren();
  const seq=one('.beatlist');
  seq.replaceChildren(...s.beats.map((v,j)=>{const a=document.createElement('li');a.textContent=t(v);return a;}));
  s.details.forEach((note,j)=>{
   const pin=document.createElement('button'),label=document.createElement('button');
   pin.className='pin';
   const holder=document.createElement('div');
   holder.className='pinholder';
   holder.style.left=note.x_pct+'%';holder.style.top=note.y_pct+'%';
   holder.style.setProperty('--side',note.x_pct>50?-1:1);
   holder.style.setProperty('--up',note.y_pct<34?1:-1);
   pin.dataset.point=label.dataset.point=j;
   pin.textContent=j+1;
   pin.setAttribute('aria-label',t(note.label));
   const badge=document.createElement('b');badge.textContent=j+1;
   label.append(badge,document.createTextNode(t(note.label)));
   controls.append(label);holder.append(pin);targets.append(holder);
  });
  const tcode=tc(s.prototype_at_s);
  one('[data-play-scene] span').textContent=(zh?'实机 ':'Play ')+tcode;
  one('[data-play-scene]').title=t(s.prototype_topic);
  one('.booklink').href=path+k+'/gdd/'+local+'#'+(zh?'gdd--'+s.section.replace('.','')+'-'+s.name.zh:s.slug);
  focusImage();
  const alt=$('header .lang');
  if(alt)alt.hash=location.hash==='#'+id?id:'';
 }
 function move(id,scroll=false){
  if(!entry.has(id))return;
  if(location.protocol!=='file:')history.replaceState(null,'','#'+id);
  else if(location.hash!=='#'+id)location.hash=id;
  paint(id);
  if(scroll)hub.scrollIntoView({block:'start'});
 }
 function step(dir){
  const {k,i,d}=entry.get(current);
  const a=d.level_design.stages;
  move(k+'-'+a[(i+dir+a.length)%a.length].slug);
 }
 all('[data-jump]').forEach(link=>link.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();mode='concept';move(link.dataset.jump,true);
  one('[data-stop][aria-pressed=true]').focus({preventScroll:true});
 });
 hub.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el)return;
  const a=el.dataset;
  if(a.stop)move(a.stop);
  if(a.game&&entry.get(current).k!==a.game){
   const keep=+one('[data-stop][aria-pressed=true]').querySelector('small').textContent;
   const lst=samples[a.game].level_design.stages;
   move(a.game+'-'+lst[Math.min(keep-1,lst.length-1)].slug);
  }
  if(a.skip)step(+a.skip);
  if(a.point!==undefined){if(hidePins){hidePins=false;mark()}point(a.point)}
  if(a.lens){mode=a.lens;focusImage()}
  if(a.playScene!==undefined){
   const {d,s}=entry.get(current);
   const v=document.createElement('video');
   v.controls=true;v.playsInline=true;v.src=root+d.reference.video;
   const at=s.prototype_at_s;
   v.currentTime=at;
   const title=d.reference.build+'　/　'+t(s.prototype_topic)+'　·　'+tc(at);
   reveal(title,v);play(v);
  }
 });
 hub.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  const b=e.target.closest('[data-stop],[data-point]');if(!b)return;
  const diff=e.key==='ArrowRight'?1:-1;
  e.preventDefault();
  if(b.dataset.stop){step(diff);one('[data-stop][aria-pressed=true]').focus({preventScroll:true})}
  else{point((chosen+3+diff)%3);one((b.classList.contains('pin')?'.spots':'.callouts')+' [aria-pressed=true]').focus({preventScroll:true})}
 });
 function openHash(){
  if(entry.has(fromHash())){
   if(current!==fromHash())paint(fromHash());
   hub.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 paint(entry.has(fromHash())?fromHash():current);
 window.addEventListener('hashchange',openHash);
 if(entry.has(fromHash()))requestAnimationFrame(openHash);
 const langSwitch=$('header .lang');
 langSwitch.addEventListener('click',()=>{langSwitch.hash=location.hash});
})();
