// DOM adaptation of the supplied React Bits ScrollReveal paintPiece model.
// Uses REALUX's existing scroll coordinator instead of adding a second renderer.
import { $, clamp, reduce, smooth } from '../core/dom.js';
import { subscribe, invalidate } from '../core/motion.js';
const span=.5, stagger=.12;
const easeBack=(t,s)=>{const x=t-1;return 1+(s+1)*x*x*x+s*x*x};
const glowAt=t=>t<=0||t>=1?0:t<.35?smooth(t/.35):1-smooth((t-.35)/.65);
const settings={baseOpacity:1,baseRotation:0,baseOffset:8,blurStrength:0,effect:'scale'};
function split(el){const pieces=[];for(const node of [...el.childNodes]){if(node.nodeType!==Node.TEXT_NODE)continue;const f=document.createDocumentFragment();for(const word of node.textContent.split(/(\s+)/)){if(!word)continue;if(/^\s+$/.test(word)){f.append(word);continue;}const wrap=document.createElement('span'),piece=document.createElement('span');wrap.className='scroll-reveal-word';piece.className='scroll-reveal-piece';piece.textContent=word;wrap.append(piece);f.append(wrap);pieces.push(piece);}node.replaceWith(f);}return pieces;}
const groups=[$('#businessField .ribbon-intro h2'),$('#end h2')].filter(Boolean).map(el=>{el.classList.add('scroll-reveal');return {el,pieces:split(el),last:[],top:0,height:0};});
let dirty=true;
const ro=new ResizeObserver(()=>{dirty=true;invalidate()});groups.forEach(g=>ro.observe(g.el));addEventListener('resize',()=>{dirty=true;invalidate()},{passive:true});
function paint(piece,t){const reveal=easeBack(t,1.6),settle=clamp(reveal);const lift=settings.baseOffset*(1-settle);piece.style.transform=t>=1?'':`translateY(${lift.toFixed(2)}px) scale(${(.84+.16*reveal).toFixed(4)})`;piece.style.opacity='';piece.style.setProperty('--reveal-glow',`${(glowAt(t)*100).toFixed(1)}%`);piece.style.setProperty('--reveal-settle',`${(smooth(t)*100).toFixed(1)}%`);piece.dataset.phase=t===0?'waiting':t===1?'done':'moving';}
subscribe(()=>{if(dirty){for(const g of groups){const r=g.el.getBoundingClientRect();g.top=r.top+scrollY;g.height=r.height;}dirty=false;}const h=innerHeight,max=document.documentElement.scrollHeight-h;for(const g of groups){const start=g.top-h+.20*Math.min(g.height,h),end=Math.min(max,g.top+g.height-h*.48);const p=reduce.matches?1:clamp((scrollY-start)/Math.max(1,end-start));const at=p*(span+Math.max(0,g.pieces.length-1)*stagger);g.pieces.forEach((piece,i)=>{const t=Math.round(clamp((at-i*stagger)/span)*120)/120;if(g.last[i]===t)return;g.last[i]=t;paint(piece,t);});}});
