import io
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
B='/home/claude/oyun/son/'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':900,'height':900});g.goto('file://'+B+'kaynak/_kadro.html')
    # 108 birimlik uyarlanabilir simge: güvenli alan ortadaki 66 birim
    g.evaluate('''()=>{const k=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="miter"/>`;const y=(id,x,yy,o)=>`<g transform="translate(${x},${yy}) scale(${o})">${Dost.portre2(id)}</g>`;
     document.body.innerHTML=`<svg id="s" width="864" height="864" viewBox="0 0 108 108"><defs>${Dost.tanimlar()}</defs>${k('M27,39 V27 H39','#F0504A')}${k('M27,69 V81 H39','#2F80ED')}${k('M81,69 V81 H69','#F5A524')}${k('M81,39 V27 H69','#22B573')}<g id="q">${y('ako',54,54,.2)}</g></svg>`;
     const q=document.getElementById('q'),r=q.getBBox(),o=42/Math.max(r.width,r.height);q.setAttribute('transform',`translate(${54-(r.x+r.width/2)*o},${54-(r.y+r.height/2)*o}) scale(${o})`)}''')
    im=Image.open(io.BytesIO(g.locator('#s').screenshot(omit_background=True))).convert('RGBA');b.close()
R=B+'../android/res/';n=Image.open(R+'drawable-nodpi/on.png').size;im.resize(n,Image.LANCZOS).save(R+'drawable-nodpi/on.png')
z=Image.new('RGBA',(864,864),'#1E2C52');z.alpha_composite(im);z=z.crop((144,144,720,720));m=Image.new('L',(576,576),0);ImageDraw.Draw(m).rounded_rectangle((0,0,575,575),120,fill=255);z.putalpha(m);n=Image.open(R+'mipmap-xxxhdpi/ic.png').size;z.resize(n,Image.LANCZOS).save(R+'mipmap-xxxhdpi/ic.png');z.save('film/simge.png')
