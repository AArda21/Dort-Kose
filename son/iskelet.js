// Eklemli karakterler. Parçalar (p-<id>.webp) her karede hesaplanan duruşa göre çizilir; hareketler arası geçiş yumuşaktır.
const PI=Math.PI,R=PI/180,LL=(a,b,t)=>a+(b-a)*t,kis=(x,a,b)=>x<a?a:x>b?b:x,V=(a,b,t)=>a.map((x,i)=>LL(x,b[i]===undefined?x:b[i],t));
/* ortak duruşlar: c harf, i sıra, u 0..1 sürekli evre */
const HIZ={G:.6,b:1.8,r:2.35,n:.62,k:2.1,a:.8};
function ham(k,c,i,u){const w=k.w,h=k.h,L=k.L,q=k.q,ay=16*k.ay,f=u*PI*2,s=Math.sin(f),o=Math.cos(f);
 switch(c){
 case'b':return{t:'bekle',y:'sikis',kalca:[-4+4*s,-L-4+4*(1-Math.abs(o))],rot:9+3*s,bas:-5-4.5*Math.sin(f+.7),ayA:[w*.3,-ay,0,1],ayO:[w*.34+6,-ay*.88,2,-1],dzA:[w*.55+6*o,-L*.62],dzO:[w*.02+6*o,-L*.5-2*s],elA:[w*.62+2*s,-h*.24+3*o],elO:[w*.34+2*s,-h*.16+3*o],dA:-16,dO:24};
 case't':{const e=[-.02,.52,1,1.07][i],tam=[w*.82+L*1.12+8,-L*1.35-h*.3,-70,1];return{t:'tekme',y:'kizgin',kalca:[-6+5*e,-L-8-2*e],rot:[-3,-12,-21,-26][i],bas:LL(6,13,e),ayA:[-w*.18,-ay,0,1],ayO:V([w*.72+L*.5,-L*.62-h*.12,-26,1],tam,e),dzA:[w*.12,-L*.5],dzO:V([w*.95+L*.1,-L*1.08-h*.16],[w*.92,-L-h*.04],e),elAw:V([q*.69,-q*.1+14],[q*.86,-q*.52],e),elOw:V([-q*.65,q*.75],[-q*.72,q*.5],e),dA:16,dO:14}}
 case'o':{const d=[[-16,2,13,0],[0,0,27,-6],[-7,0,20,-9]][i];return{t:'omuz',y:'gergin',kalca:[-w*.22+d[0],-L-2+d[1]],rot:d[2],bas:d[3],ayA:[w*.62,-ay,0,1],ayO:[-w*.72-L*.75,-17*k.ay-6,24,1],dzA:[w*.62,-L*.75],dzO:[-w*.5,-L*.55],elA:[-w*.9,-h*.3],elO:[w*.98,-h*.22],dA:-20,dO:-30}}
 case'k':{const v=.5-.5*o,sl=Math.sin(f-.6);return{t:'kazan',y:'mutlu',kalca:[0,-L-40-8*v],rot:5*sl,bas:-5*Math.sin(f-1.1),ayA:V([w*.72+10,-46,-22,1],[w*.5,-64,-8,1],v),ayO:V([-w*.6-14,-32,38,1],[-w*.35,-52,20,1],v),dzA:V([w*.62,-L*.9-30],[w*.62,-L-34],v),dzO:V([-w*.66,-L*.75-34],[-w*.6,-L-30],v),elAw:[q*.98*LL(1,.8,v),-q*.6-22*v],elOw:[-q*LL(1,.8,v),-q*.55-22*v],dA:20,dO:-20}}
 case'n':return{t:'kazan',y:'sakin',kalca:[1.5*Math.sin(f*.5),-L-5+2.2*s],rot:2+1.2*Math.sin(f-.5),bas:-2+2.4*Math.sin(f-.9),ayA:[w*.5,-ay,0,1],ayO:[-w*.38,-ay*.88,0,1],dzA:[w*.56,-L*.5],dzO:[-w*.34,-L*.5],elAw:[q*(.42+.03*s),q*.78+3*Math.sin(f-.6)],elOw:[-q*(.42+.03*s),q*.76+3*Math.sin(f-.6)],dA:-12,dO:12};
 case'G':return{t:'kazan',y:'mutlu',kalca:[0,-L-5+3*s],rot:2+1.5*s,bas:-2+4*Math.sin(f-.7),ayA:[w*.5,-ay,0,1],ayO:[-w*.38,-ay*.88,0,1],dzA:[w*.56,-L*.5],dzO:[-w*.34,-L*.5],elAw:[q*(.62+.22*Math.sin(f*3)),-q*(.8-.06*Math.cos(f*3))],elOw:[-q*.5,q*(.72+.03*s)],dA:22,dO:14};
 case'r':{const a=s,b=o,ayk=(u,v)=>[w*.1+u*L*1.22,-ay-Math.max(0,v)*L*.8-3,u<0?46*-u:-18*u,1],diz=(u,v)=>[w*.3+u*L*.6,-L*.62-Math.max(0,v)*L*.3],el=u=>u>0?[q*(.18+.88*u),q*(.56-.3*u)]:[q*(.18+.98*u),q*(.52+.16*u)],dir=u=>u>0?24:24+8*u;return{t:'kazan',y:'sakin',kalca:[4,-L-6-10*Math.abs(b)],rot:11+1.6*Math.sin(2*f),bas:-6+3*Math.sin(2*f+.8),ayA:ayk(a,b),ayO:ayk(-a,-b),dzA:diz(a,b),dzO:diz(-a,-b),elAw:el(-a),elOw:el(a),dA:dir(-a),dO:dir(a),omO:[-w*.4,-h*(k.oz-.04)],omA:[w*.5,-h*k.oz]}}
 case'j':return i===0?{t:'kazan',y:'mutlu',kalca:[0,-L-40],rot:6,bas:-8,ayA:[w*.75,-52,-12,1],ayO:[-w*.55,-34,34,1],dzA:[w*.85,-L-34],dzO:[-w*.2,-L*.6-30],elAw:[q*.55,-q*.85],elOw:[-q*.8,q*.35],dA:16,dO:18}:{t:'kazan',y:'sikis',kalca:[0,-L-44],rot:-8,bas:8,ayA:[w*.62,-34,14,1],ayO:[-w*.5,-30,22,1],dzA:[w*.72,-L*.7-34],dzO:[-w*.5,-L*.6-34],elAw:[q*.9,-q*.5],elOw:[-q*.95,-q*.45],dA:20,dO:-20};
 case's':{const e=[0,-1,1][i];return{t:'kazan',y:i?'kizgin':'sakin',kalca:[0,-ay-14],rot:-5+7*e,bas:5-5*e,ayA:[w*.5+L,-ay-2,-24,1],ayO:[w*.34+L*.92,-ay+3,-24,1],dzA:[w*.5+L*.55,-ay-L*.62],dzO:[w*.34+L*.5,-ay-L*.5],elAd:[w*.56+q*.74,-ay-14-h*.62-7*e],elOd:[w*.46+q*.7,-ay-14-h*.5+9*e],dA:18,dO:22}}
 case'c':{const e=i?1:-1;return{t:'kazan',y:'gergin',kalca:[-4,-L-5-3*i],rot:-8,bas:6,ayA:[w*.45+e*L*.4,-ay-(i?8:0),0,1],ayO:[-w*.1-e*L*.4,-ay*.9-(i?0:8),e>0?14:0,1],dzA:[w*.55+e*L*.2,-L*.6],dzO:[w*.02-e*L*.1,-L*.55],elAd:[w*.55+q*.82,-L-h*.66],elOd:[w*.42+q*.78,-L-h*.42],dA:14,dO:20}}
 case'd':return{t:'kazan',y:i?'agla':'gergin',kalca:[-10,-L-6],rot:-24+10*i,bas:-8+14*i,ayA:[w*.9+L*.2,-ay-(i?0:26),i?0:-34,1],ayO:[-w*.3,-ay*.9,0,1],dzA:[w*.85,-L*.75],dzO:[-w*.2,-L*.5],elAw:[q*.85,-q*(.5-.5*i)],elOw:[-q*.8,-q*(.4-.6*i)],dA:20,dO:-18};
 case'f':return i===0?{t:'kazan',y:'kizgin',kalca:[-8,-L-5],rot:-14,bas:8,ayA:[w*.8,-ay-16,-20,1],ayO:[-w*.6,-ay*.9,0,1],dzA:[w*.85,-L*.75],dzO:[-w*.5,-L*.5],elAw:[q*.86,-q*.1],elOw:[-q*.8,-q*.52],dA:18,dO:-20}:{t:'kazan',y:'kizgin',kalca:[8,-L-4],rot:17,bas:-8,ayA:[w*.85,-ay,0,1],ayO:[-w*.95-L*.3,-ay-4,34,1],dzA:[w*.9,-L*.6],dzO:[-w*.6,-L*.5],elAw:[-q*.1,q*.8],elOw:[q*1.08,q*.14],dA:-14,dO:16,omO:[-w*.2,-h*(k.oz-.02)]};
 case'u':return{t:'kazan',y:i?'kizgin':'sikis',kalca:[-3+4*i,-L-5],rot:i?9:-7,bas:i?-2:4,ayA:[w*.62,-ay,0,1],ayO:[-w*.5,-ay*.9,0,1],dzA:[w*.66,-L*.55],dzO:[-w*.4,-L*.5],elAd:[w*.4+58+8*i,-L-h-4+4*i],elOd:[w*.3+40+8*i,-L-h+6+4*i],dA:24,dO:30};
 default:{const v=2.5-2.5*o;return{t:'agla',y:'agla',kalca:[-10,-L*.66-4+v],rot:14+v*.2,bas:4+v*1.4,ayA:[w*.75,-ay,0,1],ayO:[-w*.55,-ay*.88,0,-1],dzA:[w,-L*.5],dzO:[-w*.75,-L*.5],elA:[w*.55,-h*.32],elO:[w*.05,-h*.28],dA:-16,dO:24}}}}
