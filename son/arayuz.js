// Menü ekranları (Arena görünümü): lobi, oyunlar, karakterler, sonuç, kural, ayarlar. Çizim DOM ile, oyunun kendisi tuvalde.
export default function(C){
const {$,O,KADRO,VC,LISTE,KURAL}=C,RENK=['#F0504A','#2F80ED','#F5A524','#22B573'];let B=7.4,W=216;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},resim=id=>'url(k-'+id+'.webp)',R2=C.tek?'hd':null;
const yuz=id=>{const p=KADRO[id].p,x=p%10,y=Math.floor(p/10);return'<i class="yz" style="background-position:calc(var(--s)*'+(-(x*140+2)/136).toFixed(4)+') calc(var(--s)*'+(-(y*140+2)/136).toFixed(4)+')"></i>'};
const sigdir=k=>{[].forEach.call(document.querySelectorAll(k),e=>{e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize)/B,n=0;while(e.scrollWidth>e.clientWidth&&f>4&&n++<30){f=Math.max(4,f-.2);e.style.fontSize='calc('+f.toFixed(1)+'*var(--b))'}})};
const saatler=[];const sayac=f=>{saatler.push(f);return f};
/* ---- ana ekran: dört köşe ---- */
const MOD=[[3,'Turnuva','3 oyun'],[5,'Turnuva','5 oyun'],[10,'Turnuva','10 oyun'],[0,'Karışık','Durmadan']],YR=['su','sa','ga','gu'];
function lobi(){const K=$('koseler');K.innerHTML='';
 O.forEach((o,i)=>{const d=el('div','kl '+YR[i]),t=el('button','kdok');t.setAttribute('aria-label',KADRO[o.id].ad+', karakteri değiştir');t.onclick=()=>{kim=i;C.ses(1);C.ac('kadro')};const e=el('button','lv l-'+i+' ket','<i class="no">'+(i+1)+'</i><b>'+KADRO[o.id].ad+'</b><em>'+(o.insan?'Oyuncu':'Bot')+'</em>');e.setAttribute('aria-label',KADRO[o.id].ad+(o.insan?', bota çevir':', oyuncu yap'));e.onclick=()=>{o.insan=!o.insan;C.ses(o.insan);C.kaydet();lobi()};d.appendChild(t);d.appendChild(e);K.appendChild(d)});
 const m=MOD.filter(m=>m[0]==C.uzunluk())[0]||MOD[1];$('mod').querySelector('b').textContent=m[1];$('mod').querySelector('small').textContent=m[2]}
$('mod').onclick=()=>{const i=MOD.map(m=>m[0]).indexOf(C.uzunluk());C.uzunlukSec(MOD[(i+1)%MOD.length][0]);C.ses(1);lobi()};
$('oynaB').onclick=()=>C.basla();
/* ---- oyunlar ---- */
const KUME=[['hepsi','Hepsi'],['surus','Sürüş'],['kapis','Kapışma'],['top','Top'],['refleks','Refleks'],['takim','Takım']];let kume='hepsi',so=0;
const tur=m=>m.kol?'kol':m.tut?'basili':'dokun',TIP={kol:'Sürükle',dokun:'Dokun',basili:'Basılı tut'};
function oyunlar(){
 $('sekme').innerHTML='';KUME.forEach(k=>{const b=el('button','lv '+(k[0]==kume?'l-sari':'l-fil'),'<b>'+k[1]+'</b>');b.onclick=()=>{kume=k[0];$('kartlar').scrollTop=0;if(kume!='hepsi'&&LISTE[so].tur!=kume)so=LISTE.map(m=>m.tur).indexOf(kume);oyunlar()};$('sekme').appendChild(b)});
 const g=$('kartlar'),st=g.scrollTop,w=g.clientWidth-1,n=Math.max(2,Math.floor(w/(34*B)));g.style.setProperty('--kw',Math.floor(w/n*100)/100+'px');g.innerHTML='';
 LISTE.forEach((m,i)=>{if(kume!='hepsi'&&m.tur!=kume)return;const b=el('button','kart'+(i==so?' sec':''),'<i class="rs" style="background-image:'+resim(m.id)+'"></i><i class="cr"></i><i class="rz"><i class="sm s-'+tur(m)+'"></i></i><b>'+m.ad+'</b>');b.onclick=()=>{if(so==i)return C.oyna(m.id);so=i;C.ses(1);oyunlar()};g.appendChild(b)});g.scrollTop=st;
 const m=LISTE[so];$('oresim').style.backgroundImage=resim(m.id);$('oyad').textContent=m.ad;$('oynasil').textContent=m.nasil;$('osim').className='sm s-'+tur(m);$('otip').textContent=TIP[tur(m)];sigdir('.kart b,#oyad')}
