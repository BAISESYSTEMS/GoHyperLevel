[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · [Français](email-marketing.fr.md) · [Português](email-marketing.pt.md) · [Italiano](email-marketing.it.md) · **Türkçe** · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# E-posta pazarlama: testler, segmentler, şablonlar ve teslim edilebilirlik

Ek hizmet gerektirmeden Klaviyo, ActiveCampaign veya Brevo derinliğinde kampanyalar. Her şey **Kampanyalar** altında: *Kampanyalar* sekmesi (taslakta A/B testi, hatırlatma ve gönderim saati ile), *Segmentler*, *Şablon galerisi*, *Şablonlar*, *Teslim edilebilirlik* ve *Tetikleyici linkler*. Sayfalar ayrı ayrı yüklenir, bu yüzden uygulamanın geri kalanı büyümez.

- [Basit mod](#simple-mode)
- [A/B testleri](#ab-tests)
- [Açmayanlara hatırlatma](#reminder-to-non-openers)
- [En iyi saatte gönderim](#send-at-the-best-time)
- [Davranışa göre segmentler](#segments-by-behavior)
- [Şablonlu WhatsApp kampanyaları](#whatsapp-campaigns-with-templates)
- [Terk edilen sepet](#abandoned-cart)
- [Şablon galerisi](#template-gallery)
- [Teslim edilebilirlik](#deliverability)
- [Alt bilgideki tercih merkezi](#preference-center-in-the-footer)
- [REST API ve MCP](#rest-api-and-mcp)
- [Geliştiriciler için](#for-developers)

<a id="simple-mode"></a>
## Basit mod

[Basit modda](theming.md#einfach-modus) kampanya taslağında yalnızca ad, kanal, konu, içerik, akıllı liste,
etiketler, test ve gönderim görünür. **Diğer alanlar** altında şunları bulursunuz: gönderen adı ve *Metin HTML biçiminde*, segment ile “Bu etiketlerden
birine sahip”/“Bu etiketler hariç”, **A/B testi ve açmayanlara hatırlatma** ve **Kişiye göre gönderim saati ve hız**. İçinde bir ayar yapılmış olan
her bölüm kendiliğinden açılır. E-posta tasarımcısında bir bloğun, bir bölümün ve tüm e-postanın renkleri, boşlukları, hizalaması ve
buton görünümü **Görünüm** altındadır (varsayılandan farklı bir şey olduğunda açık gelir). Pro modda her şey eskisi gibi görünür.

<a id="ab-tests"></a>
## A/B testleri

Bir **e-posta kampanyasının** taslağında → **A/B testi** kartı → *Konuyu veya içeriği test et*.

| Ayar | Anlamı |
| --- | --- |
| Varyantlar | A (orijinal) ve 1–3 tane daha. Her varyantın bir **konusu**, isteğe bağlı bir **gönderen adı** (adres aynı kalır) ve isteğe bağlı **kendi içeriği** vardır (e-posta tasarımcısında; *Ayrı içerik tasarla* orijinalin bir kopyasıyla başlar). Varyant, orijinalden en az bir noktada farklı olmalıdır. |
| Test grubu | Alıcıların %5–50'si (varsayılan %20), varyantlar arasında eşit bölünür. Gruplar rastgeledir ama tekrarlanabilir (aynı taslak aynı dağılımı verir). Her varyant için en az 2 alıcı gerekir, aksi halde kampanya test yapılmadan herkese gider (nedeni sonuçta gösterilir). |
| Kazanan ölçütü | **Açılmalar** (kişi sayısı), **tıklamalar** veya **ciro** (kişinin e-postadan sonraki 14 gün içinde ödenen faturaları). Karşılaştırma ham sayıya göre değil, alıcı başına yapılır. Makine açılmaları (Apple Mail, Gmail görsel proxy'si, tarayıcılar) hiçbir zaman sayılmaz. |
| Bekleme süresi | 1 saat ile 14 gün arası (varsayılan 24 saat). |

**Akış:** gönderim sırasında test e-postaları test grubuna gider, diğer tüm alıcılar bekler (durum *kazanan bekleniyor*, kampanyada *A/B testi sürüyor* görünür). Bekleme süresi dolunca sunucu kazananı belirler ve bekleyen herkese gönderir. Eşitlik olursa sıradaki ölçüt (önce tıklamalar, sonra açılmalar), sonra alfabede önce gelen harf belirleyici olur. Hiç olay yoksa orijinal gönderilir.

**Sonuç:** kampanyadaki *A/B testi: sonuç* kartı her varyant için gönderilen, açan, tıklayan, satın alan sayılarını, ciroyu ve orijinale göre bir değerlendirmeyi gösterir (“belirgin şekilde daha iyi”, “net bir fark yok”, “henüz çok erken”, daha iyi olma olasılığı). Test beklerken **kazananı hemen belirleyebilirsiniz** (otomatik olarak veya “Gönder: B” ile bir varyantı sabitleyerek). Bundan sonra karar kesindir. Taslakta *Test et* isterseniz belirli bir varyantı bir test kişisine gönderir.

<a id="reminder-to-non-openers"></a>
## Açmayanlara hatırlatma

Taslaktaki (veya sonradan, gönderimi süren ya da tamamlanmış bir kampanyadaki) **Açmayanlara hatırlatma** kartı: yeni **konu**, zaman (gönderim bittikten sonra 1 saat ile 30 gün arası, varsayılan 72 saat), isteğe bağlı olarak farklı bir gönderen adı.

- E-postayı alan ve **bizzat açmamış veya tıklamamış** kişilere hatırlatma gider. Bir e-posta programının arka planda görsel yüklemesi açılma sayılmaz. Böylece bu okuyucular yanlışlıkla atlanmaz.
- Hatırlatma ayrı bir kampanya olur (listede *Hatırlatma* olarak işaretlenir). Yalnızca bir kez gider ve yeniden hatırlatma yapmaz. Bu arada abonelikten çıkan, “Rahatsız etmeyin” olarak işaretlenen veya rızasını geri çeken herkes, her kampanyada olduğu gibi atlanır.
- Gönderimi tamamlanmış bir kampanyada **Açmayanlara şimdi gönder** de vardır. Açmayan kimse yoksa hatırlatma oluşturulmaz (nedeni kartta gösterilir).

<a id="send-at-the-best-time"></a>
## En iyi saatte gönderim

*Gönderim* → **Gönderim saati** → *Kişiye göre en iyi saatte*. Her kişi, 24 saat içinde e-postayı genellikle e-postalarını açtığı saatte alır.

- Temel alınan veri, son ayların **kişiler tarafından yapılan açılmalarıdır** (`email_events` tablosu, makine açılmaları hariç). Her kişi için projenin saat diliminde saatlik bir dağılım hesaplanır ve komşu saatlere yayılarak yumuşatılır (gece 03:00'te tek bir açılma en iyi saat sayılmaz).
- **Yedek seçenek:** kendi verisi olmayan kişiler tüm projenin en yoğun saatini alır. Hiç veri yoksa *varsayılan gönderim saati* kullanılır (*Teslim edilebilirlik → Ayarlar*, varsayılan saat 10:00).
- Gönderim, kişiden kişiye değişen sabit bir dakika kaydırmasıyla yayılır (tam saatte yığılma olmaz). Kendi saatinde olan kişi e-postayı hemen alır, diğerleri uygun olan sonraki saatte, en geç 24 saat sonra alır. Zaman başlangıçta bir kez hesaplanır (A/B testlerinde kazanan gönderilirken).
- *Dağılımı göster* hangi saate kaç alıcının düştüğünü ve ne kadar veri olduğunu önceden gösterir. Yaz saati değişiklikleri ay bazında dikkate alınır, ay ortasında bir saatlik sapma olabilir.
- Planlı gönderimle (*Planlanan zaman*) ve ısınma planıyla birlikte kullanılabilir.

<a id="segments-by-behavior"></a>
## Davranışa göre segmentler

**Kampanyalar → Segmentler** (REST: `/api/segments`). Segment, **koşullardan** oluşan kayıtlı bir hedef kitledir. Koşullar *tümü* (VE) veya *en az biri* (VEYA) ile birleştirilir. Gruplar 4 seviyeye kadar iç içe olabilir (en fazla 60 koşul), her koşul ve her grup *değil* ile tersine çevrilebilir. Segmentin alt kısmında kaç kişinin eşleştiği örneklerle birlikte **canlı** olarak görünür.

| Koşul | Örnek |
| --- | --- |
| E-posta davranışı | açtı / tıkladı / açmadı / aldı: herhangi bir kampanya veya belirli bir kampanya, son N günde |
| Satın alma | (belirli bir ürünü) satın aldı / almadı, son N günde |
| Ziyaret edilen sayfa | bir ziyaretin giriş sayfası `/preise` içeriyor, son N günde ([ilişkilendirme](growth.md) kapsamındaki ziyaretçi takibinden: huniler, web siteleri, UTM'li linkler) |
| Form | belirli bir formu gönderdi / göndermedi |
| Etiket, kişi alanı | etiket var; alan eşittir / içerir / ile başlar / boş / büyüktür / bir tarihten önce …, özel alanlar da dahil |
| Rıza | e-posta, SMS veya WhatsApp için rıza var / eksik (gönderim kapısının kararı) |
| Son aktivite, oluşturulma | son N gün içinde / N günden daha önce; hiç aktif olmadı |
| E-postalara ilgi | son N günde aktif / en az X e-posta ulaştığı halde hiç açmıyor |
| Adres kontrolü, Rahatsız etmeyin | adres sorunsuz / riskli / geçersiz / kontrol edilmedi; “Rahatsız etmeyin” işareti var |
| Başka segment | başka bir kayıtlı segmentin üyesi |

Penceredeki **hızlı başlangıçlar**: *Tıkladı ama satın almadı*, *Uzun süredir açmayanlar*, *Listeye yeni katılanlar*, *Fiyat sayfasını gezdi, satın almadı*, *Aktif okuyucular*.

**Kullanımı:**
- **Kampanyalarda:** *Alıcılar* kartı → *Segment (davranış)*. Segment, etiketler ve akıllı listeyle birleştirilir (hepsi birlikte geçerli olmalıdır). Gönderim kapısı her zamanki gibi uygulanır: rıza, “Rahatsız etmeyin” ve adres kontrolü yine önceliklidir.
- **İş akışlarında:** **Kişi bir segmente katıldı** ve **Kişi bir segmentten ayrıldı** tetikleyicileri (`segment.entered`, `segment.left`). Bunun için segmentte *Katılma ve ayrılmaları izle* seçeneğini açın. Üyelik 5 dakikada bir yeniden hesaplanır. Seçeneği açtığınızda (ve tanım değiştikten sonra) mevcut üyeler yalnızca kaydedilir, hiçbir şey tetiklenmez.
- *Kampanya başlat* segmentten hemen bir taslak oluşturur, *Kişileri görüntüle* üyeleri listeler.

Bir taslak, planlanmış veya süren bir kampanya, aktif bir iş akışı ya da başka bir segment tarafından kullanılan segment silinemez. Yine de kaldırılırsa, o segmenti kullanan kampanya kimseye ulaşmaz (hiçbir zaman herkese gitmez).

<a id="whatsapp-campaigns-with-templates"></a>
## Şablonlu WhatsApp kampanyaları

Kampanyada **WhatsApp** kanalı. Gönderilen, Meta tarafından **onaylanmış bir şablondur** (bağlantı ve şablonlar *Ayarlar → Kanallar* bölümünden gelir, bkz. [meta-channels.md](meta-channels.md)). Şablonun yer tutucularına yazılan değerler birleştirme alanları içerebilir (`{{contact.first_name|du}}`).

- Sunucu **kategoriyi** Meta'dan okur, bu bilgi hiçbir zaman tarayıcıdan gelmez. **Marketing** şablonları reklam sayılır: mesajı yalnızca geçerli **WhatsApp rızası** olan kişiler alır ([gönderim kapısı](consent.md)). **Hizmet şablonları (Utility)** reklam rızası gerektirmez, ancak “Rahatsız etmeyin” işaretli kişiler ve numarası eksik olanlar yine hariç tutulur. **Tek kullanımlık kod şablonları (Authentication)** kampanya olarak gönderilemez.
- Eksik veya onaylanmamış şablonlar, doldurulmamış yer tutucular ve eksik bağlantı, gönderimden önce açık bir mesajla reddedilir. Alıcı sayısı, rıza eksikliği nedeniyle kaç kişinin atlandığını gösterir.
- Hız, planlama ve segmentler e-postadaki gibi geçerlidir. A/B testi, hatırlatma ve gönderim saati yalnızca e-postada vardır.

<a id="abandoned-cart"></a>
## Terk edilen sepet

**Ödeme sayfası terk edildi (terk edilen sepet)** tetikleyicisi (`checkout.abandoned`) ve **Terk edilen sepet serisi** iş akışı şablonu (*Otomasyonlar → Yeni iş akışı*).

- Ödenmemiş bir ödeme sayfasının süresi 24 saat sonra dolduğunda Stripe `checkout.session.expired` bildirir. **Bu olayı Stripe webhook'unda etkinleştirin** (bkz. [stripe.md](stripe.md)). Yalnızca bu projenin ürün satın alımları dikkate alınır, fatura linkleri dikkate alınmaz.
- Kişi, e-posta adresinden tanınır (ödeme sayfasından veya satın alma linkinden). Bilinmeyen adresler için yalnızca *Teslim edilebilirlik → Ayarlar → Terk edilen sepet* izin veriyorsa kişi oluşturulur (varsayılan: hayır). Ürünü bu arada satın almış olan hiçbir şey almaz.
- **Online mağaza** ([store.md](store.md#abandoned-carts)) da `checkout.abandoned` bildirir: e-posta adresi olan ve belirlenen süre (varsayılan 60 dakika) sonunda ödenmiş siparişi bulunmayan bir sepet. Bu durumda `{{event.recovery_url}}` sepetin bulunduğu ödeme sayfasına götürür, `{{event.source}}` değeri `store` olur.
- Kişiye `warenkorbabbruch` etiketi verilir (satın alma bu etiketi kaldırır). Olay `{{event.product_name}}`, `{{event.recovery_url}}` (satın alma sayfasının linki), `{{event.amount_cents}}` ve `{{event.currency}}` bilgilerini içerir.
- Şablon, şablon galerisinden üç e-posta gönderir (E-ticaret: *Warenkorb: du hast etwas vergessen* (“Sepet: bir şey unuttunuz”), *noch unsicher?* (“hâlâ kararsız mısınız?”), *letzte Erinnerung* (“son hatırlatma”)) ve bunları 0, 2 ve 5 gün sonra yollar. Her beklemeden sonra bir hedef adımı etiketin hâlâ durup durmadığını kontrol eder; bu arada satın alan kişi seriden çıkar. Burada da reklam e-postaları için geçerli rıza gerekir.

<a id="template-gallery"></a>
## Şablon galerisi

**Kampanyalar → Şablon galerisi**: 13 kategoride 60 hazır, duyarlı (responsive) Almanca şablon: Bülten, Teklif ve indirim, Hoş geldiniz, Etkinlik ve davet, Webinar, Kurs ve eğitim, Fatura ve ödeme, Bayramlar ve sezon, B2B ve satış, Koçluk ve danışmanlık, Zanaat ve hizmet, E-ticaret, Geri bildirim ve yeniden kazanma.

- Ad, açıklama ve anahtar sözcüklerde **arama** (umlaut'a toleranslı: “gruesse” araması “Grüße” sözcüğünü bulur). Kategorilerdeki sayılar aramaya göre değişir.
- Tıklayınca **önizleme** açılır (bilgisayar ve akıllı telefon, örnek verilerle). *Bununla yeni kampanya oluştur* veya *Kendi şablonum olarak kaydet* (*Şablonlar* altında görünür). Kampanya taslağında *Galeriden seç* şablonu mevcut kampanyaya alır (isterseniz şablonun konusuyla birlikte).
- Şablonlar [e-posta tasarımcısının](email-builder.md) tamamen sıradan tasarımlarıdır: sonrasında her şeyi değiştirebilirsiniz. Önizleme metni, adres ve abonelikten çıkma linki içeren alt bilgi, yeterli kontrast ve büyük dokunma alanları vardır. Şablonun üzerinde *Sie* / *du* (resmi/samimi hitap) ve *Hizmet* (fatura, sipariş; reklam değil) bilgisi yazar.

<a id="deliverability"></a>
## Teslim edilebilirlik

**Kampanyalar → Teslim edilebilirlik** (gönderen alan adının SPF, DKIM ve DMARC kontrolü [deliverability.md](deliverability.md) içinde anlatılır).

**İtibar.** Kampanya e-postalarının geri dönme (bounce), şikayet ve abonelikten çıkma oranı: genel olarak, **kampanyaya, alıcı alan adına ve haftaya göre** (30 gün ile 1 yıl arası):

| Değer | Uyarı eşiği | Kritik eşiği |
| --- | --- | --- |
| Geri dönmeler | %2 | %5 |
| Spam şikayetleri | %0,1 | %0,3 |
| Abonelikten çıkmalar | %0,5 | %1 |

Gönderilen e-posta 100'ün altındaysa oranlar pek anlamlı değildir (“veri yetersiz”), yalnızca birkaç şikayet erken uyarı verir. Her uyarı ne yapmanız gerektiğini söyler. Abonelikten çıkma, kişinin önceki 7 gün içinde aldığı son kampanya e-postasına yazılır. Uyarı kampanyada ve gönderim penceresinde de görünür.

**Isınma planı.** Yeni gönderen alan adlarının zamana ihtiyacı vardır. Plan (*Yumuşak*: günde 20 e-postadan başlayarak yaklaşık 6 hafta, *Standart*: 50'den başlayarak yaklaşık 4 hafta, *Hızlı*: 100'den başlayarak yaklaşık 2,5 hafta) **günlük kampanya e-postası sayısını** sınırlar ve normal çalışmaya ulaşana kadar sınırı her gün artırır. Kampanyalar gönderirken buna uyar: sığmayanlar ertesi gün gider ve e-postaları en son açan kişiler önceliklidir. Değerler kritik hale gelirse **sınır yarıya indirilir**. *Duraklat*, siz devam ettirene kadar sınırı kaldırır.

**Liste temizliği.**
- **Tekrarlayan soft bounce'lar:** arka arkaya 3 teslimat hatasından itibaren (2–10 arası ayarlanabilir, 90 gün içinde) adres “Rahatsız etmeyin” olarak işaretlenir. Bu işlem saatte bir otomatik olarak veya tek tıklamayla yapılır (*Tümünü hariç tut*).
- **Sunset segmenti:** N aydır (varsayılan 6) e-posta alan ama hiç açmayan veya tıklamayan kişiler, otomatik oluşturulan *Sunset: lange nicht geöffnet* (“Sunset: uzun süredir açmayanlar”) segmentinde toplanır. İsterseniz `inaktiv` etiketini de alırlar. Önce bir yeniden kazanma e-postası gönderin, sonra temizleyin.

**Adres kontrolü.** Yazımı, alan adının e-posta alıp alamadığını (**MX**, yedek olarak A kaydı; “null MX” = geçersiz), **tek kullanımlık alan adlarını**, **rol adreslerini** (`info@`, `support@` …) kontrol eder ve bilinen alan adlarındaki yazım hataları için düzeltme önerir (`gmial.com`). Sonuç: *sorunsuz*, *riskli* (ulaşır ama güvenilmez) veya *geçersiz* (geri döner). Yeni kişiler arka planda kontrol edilir. Kampanyalar geçersiz adresleri dışarıda bırakır (tek kullanımlık ve rol adresleri için de ayarlanabilir). Bir DNS kesintisi hiçbir adresi geçersiz yapmaz. *Geçersizleri etiketle* onlara *E-Mail prüfen* (“e-postayı kontrol et”) etiketini verir. *Adresleri elle kontrol et* 200 adrese kadar hemen test eder. DNS sorguları yalnızca çalışan sunucuda yapılır (testler ve çevrimdışı çalıştırmalar yazımı ve sözcük listelerini kontrol eder).

**Ayarlar:** soft bounce sınırı, otomatik hariç tutma, “pasif” sayılana kadar geçen ay sayısı, adres kontrolü kuralları, varsayılan gönderim saati, bilinmeyen adresler için terk edilen sepet.

<a id="preference-center-in-the-footer"></a>
## Alt bilgideki tercih merkezi

*Ayarlar → Rıza ve hukuk → Reklam e-postalarında … tercih sayfasının linki de yer alır* seçeneği açık olduğu sürece [tercih merkezi](consent.md) (aboneliği tamamen bırakmak yerine konu ve kanal seçme) kampanya e-postalarında **“Abonelikten çık” linkinin yanında** otomatik olarak yer alır. Tasarımcıda link metni alt bilgi bloğunda değiştirilebilir (*Tercih linki*). `{{preferences_url}}` ile kendi linkinizi koyarsanız ikinci bir link eklenmez. Abonelikten çıkma linki her durumda kalır. İzleme, iki linki de yönlendirmeden geçirmez.

<a id="conditional-content"></a>
## Koşullu içerik

Yer tutucu içeren her e-postada, SMS'te, iş akışı mesajında ve belgede bölümleri koşullara bağlayabilirsiniz. E-posta tasarımcısında koşulu doğrudan bir metin bloğuna yazmanız yeterlidir:

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Operatörler:** `==`, `!=`, `contains`/`enthält` (metin içerir), `has`/`hat` (liste içerir, örneğin etiketler), `>`, `>=`, `<`, `<=` (sayılar). Operatör yoksa alanın dolu olması yeterlidir, öndeki `not`/`!` koşulu tersine çevirir. Büyük/küçük harf fark etmez. Sözcük operatörünün önüne boşluk konur (`contact.tags has "VIP"`, `contact.tagshas "VIP"` değil).
- Bloklar iç içe olabilir ve `{{else}}` içerebilir. Eksik bir blok olduğu gibi kalır (mesaj hiçbir zaman bozulmaz). 2 milyon karakterden uzun şablonlar değerlendirilmez ve değiştirilmeden gönderilir.
- Web sitelerinde aynısı linkin parametreleriyle yapılır: `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Teknik olarak: `services/template-conditions.ts` (saf, doğrusal ayrıştırıcı: hazırlanmış kötü niyetli bir şablon sunucuyu kilitleyemesin diye geri izlemeli regex yerine elle yazılmış bir etiket tarayıcısı), `modules/template-conditions.ts` tarafından `core/template.ts` içindeki `templatePass` üzerinden bağlanır. Testler `tests/gaps-sites-marketing.test.ts` ve `tests/sec-w10b-template.test.ts` dosyalarındadır.

<a id="rest-api-and-mcp"></a>
## REST API ve MCP

| Uç nokta | Amaç |
| --- | --- |
| `GET /api/campaigns/:id/ab` | A/B testinin sonuçları (varyantlar, oranlar, değerlendirme, durum) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Test beklerken kazananı şimdi belirle (`key` olmadan otomatik) |
| `POST/DELETE /api/campaigns/:id/resend` | Açmayanlara hatırlatmayı kur (`{subject, after_hours, sender_name?, now?}`) veya kaldır |
| `GET /api/campaigns/:id/sto` | Mevcut alıcı seçimi için gönderim saatlerinin dağılımı |
| `PATCH /api/campaigns/:id` | ek olarak `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}`; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segmentler; `count` kaydedilmemiş bir tanımı sayar `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Şablon galerisi |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Isınma planı (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Eşikler ve uyarılarla kampanya, alan adı ve hafta başına oranlar |
| `GET/PUT /api/deliverability/settings` | Temizlik, adres kontrolü, gönderim saati ve terk edilen sepet ayarları |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Soft bounce'lar ve sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Adres kontrolü |

MCP araçları: `ghl_campaign_ab_results` (A/B sonucu ve hatırlatma), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (listeleme, arama, şablon alma), `ghl_deliverability_report`. Yetkiler: *Kampanyalar* bölümü; segmentleri ve galeriyi okuma erişimi olan herkes görüntüleyebilir.

<a id="for-developers"></a>
## Geliştiriciler için

Mantık ve veritabanı ayrıdır, her işlevin kendi modülü vardır: hiçbir işlev `server.ts` içinde veya durumda (state) yaşamaz.

| Dosya | İçerik |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Yapılandırma, bölme, kazanan (saf) ve veritabanından gelen sayılar |
| `server/services/mk-sto.ts` | Saatlik dağılım, yumuşatma, en iyi saat, kişiye göre gönderim zamanı |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Tanımı doğrulama, **tek** bir SQL koşuluna çevirme, sayma, izleme |
| `server/services/campaign-run.ts` | Gönderim döngüsü: hedef kitle, bölme, ısınma sınırı, gönderim saati, WhatsApp, kazanan, hatırlatma |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Teslim edilebilirlik |
| `server/services/mk-whatsapp.ts` | Bir kampanyanın WhatsApp şablonunun kontrolü |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Şablonlar (yapı taşları, temalar, 60 tasarım), arama, önizleme |
| `server/modules/mk-abandoned.ts` | `app.services.stripeTaps` üzerinden `checkout.abandoned` tetikleyicisi ve iş akışı şablonu |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Arayüz (segmentler, galeri ve teslim edilebilirlik yalnızca sekme açıldığında yüklenir) |

**Her alıcı tam olarak bir kez:** gönderimden önce alıcı ayrılır (durum *gönderiliyor*). Aynı anda çalışan ikinci bir gönderim (“Gönder” ve zamanlayıcı) onu atlar. Bir kampanya ancak bekleyen ve yolda olan hiçbir şey kalmadığında tamamlanır. Sunucu yeniden başlatılırken yolda olan bir mesaj tekrarlanmaz (sağlayıcı onu zaten kabul etmiş olabilir): 30 dakika sonra listede “Versand unterbrochen” (“gönderim kesildi”) ile *Hata* olarak görünür.

Testler: `tests/mk-*.test.ts` (A/B kazananı, hatırlatma, gönderim saati, segmentler ve sayım, terk edilen sepet, ısınma sınırları, eşikler, adres kontrolü, WhatsApp, galeri, tercih linki) ve `tests/tenant-isolation.test.ts` içinde kiracı yalıtımı (tohum veriler `tests/security-fixtures.ts` dosyasında).
