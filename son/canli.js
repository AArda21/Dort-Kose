// Menülerin canlı sahneleri: dört köşe ana ekranı, giriş koşusu, karakter vitrini, kürsü. Birim: ekran yüksekliğinin yüzde biri (b).
import {ciz as isk} from './iskelet.js';
const PI2=Math.PI*2,kis=(x,a,b)=>x<a?a:x>b?b:x,eo=u=>1-Math.pow(1-kis(u,0,1),3),eb=u=>{u=kis(u,0,1);const c=1.35,q=u-1;return 1+(c+1)*q*q*q+c*q*q};
export default function(C){
const {cv,O,KADRO,RENK,RM}=C;let g=cv.getContext('2d',{alpha:false}),b0=0;const DN=['ako','pele','kurta','gece'],R={},OB={};let b=8,q=1,Wb=216,Hb=100,k=8,t=0,ad='',ts=0,giris=0,kim=0,vs=null,S=null,sev=-9,atla=[0,0,0,0].map((_,i)=>4+i*2.3),yk=false;
const rs=(n,e)=>{let m=R[n];if(!m){m=R[n]=new Image();m.src='v/'+n+(e||'.webp')}return m},hz=m=>m.complete&&m.naturalWidth;
const ob=(n,w,h,f)=>{const a=n+'|'+Math.round(w*k)+'|'+Math.round(h*k);let c=OB[a];if(!c){c=OB[a]=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));f(c.getContext('2d'),c.width,c.height)}return c};
const bas=(c,x,y)=>g.drawImage(c,Math.round(x*k),Math.round(y*k));
function olcu(W,H,B,kal){ol0=[W,H,B,kal];b=B;q=Math.min(Math.min(window.devicePixelRatio||1,1.7)*kal,1280/W)*kk;const w=Math.round(W*q),h=Math.round(H*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;for(const a in OB)delete OB[a]}k=b*q;Wb=W/b;Hb=H/b}
const kr=(o,f,x,y,ol,yon,r,sx,sy)=>{const G=o.g;if(G&&G.isk)isk(g,G,f,x,y,ol,(yon||1)*(sx||1),sy||1,r||0,0,0,k,t)};
const golge=(x,y,w,a)=>{g.fillStyle='rgba(24,26,56,'+a+')';g.beginPath();g.ellipse?g.ellipse(x*k,y*k,w*k,w*.17*k,0,0,PI2):g.arc(x*k,y*k,w*k*.4,0,PI2);g.fill()};
const par=p=>{g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0]*k,a[1]*k):g.moveTo(a[0]*k,a[1]*k));g.closePath()};
const toz=(x,y,w)=>{for(let i=0;i<3;i++){const u=(t*1.7+i/3)%1;g.fillStyle='rgba(255,250,235,'+(.6*(1-u))+')';g.beginPath();g.arc((x-u*w)*k,(y-u*3.2-i%2)*k,(1+u*2.6)*k,0,PI2);g.fill()}};
/* dünya resmi: x,y,w,h alanını doldurur */
const dunya=(i,x,y,w,h,sx)=>{const m=rs('d-'+DN[i]);if(!hz(m)){g.fillStyle=['#E08A48','#6FC3E4','#8CCBDD','#5B3A86'][i];g.fillRect(x*k,y*k,w*k,h*k);return}
 bas(ob('d'+i,w+5,h,(d,A,B)=>{const o=Math.max((w+5)/870,h/1150),sw=(w+5)/o,sh=h/o;d.drawImage(m,(930-sw)/2,(1194-sh)*.8,sw,sh,0,0,A,B)}),x-2.5+(sx||0),y)};
