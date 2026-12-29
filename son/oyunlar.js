// Mini oyunlar. Her biri: kur(), adim(dt,oyunda), ciz(), bas(o), birak(o), dur(o) (köşedeki yazı), hedef/vurul (elenenin tüf tüfü).
// Dünya 1600x740; oyuncu 0 sol üst, 1 sol alt, 2 sağ alt, 3 sağ üst.
export default function(A){
const {O,kr,es,at,rnd,kis,L,ton,hisir,gum,ses,elips,cizgi,yazi,hap,golge,halka,toz,parla,bitti,ele,say,saat,bot,sars}=A,PI=Math.PI,sol=o=>o.i<2,yon=o=>o.i<2?1:-1,ust=o=>o.i==0||o.i==3;
const canli=()=>O.filter(o=>!o.el),z3=(a,b,c)=>[a,b,c][bot()],kos=(h)=>'r'+((saat()*(h||13)|0)%6),dur=o=>'n'+((saat()*2.2+o.i*.7|0)%2),uz=(a,b)=>Math.sqrt(a*a+b*b);
const can=o=>'●●●●●'.slice(0,Math.max(0,o.can))+'○○○○○'.slice(0,Math.max(0,o.canM-o.can));
const sirala=f=>O.slice().sort((a,b)=>f(b)-f(a));
// son kalan kazanır: elenme sırasına göre dizer
function sonKalan(){const c=canli();if(c.length<=1)bitti(O.slice().sort((a,b)=>(b.el||1e9)-(a.el||1e9)))}
const vurusS=()=>{ton(210,80,.12,.7,'triangle');hisir(.06,.5,1400)},dusS=()=>ton(620,90,.5,.25,'triangle'),puanS=()=>{ton(784,784,.08,.2,'triangle');ton(1175,1175,.14,.2,'triangle',.08)},hataS=()=>ton(180,120,.28,.22,'sawtooth');

/* ================= DÖRT KALE ================= */
const kale=(()=>{let T,t,top=[],cift=0;const X=o=>sol(o)?348:1252,ALT=o=>ust(o)?104:424,UST=o=>ust(o)?336:656,en=()=>Math.max(40,62-t*.5);
 const at1=()=>{const a=rnd(-.5,.5)+(Math.random()<.5?PI:0),v=430+t*5;top.push({x:800,y:366,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:0,b:.7})};
 return{id:'kale',ad:'Dört Kale',nasil:'Dokun, kalecin yön değiştirsin. Üç gol yiyen elenir.',tip:'Yön değiştir',bg:'kale',top:true,
 kur(){t=0;cift=0;top=[];O.forEach(o=>{o.can=o.canM=3;o.gy=(ALT(o)+UST(o))/2;o.yn=Math.random()<.5?1:-1;o.sr=0;o.vz=0;o.bz=0})},
 adim(dt,oy){if(!oy)return;t+=dt;if(!top.length||(top.length<2&&t>4)||(top.length<3&&t>12))at1();if(t>32&&!cift){cift=1;A.uc('GOLLER ÇİFT!',800,200,'#FFC04A','#141B2D');ses('duduk')}
  for(const o of O){if(o.el)continue;o.sr=Math.max(0,o.sr-dt);o.vz=Math.max(0,o.vz-dt*4);
   if(!o.insan){o.bz-=dt;if(o.bz<=0){o.bz=z3(.26,.15,.08)*rnd(.7,1.4);let h=null,m=1e9;for(const b of top)if((b.vx<0)==sol(o)){const s=(X(o)-b.x)/b.vx;let y=b.y+b.vy*s;if(y<64)y=128-y;if(y>668)y=1336-y;if(y>ALT(o)-50&&y<UST(o)+40&&s<m){m=s;h=y}}
     if(h==null)h=(ALT(o)+UST(o))/2;h=kis(h+rnd(-1,1)*z3(46,24,10),ALT(o),UST(o));if(Math.abs(h-o.gy)>22&&(h>o.gy)!=(o.yn>0))o.yn*=-1}}
   if(!o.sr){o.gy+=o.yn*345*dt;if(o.gy<ALT(o)){o.gy=ALT(o);o.yn=1}if(o.gy>UST(o)){o.gy=UST(o);o.yn=-1}}}
  for(const b of top){if(b.d>0){b.d-=dt;if(b.d<=0){b.x=800;b.y=366;b.b=.7}continue}
   if(b.b>0){b.b-=dt;if(b.b<=0){const a=rnd(-.55,.55)+(Math.random()<.5?PI:0),v=430+t*6;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;ton(500,760,.1,.2,'triangle')}continue}
   const n=Math.ceil(dt*uz(b.vx,b.vy)/14);for(let k=0;k<n&&!(b.d>0);k++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;
    if(b.y<72&&b.vy<0||b.y>662&&b.vy>0){b.vy*=-1;ton(330,240,.06,.25,'triangle')}
    for(const o of O)if(!o.el&&(b.vx<0)==sol(o)&&Math.abs(b.x-X(o))<30&&Math.abs(b.y-o.gy+8)<en()){const v=Math.min(1250,uz(b.vx,b.vy)*1.075),a=kis((b.y-o.gy+8)/62,-1,1)*.95;b.vx=Math.cos(a)*v*(sol(o)?1:-1);b.vy=Math.sin(a)*v+o.yn*50;o.vz=1;o.vy0=1;parla(b.x,b.y,.5);ton(260,170,.09,.6,'triangle');hisir(.04,.3,2200)}
    const s=b.x<306?1:b.x>1294?-1:0;if(s&&b.vx*s<0){const o=O.filter(o=>(sol(o)?1:-1)==s&&(b.y<366)==ust(o))[0];
     if(o.el||b.y>338&&b.y<394){b.vx*=-1;ton(200,140,.08,.4,'triangle')}
     else{o.can=Math.max(0,o.can-(cift?2:1));o.sr=.6;b.d=.75;b.x-=s*46;sars(12);hisir(.3,.8,2600);ses('duduk');for(let i=0;i<16;i++)at('k',[o.t.r,'#fff'][i%2],b.x,b.y,rnd(-60,260)*s,rnd(-300,120),rnd(.6,1.2),rnd(.8,1.3),rnd(-8,8),500);A.tazele();if(o.can<=0)ele(o)}}}
   if(Math.abs(b.vx)<220)b.vx=b.vx<0?-220:220}
  sonKalan()},
 ciz(){for(const o of O)if(o.el){const x=sol(o)?296:1304,y=ust(o)?74:392;for(let i=0;i<5;i++)hap(x-16,y+4+i*53,32,46,'#8A5A34');hap(x-9,y+10,8,240,'#B98250')}
  const L0=O.filter(o=>!o.el).map(o=>({y:o.gy,o})).concat(top.map(b=>({y:b.y+8,b})));L0.sort((a,b)=>a.y-b.y);
  for(const o of O)if(!o.el){golge(X(o),o.gy+2,.42);halka(X(o),o.gy,30,en()-2,o.t.r,7)}
  for(const q of L0){if(q.b){const b=q.b;golge(b.x,b.y+17,.2);const k=b.b>0?1+Math.abs(Math.sin(b.b*9))*.15:1;if(cift)halka(b.x,b.y-4,30,30,'#FFC04A',7);es('top'+(((b.x+b.y)/16|0)%4+4)%4,b.x,b.y-4,.56*k)}
   else{const o=q.o;kr(o,o.sr?'d'+((saat()*7|0)%2):A.oyunda()?kos(12):dur(o),X(o)-yon(o)*8+o.vz*14*yon(o),o.gy+4,.52,yon(o),o.vz*.12*yon(o))}}},
 bas(o){if(o.sr)return;o.yn*=-1;ton(o.yn>0?420:520,470,.05,.16,'triangle')},dur:can,hedef:o=>[X(o),o.gy-50],vurul(o){o.sr=.8}}})();

/* ================= MİNDER ================= */
const minder=(()=>{let t,Y;const CX=800,CY=404,B=.6,ek=o=>[CX+o.x,CY+o.y*B];
 return{id:'minder',ad:'Minder',nasil:'Dokun, okun yönüne atıl. Rakibini minderden düşür.',tip:'Zamanla',bg:'minder',
 kur(){t=0;Y=440;O.forEach((o,i)=>{const a=[-2.45,2.45,.7,-.7][i];o.x=Math.cos(a)*250;o.y=Math.sin(a)*250;o.vx=o.vy=0;o.ac=a+PI+rnd(-1,1);o.hz=rnd(3.1,3.9);o.dn=Math.random()<.5?1:-1;o.bk=0;o.du=0;o.sr=0;o.bz=rnd(.4,1);o.can=1;o.yn=yon(o)})},
 adim(dt,oy){for(const o of O)if(o.du){o.du+=dt}
  if(!oy){for(const o of O)o.ac+=o.dn*2*A.dg();return}t+=dt;Y=Math.max(185,440-t*7);
  for(const o of O){if(o.el)continue;o.ac+=o.dn*o.hz*dt;o.bk=Math.max(0,o.bk-dt);o.sr=Math.max(0,o.sr-dt);const f=Math.exp(-dt*2.5);o.vx*=f;o.vy*=f;o.x+=o.vx*dt;o.y+=o.vy*dt;if(Math.abs(o.vx)>40&&!o.sr)o.yn=o.vx>0?1:-1;
   if(!o.insan){o.bz-=dt;if(o.bz<=0&&!o.bk){const r=uz(o.x,o.y);let hx=-o.x,hy=-o.y,ok=.45;if(r<Y*.72){let m=1e9;for(const q of O)if(q!=o&&!q.el){const d=uz(q.x-o.x,q.y-o.y)-uz(q.x,q.y)*.4;if(d<m){m=d;hx=q.x-o.x;hy=q.y-o.y}}ok=z3(.42,.26,.16)}const f=Math.atan2(hy,hx)-o.ac,d=Math.abs(Math.atan2(Math.sin(f),Math.cos(f)));if(d<ok){this.bas(o);o.bz=z3(.9,.5,.25)*rnd(.6,1.4)}}}}
  const C=canli();for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j],dx=b.x-a.x,dy=b.y-a.y,d=uz(dx,dy)||1;if(d<104){const nx=dx/d,ny=dy/d,p=(104-d)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v>0){const k=v*1.12;a.vx-=nx*k;a.vy-=ny*k;b.vx+=nx*k;b.vy+=ny*k;if(v>160){(uz(a.vx,a.vy)>uz(b.vx,b.vy)?a:b).sr=.45;vurusS();sars(Math.min(12,v/60));parla(CX+(a.x+b.x)/2,CY+(a.y+b.y)/2*B-60,.7)}}}}
  C.sort((a,b)=>uz(b.x,b.y)-uz(a.x,a.y));for(const o of C)if(uz(o.x,o.y)>Y+14&&canli().length>1){o.du=.001;o.dx=CX+o.x;o.dy=CY+o.y*B;dusS();ele(o)}
  sonKalan()},
 ciz(){for(const o of O)if(o.du&&o.du<.8&&o.dy<CY){A.ham(o,'d1',o.dx+o.vx*o.du*.5,o.dy+o.du*o.du*760,.56*(1-o.du*.5),o.yn,o.du*4*o.yn)}
  elips(CX,CY+20,Y+16,(Y+16)*B,'#14284A');elips(CX,CY,Y+16,(Y+16)*B,'#1F4F91');elips(CX,CY,Y-2,(Y-2)*B,'#F3F6FB');elips(CX,CY,Y-12,(Y-12)*B,'#2F74C4');elips(CX,CY,Y*.5,Y*.5*B,'#F3F6FB');elips(CX,CY,Y*.5-8,(Y*.5-8)*B,'#F5A524');
  for(const o of canli()){const[x,y]=ek(o);golge(x,y,.44);halka(x,y,50,31,o.t.r,7);if(!o.bk&&!o.sr)A.ok(x,y,o.ac,B,62,o.t.r)}
  for(const o of canli().sort((a,b)=>a.y-b.y)){const[x,y]=ek(o),h=uz(o.vx,o.vy);kr(o,o.sr?'d1':h>90?kos(16):dur(o),x,y,.56,o.yn,o.sr?0:h/3600*o.yn)}
  for(const o of O)if(o.du&&o.du<.8&&o.dy>=CY)A.ham(o,'d1',o.dx+o.vx*o.du*.5,o.dy+o.du*o.du*760,.56*(1-o.du*.5),o.yn,o.du*4*o.yn)},
 bas(o){if(o.bk)return;o.bk=.55;o.vx+=Math.cos(o.ac)*700;o.vy+=Math.sin(o.ac)*700;o.dn*=-1;const[x,y]=ek(o);toz(x,y);ton(300,620,.12,.25,'triangle')},dur:()=>'',hedef:o=>{const[x,y]=ek(o);return[x,y-60]},vurul(o,k){o.vx+=k*230;o.sr=.35}}})();

