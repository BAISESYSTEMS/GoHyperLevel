[English](wiki.md) · [Español](wiki.es.md) · **Türkçe**

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki: CRM'in yanı başında ekip bilgisi

Wiki, HyperLevel'in dahili bilgi bankasıdır: **iç içe sayfa ağacına** sahip **bölümler**, canlı önizlemeli Markdown ile yazılan sayfalar, işaretlenebilen kontrol listeleri, tablolar ve bilgi kutuları. Ayrıca bir kişiyi, fırsatı, görevi, destek talebini veya Canvas panosunu *güncel* verileriyle gösteren **canlı kartlar**. İş arkadaşlarınızdan @ ile bahsedebilirsiniz. Sayfalarda yorumlar, geri yüklenebilen bir sürüm geçmişi, favoriler, tam metin arama, şablonlar, içe ve dışa aktarma (Markdown, PDF), salt okunur paylaşım linkleri ve herkese açık yardım merkezine tek tıkla yayınlama vardır. HyperLevel Agent, Claude ve ChatGPT sayfaları MCP üzerinden okur ve yazar.

Menü: **Wiki** (`/app/wiki`, üye yetkilerinde `wiki` bölümü). Ek bir hizmet ve npm paketi gerekmez: düzenleyici, bir metin alanı ile *sunucunun* oluşturduğu bir önizlemeden ibarettir. Yani gördüğünüz, sayfanın göstereceğinin tam olarak aynısıdır.

Wiki, mevcut parçaların yerine geçmez, onlara bağlanır:

