[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · [Português](objects.pt.md) · [Italiano](objects.it.md) · **Türkçe** · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Firmalar, özel nesneler, ilişkiler ve aday puanlama

HubSpot'taki gibi ilişkisel CRM: kişiler ve fırsatların yanında **firmalar**, **özel nesneler** (örn. araçlar, sözleşmeler, gayrimenkuller), herhangi iki kayıt arasında etiketli **ilişkiler**, tüm alanlar için bir **Özellikler** sayfası ve **aday puanlama** bulunur. Kurulacak bir şey ve erişim bilgisi yoktur: her şey kendi sunucunuzda çalışır.

<a id="companies"></a>
## Firmalar

Menü: **Firmalar** (Kişiler altında).

- **Alanlar:** ad, alan adı, sektör, büyüklük (1-10 … 1000+; girilen sayı bir aralığa yerleştirilir), telefon, web sitesi, adres/posta kodu/şehir/ülke, sorumlu, yaşam döngüsü aşaması (abone, müşteri adayı, MQL, SQL, fırsat, müşteri, marka savunucusu, diğer), açıklama. Bunlara özel özellikler eklenir (aşağıya bakın).
- **Mükerrer kayıt yok:** her alan adı yalnızca bir kez bulunur. Var olan bir alan adıyla firma oluşturmak mevcut firmayı günceller (API, içe aktarma, iş akışları). Mükerrer firmalar (aynı ad) firma sayfasındaki **Birleştir** ile birleştirilir; kişiler, fırsatlar, notlar ve boş alanlar aktarılır.
- **Kişiler ↔ firmalar:** çoktan çoğa ilişki; her kişinin tam olarak bir **birincil firması** vardır. Kişideki “Firma” alanı her zaman onun adını gösterir ve böylece eski özelliklerle uyumlu kalır (yer tutucu `{{contact.company}}`, dışa aktarmalar, Supabase):
  - Kişide bir firma adı yazarsanız (form, API, içe aktarma) o adlı firma birincil olur; yoksa oluşturulur (kapatılabilir).
  - Alanı temizlerseniz ilişki kalır, yalnızca “birincil” işareti kalkar. Birincil ilişki kaldırılır veya firma silinirse sıradaki firma birincil olur (yoksa alan boş kalır).
  - Bir firmanın adını değiştirmek, bu firmanın birincil olduğu tüm kişilerdeki alanı değiştirir.
  - Olay üretmeyen değişiklikler (CSV içe aktarma, iş akışındaki “Alanı ayarla”) arka plan görevi tarafından birkaç dakika içinde işlenir.
- **E-posta alan adıyla otomatik:** `…@firma.de` adresli kişiler `firma.de` firmasına bağlanır (kişi oluşturulduğunda ve bir firmaya alan adı eklendiğinde). Ücretsiz posta adreslerinde bu asla yapılmaz (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). İsteğe bağlı olarak HyperLevel bilinmeyen kurumsal alan adları için firmayı kendisi oluşturur. Ayarlar firma listesindeki dişli simgesinin arkasındadır (“Tüm kişileri şimdi eşleştir” tüm kişileri kontrol eder).
- **Fırsatlar:** yeni fırsatlar, kişilerinin birincil firmasına bağlanır; fırsat penceresinde başka firmalar da bağlanabilir.
- **Firma sayfası:** özellikler (gruplara göre), metrikler (kişiler, kaybedilenler hariç fırsat değeri, açık görevler), firma değişikliklerinden *ve* bağlı tüm kişilerden gelen **aktivite**, notlar, görevler (*Görevler* altında da görünür), etiketli tüm ilişkiler.
- **Liste:** arama, her alana göre filtreler (özel özellikler, kişi/fırsat sayısı, fırsat değeri dahil), sütun seçme ve sıralama, kullanıcı başına **kayıtlı görünümler** (istenirse ekibe açık), CSV içe aktarma (sütunlar algılanır; aynı alan adı, yoksa aynı ad, kaydı günceller; dosyalar UTF-8 veya Excel'in “CSV (comma delimited)” biçiminde olduğu gibi Windows-1252 olabilir) ve CSV dışa aktarma.
- **Kişi listeleri ve akıllı listeler** bağlı firmaların özelliklerine göre filtrelenir (Kişiler → “Firma: …”), örneğin sektörü “Software” olan firmaların tüm kişileri. Filtre akıllı listenin, dolayısıyla kampanyaların da parçası olur.

<a id="custom-objects"></a>
## Özel nesneler

**Nesneler** menüsü tüm nesneleri gösterir; özel nesneler kenar çubuğunda hemen altında da listelenir.

- **Nesne oluşturma:** tekil ve çoğul ad, simge, açıklama ve **gösterim özelliği** (kaydın listelerde ve ilişkilerde görünen adı, örn. “Plaka”; isteğe bağlı olarak benzersiz). Diğer özellikleri aynı pencerede hemen veya sonra eklersiniz. Dahili ad her zaman `p_` ile başlar (örn. `p_fahrzeuge`) ve böylece başka modüllerin türleriyle asla çakışmaz.
- **Özelliklerin** bir türü vardır: metin, çok satırlı metin, sayı, para (€), tarih, tarih ve saat, seçim, çoklu seçim, onay kutusu, URL, e-posta, telefon, kullanıcı, dosya (yükleme). İsteğe bağlı olarak **zorunlu** ve **benzersiz** yapılabilir. Değerler kaydedilirken türüne göre kontrol edilir ve standart biçime getirilir (örn. “1.234,50” → 1234.5, “03.10.2026” → 2026-10-03, “24.12.2026 18:00” → alt hesabın saat diliminde saat 18:00; seçeneklerde büyük/küçük harf fark etmez; 31 Şubat gibi bir gün yoktur).
- **Kayıtlar:** arama, her türe uygun karşılaştırmalı filtreler, sütunlar, sıralama ve kullanıcı başına kayıtlı görünümler içeren liste; özellikler, aktivite (her değişiklik eski → yeni şeklinde), notlar ve ilişkiler içeren kayıt sayfası; CSV içe aktarma (sütun başlıkları = özellik adları; benzersiz özellikler mükerrer oluşturmak yerine günceller; hatalar satır numarasıyla gösterilir) ve dışa aktarma.
- Bir nesneyi silmek onun kayıtlarını, özelliklerini, görünümlerini ve ilişkilerini de kaldırır (arayüz önce sorar).

<a id="associations"></a>
## İlişkiler

Her kayıt başka herhangi bir kayıtla ilişkilendirilebilir: kişiler, firmalar, fırsatlar, görevler, özel nesne kayıtları, yardım masası **destek talepleri** ve diğer modüllerin kaydettiği türler. **İlişkiler** alanı kişi, firma ve kayıt sayfalarında ve fırsat penceresinde bulunur: arayın, ilişkilendirin, etiket verin, birincil olarak işaretleyin, kaldırın.

- **Etiketler** ilişkiyi tanımlar, örneğin kişi ↔ firma “Karar verici”, “Fatura yetkilisi”; kişi ↔ araç “Sürücü”. Etiketleri ilgili nesne için *Özellikler* altında oluşturursunuz; silinen bir etiket tüm ilişkilerden kalkar.
- Bir kayıt silinirse (kişi, fırsat, görev, firma, kayıt; silinen bir alt hesap veya pipeline yoluyla da) ilişkileri otomatik olarak kalkar.
- `association.created` / `association.removed` olayları webhook'lara gider.

<a id="properties"></a>
## Özellikler

**Nesneler → Özellikler** menüsü (veya *Ayarlar → Alanlar ve etiketler → Tüm özellikler*): **kişilerin** özel alanları (mevcut özel alanlar; aynen kullanılabilir, artık grup ve açıklamayla), **firmalar**, **fırsatlar** ve her **özel nesne** için tek sayfa.

- Özellikleri **gruplar** halinde düzenleyin (gruplar firma ve kayıt sayfalarındaki özellikleri yapılandırır); ad, tür, seçenekler, açıklama (alanın altındaki yardım metni), zorunlu, benzersiz. Standart özellikler bilgi için gösterilir.
- Kişi özellikleri kişi sayfasının desteklediği türleri sunar (metin, çok satırlı, sayı, tarih, seçim, onay kutusu, e-posta, telefon, URL); burada zorunlu/benzersiz seçeneği yoktur.
- **Fırsat özelliklerini** pipeline'ın fırsat penceresinde düzenlersiniz.
- Firma, fırsat veya nesne özelliğini sildiğinizde değerleri de kaldırılır; kişi alanları değerlerini korur (eskisi gibi). “Benzersiz” yalnızca yinelenen değer yoksa açılabilir.

<a id="workflows"></a>
## İş akışları

- **Tetikleyiciler:** “Firma oluşturuldu”, “Firma güncellendi”, “Firma özelliği değişti” (özellik ve isteğe bağlı yeni değer, örn. aşama = `customer`), “Kayıt (özel nesne) oluşturuldu/güncellendi”, “Kayıt özelliği değişti” (nesne başına). İş akışları kişi bazında çalışır: **kayıtla ilişkili kişiler** başlatılır. İsteğe bağlı olarak yalnızca belirli bir etikete sahip olanlar (örn. yalnızca “Karar verici”) veya birincil firması o olanlar seçilir. Yer tutucular: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **İşlemler:** “Firma/kayıt oluştur” (yer tutuculu değerler; firma alan adına göre mükerrer oluşturmadan; hemen kişiyle ilişkilendirme, etiketle ve birincil firma olarak), “Firmayı/kaydı güncelle” (tetikleyicideki kayıt, kişiyle ilişkili tüm kayıtlar veya birincil firma), “Kayıtları ilişkilendir” (bir özellik üzerinden bulma, örn. alan adı = `{{contact.email}}` olan firma; e-posta adresleri alan adına dönüştürülür; eşleşme yoksa isteğe bağlı olarak oluşturma; veya tetikleyicideki kayıt).

<a id="lead-scoring"></a>
## Aday puanlama

**Aday puanlama** menüsü (Pazarlama). Alt hesap başına bir veya daha fazla **model**; bunlardan biri **ana puandır** (kişi listesinde sütun, filtre ve sıralama).

- **Özellikler (uyum):** kişi uyduğunda puan verilir: kişi alanları (kaynak, e-posta, şehir …), özel alanlar, etiketler, ilişkilendirmeden gelen kaynak bilgisi (ilk/son kaynak, ortam, kampanya, ziyaret sayısı) ve **bağlı firmaların özellikleri** (sektör, büyüklük, aşama, özel firma özellikleri). Karşılaştırmalar: eşittir, eşit değildir, içerir, boş/boş değil, büyüktür/küçüktür.
- **Aktivite (etkileşim):** olay başına puan: e-posta açıldı, linke tıklandı, form gönderildi, sayfa ziyareti (ilişkilendirme), randevu alındı, mesaj alındı (herhangi bir kanaldan veya yalnızca sohbet, WhatsApp, SMS, e-posta yanıtı), görüşme yapıldı, fırsat oluşturuldu. Her ölçüt için isteğe bağlı olarak bir **en fazla puan** ve bir **dönem** (örn. yalnızca son 90 günün tıklamaları). Önceki aktiviteler de sayılır (mevcut verilerden okunur).
- **Eksi puanlar** düşer (ücretsiz posta, rakip alan adı …); puan asla 0'ın altına inmez ve isteğe bağlı bir **üst sınır** vardır (örn. 100).
- **Azalma:** örneğin aktivitesiz her 30 gün için %10 azalma (son açılma, tıklama, gönderim, randevu, mesaj …).
- Adlandırılmış **eşikler**, örneğin 50'den itibaren MQL, 80'den itibaren SQL. Kişide ve listede etiket olarak görünür.
- Uygun olaylarda (yeni etiketler, formlar, tıklamalar, randevular, mesajlar, firma değişiklikleri …) hemen ve her gece (azalma, dönemler) **yeniden hesaplanır**; “Yeniden hesapla” her zaman çalışır. Kuralları değiştirdikten sonra hemen yeniden hesaplanır.
- **Kişide:** eşiğiyle birlikte puan, ölçüt başına döküm ve **geçmiş** (ne zaman, neden, ▲/▼).
- **Kişi listesi:** “Puan” sütunu (sıralanabilir), “Puan: MQL/SQL'den itibaren” filtresi; akıllı listelerde ve dolayısıyla kampanyalarda da. API: `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL veya üstü), `?sort=score`.
- **İş akışı tetikleyicileri:** “Aday puanı eşiğe ulaştı” (model, eşik; yalnızca eşiğin üzerine çıkıldığında) ve “Aday puanı değişti” (yükseldi/düştü, en düşük puan); yer tutucular `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshot'lar, Supabase, raporlar, içe aktarma

- **Snapshot'lar** **tanımları** içerir: özel nesneler, gruplarıyla tüm özellikler, kişi alanlarının grupları/açıklamaları, ilişki etiketleri ve aday puanlama modelleri. Firmalar, kayıtlar veya puanlar asla dahil edilmez.
- **Supabase aynası:** ek tablolar `ghl_companies` (JSON olarak `custom` ile), `ghl_object_records` (`object_type` = `p_fahrzeuge` gibi anahtar, `object_label`, `display`, JSON olarak `properties`) ve `ghl_associations` (etiket adlarıyla). SQL her zamanki gibi *Ajans → Entegrasyonlar → Supabase aynası* altındadır (bir kez daha çalıştırın).
- **Raporlar:** “Firmalar” veri kaynağı (sektör, büyüklük, aşama, sorumlu, şehir, oluşturulma tarihi, toplam/kazanılan/açık fırsat değeri, kişi/fırsat sayısı, özel firma özellikleri), her özel nesne için özellikleri gruplama ve metrik olarak sunulan bir “<plural> (nesne)” kaynağı ve “Aday puanları” (model, eşik, puan, ortalama puan, bir eşiğin üzerindekilerin oranı, kişi alanları).
- **HubSpot'tan içe aktarma** (*Uygulamalar → HubSpot*): firmalar bu modüle gelir (tekrarlanan içe aktarmada da mükerrer oluşmaz; HubSpot ID'sine, yoksa alan adına göre), kişileri ilişkilendirilir (ilk firma = birincil).

<a id="permissions"></a>
## Yetkiler

Firmalar, kayıtlar, ilişkiler, görünümler ve puanlar **Kişiler ve görevler** bölümüne aittir. Nesne, özellik, etiket ve puanlama modeli oluşturmak veya değiştirmek için **alt hesap ayarları** yetkisi gerekir (listeleri herkes okuyabilir). “Salt okunur” ajans anahtarları hiçbir şeyi değiştiremez.

<a id="api--mcp"></a>
## API ve MCP

Tüm uç noktalar [api.md](api.md#companies-objects--associations) dosyasındadır. MCP araçları: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Geliştiriciler için: diğer modülleri bağlama

- `app.services.associations`: `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` kendi kayıt türünüzü kaydeder (`table` verilirse ilişkiler silme sırasında otomatik kaldırılır); ayrıca `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Yardım masası örneği: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema`: nesne başına özellikler (`defs`, `validate`, `createProperty`), kayıt başına aktivite ve notlar.
- `app.services.companies`: `upsert(loc, input)` → `{id, created, company}` (`external_source`/`external_id` ile içe aktarmalar için idempotent), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`; `app.services.customObjects`: `types`, `type`, `upsert`, `update`, `get`, `list`.
- Çekirdekteki yeni kancalar: `app.services.supabaseTables` (SQL'li kendi ayna tablolarınız), `app.services.workflowTriggerFilters` (kendi tetikleyicileriniz için filtreler), `app.services.contactSorts` (kişi listesi için kendi sıralamalarınız).
