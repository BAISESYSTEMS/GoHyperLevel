[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · **Türkçe** · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Atölye, eklentiler ve Pazaryeri

Kullanıcıların gönderdiği istekleri AI ajanları hayata geçirir. Sonuç önce yalnızca isteği gönderen kişiye (veya alt
hesaba) açılır, iyi olduğu görülürse herkese.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- **Atölye** (`/app/werkstatt`), isteklerin hayata geçirildiği yerdir. Bir istekte (veya *İstek gönder* penceresinin son
  ekranında) *Yaptır* butonuna tıklandığında yapay zeka bir plan önerir, talep sahibi planı onaylar ve yapım başlar.
  İşlem günlüğü, maliyet takibi ve alt hesap başına aylık bütçe de buna dahildir.
- **Pazaryeri** (`/app/marktplatz`), eklentilerin keşfedildiği ve yüklendiği yerdir: kategoriler, arama, ekran
  görüntüleri, puanlar, yükleme sayıları, yetki onayı ekranları, güncellemeler ve kaldırma.
- **Eklentiler**, sandbox içinde çalışan küçük uygulamalardır: menüde bir sayfa, kişi veya fırsat sayfasında bir panel,
  gösterge panelinde bir widget, bir iş akışı işlemi veya zamanlanmış bir iş.

Her iki ad da tek bir sabitte tutulur: [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts).
Adları orada değiştirirseniz sunucu mesajları ve web uygulaması da yeni adları kullanır. Arayüzün kaynak dili
Almancadır; bu sayfada Türkçe arayüzdeki adlar kullanılır.

- [Ekran görüntüleri](#screenshots)
- [Mimari](#architecture)
- [Politika, onay ve bütçe](#policy-approval-and-budget)
- [Model kontrolü ve düşünme seviyesi](#model-gate-and-denkstufe)
- [Güvenlik ağı](#sicherheitsnetz)
- [Ajan sohbetinde](#in-the-agent-chat)
- [Lisans: AGPL çekirdeği ve Pro](#license-agpl-core-and-pro)
- [Güvenlik modeli](#security-model)
- [Elle eklenti yazma](#writing-a-plugin-by-hand)
- [Pazaryeri](#marktplatz)
- [Seviye 3: çekirdek özellikler ve feature flag'ler](#stage-3-core-features-and-feature-flags)
- [MCP araçları ve ajan](#mcp-tools-and-the-agent)
- [Yapılandırma](#configuration)
- [Canlı smoke test](#live-smoke-test)
- [Atölyeyi nasıl test edersiniz](#so-testest-du-die-werkstatt) (test edenler için kılavuz)

<a id="screenshots"></a>
## Ekran görüntüleri

| | Açık | Koyu | Telefon |
| --- | --- | --- | --- |
| Yapım planı (ne oluşturulacağı, yetkiler, maliyet) | [![Plan](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Plan, koyu](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Plan, telefon](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Çalışan bir eklenti (Fırsat trafik lambası, sandbox'lı iframe) | [![Eklenti](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Eklenti, koyu](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Eklenti, telefon](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| Pazaryeri | [![Pazaryeri](assets/marktplatz.png)](assets/marktplatz.png) | [![Pazaryeri, koyu](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Pazaryeri, telefon](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

Güvenlik ağı ve ajan sohbeti (`scripts/werkstatt-safety-screenshots.ts` ile hazırlandı; yanıtları önceden yazılmış bir
yapay zeka ve kurgusal demo verileriyle):

| | Açık | Koyu | Telefon |
| --- | --- | --- | --- |
| Ajan sohbeti: kart olarak plan, kişi kendi butonuyla onaylar | [![Sohbette plan](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Sohbette plan, koyu](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Sohbette plan, telefon](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Ajan sohbeti: bitti; sandbox'lı önizleme ve Aç / Değiştirt / Sil butonları | [![Sohbette biten yapım](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Sohbette biten yapım, koyu](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Sohbette biten yapım, telefon](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Ajan sohbeti: “kartları daha belirgin yap” → değişiklik özetiyle sürüm 2 | [![Sohbette değişiklik](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Sohbette değişiklik, koyu](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Sohbette değişiklik, telefon](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Yayınlama penceresi: inceleme ve ikinci görüş yan yana | [![Yayınlama](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Yayınlama, koyu](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Yayınlama, telefon](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Mühürleri ve değişiklik özetiyle sürümler | [![Sürümler](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Sürümler, koyu](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Sürümler, telefon](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| Model kontrolü izin vermiyor (gündelik bir model bağlı) | [![Model kontrolü](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Model kontrolü, koyu](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Model kontrolü, telefon](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Politika: Atölye için en düşük model | [![Model politikası](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Model politikası, koyu](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Model politikası, telefon](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| AI sağlayıcıları → Düşünme seviyesi | [![Düşünme seviyesi](assets/ai-effort.png)](assets/ai-effort.png) | [![Düşünme seviyesi, koyu](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Düşünme seviyesi, telefon](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

Diğer görüntüler: canlı önizlemesiyle bir eklentinin ayrıntı sayfası ([görsel](assets/marktplatz-detail.png)), işlem
günlüğüyle tamamlanmış bir talep ([görsel](assets/werkstatt-build-done.png)) ve politika ekranı
([görsel](assets/werkstatt-policy.png)). Bunları kurgusal bir demo kurulumundan `scripts/werkstatt-screenshots.ts`
oluşturur (yanıtları önceden yazılmış yapay zeka, anahtar gerekmez; bkz. [Yapılandırma](#configuration)).

<a id="architecture"></a>
## Mimari

Her şey ayrı modüllerde durur. Mevcut özellik modüllerine birkaç küçük hook dışında hiçbir şey eklenmedi
(`app.services`, bir koruma listesi, iş akışı işlemlerinin kayıt listesi).

| Modül | Görevi |
| --- | --- |
| `modules/werkstatt.ts` | Yapım: analiz → plan → yetki onayı → (yönetici onayı) → oluşturma; işlem günlüğü, ilerleme, maliyet, uygulama içi bildirimler, politika, deneme çalıştırması |
| `modules/plugins.ts` | Eklenti kayıtları (sürümler, yüklemeler, paylaşım kapsamları), köprü rotası, yalıtılmış arayüz rotaları, `plugin_action` iş akışı işlemi, iş zamanlayıcısı, dışa/içe aktarma |
| `modules/marktplatz.ts` | Katalog, yetki onayıyla yükleme, güncellemeler, değerlendirmeler, ekran görüntüleri, AI güvenlik incelemesi ve yayınlama |
| `modules/werkstatt-core.ts` | Seviye 3: teknik tanım (spesifikasyon) + kodlama ajanı için GitHub issue'su, durum takibi, “çekirdeğe dahil” |
| `modules/werkstatt-tools.ts` | MCP araçları ve ajana verilen ipucu |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` ve yönetici ekranı |
| `modules/ai-effort.ts` | `aiRun` ve ajan sohbeti için düşünme seviyesi ayarları (ajans varsayılanı, yetenek başına, alt hesap başına) |
| `modules/license.ts` | `app.services.license.has('pro')`: lisans sistemi gelene kadar her zaman evet diyen bir stub |
| `services/werkstatt/*` | Saf mantık: manifest, statik kontroller, köprü, sandbox çalıştırıcısı, bildirimsel adımlar, üretim prompt'ları, politika, sağlık, model kontrolü (`modelgate.ts`, `models.ts`), imzalama (`signing.ts`, `trust.ts`), ikinci görüş, sürüm farkı ve mühürler |
| `services/ai-effort.ts` | Hangi modelin hangi düşünme seviyesini desteklediği ve her sağlayıcıya ne gönderildiği |
| `web/src/werkstatt/ChatCards.tsx` | Ajan sohbetinin kartları (plan, canlı ilerleme, önizleme, fark); yalnızca gerektiğinde yüklenen ayrı bir parça (lazy chunk) |

**İki yapım seviyesi.** Yapay zeka hangisinin gerektiğine her istek için ayrı karar verir. Bunun için
`app.services.aiRun` ve yapılandırılmış çıktı kullanılır; bu yüzden Anthropic, OpenAI ve OpenRouter gibi OpenAI uyumlu
her bağlantıyla çalışır:

1. **Seviye 1 “Kurulum”**: kod yoktur. Mevcut yapı taşlarından oluşan bir plan, normal API üzerinden talep sahibi adına
   ve yalnızca onun alt hesabında uygulanır: iş akışları (taslak olarak), özel alanlar, özel nesneler, özellikler,
   raporlar, gösterge panelleri, kullanıcının kendi AI ajanları (yalnızca kendisine açık), şablonlar, formlar,
   pipeline'lar, etiketler. Her şey geri alınabilir.
2. **Seviye 2 “Mini uygulama”**: bir eklentidir, yani manifest + arayüz + isteğe bağlı sunucu mantığı. Yapay zeka
   güvenilmeyen bir yazar sayılır: çıktısı ayrıştırılır, doğrulanır, statik olarak kontrol edilir ve sandbox içinde öz
   testten geçer. Sorunlar modele geri gider (politikadaki *AI düzeltme turları* kadar, varsayılan 2). Yine olmazsa
   yapım okunabilir bir mesajla durur. İşlem günlüğü saklanır.

**Bir talebin yaşam döngüsü:** `planning` → `planned` (plan: ne oluşturulacağı, yetkiler, tahmini maliyet) →
`awaiting_approval` (yalnızca politika istiyorsa) → `building` → `done` | `failed`. Diğer bitiş durumları `cancelled`,
`rejected` ve `undone`. Yapım sürerken adım adlarını gösteren bir ilerleme satırı görünür (“Adım 2 / 3: …”, “Eklenti
elden geçiriliyor (deneme 2 / 3)”); sayfa, durumu 1,5 saniyede bir sorgular.

**Bildirimler.** Plan hazır, onay gerekiyor, onaylandı/reddedildi, bitti/başarısız: her biri için uygulamada bir
bildirim (Atölye sayfasındaki şerit, menü öğesinin altındaki rozet) ve bir push bildirimi gelir; birinin beklediği
kararlarda ayrıca e-posta gönderilir. Onay isteği tüm yöneticilere gider: push bildiriminde *Onayla* / *Reddet*
butonları, e-postada iki link vardır (`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Linkler talebi
yalnızca **açar**; plan ve bir onay penceresi görünür. Bir linke veya bildirimdeki bir butona basmakla hiçbir karar
verilmiş olmaz. `werkstatt` push türü, diğer türler gibi kullanıcı bazında kapatılabilir. E-postalar,
*Hatalar ve istekler* bölümündeki “Ekip yanıt verdiğinde veya durum değiştiğinde e-posta” anahtarını dikkate alır. Bir
alt hesaba ait talepler ve alarmlar telefon uygulamasının bildirim akışına da düşer (`/api/mobile/feed`, olay türü
`werkstatt`); bu türü tanımayan uygulama sürümleri onu atlar.

**Eklentinin yaşam döngüsü.** Her eklentinin, değişiklik notlarıyla birlikte sürümleri vardır (`1.0.0`, `1.0.1`, …). İlk
sürüm **özel** başlar (yalnızca yazarına açık). *Değiştirt*, sohbetteki geri bildirimden yeni bir sürüm oluşturur (önce
tahmini maliyet gösterilir); eski sürümler kalır ve geri getirilebilir. Aktif sürümden daha fazla yetki isteyen bir
sürüm, etkinleşmeden önce yeniden yetki onayı ister. Paylaşım kapsamları: `private` → `location` (alt hesap) → `agency`
(tüm alt hesaplar, yalnızca yöneticiler) → `marketplace` (yalnızca yöneticiler, güvenlik incelemesinden sonra).

<a id="policy-approval-and-budget"></a>
## Politika, onay ve bütçe

*Atölye → Politikalar* (yalnızca yöneticiler; ajans genelinde geçerlidir, `agency_settings` içinde saklanır).
Varsayılanlar güvenlidir:

| Ayar | Varsayılan | Anlamı |
| --- | --- | --- |
| Kimler yaptırabilir? (`who`) | `admins` | `admins`, `team` (“Ayarlar” yetkisi olan kişiler) veya `everyone` (bir alt hesabın tüm kişileri) |
| Ayrıca izin verilen kişiler / alt hesaplar (`allow_users`, `allow_locations`) | boş | Yalnızca izin ekler: bu kişiler (veya bu alt hesaplardaki herkes), `who` ayarı `admins` olsa bile yaptırabilir. Daha geniş bir `who` ayarını asla daraltmaz. |
| Onay (`approval`) | açık | Yönetici olmayanların yapımları bir yöneticinin onayını bekler |
| Bütçe (`budget_usd`, `budgets`) | alt hesap başına ayda 5 $ | Atölyenin tüm AI maliyetleri (planlar, yapımlar, değişiklikler, incelemeler, tanımlar) sayılır; bütçe tükendiğinde yeni bir şey başlamaz. Alt hesaba özel tutar girilebilir. |
| AI düzeltme turları (`repair_rounds`) | 2 | Modelin kullanılamaz bir yanıtı veya başarısız bir kontrolü kaç kez düzeltebileceği (0–4) |
| Sunucu mantığı (`server_logic`) | `script` | `script` (sandbox), `declarative` (yalnızca adımlar) veya `off` |
| Dış host'lar (`allowed_hosts`) | yok | Bir eklentinin görsel, yazı tipi, betik ve bağlantılar için manifestinde belirtebileceği host'lar |
| Acil kapatma (`kill`) | 10 dakikada 10 hata ve ≥ %50, ya da ≥ 10 çağrıda ortalama 8000 ms | Bkz. [Acil kapatma](#kill-switch) |
| En düşük model (`model_gate`) | açık, dört ailenin tümü, yeni sürümler, seviye 1 normal modelle | Bkz. [Model kontrolü](#model-gate-mindest-modell) |
| İkinci görüş (`second_opinion`) | açık | Pro; ikinci bir model bağlıysa yayınlama ikinci görüşü bekler |
| İmzalı eklentiler (`trusted_keys`) | yok | Bu açık Ed25519 anahtarlarıyla imzalanan paketler “imzalı” sayılır (HyperLevel anahtarları yerleşiktir) |
| Çekirdek özellikler (`core`) | – | GitHub deposu, ajan (`@codex` / `@claude`), GitHub token'ının kayıtlı olduğu alt hesap |

Maliyet: Talep sahibi onaylamadan önce plan, modeli ve bir tahmini gösterir (tipik değer ve düzeltme turlarıyla en kötü
durum). Yapımın gerçek maliyeti (sağlayıcının kullanım verisine göre) talebe ve ayın toplamına eklenir. Kullanılan AI
bağlantısı, `aiRun` alt hesap için hangisini belirlerse odur: “Metin” için seçilen BYOK bağlantısı (alt hesabın kendi
seçimi veya ajansınki), yoksa asistanın kendi Anthropic/OpenAI anahtarı. **AI asistanı alt hesapta açık olmalıdır**
(Ayarlar → AI asistanı). Açık değilse Atölye bunu ipucu olarak gösterir.

<a id="model-gate-and-denkstufe"></a>
## Model kontrolü ve düşünme seviyesi

<a id="model-gate-mindest-modell"></a>
### Model kontrolü (en düşük model)

Kod yazmak da kodu değerlendirmek de ancak arkasındaki model kadar iyi olabilir. Bu yüzden Atölye yalnızca **üst düzey
bir modelle** çalışır: *Atölye → Politikalar → Atölye için en düşük model*. Dört model ailesi yerleşiktir. Büyük/küçük
harf ayrımı yapılmaz ve OpenRouter'ın sağlayıcı ön ekleri de tanınır (`anthropic/claude-opus-5.5`):

| Aile | Kalıplar |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **Bu ailelerin yeni sürümleri** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) de geçerlidir (anahtar, varsayılan olarak
  açık). Sürümler tahmin edilmez, karşılaştırılır: `claude-opus-4-20250514` daha yeni değildir.
- Yöneticiler aileleri tek tek kapatabilir ve **kendi kalıplarını** ekleyebilir (`*my-model*`; joker karakterli
  kalıplarda en az üç sabit karakter gerekir, yani her şeyi kapsayan tek bir `*` kabul edilmez).
- **Seviye 1 normal modeli kullanabilir** (anahtar, varsayılan olarak açık): mevcut yapı taşlarından oluşan kodsuz bir
  kurulum, bağlı olan her modelle planlanıp oluşturulabilir. Daha zayıf bir modelle hazırlanan mini uygulama planı, ret
  mesajıyla birlikte gösterilir. Üst düzey bir model bağlandıktan sonra *Planı yeniden oluştur* onu baştan hazırlar.
- Kontrolün kapsadığı işler: eklenti yazma (`werkstatt_build`, “Değiştirt” dahil), güvenlik incelemesi ve ikinci görüş,
  çekirdek özellik tanımları; seviye 1 anahtarı kapalıysa plan da. Kontrol tek bir token harcanmadan önce ve yapım
  başlarken bir kez daha yapılır.
- Ret mesajı sade bir dille yazılmıştır ve bir link içerir: “Atölye için üst düzey bir model gerekir (örn. GPT-6 Sol,
  Astra, Claude Opus 5.5 veya Fable 5.5); şu anda “…” ayarlı. Ayarlar → AI sağlayıcıları altında “Atölye” için uygun bir
  model seçin (`/app/settings/ai-providers`).” (Üyelere, bunu bir yöneticiden istemeleri söylenir.)

**Atölyede hangi modelin çalışacağı** ayrı bir seçimdir: *Ayarlar → AI sağlayıcıları → Hangi iş için hangi model?*
altında **Atölye** (yapımlar, değişiklikler, planlar, tanımlar; boşsa **Metin** için seçilen model kullanılır) ve
**Atölye: ikinci görüş** (ikinci inceleyen model, bkz. [Güvenlik ağı](#sicherheitsnetz)). İkisinde de model ID'si elle
yazılabilir.

<a id="denkstufe-reasoning-effort"></a>
### Düşünme seviyesi (reasoning effort)

*Ayarlar → AI sağlayıcıları → Düşünme seviyesi*: modellerin ne kadar ayrıntılı düşüneceğini belirler. Tek bir **Düşünme
seviyesi (varsayılan)** vardır; yerleşik değer **en yüksek (`xhigh`)** seviyesidir. Ayrıca her yetenek için isteğe bağlı
bir seviye seçilebilir: AI ajanı, Atölye (yapım, değişiklik, tanımlar), Atölye (inceleme, ikinci görüş), hızlı AI
metinleri, özetler, telefon ajanı. Ayar tüm ajans için, istenirse alt hesap başına da yapılır (o zaman alt hesabın kendi
değeri geçerlidir). Daha yüksek bir seviye daha çok token harcar ve daha uzun sürer; telefon ajanı ve hızlı metinler
için çoğu zaman daha düşük bir seviye yeterlidir. **Atölye hiçbir zaman “yüksek” seviyesinin altına inmez**: daha düşük
bir ayar yükseltilir.

Sağlayıcıya gönderilen parametre:

| Protokol | Parametre |
| --- | --- |
| Anthropic Messages | `output_config.effort` (Claude 5 ailesi; Haiku'da yoktur) |
| OpenAI Responses | `reasoning.effort` (gpt-5, o serisi, gpt-6) |
| OpenAI uyumlu Chat Completions (OpenAI, Azure, Gemini'nin uyumluluk katmanı, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Seçilen seviyeyi desteklemeyen modele **desteklediği en yüksek seviye** gönderilir ve bu, yapımın işlem günlüğünde
yazar: *“Yapay zeka: claude-sonnet-5-5 · düşünme seviyesi yüksek (xhigh → high, model tarafından desteklenmiyor)”*.
Düşünme ayarı hiç olmayan bir modele gündelik çağrılarda hiçbir şey gönderilmez. Sağlayıcı seviyeyi reddederse gündelik
bir çağrı bu parametre olmadan bir kez tekrarlanır. Atölye ise sessizce daha az düşünmemesi gerektiği için açık bir
mesajla durur. Model ve düşünme seviyesi her yapımda, her eklenti sürümünde (mühür satırı) ve deneme çalıştırmasında
gösterilir. Model tablosu için bkz. `services/ai-effort.ts`.

<a id="sicherheitsnetz"></a>
## Güvenlik ağı

AI ajanlarının yazdığı her şeyi ilk satırdan Pazaryerine kadar saran güvenlik ağı:

- **Çalışmadan önce:** statik kontroller ve sandbox içinde öz test. Öz test **her giriş noktasını bir kez çalıştırır**
  (smoke run): sayfayı, ilgili kişi veya fırsatın bağlamıyla her paneli, her widget'ı, her işlemi ve her işi. Çöken bir
  panel, sayfa çalışsa bile sürümün kontrolden geçememesine yol açar.
- **Her sürümde bir mühür satırı** (eklenti sayfası → *Sürümler*): statik ✓ · testler ✓ (“3/3 giriş noktası” ile) ·
  güvenlik incelemesi geçti · ikinci görüş · imzalı / “doğrulanmamış” · model ve düşünme seviyesi. Değişiklik notlarının
  altındaki fark özeti nelerin değiştiğini söyler (yeni yetkiler, giriş noktaları, arayüz ve sunucu kodunun satırları).
- **Pazaryerinden önce:** AI güvenlik incelemesi (kontrol listesi, yalnızca üst düzey bir modelle), ardından **Pro** ile
  izin verilen *başka* bir üst düzey modelden **ikinci görüş**. Bu model hem sürümü yazan hem de ilk incelemeyi yapan
  modelden farklı olmalıdır. Aynı kontrol listesini bağımsız olarak yanıtlar; yayınlama penceresi iki kararı,
  farklarıyla birlikte yan yana gösterir. Olumsuz bir ikinci görüş yayınlamayı engeller; notlar için burada da açık bir
  “okudum” onayı gerekir. İkinci bir model bağlıysa (*Atölye: ikinci görüş*) ve politika bunu istiyorsa (varsayılan),
  yayınlama onu bekler.
- **Çalışırken:** eklenti başına sağlık bilgisi (hatalar, **ortalama yanıt süresi**, kullanım), bildirimli
  [acil kapatma](#kill-switch) ve tek tıkla önceki sürüme dönme.
- **Çekirdek özellik önerileri asla kendiliğinden devreye alınmaz.** *Çekirdek özellik olarak öner* yalnızca bir tanım
  yazar ve bir issue açar. Pull request için yeşil bir CI (typecheck, testler, build) ve bir insanın incelemesi gerekir;
  özellik bir feature flag'in arkasında başlar (`core.<slug>`, kapalı). Bu, issue'da da yazar.

<a id="in-the-agent-chat"></a>
## Ajan sohbetinde

HyperLevel Agent tüm yaşam döngüsünü sohbetin içinde yürütür (*Realtime Feature Lifecycle*):

1. **Bir istek** (“Hangi fırsatların uzun süredir beklediğini gösteren bir trafik lambası istiyorum”): ajan önce
   Pazaryerine bakar (`ghl_list_plugins`), sonra `ghl_build_from_wish` aracını çağırır (yalnızca planlar: birkaç sent
   tutar, hiçbir şey oluşturmaz).
2. **Kart olarak plan**, sohbetin içinde: ne oluşturulacağı, riskleriyle birlikte yetkiler, tahmini maliyet, model ve
   düşünme seviyesi; bağlı model çok zayıfsa model kontrolünün mesajı da. Kişi, **kartın kendi butonuyla** onaylar
   (Atölyedekiyle aynı rota ve aynı yetki onayı: onay, tam olarak plandaki yetkileri listelemelidir). Ajan bir planı,
   kişi sohbette “evet, oluştur” demedikçe asla onaylamaz. O durumda bile ajanın onay adımı önce sorar (*sensitive* yani
   hassas sınıfı, “Otonom” modda da).
3. **Canlı ilerleme:** yapım sürerken aynı kart adım adlarını gösterir (düzenli sorgulamayla); politika yönetici onayı
   istiyorsa “Onay bekliyor” yazar.
4. **Önizleme kartı:** biten eklenti sohbetin içinde, sandbox'lı bir çerçevede görünür (`sandbox="allow-scripts"`,
   `allow-same-origin` yok; paneller örnek verilerle çalışır). Yanında mühürleri ve **Aç**, **Değiştirt** (tahmini
   maliyeti gösteren bir metin alanı), **Önceki sürüm** ve **Sil** butonları vardır.
5. **Konuşarak değiştirme:** “Kartları daha koyu yap” → `ghl_change_plugin` → sürüm 2; fark özeti hem kartta
   hem ajanın yanıtında yer alır. Eski sürüm kalır, önceki sürüme tek tıkla dönülür.
6. **Yöneticiler** yaşam döngüsünü sohbetten yönetir: `ghl_plugin_overview` (bekleyen onaylar; sağlık, inceleme ve
   Pazaryeri durumuyla eklentiler) ve `ghl_plugin_admin` (bir talebi onaylama veya reddetme, inceleme, ikinci görüş,
   yayınlama, yayından kaldırma, önceki sürüme dönme, kapatma, açma, paylaşım kapsamı, çekirdek özellik önerisi). Her
   biri onay ister. Yayınlamak için, penceredeki gibi, incelemenin ID'si ve yöneticinin açık onayı gerekir.

Bir talebin yalnızca en yeni kartı etkileşimlidir, eskileri tek satıra küçülür. Kartlar tek bir lazy chunk içindedir; bu
araçlardan birinin sonucu ekranda olduğunda yüklenir.

<a id="license-agpl-core-and-pro"></a>
## Lisans: AGPL çekirdeği ve Pro

Eklentilerin çalışma ortamı ve **kendi AI anahtarınızla yaptığınız yerel yapımlar** AGPL çekirdeğinde kalır ve asla
lisans istemez: yapım, sandbox, özel / alt hesap / ajans geneli paylaşım, imzasız paketlerin dışa ve içe aktarılması,
tek AI güvenlik incelemesi, acil kapatma, önceki sürüme dönme ve ajan sohbeti. Bunların çevresindeki birkaç şey **Pro**
kapsamındadır ve bir lisans kontrolüne bağlıdır (`app.services.license.has('pro')`, `services/werkstatt/license.ts`):

| Pro özelliği | Nerede |
| --- | --- |
| **Pazaryerinde** yayınlama ve Pazaryerinden yükleme (alt hesap başına, yetki onayı ekranlarıyla) | yayınlama, yükleme ve güncelleme rotaları |
| **HyperLevel imzalı eklentileri** yükleme (Ed25519) | güvenilen bir anahtarla geçerli şekilde imzalanmış bir paketin içe aktarılması |
| Başka bir üst düzey modelden **ikinci görüş** | yayınlama penceresi |
| **Gelişmiş kademeli açma**: alt hesapların bir yüzdesi | feature flag aşaması “Yüzde” |

Pazaryerine göz atmak, yüklü eklentileri çalıştırmak ve yukarıda sayılan her şey lisanssız da mümkündür. Lisans yoksa
anlaşılır bir mesaj görünür (“… bir Pro özelliğidir ve HyperLevel Pro lisansı gerektirir. Eklenti oluşturma ve
kullanma lisanssız da çalışmaya devam eder.”); ekranlarda bu yerler küçük bir **Pro** işareti taşır.

**Henüz bir lisans sistemi yok.** `modules/license.ts`, `has()` yanıtı her zaman `true` olan bir stub kaydeder. Bu
yüzden bugün hiçbir şey kilitli değildir ve kendi sunucusunda barındıranların bir şey değiştirmesi gerekmez. İleride
gelecek bir lisans modülünün yalnızca kendi `app.services.license = { has(feature) }` nesnesini ataması yeterlidir;
`hasPro()`, servis yoksa lisansı var sayar.

**İmzalı eklentiler.** Bir paket (`*.gohigh-plugin.json`), içeriği için bir Ed25519 imzası taşıyabilir
(`format, bundle_version, plugin, version, integrity` alanlarının kanonik JSON'u üzerinden). İçe aktarırken uygulama onu
güvendiği anahtarlarla karşılaştırır:

| Sonuç | Anlamı | Yükleme |
| --- | --- | --- |
| **imzalı** | güvenilen bir anahtarın geçerli imzası (yerleşik anahtarlarda “HyperLevel imzalı”) | Pro |
| **doğrulanmamış** (imza yok veya bu kurulumun tanımadığı bir anahtar) | nedeniyle birlikte uyarı | yalnızca içe aktaran kişi “Bu paketin doğrulanmamış olduğunu biliyorum ve sorumluluğu üstlenerek yüklüyorum.” kutusunu işaretlerse (`accept_unverified`) |
| **geçersiz** | imza içerikle eşleşmiyor: paket imzalandıktan sonra değiştirilmiş veya sahte | reddedilir, bunu aşmanın yolu yoktur |

Güvenilen anahtarlar: yerleşik HyperLevel anahtarları (`services/werkstatt/trusted-keys.ts`, yalnızca açık anahtarlar;
yerleşik ID her zaman önceliklidir, kimse onu ayarlar üzerinden sahiplenemez), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON) ve
*Atölye → Politikalar → İmzalı eklentiler*. `PGHL_PLUGIN_SIGNING_KEY` tanımlı olan bir kurulum, dışa aktardığı paketleri
kendisi imzalar. `scripts/werkstatt-sign.mjs`, yayıncılar için anahtar oluşturur ve paketleri imzalar/doğrular:

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Projeyi yürütenler için:** HyperLevel'in yayıncı anahtar çiftini HyperLevel'in kendisi oluşturmalıdır (özel anahtar
> asla commit edilmez); açık anahtar `GOHIGH_PUBLIC_KEYS` içine girer. Orada bir anahtar yer almadıkça hiçbir paket HyperLevel imzalı sayılmaz.

<a id="security-model"></a>
## Güvenlik modeli

Eklenti, bir yapay zekanın (içe aktarıldıysa bir yabancının) yazdığı koddur. Tasarım onun kötü niyetli olduğunu varsayar
ve savunmayı katmanlar halinde kurar; hiçbir katman eklentinin kurallara uymasına güvenmez.

**Arayüz yalıtımı (tarayıcı).** Eklentinin arayüzü, ayrı bir rotadan (`/plugin-frame/<version>`) sunulan bir belgedir ve
`<iframe sandbox="allow-scripts">` olarak gömülür. `allow-same-origin` **verilmez**, bu yüzden belgenin kaynağı (origin)
opaktır: çerez yok, localStorage yok, uygulamaya erişim yok. CSP'si (yanıt başlığı *ve* iframe'in `sandbox` yönergesi):
`default-src 'none'`; betikler ve stiller yalnızca satır içi (ayrıca bildirilen ve yöneticinin izin verdiği host'lar);
`connect-src 'none'`; frame, worker ve object yok. Eklenti uygulamayla yalnızca `postMessage` ile, bir **host sayfası**
üzerinden konuşur (`/plugin-host/<id>`, nonce'lu CSP, `frame-ancestors 'self'`). Host sayfası her isteği sabit bir işlem
kataloğuna ve manifeste göre denetler ve `POST /api/plugins/<id>/call` adresine iletir. Oturum çerezi ve CSRF başlığı
uygulamanın çerçevesine aittir, asla eklentiye değil. Çerçevenin başka bir adrese gitmeye çalışması fark edilir ve
eklenti durdurulur.

**Köprü** (`services/werkstatt/bridge.ts`), eklenti isteklerinin API çağrısına dönüştüğü tek yerdir. Her çağrıyı şu
kurallara göre denetler: (1) işlem katalogda olmalıdır; (2) eklentinin **manifestindeki scope** buna izin vermelidir
(bildirilmemiş bir scope reddedilir ve olay olarak sayılır); (3) **kullanıcının kendi yetki alanı** (`contacts`,
`conversations`, …) yeterli olmalıdır: konuşmalara erişimi olmayan bir üye onları eklenti üzerinden de okuyamaz; (4)
çağrı, dahili rota çağırıcısı üzerinden **o kullanıcı adına ve geçerli alt hesaba sabitlenerek** yapılır (alt
hesap asla istek gövdesinden alınmaz); korumalar, `via=plugin` için izin listesindeki rotaların dışında kalan her şeyi
reddeder; (5) sınırlar: eklenti ve kullanıcı başına dakikada 600 çağrı, eklenti ve alt hesap başına saatte 30 AI
çağrısı, depolamada eklenti ve alt hesap başına 100 anahtar / değer başına 64 KB / toplam 512 KB. Bir eklentinin
oluşturduğu kayıtlar izlenir, böylece *Kaldır → Temizlik de yap* onları silebilir. **Mesaj göndermek, kayıt silmek veya
ödeme yapmak için bilinçli olarak hiçbir scope yoktur.**

**Alt süreçte sunucu mantığı** (işler ve `server_mode: "script"` ile çalışan iş akışı işlemleri): Node 22'nin yetki
modeli (`node --permission`, hiçbir `--allow-*` olmadan: dosya sistemi, alt süreç, worker, addon ve WASI yok),
`--max-old-space-size=96`, `--disallow-code-generation-from-strings`, `SIGKILL` ile kesin bir süre sınırı, bir çağrı
sınırı (çalıştırma başına 200) ve tek çıkış yolu olarak köprüye giden IPC. Alt sürecin içinde kod, ortamdan hiçbir yetki
almayan bir `vm` bağlamında çalışır (`process`, `require`, zamanlayıcı ve typed array yok; metinden kod üretimi kapalı).
Sınırdan yalnızca JSON metinleri geçer, host nesneleri asla geçmez.

**Bir sürüm etkinleşmeden önceki statik kontroller** (`services/werkstatt/checks.ts`): boyut sınırları (arayüz 200 KB,
sunucu 100 KB, adımlar 40 KB, toplam 320 KB); yasak API'ler (ağ, depolama, eval/Function, `window.open`, gezinme,
worker'lar, dinamik import, kod gizleme belirtileri …); yasak etiketler ve öznitelikler (`iframe`, `object`, `embed`,
`base`, `meta`, `link`, URL içeren satır içi olay işleyicileri, `javascript:`); dış URL'ler ve host'lar (yalnızca
manifestte bildirilmiş **ve** yöneticinin izin listesinde olanlar kabul edilir); kullanılan işlemler ile bildirilen
scope'ların, giriş noktaları ile kodun karşılaştırılması. Ardından **öz test**, tüm işleyicileri ve arayüz betiklerini
sandbox içinde örnek verilerle çalıştırır (gerçek hiçbir şey okunmaz veya yazılmaz).

**Açıkça söylenmesi gereken sınırlar.**

- Node'un yetki modeli ağı **kısıtlamaz**. Çalıştırıcı, bağlantı açan her fonksiyonu yamalar
  (net/tls/http/https/http2/dgram/dns) ve sandbox testi bunu doğrular. En güçlü güvence ise ayrı bir ağ ad alanıdır:
  `unshare -rn` komutunun çalıştığı sistemlerde (kullanıcı ad alanları olan Linux) alt süreç böyle bir alanın içinde
  çalışır ve hiçbir ağ aygıtı görmez. Durum ekranı (*Politikalar → Betikler için sandbox*), bu sunucuyu ikisinden
  hangisinin koruduğunu gösterir. Ad alanını kapatmak için `PGHL_PLUGIN_NETNS=off` ayarlayın.
- `vm` tek başına bir güvenlik sınırı değildir; yetki modelinin, bellek sınırının, süre sınırının ve ad alanının
  altındaki bir katmandır.
- Statik kontroller regex düzeyindedir; gizlenmiş kod aralarından sızabilir. Asıl koruma, çalışma anındaki yalıtımdır.
  Bu yüzden ikisi de vardır ve yayınlanan bir eklenti ayrıca AI incelemesinden geçer.
- Tarayıcı motorundaki bir hata iframe sandbox'ından çıkmaya yol açabilir; tarayıcıyı güncel tutun. WebRTC, çerçeve
  başlatılırken etkisiz hale getirilir ve statik olarak yasaktır; DNS prefetch bir başlıkla kapatılır.
- Eklentiyi yazan yapay zekaya istek metni üzerinden prompt injection uygulanabilir. İstek veri olarak ele alınır, çıktı
  katı kurallarla ayrıştırılır. Kontroller, öz test ve (paylaşım için) inceleme ile bir yöneticinin onayı tamamlanmadan
  modelin söylediği hiçbir şey çalıştırılmaz.

<a id="why-two-kinds-of-server-logic"></a>
### Neden iki tür sunucu mantığı var

Bazı sunucular yetkisi kısıtlanmış alt süreci çalıştıramaz (eski bir Node, buna izin vermeyen bir sandbox, `unshare`
bulunmayan bir container). Bu yüzden Atölye **bildirimsel adımları** da tanır: aynı işlemlere yapılan çağrıların,
`{{templates}}`, `foreach` ve `if` içerebilen bir listesi; listeyi sunucunun kendisi yorumlar. Hiçbir kod çalışmaz, yani
kaçılacak bir şey de yoktur. Politika bunu zorunlu kılabilir (`server_logic: declarative`); sandbox testi başarısız
olursa Atölye kendiliğinden bu yönteme geçer ve bunu planda belirtir. Betikli eklentiler esnek seçenektir. Bildirimsel
eklentiler ise her yerde çalışacağına her zaman güvenebileceğiniz seçenektir.

<a id="kill-switch"></a>
### Acil kapatma

Bir eklentinin her hatası (arayüz hata bildirimleri, başarısız çalıştırmalar, reddedilen çağrılar) bir olaydır. Bir
eklentide `window_min` dakika içinde `errors` kadar hata oluşur ve bunlar eklentinin olaylarının en az `ratio` kadarını
oluşturursa eklenti tüm alt hesaplarda kapatılır, yöneticilere bildirim gider ve *Hatalar ve istekler* bölümünde
otomatik bir hata kaydı açılır (mevcut hata yakalama sistemiyle). Bir yönetici onu yeniden açabilir (*Eklenti → Yeniden
aç*) veya elle kapatabilir.

**Yavaşlık da sayılır.** Eklentinin çağrılarının, işlerinin ve işlemlerinin ortalama yanıt süresi bu zaman aralığında
`latency_ms` değerine ulaşırsa (varsayılan 8000 ms, 0 = kapalı) ve en az `min_calls` çağrı yapılmışsa eklenti aynı
şekilde kapatılır (“Çok yavaş: 10 dakikada ortalama 900 ms …”). Atölye sayfası ve eklentinin sağlık kartı, son 24 saatin
ortalamasını ve hata oranını gösterir.

**Kimlere haber verilir.** Yöneticilere ve eklentinin yazarına uygulamada bir bildirim (`alarm` türü), *Sürümü geri al*
butonlu bir push bildirimi ve aynı linki içeren bir e-posta gider. Link (`/app/werkstatt/plugins/<id>?action=rollback`)
yalnızca geri alma onayını **açar**; bir link veya bildirimdeki bir buton tek başına hiçbir şeyi geri almaz.

**Tek tıkla önceki sürüme dönme** (`POST /api/plugins/:id/rollback {version_id?}`): aktif sürümden bir önceki sürüm
(veya belirtilen sürüm) yeniden çalışır. Bu, yazar için, hatalı sürüme sabitlenmiş tüm yüklemeler için ve eklenti
Pazaryerinde sunuluyorsa oradaki kayıt için geçerlidir (eski sürüm hiç incelenmediyse kayıt Pazaryerinden kaldırılır).
Kapatılmış bir eklenti temiz bir başlangıçla yeniden açılır; hatalı sürüm listede kalır. Geri dönüş asla yeni yetki
istemez: eski sürüm daha önce çalıştığı için gereken yetkiler zaten onaylanmıştır.

<a id="writing-a-plugin-by-hand"></a>
## Elle eklenti yazma

Yapay zekaya ihtiyacınız yok. Eklenti tek bir JSON paketidir (`*.gohigh-plugin.json`). *Atölye → Eklentilerim →
Eklentiyi içe aktar* paketi alır, yetki listesini onayınıza sunar ve yapay zekanın yazdığı bir eklentideki kontrollerin
ve öz testin aynısını çalıştırır. *Dışa aktar (JSON)* ise görebildiğiniz her eklentiden bir paket oluşturur. Kendi
sunucusunda barındıranlar da eklentileri birbiriyle bu şekilde paylaşır.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

İçe aktarma her şeyi yeniden doğrular, ID'lere ve işaretlere asla güvenmez ve eklentiyi **özel ve incelenmemiş** olarak
başlatır.

<a id="manifest-reference"></a>
### Manifest referansı

| Alan | Tür | Notlar |
| --- | --- | --- |
| `name` | metin, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Kurulum başına benzersiz hale getirilir (sonek eklenir) |
| `icon` | Lucide tarzı ad, örn. `gift`, `sparkles`, `traffic-cone`, `star` | Bilinmeyen adlarda yapboz parçası görünür |
| `version` | `x.y.z` | Yeni sürümlerde sunucu belirler |
| `description` | metin, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | scope anahtarları listesi (en fazla 20) | Yalnızca kodun kullandıkları; inceleme kullanılmayanları işaretler |
| `entries.page` | `{ title, icon? }` | Menüde *Pazaryeri* altında bir sayfa |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (en fazla 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (en fazla 3) | Gösterge paneli |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (en fazla 5) | *Eklenti işlemi* adlı iş akışı adımı; alanlar birleştirme alanı içerebilen şablonlardır |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (en fazla 3) | `at`, alt hesabın yerel saatidir |
| `server` | `{ mode: "script"\|"declarative" }` | İşlemler (actions) ve işler (jobs) için zorunlu |
| `externalHosts` | host adları listesi (en fazla 5) | Yalnızca bir yönetici izin verdiyse etkilidir; varsayılan: yok |
| `author` | metin | isteğe bağlı |

En az bir giriş noktası zorunludur. Bilinmeyen anahtarlar reddedilir. `id` değerleri `a-z0-9_` karakterlerinden oluşur
ve bir harfle başlar.

**Scope'lar** (`services/werkstatt/manifest.ts`; yetki onayı ekranı adı, açıklamayı ve riski gösterir):

| Scope | İzin verdiği | Risk |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | kişileri, notları, görevleri okuma / oluşturma, güncelleme, etiketleme | orta / yüksek |
| `notes:write` | kişilere not ekleme | orta |
| `tasks:read` / `tasks:write` | kendi görevleriniz / oluşturma, güncelleme, tamamlama | düşük / orta |
| `conversations:read` | kişilerle mesajlar | yüksek |
| `opportunities:read` / `opportunities:write` | fırsatlar ve pipeline'lar / taşıma, durum ve değer değiştirme | düşük / yüksek |
| `calendars:read` | randevular | düşük |
| `companies:read` / `companies:write` | firmalar | düşük / orta |
| `tickets:read`, `invoices:read` | destek talepleri, faturalar ve teklifler | orta |
| `objects:read` / `objects:write` | özel nesnelerin kayıtları | düşük / orta |
| `reports:read` | rapor sorguları çalıştırma | orta |
| `ai:run` | alt hesabın AI sağlayıcısıyla metin üretme (token harcar, saatte 30) | orta |

Her işlem için ayrıca kullanıcının kendi yetki alanı gerekir. `storage.*` (eklentinin depolama alanı) her zaman
kullanılabilir.

**Arayüz API'si** (`ui_html` içinde; satır içi `<style>`/`<script>` barındıran bir body parçası; `<html>`, `<head>`,
`<iframe>` … yoktur):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

İşlemler `gohigh.<area>.<name>(args)` biçimindedir ve promise döndürür: `contacts.list/get/create/update/tag`,
`notes.add`, `tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Argümanların ve sonuçların ayrıntıları için bkz.
[`generate.ts`](../server/services/werkstatt/generate.ts) içindeki yazım kılavuzunun (`AUTHORING_GUIDE`) *Funktionen*
(işlevler) bölümü ve [`ops.ts`](../server/services/werkstatt/ops.ts). Hazır CSS değişkenleri
(`--bg --panel --text --muted --line --brand …`, açık/koyu) ve sınıflar (`gh-card`, `gh-row`, `gh-btn`, `gh-table`,
`gh-badge` …) çerçeveyle birlikte gelir. Kullanılamayanlar: `fetch`, `XMLHttpRequest`, depolama, çerezler, `eval`,
`window.open`, `parent`, `postMessage`.

**Sunucu betiği** (`server_js`, `server.mode: "script"`): düz JavaScript; `import`/`require`/`process` ve zamanlayıcı
yoktur.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

İşler ve işlemler, eklentiyi yükleyen kullanıcı adına çalışır (özel yükleme: o kişi; alt hesap veya ajans geneli:
eklentiyi paylaşan yönetici). Çalıştırma başına sınır 200 çağrı ve 10 saniyedir.

**Bildirimsel adımlar** (`steps`, `server.mode: "declarative"`):

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Adımlar: `{op, args?, as?}`, `{foreach, as, do, limit?}`,
`{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`, `{set, value}`, `{result}`. En
fazla 50 adım, 3 seviye, 200 tekrar. Şablonlar: `{{input.field}}`, `{{contact.id}}`, `{{today}}`, `{{today_md}}`,
`{{name.path|fallback}}`.

**Başlangıç için örnekler** (*Atölye → Eklentilerim → Denenecek örnekler* altından da yüklenebilir):
`geburtstags-erinnerungen` (görev oluşturan günlük bir iş ve bir sayfa), `deal-ampel` (fırsatları trafik lambası olarak
gösteren gösterge paneli widget'ı ve sayfa), `notizen-zusammenfassung` (kişi paneli, AI özeti), `followup-aufgabe`
(bildirimsel iş akışı işlemi). Kaynak: [`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## Pazaryeri

- **Yükleme.** Tüm alt hesap için (“Ayarlar” yetkisi gerekir) veya yalnızca kendiniz için. Yetki onayı ekranı tam olarak
  manifestteki yetkileri riskleriyle birlikte listeler; sunucu yüklemeyi ancak onay bu listeyle birebir aynıysa kabul
  eder. Sunucu mantığına veya dış host'larına politikanın izin vermediği eklentiler yüklenemez.
- **Güncellemeler**, yüklü sürümden bu yana yapılan değişiklikleri gösterir. Yeni yetkiler yeniden onay ister; yetkileri
  değişmeyen güncellemeler sorulmadan yapılır.
- **Kaldırma**, eklentiyi alt hesaptan kaldırır. İsteğe bağlı olarak sakladığı verileri ve orada oluşturduğu kayıtları
  da siler.
- **Puanlar ve değerlendirmeler.** Eklentiye sahip olan herkes (eklenti henüz özelken de; puan, yöneticinin karar
  vermesine yardımcı olur) 1–5 arasında puan verip bir not yazabilir. Pazaryeri ortalamayı, değerlendirme ve yükleme
  sayısını gösterir.
- **Ekran görüntüleri**: yazarlar ve yöneticiler en fazla dört görsel yükler; yöneticiler otomatik olarak da görsel
  aldırabilir (önce açılması gerekir, bkz. [Yapılandırma](#configuration)). Ayrıntı sayfasında, aynı sandbox'ta çalışan
  bir **örnek verilerle canlı önizleme** de vardır; gerçek veri kullanılmaz.
- **Seçim ve denetim.** Yalnızca yöneticiler yayınlar ve bunu iki adımda yapar. Önce bir **AI güvenlik incelemesi**
  yapılır (kontrol listesi: en az scope, veri sızdırma yok, dış kaynak yok, tehlikeli API yok, verilerin işlenmesi,
  gerekçeli yazma işlemleri, AI injection, açıklamayla uyum, dayanıklılık). Sonucu programın kendi bulgularıyla
  birleştirilir; bunlar kararı yalnızca kötüleştirebilir. Ardından yöneticinin kendi onayı gelir. `fail` engeller,
  `warn` için açıkça “Notları okudum ve kabul ediyorum.” denmesi gerekir. Her inceleme yalnızca incelenen sürüm için
  geçerlidir. İncelemeyi sadece üst düzey bir model yapar ([Model kontrolü](#model-gate-mindest-modell)); **Pro** ile
  araya başka bir üst düzey modelin **ikinci görüşü** girer ([Güvenlik ağı](#sicherheitsnetz)). Pazaryeri üzerinden
  yayınlama, yükleme ve güncelleme Pro özellikleridir ([Lisans](#license-agpl-core-and-pro)); göz atmak ücretsizdir.
- Eklenti başına **sağlık**: yüklemeler, kullanım, hatalar (24 sa. / 7 gün), isteğin aldığı oylar, puan ve acil kapatma.
- JSON paketi olarak **dışa / içe aktarma** (yukarıya bakın).

<a id="stage-3-core-features-and-feature-flags"></a>
## Seviye 3: çekirdek özellikler ve feature flag'ler

Popüler bir eklenti için yöneticiler *Çekirdek özellik olarak öner* seçeneğini kullanır: yapay zeka istekten, eklentinin
kodundan ve kullanım verilerinden bir tanım yazar. **github-codex** modülü, ayarlanan depoda `@codex` veya `@claude`
talimatıyla bir issue açar (GitHub token'ı, *Ayarlar → AI araçları → Codex için GitHub* altında şifrelenmiş olarak
saklanan token'dır; depo ve ajan politikada kayıtlıdır veya pencerede girilir). Token veya depo yoksa pencere bunu
belirtir ve tanım saklanır; issue daha sonra *Atölye → Çekirdek özellikler* altından açılabilir. Öneri izlenir: issue →
pull request → birleştirildi. Özelliğin çekirdek sürümü yayınlandığında (sürüm elle girilir veya uygulama,
birleştirilmiş bir önerinin hedef sürümüne ulaştığında bu otomatik olur) eklenti **“çekirdeğe dahil”** olarak
işaretlenir. Yüklemeleri ya **taşınır** (kapatılır, veriler saklanır) ya da **kaldırılır** (tamamen silinir). Eklentiye
sahip olan herkese bildirim gider.

**Feature flag'ler** (uygulamada “bayrak”), çekirdek özelliklerin aşama aşama açılmasını sağlar:
`Kapalı → Özel (seçili kişiler) → Alt hesaplar (seçili) → Yüzde
(alt hesapların kararlı bir payı) → Herkes`. Her aşama öncekileri de kapsar. Yüzde aşaması, gelişmiş kademeli açmadır
ve bir **Pro** özelliğidir (diğer aşamalar ücretsizdir).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

Web uygulaması, giriş yapmış kullanıcı için açık olan flag'leri `GET /api/flags/me` ile sorabilir. Yönetici ekranı:
*Atölye → Özellikler*.

<a id="mcp-tools-and-the-agent"></a>
## MCP araçları ve ajan

| Araç | Görevi |
| --- | --- |
| `ghl_list_plugins` | Alt hesapta (ve Pazaryerinde) görünen eklentiler, durum ve sağlık bilgisiyle |
| `ghl_install_plugin` | Pazaryerinden eklenti yükler. İlk çağrı yalnızca yetkileri gösterir; `accept_permissions: true` ile (kullanıcı yetkileri gördükten sonra) yükler (Pro) |
| `ghl_build_from_wish` | Bir istekten veya metinden yapım başlatır: politika, model kontrolü, onay ve bütçe uygulamadakiyle aynıdır; **yalnızca planlar** (sohbet planı kart olarak gösterir); `build_id`, `confirm` ve `accept_permissions` ile planı onaylar. `wait: false` hemen yanıt verir |
| `ghl_plugin_status` | Bir eklentinin sürümü, durumu, sağlığı, sürüm başına mühürleri ve yapımları; bir yapımın canlı durumu ve farkı |
| `ghl_change_plugin` | “Değiştirt”: bir konuşmadan yeni sürüm oluşturur, fark özetini döndürür |
| `ghl_discard_plugin` | Kullanıcının bir eklentisini siler (geri alınamaz: her zaman sorar) |
| `ghl_plugin_overview` | Yöneticiler: onay bekleyen talepler; sağlık, inceleme ve Pazaryeri durumuyla eklentiler |
| `ghl_plugin_admin` | Yöneticiler: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Bu araçlar bir kullanıcı kimliği ister (ajans anahtarı veya oturum), çünkü yükleme ve yapım her zaman *birinin adına*
gerçekleşir. Bir çağrının ajan sınıfı riske göre belirlenir: planlama sıradan bir yazma işlemidir (birkaç sent); yapımı
onaylama, değiştirme, silme ve yönetici aracı ise *sensitive* (hassas) sınıfındadır (“Otonom” modda bile onay kartı
çıkar). HyperLevel Agent'a bu bilgi prompt'unda verilir (`app.services.agentPromptExtras`), bkz.
[Ajan sohbetinde](#in-the-agent-chat).

<a id="configuration"></a>
## Yapılandırma

| Ayar | Nerede | Notlar |
| --- | --- | --- |
| Politika | Atölye → Politikalar | yukarıya bakın |
| AI bağlantısı | Ayarlar → AI sağlayıcıları / Ajans → AI araçları | Anthropic, OpenAI veya OpenAI uyumlu herhangi bir hazır ayar; `aiRun` çağrılarını kimin yanıtlayacağını “Metin” seçimi belirler |
| AI asistanı açık | Ayarlar → AI asistanı | alt hesap başına |
| Düşünme seviyesi | Ayarlar → AI sağlayıcıları → Düşünme seviyesi | varsayılan `xhigh`; yetenek başına; Atölye asla `high` altına inmez |
| “Atölye” ve “Atölye: ikinci görüş” seçimi | Ayarlar → AI sağlayıcıları → Hangi iş için hangi model? | hangi modelin oluşturduğu / ikinci görüşü verdiği |
| En düşük model, imzalı eklentiler, ikinci görüş | Atölye → Politikalar | bkz. [Model kontrolü](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | ortam değişkeni | JSON `[{"id","label","public_key"}]`: imzaladıkları paketler “imzalı” sayılan başka yayıncılar |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | ortam değişkeni | PKCS#8 PEM (`\n` kullanılabilir) + ID: bu kurulum dışa aktardıklarını bununla imzalar ve ona güvenir |
| `PGHL_PLUGIN_NETNS=off` | ortam değişkeni | Alt süreç için `unshare -rn` kullanılmaz |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | ortam değişkeni | Pazaryeri ekran görüntülerini sunucudaki headless Chromium ile otomatik alır (varsayılan olarak kapalı: eklenti kodunu bir tarayıcıda çalıştırır) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | ortam değişkeni | Kullanıcı ad alanları olmayan container'larda gerekir; Chromium'un kendi sandbox'ını kaldırır, bu yüzden yalnızca tek kullanımlık bir container'da kullanın |

Belgelerdeki ve README'deki ekran görüntüleri `npm run build && node --import tsx scripts/werkstatt-screenshots.ts` ile
oluşturulur (yanıtları önceden yazılmış yapay zeka, anahtar gerekmez).

<a id="live-smoke-test"></a>
## Canlı smoke test

`scripts/werkstatt-smoke.mjs`, çalışan bir kurulumu **hiçbir şey oluşturmadan ve para harcamadan** kontrol eder:
politikayı (kimler yaptırabilir, onay, bütçe), AI bağlantılarını ve model seçimlerini listeler, örnek bir istekle
*deneme çalıştırması* yapar (politika, yapay zekanın hazır olup olmadığı, bütçe, maliyet tahmini, prompt boyutu; model
çağrılmaz, hiçbir şey kaydedilmez) ve çekirdek özellik önerileri için GitHub kurulumunu kontrol eder.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Salt okunur bir ajans anahtarı yeterlidir. Çıkış kodu 0, gereken her şeyin hazır olduğunu gösterir; 1 ise bir şeyin
yapımı engellediğini (`FAIL` ile işaretlenen satırlar). `--live-plan` (isteğe bağlı, birkaç sent harcar) yapay zekadan
gerçekten bir plan ister ve ardından talebi iptal eder; `--json` sonucu makinenin okuyabileceği biçimde yazdırır.

<a id="so-testest-du-die-werkstatt"></a>
## Atölyeyi nasıl test edersiniz

Atölyeyi ilk kez deneyen herkes için: hem kendi alt hesabının üyesi (örn. Mia) hem de ajansın yöneticisi olarak.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Hazırlık (yönetici, bir kez, yaklaşık 5 dakika)

1. **Yapay zekayı bağlayın.** *Ajans → AI araçları* (veya *Ayarlar → AI sağlayıcıları*) altında bir bağlantı oluşturun:
   Anthropic, OpenAI veya **OpenRouter** gibi OpenAI uyumlu bir hizmet (anahtarı girin, modeli seçin). Sonra bu
   bağlantıyı *Hangi iş için hangi model?* altında **Metin** için seçin. İpucu: güçlü bir model kullanın, çünkü mini
   uygulamalar uzun JSON yanıtlarıdır. **Önemli:** Mini uygulamaları yalnızca **üst düzey bir model** yazar ve inceler
   (GPT-6 Sol, Astra, Claude Opus 5.5 veya Fable 5.5; OpenRouter üzerinden örn. `anthropic/claude-opus-5.5`). Bu modeli
   aynı yerde **Atölye** için seçin. Aksi halde Atölye kurulumları planlar, ama mini uygulamaları açık bir mesajla ve bu
   ayara götüren bir linkle reddeder. Kuralı *Atölye → Politikalar → Atölye için en düşük model* altında görür ve
   değiştirirsiniz. *İsteğe bağlı:* **Atölye: ikinci görüş** için **başka** bir üst düzey model seçin (Pro). Böylece
   yayınlamadan önce ikinci bir model, birincisinden bağımsız olarak inceleme yapar.
2. **AI asistanını açın**: yapım yapılacak her alt hesapta (*Ayarlar → AI asistanı*, anahtar açık). Yönetici olarak
   güvenlik incelemesini yaptığınız alt hesapta da açık olmalıdır.
3. **Atölyeyi erişime açın.** *Atölye → Politikalar*: “Kimler yaptırabilir?” ayarı *Yalnızca yöneticiler (varsayılan)*
   olarak kalsın. Test edecek kişiyi (örn. Mia) **Ayrıca izin verilen kişiler** altında veya alt hesabını **Ayrıca izin
   verilen alt hesaplar** altında işaretleyin. **Yönetici onayı** (“Yönetici olmayanların talepleri bir yöneticinin
   onayını gerektirir …”) açık kalsın, **bütçeyi** kontrol edin (varsayılan: alt hesap başına ayda 5 $). Kaydedin.
4. *10. adım için isteğe bağlı:* *Ayarlar → AI araçları → Codex için GitHub* altında bir GitHub token'ı girin ve
   politikalarda *Çekirdek özellikler* kısmında depoyu (`besitzer/name`, yani sahip/ad) belirleyin.
5. **Düşünme seviyesine bakın:** *Ayarlar → AI sağlayıcıları → Düşünme seviyesi*. Varsayılan değer “en yüksek (xhigh)”;
   Atölye hiçbir zaman “yüksek” seviyesinin altında istek göndermez. Telefon ajanı ve hızlı metinler için daha düşük bir
   seviye seçebilirsiniz (maliyeti ve süreyi azaltır).
6. **Kontrol edin:** `node scripts/werkstatt-smoke.mjs` (bkz. [Canlı smoke test](#live-smoke-test)) her şeyin hazır olup
   olmadığını ücretsiz olarak bildirir; modeli, düşünme seviyesini, en düşük modeli ve Pro durumunu gösterir.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### Adım adım akış (üye olarak)

1. **İstek gönderin.** Sağ üstte *Geri bildirim → İstek gönder*, örn. “Uzun süredir dokunulmamış fırsatları bir bakışta
   görmek istiyorum: yeşil, sarı, kırmızı.”
2. **Yaptırın.** “Teşekkürler!” penceresinde (veya daha sonra istek sayfasında) **Yaptır** butonuna, sonra *Plan
   oluştur* butonuna tıklayın. Yapay zekanın o anda ne yaptığını canlı görürsünüz (“Yapay zeka isteği analiz ediyor …”).
   Bu genellikle yarım dakika sürer. Pencereyi kapatabilirsiniz; talep sonrasında *Atölye → Talepler* altında durur.
3. **Planı kontrol edin.** Plan; seviyeyi (*Kurulum* veya *Mini uygulama*), **ne oluşturulacağını**, **hangi
   yetkilerin** gerektiğini (okuma/değiştirme, risk) ve **tahmini AI maliyetini** gösterir. Kutuyu işaretleyin ve *Onaya
   gönder* butonuna tıklayın (onay gerekmiyorsa *Şimdi oluştur*). Altında **hangi modelin ve hangi düşünme seviyesinin**
   kullanılacağı yazar. Model çok zayıfsa orada “Atölye için üst düzey bir model gerekir …” mesajı ve *AI
   sağlayıcılarına git* butonu durur. Düzelttikten sonra *Planı yeniden oluştur* planı bir kez daha hazırlar.
4. **Onay (yönetici).** Yöneticiye uygulamada bir bildirim (*Atölye* menüsü, “Sizin için yeni” şeridi), **Onayla /
   Reddet** butonlu bir push bildirimi ve aynı linkleri içeren bir e-posta gider. Linkler talebi planı ve maliyetiyle
   açar; karar ancak açılan pencerede verilir. Üye o zamana kadar **“Onay bekliyor”** durumunu görür ve karar kendisine
   bildirilir.
5. **Yapım.** Onaydan sonra yapım başlar. İlerleme, işlem günlüğünde canlı görünür (“Yapay zeka eklentiyi yazıyor”,
   “Güvenlik incelemesi ve öz test çalışıyor”, kurulumlarda “Adım 2 / 3 …”). Yapay zekanın yanıtı kullanılamaz
   durumdaysa *AI düzeltme turları* kadar yeniden deneme hakkı vardır. Bundan sonra talepte okunabilir bir hata mesajı
   yazar ve işlem günlüğü saklanır.
6. **Özel eklenti.** Biten eklenti **yalnızca üye için** aktiftir (*Pazaryeri* menü öğesinin altında veya panel/widget
   olarak görünür). Başkaları, aynı alt hesapta olsalar bile, onu görmez. *Atölye → Eklentilerim* altında yetkileri,
   sağlık bilgisini ve sürümleri görürsünüz.
7. **Deneyin ve puanlayın.** Eklentiyi kullanın, sonra eklenti sayfasında *Deneyin ve puanlayın* bölümünü doldurun (1–5
   yıldız + not). Hoşunuza gitmeyen bir şey varsa: **Değiştirt** (tahmini maliyeti gösterir) → gerekiyorsa onaydan sonra
   yeni sürüm. Eskisi kalır ve *Sürümler* altında yeniden etkinleştirilebilir. Her sürüm **mühürler** taşır (statik ✓,
   testler ✓, inceleme, ikinci görüş, imza, model · düşünme seviyesi) ve nelerin değiştiğini özetler. **Önceki sürüme
   dön** (*Sağlık* kısmında) tek tıkla önceki sürümü yeniden geçerli yapar.
8. **Yayınlayın (yönetici).** Eklentide *Pazaryeri içinde yayınla*: önce **AI güvenlik incelemesi** (sonucuyla birlikte
   kontrol listesi), Pro ve ikinci bir modelle ardından **ikinci görüş** (iki karar yan yana durur, farklılarsa
   ayrıldıkları madde de yazar), sonra kendi onayınız. Bundan sonra eklenti tüm alt hesaplar için *Pazaryeri* bölümünde
   görünür.
9. **Başka bir alt hesapta yükleyin.** Başka bir alt hesabın ekip üyesi *Pazaryeri* bölümünü açar, **Örnek verilerle
   canlı önizleme** kısmına bakar, yetkileri okur ve eklentiyi yükler.
10. **Çekirdek özellik (yönetici).** Eklentide *Çekirdek özellik olarak öner*: yapay zeka bir tanım yazar ve bir GitHub
    issue'su açar (`@codex` veya `@claude`). GitHub token'ı yoksa pencerede tam olarak ne yapılacağı yazar; tanım
    kayıtlı kalır. Durum (issue → PR → birleştirildi) *Atölye → Çekirdek özellikler* altında görünür. Bunların hiçbiri
    kendiliğinden devreye alınmaz: önce CI, bir insanın incelemesi ve bir feature flag gelir.
11. **Acil kapatma ve önceki sürüme dönme (yönetici, isteğe bağlı).** *Politikalar → Acil kapatma* altında düşük bir
    eşik belirleyin (örn. yanıt süresi 300 ms) ve eklentiyi birkaç kez açın: eklenti kapanır, yöneticiler ve yazar
    bildirim, push ve **Sürümü geri al** seçenekli e-posta alır. Tek tıkla önceki sürüm yeniden çalışır.

<a id="im-agent-chat-testen"></a>
### Ajan sohbetinde test etme

1. *Ayarlar → AI sağlayıcıları*: ajan için bir bağlantı oluşturun ve *Hangi iş için hangi model?* altında **AI ajanı**
   için seçin. Ajan, araç desteği olan bir model ister; Atölyenin kendisi “Atölye” için seçilen modeli kullanır.
2. Sohbette (Ctrl/⌘ + J) bir istek yazın: “Hangi fırsatların uzun süredir beklediğini gösteren bir trafik lambası
   istiyorum.” Ajan planlar ve **planı kart olarak** gösterir. *Şimdi oluştur* butonuna *siz* tıklarsınız; ajan asla
   kendiliğinden onaylamaz.
3. Kart adımları **canlı** gösterir. Ardından sandbox içinde bir **önizleme** ile *Aç*, *Değiştirt*, *Önceki sürüm* ve
   *Sil* butonları çıkar.
4. “Kartların kenarlığını kalınlaştır”: ajan önce kısaca sorar, **sürüm 2**'yi oluşturur ve değişikliği özetler; kart
   farkları gösterir.
5. Yönetici olarak: “Onay bekleyen var mı?” dediğinizde ajan bekleyen talepleri gösterir. “Talebi onayla”, “Eklentiyi
   incele”, “Yayınla”, “Önceki sürüme dön”: her işlemden önce onayınızı ister.

<a id="wenn-etwas-nicht-klappt"></a>
### Bir şey çalışmazsa

| Mesaj | Anlamı / Çözüm |
| --- | --- |
| “Atölye bölümünde yalnızca yöneticiler yapım yapabilir …” | Test eden kişiye izin verilmemiş: Politikalar → *Ayrıca izin verilen kişiler* |
| “AI asistanı kapalı.” | Ayarlar → AI asistanı altında açın (test eden kişinin alt hesabında) |
| “… API anahtarı kayıtlı değil.” | Bağlantı yok veya kapalı: AI sağlayıcılarını kontrol edin, *Metin* için bir model seçin |
| “Atölye aylık bütçesi tükendi …” | Politikalar → Bütçe altında artırın (alt hesap başına da mümkün) |
| “Yapay zeka … denemede de kullanılabilir bir plan / eklenti üretemedi” | Model yapılandırılmış (JSON) yanıt veremiyor: daha güçlü bir model seçin, isteği daha ayrıntılı anlatın veya düzeltme turlarını artırın |
| “Eklenti … denemede de otomatik kontrolden geçemedi” | Kontroller (yasak erişim, öz test) işlem günlüğünde listelenir; çoğu zaman yeniden denemek veya *Değiştirt* işe yarar |
| “Betik sandbox'ı bu sunucuda kullanılamıyor” | Yalnızca bildirimsel eklentiler çalışır (bkz. [Neden iki tür sunucu mantığı var](#why-two-kinds-of-server-logic)) |
| “Henüz GitHub token'ı kayıtlı değil” | Ayarlar → AI araçları → Codex için GitHub; depo ise politikalarda |
| “Atölye için üst düzey bir model gerekir (örn. GPT-6 Sol, Astra, Claude Opus 5.5 veya Fable 5.5) …” | Ayarlar → AI sağlayıcıları → **Atölye** için üst düzey bir model seçin veya *Politikalar → Atölye için en düşük model* altında kendi kalıplarınızı ekleyin. Kurulumlar (seviye 1) bu olmadan da çalışır |
| “… “xhigh” düşünme seviyesini kabul etmiyor” | Sağlayıcının modeli parametreyi reddediyor: başka bir model seçin veya (yalnızca gündelik çağrılar için) düşünme seviyesini düşürün (Atölye asla “yüksek” seviyesinin altına inmez) |
| “… bir Pro özelliğidir” | Pazaryerinde yayınlama, imzalı eklentiler, ikinci görüş ve yüzdeyle kademeli açma için Pro lisansı gerekir; yapım ve kullanım için gerekmez |
| “Doğrulanmamış: Bu paket imzalı değil …” | Paketin geçerli bir imzası yok: yalnızca kutuyu bilerek işaretledikten sonra yükleyin, nereden geldiğini kontrol edin |
| “İkinci görüş, eklentiyi yazan veya ilk inceleyen modelden farklı bir modelden gelmelidir …” | *Atölye: ikinci görüş* için, eklentiyi oluşturan ve ilk inceleyen modelden farklı bir üst düzey model seçin |

Test sırasında oluşan her şey geri alınabilir: kurulumlar talepteki *Her şeyi geri al* ile, eklentiler *Kaldır* (isteğe
bağlı olarak temizlikle birlikte) veya *Sil* ile.
