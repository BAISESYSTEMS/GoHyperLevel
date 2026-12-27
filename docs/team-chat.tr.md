[English](team-chat.md) · [Español](team-chat.es.md) · [Français](team-chat.fr.md) · [Português](team-chat.pt.md) · [Italiano](team-chat.it.md) · **Türkçe** · [Bahasa Indonesia](team-chat.id.md) · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Ekip sohbeti: ekibinizle HyperLevel içinde konuşun

Ekip sohbeti, bir alt hesabın (isterseniz tüm ajansın) dahili mesajlaşma aracıdır: **kanallar**
(herkese açık veya özel), **doğrudan mesajlar ve küçük gruplar**, **ileti dizileri**, emoji tepkileri, @bahsetmeler, dosyalar,
sabitlenen mesajlar, arama, “yazıyor” göstergesi ve çevrimiçi durumu. CRM'e bağlıdır: bir kişinin veya
destek talebinin linkini yapıştırmak **canlı bir kart** gösterir, `/aufgabe` görev oluşturur, `/kontakt` kişi paylaşır, `/agent` kanalda HyperLevel
Agent'a soru sorar. Bildirimler uygulama içi sayaç, **web push** ve **Android uygulaması** üzerinden gelir.

Menü: okunmamış rozetiyle **Ekip sohbeti** (`/app/team-chat`, üye yetkilerinde `teamchat` bölümü). Ek
hizmet yok, npm paketi yok, kurulacak bir şey yok: gerçek zamanlı kısım, açık sekme başına bir Server-Sent Events akışıdır
(*sunucunun size bildirdikleri için SSE, sizin yaptığınız her şey için sıradan POST istekleri*).

Müşteri konuşmalarının yerini almaz (**Konuşmalar**, müşteriler için gelen kutusudur) ve
diğer parçaları tekrarlamaz:

| Mevcut parça | Sohbet onu nasıl kullanır |
| --- | --- |
| Görevler | `/aufgabe` görev yolunu sizin adınıza çağırır (aynı yetkiler, aynı işlem günlüğü). Sohbet kartları görevi canlı gösterir. |
| Kişiler, firmalar, destek talepleri, Canvas, Wiki | Mesajlardaki kartlar (yapıştırılan `/app/contacts/…`, `/app/tickets/…` vb. linkleri veya paylaş butonu). Bir mesaj, bir kişiye **dahili not** olarak kaydedilebilir (*… → Bir kişiye not olarak kaydet*). |
| Slack köprüsü | Bir kanalın, *Ayarlar → Diğer kanallar → Slack* altında kurulan Slack kanalına isteğe bağlı **tek yönlü kopyası** (aşağıya bakın). |
| Web push, Android akışı | Push türü `chat`, akış olay türü `chat`; bkz. bildirimler. |
| HyperLevel Agent | `/agent` ajanı *sizin* yetkilerinizle çalıştırır; değiştirmek istediği her şey *sizin* tıklamanızı bekler. |

<a id="using-it"></a>
## Kullanım

| İşlem | Nasıl |
| --- | --- |
| Gönderme | Enter gönderir, Shift + Enter yeni satır açar. Mesajda sade Markdown kullanılır: `**bold**`, `*italic*`, `` `code` ``, kod blokları, listeler, alıntılar, linkler. |
| Bahsetme | `@` ve bir ad (veya seçici); `@alle` (ayrıca `@channel`, `@here`) kanaldaki herkese seslenir. |
| İleti dizisinde yanıtlama | Mesajın üzerine gelin → ↳. Yanıtlar bir arada kalır, kanalda “3 yanıt” görünür. İleti dizileri tek seviyelidir. |
| Tepki verme | Üzerine gelin → 😀＋ veya mevcut bir tepkiye tıklayın. Kişi ve emoji başına bir tepki. |
| Sabitleme | *… → Sabitle* (kanal başına en fazla 100); üst bilgideki sabitleme butonu onları listeler. |
| Düzenleme / silme | *…* → *Düzenle* (kendi mesajlarınız) / *Sil* (kendi mesajlarınız; başkalarınınkini kanal sahipleri ve herkese açık kanallarda ajans yöneticileri). Silinen mesajdan “Bu mesaj silindi.” satırı kalır; metni, dosyaları ve tepkileri gider. |
| Dosyalar | Ataş simgesi, yapıştırma veya sürükleyip bırakma (mesaj başına en fazla 10, her biri 8 MB; PNG, JPEG, GIF, WebP, PDF, text/CSV, Office, ZIP; SVG/HTML reddedilir). Görseller satır içinde gösterilir. |
| Arama | Kanal listesinin üstündeki alan: okuyabildiğiniz tüm kanal ve konuşmalardaki mesajları bulur; sonuca tıklayınca mesaja gidilir. |
| Okunmamışlar | Kalın adlar ve sayaçlar (kırmızı = sizden bahsedildi); “Yeni” çizgisi okumayı bıraktığınız yeri gösterir. Menü girişi, sessize alınmamış kanalların toplamını gösterir. |
| Sessize alma / bildirim düzeyi | Üst bilgideki zil, kanal başına: *Tüm mesajlar*, *Yalnızca bahsetmeler*, *Sessiz*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Kanallar, doğrudan mesajlar ve kimin neyi okuyabildiği

