# Oyun Sistemi

**10 saniyelik anlatım:** "Tuşuna bas, oyna. Elenen tüfler. Sonuncu, sıradaki oyunun kuralını bozar."

Sayılar başlangıç değeridir, gerçek oyuncularla denenip ayarlanmalı.

## A) Tüf tüf

**Nişan:** Elenen karakter kendi köşesine geçer. Önündeki ok 90 derecelik alanı kendiliğinden tarar (bir uçtan öbürüne 1,5 sn). Tuşa basınca top okun yönüne gider ve sahayı 0,6 sn'de geçer.

**Bekleme:** İlk top 2 sn'de, sonrakiler 5 sn'de hazır olur. Karakterin yanakları şişer, tam şişince atabilir. Ayrı sayaç gerekmez. Top birikmez.

**İsabet:**
- Hareketli oyunda hedef 1 sn boyunca %30 yavaşlar ve yarım karakter boyu itilir. İtme kimseyi sahadan düşüremez.
- Hareketsiz oyunda kâğıt, hedefin kendi alanını 1 sn kısmen örter.

**Üst üste vurulmama:** Vurulan kişi 7 sn koruyucu baloncuk alır. Bekleme 5 sn olduğu için sıradaki top aynı kişiye işlemez, başkasına nişan almak gerekir. İki atıcı da aynı kişiye yüklenemez.

**Kimse elenmeyen oyunlar:** Oyunun ortasında 3 sn "Tüf Molası" olur. Oyun donar, o an sonuncu olan tek top atar. İsabetin etkisi oyun devam edince başlar. Eşitlikte son puanını en erken alan atar.

| Kişi | Nasıl çalışır |
|---|---|
| 4 | En çok 2 atıcı olur, tek kişi kalınca oyun biter |
| 3 | Boş yer bot olur. Bot kapalıysa tek atıcı olur |
| 2 | Botlar varsayılan olarak açık. Kapalıysa elemeli oyun 3 kısa raunt oynanır, raundu kaybeden sıradaki raunda bir topla başlar |
| 2'ye 2 | Elenen yalnızca karşı takıma atar, top takım arkadaşının içinden geçer |

**Birini bilerek kazandırma:** Tamamen önlenemez, biraz kin zaten eğlencedir. Üç sınır yeter: etki küçük, baloncuk 7 sn, süreli oyunların son 5 saniyesinde tüf kapalı. Test ölçüsü: son ikide daha çok vurulan kişi oyunların en az %40'ını kazanabilmeli. Altında kalırsa yavaşlatma %20'ye iner.

**Özel mermiler:** Her oyuncunun bir oyundaki 3. topu özeldir ve rastgele gelir. Yalnızca hareketli oyunlarda çıkar.
- **Islak Kâğıt:** Yüze "şlap" diye yapışır, hedef 1,5 sn yalpalar.
- **Sakız:** Düştüğü yerde 3 sn yapışkan leke kalır, basan yavaşlar.
- **Hıçkırık:** Hedef 3 sn içinde üç kez istemsiz zıplar.
- **Gıdak:** Hedef 3 sn tavuğa dönüşür, etkisi normal topla aynıdır.

## B) Kural kartları

**Seçim:** Önce sıradaki oyun gösterilir, sonra 3 kart açılır. Işık kartların üstünde gezer, sonuncu tuşuna basınca seçilir. Süre 8 sn, dolarsa rastgele kart gelir. Sonuncu botsa kart 2 sn'de rastgele seçilir. Takımda, kaybeden takımın ilk eleneni ya da az puanlısı seçer.

**Türler:** A = itişme/eleme, Y = yarış, T = toplama, N = nişan, R = refleks.

| # | Kart | Etki | Çalışmaz |
|---|---|---|---|
| 1 | Buz Pisti | Zemin kayar, durmak zorlaşır | N, R |
| 2 | Dev Kafa | Herkesin kafası iki kat büyür | R |
| 3 | Ters Yön | Karakterler ters yöne döner veya koşar | N, R |
| 4 | Turbo | Oyun %25 hızlanır | Yok |
| 5 | Sis | Herkes yalnızca kendi çevresini görür | N, R |
| 6 | Rüzgâr | Rüzgâr iter, yönü 10 sn'de bir değişir | R |
| 7 | Lastik Gövde | Çarpışanlar iki kat uzağa seker | Y, N, R |
| 8 | Ağır Taç | Genel birinci taç takar, %15 yavaşlar | N, R |
| 9 | Seri Tüf | Bekleme 5 yerine 3 sn olur | Y, T, N, R |
| 10 | İkinci Şans | Herkes bir kez elenmekten kurtulur | Y, T, N, R |
| 11 | Altın Son | Son 10 sn'de puanlar iki kat | A, Y, R |
| 12 | Müzik Dursun | 10 sn'de bir müzik durur, herkes 1 sn donar | R |
| 13 | Yalancı İşaret | İki kez sahte "Şimdi!" çıkar | A, Y, T, N |
| 14 | Ördek Geçidi | Sahadan ördekler geçer, kafa karıştırır | Yok |
| 15 | Tavuk Modu | Herkes tavuk olur, her basışta gıdaklar | Yok |

