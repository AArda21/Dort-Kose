import sys,os
from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/'
S=['karakter','rig','arac','kat-hayvan0']+['kat-'+k for k in('ako','pele','kurta','hayvan','hayvan2','hayvan3','insan','insan2','insan3','insan4','gece','bitki','jole','yiyecek','yaratik') if os.path.exists(B+f'kaynak/kat-{k}.js')]
open(B+'kaynak/_durum.html','w').write('''<!doctype html><meta charset=utf-8><style>@font-face{font-family:B;src:url(../varlik/f1.woff2)}@font-face{font-family:B;src:url(../varlik/f2.woff2);unicode-range:U+0100-02BA,U+1E00-1E9F}body{margin:0;font-family:B}</style><body>'''+''.join(f'<script src="{f}.js"></script>' for f in S))
JS='''sat=>{const cw=330,W=5*cw+40,ch=330;let s='',y=0;const mt=['ahududu','mavi','turuncu','yaprak','erik'];
sat.forEach(([ad,f,ids],r)=>{s+=`<rect x="24" y="${y+18}" width="${ad.length*20+60}" height="48" rx="24" fill="#7A3A4A"/><text x="${ad.length*10+54}" y="${y+53}" font-size="31" text-anchor="middle" fill="#FFFDF5">${ad}</text>`;y+=74;
ids.forEach((id,i)=>{const x=20+i*cw,k=Dost.kadro[id];s+=`<rect x="${x+6}" y="${y+4}" width="${cw-12}" height="${ch-10}" rx="30" fill="${k.acik}"/><rect x="${x+6}" y="${y+4}" width="${cw-12}" height="${ch-10}" rx="30" fill="#FFFAF0" opacity=".6"/><ellipse cx="${x+cw/2}" cy="${y+ch-40}" rx="100" ry="9" fill="#8E3B3D" opacity=".2"/>`;const m=mt[i%5];let g;
if(Dost.araclar.includes(f))g=Dost.arac(f,id,'s'+[0,2,1,0,2][i],m);else if(f=='minik')g=Dost.minik(id,m);else if(f=='u')g=Dost.tuftuf(id,'u'+i%2);else if(f=='c')g=Dost.kutu(id,'c'+i%2);else g=Dost.kare(id,f[0]=='r'?['r0','r2','r4','r1','r5'][i]:f=='j'?['j0','j1'][i%2]:f=='d'?['d0','d1'][i%2]:f);
s+=`<g class="k" data-m="${f=='minik'?1.5:1}" data-x="${x+cw/2}" data-y="${y+ch-38}">${g}</g>`});y+=ch});
const H=y+20;document.body.innerHTML=`<svg id="s" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="B"><defs>${Dost.tanimlar()}</defs><rect width="${W}" height="${H}" fill="#FBE3CF"/>${s}</svg>`;
document.querySelectorAll('.k').forEach(g=>{const b=g.getBBox(),k=Math.min(+g.dataset.m,255/b.height,290/b.width);g.setAttribute('transform',`translate(${g.dataset.x-(b.x+b.width/2)*k},${g.dataset.y-(b.y+b.height)*k}) scale(${k})`)});return [W,H]}'''
import json
SAT=json.loads(sys.argv[1])
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);er=[];g=b.new_page(viewport={'width':1700,'height':1200});g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+B+'kaynak/_durum.html');g.evaluate("Promise.all([document.fonts.load('30px B','abc'),document.fonts.load('30px B','İşğ')])")
    W,H=g.evaluate(JS,SAT);g.set_viewport_size({'width':int(W),'height':int(H)});g.wait_for_timeout(300);g.locator('#s').screenshot(path=B+'durum.png',timeout=120000);print(W,H,er);b.close()
