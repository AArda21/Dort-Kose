# arayüz resimlerini SVG'den pişirir -> ../v/*.webp   kullanım: python3 pisir.py [ad,ad..]
import sys,random,math,io
from PIL import Image
from playwright.sync_api import sync_playwright as P
R=['#F0504A','#2F80ED','#F5A524','#22B573']
RA=['#FF8A7D','#74B0FF','#FFCB66','#5FE0A2']; RK=['#A8242C','#154A9E','#B4660B','#0C7347']; RD=['#6B1420','#0C2E68','#74400A','#06492E']
INK='#0A1A2F'; SARI=('#FFE869','#FFC21A','#C97A00'); CEL=('#3A7BAA','#21527E','#123556'); FIL=('#FFF9EA','#EBDDBE','#B09B6E'); KOY=('#1E4469','#143250','#0B2038')
f1=lambda v:round(v,1)
def lerp(a,b,t):
    A=[int(a[i:i+2],16) for i in(1,3,5)];B=[int(b[i:i+2],16) for i in(1,3,5)];return '#%02x%02x%02x'%tuple(round(x+(y-x)*t) for x,y in zip(A,B))
def yol(p,r):
    n=len(p);d='';r=r if isinstance(r,(list,tuple)) else [r]*n
    for i in range(n):
        a,b,c=p[i-1],p[i],p[(i+1)%n]
        def git(q,k):
            L=math.hypot(q[0]-b[0],q[1]-b[1]) or 1;k=min(k,L/2);return b[0]+(q[0]-b[0])*k/L,b[1]+(q[1]-b[1])*k/L
        s=git(a,r[i]);e=git(c,r[i]);d+=f"{'L' if d else 'M'}{f1(s[0])} {f1(s[1])}Q{f1(b[0])} {f1(b[1])} {f1(e[0])} {f1(e[1])}"
    return d+'Z'
_n=[0]
def gid():_n[0]+=1;return f'g{_n[0]}'
def lg(*st,yon=1):
    i=gid();return f'<linearGradient id="{i}" x1="0" y1="0" x2="{0 if yon else 1}" y2="{1 if yon else 0}">'+''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o,c,a in st)+'</linearGradient>',f'url(#{i})'
def rg(*st,ek=''):
    i=gid();return f'<radialGradient id="{i}" {ek}>'+''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o,c,a in st)+'</radialGradient>',f'url(#{i})'
def bl(s):return f'<filter id="b{str(s).replace(".","_")}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{s}"/></filter>'
BL=''.join(bl(s) for s in(1,2,3,5,8,14,24,40,70))
def levha(d,ust,alt,yan,derin=9,cizgi=3.5,golge=1,parlak=.55,ek='',kenar=None):
    """boyalı metal levha: koyu dış çizgi, alt kalınlık, üst ışık, yarı parlama"""
    g,u=lg((0,ust,1),(1,alt,1));g2,u2=lg((0,yan,1),(1,lerp(yan,'#000000',.25),1));c=gid();s=''
    if golge:s+=f'<path d="{d}" transform="translate(0 {derin+5})" fill="#041020" opacity=".4" filter="url(#b3)"/>'
    for i in range(0,derin+1):s+=f'<path d="{d}" transform="translate(0 {i})" fill="{INK}" stroke="{INK}" stroke-width="{cizgi*2}" stroke-linejoin="round"/>'
    for i in range(1,derin+1):s+=f'<path d="{d}" transform="translate(0 {i})" fill="{u2 if i==derin else yan}"/>'
    g4,u4=lg((0,lerp(ust,'#ffffff',.7),1),(.55,lerp(ust,'#ffffff',.5),.25),(1,ust,0));g5,u5=lg((0,yan,0),(.5,yan,0),(1,lerp(alt,yan,.85),1))
    s+=g4+g5+f'<path d="{d}" fill="{u}"/><clipPath id="{c}"><path d="{d}"/></clipPath><g clip-path="url(#{c})">{ek}<path d="{d}" fill="none" stroke="{u5}" stroke-width="6" opacity=".8" transform="translate(0 -2.2)" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{u4}" stroke-width="5.5" opacity="{parlak}" transform="translate(0 2)" stroke-linejoin="round"/>'
    if kenar:s+=f'<path d="{d}" fill="none" stroke="{kenar}" stroke-width="9"/>'
    return g+g2+s+'</g>'
