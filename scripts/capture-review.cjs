const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const browser=await chromium.launch();const report=[];
for(const width of [320,360,390,430,768,1024,1440,1920]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:4175',{waitUntil:'networkidle'});
 for(const theme of ['light','dark']){
  if(theme==='dark')await page.locator('#theme').click();
  for(const selector of ['#intro','#galleryStage','#businessField','#capabilities','.envelope-section','#membership','#tools','.editorial-footer']){
   await page.locator(selector).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-72,behavior:'instant'}));await page.waitForTimeout(160);
   if([390,1440].includes(width)){const name=selector.replace(/^[#.]/,'');await page.screenshot({path:`audit/screenshots/final-${width}-${theme}-${name}.png`});}
  }
  report.push({width,theme,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors:[...errors],brokenImages:await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.getBoundingClientRect().width&&i.complete&&!i.naturalWidth).map(i=>i.src))});
 }
 await page.close();
}fs.writeFileSync('audit/final-responsive.json',JSON.stringify(report,null,2));await browser.close();console.log(report)})();
