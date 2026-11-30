import {quickTools,money,number,compactMoney,BAY_SQM,COURT_SQM} from './quick-tools.js';
import {reduce} from '../core/dom.js';
const grid=document.querySelector('#tools .tools-grid');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const icons={
 emi:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v8.5a.5.5 0 0 1-.5.5H15v-5.5H9V20H4.5a.5.5 0 0 1-.5-.5Z"/></svg>',
 area:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/><rect x="8.5" y="8.5" width="7" height="7" rx="1"/></svg>'
};
// A ruler: the native range input stays on top (keyboard, touch and screen readers), the ticks and the needle are drawn underneath.
const field=(id,f)=>`<div class="tool-field"><div class="tool-field-head"><label for="quick-${id}-${f.key}">${f.label}</label><output for="quick-${id}-${f.key}" data-value="${f.key}"></output></div><div class="ruler" style="--p:0"><span class="ruler-ticks" aria-hidden="true"></span><span class="ruler-glow" aria-hidden="true"></span><span class="ruler-needle" aria-hidden="true"><b data-bubble="${f.key}"></b></span><input id="quick-${id}-${f.key}" type="range" name="${f.key}" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.value}"></div><div class="ruler-limits" aria-hidden="true"><span>${f.format(f.min)}</span><span>${f.format(f.max)}</span></div>${f.presets?`<div class="tool-presets" role="group" aria-label="Quick values for ${f.label.toLowerCase()}">${f.presets.map(p=>`<button type="button" data-preset="${p}" aria-pressed="false">${esc((f.presetLabel||(n=>f.format(n).replace(/ lakh| cr$/,m=>m)))(p))}</button>`).join('')}</div>`:''}</div>`;
const emiResult=`<span class="tool-caption">Monthly EMI</span><strong class="tool-number" data-result="payment"></strong><div class="tool-split" role="img" aria-label="Share of repayment that is loan and interest"><i data-split="principal"></i><i data-split="interest"></i></div><dl class="tool-legend"><div><dt><i class="k-loan"></i>Loan</dt><dd data-result="principal"></dd></div><div><dt><i class="k-interest"></i>Interest</dt><dd data-result="interest"></dd></div><div><dt>Total</dt><dd data-result="total"></dd></div></dl>`;
const areaResult=`<span class="tool-caption">Floor area</span><strong class="tool-number" data-result="sqm"></strong><dl class="tool-legend tool-legend-area"><div><dt>Square yards</dt><dd data-result="sqyd"></dd></div><div><dt>Car bays</dt><dd data-result="bays"></dd></div><div><dt>Badminton courts</dt><dd data-result="courts"></dd></div></dl>`;
const emiExtra=`<figure class="tool-chart"><figcaption>Where each year's payments go</figcaption><svg class="tool-bars" viewBox="0 0 300 72" preserveAspectRatio="none" aria-hidden="true"></svg><div class="tool-chart-key" aria-hidden="true"><span><i class="k-loan"></i>Loan repaid</span><span><i class="k-interest"></i>Interest</span></div></figure>`;
const areaExtra=`<figure class="tool-chart"><figcaption>Footprint, drawn to scale on a 10 ft grid</figcaption><svg class="tool-plan" viewBox="0 0 300 160" aria-hidden="true"><g class="plan-grid"></g><rect data-plan x="150" y="80" width="0" height="0" rx="3"/><text data-plan-w x="150" y="154" text-anchor="middle"></text><text data-plan-h x="294" y="80" text-anchor="end"></text></svg></figure>`;
const tabs=document.createElement('div');tabs.className='tool-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Planning calculators');
const mark=document.querySelector('#brandMark path')?.getAttribute('d');
const panels=quickTools.map((tool,index)=>{
 const tab=document.createElement('button');tab.type='button';tab.className='tool-tab';tab.id=`tab-${tool.id}`;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',`panel-${tool.id}`);tab.dataset.tool=tool.id;
 tab.innerHTML=`<span class="tool-tab-icon">${icons[tool.id]}</span><span class="tool-tab-text"><b>${tool.tab}</b><i>${tool.blurb}</i></span>`;tabs.append(tab);
 const card=document.createElement('section');card.className=`tools-card tool-panel quick-${tool.id}`;card.id=`panel-${tool.id}`;card.dataset.tool=tool.id;card.setAttribute('role','tabpanel');card.setAttribute('aria-labelledby',tab.id);
 card.innerHTML=`<div class="tool-result"><svg class="tool-mark" viewBox="0 0 100 100" aria-hidden="true"><path d="${mark||''}"/></svg>${tool.id==='emi'?emiResult:areaResult}</div><div class="tool-controls"><div class="tool-fields">${tool.fields.map(f=>field(tool.id,f)).join('')}</div><p class="quick-note">${tool.id==='emi'?'Illustrative estimate. Excludes fees and rate changes.':'Standard area units. A car bay is 2.5 × 5.5 m and a badminton court 13.4 × 6.1 m.'}</p></div>${tool.id==='emi'?emiExtra:areaExtra}<span class="quick-announcement" role="status" aria-atomic="true"></span>`;
 return {tool,tab,card};
});
grid.append(tabs,...panels.map(p=>p.card));
function select(id,focus=false){
 panels.forEach(({tool,tab,card})=>{const on=tool.id===id;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;card.hidden=!on;if(on&&focus)tab.focus();});
}
tabs.addEventListener('click',e=>{const tab=e.target.closest('.tool-tab');if(tab)select(tab.dataset.tool);});
tabs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=panels.findIndex(p=>p.tab.getAttribute('aria-selected')==='true'),n=e.key==='Home'?0:e.key==='End'?panels.length-1:(i+(e.key==='ArrowRight'?1:-1)+panels.length)%panels.length;select(panels[n].tool.id,true);});
select(quickTools[0].id);

