import "../data/listings.js"; // Capture the two original listings per category (they feed the hero carousel) before the cards are rebuilt.
import { $, chapters, curve } from '../core/dom.js';
import { states } from '../data/morph-shapes.js';
import { businesses } from '../data/businesses.js';
export const stack=$('#businessField');
const NS='http://www.w3.org/2000/svg';
const categoryArt=['development','construction','furniture','interior','materials','architecture-tools'];
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const icon={
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/></svg>',
 work:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17"/></svg>',
 pin:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/></svg>'
};
const html=(tag,cls,markup)=>{const n=el(tag,cls);n.innerHTML=markup;return n};

// Neutral artwork shown until (or instead of) a photo. It follows the theme and carries the category silhouette.
function fallbackArt(i){
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 160 120');svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<rect width="160" height="120" fill="currentColor" opacity=".09"/><g transform="translate(48 22) scale(.64)" fill="currentColor" opacity=".3"><path d="'+states[i+1].map(curve).join(' ')+'"/></g>';
 return svg;
}
// Reuse the .art that exists in the markup (the hero carousel clones it), or make one; lay a photo over it when there is one.
function artFor(button,entry,i,width){
 let art=button.querySelector('.art');
 if(!art){art=el('span','art');art.append(fallbackArt(i));}
 art.removeAttribute('data-image-prompt');
 if(true){
  const photo=new Image();photo.alt='';photo.decoding='async';photo.loading='lazy';photo.className='stock-photo';
  photo.addEventListener('error',()=>photo.remove(),{once:true});photo.src=`assets/${categoryArt[i]}.webp`;photo.width=480;photo.height=466;art.append(photo);
 }
 return art;
}
function base(button,entry,niche,label){
 button.classList.add('listing');button.dataset.title=entry.title;button.dataset.type=entry.type;button.dataset.niche=niche;button.setAttribute('aria-label',label);
 const art=button.querySelector('.art');button.replaceChildren();return art;
}
const initials=name=>name.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase();

// Product businesses: one featured listing, three compact rows. Everything on a card is a fact a buyer compares.
function productCard(button,entry,niche,i,role){
 const art=artFor(button,entry,i,role==='hero'?900:420);base(button,entry,niche,entry.title+', '+entry.price+' '+entry.note+'. '+entry.place+'. '+entry.type);
 button.classList.add('pl-card','pl-'+role);art.classList.add('pl-art');
 const price=html('span','pl-price','<b></b><i></i>');price.firstChild.textContent=entry.price;price.lastChild.textContent=entry.note;
 const go=el('span','pl-go','↗');go.setAttribute('aria-hidden','true');
 if(role==='hero'){
  const badge=html('span','pl-badge',icon.star+'<span></span>');badge.lastChild.textContent=entry.badge;
  const specs=el('span','pl-specs');entry.specs.forEach(([v,l])=>{const s=html('span','','<b></b><i></i>');s.firstChild.textContent=v;s.lastChild.textContent=l;specs.append(s);});
  const by=html('span','pl-by','<span>By <u></u></span><span></span>');by.firstChild.lastChild.textContent=entry.seller;by.lastChild.textContent=entry.posted;
  const info=el('span','pl-info');info.append(price,el('strong','pl-name',entry.title),el('span','pl-place',entry.place),specs,by);
  button.append(art,el('span','pl-shade'),badge,go,info);
 }else{
  const body=el('span','pl-rowbody'),tag=el('span','pl-tag',entry.badge),foot=el('span','pl-rowfoot');
  const facts=entry.specs.slice(0,2).map(([v,l])=>v+' '+(/^[A-Z]{2,}$/.test(l)?l:l.toLowerCase())).join(' · ');
  foot.append(price,el('span','pl-facts',facts));body.append(tag,el('strong','pl-name',entry.title),el('span','pl-place',entry.place),foot);
  button.append(art,body,go);
 }
}
// Service businesses: a profile card. Photo fades into the card; the firm, what it does, and the three numbers people ask first.
function serviceCard(button,entry,niche,i,flip){
 const art=artFor(button,entry,i,900);base(button,entry,niche,entry.firm+', '+entry.title+'. '+entry.tagline+' '+entry.place);
 button.classList.add('sv-card');if(flip)button.classList.add('sv-flip');art.classList.add('sv-art');
 const badge=el('span','sv-badge',entry.type);badge.setAttribute('aria-hidden','true');
 const body=el('span','sv-body');
 const avatar=el('span','sv-avatar',initials(entry.firm));avatar.setAttribute('aria-hidden','true');
 const head=el('span','sv-head');head.append(el('strong','sv-firm',entry.firm),el('span','sv-tag',entry.tagline));
 const meta=el('span','sv-meta');meta.append(html('span','',icon.work+'<span></span>'),html('span','',icon.pin+'<span></span>'));meta.firstChild.lastChild.textContent=entry.title;meta.lastChild.lastChild.textContent=entry.place;
 const stats=el('span','sv-stats');
 entry.stats.forEach(([v,l],n)=>{const s=html('span','','<b></b><i></i>');s.firstChild.innerHTML=(n===0?icon.star:'')+'<span></span>';s.firstChild.lastChild.textContent=v;s.lastChild.textContent=l;stats.append(s);});
 const cta=html('span','sv-cta','<span>View details</span><em aria-hidden="true">↗</em>');
 const foot=el('span','sv-foot');foot.append(stats);
 body.append(avatar,head,meta,foot);button.append(art,badge,cta,body);
}

