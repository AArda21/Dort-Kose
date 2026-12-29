# ikinci bölüm: simgeler, oyun içi parçalar, kürsü, yeni oyun kapakları
import json,base64
VR='/home/claude/oyun/son/varlik/'
KD=json.load(open(VR+'kadro.json'));OY=json.load(open(VR+'oykadro.json'))
def veri(im,fmt='PNG'):
    b=io.BytesIO();im.save(b,fmt);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
_at={}
def kare(i,f,x,y,o=1,ters=0,don=0):   # ayak ortası x,y ; o: px/birim
    f=f if f in OY[i] else 'n0';r=OY[i][f]
    if i not in _at:_at[i]=Image.open(VR+f'oy-{i}.webp').convert('RGBA')
    im=_at[i].crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));k=o/.98
    return f'<g transform="translate({x} {y}) rotate({don}) scale({-1 if ters else 1} 1)"><image href="{veri(im)}" x="{r[4]*o}" y="{r[5]*o}" width="{r[2]*k}" height="{r[3]*k}"/></g>'
_yz=Image.open(VR+'yuzler.webp').convert('RGBA')
def yuz(i,x,y,c):
    p=KD[i]['p'];X=(p%10)*140+2;Y=(p//10)*140+2;im=_yz.crop((X,Y,X+136,Y+136));return f'<image href="{veri(im)}" x="{x-c}" y="{y-c}" width="{2*c}" height="{2*c}"/>'
D4=['ako','pele','kurta','gece']
# ---- simgeler 72'lik göz, 6 sütun
O=f'stroke="{INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'
def sim():
    g1,sr=lg((0,'#FFF0A0',1),(.5,'#FFC825',1),(1,'#E08E08',1));g2,ce=lg((0,'#FFFFFF',1),(1,'#BFD4E4',1));g3,kz=lg((0,'#FF8A7D',1),(1,'#E23B38',1));g4,bz=lg((0,'#FFFFFF',1),(1,'#F0E2C2',1));g5,yk=lg((0,'#4E7391',1),(1,'#294A67',1))
    s={}
    s['kupa']=f'<path d="M20 18H9Q8 36 24 38M52 18H63Q64 36 48 38" fill="none" stroke="{INK}" stroke-width="12" stroke-linecap="round"/><path d="M20 18H9Q8 36 24 38M52 18H63Q64 36 48 38" fill="none" stroke="#F0A51C" stroke-width="5" stroke-linecap="round"/><path d="M17 9H55Q56 42 41 47V54H50V64H22V54H31V47Q16 42 17 9Z" fill="{sr}" {O}/><path d="M24 14Q24 32 31 40" stroke="#fff" stroke-width="4" fill="none" opacity=".85" stroke-linecap="round"/><path d="M22 57H50" stroke="#A8660A" stroke-width="3" opacity=".7"/>'
    dis=''.join(f'<rect x="30" y="5" width="12" height="62" rx="4" transform="rotate({a} 36 36)" fill="{ce}" {O}/>' for a in(0,45,90,135))
    s['cark']=dis+''.join(f'<rect x="30" y="5" width="12" height="62" rx="4" transform="rotate({a} 36 36)" fill="{ce}"/>' for a in(0,45,90,135))+f'<circle cx="36" cy="36" r="21" fill="{ce}"/><circle cx="36" cy="36" r="9.500" fill="{INK}"/><path d="M20 28A18 18 0 0 1 40 18" stroke="#fff" stroke-width="3" fill="none"/>'
    s['bot']=f'<path d="M36 18V9" {O}/><circle cx="36" cy="8" r="5" fill="{sr}" {O}/><rect x="6" y="32" width="10" height="16" rx="4" fill="#8FB0C8" {O}/><rect x="56" y="32" width="10" height="16" rx="4" fill="#8FB0C8" {O}/><rect x="12" y="18" width="48" height="42" rx="12" fill="{ce}" {O}/><rect x="19" y="28" width="34" height="17" rx="8" fill="{INK}"/><circle cx="28" cy="36.500" r="4.200" fill="#6FE3FF"/><circle cx="44" cy="36.500" r="4.200" fill="#6FE3FF"/><path d="M29 52H43" stroke="#5A7D97" stroke-width="3.500" stroke-linecap="round"/>'
    s['zar']=f'<rect x="12" y="12" width="48" height="48" rx="11" fill="{bz}" {O} transform="rotate(-9 36 36)"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="{c}" transform="rotate(-9 36 36)"/>' for (x,y),c in zip([(25,25),(47,47),(47,25),(25,47)],[R[0],R[2],R[3],R[1]]))
    s['geri']=f'<path d="M44 14L22 36L44 58" fill="none" stroke="{INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 14L22 36L44 58" fill="none" stroke="{bz}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
    s['ileri']=f'<g transform="translate(72 0) scale(-1 1)">{s["geri"]}</g>'
    s['kol']=f'<path d="M36 5L44 14H28ZM36 67L44 58H28ZM5 36L14 28V44ZM67 36L58 28V44Z" fill="{bz}" {O}/><circle cx="36" cy="36" r="17" fill="{bz}" {O}/><circle cx="36" cy="33" r="10" fill="#fff"/><path d="M27 42Q36 49 45 42" stroke="#B8A67E" stroke-width="3" fill="none" stroke-linecap="round"/>'
    el=lambda dy:f'<path transform="translate(0 {dy})" d="M29 47V25Q29 19.500 34.500 19.500T40 25V38L52 40.500Q58 42 57 48L55 58Q53.500 64 47 64H38Q33 64 30 60L19 48Q17 44 20.500 42.500T27 44Z" fill="{bz}" {O}/>'
    s['dokun']=f'<g fill="none" stroke-linecap="round"><path d="M34 4V9M17 11L20.500 14.500M51 11L47.500 14.500M10 26H15M54 26H59" stroke="{INK}" stroke-width="10"/><path d="M34 4V9M17 11L20.500 14.500M51 11L47.500 14.500M10 26H15M54 26H59" stroke="#FFD23F" stroke-width="5"/></g>'+el(3)
    s['basili']=f'<circle cx="34.500" cy="25" r="19" fill="none" stroke="{INK}" stroke-width="11"/><circle cx="34.500" cy="25" r="19" fill="none" stroke="#FFD23F" stroke-width="5.500"/>'+el(3)
    kp='M36 62Q8 43 8 26Q8 12 21 12Q31 12 36 21Q41 12 51 12Q64 12 64 26Q64 43 36 62Z'
    s['kalp']=f'<path d="{kp}" fill="{kz}" {O}/><path d="M17 27Q17 20 23 19" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" opacity=".9"/>'
    s['kalpb']=f'<path d="{kp}" fill="#233F5B" {O}/>'
    s['onay']=f'<path d="M14 38L29 53L58 20" fill="none" stroke="{INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 38L29 53L58 20" fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round" stroke-linejoin="round"/>'
    s['zipla']=f'<path d="M36 7L62 35H48V48H24V35H10ZM24 55H48V64H24Z" fill="{bz}" {O}/>'
    s['oynat']=f'<path d="M20 10L60 36L20 62Z" fill="{bz}" {O}/>'
    s['kisi']=f'<path d="M12 64Q12 42 36 42T60 64Z" fill="{bz}" {O}/><circle cx="36" cy="24" r="15" fill="{bz}" {O}/>'
    s['sure']=f'<path d="M36 12V6M28 5H44" {O} stroke="{INK}"/><circle cx="36" cy="39" r="25" fill="{bz}" {O}/><path d="M36 25V39L46 45" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
    s['takim']=f'<g transform="translate(-5 0) scale(.72)">{s["kisi"].replace(bz,R[1])}</g><g transform="translate(22 16) scale(.72)">{s["kisi"].replace(bz,R[0])}</g>'
    return s,g1+g2+g3+g4+g5
