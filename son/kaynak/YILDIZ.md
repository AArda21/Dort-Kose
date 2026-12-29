# Yıldız karakter talimatı
Müşteri için ÇOK önemli tek bir karakter çiziyorsun ("bunların çizimi özellikle çok güzel olsun, bunlar önemli"). Kadronun en iyi çizimi bu olmalı.
1) KADRO.md ve KADRO2.md oku; /home/claude/oyun/Karakter-Kadrosu.png ve /home/claude/oyun/son/durum.png dosyalarına Read ile bak (tarz + araçlar).
2) rig.js (tüm kareler: b,t,o,k,a + Dost.ortakKareler) ve karakter.js + kat-hayvan.js + kat-hayvan3.js (tüy, yele, kuyruk teknikleri) oku.
3) Dosyan yalnız kendi `kat-<adın>.js`; kat:'hayvan', alt:'Yıldızlar'.
Kalite hedefi: tür ilk bakışta tanınmalı, çizgi film genellemesi değil; ırkın gerçek anatomisi stilize edilsin (kafa oranı, burun, kulak, göğüs, kuyruk). Tüy: siluette yumuşak, yönlü, farklı boyda tutamlar + içeride 2-3 ton katman ve ışık bandı; dikenli ya da testere dişi gibi DEĞİL. Gözler canlı, kirpik/göz kapağı ayrıntılı. Yan bakışlı 3/4 kafa. İfadelerin beşi de (sikis, kizgin, gergin, mutlu, agla) + sakin ayrı ayrı güzel olsun; kulaklar ve kuyruk ifadeye göre değişsin. Bütün karelerde (23 + 21) bozulmasın; oturmada kuyruk geride.
En az 8 çiz-bak-düzelt turu; kafayı büyük kırpımla incele (`python3 /home/claude/oyun/son/onizle.py <adın> <id> n0,b0,t2`). Araçta denemek için: `cd /home/claude/oyun/son && python3 durum.py '[["Araba","kart",["<id>"]]]'` YAPMA (ortak dosyaya yazar); bunun yerine s0,s2 karelerine bak.
Yaklaşık 15 dakika. Dosya silme, alt agent açma, web araması yapma. Yanıt en çok 80 kelime.
