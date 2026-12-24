[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · [Français](academy.fr.md) · [Português](academy.pt.md) · [Italiano](academy.it.md) · **Türkçe** · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Akademi: rehberli turlar

**Akademi** (*Akademi* menü öğesi, en altta *Ayarlar* öğesinin üstünde) herkese firmayı uygulamayla yönetmeyi doğrudan gerçek arayüzde öğretir. Tur ilgili alanı veya butonu vurgular, bir iki cümleyle açıklar, neye tıklayacağınızı veya ne yazacağınızı söyler, siz yapana kadar (veya “İleri” seçeneğine tıklayana kadar) bekler ve devam eder. Gerekirse birkaç sayfa boyunca ilerler.

![Akademi ve süren bir tur: ilk adım, 14 bölümlük tam kılavuzu gösteriyor](assets/academy.png)

<a id="what-is-included"></a>
## Neler var

- **“Firmayı devralma” tam kılavuzu:** Devralacak kişi için 14 bölüm, toplamda yaklaşık beş saat. Her bölüm tek başına yapılabilir ve istendiği zaman kaldığı yerden sürdürülebilir: Erişim ve güvenlik → Ajansa genel bakış → Günlük rutin (destek talepleri ve kendi gösterge panelinizle) → Müşteriler ve projeler (firmalar, özel nesneler ve özelliklerle) → Pazarlama (aday puanlama ve pazarlama gösterge paneliyle) → Siteler ve huniler → Kurslar ve topluluk → Ciro → İtibar → Müşteri hizmeti ve destek → Yapay zeka → Ayarlar ve entegrasyonlar (entegrasyon kataloğu, Zapier/Make/n8n, HubSpot içe aktarma ve Android uygulamasıyla) → İşletim → Kapanış kontrol listesi.
- **“HyperLevel ile firmanızı yönetin” kursu:** Kendi firmasını uygulamayla yöneten kurucular için on ders (firma kurulumu, satış, pazarlama, müşteri hizmeti, finans, projeler ve zaman, yapay zeka ve otomasyon, metrikler ve haftalık rutin, gizlilik ve uyumluluk, ölçekleme). Her derste gerçek arayüzde 10 dakikalık bir görev vardır. Kursun Akademi'de kendi grubu ve rozetleri bulunur. Basılı sürüm: [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (`web/src/tour/company-course.ts` aracılığıyla `web/src/tour/content/company.ts` dosyasından üretilir). Ona eşlik eden işletme el kitabı: [company-playbook.md](company-playbook.md).
- **Modül turları:** 110'dan fazla tur, her bölüm için 5–15 adımlık birer tur. On gruba ayrılır: İlk adımlar, Müşteriler ve günlük işler, Pazarlama, Web siteleri, kurslar ve topluluk, Ciro, İtibar, Müşteri hizmeti ve destek, Yapay zeka, Ayarlar ve kanallar, Ajans ve işletim. Adım sayısı ve süreyle birlikte tam liste [el kitabının ekinde](handbook.md#appendix-all-module-tours) ve Akademi'nin kendisinde yer alır.
- **Sağ üstteki “?”:** Her sayfada bulunur: tam olarak o sayfaya uyan turlar, “Devam et” ve tam kılavuz.
- **İlerleme ve rozetler:** Her kişi için sunucuda saklanır: başlatılan turlar, tamamlanan turlar (✓), son adım. Sayfayı yenilerseniz süren tura hemen geri dönersiniz.
- **Alıştırma firması** (yalnızca ajans): Uydurma kişiler (ve firmaları), fırsatlar, görevler, bir randevu, bir form, bir web sitesi, ürünler, bir fatura, bir kampanya, bir iş akışı, iki destek talebi, bir yardım makalesi, iki kaydı olan “Projeler” özel nesnesi, ilişki etiketleri ve bir aday puanlama modeli içeren ayrı bir “Alıştırma firması (Akademi)” alt hesabı (tüm e-postalar `…@example.com`). Burada e-posta ve SMS “Yalnızca kaydet” olarak ayarlıdır, hiçbir şey gönderilmez. Alıştırmalı turlar başlarken oraya geçmeyi önerir. Firmayı Akademi'den oluşturup silebilirsiniz. İçindeyken üstteki sarı bir uyarı her şeyin yalnızca alıştırma olduğunu hatırlatır.
- **Devir durumu** (yalnızca ajans): Nelerin kurulu, nelerin eksik olduğunu (e-posta/SMS gönderimi, fatura bilgileri, kanallar, telefon sistemi, tarayıcı telefonu, AI asistanı, AI telefon ajanı, Stripe, Google, site sohbeti, Social Planner, destek: atama, destek posta kutusu, yardım merkezi ve sorumlusu olmayan açık destek talepleri, HubSpot'tan taşıma, white label, alan adları, OAuth, posta kutuları, Supabase, Todoist, SaaS, yedekler, ajans anahtarları, eşleştirilmiş telefonlarıyla Android uygulaması), **kimlerin erişimi olduğunu** (2FA durumuyla) ve **açık maddeleri** (2FA'sı olmayan yöneticiler, eksik zorunlu kurulumlar, çalışmayan web siteleri, gecikmiş görevler) gösterir. Mevcut durum uç noktalarından okur. Şifreler, token'lar ve anahtarlar asla gösterilmez.
- **El kitabı:** Tam kılavuzun tamamı belge olarak (*Akademi → El kitabı*), yazdırmak veya “PDF olarak kaydet” için. Aynı sürüm Markdown olarak [handbook.md](handbook.md) dosyasında da vardır (Almanca: [handbook.de.md](handbook.de.md)). Uygulamada arayüz dilini izler.
- **Uygulama içi kılavuzlar:** Her turun sonunda “Daha fazlası” linki, `docs/` klasöründeki ilgili kılavuzu doğrudan uygulamada açar (yalnızca giriş yapmış kullanıcılar; müşteri girişleri sunucu ayrıntısı içermeyen kılavuzları görür).

<a id="getting-started"></a>
## İlk adımlar

Akademi ihtiyaç duyduğunuz yerde önünüze gelir:

- **“10 dakikada hazır olun – Akademiyi başlatın” karşılama kartı:** İlk tur (“Yolunuzu böyle bulursunuz”) tamamlanana kadar ana sayfada (gösterge paneli ve ajans genel bakışı) görünür. Demoda her zaman görünür, çünkü tüm ziyaretçiler aynı girişi paylaşır. ✕ kartı bu tarayıcıda gizler. Yeni girişler kartı basit modun “Ne yapmak istiyorsunuz?” penceresinin üstünde de görür. “Akademiyi başlat” seçilen hedefleri devralır ve turu açar.
- **“Öğren” / “Turu başlat”:** Ana bölümlerin boş görünümlerinde (kişiler, konuşmalar, takvim, formlar, siteler ve huniler, iş akışları, kampanyalar), gösterge paneli, ajans ve ayarların sayfa başlığında ve demo şeridinde (“Rehberli turu başlat”) bulunur. Link sayfaya uyan turu başlatır. Uygun tur yoksa Akademi'yi açar.
- **“?” yardım menüsü:** İlk tur tamamlanana kadar “Öğrenin: 10 dakikada hazır olun” öğesini gösterir.
- **Menü:** Basit modda *Akademi*, sabit öğelerden biridir (gösterge paneli, konuşmalar, kişiler, takvim ve görevlerin yanında).

Teknik olarak: `web/src/tour/learn.tsx` (küçüktür, tur motorunu ancak tıklanınca yükler; `Empty` bunun için `learn` özelliğine sahiptir) ve `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Akademi'yi kullanma

- **İleri / Geri** turda sayfa çevirir. **Atla** tam kılavuzda sonraki bölüme geçer (diğer durumlarda turu bitirir). **✕** veya **Esc** turu duraklatır, ilerlemeniz korunur. Açık bir pencere varsa Esc önce o pencereyi kapatır.
- 👉 işaretli adımlar sizi bekler: bir tıklama, bir giriş, sayfa değişimi veya başarı mesajı (“Kaydedildi”). “İleri” her zaman çalışır.
- **Benim yerime yap** bazı adımlarda örnek bir değer doldurur (örn. bir ad). Yalnızca zararsız girişler için kullanılır, gönderme veya silme sırasında asla.
- Telefonda açıklama altta bir şerit olarak görünür. Gerektiğinde menü tur için kendiliğinden açılır.
- Müşteri girişleri yalnızca kullanabildikleri bölümlerin turlarını ve adımlarını görür. Ajans turları ve adımları yalnızca yöneticilere görünür.

<a id="for-developers"></a>
## Geliştiriciler için

- Turlar `web/src/tour/content/*.ts` içinde düz veridir (tipler `web/src/tour/types.ts` dosyasında), motor `web/src/tour/engine.tsx`, sayfa `web/src/pages/Academy.tsx`, sunucu tarafı `server/modules/academy.ts` dosyasındadır.
- Bir adım, `data-tour="key"` ile bir öğeyi gösterir (`Link`, `Field`, `Stat`, `Check` ve `Empty` üzerinde `tour` özelliğiyle). Kendiliğinden hazır olanlar: `nav-<route>` (menü), `tab-<key>` (her sekme), `page-head` / `page-title` / `page-actions` (sayfa başlığı), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Yalnızca öznitelik ekleyin, düzeni asla değiştirmeyin.
- Adım türleri: `info`, `click` (öğeye tıklandıktan sonra devam eder), `navigate` (`to`: rota; `to: 'forms/'` = herhangi bir alt sayfa), `fill` (bir değer bekler; seçim listesinde `demo.fill` içindeki seçeneği), `wait` (`toast`, `appear` veya `route`). `route` adımdan önce sayfayı açar, `optional` öğenin eksik olmasına izin verir (bu durumda `missing` açıklar), `admin`/`perm` adımları gizler, `demo` “Benim yerime yap” işlevidir.
- `tests/academy.test.ts` her hedefin kodda `data-tour` olarak bulunduğunu, rota ve sekmelerin gerçek olduğunu, kılavuz linklerinin var olan başlıklara gittiğini ve `docs/handbook.md` / `docs/handbook.de.md` dosyalarının güncel olduğunu (her metin için `web/src/tour/handbook.en.ts` içinde İngilizce bir satırla) denetler. Sayfalar, `web/src/main.tsx` içindeki tüm `case '…':` satırlarıdır (menü öğesi olmayanlar da dahil, örn. `properties`). Bölümlerin numarası değişirse ID'leri de değişir; `server/modules/academy.ts` içindeki bir migration kayıtlı ilerlemeyi taşır (bkz. `002-journey-service-chapter`). Tam kılavuzda değişiklik yaptıktan sonra el kitabını yeniden üretin:

  ```
  npm run docs:gen
  ```

### API

| Yöntem | Yol | Amaç |
| --- | --- | --- |
| GET | `/api/academy` | Tur başına ilerleme, süren tur, alıştırma firması |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}`: konumu kaydeder; `active` = sürüyor (yenilemeden sonra devam eder) |
| DELETE | `/api/academy/tours/:id` | Bir turu sıfırlar |
| DELETE | `/api/academy/active` | Artık süren tur yok |
| POST / DELETE | `/api/academy/sandbox` | Alıştırma firmasını (demo verilerle) oluşturur / siler, yalnızca yöneticiler |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | `docs/` klasöründeki kılavuzlar (yöneticiler tümünü, müşteri girişleri bir bölümünü görür) |
