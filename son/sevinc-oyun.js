// Kazanma sevinçlerinin oyun tarafı: kare sırası, hareket ve Pele'nin top gösterisi. y yukarı artı, birimler karakter ölçeğinde.
import {topSevinci,SURE} from './topsevinci.js';
const kis=(x,a,b)=>Math.max(a,Math.min(b,x)),yum=u=>u*u*(3-2*u),PI=Math.PI;
export const GIRIS=.7; // önce herkes bir kez zıplar, sonra kendi sevincine geçer
export function kareNo(v,t){const i=t*v.f|0,n=v.d.length;return +v.d[i<n?i:v.dl+(i-v.dl)%(n-v.dl)]}
export function hareket(m,t){
 const r={x:0,hop:0,don:0,sx:1,sy:1,al:1,p:0};
 switch(m){
  case'nefes':{const q=Math.sin(t*3.2)*.012;r.sx=1-q;r.sy=1+q;break}
  case'solu':{const q=Math.sin(t*2.1)*.016;r.sx=1-q*.6;r.sy=1+q;break}
  case'titre2':r.x=Math.sin(t*46)*1.7*(Math.sin(t*2)>-.3?1:0);break;
  case'yayil':{const e=yum(kis(t/1.4,0,1)),q=Math.sin(t*2.4)*.02;r.sy=1-.24*e+q;r.sx=1+.16*e-q;break}
  case'solgun':r.al=.5+.2*Math.sin(t*1.8);r.hop=3+Math.sin(t*1.4)*3;break;
  case'zip':r.hop=Math.abs(Math.sin(t*6.6))*22;break;
  case'sal':r.don=Math.sin(t*2.3)*.05;break;
  case'firil':{const c=Math.cos(t*7);r.sx=(c<0?-1:1)*Math.max(.12,Math.abs(c));break}
  case'yuvar':r.x=Math.sin(t*1.5)*66;r.don=r.x/52;r.p=78;break;
  case'kay2':r.x=-40+90*yum(kis(t%3.2/1.1,0,1));if(t%3.2>2.9)r.al=1-(t%3.2-2.9)/.3;else if(t>3.2&&t%3.2<.25)r.al=t%3.2/.25;break;
  case'kay':r.x=Math.sin(t*1.7)*56;r.sx=kis(Math.cos(t*1.7)*5,-1,1);if(Math.abs(r.sx)<.15)r.sx=r.sx<0?-.15:.15;break;
  case'atla':{const i=t/1.15|0,u=t/1.15-i,y=i%2?-1:1,q=kis((u-.12)/.7,0,1);r.x=y*(-104+208*q);r.hop=4*112*q*(1-q);r.sx=y;r.don=y*(q-.5)*.5*(q>0&&q<1?1:0);if(u>.82){const z=Math.sin((u-.82)/.18*PI)*.12;r.sy=1-z;r.sx*=1+z}break}
  case'eri':{const u=t%2.5;let y=1;if(u<.5)y=1-.66*yum(u/.5);else if(u<1.2)y=.34+Math.sin(u*22)*.02;else if(u<1.4)y=.34+1*yum((u-1.2)/.2);else y=1+.34*Math.exp(-(u-1.4)*5)*Math.cos((u-1.4)*17);r.sy=y;r.sx=1/Math.sqrt(y)*(y<.5?.96:1);if(u>1.25&&u<1.7)r.hop=4*60*((u-1.25)/.45)*(1-(u-1.25)/.45);break}
  case'uc':{const e=yum(kis(t/.6,0,1));r.hop=e*(64+Math.sin(t*2.2)*16);r.x=Math.sin(t*1.2)*34;r.don=Math.sin(t*1.2+.6)*.07;break}
  case'uzay':{const e=yum(kis(t/.9,0,1));r.hop=e*(52+Math.sin(t*1.5)*20);r.don=e*Math.sin(t*.9)*.24;r.p=150;break}
  case'titre':r.x=Math.sin(t*52)*2.6;break;
  case'kafa':{const e=yum(kis(t/.35,0,1)),c=Math.cos(t*6.5);r.don=PI*e;r.p=112;r.hop=e*4+Math.sin(e*PI)*60;r.sx=e<1?1:(c<0?-1:1)*Math.max(.14,Math.abs(c));break}
  case'hayal':r.al=kis(.58+.62*Math.sin(t*2.7+1),.06,1);r.hop=22+Math.sin(t*2)*12;r.x=Math.sin(t*1.35)*30;break}
 return r}
/* Pele maçı kazanınca: top gelir, etrafında 3 tur koşar, vurur, sektirir, takla atar, topa sarılır; sonra baştan */
const TX=46,DON=3,TUR=.92,A=.6,Bt=A+DON*TUR,C=Bt+(SURE-1.02)+.7;
export function peleMac(t){
 t%=C;const r={n:'g'+((t*13|0)%4),x:0,hop:0,don:0,ez:0,sx:1,o:1,d:0,top:null,rt:0,on:false};
 if(t<A){const u=t/A;r.x=-54*yum(u);r.hop=Math.abs(Math.sin(t*PI/.2))*16;r.top=[TX+300*(1-u)*(1-u),36+Math.abs(Math.sin(u*PI*2.5))*70*(1-u)];r.rt=-u*9;return r}
 if(t<Bt){const a=PI+(t-A)/TUR*PI*2,s=Math.sin(a),c=Math.cos(a);r.x=TX+c*100;r.d=-s*20;r.o=1-s*.06;r.on=s<0;/* s<0: önden geçiyor */
  r.sx=kis(-s*4,-1,1);if(Math.abs(r.sx)<.2)r.sx=r.sx<0?-.2:.2;r.n='r'+((t*15|0)%6);r.hop=Math.abs(Math.sin(t*15*PI/3))*7;r.top=[TX+Math.sin(t*9)*3,36];r.rt=-9+Math.sin(t*9)*.25;return r}
 const q=topSevinci(Math.min(1.02+t-Bt,SURE+3));Object.assign(r,{n:q.n,hop:q.hop,don:q.don,ez:q.ez,x:-54,rt:q.rt});if(q.top)r.top=[q.top[0]-54,q.top[1]];return r}
