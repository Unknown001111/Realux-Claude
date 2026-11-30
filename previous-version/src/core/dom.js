export const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
export const chapters=$$('.chapter'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
export function curve(points){let s=`M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;for(let i=0;i<points.length;i++){let a=points[(i+points.length-1)%points.length],b=points[i],c=points[(i+1)%points.length],d=points[(i+2)%points.length];let x1=b[0]+(c[0]-a[0])/6,y1=b[1]+(c[1]-a[1])/6,x2=c[0]-(d[0]-b[0])/6,y2=c[1]-(d[1]-b[1])/6;s+=`C${x1.toFixed(2)} ${y1.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;}return s+'Z';}

export const motionFrozen=()=>document.documentElement.dataset.motionFrozen==='true';
