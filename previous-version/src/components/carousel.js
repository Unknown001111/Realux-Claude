import { $, clamp, curve, reduce, motionFrozen } from '../core/dom.js';
import { states } from '../data/morph-shapes.js';
import { sourceListings, stockAssets } from '../data/listings.js';
import { showDetail } from './viewer.js';

// The same DOM element is the rendered image, focus target and pointer hit target.
// One signed phase drives both rows and both logos; no second renderer or timers.
const mod=(n,m)=>((n%m)+m)%m;
const upper=$('#upperMark'), lower=$('#lowerMark'), stage=$('#galleryStage');
for(const mark of [upper,lower]) mark.querySelector('path').setAttribute('d',states[0].map(curve).join(' '));
let phase=0, direction=1, velocity=0, raf=0, last=0, dirty=true, drag=null, paused=false;
let heroVisible=true, keyboardFocus=false;
const rows=[];
function wake(){if(!raf&&!motionFrozen()&&!document.hidden)raf=requestAnimationFrame(tick)}
function invalidate(){dirty=true;wake()}
function paint(row){
 const local=phase*row.sign, center=Math.floor(local), radius=Math.ceil(row.width/(2*row.step))+2;
 const live=new Set();
 for(let slot=center-radius;slot<=center+radius;slot++){
  const b=row.buttons[mod(slot,row.buttons.length)];live.add(b);
  const x=row.width/2+(slot-local)*row.step;
  const rel=clamp((x-row.width/2)/(row.width/2),-1.2,1.2);
  const bend=rel*rel*row.height*.135*(-row.sign);
  const tilt=rel*row.sign*7;
  const scale=1-Math.min(.065,Math.abs(velocity)*.018);
  b.hidden=false;
  b.style.transform=`translate3d(${(x-row.cardW/2).toFixed(2)}px,${(row.height/2-row.cardH/2+bend).toFixed(2)}px,0) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
  b.tabIndex=Math.abs(x-row.width/2)<row.width/2-row.cardW*.15?0:-1;
  b.dataset.slot=String(slot);
 }
 for(const b of row.buttons)if(!live.has(b)){b.hidden=true;b.tabIndex=-1;}
}
function tick(now){raf=0;if(motionFrozen()||document.hidden){last=0;return;}
 const dt=last?Math.min((now-last)/1000,.05):0;last=now;
 const autoplay=heroVisible&&!paused&&!reduce.matches&&!drag&&!keyboardFocus;
 if(!drag&&heroVisible){const target=autoplay?direction*.50:0;const next=reduce.matches?0:target+(velocity-target)*Math.exp(-dt*10);if(Math.abs(next)>.001||Math.abs(velocity)>.001){phase+=(next+velocity)*.5*dt;velocity=next;dirty=true;}else velocity=0;}
 if(Math.abs(phase)>1500)phase%=15;
 if(dirty){const angle=mod(phase*36,360);upper.style.transform=`rotate(${angle}deg)`;lower.style.transform=`rotate(${-angle}deg)`;for(const row of rows)if(row.visible)paint(row);stage.dataset.phase=phase.toFixed(4);stage.dataset.direction=String(direction);dirty=false;}
 if(autoplay||drag||Math.abs(velocity)>.001&&heroVisible)wake();else last=0;
}
function nudge(row,delta){if(motionFrozen()||!delta)return;const signed=delta*row.sign;phase+=signed;direction=Math.sign(signed);velocity=0;invalidate();}
const indices=[[0,2,4,6,8],[1,3,5,7,10]];
for(const [k,ids] of indices.entries()){
 const el=$('#flexRow'+(k+1)),track=el.querySelector('.flex-fallback');el.querySelector('canvas')?.remove();
 const row={el,track,sign:k===0?1:-1,items:ids.map(i=>sourceListings[i]),buttons:[],width:1,height:1,step:1,cardW:1,cardH:1,visible:false,suppressUntil:0};rows.push(row);
 for(let i=0;i<15;i++){
  const index=i%5,listing=row.items[index],b=document.createElement('button');b.type='button';b.className='flex-image';b.dataset.item=index;b.setAttribute('aria-label',listing.dataset.title+' — '+listing.dataset.niche);b.append(listing.querySelector('.art').cloneNode(true));b.hidden=true;b.tabIndex=-1;
  b.addEventListener('click',e=>{if(e.detail&&performance.now()<row.suppressUntil)return;showDetail(listing,{element:b.querySelector('.art'),event:e,row,index});});track.append(b);row.buttons.push(b);
 }
 row.rectFor=(index,left)=>{const found=row.buttons.filter(b=>!b.hidden&&Number(b.dataset.item)===index).map(b=>b.querySelector('.art').getBoundingClientRect()).sort((a,b)=>Math.abs(a.left-left)-Math.abs(b.left-left));return found[0]};
 const measure=()=>{row.width=el.clientWidth||1;row.height=el.clientHeight||1;row.cardW=clamp((row.width-32)/5.15,86,240);row.cardH=Math.min(row.height*.73,row.cardW*1.12);row.step=row.cardW+clamp(row.width*.012,9,17);for(const b of row.buttons){b.style.width=row.cardW+'px';b.style.height=row.cardH+'px'}invalidate()};
 new ResizeObserver(measure).observe(el);measure();
 new IntersectionObserver(([entry])=>{row.visible=entry.isIntersecting;invalidate()},{rootMargin:'120px'}).observe(el);
 el.addEventListener('dragstart',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||motionFrozen()||drag)return;row.suppressUntil=0;drag={row,id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:performance.now(),speed:0,active:false};velocity=0;wake()});
 // Window listeners keep a drag alive even if the pointer leaves the carousel.
 window.addEventListener('pointermove',e=>{const d=drag;if(!d||d.row!==row||d.id!==e.pointerId)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.active){if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){drag=null;wake();return}if(Math.abs(dx)<5)return;d.active=true;row.el.classList.add('is-dragging');try{el.setPointerCapture(e.pointerId)}catch{}}const now=performance.now(),delta=(d.lastX-e.clientX)/row.step*row.sign;const dt=Math.max(.008,(now-d.lastT)/1000);if(Math.abs(delta)>.0001){phase+=delta;direction=Math.sign(delta);d.speed=clamp(delta/dt,-4,4);velocity=d.speed;dirty=true;}d.lastX=e.clientX;d.lastT=now;wake();},{passive:true});
 const finish=e=>{const d=drag;if(!d||d.row!==row||d.id!==e.pointerId)return;drag=null;el.classList.remove('is-dragging');if(d.active){row.suppressUntil=performance.now()+300;velocity=e.type==='pointerup'&&performance.now()-d.lastT<100?d.speed:0;}if(el.hasPointerCapture(e.pointerId))try{el.releasePointerCapture(e.pointerId)}catch{}invalidate()};
 for(const name of ['pointerup','pointercancel'])window.addEventListener(name,finish,{passive:true});el.addEventListener('lostpointercapture',e=>{if(e.target===el)finish(e)});
 el.addEventListener('click',e=>{if(e.detail&&performance.now()<row.suppressUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
 el.addEventListener('wheel',e=>{if(e.ctrlKey||(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY)))return;e.preventDefault();nudge(row,(e.deltaX||e.deltaY)/row.step);},{passive:false});
 el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();nudge(row,e.key==='ArrowRight'?1:-1);}else if(e.key==='Enter'&&e.target===el){e.preventDefault();const index=mod(Math.round(phase*row.sign),5);showDetail(row.items[index],{rect:row.rectFor(index,el.getBoundingClientRect().left+row.width/2),row,index});}});
 el.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){keyboardFocus=true;velocity=0;wake()}});el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget)){keyboardFocus=false;wake()}});
}
const driveObserver=new IntersectionObserver(entries=>{for(const e of entries)e.target.dataset.driveVisible=String(e.isIntersecting);heroVisible=[$('#arrival'),stage].some(e=>e.dataset.driveVisible==='true');if(!heroVisible)velocity=0;invalidate()});driveObserver.observe($('#arrival'));driveObserver.observe(stage);
$('#pauseMotion').addEventListener('click',()=>{paused=!paused;$('#pauseMotion').setAttribute('aria-pressed',String(paused));$('#pauseMotion').textContent=paused?'Resume motion':'Pause motion';if(paused)velocity=0;invalidate()});
reduce.addEventListener('change',()=>{velocity=0;invalidate()});
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}invalidate()});
document.addEventListener('realux:motion',()=>{last=0;if(motionFrozen()){if(raf)cancelAnimationFrame(raf);raf=0;drag=null;for(const row of rows)row.el.classList.remove('is-dragging');}else {velocity=0;invalidate()}});
// Decode each stock asset once; image upgrades never rebuild or reset the belt.
let started=false;async function loadPhotos(){if(started)return;started=true;const jobs=sourceListings.slice(2).map((listing,i)=>({listing,id:stockAssets[i]}));async function worker(){while(jobs.length){const {listing,id}=jobs.shift();const img=new Image();img.alt='';img.decoding='async';img.src='https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=640&q=75';try{await img.decode();if(motionFrozen())await new Promise(resolve=>{const on=()=>{if(!motionFrozen()){document.removeEventListener('realux:motion',on);resolve()}};document.addEventListener('realux:motion',on)});img.className='stock-photo';listing.querySelector('.art').append(img);const chapter=listing.closest('.chapter'),index=[...chapter.querySelectorAll('.listing')].indexOf(listing),tile=chapter.querySelector('.bounce-fan')?.children[index];if(tile)tile.replaceChildren(img.cloneNode());for(const row of rows){const i=row.items.indexOf(listing);if(i!==-1)for(const b of row.buttons)if(Number(b.dataset.item)===i)b.querySelector('.art').append(img.cloneNode());}}catch{}}}await Promise.all([worker(),worker()]);}
const photos=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){loadPhotos();photos.disconnect()}},{rootMargin:'300px'});photos.observe(stage);photos.observe($('#businessField'));wake();
