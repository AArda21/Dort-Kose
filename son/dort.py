from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vw,vh in[(360,740),(740,360),(1024,768)]:
        c=b.new_context(viewport={'width':vw,'height':vh},has_touch=True,device_scale_factor=2);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/oyun/son/web/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')")
        for k in('.su','.gu','.ga'): g.locator(k).tap()
        g.wait_for_timeout(700);g.screenshot(path=f'e{vw}.jpg',type='jpeg');g.locator('#kadroac').tap();g.wait_for_timeout(300);g.screenshot(path=f'f{vw}.jpg',type='jpeg');g.locator('#izgara button').nth(6).tap();g.locator('#kapat').tap();g.locator('#basla').tap();g.wait_for_function("__t.evre()=='oyun'")
        s=c.new_cdp_session(g);q=[(.25,.25),(.75,.25),(.25,.6),(.75,.6)];pts=[{'x':vw*x,'y':vh*y,'id':i} for i,(x,y) in enumerate(q)]
        for n in range(1,5): s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':pts[:n]})
        print(vw,vh,'dört parmak',g.evaluate('__t.O.map(o=>o.n)'),g.evaluate('__t.O.map(o=>o.id)'),er);c.close()
    b.close()
