// Dört Köşe — tek telefonda dört kişilik mini oyunlar. Hazır karelerle çalışan hafif 2D oyun. Dünya 1600x740 birim.
import HD from './varlik/hd.json';
import SD from './varlik/sd.json';
import KADRO from './varlik/kadro.json';
import ISK from './varlik/iskelet.json';
import {ciz as iskCiz,yap as iskYap} from './iskelet.js';
import canliKur from './canli.js';
import OYN from './varlik/oyn.json';
import oyunlar from './oyunlar.js';
import oyunlar2 from './oyunlar2.js';
import ENG from './engeller.json';
import arayuz from './arayuz.js';
import {muzik,canlilik} from './canlilik.js';
import {topSevinci,SURE} from './topsevinci.js';
import {GIRIS,kareNo,hareket,peleMac} from './sevinc-oyun.js';
const $=i=>document.getElementById(i),TEST=location.hash.indexOf('test')>0,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a),kis=(x,a,b)=>Math.max(a,Math.min(b,x)),L=(a,b,t)=>a+(b-a)*t,now=()=>performance.now();
const MX=i=>365+290*i,YER=654;
// sıra = kapı sırası; kose: 0 sol üst, 1 sol alt, 2 sağ alt, 3 sağ üst
const TIP=[{r:'#F0504A',k:'#8E1B2B'},{r:'#2F80ED',k:'#1B4494'},{r:'#F5A524',k:'#8F4A0E'},{r:'#22B573',k:'#0B5E4A'}];
const KAT=[['hayvan','Hayvanlar'],['insan','İnsanlar'],['bitki','Bitkiler'],['jole','Jöleler'],['yiyecek','Yiyecekler'],['yaratik','Yaratıklar']];

/* ---------- ekran ve kaynak ---------- */
let W,H,don=false,s=1,ox=0,oy=0,kal=1,set=null,res=[],hazir=false;
const cv=$('c'),g=cv.getContext('2d'),dpr=()=>Math.min(window.devicePixelRatio||1,3);
function boyut(){
 const w=innerWidth,h=innerHeight;don=h>w;W=Math.max(w,h);H=Math.min(w,h);const o=$('oyun').style;o.width=W+'px';o.height=H+'px';o.transform=don?'translateX('+w+'px) rotate(90deg)':'none';
 s=Math.min(W/1600,H/740);ox=(W-1600*s)/2;oy=(H-740*s)/2;const b=$('bg').style;b.left=ox-200*s+'px';b.top=oy-250*s+'px';b.width=2000*s+'px';b.height=1240*s+'px';
 document.documentElement.style.setProperty('--b',Math.min(H/100,W/176)+'px');if(UI){UI.olcu(Math.min(H/100,W/176),W);VC.olcu(W,H,Math.min(H/100,W/176),kal)}document.documentElement.style.setProperty('--s',s+'');coz();
}
function coz(){const q=Math.min(dpr()*kal,(set?set.s:1)*1.15/s);cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.q=q;if(set)ciz()}
let kalite='hd',yz=new Image();
function resim(u,ok){const m=new Image();m.onload=()=>{if(m.decode)m.decode().then(()=>ok(m),()=>ok(m));else ok(m)};m.onerror=()=>{const y=$('yukle');if(y)y.textContent='Resimler yüklenemedi. Uygulamayı kapatıp aç.'};m.src=u}
function yukle(ad,bitti){kalite=ad;let n=3+O.length;const D=ad=='hd'?HD:SD,yeni=[],ok=()=>{if(--n)return;set=D;res=yeni;bitti&&bitti()};
 resim(ad+'-o.webp',m=>{yeni[0]=m;ok()});resim(ad+'-oyn.webp',m=>{oynR=m;ok()});arka(pod?'podyum':M?M.bg:'',ok);O.forEach(o=>giy(o,o.id,ok))}
let oynR=null,arkaAd=null;
let podR=null;const podHaz=()=>resim((window.__tek?'hd':kalite)+'-bg-podyum.webp',m=>{podR=m});
/* çözülmüş resim düğümünü olduğu gibi takar: yeniden çözme takılması olmaz */
function bgKoy(m){const e=$('bg');if(e==m)return;m.id='bg';m.alt='';m.style.cssText=e.style.cssText;e.id='';e.parentNode.replaceChild(m,e)}
function arka(ad,ok){arkaAd=ad;if(ad=='podyum'&&podR&&podR.src.indexOf((window.__tek?'hd':kalite)+'-')>0){bgKoy(podR);ok&&ok();return}resim((window.__tek?'hd':kalite)+(ad?'-bg-'+ad:'-bg')+'.webp',m=>{if(arkaAd==ad)bgKoy(m);ok&&ok()})}
const ISKT={};function kisi(id,ok){const y=()=>ok(iskYap(ISKT[id],ISK[id],KADRO[id].o));if(ISKT[id])return y();resim('p-'+id+'.webp',m=>{ISKT[id]=m;y()})}
function giy(o,id,bitti){o.id=id;kisi(id,G=>{if(o.id==id){o.g=G;o.c=KADRO[id];if(evre=='lobi'||evre=='kadro')yerles(o);const T=O.map(q=>q.id).concat('mudur');for(const k in ISKT)if(T.indexOf(k)<0)delete ISKT[k]}bitti&&bitti()})}
const zayif=()=>(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&Math.min(screen.width,screen.height)*dpr()<=800);

/* ---------- çizim ---------- */
let bx,by,bk; // dünya -> tuval
function sp(n,x,y,o,r,al,ox2,ayna){const a=set.k[n];if(!a)return;const k=set.s;if(al!=null&&al<1){if(al<=0)return;g.globalAlpha=al}
 if(!r&&!ayna)g.drawImage(res[a[0]],a[1],a[2],a[3],a[4],bx+(x+a[5]*o)*bk,by+(y+a[6]*o)*bk,a[3]/k*o*bk,a[4]/k*o*bk);
 else{const c=Math.cos(r||0)*bk,q=Math.sin(r||0)*bk;g.setTransform(c*(ayna||1),q*(ayna||1),-q,c,bx+x*bk,by+y*bk);g.drawImage(res[a[0]],a[1],a[2],a[3],a[4],a[5]*o,a[6]*o,a[3]/k*o,a[4]/k*o);g.setTransform(1,0,0,1,0,0)}
 if(al!=null&&al<1)g.globalAlpha=1}
function ys(G,n,x,y,o,sx,sy,r){if(G.isk)return iskCiz(g,G,n,x,y,o,sx,sy,r||0,bx,by,bk,saat);const a=G.k[n],k=G.s,c=Math.cos(r)*bk,q=Math.sin(r)*bk;g.setTransform(c*sx,q*sx,-q*sy,c*sy,bx+x*bk,by+y*bk);g.drawImage(G.m,a[0],a[1],a[2],a[3],a[4]*o,a[5]*o,a[2]/k*o,a[3]/k*o);g.setTransform(1,0,0,1,0,0)}
function hap(x,y,w,h,c){const r=h/2;g.fillStyle=c;g.beginPath();g.arc(bx+(x+r)*bk,by+(y+r)*bk,r*bk,Math.PI/2,Math.PI*1.5);g.arc(bx+(x+w-r)*bk,by+(y+r)*bk,r*bk,-Math.PI/2,Math.PI/2);g.closePath();g.fill()}