def kuyu(d,r1='#0C2440',r2='#173A5C',cizgi=3):
    g,u=lg((0,r1,1),(1,r2,1));c=gid()
    return g+f'<path d="{d}" fill="{u}"/><clipPath id="{c}"><path d="{d}"/></clipPath><g clip-path="url(#{c})"><path d="{d}" fill="none" stroke="#030B18" stroke-width="10" opacity=".55" filter="url(#b3)" transform="translate(0 2)"/></g><path d="{d}" fill="none" stroke="#5E94BC" stroke-width="1.6" opacity=".5" transform="translate(0 1.6)"/><path d="{d}" fill="none" stroke="{INK}" stroke-width="{cizgi}"/>'
is_={}
def is_ekle(ad,w,h,s,olcek=2,kal=86,saydam=True):is_[ad]=(w,h,s,olcek,kal,saydam)
def cerceve(w,h,x0,y0,x1,y1,k):  # köşeleri kesik
    return yol([(x0+k,y0),(x1,y0),(x1,y1-k),(x1-k,y1),(x0,y1),(x0,y0+k)],[10,16,10,10,16,10])
def egik(x0,y0,x1,y1,e,r=12):return yol([(x0+e,y0),(x1,y0),(x1-e,y1),(x0,y1)],r)
# ---- 9 dilimli paneller 120x120, dilim 34
d=cerceve(120,120,5,5,115,106,20)
is_ekle('p-celik',120,120,levha(d,'#2F6A98','#1D4B75',CEL[2],derin=8))
is_ekle('p-koyu',120,120,levha(d,*KOY,derin=8,parlak=.3))
is_ekle('p-fil',120,120,levha(d,*FIL,derin=8,parlak=.9))
is_ekle('p-kuyu',90,90,kuyu(yol([(4,4),(86,4),(86,86),(4,86)],14)))
# ---- 3 dilimli eğik levhalar 200x100, yan dilim 50
e=egik(5,5,195,86,20)
par=lambda o:f'<path d="M0 0H200V40L0 46Z" fill="#fff" opacity="{o}"/>'
is_ekle('l-sari',200,100,levha(e,*SARI,derin=9,parlak=.95,ek=par(.28)))
is_ekle('l-celik',200,100,levha(e,*CEL,derin=9,ek=par(.07)))
is_ekle('l-koyu',200,100,levha(e,*KOY,derin=9,parlak=.35,ek=par(.04)))
is_ekle('l-fil',200,100,levha(e,*FIL,derin=9,parlak=1,ek=par(.35)))
for i in range(4):
    is_ekle(f'l-{i}',200,100,levha(e,lerp(R[i],RA[i],.35),lerp(R[i],RK[i],.12),RK[i],derin=9,parlak=.6,ek=par(.12)))
    is_ekle(f'l-{i}b',200,100,levha(e,*KOY,derin=9,parlak=0,kenar=R[i]))
# ---- oyun kartı çerçevesi: 260x196, pencere üstte
def kart(sec):
    a=yol([(5,5),(255,5),(255,168),(238,186),(5,186)],[14,14,9,9,14]);p=yol([(14,14),(246,14),(246,126),(14,126)],[9,9,3,3])
    c=(SARI if sec else CEL);s=levha(a,*c,derin=8,parlak=.95 if sec else .5)
    # pencereyi oy
    m=gid();return f'<mask id="{m}"><rect width="260" height="200" fill="#fff"/><path d="{p}" fill="#000"/></mask><g mask="url(#{m})">{s}<path d="M5 126H255V131H5Z" fill="{INK}" opacity=".35"/></g><path d="{p}" fill="none" stroke="{INK}" stroke-width="3.4"/><path d="{p}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".25" transform="translate(0 -3)"/>'
