// Pele'nin top sevinci: zaman -> kare, zıplama, dönüş ve topun yeri. Birimler karakter ölçeğinde, y yukarı artı.
// Toplu bir mini oyun başlarken çağrılır: sevin(o). Süre 5.2 sn; t>=1.6'dan sonra her an kesilebilir.
export const SURE=5.2;
const ark=(a,b,h,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+4*h*u*(1-u)];
const YER=36,KAFA=[12,250],AYAK=[96,62];
export function topSevinci(t){
 const r={n:'g'+((t*13|0)%4),hop:0,don:0,ez:0,top:null,rt:0,iz:0};
 const adim=[[0,.42,[330,420],[170,YER],0],[.42,.78,[170,YER],[122,YER],92],[.78,1.02,[122,YER],[100,YER],34],[1.02,1.12,[100,YER],AYAK,0],[1.12,1.72,AYAK,KAFA,150],[1.72,2.24,KAFA,KAFA,118],[2.24,2.76,KAFA,KAFA,118],[2.76,3.74,KAFA,[116,104],320],[3.74,3.86,[116,104],[34,66],0]];
 for(const a of adim)if(t>=a[0]&&t<a[1]){const u=(t-a[0])/(a[1]-a[0]);r.top=ark(a[2],a[3],a[4],u);if(a[0]==0)r.top[1]=420-(420-YER)*u*u}
 r.rt=t*(t<1.1?-7:5);
 if(t<.16)r.n='g0';
 if(t>=.16&&t<1)r.hop=Math.abs(Math.sin((t-.16)*Math.PI/.21))*16;
 if(t>=1&&t<1.12)r.n='v0';else if(t>=1.12&&t<1.3)r.n='v1';
 else if(t>=1.3&&t<2.9){r.n='h0';for(const v of[1.72,2.24,2.76])if(t>=v-.05&&t<v+.13){r.n='h1';const u=(t-v+.05)/.18;r.hop=Math.sin(Math.PI*u)*22;if(u<.35)r.iz=1}if(t>2.82)r.ez=(t-2.82)/.08}
 else if(t>=2.9&&t<3.66){const u=(t-2.9)/.76,q=u<.12?0:u>.9?1:(u-.12)/.78;r.hop=4*150*u*(1-u);r.don=-Math.PI*2*q*q*(3-2*q);r.n=u<.14||u>.88?'z0':'z1'}
 else if(t>=3.66&&t<3.86)r.n='h0';
 else if(t>=3.86){r.n='m'+((t*8|0)%4);r.top=null;r.hop=Math.abs(Math.sin((t-3.86)*8))*12*(t<4.9?1:0)}
 return r}
