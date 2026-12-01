import { clamp, mix, smooth, curve, reduce } from '../core/dom.js';
import { states } from '../data/morph-shapes.js';
import { stack, slots } from './business-content.js';
import { subscribe, invalidate } from '../core/motion.js';
import { openingPath, weave, createTrail } from './scroll-stroke.js';
import { createNameIntro } from './scroll-characters.js';
const ns='http://www.w3.org/2000/svg';
const svg=document.createElementNS(ns,'svg');svg.classList.add('journey-ribbon');svg.setAttribute('aria-hidden','true');stack.prepend(svg);
const lead=document.createElement('header');lead.className='ribbon-intro';lead.innerHTML='<h2>Browse by trade</h2>';stack.prepend(lead);
const defs=document.createElementNS(ns,'defs');svg.append(defs);
const architecture=document.createElementNS(ns,'g');svg.append(architecture);
const trails=[];let dirty=true,top=0,stops=[];
const nodes=slots.map((s,i)=>{
 s.mark.remove();
 const intro=createNameIntro(s.title);
 const clip=document.createElementNS(ns,'clipPath');clip.id=`route-stop-clip-${i}`;clip.setAttribute('clipPathUnits','userSpaceOnUse');const rect=document.createElementNS(ns,'rect');rect.setAttribute('x','-12');rect.setAttribute('y','-12');rect.setAttribute('width','124');rect.setAttribute('height','0');clip.append(rect);defs.append(clip);
 const group=document.createElementNS(ns,'g');group.setAttribute('clip-path',`url(#${clip.id})`);group.style.visibility='hidden';svg.append(group);
 const halos=states[i+1].map(()=>{const p=document.createElementNS(ns,'path');p.setAttribute('class','ribbon-halo');group.append(p);return p});
 const paths=states[i+1].map(()=>{const p=document.createElementNS(ns,'path');p.setAttribute('class','ribbon-contour');group.append(p);return p});
 return {s,intro,group,rect,paths,halos,last:-1,named:false};
});
function stripPoints(shape,k,count,half){const lo=5+90*k/count,hi=5+90*(k+1)/count,w=half*2,h=hi-lo,per=2*(w+h);const raw=shape.map((_,j)=>{const d=j/shape.length*per;return d<w?[50-half+d,lo]:d<w+h?[50+half,lo+d-w]:d<2*w+h?[50+half-(d-w-h),hi]:[50-half,hi-(d-2*w-h)];});let best=raw,score=Infinity;for(const direction of [1,-1])for(let shift=0;shift<raw.length;shift++){let error=0;for(let j=0;j<raw.length;j++){const q=raw[(shift+direction*j+raw.length)%raw.length],p=shape[j];error+=(q[0]-p[0])**2+(q[1]-p[1])**2;}if(error<score){score=error;best=shape.map((_,j)=>raw[(shift+direction*j+raw.length)%raw.length]);}}return best;}

// Geometry. After the supplied opening scribble the pen weaves freely from edge to edge, always travelling down.
// It is not aimed at the icons: each business reveals itself from scroll position alone.
function measure(){
 const box=stack.getBoundingClientRect(),w=box.width,c=w/2,h=stack.offsetHeight;top=box.top+scrollY;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 for(const t of trails)t.remove();trails.length=0;
 const phone=innerWidth<768,width=phone?14:Math.max(18,Math.min(26,innerWidth*.017));
 stops=nodes.map(n=>{const r=n.s.node.getBoundingClientRect();return {y:r.top-box.top+r.height/2,size:r.width}});
 const firstTop=nodes[0].s.slot.getBoundingClientRect().top-box.top,open=Math.max(280,firstTop-24);
 // the supplied scribble has tight loops, so its stroke is lighter
 trails.push(Object.assign(createTrail(svg,openingPath(w,open),{start:0,end:open,width:phone?11:width*.8}),{tail:.5}));
 const plates=slots.map(({slot})=>slot.getBoundingClientRect());
 architecture.replaceChildren();
 let mask=defs.querySelector('#slab-occlusion');
 if(!mask){mask=document.createElementNS(ns,'mask');mask.id='slab-occlusion';mask.setAttribute('maskUnits','userSpaceOnUse');defs.append(mask);}
 function rectangle(parent,x,y,width,height,r,fill){
   const rect=document.createElementNS(ns,'rect');
   for(const [name,value] of Object.entries({x,y,width,height,rx:r,fill}))rect.setAttribute(name,value);
   parent.append(rect);
   return rect;
 }
 mask.replaceChildren();
 rectangle(mask,0,0,w,h,0,'white');
 plates.forEach((plate,i)=>{
   const x=plate.left-box.left-8, y=plate.top-box.top-12, width=plate.width+16,height=plate.height+24;
   rectangle(architecture,x,y+3,width,height,24,'var(--line)');
   rectangle(architecture,x,y,width,height,24,'var(--surface)');
   // Leave the rim and a different landing at each end exposed to the ink.
   const landing=i%2===0?42:20;
   rectangle(mask,x+8,y+landing,width-16,height-landing-18,17,'black');
 });
 const boundaries=[open,...plates.slice(1).map(p=>p.top-box.top-24),h];
 const wv=weave(w,open,h,boundaries);
 trails.push(Object.assign(createTrail(svg,wv.d,{start:open,end:h,width,len:wv.len,map:wv.map}),{tail:.34}));
 trails.at(-1).group.setAttribute("mask","url(#slab-occlusion)");
 nodes.forEach((n,i)=>{
  const a=stops[i];n.last=-1;
  n.starts=states[i+1].map((shape,k)=>stripPoints(shape,k,n.paths.length,(width*.7)/(2*(a.size/100))));
  n.group.setAttribute('transform',`translate(${c-a.size/2} ${a.y-a.size/2}) scale(${a.size/100})`);
 });
 for(const n of nodes)svg.append(n.group); // icons sit above the ink
 dirty=false;
}
function update(){
 if(dirty)measure();
 const live=!reduce.matches,marker=live?scrollY+innerHeight*.66-top:Infinity;
 // The pen sits on the reading line (two thirds down the screen); the tail trails a short way behind and rubs the line out.
 for(const t of trails)t.update(marker,live?marker-innerHeight*t.tail:Infinity);
 for(let i=0;i<nodes.length;i++){
  const n=nodes[i],a=stops[i],p=clamp((marker-(a.y-a.size*.45))/(a.size*.9)),step=Math.round(p*100);if(step===n.last)continue;n.last=step;
  n.group.style.visibility=step===0?'hidden':'visible';
  // The local strip is painted first, then the same contours unfold in place.
  const fill=clamp(p/.42),t=smooth(clamp((p-.26)/.74));n.rect.setAttribute('height',String(fill*124));
  for(let k=0;k<n.paths.length;k++){
   const shape=states[i+1][k],start=n.starts[k];const points=shape.map(([x,y],j)=>[mix(start[j][0],x,t),mix(start[j][1],y,t)]);const d=curve(points);n.paths[k].setAttribute('d',d);n.halos[k].setAttribute('d',d);
  }
  // The business name plays once the icon has formed, and re-arms when the icon folds away on the way back up.
  if(p>.3&&!n.named){n.named=true;n.intro.play();}else if(p<.03&&n.named){n.named=false;n.intro.reset();}
 }
}
new ResizeObserver(()=>{dirty=true;invalidate()}).observe(stack);addEventListener('resize',()=>{dirty=true;invalidate()},{passive:true});subscribe(update);
