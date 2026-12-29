# ekran görüntüleri: python3 cek.py [ekran,ekran..] -> ../ekran/<ad>-<genişlik>.jpg
import sys
from playwright.sync_api import sync_playwright as P
E=sys.argv[1].split(',') if len(sys.argv)>1 else ['lobi','oyunlar','karakter','sonuc','hud','hud-can','ayar','kural','kural-2','tanit','tanit-basla','dur']
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w,h in((1600,740),(915,412),(1280,720),(1024,768)):
        g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1 if w>1000 else 1.75);er=[]
        g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url))
        for e in E:
            g.goto('about:blank');g.goto(f'file:///home/claude/oyun/son/ui-a/ui.html#{e}');g.wait_for_load_state('networkidle');g.wait_for_timeout(1900);g.screenshot(path=f'../ekran/{e}-{w}.jpg',type='jpeg',quality=90)
            t=g.evaluate("""()=>[].filter.call(document.querySelectorAll('.ek.ac b,.ek.ac small,.ek.ac h2,.ek.ac h3,.ek.ac em,.ek.ac p'),e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline').map(e=>e.textContent)""")
            k=g.evaluate("""()=>{const B=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--b'));return [].filter.call(document.querySelectorAll('.ek.ac button'),e=>{const r=e.getBoundingClientRect();return r.width<10.95*B||r.height<10.95*B}).map(e=>e.className+' '+e.textContent)}""")
            print(w,e,'taşan',t,'küçük tuş',k,er[:3])
    b.close()