// Gridlines for the footprint drawing: 15 px per 10 ft.
const planGrid=grid.querySelector('.plan-grid');planGrid.innerHTML=Array.from({length:21},(_,i)=>`<path d="M${i*15} 0V150"/>`).join('')+Array.from({length:11},(_,i)=>`<path d="M0 ${i*15}H300"/>`).join('');

panels.forEach(({tool,card})=>{
 const inputs=Object.fromEntries(tool.fields.map(f=>[f.key,card.querySelector(`[name=${f.key}]`)]));
 const outputs=Object.fromEntries(tool.fields.map(f=>[f.key,card.querySelector(`[data-value=${f.key}]`)]));
 const bubbles=Object.fromEntries(tool.fields.map(f=>[f.key,card.querySelector(`[data-bubble=${f.key}]`)]));
 const results=Object.fromEntries([...card.querySelectorAll('[data-result]')].map(e=>[e.dataset.result,e]));
 const update=(announce=false)=>{
  const values={};
  for(const f of tool.fields){
   const input=inputs[f.key],v=input.valueAsNumber;values[f.key]=v;const text=f.format(v);
   outputs[f.key].textContent=text;bubbles[f.key].textContent=text;input.setAttribute('aria-valuetext',text);
   input.closest('.ruler').style.setProperty('--p',((v-f.min)/(f.max-f.min)).toFixed(4));
   input.closest('.tool-field').querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.preset)===v)));
  }
  const r=tool.calculate(values);
  if(tool.id==='emi'){
   results.payment.textContent=money(r.payment);results.principal.textContent=compactMoney(r.principal);results.interest.textContent=compactMoney(r.interest);results.total.textContent=compactMoney(r.total);
   const share=r.principal/r.total*100;card.querySelector('[data-split=principal]').style.width=share.toFixed(2)+'%';card.querySelector('[data-split=interest]').style.width=(100-share).toFixed(2)+'%';
   drawBars(card.querySelector('.tool-bars'),r.series);
  }else{
   results.sqm.textContent=number(r.sqm)+' m²';results.sqyd.textContent=number(r.sqyd)+' yd²';results.bays.textContent='≈ '+number(r.sqm/BAY_SQM);results.courts.textContent='≈ '+number(r.sqm/COURT_SQM);
   // A 4:3 plot of the chosen area, scaled so the largest value (10,000 sq ft) fills the drawing.
   const w=Math.sqrt(r.sqft*4/3),h=Math.sqrt(r.sqft*3/4),k=Math.min(280/115.5,140/86.6),pw=w*k,ph=h*k,rect=card.querySelector('[data-plan]');
   rect.setAttribute('x',(150-pw/2).toFixed(2));rect.setAttribute('y',(75-ph/2).toFixed(2));rect.setAttribute('width',pw.toFixed(2));rect.setAttribute('height',ph.toFixed(2));
   card.querySelector('[data-plan-w]').textContent=`${Math.round(w)} ft`;card.querySelector('[data-plan-h]').textContent=`${Math.round(h)} ft`;
  }
  if(announce)card.querySelector('.quick-announcement').textContent=tool.id==='emi'?`Estimated monthly EMI ${money(r.payment)}`:`${number(r.sqm)} square metres, ${number(r.sqyd)} square yards`;
 };
 for(const input of Object.values(inputs)){input.addEventListener('input',()=>update());input.addEventListener('change',()=>update(true));}
 card.addEventListener('click',e=>{const b=e.target.closest('[data-preset]');if(!b)return;const input=b.closest('.tool-field').querySelector('input');input.value=b.dataset.preset;update(true);});
 update();
});
// One stacked bar per year: what was repaid (solid) and what was interest (striped).
function drawBars(svg,series){
 const years=series.slice(1),n=years.length,gap=n>20?1.5:3,bw=(300-gap*(n-1))/n;let max=0;const rows=years.map((y,i)=>{const prev=series[i];const principal=prev.balance-y.balance,interest=y.interest-prev.interest;max=Math.max(max,principal+interest);return {principal,interest};});
 svg.innerHTML=rows.map((r,i)=>{const x=i*(bw+gap),hp=r.principal/max*68,hi=r.interest/max*68;return `<rect class="bar-loan" x="${x.toFixed(2)}" y="${(70-hp).toFixed(2)}" width="${bw.toFixed(2)}" height="${hp.toFixed(2)}" rx="1.5"/><rect class="bar-interest" x="${x.toFixed(2)}" y="${(70-hp-hi).toFixed(2)}" width="${bw.toFixed(2)}" height="${Math.max(0,hi-1).toFixed(2)}" rx="1.5"/>`;}).join('');
}
const menu=document.querySelector('#menuDialog');const link=document.createElement('a');link.href='#tools';link.className='tools-menu-link';link.textContent='Planning tools ↗';link.addEventListener('click',()=>menu.close());menu.append(link);
