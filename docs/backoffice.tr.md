[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · **Türkçe** · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back office: basit muhasebe, stok ve personel

CRM ile aynı sistemde, Almanya'daki küçük işletmeler için üç bölüm: **Muhasebe** (basit muhasebe, mali müşavir için hazırlık), **Stok ve satın alma** ve **Personel** (temel personel işleri). Hepsi **Back office** menü grubundadır. Her bölümün kendi yetkisi vardır (`accounting`, `inventory`, `personal`); SaaS modunda bölümün ayrıca pakete dahil olması gerekir.

> **Yasal uyarı: lütfen okuyun.**
> Muhasebe bölümü **“Basit muhasebe, mali müşavir için hazırlık”** niteliğindedir (Buchhaltung light, Vorbereitung für den Steuerberater). **Sertifikalı bir muhasebe yazılımı değildir**, **GoBD sertifikası yoktur** (GoBD: Almanya'da defter ve belgelerin elektronik ortamda usulüne uygun tutulması ve saklanmasına ilişkin ilkeler), **vergi danışmanlığı değildir** ve **vergi dairesine hiçbir şey iletmez** (ELSTER, yani Alman vergi idaresinin elektronik beyan sistemi, kullanılmaz). Yazılım, uygulanabilir olduğu ölçüde GoBD ilkelerini izler (aşağıdaki tabloya bakın). Ancak bir muhasebe sürecinin GoBD'ye uygun olup olmadığını bu yazılım değil, işletmenin onu nasıl kullandığı, süreç dokümantasyonu ve mali müşaviri belirler. Her rapor ve her dışa aktarım, mali müşavirle birlikte kontrol edilip son haline getirilmek üzere hazırlanır. Tutarlar EUR cinsindendir (para birimi alanı verilerde tutulur). Aynı uyarı muhasebe ekranının en üstünde, raporlarda ve durum yanıtında (`disclaimer`) gösterilir.

İçindekiler: [Yetkiler](#permissions-and-who-sees-what) · [Muhasebe](#1-bookkeeping-light) · [Stok](#2-stock-and-purchasing) · [Personel](#3-hr-basics) · [Ajanlar, iş akışları, API](#agents-workflows-and-api) · [Diğer modüller için hook'lar](#hooks-for-other-modules) · [Kendi sunucunuzda barındırma](#self-hosting-checklist) · [Kapsam dışı](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Yetkiler: kim neyi görür?

| Bölüm | Neyi açar | Notlar |
| --- | --- | --- |
| `accounting`: Muhasebe (belgeler, muhasebe kayıtları, raporlar) | `/api/accounting/*` | Üyelerde bu bölümün işaretlenmesi gerekir; ajans yöneticilerinde her zaman açıktır. |
| `inventory`: Stok ve satın alma | `/api/inventory/*` | |
| `personal`: Personel (çalışanlar, izinler) | `/api/hr/*` | **Açıkça verilmelidir.** “Tüm bölümler” seçeneği (müşteri girişlerinde varsayılan) Personel bölümünü *içermez*; personel verileri varsayılan olarak açılamayacak kadar hassastır. Ajans yöneticilerinde her zaman açıktır. |

Personel bölümünde **hassas alanlar** (maaş, IBAN, vergi kimlik numarası, sosyal güvenlik numarası, vergi sınıfı, sağlık sigortası kurumu, doğum tarihi) ve “gizli” olarak işaretlenen belgeler ikinci bir koruma katmanının arkasındadır. Bunları yalnızca ajans yöneticileri ve insan kaynaklarının *Personel → Ayarlar → Hassas verilere erişim* altında belirlediği kişiler görebilir, o da yalnızca tarayıcı oturumunda (API anahtarı, MCP veya mobil token ile asla). Her görüntüleme ve her değişiklik işlem günlüğüne yazılır (kimin yaptığı ve hangi kişiyle ilgili olduğu; değerler asla). Bu listede olmayan insan kaynakları çalışanları dahil diğer herkes sözleşme verilerini görür, bu alanları ise görmez.

Giriş yapan herkes *Personel → Benim alanım* altında **yalnızca kendi kaydını** görür (`/api/me/hr/*`): sözleşme verileri (dahili notlar olmadan), yıllık izin bakiyesi, kendi izinleri, insan kaynaklarının paylaştığı belgeler, kontrol listeleri ve yöneticilik yapıyorsa ekibinin talepleri. Ekip takvimi için bir çalışan kaydı (veya insan kaynakları ya da yönetici yetkisi) gerekir, çünkü takvimde iş arkadaşlarının adları görünür.

<a id="1-bookkeeping-light"></a>
## 1. Basit muhasebe

<a id="what-is-implemented-against-the-gobd-principles"></a>
### GoBD ilkelerinden neler uygulanıyor?

| İlke | Sistemde | Kapsam dışı |
| --- | --- | --- |
| Kayıtlar değiştirilemez ve silinemez (Unveränderbarkeit) | Muhasebeleştirilen kayıtlar ve satırları veritabanı düzeyinde değiştirilemez (SQLite tetikleyicileri `UPDATE`/`DELETE` işlemlerini reddeder). Düzeltme bir **ters kayıtla** (Storno) yapılır: borç ile alacak yer değiştirir, ters kayıt asıl kayda atıfta bulunur, asıl kayıt yerinde kalır. Her kayıt, bir önceki kayda zincirlenmiş bir SHA-256 hash değeri taşır (`GET /api/accounting/verify` zinciri yeniden hesaplar ve ilk kopukluğu bildirir). | Veritabanı dosyasına doğrudan erişimi olan biri yine de dosyanın tamamını değiştirebilir. Bu bir barındırma konusudur (yedekler, erişim kontrolü); dosyanın içindeki bir yazılım bunu çözemez. |
| İzlenebilirlik (Nachvollziehbarkeit) | Her muhasebe kaydında sıra numarası, tarih, açıklama, kaynak (fatura, ödeme, belge, banka, Stripe, elle), kullanıcı ve belgenin linki bulunur. Muhasebenin **denetim izi** (`acc_audit`; yalnızca ekleme yapılır, hiçbir zaman temizlenmez) kimin neyi ne zaman yaptığını kaydeder. | Süreç dokümantasyonunu (Verfahrensdokumentation) işletme kendisi hazırlar. |
| Eksiksizlik ve düzen | Boşluksuz sıra numaraları; yevmiye defteri CSV olarak dışa aktarılabilir. | |
| Belge arşivi (Belegarchiv) | Belgeler geldikleri anda (yükleme, telefon fotoğrafı, yönlendirilen e-posta) **SHA-256 hash değerleriyle** birlikte arşivlenir; bir kez yazılır, üzerine asla yazılmaz ve asla silinmez. `GET /api/accounting/documents/:id/verify` diskteki dosyanın hash değerini yeniden hesaplar. Birebir kopyalar (aynı hash) tanınır. | Saklama süreleri ve süre dolduktan sonraki silme otomatik değildir. Bir *kişinin* GDPR kapsamında silinmesi yalnızca o kişiyle olan ilişkiyi kaldırır; kayıtlar kalır (saklama yükümlülüğü). |
| Dönemin kesinleştirilmesi (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` belirtilen ay dahil o aya kadarki tüm ayları kesinleştirir. Kesinleştirme **geri alınamaz**. Kesinleştirilmiş bir aya hiçbir kayıt yapılamaz, ters kayıt da yapılamaz; düzeltmeler cari döneme kaydedilir. | |
| Zamanında kayıt | Otomatik kayıtlarda kayıt tarihi belgeye göre belirlenir (fatura tarihi, ödeme tarihi, banka tarihi); kaydın ne zaman yapıldığını sistem ayrıca tutar. | |

<a id="set-up"></a>
### Kurulum

*Muhasebe → Ayarlar* altında (veya `POST /api/accounting/setup {standard: "skr03"|"skr04"}` ile) şunları belirlersiniz: hesap planı (SKR03 veya SKR04; uygulamaya yönelik, yaklaşık 150 hesaplık, genişletilebilir bir seçki), otomatik kayıtların ihtiyaç duyduğu rollerin **hesap eşlemesi** (banka, alacaklar, borçlar, %19/%7/%0 hasılat, KDV hesapları, Stripe mahsup hesabı, Stripe ücretleri …), işletmenin standart vergilendirmeye mi yoksa küçük işletme kuralına mı (§ 19 UStG, Alman KDV Kanunu) tabi olduğu, **tahakkuk esası (Soll) veya tahsilat esası (Ist)** (KDV fatura tarihine göre veya ödemeye göre), mali yılın ilk ayı ve DATEV numaraları: danışman numarası (Beraternummer), müşteri numarası (Mandantennummer) ve ana hesap uzunluğu (Sachkontenlänge). Bölüm alt hesap için kurulmadan hiçbir şey muhasebeleştirilmez.

<a id="receipts-inbox-belege"></a>
### Gelen belgeler (Belege)

1. **Belgeyi sisteme alın:** dosya yükleme (PDF, PNG/JPEG/WebP/HEIC, XML faturalar; 8 MB), mobil API üzerinden telefon fotoğrafı veya **e-postayla yönlendirme**. Yönlendirmede bir e-posta yönlendirme hizmeti (Cloudflare Email Workers, Make, Zapier, n8n …) ekleri JSON olarak `POST /hooks/<sub-account>/receipts?key=…` adresine gönderir. Anahtar *Ayarlar → Gelen belgeler* altında gösterilir ve yenilenebilir; şifrelenmiş olarak saklanır. Kimlerin gönderebileceğini izin verilen gönderenler listesiyle sınırlayabilirsiniz.
2. **Belge okunur:**
   - **XRechnung / ZUGFeRD (CII) / UBL** doğrudan XML'den *birebir* okunur (ZUGFeRD PDF'ine gömülü XML'den de): tedarikçi, numara, tarih, vergi oranı başına net/KDV/brüt, vade, IBAN. Bunu küçük ve güvenli bir XML ayrıştırıcısı yapar (entity'ler ve harici referanslar işlenmez).
   - Diğer durumlarda PDF'leri ve fotoğrafları **yapay zeka** okur; bunun için alt hesapta görüntü tanımalı modele sahip bir AI bağlantısı olmalıdır (*Ayarlar → Yapay zeka*, Anthropic veya OpenAI). Sonuç **güvenilmeyen veri** olarak ele alınır: Her alan doğrulanır (tarihler, tutarlar, %0/%7/%19 oranları, net + KDV = brüt), makul olmayan değerler atılır ve belge her zaman *Kontrol edilecek* durumunda bir insanın kontrolünü bekler.
   - Görüntü tanımalı bir bağlantı yoksa alanlar **elle** doldurulur; başka hiçbir şey değişmez.
   - Sistem **gider hesabını** tedarikçiye göre (aynı tedarikçinin önceki belgelerinden öğrenir) veya anahtar kelimelere göre (yakıt, yazılım, telefon, seyahat …) önerir.
3. **Kontrol edin ve muhasebeleştirin:** tedarikçi, tarih, KDV oranı başına tutarlar, hesap, ödendi veya açık (borç). Muhasebeleştirdiğinizde arşivlenen belgeyle ilişkili muhasebe kaydı oluşur (gider, indirilecek KDV, banka veya borç). Verginin borçlusunun alıcı olduğu reverse charge alımlarında (§ 13b UStG) `rc19` işaret kodu kullanılır (tutar nettir; sistem, alıcının kendisinin hesapladığı KDV'yi ve buna karşılık gelen indirilecek KDV'yi birlikte kaydeder).

<a id="tax-codes"></a>
### Vergi kodları

| Kod | Anlamı | KDV ön beyannamesi (Kz.) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | %19 / %7 KDV'li hasılat | 81 / 86 (matrah) | 3 / 2 |
| `ust0` | KDV'den istisna hasılat | – | – |
| `ust_ig` | AB içi teslim (KDV'den istisna) | 41 | – |
| `ust_export` | İhracat (KDV'den istisna) | 43 | – |
| `ust_rc` | Reverse charge, verginin borçlusu alıcıdır | 21 | – |
| `kl` | Küçük işletme (§ 19), KDV'siz | – | – |
| `vst19` / `vst7` | İndirilecek KDV %19 / %7 | 66 | 9 / 8 |
| `vst0` | İndirilecek KDV'si olmayan gider | – | – |
| `rc19` | § 13b kapsamında alım, %19 KDV'yi alıcı hesaplar | 46 / 47 (matrah / vergi), indirilecek KDV 67 | 94 |

Bir muhasebe kaydı; bir borç hesabı, bir alacak hesabı, bir tutar (brüt, `rc19` için net) ve bir vergi kodundan oluşur ve **denk satırlara** ayrılır: Her kayıtta borç toplamı her zaman alacak toplamına eşittir. Bu eşitlik kodda kontrol edilir ve veritabanına yazılmadan önce bir kez daha denetlenir. Tutarlar tam sente yuvarlanır; yarım sentler sıfırdan uzağa yuvarlanır.

<a id="auto-posting"></a>
### Otomatik muhasebeleştirme

*Ayarlar → Otomatik muhasebeleştirme* açıkken (her kısım ayrı ayrı açılır) HyperLevel şunları kendiliğinden muhasebeleştirir:

- **Faturalar**, düzenlendiklerinde (gönderildi / açık): alacak kaydı ve karşılığında hasılat ile vergi oranı başına hesaplanan KDV (%19/%7/%0). Küçük işletme faturaları KDV'siz kaydedilir; reverse charge, AB içi teslim, ihracat ve KDV'den istisna faturalar kendi hasılat hesaplarına gider (faturadaki vergi uygulamasına göre). Yalnızca kesinleştirilmiş faturalar muhasebeleştirilir, taslaklar asla. İptal edilen bir faturanın kaydı **iptal faturasıyla** (Stornorechnung) ters çevrilir; **alacak dekontu** (Gutschrift), asıl fatura numarası referans alınarak ters yönde kaydedilir. Nihai faturada, düşülen ara faturalar tutardan çıkarılır ([invoicing.md](invoicing.md)).
- **Ödemeler** (ödendi olarak işaretleme, kısmi ödemeler, Stripe ödeme sayfası), ödeme tarihinde: Tutar banka hesabına (veya Stripe mahsup hesabına) kaydedilir ve ilgili alacaktan düşülür. İşlem idempotent çalışır: Her kaynağın bir anahtarı vardır (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …). Bu yüzden yeniden deneme veya ikinci bir başlatma asla iki kez kayıt oluşturmaz; bakiye de büyük defterle karşılaştırılır.
- **Stripe:** Kart ödemeleri bir **mahsup hesabına** (1360 / 1460) gider. Banka hesabına aktarım (payout) yapıldığında tutar mahsup hesabından bankaya, ücretler (Stripe'ın bakiye işlemlerinden okunur) ücret hesabına kaydedilir; iadeler ters yönde kaydedilir. Bunun için Stripe modülündeki Stripe webhook'u gerekir (`payout.paid`, `charge.refunded` …); ek erişim bilgisi gerekmez.
- Düzenli çalışan bir arka plan görevi güvenlik ağı işlevi görür: Sunucu kapalıyken kaçırılan her şeyi sonradan tamamlar.
- **Norman ile birlikte kullanım:** İkisini birden kullanıyorsanız Norman ile ilişkilendirilmiş faturaları (fatura listesindeki rozetten tanınır) Norman tarafı muhasebeleştirir. Burada ikinci kez muhasebeleştirilmemeleri için *Norman ile ilişkilendirilmiş faturaları atla* seçeneğini (`autopost.skip_linked`) açın.

`POST /api/accounting/autopost/run` ile eksik kayıtların tamamlanmasını elle başlatabilirsiniz.

<a id="bank-import-and-matching"></a>
### Banka hareketlerini içe aktarma ve eşleştirme

*Banka → Hesap ekstresi içe aktar*: **CSV** (Alman bankalarının yaygın dışa aktarımları: başlık satırının tanınması, `;` veya `,` ayırıcısı, tarih biçimleri ve ondalık virgüllü tutarlar, borç/alacak sütunları veya artı/eksi işaretli tutarlar, UTF-8 ve Windows-1252) ve **CAMT.053** (XML, bankanın müşterisine verdiği hesap ekstresi). Her satır mükerrer kaydı önleyen bir anahtar alır (tarih, tutar, metin, karşı taraf); bu yüzden aynı dosyayı yeniden içe aktardığınızda hiçbir şey eklenmez.

*Banka → Banka hesabını bağla* (banka senkronizasyonu): Ticari hesabınıza işlenen hareketler **Enable Banking** üzerinden kendiliğinden gelir. Enable Banking, neredeyse tüm Alman bankalarına ve Sparkasse'lere ulaşan lisanslı bir PSD2 erişim sağlayıcısıdır. Erişim salt okunurdur: bakiyeler ve hesaba işlenmiş hareketler okunur, ödeme yapılamaz. Ajans, Enable Banking'de bir kez bir uygulama kaydeder (*Ajans erişimi*: uygulama kimliği + RSA özel anahtarı, şifrelenmiş olarak saklanır; redirect URL olarak `…/oauth/bank/enablebanking/callback` Enable Banking'e girilir). Ardından “Ayarlar” yetkisi olan bir kişi bankayı seçer ve doğrudan bankanın kendi sayfasında giriş yapar (HyperLevel banka şifresini hiçbir zaman görmez). Onay en fazla 180 gün geçerlidir; bağlantı kartı, süre bitmeden 14 gün önce uyarır ve “Yeniden bağla” seçeneğini sunar. İlk senkronizasyon, o hesap için bir ekstre dosyasından içe aktarılmış son satırın ertesi gününden başlar (böyle bir satır yoksa 90 gün geriye gider); böylece dosya içe aktarımları ile senkronizasyon mükerrer kayıt oluşturmaz. Bankanın kendi referansını taşıyan satırlarda anahtar, IBAN + referanstan oluşur. Sonrasında bir arka plan görevi her bağlantıyı yaklaşık 8 saatte bir okur (PSD2 kapsamında bankalar, kullanıcı hazır bulunmadan günde dört okumaya izin verir). “Şimdi al” kişinin IP adresini ve tarayıcı bilgisini de iletir; böylece okuma, hesap sahibinin hazır bulunduğu bir erişim sayılır. Yeni satırlar açık faturalar ve belgelerle hemen eşleştirilir; bekleyen (henüz hesaba işlenmemiş) hareketler atlanır. “Bağlantıyı kes” bankadaki onayı sona erdirir; daha önce alınan satırlar kalır. Sunucu: `server/services/bank-sync.ts` (istemci, eşleme), `server/modules/accounting-bank-sync.ts` (rotalar, görev).

Eşleştirme, her satır için açık faturaları (gelen para) veya açık belgeleri (giden para) bir puanla önerir. Puan, açıklamadaki fatura numarası (60), tutar (35) ve karşı tarafın adından (15) oluşur. 50 puandan itibaren aday sayılır; tek ve net bir aday varsa önceden seçilir. **Siz tıklamadan hiçbir şey muhasebeleştirilmez** (*Onayla*): Onay, ödemeyi **banka tarihiyle** kaydeder (kısmi ödeme mümkündür); `book`, satırı seçtiğiniz bir hesaba kaydeder (masraflar, faiz, şahsi); `ignore`, satırı gizler. Dönem kesinleştirilene kadar bunların hepsi sıfırlanabilir.

<a id="reports"></a>
### Raporlar

Tüm raporlar büyük defterden (defteri kebir) hesaplanır ve mali müşavir için önizleme niteliğindedir.

- **EÜR** (gelir-gider hesabı; nakit esası, yani para giriş ve çıkışına göre): gruplara göre işletme gelirleri ve giderleri, tahsil edilen ve ödenen KDV, vergi dairesine ödenen KDV, amortisman yerine alım olarak gösterilen duran varlıklar, kâr. Vadeli kayıtlar, ödemeleri kaydedildiğinde hesaba katılır (kısmi ödemelerde orantılı olarak); reverse charge vergisi kendi içinde sıfırlanır.
- **SuSa** (Summen- und Saldenliste, mizan) ve gruplara göre **BWA** (işletme raporu). Bilanço hesapları yıldan yıla devredilir, sonuç hesapları (gelir-gider) mali yılla birlikte sıfırdan başlar.
- **KDV ön beyannamesi (UStVA, Umsatzsteuer-Voranmeldung):** **81, 86, 41, 43, 21, 46/47, 66, 67** kodları (Kz.) ve ödenecek KDV; ay, çeyrek veya yıl için, fatura tarihine göre (Soll) veya ödemeye göre (Ist). *Yalnızca hazırlık içindir, ELSTER yoktur.*
- **Açık kalemler** (alacaklar ve borçlar), yaşları ve gecikme günleriyle, seçilen bir tarih itibarıyla.
- **Yevmiye defteri**, CSV olarak (noktalı virgül, BOM'lu UTF-8, formüller etkisizleştirilmiş).

<a id="datev-export-buchungsstapel-extf"></a>
### DATEV dışa aktarımı (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` nelerin dışa aktarılacağını gösterir; `GET /api/accounting/datev/export?from=&to=` dosyayı indirir. Mali müşaviriniz neyle karşılaşacağını bilsin diye biçimin ayrıntıları:

- **EXTF**, başlık sürümü **700**, veri kategorisi **21** (Buchungsstapel, yani kayıt yığını), biçim sürümü **13**. Başlık satırında 31 alan vardır (biçim adı, danışman ve müşteri numarası, mali yıl başlangıcı, ana hesap uzunluğu, tarih aralığı, ad, para birimi EUR …). İkinci satırda bu sürümün **125 sütun başlığı** yer alır, ardından her muhasebe kaydı için bir satır gelir.
- **Kodlama: Windows-1252** (DATEV'in “ANSI” dediği kodlama), BOM yok, satır sonları **CR LF**, ayırıcı `;`, metinler çift tırnak içinde (metnin içindeki tırnaklar iki kez yazılır), tutarlar ondalık virgüllü ve binlik ayırıcısız. Windows-1252'de bulunmayan karakterlerin yerine `?` konur.
- Kullanılan sütunlar: *Umsatz* (tutar, brüt), *Soll/Haben* (borç/alacak), *WKZ* `EUR` (para birimi), *Konto* / *Gegenkonto* (hesap / karşı hesap), *BU-Schlüssel* (BU kodu, yani vergi anahtarı), *Belegdatum* (belge tarihi, `TTMM`: gün ve ay), *Belegfeld 1* (belge numarası, DATEV'in izin verdiği karakterlerle sınırlı), *Buchungstext* (kayıt açıklaması, 60 karakter), *Beleglink* (belge linki, `BEDI "<GUID>"`, aşağıda belgeler maddesine bakın), *Festschreibung* (kesinleştirme, 0), *Fälligkeit* (vade). Diğer tüm sütunlar dosyada bulunur ve boştur.
- **Vergi:** Tutar **brüt** olarak dışa aktarılır, vergi bilgisini **BU-Schlüssel** taşır. Hesap bir otomatik hesapsa (Automatikkonto) vergiyi hesabın kendisi belirler; dışa aktarma, otomatik işlevi olan bir hesaba ayrıca BU kodu verilmediğini kontrol eder. Vergiyi DATEV kendisi ayırır; bu yüzden ayrı KDV satırları dışa aktarılmaz.
- **Belgeler:** `GET /api/accounting/datev/documents?from=&to=`, **DATEV Belegtransfer / DATEV Unternehmen online** için bir ZIP dosyası verir (sıkıştırmasız). İçeriği:
  - DATEV'in *Document v06.0* biçiminde `document.xml` (ad alanı `http://xml.datev.de/bedi/tps/document/v06.0`): tarih, danışman ve müşteri numarası (şemaya uyuyorsa) ve firma adını içeren üst bilgi; dosya başına, **GUID** taşıyan bir `document`; `type="1"` (**Rechnungseingang**, gelen faturalar: muhasebeleştirilmiş belgeler) veya `type="2"` (**Rechnungsausgang**, giden faturalar: faturalama bölümünden muhasebeleştirilen faturalar ve alacak dekontları); `processID="1"` (*buchungsrelevant*, yani muhasebe kaydı gerektiren; `&process=archive` ile `2`, yalnızca arşiv); kısa bir açıklama ve anahtar kelimeler; `extension xsi:type="File"` olarak dosyanın kendisi;
  - dosyalar: orijinal belge, faturalarda ise **arşivlenen ilk PDF** (gönderilen PDF; ZUGFeRD veya basit PDF) ya da hiç arşivlenmediyse yeni oluşturulan bir PDF;
  - `index.csv` (muhasebe kaydı, tarihler, belge numarası, karşı taraf, tutar, dosya, kontrol sonucuyla birlikte SHA-256, Rechnungseingang/-ausgang, GUID). Belegtransfer'in yalnızca `document.xml` ile dosyaları görmesi gerekiyorsa `&index=0` bu dosyayı dışarıda bırakır.
- **Beleglink (belge linki):** Belgesi olan bir kaydın EXTF satırları *Beleglink* sütununda `BEDI "<GUID>"` taşır; bu, aynı belgenin `document.xml` içindeki GUID'idir. GUID, alt hesaptan ve belgeden türetilir. Bu yüzden kayıt yığını (Buchungsstapel) ile belge ZIP'i, ne zaman ve hangi sırayla dışa aktarılırsa aktarılsın birbiriyle eşleşir. Ödemelerde link yoktur (belgeleri faturadır). Belgeler DATEV'e gitmeyecekse dışa aktarımda `&beleglink=0` sütunu boş bırakır. DATEV'in linkleri çözebilmesi için önce belgeleri, sonra kayıt yığınını içe aktarın.
- **Belge dışa aktarımının sınırları:** Dışa aktarım, testlerde DATEV'in XSD'siyle doğrulanmaz (biçim, DATEV'in yayımladığı şemayı izler). ZIP başına en fazla 4.999 belge olabilir (gerekirse daha kısa bir dönem seçin). Defter verisi dosyaları (`accountsReceivableLedger`/`accountsPayableLedger`) ve dosyalama klasörleri yoktur. Belge eklenmeden elle girilen kayıtlar dahil değildir.
- Kapsam dışı: masraf merkezleri, Skonto (erken ödeme indirimi), ön ödemeler, DATEV Rechnungswesen'in özel durumları, DATEV XML arayüzünün XML defter biçimleri.
- **Bu dışa aktarıma güvenmeden önce lütfen mali müşavirinizle bir içe aktarma denemesi yapın.** Biçim, DATEV'in yayımladığı açıklamayı izler; dışa aktarım DATEV sertifikalı değildir.

<a id="2-stock-and-purchasing"></a>
## 2. Stok ve satın alma

*Stok ve satın alma* bölümünün sekmeleri: Stok · Hareketler · Depolar · Sayım · Siparişler · Değerleme · Ayarlar.

- **Stok kalemlerinin** stok kodu (SKU, alt hesap içinde benzersiz), adı, birimi, **EAN** numarası (doğrulanır: EAN-8/13, UPC-A, GTIN-14 kontrol hanesi), isteğe bağlı **varyantları** (bir kalem bir ana kaleme bağlı olabilir), Ürünler modülündeki bir **ürünle** ilişkisi, asgari stoku, yeniden sipariş miktarı ve tedarikçisi (bir CRM kişisi ve tedarikçideki ürün kodu) vardır. Geçmişi olan stok kalemleri yalnızca devre dışı bırakılabilir.
- **Depolar** (stokun tutulduğu yerler): Bunlardan biri varsayılan depodur (“Hauptlager”, yani ana depo). İçinde stok bulunan bir depo devre dışı bırakılamaz.
- **Hareketler:** stok girişi (birim maliyetiyle), stok çıkışı, depolar arası transfer, düzeltme (eksi de olabilir). Hareket kayıtlarına yalnızca ekleme yapılır; her hareketten sonraki hareketli ortalama maliyet de saklanır (böylece değerleme **istenen herhangi bir tarih itibarıyla** hesaplanabilir). *Eksi stoka izin ver* açık olmadıkça stoku eksiye düşüren hareketler reddedilir.
- **Otomatik stok çıkışı:** Fatura kalemleri, fatura **ödendiğinde** (varsayılan) veya **gönderildiğinde** stoktan düşülür ya da hiç düşülmez (*Ayarlar → Otomatik stok çıkışı*). Fatura kalemi; metnindeki stok koduyla (`[SKU-123]` biçiminde veya adın tamamı olarak), ilişkili ürünle ya da stok kaleminin adıyla eşleştirilir. Belirsiz eşleşmeler atlanır, asla tahmin yürütülmez. `POST /api/inventory/issue-from-invoice/:id` bunu elle çalıştırır; her fatura yalnızca bir kez stoktan düşülür. Ödenmiş **online mağaza siparişleri** her zaman stoktan düşülür (varyantın stok kodu fatura kaleminde yer alır); mağazanın varyantları ve stoku bu stok kalemleridir ([store.md](store.md#products-variants-and-stock)).
- **Asgari stok:** Stok asgari seviyeye veya altına düştüğünde, **her düşüşte bir kez** `stock.low` olayı oluşur (iş akışı tetikleyicisi, tedarikçinin CRM kişisiyle birlikte) ve *Stok ve satın alma* bölümüne erişimi olan kullanıcılara anlık bildirim gider. Asgari seviye yükseltilince veya stok tamamlanınca uyarı yeniden devreye girer.
- **Sayım (Inventur):** Sayım listesi kayıtlı miktarları gösterir (başlatıldığı anda dondurulur). Saydığınız miktarları girin; sayım tamamlanınca **farklar** düzeltme hareketi olarak kaydedilir.
- **Siparişler:** Taslak → Sipariş verildi (isteğe bağlı olarak tedarikçinin CRM kişisine e-postayla gönderilir) → Kısmen teslim alındı → Teslim alındı. Teslim alma, stok girişini siparişteki birim maliyetle kaydeder ve `purchase_order.received` olayını tetikler.
- **Değerleme:** hareketli ortalama maliyetle stok değeri; stok kalemi ve depo başına, bugün veya geçmişteki herhangi bir tarih itibarıyla (referans tarihi, alt hesabın saat diliminde gece yarısı sona erer); CSV olarak dışa aktarılabilir.

<a id="3-hr-basics"></a>
## 3. Personel: temel işlevler

*Personel* bölümünde insan kaynakları için şu sekmeler vardır: Çalışanlar · İzinler · Ekip takvimi · Yıllık izin hesapları · Çalışma süresi · Kontrol listeleri · Resmi tatiller · Ayarlar. Her çalışan için ayrıca **Benim alanım** bulunur.

- **Çalışanlar**, HyperLevel girişi olan veya hiç girişi olmayan kişiler olabilir. Sözleşme verileri: numara (P-001 …), ad, iletişim bilgileri, pozisyon, departman, yönetici (bir HyperLevel girişi), istihdam türü (tam zamanlı, yarı zamanlı, mini job, staj / mesleki eğitim, serbest çalışma), işe giriş ve işten ayrılış tarihi, deneme süresi, ihbar süresi, haftalık saat, **çalışma günleri** (örn. pazartesi–perşembe), yıllık izin günü, resmi tatiller için **eyalet**, dahili notlar (yalnızca insan kaynakları). İş akışlarının kişiye ulaşabilmesi için bir CRM kişisi ilişkilendirilebilir. Silme yalnızca işten ayrılmış kişilerde mümkündür ve yalnızca hassas verileri görebilenler silebilir. Bordro ve ücret belgelerinin (Lohnunterlagen) saklama sürelerine (6–10 yıl) uymak işverenin sorumluluğundadır.
- **Hassas alanlar** tek bir şifrelenmiş blokta saklanır (AES-256-GCM, anahtar yönetimi diğer gizli bilgilerdekiyle aynıdır) ve yukarıda anlatılan ikinci koruma katmanına tabidir. **Belgelerin** (sözleşme, resmi belgeler, bordrolar …; 8 MB, PDF/görsel/metin/Office) bir görünürlük ayarı vardır: *yalnızca insan kaynakları*, *Çalışan görebilir* veya *gizli*.
- **İzinler:** türleri **yıllık izin**, **hastalık bildirimi** ve **diğer** (örneğin “mazeret izni” gibi bir açıklamayla). İzin günleri; çalışanın çalışma günlerine, **eyaletin resmi tatillerine** ve yarım günlere (ilk ve/veya son gün) göre sayılır. Talep kontrol edilir: işe girişten önce veya işten ayrılıştan sonra olamaz, başka bir izinle çakışamaz (aynı günde iki yarım gün olabilir), yıllık izin için yeterli **bakiye** bulunmalıdır (takvim yılı başına, yıl sonunu aşan izinlerde de) ve çalışanlar geçmiş tarihler için yıllık izin talep edemez. **Hastalık bildirimleri** yalnızca kişinin işte olmadığını kaydeder, **nedenini asla** (sağlık verisi): Hiçbir neden saklanmaz, isteğe bağlı bir işaret doktor raporu bulunduğunu belirtir. *Ayarlar → Hastalık bildirimleri onay gerektirmez* açıksa otomatik onaylanırlar. Yıllık izin ve diğer izinler **talep → onay** yolunu izler; onayı insan kaynakları veya çalışanın yöneticisi verir. **Hiç kimse kendi talebini onaylayamaz** (ajans yöneticileri hariç, çünkü onların üstünde kimse yoktur). İnsan kaynakları bir izni doğrudan onaylanmış olarak girebilir veya bakiyeyi bilerek aşabilir (`force`).
- **Ekip takvimi:** İnsan kaynakları her türü ve her durumu görür. İş arkadaşları, onaylanmış izinleri “Yıllık izin” veya yalnızca “izinli” olarak (hastalık hiçbir zaman bu adla gösterilmez) ve kendi taleplerini görür.
- **İzin hesabı** (`server/services/hr-leave.ts`, saf fonksiyonlar, test edilmiş):
  - *Resmi tatiller:* Paskalya'ya bağlı tatiller (Kutsal Cuma, Paskalya Pazartesisi, İsa'nın Göğe Yükselişi, Pentekost Pazartesisi, Corpus Christi/Fronleichnam) ve eyaletlere (Bundesland) göre sabit tatiller; bunların arasında Üç Kral Günü (BW, BY, ST), Dünya Kadınlar Günü (BE, 2023'ten itibaren MV), Reformasyon Günü, Azizler Günü, Tövbe ve Dua Günü (SN), Dünya Çocuklar Günü (TH) ve Berlin'in bir defalık tatilleri de vardır. Bir eyaletin yalnızca bazı kesimlerinde geçerli yerel tatiller (örn. Bavyera'da Mariä Himmelfahrt, yani Meryem Ana'nın Göğe Kabulü, veya Augsburg Barış Bayramı) dahil **değildir**.
  - *İzin hakkı:* tam yıl için yıllık izin günlerinin tamamı; işe giriş veya işten ayrılış yılında **çalışılan her tam ay için 1/12**. En az yarım günlük kesirler yukarı yuvarlanır, daha küçükleri olduğu gibi kalır (§ 5 BUrlG, Alman Federal Yıllık İzin Kanunu).
  - *Bakiye:* izin hakkı + devreden izin + düzeltmeler − onaylanmış yıllık izin. Talep edilen yıllık izin *beklemededir* ve *kullanılabilir* günleri azaltır. **Devreden izin** her yıl için girilir (sistem bir önceki yıldan kullanılmadan kalan günleri önerir, üst sınır *En fazla devredilebilecek gün* ayarıdır). **Son kullanım tarihine** kadar (varsayılan 31 Mart, kapatılabilir) kullanılmayan devreden izin yanar; o tarihe kadar kullanılan yıllık izin önce devreden izinden düşülür.
- **Kontrol listeleri:** Standart **işe alıştırma** (onboarding) ve **işten çıkış** (offboarding) şablonları alt hesap başına bir kez oluşturulur (düzenleyin veya kendi şablonlarınızla değiştirin). Bir çalışan için kontrol listesi başlatıldığında son tarihler işe giriş tarihine (işe alıştırma) veya işten ayrılış tarihine (işten çıkış) göre belirlenir. Maddelerin sorumlusu insan kaynakları, çalışan, yönetici veya BT'dir; çalışanlar kendi maddelerini işaretler.
- **Çalışma süresi özeti:** çalışan başına bir dönemin hedef saatleri (haftalık saatler çalışma günlerine dağıtılır, resmi tatiller ve onaylı izinler düşülür), izin günleri ve bir zaman takibi modülü bağlıysa kaydedilen saatler ile aradaki fark. Saatler proje planlamadaki *Zaman takibi* bölümünden gelir ve HyperLevel girişine göre eşleştirilir: Zaman çizelgesinde reddedilmemiş, tamamlanmış kayıtlar alt hesabın saat diliminde gün gün sayılır. Bkz. [Hook'lar](#hooks-for-other-modules). Personel bölümünün kendisi zaman takibi yapmaz.

<a id="agents-workflows-and-api"></a>
## Ajanlar, iş akışları ve API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### MCP araçları (HyperLevel Agent, Claude, Codex)

| Araç | Bölüm | Ne yapar |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Bir dönemin muhasebe kayıtları, gelirleri, giderleri, sonucu, en büyük gider türleri, açık alacakları ve borçları |
| `ghl_euer_report` | accounting | Bir yıl veya dönem için EÜR |
| `ghl_vat_overview` | accounting | Bir ay, çeyrek veya yıl için KDV ön beyannamesinin kodları (Kz.) |
| `ghl_open_items` | accounting | Açık alacaklar veya borçlar |
| `ghl_receipt_status` | accounting | Gelen belgelerin sayıları ve en son belgeler ya da tek bir belge |
| `ghl_stock_levels` | inventory | Stok kalemi başına stok (arama, yalnızca azalanlar) |
| `ghl_low_stock` | inventory | Asgari seviyede veya altında olan stok kalemleri |
| `ghl_stock_movement` | inventory | Stok girişi, stok çıkışı veya düzeltme kaydeder (stoku değiştirir) |
| `ghl_create_absence_request` | personal | Bir çalışan için izin talebi oluşturur (ID veya e-posta ile); asla onaylamaz, kontrolleri asla atlamaz, hassas alanları asla görmez |

Araçlar normal rotalar üzerinden çalışır; bu yüzden aynı yetkiler, aynı alt hesap yalıtımı ve aynı işlem günlüğü geçerlidir. *Back office* araç grubunda yer alırlar.

<a id="workflow-triggers"></a>
### İş akışı tetikleyicileri

| Tetikleyici | Ne zaman tetiklenir | Olay verileri |
| --- | --- | --- |
| `stock.low` | stok asgari seviyeye veya altına düştüğünde (her düşüşte bir kez) | `contactId` (tedarikçi), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | bir sipariş tamamen teslim alındığında | sipariş ID'si ve numarası, tedarikçi |
| `receipt.received` | bir belge geldiğinde (yükleme, fotoğraf, e-posta) | `receiptId`, `source`, `file` |
| `receipt.booked` | bir belge muhasebeleştirildiğinde | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | bir izin talep edildiğinde veya kaydedildiğinde | `contactId` (ilişkili kişi veya e-postaya göre), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | onaylandığında (otomatik onaylanan hastalık bildirimleri dahil) | aynı |
| `absence.rejected` | reddedildiğinde | aynı |

İş akışlarının çalışabilmesi için bir kişi gerekir. Olayda kişi yoksa (örneğin CRM kişisi de e-posta eşleşmesi de olmayan bir çalışanda) iş akışı başlamaz. Anlık bildirimler onaylayanlara (talep), çalışana (karar) ve *Stok ve satın alma* kullanıcılarına (azalan stok) gider.

<a id="api-overview"></a>
### API'ye genel bakış

Tüm rotalar alt hesap rotalarıdır (`x-location-id` veya bir API anahtarı) ve `docs/api.md` dosyasında listelenir. Kısaca:

- `/api/accounting/…`: `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…`: `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…`: `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` (isteği yapanın kendi kaydı): `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…`: gelen belgeler için herkese açık adres (JSON, çağrı başına en fazla 24 MB ve 10 ek, anahtarla korunur)

<a id="mobile-api"></a>
### Mobil API

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) ve `GET /api/mobile/stock/low`, istekleri aynı bölüm yetkileri ve kontrollerle yukarıdaki rotalara aktarır (`docs/api.md` → Mobile-App altında belgelenmiştir). Cihaz token'ı `/api/hr` rotalarına hiçbir zaman ulaşmaz; hassas alanlar telefonda kapalı kalır.

<a id="hooks-for-other-modules"></a>
## Diğer modüller için hook'lar

- `app.services.stripeEvents: ((app, event) => void)[]`: Stripe modülü, kendisinin işlemediği olaylar için bunları çağırır. Muhasebe bunları banka hesabına aktarımlar (payout), ücretler ve iadeler için kullanır.
- `app.services.accounting`: Faturalar tarafı (ve testler) eksik kayıtların tamamlanmasını bununla tetikler. `app.services.accountingPending` / `accountingFlush`, testlerin ve kapanışın arka plandaki işleri beklemesini sağlar.
- **Zaman takibi (proje planlama) ↔ Personel:** Her iki yön de sade servis hook'udur; bu yüzden iki taraftan herhangi biri başka bir modülle değiştirilebilir:
  - Personel şunları **sunar:** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (onaylı izinler ve kişinin eyaletindeki resmi tatiller, `value` 1 veya 0,5) ve `app.services.absences.targetHours(locationId, userId, from, to)` → saat sayısı (giriş bir çalışana ait değilse `null`).
  - Personel şunu **kullanır:** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (senkron veya promise). Hiçbir modül bunu sağlamıyorsa çalışma süresi özeti yalnızca hedef saatleri ve izinleri gösterir (`tracking_connected: false`).
  - `modules/backoffice-time.ts` proje planlamayla bağı kurar: `pm_time_entries` tablosu varsa ve başka bir modül daha önce sağlayıcı kaydetmemişse bu tablodan `workingTimeProvider` sağlayıcısını kaydeder (salt okunur, yalnızca giriş başına toplamlar; hiçbir not, görev veya proje dışarı verilmez).
- `app.services.hrBalance(locationId, employeeId, year)`: yıllık izin bakiyesi. `app.services.hrHolidays(year, state)`: resmi tatiller.
- `app.services.privacyErase`: Muhasebe, stok ve personel buraya hook kaydeder. Bu hook'lar silinen kişinin **ilişkisini kaldırır**; saklanması gereken kayıtları silmez.

<a id="self-hosting-checklist"></a>
## Kendi sunucunuzda barındırma: kontrol listesi

Yeni paket veya yeni ortam değişkeni gerekmez. Her alt hesap için:

1. **Muhasebe → Ayarlar:** SKR03/SKR04 seçin; hesap eşlemesini, vergilendirme türünü (standart veya küçük işletme), Soll/Ist seçimini ve mali yıl başlangıcını kontrol edin. Mali müşaviriniz DATEV kullanıyorsa danışman ve müşteri numarasını girin. Norman ile ilişkilendirilmiş faturaların atlanıp atlanmayacağına karar verin.
2. **Gelen belgeler (isteğe bağlı):** Bir e-posta yönlendirme hizmetini *Ayarlar → Gelen belgeler* altında gösterilen URL'ye yönlendirin (`/hooks/<sub-account>/receipts?key=…`; `from`, `subject` ve `attachments: [{ filename, content_type, content (base64) }]` içeren JSON, e-posta başına en fazla 10 ek). Anahtarı gizli tutun, sızarsa yenileyin; izin verilen gönderenleri ekleyin.
3. **Yapay zekayla okuma (isteğe bağlı):** *Ayarlar → Yapay zeka* altında görüntü tanımalı modele sahip bir AI bağlantısı ekleyin (Anthropic veya OpenAI). Bu bağlantı olmadan belgeler elle girilir. Gerçek belgeler sunucunuzdan çıkıp bu sağlayıcıya gider; bunu gizlilik politikanızda belirtin.
4. **Stripe (isteğe bağlı):** Mevcut Stripe webhook'u yeterlidir. Mahsup hesabı kayıtları için `payout.paid` ve `charge.refunded` olaylarını da ilettiğinden emin olun.
5. **Yetkiler:** Muhasebe sorumlusuna `accounting`, depo çalışanlarına `inventory`, insan kaynaklarına `personal` yetkisini (açıkça) verin. Maaşları görmesi gereken az sayıda kişiyi ayrıca *Personel → Ayarlar* altında listeye ekleyin. İzin talep edebilmeleri için çalışanları girişleriyle ilişkilendirin.
6. **Yedekler:** Büyük defter, belge arşivi (`<data dir>/acc-docs`) ve personel belgeleri (`<data dir>/hr-docs`) yedeklenmesi gerekenler arasındadır. Platformun veritabanı yedeği tabloları kapsar, dosyaları kapsamaz.
7. **Resmi tatiller:** Varsayılan eyaleti her alt hesap için, farklıysa ayrıca çalışan bazında ayarlayın.

<a id="not-included"></a>
## Kapsam dışı

ELSTER iletimi, sertifikalı GoBD uyumluluğu, FinTS/EBICS (banka senkronizasyonu Enable Banking üzerinden PSD2 ile çalışır, salt okunurdur), bordro (Lohnabrechnung), zaman takibi, DATEV defter XML'i (Rechnungsdaten) ve maliyet muhasebesi, çoklu para birimiyle muhasebe kaydı (para birimi alanı vardır, değerler EUR cinsindendir), amortisman planları (duran varlıklar alım olarak kaydedilir) ve eyalet düzeyinin altındaki yerel tatiller.
