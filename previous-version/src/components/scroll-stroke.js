// Skiper UI / Skiper19: the supplied scribble is the opening contour. The stroke is never painted as a track.
// A "trail" is a short window of a path that follows scroll: a thin tail, a bold head, rubbed out behind it.
// After the opening, the pen weaves freely from edge to edge down the page. It is not aimed at any icon.
import { clamp } from '../core/dom.js';
const opening = 'M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655';
const NS='http://www.w3.org/2000/svg';
export function openingPath(w,end){
 const sx=w*.93/1278, sy=Math.min(sx,Math.max(1,end-70)/570), ox=w*.035, oy=10;
 let i=0;const d=opening.replace(/-?\d+(?:\.\d+)?/g,n=>String(Math.round((Number(n)*(i++%2===0?sx:sy)+(i%2===1?ox:oy))*100)/100));
 const x=953.797*sx+ox,y=561.655*sy+oy;
 return `${d} C ${x} ${y+(end-y)*.5} ${w*.5} ${end-28} ${w*.5} ${end}`;
}
// Long flowing, alternating curves between stops. `reach` is how far the curve may swing from the centre line.

// A small seeded generator keeps the hand-made wobble the same on every load and every device.
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}

// The weave: wide, unequal sweeps from one side of the screen to the other, always travelling downwards.
// Sweeps meet the edges with a vertical tangent, so the turns are soft; some overshoot the screen a little.
// Because y never goes backwards, scroll position maps cleanly onto the pen: map(y) is the distance along the path at height y.
export function weave(w,startY,endY,phone,seed=11){
 const r=rng(seed),c=w/2,segs=[];
 let p=[c,startY],tan=[0,1],side=r()<.5?-1:1;
 while(p[1]<endY+300){
  const dy=(phone?170:210)+r()*(phone?110:130),reach=c*(.86+r()*.26);
  const a=dy*(.3+r()*.18),b=dy*(.3+r()*.18),p1=[c+side*reach,p[1]+dy];
  const c1=[p[0]+tan[0]*a,p[1]+tan[1]*a];
  const lean=(r()-.5)*w*.05,c2=[p1[0]+lean,p1[1]-b];
  segs.push([p,c1,c2,p1]);
  // Next sweep leaves in the direction this one arrived, so the line has no corners.
  const vx=p1[0]-c2[0],vy=p1[1]-c2[1],n=Math.hypot(vx,vy)||1;tan=[vx/n,vy/n];p=p1;side*=-1;
 }
 const f=n=>Math.round(n*10)/10;
 const d=`M ${f(segs[0][0][0])} ${f(segs[0][0][1])} `+segs.map(([,c1,c2,p1])=>`C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p1[0])} ${f(p1[1])}`).join(' ');
 // Arc length against height, from the same curves (no DOM measuring).
 const ys=[startY],ds=[0];let len=0,last=segs[0][0];
 for(const [p0,c1,c2,p1] of segs)for(let i=1;i<=40;i++){
  const t=i/40,u=1-t,x=u*u*u*p0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*p1[0],y=u*u*u*p0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*p1[1];
  len+=Math.hypot(x-last[0],y-last[1]);last=[x,y];ys.push(y);ds.push(len);
 }
 const map=y=>{
  if(y<=ys[0])return 0;if(y>=ys[ys.length-1])return len;
  let lo=0,hi=ys.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(ys[mid]<=y)lo=mid;else hi=mid;}
  const t=(y-ys[lo])/Math.max(1e-6,ys[hi]-ys[lo]);return ds[lo]+(ds[hi]-ds[lo])*t;
 };
 return {d,len,map};
}

// A tapered trail: SLICES overlapping dashes of one path, each a little thicker than the one behind it.
const SLICES=36;
export function createTrail(parent,d,{start,end,width,len,map}){
 const group=document.createElementNS(NS,'g');group.setAttribute('class','ribbon-trail');
 const parts=Array.from({length:SLICES},(_,k)=>{
  const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','ribbon-ink');if(len)p.setAttribute('pathLength',String(len));
  p.style.strokeWidth=(width*(.14+.86*Math.pow((k+1)/SLICES,1.45))).toFixed(2)+'px';p.style.visibility='hidden';group.append(p);return p;
 });
 parent.append(group);
 const total=len||parts[0].getTotalLength();let key='';
 const toDistance=map||(y=>total*clamp((y-start)/Math.max(1,end-start)));
 // headY / tailY are page positions: the pen sits at headY and the tail trails a fixed distance behind it.
 function update(headY,tailY){
  const d1=toDistance(headY),d0=toDistance(tailY);
  const k=Math.round(d0*4)+'|'+Math.round(d1*4);if(k===key)return;key=k;
  const run=d1-d0;
  if(!(run>.8)){for(const p of parts)p.style.visibility='hidden';return;}
  const part=run/SLICES;
  parts.forEach((p,n)=>{
   p.style.visibility='visible';
   p.style.strokeDasharray=`${part+.6} ${total*2+10}`;p.style.strokeDashoffset=String(-(d0+part*n-.3));
  });
 }
 return {len:total,group,update,remove:()=>group.remove()};
}
