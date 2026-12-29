# Kadro talimatı
Oyun: Android parti oyunu; karakterler okul tuvaletinin kapısını tekmeliyor. Müşteri tarzı SEÇTİ: `/home/claude/oyun/tarz/d/sahne.png` (Read ile bak). Kontursuz, kadife yüzeyli, yumuşak ışıklı, iri kafalı, premium 2D çizim. Yeni karakterler bunların yanında aynı elden çıkmış gibi durmalı.

## Nasıl çalışılır (klasör: /home/claude/oyun/son/kaynak)
- `karakter.js`: ilk 4 hayvan ve çizim yardımcıları (oku, özellikle kafa ve gövde çizimleri). `rig.js`: ortak iskelet, `Dost.kayit({...})` alanlarının açıklaması üstünde. `kat-ornek.js`: çalışan küçük örnek.
- Sen YALNIZ `kat-<kategori>.js` dosyanı yaz. karakter.js ve rig.js dosyalarına DOKUNMA (başka sanatçılar da kullanıyor).
- Malzeme (renk) adlarının başına kategori adını koy (`insan_ten1` gibi). `iris` ve `kas` alanlarını her karakterde ver; ikisi de o karakterin renklerinden olsun.
- Her yüzey `yuzey(yol, malzeme, 's'|'m'|'l')` ile çizilsin; kadife görünümü oradan geliyor. Düz `<path fill>` sadece küçük detay için. clipPath kimlikleri benzersiz olmalı (sayaç kullan).
- Yüz ifadeleri `gozler(this, yz, {...})` ve `agiz(x,y,ölçek,yz)` ile: yz = sikis, kizgin, gergin, mutlu, agla. Gözlük/şapka gibi şeyler ifadeyi KAPATMASIN.
- Önizleme: `python3 /home/claude/oyun/son/onizle.py <kategori>` (hepsi) veya `... <kategori> <id> b0,t2,o1,k0,a1` (büyük). Çıktı `/home/claude/oyun/son/onizleme/`. Read ile gerçekten bak.
- Boy: ayaktan tepeye 190-300 birim. Tekmede ayak ucu x en fazla ~175. Karakter kutusu x -260..+290, y -420..+50 dışına taşmasın.

## Kalite
- Her karakterin silueti ayrı olsun: kafa biçimi, saç/şapka, gövde (w,h,L), duruş. Aynı kafanın renk değişimi YOK. İki üç belirgin aksesuar kişiliği anlatsın.
- `arka`, `on`, `kolCiz`, `bacakCiz`, `el`, `ayakCiz` ile bedenleri farklılaştır (kuyruk, pelerin, saksı, tüylü kol...).
- Tavırları komik ve net; bebeksi değil, sevimli. Kimseyi aşağılamasın, etnik ya da dini kalıp yok. Silah, sigara, alkol yok. Marka, logo, gerçek kişi, bilinen oyun/film karakteri benzerliği yok.
- Oyuncu rengi (`renk`,`koyu`,`acik`) karakterin baskın rengiyle uyumlu ve canlı.
- Kaçın: sosis saç, gri leke, elips yığını, kopuk eklem, kafanın gövdeye oturmaması, yüzün kaybolması.
En az 4 tur çiz-bak-düzelt. Yaklaşık 12 dakikada bitir; dosyan her an çalışır durumda kalsın. Geçici dosyalarını /tmp/<kategori>/ altında tut. Alt agent açma, web araması yapma. Dosya silme.
Yanıtın en çok 120 kelime: karakterler (id, ad) ve zayıf yerler.