const kar=(x,w,h,y0)=>{g.fillStyle='#fff';for(let i=0;i<24;i++){const s=.18+(i*7%5)*.12,y=(i*17.3+t*(7+s*26))%(h+3)-1.5;if(y<(y0||0))continue;g.globalAlpha=.45+s*.6;g.beginPath();g.arc((x+((i*12.7+Math.sin(t*1.3+i)*2.6)%w+w)%w)*k,y*k,s*k,0,PI2);g.fill()}g.globalAlpha=1};
/* kıyı: katmanlar kendini yineler */
const KT={gok:[0,600],uzak:[280,600],yakin:[330,600],cim:[570,796]};
const kat=(n,x,y0)=>{const m=rs(n);if(!hz(m))return;const o=Math.max(Hb,100)/796,U=KT[n][0],A=KT[n][1],w=1720*o,c=ob(n,w,(A-U)*o,(d,a,h)=>d.drawImage(m,0,U,1720,A-U,0,0,a,h));x=-((x%w+w)%w);for(;x<Wb;x+=w)bas(c,x,U*o+(y0||0))};
const kiyi=v=>{g.fillStyle='#2A8A4C';g.fillRect(0,0,cv.width,cv.height);kat('gok',0);kat('uzak',v*.12);kat('yakin',v*.55);kat('cim',v)};
/* ---- ana ekran ---- */
function koseler(u,ic){if(u>=1&&DN.every(n=>hz(rs('d-'+n))))return duran();const cx=Wb/2,cy=Hb/2,a=15,d=6.6,W=Wb+2,H=Hb+2,P=[[[-2,-2],[cx+a,-2],[cx,cy],[-2,cy+d]],[[-2,cy+d],[cx,cy],[cx-a,H],[-2,H]],[[W,cy-d],[W,H],[cx-a,H],[cx,cy]],[[cx+a,-2],[W,-2],[W,cy-d],[cx,cy]]];
 [0,3,2,1].forEach((i,n)=>{const e=u>=1?1:eb((u*1.45-n*.13)),sol=i<2,ust=i==0||i==3,f=1-e,ox=(sol?-1:1)*f*(cx+18),oy=(ust?-1:1)*f*(cy+10),o=O[i];if(e<=0)return;g.save();g.translate(ox*k,oy*k);par(P[i]);g.clip();const w=cx+a+6;dunya(i,sol?-4:cx-a-2,ust?-1:cy-9,w,cy+10,Math.sin(t*.5+i)*1.4);if(i==2)kar(cx-a,w,Hb+4);
  const x=sol?Math.max(20,Math.min(cx-52,ust?46:35)):Wb-Math.max(20,Math.min(cx-52,ust?46:35)),dr=t-atla[i],y=(ust?cy+8:Hb-4.5)+(ic||0),ol=.176*Math.min(1.12,Math.max(.72,cx/108));if(dr>0){if(dr>1.25)atla[i]=t+7+i*1.7+Math.sin(t*9)*2}const zp=dr>0&&dr<1.25&&!RM;
  if(!ust)golge(x,y-1.4,17,.3);g.globalAlpha=1;kr(o,o.insan?(zp?'k0':'G0'):(zp?'k0':'n0'),x,y-(zp?Math.abs(Math.sin(dr/1.25*Math.PI*2))*4.5:0),ol,sol?1:-1);g.restore()});
 if(u>=.62||u>=1){const e=u>=1?1:eo((u-.62)/.38);g.strokeStyle='#FFF3DC';g.lineWidth=2.1*k;g.lineCap='butt';const c=[cx*k,cy*k];[[cx+a,-2],[cx-a,H],[-2,cy+d],[W,cy-d]].forEach(p=>{g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+(p[0]*k-c[0])*e,c[1]+(p[1]*k-c[1])*e);g.stroke()})}}
function katman(alt){const cx=Wb/2,cy=Hb/2,a=15,d=6.6,W=Wb+2,H=Hb+2;return ob('kt'+alt,Wb,Hb,(c,w,h)=>{const g0=g;g=c;const kes=(i,p,x,y,ww,hh)=>{g.save();par(p);g.clip();dunya(i,x,y,ww,hh,0);g.restore()},w1=cx+a+6;
 if(!alt){kes(0,[[-2,-2],[cx+a+1,-2],[cx+1,cy+2],[-2,cy+d+2]],-4,-1,w1,cy+10);kes(3,[[cx+a-1,-2],[W,-2],[W,cy-d+2],[cx-1,cy+2]],cx-a-2,-1,w1,cy+10)}
 else{kes(1,[[-2,cy+d],[cx,cy],[cx+1,cy],[cx-a+1,H],[-2,H]],-4,cy-9,w1,cy+10);kes(2,[[W,cy-d],[W,H],[cx-a,H],[cx,cy]],cx-a-2,cy-9,w1,cy+10);g.strokeStyle='#FFF3DC';g.lineWidth=2.1*k;[[cx+a,-2,cx-a,H],[-2,cy+d,W,cy-d]].forEach(p=>{g.beginPath();g.moveTo(p[0]*k,p[1]*k);g.lineTo(p[2]*k,p[3]*k);g.stroke()})}g=g0})}
