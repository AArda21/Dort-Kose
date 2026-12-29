// Arena arayüzü. Chrome 51 sözdizimi. Ekran: location.hash (#lobi #oyunlar #karakter #sonuc #hud #hud-can #ayar #kural #kural-2 #tanit #tanit-basla #dur)
(function(){
var $=function(i){return document.getElementById(i)},V='../varlik/',B=7.4,W=216;
var RENK=['#F0504A','#2F80ED','#F5A524','#22B573'];
var OY=[{id:'ako',bot:1},{id:'pele',bot:0},{id:'kurta',bot:1},{id:'gece',bot:0}];
var TIP={kol:'Joystick',dokun:'Dokun',basili:'Basılı tut'};
var OYUN=[ // ad, resim, kumanda, küme, nasıl
['Kapıyı Kır','kapi','dokun','refleks','Hızlı dokun, kapını ilk sen kır.'],['Dört Kale','kale','dokun','top','Kalecini oynat, üç gol yiyen elenir.'],['Minder','minder','dokun','kapisma','Okun yönüne atıl, rakibini minderden düşür.'],['Müdür Geliyor','mudur','basili','refleks','Basılı tut, yürü. Müdür dönünce bırak.'],
['Dev İp','ip','dokun','refleks','İp gelince zıpla. İki kez takılan elenir.'],['Simit Kap','simit','dokun','refleks','Simit düşünce dokun. Beş simidi kapan kazanır.'],['Balon Şişir','balon','basili','refleks','Balonu şişir, patlamadan bırak.'],['Son Vites','vites','dokun','surus','İbre yeşile gelince vites at.'],
['Pervane','pervane','dokun','surus','Dokundukça yüksel, kalemlerin arasından geç.'],['Tüf Tüf','tuf','kol','kapisma','Nişan al, kâğıt topunu at.'],['Kör Saat','kor','dokun','refleks','İçinden say, hedef saniyede dokun.'],['Halat','halat','dokun','takim','Halka oturunca dokun, takımınla çek.'],
['Yarış Pisti','yaris','kol','surus','Üç turu ilk bitiren kazanır.'],['Tank','tank','kol','kapisma','Rakip tankları vur, sona sen kal.'],['Çarpışan Araba','carp','kol','surus','Çarp, rakibini pistin dışına it.'],['Boya Savaşı','boya','kol','takim','Süre bitince en çok karosu olan kazanır.'],
['Bomba Kimde','bomba','kol','kapisma','Bombayı başkasına ver, elinde patlamasın.'],['Zula','zula','kol','takim','Saklan, fenere yakalanma.'],['Işık Yolu','isik','kol','surus','Çizgilere çarpma, rakibinin yolunu kes.'],['Yakar Top','yakar','kol','top','Topu yakala, karşı takımı vur.'],['Çöken Zemin','coken','kol','kapisma','Karolar düşmeden yer değiştir.']];
var KUME=[['hepsi','Hepsi'],['surus','Sürüş'],['kapisma','Kapışma'],['top','Top'],['refleks','Refleks'],['takim','Takım']];
var KAT=[['hayvan','Hayvanlar','aslan'],['insan','İnsanlar','itfaiye'],['bitki','Bitkiler','kaktus'],['jole','Jöleler','cilekli'],['yiyecek','Yiyecekler','simit'],['yaratik','Yaratıklar','robot']];
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function resim(p){return 'url('+V+'k-'+p.replace('*','')+'.webp)'}
function yuz(id){var p=KADRO[id].p,x=p%10,y=Math.floor(p/10);return '<i class="yz" style="background-position:calc(var(--s)*'+(-(x*140+2)/136).toFixed(4)+') calc(var(--s)*'+(-(y*140+2)/136).toFixed(4)+')"></i>'}
// sığmayan yazıyı küçült (en az 4.2 birim)
function sigdir(k){[].forEach.call(document.querySelectorAll(k),function(e){e.style.fontSize='';var f=parseFloat(getComputedStyle(e).fontSize)/B,n=0;while(e.scrollWidth>e.clientWidth&&f>4.2&&n++<30){f=Math.max(4.2,f-.2);e.style.fontSize='calc('+f.toFixed(1)+'*var(--b))'}})}
// karakter: ayak ortası kutunun (0,0) noktası; k = birim başına --b. Kare değişimi yalnız transform.
function karakter(kap,id,set,kare,k){
  var olc=set=='hd'?1.3:.98,s=k/olc,im=new Image(),d=el('div');kap.innerHTML='';d.appendChild(im);kap.appendChild(d);
  im.onload=function(){im.style.width='calc('+(im.naturalWidth*s).toFixed(3)+'*var(--b))'};im.src=V+set+'-'+id+'.webp';
  kap.kare=function(f){var r=KADRO[id][set][f],q=function(n){return 'calc('+(n*s).toFixed(3)+'*var(--b))'};
    d.style.left='calc('+(r[4]*k).toFixed(3)+'*var(--b))';d.style.top='calc('+(r[5]*k).toFixed(3)+'*var(--b))';d.style.width=q(r[2]);d.style.height=q(r[3]);im.style.transform='translate('+q(-r[0])+','+q(-r[1])+')'};
  kap.kare(kare);
  kap.sevin=function(){var n=0;clearInterval(kap.z);kap.z=setInterval(function(){kap.kare('k'+(n%4));if(++n>9){clearInterval(kap.z)}},130)};
}
/* lobi */
var YER=[[-61,65.5],[-20.4,63.6],[20.4,63.6],[61,65.5]];
function lobi(){
  $('sahne').innerHTML='';$('isinlar').innerHTML='';
  OY.forEach(function(o,i){
    var y=YER[i],b=el('div','isin');b.style.cssText='left:calc('+y[0]+'*var(--b));top:calc('+(y[1]-59)+'*var(--b));background-image:url(v/isin-'+i+'.webp);opacity:'+(o.bot?0:.85);$('isinlar').appendChild(b);
    var d=el('div','yuva');d.style.cssText='left:calc('+y[0]+'*var(--b));top:calc('+y[1]+'*var(--b))';
    var p=el('div','ped');p.style.backgroundImage='url(v/ped-'+(o.bot?'b':i)+'.webp)';d.appendChild(p);
    d.appendChild(el('div','gl'));var k=el('div','kr');k.style.animationDelay=(-i*.6)+'s';karakter(k,o.id,'oy','n0',.123);d.appendChild(k);
    d.appendChild(el('div','lv l-'+i+(o.bot?'b bot':''),'<i class="sm s-'+(o.bot?'bot':'onay')+'"></i><b>'+KADRO[o.id].ad+'</b>'+(o.bot?'<i class="sm s-dokun katil"></i>':'')));
    var t=el('button','tut');t.setAttribute('aria-label',KADRO[o.id].ad+(o.bot?', katıl':', çık'));t.onclick=function(){o.bot=o.bot?0:1;lobi()};d.appendChild(t);
    $('sahne').appendChild(d);
  });
  document.querySelector('.yuzler').innerHTML=yuz('aslan')+(W>200?yuz('robot'):'');sigdir('.yuva b');
}
var bs=2;function bot(){document.querySelector('#botd b').textContent=['','Kolay','Orta','Zor'][bs];document.querySelector('.cubuk').setAttribute('data-n',bs)}$('botd').onclick=function(){bs=bs%3+1;bot()};bot();
var MOD=[['Turnuva','5 oyun'],['Turnuva','10 oyun'],['Tek oyun','Sen seç'],['Karışık','Durmadan']],mi=0;$('mod').onclick=function(){mi=(mi+1)%MOD.length;this.querySelector('b').textContent=MOD[mi][0];this.querySelector('small').textContent=MOD[mi][1]};
/* oyunlar */
var kume='hepsi',so=13;
function oyunlar(){
  $('sekme').innerHTML='';KUME.forEach(function(k){var b=el('button','lv '+(k[0]==kume?'l-sari':'l-celik'),'<b>'+k[1]+'</b>');b.onclick=function(){kume=k[0];$('kartlar').scrollTop=0;oyunlar()};$('sekme').appendChild(b)});
  var g=$('kartlar'),st=g.scrollTop,w=g.clientWidth-1,n=Math.max(2,Math.floor(w/(34*B)));g.style.setProperty('--kw',Math.floor(w/n*100)/100+'px');g.innerHTML='';
  OYUN.forEach(function(o,i){if(kume!='hepsi'&&o[3]!=kume)return;var b=el('button','kart'+(i==so?' sec':''),'<i class="rs" style="background-image:'+resim(o[1])+'"></i><i class="cr"></i><i class="rz"><i class="sm s-'+o[2]+'"></i></i><b>'+o[0]+'</b>');b.onclick=function(){so=i;oyunlar()};g.appendChild(b)});g.scrollTop=st;
  var o=OYUN[so];$('oresim').style.backgroundImage=resim(o[1]);$('oad').textContent=o[0];$('onasil').textContent=o[4];$('osim').className='sm s-'+o[2];$('otip').textContent=TIP[o[2]];sigdir('.kart b,#oad');
}
/* karakterler */
var kat='hayvan',kim=1;
function liste(){return Object.keys(KADRO).filter(function(i){return KADRO[i].kat==kat})}
function karakterler(yeni){
  var id=OY[kim].id;
  $('kisiler').innerHTML='';OY.forEach(function(o,i){var b=el('button','lv l-'+i+(i==kim?'':'b'),yuz(o.id)+'<b>'+(o.bot?'Bot ':W<205?'Kişi ':'Oyuncu ')+(i+1)+'</b>');b.onclick=function(){kim=i;kat=KADRO[OY[i].id].kat;karakterler(1)};$('kisiler').appendChild(b)});
  $('katlar').innerHTML='';KAT.forEach(function(k){var b=el('button','lv '+(k[0]==kat?'l-sari':'l-celik'),yuz(k[2])+'<b>'+k[1]+'</b>');b.onclick=function(){kat=k[0];$('yuzl').scrollTop=0;karakterler()};$('katlar').appendChild(b)});
  var g=$('yuzl'),st=g.scrollTop,w=g.clientWidth-1,n=Math.floor(w/(19.5*B)),a=null;g.style.setProperty('--yw',Math.floor(w/n*100)/100+'px');g.innerHTML='';
  liste().forEach(function(i){var c=KADRO[i];if(c.alt!==a){a=c.alt;if(a)g.appendChild(el('p','',a))}
    var s=-1;OY.forEach(function(o,j){if(o.id==i)s=j});var ad=c.ad.length>9?c.ad.split(' ').pop():c.ad;var b=el('button','kisi'+(i==id?' sec':''),yuz(i)+'<b>'+ad+'</b>'+(s>=0?'<u style="background:'+RENK[s]+'">'+(s+1)+'</u>':''));
    b.onclick=function(){if(s>=0&&s!=kim)OY[s].id=OY[kim].id;OY[kim].id=i;karakterler(1)};g.appendChild(b)});g.scrollTop=st;
  $('vad').textContent=KADRO[id].ad;$('vped').style.backgroundImage='url(v/ped-'+kim+'.webp)';$('visin').style.backgroundImage='url(v/isin-'+kim+'.webp)';
  $('vhale').style.background='radial-gradient(closest-side,'+KADRO[id].r+',transparent)';
  sigdir('#kisiler b,#katlar b,.kisi b,#vad,#e-karakter h2');
  if(yeni){karakter($('vkr'),id,'hd','k3',.158);$('vkr').sevin()}
}
function gec(d){var l=liste(),i=l.indexOf(OY[kim].id);OY[kim].id=l[(i+d+l.length)%l.length];karakterler(1)}
$('once').onclick=function(){gec(-1)};$('sonra').onclick=function(){gec(1)};
/* sonuç */
var TUR=[{i:1,s:1,a:4,t:7},{i:3,s:2,a:3,t:6},{i:0,s:3,a:2,t:5},{i:2,s:4,a:1,t:2}];
function sonuc(){
  var kg=Math.min(33,(W-72)/4),sira=[2,1,3,4],YK={1:244,2:210,3:180,4:152};$('kursu').innerHTML='';$('kursu').style.setProperty('--kg','calc('+kg.toFixed(2)+'*var(--b))');
  sira.forEach(function(s,x){var t=TUR[s-1],o=OY[t.i],c=KADRO[o.id],d=el('div','bsm');d.style.cssText='left:calc('+(x*kg*.985).toFixed(2)+'*var(--b));height:calc(var(--kg)*'+(YK[s]/250)+');background-image:url(v/kursu-'+s+'.webp);z-index:'+(5-s);
    var p=el('div','ped');p.style.backgroundImage='url(v/ped-'+t.i+'.webp)';d.appendChild(p);var k=el('div','kr'),f=s==1?'k1':s==4?'a0':'n0',u=.0036*kg;if(s==1){var h=el('div','isin');h.style.backgroundImage='url(v/isin-'+t.i+'.webp)';d.insertBefore(h,p)}d.appendChild(el('div','gl'));karakter(k,o.id,s==1||s==4?'hd':'oy',f,u);d.appendChild(k);if(s==1){k.sevin();k.onclick=k.sevin}
    var a=el('div','arti','+'+t.a);var q=KADRO[o.id][s==1||s==4?'hd':'oy'][f];a.style.top='calc(var(--kg)*.1 + '+((q[5])*u-9.5).toFixed(2)+'*var(--b))';a.style.animationDelay=(.3+(4-s)*.25)+'s';d.appendChild(a);
    d.appendChild(el('div','lv l-'+t.i,'<b>'+c.ad+'</b>'));$('kursu').appendChild(d)});
  $('ilerle').innerHTML='<u class="dolu"></u><u class="dolu"></u><u></u><u></u><u></u>';
  $('satirlar').innerHTML='';TUR.forEach(function(t,n){var o=OY[t.i];$('satirlar').appendChild(el('div','satir','<div class="lv l-'+t.i+'b"><span class="sira">'+(n+1)+'</span>'+yuz(o.id)+'<b>'+KADRO[o.id].ad+'</b><em>+'+t.a+'</em><strong>'+t.t+'</strong></div>'))});
  var b=document.querySelector('.baslik'),r=document.querySelector('.tur');r.style.left=(b.offsetLeft+b.offsetWidth-1.4*B)+'px';
  var k=$('konfeti');k.innerHTML='';for(var i=0;i<16;i++){var u=el('u');u.style.cssText='left:'+(4+i*3.9)+'%;background:'+RENK[i%4]+';animation-duration:'+(4.2+(i*7%5)*.7)+'s;animation-delay:'+(-(i*37%50)/8)+'s';k.appendChild(u)}
}
/* oyun içi */
function hud(can){
  $('koseler').innerHTML='';var ys=['k-su','k-sa','k-ga','k-gu'],pu=[2,3,1,0],cn=[2,3,1,0],kn=[[0,0],[30,-22],[-26,10],[0,0]];
  OY.forEach(function(o,i){var v='';if(can)for(var j=0;j<3;j++)v+='<i class="sm s-kalp'+(j<cn[i]?'':'b')+'"></i>';else v=pu[i];
    var d=el('div','kose '+ys[i]+' n'+i+((i==0||i==2)?' ters':'')+(can&&!cn[i]?' elendi':''),'<div class="kol"><u style="transform:translate('+kn[i][0]+'%,'+kn[i][1]+'%)"></u></div><button class="eylem" aria-label="Zıpla"></button><div class="levha" style="background-image:url(v/h-'+i+'.webp)">'+yuz(o.id)+'<b'+(i==2?' style="color:#0A1A2F"':'')+'>'+KADRO[o.id].ad+'</b><span class="deger">'+v+'</span></div>');$('koseler').appendChild(d)});sigdir('.levha b');
}
/* ayarlar */
var AYAR=[{k:'ses',ad:'Ses',s:'sk k-ses',o:['Açık','Kapalı'],d:0},{k:'titre',ad:'Titreşim',s:'sk k-titre',o:['Açık','Kapalı'],d:0},{k:'bot',ad:'Botlar',s:'sm s-bot',o:['Kolay','Orta','Zor'],d:1},{k:'uzun',ad:'Turnuva',s:'sm s-kupa',o:['3 oyun','5 oyun','10 oyun'],d:1}];
function ayar(){
  AYAR[2].d=bs-1;$('ayarlar').innerHTML='';AYAR.forEach(function(a){var r=el('div','asat','<i class="'+a.s+'"></i><span>'+a.ad+'</span>'),g=el('div','asec');
    a.o.forEach(function(t,i){var b=el('button','lv '+(i==a.d?'l-sari':'l-koyu'),'<b>'+t+'</b>');b.setAttribute('aria-pressed',i==a.d);b.onclick=function(){a.d=i;if(a.k=='bot'){bs=i+1;bot()}if(a.k=='uzun'){mi=0;MOD[0][1]=a.o[i];$('mod').querySelector('b').textContent=MOD[0][0];$('mod').querySelector('small').textContent=MOD[0][1]}ayar()};g.appendChild(b)});
    r.appendChild(g);$('ayarlar').appendChild(r)});
}
/* kural seçimi */
var KURAL=[['hizli','Hızlı Çekim','Her şey bir buçuk kat hızlı'],['agir','Ağır Çekim','Her şey yavaş akar'],['isik','Işıklar Söndü','Yalnız karakterlerin çevresi görünür'],['tepe','Tepetaklak','Sahne baş aşağı döner'],['capraz','Çapraz Eller','Tuşlar karşı köşeye geçer'],['cift','Çift Puan','Bu oyunda puanlar ikiye katlanır']];
function kural(ilk,kisi,oyun){ // ilk: gösterilen üç kuralın başı
  var o=OY[kisi],q=$('ksecen');q.className='lv l-'+kisi;q.innerHTML=yuz(o.id)+'<span><b>'+KADRO[o.id].ad+'</b><small>kural seçiyor</small></span>';$('e-kural').classList.toggle('dn',kisi==0||kisi==3);
  $('kres').style.backgroundImage=resim(OYUN[oyun][1]);$('kad').textContent=OYUN[oyun][0];$('kkart').innerHTML='';
  KURAL.slice(ilk,ilk+3).forEach(function(k){var b=el('button','kk pn p-celik','<i class="oyuk"><i class="sk k-'+k[0]+'"></i></i><b>'+k[1]+'</b><em>'+k[2]+'</em>');b.onclick=function(){[].forEach.call($('kkart').children,function(x){x.className='kk pn '+(x==b?'p-sari':'p-celik')})};$('kkart').appendChild(b)});sigdir('.kk b');
}
/* tanıtım + geri sayım */
function tanit(oyun,kr){var o=OYUN[oyun];$('tsim').className='sm s-'+o[2];$('ttip').textContent=TIP[o[2]];$('tad').textContent=o[0];$('tnasil').textContent=o[4];$('trozet').style.display=kr<0?'none':'';if(kr>=0)$('trozet').innerHTML='<i class="sk k-'+KURAL[kr][0]+'"></i><b>'+KURAL[kr][1]+'</b>';sigdir('#tad')}
function say(y,vur){var s=$('sayac');s.className='sayac'+(y.length>1?' yazi':'');s.setAttribute('data-y',y);s.firstElementChild.textContent=y;if(vur){void s.offsetWidth;s.className+=' vur'}}
$('e-tanit').onclick=function(){['3','2','1','BAŞLA'].forEach(function(y,i){setTimeout(function(){say(y,1)},i*900)})};
function goster(){
  B=Math.min(innerHeight/100,innerWidth/176);W=innerWidth/B;document.documentElement.style.setProperty('--b',B+'px');
  var h=(location.hash||'#lobi').slice(1),e=h.split('-')[0],alt={ayar:'lobi',dur:'hud'}[e];if(!$('e-'+e))e='lobi';
  [].forEach.call(document.querySelectorAll('.ek'),function(s){s.classList.toggle('ac',s.id=='e-'+e||s.id=='e-'+alt)});
  if(e=='lobi'||alt=='lobi')lobi();if(e=='oyunlar')oyunlar();if(e=='karakter')karakterler(1);if(e=='sonuc')sonuc();if(e=='hud'||alt=='hud')hud(h=='hud-can');if(e=='ayar')ayar();if(e=='kural')kural(h=='kural-2'?3:0,h=='kural-2'?3:2,13);if(e=='tanit'){tanit(h=='tanit-basla'?3:1,h=='tanit-basla'?5:2);say(h=='tanit-basla'?'BAŞLA':'3')}
}
[].forEach.call(document.querySelectorAll('[data-git]'),function(b){b.addEventListener('click',function(){var g=b.getAttribute('data-git');location.hash=g})});
addEventListener('hashchange',goster);addEventListener('resize',goster);goster();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(goster);
})();