SIM,sd=sim();SIRA=['kupa','cark','bot','zar','geri','ileri','kol','dokun','basili','kalp','kalpb','onay','zipla','oynat','kisi','sure','takim']
is_ekle('simge',72*6,72*3,sd+'<clipPath id="goz"><rect x="1" y="1" width="70" height="70"/></clipPath>'+''.join(f'<g transform="translate({(i%6)*72} {(i//6)*72})" clip-path="url(#goz)">{SIM[n]}</g>' for i,n in enumerate(SIRA)),2,88)
# ---- oyun içi: köşe levhası 300x92, kumanda 200, düğme 140
def hlev(i):
    a=yol([(44,12),(336,12),(321,76),(44,76)],[8,12,12,8]);w=yol([(228,18),(329,18),(316,69),(215,69)],[6,8,8,6])
    s=levha(a,lerp(R[i],RA[i],.3),lerp(R[i],RK[i],.18),RK[i],derin=7,parlak=.6,ek='<path d="M0 0H340V40L0 46Z" fill="#fff" opacity=".1"/>')+kuyu(w,'#0A1E35','#17395B',2.4)
    g,u=lg((0,lerp(RA[i],'#ffffff',.5),1),(1,R[i],1));s+=g+f'<ellipse cx="46" cy="50" rx="42" ry="42" fill="#041020" opacity=".4" filter="url(#b3)"/><circle cx="46" cy="48" r="42.500" fill="{INK}"/><circle cx="46" cy="46" r="42.500" fill="{INK}"/><circle cx="46" cy="46" r="39" fill="{RK[i]}"/><circle cx="46" cy="44.500" r="38" fill="{u}"/><circle cx="46" cy="45" r="33" fill="{INK}"/>';return s
