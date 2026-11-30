import { animate, inView } from '@motionone/dom';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 inView('.envelope',({target})=>{
   const papers=target.querySelectorAll('.letters article');
   animate(papers,{translateY:[18,0]},{duration:.65,easing:[.16,1,.3,1],delay:i=>i*.08});
 },{amount:.2});
}
