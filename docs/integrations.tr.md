[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · **Türkçe** · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Entegrasyonlar: Zapier, Make, n8n, REST hooks, gelen webhook'lar, HubSpot'tan taşıma, Lexware Office/sevDesk

HubSpot kullanıcılarının “Apps & integrations” bölümünden bildiği her şey burada, hem de kendi sunucunuzda ve bir pazaryeri olmadan. Canlı durum bilgisiyle genel bakış:

- **Ajans → Entegrasyonlar → Katalog**: tüm yerleşik entegrasyonlar (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, Google profili, Todoist, Postiz, OpenShorts (video stüdyosu), Norman, Supabase, Anthropic, reklam hesapları, SMTP/IMAP, MCP) ile Zapier, Make, n8n, REST hooks, gelen webhook'lar ve HubSpot/GHL'den veri taşıma. Arama, kategoriler, durum (kuruldu / eksik / açık / kullanıma hazır) ve talimatlar da buradadır. Alt hesap başına kurulan entegrasyonlarda “y alt hesaptan x tanesi kuruldu” bilgisi görünür. Eski ayar kartları **Kurulum** altındadır. Modüller `app.services.catalogExtra` üzerinden, durum kontrolü dahil, kendi kayıtlarını ekler (örneğin video stüdyosu).
- **Alt hesap → Uygulamalar**: aynı katalog, geçerli alt hesap için. Müşteri girişleri ajans ayarlarını yalnızca “Ajans tarafından kurulur” olarak görür. Yerleşik entegrasyonların altında **Composio** üzerinden eşleşen uygulamalar çıkar (yönetilen girişle 250'den fazla uygulama). Ayrıca *Composio uygulamaları*, *Uygulama olayları*, *AI ve MCP* ve *Doğrudan bağlantılar* (Slack/Discord, Notion, Google Sheets) sekmeleri vardır. Bkz. [docs/connectors.md](connectors.md).

Durum bilgisi mevcut durum uç noktalarından gelir (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …). Hiçbir dış API çağrılmaz. API: `GET /api/integrations/catalog` (alt hesap), `GET /api/agency/integrations/catalog` (yalnızca yöneticiler).

## REST hooks

REST hook modeline göre çalışan otomasyon araçları için anlık tetikleyiciler (Zapier'de alışıldığı gibi): araç, bir tetikleyici için hedef URL kaydeder. HyperLevel de eşleşen her olayı `POST` ile oraya gönderir.

| Uç nokta | Amaç |
| --- | --- |
| `GET /api/hooks/me` | Bağlantıyı test eder (alt hesabın adı/ID'si) |
| `GET /api/hooks/triggers` | Filtreleriyle birlikte tetikleyiciler |
| `GET /api/hooks/triggers/:key/sample` | Örnek veri: son 30 gündeki son üç gerçek olay, yoksa bir şablon (bir kişi GDPR kapsamında silinince örnekleri ve teslimatları da kaldırılır) |
| `POST /api/hooks` | Abone olur: `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` de çalışır) → `id` ve `secret` içeren abonelik |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Listeleme, duraklatma/devam ettirme (`{status: active\|paused}`), filtre değiştirme, abonelikten çıkma |
| `POST /api/hooks/:id/test` | Hemen bir örnek teslim eder |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Teslimat günlüğü (30 gün), payload/yanıt ile ayrıntılar, yeniden gönderme |

**Tetikleyiciler** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (filtre `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (kendi, Google ve [diğer platformlar](reputation.md); alan `source`), `any` (tüm olaylar, isteğe bağlı olarak `events: [...]`).

**Payload**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}`. `id` her olay için aynı kalır (yinelenenleri ayıklamak için), `contact` kişinin tamamıdır, `data` ham veridir (örn. `data.opportunity`, `data.appointment`, `data.invoice`).

**Teslimat**: başlık `x-pghl-signature = sha256(secret + body)` (giden webhook'larda olduğu gibi), ayrıca `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = teslim edildi. Ağ hataları, zaman aşımları (10 sn.), 408, 429 ve 5xx yeniden denenir: 1 dk., 5 dk., 30 dk., 2 sa. ve 6 sa. sonra (en fazla 6 deneme). Diğer 4xx yanıtları kesindir. Art arda üç kez **410 Gone** gelirse abonelik devre dışı bırakılır (listeden yeniden etkinleştirebilirsiniz). İç ağlardaki hedefler engellenir.

**İşlemler** (`POST /api/hooks/actions/<action>`; aynı yetkiler, kontroller ve işlem günlüğüyle normal REST API üzerinden içeride çalışır): `create_contact`, `update_contact` (`contact_id`/`email`/`phone` ile, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/aşama ID **veya adla**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` net euro olarak veya `price_cents`). Kişi e-posta/telefonla bulunamazsa `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` ve `create_invoice_draft` onu oluşturur. **Aramalar**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (her biri en fazla 10).

Kimlik doğrulama: alt hesap anahtarı (`pghl_…`, Ayarlar → API ve webhook'lar) veya ajans anahtarı (`pghla_…`) ile birlikte `x-location-id`. Arayüzde **Ayarlar → API ve webhook'lar**, abonelikleri (kaynak Zapier/Make/n8n/API, durum, son yanıt) ve teslimat günlüğünü gösterir.

## Zapier

Hazır bir private app depoda bulunur: `integrations/zapier/` (Zapier Platform CLI). Yükleyip yüklemeyeceğinize siz karar verirsiniz:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Zapier'deki bağlantı: adres (örn. `https://crm.example.com`), API anahtarı ve ajans anahtarlarında alt hesap ID'si. İçerik: anlık tetikleyici olarak 17 tetikleyicinin tümü, 10 işlem, “Find contact (or create)”, “Find opportunity” ve pipeline'lar, aşamalar, etiketler, formlar, takvimler, ürünler için açılır listeler. Ayrıntılar: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

`integrations/make/` içinde JSON olarak bir custom app vardır (base, connection, attach/detach'li dedicated webhook, instant trigger, actions, searches, RPCs). Make'te **Custom Apps** altında oluşturun ve bölümleri yapıştırın: [integrations/make/README.md](../integrations/make/README.md).

## n8n

`integrations/n8n/` içinde içe aktarılabilir şablonlar bulunur (yalnızca webhook, HTTP request ve manual trigger düğümleri): abonelik oluşturma, olay alma, form → fırsat, kazanılan fırsat → fatura taslağı, dışarıdan gelen müşteri adayı, cevapsız çağrı → geri arama. n8n'de erişim: `Authorization: Bearer pghl_…` ile “HyperLevel API” adlı header auth. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Gelen webhook'lar

İş akışı tetikleyicisi **“Webhook alındı (alan eşleştirmeli)”** (`webhook.received`), yalnızca “bir URL'ye webhook gönderebilen” araçlar içindir (mağazalar, Typeform, Calendly, kendi web siteleriniz):

- Bu tetikleyiciyi kullanan her iş akışı gizli bir URL alır: `https://<domain>/hooks/in/<token>` (tetikleyiciden kopyalayın; “Yeni URL” eskisini geçersiz kılar).
- Son beş istek **Test verileri** olarak saklanır (en fazla 30 gün). “Test verisi bekle” yeni gelenleri hemen gösterir. **Test modu** açıkken istek yalnızca kaydedilir, iş akışı başlamaz. İş akışı aktif değilse URL 409 yanıtı verir (test verisi yine de kaydedilir). Bir kişi GDPR kapsamında silinince e-posta adresini veya telefon numarasını içeren test verileri de kaldırılır.
- **Alan eşleştirme**: JSON içindeki yol (`customer.email`, `items.0.sku`, `order[0].id`) → kişi alanı, özel alan (`custom.<key>`), etiketler veya “Rahatsız etmeyin”. “Otomatik eşleştir” alanları adlarına göre önerir, “Önizleme” sonucu kaydetmeden gösterir. Eşleştirme yoksa `email`, `phone`, `first_name`, `last_name`, `name`, `company` … ve `tags` doğrudan (veya `contact` içinden) okunur. Buna iş akışı başına sabit etiketler eklenir.
- Kişi e-posta/telefona göre oluşturulur veya birleştirilir, ardından iş akışı başlar. İş akışında JSON'un tamamı `{{webhook.…}}` olarak kullanılabilir.
- **İsteğe bağlı imza**: “İmza zorunlu olsun” bir gizli anahtar üretir (yalnızca bir kez görünür, şifrelenmiş saklanır). Bundan sonra her istek `X-Signature-256: sha256=<HMAC-SHA256 of the raw body, hex>` taşımalıdır (`X-Hub-Signature-256`, `X-Pghl-Hmac` da olur, Base64 de çalışır). Aksi halde 401 döner.
- URL başına **Limit**: varsayılan dakikada 60 istek (1–600), üstünde 429.
- **Yeniden denemeler**: gönderen bir teslimat ID'si eklerse (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), aynı teslimat iş akışını yalnızca bir kez başlatır (7 gün boyunca). Tekrar gelen istek `{ok: true, duplicate: true}` yanıtını alır. ID yoksa her istek sayılır.

API (giriş veya anahtarla): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` kapatır), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Klasik “Gelen webhook” tetikleyicisi (`/hooks/workflow/:id?key=`) tekrarları aynı teslimat ID'lerinden tanır ve e-posta, telefon veya ad içermeyen istekleri 400 ile reddeder (aksi halde boş kişiler oluşuyordu).

<a id="hubspot-import"></a>
## HubSpot'tan içe aktarma

**Ayarlar → İçe aktarma → HubSpot'tan taşı**, bir HubSpot hesabını geçerli alt hesaba getirir.

1. HubSpot'ta: Settings → Integrations → **Private Apps** → “Create a private app”. Scopes (okuma): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Token'ı girin (`pat-…`). Token kontrol edilir (`/account-info/v3/details`), **şifrelenerek** saklanır ve bir daha gösterilmez. “Bağlantıyı kes” onu siler.
3. Bölümleri seçin ve **Deneme** çalıştırın: her alan için HubSpot'taki sayı, daha önce içe aktarılanlar ve yeniler.
4. **İçe aktarmayı başlat**: arka planda, adım adım ilerleme ve işlem günlüğüyle çalışır. “Duraklat” ve “Devam et” kullanılabilir (hatalardan veya sunucu yeniden başlatıldıktan sonra da kaydedilen yerden devam eder).

| HubSpot | HyperLevel |
| --- | --- |
| Owner | Aynı e-postaya sahip kullanıcı (kişiler, fırsatlar, görevlerde “Atanan kişi” için). Eşleşme yoksa işlem günlüğüne not düşülür |
| Contact özellikleri | özel alanlar (kendi oluşturduklarınızın tümü, ayrıca unvan, lifecycle stage, lead status, sektör, eyalet, cep telefonu). Seçim değerleri düz metin olur |
| Contacts | kişiler (ad, e-posta, telefon/cep, firma, adres, web sitesi, doğum günü, oluşturulma tarihi, kaynak “HubSpot”). Aynı e-postaya sahip mevcut kişiler birleştirilir |
| Companies | firmalar modülü kuruluysa (`app.services.companies`), yoksa firma adı “Firma” kişi alanına yazılır |
| Deal pipeline'ları + aşamalar | aynı aşamalara sahip pipeline'lar (sonradan eklediğiniz kendi aşamalarınız korunur) |
| Deals | fırsatlar (değer, aşama, aşamaya göre kazanıldı/kaybedildi, sorumlu). Kişisi olmayan fırsatlar sayılır ve atlanır |
| Notes | kişiye eklenen notlar (HTML → metin, özgün tarih) |
| Tasks | görevler (tamamlandı/açık, son tarih, sorumlu) |
| Calls, e-mails, meetings | kişinin zaman çizelgesindeki aktiviteler (`hubspot.call` vb., özgün tarih) |
| Tickets | help desk modülü kuruluysa (`app.services.ticketsImport`), yoksa notla atlanır |
| Contact listeleri | liste adıyla etiketler |

Birden çok kez çalıştırılabilir: her HubSpot ID'si hatırlanır (`hubspot_ids`), ikinci çalıştırma çoğaltmak yerine günceller. İçe aktarılan kişiler iş akışı/webhook tetiklemez. HubSpot limitleri: çağrılar arasında kısa bir ara verilir. 429'da `Retry-After` beklenir (yoksa 1 sn., 2 sn., 4 sn. … en fazla 30 sn., en fazla 6 deneme), 5xx için de aynısı geçerlidir. Bundan sonra çalıştırma durur ve devam ettirilebilir. Bir bölüm için scope eksikse (403), o bölüm notla atlanır.

API (yalnızca arayüzde giriş yapılmışken): `GET /api/import/hubspot` (token olmadan bağlantı, bölümler, son deneme ve içe aktarma), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (bölümler: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Firma/help desk modülleri için** (içe aktarmanın onları kullanmasını sağlayan hook): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (alternatif olarak `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) ve `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office ve sevDesk: canlı senkronizasyon

Faturayı HyperLevel keser: boşluksuz numara, kesinleştirilmiş belge, PDF ve XRechnung. Muhasebe yazılımınız da otomatik olarak bir kopya alır. Önceden yalnızca tek seferlik [veri taşıma](umzug.md) içe aktarımı ve elle ilişkilendirme (`ghl_link_invoice`) vardı.

**Nerede:** alt hesap → **Uygulamalar → Muhasebe** (entegrasyon kataloğunda *Lexware Office (canlı senkronizasyon)* / *sevDesk (canlı senkronizasyon)* olarak da bulunur). Alt hesap başına tek program.

**Bağlama:**

| Program | Ne girersiniz | Nereden alırsınız |
| --- | --- | --- |
| Lexware Office (eski adıyla lexoffice) | Public API'nin API anahtarı | Lexware Office → *Settings → Extensions → Public API* (Almanca: Einstellungen → Erweiterungen → Public API) → bir anahtar oluşturun (API erişimi olan bir paket gerekir) |
| sevDesk | API token'ı | sevDesk → *Settings → Users* (Almanca: Einstellungen → Benutzer) → kendi kullanıcınız → *API token* |

Anahtar mühürlenerek saklanır (sunucu anahtarıyla AES-256-GCM) ve tarayıcıya hiçbir zaman geri gönderilmez. Sayfada yalnızca `…abcd` görünür. **Bağlantıyı test et**, `GET /v1/profile` (Lexware) veya `GET /SevUser` çağrısını yapar (sevDesk; siz belirlemezseniz ilk kullanıcı sevDesk faturalarında ilgili kişi olur).

**Neler olur:**

1. Bir fatura veya alacak dekontu **kesinleştirilir** (elle, ödeme üzerine, iptal faturasıyla, Stripe üzerinden veya tekliften). `invoice.finalised` olayı onu kuyruğa alır. Belge ve program başına tek iş vardır: tekrarlanan olay, elle aktarım veya sonraki bir değişiklik asla ikinci bir iş oluşturmaz.
2. **Müşteri** programda bulunur veya oluşturulur: önce kayıtlı ilişki, sonra özel bir kişi alanındaki müşteri numarası (varsayılan anahtar `customer_number`; veri taşıma içe aktarımı doldurur), sonra e-posta adresi, hiçbiri yoksa yeni müşteri olarak (ilgili kişili firma veya şahıs; fatura adresi, e-posta, telefon, USt-IdNr.). Lexware'de bunun yerine *toplu müşteri* kullanılabilir.
3. **Belge**:
   - **Lexware Office:** bir giden belge (`POST /v1/vouchers`, tür `salesinvoice` / `salescreditnote`). Belge numarası olarak HyperLevel'in numarası; fatura, hizmet ve vade tarihi; vergi oranı başına bir kalem (net, vergi, oran, muhasebe kategorisi; varsayılan *Gelir* `8f8664a8-fd86-11e1-a21f-0800200c9a66`) kullanılır. Ardından HyperLevel'in PDF'i eklenir (`POST /v1/vouchers/{id}/files`). Lexware belgeyi muhasebeleştirir ama ikinci bir fatura kesmez. Son fatura, düşülen ön ödeme faturaları olmadan muhasebeleştirilir; onlar zaten tek tek işlenmiştir.
   - **sevDesk:** bir fatura (`POST /Invoice/Factory/saveInvoice`). HyperLevel'in numarası, tüm kalemler (net fiyatlar, vergi oranı, birim), HyperLevel'in vergi uygulamasından türetilen vergi kuralı (standart vergilendirme → 1, ihracat → 2, AB içi teslim → 3, § 4 kapsamında KDV'den istisna → 4, reverse charge → 5, § 19 küçük işletme → 11; eski `taxType` da birlikte gönderilir), `RE`/`TR`/`ER` fatura türü, ardından *gönderildi olarak işaretleme* (`VPDF` ile `PUT /Invoice/{id}/sendBy`; hiçbir şey e-postayla gönderilmez). Alacak dekontları ve iptal faturaları, HyperLevel'in numarasıyla sevDesk alacak dekontu olur (`POST /CreditNote/Factory/saveCreditNote`).
4. Programdaki ID **`invoice_links`** içinde saklanır (sağlayıcı `lexware` / `sevdesk`). Fatura listesi rozeti gösterir, `ghl_list_invoices` da bu bilgiyi döndürür.
5. HyperLevel iki saatte bir (ve **Ödemeleri senkronize et** ile) programdan **açık ilişkili faturaları** sorar (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Orada HyperLevel'in bildiğinden fazla ne geldiyse normal ödeme yoluyla kaydedilir (`recordPayment`, kaynak `lexware` / `sevdesk`, tarih programdan): fatura *ödendi* veya *kısmen ödendi* olur, `invoice.paid` iş akışlarını, muhasebeyi ve açıksa Google Ads çevrimdışı dönüşümünü başlatır.

**Asla iki kez değil:** belge başına tek işe ek olarak programdaki ID, oluşur oluşmaz saklanır (iş de ne kadar ilerlediğini hatırlar: oluşturuldu, PDF eklendi, gönderildi olarak işaretlendi). Yeni bir deneme baştan başlamak yerine oradan devam eder. Bir şey oluşturmadan önce HyperLevel programda aynı numaralı belgeyi arar (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) ve yenisini oluşturmak yerine onu ilişkilendirir. Bu, “oluşturuldu” ile “saklandı” arasında kesilen bir çalıştırmayı da kapsar. Başka bir sağlayıcıyla (örn. Norman) zaten ilişkili bir fatura atlanır.

**Limitler ve hatalar:** Lexware anahtar başına saniyede iki isteğe izin verir. HyperLevel bir anahtarın her çağrısını buna göre aralıklandırır (sevDesk: saniyede dört). `429` alındığında `Retry-After` beklenir. `5xx` ve kopan bağlantılar tek çalıştırma içinde beklemeyle üç kez yeniden denenir. Sonrasında 1 dk., 5 dk., 15 dk., 1 sa., 3 sa., 6 sa. ve 12 sa. sonra yeni denemeler yapılır, ardından iş durur. Reddedilen bir anahtar (`401/403`) veya programın reddettiği bir belge (`400/406/422`) hemen durur. Her şey sayfadaki **İşlem günlüğü** bölümüne yazılır. Durmuş işlerde **Yeniden dene** bulunur ve bir iş başarısız olduğu sürece katalog kaydı sarıya döner.

**Eski faturalar:** **Eski faturaları aktar**, seçtiğiniz tarihten itibaren kesinleştirilmiş ve henüz hiçbir yerle ilişkilendirilmemiş faturaları kuyruğa alır (her tıklamada 200).

**Seçenekler (eşleştirme):** müşteri eşleştirme (bul veya oluştur / Lexware toplu müşterisi), müşteri numarasını içeren özel alan, alacak dekontları açık/kapalı, ödeme senkronizasyonu açık/kapalı; Lexware: PDF ekleme, muhasebe kategorisi; sevDesk: gönderildi olarak işaretleme, ilgili kişi (SevUser ID), birim ID'si. *Otomatik aktar* seçeneğini kapatmak, anahtarı unutmadan senkronizasyonu duraklatır.

**(Henüz) kapsam dışı:** HyperLevel'de kaydedilen ödemeler programa gitmez (orada kaydedin veya banka içe aktarımına bırakın). Programda düşülen erken ödeme indirimi, kalan tutarı HyperLevel'de açık bırakır. Programdaki değişiklik veya silmeler geri gelmez. Alt hesap başına tek program. Entegrasyon iki programın herkese açık API belgelerine göre yazılmıştır ve mock'larla test edilir. Önce gerçek bir hesapla bir fatura, bir alacak dekontu ve bir ödemeyi kontrol edin (özellikle sevDesk e-posta araması `GET /CommunicationWay`, alacak dekontu alanları ve reverse charge / KDV'den istisna satışlar için Lexware muhasebe kategorileri).

API (alt hesap, *Ayarlar* bölümü): `GET /api/books-sync` (sağlayıcı, seçenekler, durum, sayaçlar; anahtar yok), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Kod: `server/modules/books-sync.ts` (kuyruk, hook'lar, rotalar), `server/services/books-sync-model.ts` (payload'lar, hız sınırlama, beklemeler), `server/services/books-sync-http.ts` (istemciler; test hook'ları `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI ve API referansı

- `GET /api/openapi.json`: herkese açık REST API'nin ve REST hooks'un OpenAPI 3.1 tanımı (teslimatlar için bir `webhooks` bölümü dahil). Örneğin Postman, Insomnia, n8n veya kod üreticileri için.
- `GET /api/docs.html`: tarafımızca oluşturulan, web sayfası biçiminde referans (CDN yok, script yok). `/api/docs` zaten projelerin belge API'si olduğu için `.html` uzantısı kullanılır.

İkisi de elle yazılmış bir rota kataloğundan üretilir (`server/services/openapi.ts`). Bir test, belgelenen her yolun yönlendiricide bulunduğunu kontrol eder.