$('oyunB').onclick=()=>C.oyna(LISTE[so].id);
/* ---- karakterler ---- */
const KAT=[['hayvan','Hayvanlar','aslan'],['insan','İnsanlar','itfaiye'],['bitki','Bitkiler','kaktus'],['jole','Jöleler','cilekli'],['yiyecek','Yiyecekler','simit'],['yaratik','Yaratıklar','robot']];let kat='hayvan',kim=1;
const liste=()=>Object.keys(KADRO).filter(i=>KADRO[i].kat==kat);
function karakterler(yeni){
 const id=O[kim].id;$('kisiler').innerHTML='';O.forEach((o,i)=>{const b=el('button','lv l-'+i+(i==kim?'':'b'),yuz(o.id)+'<b>'+(o.insan?W<205?'Kişi ':'Oyuncu ':'Bot ')+(i+1)+'</b>');b.onclick=()=>{kim=i;kat=KADRO[O[i].id].kat;C.ses(1);karakterler(1)};$('kisiler').appendChild(b)});
 $('kkat').innerHTML='';KAT.forEach(k=>{const b=el('button','lv '+(k[0]==kat?'l-sari':'l-celik'),yuz(k[2])+'<b>'+k[1]+'</b>');b.onclick=()=>{kat=k[0];$('yuzl').scrollTop=0;karakterler()};$('kkat').appendChild(b)});
 const g=$('yuzl'),st=g.scrollTop,w=g.clientWidth-1,n=Math.floor(w/(19.5*B));let a=null;g.style.setProperty('--yw',Math.floor(w/n*100)/100+'px');g.innerHTML='';
 liste().forEach(i=>{const c=KADRO[i];if(c.alt!==a){a=c.alt;if(a)g.appendChild(el('p','',a))}let s=-1;O.forEach((o,j)=>{if(o.id==i)s=j});const ad=c.ad.length>9?c.ad.split(' ').pop():c.ad,b=el('button','kisi'+(i==id?' sec':''),yuz(i)+'<b>'+ad+'</b>'+(s>=0?'<u style="background:'+RENK[s]+'">'+(s+1)+'</u>':''));b.onclick=()=>{if(i==O[kim].id)return sevindir();sec(i)};g.appendChild(b)});g.scrollTop=st;
 $('vad').textContent=KADRO[id].ad;$('vad').parentNode.className='lv vad l-'+kim;sigdir('#kisiler b,#kkat b,.kisi b,#vad');VC.kim(kim,yeni)}
function sevindir(){VC.sevin();C.ses(1)}
function sec(id){const s=O.map(o=>o.id).indexOf(id),e=O[kim].id;if(s>=0)C.degistir(s,e);C.degistir(kim,id);C.ses(1);C.kaydet();karakterler(1)}
$('vdok').onclick=()=>sevindir();
const gec=d=>{const l=liste(),i=l.indexOf(O[kim].id);sec(l[(i+d+l.length)%l.length])};$('once').onclick=()=>gec(-1);$('sonra').onclick=()=>gec(1);
$('karis').onclick=()=>{const h=Object.keys(KADRO);O.forEach((o,i)=>C.degistir(i,h.splice(Math.random()*h.length|0,1)[0]));C.ses(1);C.kaydet();kat=KADRO[O[kim].id].kat;karakterler(1)};
/* ---- sonuç: S = {ad, alt, tek, sat:[{i,s,a,t}], dolu, top, dugme} ---- */
let SON=null;
function sonuc(S){if(S)SON=S;S=SON;if(!S)return;
 $('snad').textContent=S.ad;$('snalt').querySelector('b').textContent=S.alt||'';$('snalt').style.display=S.alt?'':'none';$('e-sonuc').classList.toggle('tek',!!S.tek);$('snbas').textContent=S.tek?'Sıralama':'Puanlar';
 let h='';for(let i=0;i<(S.top||0);i++)h+='<u class="'+(i<S.dolu?'dolu':'')+'"></u>';$('ilerle').innerHTML=S.top>5?'':h;$('satirlar').innerHTML='';S.sat.forEach(t=>{const o=O[t.i];$('satirlar').appendChild(el('div','satir','<div class="lv l-'+t.i+(t.s==1?' bir':'')+'"><span class="sira">'+t.s+'</span>'+yuz(o.id)+'<b>'+KADRO[o.id].ad+'</b><em>'+(t.a!=null?'+'+t.a:'')+'</em><strong>'+(t.t!=null?t.t:'')+'</strong></div>'))});
 $('devamB').querySelector('b').textContent=S.dugme;const b=document.querySelector('.baslik'),r=$('snalt');r.style.left=(b.offsetLeft+b.offsetWidth+1.6*B)+'px';sigdir('#devamB b,.satir b')}
$('devamB').onclick=()=>C.devam();$('baskaB').onclick=()=>C.ac('secim');$('anaB').onclick=()=>C.lobi();
/* ---- geçiş ---- */
const ES={lobi:'lobi',secim:'oyunlar',kadro:'karakter',sonuc:'sonuc',kural:'kural'};let simdi='';
const olcu=(b,w)=>{B=b;W=w/b;document.body.classList.toggle('dar',W<200)};
function ekran(e,zorla){const h=ES[e]||'';if(h==simdi&&!zorla)return;simdi=h;[].forEach.call(document.querySelectorAll('.ek'),s=>s.classList.toggle('ac',s.id=='e-'+h));if(h!='lobi')$('e-lobi').classList.remove('girdi');if(h=='lobi')lobi();if(h=='oyunlar')oyunlar();if(h=='karakter'){kat=KADRO[O[kim].id].kat;karakterler(1)}if(h=='sonuc')sonuc()}
[].forEach.call(document.querySelectorAll('[data-git]'),b=>b.addEventListener('click',()=>{C.ses(1);C.ac(b.getAttribute('data-git'))}));
return{ekran,olcu,lobi,sonuc,yuz,sigdir,el,tur,TIP,resim}}