/* ---------- oyun ---------- */
const HEDEF=58;
var UI=null,evre='bos',t0=0,say=0,bot=1,kaz=null,zaman=1,saat=0,sars=0,zum=0,sonSay=9,sesli=true;
let secim=['ako','pele','kurta','gece'];try{const a=JSON.parse(localStorage.getItem('kk-secim'));if(a&&a.length==4&&a.every((x,i)=>KADRO[x]&&a.indexOf(x)==i))secim=a}catch(e){}
const O=TIP.map((t,i)=>({t,i,id:secim[i],c:KADRO[secim[i]],g:null,insan:i==1,x:MX(i)+KADRO[secim[i]].dx,y:YER,n:0,v:0,a:9,son:0,bs:0,rit:1,rt:0,sal:0,sv:0,agir:false,d:'bekle',hop:0,hv:0,sk:0}));
const P=[],EN=90;for(let i=0;i<EN;i++)P.push({o:0});let pi=0;
function at(tur,n,x,y,vx,vy,o,b,w,gr){const p=P[pi=(pi+1)%EN];p.tur=tur;p.n=n;p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.o=p.om=o;p.b=b;p.r=rnd(0,6);p.w=w;p.g=gr}
function sifirla(){for(const o of O){o.n=o.v=o.sal=o.sv=o.son=o.rt=o.hop=o.hv=o.sk=0;o.a=9;o.d='bekle';o.gizli=false;o.kc=1;o.ez=0;o.kk=1;o.el=0;o.px=o.py=null;yerles(o)}for(const p of P)p.o=0;kaz=null;bul=null;kmx=null}
let bul=null,kmx=null;
const yerles=o=>{o.x=MX(o.i)+(pod?0:o.c.dx);o.y=evre=='lobi'||evre=='kadro'?590:YER};
function vur(o,T){
 if(evre!='oyun'||T-o.son<52)return;o.son=T;o.n++;o.v=Math.min(1,o.n/HEDEF);o.a=0;o.agir=o.n%8==0;o.sv-=o.agir?5.2:2.8;o.sk=1;
 const vx=o.x+o.c.vx,vy=o.y+o.c.vy-(o.agir?60:0),az=kal<.7;
 at('y','yildiz',vx,vy,0,0,.13,o.agir?1.25:.8,0,0);
 for(let i=0;i<(o.agir?4:az?1:2);i++)at('p','p'+(Math.random()*6|0),vx+rnd(-14,14),vy+rnd(-16,16),rnd(-210,170),rnd(-330,-80),.75,rnd(.16,.34),rnd(-9,9),900);
 if(o.agir){at('y','y'+(o.n/8%3|0),MX(o.i)+rnd(-24,24),rnd(285,335),0,-46,.55,.86,0,0);at('t','toz',o.x-40,YER-6,-60,-14,.45,.7,0,0);sars=Math.max(sars,o.insan?7:3)}
 gum(o.insan?1:.3,o.agir?.72:1);if(o.insan)titre(o.agir?18:8);if(o.v>=1)bitir(o,T);
}
const titre=m=>{if(titresim)try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
function bitir(o,T){
 evre='bitis';kaz=o;t0=T;kir();titre([50,30,90]);sars=16;const x=MX(o.i);
 for(let i=0;i<15;i++){const px=x-70+(i%3)*70,py=210+(i/3|0)*76;at('p','p'+i%6,px,py,(px-x)*rnd(2,5)+rnd(-90,90),rnd(-520,-120),1.7,rnd(.6,1.15),rnd(-7,7),1250)}
 for(let i=0;i<6;i++)at('t','toz',x+rnd(-100,100),rnd(330,560),rnd(-120,120),rnd(-50,-10),rnd(.5,.9),rnd(.9,1.6),0,0);
 at('y','yildiz',x,390,0,0,.24,2.3,0,0);for(const q of O)q.hiz=q.n/Math.max(.1,(T-say)/1000);
 sirali=O.slice().sort((a,b)=>b.v-a.v);afis(o,o.c.ad+' kazandı')
}
function afis(o,y){const a=$('afis');a.className='lv l-'+o.i;a.firstChild.textContent=y}
function adim(T,dg){
 if(M&&!pod)return modAdim(T,dg);const G=T-t0;zaman=evre=='bitis'&&G<620&&!RM&&!pod?.3:L(zaman,1,.14);const dt=dg*zaman;saat+=dt;
 if(evre=='geri'){const n=3-Math.floor(G/700);if(n!=sonSay){sonSay=n;sayYaz(n>0?n:'KIR',n>0)}if(n<=0){evre='oyun';say=T;for(const o of O)o.bs=T+rnd(140,420);etiket()}}
 if(evre=='oyun')for(const o of O)if(!o.insan&&T>=o.bs){vur(o,T);if(--o.rt<0){o.rit=rnd(.82,1.18);o.rt=rnd(8,17)|0}o.bs=T+1000/([4.4,5.9,7.6][bot]*o.rit)*rnd(.8,1.2)}
 for(const o of O){if(o.gos&&o.d=='kazan'&&evre=='lobi'&&o.wt>(o.c.sv.m=='toplu'?8.8:5.2)){o.gos=0;o.d='bekle';o.a=9}if(o.d=='top'){o.tt+=dt;topIz(o)}if(o.d=='kazan'||o.d=='kaybet')sevAdim(o,dt);o.a+=dt;o.sk=Math.max(0,o.sk-dt*7);o.sv+=(-o.sal*430-o.sv*16)*dt;o.sal+=o.sv*dt;if(o.hv||o.hop){o.hv-=1500*dt;o.hop+=o.hv*dt;if(o.hop<=0)o.hop=o.hv=0}
  if(o.d=='bul')continue;
  if(o==kaz){const q=kis((G-430)/620,0,1),e=q*q*(3-2*q);if(!pod){o.x=L(MX(o.i)+o.c.dx,MX(o.i)-2,e);o.y=L(YER,606,e)}if(q>=1&&o.d!='kazan'){kutla(o);if(evre=='bitis'){const m=kal<.7?22:44;for(let i=0;i<m;i++)at('k',['#F0504A','#F5A524','#2F80ED','#22B573','#FFFFFF','#8B5CC7'][i%6],MX(o.i)+rnd(-170,170),rnd(90,240),rnd(-60,60),rnd(-160,40),rnd(1.6,3),rnd(.8,1.3),rnd(-7,7),230);document.body.setAttribute('data-e','ara')}}}
  else if(o==kaz2){if(G>1150&&o.d!='kazan')kutla(o)}
  else if(kaz&&G>520){if(o.d!='kaybet')uzul(o);o.x=L(o.x,MX(o.i)+(pod?0:o.c.dx+(o.i>kaz.i?62:-22)),1-Math.exp(-dt*5))}}
 parcaAdim(dt);
 if((evre=='bitis'||evre=='sonuc')&&!bul&&G>4300)bulBasla();if(bul)bulAdim(dt);
 if(evre=='bitis'&&G>(bul?4500+bul.sure*1000:5600))goster();
 // kamera: yalnız CSS dönüşümü, yeniden çizim yok
 sars*=Math.exp(-dg*9);const hz=kaz&&G>240?1:0;zum=L(zum,hz,1-Math.exp(-dg*(hz?3.2:6)));if(zum<.002)zum=0;
 if(kaz){const h=evre=='sonuc'||evre=='kural'?MX(kaz.i)+(kaz.i<2?190:-190):bul&&!bul.yok?bul.kx:MX(kaz.i);kmx=kmx==null?h:L(kmx,h,1-Math.exp(-dg*3))}const z=1+zum*.42,cx=kaz?ox+kmx*s:W/2,cy=kaz?oy+430*s:H/2,sx=RM?0:rnd(-1,1)*sars*s,sy=RM?0:rnd(-1,1)*sars*s;
 const tx=L(0,kis(W/2-cx*z,W-W*z,0),zum?1:0),ty=zum?kis(H*.56-cy*z,H-H*z,0):0,st=(kural=='ters'&&M&&!pod?'translate('+W+'px,'+H+'px) rotate(180deg) ':'')+'translate3d('+(tx*Math.min(1,zum*1.0+0)+sx).toFixed(1)+'px,'+(ty*Math.min(1,zum)+sy).toFixed(1)+'px,0) scale('+z.toFixed(4)+')';
 if(st!=sahneT){sahneT=st;$('dunya').style.transform=st}
}
let sahneT='';
function parcaAdim(dt){for(const p of P)if(p.o>0){p.o-=dt;p.vy+=p.g*dt;if(p.tur=='k')p.vx+=Math.sin(saat*5+p.r)*60*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;if(p.tur=='p'&&p.y>690&&p.vy>0){p.y=690;p.vy*=-.32;p.vx*=.55;p.w*=.4}}}
function topIz(o){const k=(o.c.o||1)*(o.kk||1),z=[.42,.78,1.12,1.72,2.24,2.76,3.86];if(o.ts<z.length&&o.tt>=z[o.ts]){const i=o.ts++;if(i>1&&i<6){at('y','yildiz',o.x+(i==2?96:14)*k,o.y-(i==2?62:214)*k,0,0,.14,.62,0,0)}else if(i<2)at('t','toz',o.x+130*k,o.y-4,0,-10,.3,.4,0,0);gum(i<2?.4:.75,i<2?1.5:1.9);if(i==6)for(let j=0;j<(kal<.7?10:22);j++)at('k',['#2F80ED','#FFFFFF','#F5A524','#F0504A','#22B573'][j%5],o.x+rnd(-70,70),o.y-rnd(110,230)*k,rnd(-210,210),rnd(-420,-160),rnd(1,1.9),rnd(.6,1),rnd(-7,7),520)}
 if(o.tt>=SURE){o.d='bekle';o.a=9}}
function topCiz(o,q,dx){const kk=o.kk||1,k=(o.c.o||1)*kk,z=(q.o||1)*kk,y=o.y+(q.d||0)*k-q.hop*k,p=96*k*(q.o||1),c=Math.cos(q.don),d=Math.sin(q.don),e=q.ez*.1,kopek=()=>ys(o.g,q.n,o.x+dx*k-p*d,y-p+p*c,z,(1+e)*(q.sx||1),1-e,q.don);
 if(q.on)topTek(o,q,k);kopek();if(!q.on)topTek(o,q,k)}
function topTek(o,q,k){if(q.top){const a=((q.rt*180/Math.PI/18|0)%4+4)%4,h=Math.max(0,1-q.top[1]/420);const w=o.kk||1;sp('golge',o.x+q.top[0]*k,o.y+5*w,.42*w*(.6+h*.4),0,.25+h*.75);ys(o.g,'top'+a,o.x+q.top[0]*k,o.y-q.top[1]*k,w,1,1,0)}}
/* ---------- gizli sahneler: Gece kazanınca Ako'ya şakadan vurur; Pele kazanınca sevinçle, kaybedince üzgün gelip Gece'nin kucağına oturur ---------- */
function bulBasla(){const f=id=>O.filter(o=>o.id==id&&o.g)[0],G=f('gece'),A=f('ako'),E=f('pele'),kz=o=>o&&(o==kaz||o==kaz2);bul={yok:true,sure:0};if(RM||!G||!G.g.k.l9)return;
 const is=[];if(A&&kz(G)&&!kz(A))is.push({o:A,tur:'ako',s:4.2});if(E)is.push({o:E,tur:'pele',s:6.2,uz:!kz(E)});if(!is.length)return;
 for(const o of [G,A,E])if(o&&(o==G||is.some(q=>q.o==o))){o.d='bul';o.hop=o.hv=0;o.n0='n0';o.yon=1;o.ez=0;o.gizli=false}
 bul={G,is,j:0,t:0,vr:-1,wp:0,x0:G.x,y0:G.y,kx:G.x,sure:is.reduce((a,q)=>a+q.s,0)}}
function bulAdim(dt){const b=bul;if(b.yok)return;const G=b.G,q=b.is[b.j],h=q.o,k=G.c.o||1,kh=h.c.o||1;b.t+=dt;let t=b.t;
 const kalpAt=(x,y,n)=>{at('s',n||'q2',x+(Math.random()<.5?-1:1)*rnd(50,110),y+rnd(-16,16),rnd(-24,24),rnd(-110,-70),1.6,rnd(1.3,2.1),0,0);const p=P[pi];p.G=G.g;p.sal=true;p.r=rnd(-.2,.2)};
 for(const z of b.is)if(z!=q&&!z.bitti)z.o.n0=z.tur=='pele'?(z.uz?'i4':'g'+((saat*8|0)%4)):'n'+((saat*5|0)%4);
 const yuru=(o,X,Y,x0,y0,yol,kare,hiz)=>{const u=kis(t/yol,0,1),e=u*u*(3-2*u);o.x=L(x0,X,e);o.y=L(y0,Y,e);if(Math.abs(X-x0)>12)o.yon=X>x0?1:-1;o.n0=kare+((saat*hiz|0)%(kare=='r'?6:4));b.wp+=dt;if(b.wp>.15){b.wp=0;at('t','toz',o.x-o.yon*24,YER,0,-10,.4,.28,0,0)}return u>=1};
 if(q.tur=='ako'){
  if(q.yan==null){q.yan=G.x<h.x?-1:1;q.X=h.x+q.yan*146;q.yol=kis(Math.abs(q.X-G.x)/430,.3,1.05);b.kx=(q.X+h.x)/2}
  h.yon=q.yan;h.ez=Math.max(0,(h.ez||0)-dt*7);
  if(t<q.yol){yuru(G,q.X,YER+6,b.x0,b.y0,q.yol,'r',14);h.n0='n'+((saat*5|0)%4);return}
  t-=q.yol;G.x=q.X;G.y=YER+6;G.yon=-q.yan;const son=q.s-q.yol-.7;
  if(t<son){const n=t/.21|0;G.n0='w'+(4+n%2);if(n!=b.vr){b.vr=n;h.ez=1;h.n0='w'+(4+n%2);const v=n%2;at('y','yildiz',h.x+q.yan*(v?50:66)*kh,h.y-(v?150:112)*kh+rnd(-12,12),0,0,.16,.5,0,0);if(n%3==0)kalpAt(h.x,h.y-250*kh);ton(rnd(300,380),140,.07,.3,'triangle')}}
  else{G.n0='k'+((saat*7|0)%4);h.n0='w'+(4+((saat*5|0)%2))}
  if(b.t>q.s&&b.j<b.is.length-1){q.bitti=true;h.n0='w5';b.j++;b.t=0;b.wp=0;b.vr=-1}
  return}
 /* Pele: kendi yürüyüp gelir */
 if(q.yol==null){const A=b.is.filter(z=>z.bitti)[0];q.yan=h.x>G.x?1:-1;if(A)q.yan=A.o.x>G.x?-1:1;if(G.x<330)q.yan=1;if(G.x>1270)q.yan=-1;q.X=G.x+q.yan*104*k;q.x0=h.x;q.y0=h.y;const d=Math.abs(q.X-h.x);q.yol=kis(d/(q.uz?170:420),.35,q.uz?3.2:1.6);b.kx=G.x+q.yan*50;G.y=YER;if(q.uz)sesCal('ah')}
 G.yon=q.yan;G.ez=Math.max(0,(G.ez||0)-dt*4);
 if(t<q.yol){yuru(h,q.X,YER,q.x0,q.y0,q.yol,q.uz?'i':'r',q.uz?6:14);if(q.uz)h.n0='i'+(4+((saat*6|0)%4));G.n0='n0';return}
 t-=q.yol;if(!h.gizli){h.gizli=true;G.ez=1;b.wp=q.uz?0:1;ton(q.uz?420:880,q.uz?520:1240,.16,.16,'triangle')}
 const s=[0,1,2,1][(t*(q.uz?2.3:4)|0)%4];if(q.uz)G.n0=t>3.4?'l9':'l'+(6+s);else G.n0='w'+(6+s);
 b.wp+=dt*(q.uz?(t>2.2?1.1:0):2.8);while(b.wp>1){b.wp--;kalpAt(G.x+q.yan*50,G.y-215*k)}}
function bulCiz(){const b=bul;if(!b||b.yok)return;const L0=b.is.map(q=>q.o).concat(b.G);for(const o of L0){if(o.gizli)continue;const e=(o.ez||0)*.07,s0=o==b.G?0:Math.sin(saat*3)*.008;ys(o.g,o.n0,o.x,o.y,o.kc||1,(1+e)*(o.yon||1),1-e,s0)}
}
/* ---------- herkesin kendi sevinci ---------- */
const UZ=.4;
function uzul(o){o.d='kaybet';o.wt=0;o.wp=0;o.ws=0;o.gx=o.gh=0}
function kutla(o){o.d='kazan';o.wt=0;o.wp=0;o.ws=0}
function sevAdim(o,dt){const kay=o.d=='kaybet';o.wt+=dt;const v=kay?o.c.kv:o.c.sv,t=o.wt-(kay?UZ:GIRIS);if(!v||t<0||RM||!o.g)return;{const q=v.m=='toplu'?peleMac(t):hareket(v.m,t);o.gx=q.x*(o.c.o||1);o.gh=q.hop}
 if(kay){if(!o.ws&&t>2.6){o.ws=1;const q=O.filter(q=>q!=kaz&&q.insan)[0]||O.filter(q=>q!=kaz)[0];if(q==o)sesCal(v.s)}}else if(!o.ws){o.ws=1;sesCal(v.s||(v.m=='toplu'?'top':''))}else if(v.s&&t>o.ws*4.6&&o.ws<3){o.ws++;sesCal(v.s)}
 if(!v.p||!v.n)return;o.wp+=dt*v.p[3]*(kal<.7?.5:1);const k=o.c.o||1,h=hareket(v.m,t);
 while(o.wp>1){o.wp--;const T=v.p[0],x=o.x+(v.p[1]*(h.sx<0?-1:1)+h.x)*k,y=o.y+v.p[2]*k,n=(kay?'e':'q')+(Math.random()*v.n|0);
  if(T=='yuk')at('s',n,x+rnd(-26,26),y+rnd(-12,12),rnd(-22,22),rnd(-105,-62),1.7,k,rnd(-.25,.25),0);
  else if(T=='fis')at('s',n,x+rnd(-10,10),y,rnd(-170,170),rnd(-380,-210),1.15,k,rnd(-2,2),780);
  else if(T=='yag')at('s',n,x+rnd(-140,140),y+rnd(-30,30),rnd(-14,14),rnd(50,110),2,k,rnd(-1.2,1.2),120);
  else if(T=='cek')at('s',n,x,y,rnd(200,260),rnd(-120,-60),.42,k,rnd(-6,6),700);
  else at('s',n,x+rnd(-16,16),y,rnd(-80,80),rnd(-50,-12),.6,k,rnd(-.6,.6),0);
  const p=P[pi];p.G=o.g;p.r=T=='yuk'?rnd(-.25,.25):rnd(-.6,.6);p.sal=T=='yuk'}}
function sevCiz(o){const kay=o.d=='kaybet',v=kay?o.c.kv:o.c.sv,t=o.wt-(kay?UZ:GIRIS),k=o.c.o||1;if(v.m=='toplu'){const q=peleMac(t);return topCiz(o,q,q.x)}
 const h=hareket(v.m,t),b=o==kaz?L(1,.93,zum):1,p=h.p*k*b;if(v.y){const e=Math.min(1,t/.22),c=1+.12*Math.sin(e*Math.PI);ys(o.g,kay?'x0':'y0',o.x,o.y,b*c*(.4+.6*e),1,1,0)}
 if(h.al<1)g.globalAlpha=h.al;ys(o.g,(kay?'l':'w')+kareNo(v,t),o.x+h.x*k*b-(h.p?p*Math.sin(h.don):0),o.y-h.hop*k*b-(h.p?p-p*Math.cos(h.don):0),b,h.sx,h.sy,h.don);g.globalAlpha=1}
function kare(o){
 const h='';if(o.d=='kazan')return h+'k'+(saat*9|0)%4;if(o.d=='kaybet')return h+'a'+[0,1,2,1][(saat*5+o.i|0)%4];
 if(pod)return'n'+((saat*.45+o.i*.31)%1>.8?1:0);if(o==kaz)return h+'t0';
 if(evre=='oyun'||evre=='geri'||evre=='bitis'){if(o.a<.34)return o.agir?h+(o.a<.06?'o1':o.a<.2?'o2':'o0'):h+(o.a<.04?'t2':o.a<.075?'t3':o.a<.115?'t1':'t0')}
 return h+'b'+((saat*(evre=='lobi'||evre=='kadro'?7:11)+o.i*1.7|0)%6);
}
function ciz(){
 if(!set)return;bk=s*cv.q;bx=ox*cv.q;by=oy*cv.q;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
 if(M&&!pod)return modCiz();const lb=pod&&!kaz;
 if(!pod)for(const o of O){const x=MX(o.i)-103;
  if(o==kaz)sp('kalan',x,166,1,-.03);
  else{const r=o.sal*.045*(1+o.v),ex=o.v>.7?.018:0,ks=-Math.abs(o.sal)*6;sp('kapi',x+ks,166,1,r-ex);sp('r'+o.i,x+ks,166,1,r-ex);const c=o.v>=.76?3:o.v>=.46?2:o.v>=.16?1:0;if(c)sp('c'+c,x+ks,166,1,r-ex)}}
 for(const o of O){if(o.gizli)continue;const s=o.d=='kazan'&&o.wt>GIRIS&&!RM;sp('golge',o.x+(s?o.gx||0:0),(lb?o.y+4:o==kaz?(o.d=='bul'&&o!=bul.is[bul.j].o?YER+5:o.y+4):YER+5),(o.c.gg||1)*(s&&o.gh>30?.8:1),0,o.hop?.6:s&&o.gh>30?.7:1)};
 for(const p of P)if(p.o>0&&p.tur=='y'&&p.n=='yildiz')sp('yildiz',p.x,p.y,p.b*(1.15-p.o/p.om*.35),0,Math.min(1,p.o/p.om*2.2));
 const sir=kaz?O.filter(o=>o==kaz).concat(O.filter(o=>o!=kaz)):O;
 for(const o of sir){if(o.d=='bul')continue;if(o.d=='top'){if(o.g)topCiz(o,topSevinci(o.tt),0);continue}if(o.g&&!RM&&(o.d=='kazan'&&o.c.sv&&o.wt>GIRIS||o.d=='kaybet'&&o.c.kv&&o.wt>UZ)){sevCiz(o);continue}const n=kare(o),e=o.d=='kazan'&&!RM?Math.abs(Math.sin((o.wt||0)/GIRIS*Math.PI))*34:0,sk=o.sk*.05,nef=o.d=='bekle'&&o.a>.34&&!RM?Math.sin(saat*8+o.i)*.012:0,il=o.agir&&o.a<.2?26*(1-o.a/.2):0,ko=o==kaz&&o.d!='kazan'&&!RM?Math.abs(Math.sin(saat*20))*14:0;if(o.g)ham(o,n,o.x+il,o.y-o.hop-e-ko,o==kaz?L(1,.93,zum):1,1,0,1+sk-nef,1-sk+nef)}
 bulCiz();
 parcaCiz();
 if(!pod)for(const o of O){const x=MX(o.i)-103,y=92,d=Math.max(26,194*o.v);hap(x,y,206,32,'#141B2D');hap(x+6,y+6,194,20,'#33405F');hap(x+6,y+6,d,20,o.t.r);if(d>40)hap(x+14,y+9.5,d-22,4.5,'rgba(255,255,255,.35)')}
}
function parcaCiz(){
 for(const p of P)if(p.o>0&&!(p.tur=='y'&&p.n=='yildiz')){const u=p.o/p.om;
  if(p.tur=='k'){const c=Math.cos(p.r)*bk*p.b,q=Math.sin(p.r)*bk*p.b;g.setTransform(c,q,-q*.7,c*.7,bx+p.x*bk,by+p.y*bk);g.globalAlpha=Math.min(1,u*5);g.fillStyle=p.n;g.fillRect(-7,-4,14,8);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}
  else if(p.tur=='s'){g.globalAlpha=Math.min(1,u*3);ys(p.G,p.n,p.x+(p.sal?Math.sin(p.o*4+p.vy)*9:0),p.y,p.b*(u>.85?(1-u)/.15*.7+.3:1),1,1,p.r);g.globalAlpha=1}
  else if(p.tur=='t')sp(p.n,p.x,p.y,p.b*(1.35-u*.6),0,Math.min(1,u*1.8));
  else if(p.tur=='y'){const k=1-u;sp(p.n,p.x,p.y,p.b*(k<.2?.5+k*3:1.1-(k-.2)*.12),0,Math.min(1,u*4))}
  else sp(p.n,p.x,p.y,p.b,p.r,Math.min(1,u*4))}
}

/* ---------- mini oyun çatısı ---------- */
let M=null,pod=true,kural=null,tur=null,sirali=null,biten=null,sonDg=0,kaz2=null;
const KURAL={hizli:['Hızlı Çekim','Her şey bir buçuk kat hızlı akar','hizli'],yavas:['Ağır Çekim','Her şey yavaşlar, sabreden kazanır','agir'],karanlik:['Işıklar Söndü','Yalnız karakterlerin çevresi görünür','isik'],ters:['Tepetaklak','Bütün sahne baş aşağı döner','tepe'],capraz:['Çapraz Eller','Tuşlar karşı köşeye geçer','capraz'],cift:['Çift Puan','Bu oyunun puanları ikiye katlanır','cift']};
const hz=()=>kural=='hizli'?1.5:kural=='yavas'?.68:1;
function elipsYol(x,y,a,b,r){g.setTransform(Math.cos(r||0)*bk*a,Math.sin(r||0)*bk*a,-Math.sin(r||0)*bk*b,Math.cos(r||0)*bk*b,bx+x*bk,by+y*bk);g.beginPath();g.arc(0,0,1,0,6.2832);g.setTransform(1,0,0,1,0,0)}
const elips=(x,y,a,b,c)=>{elipsYol(x,y,a,b);g.fillStyle=c;g.fill()},elipsD=(x,y,a,b,r,c)=>{elipsYol(x,y,a,b,r);g.fillStyle=c;g.fill()},elipsG=(x,y,a,b,al)=>elips(x,y,a,b,'rgba(11,18,38,'+al+')'),
halka=(x,y,a,b,c,w)=>{elipsYol(x,y,a,b);g.lineWidth=w*bk;g.strokeStyle=c;g.stroke()},
golgeM=(x,y,o)=>{elips(x,y+3*o,44*o,13*o,'rgba(11,18,38,.3)');sp('golge',x-13*o,y+3*o,o*1.12,0,.55);sp('golge',x,y,o*.86,0,.8)},
cizgi=(x,y,x2,y2,c,w)=>{g.beginPath();g.moveTo(bx+x*bk,by+y*bk);g.lineTo(bx+x2*bk,by+y2*bk);g.lineWidth=w*bk;g.strokeStyle=c;g.lineCap='round';g.stroke()},
kutu=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(bx+x*bk,by+y*bk,w*bk,h*bk)};
function kutuY(x,y,w,h,r,c){x=bx+x*bk;y=by+y*bk;w*=bk;h*=bk;r*=bk;g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()}
function yazi(m,x,y,b,c,k){g.font='800 '+Math.round(b*bk)+'px Baslik,sans-serif';g.textAlign='center';g.textBaseline='middle';const X=bx+x*bk,Y=by+y*bk;if(kural=='ters'&&!pod){g.save();g.translate(X,Y);g.rotate(Math.PI);g.translate(-X,-Y)}if(k){g.lineWidth=b*.2*bk;g.lineJoin='round';g.strokeStyle=k;g.strokeText(m,X,Y)}g.fillStyle=c;g.fillText(m,X,Y);if(kural=='ters'&&!pod)g.restore()}
function es(n,x,y,o,r,al){const D=OYN[kalite],a=D.k[n],k=D.s;if(!a||!oynR)return;if(al!=null&&al<1){if(al<=0)return;g.globalAlpha=al}
 if(!r)g.drawImage(oynR,a[0],a[1],a[2],a[3],bx+(x+a[4]*o)*bk,by+(y+a[5]*o)*bk,a[2]/k*o*bk,a[3]/k*o*bk);
 else{const c=Math.cos(r)*bk,q=Math.sin(r)*bk;g.setTransform(c,q,-q,c,bx+x*bk,by+y*bk);g.drawImage(oynR,a[0],a[1],a[2],a[3],a[4]*o,a[5]*o,a[2]/k*o,a[3]/k*o);g.setTransform(1,0,0,1,0,0)}
 if(al!=null&&al<1)g.globalAlpha=1}