for i in range(4):is_ekle(f'h-{i}',344,92,hlev(i),1.8)
def taban(i):
    g,u=rg((0,'#0A1E35',.3),(.7,'#0A1E35',.5),(1,'#0A1E35',.66));s=g+f'<circle cx="100" cy="103" r="92" fill="#041020" opacity=".35" filter="url(#b3)"/><circle cx="100" cy="100" r="90" fill="{u}"/><circle cx="100" cy="100" r="88" fill="none" stroke="{INK}" stroke-width="13"/><circle cx="100" cy="100" r="88" fill="none" stroke="{R[i]}" stroke-width="7.500"/><path d="M22 65A88 88 0 0 1 178 65" fill="none" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round" transform="translate(0 -1)"/><circle cx="100" cy="100" r="62" fill="none" stroke="#fff" stroke-width="2" opacity=".16"/>'
    return s+''.join(f'<path transform="rotate({a} 100 100)" d="M100 20L112 35H88Z" fill="{lerp(RA[i],"#ffffff",.5)}" stroke="{INK}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>' for a in(0,90,180,270))
def topuz(i):
    g,u=rg((0,RA[i],1),(.7,R[i],1),(1,lerp(R[i],RK[i],.5),1),ek='cx=".42" cy=".3" r=".8"');g2,u2=lg((0,lerp(R[i],RK[i],.55),1),(1,RA[i],1))
    return g+g2+f'<circle cx="50" cy="58" r="40" fill="#041020" opacity=".5" filter="url(#b3)"/><circle cx="50" cy="52" r="43" fill="{INK}"/><circle cx="50" cy="51" r="39.500" fill="{RK[i]}"/><circle cx="50" cy="47" r="39.500" fill="{u}"/><circle cx="50" cy="47" r="25" fill="{u2}" opacity=".85"/><path d="M22 32A34 34 0 0 1 64 15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>'
def dugme(i):
    g,u=lg((0,RA[i],1),(.55,R[i],1),(1,lerp(R[i],RK[i],.35),1));k=SIM['zipla']
    return g+sd+f'<circle cx="70" cy="80" r="60" fill="#041020" opacity=".45" filter="url(#b5)"/><circle cx="70" cy="70" r="65" fill="{INK}" opacity=".85"/><circle cx="70" cy="70" r="60" fill="none" stroke="{lerp(R[i],"#ffffff",.35)}" stroke-width="3" opacity=".8"/><circle cx="70" cy="76" r="53" fill="{INK}"/><circle cx="70" cy="74" r="50" fill="{RK[i]}"/><circle cx="70" cy="66" r="50" fill="{u}"/><circle cx="70" cy="67" r="42" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/><ellipse cx="70" cy="38" rx="30" ry="13" fill="#fff" opacity=".35"/><g transform="translate(43 38) scale(.75)">{k}</g>'
