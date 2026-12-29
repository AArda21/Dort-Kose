from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/'
h=open(B+'kaynak/_sev.html').read();open(B+'kaynak/_gece.html','w').write(h.replace('<body','<style>@font-face{font-family:B;src:url(../varlik/f1.woff2)}@font-face{font-family:B;src:url(../varlik/f2.woff2);unicode-range:U+0100-02BA,U+1E00-1E9F}</style><body'))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);er=[];g=b.new_page(viewport={'width':1800,'height':1500});g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file://'+B+'kaynak/_gece.html');g.evaluate("Promise.all([document.fonts.load('30px B','abc'),document.fonts.load('30px B','ışğ')])")
    g.evaluate('''()=>{const K=(x,y,w,h,ad,ic,r='#FFE6E6')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${r}"/><g class="k" data-x="${x+w/2}" data-y="${y+h-62}" data-w="${w-40}" data-h="${h-90}">${ic}</g><text x="${x+w/2}" y="${y+h-20}" text-anchor="middle" font-size="30" fill="#7A2340">${ad}</text>`,k=f=>Dost.kare('gece',f);
    document.body.style.margin=0;document.body.innerHTML=`<svg id="s" width="1800" height="1500" font-family="B"><defs>${Dost.tanimlar()}</defs><rect width="1800" height="1500" fill="#FBDCDD"/><text x="56" y="112" font-size="92" fill="#8A1E3E">Gece</text>`+K(50,150,520,870,'',k('n0'),'#FFF0EE')
     +K(600,150,370,425,'Kurabiye pişirir',k('w0'))+K(990,150,370,425,'Yer',k('w2'))+K(1380,150,370,425,'Mmm!',k('w3'))+K(600,595,370,425,'Saçı kabarır',k('l0'),'#E9DCE8')+K(990,595,370,425,'Düzleştirir',k('l2'),'#E9DCE8')+K(1380,595,370,425,'Oldu!',k('l5'),'#E9DCE8')
     +K(50,1040,540,410,'Ako ile',`<g transform="translate(182,0)">${Dost.kare('ako','w4')}</g>`+k('w5'),'#FFE9C8')+K(610,1040,540,410,'Sarılma',`<g transform="translate(140,0)">${Dost.kare('ako','w6')}</g>`+k('w6'),'#FFE9C8')+K(1170,1040,580,410,'Pele ile',k('w7'),'#D8EEFF')+'</svg>';
    document.querySelectorAll('.k').forEach(g=>{const b=g.getBBox(),d=g.dataset,s=Math.min(d.h/b.height,d.w/b.width);g.setAttribute('transform',`translate(${d.x-(b.x+b.width/2)*s},${d.y-(b.y+b.height)*s}) scale(${s})`)})}''')
    g.wait_for_timeout(300);g.locator('#s').screenshot(path='/home/claude/oyun/Gece.png');print(er);b.close()
