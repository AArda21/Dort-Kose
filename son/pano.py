from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/'
import os
S=['karakter','rig','kat-hayvan0']+['kat-'+k for k in('ako','pele','kurta','hayvan','hayvan2','hayvan3','insan','insan2','insan3','insan4','gece','bitki','jole','yiyecek','yaratik') if os.path.exists(B+f'kaynak/kat-{k}.js')]+['alt']
open(B+'kaynak/_pano.html','w').write('''<!doctype html><meta charset=utf-8><style>@font-face{font-family:B;src:url(../varlik/f1.woff2)}@font-face{font-family:B;src:url(../varlik/f2.woff2);unicode-range:U+0100-02BA,U+1E00-1E9F}body{margin:0;font-family:B}</style><body>'''+''.join(f'<script src="{f}.js"></script>' for f in S))
JS='''([kats,poz])=>{const C=6,cw=300,ch=362,hd=86,W=C*cw+60;let y=0,s='';const R=['#EC6484','#4C8FE2','#4FAE84','#9B78D0','#F2A33A','#E5714A'];
for(const [k,ad,ri] of kats){const L=Dost.sira.filter(i=>Dost.kadro[i].kat==k);if(!L.length)continue;const r=R[ri];s+=`<rect x="30" y="${y+22}" width="${ad.length*23+66}" height="52" rx="26" fill="${r}"/><text x="${(ad.length*23+66)/2+30}" y="${y+60}" font-size="35" text-anchor="middle" fill="#FFFDF5">${ad}</text>`;y+=hd;
L.forEach((id,i)=>{const t=Dost.kadro[id],x=30+(i%C)*cw,yy=y+Math.floor(i/C)*ch;s+=`<rect x="${x+7}" y="${yy+7}" width="${cw-14}" height="${ch-14}" rx="30" fill="${t.acik}"/><rect x="${x+7}" y="${yy+7}" width="${cw-14}" height="${ch-14}" rx="30" fill="#FFFAF0" opacity=".62"/><ellipse cx="${x+cw/2}" cy="${yy+294}" rx="80" ry="9" fill="#8E3B3D" opacity=".2"/><g class="k" data-x="${x+cw/2}" data-y="${yy+294}">${Dost.kare(id,poz)}</g><text x="${x+cw/2}" y="${yy+338}" font-size="28" text-anchor="middle" fill="#6A3444">${t.ad}</text>`});y+=Math.ceil(L.length/C)*ch}
const H=y+24;document.body.innerHTML=`<svg id="s" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="B"><defs>${Dost.tanimlar()}</defs><rect width="${W}" height="${H}" fill="#FBE3CF"/>${s}</svg>`;
document.querySelectorAll('.k').forEach(g=>{const b=g.getBBox(),k=Math.min(1,262/b.height,264/b.width);g.setAttribute('transform',`translate(${g.dataset.x-(b.x+b.width/2)*k},${g.dataset.y-(b.y+b.height)*k-4}) scale(${k})`)});return [W,H,Dost.sira.length]}'''
K=[['hayvan','Hayvanlar',0],['insan','İnsanlar',1],['bitki','Bitkiler',2],['jole','Jöleler',3],['yiyecek','Yiyecekler',4],['yaratik','Yaratıklar',5]]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);er=[]
    for f,poz in(('pano',__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 'k0'),):
        g=b.new_page(viewport={'width':1860,'height':1200});g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+B+'kaynak/_pano.html');g.evaluate("Promise.all([document.fonts.load('30px B','abc'),document.fonts.load('30px B','İşğ')])")
        W,H,n=g.evaluate(JS,[K,poz]);g.set_viewport_size({'width':int(W),'height':int(H)});g.wait_for_timeout(300);g.locator('#s').screenshot(path=B+f+'.png',timeout=120000);print(W,H,n,er)
    b.close()
