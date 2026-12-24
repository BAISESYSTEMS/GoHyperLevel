[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · **Türkçe** · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas: çizim, planlama ve tasarım için sonsuz panolar

Canvas, HyperLevel'in beyaz tahtası ve tasarım yüzeyidir. Her alt hesapta sonsuz bir panodur. İnsanlar **ve AI ajanları**
burada birlikte çizer: zihin haritaları, akış şemaları, müşteri yolculukları, taslak ekranlar (wireframe), sosyal medya
gönderisi düzenleri. Yanlarında **CRM'den canlı kartlar** durur (kişiler, fırsatlar, destek talepleri, raporlar, hatta
pipeline'ların tamamı). Excalidraw veya Miro gibi düşünün, ama HyperLevel'in geri kalanına bağlı: yapışkan not göreve
dönüşür, iş akışı diyagram olur, çerçeve huni sayfası olur. Claude, ChatGPT veya HyperLevel Agent, siz izlerken aynı
panoya çizim yapabilir.

Menü: **Canvas** (`/app/canvas`, üye yetkilerinde `canvas` bölümü). Ek bir hizmet ya da npm paketi gerekmez:
düzenleyici React + SVG ile yazılmıştır, sahne düz JSON'dur, dışa aktarımları HyperLevel'in kendisi oluşturur.

<a id="using-the-editor"></a>
## Düzenleyiciyi kullanma

| Ne yapmak istiyorsunuz | Nasıl |
| --- | --- |
| Gezinme | Fare tekerleği / iki parmak kaydırır, `Ctrl` + tekerlek veya parmakla kıstırma yakınlaştırır, `Space` + sürükleme (veya el aracı) panoyu tutup taşır, mini harita ile atlarsınız, `⇧1` her şeyi, `⇧2` seçimi ekrana sığdırır |
| Çizim | Dikdörtgen `R`, elips `O`, eşkenar dörtgen `D`, çizgi `L`, ok `A`, kalem `P` (yumuşatılmış, basınca duyarlı), metin `T` (veya çift tıklama), yapışkan not `S`, çerçeve `F`, silgi `X` |
| Oklar | Bir oku bir şeklin üzerinde başlatın veya bitirin, ok o şekle **yapışır**: şekil taşındığında onu izler. Düz, dirsekli veya eğri olabilir; uçları ve etiketi vardır (çift tıklayın) |
| Çerçeveler / çizim alanları | Hazır boyutlar: Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. İçine bırakılan öğeler çerçeveye ait olur ve onunla birlikte taşınır |
| Ekleme | Görseller (yükleme, sürükle bırak, `Ctrl V` ile yapıştırma, medya kütüphanesi, **Yapay zeka stüdyosu**), uygulamanın simge setinden simgeler, tablolar (Excel'den yapıştırma), grafikler (çubuk, çizgi, alan, pasta, halka), şablonlar, Mermaid metni, **CRM'den canlı kartlar** |
| Stil | Renkler, dolgu, kenar çizgisi, saydamlık, köşeler, yazı tipi, boyut ve **El çizimi**: aynı şekiller elle karalanmış bir görünümle |
| Seçme | Tıklama, `⇧` ile tıklama, dikdörtgen seçim, kement (`Q` veya `Ctrl` + sürükleme), `Ctrl A`; gruplar tek öğe gibi seçilir |
| Düzenleme | Akıllı kılavuz çizgileri ve ızgaraya yapışma, hizalama ve dağıtma, katman sırası (`[` `]`), gruplama `Ctrl G`, kilitleme `Ctrl L`, gizleme, katmanlar paneli |
| Değiştirme | Geri al / yinele `Ctrl Z` / `Ctrl ⇧ Z`, kopyala / yapıştır (panolar arasında da), çoğaltma `Ctrl D` veya `Alt` + sürükleme, ok tuşlarıyla küçük adımlarla kaydırma |
| Yorum | `C` bir öğeye veya bir noktaya yorum iğneler; `@Name` bir iş arkadaşından bahseder (anlık bildirim + uygulama bildirimi); yorum dizileri çözüldü olarak işaretlenir |
| Yardım | `?` tüm klavye kısayollarını listeler. Koyu ve açık mod uygulamaya uyar; düzenleyici dokunma ve kalemle çalışır (telefonlar, tabletler, Android uygulaması) |

<a id="templates"></a>
### Şablonlar

Zihin haritası, akış şeması, müşteri yolculuğu, huni planı, satış süreci, organizasyon şeması, SWOT, kanban,
wireframe seti ve sosyal medya gönderisi düzenleri. Pano oluştururken, araç çubuğundan ve API / MCP'de `template`
olarak kullanabilirsiniz. Bunlar sıradan öğelerdir: kendi çizdikleriniz gibi düzenleyin.

<a id="boards-access-and-sharing"></a>
### Panolar, erişim ve paylaşım

* Her pano tek bir alt hesaba aittir. Panoyu oluşturan kişi **sahibidir**; ajans yöneticileri her yerde sahip sayılır.
* **Ekip erişimi**, o alt hesapta `canvas` yetkisi olan diğer herkesin ne yapabileceğini belirler:
  `edit` (düzenleme), `view` (bakma ve yorum yapma) veya `none` (özel). Sahibi, tek tek kişilere farklı bir rol
  verebilir (*Paylaş → Ekip*).
* **Herkese açık link** (*Paylaş → Herkese açık link*): yakınlaştırma ve kaydırma destekleyen, salt okunur bir sayfadır.
  Giriş gerektirmez ve kendini yeniler. CRM kartları orada canlı veri göstermez. Pano başına en fazla 10 link
  oluşturabilirsiniz; her biri iptal edilebilir ve görüntülenme sayacı vardır.
* **API anahtarları ve MCP bağlantıları** (diğer tüm API'lerde olduğu gibi) alt hesabın tamamı adına işlem yapar.
  Salt okunur bir anahtar çizim yapamaz.
* **Sürümler:** pano, düzenlendiği sürece 30 dakikada bir kendini kaydeder (son 30 kayıt saklanır). Adlandırılmış
  sürümler kaydedebilir ve birini geri yükleyebilirsiniz. Önce mevcut durum kaydedilir, hiçbir şey kaybolmaz.

<a id="crm-on-the-board"></a>
## Panoda CRM

* **Canlı kartlar:** `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (kayıtlı bir rapor, grafik veya sayı olarak) ve `pipeline` (aşamaları ve fırsatlarıyla tüm pano). Kartlar
  kaydın **güncel** halini gösterir, dakikada bir yenilenir ve çift tıklamayla kaydı açar. Her kart, bakan kişinin
  kendi yetkileriyle okunur: `helpdesk` bölümüne erişimi olmayan bir üye destek talebi yerine bir hata kartı görür,
  başka alt hesapların kayıtları hiç görünmez. Herkese açık linkler ve paylaşılan sayfaların dışa aktarımları hiçbir
  zaman canlı veri içermez.
* **Canvas'a ekle:** kişi, firma, destek talebi, pipeline ve iş akışı sayfalarında bir *Canvas'a ekle* butonu vardır.
  Bu buton kaydı canlı kart olarak (iş akışını ise diyagram olarak) mevcut veya yeni bir panoya koyar ve panoyu hemen açar.
* **Yapışkan not → görev veya fırsat:** notları (veya metin içeren herhangi bir şekli) seçin → *Görev olarak* /
  *Fırsat olarak*. İlk satır başlık olur, “5.000 €” gibi bir tutar ise fırsatın değeri olur. Notun yerini yeni kaydın
  canlı kartı alır. Her yazma işlemi olağan yoldan geçer (aynı yetkiler, doğrulama, denetim günlüğü).
* **İş akışı → diyagram:** *⋯ → Diyagram olarak iş akışı*, bir otomasyonun tetikleyicisini, adımlarını ve dallarını
  akış şeması olarak çizer; çerçeve iş akışına geri link verir.
* **Akış şeması → iş akışı taslağı:** *⋯ → Akış şeması → iş akışı taslağı*, bir akış şemasını **taslak** bir iş akışına
  dönüştürür (başlangıç → tetikleyici, şekiller → e-posta, SMS, bekleme, etiket, görev gibi adımlar, eşkenar
  dörtgenler → eğer/değilse). Siz inceleyip açana kadar hiçbir şey çalışmaz.
* **Çerçeveler → huni sayfaları:** *⋯ → Çerçeveler → huni sayfaları* (veya özellik panelinde *Huni sayfaları olarak*)
  soldan sağa her çerçeve için bir sayfa oluşturur: büyük veya kalın metin başlık, diğer metinler paragraf, metin
  içeren renkli şekiller buton olur, görseller görsel olarak kalır.

<a id="output"></a>
## Çıktı

*Dışa aktar*, panonun tamamını, seçimi veya tek bir çerçeveyi **PNG** (1–4×, isteğe bağlı olarak şeffaf veya
koyu), **SVG** (metin metin olarak kalır) veya **PDF** (vektör; isterseniz her çerçeve ayrı sayfada) olarak oluşturur.
Oradan devam edebilirsiniz:

* *Medya kütüphanesine ekle / kullan …*, görseli medya kütüphanesine kaydeder ve **sosyal medya gönderisi taslağı**
  (Social Planner), **e-posta kampanyası taslağı**, **huni sayfası** görseli veya yalnızca link olarak sunar.
* Aynı dışa aktarımlar ajanlara da açıktır (`ghl_canvas_export`) ve link olarak da alınabilir
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## Yapay zeka

* **Yapay zekaya çizdir** (panoda `K` veya pano listesinde): bir akış şemasını, zihin haritasını, organizasyon
  şemasını, diyagramı veya wireframe'i tek cümleyle anlatın. Sonuç, boş bir yere yerleştirilen, normal ve
  düzenlenebilir bir çizimdir (düğümler, bağlı oklar, çerçeve olarak gruplar). Bir seçim varsa oradaki metin bağlam
  olarak kullanılır.
* **Seçimi açıkla:** seçimin kısa bir özetini yanına not olarak yazar.
* **Görevlere dönüştür:** seçimden görevler çıkarır ve bunları canlı görev kartları olarak dizer.
* **Düzeni toparla:** bağlı şekilleri hiçbir yapay zeka çağrısı yapmadan düzenler (ağaç, akış veya ızgara).

Bu özellikler alt hesabın AI bağlantısını kullanır (*Ayarlar → Yapay zeka*, amaç “Canvas”) ve aylık AI limitinden
düşülür. Bağlantı yoksa butonlar anlaşılır bir hata verir; diğer her şey çalışır.

<a id="agents-and-mcp"></a>
## Ajanlar ve MCP

Her pano bir API'dir; bu yüzden ajanlar, insanların gördüğü nesnelerin ta kendisi üzerinde çalışır. Yapılan
değişiklikler, izleyen herkeste **canlı** olarak ve **etiketli bir ajan imleciyle** görünür (anahtarın adı veya
“AI ajanı (… adına)”). Üst bilgideki bir kişiye (veya ajana) tıklarsanız onu **takip edersiniz**: siz kaydırana,
yakınlaştırana veya ✕ simgesine basana kadar görünümünüz onun imlecini ortada tutar. *Ekip burada → Başkalarının fare
imlecini göster: Kapalı* seçeneği diğerlerinin imleçlerini gizler ve sizinkini göndermeyi durdurur
([Canlı ortak çalışma](collaboration.md)).

| Araç | Ne yapar |
| --- | --- |
| `ghl_canvas_list` | Bir alt hesabın panoları; öğe sayısı, son değişiklik ve o anda kimlerin izlediği ile birlikte |
| `ghl_canvas_create` | Yeni pano: boş, şablondan, Mermaid'den veya öğelerle |
| `ghl_canvas_get` | JSON olarak öğeler, **metin özeti** (çerçeveler, içerikleri, nereden → nereye giden oklar) ve/veya SVG görseli |
| `ghl_canvas_add_elements` | Tek seferde birçok öğe; oklar `from`/`to` ile bağlanır; `ref` adlandırır, `at` bir şeyin yanına yerleştirir, `in` bir çerçevenin içine koyar, `layout` dizer |
| `ghl_canvas_update_elements` | Alanları değiştirir; `base_version` çakışmaları bildirir, `strict` eski veriye dayanan yazmaları reddeder |
| `ghl_canvas_delete_elements` | Siler (çerçeveler içindekileri de beraberinde götürür) |
| `ghl_canvas_layout` | Otomatik düzen: ağaç, akış, zihin haritası, dairesel, ızgara; mevcut öğeler veya yeni bir grafik için |
| `ghl_canvas_from_mermaid` | Mermaid akış şeması, zihin haritası veya sıralama diyagramını düzenlenebilir öğelere çevirir |
| `ghl_canvas_export` | PNG / SVG / PDF dosyasını medya kütüphanesine kaydeder ve URL döndürür |
| `ghl_canvas_comment` | Bir öğeye veya noktaya yorum yapar; `@Name` bildirim gönderir |

**HyperLevel Agent** (Ctrl/⌘ + J) bu araçları kendiliğinden sunar (“Canvas” grubu); bir pano açıkken hangisi
olduğunu bilir. Şunları deneyin: *“Online kursumuzun müşteri yolculuğunu bu panoya çiz”*, *“Buradaki her not için
bir görev oluştur”*, *“‘Mobil’ çerçevesini PNG olarak dışa aktar ve bundan bir sosyal medya gönderisi taslağı hazırla”*.
Claude, ChatGPT ve Codex aynı araçları `/mcp` üzerinden kullanır. Araç sonuçları panoya giden bir `link` içerir
(`/app/canvas/<id>?focus=<ids>` panoyu az önce çizilenlere yakınlaştırılmış olarak açar).

<a id="the-scene-model"></a>
## Sahne modeli

Pano, kalıcı id'lere sahip öğelerden oluşan düz bir listedir. Koordinatlar pano birimidir (%100'de 1 birim = 1 px),
`x`/`y` sol üst köşedir, `y` aşağı doğru artar. Saf JSON: API bunu saklar, ajanlar bunu okur.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Türler: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (kalem), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Ortak alanlar: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, metin (`text fontSize font bold italic align valign
color`), yapı (`groupIds frameId locked hidden name link meta`). Türe özgü alanlar: `points`, `start`/`end`
(bağlantılar), `route`, `startHead`/`endHead` (çizgiler), `preset` (çerçeveler), `src` (görseller: yalnızca medya
kütüphanesi dosyaları), `icon`, `cells`/`header` (tablolar), `chart`, `card {kind,id}`. Her alan yazılırken
doğrulanır ve sınırlar içine çekilir; bilinmeyen alanlar atılır, `null` isteğe bağlı bir alanı kaldırır.
`version` ve `seed` değerlerini sunucu atar.

Sınırlar: pano başına 5.000 öğe, istek başına 1.000 işlem, 10.000 karakter metin, çizim darbesi başına 4.000 nokta,
400 tablo hücresi, 200 grafik değeri, görsel başına 8 MB.

## API

Tüm yollar `canvas` bölümüne aittir; `X-Location-Id` (veya `?locationId=`) diğer her yerde olduğu gibi alt hesabı
seçer. Erişim ayrıntıları: sahip > düzenleme > görüntüleme, yukarıya bakın.

| Yöntem | Yol | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Panoları listeler (+ okunmamış @bahsetmeler) / oluşturur (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Şablon listesi · benden bahseden açık yorumlar · medya kütüphanesindeki görseller |
| GET / PATCH / DELETE | `/api/canvas/:id` | Okur (`?outline=1&svg=1`) / yeniden adlandırır, ayarlar, `team_access` / siler |
| POST | `/api/canvas/:id/duplicate` | Panoyu kopyalar |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}`: öğe sürümleri, alan bazında birleştirme, işlem başına sonuç (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Ajanlara uygun oluşturma: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Yeniden bağlandıktan sonra kaçırılanları alma |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (bir kişinin akışı, oturumu veya panoya erişimi sona erdiğinde biter: çıkış yapıldı, iptal edildi, süresi doldu; bir anahtarın veya MCP bağlantısının akışı, anahtar silindiğinde veya bağlantı kesildiğinde biter). Pano doluysa (200 izleyici): akış yerine 503 |
| POST | `/api/canvas/:id/presence` | İmleç/seçim (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Şablon / Mermaid metni ekler / otomatik düzen uygular |
| POST | `/api/canvas/:id/cards` | Canlı kartları (`refs: [{kind,id}]`) çağıranın yetkileriyle çözümler |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Görüntüyü oluşturur (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Aynısı, medya kütüphanesine kaydedilir (`src`, `url`, `id` döndürür) |
| POST | `/api/canvas/:id/media` | Görsel yükler (`data:` URL, PNG/JPEG/GIF/WebP, ≤ 8 MB, içerik kontrol edilir) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Panoyu kimlerin görebildiği / bir kişinin rolünü belirleme (sahip) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Herkese açık linkler (sahip) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Sürümler |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | `element_id`, `x`/`y`, `parent_id`, `mentions` alanlı yorumlar |
| POST | `/api/canvas/:id/convert` | Notlar → görevler/fırsatlar (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | İş akışı → diyagram, akış şeması → taslak iş akışı, çerçeveler → huni sayfaları |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Herkese açık salt okunur sayfa ve JSON'u (giriş gerekmez) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Android uygulaması için: görünür tüm alt hesapların panoları, SVG olarak |

**Eşzamanlılık:** her öğenin bir `version` değeri vardır. Değişiklikler alan bazında birleştirilir (her alanda son
yazan kazanır). `baseVersion`, kaybedilen bir yarışı birleştirilmiş öğeyi içeren bir `conflict` sonucuna çevirir;
`strict: true` ise sunucunun eski veriye dayanan yazmaları reddetmesini sağlar. Silinen öğeler bir silinme izi
bırakır; böylece geç gelen bir güncelleme onları diriltmez, bunu yalnızca bir `add` (geri alma) yapar.

<a id="security"></a>
## Güvenlik

* Metin **hiçbir zaman** işaretleme (markup) olarak yazılmaz: SVG ve PDF yalnızca kaçışlanmış değerlerden üretilir;
  linkler `http(s)://` ve `/app/…` ile sınırlıdır; görseller yalnızca medya kütüphanesinden gelir
  (`/uploads/<file>`), SVG uç noktaları sıkı bir `Content-Security-Policy` gönderir.
* Her yol alt hesaba göre filtreler; başka alt hesapların panoları, yorumları, linkleri ve sürümleri görünmez
  (kiracı yalıtımı testlerinin bir parçasıdır). Canlı kartlar çağıranın bölüm yetkilerini kullanır.
* Herkese açık linkler tahmin edilemeyen belirteçlerdir (yalnızca SHA-256 özeti saklanır), iptal edilebilir, salt
  okunurdur ve canlı CRM verilerini gizler; sayfa üçüncü taraf kaynağı yüklemez ve sıkı bir
  `Content-Security-Policy` taşır.
* Ajanlar, anahtarın veya kullanıcının alt hesabı ve yetkileriyle sınırlıdır; değişiklikler denetim günlüğünde
  görünür (`canvas.edit`, düzenleme sırasında kişi ve pano başına 10 dakikada en fazla bir satır).

<a id="phones-tablets-and-the-android-app"></a>
## Telefonlar, tabletler ve Android uygulaması

Düzenleyici dokunma ve kalem için tasarlanmıştır: tek parmak çizer (bir araç seçiliyken) veya kaydırır (seçme
aracıyla), iki parmak kaydırır ve yakınlaştırır, uzun basma bağlam menüsünü açar, paneller alttan açılan sayfalara,
araç çubuğu ise kaydırılabilir bir şeride dönüşür. Android uygulamasında, web uygulamasının geri kalanı gibi
uygulamanın WebView'ında çalışır (`/app/canvas` orada açılır). Yerel listeler ve önizlemeler için uygulama API'si,
cihaz belirtecini ve kullanıcının yetkilerini kullanarak `GET /api/mobile/canvases` (görünür alt hesapların tüm
panoları; `access`, `web_url`, `svg_url` ile) ve `GET /api/mobile/canvases/:id/svg` (panonun oluşturulmuş bir
resmi, `?theme=dark`, `?max=<px>`) yollarını sunar.