export const slots=chapters.map((chapter,i)=>{
 const data=businesses[i];
 const slot=document.createElement('div'),anchor=document.createElement('div');anchor.className='stack-anchor';anchor.setAttribute('aria-hidden','true');slot.className='scroll-stack__slot';slot.style.setProperty('--slot',i);chapter.before(anchor,slot);slot.append(chapter);chapter.classList.add('scroll-stack-card');
 const inner=chapter.querySelector('.chapter-inner'),niche=chapter.querySelector('.category-open').dataset.niche;

 // The business name leaves the card and sits under the route icon. Its letters animate in (see scroll-characters.js).
 inner.querySelector('.kicker')?.remove();inner.querySelector('.list-header')?.remove();
 const title=inner.querySelector('h2'),name=title.textContent.replace(/\.$/,'').trim();
 title.replaceChildren(name);title.className='biz-title';title.id='biz-title-'+(i+1);
 chapter.dataset.title=name;chapter.dataset.kind=data.kind;chapter.setAttribute('aria-labelledby',title.id);
 slot.insertBefore(title,chapter);

 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-2 -2 104 104');svg.setAttribute('aria-hidden','true');svg.classList.add('stack-mark');const paths=Array.from({length:3},()=>{const p=document.createElementNS(NS,'path');svg.append(p);return p});chapter.prepend(svg);
 const surface=document.createElement('div');surface.className='stack-surface';surface.setAttribute('aria-hidden','true');chapter.prepend(surface);

 const tags=document.createElement('ul');tags.className='niche-tags';tags.setAttribute('aria-label','Relevant to');data.tags.forEach(tag=>tags.append(el('li','',tag)));inner.querySelector('.description').after(tags);

 // Cards: the first listings already exist in the markup, the rest are made here.
 const grid=inner.querySelector('.listings');grid.className='listings '+(data.kind==='product'?'pl-grid':'sv-stack');
 const existing=[...grid.querySelectorAll('.listing')];
 data.listings.forEach((entry,j)=>{
  let button=existing[j];
  if(!button){button=el('button','listing');button.type='button';grid.append(button);}
  if(data.kind==='product')productCard(button,entry,niche,i,j===0?'hero':'row');
  else serviceCard(button,entry,niche,i,j===1);
 });

 // One clear way to see the whole category.
 const more=chapter.querySelector('.category-open');more.classList.remove('textlink');more.classList.add('biz-cta');more.setAttribute('aria-label','View all '+niche.toLowerCase());
 const label=el('span','biz-cta-label',data.kind==='product'?'View all listings':'View all providers'),arrow=el('span','biz-cta-arrow','↗');arrow.setAttribute('aria-hidden','true');more.replaceChildren(label,arrow);

 return {slot,anchor,chapter,title,name,paths,mark:svg,frame:-1,settled:false};
});
const end=document.createElement('div');end.className='scroll-stack__end';stack.append(end);