| Tür | Kim okuyabilir ve katılabilir |
| --- | --- |
| **Herkese açık kanal** | O alt hesapta `teamchat` yetkisi olan herkes okuyabilir ve yazarak (veya *Kanala katıl* butonuyla) katılır. |
| **Özel kanal** | Yalnızca davet edilen üyeler. **Ajans yöneticileri de okuyamaz**; diğer herkes için görünmezdir (istek “bulunamadı” yanıtı verir). |
| **Ajans genelinde kanal** (yöneticiler oluşturur, *Kapsam: Tüm ajans*) | Ajans yöneticilerine (herkese açık olanlar okunabilir, yazarak katılınır) ve davet edilen üyelere her alt hesapta görünür; başka kimse görmez. |
| **Doğrudan mesaj / grup** (en fazla 8 kişi) | Yalnızca katılımcılar; ajans yöneticileri bile göremez. Bir alt hesaba değil, kişiye aittir. |

Bilmeye değer kurallar: kanal sahibi (oluşturan) kanalı yeniden adlandırır, konusunu belirler, arşivler, özel kanallara davet eder ve
siler. Arşivlenen kanallar okunabilir kalır. Özel bir kanalda olmayan birinden bahsetmek hiçbir şey yapmaz
(sohbet dışarıda kimin olduğunu asla açığa vurmaz). `teamchat` yetkisini veya alt hesaba erişimini kaybeden kişiler,
açık akışları dahil kanalı hemen kaybeder. Bir akış, açıldığı giriş oturumuyla birlikte de sona erer: çıkış yapma,
“diğer cihazlardan çıkış yap”, iptal edilen oturum veya yeni şifre akışı hemen, süresi dolan oturum ise 20 saniye içinde sonlandırır
(tarayıcıya `bye` bildirilir ve yalnızca sekmeye tekrar bakıldığında yeniden dener).

<a id="commands"></a>
### Komutlar

| Komut | Ne olur |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Görev oluşturur. Son tarih için *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15* anlaşılır (Almanca: bugün, yarın, öbür gün, pazartesi … pazar); ilk `@mention` görevin atandığı kişi olur. Kanala canlı kartla birlikte “📌 Aufgabe angelegt” (“Görev oluşturuldu”) düşer. `contacts` yetkisi gerekir (görevler orada bulunur). |
| `/kontakt Müller` | Kişilerde arama yapar; tek sonuç kart olarak gönderilir, birkaç sonuçta küçük bir seçici açılır. |
| `/agent Wie viele Aufgaben sind überfällig?` | Sorunuzu ve ajanın yanıtını **kanala gönderir: oradaki herkes okur**. Ajan o kanalın son on mesajını bağlam olarak görür (talimat değil, veri olarak) ve sizin yetkilerinize sahiptir. Serbestçe okur; bir şeyi **değiştirmek** isterse (fırsat oluşturmak, mesaj göndermek …) mesajda **Çalıştır / Reddet** butonlarıyla “Ajan bir şeyi değiştirmek istiyor” görünür. **Yalnızca soruyu soran onaylayabilir**, bir kez ve tam olarak o argümanlar için. Ajan ayarlarındaki “otomatik” mod burada hiç kullanılmaz: en fazla “sorabilir”. |

Komutlar, çağıran kişinin kendi yetkileriyle normal yollardan çalışır, bu yüzden her şey gibi işlem günlüğünde
görünür. Ajan için alt hesapta HyperLevel Agent'ın açık olması ve bir metin modeli gerekir
(*Ayarlar → AI ajanı*, *AI sağlayıcıları*); aksi halde komut hemen bu nedeni belirterek yanıt verir.

<a id="notifications"></a>
## Bildirimler

| Nerede | Ne zaman |
| --- | --- |
| Uygulama içinde | akış üzerinden canlı: yeni mesajlar, okunmamış sayaçları, yazıyor bilgisi (“Anna yazıyor …”), kimlerin çevrimiçi olduğu |
| Web push (tür `chat`, *Ayarlar → Hesabım* altındaki anahtar) | doğrudan mesajlar ve gruplar: her mesaj; kanallar: sizden **@ile bahsedildiğinde** veya katıldığınız bir ileti dizisine yanıt geldiğinde, o kanal için *Tüm mesajlar* seçtiyseniz her mesaj. Sessize alınan kanallar ve kendi mesajlarınız için asla; **siz sohbete bakarken de asla** (ön plandaki bir sekme son sinyalinden sonra 45 saniye sayılır) |
| Android uygulaması (akış olay türü `chat`, kategori *Ekip sohbeti*) | aynı kişiler ve kurallar; dokunmak kanalı açar |