/* ================= MÜDÜR GELİYOR ================= */
const mudur=(()=>{let d,s,bak,tur;const SI=[0,2,3,1],Y=o=>356+82*SI[o.i]+68,X0=292,X1=1236;
 return{id:'mudur',ad:'Müdür Geliyor',nasil:'Basılı tut, yürü. Müdür dönünce parmağını çek.',tip:'Basılı tut',bg:'mudur',tut:true,ek:['mudur'],
 kur(){d='arka';s=rnd(1.6,2.6);tur=0;bak=0;O.forEach(o=>{o.x=X0;o.v=0;o.bt=0;o.bz=0;o.kac=0;o.sr=0})},
 adim(dt,oy){if(!oy)return;s-=dt;bak+=dt;
  if(s<=0){if(d=='uyari'&&tur>1&&Math.random()<.28){d='arka';s=rnd(.5,1.4);A.uc('Şaka!',1405,150,'#fff','#141B2D')}else if(d=='arka'){d='uyari';s=Math.max(.34,.62-tur*.03);ton(700,980,.12,.25,'square')}else if(d=='uyari'){d='bak';s=rnd(.9,1.8);bak=0;tur++;ton(240,160,.3,.35,'sawtooth')}else{d='arka';s=rnd(.9,2.9)}}
  for(const o of O){o.sr=Math.max(0,o.sr-dt);
   if(!o.insan){if(d=='uyari'){if(o.bz==0)o.bz=rnd(.1,z3(.95,.66,.5));o.bz-=dt;if(o.bz<0)o.bt=0}else if(d=='arka'){if(o.bz<=0)o.bz=rnd(.15,.6);if(!o.bt){o.bz-=dt;if(o.bz<=.05){o.bt=1;o.bz=0}}}else{if(o.bt){o.bz-=dt;if(o.bz<0||bak>.4)o.bt=0}o.bz=o.bt?o.bz:0}}
   if(o.kac>0){const h=Math.min(o.kac,dt*900);o.kac-=h;o.x=Math.max(X0,o.x-h);o.v=0;continue}
   o.v=L(o.v,o.bt&&!o.sr?158:0,1-Math.exp(-dt*(o.bt?7:17)));if(o.v<8)o.v=0;o.x+=o.v*dt;
   if(d=='bak'&&bak>.16&&o.v>38){o.kac=360;o.sr=1;hataS();sars(6);at('y','yildiz',o.x,Y(o)-120,0,0,.3,.8,0,0);A.titre(60)}
   if(o.x>=X1){o.x=X1;return bitti(sirala(q=>q.x))}}},
 ciz(){const q=A.ek.mudur;golge(1415,352,.8);if(q){const b=d=='bak';if(b){g3(1415,-1);A.ham(q,'t0',1405,352,.86,-1,0)}else{A.ham(q,d=='uyari'?'n1':'n0',1405,352,.86,1,d=='uyari'?Math.sin(saat()*40)*.015:0);es('gazete',1452,252,.85,.06)}}
  es(d=='arka'?'lambaY':'lambaK',1252,84,1.2);if(d=='uyari')yazi('!',1405,90,110,'#F0504A','#fff');
  for(const o of O.slice().sort((a,b)=>Y(a)-Y(b))){const y=Y(o);golge(o.x,y,.4);halka(o.x,y,42,13,o.t.r,6);const f=o.kac>0?kos(22):o.v>20?kos(11):o.sr?'d'+((saat()*7|0)%2):dur(o);kr(o,f,o.x,y,.5,o.kac>0?-1:1,o.kac>0?-.12:0)}},
 bas(o){o.bt=1},birak(o){o.bt=0},dur:o=>'%'+Math.round((o.x-X0)/(X1-X0)*100)}
 function g3(x,k){A.huzme(x+k*30,190)}})();