/* duruş -> 34 sayı */
const T=(o,p,q)=>[o[0]+q[0]*p.c-q[1]*p.s,o[1]+q[0]*p.s+q[1]*p.c];
function coz(k,p){const w=k.w,h=k.h,m={c:Math.cos(p.rot*R),s:Math.sin(p.rot*R)},t=q=>T(p.kalca,m,q),tk=p.t;
 const oA=t(p.omA||[w*.56,-h*k.oz]),oO=p.omO?t(p.omO):tk=='omuz'?t([w*.5,-h*.66]):t([-w*.56,-h*(tk=='bekle'||tk=='agla'?k.oz-.12:k.oz-.03)]);
 const eA=p.elAd||(p.elA?t(p.elA):[oA[0]+p.elAw[0],oA[1]+p.elAw[1]]),eO=p.elOd||(p.elO?t(p.elO):[oO[0]+p.elOw[0],oO[1]+p.elOw[1]]);
 const dir=(a,b,d)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1,f=d*k.q/66;return[(a[0]+b[0])/2-y/l*f,(a[1]+b[1])/2+x/l*f]};
 const N=t([0,-h]),om=tk=='omuz',hA=t([w*k.kx,-4]),hO=t(tk=='tekme'?[w*.16,-h*.06]:[-w*(k.kx-.02),-4]);
 return[p.kalca[0],p.kalca[1],p.rot,N[0]+k.b[0]+(om?-w*.16:0),N[1]+k.b[1]+(om?4:0),p.rot*.35+p.bas].concat(oA,dir(oA,eA,p.dA),eA,oO,dir(oO,eO,p.dO),eO,hA,p.dzA,p.ayA,hO,p.dzO,p.ayO)}
