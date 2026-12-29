// Üstten bakışlı, parmakla sürülen oyunlar. o.jx,o.jy: kumanda yönü (-1..1). bas(o): hamle. Dünya 1600x740, alan eng.alan.
export default function(A){
const {O,kr,ham,es,at,rnd,kis,L,ton,hisir,ses,elips,cizgi,yazi,hap,golge,halka,toz,parla,bitti,ele,saat,bot,sars,eng,g,kutuY,uc,tuval,resimCiz}=A,PI=Math.PI,TP=PI*2;
const [AX,AY,AW,AH]=eng.alan,X2=AX+AW,Y2=AY+AH,z3=(a,b,c)=>[a,b,c][bot()],uz=(a,b)=>Math.sqrt(a*a+b*b),canli=()=>O.filter(o=>!o.el),fark=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),can=o=>'●●●●●'.slice(0,Math.max(0,o.can))+'○○○○○'.slice(0,Math.max(0,o.canM-o.can));
const sirala=f=>O.slice().sort((a,b)=>f(b)-f(a)),dur=o=>'n'+((saat()*2.2+o.i*.7|0)%2),kos=h=>'r'+((saat()*(h||13)|0)%6);
const sonKalan=()=>{if(canli().length<=1)bitti(O.slice().sort((a,b)=>(b.el||1e9)-(a.el||1e9)))};
/* üç turlu oyunlar: her turda 3-2-1-0 puan, sonunda toplam */
const turlu=(m,n)=>{const kur=m.kur,ad=m.adim,du=m.dur;m.kur=function(){this.tn=0;this.ara=0;O.forEach(o=>o.tp2=0);kur.call(this)};
 m.adim=function(dt,oy){if(this.ara>0){this.ara-=dt;for(const o of O)if(o.du)o.du+=dt;if(this.ara<=0){this.ara=0;A.dirilt();kur.call(this);uc((this.tn+1)+'. tur',800,330,'#fff','#141B2D');ton(660,660,.12,.2,'square');A.tazele()}return}ad.call(this,dt,oy);
  if(oy&&canli().length<=1){const S=O.slice().sort((a,b)=>(b.el||1e9)-(a.el||1e9));S.forEach((o,i)=>o.tp2+=[3,2,1,0][i]);this.tn++;if(this.tn>=n)bitti(O.slice().sort((a,b)=>b.tp2-a.tp2||S.indexOf(a)-S.indexOf(b)));else{this.ara=1.5;puanS()}}};
 m.dur=o=>o.tp2+' puan';return m};
const vurS=()=>{ton(210,80,.12,.7,'triangle');hisir(.06,.5,1400)},puanS=()=>{ton(784,784,.08,.2,'triangle');ton(1175,1175,.14,.2,'triangle',.08)},hataS=()=>ton(180,120,.28,.22,'sawtooth'),dusS=()=>ton(620,90,.5,.25,'triangle'),patS=()=>{hisir(.45,1.2,2400);ton(120,34,.4,1,'triangle')};
const YER=[[AX+110,AY+150],[AX+110,Y2-70],[X2-110,Y2-70],[X2-110,AY+150]];
const kur0=(can)=>O.forEach((o,i)=>{o.x=YER[i][0];o.y=YER[i][1];o.vx=o.vy=0;o.jx=o.jy=0;o.yn=i<2?1:-1;o.ac=i<2?0:PI;o.sr=0;o.bk=0;o.bz=rnd(.3,1.2);o.hx=o.hy=null;o.dok=0;if(can)o.can=o.canM=can});
/* engelden dışarı it; çarptıysa normali döndürür */
function itE(o,r,E,ic){let n=null;for(const q of E){if(q.kir)continue;if(q.length==3){const dx=o.x-q[0],dy=o.y-q[1],d=uz(dx,dy)||1,R=q[2]+r;if(d<R){o.x=q[0]+dx/d*R;o.y=q[1]+dy/d*R;n=[dx/d,dy/d,q]}}
  else{const h=q[3]+(ic?0:14),cx=kis(o.x,q[0],q[0]+q[2]),cy=kis(o.y,q[1],q[1]+h),dx=o.x-cx,dy=o.y-cy,d=uz(dx,dy);if(d<r){if(d>.01){o.x=cx+dx/d*r;o.y=cy+dy/d*r;n=[dx/d,dy/d,q]}else{const a=[o.x-q[0],q[0]+q[2]-o.x,o.y-q[1],q[1]+h-o.y],m=a.indexOf(Math.min(...a));if(m==0){o.x=q[0]-r;n=[-1,0,q]}else if(m==1){o.x=q[0]+q[2]+r;n=[1,0,q]}else if(m==2){o.y=q[1]-r;n=[0,-1,q]}else{o.y=q[1]+h+r;n=[0,1,q]}}}}}return n}
const sinir=(o,r,ust)=>{let n=null;const a=AY+(ust==null?r:ust);if(o.x<AX+r){o.x=AX+r;n=[1,0]}if(o.x>X2-r){o.x=X2-r;n=[-1,0]}if(o.y<a){o.y=a;n=[0,1]}if(o.y>Y2-r){o.y=Y2-r;n=[0,-1]}return n};
const yuru=(o,dt,hiz,iv)=>{const k=o.sr>0?0:1,q=1-Math.exp(-dt*(iv||11));const h=hiz*(o.hk||1);o.vx+=(o.jx*h*k-o.vx)*q;o.vy+=(o.jy*h*k-o.vy)*q;o.x+=o.vx*dt;o.y+=o.vy*dt;if(Math.abs(o.jx)>.15&&k)o.yn=o.jx>0?1:-1;if(uz(o.jx,o.jy)>.2)o.ac=Math.atan2(o.jy,o.jx)};
const ayir=(C,R,f)=>{for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j],dx=b.x-a.x,dy=b.y-a.y,d=uz(dx,dy)||1;if(d<R){const p=(R-d)/2,nx=dx/d,ny=dy/d;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;f&&f(a,b,nx,ny)}}};
/* bot: hedefe yürü, engelin çevresinden dolaş */
function git(o,x,y,E,hiz){let dx=x-o.x,dy=y-o.y;const d=uz(dx,dy)||1;dx/=d;dy/=d;if(E)for(const q of E){if(q.kir)continue;let cx,cy,R;if(q.length==3){cx=q[0];cy=q[1];R=q[2]+62}else{cx=kis(o.x,q[0],q[0]+q[2]);cy=kis(o.y,q[1],q[1]+q[3]+14);R=62}let nx=o.x-cx,ny=o.y-cy;const m=uz(nx,ny)||1;if(m<R&&d>40){nx/=m;ny/=m;const ic=dx*nx+dy*ny;if(ic<0){const t=(-ny*dx+nx*dy)>=0?1:-1,g=(R-m)/R*1.6;dx+=nx*-ic*g+(-ny*t)*g;dy+=ny*-ic*g+(nx*t)*g}}}const m=uz(dx,dy)||1,h=(hiz||1)*Math.min(1,d/26);o.jx=dx/m*h;o.jy=dy/m*h;return d}
const gor=(x,y,x2,y2,E)=>{const n=Math.ceil(uz(x2-x,y2-y)/22);for(let i=1;i<n;i++){const a=L(x,x2,i/n),b=L(y,y2,i/n);for(const q of E)if(!q.kir&&(q.length==3?uz(a-q[0],b-q[1])<q[2]+6:a>q[0]-6&&a<q[0]+q[2]+6&&b>q[1]-6&&b<q[1]+q[3]+6))return false}return true};
const yak=(o,F)=>{let m=1e9,h=null;for(const q of O)if(q!=o&&!q.el&&(!F||F(q))){const d=uz(q.x-o.x,q.y-o.y);if(d<m){m=d;h=q}}return h};
const kisi=(o,k,n,ek)=>{golge(o.x,o.y,.8*k);halka(o.x,o.y,44*k*2,17*k*2,o.t.r,4);const h=uz(o.vx,o.vy);kr(o,n||(o.sr>0?'d'+((saat()*7|0)%2):h>60?kos(8+h/42):dur(o)),o.x,o.y-(ek||0),k,o.yn,0)};
const kafa=(o,x,y,k)=>ham(o,'K',x,y,k,1,0),mesafe=(x,y,q)=>uz(q.x-x,q.y-y);
const hedefY=o=>[o.x,o.y-34];
function yon(o){return uz(o.jx,o.jy)>.2?Math.atan2(o.jy,o.jx):o.ac}
/* atış yardımı: bakılan yöne en yakın rakibe hafifçe döner */
function nisan(o,ge,E){const a=yon(o);let m=ge,b=a;for(const q of O)if(q!=o&&!q.el){const f=fark(Math.atan2(q.y-o.y,q.x-o.x),a);if(Math.abs(f)<m&&(!E||gor(o.x,o.y,q.x,q.y,E))){m=Math.abs(f);b=a+f}}return b}