is_ekle('kart',260,200,kart(0));is_ekle('kart-s',260,200,kart(1))
# ---- karakter karosu 120x120
def karo(c,parlak):
    return levha(yol([(5,5),(115,5),(115,92),(101,106),(5,106)],[14,14,8,8,14]),*c,derin=8,parlak=parlak)
is_ekle('karo',120,120,karo(CEL,.5));is_ekle('karo-s',120,120,karo(SARI,.95))
# ---- ışıklı pedler 340x130
def ped(i):
    ac=i is not None;r=R[i] if ac else '#5E89AB';ra=RA[i] if ac else '#7FA6C4';k=RK[i] if ac else '#1B3E5E'
    g,u=lg((0,lerp(k,INK,.35),1),(.5,k,1),(1,lerp(k,INK,.45),1),yon=0);g1,u1=rg((0,lerp(ra,'#FFF8E2',.38),1),(.5,ra,1),(1,r,1),ek='cx=".5" cy=".4" r=".62"') if ac else rg((0,'#7BA0BD',1),(1,'#3B6788',1),ek='cx=".5" cy=".4" r=".62"')
    s=g+g1+'<ellipse cx="170" cy="80" rx="150" ry="40" fill="#030B18" opacity=".5" filter="url(#b8)"/>'
    if ac:s+=f'<ellipse cx="170" cy="72" rx="158" ry="46" fill="{r}" opacity=".6" filter="url(#b14)"/>'
    for t in range(20,-1,-1):s+=f'<ellipse cx="170" cy="{56+t}" rx="137" ry="40" fill="{INK if t in(20,) else u}"/>'
    s+=f'<ellipse cx="170" cy="56" rx="139" ry="42" fill="{INK}"/><path d="M32 66A139 42 0 0 0 308 66L308 71A139 42 0 0 1 32 71Z" fill="{ra}" opacity="{.95 if ac else .25}"/>'
    s+=f'<ellipse cx="170" cy="55" rx="135" ry="39" fill="{lerp(r,"#ffffff",.25)}"/><ellipse cx="170" cy="56" rx="126" ry="35" fill="{INK}" opacity=".55"/><ellipse cx="170" cy="56.500" rx="122" ry="33.500" fill="{u1}"/>'
    s+=f'<ellipse cx="170" cy="56.500" rx="96" ry="25.500" fill="none" stroke="#fff" stroke-width="2.500" opacity="{.6 if ac else .2}"/>'
    s+=f'<path d="M60 40A122 33 0 0 1 280 40A150 46 0 0 0 60 40Z" fill="#fff" opacity="{.45 if ac else .15}"/>'
    return s
for i in range(4):is_ekle(f'ped-{i}',340,130,ped(i),1.6)
is_ekle('ped-b',340,130,ped(None),1.6)
# ---- ışık hüzmeleri 320x520 
for i in range(4):
    g,u=lg((0,lerp(RA[i],'#FFF6D8',.55),.62),(.6,RA[i],.26),(1,RA[i],.1));g2,u2=lg((0,'#FFF6D8',.55),(.8,'#FFF6D8',.05),(1,'#fff',0))
    is_ekle(f'isin-{i}',320,520,g+g2+f'<path d="M138 0H182L304 505Q160 545 16 505Z" fill="{u}" filter="url(#b8)"/><path d="M150 0H170L236 500H84Z" fill="{u2}" filter="url(#b14)"/>',.75,70)
