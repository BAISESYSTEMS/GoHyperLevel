[English](ios-web-app.md) · [Español](ios-web-app.es.md) · [Français](ios-web-app.fr.md) · [Português](ios-web-app.pt.md) · [Italiano](ios-web-app.it.md) · **Türkçe** · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad ve katlanabilir cihazlar: yüklenebilir web uygulaması

Yerel (native) bir iOS uygulaması yok ve bu bilinçli bir tercih: HyperLevel, iPhone ve iPad'de **ana ekrandan açılan bir web uygulaması** olarak çalışır. Tarayıcı çubukları olmayan kendi penceresi, ajansınızın adını ve logosunu taşıyan bir simgesi, anlık bildirimleri ve simgede bir sayısı vardır. Düzenler telefona, iPad'e (dikey, yatay, Split View, Stage Manager) ve iPhone Duo gibi katlanabilir cihazlara göre hazırlanmıştır. App Store, inceleme ve derleme adımı yoktur: güncelleme, dağıtım (deploy) demektir.

| Parça | Nedir | Nerede |
| --- | --- | --- |
| **Yükleme** | Ana ekran meta etiketleri, her boyutta dokunma simgesi, güncel her iPhone/iPad/katlanabilir ekran için açık ve koyu açılış görselleri, `display: standalone` içeren bir manifest; hepsi ajansınızın rengi, adı ve logosuyla | `web/index.html` (head satırları derleme sırasında yazılır), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Yükleme kılavuzu** | Paylaş simgesinin çizimle gösterildiği sade bir “Ana Ekrana Ekle” penceresi. iOS'ta giriş yaptıktan birkaç saniye sonra görünür (yüklü uygulamada asla) ve kişi bazında hatırlanır | `web/src/ios/InstallSheet.tsx`, ayrıca *Ayarlar → Hesabım → iPhone ve iPad* |
| **Push** | Yüklü uygulamadan Web Push (iOS/iPadOS 16.4+), açıkça görünen bir **Bildirimleri aç** butonu; bir bildirime dokunmak doğru sayfayı açar | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Simge sayacı** | Uygulama simgesindeki okunmamış mesaj sayısı (Badging API). Hem uygulama hem de her push mesajı tarafından ayarlanır | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Telefon düzeni** | 600 px altında: alt çubuk (Ana sayfa, Mesajlar, Kişiler, Görevler, Daha fazla), aynı anda tek bölme, klavyeye duyarlı | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **iPad / açılmış ekran düzeni** | 600 px'ten itibaren: kenar çubuğu dar bir şerit olur; 720 px'ten itibaren: liste ve kayıt yan yana (gelen kutusu, kişiler, görevler; kişilerde yalnızca bir kişi açıkken, aksi halde tablonun tamamı), fırsatlar yan panel olarak açılır | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Klavye, kalem, imleç** | ⌘K, ⌘N, ⌘/ (genel bakış için ⌘ tuşunu basılı tutun), Esc; Apple Pencil her alana yazar (Scribble); imleç kullanılırken üzerine gelme efektleri, dokunuştan sonra takılı kalan efekt yok | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Her şey mevcut parçalardan (service worker, Web Push, manifest, beyaz etiket markalama) kurulmuştur. Yeni bir servis, kendi sunucusunda barındıran kişinin yapacağı bir ayar veya bir npm paketi gerektirmez. Web Push ve yükleme için **HTTPS** gerekir (gerçek bir sertifika veya `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Neler test edildi, neler edilmedi

Müşterilere bir şey vaat ederken bu konuda net olun.

- **Bu depoda test edildi:** saf mantık (algılama, kapatılabilen yükleme ipucu, push adımları, simge sayacı, paylaşım, klavye, genişlik sınıfları, katlanma okuması), sunucu (manifest, her markaya göre çizilen beyaz etiket simgeleri ve açılış görselleri, sayaç değeri, push içerikleri), sahte önbelleklerle service worker (push içinde sayaç, uygulamanın dışına hiç çıkmayan bildirim tıklamaları, abonelik değişikliği, çevrimdışı sayfa, önbellek boyutu), CSS korumaları (dvh, 16 px alanlar, dengeli süslü parantezler) ve **iOS user agent'ları ile iPhone 15, iPhone SE, iPad Pro 12,9" (yatay ve dikey), iPad mini, Split View (507 ve 678 px) ve iPhone Duo (katlı ve açık) görüntü alanlarında, açık ve koyu modda, headless Chromium'daki düzenler**: `npm run ios:shots`. Aynı çalıştırma **pencereyi tek oturumda 466×678 → 890×626 → 466×678 olarak değiştirir ve rotanın, sayfanın, kaydırma konumunun, açık iletişim penceresinin, açık menünün, yazılan metnin, seçimin ve odağın yeniden yükleme olmadan korunduğunu kontrol eder.**
- **Gerçek donanımda test edilmedi:** gerçek bir iPhone, iPad veya iPhone Duo. Chromium, WebKit değildir: Safari'nin kendi araç çubukları, ekran klavyesi (görsel görüntü alanı küçültülerek taklit edilir), ana ekrana yükleme, Apple'ın push servisi ve Badging API Apple'ın belgelediği gibi davranır ancak burada çalıştırılmadı. Farklı davranan bir şey görürseniz cihaz ve iOS sürümüyle birlikte bildirin.

<a id="install"></a>
## Yükleme

1. HyperLevel'i **Safari**'de açın ve giriş yapın (iOS/iPadOS 16.4+ üzerindeki diğer tarayıcılar da web uygulaması ekleyebilir; Instagram veya Gmail'inki gibi uygulama içi tarayıcılar ekleyemez, linki Safari'de açın).
2. **Paylaş** simgesine dokunun (iPhone: alt çubuk, iPad: sağ üst; yeni iOS sürümlerinde **⋯** altında olabilir), aşağı kaydırın, **Ana Ekrana Ekle** seçeneğine dokunun, **Web Uygulaması Olarak Aç** seçeneğini açık bırakın ve **Ekle** seçeneğine dokunun.
3. Bundan sonra HyperLevel'i bu simgeden açın. Uygulamanın içinde **bir kez daha giriş yapmanız** gerekir: Safari ile ana ekran uygulaması çerezleri paylaşmaz. Oturum bundan sonra girişiniz geçerli olduğu sürece devam eder (çerezin bir ömrü vardır, bu yüzden uygulamayı kapatsanız da kalır).

Pencere, iPhone veya iPad'de tarayıcıda giriş yaptıktan birkaç saniye sonra kendiliğinden görünür. *Anladım* onu iki hafta, ikinci kez iki ay, üçüncü kez (veya *Bir daha gösterme*) kalıcı olarak gizler. Bu tercih o cihazda kişi bazında hatırlanır. Pencere yüklü uygulamanın içinde, Android uygulamasında veya başka sistemlerde hiç görünmez. Aynı kılavuza her zaman *Ayarlar → Hesabım → iPhone ve iPad* altından ulaşabilirsiniz.

<a id="white-label"></a>
### Beyaz etiket

Ajansın **adı, rengi ve logosu** (*Ajans → Markalama* veya müşterinin kendi alan adındaki kendi markası) şunlarda kullanılır:

- manifest (`name`, `short_name`, `theme_color`) ve `apple-mobile-web-app-title`,
- **dokunma simgeleri** (120, 152, 167, 180 ve 1024 px; opak ve kenardan kenara, köşeleri iOS kendisi yuvarlar) ve Android simgeleri (192, 512 ve maskable bir 512). Bunlar sunucuda marka renginde logoyla çizilir (yüklenen veya linki verilen bir PNG/JPEG; SVG verilirse veya logo yoksa adın ilk harfi kullanılır),
- **açılış görselleri**: `server/services/pwa-devices.ts` içinde listelenen her ekran için uygulamanın kendi arka plan renginde uygulama simgesi ve adı, açık ve koyu.

Markalamada hiçbir değişiklik yoksa birlikte gelen HyperLevel simgeleri kullanılır (`icon-1024.png` dosyasından ölçeklenir). Görseller istendiğinde üretilir (birkaç milisaniye; en büyük iPad görseli yaklaşık 150 ms), bellekte tutulur ve tarayıcı tarafından bir saat önbelleğe alınır.

> **iOS adı, simgeyi ve açılış görselini uygulama eklenirken okur.** Markalamayı değiştirdikten sonra yeni görünümü
> görmek için uygulamayı ana ekrandan kaldırıp yeniden ekleyin.

<a id="push-notifications-on-iphone-and-ipad"></a>
## iPhone ve iPad'de anlık bildirimler

Apple'ın gereklilikleri ve HyperLevel'in bunları nasıl karşıladığı:

| Gereklilik | HyperLevel'de |
| --- | --- |
| iOS/iPadOS **16.4 veya daha yeni** | Sürüm daha eskiyse ayarlar sayfası bunu belirtir (`push-flow.ts`). |
| Uygulama **ana ekranda** olmalı (Safari sekmesinde `PushManager` yoktur) | Manifest'te `display: standalone`; ayarlar sayfası “Önce ana ekrana ekleyin” açıklamasını kılavuz butonuyla gösterir. |
| İzin yalnızca **bir dokunuşla** istenebilir | *Ayarlar → Hesabım → Bildirimler → **Bildirimleri aç***: tıklama işleyicisindeki ilk `await`, `Notification.requestPermission()` çağrısıdır. |
| **Her** push bir bildirim göstermeli (sessiz push'lar aboneliğin kaldırılmasına yol açar) | Service worker her zaman bir bildirim gösterir; içerik okunamazsa genel bir bildirim. |
| Geçerli bir **VAPID** iletişim adresi | Yöneticinin e-posta adresi veya `PGHL_PUSH_CONTACT` (`mailto:` veya `https:` adresi). Apple'ın `web.push.apple.com` uç noktası kabul edilir. |

Ayarlar sayfası adımları tek tek gösterir: *Önce yükleyin* → *Bildirimleri aç* → *açık* (hangi konularda bildirim alacağınızın seçimi ve bir test butonuyla); *engellenmiş* durumu anahtarın nerede olduğunu açıklar (iOS'ta **Ayarlar → Bildirimler → HyperLevel**); *Cihazı yeniden bağla*, iOS'ta izin olduğu halde bu cihaz artık kayıtlı değilse görünür (abonelik değiştirilmiştir veya başka biri giriş yapmıştır). Push servisi bir aboneliği değiştirdiğinde (`pushsubscriptionchange`) service worker da kendiliğinden yeniden abone olur.

**Bildirimlerden derin linkler.** Bir bildirime dokunmak yüklü uygulamayı açar veya öne getirir ve ilgili sayfayı (`/app/conversations/<id>`, `/app/tasks`, …) doğru alt hesapta (`?loc=`) gösterir. Yalnızca `/app` içindeki yollar açılır; diğer her şey başlangıç sayfasına gider.

<a id="the-number-on-the-app-icon"></a>
### Uygulama simgesindeki sayı

Simge kaç mesajın okunmadığını gösterir (görebildiğiniz tüm alt hesaplar, yalnızca gelen kutusunu kullanma yetkiniz varsa; alt çubuktaki sayı yalnızca ekrandaki alt hesabı sayar). Bu sayıyı şunlar ayarlar:

- uygulama; her öne geldiğinde, her sayfa geçişinden sonra ve görünür olduğu sürece 90 saniyede bir (`GET /api/app-badge`),
- **service worker**; her push mesajının içindeki `badge` sayısından. Böylece uygulama kapalıyken de doğrudur.

Sayı 0 olduğunda kaybolur. iOS, simge sayacına ancak bildirimlere izin verildikten sonra olanak tanır. Badging API desteği olmayan tarayıcılar hiçbir şey göstermez.

<a id="layouts"></a>
## Düzenler

Düzen **pencerenin genişliğine bağlıdır, user agent'a asla bağlı değildir**. Bu yüzden aynı kod telefona, Split View'daki iPad'e, Stage Manager penceresine ve açılan katlanabilir cihaza hizmet eder.

| Genişlik | Sınıf | Ne görürsünüz | Cihazlar |
| --- | --- | --- | --- |
| 600 px altı | compact | alt çubuk, **Daha fazla** arkasında yan panel olarak menü, liste **veya** kayıt (*‹ Liste* / *‹ Görevler* ile) | iPhone (320–440 px), katlı iPhone Duo (466), iPad Slide Over ve 1/3 Split View (320–507) |
| 600 – 1023 px | medium | her zaman simge şeridi olarak kenar çubuğu; **720 px**'ten itibaren liste ve kayıt yan yana | dikey iPad (744–834), 1/2 ve 2/3 Split View, açık iPhone Duo (dik tutulduğunda 626, geniş tutulduğunda 890), yatay iPhone |
| 1024 px ve üzeri | expanded | tam kenar çubuğu (veya seçtiğiniz şerit), gelen kutusunda üç sütun | yatay iPad, Stage Manager pencereleri, masaüstü |

İki bölmenin sığdığı yerlerde seçimi kutunun kendisindeki bir CSS container query yapar (`MasterDetail.tsx`): **gelen kutusu** (görünümler | liste | konuşma, adım adım daralır), **kişiler** (liste | kişi), **görevler** (liste | başlık, açıklama, son tarih ve tamamlandı bilgisiyle görev). Bir **fırsat**, pipeline görünür kalsın diye sağda yan panel olarak açılır. Daha dar ekranda aynı sayfalar aynı anda tek bölme gösterir.

**Klavye.** iOS'ta ekran klavyesi görsel görüntü alanını küçültür, düzen görüntü alanını küçültmez. `viewport.ts` aradaki farkı (`visualViewport`) ölçer, `--vv-h`/`--kb-h` ve `data-keyboard="open"` değerlerini ayarlar. Uygulama kabuğu görünen bölümü izler, alt çubuk kenara çekilir, mesaj yazma alanları tuşların üstünde kalır ve odaklanan alan görünecek şekilde kaydırılır.

**Yerel uygulama hissi.**

| Konu | Ne yapıldı |
| --- | --- |
| Çentik, Dynamic Island, ana ekran göstergesi | Kabukta, üst çubukta, alt çubukta, yan panelde, iletişim pencerelerinde, kısa bildirimlerde ve yüzen butonlarda `viewport-fit=cover` ve `env(safe-area-inset-*)`. Durum çubuğu stili `default`: açık ve koyu modda okunur kalır (`black-translucent` her zaman beyaz metin çizer, bu metin açık bir üst bilgide kaybolur ve temayı izleyemez). |
| `100vh` | Her `vh` ölçüsünün hemen ardından bir `dvh` ikizi gelir (bir test bunu korur), çünkü adres çubuğu ve ana ekran göstergesi hareket eder. |
| Yakınlaştırma | Dokunmatik ekranlarda alanlar 16 px'tir (iOS daha küçüklerine yakınlaşır); **iki parmakla yakınlaştırma engellenmez** (erişilebilirlik). `touch-action: manipulation` çift dokunma gecikmesini kaldırır. |
| Esneme | Arkadaki sayfa hiç esnemez (`overscroll-behavior`); kaydırma alanları kendi içinde esner. |
| Yenilemek için çekme | Yüklü uygulamada sayfayı en üstten aşağı çekmek onu yeniden yükler (kendi hareketleri olan sayfalarda değil: canvas, panolar, wiki, düzenleyiciler; klavye açıkken de değil). |
| Dokunma | En az 44 px hedefler; dokunuşta gri parlama yok, bunun yerine basılı durum; dokunuştan sonra takılı kalan `:hover` yok; üzerine gelince beliren işlem butonları görünür kalır. |
| Bırakılan dosyalar | Yükleme alanının dışına bırakılan bir dosya artık uygulamanın yerine açılmaz. |

## iPad

- **Split View, Slide Over, Stage Manager:** 320 px'ten itibaren her genişlik çalışır, cihaz kontrolü yoktur. Ayırıcıyı sürüklerken veya pencereyi yeniden boyutlandırırken yukarıdaki sınıflar değişir; hiçbir şey yeniden yüklenmez ve kaybolmaz.
- **Fiziksel klavye:** ⌘K hızlı geçiş, ⌘N sayfanın ana işlemi (“+ Kişi”, “+ Fırsat” …), ⌘B kenar çubuğu, ⌘Z geri al, ⌘⏎ gönder/kaydet, Esc bir iletişim penceresini, menüyü veya genel bakışı kapatır; **⌘/** hepsini gösterir, **⌘ tuşunu bir saniye basılı tutmak** kısa listeyi gösterir (sistemin kendi “⌘ basılı tutma” katmanı web uygulamalarında kullanılamaz). Gelen kutusunun kendi tuşları vardır (`?` bunları listeler). Sekme (Tab) sırası sayfayı izler.
- **İzleme dörtgeni ve fare:** şeridin üzerine gelme efektleri ve ipuçları, masaüstünde bulundukları yerlerde (canvas) sağ tık menüleri, pipeline ve destek talebi kartlarını sürükleyip bırakma ve dosyaları yükleme alanlarına sürükleme (canvas, wiki, video stüdyosu, medya kütüphanesi).
- **Apple Pencil:** alanlar standarttır, bu yüzden **Scribble** her alanda el yazısını metne dönüştürür; canvas, Pointer Events ve **kalem basıncı** (`pointerType: 'pen'`) ile çizer.
- **Paylaşım menüsü:** yüklü uygulamada faturalar (*Görüntüle / PDF* yanındaki *Paylaş*) ve dışa aktarmalar (CSV olarak raporlar, kâr hesaplayıcı) sistemin paylaşım menüsünden geçer: Mail, Mesajlar, AirDrop, *Dosyalar'a Kaydet*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo ve diğer katlanabilir cihazlar

iPhone Duo katlanabilir bir iPhone'dur (2026). Aşağıdaki CSS görüntü alanı değerleri, Apple'ın henüz tarayıcı değerlerini yayımlamadığını belirten **üçüncü taraflardan** (webmobilefirst.com, screensize.io) alınmıştır. Bunları tahmin olarak değerlendirin; **düzendeki hiçbir şey bunlara bağlı değildir**:

| Durum | Görüntü alanı (CSS px, 3×) | Sınıf | Düzen |
| --- | --- | --- | --- |
| katlı (5,4") | 466 × 678 | compact | telefon: alt çubuk, tek bölme |
| açık (7,6"), geniş tutulduğunda | 890 × 626 | medium | şerit, liste ve konuşma yan yana |
| açık, dik tutulduğunda | 626 × 890 | medium | şerit, aynı anda tek bölme (720 px altı) |

**Katlayıp açınca kaldığınız yer korunur.** Genişlik sınıfı `<html>` üzerinde yeniden boyutlandırmayla aynı karede değiştirilir ve sayfalar yeniden bağlanmaz (remount): rota, kaydırma konumu, açık iletişim penceresi, açık menü paneli, yazılan metin, seçim ve odak kalır. Yalnızca bir düzende bulunan bölmelerde bunu iki ayrıntı sağlar. Birincisi, hangisi gösterilirse gösterilsin liste ve kayıt bağlı kalır (`MasterDetail`). İkincisi, bir konuşmadaki okuma konumu (katlıyken tüm yazışmayla, açıkken mesaj listesiyle kaydırılır) kaydırma yüksekliğinin bir oranı olarak aktarılır (`viewport.ts`). `npm run ios:shots` bunların hepsini 466×678 → 890×626 → 466×678 gidiş dönüşünde kontrol eder.

**Menteşe.** Bir tarayıcı menteşeyi bildirirse (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`), `html` öğesi `data-segments="2"` ve `--hinge-gap` alır, gelen kutusu listesini ilk segmente hizalar ve iletişim pencereleri boşluğun dışında kalır. Safari bugün bunların hiçbirini bildirmiyor; düzenin buna ihtiyacı da yok.

