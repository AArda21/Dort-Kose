# kazanma sevinçleri tablosu: python3 sevpano.py id,id,... -> film/sev.png (satır başına 2 karakter x 4 kare)
import sys
from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/';ids=sys.argv[1].split(',');kol=2;L='l' in sys.argv[2:]
kat=['hayvan0','ako','pele','kurta','hayvan','hayvan2','hayvan3','insan','insan2','insan3','insan4','gece','bitki','jole','yiyecek','yaratik']
import os
open(B+'kaynak/_sev.html','w').write('<!doctype html><meta charset=utf-8><body style="margin:0">'+''.join(f'<script src="{f}.js"></script>' for f in['karakter','rig','arac']+['kat-'+k for k in kat]+['alt','sevinc']+['sevinc2','uzul']))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1900,'height':1200});er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:300]));g.goto('file://'+B+'kaynak/_sev.html')
    if ids==['eksik']: print(g.evaluate("Dost.sira.filter(i=>!Dost.sev[i]||!Dost.kyb[i])"));sys.exit()
    EN=2 if L and 'y' not in sys.argv else 4;kol=4 if EN==2 else 2;W=kol*EN*230+20;KISA=1;H=-(-len(ids)//kol)*270+10;g.set_viewport_size({'width':W,'height':min(H,4000)})
    n=g.evaluate('''([ids,kol,W,H,L])=>{const S=L?Dost.kyb:Dost.sev,c=L?'l':'w';let s='',hata=[];ids.forEach((id,j)=>{const x0=10+(j%kol)*(W-20)/kol,y0=10+(j/kol|0)*270;s+=`<rect x="${x0}" y="${y0}" width="${(W-20)/kol-10}" height="262" rx="20" fill="#CFE9DC"/>`;for(let i=0;i<(S[id].n||4);i++){try{s+=`<g transform="translate(${x0+115+i*228},${y0+248}) scale(.5)"><ellipse rx="80" ry="9" fill="#8E3B3D" opacity=".2"/>${S[id].sabit?Dost.kare(id,L?'x0':'y0'):''}${Dost.kare(id,c+i)}</g>`}catch(e){hata.push(id+i+e.message)}}
      (S[id].parca||[]).forEach((q,i)=>s+=`<g transform="translate(${x0+(W-20)/kol-80+i*26-((S[id].parca.length-1)*26)},${y0+22}) scale(.7)">${q}</g>`);s+=`<text x="${x0+12}" y="${y0+24}" font-size="17" font-family="sans-serif" fill="#7a3a4a">${Dost.kadro[id].ad}</text>`});
      document.body.innerHTML=`<svg id="s" width="${W}" height="${H}"><defs>${Dost.tanimlar()}</defs><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;return hata}''',[ids,kol,W,H,L])
    g.locator('#s').screenshot(path=B+'film/sev.png',timeout=120000);print(n,er);b.close()