**Birikme kararı: birikmez.** Aynı anda 1 kart olur, 1 oyun sürer, sonra silinir. İki kart üst üste binince oyunu anlamak zorlaşır ve her çifti ayrı ayrı denemek gerekir. Uyumsuz kart hiç sunulmaz. Her türde en az 4 uygun kart vardır.

Seri Tüf'te baloncuk 7 sn kalır, yani aynı kişi yine ezilmez.

**Bilerek sonuncu olma:**
- Sonuncu 0 puan alır.
- Kart, seçen dahil herkesi etkiler. Kişisel güç veren kart yoktur.
- Refleks dışındaki oyunlarda 10 sn hiç tuşa basmayan seçim hakkını kaybeder, kart rastgele gelir.

## C) Maç akışı

| | Kısa (varsayılan) | Uzun |
|---|---|---|
| Oyun sayısı | 5 | 10 |
| Ortalama süre | Yaklaşık 5 dk | Yaklaşık 9-10 dk |
| En uzun süre | Yaklaşık 6,5 dk | Yaklaşık 13 dk |

Hesap: ortalama oyun 40 sn, aralar yaklaşık 14 sn. Zil çalarsa maç saklanır, sonra kaldığı yerden sürer.

**Puan:** Teklide 3-2-1-0. 2'ye 2'de kazanan takıma 1. Bot kapalı 2 kişide 1-0. Berabere kalanlar üst sıranın puanını alır.

**Final:** Son oyunda puanlar iki kat. Herkes oynar, kimse kenarda beklemez. Toplam eşitse finalde üstte olan kazanır, o da eşitse iki şampiyon olur.

**Takım:** Maç başında "Herkes Tek" veya "2'ye 2" seçilir. Telefonun solundaki iki kişi bir takım, sağındaki iki kişi öbür takımdır. Takım değiştirmek için yer değiştirilir, ayrı menü yoktur. Eksik yeri bot doldurur.

**Oyunlar arası, en çok 16 sn:** sonuç 4 sn, kart en çok 8 sn, sıradaki oyunun tek resimli anlatımı 4 sn. Kart seçilirken diğerleri tuşa basıp karakterini zıplatır ve bağırtır.

**Maç sonu:** Kupa ve iki komik unvan gelir: "Keskin Nefes" (en çok isabet) ve "Kâğıt Mıknatısı" (en çok vurulan). Puan vermezler, güldürürler.

## D) Tekrar oynatma ve para

**Açılanlar:** Biten kısa maç 1, uzun maç 2 yıldız verir. Yıldız kişiye değil telefona yazılır, kazanan fazla almaz. Böylece "kimin hesabı" kavgası çıkmaz.

| İçerik | Baştan açık | Açılacak | Bedel |
|---|---|---|---|
| Karakter | 8 | 16 | 3 yıldız |
| Şapka | 4 | 20 | 1 yıldız |
| Mermi görünümü (çorap, ponpon...) | 2 | 10 | 2 yıldız |
| Kural kartı | 9 | 6 | İlk 6 maçın her birinde 1 tane |

Toplam 88 yıldız eder. Her şey baştan görünür, oyuncu istediğini seçer. Hepsi yalnızca görünüştür, güç vermez (kartlar zaten herkese aynı işler). Turbo, Ördek, Tavuk ve Yalancı İşaret baştan açık olmalı, yoksa refleks oyunlarına kart yetmez. **Mini oyunların tümü baştan açıktır.**

**Para:**
- Reklam yalnızca maç bitip ana menüye dönünce çıkar. En çok 2 maçta bir gösterilir, ilk 3 maçta hiç yoktur.
- Tek seferlik "Reklamsız" satın alımı.
- İçi baştan görünen 1-2 kostüm paketi.
- Satın almadan önce ebeveyn onayı. Geri sayım, "son şans" yazısı ve sürpriz kutu yok.
- Çocuklar hedef kitlede olduğu için yayından önce Google Play'in güncel aile ve reklam kuralları kontrol edilmeli.

## Attıklarım

| Atılan | Neden |
|---|---|
| Biriken kartlar | Oyunu anlaşılmaz yapar |
| Sürükleyerek nişan | Tek tuş kuralını bozar |
| Tüf isabetine puan | Bilerek elenmeyi özendirir |
| Mermi çantası | Seçim ekranı oyunu yavaşlatır |
| Ayrı final modu | Öğretilecek fazladan kural |
| Seviye, günlük seri, sezon bileti | Çocuğa "her gün gir" baskısı |
| Ödüllü reklam | Çocuğu reklam izlemeye iter |
| Güç satışı | Aynı masada haksızlık yaratır |