Her iki ekran için de açılış görselleri ve simgeler vardır (`pwa-devices.ts` içinde `iphone-duo-folded`, `iphone-duo-open`).

<a id="offline-and-robustness"></a>
## Çevrimdışı kullanım ve dayanıklılık

- **Service worker** (`web/public/sw.js`): uygulama kabuğu yalnızca adını verdiği tüm dosyalar önbellekteyse önbellekten sunulur (yarım önbelleğe alınmış bir kabuk boş sayfa açardı); hash'li dosyalar yalnızca adlarının söylediği içerikteyse önbelleğe alınır; `/api` yanıtları çevrimdışı yedektir, **cihaz başına 80 kayıtla sınırlıdır** ve çıkış yapıldığında temizlenir; henüz önbellekte hiçbir şey yoksa ayrı bir sayfa görünür (“Çevrimdışısınız”, koyu mod, güvenli alanlar, *Yeniden dene*).
- **iOS'ta depolama:** Safari, bir sitenin betiklerle yazdığı verileri 7 gün ziyaret edilmezse siler. **Ana ekrana eklenen uygulamalar bu sınırdan muaftır** (WebKit'in Intelligent Tracking Prevention özelliği), ancak disk dolduğunda iOS yine de depolanan verileri silebilir. Uygulama kalıcı depolama ister (`navigator.storage.persist()`, iOS 17+), önbellekleri küçük tutar ve onlara asla bağımlı değildir: eksik önbellek veri kaybı değil, yalnızca daha yavaş bir ilk açılış demektir (her şey sunucunuzda durur).
- **Açılış koruması** (`web/public/boot-guard.js`): uygulama 10 saniye içinde başlamazsa boş sayfanın yerine güvenli alanların içinde sade bir sayfa koyar (neyin ters gittiği, *Yeniden yükle*, *Çevrimdışı verileri sil*) ve hata raporlarına izin veren kullanıcılar için hatayı bildirir.
- **Kamera ve dosyalar:** yükleme alanları kabul ettikleri dosya türlerini belirtir (`accept="image/png,image/jpeg,…"`), böylece iOS *Fotoğraf Arşivi*, *Fotoğraf Çek* ve *Dosyalar* seçeneklerini sunar. `capture` özniteliği bilinçli olarak kullanılmaz: kamerayı zorlar ve arşivi gizlerdi.
- **Paylaşım hedefi:** Web Share Target API (diğer uygulamalardan paylaşım alma) **Safari'de yoktur**, bu yüzden manifest'te `share_target` bulunmaz. HyperLevel'den dışarıya paylaşım çalışır (yukarıda).

