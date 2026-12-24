[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · **Türkçe** · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Posta kutusu senkronizasyonu: Gmail ve Outlook / Microsoft 365

HyperLevel, Google'ın (Gmail API) ve Microsoft'un (Graph) **resmi API'leri üzerinden doğrudan** bir posta kutusuyla
çalışabilir. IMAP veya SMTP şifresi gerekmez. (Diğer sağlayıcılar için eski [IMAP senkronizasyonu](self-hosting.md#connect-an-e-mail-mailbox-gmail)
kullanılmaya devam eder.)

- **Gelen kutusu, gönderilmiş postalar ve taslaklar** konuşma ve mesaj olur: kişi e-posta adresine göre eşleştirilir; ileti
  dizileri, ekler, etiketler/klasörler ile okundu, yıldız ve arşiv durumu da gelir.
- **İki yönlü:** HyperLevel'de arşivleyin, etiketleyin, okundu/okunmadı işaretleyin ve yıldızlayın; aynısı Gmail/Outlook'ta
  da olur, tersi de geçerlidir. Taslaklar da öyle: iki taraftan da oluşturabilir, düzenleyebilir, gönderebilir ve silebilirsiniz.
- **HyperLevel'den kendi posta kutunuzla yanıt verin**, aynı ileti dizisinde (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`); imza, ekler, taslak veya **zamanlanmış gönderim** ile.
- Mümkün olan yerde **push** (Gmail → Cloud Pub/Sub, Graph change notifications), aksi halde 3 dakikada bir sorgulama.
- **İş akışı e-postaları** isteğe bağlı olarak bağlı bir posta kutusundan gönderilebilir (sağlayıcı *Bağlı posta kutusu*).
- HyperLevel Agent, Claude ve Codex için **MCP araçları** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send`.

İçindekiler: [Kurulum](#setup-for-the-agency-once) · [Bağlama](#connecting-a-mailbox) · [Senkronizasyon nasıl çalışır](#how-the-sync-works) ·
[Gönderim](#sending-and-drafts) · [Push](#push-notifications) · [Politika ve inceleme](#google-restricted-scopes-and-what-to-do-about-them) ·
[Microsoft onayı](#microsoft-permissions-and-admin-consent) · [Güvenlik](#security-and-privacy) · [API ve MCP](#api-and-mcp) ·
[Sorun giderme](#troubleshooting) · [Geliştiriciler için](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Ajans için kurulum (bir kez)

Posta kutusu bağlantısı, ajansın Google ve Microsoft OAuth uygulamalarını yeniden kullanır (**Ajans → Entegrasyonlar → Kurulum →
Google ve Microsoft (OAuth)** veya `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Takvim senkronizasyonu
zaten çalışıyorsa **redirect URI'ler kayıtlıdır**; posta da aynılarını kullanır. Sizin eklemeniz gerekenler:

<a id="redirect-uris-to-register"></a>
### Kaydedilecek redirect URI'ler

| Nerede | URI |
| --- | --- |
| Google Cloud Console → Credentials → OAuth client'ınız (tür *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → platform *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Yayında bir ajans alan adı (white label) varsa adresi aynı kartta ikinci URI olarak gösterilir; ikisini de kaydedin. Akış,
giriş yaptığınız adrese geri döner. Tarayıcı başka hiçbir adresi çağırmaz.

Yalnızca **push** için (isteğe bağlı, aşağıya bakın) sunucudan sunucuya adresler vardır. Bunlar redirect URI **değildir**:

| Amaç | URL |
| --- | --- |
| Gmail Pub/Sub push uç noktası | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (ayar kartı gizli anahtar eklenmiş halini gösterir) |
| Graph change notifications | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` ve `…/graph/lifecycle` (posta kutusu başına otomatik oluşturulur) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: API'yi etkinleştirin ve scope'ları ekleyin

1. OAuth uygulamanızın Google Cloud projesinde: **APIs & Services → Library → Gmail API → Enable.** (Push için ayrıca
   *Cloud Pub/Sub API*.)
2. **OAuth consent screen → Data access (scopes):** şunları ekleyin:
   - `…/auth/gmail.modify` (okuma, etiketleme, arşivleme, taslak, gönderme; kalıcı silme dışında her şey),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (yalnızca *salt okunur* erişim düzeyi için gerekir),
   - ayrıca `openid` ve `email` (takvim/SSO için zaten ekli).
3. Uygulamanın nasıl yayınlanacağına karar verin. Bu önemlidir, [aşağıya](#google-restricted-scopes-and-what-to-do-about-them) bakın.

Biri bağlanırken HyperLevel tam olarak seçilen **erişim düzeyinin** scope'larını ister:

| Erişim düzeyi | Gmail scope'ları | Microsoft Graph scope'ları (delegated) |
| --- | --- | --- |
| **Tam**: okuma, gönderme, yönetme | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Salt okunur**: senkronize eder, asla değiştirmez veya göndermez | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Yalnızca gönderim**: senkronizasyon yok (iş akışı e-postaları için) | `gmail.send` | `Mail.Send`, `offline_access` |
| Ortak posta kutusu (Microsoft) | – | `.Shared` varyantları: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (veya `Mail.Read.Shared`) |

Google, onay ekranında tek tek izinlerin işaretini kaldırmaya izin verir. Gerekli bir izin eksikse HyperLevel yetkiyi iptal
eder ve tüm izinlerle yeniden bağlanmanızı ister.

<a id="microsoft-app-registration"></a>
### Microsoft: uygulama kaydı

Takvim için kullanılan aynı Entra uygulama kaydında: **API permissions → Microsoft Graph → Delegated permissions**
→ `Mail.ReadWrite`, `Mail.Send` ekleyin (ortak posta kutuları için `Mail.ReadWrite.Shared`, `Mail.Send.Shared`;
salt okunur erişim için `Mail.Read`). `offline_access`, `openid`, `email` zaten eklidir. Bkz.
[Microsoft izinleri ve yönetici onayı](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Posta kutusu bağlama

**Ayarlar → E-posta ve SMS → Posta kutusu bağla (Gmail / Outlook).** Şunları seçin:

- **Sağlayıcı** (Gmail / Google Workspace, Outlook / Microsoft 365; Outlook'ta isteğe bağlı olarak hesabınızın açabildiği
  bir **ortak posta kutusunun** adresi),
- **kimin için:** *Bu alt hesap* (o alt hesabın tüm ekibi içinde çalışır; Ayarlar bölümü gerekir) veya
  *Yalnızca benim için (kişisel)* (yalnızca sizin kullanabildiğiniz **kişisel** bir posta kutusu),
- **erişim düzeyi** (tam, salt okunur, yalnızca gönderim).

Google/Microsoft'a yönlendirilir, onay verir ve geri dönersiniz. İlk içe aktarma arka planda çalışır (“içe aktarılıyor”).
Alt hesap başına birden fazla posta kutusu, hatta birden fazla kişisel kutu bağlanabilir. Aynı hesabı yeniden bağlarsanız
posta kutusu ve tüm ayarları korunur (yalnızca token'lar değiştirilir).

| | Alt hesap posta kutusu | Kişisel posta kutusu |
| --- | --- | --- |
| Postalar nereye kaydedilir | her zaman o alt hesaba | **kurallarınızın** gösterdiği alt hesaplara (eşleşen ilk kural geçerlidir; isteğe bağlı varsayılan alt hesap; geri kalan her şey **içe aktarılmaz**) |
| Kim kullanabilir | alt hesapta *Konuşmalar* yetkisi olan herkes (okuma, yanıtlama, arşivleme, etiketleme); yönetmek için *Ayarlar* | yalnızca sahibi, yalnızca tarayıcıda veya uygulamada; **API anahtarı, ajans anahtarı veya MCP ile asla** |
| Kuralların hedefleyebileceği yerler | – | yalnızca sahibinin kullanabildiği alt hesaplar (kaydederken *ve* her senkronizasyonda kontrol edilir) |

Kişisel bir posta kutusu, siz bir kural veya varsayılan alt hesap ekleyene kadar **hiçbir şey** içe aktarmaz. Böylece özel
postalar yanlışlıkla CRM'e düşmez. Kişisel kutudan gelen bir posta, kaydedildiği alt hesapta görünür (artık o alt hesabın
CRM verisidir), ancak sağlayıcı tarafında yalnızca sahibi değiştirebilir.

<a id="settings-per-mailbox"></a>
### Posta kutusu başına ayarlar

Posta kutusu kartındaki *Ayarlar*: ad, imza, **senkronizasyon dönemi** (30 günden bir yıla, varsayılan 90), **klasör /
etiket seçici**, gönderen filtresi (tüm gönderenler veya yalnızca zaten kayıtlı kişiler), Gmail'in Promotions ve Social
kategorilerini atlama, yeni gelen postanın iş akışı başlatıp başlatamayacağı, **Açılma ve tıklamaları izle** (varsayılan kapalı,
aşağıya bakın), yönlendirme kuralları, push durumu ve *Tümünü yeniden içe aktar*.
Klasörleri değiştirmek veya dönemi genişletmek yeni bir okuma başlatır (bilinen postalar tanınır, hiçbir şey çoğaltılmaz).

- Gmail: sistem etiketleri *Gelen kutusu, Gönderildi, Taslaklar*, kendi etiketleriniz ve *Tüm e-postalar* (Spam ve çöp
  kutusu dışındaki her şey). Varsayılan: Gelen kutusu, Gönderildi, Taslaklar.
- Outlook: bilinen klasörler (Inbox, Sent Items, Drafts, Archive) ve doğrudan Inbox altındaki klasörleriniz. Varsayılan:
  Inbox, Sent Items, Drafts, Archive. Kategoriler etiket olarak kullanılır.

Spam / Junk ve Trash / Deleted Items hiçbir zaman içe aktarılmaz.

<a id="how-the-sync-works"></a>
## Senkronizasyon nasıl çalışır

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| İlk içe aktarma | dönem içinde seçilen her etiket için `users.messages.list`; bu sırada gelen hiçbir şey kaçmasın diye `historyId` listelemeden **önce** alınır | seçilen her klasör için `receivedDateTime` ile filtrelenmiş bir `messages/delta` sorgusu |
| Sonrasında | saklanan `historyId` değerinden itibaren `users.history.list` (eklenen/silinen mesajlar, eklenen/kaldırılan etiketler) | her klasörün saklanan `deltaLink` değeri |
| İmleç çok eskiyse | HTTP 404 → dönem yeniden okunur | HTTP 410 → o klasör yeniden okunur |
| ID'ler | message id | değişmez ID'ler (`Prefer: IdType="ImmutableId"`), böylece taşınan mesaj ID'sini korur |
| Gövdeler | `format=full`, karakter kümesine duyarlı, düz metin tercih edilir | `Prefer: outlook.body-content-type="text"` |

- Uzun bir ilk içe aktarma birkaç çalıştırmaya yayılır (her biri yaklaşık 150 mesaj) ve kaldığı yerden devam eder.
- **Eşleştirme:** kişi başına bir konuşma (HyperLevel'in her yerinde olduğu gibi); uzaktaki her mesaj o konuşmada bir mesajdır.
  Bir `mailbox_messages` satırı ileti dizisi ID'sini, klasörü, etiketleri, okundu/yıldız işaretlerini, ekleri ve RFC `Message-ID` değerini tutar.
- **Aynı posta iki kez** (ikinci bir kutudaki kopya, HyperLevel'den gönderilen posta, *Sent* klasöründen geri gelen iş akışı
  e-postası) `Message-ID` / sağlayıcı ID'sinden tanınır ve çoğaltılmak yerine ilişkilendirilir.
- **İşaretler, iki yönlü.** HyperLevel'de değiştirdiğiniz okundu, yıldız, arşiv ve etiketler bizdeki kopyaya hemen uygulanır ve
  sağlayıcı için kuyruğa alınır (yeniden denemeli ve artan beklemeli bir giden kutusu; bekleyen bir değişikliğin üzerine daha
  eski bir sağlayıcı durumu asla yazılmaz). Sağlayıcıdaki değişiklikler sonraki senkronizasyon/push ile gelir. Bir konuşmayı
  açmak, postasını sağlayıcıda da okundu işaretler. Arşivleme = Gmail: `INBOX` kaldırılır; Outlook: *Archive* klasörüne
  taşınır. Yıldızlama = Gmail `STARRED`; Outlook bayrağı.
- **Sağlayıcıda silinen veya çöpe atılan:** mesaj **konuşmada kalır** (geçmiş değerlidir) ve yalnızca işaretlenir.
  **Gönderilmemiş taslaklar** burada da kaybolur.
- **İş akışları:** ilk içe aktarmadan sonra gelen yeni posta `message.inbound` olayını üretir (webhook postası gibi). İçe
  aktarmanın kendisi bunu hiç yapmaz, 48 saatten eski postalar da.
- **Help desk:** *E-posta → Destek talebi* altında *Posta kutusu senkronizasyonundan (IMAP) gelen e-postaları da kontrol et*
  açıksa postalar destek talebine de dönüşür (açıldığı andan itibaren, toplu yığılma olmaz).
- Bilinçli olarak korunan limitler: posta başına 100 000 karakter metin, gönderdiğimiz posta başına 8 MB ek, 50 alıcı.

Hatalar: ağ ve sağlayıcı sorunlarında bekleme süresi artar (3 dakikadan başlayıp ikiye katlanarak bir saate kadar;
`Retry-After` dikkate alınır). İptal edilmiş veya süresi dolmuş bir yetki posta kutusunu durdurur ve **Yeniden bağla** gösterir.
Arka plan işi, yeniden bağlanana kadar ona dokunmaz.

<a id="sending-and-drafts"></a>
## Gönderim ve taslaklar

Bir konuşmadan: **Posta kutusundan yanıtla** (posta kutusu seçici, To/Cc/Bcc, konu, metin, ekler, imza, *Sonra gönder*,
*Taslak olarak kaydet*). Yanıt

- ileti dizisinde kalır: Gmail, yanıtlanan postanın `threadId`, `In-Reply-To` ve `References` değerlerini (ve `Re:` konusunu)
  alır; Outlook mesaj üzerinde `createReply` kullanır (böylece Outlook kendi konuşmasını korur);
- posta kutusunun adıyla gönderilmiş olarak kişinin konuşmasına kaydedilir; sonradan *Sent* klasöründe görünen kopya tanınır;
- posta kutusunun **imzasını** alır (posta başına kapatılabilir).

Ayrıca: herhangi bir posta kutusundan yeni posta (`POST /api/mail/send`), **zamanlanmış gönderim** (en fazla 90 gün sonrasına;
bir arka plan işi gönderir; Gmail/Outlook reddederse (meşgul, hız limiti) en fazla üç kez daha denenir ve sonra gösterilir.
Ancak gönderim hiç yanıt almazsa (zaman aşımı, beklerken kopan bağlantı) tekrarlanmaz, çünkü posta çoktan gitmiş olabilir:
*Sent* klasörüne bakmanızı söyleyen bir notla başarısız işaretlenir. Sunucunun gönderirken çöktüğü veya yeniden başladığı bir
posta için de aynısı olur: *gönderiliyor* durumunda 30 dakika kaldıktan sonra bu notla başarısız işaretlenir ve asla otomatik
olarak yeniden gönderilmez) ve **posta kutusunda duran taslaklar**: HyperLevel'de oluşturma, değiştirme, gönderme ve silme
çalışır ve Gmail/Outlook'ta görünür; orada yazılan taslaklar da burada çıkar (Gmail'de yapılan bir düzenleme taslağa yeni bir
message id verir, eşleştirme bunu takip eder).

**Açılma ve tıklama takibi (isteğe bağlı).** Posta kutusunda *Açılma ve tıklamaları izle* açıksa, HyperLevel'den bu kutu üzerinden
gönderilen postalar (yeni posta, yanıtlar, zamanlanmış gönderimler) kampanya postalarıyla aynı pikseli ve izlenen linkleri taşır.
Yanıt yazma alanında tek bir postayı izlemesiz göndermek için bir anahtar vardır. Birebir postayı izlemek alıcının rızasını
gerektirebileceği için varsayılan olarak kapalıdır. Yalnızca insanlar sayılır: Apple Mail, görsel proxy'leri ve link tarayıcıları
tanınır ve “+N otomatik” olarak gösterilir. İzlenmeyenler: taslaklar, düz metin bölümü, HyperLevel dışından gönderilen postalar.
Ayrıntılar ve gizlilik: [docs/email-tracking.md](email-tracking.md).

Ekler: en fazla 10 dosya, posta başına toplam 8 MB. 3 MB'tan büyük Outlook dosyaları bir yükleme oturumundan geçer. Alınan
eklerin indirmeleri istendiğinde sağlayıcıdan akış olarak gelir ve her zaman düz indirme olarak sunulur (`octet-stream`,
`Content-Disposition: attachment`, sandbox içinde).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### Alt hesabın e-postalarını bir posta kutusundan gönderme

*Ayarlar → E-posta ve SMS → Sağlayıcı → Bağlı posta kutusu (Gmail / Outlook)*, alt hesabın posta kutularından birini seçin.
İş akışları, kampanyalar ve gelen kutusundan yazılan düz mesajlar bundan sonra o kutudan gider (böylece *Sent* klasöründe
görünür). Abonelikten çıkma alt bilgisi ve takip olduğu gibi kalır. Gmail ve Microsoft'un kendi gönderim limitleri vardır
(Gmail'de ücretsiz hesaplar için günde yaklaşık 500 alıcı, Workspace için 2 000; Exchange Online'da günde 10 000 alıcı, dakikada
30). Posta kutusu toplu gönderim aracı değildir; çok kişiye yapılan kampanyalar için bir e-posta API sağlayıcısı kullanın.

<a id="push-notifications"></a>
## Push bildirimleri

Push yoksa posta kutusu 3 dakikada bir sorgulanır (push açıkken güvenlik ağı olarak 15 dakikada bir). Push ile postalar
saniyeler içinde görünür.

### Gmail → Cloud Pub/Sub

1. Google Cloud projesinde: bir **Pub/Sub topic** oluşturun, örn. `projects/my-project/topics/gmail-push`, ve
   **`gmail-api-push@system.gserviceaccount.com`** Google hesabına bu topic üzerinde *Pub/Sub Publisher* rolünü verin.
2. O topic üzerinde bir **push subscription** oluşturun; uç noktayı *Ajans → Entegrasyonlar → Kurulum → Posta kutusu
   senkronizasyonu: push* altından alın (`https://…/hooks/mailbox/gmail?key=…`).
3. Önerilen: subscription'da bir service account ile **authentication** açın (Pub/Sub'ın service agent'ına o service account üzerinde
   *Service Account Token Creator* rolünü verin) ve bir audience belirleyin (varsayılan: anahtarsız uç nokta URL'si). Karta
   **service account** değerini (belirlediyseniz özel audience'ı da) girin. HyperLevel bundan sonra her çağrıda Google'ın
   imzaladığı OpenID token'ını doğrular: imza (Google'ın yayınladığı anahtarlar), issuer, son kullanma, **audience**,
   doğrulanmış e-posta = sabitlenen **service account**. Service account yoksa yalnızca URL'deki paylaşılan gizli anahtar
   kontrol edilir (sabit süreli karşılaştırma; *Anahtarı yenile* ile değiştirin).
4. Karta **topic** değerini girip kaydedin. Her Gmail posta kutusu bunun ardından bir `users.watch` başlatır (*Ayarlar →
   Push'u (yeniden) kur* ile de). HyperLevel, yedi gün dolmadan yeniler.

Push yalnızca bir işarettir (“bir şey değişti”, history id); senkronizasyonun kendisi API üzerinden okur. Bilinmeyen adresler,
yinelenen teslimatlar ve okunamayan gövdeler onaylanır ve yok sayılır.

### Microsoft Graph change notifications

**Herkese açık bir https adresi** gerekir (`PGHL_BASE_URL`). HyperLevel, posta kutusu başına `me/messages` (veya
`users/<shared>/messages`) üzerinde rastgele bir **`clientState`** (mühürlü) ile bir abonelik oluşturur, Microsoft'un
**validation handshake** isteğini yanıtlar (`validationToken` düz metin olarak geri gönderilir) ve yalnızca eşleşen
`clientState` taşıyan bildirimleri kabul eder (aksi halde `401`). Abonelikler 3 günden kısa yaşar; arka planda yenilenir ve
**lifecycle** uç noktası `reauthorizationRequired` (yenile), `subscriptionRemoved` (yeniden abone ol) ve `missed` (şimdi oku)
durumlarını işler. Abonelik oluşturulamazsa (herkese açık adres yok, güvenlik duvarı) posta kutusu sorgulanır ve kart nedenini söyler.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Google'ın kısıtlı scope'ları ve bu durumda ne yapmalı

Google, Gmail scope'larını sınıflandırır: **`gmail.modify` ve `gmail.readonly` “restricted”**, `gmail.send` ise “sensitive”
sayılır. Restricted scope verisini bir sunucuda saklayan (HyperLevel bunu yapar) **herkese açık bir production uygulaması**
için Google, **OAuth app verification ve ayrıca yıllık güvenlik değerlendirmesi (CASA, onaylı bir denetçi tarafından)** ister.
Bu ciddi emek ve maliyet demektir ve kurallar değişir. Plan yapmadan önce Google'ın güncel şartlarını kontrol edin.

Bunun sizin için anlamı:

| Seçenek | Ne zaman uygun | İnceleme? | Sakıncası |
| --- | --- | --- | --- |
| **“Testing” durumunda, test users eklenmiş kendi ajans uygulamanız** | siz ve ekibiniz/müşterileriniz (listelediğiniz en fazla 100 test kullanıcısı) | yok | Testing modunda **refresh token'ların süresi 7 gün sonra dolar**; her hafta yeniden bağlanın (kart *Yeniden bağla* gösterir) |
| **Internal uygulama (Google Workspace)** | herkes aynı Workspace kuruluşunda; consent screen'in user type değerini *Internal* yapın | yok | yalnızca o kuruluşun hesapları; token'ların süresi dolmaz |
| **Production, verified** | çok sayıda dış müşteri kendi Gmail'ini bağlıyor | verification **ve** CASA | maliyet, zaman, her yıl yeniden değerlendirme |
| **Yalnızca gönderim** (`gmail.send`, erişim düzeyi *Yalnızca gönderim*) | yalnızca Gmail üzerinden göndermeniz gerekiyor (iş akışı e-postaları) | sensitive scope doğrulaması, CASA yok | senkronizasyon ve okuma yok |
| **Uygulama şifresiyle IMAP** (eski [IMAP senkronizasyonu](self-hosting.md#connect-an-e-mail-mailbox-gmail)) | küçük kurulumlar, OAuth uygulaması istenmiyor | yok | push yok, iki yönlü etiket/işaret yok, ileti dizili yanıt yok |

Kendi sunucusunda barındıran bir ajans için olağan çözüm *Testing* (haftalık yeniden bağlanma) veya *Internal* seçeneğidir.
Doğrulanmamış bir production uygulaması, uyarı ekranıyla 100 kullanıcıyla sınırlıdır. Consent screen için uygulama adı, destek
e-postası ve yetkili alan adı gerekir. Bunların hiçbiri HyperLevel kısıtlaması değildir; Google'ın Gmail verileri politikasıdır.

<a id="microsoft-permissions-and-admin-consent"></a>
## Microsoft izinleri ve yönetici onayı

Microsoft Graph'ın **delegated posta izinleri Microsoft tarafında özel bir inceleme gerektirmez**: `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` ve `.Shared` varyantlarını kayıtlı her uygulama isteyebilir. Yine de iki şey engel olabilir:

- **Tenant consent ayarları.** Birçok kuruluş, kullanıcıların yalnızca kısa bir düşük riskli izin listesine (veya yalnızca
  *verified publishers* uygulamalarına) onay vermesine izin verir. Bu durumda bir **tenant yöneticisinin bir kez onay vermesi**
  gerekir: Entra admin center → Enterprise applications → uygulamanız → Permissions → *Grant admin consent*; ya da yöneticiye
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>` adresini gönderin. Ardından bağlama akışı
  o tenant'ın her kullanıcısı için çalışır.
- **Ortak posta kutuları** `.Shared` scope'larını *ve* giriş yapan kişinin Exchange admin center'da o kutuda **Full Access**
  (okuma/yönetme) veya **Send As / Send on Behalf** (gönderme) yetkisine sahip olmasını gerektirir. HyperLevel bağlanırken
  erişimi kontrol eder.

Tenant ayarı: `common` iş ve kişisel hesapları, `organizations` yalnızca iş hesaplarını kabul eder; veya bir tenant id girin.
Uygulamanın client secret'ının süresi dolar (en fazla 24 ay); dolmadan yenisini oluşturun.

<a id="security-and-privacy"></a>
## Güvenlik ve gizlilik

- Token'lar (access ve refresh), saklanan her kimlik bilgisi gibi AES-256-GCM ile mühürlenir ve sunucudan asla çıkmaz; API
  yanıtlarının hiçbiri onları içermez (gizli bilgi sızıntısı testi yeni rotaları da kapsar).
- OAuth akışı PKCE (S256) ve imzalı bir `state` kullanır; bu değer 10 dakika sonra geçersizleşir, tarayıcı oturumuna bağlıdır ve
  bir kez kullanılabilir. Bağlanmak tarayıcıdan giriş gerektirir; anahtarlar ve MCP posta kutusu bağlayamaz veya bağlantısını kesemez.
- Alt hesap yalıtımı: her rota alt hesaba göre filtreler; bir alt hesabın posta kutusu diğerlerine görünmez (tenant yalıtımı
  testinde de). Bölümler: yönetim = *Ayarlar*, gelen kutusunda çalışma = *Konuşmalar*.
- Kişisel posta kutularını yalnızca sahibi, oturumda veya uygulamada kullanabilir.
- Pub/Sub token ve Graph `clientState` kontrolleri yukarıda anlatıldı; webhook'lar hiçbir şey açığa vurmaz ve kullanılamayan
  gövdeleri onaylar.
- Her yazma işlemi denetim günlüğüne kaydedilir (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Bağlantıyı kesmek** Google'daki yetkiyi iptal eder (Microsoft'ta tek bir token iptal edilemez; uygulamayı ayrıca
  *myaccount.microsoft.com → Privacy → Apps* altından kaldırın), push'u durdurur ve token'ları ile senkronizasyon eşleştirmesini
  siler. Konuşmalardaki postalar **kalır** (kaldırmak için kişiyi silin veya GDPR silme işlevini kullanın).
- GDPR: bir kişiyi silmek, postalarının eşleştirme satırlarını da kaldırır; posta kutusundaki postanın kendisi kutu sahibine aittir.
- Ajan güvenliği: HyperLevel Agent postaları güvenilmeyen içerik olarak ele alır. `ghl_mail_send` *hassas* bir araçtır (bir
  yönetici kapatmadıysa göndermeden önce sorar), `ghl_mail_draft` yalnızca taslak oluşturur.

<a id="api-and-mcp"></a>
## API ve MCP

Rotalar (alt hesap kapsamlı, `x-location-id`; kimin çağırabileceğini *bölüm* belirler):

| Bölüm | Rota |
| --- | --- |
| Ayarlar | `GET /api/mailboxes` (posta kutuları, sağlayıcılar, push hazırlığı), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Ajans | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Konuşmalar | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Herkese açık | `GET /oauth/<google\|microsoft>/callback` (takvim ve Business Profile ile ortak), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` ve `/hooks/mailbox/graph/lifecycle` |
| Gelen kutusu hook'ları | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` posta kutusuna göre filtreler; satırlar `mail: {folder, labels, label_names, mailboxes}` taşır; `GET /api/conversations/:id/messages` her mesaja `mail` ekler (klasör, etiketler, işaretler, indirme URL'li ekler) |
| Mobil uygulama | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Gönderim gövdesi: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

MCP araçları (her araç bu rotalara aktarım yapar, dolayısıyla yetkiler ve denetim günlüğü geçerlidir):

- `ghl_mailbox_list`: alt hesabın posta kutuları (kişisel olanlar asla), durum, yetenekler.
- `ghl_mail_search`: senkronize edilmiş postalarda arama (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`), `remote=true` Gmail/Outlook'ta arar.
- `ghl_mail_draft`: posta kutusunda taslak oluşturur (veya `draft_id` ile değiştirir); hiçbir şey gönderilmez.
- `ghl_mail_send`: gönderir, ileti dizisinde yanıtlar (`reply_to_message_id`), taslak gönderir (`draft_id`) veya zamanlar (`send_at`).

<a id="troubleshooting"></a>
## Sorun giderme

| Belirti | Neden / çözüm |
| --- | --- |
| “Ajans henüz bir Google uygulaması kaydetmedi” | OAuth uygulamasını *Ajans → Entegrasyonlar* altında girin |
| Google: *Access blocked* / “app not verified” | hesap uygulamanın **test user** listesinde değil (Testing), veya uygulama *Internal* ve hesap kuruluşta değil |
| Google: her hafta yeniden bağlanmak gerekiyor | uygulama *Testing* durumunda: refresh token'lar 7 gün sonra sona erer. *Internal* kullanın veya yayınlayıp doğrulatın |
| Google: `Gmail API has not been used in project … or it is disabled` | Cloud projesinde **Gmail API**'yi etkinleştirin |
| Microsoft: “Need admin approval” | bir tenant yöneticisinin onay vermesi gerekir, yukarıya bakın |
| Outlook ortak posta kutusu: “ortak posta kutusuna erişim yok” | hesabın o kutuda Full Access / Send As yetkisi gerekir |
| Posta kutusu **Yeniden bağla** gösteriyor | yetki iptal edildi veya süresi doldu (şifre değişikliği, yönetici, 7 günlük test limiti): karttaki *Yeniden bağla* |
| Posta saniyeler içinde gelmiyor | push yapılandırılmamış → 3 dakikada bir sorgulanır; push kartına bakın |
| Kişisel posta kutusundan hiçbir şey içe aktarılmıyor | bir yönlendirme kuralı veya varsayılan alt hesap ekleyin |
| “Arşivlenecek bir şey yok” | posta, değiştiremeyeceğiniz bir kutuda (başkasının kişisel kutusu, salt okunur erişim) |
| Posta eksik | senkronizasyon döneminin dışında, seçilmemiş bir klasör/etikette, Spam/çöp kutusunda veya Gmail'in Promotions/Social kategorisinde (ayarlardan bunu kapatın) |

<a id="for-developers"></a>
## Geliştiriciler için

- Dosyalar: `server/modules/mailboxes.ts` (tablolar, OAuth bağlantısı, ayarlar, senkronizasyon işi, gelen kutusu hook'ları, katalog kaydı),
  `mailbox-mail.ts` (`/api/mail/*`, iş akışı aktarımı, MCP araçları, mobil), `mailbox-push.ts` (push uç noktaları, kayıt,
  yenileme); `server/services/mailbox-sync.ts` (motor, giden kutusu), `mailbox-gmail.ts` ve `mailbox-graph.ts` (tek bir
  `MailApi` arkasındaki istemciler), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (token kontrolleri),
  `mailbox-kit.ts` (tipler, scope'lar, MIME); arayüz `web/src/pages/Mailboxes.tsx` içinde.
- OAuth: `oauth_connections` tablosunun `mail` amacı; `modules/oauth-connect.ts` ortak callback'i
  `app.services.oauthPurposes.mail` içine devreder. Token'lar `app.services.oauth.token(connectionId)` üzerinden gelir.
- `modules/conversations.ts` dosyasına eklenen gelen kutusu hook'ları: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  `mailbox` sağlayıcısı `app.services.emailTransports` üzerinden `deliverEmail` içine takılır.
- Testler `app.services.oauthFetch` üzerinden sahte Gmail/Graph/OAuth uç noktaları (`tests/mailbox-fakes.ts`) kullanır:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Gerçek servislerle
  hiçbir iletişim kurulmaz.
