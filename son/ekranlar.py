# yeni arayüzün bütün ekranları: python3 ekranlar.py gen yuk ad
import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
w,h,ad=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.6 if w<900 else 1,has_touch=True);g=c.new_page();er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url));g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')",timeout=60000);L=[]
    def s(n): g.wait_for_timeout(500);g.screenshot(path=f'film/{ad}-{n}.jpg',type='jpeg',quality=88);L.append(n)
    g.wait_for_timeout(300);g.screenshot(path=f'film/{ad}-giris.jpg',type='jpeg',quality=88);L.append('giris');g.wait_for_timeout(1300);g.screenshot(path=f'film/{ad}-giris2.jpg',type='jpeg',quality=88);L.append('giris2');g.wait_for_timeout(1500);s('lobi');g.locator('[data-git=ayar]').tap();s('ayar');g.locator('.kapat').tap();g.locator('#e-lobi [data-git=secim]').tap();s('oyunlar');g.locator('#sekme button').nth(2).tap();s('kapis')
    g.locator('#e-oyunlar [data-git=lobi]').tap();g.locator('#e-lobi [data-git=kadro]').tap();s('karakter');g.locator('#vdok').tap();g.wait_for_timeout(700);s('sevinc');g.locator('#e-karakter .buyuk').tap()
    g.evaluate("__t.oyna('yaris')");g.wait_for_function("__t.evre()=='geri'");g.wait_for_timeout(1900);s('geri');g.wait_for_function("__t.evre()=='oyun'");g.wait_for_timeout(1500);s('hud');g.locator('#durB').tap();s('dur');g.locator('#durD').tap()
    g.evaluate("__t.modBitti(__t.O.slice())");g.wait_for_function("__t.evre()=='bitis'",timeout=9000);g.wait_for_timeout(2600);s('bitis');g.evaluate("__t.goster()");g.wait_for_timeout(900);s('sonuc');g.locator('#anaB').tap()
    g.evaluate("__t.turnuva()");g.wait_for_function("__t.evre()=='oyun'",timeout=30000);g.evaluate("__t.mod()?__t.modBitti([1,2,3,0].map(i=>__t.O[i])):0");
    if g.evaluate("!!__t.mod()"):
        g.wait_for_function("__t.evre()=='bitis'",timeout=9000);g.wait_for_timeout(300);g.evaluate("__t.goster()");g.wait_for_timeout(1000);s('tsonuc');g.locator('#devamB').tap();s('kural')
    print(er);b.close()
n=len(L);S=3;W=1560//S;H=round(W*h/w);a=Image.new('RGB',(S*(W+4),((n+S-1)//S)*(H+4)))
for i,m in enumerate(L): a.paste(Image.open(f'film/{ad}-{m}.jpg').resize((W,H),Image.LANCZOS),(i%S*(W+4),i//S*(H+4)))
a.save(f'film/{ad}.jpg',quality=88)
