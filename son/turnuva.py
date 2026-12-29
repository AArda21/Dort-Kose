from playwright.sync_api import sync_playwright as P
import time
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':860,'height':398},has_touch=True).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url))
    g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')");g.wait_for_timeout(700);g.touchscreen.tap(430,200);g.wait_for_timeout(1500);print('girisi gectikten sonra',g.evaluate("document.getElementById('e-lobi').classList.contains('girdi')"))
    g.evaluate("__t.insanla([0,0,0,0]);__t.botSec(2)");g.locator('#mod').tap();print(g.locator('#mod').inner_text());[g.locator('#mod').tap() for _ in range(2)];print(g.locator('#mod').inner_text())
    g.locator('#oynaB').tap();t=time.time();son='';n=0
    while time.time()-t<420:
        e=g.evaluate("__t.evre()")
        if e!=son: son=e
        if e=='sonuc': n+=1;g.wait_for_timeout(900);d=g.locator('#devamB').inner_text();print(n,g.locator('#snad').inner_text(),d,flush=True);g.locator('#devamB').tap();g.wait_for_timeout(400)
        if e=='lobi': break
        g.wait_for_timeout(250)
    print(round(time.time()-t),'sn',son,er);b.close()
