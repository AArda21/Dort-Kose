# her mini oyunu botlarla oynatır, kareler alır: python3 gor.py id sn[,sn..] [bot] [kural]
import sys
from playwright.sync_api import sync_playwright as P
ids=sys.argv[1].split(',');ts=[float(x) for x in sys.argv[2].split(',')]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':860,'height':398},device_scale_factor=1.25).new_page();er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url));g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')",timeout=60000)
    if ids[0]=='lobi':
        g.wait_for_timeout(500);g.screenshot(path='film/g-lobi.jpg',type='jpeg',quality=88);g.locator('#oyunsec').click();g.wait_for_timeout(300);g.screenshot(path='film/g-secim.jpg',type='jpeg',quality=88);g.locator('#geri').click();g.locator('#kadroac').click();g.wait_for_timeout(300);g.screenshot(path='film/g-kadro.jpg',type='jpeg',quality=88);print(er);sys.exit()
    for i in ids:
        g.evaluate("([i,k])=>{__t.insanla([0,0,0,0]);__t.oyna(i,k)}",[i,sys.argv[3] if len(sys.argv)>3 else None]);g.wait_for_function("__t.evre()=='geri'",timeout=20000);g.evaluate("__t.don()");g.wait_for_timeout(60);u=0;g.add_style_tag(content='.sayac{display:none!important}')
        for k,t in enumerate(ts):
            g.evaluate("ms=>__t.git(ms)",(t-u)*1000);u=t;g.wait_for_timeout(700);g.screenshot(path=f'film/g-{i}{k}.jpg',type='jpeg',quality=88)
        r=g.evaluate("async()=>{let n=0,k=0;while(__t.evre()!='sonuc'&&n<400){__t.git(500);if(__t.evre()=='mbit'||__t.evre()=='oyun')k++;n++;await new Promise(r=>setTimeout(r,__t.evre()=='mbit'?60:0))}return [k/2,__t.evre(),__t.sirali()&&__t.sirali().map(o=>o.id)]}");g.wait_for_timeout(700);g.screenshot(path=f'film/g-{i}S.jpg',type='jpeg',quality=88);print(i,r,er[:3]);er.clear();g.reload();g.wait_for_function("window.__t&&!document.getElementById('yukle')",timeout=60000)
    b.close()
