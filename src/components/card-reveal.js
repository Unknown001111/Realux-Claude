import { clamp, smooth, reduce } from '../core/dom.js';
import { subscribe, invalidate } from '../core/motion.js';
import { slots } from './business-content.js';
// Native document flow: the layout boxes never move. Only the entering panel's
// crop and compositor transform change. Each panel is revealed from its own edge.
let dirty=true, bounds=[];const last=[];
function measure(){bounds=slots.map(({slot,chapter})=>{const r=slot.getBoundingClientRect();return {top:r.top+scrollY+chapter.offsetTop,height:chapter.offsetHeight}});dirty=false;}
const ro=new ResizeObserver(()=>{dirty=true;invalidate()});slots.forEach(({slot})=>ro.observe(slot));
addEventListener('resize',()=>{dirty=true;invalidate()},{passive:true});
subscribe(()=>{if(dirty)measure();const y=scrollY,h=innerHeight;for(let i=0;i<slots.length;i++){const {chapter}=slots[i],b=bounds[i];const distance=Math.min(b.height*.48,h*.34);const p=reduce.matches||chapter.contains(document.activeElement)?1:clamp((y+h-b.top+distance*.12)/Math.max(1,distance));const step=Math.round(p*120)/120;if(last[i]===step)continue;last[i]=step;const t=smooth(step);chapter.style.setProperty('--card-reveal',t);chapter.style.setProperty('--card-crop',`${(1-t)*72}%`);chapter.style.setProperty('--card-shift',`${(1-t)*(innerWidth<768?24:64)*(i%2?1:-1)}px`);chapter.classList.toggle('enter-from-right',i%2===1);chapter.classList.toggle('is-entering',step<1);}});
slots.forEach(({chapter},i)=>chapter.addEventListener('focusin',()=>{last[i]=-1;invalidate()}));
