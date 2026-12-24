[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · **Türkçe** · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Büyüme: ilişkilendirme, satış ortakları ve reklam raporları

Birlikte çalışan üç modül:

- **İlişkilendirme**: müşteri adaylarının, müşterilerin ve cironun nereden geldiğini gösterir (UTM, gclid/fbclid, yönlendiren sayfa, giriş sayfası). İlk ve son temas kişide görünür, rapor kaynak, kampanya ve huni bazında hazırlanır. Google Analytics ve Meta Pixel gerekmez: her şey kendi sunucunuzdan geçer.
- **Satış ortağı yöneticisi**: ortaklar kendi linkleriyle (`?ref=<code>`) tanıtım yapar, satışlardan komisyon kazanır ve rakamlarını küçük bir ortak alanında görür.
- **Reklam raporları**: Meta Ads ve Google Ads'ten harcama, tıklama ve müşteri adayı verilerini alır (salt okunur, günlük). Bunları ilişkilendirme ile birleştirip müşteri adayı başına maliyet (CPL) ve ROAS hesaplar. İsteğe bağlı olarak Conversions API, müşteri adaylarını ve satın almaları Meta'ya geri bildirir.
- **Reklam yöneticisi**: Meta ve Google Ads kampanyalarını doğrudan HyperLevel'de oluşturursunuz (duraklatılmış olarak, kontrol ve onayla), yönetirsiniz ve müşteri adayı reklamlarından gelen adayları kişi olarak alırsınız. Yönetici UTM parametrelerini otomatik ayarlar, rakamlar aynı reklam raporunda görünür. Bkz. [docs/ads-manager.md](ads-manager.md).

Menü: **İlişkilendirme** (*Pazarlama* altında) ve **Satış ortakları** (*Ciro* altında). Yetkiler: rapor *Gösterge paneli* bölümüne, izleme ve reklam hesabı ayarları *Ayarlar* bölümüne, satış ortakları *Faturalar ve ürünler* bölümüne aittir.

<a id="attribution"></a>
## İlişkilendirme

<a id="what-is-captured"></a>
### Neler kaydedilir?

| Nerede | Nasıl |
| --- | --- |
| Huni ve web sitesi sayfaları | Sunucu her istekte UTM parametrelerini (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), tıklama kimliklerini (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), satış ortağı kodunu (`ref`) ve yönlendiren sayfayı okur. Sayfaya imzalı bir ziyaretçi token'ı verilir. Formlar, gömülü randevular, satın alma linkleri ve canlı sohbet bu token'ı birlikte gönderir. |
| Satın alma linkleri `/buy/…` | huni sayfaları gibi; token Stripe Checkout üzerinden satın almaya kadar taşınır |
| Formlar `/f/…` | formun bulunduğu sayfanın UTM parametreleri |
| Randevu alma, canlı sohbet | token veya randevunun ya da sohbetin çalıştığı sayfanın adresi |
| diğer web siteleri (WordPress vb.) | *İlişkilendirme → İzleme ve reklam hesapları* altındaki betik ile (aşağıya bakın) |

UTM yoksa şu sıra geçerlidir: tıklama kimliği → reklam platformunun kaynağı (`google / cpc`, `facebook / social` …), bilinen arama motoru → `organic`, sosyal ağ → `social`, başka bir web sitesi → `referral`, hiçbir bilgi yoksa → `(direkt)`. UTM içermeyen bir satış ortağı linki `affiliate / affiliate` olarak görünür.

**Kişide** (*Kaynak* kartı) ilk ve son temas noktasını kampanya, huni ve zamanla birlikte, altında da tüm geçmişi görürsünüz. “Son temas”, dönüşümden önceki *doğrudan olmayan* son ziyarettir. Örneğin önce Google üzerinden gelip sonra adresi elle yazan kişi Google'a bağlı kalır.

<a id="report"></a>
### Rapor

*İlişkilendirme → Rapor*: dönem (7/30/90 gün ve “Yıl” seçenekleriyle), **kaynak**, **kaynak / ortam**, **kampanya** veya **huni** bazında gruplama, **ilk** veya **son temasa** göre ilişkilendirme. Her satırda şunlar bulunur: yeni müşteri adayları (dönem içinde oluşturulan kişiler), fırsat değeriyle birlikte kazanılan fırsatlar (kazanıldıkları güne göre), ödeme yapan müşteriler ve ciro (Stripe dahil ödenmiş faturalar, ödeme tarihine göre). **CSV** tabloyu indirir (BOM ile; Excel'de özel karakterler bozulmadan açılır).

Bilgisi olmayan kişiler (içe aktarma, elle ekleme, rıza olmadan) `(unbekannt)` olarak görünür.

<a id="filtering-contacts--smart-lists"></a>
### Kişileri ve akıllı listeleri filtreleme

**Kişiler** bölümünde (veri oluştuğu andan itibaren) kaynak ve kampanya filtreleri bulunur; yalnızca ilk veya yalnızca son teması seçebilirsiniz. `(ohne Herkunft)` bilgisi olmayan kişileri gösterir. “Filtreyi kaydet” bir akıllı liste oluşturur; bu akıllı listeye gönderilen kampanyalar aynı filtreyi kullanır. API üzerinden: `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Reklamlarda UTM parametreleri

- **Meta Ads** (reklam → *URL parameters*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (hesap → *Tracking template*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}`. Otomatik etiketleme (`gclid`) buna ek olarak açık kalabilir.

Reklam raporları için `utm_campaign` değeri **kampanya adı** veya **kampanya ID'si** ile eşleşmelidir (büyük/küçük harf fark etmez).

<a id="embedding-other-websites"></a>
### Diğer web sitelerine ekleme

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

Betik (*İzleme ve reklam hesapları* altında kopyalamaya hazır durumdadır) ziyareti `/api/public/attribution/<locationId>/touch` adresine bildirir. Token'ı yalnızca rıza verilmişse **bu** web sitesine ait ayrı bir çerezde saklar ve formlara (`/f/`), randevu sayfalarına (`/book/`) ve satın alma linklerine (`/buy/`) giden linklere ve iframe'lere ekler. Canlı sohbet de bu token'ı okur.

Çerez bandınızdan gelen rıza:

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Huni sayfalarında rıza

Güvenlik nedeniyle huni sayfaları bir sandbox içinde çalışır; sayfadaki betikler burada çerez yazamaz. Bu yüzden:

- **“Huni sayfalarında “Kabul ediyorum / Hayır” seçenekli küçük bir bildirim göster (yalnızca “Yalnızca rıza ile” seçiliyken)”** kutusunu işaretleyin: her huni sayfasının altında *Kabul ediyorum / Hayır, teşekkürler* seçenekli sade bir bildirim çıkar (yalnızca “Yalnızca rıza ile” modunda ve henüz bir seçim yapılmamışsa).
- veya kendi bandınızdan `<website>/pghl-consent?v=1` (evet) ya da `?v=0` (hayır) adresine link verin; dönüş yolu olarak isteğe bağlı `&r=/page` ekleyebilirsiniz (yalnızca aynı web sitesindeki yollar). Uygulama alan adında yol `/p/<funnel>/pghl-consent`, satın alma linklerinde `/a/consent?v=1&r=/buy/…` biçimindedir.
- **HyperLevel'in çerez bandı** (*Ayarlar → Rıza ve hukuk → Çerez bandı*, [docs/consent.md](consent.md#cookie-banner-cmp)) küçük bildirimin yerini alır: açıksa yalnızca **bir** bant görünür. `pghl_vid` ziyaretçi çerezi, *İstatistikler* veya *Pazarlama* için izin verildiğinde yazılır. Seçim `pghl_cmp` çerezinde (kısa biçimi `pghl_consent`) saklanır ve işlem günlüğüne kaydedilir.

<a id="settings"></a>
### Ayarlar

*İlişkilendirme → İzleme ve reklam hesapları → İzleme*:

| Ayar | Etkisi |
| --- | --- |
| Kaynağı kaydet | kapalı = hiçbir şey kaydedilmez |
| Ziyaretçi çerezi | **Yalnızca rıza ile** (varsayılan), **Her zaman** (yalnızca kendi yasal dayanağınız varsa), **Hiçbir zaman** |
| Çerez ömrü | 1–730 gün, varsayılan 90 |
| Bildirim bandı | yukarıya bakın |

<a id="privacy-gdpr-tdddg"></a>
## Gizlilik (GDPR, TDDDG)

- **Üçüncü taraf izleme yoktur.** Üçüncü taraf betikleri yüklenmez; tüm veriler kendi veritabanınızdadır.
- **`pghl_vid` çerezi:** rastgele bir kimlik (ad ve e-posta içermez), birinci taraf, `HttpOnly`, `SameSite=Lax`, ömrü ayarlanabilir. Teknik olarak **zorunlu değildir**; § 25 TDDDG (eski TTDSG) uyarınca rıza gerektirir. Bu yüzden varsayılan ayar “Yalnızca rıza ile” seçeneğidir. “Her zaman” seçeneğini yalnızca başka bir yasal dayanağı düzgün şekilde gerekçelendirebiliyorsanız seçin.
- **`pghl_consent` çerezi:** yalnızca seçimi (evet/hayır) saklar ve bunun için teknik olarak gereklidir.
- **Rıza olmadan** cihazda hiçbir şey saklanmaz: token yalnızca açılan sayfada bulunur. Biri bu sayfada bir form gönderirse *bu* ziyaretin kaynağı yeni kişiye yazılır (ziyaretçi veriyi formla birlikte gönderir). Çerezsiz doğrudan ziyaretler hiçbir kayıt bırakmaz.
- **Hayır, hayır demektir:** `pghl_consent=0` varsa veya Global Privacy Control açıksa (`Sec-GPC: 1`, açık bir evet olmadan) ziyaret hiç kaydedilmez.
- **Veri minimizasyonu:** giriş sayfası ve yönlendiren sayfa sorgu dizesi olmadan saklanır (sorgu dizesinde bazen e-posta veya token bulunur). Kişiye dönüşmeyen ziyaretleri uygulama, çerez ömrü dolunca siler. Link önizlemeleri ve tarayıcı botlar yok sayılır.
- **Silme:** bir kişi silindiğinde tüm kaynak geçmişi de silinir (silinme hakkı).
- **Gizlilik politikası** için önerilen metin: *“Sizi bize hangi reklamın veya web sitesinin yönlendirdiğini (kampanya parametreleri, yönlendiren sayfa, giriş sayfası) kendi sunucumuzda saklarız. Rızanız olması halinde (GDPR md. 6/1-a, § 25/1 TDDDG) bunun için rastgele bir tanımlayıcı içeren kendi çerezimizi yerleştiririz (ömrü 90 gün). Veriler üçüncü taraflara aktarılmaz.”* Kullanıyorsanız Meta Conversions API ve satış ortaklığı programı ile ilgili paragrafları da ekleyin.
- **Conversions API (Meta):** e-posta, telefon ve adı SHA-256 özeti olarak, ayrıca tıklama kimliğini Meta'ya iletir. Bu, Meta'ya (ABD, ortak veri sorumluluğu) kişisel veri aktarımıdır; **rıza** ve gizlilik politikasında bir not gerektirir. Varsayılan olarak kapalıdır. Açıkken yalnızca Meta reklamlarından gelen **ve** “İzleme ve çerezler → Pazarlama” rızası onaylanmış (çerez bandıyla veya elle kaydedilmiş) kişiler gönderilir; Google Ads çevrimdışı dönüşümlerinde de böyledir. Rıza yoksa dönüşüm listede *engellendi* olarak görünür.
- **Çevrimdışı dönüşümler (Google Ads):** tıklama kimliğini (gclid/gbraid/wbraid), değeri ve müşteri adayları için gelişmiş dönüşümlerde e-posta ile telefonun SHA-256 özetini Google'a iletir. HyperLevel yalnızca “İzleme ve çerezler → Pazarlama” rızası onaylanmış kişileri yükler (olay anında ve yüklemeden hemen önce kontrol edilir) ve bunları `consent.adUserData: GRANTED` ile bildirir. Gizlilik politikasındaki notu unutmayın. Kurulum: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Reklam raporları** yalnızca toplu kampanya rakamlarını okur, kişisel veri okumaz.
- **Satış ortaklığı programı:** ortakların adı, e-postası ve banka bilgileri hesaplaşma için saklanır (GDPR md. 6/1-b). Ortaklar, yönlendirdikleri müşterilerin adlarını veya e-postalarını asla görmez; yalnızca komisyonun tarihini, türünü ve tutarını görür.

<a id="affiliate-manager"></a>
## Satış ortağı yöneticisi

<a id="setup"></a>
### Kurulum

1. **Satış ortakları → Programlar → + Program**:
   - **Komisyon**: net gelirin yüzdesi veya satış başına sabit tutar,
   - **Geçerli sayılan:** son veya ilk tıklama,
   - **Çerez ömrü** (müşteri adayı geldiğinde tıklama en fazla ne kadar eski olabilir; ziyaretçi çerezinin kendisi ilişkilendirme ayarını izler, bu yüzden oradaki ömrü en az bu kadar uzun tutun),
   - **Abonelik yenilemeleri** (yinelenen komisyon evet/hayır),
   - **Ödeme alt sınırı** (en düşük tutar), **bekletme süresi** (0 = elle onaylayın, aksi halde N gün sonra otomatik; örneğin cayma hakkı için 14),
   - ortak linklerinin **hedefi** (boş = ilk huniniz), herkese açık kayıt, hemen etkinleştirme, koşullar.
2. **Kayıt linkini** (`https://<domain>/affiliate/<program>/join`) paylaşın veya *Satış ortakları → + Satış ortağı* ile ortakları elle oluşturun. Her ortak aynı zamanda `affiliate` etiketli bir kişi olarak oluşturulur.
3. Ortaklar **ortak alanına** `https://<domain>/affiliate/<program>` e-postalarıyla giriş yapar (giriş linki 30 dakika geçerlidir ve tek kullanımlıktır; kendi çerezi vardır, yönetici ve üye girişlerinden ayrıdır). Bunun için **Ayarlar → E-posta ve SMS** altında SMTP gönderimi kurulu olmalıdır. Satış ortağındaki *Giriş linki gönder* düğmesi linki elle gönderir.

Ortak alanında şunlar bulunur: kişisel link ve kod, tıklamalar, müşteri adayları, satışlar, açık/onaylanmış/ödenmiş komisyon, komisyon ve ödeme listesi, kendi ödeme bilgileri (IBAN veya PayPal).

<a id="how-counting-works"></a>
### Sayım nasıl yapılır?

- **Tıklama:** aktif bir ortağın `?ref=<code>` içeren linkiyle bir huni veya web sitesi sayfasına, satın alma linkine ya da izleme betiği olan bir sayfaya gelen istek. Aynı ziyaretçi veya aynı bağlantı 24 saat içinde en fazla bir kez sayılır. Ortağın son giriş yaptığı bağlantıdan gelen tıklamalar sayılmaz. Tıklamanın ziyaretçi kimliği ve bağlantı özeti iki gün sonra silinir; tıklamanın kendisi (sayfa, yönlendiren, sayıldı bilgisi) istatistikler için kalır.
- **Müşteri adayı:** ziyaretçi bir kişiye dönüşür (form, randevu, sohbet, satın alma) ve çerez ömrü içinde bir ortak tıklaması vardır. Bir kez yönlendirilen kişi yönlendirilmiş kalır.
- **Kendi kendini yönlendirme** (ortakla aynı kişi veya aynı e-posta) sayılmaz ve aktivitede görünür.
- **Komisyon:** yönlendirilen bir müşterinin ödenen her faturası (elle ödendi olarak işaretlenen, Stripe üzerinden ödenen veya satın alma linkiyle alınan) bir komisyon oluşturur (durum *açık*). Abonelik yenilemeleri (Stripe aboneliği, yinelenen faturalar) yalnızca program izin veriyorsa sayılır. Her fatura yalnızca bir kez sayılır.
- **İptal, iade, alacak dekontu:** Stripe iadesi (`charge.refunded`, Stripe webhook'unda ayrıca abone olun), iptal edilen fatura veya faturaya ait **alacak dekontu / fatura düzeltmesi** → açık veya onaylanmış komisyon iptal edilir; kısmi iade veya kısmi alacak dekontunda oransal olarak azaltılır (alacak dekontunda, dekontla düşülen net tutar oranında; ödemeden önce yazılmış bir dekont, komisyon oluşturulduğu anda hesaba katılır). Komisyon zaten ödenmişse veya açık bir ortak ödemesindeyse olduğu gibi kalır ve bir sonraki ödemeden mahsup edilen eksi bir **ters ibraz** oluşturulur; bu tutar ödenen tutarı asla aşmaz. Aynı para için hem iade hem alacak dekontu iki kez sayılmaz (büyük olan indirim uygulanır). Abonelik iptali yalnızca gelecekteki komisyonları sona erdirir.

<a id="approving-and-paying-out"></a>
### Onaylama ve ödeme

1. *Komisyonlar* (“Açık” filtresi) → işaretleyin → **onaylayın** (veya bekletme süresiyle otomatik onaylanır).
2. *Ortak ödemeleri* → **Ödemeleri oluştur**: her ortağın onaylanmış komisyonlarını, toplam ödeme alt sınırına ulaşınca tek bir ödemede birleştirir.
3. **CSV** dosyasını (IBAN/PayPal bilgili tüm açık ödemeler) veya **SEPA dosyasını** (`pain.001.001.03`, ertesi gün gerçekleştirilir) indirip internet bankacılığına yükleyin. SEPA dosyası **Ayarlar → Faturalar** altındaki IBAN/BIC bilginizi kullanır; PayPal ortakları yalnızca CSV'de yer alır.
4. Havaleden sonra **Ödenen** düğmesine tıklayın; komisyonlar bunun ardından *ödendi* olarak görünür.

Ayrıca: elle kayıt için *Alacak / düzeltme* (eksi tutar da olabilir), tek tek komisyonlar için *İptal et*.

<a id="workflows"></a>
### İş akışları

Tetikleyiciler **“Yeni satış ortağı”** (`affiliate.created`) ve **“Komisyon oluşturuldu”** (`affiliate.commission_created`); `contactId` her ikisinde de ortağın kişisidir (örneğin hoş geldiniz e-postası veya “Komisyon kazandınız” mesajı). Veriler: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` veya `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Reklam raporları (Meta Ads ve Google Ads)

*İlişkilendirme → İzleme ve reklam hesapları*. Tüm anahtarlar şifrelenmiş olarak saklanır ve tarayıcıya asla geri gönderilmez. Platformlar rakamları geriye dönük düzelttiği için uygulama her gün son 7 günü (ilk seferde 30 günü) çeker. “30 günlük veriyi al” ve “Şimdi al” her zaman kullanılabilir.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Users → System users* → bir sistem kullanıcısı oluşturun (Employee rolü yeterlidir) ve ona **reklam hesabını** atayın (*View ad account* yetkisi).
2. Meta uygulamanız için **`ads_read`** yetkisiyle ve “Never” süresiyle *Generate token* seçin.
3. Uygulamaya **reklam hesabı kimliğini** (`act_1234567890` veya yalnızca rakamlar) ve **token'ı** girin. “Bağlantıyı test et” son 7 günü çeker.

Okunan veri `GET /v23.0/act_<id>/insights` (kampanya düzeyi, günlük): harcama, gösterimler, tıklamalar ve müşteri adayları (`lead` işlemi). API sürümü gerekirse `PUT /api/ads/accounts/meta` içindeki `api_version` ile değiştirilebilir.

**Conversions API (isteğe bağlı):** Events Manager'daki pixel/dataset ID'yi girin ve kutuyu işaretleyin. Bu durumda yukarıdaki token'ın dataset'e de erişimi olmalıdır (veya ayrı bir CAPI token girersiniz: Events Manager → Settings → *Generate access token*). Gönderilenler: `Lead` (form, randevu veya sohbetten gelen ilk kişi) ve `Purchase` (ödenen her fatura, tutarıyla birlikte). Bunlar `action_source: system_generated` olarak, özetlenmiş e-posta/telefon/ad, `external_id` ve varsa `fbclid` değerinden üretilen `fbc` ile gönderilir. Her dönüşüm tam olarak bir kez gider (`event_id` `lead_<contact>` / `purchase_<invoice>`). **Test kodu** girilirse *Test events* altında görünür. “Gönderilen dönüşümler” listesi durumu ve hataları gösterir. Gizlilik: yukarıya bakın.

### Google Ads

Google Ads API dört şey gerektirir. Bir kez ayarlayın, sonrası kendiliğinden çalışır:

1. **Developer token:** Google Ads (yönetici hesabı/MCC) → *Tools → API Center*. Kendi hesaplarınız için “Explorer”/“Basic” erişimi yeterlidir; test token'ı yalnızca test hesaplarını okur.
2. **OAuth istemcisi:** [Google Cloud Console](https://console.cloud.google.com) → bir proje oluşturun → *Google Ads API*'yi etkinleştirin → *APIs & Services → Credentials → OAuth client ID* (tür “Web application”, yetkili yönlendirme URI'si `https://developers.google.com/oauthplayground`). Client ID ve client secret değerlerini not edin.
3. **Refresh token** (ayrı bir giriş formu olmadan, elle): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → dişli simgesi → *Use your own OAuth credentials* → client ID/secret girin → sol tarafta `https://www.googleapis.com/auth/adwords` scope'unu girin → reklam hesabına erişimi olan Google hesabıyla *Authorize APIs* → *Exchange authorization code for tokens* → **refresh token'ı** kopyalayın. (OAuth consent screen “Testing” durumundaysa token 7 gün sonra geçersiz olur; “In production” yapın.)
4. Reklam hesabının **müşteri kimliği** (`123-456-7890`, Google Ads'te sağ üstte). Erişim bir yönetici hesabı üzerinden sağlanıyorsa onun kimliğini de **yönetici hesabı kimliği** olarak girin.

Okunan veri `googleAds:searchStream` (API `v21`, `api_version` ile değiştirilebilir): kampanya ve gün başına maliyet, gösterimler, tıklamalar ve dönüşümler.

<a id="cpl-and-roas"></a>
### CPL ve ROAS

*İlişkilendirme → Reklam: CPL ve ROAS*: kampanya başına harcama, tıklamalar, tıklama oranı (CTR), platforma göre müşteri adayları, **CRM'deki müşteri adayları** (`utm_campaign` değeri kampanyanın adı veya kimliği ile eşleşen kişiler; Meta kampanyalarında kaynağı facebook/instagram, Google'da google olanlar), **müşteri adayı başına maliyet** (harcama ÷ CRM müşteri adayı), **ciro** (bu adayların dönem içinde ödenen faturaları) ve **ROAS** (ciro ÷ harcama). Üstte günlük harcama gösterilir. Müşteri adayları seçiminize göre son (varsayılan) veya ilk temasla sayılır.

## API

| Bölüm | Uç noktalar |
| --- | --- |
| İlişkilendirme | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (aynı parametreler), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; filtre `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Satış ortakları | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Reklamlar | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Herkese açık | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, ortak alanı `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

MCP araçları: `ghl_attribution_report` (kaynak/kampanya/huni başına müşteri adayları, fırsatlar, ciro) ve `ghl_list_affiliates` (ortaklar ve rakamları, banka bilgileri olmadan).