/* ================= DEV İP ================= */
const ip=(()=>{let f,w,tn,yv;const X=o=>[520,707,1080,893][o.i],Y=632,PX=[330,1270];
 return{id:'ip',ad:'Dev İp',nasil:'İp gelince dokun, zıpla. İki kez takılan elenir.',tip:'Zamanla',bg:'ip',
 kur(){f=PI*.9;w=3.1;tn=0;yv=1;O.forEach(o=>{o.can=o.canM=2;o.h=o.vh=0;o.sr=0;o.bz=null})},
 adim(dt,oy){for(const o of O)if(o.h>0||o.vh>0){o.vh-=2050*dt;o.h+=o.vh*dt;if(o.h<=0){o.h=o.vh=0;toz(X(o),Y)}}
  if(!oy){f+=A.dg()*1.2*(Math.cos(f)>.55?0:1);return}
  const f0=f;f+=w*dt;for(const o of O)o.sr=Math.max(0,o.sr-dt);
  let k=Math.ceil(f0/(2*PI)-.0001)*2*PI;if(k<=f0)k+=2*PI;const kal=(k-f)/w;
  for(const o of canli())if(!o.insan){if(o.bz==null||o.bk!=k){o.bk=k;o.bz=.27+rnd(-1,1)*z3(.17,.115,.08)*(1+w*.06+tn*.012);if(Math.random()<z3(.05,.02,.008)*w/3)o.bz=-1}if(kal<=o.bz&&!o.h&&!o.sr){this.bas(o);o.bz=-1}}
  if(f>=k){tn++;hisir(.12,.35,900);ton(130,70,.1,.35,'triangle');w=Math.min(8.2,w+.3);if(tn>4&&Math.random()<.34){const y=Math.random()<.5;w=Math.max(3.1,w*(y?rnd(.62,.74):rnd(1.2,1.34)));A.uc(y?'YAVAŞ...':'HIZLI!',800,290,y?'#5CC8F5':'#F0605A','#141B2D')}let vur=[];for(const o of canli())if(o.h<13&&!o.sr)vur.push(o);
   if(vur.length==canli().length&&vur.every(o=>o.can==1)&&vur.length>1){vur=vur.sort((a,b)=>b.h-a.h||Math.random()-.5).slice(1)}
   for(const o of vur){o.can--;o.sr=.95;o.vh=260;sars(8);vurusS();parla(X(o),Y-20,.7);A.tazele();if(o.can<=0)ele(o)}}
  sonKalan()},
 ciz(){const on=Math.sin(f)<0,ip=()=>{const c=Math.cos(f),s=Math.sin(f);A.ip(PX[0],452,PX[1],452,c*196+Math.abs(s)*14,-s*26,'#F5A524','#8F4A0E',10)};es('direk',PX[0],648,1);es('direk',PX[1],648,1);
  if(!on)ip();for(const o of O)if(!o.el){golge(X(o),Y+2,.5*(1-Math.min(.5,o.h/260)));halka(X(o),Y,54,14,o.t.r,6);kr(o,o.sr?'d'+((saat()*7|0)%2):o.h>4?(o.vh>0?'j0':'j1'):dur(o),X(o),Y-o.h,.64,X(o)<800?1:-1,0,o.h?1:1+Math.sin(saat()*5+o.i)*.01,o.h>4?1.03:1)}if(on)ip();if(tn)yazi(tn+'',800,170,96,'#fff','#141B2D')},
 bas(o){if(o.h>0||o.sr>.4)return;o.vh=640;o.h=.1;ton(340,680,.13,.2,'triangle')},dur:can,hedef:o=>[X(o),Y-70-o.h],vurul(o){if(o.h<=0){o.vh=430;o.h=.1}}}})();

