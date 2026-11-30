const {test,expect}=require('@playwright/test');
test.beforeEach(async({page})=>{await page.goto('http://127.0.0.1:4174');await expect(page.locator('.pl-card')).toHaveCount(12)});
test('protected gallery, cards and rays are present',async({page})=>{
 await expect(page.locator('.flex-row')).toHaveCount(2);await expect(page.locator('.sv-card')).toHaveCount(9);
 await expect(page.locator('#waveField path')).toHaveCount(24);await expect(page.locator('#upperMark,#lowerMark')).toHaveCount(0);
 await page.locator('#galleryStage').scrollIntoViewIfNeeded();await page.locator('#flexRow1').focus();await page.keyboard.press('ArrowLeft');await expect(page.locator('#galleryStage')).toHaveAttribute('data-direction','-1');
});
test('search and details work',async({page})=>{
 await page.locator('#searchInput').fill('furniture');await page.locator('#heroSearch').press('Enter');await expect(page.locator('#searchDialog')).toBeVisible();await expect(page.locator('#searchResults button').first()).toBeVisible();await page.keyboard.press('Escape');
 await page.locator('.pl-card').first().click();await expect(page.locator('#imageViewer')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#imageViewer')).not.toBeVisible();
});
test('theme, membership and calculator controls',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#theme').click();await expect(page.locator('body')).toHaveClass(/dark/);
 await page.locator('#membershipPreview').click();await expect(page.locator('#membershipDialog')).toBeVisible();await page.keyboard.press('Escape');
 await page.locator('#tools').scrollIntoViewIfNeeded();expect(await page.locator('#tools input[type=range]').count()).toBeGreaterThan(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('swipe direction persists and pause freezes both rows',async({page})=>{
 await page.locator('#galleryStage').scrollIntoViewIfNeeded();const row=page.locator('#flexRow1');const r=await row.boundingBox();
 await page.mouse.move(r.x+r.width*.6,r.y+r.height*.5);await page.mouse.down();await page.mouse.move(r.x+r.width*.3,r.y+r.height*.5,{steps:12});await page.mouse.up();await expect(page.locator('#galleryStage')).toHaveAttribute('data-direction','1');
 await expect(page.locator('#imageViewer')).not.toBeVisible();
 await page.locator('#menuBtn').click();await page.locator('#pauseMotion').click();await page.keyboard.press('Escape');await expect(page.locator('#pauseMotion')).toHaveAttribute('aria-pressed','true');
 const phase=await page.locator('#galleryStage').getAttribute('data-phase');await page.waitForTimeout(300);expect(await page.locator('#galleryStage').getAttribute('data-phase')).toBe(phase);
});
test('scroll trail advances and retracts, reduced motion hides it',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 const y=await page.locator('#businessField').evaluate(el=>el.getBoundingClientRect().top+scrollY);
 await page.evaluate(y=>scrollTo({top:y+650,behavior:'instant'}),y);await page.waitForTimeout(180);
 const first=await page.locator('.ribbon-trail').last().locator('path').first().evaluate(el=>el.style.strokeDashoffset);
 await page.evaluate(y=>scrollTo({top:y+900,behavior:'instant'}),y);await page.waitForTimeout(180);
 const second=await page.locator('.ribbon-trail').last().locator('path').first().evaluate(el=>el.style.strokeDashoffset);expect(second).not.toBe(first);
 await page.evaluate(y=>scrollTo({top:y+650,behavior:'instant'}),y);await page.waitForTimeout(180);
 expect(await page.locator('.ribbon-trail').last().locator('path').first().evaluate(el=>el.style.strokeDashoffset)).toBe(first);
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(150);
 expect(await page.locator('.ribbon-ink').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).visibility==='hidden'))).toBeTruthy();
});
test('local artwork loads and membership closes with focus return',async({page})=>{
 await page.locator('#capabilities').scrollIntoViewIfNeeded();
 await expect.poll(()=>page.locator('#capabilities img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth>0))).toBeTruthy();
 await page.locator('#membershipPreview').click();await page.keyboard.press('Escape');await expect(page.locator('#membershipPreview')).toBeFocused();
});