is_ekle('h-taban',800,200,''.join(f'<g transform="translate({i*200} 0)">{taban(i)}</g>' for i in range(4)),1.4,84)
is_ekle('h-topuz',400,100,''.join(f'<g transform="translate({i*100} 0)">{topuz(i)}</g>' for i in range(4)),1.6)
is_ekle('h-dugme',560,140,''.join(f'<g transform="translate({i*140} 0)">{dugme(i)}</g>' for i in range(4)),1.6)
# ---- kürsü basamakları 250 genişlik
MAD=[('#FFF0A0','#FFC21A','#A86505'),('#FFFFFF','#B7C9D8','#5C7488'),('#FFD0A0','#D98644','#7A3E14'),('#8FB4CE','#4E7B9C','#1C3E5A')]
def basamak(n,h):
    m=MAD[n-1];c=gid();on=[(10,46),(240,46),(240,46+h),(10,46+h)];ust=[(36,8),(214,8),(240,46),(10,46)];g,u=lg((0,'#3A7BAA',1),(1,'#163E62',1));g2,u2=lg((0,'#CFE4F0',1),(1,'#7FAFCF',1));g3,u3=lg((0,m[0],1),(1,m[1],1))
    s=g+g2+g3+f'<path d="{yol(ust+[],[10,10,4,4])}" fill="{u2}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="125" cy="27" rx="78" ry="13" fill="#fff" opacity=".5"/><path d="{yol(on,[4,4,2,2])}" fill="{u}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/><rect x="13" y="49" width="224" height="13" fill="{u3}"/><rect x="13" y="49" width="224" height="4" fill="#fff" opacity=".6"/><rect x="13" y="62" width="224" height="3" fill="{INK}" opacity=".6"/><path d="M13 66H70L30 {46+h}H13Z" fill="#fff" opacity=".07"/>'
    av=h-46;fs=min(128,av/.57*.86);k=fs/94;cy=63+av/2
    yz=f'x="125" y="{cy+fs*.285:.1f}" text-anchor="middle" font-family="LZ" font-size="{fs}"'
    for t in range(6,-1,-1):s+=f'<text {yz} transform="translate(0 {t})" fill="{INK}" stroke="{INK}" stroke-width="{9*k}" stroke-linejoin="round">{n}</text>'
    for t in range(5,0,-1):s+=f'<text {yz} transform="translate(0 {t})" fill="{m[2]}">{n}</text>'
    return s+f'<text {yz} fill="{u3}">{n}</text>'