/* ================= SİMİT KAP ================= */
const simit=(()=>{let e,s,n,sn;const P=[[486,420],[424,650],[1176,650],[1114,420]],SAH=['lastik','donut','saatk','corap','yumurta','donut','lastik'];
 return{id:'simit',ad:'Simit Kap',nasil:'Yalnız simit düşünce dokun. Beş simidi kapan kazanır.',tip:'Hızlı ol',bg:'simit',
 kur(){e=null;s=1;n=0;sn=0;O.forEach(o=>{o.pu=0;o.sr=0;o.uz=0;o.bz=9})},
 adim(dt,oy){for(const o of O){o.uz=Math.max(0,o.uz-dt*3.2);o.sr=Math.max(0,o.sr-dt)}if(!oy)return;
  if(e){e.t+=dt;if(e.al){if(e.t>e.al.t+.34){e=null;s=rnd(.2,.7)}}else{for(const o of O)if(!o.insan&&!o.sr&&e.t>o.bz){o.bz=9;this.bas(o);if(!e||e.al)break}if(e&&!e.al&&e.t>e.s){e=null;s=rnd(.18,.6)}}}
  else{s-=dt;if(s<=0){n++;const sm=sn>=2||Math.random()<.46;sn=sm?0:sn+1;const al=sm&&n>2&&Math.random()<.22;e={n:sm?'simit':SAH[Math.random()*SAH.length|0],t:0,s:Math.max(.66,1.1-n*.03),sm,alt:al};if(al)ton(880,1760,.25,.25,'square');ton(480,360,.07,.3,'triangle');for(const o of O)o.bz=sm?z3(.66,.5,.37)*rnd(.78,1.3)+.1:Math.random()<z3(.13,.075,.035)?rnd(.35,.6):9}}},
 ciz(){const D=o=>{const p=P[o.i],u=Math.sin(o.uz*PI)*92,x=p[0]+u*yon(o),y=p[1];golge(x,y,.5);halka(x,y,54,15,o.t.r,6);kr(o,o.sr?'d'+((saat()*7|0)%2):o.uz?'o1':dur(o),x,y,.64,yon(o),0)};D(O[0]);D(O[3]);
  if(e){if(!e.al){const u=Math.min(1,e.t/.16),y=L(120,452,u*u),b=e.t<.3&&u==1?Math.sin((e.t-.16)/.14*PI)*.14:0;A.elipsG(800,468,70*u,20*u,.35*u);if(e.alt){halka(800,y-14,96+Math.sin(saat()*12)*10,62,'#FFC04A',10);yazi('ALTIN  +2',800,y-130,44,'#FFC04A','#141B2D')}es(e.n,800,y-14,1.02*(1+b)*(e.alt?1.25:1))}else{const u=kis((e.t-e.al.t)/.3,0,1),p=P[e.al.o.i];es(e.n,L(800,p[0]+20*yon(e.al.o),u),L(438,p[1]-110,u)-70*Math.sin(u*PI),1.02*(1-u*.55),u*6*yon(e.al.o),e.sm?1:1-u*.8)}}
  D(O[1]);D(O[2])},
 bas(o){if(o.sr||e&&e.al)return;o.uz=1;if(!e||e.t<.08){o.sr=.55;hataS();return}e.al={o,t:e.t};if(e.sm){o.pu+=e.alt?2:1;puanS();parla(800,440,.8);A.titre(20);A.tazele();A.uc(e.alt?'+2':'+1',P[o.i][0],P[o.i][1]-170,'#fff',o.t.r);if(o.pu>=5)bitti(sirala(q=>q.pu))}else{o.pu=Math.max(0,o.pu-1);o.sr=1.1;hataS();sars(5);A.tazele();A.uc('−1',P[o.i][0],P[o.i][1]-170,'#fff','#8E1B2B')}},dur:o=>o.pu+' / 5'}})();

