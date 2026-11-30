import { motionFrozen, reduce } from './dom.js';
const subscribers=new Set();let frame=0;
export function invalidate(){if(frame||document.hidden||motionFrozen())return;frame=requestAnimationFrame(()=>{frame=0;if(document.hidden||motionFrozen())return;for(const fn of subscribers)fn();});}
export function subscribe(fn){subscribers.add(fn);invalidate();return()=>subscribers.delete(fn)}
addEventListener('scroll',invalidate,{passive:true});addEventListener('resize',invalidate,{passive:true});document.addEventListener('realux:motion',invalidate);document.addEventListener('visibilitychange',invalidate);reduce.addEventListener('change',invalidate);
