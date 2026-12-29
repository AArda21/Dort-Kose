import sys
from playwright.sync_api import sync_playwright as P
B='/home/claude/oyun/son/'
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1500,'height':880},device_scale_factor=1)
    g.goto('file://'+B+'kaynak/_sev.html')
    g.evaluate('''([id,L])=>{const H=Math.ceil(L.length/3)*430+10;document.body.innerHTML=`<svg id="s" width="1500" height="${H}"><defs>${Dost.tanimlar()}</defs><rect width="1500" height="${H}" fill="#FFE3E4"/>${L.map((k,i)=>`<g transform="translate(${250+(i%3)*500},${(i/3|0)*430+420}) scale(1.15)">${k.includes(':')?Dost.kare(...k.split(':')):Dost.kare(id,k)}</g>`).join('')}</svg>`}''',[sys.argv[1],sys.argv[2].split(',')])
    g.locator('#s').screenshot(path=B+'film/yakin.png');b.close()