/* ================= BALON ================= */
const balon=(()=>{let t,d,tur;const X=i=>[410,685,1235,960][i],R0=34,H=Y=>588;
 const yeni=()=>{t=0;d='sis';O.forEach(o=>{o.r=R0;o.sn=rnd(74,136);o.kl=0;o.pt=0;o.bt=0;o.kz=0;o.uc=0;o.bz=o.sn*rnd(z3(.5,.62,.74),z3(1.12,1.07,1.02));o.bg=rnd(.1,.5)})};
 return{id:'balon',ad:'Balon Şişir',nasil:'Basılı tut, balonu şişir. Patlamadan bırak, en büyüğü yap.',tip:'Basılı tut',bg:'balon',tut:true,
 kur(){tur=1;O.forEach(o=>o.pu=0);yeni()},
 adim(dt,oy){for(const o of O){if(o.pt)o.pt+=dt}if(!oy)return;t+=dt;
  if(d=='sis'){for(const o of O){if(o.kl||o.pt)continue;if(!o.insan){if(t>o.bg)o.bt=1;if(o.r>=o.bz)o.bt=0}if(o.bt){o.kz=1;o.r+=29*dt;o.ss=(o.ss||0)+dt;if(o.ss>.2){o.ss=0;ton(200+o.r*3,240+o.r*3.4,.09,.1,'triangle')}if(o.r>=o.sn){o.pt=.001;o.r0=o.r;hisir(.25,1,4200);ton(900,90,.16,.5,'square');sars(10);A.titre(40);for(let i=0;i<14;i++)at('k',o.t.r,X(o.i)+rnd(-40,40),500-o.r+rnd(-40,40),rnd(-320,320),rnd(-320,160),rnd(.5,1),rnd(.8,1.5),rnd(-9,9),600);A.tazele()}}else if(o.kz){o.kl=1;ton(520,700,.09,.2,'triangle');A.tazele()}}
   if(O.every(o=>o.kl||o.pt)||t>6.4){d='say';t=0;const S=O.filter(o=>!o.pt).sort((a,b)=>b.r-a.r);S.forEach((o,i)=>{const p=o.kl||o.kz?3-i:0;if(p>0){o.pu+=p;A.uc('+'+p,X(o.i),330-o.r*.9,'#fff',o.t.r)}});if(S.length)puanS();A.tazele()}}
  else if(t>1.9){if(tur==3){return bitti(sirala(o=>o.pu*1000+(o.pt?0:o.r)))}tur++;yeni();A.tazele();ton(660,660,.1,.2,'square')}},
 ciz(){for(const o of O){const x=X(o.i),Y=690;golge(x-74,Y,.5);halka(x-74,Y,52,14,o.t.r,6);es('pompa',x+22,Y-2,1.05);const p=o.bt&&d=='sis'&&!o.kl&&!o.pt?Math.abs(Math.sin(saat()*13)):0;es('kol',x+22,Y-80-26*p,1.05);
   if(!o.pt){const z=o.r/o.sn,w=o.bt&&z>.72?Math.sin(saat()*60)*(z-.72)*11:0,k=o.r/98,u=o.kl?Math.sin(saat()*2.2+o.i)*4:0;cizgi(x+22,Y-112,x+22+u,590,'#DCE5EE',5);es('balon'+o.i,x+22+w+u,592-124*k,k*(1+p*.012))}
   kr(o,o.pt?'d'+((saat()*7|0)%2):p>.5?'o1':o.bt?'o0':dur(o),x-74,Y,.62,1)}yazi(tur+'. tur / 3',800,46,50,'#fff','#1C4699')},
 bas(o){if(!o.kl&&!o.pt)o.bt=1},birak(o){o.bt=0},dur:o=>o.pu+' puan'}})();