/* ================= YARIŞ PİSTİ ================= */
const yaris=(()=>{const N=240,C=[],G=eng.pistG/2;{const P=eng.pist,m=P.length;for(let i=0;i<m;i++){const a=P[(i+m-1)%m],b=P[i],c=P[(i+1)%m],d=P[(i+2)%m];for(let j=0;j<20;j++){const t=j/20;C.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}}}
 const TUR=3;let iz=[],bs;const yer=(o)=>{let m=1e9,h=o.ix;for(let k=-14;k<=14;k++){const i=(o.ix+k+N)%N,d=uz(C[i][0]-o.x,C[i][1]-o.y);if(d<m){m=d;h=i}}const f=(h-o.ix+N+N/2)%N-N/2;o.pr+=f;o.ix=h;o.md=m};
 return{id:'yaris',ad:'Yarış Pisti',nasil:'Sürükle, arabanı sür. Basınca nitro. Üç tur atan kazanır.',tip:'Sür',tur:'surus',bg:'pist',kol:true,
 kur(){iz=[];bs=0;kur0();O.forEach((o,i)=>{const k=[2,3,0,1][i],a=(N-6-((k/2|0)*7))%N,p=C[a],q=C[(a+1)%N],h=Math.atan2(q[1]-p[1],q[0]-p[0]),s=k%2?26:-26;o.ix=a;o.pr=a-N;o.x=p[0]-Math.sin(h)*s;o.y=p[1]+Math.cos(h)*s;o.ac=h;o.v=0;o.nt=0;o.ns=1;o.tr=0;o.of=rnd(-26,26);o.md=0})},
 adim(dt,oy){if(!oy)return;for(const o of O){o.nt=Math.max(0,o.nt-dt);o.sr=Math.max(0,o.sr-dt);
   if(!o.insan){const i=(o.ix+9+(o.v/60|0))%N,p=C[i],q=C[(i+1)%N],h=Math.atan2(q[1]-p[1],q[0]-p[0]),x=p[0]-Math.sin(h)*o.of,y=p[1]+Math.cos(h)*o.of,d=uz(x-o.x,y-o.y)||1,v=z3(.84,.93,1);o.jx=(x-o.x)/d*v;o.jy=(y-o.y)/d*v;if(o.ns&&Math.abs(fark(Math.atan2(y-o.y,x-o.x),o.ac))<.12&&Math.random()<dt*.5)this.bas(o);if(Math.random()<dt*.3)o.of=rnd(-34,34)}
   const m=Math.min(1,uz(o.jx,o.jy)),dis=o.md>G+4,mx=((dis?150:330)+(o.nt?210:0))*(o.hk||1);if(m>.15&&!o.sr){const f=fark(Math.atan2(o.jy,o.jx),o.ac);o.ac+=kis(f,-1,1)*Math.min(1,.25+o.v/160)*4.3*dt;o.v=L(o.v,mx*m*(1-Math.min(.42,Math.abs(f)*.3)),1-Math.exp(-dt*(o.nt?5:1.7)));if(Math.abs(f)>.7&&o.v>170&&Math.random()<.5)at('t','toz',o.x-Math.cos(o.ac)*36,o.y-Math.sin(o.ac)*36,0,-6,.35,.28,0,0)}else o.v*=Math.exp(-dt*1.5);
   const k=1-Math.exp(-dt*(dis?4:6.5));o.vx+=(Math.cos(o.ac)*o.v-o.vx)*k;o.vy+=(Math.sin(o.ac)*o.v-o.vy)*k;o.x+=o.vx*dt;o.y+=o.vy*dt;o.x=kis(o.x,130,1470);o.y=kis(o.y,30,715);yer(o);if(dis&&o.v>80&&Math.random()<.3)at('t','toz',o.x,o.y,0,-8,.4,.3,0,0);
   const t=Math.floor(o.pr/N);if(t>o.tr){o.tr=t;o.ns=Math.min(2,o.ns+1);if(o.insan)puanS();if(t<TUR)uc(t+1+'. tur',o.x,o.y-60,'#fff',o.t.k);A.tazele()}if(o.pr>=TUR*N)return bitti(sirala(q=>q.pr))}
  ayir(O,46,(a,b,nx,ny)=>{const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v>0){a.vx-=nx*v*.7;a.vy-=ny*v*.7;b.vx+=nx*v*.7;b.vy+=ny*v*.7;if(v>90){vurS();parla((a.x+b.x)/2,(a.y+b.y)/2,.4)}}});if((bs+=dt)>.3){bs=0;A.tazele()}},
 ciz(){const S=sirala(o=>o.pr);for(const o of O.slice().sort((a,b)=>a.y-b.y)){if(o.nt)A.alevD(o.x-Math.cos(o.ac)*46,o.y-Math.sin(o.ac)*46,o.ac+PI);es('araba'+o.i,o.x,o.y,1.16,o.ac);kafa(o,o.x-Math.cos(o.ac)*4,o.y-9,.47);o.px=o.x;o.py=o.y;const n=S.indexOf(o)+1;elips(o.x+27,o.y-34,13,13,o.t.r);yazi(n+'',o.x+27,o.y-33,20,'#fff')}},
 bas(o){if(!o.ns||o.nt)return;o.ns--;o.nt=.95;ton(200,760,.45,.3,'sawtooth');hisir(.4,.5,2600);A.tazele()},dur:o=>kis(o.tr+1,1,TUR)+'/'+TUR+'. tur  '+'▲▲'.slice(0,o.ns)}})();

/* ================= TANK ================= */
const tank=(()=>{let T,M,K;const E=eng.tank,ENG=()=>E.concat(K);
 return{id:'tank',ad:'Tank',nasil:'Sürükle, tankını sür. Basınca ateş. Mermi duvardan seker.',tip:'Sür, ateş et',tur:'surus',bg:'tank',kol:true,
 kur(){T=0;M=[];kur0(4);K=eng.kutu.map(k=>{const q=[k[0]-34,k[1]-34,68,56];q.hp=2;return q});O.forEach(o=>{o.tp=0})},
 adim(dt,oy){for(const o of O){o.tp=Math.max(0,o.tp-dt*5)}if(!oy)return;T+=dt;const Q=ENG();
  for(const o of canli()){o.bk=Math.max(0,o.bk-dt);o.dok=Math.max(0,o.dok-dt);
   if(!o.insan){o.bz-=dt;const h=yak(o),a=Math.atan2(h.y-o.y,h.x-o.x),g0=gor(o.x,o.y,h.x,h.y,Q);if(g0&&o.bk<.3){o.jx=Math.cos(a)*.35;o.jy=Math.sin(a)*.35;if(Math.abs(fark(a,o.ac))<z3(.2,.12,.07)&&o.bz<0){this.bas(o);o.ac+=rnd(-1,1)*z3(.14,.09,.03);o.bz=z3(3,2.1,1)*rnd(.6,1.5);o.hx=null}}else{if(o.hx==null||git(o,o.hx,o.hy,Q)<50||o.bz<-3){o.hx=kis(h.x+rnd(-260,260),AX+60,X2-60);o.hy=kis(h.y+rnd(-220,220),AY+60,Y2-60);if(o.bz<-3)o.bz=0}git(o,o.hx,o.hy,Q)}}
   const m=Math.min(1,uz(o.jx,o.jy));if(m>.15){const f=fark(Math.atan2(o.jy,o.jx),o.ac);o.ac+=kis(f*6,-4.6,4.6)*dt;const v=165*(o.hk||1)*m*Math.max(0,Math.cos(f));o.vx=Math.cos(o.ac)*v;o.vy=Math.sin(o.ac)*v;o.x+=o.vx*dt;o.y+=o.vy*dt}else o.vx=o.vy=0;itE(o,36,Q,1);sinir(o,38)}
  ayir(canli(),74);
  for(const m of M){for(let k=0;k<4&&!m.b;k++){m.x+=m.vx*dt/4;m.y+=m.vy*dt/4;const p={x:m.x,y:m.y},n=itE(p,7,Q,1)||sinir(p,7);if(n){if(n[2]&&n[2].hp){n[2].hp--;hisir(.12,.6,1500);parla(m.x,m.y,.5);if(n[2].hp<=0){n[2].kir=1;for(let i=0;i<9;i++)at('k',['#C98A4B','#7E4F27'][i%2],m.x+rnd(-26,26),m.y+rnd(-26,26),rnd(-190,190),rnd(-220,60),.7,rnd(1,1.8),rnd(-8,8),420)}m.b=1;break}if(m.s--<=0){m.b=1;toz(m.x,m.y);break}m.x=p.x;m.y=p.y;const d=m.vx*n[0]+m.vy*n[1];if(d<0){m.vx-=2*d*n[0];m.vy-=2*d*n[1]}ton(900,700,.04,.12,'square')}
    for(const o of canli())if((o!=m.o||m.s<2)&&!o.dok&&uz(o.x-m.x,o.y-m.y)<38){m.b=1;o.can--;o.dok=1.1;patS();sars(11);parla(m.x,m.y,1.1);for(let i=0;i<8;i++)at('k',[o.t.r,'#F5A524'][i%2],m.x,m.y,rnd(-240,240),rnd(-240,120),.7,rnd(.8,1.5),rnd(-8,8),350);if(o.insan)A.titre(60);A.tazele();if(o.can<=0)ele(o);break}}}
  M=M.filter(m=>!m.b);sonKalan();if(T>80&&canli().length>1)bitti(sirala(o=>o.el?-1e4+o.el:o.can*10+Math.random()))},
 ciz(){for(const k of K)if(!k.kir)es('sandik',k[0]+34,k[1]+34,1);for(const o of canli().sort((a,b)=>a.y-b.y)){if(o.dok&&(saat()*16|0)%2)continue;es('tankG'+o.i,o.x,o.y,.86,o.ac);const t=o.tp*8;es('tankK'+o.i,o.x-Math.cos(o.ac)*t,o.y-Math.sin(o.ac)*t,.86,o.ac);kafa(o,o.x-Math.cos(o.ac)*t,o.y-t*0-9,.44);o.px=o.x;o.py=o.y;if(o.bk){kutuY(o.x-26,o.y+42,52,8,4,'rgba(20,27,45,.6)');kutuY(o.x-26,o.y+42,Math.max(8,52*(1-o.bk/.95)),8,4,'#fff')}}for(const m of M)es('mermi',m.x,m.y,1)},
 bas(o){if(o.bk)return;o.bk=.95;o.tp=1;const c=Math.cos(o.ac),d=Math.sin(o.ac);M.push({o,x:o.x+c*52,y:o.y+d*52,vx:c*430,vy:d*430,s:2});parla(o.x+c*66,o.y+d*66,.45);ton(180,60,.16,.7,'square');hisir(.1,.7,2200)},dur:can,hedef:o=>[o.x,o.y],vurul(o){o.bk=1.2}}})();

