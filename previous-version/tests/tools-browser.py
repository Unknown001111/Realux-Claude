# Planning tools: calculator results, rulers, presets, tabs, layout. Serves the project root locally, then drives headless Chromium.
import subprocess, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; port='4178'
srv=subprocess.Popen(['node','scripts/serve.mjs'],cwd=root,env={**os.environ,'PORT':port},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.2)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-sandbox'])
    page=b.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce').new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.abort())
    page.goto(f'http://localhost:{port}/',wait_until='load'); page.locator('.tools-card:visible').first.wait_for()
    assert page.locator('.tools-card').count()==2 and page.locator('.tool-tab').count()==2
    assert page.locator('#tools input[type=range]').count()==4
    assert page.locator('.tools-card:visible').count()==1,'one calculator at a time'
    def set_range(key,val): page.locator(f'#tools [name={key}]').fill(str(val))
    def result(key): return page.locator(f'[data-result={key}]:visible').inner_text()
    assert '43,391' in result('payment')
    set_range('principal',1000000);set_range('rate',5);set_range('years',10);assert '10,607' in result('payment')
    assert float(page.locator('[data-split=principal]').evaluate('e=>parseFloat(e.style.width)'))>50,'loan share of repayment'
    assert page.locator('.tool-bars rect').count()==20,'one stacked bar per year'
    # presets move the real input
    page.locator('[data-preset="7500000"]').click();assert page.locator('[name=principal]').input_value()=='7500000'
    assert page.locator('[data-preset="7500000"]').get_attribute('aria-pressed')=='true'
    assert page.locator('[name=principal]').get_attribute('aria-valuetext')=='₹75 lakh'
    # needle follows value
    assert abs(float(page.locator('.quick-emi .ruler').first.evaluate("e=>getComputedStyle(e).getPropertyValue('--p')"))-(7500000-500000)/19500000)<.001
    for k,v in [('principal',5000000),('rate',8.5),('years',20)]: set_range(k,v)
    # keyboard on the tabs, then the area converter
    page.locator('#tab-emi').focus();page.keyboard.press('ArrowRight');assert page.locator('#tab-area').get_attribute('aria-selected')=='true' and page.locator('#panel-area').is_visible()
    set_range('value',2000);assert result('sqm')=='185.81 m²';assert result('sqyd')=='222.22 yd²';assert float(page.locator('[data-plan]').get_attribute('width'))>40
    assert result('bays').startswith('≈ 13.5') and result('courts').startswith('≈ 2.2')
    page.locator('[name=value]').focus();page.keyboard.press('End');assert result('sqm')=='929.03 m²';page.keyboard.press('Home');assert result('sqm')=='9.29 m²';set_range('value',1000)
    assert not errors,errors
    for width,height in [(320,780),(390,844),(768,1024),(1440,1000)]:
      page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(100)
      for tab in ('#tab-emi','#tab-area'):
        page.locator(tab).click()
        assert page.locator('#tools').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),f'{width}: overflow'
        assert page.locator('.tools-grid').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
      print('layout',width,'passed')
    b.close()
finally: srv.terminate()