<a id="deep-links-what-ios-allows"></a>
## Derin linkler: iOS neye izin veriyor

- **Bildirimler** yüklü uygulamayı açar (yukarıda).
- **E-postalardaki, mesajlardaki ve diğer uygulamalardaki linkler yüklü uygulamada değil, Safari'de açılır.** iOS'ta ana ekran web uygulamaları için Universal Links ve link yakalama yoktur. `/app/…` adresine giden bir link sayfayı Safari'de gösterir; orada giriş yapın veya uygulamayı ana ekrandan açıp ilgili sayfaya gidin. (Android uygulaması bu linkleri açar.)
- **Uygulamanın içinde**, `/app` kapsamı dışındaki sayfalara giden linkler (herkese açık bir fatura `/i/…`, bir randevu sayfası, başka bir sağlayıcının OAuth izin ekranı) *Bitti* butonu olan küçük bir uygulama içi tarayıcıda açılır. iOS kapsam dışı linkleri böyle ele alır. Yüklü uygulamadan Google veya Microsoft bağlarken işlem bu pencerede sona erebilir: *Bitti* seçeneğine dokunun ve sayfayı yeniden açın.

<a id="limits-compared-with-a-native-app"></a>
## Yerel uygulamaya göre sınırlar

| | iPhone/iPad'de web uygulaması | Yerel uygulama |
| --- | --- | --- |
| Yükleme | Safari → Ana Ekrana Ekle (yönlendirmeli) | App Store |
| Push | iOS 16.4+, yüklü uygulama, izin için tek dokunuş; zengin medya yok, kilit ekranında iki butondan fazla işlem yok | APNs'in sunduğu her şey, kritik uyarılar |
| Widget'lar, Siri/Kestirmeler, Live Activities, paylaşım uzantısı, Spotlight | **yok** | var |
| Arka planda çalışma | uygulama kapalıyken yok (push'lar service worker'ı kısa süreliğine uyandırır) | arka planda veri alma, konum, VoIP aramaları |
| Diğer uygulamalardan gelen linkler | Safari'de açılır | Universal Links uygulamayı açar |
| Çevrimdışı | kabuk ve son yanıtlar | uygulama ne saklıyorsa |
| Telefon aramaları | uygulama açıkken tarayıcı telefonu; CallKit yok | CallKit |
| Dokunsal geri bildirim | kullanılamıyor | var (bilinçli olarak atlandı) |
| Biyometri | giriş için geçiş anahtarları (Face ID/Touch ID) çalışır | var |
| Güncellemeler | bir sonraki açılışta hemen | mağaza üzerinden |