# ---- logo
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
def logo():
    F=TTFont('../v/baslik.woff2');gs=F.getGlyphSet();cm=F.getBestCmap();x=0;harf=[]
    for ch in 'DORT KOSE':
        if ch==' ':x+=150;continue
        pen=DecomposingRecordingPen(gs);gs[cm[ord(ch)]].draw(pen);harf.append((ch,x,pen.value));x+=gs[cm[ord(ch)]].width+6
    W=x;K=600/W;H=570
    def bk(px,py):
        t=(px/W-.5)*2;m=1+.30*t*t;sk=.10   # uçlara doğru büyüyen tabela yazısı
        return (40+px*K+py*K*sk*(1), 158+18*t*t-py*K*1.22*m)
    def seg(a,b,n=6):return [(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(1,n+1)]
    D='';nok=[]
    for ch,ox,v in harf:
        c=None;st=None
        for op,a in v:
            a=[(p[0]+ox,p[1]) for p in a if p]
            if op=='moveTo':c=st=a[0];q=bk(*c);D+=f'M{f1(q[0])} {f1(q[1])}'
            elif op=='lineTo':
                for p in seg(c,a[0]):q=bk(*p);D+=f'L{f1(q[0])} {f1(q[1])}'
                c=a[0]
            elif op=='qCurveTo':
                pts=a[:];son=pts[-1]
                for i in range(len(pts)-1):
                    e=son if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);A=bk(*pts[i]);B=bk(*e);D+=f'Q{f1(A[0])} {f1(A[1])} {f1(B[0])} {f1(B[1])}'
                c=son
            elif op=='curveTo':
                A=[bk(*p) for p in a];D+='C'+' '.join(f'{f1(p[0])} {f1(p[1])}' for p in A);c=a[-1]
            elif op=='closePath':
                for p in seg(c,st):q=bk(*p);D+=f'L{f1(q[0])} {f1(q[1])}'
                D+='Z'
        if ch=='O':
            w=gs[cm[ord('O')]].width
            for k in(0,1):
                cx=ox+w/2+(-1 if k==0 else 1)*w*.235;z=w*.175
                nok.append([bk(cx+a*z,H+100+b*z*.82) for a,b in((-1,.92),(1,.92),(1,-.92),(-1,-.92))])
    ox=[h[1] for h in harf if h[0]=='S'][0]+gs[cm[ord('S')]].width/2
    kuy=yol([bk(ox-26,6),bk(ox+62,6),bk(ox+30,-122),bk(ox-78,-122),bk(ox-60,-62)],5);D=D+kuy
    derin=13;s=''
    ND=[yol(n,4) for n in nok]
    hep=[D]+ND
    s+=''.join(f'<path d="{p}" transform="translate(0 20)" fill="#020A16" stroke="#020A16" stroke-width="16" opacity=".55" filter="url(#b5)"/>' for p in hep)
    for i in range(derin,-1,-1):s+=''.join(f'<path d="{p}" transform="translate(0 {i})" fill="{INK}" stroke="{INK}" stroke-width="13" stroke-linejoin="round"/>' for p in hep)
    g3,u3=lg((0,'#E0A326',1),(1,'#9A5A08',1))
    for i in range(derin,0,-1):
        s+=f'<path d="{D}" transform="translate(0 {i})" fill="{"#B87412" if i<derin-2 else "#7C4504"}"/>'
        s+=''.join(f'<path d="{p}" transform="translate(0 {i})" fill="{RK[[0,1,2,3][j]]}"/>' for j,p in enumerate(ND))
    g,u=lg((0,'#FFFFFF',1),(.46,'#FFF4D6',1),(.5,'#FFE08A',1),(1,'#FFC83A',1));c=gid()
    s+=f'<path d="{D}" fill="{u}"/><clipPath id="{c}"><path d="{D}" clip-rule="nonzero"/></clipPath><g clip-path="url(#{c})"><path d="{D}" fill="none" stroke="#fff" stroke-width="5" transform="translate(0 2.500)" opacity=".9"/><path d="{D}" fill="none" stroke="#D98E14" stroke-width="4" transform="translate(0 -2.500)" opacity=".6" style="clip-path:inset(55% 0 0 0)"/></g>'
    for j,p in enumerate(ND):
        q,uq=lg((0,RA[j],1),(1,R[j],1));cc=gid();s+=q+f'<path d="{p}" fill="{uq}"/><clipPath id="{cc}"><path d="{p}"/></clipPath><path clip-path="url(#{cc})" d="{p}" fill="none" stroke="#fff" stroke-width="4" opacity=".65" transform="translate(0 2)"/>'
    return g+g3+s
