[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · **Türkçe** · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# El kitabı: HyperLevel ile firmayı devralmak

Bu el kitabı, **Akademi**'deki (HyperLevel içindeki *Akademi* menü öğesi) **“Firmayı devralmak”** adlı kapsamlı kılavuzun basılı halidir. Halefe, firmayı yönetmek için gereken her şeyi 14 bölümde anlatır: güvenli erişimden günlük rutine, sunucunun işletilmesine kadar. Toplam süre yaklaşık 5 saattir; her bölüm tek başına yapılabilir ve daha sonra kaldığınız yerden sürdürülebilir.

> Bölümleri en iyi doğrudan uygulamada yaparsınız: Tur orada her alanı ve her düğmeyi işaretler, açıklar ve siz denemeden ilerlemez. Alıştırma için Akademi isterseniz uydurma müşterilerle bir **alıştırma firması** oluşturur; orada hiçbir şey bozulmaz ve hiçbir şey gönderilmez.

**İçindekiler**

1. [Erişim ve güvenlik](#bölüm-1-erişim-ve-güvenlik) – Şifre, iki faktörlü giriş, cihazlar, kimin erişimi olduğu ve giriş bilgilerinin nerede durduğu (asla düz metin olarak).
2. [Ajansa genel bakış](#bölüm-2-ajansa-genel-bakış) – Projeler ve müşteriler, proje değiştirici, Ctrl+K ve her projenin Claude oturumları.
3. [Günlük rutin](#bölüm-3-günlük-rutin) – Her sabah 15 dakikalık tur: gelen kutusu (WhatsApp ve çağrılar dahil), görevler, randevular, pipeline, destek talepleri ve kendi gösterge paneliniz.
4. [Müşteriler ve projeler](#bölüm-4-müşteriler-ve-projeler) – Kişi ve firma profilleri, özel nesneler ve özellikler, proje künyesi, web sitesi izleme, belgeler ve Claude artifact'leri.
5. [Pazarlama](#bölüm-5-pazarlama) – E-posta tasarımcılı kampanyalar, Social Planner, iş akışları, ilişkilendirme, satış ortakları, reklam, aday puanlama ve pazarlama raporları.
6. [Siteler ve huniler](#bölüm-6-siteler-ve-huniler) – Sayfa oluşturucu, blog, A/B testleri, formlar, takvimden randevu alma ve özel alan adları.
7. [Kurslar ve topluluk](#bölüm-7-kurslar-ve-topluluk) – Online kurslar, üye alanı ve topluluk grupları: erişim, moderasyon, üyeler.
8. [Ciro](#bölüm-8-ciro) – Faturalar ve teklifler, Stripe, ürünler ve satın alma linkleri, Norman ile muhasebe, sözleşmeler.
9. [İtibar](#bölüm-9-i̇tibar) – Değerlendirme toplama, Google profilini bağlama, yorumlara yanıt verme.
10. [Müşteri hizmeti ve destek](#bölüm-10-müşteri-hizmeti-ve-destek) – Destek talepleri ve SLA'lar, atama, destek posta kutusu, bilgi bankası, memnuniyet (CSAT/NPS) ve sağlık puanında risk altındaki müşteriler.
11. [Yapay zeka](#bölüm-11-yapay-zeka) – Gelen kutusunda ve sohbette AI asistanı, AI telefon ajanı ve Claude araçları (MCP).
12. [Ayarlar ve entegrasyonlar](#bölüm-12-ayarlar-ve-entegrasyonlar) – Kanallar, telefon sistemi, Stripe, entegrasyon kataloğu, Zapier/Make/n8n, HubSpot'tan içe aktarma, OAuth, Todoist, Supabase, Android uygulaması, SaaS, white label, alan adları, snapshot'lar.
13. [İşletim](#bölüm-13-i̇şletim) – Yedekler, işlem günlüğü, haftalık sunucu kaynakları rutini ve bir web sitesi çöktüğünde yapılacaklar.
14. [Kapanış kontrol listesi](#bölüm-14-kapanış-kontrol-listesi) – Her şeyi işaretleyin: erişimler, gönderim, ödemeler, yedekler, web siteleri, otomasyonlar. O zaman firmayı devralmış olursunuz.

---

## Bölüm 1: Erişim ve güvenlik

Şifre, iki faktörlü giriş, cihazlar, kimin erişimi olduğu ve giriş bilgilerinin nerede durduğu (asla düz metin olarak). *(yakl. 20 dakika)*

1. **Devralmaya hoş geldiniz** – Bu kılavuz, firmayı HyperLevel ile yönetmek için ihtiyacınız olan her şeyi 14 bölümde anlatır. Her bölüm 10–35 dakika sürer. İstediğiniz zaman ✕ ile ara verin, Akademi'de tam kaldığınız yerden devam edersiniz.
2. **Giriş bilgileri için temel kural** – Şifreler, API anahtarları ve token'lar bir **şifre yöneticisinde** (örn. 1Password veya Bitwarden) durur; asla notlarda, e-postalarda, sohbetlerde veya proje künyesinde değil. HyperLevel kaydedilen gizli bilgileri bir daha göstermez, yalnızca “kayıtlı” yazar.
3. **Şifreniz** *(Ayarlar → Hesabım)* – Şifrenizi başka birinden mi aldınız? O zaman şimdi değiştirin: uzun, benzersiz ve şifre yöneticisinden.
4. **İki faktörlü girişi açma** – 2FA açıkken çalınan bir şifre tek başına yetmez. HyperLevel giriş sırasında kimlik doğrulama uygulamanızdaki 6 haneli kodu da sorar. – *Nasıl yapılır:* **2FA kur** seçeneğine tıklayın, QR kodu uygulamayla tarayın ve kodu girin.
5. **Yedek kodları saklama** – 2FA açıldıktan sonra yedek kodlar görünür. Bunları şifre yöneticisine kaydedin veya yazdırın; telefonunuz kaybolursa işe yarar.
6. **Giriş yapılmış cihazlar** – Devir sırasında diğer tüm cihazlardan çıkış yapın. Sonrasında yalnızca siz giriş yapmış olursunuz.
7. **Kimlerin erişimi var?** *(Ayarlar → Ekip)* – Eski çalışanların erişimlerini silin ve kimin **Yönetici** olduğunu kontrol edin. Her yöneticide yeşil 2FA işareti olmalı. Yoksa “2FA'yı sıfırla” seçeneğini kullanın ve yeniden kurmasını isteyin.
8. **Devir durumu** *(Akademi)* – Burada kimin hâlâ 2FA'sız olduğunu, nelerin kurulduğunu ve neyin eksik olduğunu bir bakışta görürsünüz. Sonda buraya geri döneceğiz.
9. **Claude ve benzerleri için anahtarlar** *(Ajans → API ve MCP)* – Ajans anahtarları Claude'a (MCP) ve diğer programlara erişim verir. Tanımadığınız veya eski anahtarları silin. Yeni anahtarlar yalnızca bir kez gösterilir, hemen şifre yöneticisine kaydedin.
10. **Alt hesabın API anahtarları** *(Ayarlar → API ve webhook'lar)* – Her alt hesapta aynısını yapın: tanımadığınızı silin. “Son kullanım” neyin hâlâ gerekli olduğunu gösterir.
11. **HyperLevel dışındaki hesaplar** – Firmaya ait tüm hesapları listeleyin: alan adı sağlayıcısı, sunucu (örn. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-posta kutusu. Her biri için: giriş bilgileri şifre yöneticisinde, 2FA açık, fatura ve iletişim e-postası güncel olmalı.

**Öğrendikleriniz:**

- Giriş bilgilerinin yeri: şifre yöneticisi, asla notlar veya e-postalar değil
- Kendi erişiminizi 2FA ve yedek kodlarla güvene alma
- Yabancı cihazlardan çıkış yapma
- Erişimleri, yöneticileri ve anahtarları kontrol etme

Daha fazlası: [Özellikler: güvenlik](../README.md#features)

---

## Bölüm 2: Ajansa genel bakış

Projeler ve müşteriler, proje değiştirici, Ctrl+K ve her projenin Claude oturumları. *(yakl. 15 dakika)*

1. **Tüm projeler** *(Ajans → Projeler)* – Her kart bir proje veya müşteridir (alt hesap): durum, web sitesine erişilebilirlik, açık fırsatlar, görevler ve mesajlar. Tek tıkla içine geçersiniz.
2. **Projeniz** *(Proje)* – Her projenin bir künyesi vardır: bu nedir, işler nasıl gidiyor, ne nerede.
3. **Proje değiştirici** – Sol üstten projeler arasında geçiş yaparsınız, arama da vardır. Son kullanılanlar üsttedir.
4. **Ctrl+K** – Komut çubuğu projeleri, sayfaları, belgeleri ve Claude oturumlarını bulur. – *Nasıl yapılır:* **Git** seçeneğine tıklayın veya Ctrl+K tuşlarına basın.
5. **Deneyin** – Bir projenin adını yazın ve Enter'a basın. Esc çubuğu kapatır.
6. **Claude oturumları** – Birçok projenin, üzerinde çalışılan bir Claude oturumu (claude.ai/code) vardır. Linki burada ve Claude butonunda bulunur; böylece süren geliştirmeyi de devralırsınız.
7. **Belgeler ve artifact'ler** – Projeye ait raporlar, konseptler ve Claude artifact'leri. Devralırken hepsini bir kez okuyun.
8. **Müşteriler** *(Ajans → Müşteriler)* – Kişileri, web siteleri ve giriş bilgileriyle tüm müşteriler. Yeni müşterileri de burada oluşturursunuz.
9. **Tüm projelerde** *(Ajans → Projeler)* – Kişiler, fırsatlar, görevler ve belgeler tüm projeleri kapsayan listelerde de bulunur; sabah genel bakışı için pratiktir.
10. **Yardım hep yanınızda** – Bir sayfada takıldınız mı? Sağ üstteki **?** simgesine tıklayın, ilgili tur oradan başlar.

**Öğrendikleriniz:**

- Tüm projeleri ve müşterileri bulma
- Proje değiştirici ve Ctrl+K ile hızlıca geçiş yapma
- Bir projenin Claude oturumlarının ve belgelerinin yeri
- Projeler arası listeleri kullanma

Daha fazlası: [Ajans olarak](../README.md#features)

---

## Bölüm 3: Günlük rutin

Her sabah 15 dakikalık tur: gelen kutusu (WhatsApp ve çağrılar dahil), görevler, randevular, pipeline, destek talepleri ve kendi gösterge paneliniz. *(yakl. 20 dakika)*

1. **Sabah turu** – Her sabah aynı tur, yaklaşık 15 dakika: 1. gösterge paneli, 2. gelen kutusu, 3. cevapsız çağrılar, 4. görevler, 5. randevular, 6. pipeline ve müşteri hizmeti veriyorsanız 7. destek talepleri. Birden fazla projede önce ajans genel bakışı.
2. **1. Gösterge paneli** *(Gösterge paneli)* – Bir bakış yeter: yeni kişiler, mesajlar, randevular, ciro. Sıra dışı rakamlar mı var? Peşine düşün.
3. **2. Gelen kutusu: yalnızca yeniler** *(Konuşmalar)* – E-posta, SMS, WhatsApp, Messenger, Instagram, sohbet ve çağrıların hepsi buraya düşer. – *Nasıl yapılır:* **Yeni** seçeneğine tıklayın.
4. **Sırayla halletme** – Yukarıdan aşağıya: açın, yanıtlayın veya görev olarak not edin. “Taslaklar” altında AI asistanının yanıtları ve içe aktarılan e-posta taslakları onayınızı bekler.
5. **Yanıtlama** – Konuşmanın altında kanalı seçin ve yazın. WhatsApp'ta 24 saatlik pencere geçerlidir, sonrasında yalnızca şablonla yazabilirsiniz.
6. **3. Cevapsız çağrılar** *(Çağrılar)* – Arayıp kimseye ulaşamayanlar; sesli mesajlarını dinleyebilirsiniz. – *Nasıl yapılır:* **Cevapsız** seçeneğine tıklayın.
7. **Geri arama** – “Geri ara” önce sizi (telefon veya tarayıcı) çaldırır, sonra bağlar.
8. **4. Görevler** *(Görevler)* – Bugün hangi görevin son günü, hangisi gecikmiş (kırmızı)? Biteni işaretleyin, yenisini tarihle oluşturun.
9. **5. Randevular** *(Takvim)* – Yaklaşan randevular. Randevudan sonra durumunu ayarlayın (geldi / gelmedi); bu gösterge paneline yansır ve iş akışı başlatabilir.
10. **6. Pipeline** *(Fırsatlar)* – Fırsatları ilerletin, değerleri güncelleyin, kazanılanları ve kaybedilenleri işaretleyin. Bakımlı bir pipeline ciro tahmininizdir.
11. **7. Destek talepleri** *(Destek talepleri)* – Destek veriyorsanız “Önce SLA” ile sıralayın ve “Atanmadı” ile filtreleyin; risk altındakiler önce ele alınır. Ayrıntılar “Müşteri hizmeti ve destek” bölümünde.
12. **Sabah gösterge paneliniz** *(Raporlar)* – **Raporlar** altında tek tıkla şablondan bir gösterge paneli oluşturur (örn. “Satış” veya “Aktivite”) ve “E-postayla” ile her sabah size gönderilmesini sağlarsınız.
13. **Tüm projeler bir arada** *(Ajans → Görevler)* – Birden fazla projede: Ajans → Görevler tüm projelerin açık görevlerini gösterir, gecikmişler en üsttedir.
14. **İpucu: telefona anlık bildirim** *(Ayarlar → Hesabım)* – Anlık bildirimleri açın, böylece sürekli bakmanız gerekmez: yeni mesajlar, günü gelen görevler, ödemeler.

**Öğrendikleriniz:**

- Sabah turunun sabit sırası
- Okunmamış mesajları ve cevapsız çağrıları halletme
- Görev ve randevuları takip etme
- Pipeline'ı güncel tutma
- Raporlar altında kendi gösterge panelinizi kullanma

Daha fazlası: [Özelliklere genel bakış](../README.md#features)

---

## Bölüm 4: Müşteriler ve projeler

Kişi ve firma profilleri, özel nesneler ve özellikler, proje künyesi, web sitesi izleme, belgeler ve Claude artifact'leri. *(yakl. 25 dakika)*

1. **Müşteri bulma** *(Kişiler)* – Ad, e-posta, telefon veya firma: arama hepsini bulur. – *Nasıl yapılır:* Bir müşteri arayın, örn. “Anna”.
2. **Aç** – Satıra tıklayınca tüm verileri ve geçmişiyle kişi profili açılır. – *Nasıl yapılır:* Bir kişiye tıklayın.
3. **Profil** – Tüm veriler, özel alanlar, etiketler, “Rahatsız etmeyin” ve işlemler: arama, değerlendirme isteme, fatura yazma.
4. **Geçmiş** – Müşteriyle yaşanan her şey: mesajlar, randevular, formlar, satın almalar, notlar, görevler. Önemli müşterilerde hepsini bir kez okuyun.
5. **Etiketler** – Etiketler bültenleri, iş akışlarını ve kurs erişimlerini yönetir. Bilinçli değiştirin; örneğin kaldırılan bir etiket kurs erişimini iptal edebilir.
6. **Firmalar** *(Firmalar)* – Kişiler firmalara bağlıdır; bu, “Firma” alanı veya e-posta alan adı üzerinden otomatik olur. Firma sayfası bir firmanın tüm kişilerini, fırsatlarını, destek taleplerini ve görevlerini gösterir.
7. **Yinelenen firmalar** – Devralmadan sonra firmalar sık sık iki kez görünür (“Örnek Ticaret” ve “Örnek”). Adını arayın ve firma sayfasında “Birleştir” ile birleştirin.
8. **Özel nesneler** *(Nesneler)* – Projeler, sözleşmeler veya araçlar gibi özel nesneler var mı? Burada ve kenar çubuğunda bulunurlar; kayıtları ve kişi ile firma ilişkileriyle birlikte.
9. **Proje künyesi** *(Proje)* – Proje nedir, hedefleri, linkleri, sunucuları hangileri? Güncel tutun; firmanın belleğidir.
10. **Web sitesi izleme** – Yeşil = web sitesi yanıt veriyor. Her 10 dakikada bir kontrol edilir; site çökerse uyarı alırsınız.
11. **Web sitesini girme** – Adres eksikse izleme de kapalıdır.
12. **Belgeler ve artifact'ler** – Konseptler, raporlar ve Claude artifact'leri. Claude raporları MCP araçlarıyla doğrudan buraya bırakır.
13. **Tüm belgeler** *(Ajans → Belgeler)* – Tüm projelerin tüm belgeleri tek yerde; Ctrl+K ile de bulunur.
14. **Özellikler** *(Özellikler)* – Bir bilgi mi eksik (örn. “Sözleşme bitişi”)? Özellikler altında kişiler, firmalar, fırsatlar ve özel nesneler için gruplar ve yardım metniyle kendi alanlarınızı oluşturursunuz.

**Öğrendikleriniz:**

- Müşteri bulup hakkındaki her şeyi görme
- Etiket ve notları doğru kullanma
- Firmalar, özel nesneler ve özellikler
- Proje künyesini güncel tutma
- Web sitesi izleme, belgeler ve Claude artifact'leri

Daha fazlası: [Özellikler: kişiler ve projeler](../README.md#features)

---

## Bölüm 5: Pazarlama

E-posta tasarımcılı kampanyalar, Social Planner, iş akışları, ilişkilendirme, satış ortakları, reklam, aday puanlama ve pazarlama raporları. *(yakl. 30 dakika)*

1. **Şu anda neler çalışıyor?** – Devralırken önce otomatik olarak neler olduğuna bakın: aktif iş akışları, planlanmış kampanyalar, planlanmış sosyal medya gönderileri. Önce anlayın, sonra değiştirin.
2. **Kampanyalar** *(Kampanyalar)* – E-posta veya SMS ile bültenler. Planlanmış kampanyalar kendiliğinden gönderilir; hâlâ uygun olup olmadıklarını kontrol edin.
3. **Şablonlar ve tasarımcı** – Gelen kutusu ve her iş akışı şablonları kullanır. Şablonlar e-posta tasarımcısıyla hazırlanır (kendi turu vardır).
4. **Otomasyonlar** *(Otomasyonlar)* – İş akışları arka planda çalışır: örn. karşılama e-postaları, hatırlatmalar, “Cevapsız çağrı → SMS”. Durumu “aktif” olan gerçekten çalışıyordur.
5. **Listeyi kontrol etme** – Her aktif iş akışını bir kez açın: tetikleyici, adımlar, geçmiş. Artık kimsenin ihtiyaç duymadığını silmek yerine duraklatın.
6. **Social Planner** *(Social Planner)* – Instagram, Facebook, LinkedIn ve benzerleri için planlanmış gönderiler aylık takvimde.
7. **Müşteriler nereden geliyor?** *(İlişkilendirme → Rapor)* – İlişkilendirme, kaynağa, kampanyaya veya huniye göre müşteri adaylarını, fırsatları ve ciroyu gösterir; üçüncü taraf takibi olmadan.
8. **Reklam** – Meta veya Google reklamları bağlıysa: her kampanya için aday başına maliyet ve reklama harcanan her euro başına ciro. Böylece hangi reklamın değdiğini görürsünüz.
9. **Satış ortakları** *(Satış ortakları)* – Sizi tavsiye eden iş ortakları komisyon alır. Ayda bir komisyonları onaylayıp ödeyin.
10. **Aday puanlama** *(Aday puanlama)* – Uygun özellikler ve aktivite için verilen puanlar kimin satın almaya hazır olduğunu gösterir. MQL veya SQL gibi bir eşikten itibaren bir iş akışı satış ekibini bilgilendirebilir; kuralların ve eşiklerin hâlâ doğru olduğunu kontrol edin.
11. **Pazarlama gösterge paneli** *(Raporlar → Şablonlar)* – “Pazarlama” şablonu yeni müşteri adaylarını, aday → fırsat oranını, kaynağa göre adayları ve kampanya performansını gösterir; tek tıkla kendi gösterge paneliniz olur.
12. **Daha derine inme** – Her bölüm için alıştırmalı bir modül turu vardır: Kampanyalar, E-posta tasarımcısı, İş akışları, “Webhook alındı”, Social Planner, İlişkilendirme, Satış ortakları, Aday puanlama ve Raporlar.

**Öğrendikleriniz:**

- Kampanya ve iş akışlarında şu anda çalışanlar
- Bülten ve şablonların hazırlandığı yer
- Sosyal medya gönderilerini planlama
- Müşterilerin nereden geldiği ve reklamın maliyeti
- Hangi adayların satın almaya hazır olduğu (aday puanlama)

Daha fazlası: [İlişkilendirme, satış ortakları ve reklam](growth.md)

---

## Bölüm 6: Siteler ve huniler

Sayfa oluşturucu, blog, A/B testleri, formlar, takvimden randevu alma ve özel alan adları. *(yakl. 30 dakika)*

1. **Tüm sayfalar** *(Huniler ve siteler)* – Huniler (kayıt → teşekkür gibi sıralı sayfalar) ve eksiksiz web siteleri. Her kart görüntülenmeyi ve alan adını gösterir.
2. **Liste** – Her web sitesini bir kez açıp “Canlı ↗” seçeneğine tıklayın: her şey doğru görünüyor mu, künye ve gizlilik metni doğru mu?
3. **Düzenleme** – Sayfalar canlı önizlemeli bloklardan oluşur (hero, metin, görsel, form, takvim, SSS, fiyatlar …). “Huniler ve siteler” turu bunu adım adım gösterir.
4. **Blog** – Her web sitesinin bir blogu vardır (editörde “Blog” sekmesi). Yazılar planlanabilir; Claude taslak yazabilir.
5. **A/B testleri** – Her sayfada iki sürümü birbirine karşı test edebilir (“A/B testi” sekmesi) ve kazananı tek tıkla yayına alabilirsiniz.
6. **Formlar** *(Formlar ve anketler)* – Formlar ve anketler kişi oluşturur ve iş akışı başlatır. “Form gönderimleri” altında gelen her şeyi görürsünüz.
7. **Form listesi** – Form gönderimlerine dikkat edin: artık hiçbir şey gelmiyorsa bir form bozulmuş veya web sitesinden kaybolmuş olabilir.
8. **Online randevu** *(Takvim)* – Takvimlerin herkese açık bir randevu sayfası vardır. – *Nasıl yapılır:* **Takvim** seçeneğine tıklayın.
9. **Randevu linki** – Bu link web sitelerinde, e-postalarda ve AI telefon ajanında geçer. Düşünmeden değiştirmeyin.
10. **Alan adları** *(Ajans → Alan adları)* – Özel alan adları: alan adı sağlayıcısında sunucuyu gösteren bir A kaydı yeterlidir, HTTPS kendiliğinden gelir. Önemli: alan adlarını zamanında yenileyin!

**Öğrendikleriniz:**

- Hangi web sitelerinin ve hunilerin olduğu ve nasıl düzenlendikleri
- Blog ve A/B testlerinin yeri
- Formlar ve randevu sayfaları
- Alan adlarının işleyişi

Daha fazlası: [Blog ve kurslar](courses.md)

---

## Bölüm 7: Kurslar ve topluluk

Online kurslar, üye alanı ve topluluk grupları: erişim, moderasyon, üyeler. *(yakl. 15 dakika)*

1. **Kurslar** *(Kurslar)* – Modül ve derslerden oluşan kurslar. Üyeler üye alanında şifresiz öğrenir; e-postayla bir giriş linki alırlar.
2. **Kurs listesi** – Durum, dersler, katılımcılar. İçeriği, katılımcıları ve erişimi görmek için bir kursu açın.
3. **Üye alanı** – Üye alanının adresi ve görünümü. E-posta gönderimi çalışmazsa giriş linkleri ulaşmaz!
4. **Erişim nasıl alınır** – Etiketle (örn. kauf:kurs), ürün satın alırken, iş akışıyla veya elle. Etiket kaldırılırsa erişim de gider.
5. **Topluluk** *(Topluluk)* – Üye alanında kanalları, gönderileri, etkinlikleri ve sıralaması olan gruplar.
6. **Moderasyon** – Şikayetleri düzenli olarak kontrol edin: gönderileri gizleyin veya silin, üyeleri engelleyin. Ekip adına gönderileri grubun içinde yazarsınız.

**Öğrendikleriniz:**

- Kursların yapısı ve üyelerin nasıl erişim aldığı
- Üye alanı (e-posta linkiyle giriş)
- Topluluk grupları ve moderasyon

Daha fazlası: [Topluluk](community.md)

---

## Bölüm 8: Ciro

Faturalar ve teklifler, Stripe, ürünler ve satın alma linkleri, Norman ile muhasebe, sözleşmeler. *(yakl. 30 dakika)*

1. **Faturalar** *(Faturalar ve teklifler)* – Üstte: ne kadarının açık, ne kadarının ödendiği. Haftada bir gecikenlerin peşine düşün.
2. **Liste** – Her faturanın durumu. Mavi bir **Norman** rozeti, faturanın zaten muhasebede olduğu anlamına gelir.
3. **Teklifler ve abonelikler** – Müşteri teklifleri online kabul edebilir. Abonelikler otomatik yinelenen faturalardır; hepsinin devam etmesi gerekip gerekmediğini kontrol edin.
4. **Fatura bilgileri** *(Ayarlar → Faturalar)* – Numara aralığı, USt, ödeme vadesi ve çok önemlisi banka bilgileri ile vergi numarası. Hesap değişirse burada güncelleyin.
5. **Stripe** *(Ayarlar → Stripe)* – Stripe ile müşteriler kartla, SEPA ile veya Apple/Google Pay ile öder. “Canlı” gerçek para demektir, “Test modu” değil.
6. **Webhook'u kontrol etme** – Burada “eksik” yazıyorsa ödemeler otomatik işlenmez. Talimatlar hemen altındadır.
7. **Ürünler ve satın alma linkleri** *(Ürünler)* – Fiyatlı hizmetler. Stripe ile her ürünün bir satın alma linki (/buy/…) olur; isteğe bağlı order bump, upsell ve indirim kodlarıyla.
8. **Norman ile muhasebe** – Claude, ödenmiş faturaları belgesiyle birlikte MCP araçları üzerinden Norman'a (muhasebe) aktarır. Bu işten Claude oturumu veya mali müşaviriniz sorumludur; tüm faturalarda Norman rozeti olup olmadığını ayda bir kontrol edin.
9. **Sözleşmeler** *(Sözleşmeler)* – Şablonlardan oluşturulan, online imzalanan, sağlama toplamı ve işlem günlüğü olan sözleşmeler. İmzalanmış sözleşmeleri istediğiniz zaman PDF olarak yazdırabilirsiniz.

**Öğrendikleriniz:**

- Açık ve ödenmiş faturaları takip etme
- Fatura bilgilerini ve Stripe'ı kontrol etme
- Ürünler, satın alma linkleri ve abonelikler
- Faturaların muhasebeye (Norman) nasıl ulaştığı
- Sözleşmeleri online imzalatma

Daha fazlası: [Stripe ve ödemeler](stripe.md)

---

## Bölüm 9: İtibar

Değerlendirme toplama, Google profilini bağlama, yorumlara yanıt verme. *(yakl. 10 dakika)*

1. **Değerlendirmeler** *(Değerlendirmeler)* – Ortalama ve dağılım. Hedef: düzenli olarak yeni değerlendirmeler; bunlar en güçlü satış argümanıdır.
2. **İstekler** – Tamamlanan her işten sonra bir istek gönderin; en iyisi randevudan sonra iş akışıyla otomatik olarak.
3. **Google** – Yeni Google yorumları burada görünür. Kötüler dahil her birini nazik ve nesnel biçimde yanıtlayın.
4. **Widget** – Değerlendirme widget'ı iyi değerlendirmeleri web sitesinde gösterir. Eklenmiş mi? Değilse kodu kopyalayıp web sitesine yapıştırın.
5. **Google profilini bağlama** *(Ayarlar → Değerlendirmeler)* – İşletme profili bağlıyken doğrudan HyperLevel üzerinden yanıt verir ve Google gönderileri yayınlarsınız.

**Öğrendikleriniz:**

- Değerlendirme isteği gönderme
- Google yorumlarını okuma ve yanıtlama
- Değerlendirme widget'ı

Daha fazlası: [Google değerlendirmeleri](self-hosting.md#google-reviews)

---

## Bölüm 10: Müşteri hizmeti ve destek

Destek talepleri ve SLA'lar, atama, destek posta kutusu, bilgi bankası, memnuniyet (CSAT/NPS) ve sağlık puanında risk altındaki müşteriler. *(yakl. 20 dakika)*

1. **Müşteri hizmetine genel bakış** – Firma müşteri hizmeti veriyorsa bu, destek talepleriyle yürür: her istek numaralı, bir sorumlusu ve son tarihi vardır. Devralırken önce netleştirin: destek taleplerine kim bakıyor ve müşterilere hangi süreler söz verildi?
2. **Açık destek talepleri** *(Destek talepleri)* – “Atanmadı” ve “SLA: Aşıldı” ile filtreleyin. Burada duranlar en acil iştir; önce onları dağıtın.
3. **Liste** – Tek tıkla destek talebi açılır: geçmiş, yanıtlar, dahili notlar, SLA ve memnuniyet. “Destek talepleri” turu her şeyi adım adım gösterir.
4. **Genel bakış** *(Destek talepleri → Genel bakış)* – Son haftaların SLA oranları, yanıt ve çözüm süreleri, CSAT ve NPS; böylece destek hizmetinin şu an ne kadar iyi işlediğini görürsünüz.
5. **İş yükü** *(Destek talepleri → İş yükü)* – Kimde kaç açık, acil ve gecikmiş destek talebi var? Biri aşırı yüklüyse veya ayrılıyorsa burada yeniden dağıtırsınız.
6. **SLA'lar ve atama** *(Ayarlar → Destek)* – Her öncelik için hangi süreler geçerli ve yalnızca çalışma saatleri mi sayılıyor? “Ekipler ve atama” altında yeni destek taleplerini kimin aldığı yazar; eski çalışanların hâlâ ekiplerde olup olmadığını kontrol edin.
7. **Destek posta kutusu** – “E-posta → Destek talebi” altında hangi e-postaların destek talebine dönüştüğü yazar. E-posta sağlayıcısındaki yönlendirme (örn. support@…) de hesap listesine girmelidir.
8. **Bilgi bankası** *(Bilgi bankası)* – Herkese açık yardım merkezindeki yardım makaleleri; yanıt yazarken ve AI asistanına da yardımcı olur. Önce güncelliğini yitirmiş makaleleri (fiyatlar, süreçler) yenileyin.
9. **Memnuniyet** *(Anketler → Memnuniyet (CSAT))* – Çözülen her destek talebinden sonra müşteri 1–5 ifadeyle puan verir. Son haftaların kötü puanlarını okuyun ve gerekirse geri arayın.
10. **Risk altındaki müşteriler** *(Kişiler)* – Sağlık puanı destek taleplerini, değerlendirmeleri, aktiviteyi, açık faturaları ve fırsatları bir trafik ışığında toplar. “kritik” ile filtreleyin; devirden sonra ilk bu müşterileri arayın.

**Öğrendikleriniz:**

- Müşteri isteklerinin nereye düştüğü ve kimin ilgilendiği
- SLA sürelerini, ekipleri ve atamayı kontrol etme
- Bilgi bankasını ve yardım merkezini güncel tutma
- Memnuniyeti ölçme ve risk altındaki müşterileri fark etme

Daha fazlası: [Müşteri hizmeti: destek talepleri, SLA'lar ve dahası](helpdesk.md)

---

## Bölüm 11: Yapay zeka

Gelen kutusunda ve sohbette AI asistanı, AI telefon ajanı ve Claude araçları (MCP). *(yakl. 20 dakika)*

1. **AI asistanı** *(Ayarlar → AI asistanı)* – Claude gelen kutusunda yanıt önerir, özetler ve site sohbetinde yanıt verebilir. Üstte: açık/kapalı, model, kullanım.
2. **Anahtar ve maliyet** – Anthropic anahtarı firmanın bir Anthropic hesabı üzerinden çalışır; hesabın kime ait olduğunu ve faturanın nereye gittiğini kontrol edin.
3. **Bilgiyi güncel tutma** – Fiyatlar, hizmetler veya açılış saatleri değişirse burada da güncelleyin; yoksa asistan eski bilgileri anlatır.
4. **Gelen kutusunda** *(Konuşmalar)* – Öneriler konuşmanın yanında görünür. Hiçbir şey otomatik gönderilmez.
5. **AI telefon ajanı** *(Ayarlar → Telefon sistemi)* – Çağrıları yanıtlar, randevu alır ve mesaj kaydeder. Her çağrıdan sonra kişide bir özet oluşur.
6. **Claude araçları (MCP)** *(Ajans → API ve MCP)* – Claude, MCP üzerinden doğrudan HyperLevel ile çalışır: kişiler, fırsatlar, gelen kutusu, blog taslakları, raporlar, muhasebe. Her değişiklik işlem günlüğünde yer alır.
7. **Claude oturumları** – Geliştirme ve büyük işler her projenin Claude oturumlarında yürür (Proje → Claude oturumları). En son ne üzerinde çalışıldığı da orada yazar.

**Öğrendikleriniz:**

- AI asistanının neleri yapabileceği, neleri yapamayacağı
- Bilgiyi ve limiti güncel tutma
- AI telefon ajanının çalışma şekli
- Claude'un MCP üzerinden firmayla nasıl çalıştığı

Daha fazlası: [AI asistanı](ai-assistant.md)

---

## Bölüm 12: Ayarlar ve entegrasyonlar

Kanallar, telefon sistemi, Stripe, entegrasyon kataloğu, Zapier/Make/n8n, HubSpot'tan içe aktarma, OAuth, Todoist, Supabase, Android uygulaması, SaaS, white label, alan adları, snapshot'lar. *(yakl. 45 dakika, yalnızca ajans için)*

1. **Gizli bilgiler hakkında bir not** – Tüm ayarlarda geçerlidir: kaydedilen şifreler, token'lar ve anahtarlar bir daha gösterilmez. Birini değiştirmeniz gerekirse yenisini girmeniz yeter, eskisine ihtiyacınız yoktur.
2. **Firma bilgileri** *(Ayarlar → Firma)* – Ad, adres, telefon, ekip bildirimleri için e-posta: devirde çoğunlukla ilk değişen bunlardır.
3. **E-posta gönderimi** *(Ayarlar → E-posta ve SMS)* – “Yalnızca kaydet”, hiçbir e-posta gitmediği anlamına gelir. SMTP'nin kurulu olduğunu kontrol edin ve kendinize bir test mesajı gönderin.
4. **Kanallar** *(Ayarlar → Kanallar)* – Meta uygulaması üzerinden WhatsApp, Messenger ve Instagram. Token'lar, firmanın Meta Business Manager hesabındaki bir sistem kullanıcısına aittir.
5. **Telefon sistemi** *(Ayarlar → Telefon sistemi)* – Twilio erişimi ve numara, yönlendirme, sesli mesaj, tarayıcı telefonu ve AI telefon ajanı.
6. **Stripe** *(Ayarlar → Stripe)* – Alt hesabın Stripe hesabı. Stripe gösterge paneline erişim bilgileri şifre yöneticisinde durmalıdır.
7. **Entegrasyon kataloğu** *(Uygulamalar)* – Katalog her alt hesap için hangi entegrasyonların kurulu, eksik veya beklemede olduğunu, ilgili ayara doğrudan geçişle gösterir. Devralırken kontrol listesi olarak idealdir.
8. **Zapier, Make ve n8n** *(Ayarlar → API ve webhook'lar)* – Sisteme hangi otomasyon araçları bağlı? Her abonelik kaynağı ve son yanıtı gösterir. Tanımadığınızı duraklatın ve Zapier, Make veya n8n hesabının kime ait olduğunu netleştirin.
9. **HubSpot'tan veri taşıma** *(Ayarlar → İçe aktarma)* – Firma HubSpot'tan (veya GoHighLevel'den) mi geliyor? Verileri buradan taşırsınız; deneme çalıştırması vardır ve birden fazla kez çalıştırılabilir. Sonrasında HubSpot token'ının bağlantısını kesin.
10. **Google ve Microsoft** *(Ajans → Entegrasyonlar)* – Ajansın takvim senkronizasyonu ve Google profili için OAuth uygulamaları. Bunlar firmaya ait bir Google Cloud veya Microsoft hesabına bağlıdır.
11. **Posta kutuları** – Posta kutularının IMAP senkronizasyonu, hangi e-postanın hangi projeye gideceğini belirleyen kurallarla.
12. **Todoist** – Görevleri Todoist ile senkronize eder; token'ı burada kayıtlı olan Todoist hesabıyla çalışır. Hesap değişirse yeni token'ı girin.
13. **Supabase aynası** – Verileri başka projeler için bir Supabase veritabanına yansıtır. Kullanmıyor musunuz? Kapalı bırakın.
14. **Telefon uygulaması** *(Ayarlar → Hesabım)* – Android uygulaması gelen kutusunu, görevleri, rakamları ve widget'ları telefona getirir (QR kod “Uygulamayı al” altında, eşleştirilen telefonlar “Cihazlar (uygulama)” altında; yabancı olanlardan çıkış yapın). iPhone ve iPad'de HyperLevel, ana ekrandan açılan bir web uygulaması olarak bildirimler ve simge üzerinde sayıyla çalışır.
15. **SaaS modu** *(Ajans → SaaS)* – HyperLevel ürününü kendi ajans Stripe hesabınızla müşterilere abonelik olarak satar. Süren müşteri aboneliklerini kontrol edin.
16. **White label** *(Ajans → White label)* – Ad, logo, renk, giriş metinleri ve **Destek e-postası**; devralırken bunu kendi adresinizle değiştirin.
17. **Alan adları** *(Ajans → Alan adları)* – Durumlarıyla tüm alan adları. Alan adlarının kendisi alan adı sağlayıcısındadır; bitiş tarihlerini takvime girin!
18. **Snapshot'lar** *(Ajans → Snapshot'lar)* – Yeni müşteriler için başlangıç paketleri. En önemli snapshot'larınızı bir kez dosya olarak dışa aktarın; bu aynı zamanda şablonlarınızın yedeğidir.

**Öğrendikleriniz:**

- Hangi entegrasyonların olduğu ve nereden ayarlandıkları
- Gizli bilgilerin bir daha gösterilmediği, yalnızca değiştirildiği
- Otomasyon araçlarını, içe aktarmaları ve eşleştirilen telefonları kontrol etme
- Ajans genelindeki ayarlar: white label, alan adları, SaaS, snapshot'lar

Daha fazlası: [İşletim ve entegrasyonlar](self-hosting.md)

---

## Bölüm 13: İşletim

Yedekler, işlem günlüğü, haftalık sunucu kaynakları rutini ve bir web sitesi çöktüğünde yapılacaklar. *(yakl. 20 dakika, yalnızca ajans için)*

1. **Yedekler** *(Ayarlar → Alt hesaplar)* – Her gün otomatik alınır, son 14 tanesi sunucuda kalır. Şimdi birini indirip ikinci bir yere koyun; bunu her ay tekrarlayın. – *Nasıl yapılır:* **Şimdi indir** seçeneğine tıklayın.
2. **Yedekte neler var** – Veritabanının tamamı (tüm alt hesaplar, kişiler, faturalar …). Görseller ve yüklenen dosyalar ayrıca sunucunun veri klasöründedir; onları sunucu sağlayıcısı da yedekler.
3. **İşlem günlüğü** *(Ajans → İşlem günlüğü)* – Her değişiklik zamanı, kişisi ve yoluyla (arayüz, API, MCP). Bir şey “kendiliğinden” farklıysa nedenini burada bulursunuz.
4. **Haftalık sunucu rutini** – Haftada bir (10 dakika): 1) Son yedek bugünden mi? 2) Tüm web siteleri yeşil mi? 3) Sunucu panelinde (örn. Hostinger → VPS) CPU, bellek ve disk alanına bakın; disk %80'in üzerindeyse eski yedek ve günlükleri temizleyin veya paketi büyütün. 4) Alan adı veya sunucu sağlayıcısından uyarı var mı?
5. **Web sitesi çöktü: 1. adım** *(Ajans → Projeler)* – Kırmızı nokta, web sitesinin yanıt vermediği anlamına gelir. Siteyi tarayıcıda kendiniz açın (telefonda Wi-Fi kapalıyken de deneyin); belki kısa bir kesintiydi.
6. **Web sitesi çöktü: 2. adım** – Sorun sürüyorsa: alan adı sağlayıcısında alan adının ödendiğini ve A kaydının sunucuyu gösterdiğini kontrol edin. Sonra sunucu panelinde sunucunun çalışıp çalışmadığına bakın, gerekirse yeniden başlatın.
7. **Web sitesi çöktü: 3. adım** – Bu da işe yaramazsa projenin Claude oturumunu açın (Ctrl+K → “Claude: …”) ve gördüklerinizi anlatın. Müşterileri kısaca bilgilendirin: dürüstçe ve bir süre belirterek.
8. **Telefona uyarılar** *(Ayarlar → Hesabım)* – Anlık bildirim açıkken bir web sitesi çöktüğünde ve yeniden çalıştığında hemen haberiniz olur.
9. **Güncellemeler** – HyperLevel ürününün yeni sürümlerini bir geliştirici veya Claude yükler (Claude oturumuna bakın). Öncesinde mutlaka yedek alın; veritabanı değişiklikleri başlangıçta otomatik uygulanır.

**Öğrendikleriniz:**

- Yedekleri indirip güvenli bir yerde saklama
- İşlem günlüğünden kimin neyi değiştirdiğini izleme
- Haftalık sunucu rutini
- Web sitesi çökerse acil durum planı

Daha fazlası: [Yedek](backups.md)

---

## Bölüm 14: Kapanış kontrol listesi

Her şeyi işaretleyin: erişimler, gönderim, ödemeler, yedekler, web siteleri, otomasyonlar. O zaman firmayı devralmış olursunuz. *(yakl. 15 dakika, yalnızca ajans için)*

1. **Devir durumu** *(Akademi)* – Açık maddeleri yukarıdan aşağıya tek tek ele alın. Her maddede, işin yapıldığı yere giden bir link vardır.
2. **☐ Erişimler** – Tüm şifreler şifre yöneticisinde, tüm yöneticilerde 2FA açık, eski erişimler, anahtarlar ve yabancı telefonlar (uygulamadaki cihazlar) kaldırılmış; alan adı, sunucu, ödeme ve AI sağlayıcılarındaki hesaplar sizin adınıza geçirilmiş.
3. **☐ Gönderim** – E-posta gönderimi kurulmuş ve bir test mesajıyla kontrol edilmiş; kullanılıyorsa SMS/WhatsApp da.
4. **☐ Para** – Faturalardaki banka bilgileri ve vergi numarası doğru, Stripe webhook'u kurulu, abonelikler kontrol edilmiş, muhasebe (Norman) güncel.
5. **☐ İşletim güvenliği** – Bir yedek ayrı bir yerde duruyor, tüm web siteleri yeşil, alan adları yenilenmiş, haftalık sunucu rutini takvimde.
6. **☐ Otomatik işlemler** – Tüm aktif iş akışlarını, planlanmış kampanya ve gönderileri, e-postayla giden raporları ve Zapier, Make veya n8n aboneliklerini biliyorsunuz. Artık uygun olmayanlar duraklatılmış.
7. **☐ Destek** – Açık destek talepleri dağıtılmış, SLA hedefleri ve ekipler doğru, destek posta kutusu HyperLevel adresine yönlendiriyor ve yardım makaleleri güncel.
8. **☐ Müşteriler ve ekip** – Destek e-postası ve gönderen sizin bilgilerinizle değiştirilmiş, ekip bilgilendirilmiş, en önemli müşterilerle bizzat iletişime geçilmiş.
9. **El kitabı** *(Akademi → El kitabı)* – Ofisteki klasör için el kitabını yazdırın veya PDF olarak kaydedin.
10. **Başardınız!** *(Akademi)* – Firmayı devraldınız. 🎉 Modül turları başvuru için açık kalır; sağ üstteki **?** de her sayfada yardımcı olur.

**Öğrendikleriniz:**

- Tüm erişimler sizde ve güvende
- Gönderim, ödemeler ve yedekler çalışıyor
- Neyin otomatik olduğunu ve nereye bakacağınızı biliyorsunuz
- El kitabı yazdırılmış ve hazır

Daha fazlası: [El kitabı](handbook.md)

---

## Ek: Tüm modül turları

Kapsamlı kılavuzun yanı sıra her bölüm için kısa bir tur vardır (5–15 adım). Bunları Akademi'de veya her sayfanın sağ üstündeki **?** simgesinden bulabilirsiniz.

### İlk adımlar

- **Yolunuzu böyle bulursunuz** (10 adım, yakl. 5 dk.) – Menü, proje değiştirici, arama, Ctrl+K ve “?”: beş dakikada arayüz.
- **Akademi ve alıştırma firması** (7 adım, yakl. 4 dk.) – Tam kılavuz, modül turları, rozetler, devir durumu ve el kitabı.
- **Geri alma, geçmiş ve çöp kutusu** (8 adım, yakl. 3 dk.) – Her değişiklik geri alınabilir: değişiklikten sonraki bildirim, Ctrl+Z, geçmiş ve çöp kutusu.
- **Hata bildirme ve istek listesi** (15 adım, yakl. 4 dk.) – Ekran görüntüsüyle hata bildirin, yanıtları “Geri bildirimlerim” altında okuyun ve yeni özellikler için oy verin.

### Kurs: Firmanızı yönetin

- **Firma kurulumu: marka, ekip, yetkiler, vergi bilgileri** (6 adım, yakl. 15 dk.) – Firma bilgileri, logo ve renkler, vergi ve fatura bilgileri, doğru yetkilere sahip ekip: diğer her şeyin temeli.
- **Satış: pipeline, aday puanlama, diziler, teklifler** (6 adım, yakl. 15 dk.) – İlgilenen kişiden müşteriye: satış sürecinize uyan bir pipeline, aday puanlama, kişiye özel diziler ve imzalı teklifler.
- **Pazarlama: huniler, formlar, e-posta, sosyal medya, ilişkilendirme** (6 adım, yakl. 15 dk.) – Açılış sayfası ve bekleme listesi, çift onaylı (double opt-in) formlar, bülten, Social Planner ve hangi kanalın gerçekten müşteri getirdiği sorusu.
- **Müşteri hizmeti: gelen kutusu, yardım masası, SLA'lar, bilgi bankası** (6 adım, yakl. 15 dk.) – Tüm kanallar tek gelen kutusunda, SLA'lı destek talepleri ve sorular daha sorulmadan yanıtlayan bir bilgi bankası.
- **Finans: faturalar, SEPA, ihtar takibi, DATEV, kâr hesaplayıcı** (6 adım, yakl. 20 dk.) – XRechnung/ZUGFeRD destekli faturalar, SEPA doğrudan borçlandırma, otomatik ihtar takibi, DATEV dışa aktarma, basit muhasebe ve fiyatlarınız için kâr hesaplayıcı.
- **Projeler ve zaman** (6 adım, yakl. 10 dk.) – Görevler, projeler, yinelenen rutinler ve zaman takibi; yol haritanız ve haftanız yalnızca aklınızda kalmasın.
- **AI çalışanları ve otomasyon** (6 adım, yakl. 15 dk.) – Rutin işleri üzerinizden alan iş akışları ve sınırları net AI ajanları: taslaklar, onaylar, işlem günlüğü. Hiçbir şey kontrol edilmeden müşteriye gitmez.
- **Metrikler ve haftalık rutin** (6 adım, yakl. 15 dk.) – MRR, ARR, deneme süreleri, dönüşüm, iptaller, kaynaklar ve SLA içeren CEO kokpiti ve 30 dakikalık haftalık değerlendirme.
- **Gizlilik ve uyum: GDPR, AVV, saklama, GoBD** (6 adım, yakl. 15 dk.) – Kanıtlı rızalar, veri işleme sözleşmeleri, silme süreleri ve değiştirilemez belgeler: uygulamanın neyi üstlendiği ve sizin neyi kendiniz düzenlemeniz gerektiği.
- **Büyüme: ekip, roller, snapshot'lar, ajans modu** (6 adım, yakl. 15 dk., ajans) – İşler büyüyünce: tek tek yetkiler yerine roller, elle iş yerine şablonlar, iş ortakları için ajans modu ve ne zaman otomasyon yerine işe alım yapmalı.

### Müşteriler ve günlük işler

- **Gösterge panelini okuma** (7 adım, yakl. 3 dk.) – Metrikler, yeni kişiler, randevular, pipeline ve aday kaynakları bir bakışta.
- **Proje künyesi ve web sitesi izleme** (11 adım, yakl. 5 dk.) – Her proje için durum, 10 dakikada bir web sitesi kontrolü, hedefler, belgeler, Claude oturumları ve sunucu notları.
- **Gelen kutusu: tüm mesajlar tek yerde** (7 adım, yakl. 5 dk.) – E-posta, SMS, sohbet, WhatsApp, Messenger, Instagram ve çağrılar: okuyun, filtreleyin, yanıtlayın.
- **Çağrılar ve tarayıcı telefonu** (7 adım, yakl. 4 dk.) – Çağrı listesi, cevapsız çağrılar, sesli mesajlar, geri arama ve doğrudan tarayıcıdan telefon etme.
- **Takvimler ve online randevu** (9 adım, yakl. 6 dk.) – Randevuları görün, randevu sayfalı takvimler oluşturun, müsaitlik ve hatırlatmaları ayarlayın.
- **Google ve Outlook ile takvim senkronizasyonu** (7 adım, yakl. 4 dk.) – Aynı saate iki randevu gelmemesi için kendi Google veya Outlook takviminizi bağlayın.
- **Kişileri yönetme** (13 adım, yakl. 7 dk.) – Arama, filtreleme, oluşturma, etiket verme, geçmişi okuma, içe ve dışa aktarma.
- **Pipeline ve fırsatlar** (10 adım, yakl. 5 dk.) – Fırsatları kart olarak aşamalar arasında sürükleyin, değerleri güncel tutun, kazanıldı/kaybedildi olarak işaretleyin.
- **Görevler** (7 adım, yakl. 3 dk.) – Yapılacak işleri oluşturun, son tarih verin, işaretleyin; kişi üzerinde de.
- **Power Dialer: çağrı listelerini eritme** (7 adım, yakl. 6 dk.) – Akıllı listelerden veya etiketlerden bir çağrı listesi yapın, kişileri sırayla arayın, sonucu kaydedin, geri aramaları planlayın; rıza, “Rahatsız etmeyin” ve arama saatleri otomatik olarak gözetilir.
- **Ekip gelen kutusu: atama, erteleme, not alma** (13 adım, yakl. 7 dk.) – Kim ne yapıyor: görünümler, sorumlular, durum, erteleme, dahili notlar, yanıt süreleri ve yeni konuşmalar için kurallar.
- **Ekip takvimleri: Round Robin, sorular, ödeme, video** (13 adım, yakl. 8 dk.) – Randevuları ekibe dağıtın, soru sorun, randevu alınırken ödeme alın, video linkleri oluşturun ve yönlendirme formlarını kullanın.
- **Proje planlama: projeler, pano ve Gantt** (15 adım, yakl. 8 dk.) – Projeleri görevler, alt görevler ve bağımlılıklarla planlayın: liste, pano, takvim veya Gantt şeması olarak.
- **Zaman takibi: zamanlayıcı, haftalık çizelge, faturalandırma** (14 adım, yakl. 6 dk.) – Süreyi zamanlayıcıyla veya sonradan kaydedin, haftaları onaylayın, raporları inceleyin ve bunlardan fatura oluşturun.
- **Raporlar ve gösterge panelleri** (11 adım, yakl. 7 dk.) – Şablondan gösterge paneli, dönem ve filtreler, paylaşma, e-postayla gönderme ve kendi raporlarınızı oluşturma.
- **Firmalar** (12 adım, yakl. 6 dk.) – Görünümlü firma listesi, e-posta alan adına göre otomatik eşleştirme, ilişkileri gösteren firma sayfası ve yinelenen kayıtları birleştirme.
- **Özel nesneler ve ilişkiler** (14 adım, yakl. 7 dk.) – Araçlar veya sözleşmeler gibi kendi kayıt türleriniz: nesne oluşturucu, kayıtlar ve etiketli ilişkiler.
- **Özellikler ve gruplar** (12 adım, yakl. 5 dk.) – Kişiler, firmalar, fırsatlar ve özel nesneler için gruplar halinde, tür ve yardım metniyle özel alanlar ve ilişki etiketleri.
- **Wiki: bilgiyi ekipte kayda geçirme** (12 adım, yakl. 7 dk.) – Alanlar ve düzeyler halinde sayfalar; CRM'den canlı kartlar, kontrol listeleri, yorumlar, geçmiş ve paylaşım linkiyle.
- **Ekip sohbeti: hızlıca anlaşma** (9 adım, yakl. 6 dk.) – Kanallar, doğrudan mesajlar ve ileti dizileri; CRM'den kartlar, /aufgabe gibi komutlar ve AI ajanıyla.
- **Living Boards: istediğiniz gibi bir çalışma ortamı** (12 adım, yakl. 7 dk.) – Yapı taşlarından kendi ana sayfanızı oluşturun: sürükleyerek veya panoya ne görmek istediğinizi söyleyerek; geçmiş ve geri alma da var.
- **Diziler: yeni müşterilere birkaç adımda ulaşma** (11 adım, yakl. 7 dk.) – Kendi posta kutunuzdan: bekleme süreli e-postalar, görevler ve çağrılar; biri yanıt verir vermez dizi durur.
- **Kotalar, yinelenen kayıtlar ve erişim** (10 adım, yakl. 8 dk.) – Ekip için hedefler ve sıralama, yinelenen kişileri düzgünce birleştirme ve kimin hangi kayıtları göreceğini belirleme.

### Pazarlama

- **Kampanyalar ve bültenler** (11 adım, yakl. 7 dk.) – Etiketlere veya akıllı listelere e-posta ya da SMS bülteni; test gönderimi ve zamanlamayla.
- **E-posta pazarlaması: segmentler, testler ve teslim edilebilirlik** (13 adım, yakl. 8 dk.) – Daha çok açılma ve spam klasörüne daha az düşme için hazır şablonlar, davranışa göre hedef kitleler, A/B testleri, en uygun saatte gönderim ve teslim edilebilirlik.
- **E-posta tasarımcısı** (10 adım, yakl. 6 dk.) – Sürükle bırak ile güzel e-postalar: bölümler, bloklar, telefon önizlemesi, test e-postası.
- **Otomasyonlar (iş akışları)** (11 adım, yakl. 8 dk.) – Tetikleyici → işlemler: otomatik e-posta gönderin, etiket ekleyin, görev oluşturun, bekleyin, dallandırın.
- **Social Planner** (5 adım, yakl. 4 dk.) – Instagram, Facebook, LinkedIn ve benzerleri için gönderileri aylık takvimde planlayın.
- **Video stüdyosu** (8 adım, yakl. 5 dk.) – Uzun videolardan yapay zekanın seçtiği altyazılı kısa videolar: kontrol edin, uyarlayın ve Social Planner'da planlayın.
- **İlişkilendirme ve reklam** (9 adım, yakl. 6 dk.) – Müşteri adayları ve ciro nereden geliyor (UTM, kampanyalar, huniler), ayrıca Meta/Google Ads'ten aday başına maliyet ve ROAS.
- **Satış ortakları (ortaklık programı)** (8 adım, yakl. 5 dk.) – İş ortakları sizi kendi linkleriyle tavsiye eder; komisyonları onaylayıp ödersiniz.
- **İş akışları: adımları bulma ve ayarlama** (12 adım, yakl. 6 dk.) – 130'dan fazla işlem ve 140'tan fazla tetikleyici: arama ve yardım içeren seçim penceresi, her adım için form, konuya göre tetikleyiciler ve her tetikleyici için filtreler.
- **İş akışları: test, sürümler ve paylaşım** (9 adım, yakl. 5 dk.) – Örnek verilerle test edin, her adımın işlem günlüğünü okuyun, taslakları yayınlayın, sürümleri geri getirin ve iş akışlarını JSON olarak alıp verin.
- **Aday puanlama: MQL ve SQL** (12 adım, yakl. 7 dk.) – Uygun özellikler ve aktivite için puanlar, MQL ve SQL gibi eşikler, puan azalması ve kişide ile kişi listesinde görünen puan.
- **Canvas: çizme, planlama, tasarlama** (15 adım, yakl. 8 dk.) – Şekiller, oklar, notlar ve tasarımlarla sınırsız panolar; CRM'den canlı kartlar, AI ile çizim ve ortak çalışma.
- **Reklamlar: Meta ve Google** (15 adım, yakl. 8 dk.) – Facebook, Instagram ve Google kampanyalarını doğrudan HyperLevel içinde oluşturun, inceleyin, yönetin. Her şey duraklatılmış başlar, para ancak siz onaylayınca harcanır.
- **Webinarlar: otomatik kayıt ve satış** (15 adım, yakl. 8 dk.) – Belirlenen saatte bir video oynatın, kayıt toplayın, hatırlatın, soruları ve teklifi gösterin ve kimin ne kadar kaldığını görün.
- **Instagram ve Facebook'ta yorumdan DM'e** (9 adım, yakl. 6 dk.) – Yorumdaki bir anahtar kelimeye herkese açık yanıt verin, linki özelden gönderin ve kişiyi oluşturun.
- **İş akışlarında “Webhook alındı”** (10 adım, yakl. 6 dk.) – Mağazalardan, Typeform ve benzerlerinden webhook ile veri alın: gizli URL, test verileri, alan eşleştirme ve imza.

### Web siteleri, kurslar ve topluluk

- **Huni ve site oluşturma** (13 adım, yakl. 8 dk.) – Bloklardan açılış sayfaları ve eksiksiz web siteleri: canlı önizleme, SEO ve kendi alan adınızla.
- **Web sitesi oluşturucu: şablonlar, bölümler ve tasarım** (9 adım, yakl. 9 dk.) – 23 şablondan biriyle başlayın, sütunlu bölümleri sürükleyin, telefon ve tablet için ince ayar yapın, renkleri ve üst bilgiyi tüm site için bir kez belirleyin.
- **Koleksiyonlar, yönlendirmeler, erişilebilirlik ve istatistikler** (9 adım, yakl. 8 dk.) – Ekibi, projeleri veya ürünleri koleksiyon olarak yönetin, eski adresleri yönlendirin, sayfanın erişilebilirliğini kontrol edin ve ziyaretçilerin hangi adımda ayrıldığını görün.
- **Blog yazma** (6 adım, yakl. 5 dk.) – Kapak görselli Markdown yazıları: taslak, planlanmış veya yayınlanmış; RSS ve site haritasıyla.
- **A/B testleri** (5 adım, yakl. 5 dk.) – Bir sayfanın iki sürümünü birbirine karşı test edin: hedef, dağıtım oranı ve tek tıkla kazanan.
- **Formlar ve anketler** (14 adım, yakl. 8 dk.) – Alanları oluşturun, müşteri adaylarını CRM'e gönderin, iş akışı başlatın, siteye gömün; soru soru ilerleyen, puanlı ve hazır şablonlu formlar da mümkün.
- **Kurslar ve üye alanı** (14 adım, yakl. 9 dk.) – Kendi videonuz, modüller ve derslerle online kurslar; etiket, satın alma, iş akışı veya elle erişim; öğrenme yolları, kohortlar, tartışma ve analiz.
- **Topluluk** (15 adım, yakl. 10 dk.) – Kanalları, gönderileri, etkinlikleri, puanları ve sıralaması olan gruplar; herkese açık katılım sayfası, ücretli kademeler, rakamlar, meydan okumalar, canlı görüşmeler ve mesajlarla.
- **Quiz, ödevler ve sertifikalar** (10 adım, yakl. 8 dk.) – Bilgiyi sınayın, ödevleri değerlendirin, PDF ve doğrulama sayfası olan sertifikalar verin.

### Ciro

- **Faturalar ve teklifler** (15 adım, yakl. 7 dk.) – Fatura yazın, kesinleştirin, PDF/XRechnung olarak gönderin, ödemeleri kaydedin, iptal edin: GoBD uyumlu, teklifler ve aboneliklerle.
- **Ürünler ve satın alma linkleri** (7 adım, yakl. 5 dk.) – Fiyatlı hizmetler oluşturun ve Stripe ile order bump ve upsell dahil /buy/… satın alma sayfası olarak satın.
- **Stripe bağlama ve order bump'lar** (5 adım, yakl. 5 dk.) – Kartla, SEPA ile, Apple/Google Pay ile online ödeme: anahtarlar, webhook, test modu, order bump ve upsell.
- **Sözleşmeleri online imzalama** (5 adım, yakl. 4 dk.) – Yer tutuculu şablonlar, imza linki, sağlama toplamı ve işlem günlüğü.
- **Basit muhasebe: belgeler, kayıtlar, DATEV** (14 adım, yakl. 8 dk.) – Belgeleri toplayın, muhasebe kayıtlarını hazırlayın, bankayla mutabakat yapın ve her şeyi mali müşavire teslim edin; sertifikalı yazılımın yerini almaz.
- **Stok ve satın alma** (11 adım, yakl. 6 dk.) – Stok kalemleri, stok miktarları ve depolar, uyarılı asgari stok, tedarikçiye siparişler, sayım ve stok değerlemesi.
- **Kâr hesaplayıcı: elinizde ne kalıyor?** (15 adım, yakl. 8 dk.) – Fiyatları, müşteri sayısını, maliyetleri ve vergileri girin, her şeyden sonra ne kaldığını hemen görün: tablo, başabaş noktası, tahmin ve senaryolarla.
- **Taksitli ödeme: müşteriler taksitle öder** (8 adım, yakl. 5 dk.) – Bir ürüne taksit planı ekleyin, satın alma sayfasında sunun ve kimin ne kadar ödediğini görün.
- **İhtar takibi: ödenemeyen ve gecikmiş faturalar** (14 adım, yakl. 8 dk.) – Başarısız abonelik ödemelerini yakalayın, gecikmiş faturaların peşine düşün ve müşterilerin aboneliklerini kendileri yönetmesini sağlayın.
- **SEPA: ödeme sağlayıcısı olmadan doğrudan borçlandırma** (12 adım, yakl. 7 dk.) – SEPA talimatı alın, açık faturaları doğrudan borçlandırmayla tahsil edin, iade edilen borçlandırmaları kaydedin ve tedarikçiler için havale dosyaları oluşturun.
- **Teklifler: fırsattan imzaya** (11 adım, yakl. 8 dk.) – Fırsata kalem ekleme, seçenekli ve ön ödemeli teklif, online imza ve fatura.
- **Muhasebe: Lexware Office ve sevDesk** (6 adım, yakl. 4 dk.) – Kesinleştirilen faturalar kendiliğinden Lexware Office veya sevDesk'e gider, gelen ödemeler geri döner; isterseniz kazanılan fırsatlar da Google Ads'e iletilir.

### İtibar

- **Değerlendirme toplama** (7 adım, yakl. 4 dk.) – Değerlendirme isteği gönderin: 4–5★ Google'a gider, eleştiri içeride kalır; web sitesi için widget da var.
- **Google İşletme Profili** (5 adım, yakl. 4 dk.) – Profili bağlayın: tüm yorumlar, doğrudan yanıt, Google gönderileri yayınlama.

### Müşteri hizmeti ve destek

- **Destek talepleri: müşteri isteklerini işleme** (14 adım, yakl. 8 dk.) – Filtreleme, görünümler, destek talebi oluşturma, yanıtlama veya not alma, SLA takibi, ayrıca genel bakış ve ekibin iş yükü.
- **Bilgi bankası ve yardım merkezi** (11 adım, yakl. 6 dk.) – Kategoriler halinde yardım makaleleri yazın, yayınlayın ve herkese açık yardım merkezinde gösterin; yanıt yazarken öneri olarak da çıkar.
- **Anketler (CSAT ve NPS) ve sağlık puanı** (9 adım, yakl. 6 dk.) – Çözülen destek taleplerinden sonra memnuniyet, NPS anketiyle tavsiye ve tüm sinyallerden oluşan müşteri trafik ışığı.
- **Destek kurulumu: SLA'lar, ekipler ve atama** (12 adım, yakl. 10 dk.) – SLA hedefleri ve çalışma saatleri, destek talebi pipeline'ları, ekipler ve atama kuralları, E-posta → Destek talebi, yanıtlar, CSAT, portal ve sağlık puanı.

### Yapay zeka

- **Görüşmeleri analiz etme: özet, görevler, puan kartları** (9 adım, yakl. 6 dk.) – Kaydedilen çağrıları ve toplantı kayıtlarını yazıya döküp analiz edin: özet, görevler, duygu durumu, konuşma payı, dolgu sözcükler; puan kartlarıyla da değerlendirin.
- **AI asistanını kurma** (10 adım, yakl. 6 dk.) – Claude yanıt önerir, özetler, site sohbetiyle ilgilenir: kendi anahtarınız ve aylık limitle.
- **AI telefon ajanı** (6 adım, yakl. 5 dk.) – Claude çağrıları yanıtlar, randevu alır, mesaj kaydeder ve aktarır.
- **AI araçlarını bağlama (Codex, ChatGPT, Claude)** (10 adım, yakl. 5 dk.) – Codex, Claude Code, Cursor, ChatGPT ve Claude.ai doğrudan HyperLevel ile çalışır: kendi anahtarıyla veya giriş yaparak (OAuth).
- **Claude araçları (MCP)** (5 adım, yakl. 4 dk., ajans) – Claude ve benzerleri doğrudan HyperLevel ile çalışır: kişiler, fırsatlar, gelen kutusu, blog taslakları, raporlar.
- **AI ajanı** (10 adım, yakl. 5 dk.) – Her sayfada bir AI çalışanı: arar, özetler, oluşturur ve görevleri yapar; değişikliklerden önce onay ister.
- **AI sağlayıcıları (BYOK)** (8 adım, yakl. 4 dk.) – Kendi anahtarınızla her model: OpenAI, Anthropic, Gemini, OpenRouter, Groq, yerel modeller, fal.ai, kie.ai ve daha fazlası.
- **AI Studio: sohbette uygulama geliştirme (beta)** (5 adım, yakl. 3 dk.) – Kendi Claude, OpenAI veya OpenRouter anahtarınızla sohbette küçük uygulamalar ve web siteleri yapın, önizlemede kontrol edin ve kendi adresinde yayınlayın.
- **Yapay zeka stüdyosu: görsel, video ve ses** (12 adım, yakl. 5 dk.) – Kendi AI sağlayıcınızla (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) her modelle görsel, video, müzik ve ses üretin.
- **Atölye: istekleri yaptırma** (15 adım, yakl. 6 dk.) – İstek plana, onayınızdan sonra da bir kuruluma veya size özel bir eklentiye dönüşür; önce yalnızca sizin için.
- **Pazaryeri: eklenti keşfetme ve yükleme** (8 adım, yakl. 4 dk.) – Kategori, arama, canlı önizleme ve değerlendirmelerle eklentiler; net bir yetki listesiyle yüklenir.
- **Ses ve konuşma tanıma** (10 adım, yakl. 6 dk.) – Telefon ajanı ve AI ajanı için kendi sesiniz, mikrofon tuşu, sesli mesajın metne dökülmesi: kendi sağlayıcınızla (ElevenLabs, OpenAI, Deepgram, yerel …).
- **AI ile iş akışı oluşturma** (8 adım, yakl. 5 dk.) – Bir akışı günlük dille anlatın, öneriyi kontrol edin ve taslak olarak kaydedin.

### Ayarlar ve kanallar

- **Telefon menüsü, zamanlamalar ve çağrı kuyrukları** (9 adım, yakl. 7 dk.) – Arayanları bir anonsla karşılayın, tuşlamayla yönlendirin, açılış saatlerini ve resmi tatilleri gözetin, gruplarda ve kuyruklarda çaldırın ve akışı önceden test edin.
- **Numara satın alma, atama ve kaynağa göre çağrılar** (5 adım, yakl. 6 dk.) – Twilio'dan telefon numarası satın alın ve bırakın, her numaraya bir hedef verin, kampanya başına takip numaraları ve web sitesi için havuz numaraları; kaynağa göre çağrı analiziyle.
- **Posta kutusu bağlama: Gmail ve Outlook** (12 adım, yakl. 5 dk.) – Gmail veya Outlook'u doğrudan bağlayın: e-postalar gelen kutusunda; HyperLevel'den aynı ileti dizisinde yanıtlama, arşivleme, etiketler, taslaklar ve zamanlı gönderim.
- **Mekan modu ve XR: bakış, kıstırma hareketi ve başlıkla çalışma** (9 adım, yakl. 5 dk.) – Vision Pro, Quest ve Android XR için büyük hedefler, başlığın dev ekranında yan yana dört sayfa ve mekanda süzülen paneller olarak panolar.
- **Hesabınızı güvene alma** (6 adım, yakl. 4 dk.) – Şifre, iki faktörlü giriş, giriş yapılmış cihazlar ve açık/koyu görünüm.
- **Görünümü özelleştirme** (11 adım, yakl. 5 dk.) – Tema, vurgu rengi, bölüm renkleri, dar kenar çubuğu, simge paketi ve menüde hangi bölümlerin duracağı.
- **Uygulama ve anlık bildirimler** (5 adım, yakl. 3 dk.) – HyperLevel uygulamasını yükleyin; mesajlar, web sitesi kesintileri, görevler ve ödemeler için anlık bildirim alın.
- **Ayarlar: temel bilgiler** (11 adım, yakl. 7 dk.) – Firma bilgileri, e-posta ve SMS gönderimi, fatura bilgileri, özel alanlar ve etiketler, API.
- **Rıza ve hukuk** (11 adım, yakl. 8 dk.) – Kanıtlanabilir rıza alma, çerez bandı, yasal metinler ve Alman hukukuna göre sipariş sayfası: taslak niteliğindedir, hukuki danışmanlık değildir.
- **Kanallar: WhatsApp, Messenger, Instagram** (5 adım, yakl. 5 dk.) – WhatsApp, Messenger ve Instagram mesajları gelen kutusuna düşsün diye Meta uygulamasını bağlayın.
- **Diğer kanallar: Telegram, Discord, Slack, anlık bildirim** (7 adım, yakl. 6 dk.) – Telegram botu, Discord topluluğu, ekip için Slack ve kişilere tarayıcı bildirimi bağlayın.
- **Telefon sistemi ve tarayıcı telefonu** (5 adım, yakl. 6 dk.) – Twilio'yu bağlayın; yönlendirme, çalışma saatleri, sesli mesaj ve tarayıcıdan telefon etme.
- **Site sohbeti** (5 adım, yakl. 3 dk.) – Her web sitesi için sohbet baloncuğu: mesajlar gelen kutusuna düşer, isterseniz AI asistanı yanıtlar.
- **Ekip ve erişim** (6 adım, yakl. 4 dk., ajans) – Çalışan ve müşteri girişleri oluşturun, bölüm bazında yetki verin, 2FA'yı sıfırlayın.
- **Bulut hesabınız** (11 adım, yakl. 5 dk.) – Yalnızca barındırılan hesaplar için: paket ve faturalar, ekip, kullanım, veri dışa aktarma ve hesabı silme.
- **Veri taşıma: eski aracınızdan buraya** (14 adım, yakl. 7 dk.) – Mailchimp'ten sevDesk'e 24 araçtan kişileri, fırsatları, destek taleplerini, projeleri, wiki sayfalarını, tabloları, formları, randevuları ve daha fazlasını önizleme, deneme ve geri alma ile taşıyın.
- **E-posta teslimatını kontrol etme** (9 adım, yakl. 5 dk.) – Gönderen alan adınızın SPF, DKIM, DMARC ve MX kayıtlarını kontrol edin, eksik DNS kayıtlarını Almanca talimatla kopyalayın; böylece kampanyalar spam'e düşmez.
- **Bilgi belleği (Cognee)** (9 adım, yakl. 5 dk.) – Wiki, notlar, destek talepleri ve benzerlerinden oluşan bir bilgi grafiğini sorgulayın: yalnızca alt hesabınızın açıkça paylaştığı verilerle, karartma ve silme desteğiyle.
- **Entegrasyon kataloğu ve uygulamalar** (7 adım, yakl. 4 dk.) – Nelerin bağlı olduğu ve daha nelerin mümkün olduğu: durumu, talimatı ve kuruluma doğrudan geçişiyle tüm entegrasyonlar.
- **Composio: 250'den fazla uygulama bağlama** (9 adım, yakl. 6 dk.) – Slack, HubSpot, Shopify, Google Sheets ve benzerlerini Composio üzerinden bağlayın, iş akışlarında kullanın, uygulama olaylarını alın, AI ve MCP'ye açın.
- **Nango: kendi OAuth uygulamalarınızla bağlantı** (7 adım, yakl. 5 dk.) – Nango üzerinden yüzlerce API bağlayın: ajans her sağlayıcı için bir kez OAuth uygulaması kurar, alt hesaplar yalnızca “Bağla” seçeneğine tıklar.
- **Araç olarak harici MCP sunucuları** (8 adım, yakl. 6 dk.) – GitHub, Notion, Linear, Zapier ve benzerlerini MCP ile bağlayın: araçları onaylayın, iş akışlarında ve AI ajanında kullanın, Claude ile Codex'e aktarın.
- **Zapier, Make ve n8n (REST hook'ları)** (7 adım, yakl. 5 dk.) – Her araca ayrı API anahtarı, REST hook ile anında tetikleyiciler, teslimat günlüğü ve API referansı.
- **HubSpot'tan veri taşıma** (8 adım, yakl. 5 dk.) – Kişileri, firmaları, fırsatları, notları, görevleri, aktiviteleri ve destek taleplerini HubSpot'tan alın: deneme çalıştırması ve ilerleme göstergesiyle.
- **Telefon uygulaması ve widget'lar** (7 adım, yakl. 4 dk.) – Android uygulamasını yükleyip eşleştirin, eşleştirilen cihazları yönetin, widget'lar ve bildirimler.
- **iPhone ve iPad: uygulama olarak HyperLevel** (9 adım, yakl. 4 dk.) – Ana ekrana ekleyin, bildirimleri ve simge üzerindeki sayıyı açın; iPad görünümü ve klavye kısayolları.

### Ajans ve işletim

- **Personel: izinler, çalışanlar** (13 adım, yakl. 7 dk.) – İzin isteyin ve onaylayın; ekip takvimi, korumalı maaş alanları olan çalışan verileri, işe giriş ve işten çıkış kontrol listeleri.
- **Ajansa genel bakış** (7 adım, yakl. 5 dk., ajans) – Metrikleri ve web sitesi durumuyla tüm projeler; projeler arası kişiler, fırsatlar, görevler ve belgeler.
- **Müşteriler ve snapshot'lar** (5 adım, yakl. 4 dk., ajans) – Saniyeler içinde yeni müşteri: başlangıç paketinden alt hesap, müşteri girişi, kendi markanız.
- **SaaS modu** (5 adım, yakl. 5 dk., ajans) – Alt hesapları abonelik olarak satın: paketler, kayıt sayfası, limitler, ajansın Stripe hesabı üzerinden ödemeler.
- **Bulut işletimi** (12 adım, yakl. 7 dk., ajans) – Barındırılan sürümü işletme: metrikler, müşteriler, fiyatlar, adil kullanım, ödenemeyen faturalar, Stripe ve yasal metinler.
- **White label ve alan adları** (7 adım, yakl. 5 dk., ajans) – Kendi adınız, logonuz, renginiz ve uygulama alan adınız; müşteri web siteleri için alan adları.
- **Giriş: SSO, geçiş anahtarları ve kurallar** (7 adım, yakl. 6 dk., ajans) – Ekip ve müşteriler nasıl giriş yapar: Google, Microsoft, GitHub, Apple, kendi SSO sağlayıcınız, geçiş anahtarları, e-posta linki; yeni hesaplar ve 2FA için kurallarla.
- **Entegrasyonlar: OAuth, posta kutuları, Postiz** (5 adım, yakl. 5 dk., ajans) – Takvimler ve Google profili için Google/Microsoft uygulamaları, IMAP posta kutusu senkronizasyonu ve Social Planner.
- **Todoist senkronizasyonu** (5 adım, yakl. 3 dk., ajans) – Tüm projelerin görevlerini Todoist hesabınızla iki yönlü senkronize edin.
- **Supabase aynası** (5 adım, yakl. 3 dk., ajans) – Projeler, kişiler, fırsatlar, görevler, faturalar ve belgeler sürekli olarak Supabase'inize.
- **İşletim: yedekler, işlem günlüğü, arızalar** (6 adım, yakl. 6 dk., ajans) – Yedek alın, işlem günlüğünü okuyun, sunucu kaynaklarını kontrol edin ve bir web sitesi çöktüğünde ne yapacağınızı öğrenin.
- **Ortaklık linkleri** (5 adım, yakl. 2 dk., ajans) – Sağlayıcılara giden “Hesap oluştur” linkleri: ortaklık linklerini değiştirin, tek tek veya tümden kapatın ve tıklamaları görün.
