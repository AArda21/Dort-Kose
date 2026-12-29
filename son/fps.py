from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-gpu'])
    for ad,vw,vh,dp,kat,h in[('orta',800,360,2.6,4,''),('zayif',720,360,2,4,'#sd')]:
        for i,n in enumerate(['yaris','tank','carp','boya','bomba','zula','isik','yakar','coken','kale','minder','tuf']):
            if ad=='zayif' and n not in('yaris','boya','isik','coken','tuf'): continue
            c=b.new_context(viewport={'width':vw,'height':vh},device_scale_factor=dp,has_touch=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
            g.goto('file:///home/claude/oyun/son/cikti3/index.html'+h);g.wait_for_function("!document.getElementById('yukle')",timeout=60000)
            s=c.new_cdp_session(g);s.send('Emulation.setCPUThrottlingRate',{'rate':kat});g.evaluate("i=>{document.querySelector('#e-lobi [data-git=secim]').click();const k=()=>document.querySelectorAll('#kartlar button')[i];if(i)k().click();document.getElementById('oyunB').click()}",i);g.wait_for_function("document.body.getAttribute('data-e')=='oyun'",timeout=60000)
            f=lambda:g.evaluate("new Promise(r=>{let n=0,t=performance.now();const k=x=>{n++;x-t>2500?r(+(n/(x-t)*1000).toFixed(1)):requestAnimationFrame(k)};requestAnimationFrame(k)})")
            a=f();x=f();print(ad,'x%d'%kat,n,'fps',a,x,'tuval',g.evaluate("[c.width,c.height]"),er,flush=True);c.close()
    b.close()
