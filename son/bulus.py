import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
import io
R=[]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[]
    for w,ts in((3,[5.2,6.4,8.2,9.6,11.6,13.8]),(1,[5.0,5.8,6.8,7.6]),(2,[5.4,7.2,8.6,11])):
        g=b.new_page(viewport={'width':860,'height':398});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')")
        g.evaluate("__t.insanla([0,0,0,0]);__t.oyna('boya')");g.wait_for_function("__t.evre()=='oyun'",timeout=20000);g.evaluate("w=>{__t.don();__t.git(50);const o=__t.O;__t.modBitti([o[w]].concat(o.filter(q=>q!=o[w])))}",w);g.add_style_tag(content='#perde{display:none}');g.evaluate("__t.git(1200)");g.wait_for_timeout(200)
        u=.45
        for t in ts: g.evaluate("ms=>__t.git(ms)",(t-u)*1000);u=t;g.wait_for_timeout(40);R.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).resize((516,239)))
        g.close()
    print(er);b.close()
a=Image.new('RGB',(3*520,((len(R)+2)//3)*243))
for i,m in enumerate(R): a.paste(m,(i%3*520,i//3*243))
a.save('film/bulus.jpg',quality=88)