<a id="troubleshooting"></a>
## Sorun giderme

| Belirti | Neden ve çözüm |
| --- | --- |
| Paylaş menüsünde “Ana Ekrana Ekle” yok | Uygulama içi tarayıcı (Instagram, Gmail …): sayfayı Safari'de açın. Eski iOS sürümlerinde gizli sekmelerden de ekleme yapılamaz. |
| Yükledikten sonra uygulama yeniden giriş istiyor | Safari ile ana ekran uygulaması ayrı çerez tutar: uygulamanın içinde bir kez giriş yapın. |
| “Bildirimleri aç” görünmüyor | Hâlâ Safari'desiniz: HyperLevel'i ana ekrandaki simgeden açın. iOS 16.4 veya daha yeni olmalı. |
| iOS izin penceresi hiç çıkmadı / “engellenmiş” | İzin bir kez reddedilmiş. iOS'ta **Ayarlar → Bildirimler → HyperLevel** (veya uygulamanın adı) → izin verin. |
| Test bildirimi geliyor ama gerçek bildirimler gelmiyor | Odak modları ve *Bildirimler → Teslimat* bunları gizler; ayrıca hangi konularda bildirim alacağınız seçimini de kontrol edin (*Hesabım*). |
| “Cihazı yeniden bağla” | iOS aboneliği değiştirmiş. Butona dokunun; yalnızca bir kez izin ister. |
| Simgede sayı yok | Bildirimlere izin verilmiş olmalı; okunmamış mesaj 0 ise hiçbir şey görünmez. *Hesabım → iPhone ve iPad* bölümünü kontrol edin. |
| Ad veya simge eskisi | iOS bunları uygulama eklenirken okur: uygulamayı kaldırıp yeniden ekleyin. |
| Güncellemeden sonra boş ekran | Açılış koruması 10 sn sonra bir sayfa gösterir; *Yeniden yükle*, sorun sürerse *Çevrimdışı verileri sil*. Ayrıca uygulamayı tamamen kapatıp yeniden açın. |
| Klavye bir alanı kapatıyor | iOS sürümüyle birlikte bildirin. Düzen `visualViewport` değerini izler; üçüncü taraf klavyeler yüksekliklerini bazen geç bildirir. |
| iPad'de telefon düzeni görünüyor | Pencere 600 px'ten dar (Slide Over, dar Split View): bu durumda telefon düzeni bilinçli olarak kullanılır. |

