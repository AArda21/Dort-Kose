# kumanda denemesi: dört parmak aynı anda sürükler, kısa dokunuş hamle yapar; dik ve yatay
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vw,vh in[(360,740),(800,360),(1024,768)]:
        c=b.new_context(viewport={'width':vw,'height':vh},has_touch=True,device_scale_factor=2);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url))
        g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')",timeout=60000)
        g.evaluate("__t.insanla([1,1,1,1]);__t.oyna('boya')");g.wait_for_function("__t.evre()=='oyun'",timeout=20000)
        dik=vh>vw;S=(lambda x,y:{'x':vw-y,'y':x}) if dik else (lambda x,y:{'x':x,'y':y});W,H=max(vw,vh),min(vw,vh)
        s=c.new_cdp_session(g);q=[(.12,.35),(.12,.68),(.88,.68),(.88,.35)];d=[(1,0),(0,-1),(-1,0),(0,1)]
        pt=lambda k:[{**S(W*x+k*dx,H*y+k*dy),'id':i} for i,((x,y),(dx,dy)) in enumerate(zip(q,d))]
        o0=g.evaluate("__t.O.map(o=>[o.x,o.y])")
        for n in range(1,5): s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':pt(0)[:n]})
        for k in range(1,8): s.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':pt(k*7)});g.wait_for_timeout(40)
        g.wait_for_timeout(350);g.screenshot(path=f'film/k{vw}.jpg',type='jpeg');o1=g.evaluate("__t.O.map(o=>[o.x,o.y])");s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});g.wait_for_timeout(300)
        yon=[[round(b1[0]-a[0]),round(b1[1]-a[1])] for a,b1 in zip(o0,o1)];g0=g.evaluate("__t.O.map(o=>o.bk)")
        for k in range(4): s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt(0)[k]]});g.wait_for_timeout(40);s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        g.wait_for_timeout(60);print(vw,vh,'yürüme',yon,'hamle',[round(x,1) for x in g.evaluate("__t.O.map(o=>o.bk)")],'önce',g0,'bırakınca',g.evaluate("__t.KOL.map(k=>[k.x,k.y])"),er)
        c.close()
    b.close()
