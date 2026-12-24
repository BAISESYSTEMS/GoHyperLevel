[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · **Türkçe** · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# AI asistanı (Conversation AI)

Her alt hesabın **Claude** (Anthropic) veya **OpenAI** (GPT) tabanlı kendi AI asistanı olabilir ([AI sağlayıcısı](#ai-provider-anthropic-or-openai)). Asistan gelen kutusunda yanıt önerileri ve özetler yazar, isterseniz site sohbetini kendisi yanıtlar, gelen e-postalar için yanıt taslakları oluşturur ve iş akışlarında ve MCP üzerinden kullanılabilir. Maliyetler müşterinin Anthropic hesabından (kendi API anahtarı) karşılanır ve aylık bir limitle sınırlanır.

<a id="setup"></a>
## Kurulum

1. [Anthropic Console](https://console.anthropic.com/settings/keys) içinde **API Keys** altında bir anahtar oluşturun (`sk-ant-` ile başlar). Anthropic hesabına kredi veya ödeme yöntemi ekleyin.
2. **Ayarlar → AI asistanı → Kurulum:** Anahtarı yapıştırın, **Bağlantıyı test et** seçeneğini kullanın (anahtarı Models API üzerinden kontrol eder, token harcamaz), **AI asistanını aç** kutusunu işaretleyin ve kaydedin.
3. Bir model seçin: **Claude Sonnet 5.5** (varsayılan, hızlı ve ucuz), **Claude Opus 5.5** (en güçlü, daha pahalı) veya **Claude Haiku 4.5** (en ucuz).
4. **Üslup ve kişilik** ve **Firmayla ilgili bilgiler** alanlarını doldurun.
5. **Bilgi:** Soru ve yanıtları ve serbest metni güncel tutun. İsteğe bağlı olarak bu alt hesabın **proje künyesi** (kısa açıklama, açıklama, hedefler, web sitesi; notlar, sunucular veya depolar gönderilmez) ve Huniler ve sitelerdeki **SSS blokları** da gönderilir.
6. **Kullanım ve limit:** ABD doları cinsinden aylık limit (varsayılan $20) ve isteğe bağlı olarak token limiti.

Anahtar şifrelenmiş olarak saklanır (sunucu sırrıyla AES-256-GCM) ve tarayıcıya asla geri gönderilmez. Yalnızca son dört karakteri gösterilir. Alternatif olarak ajans, ortam değişkeninde tüm alt hesaplar için tek bir anahtar belirleyebilir: `PGHL_ANTHROPIC_API_KEY` (alt hesabın kendi anahtarı yoksa geçerlidir; aylık limit yine alt hesap başına uygulanır).


<a id="ai-provider-anthropic-or-openai"></a>
## AI sağlayıcısı: Anthropic veya OpenAI

Asistan **Claude** (Anthropic, varsayılan) veya **OpenAI** (GPT, Responses API üzerinden) ile çalışır. Seçim alt hesap bazındadır, ajans için bir varsayılan vardır.

- **Ayarlar → AI asistanı → Kurulum → AI sağlayıcısı:** “Ajanstaki gibi” (ajans varsayılanını devralır), “Anthropic (Claude)” veya “OpenAI (GPT)”. OpenAI için bir OpenAI API anahtarı girersiniz ([platform.openai.com → API keys](https://platform.openai.com/api-keys) adresinden, `sk-` ile başlar), bir model seçersiniz ve **OpenAI'ı test et** seçeneğine tıklarsınız (anahtarı Models API üzerinden kontrol eder, token harcamaz). OpenAI seçiliyken Anthropic anahtarı ve modeli alanları geri plana çekilir.
- **Modeller:** GPT-5 mini (varsayılan, hızlı ve ucuz), GPT-5.1 (en güçlü), GPT-5 nano (en ucuz), GPT-4.1 mini (düşünme yok, çok hızlı; sohbet ve telefon için uygun) veya serbest metin olarak başka bir model ID'si (`ft:gpt-4.1-mini:org::id` gibi ince ayarlı modeller de olur). Akıl yürütme modelleri, yeteneklerinin **düşünme seviyesiyle** çalışır (varsayılan `xhigh`, modelin kabul ettiği düzeye indirilir; *Ayarlar → AI sağlayıcıları → Düşünme seviyesi*, bkz. [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)). Maliyet ve zaman kazanmak için kısa metinlerde ve telefon ajanında daha düşük bir seviye ayarlayın.
- **Ajans varsayılanı (Ajans → AI araçları → AI sağlayıcısı):** Ajansın sağlayıcısı, modeli ve isteğe bağlı OpenAI anahtarı. Kendi seçimi veya anahtarı olmayan her alt hesap bunu kullanır. OpenAI anahtarlarının sırası: alt hesabın anahtarı → ajansın anahtarı → sunucu ortamındaki `PGHL_OPENAI_API_KEY`.
- **Her şey seçilen sağlayıcıyı kullanır:** yanıt önerileri, özetler, sohbet botu, e-posta taslakları, “AI metni oluştur” iş akışı işlemi, telefon ajanı, video dönüştürme ve uygulamadaki sesle yazdırma (`app.services.aiRun` belirli bir sağlayıcı bilmez). JSON yanıtları (özetler, sohbet botu, telefon ajanı, dönüştürme, sesle yazdırma) OpenAI'da **Structured Outputs** kullanır (`text.format: json_schema`, şema izin veriyorsa strict). Böylece ayrıştırma ikisinde de aynı şekilde çalışır.
- **Limit ve işlem günlüğü alt hesap başına kalır:** aylık limit, SaaS paketinin limiti ve **Kullanım ve limit** altındaki günlük OpenAI çağrılarını da sayar. Çağrılar OpenAI'ın liste fiyatlarıyla hesaplanır (önbellekten gelen giriş daha ucuzdur; bilinmeyen modeller temkinli davranılarak pahalı bir model gibi fiyatlandırılır). İstekler `store: false` ile gönderilir.
- Anahtarlar Anthropic anahtarı gibi şifrelenmiş saklanır (AES-256-GCM) ve tarayıcıya asla geri gönderilmez (yalnızca son dört karakter).

<a id="in-the-inbox-conversations"></a>
## Gelen kutusunda (Konuşmalar)

- **Yanıt öner** (kanal sekmelerinin yanında, kişi sayfasında da): Seçili kanal için metin alanına bir taslak yazar (e-posta hitap ve imzayla, SMS kısa, sohbet rahat). İsteğe bağlı olarak yapay zekaya bir not verebilirsiniz, örn. “Salı günü için randevu öner”. **Gönder** seçeneğine tıklayana kadar hiçbir şey gönderilmez.
- **AI asistanı kenar çubuğu:** **Özetle** (2–4 cümle ve sonraki adım, kayıtlı kalır), bu konuşmada sohbet botunun durumu (aktif / nedeniyle birlikte ekibe devredildi / duraklatıldı), **Botu duraklat** veya **Botu yeniden devreye al**, botun oluşturduğu fırsat ve göreve linkler.
- Botun mesajları ve AI taslakları mor renkle işaretlenir (“AI asistanı” / “AI taslağı”).

Birlikte gönderilenler: kişi verileri (ad, e-posta, telefon, firma, şehir, etiketler, özel alanlar), açık fırsatlar, konuşmanın son 20 mesajı, bilgi içeriği ve çalışma saatleri durumuyla birlikte güncel saat.

<a id="live-chat-bot"></a>
## Canlı sohbet botu

**Ayarlar → AI asistanı → Canlı sohbet botu** (canlı sohbetin kendisi Ayarlar → Canlı sohbet altında açık olmalıdır):

| Mod | Davranış |
| --- | --- |
| Kapalı | Bot hiç yanıt vermez; yalnızca ekip için öneriler |
| Çalışma saatleri dışında | Yalnızca girilen çalışma saatleri dışında yanıtlar (alt hesabın saat dilimi); “başlangıç” ve “bitiş” aynı saatse = günün 24 saati |
| Her zaman | Her sohbet mesajını yanıtlar |

Sohbette bot yanıtları 🤖 ile başlar. Biri sorarsa bot yapay zeka olduğunu dürüstçe söyler. Yalnızca kayıtlı bilgileri kullanır, fiyat veya söz uydurmaz.

**Bot ziyaretçi hakkında ne bilir:** yalnızca bu sohbeti (ziyaretçi oturumunun başından itibaren) ve adı. Kişinin e-postalarını, SMS'lerini ve diğer mesajlarını, kayıtlı telefon numarasını, adresini veya fırsatlarını almaz. Sohbete bilinen bir e-posta adresi yazan biri, o kişi olduğunu kanıtlamış değildir ([güvenlik incelemesi, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). Gelen kutusunda ekip için hazırlanan öneriler ise tüm geçmişi görmeye devam eder.

**Ekibe devretme:** Aşağıdaki durumlarda bot devretme metnini yazar, ardından bu konuşmada sessiz kalır, firma e-postasına (Ayarlar → Firma) bir e-posta gönderir ve **“AI asistanı ekibe devretti”** iş akışı tetikleyicisini çalıştırır:

- ziyaretçi bir insanla görüşmek isterse (“bir çalışanla konuşmak istiyorum”, “beni geri arayın”, “bir insanla konuşayım” …),
- bir anahtar kelime geçerse (varsayılan: Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz, yani şikayet, reklamasyon, avukat, iptal, veri koruma; istediğiniz gibi değiştirebilirsiniz),
- yapay zekanın kendisi devretmek isterse veya emin değilse (en düşük güven, varsayılan %60),
- konuşma başına en fazla bot yanıtı sayısına ulaşılırsa (varsayılan 8),
- yapay zekaya ulaşılamazsa, kullanılamaz bir yanıt dönerse veya aylık limite ulaşılırsa.

Ekipten biri konuşmaya kendisi yazarsa bot iki saat boyunca karışmaz. Saatte ve alt hesap başına en fazla 120 bot yanıtı verilir.

**Müşteri adayları:** Ad veya e-posta eksikse bot bunları sorar (açıksa) ve kişiyi tamamlar. Yalnızca boş alanlar doldurulur ve başka bir kişide zaten kayıtlı olan e-posta adresi eklenmez. Satın alma ilgisi varsa, isterseniz konuşma başına bir kez bir **fırsat** (seçilen pipeline/aşama) ve “Chat-Lead nachfassen” (sohbet adayını takip et) görevi oluşturur ve ekibi bilgilendirir.

<a id="booking-appointments"></a>
### Randevu alma

**AI asistanı → Canlı sohbet botu → Randevu al:** “Site sohbeti botu randevu alabilir” açıksa bot, izin verilen takvimlerin önümüzdeki iki haftadaki boş zamanlarını alır (randevu sayfası ve AI telefon ajanıyla aynı kurallar), belirli bir güne bakabilir ve ziyaretçi bir saati onaylayıp ad, soyad ve e-postasını (veya telefonunu) verir vermez randevuyu alır. Yanıtta **Yeniden planla** ve iptal linkleriyle birlikte onay bulunur. Onay e-postası ve takvimin hatırlatmaları her randevuda olduğu gibi gelir. Bot ücretli takvimlerde veya zorunlu soruları olan takvimlerde randevu almaz; kişi başına günde en fazla iki randevu alır (10'a kadar ayarlanabilir). Yapay zekanın hangi takvimlerde randevu alabileceği ayarı, güvenlik seviyesi “Randevu al” olan AI ajanları ve MCP için de geçerlidir. Ayrıntılar [booking.md](booking.md#ai-books-appointments) dosyasında.

Teknik olarak yanıtın JSON nesnesi bu durumda bir `booking` alanı taşır (`action`: `none`, `check_slots` veya `book`, ayrıca `calendar_id`, `date`, `time`). Bir sorgulamadan sonra sunucu modele sonuçla birlikte yeniden sorar (mesaj başına en fazla üç çağrı) ve alınan saati yanıta kendisi ekler.

Teknik olarak model her sohbet mesajını sabit bir JSON nesnesiyle yanıtlar (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). API şemayı zorunlu kılar (Structured Outputs), sunucu da sıkı biçimde denetler: bilinmeyen veya eksik alanlar, yanlış tipler, geçersiz e-posta/telefon numarası → yanıt verilmez, devretme yapılır.

<a id="e-mail-drafts"></a>
## E-posta taslakları

**“Gelen e-postalar için yanıt taslağı oluştur”** açıksa, webhook üzerinden gelen her e-posta için konuşmada bir taslak oluşur (saatte en fazla 30). E-postalar **asla otomatik gönderilmez**. Taslağı kontrol edin, ardından **Gönder** veya **Sil** seçeneğini kullanın. IMAP senkronizasyonu veya içe aktarma ile alınan e-postalar taslak oluşturmaz.

<a id="workflow-action-generate-ai-text"></a>
## “AI metni oluştur” iş akışı işlemi

Yer tutuculu bir görev tanımı (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …). Kişi verileri ve son 10 mesaj otomatik olarak birlikte gönderilir. Sonuç, seçiminize göre

- bir alana (özel alanlar veya firma/şehir/ülke/web sitesi/kaynak) yazılır; sonra örneğin e-postalarda `{{contact.custom.<field>}}` ile kullanabilirsiniz,
- konuşmada bir e-posta taslağı olur (gönderilmez),
- not olarak kaydedilir.

Hatalar (örn. limite ulaşıldı) iş akışı çalıştırmasının işlem günlüğünde görünür.

<a id="ai-phone-agent"></a>
## AI telefon ajanı

Bu asistan telefonda da yanıt verir: **Ayarlar → Telefon sistemi → AI telefon ajanı** (Twilio gerekir). Buradaki bilgiyi, modeli ve aylık limiti kullanır, randevu alır, mesaj not eder ve çağrıları yönlendirir. Her konuşma sırası ve özet, **Kullanım ve limit** altında “AI telefon ajanı” olarak görünür. Limite ulaşılmışsa veya asistan kapalıysa ajan telefonu açmaz ve normal telefon sistemi (yönlendirme/sesli mesaj) devreye girer. Kurulum ve akış: [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Prompt iyileştirici

*AI ajanları → Prompt testleri* (*Ayarlar* bölümü yetkisiyle): bir **AI ajanının**, **AI telefon ajanının** (kişilik ve talimatlar) veya **özel bir promptun** talimatları için test senaryoları. Her senaryoda tipik bir müşteri mesajı ve iyi bir yanıtın yapması gerekenler yer alır (“ilk görüşmenin ücretsiz olduğunu söyler”, “çalışma saati uydurmaz”).

- **Şimdi test et:** Model her senaryoyu güncel talimatlarla yanıtlar, ikinci ve katı bir çağrı da yanıtı puanlar (geçti evet/hayır, 0–10 puan, gerekçe). Sonuç kayıtlı kalır, böylece her değişiklikten sonra aynı testi yeniden çalıştırabilirsiniz. Her senaryo iki AI çağrısına mal olur (günlükte amaç `prompt_lab`, aynı aylık limit). Test başına en fazla 10 senaryo.
- **İyileştirme öner:** Yapay zeka başarısız senaryolardan yola çıkarak değişiklik listesiyle birlikte gözden geçirilmiş talimatlar önerir (uydurulmuş bilgiler `[PREIS]` gibi yer tutucularla değiştirilir). Öneriyi inceleyip **Uygula** seçeneğine tıklayana kadar hiçbir şey değişmez. Uygulama, ajanın veya telefon ajanının kendi yolundan yapılır (işlem günlüğü, geri alma).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (isteğe bağlı `{prompt}` = bir taslağı kaydetmeden test eder), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. Modül: `server/modules/prompt-lab.ts`.
- Yalnızca *AI ajanları* altında da görebildiğiniz ajanlar: bir çalışma arkadaşının özel ajanını (ve üzerindeki testleri) başka kimse göremez, yönetici bile. Alt hesabın API anahtarı yalnızca paylaşılan ajanları görür.

## MCP

`ghl_ai_suggest_reply` aracı (`conversation_id` veya `contact_id`, isteğe bağlı `channel`, `instruction`, ajans anahtarıyla `location_id`): `{text, subject, channel}` döndürür, hiçbir şey göndermez ve aylık limitten sayılır.

<a id="costs-log-and-security"></a>
## Maliyet, işlem günlüğü ve güvenlik

- **Her çağrı günlüğe yazılır** (amaç, model, giriş/çıkış/önbellek token'ları, maliyet, süre, hata). **Kullanım ve limit** aylık toplamı, amaca göre dağılımı ve son çağrıları gösterir. Maliyetler Anthropic'in liste fiyatlarından tahmin edilir; esas olan Anthropic'teki faturadır.
- **Aylık limit:** Limite ulaşıldığında asistan yeni çağrıları reddeder (gelen kutusunda ve iş akışı günlüğünde mesaj görünür; sohbet botu ekibe devreder).
- **Prompt önbelleği:** Sabit kurallar ve bilgi, sistem promptunun başında durur ve önbelleğe alınır. Yinelenen istekler bunun için yalnızca küçük bir bölüm öder (“bunun önbellekten” olarak görünür).
- **Gizli bilgiler:** Gönderimden önce tüm metinlerden API anahtarları, token'lar, şifreler (“Passwort: …”), kart numaraları ve IBAN'lar çıkarılır. `passwort`, `token`, `iban`, `zugang` gibi adlara sahip özel alanlar hiç gönderilmez.
- Anthropic kaynaklı **hatalar** (geçersiz anahtar, hız sınırı, aşırı yük, reddedilen istek) Almanca bir mesaj olarak görünür. Aşırı yükte bir kez yeniden denenir.
- Sonnet 5.5 ve Opus 5.5 için güvenlik reddi durumunda Anthropic'in sunucu tarafı yedeği açıktır (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`). Hesap bu betayı tanımıyorsa betasız yeniden denenir.

## API

| Yöntem | Yol | Bölüm | Amaç |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | tümü | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Ayarlar | Ayarları okur/kaydeder (ayarlamak için `api_key`, kaldırmak için `api_key: null`) |
| POST | `/api/ai/test` | Ayarlar | Anahtarı kontrol eder (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Ayarlar | AI sağlayıcısı `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (anahtar asla döndürülmez) |
| POST | `/api/ai/provider/test` | Ayarlar | OpenAI anahtarını kontrol eder (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Yönetici | Ajans varsayılanı: sağlayıcı, model ve OpenAI anahtarı |
| GET | `/api/ai/usage?limit=` | Ayarlar | Aylık toplam, amaca göre, son çağrılar |
| GET/PUT | `/api/ai-booking/settings` | Ayarlar | Randevu alma: `{chat_bot, calendars, per_contact_day}` ve `bookable` alanlı takvimler ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Konuşmalar | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Konuşmalar | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Konuşmalar | Bot durumu ve özet; PATCH `{bot_status: active \| paused}` |