/* ================= SON VİTES ================= */
const vites=(()=>{let ld,yl;const SI=[0,2,3,1],Y=o=>388+92*SI[o.i],SON=11200,TV=[0,300,430,560,680,790,880],ekr=o=>930-(ld-o.p)*.62;
 return{id:'vites',ad:'Son Vites',nasil:'İbre yeşile gelince dokun, vites at. Erken basan yavaşlar.',tip:'Zamanla',bg:'vites',
 kur(){ld=0;yl=0;O.forEach(o=>{o.p=0;o.v=0;o.vt=1;o.dv=.1;o.nt=0;o.ms=0;o.bz=.8;o.mt=''})},
 adim(dt,oy){for(const o of O)o.ms=Math.max(0,o.ms-dt);if(!oy){for(const o of O)o.dv=.12+Math.abs(Math.sin(saat()*3+o.i))*.1;return}
  let l=0;for(const o of O){o.nt=Math.max(0,o.nt-dt);o.dv=Math.min(1,o.dv+dt*[0,.95,.74,.62,.55,.5,.47][o.vt]);if(!o.insan&&o.dv>=o.bz){this.bas(o);o.bz=.83+rnd(-1,1)*z3(.17,.1,.06)}
   const h=TV[o.vt]*(o.dv>=1?.62:.5+o.dv*.55)+(o.nt?260:0);o.v=L(o.v,h,1-Math.exp(-dt*(h>o.v?2.1:2.8)));o.p+=o.v*dt;l=Math.max(l,o.p)}
  yl+=(l-ld);ld=l;if(l>=SON)bitti(sirala(o=>o.p))},
 ciz(){const c=yl*.62;for(let i=0;i<7;i++){const x=1900-((c*.55+i*330)%2310);es('agac',x,288,.62)}
  for(let k=1;k<4;k++)for(let i=0;i<13;i++){const x=1780-((c+i*160)%2080);hap(x,316+92*k,80,7,'rgba(255,255,255,.55)')}
  for(let i=0;i<4;i++)es('koni',1850-((c+i*560)%2240),716,.8);
  const fx=930+(SON-ld)*.62;if(fx<1900)for(let r=0;r<12;r++)for(let k=0;k<2;k++)A.kutu(fx+k*26,312+r*31.6,26,31.6,(r+k)%2?'#141B2D':'#fff');
  for(const o of O.slice().sort((a,b)=>Y(a)-Y(b))){const x=Math.max(120,ekr(o)),y=Y(o)+Math.sin(saat()*31+o.i)*1.3*(o.v>100?1:.4),r=o.nt?-.035:0;golge(x,Y(o)+2,.72);if(o.nt)A.alev(x-82,y-22,o.t.r);es('kartA'+o.i,x,y,.52,r);kr(o,'S',x,y,.52,1,r);es('kartO'+o.i,x,y,.52,r);if(o.ms)yazi(o.mt,x+10,y-150,40,'#fff',o.mk)}
  for(const o of O){const x=sol(o)?262:1038,y=ust(o)?22:706,w=300;A.kutuY(x-8,y-8,w+16,38,12,'#141B2D');A.kutuY(x,y,w,22,6,'#33405F');A.kutu(x+w*.76,y,w*.14,22,'#2BD48A');A.kutu(x+w*.9,y,w*.1,22,'#F0504A');A.kutuY(x+w*o.dv-5,y-7,10,36,4,'#fff')}},
 bas(o){const d=o.dv;let m;if(d<.12)return;if(d>=.755&&d<=.905){o.nt=.85;o.vt=Math.min(6,o.vt+1);o.dv=.24;m=['TAM!','#0B5E4A'];ton(400,900,.2,.25,'sawtooth')}else if(d>.905){o.vt=Math.min(6,o.vt+1);o.dv=.3;m=['GEÇ','#8F4A0E'];ton(300,360,.12,.2,'sawtooth')}else if(d>.6){o.vt=Math.min(6,o.vt+1);o.dv=.12;m=['ERKEN','#8F4A0E'];ton(240,280,.12,.2,'sawtooth')}else{o.dv=Math.max(.05,d-.3);o.v*=.74;m=['ERKEN','#8E1B2B'];hataS()}o.mt=m[0];o.mk=m[1];o.ms=.6;A.tazele()},dur:o=>o.vt+'. vites'}})();

/* ================= PERVANE ================= */
const pervane=(()=>{let t,D,x0;const X=o=>[560,470,380,650][o.i];
 return{id:'pervane',ad:'Pervane',nasil:'Dokundukça yüksel, kalemlerin arasından geç.',tip:'Dokun, uç',bg:'pervane',
 kur(){t=0;x0=0;D=[];O.forEach((o,i)=>{o.y=250+i*50;o.vy=0;o.du=0;o.bz=0;o.he=0})},
 adim(dt,oy){for(const o of O)if(o.du){o.du+=dt;o.vy+=1500*dt;o.y+=o.vy*dt;o.x+=-160*dt;if(o.y>620&&!o.sc){o.sc=1;hisir(.3,.7,1600);for(let i=0;i<9;i++)at('k','#DFF3FB',o.x+rnd(-20,20),620,rnd(-140,140),rnd(-420,-160),.8,rnd(.7,1.3),rnd(-5,5),900)}}
  if(!oy){for(const o of O){o.y=250+o.i*50+Math.sin(saat()*4+o.i)*10;o.x=X(o);o.sc=0}return}t+=dt;const v=Math.min(560,300+t*7);x0+=v*dt;
  if(!D.length||D[D.length-1].x<1700-Math.max(360,470-t*2)){const b=Math.max(182,292-t*3);D.push({x:1720,b,y:rnd(150+b/2-60,560-b/2),s:t>16&&Math.random()<.4?rnd(-1,1)*60:0,f:rnd(0,6)})}
  for(const d of D){d.x-=v*dt;if(d.s)d.y+=Math.sin(t*2+d.f)*d.s*dt}if(D[0].x<-100)D.shift();
  for(const o of canli()){o.vy+=1500*dt;o.y+=o.vy*dt;o.x=X(o);const d=D.filter(q=>q.x>o.x-70)[0];
   if(!o.insan){o.bz-=dt;const h=(d&&d.x-o.x<520?d.y:340)+30+o.he;if(o.bz<=0&&o.y>h&&o.vy>-90){this.bas(o);o.bz=z3(.14,.1,.07);o.he=rnd(-1,1)*z3(44,30,20)*(1+t*.012)}}
   let c=o.y>622||o.y<-70;if(d)for(const q of D)if(Math.abs(q.x-o.x)<76&&(o.y-34<q.y-q.b/2||o.y+4>q.y+q.b/2)){const g=Math.abs(q.x-o.x);if(g<62)c=true}
   if(c&&canli().length>1){o.du=.001;o.vy=-260;o.x=X(o);vurusS();dusS();sars(9);parla(o.x,o.y-20,1);ele(o)}}
  sonKalan()},
 ciz(){for(const d of D){es('kalem',d.x,d.y+d.b/2,1);es('kalem',d.x,d.y-d.b/2,1,PI)}
  for(const o of O){if(o.du>1.6)continue;if(o.el&&!o.du)continue;const x=o.x,r=o.du?o.du*3:kis(o.vy/1500,-.32,.42),k=.4,C=Math.cos(r),S=Math.sin(r),px=x+S*-30,py=o.y+30*C;es('ucakA'+o.i,px,py,k,r);A.ham(o,'U',px,py,k,1,r);es('ucakO'+o.i,px,py,k,r);A.elipsD(px+76*C+27*S,py+76*S-27*C,5,8+30*Math.abs(Math.sin(saat()*50)),r,'rgba(255,255,255,.75)');if(!o.du){o.px=x;o.py=o.y}}},
 bas(o){o.vy=-440;ton(260,420,.08,.14,'triangle')},dur:()=>'',hedef:o=>[o.x,o.y-20],vurul(o){o.vy+=260}}})();