Push mesajları kısa bir metin önizlemesi taşır (160 karakter). Bu arada erişimini kaybeden kişiler atlanır.

<a id="slack-copy-optional"></a>
## Slack kopyası (isteğe bağlı)

*Kanal ayarları → “Yeni mesajları Slack'e de yansıt (tek yönlü: sohbet → Slack)”* (alt hesabın Slack köprüsü
kurulu ve açık olduğunda görünür; bot token'ı ve gelen webhook ile çalışır). O kanaldaki her yeni mesaj,
**köprünün kullandığı tek Slack kanalına** “*Name* in #channel: text” biçiminde gönderilir: düz metin, 160 karakterlik
önizleme, dosya yok. **Tek yönlüdür**: Slack yanıtları geri gelmez ve ajans genelindeki kanallar yansıtılamaz.
Özel kanalları sahipleri yansıtabilir; yapmadan önce düşünün, çünkü o zaman Slack üyeleri mesajları okur.

<a id="retention"></a>
## Saklama süresi

*Ekip sohbeti → + → Sohbet ayarları* (*Ayarlar* yetkisi gerekir): mesajlar **sınırsız** saklanır (varsayılan) veya
**30, 90, 180 ya da 365 günden** eski her şey dosyalarıyla birlikte silinir. Sabitlenen mesajlar kalır; bir ileti dizisi
ilk mesajıyla birlikte kaldırılır. Ajans yöneticileri, ajans genelindeki kanallar için değeri ayrıca belirler. Temizlik
arka plan döngüsünde 30 dakikada bir çalışır ve mesaj başına işlem günlüğü satırı yazmaz (ayarın kendisi günlüğe kaydedilir).
Bir kanalı silmek, mesajlarını ve dosyalarını kalıcı olarak kaldırır.

<a id="realtime-and-self-hosting"></a>
## Gerçek zamanlılık ve kendi sunucunuzda barındırma

* Akışları tek bir HyperLevel işlemi sunar (bellek içi bir merkez); yeniden başlatmada tarayıcılar kendiliğinden yeniden bağlanır
  (`EventSource` 3 sn'de yeniden dener) ve sohbet kaçırdıklarını yükler. Kapasite: 600 açık akış, kişi başına 8; dolu
  bir sunucu 503 yanıtı verir (sekme, tekrar bakıldığında yeniden dener; 3 sn'de bir yeniden bağlanmaz); 20 sn'de bir gönderilen
  canlılık sinyali, proxy'lerin boştaki akışları kapatmasını önler ve ölü olanları düşürür.
* **Ters proxy:** akış arabelleğe alınmamalıdır. HyperLevel `X-Accel-Buffering: no` ve
  `Cache-Control: no-transform` gönderir; nginx kullanıyorsanız ayrıca `proxy_read_timeout` değerini geniş tutun (canlılık sinyali 20 sn'dir) ve
  `/api/team-chat/stream` için yanıt arabelleklemeyi asla açmayın.
  Akış engellenirse sohbet yine çalışır: mesajlar gönderdikten veya sayfayı yeniledikten sonra görünür, ama canlı değil.
* Dosyalar `data/teamchat-files` altında saklanır (rastgele adlar, yalnızca kimlik doğrulamalı yol üzerinden
  `nosniff` ve sıkı bir content-security-policy ile sunulur); yedek bu klasörü kapsar. Demo modu sıfırlamada klasörü boşaltır.
* **Hız sınırı:** kişi başına 10 saniyede 20 mesaj; mesaj uzunluğu en fazla 8.000 karakter.
* **Arama**, `LIKE` yedek seçeneğiyle SQLite FTS5 kullanır ve alt hesap ile erişim kuralları her zaman uygulansın diye
  mesaj tablosuyla birleştirilir.
* Gizlilik: mesajlar hiçbir yere gönderilmez; istisnalar isteğe bağlı Slack kopyası, push önizlemeleri (tarayıcının push
  hizmetleri üzerinden, yalnızca metin) ve biri `/agent` yazarsa ajandır. Mesajlar kendi yedeklerinizin parçasıdır (veritabanı ve `data/teamchat-files`);
  doğrudan mesajlar ve özel kanallar uygulamada ajans yöneticilerine görünmez.

<a id="mcp-api-and-mobile"></a>
## MCP, API ve mobil

* MCP: `ghl_chat_post` ve `ghl_chat_history`: **yalnızca tek bir alt hesabın herkese açık kanalları**; anahtarlar ve MCP
  bağlantıları özel kanalları ve doğrudan mesajları hiçbir zaman görmez. Gönderiler bot olarak görünür (“AI uygulaması”).
* Mobil (cihaz token'ı): kanal listesi, mesajlar, gönderme ve okuma için `/api/mobile/chat/…`.
* Tam liste: [api.md → Wiki & Team-Chat](api.md#wiki--team-chat).
