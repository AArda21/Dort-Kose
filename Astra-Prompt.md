# Görev: "Dört Köşe" oyununu geliştir, bütün karakterleri baştan tasarla

Google Play'e çıkacak gerçek bir Android parti oyunu yapıyoruz. Türü Stickman Party gibi: tek telefonda, aynı anda 2-4 kişi oynuyor. Telefon masada yatay durur, her oyuncunun bir köşesi vardır. Hedef: Stickman Party'den daha gelişmiş, daha güzel ve her telefonda akıcı çalışan bir oyun.

Ekteki `Dort-Kose-Proje.zip` oyunun çalışan şimdiki hali. Önce onu çalıştır, kodunu oku, `OKU.md` dosyasına bak. Oyunun kurallarını ve kodunu temel al. **Karakterlerin çizimini temel alma, onları sıfırdan sen tasarlayacaksın.**

## Çalışma sırası

1. Projeyi incele. Anlamadığın yer varsa işe başlamadan sor.
2. Önce yalnızca dört özel karakteri çiz ve bana resim olarak göster. Her biri için en az iki farklı tasarım ver, ben seçeyim.
3. Seçtiğim tarzda diğer karakterleri tasarla, hepsini tek resimde göster.
4. Onayımdan sonra karakterleri oyuna koy ve oyunun geri kalanını geliştir.

Her seferinde yeni oyun sürümü üretme. Görünümle ilgili kararlarda önce resim göster, seçimimi bekle.

## Dört özel karakter

Bunlar benim için çok önemli, kadronun en özenli çizimleri bunlar olmalı. Uzaktan bakınca birbirinden hemen ayırt edilmeliler. Irkların gerçek yapısını araştır, ona sadık kal, sonra çizgi filme uyarla.

**Ako: kangal köpeği**
- Kangal olduğu ilk bakışta anlaşılmalı.
- Kazanınca sevinir. Kaybedince uyur.

**Pele: beyaz pomeranian**
- Erkek. Kız gibi çizilmeyecek.
- Topla oynamaya bayılır. Toplu bir mini oyun geldiğinde, oyun başlamadan önceki 5'ten geri sayımda topa özel bir sevinç animasyonu oynar.
- Kazanınca topun etrafında koşup topla oynar. Kaybedince topa sadece dokunur.

**Batı: Sibirya kurdu (husky)**
- Kazanınca ulur. Kaybedince kısık sesle ulur ve başını öne eğer.

**Gece: 16-17 yaşında bir kız**
- Doğal kıvırcık saçlı. Sıkı bukle değil, düz dalgalı da değil, ikisinin arası.
- Tombik yanaklı, ela gözlü.
- Bordoyu çok sever, bordo hırka giyer. Kıyafeti yaşına uygun ve gündelik olsun.
- Kazanınca kurabiye yapıp yer. Kaybedince saçını düzleştiriciyle düzeltir.

**Gizli sahneler** (bu karakterler aynı maçtaysa, maç sonunda):
- Gece ile Ako: yalnızca Gece kazanınca çıkar. Gece, Ako'ya şakacıktan vurur. Sarılma yok. Kimsenin canı yanmaz, komik ve tatlı durur.
- Gece ile Pele: Pele kazanınca Gece'nin kucağında sevinir. Pele kaybedince üzgün üzgün Gece'nin kucağına gelir, Gece başını okşar.
- Bu sahnelerde yazı ve konuşma balonu olmayacak.

## Diğer karakterler

- Çok sayıda karakter olacak, şu an 80 tane var. İsim ve kategoriler `OKU.md` içinde. İsimleri koru, çizimleri baştan yap.
- Kategoriler: hayvanlar, insanlar, bitkiler, jöleler, yiyecekler, yaratıklar.
- Her birinin silueti farklı olsun. Aynı gövdenin renk değiştirmişi olmasın.
- Hayvanlar ve insanlar özellikle ayrıntılı olsun.
- Her karakterin kendi kişiliğine uygun, ayrı kazanma ve kaybetme animasyonu olacak.
- Her karakter her duruma hazır olmalı: koşma, zıplama, itme, atma, tutma, düşme, araba ve uçak kullanma, tank, tüf tüf üfleme, bekleme, sevinme, üzülme.

## Çizim tarzı

- 2D, yumuşak hatlı, modern, ışığı ve gölgesi olan kaliteli çizim. **3D model istemiyorum.**
- Sevimli olsun ama bebeksi olmasın. Liseliler ve yetişkinler de oynayacak.
- Bilinen bir oyun ya da film karakterine, markaya, gerçek bir kişiye benzemesin.