/* ================= TÜF TÜF ================= */
const tuf=(()=>{let t,K,S;const P=[[330,250],[330,640],[1270,640],[1270,250]],M0=o=>Math.atan2(400-(P[o.i][1]-52),800-P[o.i][0]),ac=o=>M0(o)+Math.sin(o.ac)*1.36;
 return{id:'tuf',ad:'Tüf Tüf',nasil:'Dokun, nişan aldığın yere kâğıt topu at. Dört isabet alan elenir.',tip:'Nişan al',bg:'tuftuf',
 kur(){t=0;K=[];S=[{x:800,f:0,y:400}];O.forEach((o,i)=>{o.can=o.canM=4;o.ac=i*1.6;o.bk=0;o.at=9;o.sr=0;o.bz=rnd(.5,1.4)})},
 adim(dt,oy){for(const o of O){o.at+=dt;o.sr=Math.max(0,o.sr-dt)}if(!oy){for(const o of O)o.ac+=A.dg()*1.5;return}t+=dt;S[0].y=420+Math.sin(t*1.1)*190;if(t>18&&S.length<3)S=[S[0],{x:600,f:2,y:0},{x:1000,f:4,y:0}];for(let i=1;i<S.length;i++)S[i].y=420+Math.sin(t*1.4+S[i].f)*200;
  for(const o of canli()){o.ac+=dt*(1.7+t*.02);o.bk=Math.max(0,o.bk-dt);if(!o.insan){o.bz-=dt;if(o.bz<=0&&!o.bk&&!o.sr){const a=ac(o),x=P[o.i][0],y=P[o.i][1]-52;for(const q of canli())if(q!=o){const f=Math.atan2(P[q.i][1]-52-y,P[q.i][0]-x)-a,d=Math.abs(Math.atan2(Math.sin(f),Math.cos(f)));if(d<z3(.1,.075,.05)){this.bas(o);o.bz=z3(2.4,1.7,1)*rnd(.6,1.4);break}}}}}
  for(const k of K){if(k.b)continue;const n=3;for(let i=0;i<n&&!k.b;i++){k.x+=k.vx*dt/n;k.y+=k.vy*dt/n;if(k.y<30&&k.vy<0||k.y>720&&k.vy>0){if(k.s++>0)k.b=1;k.vy*=-1}if(k.x<-60||k.x>1660)k.b=1;for(const s of S)if(Math.abs(k.x-s.x)<66&&k.y>s.y-118&&k.y<s.y+6){k.b=1;toz(k.x,k.y);ton(300,200,.05,.3,'triangle')}
    for(const o of canli())if(o!=k.o&&Math.abs(k.x-P[o.i][0])<44&&Math.abs(k.y-P[o.i][1]+58)<60){k.b=1;o.can--;o.sr=.35;vurusS();parla(k.x,k.y,.8);sars(5);A.tazele();if(o.insan)A.titre(40);if(o.can<=0)ele(o);break}}}
  K=K.filter(k=>!k.b);sonKalan()},
 ciz(){for(const o of canli()){const p=P[o.i];golge(p[0],p[1],.46);halka(p[0],p[1],50,14,o.t.r,6);if(!o.sr){const a=ac(o);for(let i=0;i<9;i++)elips(p[0]+Math.cos(a)*(92+i*34),p[1]-52+Math.sin(a)*(92+i*34),7-i*.45,7-i*.45,o.bk?'rgba(20,27,45,.25)':o.t.r)}}
  const Z=canli().map(o=>({y:P[o.i][1],o})).concat(S.map(s=>({y:s.y,s})));Z.sort((a,b)=>a.y-b.y);for(const q of Z)if(q.s)es('kule',q.s.x,q.s.y,.92);else{const o=q.o,p=P[o.i];kr(o,o.sr?'d1':o.at<.16?'u1':'u0',p[0]-(o.at<.16?8:0)*yon(o),p[1],.58,yon(o),0)}
  for(const k of K){golge(k.x,k.y+48,.12);es('kagit',k.x,k.y,.95,k.x*.03)}},
 bas(o){if(o.bk||o.sr)return;const a=ac(o),p=P[o.i];o.bk=1;o.at=0;K.push({o,x:p[0]+Math.cos(a)*80,y:p[1]-52+Math.sin(a)*80,vx:Math.cos(a)*1000,vy:Math.sin(a)*1000,s:0});hisir(.09,.6,3200);ton(700,240,.08,.25,'triangle')},dur:can,hedef:o=>[P[o.i][0],P[o.i][1]-55],vurul(o){o.sr=.5}}})();