<a id="for-developers"></a>
## Geliştiriciler için

| Parça | Dosya |
| --- | --- |
| Cihaz tablosu (CSS boyutu × piksel oranı, ekran başına bir satır), head satırları, açılış görseli media query'leri | `server/services/pwa-devices.ts` (import yok; derleme bunu kullanır) |
| Manifest, beyaz etiket markası, simge ve açılış görseli çizimi | `server/services/pwa-ios.ts` |
| `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge` rotaları, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Derleme sırasında `index.html` içine head satırları (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Algılama, genişlik sınıfları, klavye, menteşe | `web/src/ios/platform.ts`, `viewport.ts` |
| Yükleme ipucu, push adımları, simge sayacı, paylaşım, kısayollar, sekmeler | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Alt çubuk, yükleme penceresi, ayarlar kartı, kısayol penceresi, yenilemek için çekme, liste + kayıt | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Stiller | `web/src/ios/ios.css` (kabuk, giriş dosyasıyla yüklenir), `ios-sheet.css` (sonradan yüklenir) |
| Testler | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts`; tarayıcıda çalıştırma: `npm run ios:shots` |

Yeni bir cihaz, `IOS_DEVICES` içinde tek bir satırdır: head satırları, izin verilen görsel boyutları ve testler buna uyar. Yeni bir liste + kayıt sayfası `<MasterDetail open={!!id} list={…} detail={…} />` şeklindedir; listedeki satırlar dar listede ikinci satır için `.md-sub` taşıyabilir. Açılış görseli boyutları izin listesindedir (`SPLASH_SIZES`): rotadan rastgele görseller istenemez.

Ortam değişkeni: `PGHL_PUSH_CONTACT` (push iletişim adresi, `mailto:` veya `https:`). Başka bir şey yok.
