// Theme switch: a small night-and-day window (skyline, sun that becomes a moon, lights that come on).
// The page change itself follows Skiper26's mask idea: the new theme is revealed from the knob with a soft, feathered edge.
import { $, reduce, motionFrozen } from '../core/dom.js';
const button=$('#theme');let transitioning=false;
button.className='theme-switch';button.setAttribute('role','switch');button.removeAttribute('title');
button.innerHTML='<svg class="ts-scene" viewBox="0 0 76 44" aria-hidden="true" preserveAspectRatio="none">'
 +'<g class="ts-stars"><circle cx="46" cy="10" r="1"/><circle cx="57" cy="17" r=".8"/><circle cx="64" cy="8" r="1.1"/><circle cx="52" cy="24" r=".7"/></g>'
 +'<path class="ts-city" d="M0 44V31h7v-5h8v7h5V23h9v10h7v-6h8v8h6V28h9v5h7v11Z"/>'
 +'<g class="ts-lights"><rect x="3" y="34" width="2" height="2.4"/><rect x="9.5" y="29" width="2" height="2.4"/><rect x="22" y="27" width="2" height="2.4"/><rect x="27" y="31" width="2" height="2.4"/><rect x="39" y="30" width="2" height="2.4"/><rect x="51" y="33" width="2" height="2.4"/><rect x="60" y="31" width="2" height="2.4"/></g>'
 +'</svg><span class="ts-knob" aria-hidden="true"><span class="ts-bite"></span></span>';
function apply(dark){
 delete document.documentElement.dataset.initialTheme;document.body.classList.toggle('dark',dark);
 button.setAttribute('aria-checked',String(dark));button.setAttribute('aria-label','Dark mode');
 document.querySelector('meta[name=theme-color]').content=dark?'#0E0E10':'#F2F2F5';
 try{localStorage.setItem('realux-theme',dark?'dark':'light')}catch{}
}
let dark=document.documentElement.dataset.initialTheme==='dark';try{dark=localStorage.getItem('realux-theme')==='dark'}catch{}
button.classList.add('no-anim');apply(dark);requestAnimationFrame(()=>requestAnimationFrame(()=>button.classList.remove('no-anim')));
button.addEventListener('click',async()=>{
 if(transitioning||motionFrozen())return;const next=!document.body.classList.contains('dark');
 if(reduce.matches||!document.startViewTransition){apply(next);return;}
 const r=button.querySelector('.ts-knob').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const reach=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+180;
 transitioning=true;button.setAttribute('aria-disabled','true');const root=document.documentElement;
 root.dataset.themeWipe='feather';root.style.setProperty('--theme-x',x+'px');root.style.setProperty('--theme-y',y+'px');root.style.setProperty('--theme-reach',Math.ceil(reach)+'px');
 try{const transition=document.startViewTransition(()=>apply(next));await transition.finished;}catch{if(document.body.classList.contains('dark')!==next)apply(next);}
 finally{transitioning=false;button.removeAttribute('aria-disabled');delete root.dataset.themeWipe;}
});
