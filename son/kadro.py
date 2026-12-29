# tüm karakterleri kare kare resme döker ve paketler: python3 kadro.py [id ...]
import json,sys,io,os,glob,time
KF=os.environ.get('KF')
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/';only=sys.argv[1:]
kat=['hayvan0']+[k for k in('ako','pele','kurta','hayvan','hayvan2','hayvan3','insan','insan2','insan3','insan4','gece','bitki','jole','yiyecek','yaratik') if os.path.exists(B+f'kaynak/kat-{k}.js')]
open(B+'kaynak/_kadro.html','w').write('<!doctype html><meta charset=utf-8><body style="margin:0;background:transparent">'+''.join(f'<script src="{f}.js"></script>' for f in['karakter','rig','arac']+['kat-'+k for k in kat]+['alt','sevinc','sevinc2','uzul']))
os.makedirs(B+'ham/kisi',exist_ok=True)
try: K=json.load(open(B+'varlik/kadro.json')) if not KF else {}
except Exception: K={}
if only and only[0]=='birles': # BIRLES: iki koldan gelen parçaları tek dosyada topla
    for f in only[1:]: K.update(json.load(open(f)))
    json.dump(K,open(B+'varlik/kadro.json','w'),separators=(',',':'),ensure_ascii=False);only=['-']
SC=1.3
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1400,'height':1200});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/_kadro.html')
    g.evaluate('window.defs=Dost.tanimlar()');ids=g.evaluate('Dost.sira');F=g.evaluate('Dost.tumKareler');print(len(ids),er);t0=time.time()
    def cek(js,arg,sc,box):
        g.evaluate('''([js,arg,sc,b])=>{const s=js=='kare'?Dost.kare(arg[0],arg[1]):js;document.body.innerHTML=`<svg id="s" width="${b[2]*sc}" height="${b[3]*sc}" viewBox="${b.join(' ')}"><defs>${window.defs}</defs>${s}</svg>`}''',[js,arg,sc,box])
        return Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True,timeout=60000))).convert('RGBA')
    kutu=lambda im:im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
    X=[-340,-560,740,640]
    for d in ids:
        if only and only!=['eksik'] and d not in only: continue
        if only==['eksik'] and d in K and 'alt' in K[d]: continue
        T=g.evaluate('d=>{const t=Dost.kadro[d];return {ad:t.ad,kat:t.kat,alt:t.alt||"",r:t.renk,k:t.koyu,a:t.acik,w:t.w,h:t.h,L:t.L}}',d)
        q=kutu(cek('kare',[d,'b0'],.5,X));yuk=(q[3]-q[1])/.5;gen=(q[2]-q[0])/.5
        o=min(1.05,268/yuk,235/gen)
        if d in('lokum','boncuk','somun','yosun'): o={'lokum':.92,'boncuk':1.02,'somun':.84,'yosun':.93}[d]
        fr={}
        for f in F+g.evaluate('d=>(Dost.kadro[d].ozelKare||[]).concat(Dost.sev[d].m=="toplu"?[]:[0,1,2,3,4,5,6,7,8].slice(0,Dost.sev[d].n||4).map(i=>"w"+i),Dost.sev[d].sabit?["y0"]:[],(Dost.sev[d].parca||[]).map((_,i)=>"q"+i),[0,1,2,3,4,5].slice(0,Dost.kyb[d].n).map(i=>"l"+i),Dost.kyb[d].sabit?["x0"]:[],(Dost.kyb[d].parca||[]).map((_,i)=>"e"+i))',d):
            im=cek('kare',[d,f],SC*o,X);c=kutu(im);fr[f]=(im.crop(c),X[0]*o+c[0]/SC,X[1]*o+c[1]/SC)
        uc=fr['t2'][1]+fr['t2'][0].width/SC;vy=(-T['L']*1.35-T['h']*.3)*o
        R={'ad':T['ad'],'kat':T['kat'],'alt':T['alt'],'r':T['r'],'k':T['k'],'a':T['a'],'vx':round(uc-6),'vy':round(vy),'dx':round(max(-104,min(-58,52-uc))),'o':round(o,3),'gg':round(max(.7,min(1.4,gen*o/170)),2)}
        R['sv']=g.evaluate('d=>{const s=Dost.sev[d];return {f:s.f,d:s.d,dl:s.dl||0,m:s.m,p:s.p||0,n:(s.parca||[]).length,y:s.sabit?1:0,s:s.ses||""}}',d);R['kv']=g.evaluate('d=>{const s=Dost.kyb[d];return {f:s.f,d:s.d,dl:s.dl||0,m:s.m,p:s.p||0,n:(s.parca||[]).length,y:s.sabit?1:0,s:s.ses||""}}',d)
        for ad,sc in(('hd',1),('sd',.6)):
            I={n:(im if sc==1 else im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.LANCZOS)) for n,(im,_,_) in fr.items()}
            W=2040 if ad=='hd' else 1240;x=y=2;hh=0;ps={}
            for n in sorted(I,key=lambda n:-I[n].height):
                if x+I[n].width+2>W: x=2;y+=hh+3;hh=0
                ps[n]=(x,y);x+=I[n].width+3;hh=max(hh,I[n].height)
            at=Image.new('RGBA',(W,y+hh+2))
            for n,xy in ps.items(): at.paste(I[n],xy)
            at.save(B+f'varlik/{ad}-{d}.webp',quality=79 if ad=='hd' else 76,method=5,alpha_quality=85)
            R[ad]={n:[*ps[n],I[n].width,I[n].height,round(fr[n][1],1),round(fr[n][2],1)] for n in I}
        # portre
        bb=g.evaluate('''d=>{document.body.innerHTML=`<svg id="s" width="400" height="400" viewBox="-200 -200 400 400"><defs>${window.defs}</defs><g id="q">${Dost.portre2(d)}</g></svg>`;return 1}''',d)
        im=Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True))).convert('RGBA');c=kutu(im);w=c[2]-c[0];h=c[3]-c[1];k=min(.62,82/w,92/h);cx=(c[0]+c[2])/2-200;cy=(c[1]+c[3])/2-200
        cek(f'<clipPath id="pc"><circle r="50"/></clipPath><g clip-path="url(#pc)"><circle r="50" fill="{T["a"]}"/><g transform="translate({-cx*k:.1f},{4-cy*k:.1f}) scale({k:.3f})">'+g.evaluate('d=>Dost.portre2(d)',d)+'</g></g>',None,1.36,[-50,-50,100,100]).resize((136,136)).save(B+f'ham/kisi/{d}.png')
        K[d]=R;json.dump(K,open(KF or B+'varlik/kadro.json','w'),separators=(',',':'),ensure_ascii=False);print(d,'ölçek',round(o,2),'uç',round(uc),end=' | ',flush=True)
    b.close()
if KF: print('bitti',er);sys.exit()
K={d:K[d] for d in ids if d in K};L=list(K);S=10;at=Image.new('RGBA',(S*140,((len(L)-1)//S+1)*140))
for i,d in enumerate(L): at.paste(Image.open(B+f'ham/kisi/{d}.png').convert('RGBA'),(i%S*140+2,i//S*140+2));K[d]['p']=i
at.save(B+'varlik/yuzler.webp',quality=88,method=6)
json.dump(K,open(B+'varlik/kadro.json','w'),separators=(',',':'),ensure_ascii=False);print('\n',len(K),'karakter',round(time.time()-t0),'sn',er)