/* ================= KÖR SAAT ================= */
const kor=(()=>{let t,h,d,tur,bs;const X=o=>[365,655,1235,945][o.i],Y=670,yz=v=>v.toFixed(2).replace('.',',');
 const yeni=()=>{t=0;d='say';h=[5,6,7,8][Math.random()*4|0];O.forEach(o=>{o.z=0;o.bz=h+rnd(-1,1)*z3(1.1,.62,.34)})};
 return{id:'kor',ad:'Kör Saat',nasil:'Saat kararınca içinden say. Hedef saniyede bir kez dokun.',tip:'Tek dokunuş',bg:'podyum',
 kur(){tur=1;O.forEach(o=>o.fk=0);yeni()},
 adim(dt,oy){if(!oy)return;t+=dt;if(d=='say'){if(t>2.8&&Math.random()<dt*1.1){ton(900,880,.04,.14,'square')}const k=t|0;if(k!=bs){bs=k;if(t<2.6)ton(900,880,.04,.2,'square')}for(const o of O)if(!o.insan&&!o.z&&t>=o.bz)this.bas(o);if(O.every(o=>o.z)||t>h+4){d='ac';t=0;for(const o of O){o.f1=o.z?Math.abs(o.z-h):9.99;o.fk+=o.f1}ses('zil');const en=O.slice().sort((a,b)=>a.f1-b.f1)[0];en.pr=1;O.forEach(o=>{if(o!=en)o.pr=0})}}
  else if(t>4){if(tur==2)return bitti(sirala(o=>-o.fk));tur++;yeni();ton(660,660,.1,.2,'square')}},
 ciz(){es('tabela',800,216,1);yazi('HEDEF  '+h+' sn',800,122,54,'#F5A524');const s=d=='ac'?yz(h):!A.oyunda()&&t==0?'0,00':t<2.6?yz(t):'? ? ?';yazi(s,800,232,150,d=='ac'?'#2BD48A':t<2.6?'#fff':'#6C84B5');if(d=='say'&&t>2.6){const q=(t*(tur==1?.42:.6))%1;es(tur==1?'kagit':'donut',-80+q*1760,430+Math.sin(t*5)*90,1.7,t*5)}
  for(const o of O){const x=X(o);golge(x,Y,.62);halka(x,Y,66,17,o.t.r,7);kr(o,d=='ac'?(o.pr?'k'+((saat()*8|0)%4):'n1'):o.z?'k0':dur(o),x,Y,.78,x<800?1:-1,0);if(d=='ac')yazi(o.z?yz(o.z):'—',x,Y-240,62,'#fff',o.t.k);else if(o.z)yazi('✓',x,Y-240,62,'#fff',o.t.k)}},
 bas(o){if(d!='say'||o.z||t<.4)return;o.z=t;ton(520,1040,.1,.25,'square');A.tazele()},dur:o=>o.z?'Bastı':'Bekliyor'}})();

/* ================= HALAT ================= */
const halat=(()=>{let t,x,v,f,per,vn;const YR=560;
 return{id:'halat',ad:'Halat',nasil:'Halka çembere oturunca dokun, takımınla çek.',tip:'2’ye 2',bg:'ip',takim:true,
 kur(){t=0;x=0;v=0;f=0;per=.92;vn=0;O.forEach(o=>{o.g0=0;o.ck=0;o.kt=0;o.sr=0;o.bz=rnd(-1,1)*.1})},
 adim(dt,oy){for(const o of O){o.ck=Math.max(0,o.ck-dt*3);o.sr=Math.max(0,o.sr-dt)}if(!oy)return;t+=dt;const f0=f;f+=dt/per;
  if((f0%1)<.5&&(f%1)>=.5)for(const o of O){o.g0=0;o.bz=rnd(-1,1)*z3(.2,.13,.085)}
  if((f|0)>(f0|0)){vn++;ton(vn%4?150:200,70,.1,.5,'triangle');per=Math.max(.5,per*.982)}
  for(const o of O)if(!o.insan&&!o.g0){const u=(f+.5)%1-.5;if(u>o.bz&&u<.3)this.bas(o)}
  v*=Math.exp(-dt*3.2);x+=v*dt;if(Math.abs(x)>215||t>32){const w=x<0?1:-1;bitti(O.slice().sort((a,b)=>((yon(b)==w)-(yon(a)==w))*1e4+b.kt-a.kt))}},
 ciz(){es('camur',800,668,1.1);const e=[[-250,-400],[250,400]];A.ip(800+x-470,YR,800+x+470,YR,5,0,'#D9A566','#7E4524',11);A.kutuY(800+x-9,YR-22,18,58,5,'#F0504A');cizgi(800,622,800,650,'#fff',6);
  for(const o of [O[0],O[3],O[1],O[2]]){const q=sol(o)?-1:1,X=800+x+q*(o.i==1||o.i==2?410:262),Y=o.i==1||o.i==2?676:650,c=o.ck;golge(X,Y,.6);halka(X,Y,62,16,o.t.r,7);kr(o,o.sr?'d1':c>.3?'o1':'o0',X+q*c*16,Y,.74,-q,q*(.2+c*.16))}
  const u=f%1<.13?0:1-(f%1);halka(800,300,62,62,'#fff',9);const k=(f+.5)%1-.5,ic=Math.abs(k)<.13;halka(800,300,62+u*150,62+u*150,ic?'#2BD48A':'rgba(255,255,255,.75)',ic?12:7);if(ic)elips(800,300,52,52,'rgba(43,212,138,.55)')},
 bas(o){if(o.g0)return;o.g0=1;const u=Math.abs((f+.5)%1-.5);if(u<.13){o.ck=1;o.kt+=2;v+=(sol(o)?-1:1)*150;ton(220,330,.12,.35,'sawtooth');toz(800+x+(sol(o)?-1:1)*330,660)}else if(u<.23){o.ck=.6;o.kt+=1;v+=(sol(o)?-1:1)*62;ton(200,230,.08,.2,'sawtooth')}else{o.sr=.35;o.kt-=1;v+=(sol(o)?1:-1)*60;hataS()}},dur:o=>sol(o)?'Sol takım':'Sağ takım'}})();
return[kale,minder,mudur,ip,simit,balon,vites,pervane,tuf,kor,halat]}
