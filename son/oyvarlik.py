# mini oyunların arka planları ve eşyaları: python3 oyvarlik.py [ad ...]  -> varlik/bg-*.webp, varlik/{hd,sd}-oyn.webp + oyn.json
import json,sys,io,os
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/';only=sys.argv[1:];S=1.35;os.makedirs(B+'ham/oyn',exist_ok=True)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page(viewport={'width':2700,'height':1700});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/oyunlar.html');g.evaluate('j=>{window.ENG=j}',json.load(open(B+'engeller.json')));g.evaluate('Promise.all([document.fonts.load("800 29px BC","Aü"),document.fonts.load("800 29px BC","Ş")])');print(er)
    for n in g.evaluate('sahneler'):
        if only and n not in only: continue
        g.evaluate('n=>{sahne(n,1)}',n);im=Image.open(io.BytesIO(g.locator('#s').screenshot(timeout=90000))).convert('RGB')
        im.save(B+f'varlik/hd-bg-{n}.webp',quality=80,method=6);im.resize((1200,744),Image.LANCZOS).save(B+f'varlik/sd-bg-{n}.webp',quality=76,method=6);im.resize((1000,620)).save(B+f'film/bg-{n}.jpg',quality=88);print(n,os.path.getsize(B+f'varlik/hd-bg-{n}.webp')//1024,end=' | ',flush=True)
    try: J=json.load(open(B+'ham/oyn/konum.json'))
    except Exception: J={}
    for n in g.evaluate('liste'):
        if only and n not in only and 'esya' not in only: continue
        x,y,w,h=g.evaluate('([n,s])=>koy(n,s)',[n,S]);im=Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True))).convert('RGBA');q=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();im=im.crop(q);im.save(B+f'ham/oyn/{n}.png');J[n]=[x+q[0]/S,y+q[1]/S]
    J={n:J[n] for n in g.evaluate('liste') if n in J};json.dump(J,open(B+'ham/oyn/konum.json','w'));print(er);b.close()
D={}
for ad,sc in(('hd',1.35),('sd',.8)):
    k=sc/S;im={n:Image.open(B+f'ham/oyn/{n}.png') for n in J};im={n:q if k==1 else q.resize((max(1,round(q.width*k)),max(1,round(q.height*k))),Image.LANCZOS) for n,q in im.items()}
    W=2040 if ad=='hd' else 1240;x=y=2;hh=0;ps={}
    for n in sorted(im,key=lambda n:-im[n].height):
        if x+im[n].width+2>W: x=2;y+=hh+3;hh=0
        ps[n]=(x,y);x+=im[n].width+3;hh=max(hh,im[n].height)
    at=Image.new('RGBA',(W,y+hh+2))
    for n,xy in ps.items(): at.paste(im[n],xy)
    at.save(B+f'varlik/{ad}-oyn.webp',quality=86,method=6,alpha_quality=92);D[ad]={'s':sc,'k':{n:[*ps[n],im[n].width,im[n].height,round(J[n][0],1),round(J[n][1],1)] for n in im}};print(ad,at.size)
json.dump(D,open(B+'varlik/oyn.json','w'),separators=(',',':'))
m=Image.open(B+'varlik/hd-oyn.webp');n=Image.new('RGB',m.size,'#6b86a8');n.paste(m,(0,0),m);n.resize((m.width//2,m.height//2)).save(B+'film/oyn.png')
