s=open('oyun.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,('YOK',a[:90]);s=s.replace(a,b) if n==0 else s.replace(a,b,n)
r("import OYK from './varlik/oykadro.json';","import ISK from './varlik/iskelet.json';\nimport {ciz as iskCiz,yap as iskYap} from './iskelet.js';\nimport canliKur from './canli.js';")
# yükleme
r("let n=7;const D=ad=='hd'?HD:SD","let n=3+O.length;const D=ad=='hd'?HD:SD")
i=s.index("function giy(o,id,bitti0)");j=s.index("const zayif=");s=s[:i]+"""const ISKT={};function kisi(id,ok){const y=()=>ok(iskYap(ISKT[id],ISK[id],KADRO[id].o));if(ISKT[id])return y();resim('p-'+id+'.webp',m=>{ISKT[id]=m;y()})}
function giy(o,id,bitti){o.id=id;kisi(id,G=>{if(o.id==id){o.g=G;o.c=KADRO[id];if(evre=='lobi'||evre=='kadro')yerles(o);const T=O.map(q=>q.id).concat('mudur');for(const k in ISKT)if(T.indexOf(k)<0)delete ISKT[k]}bitti&&bitti()})}
"""+s[j:]
r("$('bg').src=podR.src;ok&&ok();return}","bgKoy(podR);ok&&ok();return}");r("if(arkaAd==ad)$('bg').src=m.src;ok&&ok()","if(arkaAd==ad)bgKoy(m);ok&&ok()")
r("function arka(ad,ok){","/* çözülmüş resim düğümünü olduğu gibi takar: yeniden çözme takılması olmaz */\nfunction bgKoy(m){const e=$('bg');if(e==m)return;m.id='bg';m.alt='';m.style.cssText=e.style.cssText;e.id='';e.parentNode.replaceChild(m,e)}\nfunction arka(ad,ok){")
r("function ys(G,n,x,y,o,sx,sy,r){","function ys(G,n,x,y,o,sx,sy,r){if(G.isk)return iskCiz(g,G,n,x,y,o,sx,sy,r||0,bx,by,bk,saat);")
r("function ham(o,n,x,y,k,yon,r,sx,sy){const q=o.oy&&o.oy.k[n]?o.oy:o.g;if(q&&q.k[n])","function ham(o,n,x,y,k,yon,r,sx,sy){const q=o.g;if(q&&q.k[n])")
i=s.index("function ekYukle(");j=s.index("let TUR=5;");s=s[:i]+"function ekYukle(id,ok){if(AR.ek[id])return ok();kisi(id,G=>{AR.ek[id]={g:G};ok()})}\n"+s[j:]
# gölge ışığın tersine düşsün
r("golgeM=(x,y,o)=>sp('golge',x,y,o),","golgeM=(x,y,o)=>{sp('golge',x-13*o,y+3*o,o*1.12,0,.55);sp('golge',x,y,o*.86,0,.8)},")
# vuruş duraklaması
r("sars:v=>{sars=Math.max(sars,v)}","sars:v=>{if(v>=6&&evre=='oyun')don2=.055;sars=Math.max(sars,v)}");r("let now2=0;","let now2=0,don2=0;")
r("const G=T-t0,dt=dg*hz()*(evre=='mbit'?.3:1);","const G=T-t0,dt=dg*hz()*(evre=='mbit'?.3:1)*(don2>0?.06:1);don2-=dg;")
r("function ele(o){if(o.el)return;","function ele(o){if(o.el)return;don2=.08;")
# kumanda: yan tuş yok, joystick'e basmak hamledir
i=s.index(",\ney=O.map(");j=s.index("const HEP=Object.keys(KADRO)");s=s[:i]+";\n"+s[j:]
r("b.style.backgroundImage='url(v/h-'+i+'.webp)';","")
i=s.index("const k=kolAcik(o)?(o.el?'el':'ac'):''");j=s.index("function etiket(){");s=s[:i]+"""const pad=!!(o.insan&&!pod&&(evre=='geri'||evre=='oyun')&&(!o.el||M&&M.hedef)),k=kolAcik(o)?'ac':pad?'ac pad':'',h=k&&!hazirMi(o)?' bekle':'',z=KOL[i];if(z.c!=k+h){const y=!z.c;z.c=k+h;z.d.className='kolu r'+i+' '+k+h+(z.pid!=null?' tut':'');if(!k)kolBirak(z,1);else if(y&&z.pid==null)kolYer(z)}})}
"""+s[j:]
r("function kolBas(i,pid,X,Y){const z=KOL[i];if(z.pid!=null)return hamle(i);","function kolBas(i,pid,X,Y){const z=KOL[i];if(z.pid!=null){basE(i);return hamle(i)}z.yap=0;if(now()-(z.bt||0)<420){z.yap=1;basE(i);hamle(i)}")
r("if(z.pid!=null&&!sus&&!z.har&&now()-z.t<260)hamle(z.i);z.pid=null;","if(z.pid!=null&&!sus){if(!z.har&&!z.yap&&now()-z.t<280){basE(z.i);hamle(z.i)}z.sx=z.x;z.sy=z.y;z.bt=now()}z.pid=null;")
r("o.jx=k.x*t;o.jy=k.y*t;","const e=k.pid==null&&T-(k.bt||0)<130&&k.sx!=null;o.jx=(e?k.sx:k.x)*t;o.jy=(e?k.sy:k.y)*t;")
r("function basE(i){const b=ey[i];","function basE(i){const b=KOL[i].d;")
r("function dokun(e,x,y,pid){const b0=icinde(e,'eyl'),b=b0?btn[ey.indexOf(b0)]:icinde(e,'kose');","function dokun(e,x,y,pid){if(VC.girisMi()){VC.gec();return}const b=icinde(e,'kose');")
# canlı menü
r("function lobi(){clearTimeout(kz);","let ilk=true;function lobi(){clearTimeout(kz);")
r("if(UI)UI.ekran(evre)}","if(UI)UI.ekran(evre);VC.ekran(evre,evre=='lobi'&&ilk&&hazir);if(evre=='lobi'&&hazir)ilk=false}")
r("function dongu(n){requestAnimationFrame(dongu);const d=n-son;son=n;if(d<=0)return;","function dongu(n){requestAnimationFrame(dongu);const d=n-son;son=n;if(d<=0)return;if(!durak&&(evre=='lobi'||evre=='kadro'||evre=='sonuc'))VC.adim(Math.min(.05,d/1000));")
r("if(UI)UI.olcu(Math.min(H/100,W/176),W);","if(UI){UI.olcu(Math.min(H/100,W/176),W);VC.olcu(W,H,Math.min(H/100,W/176),kal)}")
r("function goster(){if(evre=='sonuc')return;","function goster(){if(evre=='sonuc')return;const VS=S=>{VC.sonuc(S);UI.sonuc(S)};");r("UI.sonuc({ad:son?","VS({ad:son?")
# sıradaki oyunu önceden yükle
r("$('kad').textContent=sm.ad;","$('kad').textContent=sm.ad;resim((window.__tek?'hd':kalite)+(sm.bg?'-bg-'+sm.bg:'-bg')+'.webp',()=>{});if(sm.ek)ekYukle(sm.ek[0],()=>{});")
open('oyun.js','w').write(s)
