[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · [Français](helpdesk.fr.md) · [Português](helpdesk.pt.md) · [Italiano](helpdesk.it.md) · **Türkçe** · [Bahasa Indonesia](helpdesk.id.md) · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Destek: destek talepleri, SLA'lar, bilgi bankası, anketler ve sağlık puanı

HyperLevel'in yardım masası, HubSpot Service Hub ile karşılaştırılabilir. **Destek** menüsünde *Destek talepleri*, *Bilgi bankası* ve *Anketler* bulunur; ayarlar **Ayarlar → Destek** altındadır. Yetkiler: **Destek** bölümü (müşteri girişleri için “Destek” onay kutusu gerekir). Destek ayarları *Ayarlar* bölümüne, sağlık puanları *Kişiler* bölümüne aittir. SaaS modunda paketin “Destek” bölümünü içermesi gerekir (mevcut paketlere otomatik eklenmez; Ajans → SaaS → Paket altında işaretleyin).

Erişim bilgisi gerekmez: yanıtlar kurulu gönderim yöntemiyle gider (Ayarlar → E-posta ve SMS, WhatsApp için kanallar). E-posta → destek talebi özelliği, bir webhook URL'sine yönlendirme ile çalışır.

<a id="tickets"></a>
## Destek talepleri

Bir destek talebinin konusu, açıklaması, **durumu** (bir talep pipeline'ının aşaması), **önceliği** (düşük, normal, yüksek, acil), kategorisi, etiketleri, **sorumlusu** (giriş hesabı) ve **ekibi/kuyruğu**, kişisi (ileride eklenecek firma nesnesi için boş bir `company_id` alanı da vardır), **kaynağı** (e-posta, sohbet, WhatsApp, SMS, form, portal, telefon, elle, API, iş akışı), son tarihi, dahili notları ve **geçmişi** bulunur. Geçmişte müşteri mesajları, yanıtlar, notlar, durum, öncelik ve atama değişiklikleri, SLA uyarıları ve puanlar yer alır.

**Pipeline'lar:** varsayılan sıra *Yeni → İşlemde → Müşteri bekleniyor → Çözüldü → Kapalı* şeklindedir. *Ayarlar → Destek → Pipeline'lar* altında kendi aşamalarına sahip istediğiniz kadar pipeline oluşturabilirsiniz. Her aşamanın bir anlamı vardır (*Yeni*, *Açık*, *Bekliyor*, *Çözüldü*, *Kapalı*) ve isteğe bağlı olarak “SLA'yı duraklat” seçeneği.

**Görünümler:** liste veya kanban (aşamalar arasında sürükle bırak); durum, öncelik, sorumlu (“Bana atananlar”, “Atanmadı”), ekip, kategori, kaynak, SLA (“süresi dolmak üzere”, “aşıldı”) filtreleri ve arama (konu, metin, kişi, `#number`). Filtreler yalnızca sizin için veya tüm ekip için **görünüm** olarak kaydedilebilir. **Toplu işlemler:** durum, öncelik, atama, ekip, etiket, birleştirme, silme.

**Birleştirme:** mükerrer talepler (örneğin biri iki kez yazdıysa) tek bir talepte toplanır: geçmiş, etiketler ve kişi aktarılır, diğerleri kapatılır ve hedef talebe işaret eder.

<a id="where-tickets-come-from"></a>
### Talepler nereden gelir?

| Yol | Nasıl çalışır |
| --- | --- |
| Konuşmalar | Konuşmadaki **Destek talebi oluştur** butonu konuşmayı ilişkilendirir ve son müşteri mesajını alır. Talep zaten varsa buton sizi ona götürür. |
| Destek posta kutusu | *Ayarlar → Destek → E-posta → Destek talebi*: gösterilen URL'yi (`/hooks/<sub-account>/support-email?key=…`) bir e-posta yönlendirmesinin hedefi olarak girin (Cloudflare Email Workers, ImprovMX, Mailgun Routes …; `from`, `to`, `subject`, `text`/`html` alanlı JSON veya form). Her e-posta yeni bir talep olur veya gönderenin açık talebine eklenir. Servis aynı e-postayı tekrar gönderirse (aynı `Message-Id`) yalnızca bir kez kabul edilir. |
| Normal gelen e-postalar | aynı sayfa: “Bir kural uyarsa destek talebi” (destek adresine, konu şunu içerir, gönderen alan adı) veya “her e-posta”. İsteğe bağlı olarak posta kutusu senkronizasyonundan (IMAP) gelen e-postalar da dahil edilir; yalnızca açtığınız andan itibaren, eski e-postalar alınmaz. |
| Formlar | Form → Ayarlar → **Her form gönderiminde destek talebi oluştur** (öncelik, kategori, ekip). “Konu”/“Talep konusu” alanı talebin konusu, tüm yanıtlar ise açıklaması olur. |
| Müşteri portalı | üye portalındaki “Taleplerim” (aşağıya bakın). |
| Çağrılar | çağrı listesindeki talep butonu; sesli mesaj dökümüyle birlikte, çağrı ilişkilendirilmiş olarak. |
| API / MCP / iş akışı | `POST /api/tickets`, `ghl_create_ticket`, **Destek talebi oluştur** iş akışı işlemi. |

**Talepteki yanıtlar** normal gönderim yollarıyla (e-posta, SMS, canlı sohbet, WhatsApp) kişiye gider, Konuşmalar'da da görünür ve e-postada konuya `[Ticket #123]` eklenir. Müşteri yanıt verirse (bu numarayla veya açık bir talebi olduğu sürece herhangi bir kanaldan) mesaj talebe düşer; *Müşteri bekleniyor* ve *Çözüldü* durumları bu durumda *İşlemde* durumuna döner. İsteğe bağlı olarak HyperLevel bir **alındı onayı** gönderir (Ayarlar → Destek → Yanıtlar).

Yer tutuculu **hazır yanıtlar**: `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (yedek değer: `{{contact.first_name|du}}`). Siz yazarken HyperLevel uygun **yardım makaleleri** önerir (tıklayınca başlık ve link eklenir).

<a id="assignment"></a>
### Atama

*Ayarlar → Destek → Ekipler ve atama*: **Elle**, **Varsayılan ekipte sırayla** veya **kategoriye göre** (kategori → ekip veya kişi kuralı, yoksa sırayla). Ekiplerin üyeleri vardır ve talepleri sırayla dağıtır; bir talepte “↻ Ekipte sıradaki” ile elle seçim yapılır. **İş yükü** (Destek talepleri bölümündeki sekme): kişi başına açık, bekleyen, acil ve gecikmiş talepler, son 7 günde çözülenler ve atanmamış olanlar.

<a id="slas"></a>
## SLA'lar

Her öncelik için **ilk yanıt** ve **çözüm** hedefi belirlenir (saat; 8 sa. = bir iş günü). “Çalışma saatleri” yalnızca alt hesabın açık olduğu saatleri sayar (kendi saat diliminde, resmi tatiller ve kapalı günler hariç), “Kesintisiz (7/24)” ise her dakikayı. Varsayılan: acil 1 sa./1 gün, yüksek 4 sa./3 gün, normal 1 gün/5 gün, düşük 2/10 gün. “SLA'yı duraklat” işaretli bir aşamada (*Müşteri bekleniyor*) çözüm süresi durur, sonra kalan süreyle devam eder. Öncelik değişirse yeni hedefler geçerli olur; çözülmüş bir talep yeniden açılırsa çözüm süresi baştan başlar.

Sayaçlar listede, kanbanda ve talepte görünür (“3 sa. içinde yanıt”, sürenin %75'inden itibaren sarı “süresi dolmak üzere” (ayarlanabilir), kırmızı “gecikmiş”). Arka plandaki zamanlayıcı uyarıyı ve aşımı geçmişe yazar, push ile bildirir ve **SLA süresi dolmak üzere** ile **SLA aşıldı** iş akışlarını tetikler. Yerleşik üste taşıma (kapatılabilir): sorumluya e-posta ve push ile bildirim, önceliği bir seviye yükseltme, bir ekibe devretme. Daha fazlası bir iş akışıyla yapılır (“SLA aşıldı: yüksek öncelik + ekibe bildir” şablonu): **Talebi güncelle / üste taşı** işlemi (durum, “bir seviye yüksek” öncelik, ekip, sırayla dağıtım dahil sorumlu, not, bildirim) ve **Ekibe bildir**.

**İş akışı tetikleyicileri:** destek talebi oluşturuldu, talep durumu değişti, talep atandı, SLA süresi dolmak üzere, SLA aşıldı, sağlık puanı düştü. Filtrelerle birlikte kullanılabilir (öncelik, kategori, pipeline, aşama, sorumlu, ilk yanıt/çözüm, renk). İş akışının her talep için başlaması için iş akışında “Kişiler iş akışından birden fazla kez geçebilir” seçeneğini işaretleyin. İş akışında talep verileri `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}` vb. olarak kullanılabilir.

<a id="dashboard"></a>
## Gösterge paneli

*Destek talepleri → Genel bakış*: duruma, önceliğe ve sorumluya göre açık talepler, atanmamışlar, SLA'sı aşılan veya süresi dolmak üzere olanlar, **SLA oranı** (ilk yanıt ve çözüm, tutturulan ve kaçırılan), ortalama ilk yanıt ve ortalama çözüm süresi, eğilim (günlük açık talepler, yeni ve çözülen), CSAT ve NPS. 7, 30 veya 90 gün için gösterilir.

<a id="knowledge-base--help-center"></a>
## Bilgi bankası ve yardım merkezi

Markdown ile yazılan kategoriler ve makaleler (başlıklar, listeler, linkler, görseller, notlar, kod, video linkleri); önizleme, taslak/yayınlandı durumu, arama terimi olarak etiketler, SEO başlığı/açıklaması, `noindex`. Taslaklar gizli bir önizleme linkiyle görüntülenebilir.

**Yardım merkezini** *Ayarlar → Destek → Portal ve yardım merkezi* altında açarsınız (adres, başlık, karşılama metni, renk, SEO, “Aradığınızı bulamadınız mı?” notu). `https://<your-domain>/help/<address>` adresinde, alt hesabın bağlı her web sitesi alan adında `/help` altında (o alan adının `sitemap.xml` dosyasında da) ve isteğe bağlı olarak kendi alan adında (örn. sunucuyu gösteren CNAME/A kaydıyla `help.company.com`) yayındadır. Ziyaretçiler arama yapar (başlık, etiketler, metin), kategoriye göre gezinir, makaleleri “Bu yardımcı oldu mu?” ile puanlar (ziyaretçi ve gün başına bir kez) ve “Talep gönder” ile müşteri portalına ulaşır. Her sayfanın başlığı, açıklaması, canonical adresi, Open Graph etiketleri ve JSON-LD verisi vardır; `/help/<address>/sitemap.xml` tüm makaleleri listeler. Görüntülenmeler ve puanlar makale listesinde görünür.

Yayınlanan makaleler otomatik olarak **AI asistanının** bilgisine akar (yanıt önerileri, sohbet botu); MCP `ghl_search_kb` ile arama yapar.

<a id="client-portal-my-requests"></a>
## Müşteri portalı “Taleplerim”

Üye portalında (`/portal/<sub-account>/tickets`, üstte bir link ve ana sayfada bir kart): müşteriler taleplerini durumlarıyla görür (“Sizi bekliyor”), ekibin yanıtlarını okur, yanıt verir ve yeni talep gönderir (konu, başlık, mesaj). Dahili notları, atamaları ve SLA ayrıntılarını asla görmezler. Talebi (veya kursu/topluluğu) olan kişiler giriş yapabilir; “E-posta adresi olan her kişi giriş yapabilir” seçeneğiyle bilinen her kişi girebilir. Portaldaki formlar yabancı sayfalara karşı korunur (origin ve token).

<a id="satisfaction-csat--nps"></a>
## Memnuniyet (CSAT) ve NPS

**CSAT:** bir talep çözüldüğünde veya kapatıldığında kişi (istenirse gecikmeli olarak) imzalı bir link alır: e-postada beş gülen yüz butonuyla, aksi halde SMS ile. Sayfa 1–5 arası puan ve bir yorum ister; yalnızca gönderim sayılır (linkleri açan e-posta tarayıcıları oy vermiş olmaz). Sonuç talepte, kişide, gösterge panelinde ve *Anketler → Memnuniyet* altında görünür (ortalama, memnun oranı, yanıt oranı, dağılım, yorumlar). Olay: `csat.received`. Anket her talep için bir kez gider: gönderilmeden önce talebe not edilir; talep yeniden açılıp tekrar çözülürse ikinci anket gönderilmez (ilki hâlâ yoldayken bile). Talepteki *Anket gönder* butonu anketi bilerek bir kez daha gönderir; gönderim sürerken çift tıklama reddedilir. Memnuniyet anketi hukuken reklam sayılır: “Rahatsız etmeyin” işaretli, rızasını geri çekmiş veya [gönderim kapısı](consent.md#the-send-gate) kuralına göre rızası olmayan kişiler anket almaz (elle gönderimde bile) ve e-postada abonelikten çıkma linki bulunur.

**NPS:** *Anketler → Tavsiye* → soru, kanal (e-posta/SMS), hedef kitle (etiketler veya akıllı liste) ve `{{nps_link}}` içeren metinle bir anket oluşturun. “Gönder” arka planda eşleşen tüm kişilere (“Rahatsız etmeyin” olanlar hariç) mesaj yollar; sonradan “Yeni kişilere gönder” yalnızca yenilere gönderir. Her alıcı gönderimden önce rezerve edilir, böylece aynı anda çalışan iki gönderim kişiye iki kez mesaj atmaz. Yeniden başlatma sırasında yolda olan bir mesaj tekrar gönderilmez, 30 dakika sonra başarısız (“Gönderim kesildi”) sayılır. Her link kişiye özel ve imzalıdır; yanıtlar (0–10 ve gerekçe) değiştirilebilir. NPS = destekleyenlerin yüzdesi (9–10) − kötüleyenlerin yüzdesi (0–6). Olay: `nps.received`.

<a id="customer-health-score"></a>
## Müşteri sağlık puanı

Her kişi için 0–100 arası bir puan ve trafik ışığı (70'ten itibaren yeşil, 40'tan itibaren sarı; ayarlanabilir), ağırlıklı sinyallerden hesaplanır: açık talepler, gecikmiş talepler (SLA), son CSAT puanı, son NPS, son aktiviteden bu yana geçen gün, gecikmiş faturalar, fırsat durumu (son bir yılda kazanılan/açık/kaybedilen) ve e-posta etkileşimi (son 90 gündeki açılmalar ve tıklamalar). Her sinyal 0–100 puan verir; verisi olmayan sinyaller sayılmaz. Ağırlıklar, eşikler ve “düşüş sayılan” değer *Ayarlar → Destek → Sağlık puanı* altındadır.

Puan, ilgili bir şey olduğunda (talep, puanlama, ödeme, fırsat, mesaj, e-posta açılması) hemen, aksi halde 12 saatte bir arka planda yeniden hesaplanır. *Kişiler* bölümünde **sütun ve filtre** olarak (akıllı listelere de kaydedilebilir) ve kişi sayfasındaki **Destek** kartında (dökümü, talepleri ve anketleriyle) görünür. Renk kötüleşirse veya değer en az 15 puan düşerse **Sağlık puanı düştü** tetikleyicisi çalışır (`health_score.dropped`, `score, band, previousScore, previousBand` ile).

<a id="reports--import"></a>
## Raporlar ve içe aktarma

**Raporlar** (*Raporlar* menüsü): veri kaynakları *Destek talepleri* (durum/aşama, durum türü, öncelik, kategori, kaynak, sorumlu, ekip, pipeline, etiketler, oluşturulma/ilk yanıt/çözülme/kapanma tarihi, dakika cinsinden ilk yanıt ve çözüm süresi, SLA aşımı (genel, ilk yanıt, çözüm), CSAT; metrikler: SLA oranı, çözüm oranı, ortalama ilk yanıt, ortalama çözüm süresi), *Memnuniyet (CSAT)* (puan, memnun evet/hayır, yorum, sorumlu; ortalama puan, memnun oranı), *Tavsiye (NPS)* (puan, destekleyen/pasif/kötüleyen, anket; NPS) ve *Müşteri sağlık puanı* (puan, trafik ışığı, değişim). Her biri kişi alanlarıyla birlikte sunulur. Yetkiler: *Destek* bölümü (sağlık puanı: *Kişiler*).

**HubSpot'tan içe aktarma** (*Ayarlar → İçe aktarma*, “Destek talepleri” kısmı): HubSpot ticket kayıtları HyperLevel destek talebi olur. Pipeline ada göre (yoksa ilki), aşama ada veya anlama göre eşleşir (“New” → Yeni, “Waiting on contact” → Müşteri bekleniyor, “Waiting on us” → İşlemde, “Closed” → Kapalı); öncelik LOW/MEDIUM/HIGH/URGENT → düşük/normal/yüksek/acil; sahip ve kişi içe aktarmanın geri kalanındaki gibi; özgün oluşturulma tarihi korunur. İkinci çalıştırma kopya oluşturmaz, günceller (HubSpot ID talepte saklanır). İçe aktarılan taleplere SLA son tarihi atanmaz ve iş akışı tetiklenmez.

<a id="api-mcp--events"></a>
## API, MCP ve olaylar

Uç noktalar: [docs/api.md](api.md#service-helpdesk). MCP araçları: `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Olaylar (webhook'lar ve iş akışları; hepsinde `ticketId` ve `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, kişi bağlıysa `contactId` bulunur): `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Ayrıca `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Geliştiriciler için

Modüller: `server/modules/tickets.ts` (tablolar, talepler, pipeline'lar, ekipler, görünümler, hazır yanıtlar, ayarlar, e-posta → talep, formlar, iş akışı işlemleri, MCP), `helpdesk-sla.ts` (SLA saati, üste taşıma, gösterge paneli, iş yükü), `knowledge-base.ts` (makaleler, yardım merkezi, arama, AI bilgisi), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (`app.services.portalKit` üzerinden). Ortak mantık: `server/services/tickets.ts` (oluşturma/değiştirme/yanıtlama/birleştirme, gelen mesaj yönlendirme), saf yapı taşları `services/helpdesk.ts`, `services/helpdesk-sla.ts` (çalışma saati hesabı) ve `services/health-score.ts` içindedir. Diğer modüller `app.services.helpdesk.createTicket/updateTicket` ile talep oluşturabilir, içe aktarmalar `app.services.ticketsImport` üzerinden geçer (`external_source` + `external_id` başına idempotent); rapor kaynaklarını `helpdesk-reports.ts` kaydeder; AI asistanı için yeni bilgi `app.services.aiKnowledge` üzerinden gelir.
