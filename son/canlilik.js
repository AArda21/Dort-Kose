// Maçı canlandıran ortak katman: müzik, güç hediyeleri, izler, şok halkası, gezen gölgeler, son hız.
export function muzik(al){ // al(): {ac,cikis,acik,hiz}
 const N=f=>440*Math.pow(2,(f-69)/12),AK=[[48,60,64,67],[43,59,62,67],[45,57,60,64],[41,57,60,65]],EZGI=[0,-1,2,-1,1,2,3,-1,2,-1,1,-1,0,1,-1,2];
 let t=0,i=0,g=null,gac=null;
 const nota=(ac,f,z,s,v,tip,f2)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,z);if(f2)o.frequency.exponentialRampToValueAtTime(f2,z+s);a.gain.setValueAtTime(.001,z);a.gain.linearRampToValueAtTime(v,z+.008);a.gain.exponentialRampToValueAtTime(.001,z+s);o.connect(a);a.connect(g);o.start(z);o.stop(z+s+.02)};
 setInterval(()=>{const q=al();if(!q.ac||!q.acik||document.hidden||q.ac.state!='running'){t=0;return}const ac=q.ac;if(gac!=ac){gac=ac;g=ac.createGain();g.gain.value=.5;g.connect(q.cikis)}
  if(t<ac.currentTime)t=ac.currentTime+.05;const d=60/q.hiz/4;
  while(t<ac.currentTime+.3){const s=i%16,k=AK[(i/16|0)%4],oy=q.hiz>115;
   if(s%4==0&&oy)nota(ac,130,t,.14,.42,'sine',42);
   if(s%8==4&&oy)nota(ac,330,t,.07,.13,'square',120);
   if(s%2==1&&oy)nota(ac,7000,t,.025,.025,'square');
   if(s%4==0||s==6||s==14)nota(ac,N(k[0]-(s==14?-7:0)),t,d*1.8,oy?.2:.14,'triangle');
   const e=EZGI[(i/16|0)%2?(s+8)%16:s];if(e>=0&&(s%2==0))nota(ac,N(k[1+e%3]+(e==3?24:12)),t,d*1.7,oy?.07:.05,oy?'square':'triangle');
   t+=d;i++}},90)}