function ham(o,n,x,y,k,yon,r,sx,sy){const q=o.g;if(q&&q.k[n])ys(q,n,x,y,k,(sx||1)*(yon||1),sy||1,r||0)}
function kr(o,n,x,y,k,yon,r,sx,sy){o.px=x;o.py=y-100*k;if(o.d=='top'){const X=o.x,Y=o.y;o.kk=.8;o.x=o.tx=x+(yon||1)*130;o.y=o.ty=y+20;o.px=o.x;topCiz(o,topSevinci(o.tt),0);o.x=X;o.y=Y;return}ham(o,n,x,y,k,yon,r,sx,sy)}
function okCiz(x,y,a,b,r,c){const f=(u,v)=>[bx+(x+Math.cos(a)*u-Math.sin(a)*v)*bk,by+(y+(Math.sin(a)*u+Math.cos(a)*v)*b)*bk],p=[[r,-13],[r+44,-13],[r+44,-34],[r+94,0],[r+44,34],[r+44,13],[r,13]].map(q=>f(q[0],q[1]));g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.lineJoin='round';g.lineWidth=9*bk;g.strokeStyle='#fff';g.stroke();g.fillStyle=c;g.fill()}
function ipCiz(x1,y1,x2,y2,sark,ek,c,k,w){const n=18;g.lineCap=g.lineJoin='round';for(const q of[[k,w+5],[c,w]]){g.beginPath();for(let i=0;i<=n;i++){const u=i/n,X=bx+L(x1,x2,u)*bk,Y=by+(L(y1,y2,u)+Math.pow(Math.sin(u*Math.PI),.62)*(sark+ek))*bk;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.lineWidth=q[1]*bk;g.strokeStyle=q[0];g.stroke()}}
function huzme(x,y){const q=g.createLinearGradient(bx+x*bk,0,bx+200*bk,0);q.addColorStop(0,'rgba(240,80,74,.42)');q.addColorStop(1,'rgba(240,80,74,.08)');g.fillStyle=q;g.beginPath();g.moveTo(bx+x*bk,by+y*bk);g.lineTo(bx+150*bk,by+352*bk);g.lineTo(bx+150*bk,by+690*bk);g.lineTo(bx+(x-40)*bk,by+(y+100)*bk);g.fill()}
const alev=(x,y,c)=>{const u=rnd(38,66);g.fillStyle='#F5A524';g.beginPath();g.moveTo(bx+x*bk,by+(y-9)*bk);g.lineTo(bx+(x-u)*bk,by+y*bk);g.lineTo(bx+x*bk,by+(y+9)*bk);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(bx+x*bk,by+(y-4)*bk);g.lineTo(bx+(x-u*.5)*bk,by+y*bk);g.lineTo(bx+x*bk,by+(y+4)*bk);g.fill()};
const yay=(x,y,r,u,c,w)=>{g.lineCap='round';g.lineWidth=w*bk;g.strokeStyle=c;g.beginPath();g.arc(bx+x*bk,by+y*bk,r*bk,-Math.PI/2,-Math.PI/2+Math.max(.02,u)*Math.PI*2);g.stroke()},
alevD=(x,y,a)=>{const u=rnd(26,50),c=Math.cos(a)*bk,q=Math.sin(a)*bk;for(const z of[['#F5A524',1,9],['#fff',.5,4.5]]){g.setTransform(c,q,-q,c,bx+x*bk,by+y*bk);g.fillStyle=z[0];g.beginPath();g.moveTo(0,-z[2]);g.lineTo(u*z[1],0);g.lineTo(0,z[2]);g.fill()}g.setTransform(1,0,0,1,0,0)},
tuval=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},resimCiz=(c,x,y,w,h)=>g.drawImage(c,bx+x*bk,by+y*bk,w*bk,h*bk);
const YZ=[],uc=(m,x,y,c,k)=>YZ.push({m,x,y,c,k,o:1.1});
const KX=o=>o.i<2?96:1504,KY=o=>o.i==0||o.i==3?262:560,KG=[];
function ele(o){if(o.el)return;don2=.08;o.el=saat||.01;o.son=-9;o.nx=o.i<2?600:1000;o.ny=370;o.nh=null;o.tf=saat-1.5;o.ub=-9;o.tb=rnd(.3,2.4);if(o.insan)titre([30,40,60]);tazele()}
const TS=4.5;
function tufAt(o){if(saat-o.tf<TS||!M.hedef)return;o.tf=saat;o.ub=saat;KG.push({o,x0:KX(o)+(o.i<2?46:-46),y0:KY(o)-44,x:o.nx,y:o.ny,t:0});hisir(.1,.7,3000);ton(760,220,.09,.3,'triangle')}
function nisanAdim(o,dt){let x=o.jx||0,y=o.jy||0,v=640;if(!o.insan){const c=O.filter(q=>!q.el);if(!o.nh||o.nh.el)o.nh=c[Math.random()*c.length|0];if(!o.nh)return;const h=M.hedef(o.nh),dx=h[0]-o.nx,dy=h[1]-o.ny,d=Math.sqrt(dx*dx+dy*dy)||1;v=[260,340,430][bot]*Math.min(1,d/50);x=dx/d;y=dy/d;if(saat-o.tf>TS+o.tb&&d<46){tufAt(o);o.tb=rnd(.2,2.4);o.nh=null}}
 o.nx=kis(o.nx+x*v*dt,60,1540);o.ny=kis(o.ny+y*v*dt,40,710)}
