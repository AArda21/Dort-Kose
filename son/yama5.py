import re
s=open('oyun.js').read()
def r(a,b):
    global s
    assert a in s,('YOK',a[:90]);s=s.replace(a,b,1)
r("UI=arayuz({$,O,KADRO,OYK,","""var VC=canliKur({cv:$('vc'),O,KADRO,RENK:TIP.map(t=>t.r),KOYU:TIP.map(t=>t.k),RM,hareket,kareNo,girdi:()=>$('e-lobi').classList.add('girdi'),topOyna(o,z,cz,tp){const q=peleMac(z),k=o.c.o||1,p=96*(q.o||1),e=q.ez*.1,T=()=>{if(q.top){const a=((q.rt*180/Math.PI/18|0)%4+4)%4;tp('top'+a,q.top[0]*k,q.top[1]*k)}};if(q.on)T();cz(q.n,(q.x-p*Math.sin(q.don))*k,(-(q.d||0)+q.hop+p-p*Math.cos(q.don))*k,(1+e)*(q.sx||1),1-e,q.don);if(!q.on)T()}});
UI=arayuz({$,O,KADRO,VC,""")
open('oyun.js','w').write(s)
s=open('arayuz.js').read()
r("const {$,O,KADRO,OYK,LISTE,KURAL}=C","const {$,O,KADRO,VC,LISTE,KURAL}=C")
i=s.index("/* karakter: ayak ortası");j=s.index("/* ---- oyunlar ---- */")
s=s[:i]+r'''/* ---- ana ekran: dört köşe ---- */
const MOD=[[3,'Turnuva','3 oyun'],[5,'Turnuva','5 oyun'],[10,'Turnuva','10 oyun'],[0,'Karışık','Durmadan']],YR=['su','sa','ga','gu'];
function lobi(){const K=$('koseler');K.innerHTML='';
 O.forEach((o,i)=>{const d=el('div','kl '+YR[i]),t=el('button','kdok');t.setAttribute('aria-label',KADRO[o.id].ad+', karakteri değiştir');t.onclick=()=>{kim=i;C.ses(1);C.ac('kadro')};const e=el('button','lv l-'+i+' ket','<i class="no">'+(i+1)+'</i><b>'+KADRO[o.id].ad+'</b><em>'+(o.insan?'Oyuncu':'Bot')+'</em>');e.setAttribute('aria-label',KADRO[o.id].ad+(o.insan?', bota çevir':', oyuncu yap'));e.onclick=()=>{o.insan=!o.insan;C.ses(o.insan);C.kaydet();lobi()};d.appendChild(t);d.appendChild(e);K.appendChild(d)});
 const m=MOD.filter(m=>m[0]==C.uzunluk())[0]||MOD[1];$('mod').querySelector('b').textContent=m[1];$('mod').querySelector('small').textContent=m[2]}
$('mod').onclick=()=>{const i=MOD.map(m=>m[0]).indexOf(C.uzunluk());C.uzunlukSec(MOD[(i+1)%MOD.length][0]);C.ses(1);lobi()};
$('oynaB').onclick=()=>C.basla();
'''+s[j:]
r("$('vped').style.backgroundImage='url(v/ped-'+kim+'.webp)';$('visin').style.backgroundImage='url(v/isin-'+kim+'.webp)';$('vhale').style.background='radial-gradient(closest-side,'+KADRO[id].r+',transparent)';sigdir('#kisiler b,#kkat b,.kisi b,#vad,#e-karakter h2');if(yeni)sevindir()}","$('vad').parentNode.className='lv vad l-'+kim;sigdir('#kisiler b,#kkat b,.kisi b,#vad');VC.kim(kim,yeni)}")
i=s.index("let sz=0;");j=s.index("function sec(id){");s=s[:i]+"function sevindir(){VC.sevin();C.ses(1)}\n"+s[j:]
i=s.index("function sonuc(S){");j=s.index(" $('snad').textContent=S.ad;");s=s[:i]+"function sonuc(S){if(S)SON=S;S=SON;if(!S)return;\n"+s[j:]
r("r.style.left=(b.offsetLeft+b.offsetWidth-1.4*B)+'px';sigdir('#devamB b,.satir b,.bsm .lv b');","r.style.left=(b.offsetLeft+b.offsetWidth+1.6*B)+'px';sigdir('#devamB b,.satir b')}")
i=s.index("\n const k=$('konfeti');");j=s.index("$('devamB').onclick");s=s[:i]+"\n"+s[j:]
r("if(h!='sonuc')$('konfeti').innerHTML='';","if(h!='lobi')$('e-lobi').classList.remove('girdi');")
r("'<div class=\"lv l-'+t.i+'b\">","'<div class=\"lv l-'+t.i+(t.s==1?' bir':'')+'\">")
r(",resim,karakter}}",",resim}}")
s=s.replace("l-celik'),'<b>'+k[1]","l-fil'),'<b>'+k[1]")
open('arayuz.js','w').write(s)
s=open('sablon.html').read()
logo='<svg viewBox="0 0 700 140" aria-hidden="true"><g font-family="Logo" font-size="82" text-anchor="middle" transform="translate(356,94) skewX(-6)"><text y="7" fill="#A8321A" stroke="#A8321A" stroke-width="22" stroke-linejoin="round">DÖRT KÖŞE</text><text fill="#FF6B2C" stroke="#FF6B2C" stroke-width="16" stroke-linejoin="round">DÖRT KÖŞE</text><text fill="#FFF8E8">DÖRT KÖŞE</text></g></svg>'
i=s.index('<section class="ek" id="e-lobi">');j=s.index('<section class="ek" id="e-oyunlar">')
s=s[:i]+'''<canvas id="vc" aria-hidden="true"></canvas>
<section class="ek" id="e-lobi">
 <div id="koseler"></div>
 <h1 class="logo2" aria-label="Dört Köşe">'''+logo+'''</h1>
 <button class="oyna2" id="oynaB"><b>OYNA</b></button>
 <div class="bar"><button class="lv l-fil" data-git="secim"><i class="sm s-kol"></i><b>Oyunlar</b></button><button class="lv l-fil mod" id="mod"><i class="sm s-kupa"></i><span><b>Turnuva</b><small>5 oyun</small></span></button><button class="lv l-fil" data-git="kadro"><i class="sm s-kisi"></i><b>Karakterler</b></button><button class="karo" data-git="ayar" aria-label="Ayarlar"><i class="sm s-cark"></i></button></div>
</section>
'''+s[j:]
i=s.index('<section class="ek" id="e-karakter">');j=s.index(' <div class="sagk"><div class="kisiler"')
s=s[:i]+'''<section class="ek" id="e-karakter">
 <div class="solk"><div class="bas"><button class="karo" data-git="lobi" aria-label="Geri"><i class="sm s-geri"></i></button><span></span><button class="karo" id="karis" aria-label="Karıştır"><i class="sm s-zar"></i></button></div>
  <button class="vdok" id="vdok" aria-label="Sevincini göster"></button>
  <div class="valt"><button class="karo" id="once" aria-label="Önceki"><i class="sm s-geri"></i></button><div class="lv vad"><b id="vad"></b></div><button class="karo" id="sonra" aria-label="Sonraki"><i class="sm s-ileri"></i></button></div></div>
'''+s[j:]
s=s.replace('<div class="kaydir" id="yuzl"></div></div></div></div>','<div class="kaydir" id="yuzl"></div></div></div><button class="lv l-sari buyuk tamam" data-git="lobi"><b>Tamam</b></button></div>')
s=s.replace('<div class="zemin z-sonuc"></div><div id="konfeti"></div>','').replace(' <div id="kursu"></div>\n','')
open('sablon.html','w').write(s)