function duran(){bas(katman(0),0,0);kisi(0);kisi(3);bas(katman(1),0,0);kar(Wb/2+4,Wb/2,Hb+4,Hb*.5);kisi(1);kisi(2)}
function kisi(i){const cx=Wb/2,cy=Hb/2,sol=i<2,ust=i==0||i==3,o=O[i],x=sol?Math.max(20,Math.min(cx-52,ust?46:35)):Wb-Math.max(20,Math.min(cx-52,ust?46:35)),y=ust?cy+8:Hb-4.5,ol=.176*Math.min(1.12,Math.max(.72,cx/108)),dr=t-atla[i];if(dr>1.25)atla[i]=t+7+i*1.7+Math.sin(t*9)*2;const zp=dr>0&&dr<1.25&&!RM;if(!ust)golge(x,y-1.4,17,.3);kr(o,zp?'k0':o.insan?'G0':'n0',x,y-(zp?Math.abs(Math.sin(dr/1.25*Math.PI*2))*4.5:0),ol,sol?1:-1)}
function kovala(u,v){kiyi(v);const cx=Wb/2,yer=Hb*.84,T0=[.0,.09,.18,.3],sr=[1,3,0,2];/* Pele'nin yeri önde */
 for(let n=3;n>=0;n--){const i=sr[n],o=O[i],e=eo((u-T0[n]*.9)/.62),x=-24+(cx+24+[46,14,-18,-50][n]*Math.min(1.1,Wb/190))*e+Math.sin(t*3+n*2)*1.6,y=yer+[0,1.6,-.6,1][n];golge(x,y+.6,13,.25);toz(x-8,y,15);kr(o,'r0',x,y,.172);if(n==0){const m=rs('top','.png'),z=Math.abs(Math.sin(t*6.5)),X=x+30+Math.sin(t*3)*2,rr=5.4;golge(X,y+.6,5.2-z*1.6,.25);if(hz(m)){g.save();g.translate(X*k,(y-rr-z*10)*k);g.rotate(t*10);g.drawImage(m,-rr*k,-rr*k,rr*2*k,rr*2*k);g.restore()}}}}
/* ---- karakter vitrini ---- */
function vitrin(){const w=Math.min(74,Wb*.36),o=O[kim],e=eo((t-ts)/.45);dunya(kim,-3,-1,w+24,Hb+2,Math.sin(t*.6)*1.4);if(kim==2)kar(0,w+16,Hb);const x=w*.5+1,y=Hb*.82,sv=t-sev<4.6&&o.c.sv&&!RM;golge(x,y+.6,18,.32);
 if(sv){const v=o.c.sv,z=t-sev;if(v.m=='toplu'){C.topOyna(o,z,(f,X,Y,ol,sx,sy,r)=>kr(o,f,x+X*.2,y-Y*.2,.2,1,r,sx,sy),(n,X,Y)=>kr(o,n,x+X*.2,y-Y*.2,.2))}else{const h=C.hareket(v.m,z),ks=.2,p=h.p*ks;if(v.y)kr(o,'y0',x,y,ks);g.globalAlpha=h.al;kr(o,'w'+C.kareNo(v,z),x+h.x*ks*.5-(h.p?p*Math.sin(h.don):0),y-h.hop*ks-(h.p?p-p*Math.cos(h.don):0),ks,1,h.don,h.sx,h.sy);g.globalAlpha=1}}
 else{toz(x-11,y,20);kr(o,'r0',x-(1-e)*46,y,.215)}
 g.fillStyle='#FFF3DC';par([[w+13,-2],[Wb+2,-2],[Wb+2,Hb+2],[w-1,Hb+2]]);g.fill();g.fillStyle=RENK[kim];par([[w+15.4,-2],[Wb+2,-2],[Wb+2,Hb+2],[w+1.4,Hb+2]]);g.fill();g.save();g.clip();g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){const X=w+((i*26+t*4)%(Wb-w+30))-8;par([[X+13,-2],[X+22,-2],[X+8,Hb+2],[X-1,Hb+2]]);g.fill()}g.restore()}