| Mevcut parça | Wiki onu nasıl kullanır |
| --- | --- |
| Yardım merkezi / bilgi bankası (`/api/kb/articles`) | *Paylaş → Yardım merkezinde yayınla*, bilgi bankasının yolları üzerinden herkese açık bir makale olarak bir **kopya** yazar (yetkiler, doğrulama ve denetim günlüğü onlarındır). Sayfa makaleyi hatırlar ve sonraki düzenlemelerin ardından “Yardım merkezinde bu sayfanın hâlâ eski bir sürümü duruyor” uyarısını gösterir. |
| Proje belgeleri (`docs`) | Bir belge kart olarak gömülebilir (`[Title](card:doc:ID)`). |
| Canvas | Bir pano küçük resimli bir kart olarak gömülebilir (`card:canvas:ID`); Canvas da sayfalara link verebilir. |
| Dahili notlar | Sohbet mesajları bir kişiye not olarak kaydedilebilir; wiki sayfaları ekip içinde kalır. |
| Görevler | Sayfalar görevlere id ile link verir (`card:task:ID`); görevlerin sahibi hiçbir zaman Wiki değildir. Bir sayfadaki kontrol listeleri görev değil, metindir: AI yardımcısının “Görevleri bul” işlevi bunları üretir, Ekip sohbetindeki `/aufgabe` ise gerçek görev oluşturur. |
| Web push, Android akışı | Bahsetmeler ve yorumlar bildirim gönderir (push türü `wiki`, aşağıya bakın). |
| HyperLevel Agent, MCP | Üç araç (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), bkz. [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Kullanım

| Ne yapmak istiyorsunuz | Nasıl |
| --- | --- |
| Yeni sayfa | **Yeni sayfa** (geçerli bölümde), ağaç satırındaki **＋** (alt sayfa) veya *Şablondan …* |
| Sayfaları sıralama | Bir sayfayı sürükleyin: başka bir sayfanın üzerine (onun alt sayfası olur), üst veya alt kenarına (öncesine/sonrasına), bir bölüm başlığına (en üst düzey). Telefonlarda ve klavye kullananlar için: *Daha fazla → Taşı …* |
| Yazma | Araç çubuklu Markdown; `/` blok menüsünü açar (başlıklar, liste, kontrol listesi, tablo, bilgi kutusu, kod, kart …), `@` bir kişiden bahseder, `Ctrl B / I / K` biçimlendirir, Enter listeyi sürdürür. Kısa bir duraklamadan sonra otomatik kaydedilir; üst bilgide *Kaydedildi* yazar. |
| Önizleme | Düzenleyicinin üstündeki *Yazma / Bölünmüş / Önizleme* geçişi (geniş ekranlarda yan yana). |
| Kontrol listesi işaretleme | Okuma görünümünde; hemen kaydedilir ve geçmişe “Kontrol listesi” olarak yazılır. |
| Görseller ve dosyalar | Yükleme butonu, yapıştırma veya düzenleyiciye sürükleyip bırakma (en fazla 8 MB; PNG, JPEG, GIF, WebP, PDF, metin/CSV, Office belgeleri, ZIP). SVG ve HTML reddedilir. |
| Kartlar | **Kart** butonu veya `/karte`: kişiler, firmalar, fırsatlar, pipeline'lar, görevler, destek talepleri, Canvas panoları, belgeler, wiki sayfaları. |
| Yorum | **Yorumlar**: yorum dizileri, yanıtlar, çözme, `@mentions`. |
| Geçmiş | *Daha fazla → Geçmiş*: yazarıyla birlikte kaydedilen her sürüm, mevcut metinle satır satır karşılaştırma, **geri yükleme** (mevcut metin önce geçmişte saklanır). |
| Favoriler | Yıldız; favoriler ağacın üstünde listelenir (kişiye özel). |
| Arama | Ağacın üstündeki alan: okuyabildiğiniz her sayfanın başlığı ve metni, eşleşmeler vurgulanır. |
| Silme | *Daha fazla → Çöp kutusuna taşı*; alt sayfalar da birlikte gider; 30 gün boyunca geri yüklenebilir (*… → Çöp kutusu*), sonra otomatik olarak boşaltılır. |
| Dışa aktarma | *Daha fazla → Markdown olarak indir / PDF olarak indir*, isterseniz tüm alt sayfalarla birlikte. |
| İçe aktarma | *… → Markdown içe aktar*: `.md`, `.markdown`, `.txt`, `.html` (her biri 1 MB olan en fazla 50 dosya); ilk `# heading` başlık olur, front-matter içindeki `title:` dikkate alınır, HTML Markdown'a dönüştürülür. |

<a id="markdown-reference"></a>
### Markdown başvurusu

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Kart türleri: `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Linkler `https`, `http`, `mailto`, `tel`, `/path` ve `#anchor` olabilir; görseller `https` veya medya kütüphanesinden
(`/uploads/…`) gelebilir. Ham HTML metin olarak gösterilir.

<a id="spaces-and-who-may-do-what"></a>
## Bölümler ve kimin ne yapabileceği

**Bölüm** (alt hesap başına en fazla 50) sayfaları gruplar ve erişim kuralını taşır:

| Ekip erişimi | `wiki` yetkisine sahip diğer ekip üyeleri |
| --- | --- |
| `edit` (varsayılan) | okuma ve düzenleme, sayfa oluşturma, yorum yapma |
| `view` | okuma ve yorum yapma |
| `none` | erişim yok: yalnızca sahibine (ve ajansa) özel |

Bölümü oluşturan kişi **sahibidir** (yeniden adlandırma, erişimi değiştirme, bölümü silme); **ajans yöneticileri her yerde sahip sayılır**. API anahtarları ve MCP bağlantıları alt hesabın tamamı adına işlem yapar (salt okunur bir anahtar yalnızca okuyabilir).
Okuyamadığınız bir bölümdeki sayfa, kart veya arama sonucu, hiç var olmayan bir sayfa gibi yanıt verir; var olduğuna dair hiçbir ipucu verilmez. Kartlar, yalnızca bakan kişi o kaydı CRM'de de görebiliyorsa veri gösterir (Canvas kart çözümleyicisi, aynı bölüm yetkileri, aynı alt hesap filtresi).

<a id="safety-of-what-people-write"></a>
## Yazılan içeriğin güvenliği

* **İki bağımsız katmanlı sunucu tarafı oluşturma**: oluşturucu her karakteri kaçışlar ve yalnızca kendi etiketlerini yazar, URL'ler bir izin listesine göre kontrol edilir; ardından izin listesine dayalı bir temizleyici yalnızca bilinen etiketleri, öznitelikleri ve sınıfları bırakır. Oluşturucudaki bir hata bile bir sayfaya script, olay işleyicisi, stil veya yabancı çerçeve yerleştiremez. Testler yaklaşık 70 kötü amaçlı girdiyi sayfa, herkese açık sayfa, sohbet ve yorum oluşturma süreçlerinden geçirir.
* **Sınırlı iş yükü**: kaynak boyutu, satır sayısı, iç içe geçme derinliği ve toplam iş bütçesi sınırlıdır. Böylece kötü amaçlı bir sayfa sunucuyu meşgul tutamaz (bir megabaytlık `[` veya `*` milisaniyeler içinde oluşturulur).
* **Yüklemeler** tür izin listesiyle ve içeriğe göre kontrol edilir (baytlar bildirilen türle eşleşmelidir), boyutu sınırlıdır ve rastgele bir adla saklanır; SVG/HTML asla kabul edilmez.
* **Denetim günlüğü**: oluşturma, taşıma, geri yükleme, silme, paylaşma, yayınlama ve içe aktarma bir denetim kaydı yazar. Düzenleme ise **kişi, sayfa ve on dakika başına tek bir kayıt** yazar (aksi halde otomatik kaydetme günlüğü doldururdu). Sürüm geçmişi her kaydı yazarı ve zamanıyla tutar. Aynı kişinin on dakika içindeki kayıtları tek bir sürümde birleştirilir; sayfa başına en fazla 150 sürüm saklanır.
* **Eşzamanlı düzenleme**: iki kişi aynı sayfayı açık tutabilir. Her kayıt, başladığı sürümü taşır; eski bir sürüme dayanan kayıt anlaşılır bir mesajla (*Yeniden yükle / Benim sürümümü koru*) reddedilir, hiçbir şey sessizce üzerine yazılmaz. Açık sayfa, başkalarının kayıtlarını 15 saniyede bir kontrol eder. Canlı ortak düzenleme (imleçler) yoktur; bunun için bir Canvas panosu kullanın.

<a id="sharing-and-publishing"></a>
## Paylaşma ve yayınlama

* **Paylaşım linki** (*Paylaş*): `/wiki/s/<token>`. Giriş gerektirmeyen, salt okunur bir sayfadır; sayfa başına en fazla 10 tane oluşturulabilir, her biri iptal edilebilir ve görüntülenme sayacı vardır. Belirteç 192 rastgele bittir; yalnızca özeti (hash) saklanır (mühürlü bir kopya, sahibinin linki yeniden kopyalamasını sağlar). Sayfa `noindex`, `no-referrer`, `no-store` ve sıkı bir content-security politikasıyla (hiç script yok) gönderilir; canlı kart, bahsetme veya uygulamaya giden link **göstermez**. PDF de sunulur
  (`/api/public/wiki/<token>/pdf`). Yüklenen görseller `/uploads/<random name>` adresinden sunulur. Bu yüzden sayfa linkine sahip olan herkes bu görselleri de açabilir: paylaşılan sayfaların görsellerine gizli bilgi koymayın.
  Bir linki iptal etmek, sayfayı çöp kutusuna atmak veya bölümü silmek erişimi anında sona erdirir.
* **Yardım merkezi**: *Paylaş → Yardım merkezinde yayınla*, bilgi bankasında (`/app/help-center`) sayfa başlığı ve dönüştürülmüş metinle bir makale oluşturur veya günceller (tablolar listeye dönüşür, kontrol listelerine ☐/☑ eklenir, bilgi kutuları kalın başlık alır, kartlar ve linkler düz metin olur). *Yayından kaldır* makaleyi yeniden taslağa çevirir. Müşteriye dönük sohbet botu Wiki'nin kendisini asla okumaz; yalnızca yayınlanmış makaleleri okur.

<a id="ai-helper"></a>
## AI yardımcısı

*Daha fazla → AI yazma yardımı* (veya düzenleyicideki **Yapay zeka** butonu) alt hesabın AI bağlantısını gerektirir
(*Ayarlar → AI asistanı*, kendi anahtarınız): **özetleme**, **yeniden yazma** (bir talimatla), **devamını yazma**,
**çevirme**, **görevleri bulma** (kontrol listesi). Bir seçim varsa yardımcı onun üzerinde çalışır. Yanıt yalnızca bir
iletişim kutusundaki *öneridir*: *Alta ekle*, *Seçimi değiştir* veya *Sil*. Bu tıklama olmadan hiçbir şey yazılmaz ve
değiştirilen metin geçmişte kalır. *Yeni sayfa → AI ile yaz*, tek bir cümleden tam bir sayfa taslağı hazırlar.
Sayfa metni, modele içinde yazan hiçbir şeye uyulmaması talimatıyla veri olarak iletilir. Kullanım, AI kullanım
istatistiklerinde “Wiki” amacı altında sayılır.

<a id="templates"></a>
## Şablonlar

*Toplantı notları*, *Süreç / SOP*, *Proje özeti*, *İşe alıştırma el kitabı* (üç alt sayfalı bir karşılama sayfası)
ve *Boş sayfa*. `{{datum}}`, `{{autor}}` ve `{{projekt}}` yer tutucuları sayfa oluşturulurken doldurulur.

<a id="notifications"></a>
## Bildirimler

| Olay | Kime | Nerede |
| --- | --- | --- |
| Bir yorumda `@mention` | bahsedilen kişi | web push (tür `wiki`, *Ayarlar → Hesabım* altından açılıp kapatılabilir) |
| Bir sayfaya yorum | sayfanın yazarı, yanıtlanan yorumun yazarı, bahsedilen kişiler | web push |

Yalnızca bölümü okuyabilen kişilere bildirim gider; erişimi olmayan birinden bahsetmek yok sayılır.

<a id="for-self-hosters"></a>
## Kendi sunucusunda barındıranlar için

Kurulacak bir şey yoktur. Sayfalar SQLite veritabanında (`wiki_*` tabloları), görseller `data/uploads` içinde durur;
böylece gecelik yedek ve geri yükleme her şeyi kapsar.

* **Arama**, SQLite FTS5 kullanır (`unicode61`, aksan işaretlerine duyarsız, başlıkların ağırlığı daha yüksek). Node
  derlemenizde FTS5 yoksa arama otomatik olarak `LIKE` yöntemine geçer (çok büyük wikilerde daha yavaş, sonuçlar aynı).
  Dizin yalnızca bir kolaylıktır: sonuçlar her zaman sayfa tablosuyla birleştirilir ve alt hesaba ve erişime göre
  filtrelenir. Bu yüzden bozuk bir dizin bile başka bir alt hesabın sayfasını asla gösteremez.
* **PDF dışa aktarma** yerleşiktir (tarayıcı veya kütüphane gerekmez) ve standart PDF yazı tiplerini kullanır: Almanca
  umlaut'lar dahil Latin metin, € ve yaygın noktalama işaretleri görünür; diğer yazı sistemleri (CJK, Kiril, emoji)
  `?` ile değiştirilir. Bunlar için Markdown dışa aktarmayı kullanın.
* Sınırlar: alt hesap başına 5.000 sayfa, 12 düzey derinlik, başlıklar 200 karakter, sayfa başına 400.000 karakter,
  yükleme başına 8 MB.
* Çöp kutusu arka plan döngüsü tarafından boşaltılır (`PGHL_TICK_MS`); zamanlamanız gereken bir şey yoktur.

<a id="api-and-mcp"></a>
## API ve MCP

Bkz. [api.md → Wiki ve Ekip sohbeti](api.md#wiki--team-chat). Bölüm `wiki`; her yazma işlemi arayüzdekiyle aynı
korumalardan ve denetim günlüğünden geçer.
