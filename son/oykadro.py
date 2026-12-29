# oyun içi kareler (koşma, zıplama, sürme, üfleme): python3 oykadro.py [id ...] -> varlik/oy-<id>.webp + oykadro.json
import json,sys,io,os,glob,time
KF=os.environ.get('KF')
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/';only=sys.argv[1:]
kat=['hayvan0']+[k for k in('ako','pele','kurta','hayvan','hayvan2','hayvan3','insan','insan2','insan3','insan4','gece','bitki','jole','yiyecek','yaratik') if os.path.exists(B+f'kaynak/kat-{k}.js')]
open(B+'kaynak/_kadro.html','w').write('<!doctype html><meta charset=utf-8><body style="margin:0;background:transparent">'+''.join(f'<script src="{f}.js"></script>' for f in['karakter','rig','arac']+['kat-'+k for k in kat]+['alt','sevinc','sevinc2','uzul']))
os.makedirs(B+'ham/kisi',exist_ok=True)
try: K=json.load(open(B+'varlik/oykadro.json')) if not KF else {}
except Exception: K={}
if only and only[0]=='birles': # BIRLES: iki koldan gelen parçaları tek dosyada topla
    for f in only[1:]: K.update(json.load(open(f)))
    json.dump(K,open(B+'varlik/oykadro.json','w'),separators=(',',':'),ensure_ascii=False);only=['-']
SC=.98
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1400,'height':1200});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/_kadro.html')
    g.evaluate('window.defs=Dost.tanimlar()');ids=g.evaluate('Dost.sira');F=g.evaluate('Dost.tumKareler');print(len(ids),er);t0=time.time()
    def cek(js,arg,sc,box):
        g.evaluate('''([js,arg,sc,b])=>{const s=js=='kare'?(arg[1]=='S'?Dost.aracKisi('kart',arg[0],'s0'):arg[1]=='U'?Dost.aracKisi('ucak',arg[0],'s0'):arg[1]=='K'?Dost.portre2(arg[0]):arg[1][0]=='u'?Dost.tuftuf(arg[0],arg[1]):Dost.kare(arg[0],arg[1])):js;document.body.innerHTML=`<svg id="s" width="${b[2]*sc}" height="${b[3]*sc}" viewBox="${b.join(' ')}"><defs>${window.defs}</defs>${s}</svg>`}''',[js,arg,sc,box])
        return Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True,timeout=60000))).convert('RGBA')
    kutu=lambda im:im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
    X=[-340,-560,740,640]
    Q=json.load(open(B+'varlik/kadro.json'))
    for d in ids:
        if only and d not in only: continue
        o=Q[d]['o'];fr={}
        for f in['n0','n1','r0','r1','r2','r3','r4','r5','j0','j1','d0','d1','u0','u1','c0','c1','f0','f1','S','U','K']:
            k=1 if f in'SU' else o
            if f=='K': q=kutu(cek('kare',[d,f],.5,[-300,-300,600,600]));k=104/max((q[2]-q[0])/.5,((q[3]-q[1])/.5)*.92)
            im=cek('kare',[d,f],SC*k,X);c=kutu(im);fr[f]=(im.crop(c),X[0]*k+c[0]/SC,X[1]*k+c[1]/SC)
        W=1020;x=y=2;hh=0;ps={}
        for n in sorted(fr,key=lambda n:-fr[n][0].height):
            q=fr[n][0]
            if x+q.width+2>W: x=2;y+=hh+3;hh=0
            ps[n]=(x,y);x+=q.width+3;hh=max(hh,q.height)
        at=Image.new('RGBA',(W,y+hh+2))
        for n,xy in ps.items(): at.paste(fr[n][0],xy)
        at.save(B+f'varlik/oy-{d}.webp',quality=78,method=5,alpha_quality=85)
        K[d]={n:[*ps[n],fr[n][0].width,fr[n][0].height,round(fr[n][1],1),round(fr[n][2],1)] for n in fr}
        json.dump(K,open(KF or B+'varlik/oykadro.json','w'),separators=(',',':'));print(d,end=' ',flush=True)
    b.close()
if not KF: K={d:K[d] for d in ids if d in K};json.dump(K,open(B+'varlik/oykadro.json','w'),separators=(',',':'))
print(len(K),er)
