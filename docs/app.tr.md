[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · [Français](app.fr.md) · [Português](app.pt.md) · [Italiano](app.it.md) · **Türkçe** · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Uygulamayı yükleme ve anlık bildirimler

Telefonunuza iki yolla alabilirsiniz: yüklenebilir web uygulaması (aşağıda) veya yerel [Android uygulaması](#android-app).

Arayüz yüklenebilir bir web uygulamasıdır (PWA): ana ekranda veya başlat menüsünde kendi simgesi, tarayıcı çubuğu olmayan kendi penceresi vardır, çevrimdışı da açılır (en son yüklenen verilerle) ve yenilikleri anlık bildirimle cihazınıza iletir.

<a id="installing"></a>
## Yükleme

- **Chrome / Edge (Windows, Mac, Linux, Android):** Altta “Uygulamayı yükle” görünür. Adres çubuğunun sağındaki yükleme simgesini de kullanabilirsiniz. Tarayıcı bu olanağı sunduğu sürece **Ayarlar → Hesabım** altında da bir buton bulunur.
- **iPhone / iPad:** Safari'de *Paylaş* → **“Ana Ekrana Ekle”** adımlarını izleyin. iOS'ta anlık bildirimler 16.4 sürümünden itibaren ve yalnızca bu şekilde yüklenen uygulamada çalışır.

Ad, renk ve simge markalamadan gelir (Ajans → White label; müşteri giriş alan adında müşterinin markalaması). Simge (iki oklu mavi kare) `icon.svg` olarak ve 192/512 px PNG olarak, ayrıca “maskable” bir sürümle gelir.

<a id="turning-on-notifications"></a>
## Bildirimleri açma

**Ayarlar → Hesabım → Bildirimler:** “Bu cihazda bildirimler” kutusunu işaretleyin, tarayıcının izin isteğini onaylayın, ardından “Test bildirimi gönder” seçeneğini kullanın. Bu ayar cihaz bazındadır. Bildirim alan tüm cihazlar aşağıda listelenir ve tek tek kaldırılabilir.

Sizi neler bilgilendirir (kapatılabilir, tüm cihazlarınız için geçerlidir):

| Tür | Ne zaman | Kime |
| --- | --- | --- |
| Yeni mesajlar | gelen e-posta, SMS, canlı sohbet (konuşma başına en fazla 30 saniyede bir) | kişiye atanan sorumlu; yoksa alt hesabın konuşmalarına erişimi olan herkes |
| Web sitesi çöktü / yeniden çevrimiçi | proje künyesindeki web sitesi izleme | alt hesaba erişimi olan herkes |
| Görevler | size atanınca (başka biri, iş akışı, API veya MCP tarafından); her sabah saat 8:00'den itibaren: bugün son günü olanlar | atanan kişi |
| Ödemeler ve satın almalar | Stripe ile ödenen fatura, satın alınan ürün | faturalara erişimi olan herkes |

Bildirime tıklamak ilgili sayfayı açar (ve doğru alt hesaba geçer).

<a id="technical-details--operations"></a>
## Teknik ayrıntılar ve işletim

- Anlık bildirim **HTTPS** (veya `localhost`) gerektirir. Üçüncü taraf hizmet kullanılmaz: uygulama Web Push'u (RFC 8291 uyarınca VAPID ve şifreli mesajlar) doğrudan tarayıcıların anlık bildirim hizmetleriyle (Google, Mozilla, Apple, Microsoft) konuşur.
- VAPID anahtarları ilk başlatmada oluşturulur ve veritabanında saklanır (özel kısım şifreli). Yedek bunları da içerir, bu yüzden taşıma sonrasında mevcut abonelikler çalışmaya devam eder.
- İsteğe bağlı olarak `PGHL_PUSH_CONTACT=mailto:du@example.com` ayarlayabilirsiniz. Anlık bildirim hizmetleri bu iletişim adresini alır (varsayılan: ilk yöneticinin e-posta adresi).
- Service worker (`/sw.js`, kapsam `/app`) yalnızca uygulamanın kendisini ve çevrimdışı açılış için kendi hesabınızın en son API yanıtlarını önbelleğe alır. Çıkış yaptığınızda bu önbellek silinir. Herkese açık sayfalara (randevu, formlar, faturalar, huniler) dokunulmaz. Yalnızca adının söylediği şey olan dosyaları tutar (bir betik adı altında HTML sayfası veya hata yanıtı asla saklanmaz) ve çevrimdışı açılış sayfasını ancak gereken tüm dosyalar önbellekteyse sunar. Arayüz açılmazsa `/boot-guard.js`, 10 saniye sonra boş sayfayı “Uygulama başlatılamadı” mesajıyla değiştirir (Yeniden yükle, Çevrimdışı verileri sil). Bkz. [Android uygulaması](android-app.md#if-the-page-stays-blank-troubleshooting).
- Diğer modüller kendi bildirimlerini `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })` üzerinden gönderir.

<a id="android-app"></a>
## Android uygulaması

Web uygulamasının yanında yerel bir Android uygulaması da vardır (paket `org.gohigh.android`; uygulamayı kendiniz derlerseniz kendi paket kimliğiniz; ad ve renkler markalamadan gelir, örn. “HyperLevel”). Erişiminiz olan **tüm** alt hesapların gelen kutusunu, görevlerini, randevularını, fırsatlarını, çağrılarını, rakamlarını ve projelerini gösterir, ana ekran widget'ları sunar ve yenilikleri bildirim olarak iletir. Geri kalan her şeyi bu arayüzün web görünümü olarak açar.

<a id="installing"></a>
### Yükleme

- Telefonunuzda **`https://<your-domain>/android`** adresini açın (veya o sayfadaki QR kodu kamerayla tarayın) → **Uygulamayı indir** → `hyperlevel.apk` dosyasını açın → tarayıcı için “Allow apps from this source” seçeneğini açın → **Install**. Google Play Protect uyarırsa: “More details” → “Install anyway” (uygulama Play Store'dan gelmez).
- Uygulamaya her zamanki giriş bilgilerinizle giriş yapın (iki faktör koduyla da olur). Uygulama güncellemeleri kendisi bildirir.
- **Ayarlar → Hesabım** altında en üstteki **“Telefon uygulaması”** kartı `/android` sayfasına bağlanır.

<a id="pairing--devices"></a>
### Eşleştirme ve cihazlar

Uygulamaya giriş yaptığınızda uygulama, oturumunu bir kereliğine bir **cihaz anahtarıyla** (`ghm_…`) değiştirir. Anahtar yalnızca telefonda kalır. Sunucu onu SHA-256 özeti olarak saklar ve bir daha göstermez. Anahtar yalnızca uygulama arayüzü (`/api/mobile/*`) için geçerlidir ve giriş yapan kullanıcı adına işlem yapar: ajans yöneticileri tüm alt hesapları, müşteri girişleri yalnızca kendi alt hesaplarını ve yalnızca kendilerine açılan bölümleri görür. SaaS paketi (gizli bölümler, duraklatılmış hesap = salt okunur) tarayıcıdaki gibi aynen geçerlidir.

**Ayarlar → Hesabım → Cihazlar (uygulama)**, eşleştirilmiş tüm telefonları (ad, uygulama sürümü, son kullanım, IP) **Çıkış yap** seçeneğiyle listeler. *Şifre değiştir* ve *Diğerlerinin tümünden çıkış yap* işlemlerinde ve bir yönetici girişin şifresini sıfırladığında (*Ekip*) veya her yerden çıkış yaptırdığında (`POST /api/users/:id/sessions/revoke`) cihazların oturumu da kapatılır. Oturumu kapatılan cihaz `401` alır ve yeniden giriş ister. Uygulamadan yapılan her değişiklik işlem günlüğünde **“Uygulama”** kanalıyla görünür. Her cihaz dakikada 300 istekle sınırlıdır.

<a id="widgets--notifications"></a>
### Widget'lar ve bildirimler

- **Widget'lar** `GET /api/mobile/summary` verilerini okur (bugünkü/7 günlük yeni müşteri adayları, açık fırsatlar ve değeri, bu ay kazanılanlar, 30 günlük eğriyle bugünkü/aylık ciro, açık faturalar, okunmamış konuşmalar, bugünkü/gecikmiş görevler, bugünkü randevular, bugünkü cevapsız çağrılar, yıldızlar, çevrimiçi/çevrimdışı web siteleri, son 14 günün müşteri adayları). Ayrıca gelen kutusu, görevler, randevular, fırsatlar, çağrılar, değerlendirmeler, ödemeler ve sosyal medya gönderileri de okunur. Her biri tüm alt hesaplar veya yalnızca biri için alınabilir. “Bugün”, ilgili alt hesabın saat dilimindeki gündür.
- **Bildirimleri** uygulama kendisi `GET /api/mobile/feed?since=<cursor>` ile alır (anlık bildirim hizmeti gerekmez): yeni gelen mesajlar (konuşma başına en fazla 30 saniyede bir), cevapsız çağrılar, yeni müşteri adayları/kişiler, ödenen faturalar, web sitesi çöktü/yeniden çevrimiçi, vadesi gelen görevler (belirlenen saatte veya son tarih günü saat 8:00'de, yalnızca atanan kişiye) ve yeni değerlendirmeler. İlk sorgu yalnızca imleci döndürür, eski bildirim gelmez. Bu veriler yalnızca en az bir telefon eşleştirilmişse ve 14 gün boyunca saklanır.
- Bildirime dokunmak uygulamada ilgili sayfayı açar, örn. `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** önce alt hesaba geçer (görme yetkiniz varsa), `?c=` doğrudan bir konuşmayı açar.

<a id="publishing-a-new-app-version-agency"></a>
### Yeni uygulama sürümü yayınlama (ajans)

**Ayarlar → Hesabım → Cihazlar (uygulama) → Yeni uygulama sürümü yükle (ajans):** İmzalı release APK'sını seçin, sürüm kodunu (`versionCode`, en az güncel kod kadar yüksek olmalıdır; aynı kod derlemeyi değiştirir), sürüm adını ve “Yenilikler neler?” alanını girin. Betikle bu işlem yönetici girişi veya ajans anahtarı (yazma) ile yapılır:

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

Dosya (en fazla 200 MB) `<PGHL_DATA_DIR>/mobile-app/` altında saklanır (son üç sürüm) ve sunucu SHA-256 sağlama toplamını hesaplar. Hemen ardından dosya `/android`, `/downloads/hyperlevel.apk` (takma ad `/downloads/gohigh.apk`) ve `GET /api/mobile/app` adreslerinde kullanılabilir (uygulamanın güncelleme denetimi, `min_supported_code` ile birlikte; daha eski uygulamalar bu durumda güncelleme ister; isteğe bağlı olarak `x-min-supported-code` başlığı).

### App Links

`/.well-known/assetlinks.json`, bu alan adına giden linklerin uygulamada açılabileceğini Android'e doğrular. Varsayılan, uygulamanın release sertifikasıdır (`51:33:42:92:…:05:DF`), bunun için bir şey yapmanız gerekmez. Farklı bir imzalama anahtarı için SHA-256 parmak izini *Yeni uygulama sürümü yükle (ajans)* altında girin (birden fazlaysa virgülle ayırın), `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}` ile veya `PGHL_ANDROID_CERT_SHA256` ortam değişkeniyle de verebilirsiniz (ajansta hiçbir şey girilmediği sürece geçerlidir). Dosyaya, uygulamanın linklerini açması gereken her alan adından erişilebilmelidir (ana adres ve ajansın uygulama alan adı).