is_ekle('logo',690,226,logo(),2,88)
# ---- asılı skor tabelası (logonun arkası) 860x210
def tabela():
    s='';gk,uk=lg((0,'#4C6E8C',1),(.5,'#9FBDD3',1),(1,'#35546F',1),yon=0)
    s+=gk+''.join(f'<rect x="{x}" y="-10" width="7" height="50" fill="{uk}" stroke="{INK}" stroke-width="2.500"/>' for x in(150,703))
    dis=yol([(40,30),(820,30),(790,176),(70,176)],16);ic=yol([(66,46),(794,46),(770,158),(90,158)],10)
    s+=levha(dis,'#3F7CA8','#1B466E','#0E2A47',derin=14,cizgi=4)
    g,u=lg((0,'#0B2037',1),(1,'#16395B',1));s+=g+f'<path d="{ic}" fill="{u}" stroke="{INK}" stroke-width="4"/>'
    c=gid();s+=f'<clipPath id="{c}"><path d="{ic}"/></clipPath><g clip-path="url(#{c})">'
    for y in range(50,160,9):
        s+=''.join(f'<circle cx="{x}" cy="{y}" r="2" fill="#7FB4D8" opacity=".13"/>' for x in range(66,800,9))
    gg,ug=rg((0,'#FFD36B',.5),(1,'#FFD36B',0));s+=gg+f'<ellipse cx="430" cy="110" rx="360" ry="90" fill="{ug}"/></g>'
    # yan ışık şeritleri: dört köşe rengi
    for i,(a,b) in enumerate([((48,40),(60,96)),((62,106),(74,166)),((800,106),(788,166)),((812,40),(802,96))]):
        s+=f'<path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="{INK}" stroke-width="13" stroke-linecap="round"/><path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="{RA[i]}" stroke-width="7.500" stroke-linecap="round"/><path d="M{a[0]} {a[1]}L{b[0]} {b[1]}" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>'
    return s