FT=base64.b64encode(open('../v/baslik.woff2','rb').read()).decode();BL+=f'<style>@font-face{{font-family:LZ;src:url(data:font/woff2;base64,{FT})}}</style>'
BAS={1:192,2:158,3:128,4:100}
for n,h in BAS.items():is_ekle(f'kursu-{n}',250,h+52,basamak(n,h),1.4)
# ---- kural simgeleri + ek simgeler: kural.webp, 128'lik göz, 6x2
def kur():
    K=f'stroke="{INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';k=[];D=''
    def G_(*st,yon=1):
        nonlocal D;a,b=lg(*st,yon=yon);D+=a;return b
    fil=G_((0,'#FFFFFF',1),(1,'#EBDDBE',1));sar=G_((0,'#FFF0A0',1),(.5,'#FFC825',1),(1,'#E08E08',1));cel=G_((0,'#8FC4E6',1),(1,'#3A7BAA',1));cam=G_((0,'#5E86A6',1),(1,'#274B6B',1));kr=G_((0,RA[0],1),(1,R[0],1));mv=G_((0,RA[1],1),(1,R[1],1))
    ciz=lambda d,w,r:f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w+13}" stroke-linecap="round" stroke-linejoin="round"/>',lambda d,w,r:f'<path d="{d}" fill="none" stroke="{r}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
    cz=lambda d,w,r:ciz[0](d,w,r)+ciz[1](d,w,r)
    # hızlı çekim: hız çizgili saat + şimşek
    k.append(cz('M8 46H34M4 68H28M12 90H34',7,'#FFC825')+f'<path d="M74 22V12M62 11H86" {K}/><circle cx="74" cy="68" r="44" fill="{cel}" {K}/><circle cx="74" cy="68" r="33" fill="{fil}" stroke="{INK}" stroke-width="5"/><path d="M82 38L56 72H72L64 100L94 62H78Z" fill="{sar}" {K}/>')
    # ağır çekim: kum saati
    k.append(f'<path d="M34 20H94Q94 48 72 62Q94 76 94 106H34Q34 76 56 62Q34 48 34 20Z" fill="{G_((0,"#E8F5FC",1),(1,"#A9CDE2",1))}" {K}/><path d="M46 42H82Q76 54 64 62Q52 54 46 42Z" fill="{sar}"/><path d="M64 60V84" stroke="#F0A51C" stroke-width="5"/><path d="M42 102Q44 84 64 80Q84 84 86 102Z" fill="{sar}"/><path d="M44 28Q44 40 52 48" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="24" y="10" width="80" height="15" rx="6" fill="{kr}" {K}/><rect x="24" y="102" width="80" height="15" rx="6" fill="{kr}" {K}/>')
    # ışıklar söndü: sönük ampul, üstünde çizgi
    k.append(f'<path d="M64 10Q102 12 102 50Q102 66 88 78Q82 84 82 92H46Q46 84 40 78Q26 66 26 50Q26 12 64 10Z" fill="{cam}" {K}/><path d="M50 54L58 64L64 52L70 64L78 54M58 64V90M70 64V90" fill="none" stroke="#0F2B48" stroke-width="5" stroke-linejoin="round"/><path d="M40 46Q42 28 56 24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M46 92H82V104Q82 110 76 110H52Q46 110 46 104Z" fill="{fil}" {K}/><path d="M48 101H80" stroke="{INK}" stroke-width="4"/>'+cz('M20 16L108 104',9,'#F0504A'))
    # tepetaklak: baş aşağı oyuncu, dönen oklar
    ok='M22 74A44 44 0 0 1 40 26';k.append(''.join(f'<g transform="rotate({a} 64 64)"><path d="M16 80A50 50 0 0 1 52 16" fill="none" stroke="{INK}" stroke-width="22" stroke-linecap="round"/><path d="M46 -2L74 13L52 36Z" fill="{sar}" {K}/><path d="M16 80A50 50 0 0 1 52 16" fill="none" stroke="#FFC825" stroke-width="9.500" stroke-linecap="round"/></g>' for a in(0,180))+f'<g transform="rotate(180 64 64)"><path d="M38 96Q38 66 64 66T90 96Z" fill="{mv}" {K}/><circle cx="64" cy="48" r="18" fill="{fil}" {K}/></g>')
    # çapraz eller: köşeden köşeye oklar
    def okk(x1,y1,x2,y2,c):
        a=math.degrees(math.atan2(y2-y1,x2-x1));L=math.hypot(x2-x1,y2-y1);return f'<g transform="translate({x1} {y1}) rotate({a:.1f})"><path d="M0 -8H{L-34}V-22L{L} 0L{L-34} 22V8H0Q-8 0 0 -8Z" fill="{c}" {K}/></g>'
    k.append(okk(16,108,112,18,mv)+okk(112,108,16,18,kr))
    # çift puan: 2x madalya
    t=lambda x,ek:f'<text x="64" y="88" text-anchor="middle" font-family="LZ" font-size="74" {ek}>2×</text>'
    k.append(f'<circle cx="64" cy="68" r="52" fill="#A86505" {K}/><circle cx="64" cy="62" r="52" fill="{sar}" {K}/><circle cx="64" cy="62" r="42" fill="none" stroke="#C97A00" stroke-width="4" opacity=".7"/><path d="M24 48A44 44 0 0 1 60 19" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(0 -4)">{t(0,f"fill={chr(34)}{INK}{chr(34)} stroke={chr(34)}{INK}{chr(34)} stroke-width={chr(34)}13{chr(34)} stroke-linejoin={chr(34)}round{chr(34)}")}{t(0,"fill="+chr(34)+"#fff"+chr(34))}</g>')
    # ek: ses, titreşim, durdur, yenile, ev, kapat
    k.append(f'<path d="M14 48H34L64 22V106L34 80H14Z" fill="{fil}" {K}/>'+cz('M82 46Q92 64 82 82M98 32Q116 64 98 96',8,'#FFC825'))
    k.append(f'<rect x="40" y="16" width="48" height="96" rx="11" fill="{fil}" {K}/><rect x="49" y="30" width="30" height="58" rx="3" fill="#2A5F8E"/><circle cx="64" cy="100" r="5" fill="{INK}"/>'+cz('M24 44L16 56L24 68L16 80M104 44L112 56L104 68L112 80',7,'#FFC825'))
    k.append(f'<rect x="28" y="22" width="27" height="84" rx="8" fill="{fil}" {K}/><rect x="73" y="22" width="27" height="84" rx="8" fill="{fil}" {K}/>')
    k.append(f'<path d="M98 82A38 38 0 1 1 94 40" fill="none" stroke="{INK}" stroke-width="28" stroke-linecap="round"/><path d="M110 18V60H68Z" fill="{fil}" {K}/><path d="M98 82A38 38 0 1 1 94 40" fill="none" stroke="#F6EBD3" stroke-width="15" stroke-linecap="round"/>')
    k.append(f'<path d="M26 60V108H102V60" fill="{fil}" {K}/><path d="M12 66L64 18L116 66Z" fill="{fil}" {K}/><path d="M52 108V80H76V108Z" fill="#2A5F8E" stroke="{INK}" stroke-width="6"/>')
    k.append(cz('M34 34L94 94M94 34L34 94',17,'#FFF6E2'))
    return D+'<clipPath id="kg"><rect x="1" y="1" width="126" height="126"/></clipPath>'+''.join(f'<g transform="translate({(i%6)*128} {(i//6)*128})" clip-path="url(#kg)"><g transform="translate(6 6) scale(.906)">{x}</g></g>' for i,x in enumerate(k))
is_ekle('kural',768,256,kur(),1.6,86)
is_ekle('p-sari',120,120,levha(cerceve(120,120,5,5,115,106,20),*SARI,derin=8,parlak=.95))
