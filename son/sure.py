import sys,statistics as S
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':860,'height':398}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/oyun/son/cikti3/index.html#test');g.wait_for_function("window.__t&&!document.getElementById('yukle')",timeout=60000)
    g.evaluate("__t.ciz2=__t.ciz");ids=sys.argv[1].split(',') if len(sys.argv)>1 else g.evaluate("__t.LISTE.map(m=>m.id)")
    for i in ids:
        for lv in(0,1,2) if len(sys.argv)<3 else [int(sys.argv[2])]:
            r=g.evaluate("""async([i,lv])=>{const A=[],K=[0,0,0,0];for(let k=0;k<6;k++){__t.insanla([0,0,0,0]);__t.botSec(lv);__t.oyna(i);let z=0;while(__t.evre()!='geri'&&z++<300)await new Promise(r=>setTimeout(r,5));if(!k&&!__t._d){__t._d=1;__t.don()}
              let n=0,q=0;while(n<700&&__t.evre()!='bitis'&&__t.evre()!='sonuc'){__t.git(250);if(__t.evre()=='oyun')q++;n++;if(__t.evre()=='mbit')await new Promise(r=>setTimeout(r,15))}A.push(q/4);if(__t.sirali())K[__t.O.indexOf(__t.sirali()[0])]++}return [A,K]}""",[i,lv]);print(i,'zorluk',lv,'süre',r[0],'kazanan',r[1])
    print(er[:5]);b.close()