is_ekle('tabela',860,210,tabela(),1.5)
# ---- salon arka planı 1760x740
def salon(sahne=True,tohum=5):
    rn=random.Random(tohum);s='';W=1760;cx=880
    def ek(t):
        nonlocal s;s+=t
    g,u=lg((0,'#10304D',1),(.55,'#2A6C98',1),(1,'#5FA3C4',1));ek(g+f'<rect width="{W}" height="400" fill="{u}"/>')
    g,u=rg((0,'#FFE3A6',.85),(.5,'#FFD48A',.3),(1,'#FFD48A',0));ek(g+f'<ellipse cx="{cx}" cy="330" rx="900" ry="250" fill="{u}"/>')
    # çatı kirişleri
    for k,(y,o) in enumerate([(18,1),(74,.8),(118,.6)]):
        c=lerp('#0B2238','#2B6088',k*.33);h=30-k*7;ek(f'<g opacity="{o}" stroke="{c}" stroke-width="{6-k*1.4}" fill="none"><path d="M0 {y}H{W}M0 {y+h}H{W}"/><path d="M0 {y+h}'+''.join(f'L{x} {y if (i%2) else y+h}' for i,x in enumerate(range(0,W+40,34-k*6)))+f'" stroke-width="{3.4-k*.8}"/></g>')
        for x in range(70+k*30,W,150-k*26):
            r=9-k*2;ek(f'<ellipse cx="{x}" cy="{y+h+r}" rx="{r*6}" ry="{r*4}" fill="#FFE9B8" opacity=".26" filter="url(#b8)"/><rect x="{x-r*1.6}" y="{y+h-2}" width="{r*3.2}" height="{r*1.3}" rx="3" fill="{INK}"/><ellipse cx="{x}" cy="{y+h+r*1.1}" rx="{r*1.4}" ry="{r*.7}" fill="#FFF9E6"/>')
    # tribün: üç kademe, kavisli
    ren=[['#B4524F','#C76B5E','#8F3E44'],['#3A6FB0','#5587C4','#2A548C'],['#C08A3C','#D4A55A','#966629'],['#3B8F6A','#58A783','#2A6B50']]
    def yay(x,y,b):t=(x-cx)/cx;return y-b*t*t
    for kat,(y0,sat,bo,ry,kav) in enumerate([(176,3,17,7,44),(246,4,23,9.5,30)]):
        g,u=lg((0,'#1A4061',1),(1,'#0F2C49',1));ust=y0-10
        ek(g+f'<path d="M0 {ust-kav}Q{cx} {ust+kav} {W} {ust-kav}V400H0Z" fill="{u}"/>')
        ek(f'<g filter="url(#b2)">')
        for r in range(sat):
            y=y0+r*bo*.86;ad=bo*1.02
            for i in range(int(W/ad)+2):
                x=i*ad+(r%2)*ad/2+rn.uniform(-2,2)
                if rn.random()<.07:continue
                b=min(3,int(x/(W/4)));c=rn.choice(ren[b]) if rn.random()<.62 else rn.choice(['#D8CFBC','#7C93A8','#46617C','#A9B9C6'])
                ton=rn.choice(['#E3B48F','#C98F68','#F0CBA8','#8F5E42']);yy=yay(x,y+kav*.5,kav*1.0)+rn.uniform(-2.5,2.5);c=lerp(c,'#143C5E',.52-.04*r);ton=lerp(ton,'#143C5E',.5-.04*r)
                kol=''
                if rn.random()<.16:kol=f'<path d="M{f1(x-ry*.9)} {f1(yy+ry*1.6)}L{f1(x-ry*1.5)} {f1(yy-ry*1.1)}M{f1(x+ry*.9)} {f1(yy+ry*1.6)}L{f1(x+ry*1.5)} {f1(yy-ry*1.1)}" stroke="{ton}" stroke-width="{ry*.5}" stroke-linecap="round"/>'
                ek(kol+f'<rect x="{f1(x-ry*1.15)}" y="{f1(yy+ry*.7)}" width="{f1(ry*2.3)}" height="{ry*3}" rx="{ry*.9}" fill="{c}"/><circle cx="{f1(x)}" cy="{f1(yy)}" r="{f1(ry*.86)}" fill="{ton}"/>')
        ek('</g>')
        # ışıklı bant
        yb=y0+sat*bo*.86+4;h=14 if kat==0 else 26
        ek(f'<path d="M0 {yb-kav*.9}Q{cx} {yb+kav*.9} {W} {yb-kav*.9}v{h}Q{cx} {yb+kav*.9+h} 0 {yb-kav*.9+h}Z" fill="{INK}"/>')
        ek(f'<path d="M0 {yb-kav*.9+h-1}Q{cx} {yb+kav*.9+h-1} {W} {yb-kav*.9+h-1}V{yb+90}H0Z" fill="{"#173F60" if kat==0 else "#0E2944"}"/>')
        if kat==1:
            c=gid();ek(f'<clipPath id="{c}"><path d="M0 {yb-kav*.9+4}Q{cx} {yb+kav*.9+4} {W} {yb-kav*.9+4}v{h-8}Q{cx} {yb+kav*.9+h-4} 0 {yb-kav*.9+h-4}Z"/></clipPath><g clip-path="url(#{c})">')
            for i in range(4):ek(f'<rect x="{i*W/4}" y="200" width="{W/4}" height="260" fill="{lerp(R[i],"#143250",.18)}"/>')
            for x in range(0,W,44):ek(f'<path d="M{x} 420l26 -160h14l-26 160z" fill="#fff" opacity=".13"/>')
            ek('</g>')
        else:ek(f'<path d="M0 {yb-kav*.9+h/2}Q{cx} {yb+kav*.9+h/2} {W} {yb-kav*.9+h/2}" stroke="#FFE2A0" stroke-width="3" fill="none" stroke-dasharray="26 12" opacity=".8"/>')
    # parke
    yz=372;g,u=lg((0,'#F0C184',1),(.22,'#D8995A',1),(.6,'#B06C36',1),(1,'#6E3C1E',1));c=gid()
    zem=f'M0 {yz-26}Q{cx} {yz+26} {W} {yz-26}V740H0Z';ek(g+f'<clipPath id="{c}"><path d="{zem}"/></clipPath><g clip-path="url(#{c})"><rect y="330" width="{W}" height="420" fill="{u}"/>')
    vy=130
    for i in range(-46,47):
        x=cx+i*62;a=cx+(x-cx)*((yz-30-vy)/(740-vy))
        x2=cx+(i+1)*62;a2=cx+(x2-cx)*((yz-30-vy)/(740-vy));o=rn.choice([0,.03,.06,.1]);f=rn.choice(['#fff','#5A2C10'])
        ek(f'<path d="M{f1(a)} {yz-30}L{f1(a2)} {yz-30}L{x2} 740L{x} 740Z" fill="{f}" opacity="{o}"/><path d="M{f1(a)} {yz-30}L{x} 740" stroke="#5A2C10" stroke-width="1.400" opacity=".28"/>')
    ek(f'<g fill="none" stroke="#FFF3DC" opacity=".62"><ellipse cx="{cx}" cy="560" rx="800" ry="150" stroke-width="6"/><path d="M{cx-1180} 740L{cx-500} {yz-10}M{cx+1180} 740L{cx+500} {yz-10}" stroke-width="7"/><path d="M0 392H{W}" stroke-width="4"/></g>')
    for x in range(100,W,130):ek(f'<ellipse cx="{x}" cy="470" rx="16" ry="110" fill="#FFF0C8" opacity=".3" filter="url(#b14)"/>')
    for i in range(4):ek(f'<rect x="{i*W/4+40}" y="{yz-14}" width="{W/4-80}" height="50" fill="{RA[i]}" opacity=".3" filter="url(#b14)"/>')
    ek('</g>')
    if sahne:
        # yükseltilmiş sahne: kauçuk zemin, ön yüz ışıklı
        A=[(cx-600,452),(cx+600,452),(cx+760,596),(cx-760,596)];ek(f'<path d="{yol([(p[0],p[1]+46) for p in A],22)}" fill="#1C0C04" opacity=".6" filter="url(#b14)"/>')
        for t in range(40,-1,-2):ek(f'<path d="{yol([(p[0],p[1]+t) for p in A],24)}" fill="{INK if t in(40,) else "#16395C"}"/>')
        g,u=lg((0,'#4A86AE',1),(1,'#245A86',1));ek(g+f'<path d="{yol(A,24)}" fill="{u}" stroke="#9CC8E4" stroke-width="3"/>')
        c=gid();ek(f'<clipPath id="{c}"><path d="{yol(A,24)}"/></clipPath><g clip-path="url(#{c})">')
        for i in range(-22,23):ek(f'<path d="M{cx+i*44} 440L{cx+i*62} 610" stroke="#0F3050" stroke-width="2" opacity=".28"/>')
        for i,y in enumerate((474,502,540)):ek(f'<path d="M0 {y}H{W}" stroke="#0F3050" stroke-width="{1.5+i*.5}" opacity=".28"/>')
        g,u=rg((0,'#FFE9B8',.55),(1,'#FFE9B8',0));ek(g+f'<ellipse cx="{cx}" cy="500" rx="720" ry="110" fill="{u}"/></g>')
        for i in range(4):
            x0=cx-742+i*371+8;ek(f'<rect x="{x0}" y="607" width="355" height="15" rx="7" fill="{INK}"/><rect x="{x0+3}" y="610" width="349" height="9" rx="4.500" fill="{RA[i]}"/><rect x="{x0+6}" y="611" width="343" height="3" rx="1.500" fill="#fff" opacity=".75"/><rect x="{x0}" y="604" width="355" height="24" fill="{R[i]}" opacity=".4" filter="url(#b8)"/>')
    # yan kararma
    g,u=rg((.5,'#061526',0),(1,'#061526',.72),ek='cx=".5" cy=".48" r=".72"');ek(g+f'<rect width="{W}" height="740" fill="{u}"/>')
    g,u=lg((0,'#061526',0),(1,'#061526',.7));ek(g+f'<rect y="600" width="{W}" height="140" fill="{u}"/>')
    return s