/* ================= ÇARPIŞAN ARABA ================= */
const carp=(()=>{let T;return{id:'carp',ad:'Çarpışan Araba',nasil:'Burnunla rakibe çarp, balonunu patlat. Basınca hızlanırsın.',tip:'Sür, çarp',tur:'surus',bg:'rink',kol:true,
 kur(){T=0;kur0(4);O.forEach((o,i)=>{o.v=0;o.ac=Math.atan2(370-o.y,800-o.x);o.nt=0})},
 adim(dt,oy){if(!oy)return;T+=dt;for(const o of canli()){o.bk=Math.max(0,o.bk-dt);o.nt=Math.max(0,o.nt-dt);o.dok=Math.max(0,o.dok-dt);
   if(!o.insan){o.bz-=dt;const h=yak(o,q=>!q.dok)||yak(o);if(o.dok>.4||o.bz<0){if(o.bz<-1.1)o.bz=rnd(1.6,3);git(o,800-(h.x-o.x)*.8,370-(h.y-o.y)*.8,null)}else{const t=.35;git(o,h.x+h.vx*t+rnd(-1,1)*z3(70,45,10),h.y+h.vy*t,null);const a=Math.atan2(h.y-o.y,h.x-o.x);if(!o.bk&&Math.abs(fark(a,o.ac))<.25&&uz(h.x-o.x,h.y-o.y)<z3(150,220,280)&&Math.random()<dt*z3(.7,1.5,4))this.bas(o)}}
   const m=Math.min(1,uz(o.jx,o.jy))*(o.insan?1:z3(.72,.84,1));if(m>.15){const f=fark(Math.atan2(o.jy,o.jx),o.ac);o.ac+=kis(f*5,-4.4,4.4)*dt}o.v=L(o.v,(o.nt?560:285)*(o.hk||1)*(m>.15?m:0),1-Math.exp(-dt*(o.nt?7:2.4)));const k=1-Math.exp(-dt*4.2);o.vx+=(Math.cos(o.ac)*o.v-o.vx)*k;o.vy+=(Math.sin(o.ac)*o.v-o.vy)*k;o.x+=o.vx*dt;o.y+=o.vy*dt;const n=sinir(o,50);if(n){const d=o.vx*n[0]+o.vy*n[1];if(d<0){o.vx-=1.7*d*n[0];o.vy-=1.7*d*n[1];if(d<-120)ton(150,90,.08,.4,'triangle')}}}
  ayir(canli(),102,(a,b,nx,ny)=>{const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v<=0)return;const i=v*1.15;a.vx-=nx*i;a.vy-=ny*i;b.vx+=nx*i;b.vy+=ny*i;if(v<110)return;const pa=(Math.cos(a.ac)*nx+Math.sin(a.ac)*ny)*(40+uz(a.v,0))+(a.nt?150:0),pb=(-Math.cos(b.ac)*nx-Math.sin(b.ac)*ny)*(40+b.v)+(b.nt?150:0),k=pa>pb+90?b:pb>pa+90?a:null;vurS();sars(Math.min(11,v/45));parla((a.x+b.x)/2,(a.y+b.y)/2,.7);
    if(k&&!k.dok){k.can--;k.dok=2;ton(900,120,.12,.5,'square');hisir(.16,.9,4200);for(let i=0;i<10;i++)at('k',k.t.r,k.x-Math.cos(k.ac)*40,k.y-Math.sin(k.ac)*40-30,rnd(-220,220),rnd(-260,60),.7,rnd(.7,1.3),rnd(-8,8),420);if(k.insan)A.titre(50);A.tazele();if(k.can<=0)ele(k)}});
  sonKalan();if(T>75&&canli().length>1)bitti(sirala(o=>o.el?-1e4+o.el:o.can*10+Math.random()))},
 ciz(){for(const o of canli().sort((a,b)=>a.y-b.y)){if(o.nt)A.alevD(o.x-Math.cos(o.ac)*58,o.y-Math.sin(o.ac)*58,o.ac+PI);const bx=o.x-Math.cos(o.ac)*44,by=o.y-Math.sin(o.ac)*44;es('carp'+o.i,o.x,o.y,.92,o.ac);kafa(o,o.x-Math.cos(o.ac)*8,o.y-13,.56);for(let i=0;i<o.can;i++){const s=Math.sin(saat()*3+i*2+o.i)*3,X=bx+(i-(o.can-1)/2)*24+s-o.vx*.03,Y=by-52-(i==1?8:0)-o.vy*.02;cizgi(bx,by,X,Y+18,'rgba(255,255,255,.8)',2.5);if(!(o.dok&&(saat()*14|0)%2))es('balon'+o.i,X,Y,.19)}o.px=o.x;o.py=o.y;if(!o.bk)halka(o.x,o.y+4,64,58,'rgba(255,255,255,.35)',4)}},
 bas(o){if(o.bk)return;o.bk=2.2;o.nt=.55;ton(240,700,.3,.3,'sawtooth')},dur:can,hedef:o=>[o.x,o.y],vurul(o){o.v*=.3;o.vx*=.3;o.vy*=.3}}})();

/* ================= BOYA SAVAŞI ================= */
const boya=(()=>{const W=51,H=32,SURE=40;let t,D,cv,c,S,G,R2=['#F0605A','#4A92F2','#F8B544','#3CC384'];
 const dam=(o,x,y,r)=>{const px=(x-AX)/2,py=(y-AY)/2;c.fillStyle=R2[o.i];c.beginPath();c.arc(px,py,r/2,0,TP);c.fill();const x0=Math.max(0,(x-r-AX)/20|0),x1=Math.min(W-1,(x+r-AX)/20|0),y0=Math.max(0,(y-r-AY)/20|0),y1=Math.min(H-1,(y+r-AY)/20|0);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const dx=AX+i*20+10-x,dy=AY+j*20+10-y;if(dx*dx+dy*dy<r*r){const k=j*W+i;if(D[k]!=o.i+1){if(D[k])S[D[k]-1]--;D[k]=o.i+1;S[o.i]++}}}};
 return{id:'boya',ad:'Boya Savaşı',nasil:'Sürükle, gezdiğin yer senin renginde olur. Basınca boya patlat.',tip:'Yürü, boya',tur:'kapis',bg:'atolye',kol:true,
 kur(){t=0;kur0();D=new Uint8Array(W*H);S=[0,0,0,0];cv=tuval(510,320);c=cv.getContext('2d');G=[];O.forEach(o=>{o.gc=0;dam(o,o.x,o.y,40)})},
 adim(dt,oy){if(!oy)return;t+=dt;if(G.length<2&&Math.random()<dt*.22)G.push({x:rnd(AX+80,X2-80),y:rnd(AY+90,Y2-60),n:Math.random()<.5?'gHiz':'gUclu'});
  for(const o of O){o.bk=Math.max(0,o.bk-dt);o.gc=Math.max(0,o.gc-dt);o.hzl=Math.max(0,(o.hzl||0)-dt);
   if(!o.insan){o.bz-=dt;if(o.hx==null||o.bz<0||uz(o.hx-o.x,o.hy-o.y)<30){o.bz=rnd(1,2.2);let m=-1e9;for(let k=0;k<z3(4,9,18);k++){const i=rnd(1,W-1)|0,j=rnd(2,H-1)|0;let p=0;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const q=D[kis(j+a,0,H-1)*W+kis(i+b,0,W-1)];p+=q==o.i+1?-1:q?1.3:1}p-=uz(AX+i*20-o.x,AY+j*20-o.y)*.045;if(p>m){m=p;o.hx=AX+i*20;o.hy=AY+j*20}}const e=G[0];if(e&&uz(e.x-o.x,e.y-o.y)<300){o.hx=e.x;o.hy=e.y}if(!o.bk&&Math.random()<z3(.3,.6,.9))this.bas(o)}git(o,o.hx,o.hy)}
   yuru(o,dt,o.hzl?430:292);sinir(o,26,40);if(uz(o.vx,o.vy)>30)dam(o,o.x,o.y-4,o.gc?62:36);for(const e of G)if(!e.b&&uz(e.x-o.x,e.y-o.y)<46){e.b=1;puanS();if(e.n=='gHiz')o.hzl=4.5;else o.gc=4.5}}
  G=G.filter(e=>!e.b);ayir(O,50);if(t>=SURE)bitti(sirala(o=>S[o.i]))},
 ciz(){resimCiz(cv,AX,AY,AW,AH);for(const e of G)es(e.n,e.x,e.y+Math.sin(saat()*4)*4,.9);for(const o of O.slice().sort((a,b)=>a.y-b.y)){kisi(o,.44);if(!o.bk)halka(o.x,o.y,52,21,'rgba(255,255,255,.7)',3)}const k=Math.max(0,SURE-t);yazi(Math.ceil(k)+'',800,30,k<6?58:46,k<6?'#F0504A':'#fff','#141B2D');
  let x=560;const T=S[0]+S[1]+S[2]+S[3]||1;kutuY(552,700,496,30,15,'#141B2D');for(let i=0;i<4;i++){const w=480*S[i]/T;A.kutu(x,706,w,18,R2[i]);x+=w}},
 bas(o){if(o.bk)return;o.bk=3.6;dam(o,o.x,o.y,104);hisir(.2,.8,1900);ton(300,120,.2,.4,'triangle');parla(o.x,o.y-20,.9);for(let i=0;i<8;i++)at('k',R2[o.i],o.x,o.y-20,rnd(-240,240),rnd(-260,-40),.6,rnd(1,1.7),rnd(-6,6),700);for(const q of O)if(q!=o&&uz(q.x-o.x,q.y-o.y)<120){const d=uz(q.x-o.x,q.y-o.y)||1;q.vx+=(q.x-o.x)/d*520;q.vy+=(q.y-o.y)/d*520}},dur:o=>'%'+Math.round(S[o.i]/(W*H)*100)}})();

