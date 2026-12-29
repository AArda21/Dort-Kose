import json,sys,io,time
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/'
S=1.35
only=sys.argv[1:] 
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    g=b.new_page(viewport={'width':2800,'height':1800});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/uret.html');g.evaluate('document.fonts.load("800 29px Baloo","Lokumş")');g.wait_for_timeout(500)
    L=g.evaluate('window.liste');print(len(L),er)
    try: J=json.load(open(B+'ham/konum.json'))
    except Exception: J={}
    t=time.time()
    for n in L:
        if only and n not in only: continue
        x,y,w,h=g.evaluate('([n,s])=>koy(n,s)',[n,S]);g.evaluate('document.fonts.ready.then(()=>1)')
        im=Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True,timeout=60000)))
        if n=='bg': im.convert('RGB').save(B+'ham/bg.png');J[n]=[x,y,w,h];continue
        im=im.convert('RGBA');q=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();im=im.crop(q);im.save(B+f'ham/{n}.png');J[n]=[x+q[0]/S,y+q[1]/S,im.width/S,im.height/S]
    json.dump(J,open(B+'ham/konum.json','w'));print(round(time.time()-t),'sn');b.close()
