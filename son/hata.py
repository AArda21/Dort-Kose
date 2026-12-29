from playwright.sync_api import sync_playwright as P
import sys
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':860,'height':398})
    g.on('pageerror',lambda e:print('HATA',e.stack[:600]));g.on('requestfailed',lambda r:print('YOK',r.url));g.on('console',lambda m:print(m.text))
    g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_timeout(4000);print(g.evaluate("[!!window.__t,!!document.getElementById('yukle'),document.body.getAttribute('data-e')]"));g.screenshot(path='/tmp/h.png');b.close()