/* ================= BOMBA KİMDE ================= */
const bomba=(()=>{const E=eng.bomba;let h,f,f0,ar,dok,T;const ver=()=>{const c=canli();h=c[Math.random()*c.length|0];f=f0=Math.max(5.5,rnd(8.5,12.5)-(4-c.length)*1.5);dok=.8;ton(520,300,.2,.3,'square');A.tazele()};
 return{id:'bomba',ad:'Bomba Kimde',nasil:'Bomba sendeyse birine değ, ona geçsin. Basınca atılırsın.',tip:'Kaç, kovala',tur:'kapis',bg:'bahce',kol:true,
 kur(){kur0();h=null;ar=.3;T=0;O.forEach(o=>o.dv=0)},
 adim(dt,oy){if(!oy)return;T+=dt;if(!h){ar-=dt;if(ar<=0&&canli().length>1)ver()}else{f-=dt;dok-=dt;const u=f/f0;if((this.tk=(this.tk||0)-dt)<=0){this.tk=.08+u*.55;ton(1100,1000,.04,.2,'square')}}
  for(const o of canli()){o.bk=Math.max(0,o.bk-dt);o.sr=Math.max(0,o.sr-dt);o.dv=Math.max(0,o.dv-dt);
   if(!o.insan){o.bz-=dt;if(o==h){const q=yak(o);const d=git(o,q.x+q.vx*z3(0,.15,.3),q.y+q.vy*z3(0,.15,.3),E);if(d<150&&!o.bk&&Math.random()<dt*z3(1,3,6))this.bas(o)}else if(h){const d=uz(h.x-o.x,h.y-o.y);if(d<z3(250,320,380)){let m=-1e9,bx=o.x,by=o.y;for(let k=0;k<12;k++){const a=k/12*TP,x=o.x+Math.cos(a)*150,y=o.y+Math.sin(a)*150;if(x<AX+40||x>X2-40||y<AY+50||y>Y2-40)continue;let p=uz(h.x-x,h.y-y)-uz(x-800,y-370)*.25;for(const e of E)if(uz(x-(e.length==3?e[0]:e[0]+e[2]/2),y-(e.length==3?e[1]:e[1]+e[3]/2))<(e.length==3?e[2]:60)+30)p-=120;if(p>m){m=p;bx=x;by=y}}git(o,bx,by,E);if(d<120&&!o.bk&&Math.random()<dt*z3(.6,2,4))this.bas(o)}else if(o.bz<0){o.bz=rnd(.6,1.6);o.hx=rnd(AX+80,X2-80);o.hy=rnd(AY+90,Y2-70)}else if(o.hx!=null)git(o,o.hx,o.hy,E,.6)}else o.jx=o.jy=0}
   if(o.dv){o.x+=o.vx*dt;o.y+=o.vy*dt}else yuru(o,dt,o==h?308:272);itE(o,24,E);sinir(o,26,40)}
  ayir(canli(),52,(a,b)=>{if(h&&dok<=0&&(a==h||b==h)){h=a==h?b:a;dok=.7;h.sr=.28;vurS();parla(h.x,h.y-70,.7);if(h.insan)A.titre(60);A.tazele()}});
  if(h&&f<=0){const o=h;h=null;ar=1.3;patS();sars(20);A.titre([60,30,120]);at('y','yildiz',o.x,o.y-40,0,0,.3,2.4,0,0);for(let i=0;i<20;i++)at('k',['#F5A524','#F0504A','#3B465C','#fff'][i%4],o.x,o.y-50,rnd(-420,420),rnd(-520,40),rnd(.7,1.4),rnd(.9,1.8),rnd(-9,9),760);for(let i=0;i<5;i++)at('t','toz',o.x+rnd(-60,60),o.y-rnd(0,60),rnd(-50,50),-30,.8,1.1,0,0);ele(o)}
  sonKalan()},
 ciz(){for(const o of canli().sort((a,b)=>a.y-b.y)){if(o==h){halka(o.x,o.y,62,26,'#F0504A',8)}kisi(o,.46,o.dv?'r1':null);if(o==h){const u=f/f0,hiz=u>.5?5:u>.2?11:24,k=.78+Math.abs(Math.sin(saat()*hiz))*.16,y=o.y-150-Math.abs(Math.sin(saat()*4))*5;es('bomba',o.x,y,k);es('kivilcim',o.x+20*k,y-46*k,.55+Math.random()*.4,saat()*9);if(u<.35&&(saat()*hiz|0)%2)elips(o.x,y+5*k,34*k,33*k,'rgba(240,80,74,.75)')}}},
 bas(o){if(o.bk||o.sr)return;o.bk=2.3;o.dv=.2;const a=yon(o);o.vx=Math.cos(a)*690;o.vy=Math.sin(a)*690;toz(o.x,o.y);ton(300,640,.12,.25,'triangle')},dur:o=>o==h?'Bomba':'Kaç',hedef:hedefY,vurul(o){o.sr=.5}}})();

/* ================= ZULA ================= */
const zula=(()=>{const E=eng.zula,EV=[[AX+95,AY+95],[AX+95,Y2-95],[X2-95,Y2-95],[X2-95,AY+95]],HD=5,SURE=50;let I,t;const say=i=>I.filter(q=>q.ev==i).length,yuva=(i,k)=>{const a=k/6*TP+.5;return k>5?EV[i]:[EV[i][0]+Math.cos(a)*56,EV[i][1]+Math.sin(a)*52]};
 const birak=(o,vx,vy)=>{for(const q of I)if(q.o==o){q.o=null;q.x=kis(o.x+(vx||0)*.12,AX+30,X2-30);q.y=kis(o.y+(vy||0)*.12,AY+40,Y2-30);q.bk=.5}};
 return{id:'zula',ad:'Zula',nasil:'Simitleri köşene taşı, rakibin zulasından çal. Beşi toplayan kazanır.',tip:'Topla, çal',tur:'kapis',bg:'zula',kol:true,
 kur(){t=0;kur0();O.forEach((o,i)=>{o.x=EV[i][0];o.y=EV[i][1]+10});I=[];for(let k=0;k<9;k++){const a=k/9*TP;I.push({x:800+Math.cos(a)*105,y:370+Math.sin(a)*100,ev:-1,o:null,bk:0})}},
 adim(dt,oy){if(!oy)return;t+=dt;for(const q of I)q.bk=Math.max(0,q.bk-dt);
  for(const o of O){o.bk=Math.max(0,o.bk-dt);o.sr=Math.max(0,o.sr-dt);const el=I.filter(q=>q.o==o)[0];
   if(!o.insan){o.bz-=dt;if(el)git(o,EV[o.i][0],EV[o.i][1],E);else{if(o.bz<0||!o.hd||o.hd.o||o.hd.ev==o.i){o.bz=rnd(.7,1.5);let m=1e9;o.hd=null;for(const q of I)if(!q.o&&q.ev!=o.i){const p=uz(q.x-o.x,q.y-o.y)-(q.ev>=0?say(q.ev)*z3(10,40,75):0)+rnd(0,z3(300,120,40));if(p<m){m=p;o.hd=q}}}if(o.hd)git(o,o.hd.x,o.hd.y,E,z3(.86,.95,1));else git(o,EV[o.i][0],EV[o.i][1],E)}
    if(!o.bk){const h=yak(o);if(h&&uz(h.x-o.x,h.y-o.y)<84&&(I.some(q=>q.o==h)||el)&&Math.random()<dt*z3(1,3,6))this.bas(o)}}
   yuru(o,dt,el?248:290);itE(o,24,E);sinir(o,26,40);
   if(el){el.x=o.x;el.y=o.y;if(uz(o.x-EV[o.i][0],o.y-EV[o.i][1])<92){el.o=null;el.ev=o.i;const k=say(o.i)-1,p=yuva(o.i,k);el.x=p[0];el.y=p[1];puanS();uc('+1',o.x,o.y-110,'#fff',o.t.r);A.tazele();if(say(o.i)>=HD)return bitti(sirala(q=>say(q.i)))}}
   else if(!o.sr)for(const q of I)if(!q.o&&!q.bk&&q.ev!=o.i&&uz(q.x-o.x,q.y-o.y)<42){if(q.ev>=0){const e=q.ev;q.ev=-1;q.o=o;I.filter(z=>z.ev==e).forEach((z,k)=>{const p=yuva(e,k);z.x=p[0];z.y=p[1]});if(O[e].insan)A.titre(40);A.tazele()}q.ev=-1;q.o=o;ton(520,760,.08,.22,'triangle');break}}
  ayir(O,50);if(t>SURE)bitti(sirala(o=>say(o.i)*10+(I.some(q=>q.o==o)?1:0)))},
 ciz(){for(const q of I)if(!q.o){golge(q.x,q.y+14,.24);es('simit',q.x,q.y+(q.ev<0?Math.sin(saat()*4+q.x)*3:0),.4)}for(const o of O.slice().sort((a,b)=>a.y-b.y)){const e=I.some(q=>q.o==o);kisi(o,.45,e&&!o.sr?(uz(o.vx,o.vy)>60?'c'+((saat()*9|0)%2):'c0'):null);if(e)es('simit',o.x+30*o.yn,o.y-50,.42)}const k=Math.max(0,SURE-t);yazi(Math.ceil(k)+'',800,28,k<6?56:42,k<6?'#F0504A':'#fff','#141B2D')},
 bas(o){if(o.bk||o.sr)return;o.bk=1.15;const v=I.some(q=>q.o==o);halkaA(o);ton(260,120,.14,.4,'triangle');hisir(.08,.4,1500);for(const q of O)if(q!=o){const dx=q.x-o.x,dy=q.y-o.y,d=uz(dx,dy)||1;if(d<98){q.sr=.55;q.vx=dx/d*560;q.vy=dy/d*560;birak(q,q.vx,q.vy);q.x+=dx/d*16;q.y+=dy/d*16;vurS();parla((o.x+q.x)/2,(o.y+q.y)/2-40,.7);if(q.insan)A.titre(40)}}},dur:o=>say(o.i)+' / '+HD};
 function halkaA(o){for(let i=0;i<7;i++){const a=i/7*TP;at('t','toz',o.x+Math.cos(a)*30,o.y+Math.sin(a)*18,Math.cos(a)*170,Math.sin(a)*100,.35,.4,0,0)}}})();