/* ---- kürsü ---- */
const yuv=(x,y,w,h,r)=>{x*=k;y*=k;w*=k;h*=k;r*=k;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,0);g.arcTo(x,y+h,x,y,0);g.arcTo(x,y,x+w,y,r);g.closePath()};
const yz=(m,x,y,h,c,d,f)=>{g.font='900 '+Math.round(h*k)+'px '+(f||'Baslik')+',sans-serif';g.textAlign='center';g.textBaseline='middle';if(d){g.lineWidth=h*.24*k;g.lineJoin='round';g.strokeStyle=d;g.strokeText(m,x*k,y*k)}g.fillStyle=c;g.fillText(m,x*k,y*k)};
let KB=null;function kursu(){const hp=['gok','uzak','yakin','cim'].every(n=>hz(rs(n)));if(hp)bas(ob('kb',Wb,Hb,(c)=>{const g0=g;g=c;kiyi(60);g=g0}),0,0);else kiyi(60);if(!S)return;const z=t-ts,al=Wb-70,kg=Math.min(33,(al-6)/4),x0=3+Math.max(0,(al-6-kg*4)/2),YK=[0,45,36,28,20];[1,0,2,3].forEach((n,c)=>{const s=S.sat[n],o=O[s.i],h=YK[S.takim?(n<2?1:3):n+1]*Math.min(1,Hb/100*1),e=RM?1:eb((z-(3-n)*.16)/.5),x=x0+kg*(c+.5),yt=Hb-6-h*e,w=kg*.92;
  g.fillStyle=C.KOYU[s.i];yuv(x-w/2,yt,w,h+12,3);g.fill();g.fillStyle=RENK[s.i];yuv(x-w/2,yt+3.4,w,h+12,1.4);g.fill();g.fillStyle='rgba(255,255,255,.28)';yuv(x-w/2,yt,w,3.6,3);g.fill();yz(s.s,x,yt+3.4+Math.min(11,(h-2)*.42),Math.min(15,h*.52),'#FFF6E4','','Logo');
  const kz=s.s==1,sn=n==3,ol=kg*(kz?.0046:.0041),y=yt+1.9;golge(x,y,w*.36,.3);const zp=kz&&!RM?Math.abs(Math.sin(t*5.2))*2.2:0;kr(o,kz?'k0':sn?'a0':'n0',x,y-zp+(kz?3.2:0),ol);
  if(s.a!=null){const u=eb((z-.55-(3-n)*.2)/.35);if(z>.55+(3-n)*.2)yz('+'+s.a,x+kg*.31,yt-h*0-kg*.98,7.4*u,'#FFF6E4','#21364A')}
  const nm=o.c.ad,H=5.4;g.fillStyle='#FFF6E4';yuv(x-w/2,Hb-9.6,w,12,0);g.fill();let f=H;g.font='900 '+Math.round(f*k)+'px Baslik,sans-serif';const m=g.measureText(nm).width/k;if(m>w-3)f*=(w-3)/m;yz(nm,x,Hb-4.9,f,'#21364A')});
 for(let i=0;i<22;i++){const x=(i*9.7+Math.sin(t+i)*2)%(Wb-66),y=(i*23.1+t*(13+i%5*3))%(Hb+8)-4;g.save();g.translate(x*k,y*k);g.rotate(t*2+i);g.fillStyle=RENK[i%4];g.fillRect(-.7*k,-1.1*k,1.4*k,2.2*k*Math.abs(Math.cos(t*3+i)));g.restore()}}
let or=.0167,os=0,kk=1,ol0=null;function adim(dt){if(!ad)return;t+=dt;or+=(dt-or)*.06;if(++os>70){os=0;if(or>.0225&&kk>.55&&ol0){kk*=.8;olcu.apply(null,ol0);or=.0167}}const z=t-ts;
 if(ad=='lobi'){if(giris){if(z<1.75)return kovala(z/1.75,z*88+t*0);const u=(z-1.75)/.62;if(u<1){kovala(1,1.75*88+(z-1.75)*88);koseler(u);if(!yk&&u>.45){yk=true;C.girdi()}return}giris=0;if(!yk){yk=true;C.girdi()}}const u=z/.5;if(!yk){yk=true;C.girdi()}g.fillStyle='#FFF3DC';g.fillRect(0,0,cv.width,cv.height);koseler(kok||u>=1?1:.35+u*.65)}
 else if(ad=='kadro')vitrin();else if(ad=='sonuc')kursu()}
let kok=false;
return{olcu,adim,ekran(e,gr){const y=e=='lobi'||e=='kadro'||e=='sonuc'?e:'';if(y==ad&&!gr)return;kok=ad=='kadro';ad=y;giris=0;ts=t;sev=-9;cv.style.display=y?'block':'none';if(y=='lobi'){giris=gr&&!RM?1:0;yk=false;if(gr)kok=false;atla=atla.map((_,i)=>t+3+i*2.1)}},
 gec(){if(giris&&t-ts<1.75)ts=t-1.75},girisMi:()=>!!giris,kim(i,yeni){if(kim!=i||yeni){kim=i;ts=t;sev=-9}},sevin(){sev=t},sonuc(s){S=s;ts=t},hepsi:()=>['d-ako','d-pele','d-kurta','d-gece','gok','uzak','yakin','cim'].map(n=>rs(n)).concat(rs('top','.png'))}}
