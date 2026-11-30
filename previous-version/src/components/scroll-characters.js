// Skiper UI / Skiper31 character motion, rebuilt as a one-shot entrance (not tied to scroll position).
// Every character starts spread out from the centre of the word and converges on its place:
//   CharacterV1 (text): x and rotateX = distance from centre * 50   -> business names
//   CharacterV3 (marks): x = distance * 90, rotate = distance * 50, y = -|distance| * 20, scale .75 -> 1   -> REALUX wordmark
// Distance is measured from the true centre, so the fan-in is symmetrical. Motion is time based (Web Animations API).
import { reduce } from '../core/dom.js';
const EASE='cubic-bezier(.16,1,.3,1)';

// Business names. play() is called when the route icon above has formed; reset() when it un-forms again.
export function createNameIntro(el){
 const text=el.textContent.replace(/\.$/,'').trim();el.setAttribute('aria-label',text);
 const chars=Array.from(text),centre=(chars.length-1)/2,pieces=[],fragment=document.createDocumentFragment();
 let word=null;
 chars.forEach((char,index)=>{
  if(char===' '){fragment.append(' ');word=null;return;}
  if(!word){word=document.createElement('span');word.className='nm-word';word.setAttribute('aria-hidden','true');fragment.append(word);}
  const node=document.createElement('span');node.className='nm-char';node.textContent=char;word.append(node);pieces.push({node,d:index-centre});
 });
 el.replaceChildren(fragment);
 let running=[];
 const settle=state=>{el.dataset.state=state;};
 settle(reduce.matches?'done':'waiting');
 return {
  play(){
   if(reduce.matches){settle('done');return;}
   running.forEach(a=>a.cancel());settle('playing');
   // Never throw a letter further than most of a screen away; long names still start off-centre.
   const spread=Math.min(50,innerWidth*.62/Math.max(1,centre));
   running=pieces.map(({node,d})=>node.animate([
    {transform:`translateX(${d*spread}px) rotateX(${Math.max(-540,Math.min(540,d*50))}deg)`,opacity:0},
    {opacity:1,offset:.14},
    {transform:'translateX(0) rotateX(0deg)',opacity:1}
   ],{duration:1500,easing:EASE,fill:'both'}));
   running[0]?.finished.then(()=>{if(el.dataset.state==='playing')settle('done');}).catch(()=>{});
  },
  reset(){running.forEach(a=>a.cancel());running=[];settle(reduce.matches?'done':'waiting');}
 };
}

// REALUX wordmark in the hero: plays once when the logo comes into view.
export function initWordmark(){
 const lock=document.querySelector('#wordLockup'),mark=lock?.querySelector('.word-art');
 if(!mark||reduce.matches)return;
 const letters=[...mark.querySelectorAll('g > path')];if(letters.length!==6)return;
 mark.classList.add('wordmark-assembly'); // letters wait, invisible, until the logo is on screen
 let played=false;
 const play=()=>{
  if(played)return;played=true;
  const k=Math.max(.6,Math.min(1,innerWidth/640)),n=letters.length;
  letters.forEach((letter,i)=>{
   const d=i-(n-1)/2;
   letter.animate([
    {transform:`translate(${d*90*k}px,${-Math.abs(d)*20*k}px) rotate(${d*50}deg) scale(.75)`,opacity:0},
    {opacity:1,offset:.14},
    {transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1}
   ],{duration:1500,delay:120,easing:EASE,fill:'both'});
  });
 };
 new IntersectionObserver((entries,observer)=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();play();}},{threshold:.45}).observe(lock);
}
