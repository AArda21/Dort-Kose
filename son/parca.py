# Karakterleri eklemli parçalara ayırır: python3 parca.py [id ...]  -> varlik/p-<id>.webp + ham/p/<id>.json ; birleştir: python3 parca.py birles
import json,sys,io,os,math,time
import numpy as np
from playwright.sync_api import sync_playwright as P
from PIL import Image
B='/home/claude/oyun/son/';only=sys.argv[1:];os.makedirs(B+'ham/p',exist_ok=True)
Q=json.load(open(B+'varlik/kadro.json'))
if only==['birles']:
    K={d:json.load(open(B+f'ham/p/{d}.json')) for d in Q}
    for d in K: K[d]['g']['hv']=int(Q[d]['kat']=='hayvan' and d!='yosun')
    json.dump(K,open(B+'varlik/iskelet.json','w'),separators=(',',':'),ensure_ascii=False)
    print(len(K),os.path.getsize(B+'varlik/iskelet.json')//1024,'KB',sum(os.path.getsize(B+f'varlik/p-{d}.webp') for d in K)/1e6,'MB');sys.exit()
JS=r'''
window.D=Dost;const {pz,yuzey,uzuv,el}=D.yardim,I=p=>p,G0=P=>pz(P),RR=Math.PI/180,n2=v=>Math.round(v*10)/10;
const gr=h=>{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.innerHTML=h;return d};
window.eskiP=(k,yz)=>{const a=k.id,q=k.kolL,w=k.w,L=k.L,d=gr(D.ciz(a,'kazan',()=>({kalca:[0,0],rot:0,bas:0,yuz:yz,elAw:[0,q],elOw:[0,q],dA:0,dO:0,ayakA:[w*.4,L-4,0,1],ayakO:[-w*.38,L-4,0,1],dizA:[w*.4,L/2-4],dizO:[-w*.38,L/2-4]})));const al=n=>d.querySelector(`[data-p="${n}"]`);return{d,al}};
window.PARCA={
 kafa(k,yz){if(!k.eski)return k.kafa(yz,'n0');const g=eskiP(k,yz).al('kafa');g.removeAttribute('transform');return g.outerHTML},
 govde(k){if(!k.eski)return k.govde(G0,I,'sakin',k,'n0');const g=eskiP(k,'sakin').al('govde');g.lastElementChild.remove();return g.outerHTML},
 arka(k){if(!k.eski)return k.arka?k.arka(G0,I,'sakin','n0'):'';const e=eskiP(k,'sakin');return['canta','atki-uc'].map(n=>e.al(n)).filter(Boolean).map(x=>x.outerHTML).join('')},
 on(k){if(!k.eski)return (k.on?k.on(G0,I,'sakin','n0'):'')+(k.kafaOnu?k.kafaOnu(G0,I,'sakin','n0'):'');const g=eskiP(k,'sakin').al('atki');return g?g.outerHTML:''},
 kol(k,y){const q=k.kolL;if(k.eski){const g=eskiP(k,'sakin').al(y>0?'kolArka':'kolOn');return `<g transform="translate(${y>0?-k.w*.56:k.w*.56},${k.h*(y>0?.8:.76)})">${g.outerHTML}</g>`}
  const A=[0,0],E=[0,q/2],C=[0,q];return k.kolCiz?k.kolCiz(A,E,C,y,'sakin','n0'):yuzey(uzuv(A,E,C,k.kol),k.kolM||k.deri,'m')+(k.el?k.el(C,E,y,'sakin'):D.elCiz(k.deri,k.kol[2]*1.12,C,E,y))},
 bacak(k){const L=k.L;if(k.eski){const g=eskiP(k,'sakin').al('bacakArka');g.firstElementChild.remove();return `<g transform="translate(${-k.w*.4},4)">${g.outerHTML}</g>`}
  const A=[0,0],E=[0,L/2],C=[0,L];return k.bacakCiz?k.bacakCiz(A,E,C,[0,L,0,1],'sakin','n0'):yuzey(uzuv(A,E,C,k.bacak),k.bacakM||k.deri,'m')},
 ayak(k){if(k.eski){const g=eskiP(k,'sakin').al('bacakArka').firstElementChild;return `<g transform="translate(${-k.w*.4},${4-k.L})">${g.outerHTML}</g>`}return k.ayakCiz?k.ayakCiz([0,0],0,1):D.ayakCiz(k.ayakM||k.deri,[0,0],0,1,k.ayak)}};
window.COZ=(k,p)=>{const w=k.w,h=k.h,c=Math.cos(p.rot*RR),s=Math.sin(p.rot*RR),T=q=>[p.kalca[0]+q[0]*c-q[1]*s,p.kalca[1]+q[0]*s+q[1]*c],oz=k.omuzY,kx=k.kalcaX,bs=Array.isArray(k.bas)?k.bas:(D.bilgi[k.id]||{}).bas||[4,-40];
 const omA=T(p.omA||[w*.56,-h*oz]),omO=p.omO?T(p.omO):p.tur=='omuz'?T([w*.5,-h*.66]):T([-w*.56,-h*(p.tur=='bekle'||p.tur=='agla'?oz-.12:oz-.03)]);
 const eA=p.elAd||(p.elA?T(p.elA):[omA[0]+p.elAw[0],omA[1]+p.elAw[1]]),eO=p.elOd||(p.elO?T(p.elO):[omO[0]+p.elOw[0],omO[1]+p.elOw[1]]);
 const dir=(a,b,d)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,f=d*k.kolL/66;return[m[0]-(b[1]-a[1])/l*f,m[1]+(b[0]-a[0])/l*f]};
 const N=T([0,-h]),bk=p.bk||[0,0],H=[N[0]+bk[0]+bs[0]+(p.tur=='omuz'?-w*.16:0),N[1]+bk[1]+bs[1]+(p.tur=='omuz'?4:0)];
 const hA=T([w*kx,-4]),hO=T(p.tur=='tekme'?[w*.16,-h*.06]:[-w*(kx-.02),-4]);
 return{t:p.tur,y:p.yuz,k:p.kol||0,v:[...p.kalca,p.rot,...H,p.rot*.35+p.bas,...omA,...dir(omA,eA,p.dA),...eA,...omO,...dir(omO,eO,p.dO),...eO,...hA,...p.dzA,...p.ayA,...hO,...p.dzO,...p.ayO].map(n2)}};
window.KAT=(id,f)=>{const o=D.sevT(id,f);if(o.kare)return{tam:o.kare(+f[1],D.sevV(D.kadro[id],+f[1]))};const p=D.pozAl(D.kadro[id],f),r=COZ(D.kadro[id],p).v,k=D.kadro[id],c=Math.cos(p.rot*RR),s=Math.sin(p.rot*RR),T=q=>[p.kalca[0]+q[0]*c-q[1]*s,p.kalca[1]+q[0]*s+q[1]*c],W=D.sevKat(id,f,p,T,[r[10],r[11]],[r[16],r[17]],[r[3],r[4]],r[5]);return{arka:W.arka,orta:W.orta,ust:W.ust,kirp:o.kirpY}};
'''
SC=1.9;SP=1.3
def kutu(im): return im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox()
def bol(im,ox,oy,s,eY):   # uzuv: dirsekte yuvarlak kapakla ikiye böl. eY dirseğin piksel satırı
    a=np.asarray(im).astype(np.float32);al=a[...,3];y=int(round(eY));sat=np.where(al[min(y,al.shape[0]-1)]>128)[0]
    cx,r=((sat[0]+sat[-1]+1)/2,(sat[-1]-sat[0]+1)/2) if len(sat) else (-ox,8)
    X=np.arange(al.shape[1])+.5-cx;kp=np.sqrt(np.clip(r*r-X*X,0,None));Y=(np.arange(al.shape[0])+.5-eY)[:,None]
    u=a.copy();u[...,3]=al*np.clip(kp[None]-Y+.5,0,1);l=a.copy();l[...,3]=al*np.clip(Y+kp[None]+.5,0,1)
    return Image.fromarray(u.astype(np.uint8)),Image.fromarray(l.astype(np.uint8))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1400,'height':1250});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+B+'kaynak/_kadro.html');g.evaluate(JS+'window.DF=D.tanimlar();0')
    def cek(svg,sc,X):
        if not svg: return None
        g.evaluate('([s,sc,b])=>{document.body.innerHTML=`<svg id="s" style="display:block" width="${b[2]*sc}" height="${b[3]*sc}" viewBox="${b.join(" ")}"><defs>${DF}</defs>${s}</svg>`}',[svg,sc,X])
        return Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True,timeout=60000))).convert('RGBA')
    t0=time.time()
    for d in (only or list(Q)):
        o=Q[d]['o'];F={};s=SC*o
        def ekle(ad,im,X,sc):
            if im is None: return
            c=kutu(im)
            if c: F[ad]=(im.crop(c),X[0]+c[0]/sc,X[1]+c[1]/sc,sc)
        T=g.evaluate('d=>{const k=D.kadro[d];return{w:k.w,h:k.h,L:k.L,q:k.kolL,oz:k.omuzY,kx:k.kalcaX,ay:k.ayak,b:Array.isArray(k.bas)?k.bas:(D.bilgi[d]||{}).bas||[4,-40],as:D.aracOlcek(d)}}',d)
        ks=g.evaluate('d=>(D.kadro[d].ozelKare||[]).filter(f=>!/^(top|[rn]\\d)/.test(f)||(d=="pele"&&0)).concat(D.sev[d].m=="toplu"?[]:[0,1,2,3,4,5,6,7,8].slice(0,D.sev[d].n||4).map(i=>"w"+i),[0,1,2,3,4,5].slice(0,D.kyb[d].n).map(i=>"l"+i))',d);ks=list(dict.fromkeys(ks))
        poz={};kat={};tam=[]
        X=[-340,-560,740,640]
        for f in ks:
            if f[0] in 'wl':
                W=g.evaluate('([d,f])=>KAT(d,f)',[d,f])
                if W.get('tam'): ekle('T'+f,cek(W['tam'],SP*o,X),X,SP*o);tam.append(f);continue
                for i,n in enumerate(('arka','orta','ust')):
                    if W.get(n): ekle(f+n[0],cek(W[n],SP*o,X),X,SP*o)
                if W.get('kirp') is not None: kat.setdefault('kirp',{})[f[0]]=W['kirp']
            poz[f]=g.evaluate('([d,f])=>COZ(D.kadro[d],D.pozAl(D.kadro[d],f))',[d,f])
        yz=['sakin','mutlu','sikis','kizgin','gergin','agla','uyku']+[v['y'] for v in poz.values()]
        H=[-250,-250,500,500]
        for y in dict.fromkeys(yz): ekle('k:'+y,cek(g.evaluate('([d,y])=>PARCA.kafa(D.kadro[d],y)',[d,y]),s,H),H,s)
        H=[-330,-340,660,520]
        for ad in('govde','arka','on'): ekle(ad[0]+':',cek(g.evaluate('([d,y])=>PARCA[y](D.kadro[d])',[d,ad]),s,H),H,s)
        H=[-110,-70,220,320]
        for ad,js,u in(('p','kol(D.kadro[d],1)',T['q']),('n','kol(D.kadro[d],-1)',T['q']),('b','bacak(D.kadro[d])',T['L'])):
            im=cek(g.evaluate('d=>PARCA.'+js,d),s,H)
            for h,x in zip('ul',bol(im,H[0]*s,H[1]*s,s,(u/2-H[1])*s)): ekle(ad+h,x,H,s)
        H=[-90,-90,180,180];ekle('ayak',cek(g.evaluate('d=>PARCA.ayak(D.kadro[d])',d),s,H),H,s)
        ex=g.evaluate('d=>((D.kadro[d].ozelKare||[]).filter(f=>/^top/.test(f))).concat(D.sev[d].sabit?["y0"]:[],(D.sev[d].parca||[]).map((_,i)=>"q"+i),D.kyb[d].sabit?["x0"]:[],(D.kyb[d].parca||[]).map((_,i)=>"e"+i))',d)
        for f in ex: ekle(f,cek(g.evaluate('([d,f])=>D.kare(d,f)',[d,f]),SP*o,X),X,SP*o)
        # aynı resimleri birleştir, paketle
        gor={};ps={};at=[]
        for n,(im,x,y,sc) in F.items():
            h=(im.size,hash(im.tobytes()));
            if h in gor: ps[n]=gor[h];continue
            gor[h]=n;ps[n]=n
        W=1024;px=py=2;hh=0;yr={}
        for n in sorted([n for n in F if ps[n]==n],key=lambda n:-F[n][0].height):
            im=F[n][0]
            if px+im.width+2>W: px=2;py+=hh+2;hh=0
            yr[n]=(px,py);px+=im.width+2;hh=max(hh,im.height)
        S=Image.new('RGBA',(W,py+hh+2))
        for n,xy in yr.items(): S.paste(F[n][0],xy)
        S.save(B+f'varlik/p-{d}.webp',quality=82,method=5,alpha_quality=90)
        R={n:[*yr[ps[n]],F[n][0].width,F[n][0].height,round(F[n][1],1),round(F[n][2],1),round(F[n][3],3)] for n in F}
        J={'g':T,'r':R,'p':{f:[v['t'],v['y'],v['k'],v['v']] for f,v in poz.items()}};J.update(kat)
        json.dump(J,open(B+f'ham/p/{d}.json','w'),separators=(',',':'),ensure_ascii=False);print(d,S.size,os.path.getsize(B+f'varlik/p-{d}.webp')//1024,'KB',er[:2] if er else '',flush=True);er.clear()
    print(round(time.time()-t0),'sn');b.close()