## Animasyon

Şimdiki en büyük şikâyetim bu: hareketler sert, oyun donuyormuş gibi hissettiriyor.

- Karakterleri eklemli iskeletle canlandır. Kol, bacak, gövde, baş, kuyruk ve saç ayrı ayrı hareket etsin. Birkaç resmi peş peşe göstermekle yetinme.
- Hareketten harekete geçiş yumuşak olsun, birden zıplamasın.
- Kollar ve bacaklar yanlış yere gitmesin. Her animasyonu kare kare kontrol et.
- Kuyruk ve saç gövdeyi hafif gecikmeyle izlesin, yere inişte esneme olsun, göz kırpsınlar.

## Kumanda

- Oyunlar sadece dokunmaktan ibaret olmayacak. Karakter ve araçlar gerçekten yönetilecek.
- Her köşede tek joystick olacak. Sürükleyince yönetir, **joystick'e basınca hamle yapar. Yanında ayrı buton olmayacak.**
- Dört kişi aynı anda sürükleyip basabilmeli.

## Oyunlar

- Bol mini oyun olsun, çoğu özgün olsun. Şu an 21 tane var, listesi `OKU.md` içinde.
- Üstten bakılan, araba sürülen, itişilen, kaçılan oyunlar ağırlıkta olsun. Mekanikler birbirinden farklı olsun.
- Sadece dokunmayla oynanan 9 eski oyunu gözden geçir, uygun olanları yönetilebilir hale getir.
- "Kapıyı Kır" kalacak: yan yana dört tuvalet kapısı, dört karakter tekmeliyor, en hızlı dokunan kapısını kırıp kazanıyor.
- Kaybeden, sıradaki oyun için bir kural seçer. Bu bizi rakiplerden ayıran özellik, koru ve geliştir.
- Elenen oyuncu boş kalmaz: tüf tüfle kâğıt top atıp rakipleri biraz zorlar. Atışlar arasında yaklaşık 5 saniye bekler. 2'ye 2 oyunlarda karşı takıma atar. Bu mekaniği daha eğlenceli hale getir.

## Arayüz

Yön seçildi, `Acilis-Ornekleri.png` dosyasına bak. Parlak renkler, krem ve turuncu tuşlar, kalın yazı, eğik bölümler.

- **Ana ekran 4 numara (Dört köşe):** ekran dörde bölünür, herkes kendi köşesinden çıkar, OYNA tuşu tam ortadadır. Köşelerde oyuncuların seçtiği karakterler görünür. Köşeye dokununca karakter değişir. Alttaki tuşlar karakterlerin üstünü kapatmasın.
- **Giriş animasyonu 1 numara (Kovalamaca):** karakterler koşarak gelir, köşelerine dağılır, ekran dörde bölünür. En fazla 2-3 saniye, dokununca geçilir.
- **Karakter seçme ve şampiyon ekranı 6 numara (Tek yıldız):** solda büyük karakter, sağda liste.
- Ekran geçişleri yumuşak olsun, arka planda karakterler hareket etsin.

**Daha önce reddettiklerim, bunlara benzemesin:**
- Pembe ve çocuksu arayüz
- Basit, tarayıcı oyunu gibi duran arayüz
- Lacivert ve altın renkli, okey oyununa benzeyen arayüz
- Okul temalı oyun (okulda oynanabilir ama oyunun konusu okul değil)

## Hız

- Zayıf telefonlarda bile akıcı olmalı, hedef saniyede 60 kare.
- Oyun açılırken takılma olmasın. Sıradaki oyunun resimlerini önceden yükle.
- Şu an dört karakterin resimleri yaklaşık 110 MB bellek kaplıyor. Bunu ciddi biçimde azalt.
- Uygulama şu an 64 MB, küçültmeye çalış.
- Her ekran oranında düzgün dursun: uzun telefon, küçük telefon, tablet.

## Teslim

- Telefona kurulabilen APK. Yan yana denemek istediğim için **paket adını `com.partioyunu.dortkose.astra` yap**, uygulama adı "Dört Köşe Astra" olsun. Öbür sürümün üstüne yazmasın.
- Bütün kaynak kod ve karakterlerin düzenlenebilir çizim dosyaları.
- Kısa bir değişiklik listesi. Neyi denediğini, neyi deneyemediğini açıkça yaz. Denemediğin şeye "çalışıyor" deme.

Benimle Türkçe, kısa ve sade konuş.