/* ================= IŞIK YOLU ================= */
const isik=(()=>{const S=4,W=AW/S,H=AH/S;let t,D,Z,cv,c,cv2;
 const bak=(x,y,o)=>{if(x<AX+8||x>X2-8||y<AY+8||y>Y2-8)return true;const k=((y-AY)/S|0)*W+((x-AX)/S|0),d=D[k];return d&&!(d==o.i+1&&t-Z[k]<.3)};
 const izle=(o,x0,y0)=>{const R=['#FF6A62','#4FA0FF','#FFC04A','#36DB91'][o.i];c.strokeStyle=R;c.lineWidth=9*.75;c.lineCap='round';c.beginPath();c.moveTo((x0-AX)*.75,(y0-AY)*.75);c.lineTo((o.x-AX)*.75,(o.y-AY)*.75);c.stroke();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;c.stroke();const n=Math.ceil(uz(o.x-x0,o.y-y0)/3)+1;for(let i=0;i<=n;i++){const X=(L(x0,o.x,i/n)-AX)/S|0,Y=(L(y0,o.y,i/n)-AY)/S|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(Y+b)*W+X+a;if(X+a>=0&&X+a<W&&Y+b>=0&&Y+b<H){D[k]=o.i+1;Z[k]=t}}}};
 return{id:'isik',ad:'Işık Yolu',nasil:'Arkanda ışıktan duvar bırakırsın. Çarpan yanar. Basınca zıpla.',tip:'Sür, kapat',tur:'surus',bg:'izgara',kol:true,
 kur(){t=0;kur0();D=new Uint8Array(W*H);Z=new Float32Array(W*H);cv=tuval(765,480);c=cv.getContext('2d');O.forEach(o=>{o.ac=o.i<2?0:PI;o.zp=0;o.jx=Math.cos(o.ac)})},
 adim(dt,oy){if(!oy)return;t+=dt;const v=Math.min(330,185+t*4);for(const o of canli()){o.bk=Math.max(0,o.bk-dt);o.zp=Math.max(0,o.zp-dt);
   if(!o.insan){let m=-1,b=o.ac;for(let k=-5;k<=5;k++){const a=o.ac+k*.28;let d=0;while(d<z3(200,330,420)&&!bak(o.x+Math.cos(a)*(16+d),o.y+Math.sin(a)*(16+d),o))d+=12;const p=d-Math.abs(k)*z3(5,4,3)+rnd(0,z3(26,12,6));if(p>m){m=p;b=a}}o.jx=Math.cos(b);o.jy=Math.sin(b);let d=0;while(d<70&&!bak(o.x+Math.cos(o.ac)*(14+d),o.y+Math.sin(o.ac)*(14+d),o))d+=8;if(d<34&&!o.bk&&Math.random()<z3(.05,.2,.6))this.bas(o)}
   if(uz(o.jx,o.jy)>.2)o.ac+=kis(fark(Math.atan2(o.jy,o.jx),o.ac)*9,-5.2,5.2)*dt;const x=o.x,y=o.y;o.x+=Math.cos(o.ac)*v*dt;o.y+=Math.sin(o.ac)*v*dt;const dis=o.x<AX+9||o.x>X2-9||o.y<AY+9||o.y>Y2-9;if(!o.zp)izle(o,x,y);
   if(dis||!o.zp&&(bak(o.x+Math.cos(o.ac)*13,o.y+Math.sin(o.ac)*13,o)||bak(o.x+Math.cos(o.ac+.7)*11,o.y+Math.sin(o.ac+.7)*11,o))){patS();sars(12);parla(o.x,o.y,1.3);for(let i=0;i<14;i++)at('k',[o.t.r,'#fff'][i%2],o.x,o.y,rnd(-300,300),rnd(-300,200),rnd(.5,1),rnd(.7,1.4),rnd(-9,9),300);ele(o)}}
  0},
 ciz(){resimCiz(cv,AX,AY,AW,AH);for(const o of canli()){const h=o.zp?Math.sin((1-o.zp/.5)*PI)*34:0;if(h)golge(o.x,o.y+6,.3);es('araba'+o.i,o.x,o.y-h,.74,o.ac);kafa(o,o.x-Math.cos(o.ac)*3,o.y-6-h,.31);o.px=o.x;o.py=o.y}},
 bas(o){if(o.bk)return;o.bk=3.4;o.zp=.5;ton(300,900,.2,.25,'triangle')},dur:o=>o.bk?'Zıplama '+Math.ceil(o.bk):'Zıplama hazır',hedef:o=>[o.x,o.y],vurul(o,k){o.ac+=(Math.random()<.5?-1:1)*.7}}})();

