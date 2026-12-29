from playwright.sync_api import sync_playwright as P
import base64
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page()
    g.goto('file:///home/claude/oyun/kapi/index.html',wait_until='load',timeout=60000)
    for f,z,bg,sc in[('android/res/drawable-nodpi/on.png',432,0,2.15),('android/res/mipmap-xxxhdpi/ic.png',192,1,1.35)]:
        d=g.evaluate('''([z,bg,s])=>{const c=document.createElement('canvas');c.width=c.height=z;const x=c.getContext('2d');if(bg){x.beginPath();x.roundRect(0,0,z,z,z*.22);x.fillStyle='#ffc629';x.fill()}const k=__t.kisi('karton','f','win',s);x.drawImage(k,z/2-70*s,z/2-73*s);return c.toDataURL()}''',[z,bg,sc])
        open(f,'wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