const AR={O,kr,ham,es,at,rnd,kis,L,ton:(...a)=>ton(...a),hisir:(...a)=>hisir(...a),gum:(...a)=>gum(...a),ses:a=>sesCal(a),elips,elipsD,elipsG,cizgi,yazi,hap,golge:golgeM,halka,kutu,kutuY,ok:okCiz,ip:ipCiz,huzme,alev,alevD,tuval,resimCiz,eng:ENG,g,uc,dirilt:()=>{for(const q of O){q.el=0;q.px=q.py=null}KG.length=0;etiket()},ek:{},
 toz:(x,y)=>at('t','toz',x,y-6,0,-14,.4,.5,0,0),parla:(x,y,b)=>{at('y','yildiz',x,y,0,0,.15,b,0,0);if(b>=.6&&CN)CN.sok(x,y,'#fff',90*b+30)},bitti:modBitti,ele,saat:()=>saat,bot:()=>bot,sars:v=>{if(v>=6&&evre=='oyun')don2=v>=10?.11:.075;sars=Math.max(sars,v)},dg:()=>sonDg,oyunda:()=>evre=='oyun',tazele,titre:m=>titre(m)};
const KAPI={id:'kapi',ad:'Kapıyı Kır',nasil:'Olabildiğince hızlı dokun, kapını ilk sen kır.',tip:'Hızlı bas',tur:'refleks'};const LISTE=(()=>{const a=oyunlar2(AR),b=oyunlar(AR).filter(m=>!a.some(q=>q.id==m.id)),T={vites:'surus',pervane:'surus',halat:'takim'};for(const m of b)m.tur=T[m.id]||'refleks';const l=a.concat(KAPI,b);return l})();
let CN=null,doruk=false;const DORUKSUZ={kor:1,balon:1};
const oyn=id=>LISTE.filter(m=>m.id==id)[0];
function modBitti(L0){if(evre!='oyun')return;sirali=L0;evre='mbit';t0=now2;sars=Math.max(sars,8);bip(880);hisir(.3,.6,2600);titre([40,30,70]);etiket()}
let now2=0,don2=0;
function modAdim(T,dg){now2=T;const G=T-t0,dt=dg*hz()*(doruk&&evre=='oyun'?1.22:1)*(evre=='mbit'?.3:1)*(don2>0?.06:1);if(!doruk&&evre=='oyun'&&!DORUKSUZ[M.id]&&T-say>22000){doruk=true;uc('SON HIZ!',800,250,'#FFC04A','#141B2D');sesCal('duduk')}don2-=dg;sonDg=dt;saat+=dt;
 if(evre=='geri'){const top=M.top,bek=top?0:1700,per=top?1040:680,N=top?5:3,n=G<bek?N+1:N-Math.floor((G-bek)/per);if(n!=sonSay){sonSay=n;if(n<=N)sayYaz(n>0?n:'BAŞLA',n>0)}if(n<=0){evre='oyun';say=T;etiket()}}
 for(const o of O){if(o.d=='top'){o.tt+=dg;const X=o.x,Y=o.y;if(o.tx!=null){o.x=o.tx;o.y=o.ty}topIz(o);o.x=X;o.y=Y}if(o.insan){const k=KOL[o.i],t=kural=='ters'?-1:1;const e=k.pid==null&&T-(k.bt||0)<130&&k.sx!=null;o.jx=(e?k.sx:k.x)*t;o.jy=(e?k.sy:k.y)*t;if(o.i==1&&TUS.n){o.jx=TUS.x*t;o.jy=TUS.y*t}}if(evre=='oyun'&&o.el&&M.hedef)nisanAdim(o,dt)}
 CN.adim(dt,evre=='oyun');M.adim(dt,evre=='oyun');for(const o of O)if(o.insan&&!M.kol&&!o.el)o.jx=o.jy=0;
 for(let i=KG.length-1;i>=0;i--){const k=KG[i];k.t+=dt/.42;if(k.t<1)continue;KG.splice(i,1);if(!M.hedef)continue;let v=0;for(const q of O)if(!q.el){const h=M.hedef(q),dx=h[0]-k.x,dy=h[1]-k.y;if(dx*dx+dy*dy<78*78){v=1;M.vurul(q,k.x0<k.x?1:-1);if(q.insan)titre(35)}}at('y','yildiz',k.x,k.y,0,0,.18,v?.9:.4,0,0);at('t','toz',k.x,k.y,0,-14,.45,.6,0,0);ton(v?240:320,120,.1,v?.6:.25,'triangle')}
 for(let i=YZ.length-1;i>=0;i--){const y=YZ[i];y.o-=dt;y.y-=60*dt;if(y.o<=0)YZ.splice(i,1)}
 if((ucSay+=dg)>.12&&evre=='oyun'){ucSay=0;tazele()}
 parcaAdim(dt);sars*=Math.exp(-dg*9);const sx=RM?0:rnd(-1,1)*sars*s,sy=RM?0:rnd(-1,1)*sars*s,st=(kural=='ters'?'translate('+W+'px,'+H+'px) rotate(180deg) ':'')+'translate3d('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px,0)';if(st!=sahneT){sahneT=st;$('dunya').style.transform=st}
 if(evre=='mbit'&&G>850&&biten!=sirali){biten=sirali;perde(()=>podyum(sirali[0],M.takim?sirali[0].c.ad+' ve '+sirali[1].c.ad+' kazandı':sirali[0].c.ad+' kazandı',M.takim?sirali[1]:null))}}