/* ================= YAKAR TOP ================= */
const yakar=(()=>{let T;return{id:'yakar',ad:'Yakar Top',nasil:'Topu al, basıp fırlat. Üstüne gelirken basarsan tutarsın.',tip:'Yürü, fırlat',tur:'top',bg:'yakar',kol:true,top:true,
 kur(){kur0(3);T=[[800,370],[800,200],[800,540]].map(p=>({x:p[0],y:p[1],vx:0,vy:0,z:0,o:null,at:null,r:0}));O.forEach(o=>{o.tut=0;o.fr=0;o.gec=0})},
 adim(dt,oy){for(const o of O)o.fr=Math.max(0,o.fr-dt);if(!oy)return;
  for(const o of canli()){o.sr=Math.max(0,o.sr-dt);o.tut=Math.max(0,o.tut-dt);o.bk=Math.max(0,o.bk-dt);o.dok=Math.max(0,o.dok-dt);const el=T.filter(b=>b.o==o)[0];if(el)o.gec+=dt;
   if(!o.insan){o.bz-=dt;const tehlike=T.filter(b=>b.at&&b.at!=o&&uz(b.vx,b.vy)>300&&(o.x-b.x)*b.vx+(o.y-b.y)*b.vy>0&&uz(b.x-o.x,b.y-o.y)<260)[0];if(tehlike){const n=uz(tehlike.vx,tehlike.vy),k=((o.x-tehlike.x)*-tehlike.vy+(o.y-tehlike.y)*tehlike.vx)>0?1:-1;o.jx=-tehlike.vy/n*k;o.jy=tehlike.vx/n*k;if(!el&&!o.bk&&uz(tehlike.x-o.x,tehlike.y-o.y)<110&&Math.random()<dt*z3(1,3,7))this.bas(o)}
    else if(el){const h=yak(o,q=>!q.dok)||yak(o),a=Math.atan2(h.y-o.y,h.x-o.x),d=uz(h.x-o.x,h.y-o.y);if(d>z3(230,300,360))git(o,h.x,h.y);else{o.jx=Math.cos(a)*.3;o.jy=Math.sin(a)*.3}if(o.gec>z3(1.9,1.35,.6)&&d<430&&o.bz<0){o.ac+=rnd(-1,1)*z3(.3,.18,.05);const j0=o.jx,j1=o.jy;o.jx=o.jy=0;this.bas(o);o.jx=j0;o.jy=j1;o.bz=rnd(.6,1.4)}}
    else{let m=1e9,h=null;for(const b of T)if(!b.o&&!b.at){const d=uz(b.x-o.x,b.y-o.y);if(d<m){m=d;h=b}}if(h)git(o,h.x,h.y);else{if(o.hx==null||o.bz<0){o.bz=rnd(.6,1.4);o.hx=rnd(AX+80,X2-80);o.hy=rnd(AY+90,Y2-70)}git(o,o.hx,o.hy,null,.7)}}}
   yuru(o,dt,el?250:285);sinir(o,28,44);if(el){el.x=o.x+30*o.yn;el.y=o.y-6}else if(!o.sr)for(const b of T)if(!b.o&&!b.at&&uz(b.x-o.x,b.y-o.y)<44){b.o=o;o.gec=0;ton(420,560,.07,.2,'triangle');break}}
  for(const o of O)if(o.el)for(const b of T)if(b.o==o){b.o=null}
  ayir(canli(),52);
  for(const b of T){if(b.o)continue;const v=uz(b.vx,b.vy);if(b.at&&v<330)b.at=null;const f=Math.exp(-dt*(b.at?.5:1.9));b.vx*=f;b.vy*=f;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=v*dt/14;const n=sinir(b,20);if(n){const d=b.vx*n[0]+b.vy*n[1];if(d<0){b.vx-=1.8*d*n[0];b.vy-=1.8*d*n[1];if(v>120)ton(240,160,.06,.3,'triangle')}}
   if(b.at)for(const o of canli())if(o!=b.at&&!o.dok&&uz(b.x-o.x,b.y-(o.y-10))<42){if(o.tut&&!T.some(q=>q.o==o)){b.o=o;b.at=null;b.vx=b.vy=0;o.gec=0;puanS();uc('Tuttu',o.x,o.y-120,'#fff',o.t.k);break}o.can--;o.dok=1.2;o.sr=.5;o.vx=b.vx*.5;o.vy=b.vy*.5;b.vx*=-.35;b.vy*=-.35;b.at=null;vurS();sars(9);parla(b.x,b.y-26,.9);if(o.insan)A.titre(60);A.tazele();if(o.can<=0)ele(o);break}}
  sonKalan()},
 ciz(){const L0=canli().map(o=>({y:o.y,o})).concat(T.filter(b=>!b.o).map(b=>({y:b.y,b})));L0.sort((a,b)=>a.y-b.y);const tp=(x,y,b,k)=>es('top'+((b.r*2|0)%4+4)%4,x,y,k||.56);for(const q of L0){if(q.b){const b=q.b;golge(b.x,b.y+16,.2);if(b.at)cizgi(b.x-b.vx*.05,b.y-b.vy*.05,b.x,b.y,'rgba(255,255,255,.55)',20);tp(b.x,b.y,b)}else{const o=q.o,b=T.filter(b=>b.o==o)[0];if(o.dok&&!o.sr&&(saat()*14|0)%2)continue;kisi(o,.48,o.fr?'f1':b&&!o.sr?(uz(o.vx,o.vy)>60?'c'+((saat()*9|0)%2):'c0'):null);if(b){tp(o.x+34*o.yn,o.y-50,b,.6);const a=nisan(o,.45);for(let i=0;i<5;i++)elips(o.x+Math.cos(a)*(64+i*24),o.y+Math.sin(a)*(64+i*24),6-i*.7,6-i*.7,'rgba(255,255,255,.8)')}if(o.tut)halka(o.x,o.y-40,46,50,'#fff',5)}}},
 bas(o){const b=T.filter(b=>b.o==o)[0];if(b){const a=nisan(o,.45);b.o=null;b.at=o;b.x=o.x+Math.cos(a)*40;b.y=o.y+Math.sin(a)*40;b.vx=Math.cos(a)*860;b.vy=Math.sin(a)*860;o.fr=.28;o.yn=Math.cos(a)>=0?1:-1;ton(300,140,.12,.4,'triangle');hisir(.1,.4,2400)}else if(!o.bk&&!o.sr){o.tut=.38;o.bk=1.1;ton(600,820,.07,.15,'triangle')}},dur:can,hedef:hedefY,vurul(o){o.sr=.55}}})();

/* ================= ÇÖKEN ZEMİN ================= */
const coken=(()=>{const NX=11,NY=7,TW=AW/NX,TH=88,OY=AY+8;let K,t;const kr2=(x,y)=>{const i=Math.floor((x-AX)/TW),j=Math.floor((y-OY)/TH);return i<0||j<0||i>=NX||j>=NY?null:K[j*NX+i]},sag=k=>k&&k.d<.7;
 return{id:'coken',ad:'Çöken Zemin',nasil:'Bastığın karo düşer, hep hareket et. Basınca zıpla.',tip:'Yürü, zıpla',tur:'kapis',bg:'ucurum',kol:true,
 kur(){t=0;K=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)K.push({i,j,d:0,b:0});kur0();O.forEach(o=>{o.x=AX+TW*(o.i<2?1.5:NX-1.5);o.y=OY+TH*(o.i==0||o.i==3?1.6:NY-1.4);o.zp=0;o.du=0})},
 adim(dt,oy){for(const o of O)if(o.du)o.du+=dt;if(!oy)return;t+=dt;if(Math.random()<dt*(t-6)*.1){const k=K[Math.random()*K.length|0];if(!k.b)k.b=1}for(const k of K)if(k.b){k.d+=dt*(k.d<.7?(.85+t*.012):1.4)}
  for(const o of canli()){o.bk=Math.max(0,o.bk-dt);o.zp=Math.max(0,o.zp-dt);o.sr=Math.max(0,o.sr-dt);
   if(!o.insan){o.bz-=dt;const s=kr2(o.x,o.y),yer=o.hd&&sag(o.hd)&&!o.hd.b;if(!yer||o.bz<0||s==o.hd){o.bz=rnd(.4,.9);let m=-1e9;for(const k of K){if(k.b||k==s)continue;const x=AX+(k.i+.5)*TW,y=OY+(k.j+.6)*TH,d=uz(x-o.x,y-o.y);if(d>330)continue;let kom=0;for(const q of K)if(!q.b&&Math.abs(q.i-k.i)<2&&Math.abs(q.j-k.j)<2)kom++;let bos=0;for(let u=1;u<6;u++)if(!sag(kr2(L(o.x,x,u/6),L(o.y,y,u/6))))bos++;const p=kom*9-d*.16-bos*z3(8,26,34)+rnd(0,z3(50,22,9));if(p>m){m=p;o.hd=k}}}if(o.hd){const x=AX+(o.hd.i+.5)*TW,y=OY+(o.hd.j+.6)*TH;git(o,x,y);const a=Math.atan2(y-o.y,x-o.x),n=kr2(o.x+Math.cos(a)*34,o.y+Math.sin(a)*34);if(!sag(n)&&!o.zp&&!o.bk&&Math.random()<z3(.5,.85,1))this.bas(o)}}
   yuru(o,dt,o.zp?330:262,o.zp?4:12);sinir(o,14,18);if(!o.zp){const k=kr2(o.x,o.y);if(k&&!k.b){k.b=1;ton(260,220,.04,.1,'triangle')}if(!sag(k)&&canli().length>1){o.du=.001;o.dx=o.x;o.dy=o.y;dusS();ele(o)}}}
  ayir(canli(),46);0},
 ciz(){for(const o of O)if(o.du&&o.du<.75)ham(o,'j1',o.dx,o.dy+o.du*o.du*560,.46*(1-o.du*.75),o.yn,o.du*3);for(const k of K){if(k.d>1.25)continue;const u=Math.max(0,k.d-.7)/.55,x=AX+k.i*TW,y=OY+k.j*TH+u*u*150,m=1-u*.35,w=(TW-6)*m,h=(TH-6)*m,X=x+3+(TW-6-w)/2+(k.b&&k.d<.7?Math.sin(k.d*70)*2:0);g.globalAlpha=1-u;kutuY(X,y+14,w,h+4,10,k.b?'#8A4B2A':'#4C6488');kutuY(X,y,w,h,10,k.b?(k.d>.4?'#E07A4A':'#F0A25C'):(k.i+k.j)%2?'#E9EEF5':'#D3DDE9');kutuY(X+6,y+5,w-12,5,2.5,'rgba(255,255,255,.55)');if(k.b){cizgi(X+w*.2,y+h*.25,X+w*.45,y+h*.5,'#7A3A1C',4);cizgi(X+w*.45,y+h*.5,X+w*.35,y+h*.8,'#7A3A1C',4);cizgi(X+w*.45,y+h*.5,X+w*.8,y+h*.4,'#7A3A1C',4)}g.globalAlpha=1}
  for(const o of canli().sort((a,b)=>a.y-b.y)){const h=o.zp?Math.sin((1-o.zp/.52)*PI)*70:0;kisi(o,.46,h?(o.zp>.26?'j0':'j1'):null,h)}},
 bas(o){if(o.bk||o.zp)return;o.zp=.52;o.bk=.95;ton(340,700,.13,.2,'triangle')},dur:o=>'Ayakta',hedef:o=>[o.x,o.y-30],vurul(o){o.sr=.4}}})();

