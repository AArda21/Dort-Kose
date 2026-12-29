# python3 cok.py cikti.jpg sutun olcek id:kare id:kare ...  (doğrudan çizimden, büyük)
import sys
from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/';o,c,s=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]);L=sys.argv[4:]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);er=[];g=b.new_page(viewport={'width':1600,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/_kadro.html')
    W=int(380*s);H=int(360*s)
    g.evaluate('''([L,c,s,W,H])=>{const R=Math.ceil(L.length/c);document.body.innerHTML=`<svg id="s" width="${c*W}" height="${R*H}"><defs>${Dost.tanimlar()}</defs><rect width="100%" height="100%" fill="#a9bacd"/>${L.map((k,i)=>{const q=k.split(':');return `<g transform="translate(${(i%c+.45)*W},${((i/c|0)+1)*H-22*s}) scale(${s})">${q[1]=='S'?Dost.aracKisi('kart',q[0],'s0'):q[1][0]=='u'?Dost.tuftuf(q[0],q[1]):Dost.kare(q[0],q[1])}</g>`}).join('')}</svg>`}''',[L,c,s,W,H])
    g.locator('#s').screenshot(path=B+'film/'+o,type='jpeg',quality=88);print(er);b.close()