let ucSay=0;
function modCiz(){CN.alt();M.ciz();CN.ust(doruk&&evre=='oyun');
 for(const o of O)if(o.el){const x=KX(o),y=KY(o),u=kis((saat-o.tf)/TS,0,1),h=u>=1;golgeM(x,y,.36);halka(x,y,40,11,o.t.r,5);ham(o,saat-o.ub<.2?'u1':'u0',x,y,.44,o.i<2?1:-1,0);if(M.hedef){kutuY(x-46,y+18,92,13,6,'#141B2D');kutuY(x-43,y+21,Math.max(7,86*u),7,3,h?'#fff':o.t.r)}}
 if(M.hedef&&evre=='oyun')for(const o of O)if(o.el){const u=kis((saat-o.tf)/TS,0,1);if(!o.insan){halka(o.nx,o.ny,26,26,o.t.r,4);continue}elips(o.nx,o.ny,46,46,'rgba(20,27,45,.18)');es('nisan',o.nx,o.ny,1);yay(o.nx,o.ny,52,u,o.t.r,9)}
 for(const k of KG){const u=k.t,x=L(k.x0,k.x,u),y=L(k.y0,k.y,u);golgeM(x,y+8,.16);es('kagit',x,y-Math.sin(u*Math.PI)*170,1+Math.sin(u*Math.PI)*.7,saat*14)}
 for(const p of P)if(p.o>0&&p.tur=='y'&&p.n=='yildiz')sp('yildiz',p.x,p.y,p.b*(1.15-p.o/p.om*.35),0,Math.min(1,p.o/p.om*2.2));
 parcaCiz();for(const y of YZ){g.globalAlpha=Math.min(1,y.o*3);yazi(y.m,y.x,y.y,70,y.c,y.k);g.globalAlpha=1}
 if(kural=='karanlik'&&evre!='geri')kar();else if(karA){karA=0;$('kar').style.display='none'}}
let karA=0;const kv=$('kar'),kg=kv.getContext('2d');
function kar(){if(!karA){karA=1;kv.width=400;kv.height=Math.round(400*H/W);kv.style.display='block'}const q=kv.width/W;kg.globalCompositeOperation='source-over';kg.clearRect(0,0,kv.width,kv.height);kg.fillStyle='rgba(8,12,24,.94)';kg.fillRect(0,0,kv.width,kv.height);kg.globalCompositeOperation='destination-out';
 const L1=O.filter(o=>o.px!=null&&!o.el).map(o=>[o.px,o.py,205]);if(M.isik)for(const a of M.isik())L1.push(a);for(const a of L1){const x=(ox+a[0]*s)*q,y=(oy+a[1]*s)*q,r=a[2]*s*q,d=kg.createRadialGradient(x,y,r*.35,x,y,r);d.addColorStop(0,'#000');d.addColorStop(1,'rgba(0,0,0,0)');kg.fillStyle=d;kg.fillRect(x-r,y-r,r*2,r*2)}}