/* ================= DÖRT KALE ================= */
const kale=(()=>{let T,t,cift=0;const KL=o=>[o.i<2?300:1300,o.i==0||o.i==3?207:525];const yeni=b=>{b.x=800;b.y=366;b.vx=b.vy=0;b.b=.8;b.son=null};
 return{id:'kale',ad:'Dört Kale',nasil:'Kaleni koru, rakibe gol at. Basınca şut. Üç gol yiyen elenir.',tip:'Yürü, şut çek',tur:'top',bg:'kale',kol:true,top:true,
 kur(){t=0;cift=0;kur0(3);T=[{r:0}];yeni(T[0]);O.forEach(o=>{const k=KL(o);o.x=k[0]+(o.i<2?110:-110);o.y=k[1]+10;o.sut=0})},
 adim(dt,oy){for(const o of O)o.sut=Math.max(0,o.sut-dt);if(!oy)return;t+=dt;if(t>24&&!cift){cift=1;uc('GOLLER ÇİFT!',800,180,'#FFC04A','#141B2D');ses('duduk')}if(t>(T.length<2?6:17)&&T.length<3){const b={r:0};yeni(b);T.push(b)}
  for(const o of canli()){o.sr=Math.max(0,o.sr-dt);o.bk=Math.max(0,o.bk-dt);
   if(!o.insan){const k=KL(o);let b=T[0],m=1e9;for(const q of T){const d=uz(q.x-k[0],q.y-k[1]);if(d<m){m=d;b=q}}const x=b.x+b.vx*.18,y=b.y+b.vy*.18,ben=uz(x-o.x,y-o.y),enY=canli().every(q=>q==o||uz(x-q.x,y-q.y)>ben-20);let H=o.hd;if(!H||H.el||(o.bz-=dt)<0){o.bz=rnd(1.5,3);const c=canli().filter(q=>q!=o);H=o.hd=c.sort((a,b)=>a.can-b.can+rnd(-1.5,1.5))[0]}const hk=KL(H),a=Math.atan2(hk[1]-y,hk[0]-x);
     if(m<330||enY&&m<700||T.length>1&&ben<200){const px=x-Math.cos(a)*40,py=y-Math.sin(a)*40,d=git(o,px,py,null,z3(.82,.93,1));if(ben<66){o.jx=Math.cos(a);o.jy=Math.sin(a);if(Math.abs(fark(Math.atan2(b.y-o.y,b.x-o.x),a))<z3(1.3,.9,.7)&&!o.bk)this.bas(o)}}else git(o,k[0]+(o.i<2?80:-80),kis(y,k[1]-90,k[1]+90),null,z3(.55,.68,.85))}
   yuru(o,dt,295);o.x=kis(o.x,318,1282);o.y=kis(o.y,92,664)}
  ayir(canli(),52);
  for(const b of T){if(b.b>0){b.b-=dt;continue}const n=3;for(let k=0;k<n;k++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;for(const o of canli()){const dx=b.x-o.x,dy=b.y-(o.y-6),d=uz(dx,dy)||1;if(d<44){const nx=dx/d,ny=dy/d;b.x=o.x+nx*44;b.y=o.y-6+ny*44;const v=b.vx*nx+b.vy*ny,h=o.vx*nx+o.vy*ny;if(v<h+30){b.vx+=nx*(h*1.18+30-v*1.1);b.vy+=ny*(h*1.18+30-v*1.1);b.son=o;if(h-v>150)ton(240,170,.06,.35,'triangle')}}}
    if(b.y<74&&b.vy<0||b.y>658&&b.vy>0){b.vy*=-.8;ton(300,220,.05,.2,'triangle');b.y=kis(b.y,74,658)}
    const s=b.x<308?1:b.x>1292?-1:0;if(s){const o=O.filter(o=>(o.i<2?1:-1)==s&&(b.y<366)==(o.i==0||o.i==3))[0];if(o.el||b.y>338&&b.y<394){if(b.vx*s<0)b.vx*=-.8;b.x=s>0?309:1291}else if(s>0?b.x<292:b.x>1308){o.can=Math.max(0,o.can-(cift?2:1));sars(12);hisir(.3,.8,2600);ses('duduk');for(let i=0;i<18;i++)at('k',[o.t.r,'#fff'][i%2],b.x,b.y,rnd(-60,280)*s,rnd(-300,120),rnd(.6,1.2),rnd(.8,1.3),rnd(-8,8),500);uc('GOL',800,250,'#fff',(b.son&&b.son!=o?b.son:o).t.k);if(o.insan)A.titre(70);A.tazele();if(o.can<=0)ele(o);yeni(b);break}}}
   const f=Math.exp(-dt*.55);b.vx*=f;b.vy*=f;const v=uz(b.vx,b.vy);if(v>1200){b.vx*=1200/v;b.vy*=1200/v}b.r+=v*dt/16;if(v<12&&(b.x<340||b.x>1260)&&(b.y<100||b.y>630)){b.vx=(800-b.x)*.3;b.vy=(366-b.y)*.3}}
  sonKalan();if(t>75&&canli().length>1)bitti(sirala(o=>o.el?-1e4+o.el:o.can*10+Math.random()))},
 ciz(){for(const o of O)if(o.el){const x=o.i<2?296:1304,y=o.i==0||o.i==3?74:392;for(let i=0;i<5;i++)hap(x-16,y+4+i*53,32,46,'#8A5A34');hap(x-9,y+10,8,240,'#B98250')}
  const L0=canli().map(o=>({y:o.y,o})).concat(T.map(b=>({y:b.y,b})));L0.sort((a,b)=>a.y-b.y);for(const q of L0){if(q.b){const b=q.b,k=b.b>0?1+Math.abs(Math.sin(b.b*9))*.15:1;golge(b.x,b.y+17,.22);if(cift)halka(b.x,b.y-4,32,32,'#FFC04A',7);es('top'+((b.r*2|0)%4+4)%4,b.x,b.y-4,.58*k)}else{const o=q.o;kisi(o,.5,o.sut?'t2':null)}}},
 bas(o){if(o.bk||o.sr)return;o.bk=.45;o.sut=.2;const a=yon(o);let v=0;for(const b of T)if(!(b.b>0)&&uz(b.x-o.x,b.y-o.y+6)<84){const c=Math.cos(a),s=Math.sin(a);b.vx=c*1080;b.vy=s*1080;b.x=o.x+c*48;b.y=o.y-6+s*48;b.son=o;v=1}if(v){ton(230,90,.14,.8,'triangle');hisir(.06,.5,2200);parla(o.x+Math.cos(a)*48,o.y+Math.sin(a)*48,.6)}else ton(300,360,.05,.12,'triangle')},dur:can,hedef:hedefY,vurul(o){o.sr=.6}}})();