const ORTAK='b0 b1 b2 b3 b4 b5 t0 t1 t2 t3 o0 o1 o2 k0 k1 k2 k3 a0 a1 a2 n0 n1 n2 n3 r0 r1 r2 r3 r4 r5 j0 j1 s0 s1 s2 G0 c0 c1 d0 d1 f0 f1 u0 u1 S U K'.split(' ');
export function yap(m,J,O){const k={};ORTAK.forEach(n=>k[n]=1);for(const n in J.p)k[n]=1;for(const n in J.r)k[n]=1;for(const n in J.r)if(n[0]=='T')k[n.slice(1)]=1;return{m,J,k,O,isk:true,yeni(){return yap(m,J,O)}}}
const cr=(n)=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
/* çizim: M=[a,b,c,d,e,f] taban */
export function ciz(g,G,ad,X,Y,ol,sx,sy,r,bx,by,bk,saat){
 const J=G.J,K=J.g,c0=ad[0];let o=ol*G.O*bk,C=Math.cos(r),Z=Math.sin(r),a=C*sx*o,b=Z*sx*o,c=-Z*sy*o,d=C*sy*o,e=bx+X*bk,f=by+Y*bk;
 const P=(n,A,B,C2,D,E,F)=>{const q=J.r[n];if(!q)return;g.setTransform(a*A+c*B,b*A+d*B,a*C2+c*D,b*C2+d*D,a*E+c*F+e,b*E+d*F+f);g.drawImage(G.m,q[0],q[1],q[2],q[3],q[4],q[5],q[2]/q[6],q[3]/q[6])};
 const son=()=>g.setTransform(1,0,0,1,0,0);
 if(J.r[ad]){P(ad,1,0,0,1,0,0);return son()}
 if(J.r['T'+ad]){P('T'+ad,1,0,0,1,0,0);return son()}
 if(c0=='K'){const q=J.r['k:mutlu'],w=q[2]/q[6],h=q[3]/q[6],s=104/Math.max(w,h*.92)/G.O;P('k:mutlu',s,0,0,s,-(q[4]+w/2)*s,-(q[5]+h/2)*s);return son()}
 let arac=0;if(c0=='S'||c0=='U'){const s=K.as*(c0=='U'?.94:1)/G.O,ex=c0=='U'?-26:-30,ey=c0=='U'?-68:-44;arac=1;e+=a*G.O**-1*0+a*ex/G.O+c*ey/G.O;f+=b*ex/G.O+d*ey/G.O;a*=s;b*=s;c*=s;d*=s;ad='s'+(G.yon_||0)}
 const h=ad[0],i=+ad[1]||0;let S=G.sk,dt=S?saat-S.son:9;const at=!S||dt<0||dt>.3;if(!S)S=G.sk={ph:cr(X+Y),kv:0,ka:0,hv:0,ha:0,to:cr(X)*7};if(at)dt=0;S.son=saat;
 let hd,tur,yz,kol=0,hiz;const oz=J.p[ad];
 if(oz){hd=oz[3];tur=oz[0];yz=oz[1];kol=oz[2];hiz=h=='l'?8:h=='w'?12:h=='g'||h=='m'?16:h=='i'?11:18}
 else{const cv=HIZ[h];if(cv){if(S.h!=h&&h=='r')S.ph=.1;S.ph+=dt*cv*(G.hz||1)}const p=ham(K,h,i,S.ph%1);hd=coz(K,p);tur=p.t;yz=p.y;hiz=h=='t'||h=='o'||h=='f'?38:h=='u'||h=='s'?16:h=='c'?14:h=='d'||h=='j'?20:15}
 const key=HIZ[h]&&!oz?h:ad;S.h=h;let v=hd;
 if(at||!S.v){S.of=null;S.key=key}else{if(S.key!=key){S.key=key;S.of=S.v.map((x,j)=>j==25||j==33?0:x-hd[j])}if(S.of){const q=Math.exp(-dt*hiz);let n=0;v=hd.map((x,j)=>{const w=S.of[j]*=q;n+=Math.abs(w);return x+w});if(n<2)S.of=null}}
 /* ikincil hareket: kuyruk ve baş gövdeyi gecikmeyle izler */
 if(dt>0){const vx=at?0:kis((X-(S.X||X))/dt/ol,-900,900)*(sx<0?-1:1),vy=at?0:kis((Y+v[1]*o/bk-(S.Y||0))/dt/ol,-900,900);const dd=Math.min(dt,.033);S.kv+=((-vx*.00034-vy*.00022-S.ka)*160-S.kv*13)*dd;S.ka=kis(S.ka+S.kv*dd,-.32,.32);S.hv+=((vx*.00006+vy*.00012-S.ha)*220-S.hv*17)*dd;S.ha=kis(S.ha+S.hv*dd,-.13,.13)}S.X=X;S.Y=Y+v[1]*o/bk;S.v=v;
 if(yz=='sakin'&&(saat+S.to)%3.3<.12)yz='uyku';
 const kc=Math.cos(v[2]*R),ks=Math.sin(v[2]*R);
 const govde=n=>P(n,kc,ks,-ks,kc,v[0],v[1]);
 const uz=(n,j,L,el)=>{const y=L/2;let ax=v[j],ay=v[j+1],cx=v[j+4],cy=v[j+5],ex=(ax+2*v[j+2]+cx)/4,ey=(ay+2*v[j+3]+cy)/4;
  const pr=(nm,x0,y0,x1,y1,bas,kes)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||.01,u=dx/l,w=dy/l,st=l/y,q=J.r[nm];if(!q)return;/* yerel +y ekseni kemiğin yönü */
   const A=w,B=-u,put=(s,y0s,y1s)=>{const C2=u*s,D=w*s,tx=kes&&s!=st?x1-u*y*2:x0-u*bas*s,ty=kes&&s!=st?y1-w*y*2:y0-w*bas*s;g.setTransform(a*A+c*B,b*A+d*B,a*C2+c*D,b*C2+d*D,a*tx+c*ty+e,b*tx+d*ty+f);const r0=Math.max(0,Math.round((y0s-q[5])*q[6])),r1=Math.min(q[3],Math.round((y1s-q[5])*q[6]));if(r1>r0)g.drawImage(G.m,q[0],q[1]+r0,q[2],r1-r0,q[4],q[5]+r0/q[6],q[2]/q[6],(r1-r0)/q[6])};
   if(kes){const yk=L-el;const s1=(l-el)/(y-el);if(s1>.12){const st0=st;const C2=u*s1,D=w*s1,tx=x0-u*bas*s1,ty=y0-w*bas*s1;g.setTransform(a*A+c*B,b*A+d*B,a*C2+c*D,b*C2+d*D,a*tx+c*ty+e,b*tx+d*ty+f);const rk=Math.round((yk+1-q[5])*q[6]);g.drawImage(G.m,q[0],q[1],q[2],rk,q[4],q[5],q[2]/q[6],rk/q[6])}put(1.00001,yk,9999)}else put(st,-9999,9999)};
  pr(n+'u',ax,ay,ex,ey,0,0);pr(n+'l',ex,ey,cx,cy,y,el)};
 const y1=tur=='kazan'?'p':'n',y2=tur=='tekme'?'p':'n',eb=Math.min(K.q*.2,16);
 const ayak=j=>{const q=v[j+2]*R,s=v[j+3]<0?-1:1,x=Math.cos(q),z=Math.sin(q);P('ayak',x*s,z*s,-z,x,v[j],v[j+1])};
 const kA=()=>uz(y1,6,K.q,eb),kO=()=>uz(y2,12,K.q,eb),bA=()=>{ayak(22);uz('b',18,K.L,0)},bO=()=>{if(tur!='tekme')ayak(30);uz('b',26,K.L,0);if(tur=='tekme')ayak(30)};
 const kafa=()=>{const q=v[5]*R+S.ha,x=Math.cos(q),z=Math.sin(q);P(J.r['k:'+yz]?'k:'+yz:'k:sakin',x,z,-z,x,v[3],v[4])};
 const arka=()=>{if(!J.r['a:'])return;const ry=Math.abs(v[2])>28?v[2]*.3:v[2],uz2=K.hv&&(yz=='agla'||yz=='uzgun'||yz=='uyku'&&oz)?-.34:0;S.kd=(S.kd||0)+(uz2-(S.kd||0))*Math.min(1,dt*6+(at?1:0));const q=ry*R+S.kd+S.ka+Math.sin(saat*(yz=='mutlu'?10:2.6)+S.to)*(yz=='mutlu'?.07:.03),x=Math.cos(q),z=Math.sin(q),px=-K.w*.45,py=-K.h*.12,wx=v[0]+px*kc-py*ks,wy=v[1]+px*ks+py*kc;P('a:',x,z,-z,x,wx-(px*x-py*z),wy-(px*z+py*x))},on=()=>{if(J.r['o:'])govde('o:')},gv=()=>govde('g:');
 if(arac){const mx=(v[10]+v[16])/2,my=(v[11]+v[17])/2;g.setTransform(a,b,c,d,e,f);g.lineCap='round';g.strokeStyle='#3A3050';g.lineWidth=11;g.beginPath();g.moveTo(mx+30,my+62);g.quadraticCurveTo(mx+16,my+30,mx+2,my);g.stroke();g.lineWidth=9;g.beginPath();g.ellipse(mx+2,my,11,31,14*R,0,PI*2);g.stroke()}
 if(oz&&(h=='w'||h=='l')){const kp=J.kirp&&J.kirp[h];P(ad+'a',1,0,0,1,0,0);if(kp!=null){g.save();g.setTransform(a,b,c,d,e,f);g.beginPath();g.rect(-500,-800,1000,800+kp);g.clip()}
  const orta=()=>P(ad+'o',1,0,0,1,0,0);
  if(kol){arka();bA();bO();gv();if(kol=='ust'){on();kafa()}orta();if(kol!='yok'){kA();kO()}if(kol!='ust'){on();kafa()}}else{arka();kA();bA();bO();gv();kO();on();orta();kafa()}
  if(kp!=null)g.restore();P(ad+'u',1,0,0,1,0,0)}
 else{const onde=tur=='bekle'||tur=='agla';arka();if(!onde)kA();bA();if(tur!='tekme')bO();gv();if(tur=='tekme')bO();if(onde)kA();if(tur!='omuz')kO();on();kafa();if(tur=='omuz')kO()}
 if(h=='u'){const x=v[10],y=v[11];g.setTransform(a,b,c,d,e,f);g.lineCap='round';g.strokeStyle='#94512F';g.lineWidth=19;g.beginPath();g.moveTo(x-22,y);g.lineTo(x+72,y-17);g.stroke();g.strokeStyle='#E0A468';g.lineWidth=12;g.beginPath();g.moveTo(x-22,y-2);g.lineTo(x+72,y-20);g.stroke()}
 son()}