function perde(f){const p=$('perde');p.className='';void p.offsetWidth;p.className='v';hisir(.35,.5,1500);TEST&&window.__t.hemen?f():setTimeout(f,TEST?10:300)}
function podyum(o,y,o2){kaz2=o2||null;pod=true;evre='bitis';arka('podyum');sahneT='x';$('kar').style.display='none';karA=0;YZ.length=KG.length=0;for(const q of O){q.d='bekle';q.kk=1;q.a=9;q.agir=false;q.hop=q.hv=q.sal=q.sv=q.sk=0;q.kc=1;q.ez=0;q.gizli=false;yerles(q)}for(const p of P)p.o=0;bul=null;kmx=null;kaz=o;zum=0;t0=now2-450;afis(o,y);sesCal('zil');etiket()}
function sayYaz(m,k){const e=$('sayac'),y=(k?'sayac':'sayac yazi');e.className=y;e.setAttribute('data-y',m);e.firstElementChild.textContent=m;void e.offsetWidth;e.className=y+' vur';bip(k?440:880)}


/* ---------- oyun içi levhalar ---------- */
const KS=['su','sa','ga','gu'],btn=O.map((o,i)=>{const b=document.createElement('button'),y=document.createElement('b'),e=document.createElement('span');b.className='kose r'+i+' '+KS[i];e.className='deger';b.appendChild(document.createElement('i'));b.appendChild(y);b.appendChild(e);b.y=y;b.e=e;$('hudk').appendChild(b);return b});
const HEP=Object.keys(KADRO),SM=n=>'<i class="sm s-'+n+'"></i>';
function tusCiz(){btn.forEach((b,i)=>tusCiz1(i,O[i].id))}
function tusCiz1(i,id){const b=btn[i],t=document.createElement('div');t.innerHTML=UI.yuz(id);b.replaceChild(t.firstChild,b.firstChild);const ad=KADRO[id].ad,k=ad.split(' ').pop();b.y.textContent=ad.length>8?k:ad;b.y.style.fontSize=(ad.length>8?k:ad).length>6?'calc('+(4.8*6.2/(ad.length>8?k:ad).length).toFixed(1)+'*var(--b))':''}
function durum(o){if(M&&!pod&&evre!='geri'){if(o.el)return M.hedef?SM('dokun'):'';const d=M.dur(o)||'';if(/[●○]/.test(d))return SM('kalp')+d.replace(/○/g,'').length;return d.replace(' puan','').replace(/ \/ /,'/').replace('. tur','')||(o.insan?'':SM('bot'))}if(!M&&!pod&&evre=='oyun')return o.insan?SM('dokun'):SM('bot');return SM(o.insan?(M?UI.tur(M):'dokun'):'bot')}
const hazirMi=o=>o.el?saat-o.tf>=TS:!M||!M.kol?true:M.id=='yaris'?o.ns>0&&!o.nt:M.id=='tuf'?o.mr>0:!(o.bk>0);
function tazele(){const ic=M&&!pod||!pod;btn.forEach((b,i)=>{const o=O[i],m=durum(o);if(b.m!=m){b.m=m;b.e.innerHTML=m;b.e.style.fontSize=m.length>4&&m[0]!='<'?'calc('+Math.max(2.9,5*4.3/m.length).toFixed(1)+'*var(--b))':''}const c=!!(o.el&&M&&!pod);if(b.c!=c){b.c=c;b.classList.toggle('elendi',c)}const pad=!!(o.insan&&!pod&&(evre=='geri'||evre=='oyun')&&(!o.el||M&&M.hedef)),k=kolAcik(o)?'ac':pad?'ac pad':'',h=k&&!hazirMi(o)?' bekle':'',z=KOL[i];if(z.c!=k+h){const y=!z.c;z.c=k+h;z.d.className='kolu r'+i+' '+k+h+(z.pid!=null?' tut':'');if(!k)kolBirak(z,1);else if(y&&z.pid==null)kolYer(z)}})}
function etiket(){btn.forEach((b,i)=>{const k=kural=='capraz'&&M&&!pod?(i+2)%4:i;if(b.k!==k){b.k=k;KS.forEach(c=>b.classList.remove(c));b.classList.add(KS[k])}});tazele();document.body.setAttribute('data-e',evre);document.body.classList.toggle('kolsuz',!(M&&M.kol));document.body.classList.toggle('oynuyor',!pod);if(UI)UI.ekran(evre);VC.ekran(evre,evre=='lobi'&&ilk&&hazir);if(evre=='lobi'&&hazir)ilk=false}
/* kumanda kolu: herkes kendi köşesinde parmağını sürükler; kısa dokunuş ya da ikinci parmak = hamle */
const KOL=O.map((o,i)=>{const d=document.createElement('div'),n=document.createElement('i');d.className='kolu r'+i;d.appendChild(n);$('hudk').insertBefore(d,btn[0]);return{i,d,n,x:0,y:0,pid:null}}),TUS={x:0,y:0,n:0};
const kolAcik=o=>!!(M&&!pod&&o.insan&&(evre=='geri'||evre=='oyun')&&(M.kol||o.el&&M.hedef)),biR=()=>Math.min(H/100,W/176),nok=(x,y)=>don?[y,innerWidth-x]:[x,y];
function kolCiz(z){z.d.style.transform='translate3d('+z.bx.toFixed(1)+'px,'+z.by.toFixed(1)+'px,0)';z.n.style.transform='translate3d('+(z.x*z.R).toFixed(1)+'px,'+(z.y*z.R).toFixed(1)+'px,0)'}
function kolYer(z){const b=biR(),k=btn[z.i].k==null?z.i:btn[z.i].k;z.R=9*b;z.bx=k<2?14.6*b:W-14.6*b;z.by=k==0||k==3?35*b:H-35*b;z.x=z.y=0;kolCiz(z)}
function hamle(i){const o=O[i];if(evre!='oyun')return;if(o.el)tufAt(o);else M.bas(o)}
function kolBas(i,pid,X,Y){const z=KOL[i];if(z.pid!=null){basE(i);return hamle(i)}z.yap=0;if(now()-(z.bt||0)<420){z.yap=1;basE(i);hamle(i)}z.pid=pid;z.R=9*biR();z.bx=X;z.by=Y;z.x=z.y=0;z.t=now();z.har=0;z.d.classList.add('tut');kolCiz(z)}
function kolOyna(pid,x,y){for(const z of KOL)if(z.pid===pid){const q=nok(x,y);let dx=q[0]-z.bx,dy=q[1]-z.by;const l=Math.sqrt(dx*dx+dy*dy);if(l>z.R*.2)z.har=1;if(l>z.R){z.bx+=dx*(1-z.R/l);z.by+=dy*(1-z.R/l);dx*=z.R/l;dy*=z.R/l}z.x=dx/z.R;z.y=dy/z.R;if(l<z.R*.12)z.x=z.y=0;kolCiz(z);return true}return false}
function kolBirak(z,sus){if(z.pid!=null&&!sus){if(!z.har&&!z.yap&&now()-z.t<280){basE(z.i);hamle(z.i)}z.sx=z.x;z.sy=z.y;z.bt=now()}z.pid=null;z.d.classList.remove('tut');kolYer(z)}
/* akış: tek oyun ya da turnuva */
function tanit(m){const t=UI.tur(m);$('tsim').className='sm s-'+t;$('ttip').textContent=UI.TIP[t];$('tad').textContent=m.ad;$('tnasil').textContent=m.nasil;$('trozet').style.display=kural?'':'none';if(kural)$('trozet').innerHTML='<i class="sk k-'+KURAL[kural][2]+'"></i><b>'+KURAL[kural][0]+'</b>';$('sayac').className='sayac'}
function oyna(id,k){if(evre=='hazir')return;durak=0;$('e-dur').classList.remove('ac');sesAc();const m=oyn(id);sonOyun=id;evre='hazir';etiket();const kur=()=>{kural=k||null;M=m==KAPI?null:m;pod=false;evre='geri';sifirla();for(const o of O){o.gos=0;o.kk=1}YZ.length=KG.length=0;sirali=biten=null;sahneT='x';zum=0;kaz2=null;tanit(m);t0=now();sonSay=9;doruk=false;if(M){CN.kur(M);M.kur();if(M.top)for(const o of O)sevin(o)}etiket()};
 let n=2;const ok=()=>{if(!--n)perde(kur)};arka(m==KAPI?'':m.bg,ok);if(m.ek)ekYukle(m.ek[0],ok);else ok()}
let sonOyun='kapi';
function ekYukle(id,ok){if(AR.ek[id])return ok();kisi(id,G=>{AR.ek[id]={g:G};ok()})}
let TUR=5;const PUAN=[3,2,1,0],tk=()=>!!(M&&M.takim&&!(tur&&tur.son)),pn=i=>tk()?i<2?3:0:PUAN[i];
function turnuva(){if(!uzun){tur=null;return oyna(rasgele())}TUR=uzun;const h=LISTE.map(m=>m.id),l=[];while(l.length<TUR)l.push(h.splice(Math.random()*h.length|0,1)[0]);tur={l,no:0,puan:[0,0,0,0],son:false};oyna(l[0])}
const rasgele=()=>{const h=LISTE.map(m=>m.id).filter(x=>x!=sonOyun);return h[Math.random()*h.length|0]};
function devam(){if(!tur)return oyna(uzun||tekil?sonOyun:rasgele(),null);if(tur.son){tur=null;return lobi()}if(tur.no==TUR-1){tur.son=true;const o=O.slice().sort((a,b)=>tur.puan[b.i]-tur.puan[a.i]||sirali.indexOf(a)-sirali.indexOf(b));sirali=o;now2=now();return perde(()=>podyum(o[0],o[0].c.ad+' şampiyon'))}kuralSec()}
let kz=0;
function kuralSec(){const s0=sirali[3];evre='kural';etiket();const q=$('ksecen'),sm=oyn(tur.l[tur.no+1]);q.className='lv l-'+s0.i;q.innerHTML=UI.yuz(s0.id)+'<span><b>'+s0.c.ad+'</b><small>kural seçiyor</small></span>';$('e-kural').classList.toggle('dn',s0.insan&&(s0.i==0||s0.i==3));$('kres').style.backgroundImage=UI.resim(sm.id);$('kad').textContent=sm.ad;resim((window.__tek?'hd':kalite)+(sm.bg?'-bg-'+sm.bg:'-bg')+'.webp',()=>{});if(sm.ek)ekYukle(sm.ek[0],()=>{});const h=Object.keys(KURAL).filter(k=>k!=kural),K=$('kkart');K.innerHTML='';const c=[];while(c.length<3)c.push(h.splice(Math.random()*h.length|0,1)[0]);
 const sec=k=>{clearTimeout(kz);if(evre!='kural')return;Array.prototype.forEach.call(K.children,(b,i)=>b.className='kk pn '+(c[i]==k?'p-sari':'p-celik'));gum(.8,1.5);evre='kural2';setTimeout(()=>{evre='kural';tur.no++;oyna(tur.l[tur.no],k)},650)};
 c.forEach(k=>{const b=document.createElement('button');b.className='kk pn p-celik';b.innerHTML='<i class="oyuk"><i class="sk k-'+KURAL[k][2]+'"></i></i><b>'+KURAL[k][0]+'</b><em>'+KURAL[k][1]+'</em>';b.onclick=()=>{if(s0.insan)sec(k)};K.appendChild(b)});UI.sigdir('.kk b');if(!s0.insan)kz=setTimeout(()=>sec(c[Math.random()*3|0]),2200)}
