import json
from PIL import Image
J=json.load(open('ham/konum.json'));S=1.35
ort=[n for n in J if n!='bg' and not(n[0] in 'lbsy' and len(n)==3 and n[1] in 'btoka')]
grup={'o':ort}
for ad,sc in(('hd',1.35),('sd',.8)):
    ks=sc/S;D={'s':sc,'k':{}};top=0
    bg=Image.open('ham/bg.png');
    if ad=='sd': bg=bg.resize((1400,868),Image.LANCZOS)
    else: bg=bg.resize((2400,1488),Image.LANCZOS)
    bg.save(f'varlik/{ad}-bg.webp',quality=82 if ad=='hd' else 78,method=6)
    for gi,(g,L) in enumerate(grup.items()):
        im={}
        for n in L:
            q=Image.open(f'ham/{n}.png');im[n]=q if ks==1 else q.resize((max(1,round(q.width*ks)),max(1,round(q.height*ks))),Image.LANCZOS)
        W=2040 if ad=='hd' else 1240;x=y=2;hh=0;ps={}
        for n in sorted(L,key=lambda n:-im[n].height):
            q=im[n]
            if x+q.width+2>W: x=2;y+=hh+3;hh=0
            ps[n]=(x,y);x+=q.width+3;hh=max(hh,q.height)
        H=y+hh+2;at=Image.new('RGBA',(W,H))
        for n,(x,y) in ps.items(): at.paste(im[n],(x,y));D['k'][n]=[gi,x,y,im[n].width,im[n].height,round(J[n][0],1),round(J[n][1],1)]
        at.save(f'varlik/{ad}-{g}.webp',quality=88,method=6,alpha_quality=95);print(ad,g,W,H);top+=W*H*4
    json.dump(D,open(f'varlik/{ad}.json','w'),separators=(',',':'));print(ad,'bellek MB',round((top+bg.width*bg.height*4)/1e6))