/* ================= MİNDER ================= */
const minder=(()=>{let t,Y;const CX=800,CY=404,B=.62,ek=o=>[CX+o.x,CY+o.y*B];
 return{id:'minder',ad:'Minder',nasil:'Sürükle, rakibini it. Basınca atıl. Minderden düşen elenir.',tip:'Yürü, it',tur:'kapis',bg:'minder',kol:true,
 kur(){t=0;Y=440;kur0();O.forEach((o,i)=>{const a=[-2.45,2.45,.7,-.7][i];o.x=Math.cos(a)*270;o.y=Math.sin(a)*270;o.ac=a+PI;o.du=0;o.dv=0})},
 adim(dt,oy){for(const o of O)if(o.du)o.du+=dt;if(!oy)return;t+=dt;Y=Math.max(170,440-t*6.4);const C=canli();
  for(const o of C){o.bk=Math.max(0,o.bk-dt);o.sr=Math.max(0,o.sr-dt);o.dv=Math.max(0,o.dv-dt);const r=uz(o.x,o.y);
   if(!o.insan){o.bz-=dt;let h=null,m=1e9;for(const q of C)if(q!=o){const d=uz(q.x-o.x,q.y-o.y)-uz(q.x,q.y)*.5;if(d<m){m=d;h=q}}if(r>Y*z3(.86,.76,.7)||!h){const n=uz(o.x,o.y)||1;o.jx=-o.x/n;o.jy=-o.y/n;if(r>Y*.94&&!o.bk&&Math.random()<dt*z3(1,4,9))this.bas(o)}else{const dx=h.x+h.vx*.15-o.x,dy=h.y+h.vy*.15-o.y,d=uz(dx,dy)||1,v=z3(.75,.9,1);o.jx=dx/d*v;o.jy=dy/d*v;const dis=(h.x*dx+h.y*dy)/(uz(h.x,h.y)||1)/d;if(d<175&&!o.bk&&dis>z3(-.6,-.1,.1)&&Math.random()<dt*z3(1.4,3,7))this.bas(o)}}
   const k=o.sr?0:1,q=Math.exp(-dt*(o.dv?1.2:3.4));o.vx=o.vx*q+o.jx*1010*k*dt;o.vy=o.vy*q+o.jy*1010*k*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(Math.abs(o.jx)>.15)o.yn=o.jx>0?1:-1;if(uz(o.jx,o.jy)>.2)o.ac=Math.atan2(o.jy,o.jx)}
  ayir(C,98,(a,b,nx,ny)=>{const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v>0){const k=v*1.1+(a.dv?90:0)+(b.dv?90:0),ka=b.dv&&!a.dv?1.25:a.dv&&!b.dv?.35:.8,kb=a.dv&&!b.dv?1.25:b.dv&&!a.dv?.35:.8;a.vx-=nx*k*ka;a.vy-=ny*k*ka;b.vx+=nx*k*kb;b.vy+=ny*k*kb;if(v>150){if(a.dv!=b.dv)(a.dv?b:a).sr=.3;vurS();sars(Math.min(12,v/60));parla(CX+(a.x+b.x)/2,CY+(a.y+b.y)/2*B-60,.7)}}});
  C.sort((a,b)=>uz(b.x,b.y)-uz(a.x,a.y));for(const o of C)if(uz(o.x,o.y)>Y+14&&canli().length>1){o.du=.001;o.dx=CX+o.x;o.dy=CY+o.y*B;dusS();ele(o)}0},
 ciz(){const dus=on=>{for(const o of O)if(o.du&&o.du<.8&&(o.dy>=CY)==on)ham(o,'d1',o.dx+o.vx*o.du*.5,o.dy+o.du*o.du*760,.56*(1-o.du*.5),o.yn,o.du*4*o.yn)};dus(false);
  elips(CX,CY+20,Y+16,(Y+16)*B,'#14284A');elips(CX,CY,Y+16,(Y+16)*B,'#1F4F91');elips(CX,CY,Y-2,(Y-2)*B,'#F3F6FB');elips(CX,CY,Y-12,(Y-12)*B,'#2F74C4');elips(CX,CY,Y*.5,Y*.5*B,'#F3F6FB');elips(CX,CY,Y*.5-8,(Y*.5-8)*B,'#F5A524');
  for(const o of canli().sort((a,b)=>a.y-b.y)){const[x,y]=ek(o),h=uz(o.vx,o.vy);golge(x,y,.44);halka(x,y,50,31,o.t.r,7);if(!o.bk&&!o.sr)A.ok(x,y,o.ac,B,56,o.t.r);kr(o,o.sr?'d1':h>70?kos(8+h/40):dur(o),x,y,.56,o.yn,o.dv?.22*o.yn:0)}dus(true)},
 bas(o){if(o.bk||o.sr)return;o.bk=1.25;o.dv=.3;const a=yon(o);o.vx+=Math.cos(a)*600;o.vy+=Math.sin(a)*600;const[x,y]=ek(o);toz(x,y);ton(300,620,.12,.25,'triangle')},dur:o=>o.bk?'Bekle':'Atıl',hedef:o=>{const[x,y]=ek(o);return[x,y-50]},vurul(o,k){o.vx+=k*260;o.sr=.3}}})();

/* ================= TÜF TÜF ================= */
const tuf=(()=>{const E=eng.tuf;let K,G,gt;
 return{id:'tuf',ad:'Tüf Tüf',nasil:'Sıraların arasında gez, basıp kâğıt topu üfle. Siperi kullan.',tip:'Yürü, üfle',tur:'kapis',bg:'sinif',kol:true,
 kur(){kur0(4);K=[];G=[];gt=5;O.forEach(o=>{o.mr=3;o.dl=0;o.uf=0;o.klk=0;o.ucl=0;o.hzl=0})},
 adim(dt,oy){for(const o of O)o.uf=Math.max(0,o.uf-dt);if(!oy)return;gt-=dt;if(gt<=0&&G.length<2){gt=rnd(5,8);G.push({x:rnd(AX+90,X2-90),y:[120,300,460,650][Math.random()*4|0],n:['gUclu','gHiz','gKalkan'][Math.random()*3|0]})}
  for(const o of canli()){o.sr=Math.max(0,o.sr-dt);o.bk=Math.max(0,o.bk-dt);o.dok=Math.max(0,o.dok-dt);o.hzl=Math.max(0,o.hzl-dt);if(o.mr<3){o.dl+=dt;if(o.dl>1.25){o.dl=0;o.mr++;A.tazele()}}
   if(!o.insan){o.bz-=dt;const h=yak(o),d=uz(h.x-o.x,h.y-o.y),gg=gor(o.x,o.y-10,h.x,h.y-10,E),kc=K.filter(k=>k.o!=o&&(o.x-k.x)*k.vx+(o.y-k.y)*k.vy>0&&uz(k.x-o.x,k.y-o.y)<190)[0];if(kc){const n=uz(kc.vx,kc.vy),q=((o.x-kc.x)*-kc.vy+(o.y-kc.y)*kc.vx)>0?1:-1;o.jx=-kc.vy/n*q*z3(.5,.8,1);o.jy=kc.vx/n*q*z3(.5,.8,1)}
     else if(gg&&d<z3(330,420,520)&&o.mr){const a=Math.atan2(h.y-o.y,h.x-o.x);if(o.bz<0){o.jx=Math.cos(a);o.jy=Math.sin(a);o.ac=a+rnd(-1,1)*z3(.5,.42,.05);this.bas(o);o.bz=z3(2.6,1.7,.8)*rnd(.6,1.4);o.yan=Math.random()<.5?1:-1}else{o.jx=-Math.sin(a)*(o.yan||1)*.8;o.jy=Math.cos(a)*(o.yan||1)*.8}}
     else{const e=G[0];if(e&&uz(e.x-o.x,e.y-o.y)<380)git(o,e.x,e.y,E);else if(!o.mr){if(o.hx==null||uz(o.hx-o.x,o.hy-o.y)<40){o.hx=rnd(AX+60,X2-60);o.hy=rnd(AY+80,Y2-50)}git(o,o.hx,o.hy,E)}else git(o,h.x,h.y,E)}}
   yuru(o,dt,o.hzl?380:262);itE(o,23,E);sinir(o,26,42);for(const e of G)if(!e.b&&uz(e.x-o.x,e.y-o.y)<46){e.b=1;puanS();if(e.n=='gUclu')o.ucl=3;else if(e.n=='gHiz')o.hzl=6;else o.klk=1}}
  G=G.filter(e=>!e.b);ayir(canli(),50);
  for(const k of K){for(let i=0;i<4&&!k.b;i++){k.x+=k.vx*dt/4;k.y+=k.vy*dt/4;const p={x:k.x,y:k.y},n=itE(p,8,E,1)||sinir(p,8);if(n){if(k.s--<=0){k.b=1;toz(k.x,k.y);ton(300,200,.05,.2,'triangle');break}k.x=p.x;k.y=p.y;const d=k.vx*n[0]+k.vy*n[1];if(d<0){k.vx-=2*d*n[0];k.vy-=2*d*n[1]}ton(500,420,.03,.12,'triangle')}
    for(const o of canli())if(o!=k.o&&!o.dok&&uz(k.x-o.x,k.y-(o.y-8))<34){k.b=1;if(o.klk){o.klk=0;o.dok=.4;ton(900,1300,.12,.25,'triangle');parla(k.x,k.y-24,.7);break}o.can--;o.dok=.8;o.sr=.22;o.vx=k.vx*.4;o.vy=k.vy*.4;vurS();parla(k.x,k.y-24,.8);sars(5);if(o.insan)A.titre(45);A.tazele();if(o.can<=0)ele(o);break}}}
  K=K.filter(k=>!k.b);sonKalan()},
 ciz(){for(const e of G)es(e.n,e.x,e.y+Math.sin(saat()*4)*4,.9);for(const o of canli().sort((a,b)=>a.y-b.y)){if(o.dok&&!o.sr&&(saat()*16|0)%2)continue;const a=nisan(o,.42,E),h=uz(o.vx,o.vy);for(let i=0;i<4;i++)elips(o.x+Math.cos(a)*(58+i*24),o.y-8+Math.sin(a)*(58+i*24),5.5-i*.8,5.5-i*.8,o.mr?o.t.r:'rgba(20,27,45,.35)');kisi(o,.46,o.sr?null:o.uf?'u1':h>60?null:'u0');for(let i=0;i<3;i++)elips(o.x-16+i*16,o.y+22,5.5,5.5,i<o.mr?'#fff':'rgba(20,27,45,.45)');if(o.klk)halka(o.x,o.y-42,48,60,'#2BD48A',6);if(o.ucl)es('gUclu',o.x+34,o.y-116,.42)}
  for(const k of K){golge(k.x,k.y+20,.12);es('kagit',k.x,k.y-14,.9,k.x*.03)}},
 bas(o){if(o.bk||o.sr||!o.mr)return;const a=nisan(o,.42,E);o.mr--;o.bk=.24;o.uf=.16;o.dl=0;o.yn=Math.cos(a)>=0?1:-1;const at1=b=>K.push({o,x:o.x+Math.cos(b)*34,y:o.y-8+Math.sin(b)*34,vx:Math.cos(b)*760,vy:Math.sin(b)*760,s:1});at1(a);if(o.ucl){o.ucl--;at1(a-.2);at1(a+.2)}hisir(.09,.6,3200);ton(700,240,.08,.25,'triangle')},dur:can,hedef:hedefY,vurul(o){o.sr=.45}}})();
return[yaris,tank,carp,boya,bomba,zula,turlu(isik,3),yakar,turlu(coken,3),kale,turlu(minder,3),tuf]}
