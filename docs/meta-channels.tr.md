[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · **Türkçe** · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger ve Instagram

WhatsApp Business (Cloud API), Facebook Messenger ve Instagram Direct doğrudan **Konuşmalar** bölümüne düşer: e-posta, SMS ve canlı sohbetin yanında. Her alt hesap kendi numarasını ve bir veya [Instagram hesaplarıyla birlikte birkaç sayfayı](#multiple-pages-and-instagram-accounts) bağlar.

- **Gelen kutusu:** her konuşmada ve mesajda bir kanal simgesi, kanala göre filtre, görseller/sesli mesajlar/videolar/belgeler doğrudan mesajın içinde, konumlar harita linki olarak, durum *gönderildi → teslim edildi → okundu* (veya nedeniyle birlikte *başarısız*).
- **Yanıtlama:** giriş alanında *WhatsApp*, *Messenger* veya *Instagram* sekmeleri görünür. Alan, 24 saatlik pencerenin açık olup olmadığını gösterir. Pencere dışında WhatsApp onaylanmış **şablonları** sunar (önizleme, yer tutucuları doldurma).
- **Kişiler:** WhatsApp göndericileri telefon numarasına göre eşleştirilir (kişiler modülündeki gibi E.164). Mevcut kişiler yeniden kullanılır ve adları değiştirilmez. Messenger/Instagram göndericileri için Meta profilindeki adla (Meta'nın paylaştığı kadarıyla) ve `messenger` veya `instagram` etiketiyle bir kişi oluşturulur. Uygulama PSID/IGSID → kişi eşleşmesini hatırlar.
- **Otomasyonlar:** *WhatsApp/Messenger/Instagram* kanallı “Mesaj alındı” tetikleyicisi; **“WhatsApp mesajı gönder”** işlemi (24 saatlik pencere içinde metin, dışında şablon veya her zaman ikisinden biri; `{{contact.first_name}}` gibi yer tutucular çalışır). “STOP” yazılınca “Rahatsız etmeyin” ayarlanır.
- **API ve MCP:** `channel: whatsapp|messenger|instagram` ile `POST /api/messages`, `POST /api/messages/meta` üzerinden şablonlar; MCP araçları `ghl_send_message` (tüm kanallar), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Ön koşul: HyperLevel herkese açık bir **https** adresinden erişilebilir olmalıdır (`PGHL_BASE_URL`), aksi halde Meta mesajları teslim edemez.

<a id="1-create-the-meta-app"></a>
## 1. Meta uygulamasını oluşturun

1. [business.facebook.com](https://business.facebook.com) adresinde bir işletme portföyünüz olsun (daha yüksek limitler için sonradan doğrulayın).
2. [developers.facebook.com](https://developers.facebook.com/apps) adresinde → **Create app** → kullanım amacı *Other* → tür **Business** → uygulamayı işletme portföyüne bağlayın.
3. **App settings → Basic:** **app secret** değerini kopyalayın. Bunu HyperLevel'de **Ayarlar → Kanallar → App secret** alanına girin. Bu olmadan HyperLevel hiçbir mesajı kabul etmez: her teslimat `X-Hub-Signature-256` imzasıyla doğrulanır.

## 2. WhatsApp Business

1. Uygulamada **Add product → WhatsApp** seçin. **WhatsApp → API Setup** altında kendi numaranızı ekleyin (veya denemek için test numarasını kullanın). Numara aynı anda normal WhatsApp uygulamasında çalışmamalıdır.
2. Aynı yerde **Telefon numarası ID'si** (*Phone number ID*, numaranın kendisi değil) ve **WhatsApp Business hesap ID'si** (*WhatsApp Business Account ID*) değerlerini kopyalayın.
3. **Kalıcı bir token** oluşturun (API sayfasındaki token 24 saat sonra geçersiz olur):
   - Business settings → **Users → System users** → *Add* (rol: Admin).
   - *Assign assets*: uygulama ve WhatsApp hesabı (tam denetim).
   - *Generate new token*: uygulamayı seçin, süre **Never**, izinler `whatsapp_business_messaging` ve `whatsapp_business_management`.
4. HyperLevel'de **Ayarlar → Kanallar**: Telefon numarası ID'si, hesap ID'si ve token'ı girin → **Kaydet** → **Bağlantıyı test et** (görünen adı, numarayı ve kalite puanını gösterir).
5. **Webhook:** uygulamada **WhatsApp → Configuration → Edit webhook** altında HyperLevel'deki **geri çağırma URL'sini (Callback URL)** (`https://<domain>/hooks/meta/<locationId>`) ve **Verify token** değerini girin → *Verify and save*. Ardından **`messages`** webhook alanına abone olun.
   Alternatif olarak HyperLevel'deki **“Meta'da webhook'lara abone ol”** butonu, geri çağırma URL'sini yalnızca bu WhatsApp hesabı için ayarlar (webhook override) ve uygulamayı hesaba abone eder. `messages` alanına yine de uygulamada abone olunmalıdır.
6. Uygulamayı **Live** durumuna geçirin. Geliştirme modunda mesajlar yalnızca kayıtlı test numaralarına gider (“Alıcı test numarası olarak onaylı değil” hatası).
7. **WhatsApp Manager** içinde bir ödeme yöntemi ekleyin ve **şablonlar** oluşturun (kategori: Marketing, Utility veya Authentication). Onaylanan şablonlar birkaç dakika içinde HyperLevel'de görünür (liste 5 dakika önbellekte tutulur). Desteklenenler: metin başlıkları, görsel/video/belge başlıkları (https linkiyle), `{{1}}` veya `{{vorname}}` gibi adlandırılmış yer tutucular ve yanıt, telefon ve link butonları.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger ve Instagram Direct

1. Facebook sayfası işletme portföyüne ait olmalı, Instagram profesyonel hesabı da sayfaya bağlı olmalıdır. Instagram uygulamasında: **Settings → Messages and story replies → Connected tools → Allow access to messages**.
2. Uygulamada **Add product → Messenger** seçin (Instagram için ayrıca *Facebook Login* ile **Instagram**).
3. **Sayfa token'ı:** sayfayı sistem kullanıcısına varlık (asset) olarak atayın ve `pages_messaging`, `pages_manage_metadata`, `pages_show_list`, Instagram için ayrıca `instagram_basic` ve `instagram_manage_messages` izinleriyle bir token oluşturun (süre *Never*).
4. **Sayfa ID'si** (sayfa → About → Page transparency) ve **Instagram hesap ID'si** (Graph API Explorer'da: `GET /<page-id>?fields=instagram_business_account`) değerlerini token ile birlikte HyperLevel'e girin → Kaydet → Bağlantıyı test et.
5. **Webhook'lar:** **Messenger → Settings → Webhooks** altında (nesne *Page*) ve **Instagram** nesnesi için aynı geri çağırma URL'sini ve aynı Verify token'ı girin. Alanlar: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (isteğe bağlı olarak `message_reactions`).
6. Sayfanın uygulamaya abone olması gerekir: HyperLevel'deki **“Meta'da webhook'lara abone ol”** bunu yapar (`POST /<page-id>/subscribed_apps`). Alternatif olarak uygulamanın Messenger ayarlarında “Add page” kullanın.
7. Herkesten mesaj alabilmek için uygulamanın `pages_messaging` ve `instagram_manage_messages` izinlerinde **app review** onayına (Advanced Access) ihtiyacı vardır. O zamana kadar yalnızca uygulamada rolü olan kişilerle çalışır.

Adlar Meta profilinden gelir (`first_name/last_name` veya `name/username`). İzin eksikse kişinin adı “Messenger-Kontakt” veya “Instagram-Kontakt” (Messenger/Instagram kişisi) olur ve değiştirilebilir.

<a id="multiple-pages-and-instagram-accounts"></a>
## Birden fazla sayfa ve Instagram hesabı

Bir alt hesap **birkaç Facebook sayfası** bağlayabilir (her biri bağlı bir Instagram hesabıyla), örneğin her şube veya marka için bir sayfa. **Ayarlar → Kanallar → Sayfalar ve Instagram hesapları** altında → *+ Başka sayfa*: Sayfa ID'sini, isteğe bağlı olarak Instagram hesap ID'sini ve **bu** sayfanın token'ını girin. *Bağlantıyı test et* tüm sayfaların adlarını ve kullanıcı adlarını okur, *Meta'da webhook'lara abone ol* ise her sayfayı abone eder.

- **Gelen mesajlar:** her mesaj, Sayfa ID'si veya Instagram hesap ID'si (webhook'taki `entry.id`) üzerinden doğru sayfaya atanır. Aynı app secret'ı kullanan alt hesaplar arasında da böyledir.
- **Gelen kutusu:** birden fazla sayfa varsa sayfa, mesajda alt kanal olarak görünür (“Messenger · Kuzey şubesi”, “Instagram · @marka”) ve giriş alanı yanıtın hangi sayfadan gideceğini gösterir.
- **Yanıtlama:** Facebook her sayfa için ayrı kişi ID'leri (PSID/IGSID) verir. HyperLevel kişinin hangi sayfaya yazdığını hatırlar ve **o sayfanın token'ıyla** yanıt verir. Bir sayfa kaldırılırsa kişilerine artık yanıt verilemez (“… artık bağlı değil” hatası).
- **Geçiş:** eski tek sayfa, güncelleme sırasında otomatik olarak listenin ilk sayfası oldu (`002-pages` geçişi) ve kişileri ona atanmış kaldı. `PUT /api/settings/meta` isteğindeki `page_id`, `page_token`, `ig_account_id` alanları hâlâ bu ilk sayfayı düzenler.
- [Facebook değerlendirmeleri](reputation.md) için sayfalardan biri seçilir, [gelen kutusundaki yorumlar](social-comments.md) yorum yapılan gönderinin sayfasının token'ıyla yanıtlanır. [Yorumdan DM'e](comment-to-dm.md) ilk sayfayla çalışır.

<a id="comments-under-posts-comment-to-dm"></a>
## Gönderi altındaki yorumlar (Yorumdan DM'e)

Aynı bağlantı [Yorumdan DM'e](comment-to-dm.md) özelliğini de taşır: bir Instagram gönderisinin, Reel'in veya Facebook gönderisinin altındaki yorumda bir anahtar sözcük geçtiğinde HyperLevel herkese açık yanıt verir ve özel olarak linkli bir mesaj gönderir. Bunun için webhook'ta ayrıca şunlara abone olun: Instagram `comments`, sayfa `feed` (*Yorumdan DM'e* sayfasındaki *Yorumlara abone ol* butonu bunu API üzerinden yapar) ve `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata` izinleri. Başkalarının hesapları için uygulamanın Advanced Access (app review) onayı gerekir. Ayrıntılar kılavuzdadır.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Birkaç alt hesap için tek Meta uygulaması

Bir Meta uygulamasının ürün başına yalnızca **bir** geri çağırma URL'si vardır. İki yol vardır:

- **Her müşteriye ayrı uygulama:** her biri kendi `…/hooks/meta/<locationId>` adresini girer.
- **Tek ajans uygulaması:** tüm alt hesaplara **aynı app secret** değerini girin ve uygulamada bu alt hesaplardan herhangi birinin geri çağırma URL'sini kullanın. HyperLevel her mesajı Telefon numarası ID'si, Sayfa ID'si veya Instagram ID'si üzerinden doğru alt hesaba atar (yalnızca aynı app secret'ı kullanan alt hesaplar arasında). WhatsApp'ta “Meta'da webhook'lara abone ol” zaten her WhatsApp hesabı için ayrı bir adres ayarlar.

Hiçbir alt hesaba ait olmayan ID'lere gelen mesajlar yok sayılır. İlgili not **Ayarlar → Kanallar** altında gösterilir.

<a id="24-hour-window-and-costs"></a>
## 24 saatlik pencere ve maliyetler

- **Pencere:** serbest metni yalnızca kişinin son mesajından sonraki 24 saat içinde gönderebilirsiniz. WhatsApp'ta pencere dışında (ve ilk mesajda) yalnızca **onaylanmış bir şablon** çalışır. Messenger ve Instagram pencere dışında hiçbir şeye izin vermez (mesaj etiketleri burada desteklenmez). HyperLevel bunu göndermeden önce kontrol eder ve durumu giriş alanında gösterir.
- **WhatsApp ücretlidir:** Meta şablonlar için kategoriye (Marketing, Utility, Authentication) ve alıcının ülkesine göre ücret alır. Eskiden 24 saatlik konuşma başına, şimdi şablon mesajı başına ücretlendirilir. Pencere içindeki yanıtlar şu anda ücretsizdir. Güncel fiyatlar: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger ve Instagram ücretsizdir.

<a id="what-the-app-stores"></a>
## Uygulamanın sakladıkları

- ID'ler düz metin olarak, **token'lar ve app secret şifrelenmiş** olarak saklanır (veri klasöründeki sunucu anahtarıyla AES-256-GCM). Bunlar tarayıcıya hiçbir zaman geri gönderilmez. Sunucu anahtarı değiştirilirse token'ların yeniden girilmesi gerekir.
- Mesajlar normal mesaj tablosunda tutulur (`channel` = `whatsapp`/`messenger`/`instagram`), her Meta mesajı yalnızca bir kez (Meta hata durumunda birkaç kez teslim eder).
- Medya yalnızca referans olarak saklanır: HyperLevel WhatsApp dosyalarını ancak görüntülediğinizde Graph API üzerinden alır (Meta bunları 30 gün saklar), Messenger/Instagram eklerini de Meta'nın CDN linkinden alır. Bu sırada token yalnızca Meta'nın kendi sunucularına gider.
- Doğrudan WhatsApp Business uygulamasında, Meta Business Suite'te veya Instagram'da yazılan mesajlar görünmez (Meta bunları göndermez ya da yalnızca yok sayılan bir “echo” olarak gönderir).

<a id="troubleshooting"></a>
## Sorun giderme

| Mesaj | Neden |
| --- | --- |
| Meta: “Callback URL could not be verified” | Verify token yanlış kopyalanmış, adrese https ile erişilemiyor veya bir proxy `/hooks/` yolunu engelliyor |
| Gelen mesaj yok, “Henüz hiçbir şey alınmadı” | `messages` alanına abone olunmamış, sayfa abone edilmemiş, uygulama geliştirme modunda |
| Sunucu günlüğünde 401 “Invalid signature” | HyperLevel'deki app secret uygulamayla eşleşmiyor |
| “Erişim token'ı geçersiz veya süresi dolmuş” | Kısa ömürlü bir token kullanılmış: kalıcı bir sistem kullanıcısı token'ı girin |
| “24 saatlik pencerenin dışında” | Bir şablon gönderin veya kişinin yazmasını bekleyin |
| “Alıcı test numarası olarak onaylı değil” | Uygulama hâlâ geliştirme modunda |
| “… bilinmeyen ID'ye … yok sayıldı” | Ayarlardaki Telefon numarası ID'si/Sayfa ID'si/Instagram ID'sini kontrol edin |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Diğer uç noktalar: `GET /api/messages/meta/status?contact_id=` (kanallar, alıcılar, pencere durumu, `via` = yanıtın sayfası), `GET /api/messages/meta/media/:messageId` (gelen bir mesajın dosyası), `GET/PUT/DELETE /api/settings/meta` (`pages` ile), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Herkese açık: `GET/POST /hooks/meta/:locationId` (Meta webhook'u).