// toplu mini oyunlar başlarken çağırır; topu sevmeyen karakterde bir şey yapmaz
function sevin(o){if(!o.g||!o.g.k.g0||RM)return false;o.d='top';o.tt=0;o.ts=0;return true}
let ilk=true;function lobi(){clearTimeout(kz);M=null;pod=true;kural=null;tur=null;evre='lobi';sahneT='x';zum=0;arka('podyum');sifirla();etiket()}
function goster(){if(evre=='sonuc')return;const VS=S=>{VC.sonuc(S);UI.sonuc(S)};const q=sirali||O,k=kural=='cift'?2:1,son=tur&&tur.son,tq=tk();if(tur&&!son)q.forEach((o,i)=>tur.puan[o.i]+=pn(i)*k);
 if(!son)for(const o of (tq?[q[0],q[1]]:[q[0]]))if(o.insan)kupa++;if(son&&q[0].insan)kupa+=5;kaydet();
 evre='sonuc';VS({ad:son?'Turnuva bitti':oyn(sonOyun).ad,alt:tur&&!son?(tur.no+1)+'. oyun':'',tek:!tur,takim:tq,top:tur?TUR:0,dolu:tur?tur.no+1:0,dugme:!tur?(uzun||tekil?'Tekrar oyna':'Sıradaki'):son?'Bitir':tur.no==TUR-1?'Şampiyon':'Devam',sat:q.map((o,i)=>({i:o.i,s:tq?i<2?1:2:i+1,a:tur&&!son?pn(i)*k:null,t:tur?tur.puan[o.i]:null}))});etiket()}
function basE(i){const b=KOL[i].d;b.classList.add('bs');clearTimeout(b.z);b.z=setTimeout(()=>b.classList.remove('bs'),75)}
function bas(i){const o=O[i];basE(i);if(evre=='kadro')return;if(evre=='bitis'){if(now()-t0>2600)goster();return}if(M&&!pod){if(evre=='oyun'){if(!o.insan)return;if(o.el)tufAt(o);else M.bas(o)}else if(evre=='geri'&&M.tut&&o.insan)M.bas(o);return}if(evre=='oyun'&&o.insan)vur(o,now())}
const kose=(x,y)=>{if(don){const q=x;x=y;y=innerWidth-q}const k=x<W/2?(y<H/2?0:1):(y<H/2?3:2);return kural=='capraz'&&M&&!pod?(k+2)%4:k};
const PT={};function birak(id){for(const z of KOL)if(z.pid===id)return kolBirak(z);const i=PT[id];if(i==null)return;delete PT[id];if(M&&!pod&&M.birak){for(const k in PT)if(PT[k]==i)return;M.birak(O[i])}}
const icinde=(e,c)=>{let n=e.target;while(n&&n!=document){if(n.classList&&n.classList.contains(c))return n;n=n.parentNode}return null};
function dokun(e,x,y,pid){if(VC.girisMi()){VC.gec();return}const b=icinde(e,'kose');if(durak)return;const i=b?btn.indexOf(b):kose(x,y);if(kolAcik(O[i])){if(b){basE(i);hamle(i)}else{const q=nok(x,y);kolBas(i,pid,q[0],q[1])}return}PT[pid]=i;bas(i)}
if(window.PointerEvent)$('oyun').addEventListener('pointerdown',e=>{if(icinde(e,'ek')&&!icinde(e,'gec')||icinde(e,'durd'))return;e.preventDefault();dokun(e,e.clientX,e.clientY,e.pointerId)});
if(window.PointerEvent){['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>birak(e.pointerId)));addEventListener('pointermove',e=>kolOyna(e.pointerId,e.clientX,e.clientY))}else document.addEventListener('touchmove',e=>{for(const t of Array.prototype.slice.call(e.changedTouches))kolOyna(t.identifier,t.clientX,t.clientY)});if(!window.PointerEvent)['touchend','touchcancel'].forEach(n=>document.addEventListener(n,e=>{for(const t of Array.prototype.slice.call(e.changedTouches))birak(t.identifier)}));
document.addEventListener('touchstart',e=>{if(icinde(e,'ek')&&!icinde(e,'gec')||icinde(e,'durd'))return;e.preventDefault();if(!window.PointerEvent)for(const t of Array.prototype.slice.call(e.changedTouches))dokun(t,t.clientX,t.clientY,t.identifier)},{passive:false});
['contextmenu','gesturestart','dblclick','selectstart'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
const OK={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]},BT={},tusKol=()=>{let x=0,y=0,n=0;for(const k in BT){x+=OK[k][0];y+=OK[k][1];n++}const l=Math.sqrt(x*x+y*y)||1;TUS.x=x/l;TUS.y=y/l;TUS.n=n};addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(OK[k]){BT[k]=1;tusKol();e.preventDefault()}if(k==' '&&!e.repeat&&M&&!pod){e.preventDefault();hamle(1)}});addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(BT[k]){delete BT[k];tusKol()}});
addEventListener('keydown',e=>{if(e.repeat)return;const i={q:0,z:1,m:2,p:3}[e.key.toLowerCase()];if(i!=null&&evre!='lobi'){if(kolAcik(O[i]))return hamle(i);PT['k'+i]=i;bas(i)}});addEventListener('keyup',e=>{const i={q:0,z:1,m:2,p:3}[e.key.toLowerCase()];if(i!=null)birak('k'+i)});
/* ---------- ayarlar, duraklatma ve menülere bağ ---------- */
var titresim=true,uzun=5,kupa=0,durak=0,tekil=false;
try{const a=JSON.parse(localStorage.getItem('dk-ayar')||'{}');if(a.ses===false)sesli=false;if(a.tit===false)titresim=false;if(a.uzun!=null)uzun=a.uzun;if(a.bot!=null)bot=a.bot;if(a.kupa)kupa=a.kupa;if(a.insan)O.forEach((o,i)=>o.insan=!!a.insan[i])}catch(e){}
function kaydet(){try{localStorage.setItem('kk-secim',JSON.stringify(O.map(o=>o.id)));localStorage.setItem('dk-ayar',JSON.stringify({ses:sesli,tit:titresim,uzun,bot,kupa,insan:O.map(o=>o.insan?1:0)}))}catch(e){}}
function degistir(i,id){giy(O[i],id);tusCiz1(i,id)}
function ayarCiz(){const A=[['sk k-ses','Ses',['Açık','Kapalı'],sesli?0:1,i=>{sesli=!i;if(sesli)sesAc()}],['sk k-titre','Titreşim',['Açık','Kapalı'],titresim?0:1,i=>{titresim=!i;titre(40)}],['sm s-bot','Botlar',['Kolay','Orta','Zor'],bot,i=>{bot=i}],['sm s-kupa','Turnuva',['3 oyun','5 oyun','10 oyun'],[3,5,10].indexOf(uzun),i=>{uzun=[3,5,10][i]}]],K=$('ayarlar');K.innerHTML='';
 A.forEach(a=>{const r=UI.el('div','asat','<i class="'+a[0]+'"></i><span>'+a[1]+'</span>'),g=UI.el('div','asec');a[2].forEach((t,i)=>{const b=UI.el('button','lv '+(i==a[3]?'l-sari':'l-koyu'),'<b>'+t+'</b>');b.setAttribute('aria-pressed',i==a[3]);b.onclick=()=>{a[4](i);kaydet();gum(.6,1.7);ayarCiz();UI.lobi()};g.appendChild(b)});r.appendChild(g);K.appendChild(r)})}
function acEkran(e){if(e=='ayar'){ayarCiz();$('e-ayar').classList.add('ac');return}if(e=='lobi')return lobi();if(evre=='sonuc'||evre=='bitis')lobi();evre=e;etiket()}
[].forEach.call(document.querySelectorAll('[data-kapat]'),b=>b.addEventListener('click',()=>$('e-ayar').classList.remove('ac')));
function dur(){if(evre!='oyun'||durak)return;durak=now();for(const z of KOL)kolBirak(z,1);$('e-dur').classList.add('ac')}
function surdur(){if(!durak)return;const f=now()-durak;durak=0;t0+=f;say+=f;for(const o of O){o.bs+=f;o.son+=f}$('e-dur').classList.remove('ac')}
$('durB').onclick=dur;$('durD').onclick=surdur;$('durY').onclick=()=>{const k=kural;durak=0;$('e-dur').classList.remove('ac');evre='bos';oyna(sonOyun,k)};$('durA').onclick=()=>{durak=0;$('e-dur').classList.remove('ac');lobi()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&evre=='oyun')dur()});
var VC=canliKur({cv:$('vc'),O,KADRO,RENK:TIP.map(t=>t.r),KOYU:TIP.map(t=>t.k),RM,hareket,kareNo,girdi:()=>$('e-lobi').classList.add('girdi'),topOyna(o,z,cz,tp){const q=peleMac(z),k=o.c.o||1,p=96*(q.o||1),e=q.ez*.1,T=()=>{if(q.top){const a=((q.rt*180/Math.PI/18|0)%4+4)%4;tp('top'+a,q.top[0]*k,q.top[1]*k)}};if(q.on)T();cz(q.n,(q.x-p*Math.sin(q.don))*k,(-(q.d||0)+q.hop+p-p*Math.cos(q.don))*k,(1+e)*(q.sx||1),1-e,q.don);if(!q.on)T()}});
CN=canlilik({O,elips,elipsG,elipsD,cizgi,halka,golge:golgeM,rnd,saat:()=>saat,kutu,tuval,resimCiz,uc,ton,hisir,at,titre,sars:v=>AR.sars(v)});
muzik(()=>({ac,cikis:gr,acik:sesli,hiz:doruk&&evre=='oyun'?152:!pod&&(evre=='geri'||evre=='oyun')?128:108}));
UI=arayuz({$,O,KADRO,VC,LISTE,KURAL,tek:!!window.__tek,kalite:()=>kalite,kupa:()=>kupa,uzunluk:()=>uzun,uzunlukSec:n=>{uzun=n;kaydet()},bot:()=>bot,botSec:n=>{bot=n;kaydet()},ses:v=>{sesAc();gum(.6,v?1.7:1.1)},kaydet,degistir,basla:()=>{tekil=false;turnuva()},oyna:id=>{tur=null;tekil=true;oyna(id)},devam,ac:acEkran,lobi});
btn.forEach((b,i)=>b.addEventListener('click',e=>{if(e.detail==0)(kolAcik(O[i%4])?hamle:bas)(i%4)}));