export function canlilik(A){
 const {O,elips,elipsG,elipsD,cizgi,halka,golge,rnd,saat,kutu,tuval,resimCiz,uc,ton,hisir,at,titre}=A;
 const IZ=tuval(800,370),ic=IZ.getContext('2d'),SOK=[];
 const GUCLU={yaris:1,tank:1,carp:1,zula:1,bomba:1,yakar:1,coken:1},IZLI={yaris:'araba',tank:'araba',carp:'araba',zula:'ayak',bomba:'ayak',yakar:'ayak'};
 let M=null,T=0,hediye=null,bek=6,silme=0,adim=0,kus=null,kusB=4;
 const YP=Array.from({length:12},(_,i)=>({x:(i*233)%1600,y:(i*131)%740,f:i*1.7,h:30+i%5*9}));
 const TUR=['hiz','buz','pat'],AD={hiz:'HIZ!',buz:'DONDUR!',pat:'İTTİR!'},RENK={hiz:'#FFC04A',buz:'#5CC8F5',pat:'#F0605A'};
 const uzak=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function al(o,h){const n=h.n;uc(AD[n],h.x,h.y-70,'#fff','#141B2D');ton(520,1320,.25,.3,'square');titre(30);SOK.push({x:h.x,y:h.y,t:0,c:RENK[n],r:170});
  if(n=='hiz'){o.gt=4.5;o.gk=1.45}else for(const q of O)if(q!=o&&!q.el){if(n=='buz'){q.gt=2.6;q.gk=.42}else{const dx=q.x-o.x,dy=q.y-o.y,d=Math.hypot(dx,dy)||1;q.vx=(q.vx||0)+dx/d*900;q.vy=(q.vy||0)+dy/d*900;q.x+=dx/d*46;q.y+=dy/d*46;q.sr=Math.max(q.sr||0,.35)}}
  if(n=='pat'){hisir(.3,.9,1800);A.sars(10)}}
 return{
  kur(m){M=m;T=0;hediye=null;bek=5;SOK.length=0;ic.clearRect(0,0,800,370);for(const o of O){o.gt=0;o.gk=1;o.hk=1}},
  sok(x,y,c,r){if(SOK.length<8)SOK.push({x,y,t:0,c:c||'#fff',r:r||95})},
  adim(dt,oy){for(const s of SOK)s.t+=dt*3.2;while(SOK.length&&SOK[0].t>=1)SOK.shift();T+=dt;
   for(const o of O){o.gt=Math.max(0,(o.gt||0)-dt);o.hk=o.gt?o.gk:1}
   if(!oy||!M)return;
   if(GUCLU[M.id]){if(hediye){hediye.t+=dt;for(const o of O)if(!o.el&&uzak(o,hediye)<58){al(o,hediye);hediye=null;bek=rnd(5,8);break}if(hediye&&hediye.t>9){hediye=null;bek=4}}
    else if((bek-=dt)<=0){const y=M.id=='yaris'?O.filter(o=>!o.el):null;let p=null;if(y){const q=y[Math.random()*y.length|0];p=[q.x+Math.cos(q.ac)*260,q.y+Math.sin(q.ac)*260];if(p[0]<160||p[0]>1440||p[1]<60||p[1]>690)p=null}else p=[rnd(440,1160),rnd(170,580)];if(p)hediye={x:p[0],y:p[1],t:0,n:TUR[Math.random()*3|0]};else bek=1}}
   const tip=IZLI[M.id];if(tip){if((silme+=dt)>.5){silme=0;ic.globalCompositeOperation='destination-out';ic.fillStyle='rgba(0,0,0,.09)';ic.fillRect(0,0,800,370);ic.globalCompositeOperation='source-over'}
    if((adim+=dt)>(tip=='araba'?.035:.13)){adim=0;for(const o of O){if(o.el||o.zp)continue;const lx=o.ix0,ly=o.iy0;o.ix0=o.x;o.iy0=o.y;if(lx==null)continue;const d=Math.hypot(o.x-lx,o.y-ly);if(d<3||d>80)continue;
       if(tip=='araba'){const nx=-(o.y-ly)/d*20,ny=(o.x-lx)/d*20;ic.strokeStyle='rgba(20,24,36,.2)';ic.lineWidth=4.5;ic.lineCap='round';for(const s of[1,-1]){ic.beginPath();ic.moveTo((lx+nx*s)/2,(ly+ny*s)/2);ic.lineTo((o.x+nx*s)/2,(o.y+ny*s)/2);ic.stroke()}}
       else{o.ad=-(o.ad||1);ic.fillStyle='rgba(20,24,36,.17)';ic.beginPath();ic.ellipse((o.x-(o.y-ly)/d*11*o.ad)/2,(o.y+(o.x-lx)/d*11*o.ad)/2,5,3.2,Math.atan2(o.y-ly,o.x-lx),0,6.3);ic.fill();if(Math.random()<.35)at('t','toz',o.x,o.y,0,-10,.35,.24,0,0)}}}}},
  alt(){if(M&&IZLI[M.id])resimCiz(IZ,0,0,1600,740)},
  ust(doruk){const s=saat();
   if(hediye){const h=hediye,y=h.y-26-Math.abs(Math.sin(h.t*4))*14,c=RENK[h.n],k=Math.min(1,h.t*5);golge(h.x,h.y+6,.32);halka(h.x,h.y+4,52+Math.sin(s*6)*6,22,c,5);elips(h.x,y,36*k,36*k,'#141B2D');elips(h.x,y,30*k,30*k,c);
    if(h.n=='hiz'){cizgi(h.x+7,y-19,h.x-8,y+3,'#fff',9);cizgi(h.x-8,y+3,h.x+7,y-3,'#fff',9);cizgi(h.x+7,y-3,h.x-8,y+19,'#fff',9)}else if(h.n=='buz')for(let a=0;a<3;a++){const q=a*1.047+s;cizgi(h.x-Math.cos(q)*18,y-Math.sin(q)*18,h.x+Math.cos(q)*18,y+Math.sin(q)*18,'#fff',6)}else for(let a=0;a<8;a++){const q=a*.785+s*2;cizgi(h.x+Math.cos(q)*7,y+Math.sin(q)*7,h.x+Math.cos(q)*21,y+Math.sin(q)*21,'#fff',6)}}
   for(const o of O)if(!o.el&&o.gt){if(o.gk>1){for(let i=0;i<3;i++){const q=s*7+i*2.1;elips(o.x+Math.cos(q)*44,o.y-20+Math.sin(q)*22,6,6,'#FFC04A')}}else halka(o.x,o.y-34,52,62,'rgba(92,200,245,.85)',7)}
   for(const q of SOK){const r=q.r*(.25+q.t*.75);g2(q,r)}
   // gezen bulut gölgesi, uçuşan yapraklar, ara sıra geçen kuş
   for(let i=0;i<3;i++){const x=((s*(16+i*7)+i*690)%2300)-350;elipsG(x,160+i*230,230,105,.05);elipsG(x+90,190+i*230,150,80,.04)}
   for(const p of YP){const x=(p.x+s*p.h)%1680-40,y=(p.y+s*p.h*.45+Math.sin(s*2+p.f)*18)%780-20;elipsD(x,y,9,4.5,s*2+p.f,p.f%3<1?'rgba(255,255,255,.55)':p.f%3<2?'rgba(255,192,74,.75)':'rgba(120,200,110,.7)')}
   if(!kus&&s>kusB){kus={t:s,y:rnd(90,400),n:2+(Math.random()*3|0)}}if(kus){const x=-120+(s-kus.t)*330;for(let i=0;i<kus.n;i++){const X=x-i*46,Y=kus.y+i*30+Math.sin(s*3+i)*8,k=Math.abs(Math.sin(s*9+i))*9;elipsG(X+24,Y+88,14,5,.12);cizgi(X-15,Y-k,X,Y,'#27324D',4.5);cizgi(X,Y,X+15,Y-k,'#27324D',4.5)}if(x>1800){kus=null;kusB=s+rnd(6,12)}}
   if(doruk){const a=.25+.2*Math.sin(s*9),c='rgba(240,80,74,'+a.toFixed(2)+')';kutu(0,0,1600,12,c);kutu(0,728,1600,12,c);kutu(0,12,12,716,c);kutu(1588,12,12,716,c)}}};
 function g2(q,r){if(q.t<1)halka(q.x,q.y,r,r*.62,q.c,12*(1-q.t)+1)}}
