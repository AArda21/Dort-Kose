# bütün karakterlerin karelerini tablo yapar: python3 denet.py oy|hd|w|l  -> film/dn-<tür>-N.jpg
import json,sys
from PIL import Image,ImageDraw
t=sys.argv[1];K=json.load(open('varlik/kadro.json'));O=json.load(open('varlik/oykadro.json'));ids=sys.argv[2].split(',') if len(sys.argv)>2 else list(K)
if t=='oy': fr=['n0','r0','r1','r2','r3','r4','r5','j0','j1','d0','d1','u0','S'];S=.98
else: fr={'hd':['b0','b3','t0','t1','t2','o0','o1','k0','k1','k2','k3','a0','a2'],'w':['w%d'%i for i in range(9)]+['q0'],'l':['l%d'%i for i in range(6)]}[t];S=1.3
C,Y=118,128;N=10
for s in range(0,len(ids),N):
    a=Image.new('RGB',(C*len(fr)+60,Y*len(ids[s:s+N])),'#8fa3bd');d=ImageDraw.Draw(a)
    for r,i in enumerate(ids[s:s+N]):
        m=Image.open(f'varlik/{"oy" if t=="oy" else "hd"}-{i}.webp').convert('RGBA');k=O[i] if t=='oy' else K[i]['hd'];d.text((2,r*Y+50),i,fill='#000')
        for c,f in enumerate(fr):
            if f not in k: continue
            x,y,w,h,ox,oy=k[f];q=m.crop((x,y,x+w,y+h));z=.42/S;q=q.resize((max(1,int(w*z)),max(1,int(h*z))),Image.LANCZOS);px=int(60+c*C+C/2+ox*.42);py=int(r*Y+118+oy*.42);a.paste(q,(px,py),q)
    a.save(f'film/dn-{t}-{s//N}.jpg',quality=85)
