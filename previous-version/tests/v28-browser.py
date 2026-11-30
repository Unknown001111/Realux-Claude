# V28 regression checks. Serves the project root locally (Node), then drives headless Chromium.
# Run: python3 tests/v28-browser.py   (needs Python Playwright + Chromium; external images are blocked, fallback art is used)
import subprocess, sys, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; port='4179'
srv=subprocess.Popen(['node','scripts/serve.mjs'],cwd=root,env={**os.environ,'PORT':port},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.2)
ink="[...document.querySelectorAll('.ribbon-ink')].filter(p=>p.style.visibility==='visible').length"
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox'])
    for w,h in [(320,700),(390,844),(768,1024),(1440,900)]:
      pg=b.new_context(viewport={'width':w,'height':h}).new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
      pg.route('**/*',lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
      pg.goto(f'http://localhost:{port}/',wait_until='load'); pg.wait_for_timeout(1200)
      assert pg.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth"),f'{w}: horizontal overflow'
      assert pg.evaluate(ink)==0,'stroke visible at rest'
      assert pg.locator('.biz-title').count()==6
      # two card families
      assert pg.locator('.pl-hero').count()==3 and pg.locator('.pl-row').count()==9,'product listing layout'
      assert pg.locator('.sv-card').count()==9,'service profile cards'
      assert pg.locator('.chapter[data-kind=product]').count()==3 and pg.locator('.chapter[data-kind=service]').count()==3
      for gone in ['.kicker','.list-header','.bounce-fan','.journey-banner','.biz-dots']: assert pg.locator(gone).count()==0,gone+' should be removed'
      assert pg.evaluate("[...document.querySelectorAll('.biz-grid,.pl-grid,.sv-stack')].every(g=>g.scrollWidth<=g.clientWidth+1)"),'cards must not scroll sideways'
      seen=0
      for y in range(0,pg.evaluate("document.documentElement.scrollHeight"),450):
        pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(40); seen=max(seen,pg.evaluate(ink))
      assert seen>0,'stroke never drew'
      pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(300)
      assert pg.evaluate(ink)==0,'stroke did not retract when scrolled back'
      assert all(s=='waiting' for s in pg.evaluate("[...document.querySelectorAll('.biz-title')].map(t=>t.dataset.state)")),'names did not re-arm'
      pg.evaluate("document.querySelectorAll('.scroll-stack__slot')[1].scrollIntoView()"); pg.wait_for_timeout(2400)
      assert pg.evaluate("document.querySelectorAll('.biz-title')[1].dataset.state")=='done','name animation did not complete'
      pg.evaluate("document.querySelectorAll('.sv-card')[0].click()"); pg.wait_for_timeout(600); assert pg.evaluate("document.querySelector('#imageViewer').open"); pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
      pg.evaluate("document.querySelectorAll('.pl-hero')[0].click()"); pg.wait_for_timeout(600); assert pg.evaluate("document.querySelector('#imageViewer').open"); pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
      pg.evaluate("document.querySelectorAll('.biz-cta')[1].click()"); pg.wait_for_timeout(500); assert pg.evaluate("document.querySelector('#detail').open"); pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
      before=pg.evaluate("document.body.classList.contains('dark')"); pg.click('#theme'); pg.wait_for_timeout(1300)
      assert pg.evaluate("document.body.classList.contains('dark')")!=before and pg.get_attribute('#theme','aria-checked')=='true'
      assert not errs,errs; print(f'{w}px ok')
    b.close()
finally: srv.terminate()
