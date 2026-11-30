import { $, $$, reduce, motionFrozen } from '../core/dom.js';
import { slots } from './business-content.js';

// Cards are normal document flow. No sticky positions, blur, scroll writes or snap engine.
for (const s of slots) {
 s.chapter.querySelector('.scroll-stack-card__shade')?.remove();
 const node=document.createElement('div');node.className='journey-node';node.setAttribute('aria-hidden','true');
 node.append(s.mark);s.slot.prepend(node);s.node=node;
 const liquid=document.createElement('span');liquid.className='fluid-wash';liquid.setAttribute('aria-hidden','true');s.chapter.querySelector('.stack-surface').append(liquid);
 const c=s.chapter;
 const point=e=>{const r=c.getBoundingClientRect();liquid.style.setProperty('--fx',`${(e.clientX-r.left)/r.width*100}%`);liquid.style.setProperty('--fy',`${(e.clientY-r.top)/r.height*100}%`)};
 c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!motionFrozen()){point(e);c.classList.add('fluid-hover')}});
 c.addEventListener('pointerleave',()=>c.classList.remove('fluid-hover'));
 c.addEventListener('pointerdown',e=>{if(e.button!==0||motionFrozen()||reduce.matches)return;point(e);c.classList.add('fluid-pressed')});
 const release=()=>c.classList.remove('fluid-pressed');c.addEventListener('pointerup',release);c.addEventListener('pointercancel',release);c.addEventListener('pointerleave',release);
}
export function goToStack(i){const s=slots[i];if(!s)return;requestAnimationFrame(()=>{if(motionFrozen())return;s.slot.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});});}
$$('a[href^="#niche-"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goToStack(Number(a.getAttribute('href').split('-').pop())-1)}));
