# Dört Köşe — geliştirici notu (yapay zekâ araçları için)
Sürüm 1.1 (versionCode 11), 28.12.2026. Kullanıcı Türkçe yazar, telefondan; cevaplar kısa ve sade olsun.

## Oyun
Stickman Party tarzı, tek telefonda 2-4 kişilik Android parti oyunu, yatay, 21 mini oyun, 2D (3D yok).
Özel karakterler: Ako (kangal), Pele (beyaz erkek pomeranian, topa bayılır), Batı (husky, kod adı kurta), Gece (16-17 yaş, kıvırcık saç, bordo hırka, ela göz).
Kurallar: çocuksu olmasın (lise/yetişkin); joystick'e basmak hamledir, ayrı düğme yok; oyunlar sadece dokunmalı olmasın;
Gece+Ako sahnesi yalnız Gece kazanınca (şakadan vurur, sarılma yok); Pele kazanınca Gece'nin kucağında mutlu, kaybedince üzgün gelir, Gece başını okşar.
Görsel kararlarda önce örnek resim göster.

## Dosyalar (son/)
oyun.js çekirdek, oyunlar2.js sürüklemeli oyunlar, oyunlar.js diğerleri, canlilik.js müzik/güçler/efektler,
iskelet.js + parca.py karakter iskeleti, canli.js menü sahneleri, arayuz.js + sablon.html + ek.css + tema.css arayüz,
kaynak/ çizimler (SVG), varlik/ hazır görseller, derle3.sh web derlemesi (cikti3/), ../yap.sh APK.

## Kurulum
- Betiklerdeki yollar /home/claude/oyun/son: depo farklı yerdeyse önce bu yolu kendi yoluna çevir (tercihen betikleri göreli yola geçir).
- derle3.sh `../uc/node_modules/.bin/esbuild` ister: depo kökünde uc/ klasörü açıp içinde `npm i esbuild`.
- yap.sh Android build-tools (../sdk/bt/<sürüm>/) ve android.jar (../sdk/pl/<sürüm>/) ister; SDK pakette yok. minSdk 21, targetSdk 36, ayrıca JDK.
- Testler: Playwright + Chrome (/usr/bin/google-chrome). sure.py (bot denemesi), akis2.py (çoklu dokunma), gor.py (ekran görüntüsü).
- İmza anahtarı (deneme.keystore) depoda YOK (depo herkese açık). Sahibi dosyayı depo köküne koyarsa telefondaki sürümün üstüne kurulur; yoksa yap.sh yenisini üretir. Google Play için ayrı bir yayın anahtarı gerekir.

## Durum ve sıradaki işler
Yalnız masaüstü Chrome'da denendi; gerçek telefon ve ses denenmedi.
Açık sorun: "çizilip yapıştırılmış" hissi. Öneri: zeminleri 3/4 bakışla yeniden çiz, araç sürücülerini gövdeye oturt, arenaları genişlet, arka plana hareket ekle.
Sonra: dokunmalı oyunları yönetilen oyunlara çevir.