/* ---------- ses ---------- */
let ac,gr,cok;
function sesAc(){if(!sesli)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();gr=ac.createGain();gr.gain.value=.42;const k=ac.createDynamicsCompressor();gr.connect(k);k.connect(ac.destination);cok=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=cok.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2)}ac.resume()}catch(e){ac=null}}
function ton(f,f2,q,v,tip,ge){if(!ac||!sesli)return;const t=ac.currentTime+(ge||0),o=ac.createOscillator(),a=ac.createGain();o.type=tip||'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+q);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+q);o.connect(a);a.connect(gr);o.start(t);o.stop(t+q)}
function hisir(q,v,f){if(!ac||!sesli)return;const b=ac.createBufferSource(),a=ac.createGain(),z=ac.createBiquadFilter();z.type='lowpass';z.frequency.value=f;b.buffer=cok;a.gain.value=v;b.connect(z);z.connect(a);a.connect(gr);b.start(0,0,q)}
const gum=(v,h)=>{ton(160*h*rnd(.92,1.08),50,.11,.95*v,'triangle');if(v>.5)hisir(.05,.4,1000)},bip=f=>ton(f,f,.14,.22,'square'),
SES={cizir:()=>{hisir(.7,.22,5200);setTimeout(()=>hisir(.6,.2,4600),1200)},kitir:()=>[.95,1.25,1.7,2.2,2.6].forEach((g0,i)=>{ton(1500-i*90,420,.05,.12,'square',g0);ton(620,180,.07,.16,'triangle',g0+.03)}),hav:()=>[0,.24,.62,.86].forEach((g0,i)=>{ton(i%2?300:330,120,.13,.5,'sawtooth',g0);ton(900,300,.05,.12,'square',g0)}),sessizulu:()=>{ton(230,400,.6,.13,'triangle');ton(400,420,.8,.13,'triangle',.5);ton(420,210,1.1,.11,'triangle',1.25)},ah:()=>ton(420,190,.7,.13,'triangle'),burun:()=>{hisir(.3,.5,900);ton(180,240,.3,.14,'sawtooth')},tok:()=>{ton(1100,1060,.5,.14,'triangle');ton(1650,1600,.3,.07,'sine')},tel:()=>{ton(880,240,.35,.2,'sawtooth')},bitti:()=>[523,494,440,330].forEach((f,i)=>ton(f,f*.98,.16,.11,'square',i*.17)),motor:()=>[0,.3,.6,.9].forEach((g0,i)=>ton(90-i*8,60,.2,.3,'sawtooth',g0)),pil:()=>[660,520,400].forEach((f,i)=>ton(f,f*.7,.2,.11,'square',i*.24)),yut:()=>[0,.25,.5].forEach(g0=>ton(220,420,.12,.3,'sine',g0)),ulu:()=>{[[0,1],[1.5,1.12]].forEach(([g0,k])=>{ton(270*k,560*k,.4,.3,'triangle',g0);ton(560*k,610*k,.7,.34,'triangle',g0+.34);ton(600*k,330*k,.55,.3,'triangle',g0+.95)})},esne:()=>{ton(330,520,.4,.2);ton(520,150,1.1,.24,'triangle',.35);[2.2,3.6].forEach(g0=>ton(90,60,.7,.3,'sawtooth',g0))},horoz:()=>[[620,700,.16,0],[720,800,.16,.2],[830,1080,.3,.4],[1060,640,.7,.7]].forEach(q=>ton(q[0],q[1],q[2],.2,'sawtooth',q[3])),kukre:()=>{ton(150,58,.9,.5,'sawtooth');hisir(.5,.7,700)},
zil:()=>{for(let i=0;i<7;i++){ton(1560,1540,.22,.13,'triangle',i*.15);ton(2340,2300,.14,.07,'sine',i*.15+.02)}},duduk:()=>[0,.22,.44].forEach((g0,i)=>ton(2150,2250,i>1?.4:.14,.13,'square',g0)),kalp:()=>[0,.2,.8,1].forEach(g0=>ton(84,48,.16,.7,'sine',g0)),tahta:()=>{ton(240,70,.12,.7,'square',.75);hisir(.2,.5,1800)},korna:()=>[0,.26].forEach(g0=>{ton(392,392,.18,.17,'square',g0);ton(494,494,.18,.14,'square',g0)}),foto:()=>{hisir(.05,.9,6000);ton(1500,2600,.09,.12,'square',.07)},
ritim:()=>{for(let i=0;i<8;i++){ton(i%2?210:115,45,.13,.6,'triangle',i*.22);if(i%2)ton(5200,3800,.04,.07,'square',i*.22)}},gitar:()=>[[0,110],[.2,131],[.4,147],[.75,110],[.95,131],[1.15,156],[1.3,147]].forEach(q=>{ton(q[1],q[1],.26,.18,'sawtooth',q[0]);ton(q[1]*1.5,q[1]*1.5,.26,.13,'sawtooth',q[0])}),sihir:()=>[784,988,1175,1568,1976].forEach((f,i)=>ton(f,f*1.02,.3,.11,'triangle',i*.08)),pat:()=>{ton(420,90,.09,.6,'square',.95)},alev:()=>{hisir(.5,.8,1300);ton(120,60,.5,.25,'sawtooth')},
buz:()=>[2100,2600,1900,2900].forEach((f,i)=>ton(f,f*.97,.09,.12,'triangle',i*.12)),pit:()=>{for(let i=0;i<6;i++)ton(900+i*40,300,.05,.18,'triangle',i*.14)},cay:()=>[0,.16,.32,.48,.64].forEach((g0,i)=>ton(i%2?2300:2050,2000,.12,.12,'triangle',g0)),robot:()=>[330,440,262,523,392,659].forEach((f,i)=>ton(f,f,.1,.12,'square',i*.15)),ufo:()=>{for(let i=0;i<5;i++)ton(i%2?880:520,i%2?520:880,.24,.12,'sine',i*.24)},oyun:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>ton(f,f,.09,.12,'square',i*.09)),top:()=>[660,880].forEach((f,i)=>{ton(f,f*.6,.09,.35,'triangle',i*.16)})},
sesCal=a=>{if(SES[a])SES[a]()},kir=()=>{hisir(.5,1.2,3500);ton(110,30,.45,1,'triangle');[523,659,784,1047,1319].forEach((f,i)=>ton(f,f,.24,.15,'square',1.05+i*.1))};

/* ---------- döngü ve kendini ayarlama ---------- */
let son=0,ort=16,sy=0,uyku=0;
function dongu(n){requestAnimationFrame(dongu);const d=n-son;son=n;if(d<=0)return;if(!durak&&(evre=='lobi'||evre=='kadro'||evre=='sonuc'))VC.adim(Math.min(.05,d/1000));if(durak||UI&&(evre=='lobi'||evre=='secim'||evre=='kadro'||evre=='kural'||evre=='sonuc'))return;const dt=Math.min(.05,d/1000);adim(n,dt);
 if((evre=='lobi'||evre=='kadro'||evre=='secim')&&kal<.7&&(uyku^=1)){return}ciz();
 if(!TEST&&d<250){ort+=(d-ort)*.05;if(++sy>80){sy=0;if(ort>20.5&&kal>.5){kal=kal>.8?.75:.5;coz();ort=16;if(kal==.5&&set==HD)yukle('sd',()=>{tusCiz();coz()})}}}}
addEventListener('resize',()=>{boyut();for(const z of KOL)if(z.pid==null)kolYer(z)});
podHaz();window.__ok=1;if(TEST)window.__t={KOL,kolAcik,acEkran,basla:()=>oyna('kapi'),LISTE,AR,oyna,lobi,turnuva,devam,kuralSec,podyum,modBitti,kural:k=>{if(k!==undefined)kural=k;return kural},tur:()=>tur,mod:()=>M,sirali:()=>sirali,insanla(a){O.forEach((o,i)=>o.insan=!!a[i])},botSec(b){bot=b},bul:()=>bul,sevin,kutla,fps:()=>1000/ort,yukle,dur,surdur,goster,O,P,adim,ciz,vur,evre:()=>evre,kal:()=>kal,git(ms,f){let t=this.T||now();const e=t+ms;while(t<e){t+=16.7;f&&f(t);adim(t,.0167)}this.T=t;ciz()},don(){dongu=()=>{};requestAnimationFrame=()=>0}};
boyut();sifirla();
let fy=0;if(document.fonts&&document.fonts.load)document.fonts.load('40px Baslik','AŞ').then(()=>{fy=1});
resim('yuzler.webp',m=>{yz=m;yukle(location.hash.indexOf('sd')>0||zayif()?'sd':'hd',()=>{hazir=true;tusCiz();coz();lobi();const y=$('yukle');y.parentNode.removeChild(y);requestAnimationFrame(dongu)})});