is_ekle('bg-lobi',1760,740,salon(),1.2,80,False);is_ekle('bg-sonuc',1760,740,salon(False,9),1.1,76,False)
# ---- menü zemini: salonun yukarıdan görünen boyalı sahası
def saha():
    rn=random.Random(3);W=1760;g,u=lg((0,'#2A6A97',1),(1,'#1B4C75',1),yon=0);s=g+f'<rect width="{W}" height="740" fill="{u}"/><g transform="rotate(-9 880 370)">'
    s+='<rect x="-300" y="-300" width="820" height="1500" fill="#1D537F"/><rect x="1240" y="-300" width="900" height="1500" fill="#1D537F"/>'
    for i in range(-10,60):s+=f'<rect x="{-300+i*46}" y="-400" width="46" height="1700" fill="{rn.choice(["#fff","#0A2A48"])}" opacity="{rn.choice([0,.015,.03])}"/>'
    s+='<g fill="none" stroke="#CFE6F2" stroke-width="9" opacity=".3"><circle cx="880" cy="370" r="210"/><circle cx="880" cy="370" r="64"/><path d="M880 -400V1200M520 -400V1200M1240 -400V1200"/><path d="M-60 90H300V650H-60M300 210A160 160 0 0 1 300 530M1820 90H1460V650H1820M1460 210A160 160 0 0 0 1460 530"/></g>'
    s+='</g>'
    for x,y,r in((420,80,520),(1300,30,560),(900,700,600)):
        g,u=rg((0,'#BFE6F5',.26),(1,'#BFE6F5',0));s+=g+f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.6}" fill="{u}"/>'
    g,u=rg((.45,'#071A2E',0),(1,'#071A2E',.62),ek='cx=".5" cy=".45" r=".75"');return s+g+f'<rect width="{W}" height="740" fill="{u}"/>'
is_ekle('bg-menu',1760,740,saha(),1,78,False)
exec(open('pisir2.py').read()) if __import__('os').path.exists('pisir2.py') else None
if __name__=='__main__':
    sec=sys.argv[1].split(',') if len(sys.argv)>1 else list(is_)
    with P() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for ad in list(is_):
            if not any(ad==x or (x.endswith('*') and ad.startswith(x[:-1])) for x in sec):continue
            w,h,s,o,q,say=is_[ad];g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=o)
            g.set_content(f'<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="display:block"><defs>{BL}</defs>{s}</svg>')
            im=Image.open(io.BytesIO(g.screenshot(omit_background=say)));im=im if say else im.convert('RGB');im.save(f'../v/{ad}.webp',quality=q,method=6);g.close()
            print(ad,im.size,round(__import__('os').path.getsize(f'../v/{ad}.webp')/1024,1),'KB')
        b.close()
