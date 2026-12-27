[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · **Türkçe** · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# AI ile medya üretimi (Yapay zeka stüdyosu)

Kendi AI sağlayıcınızla, onun sunduğu herhangi bir modelle **görsel, video, müzik, metinden konuşma ve yazıya dökme** işlemleri yapın. HyperLevel yapay zekayı asla yeniden satmaz: kendi anahtarınızı bağlarsınız (BYOK, *bring your own key*, yani kendi anahtarınızı getirin) ve ödemeyi doğrudan sağlayıcıya yaparsınız. Sonuçlar indirilip HyperLevel'de saklanır. Böylece sağlayıcının linklerinin süresi dolsa bile e-postalarınız, hunileriniz veya gönderileriniz bozulmaz.

Nerede: **Pazarlama → Yapay zeka stüdyosu** (*Görsel*, *Video*, *Ses*, *Konuşma*, *Özel sağlayıcılar* sekmeleri); e-posta düzenleyicisinde, huni düzenleyicisinde, Social Planner'ın gönderi düzenleyicisinde ve blog/kurs/topluluk görsel alanlarında **AI görseli oluştur** butonu; ayrıca üç iş akışı işlemi, beş MCP aracı ve mobil API.

<a id="connect-a-provider-byok"></a>
## Sağlayıcı bağlama (BYOK)

Anahtarlar ortak AI bağlantı kayıt defterinde durur: **Ayarlar → AI sağlayıcıları (BYOK)** (bir alt hesabın tüm AI özellikleri için tek yer). Yapay zeka stüdyosu, bir sağlayıcıyı her çağırdığında kayıt defterinden bir bağlantı ister (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) ve anahtarları hiçbir zaman işlerde, günlüklerde veya tarayıcıda saklamaz. Bağlantı yoksa her ekran, araç ve işlem şunu söyler: *“Lütfen önce Ayarlar → AI sağlayıcıları (BYOK) altında bir sağlayıcı bağlayın”*.

Yetenekler: `image`, `video`, `audio_tts` (metinden konuşmaya), `audio_music` (müzik ve ses) ve `stt` (konuşmadan metne). Bir bağlantı bunların birkaçını karşılayabilir. Model alanı her zaman serbest metin kabul eder, böylece yeni modeller çıktıkları gün çalışır.

<a id="providers"></a>
## Sağlayıcılar

| Sağlayıcı (hazır ayar id'si) | Yapabildikleri | Kimlik doğrulama (varsayılan) | Kullanılan uç noktalar | Örnek model id'leri |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | görsel, video, TTS, müzik, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | görsel, video, TTS, müzik, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; kendi uç noktaları: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o görsel `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; kendi uç noktaları: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | görsel, video, TTS, müzik, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` veya `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, topluluk modelleri için `owner/name:version` (örn. Whisper, MusicGen) |
| **OpenAI** (`openai`) | görsel, video (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, referans görsel), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | görsel, video (Veo), TTS, müzik (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, yazıya dökme), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), eski `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | görsel, müzik | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, eşzamanlı) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (ses listesi), müzik, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | görsel, video | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (görselden videoya), `veo3.1` |
| **Luma Dream Machine** (`luma`) | görsel, video | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **Özel HTTP** (`custom_http`) | her şey | bağlantıdan | sizin şablonunuz | ne isterseniz, aşağıya bakın |

Temel URL'ler bağlantıdan gelir (AB uç noktası veya proxy kullanılabilir); varsayılanlar resmi adreslerdir. Bilinmeyen bir hazır ayar id'si HTTP şablonuna düşer, böylece yeni hazır ayarlar çalışmaya devam eder.

<a id="input-mapping"></a>
### Girdilerin eşlenmesi

Form alanları (prompt, negatif prompt, en-boy oranı, süre, seed, ses, dil, referans görsel/ses) her sağlayıcının alan adlarına eşlenir. Örneğin fal üzerindeki FLUX için `image_size: "landscape_16_9"`, OpenAI için `size: "1536x1024"`, Runway için `ratio: "1280:720"`, Veo için `aspectRatio`. Modeller birbirinden çok farklıdır. Bu yüzden **Gelişmiş parametreler (JSON)** olduğu gibi aktarılır ve üretilen alanlara göre önceliklidir: bununla bir modelin sahip olduğu her seçeneği kullanabilirsiniz (adım sayısı, guidance, LoRA'lar, kamera kontrolü, `generate_audio`, çözünürlük …).

<a id="pricing-notes"></a>
### Fiyatlandırma notları

Sağlayıcı maliyeti bildirdiğinde HyperLevel bunu gösterir (kie.ai kredileri, OpenAI görsel token'ları, ElevenLabs karakterleri, fal/Replicate işlem saniyeleri). Stability için liste fiyatı tahmin olarak (≈) gösterilir. Tipik büyüklükler aşağıdadır; her zaman sağlayıcının güncel fiyat listesine bakın:

- **fal.ai**: çıktı başına (görseller kabaca bir sentin onda birkaçı ile birkaç sent arası, video saniye başına); ön ödemeli kredi.
- **kie.ai**: görev başına kredi (kendi belgelerine göre: görseller genellikle 10–50 kredi, videolar 100–500).
- **Replicate**: resmi modeller çıktı başına, diğerleri GPU süresinin saniyesi başına.
- **OpenAI**: görseller kalite/boyuta göre (token bazlı), TTS karakter başına, yazıya dökme dakika başına, Sora videonun saniyesi başına.
- **Gemini**: Nano Banana görsel başına, Veo videonun saniyesi başına, TTS token başına; bazı modellerde ücretsiz kademe.
- **Stability AI**: krediler (her biri $0.01): Ultra 8, Core 3, SD 3.5 Large 6.5.
- **ElevenLabs**: paketinizdeki karakterler; müzik üretim başına.
- **Runway / Luma**: videonun saniyesi başına veya üretim başına kredi.

<a id="how-a-job-runs"></a>
## Bir iş nasıl çalışır

1. Bir istek (Yapay zeka stüdyosu, düzenleyici butonu, iş akışı, MCP, uygulama) `genmedia_jobs` içinde bir iş oluşturur (alt hesap, kullanıcı, sağlayıcı, model, yetenek, girdi, durum) ve hemen yanıt döner.
2. İş arka planda gönderilir. Eşzamanlı API'ler (OpenAI görsel/konuşma, Stability, ElevenLabs, Gemini `generateContent`) işi orada bitirir. Eşzamansız olanları (fal kuyruğu, kie görevleri, Replicate predictions, Gemini/Veo işlemleri, OpenAI Sora, Runway, Luma) **zamanlayıcı giderek uzayan aralıklarla sorgular**.
3. HyperLevel herkese açık bir `https://` adresinde çalışıyorsa, bunu destekleyen sağlayıcılara **işe özel bir geri çağrı URL'si** verilir (`/hooks/genmedia/<token>`, 24 rastgele bayt, yalnızca SHA-256 olarak saklanır). İmzalı geri çağrılar doğrulanır: fal.ai (JWKS üzerinden ED25519), Replicate (hesabın webhook gizli anahtarıyla HMAC), kie.ai (bağlantıda `webhookSecret` varsa HMAC). İmzasız geri çağrılara (Luma, gizli anahtarsız kie, sahte olanlar) asla güvenilmez: yalnızca HyperLevel'in sağlayıcıya hemen sormasını sağlarlar.
4. Sonuçlar **SSRF koruması** ile indirilir (özel, loopback, link-local veya metadata adreslerine izin verilmez; hem yazılan hem çözümlenen IP kontrol edilir, her yönlendirmede yeniden; sağlayıcı anahtarı yalnızca sağlayıcının kendi sunucularına gönderilir). Ayrıca **boyut sınırları** (görseller 30 MB, ses 60 MB, video 200 MB) ve **dosya baytlarından tür kontrolü** uygulanır (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A; asla HTML/SVG kabul edilmez). Gemini'nin ham PCM konuşma çıktısı WAV'a dönüştürülür.
5. Dosyalar `data/genmedia/` altında saklanır ve `/genmedia/f/<random>.<ext>` adresinden sunulur (videoda ileri sarma için bayt aralıkları desteklenir). **Kütüphaneye ekle**, bir sonucu medya kütüphanesine kopyalar (`/uploads/…`); bir işi silmek kütüphanedeki kopyaları korur. Yüklenen girdiler (referans görseller, yazıya dökülecek kayıtlar) 30 gün sonra silinir.
6. Geçici hatalarda (ağ, 429, 5xx) artan bekleme süreleriyle en fazla 5 kez yeniden denenir. Gönderim ise yalnızca sağlayıcı 429/5xx ile yanıt verdiğinde yinelenir; böylece bir zaman aşımı asla ikinci bir ücretli iş oluşturmaz. İşler 15 dk. (görsel, ses), 20 dk. (yazıya dökme) veya 45 dk. (video) sonunda zaman aşımına uğrar. Alt hesap başına aynı anda en fazla 10 iş çalışır.

Bir iş bittiğinde `genmedia.completed` olayı (`{contactId?, jobId, capability, url, urls, text}`) tetiklenir. Bunu **AI medyası hazır** iş akışı tetikleyicisi olarak ve giden webhook'larda kullanabilirsiniz. Hatalarda `genmedia.failed` tetiklenir.

<a id="using-results-everywhere"></a>
## Sonuçları her yerde kullanma

- **Galeri** (sekme başına): önizleme, sağlayıcı maliyeti, *İndir*, *Kütüphaneye ekle*, *Sosyal gönderi* (Social Planner'da taslak; görseller olağan yoldan, videolar imzalı medya linki olarak), *E-postaya/huniye* (kütüphaneye ekler ve linki kopyalar), *Yeniden* (aynı ayarlarla), *Varyasyon* (yeni seed), *Düzenle* (ayarları forma yükler), *İptal et*/*Sil*.
- E-posta düzenleyicisinin görsel seçicisinde, huni düzenleyicisinin görsel alanlarında, sosyal medya gönderisi düzenleyicisinde ve blog/kurs/topluluk görsel seçicisinde **AI görseli oluştur**: prompt → görsel → medya kütüphanesine ve alana yerleşir.
- **Video stüdyosu**: OpenShorts'un AI kısa videoları kendi fal.ai anahtarını kullanır. API'sinde henüz b-roll girdisi olmadığından üretilen videolar ona bağlanmamıştır (bunun yerine indirin veya linki kullanın).
- **Voice AI**: telefon ajanı Twilio `<Say>` sesleriyle konuşur. Her konuşma sırasında ElevenLabs/OpenAI sesi çalmak, önceden üretilmiş sesle bir `<Play>` akışı gerektirir ve gecikme ekler; bu yüzden bağlanmamıştır.

<a id="workflow-actions"></a>
## İş akışı işlemleri

| İşlem | Alanlar | Sonucun gittiği yer |
| --- | --- | --- |
| **AI görseli oluştur** (`genmedia_image`) | bağlantı (isteğe bağlı), model, birleştirme alanlı prompt, en-boy oranı | özel alan (link), kişiye not (linkle birlikte), sosyal gönderi taslağı veya yalnızca Yapay zeka stüdyosu |
| **AI videosu oluştur** (`genmedia_video`) | + süre | aynı |
| **Metinden konuşmaya** (`genmedia_tts`) | birleştirme alanlı metin, ses | özel alan veya not |

İşlem, işi başlatır ve iş akışı devam eder. Sonuç, sağlayıcı bitirdiğinde gelir (her zaman medya kütüphanesinde de bulunur). Sonraki adımları **AI medyası hazır** tetikleyicisiyle zincirleyin; örneğin kişiye `{{event.url}}` içeren bir e-posta gönderin.

<a id="mcp-tools"></a>
## MCP araçları

Alt hesap kapsamındadır (arayüzle aynı yetkiler, kontroller ve denetim günlüğü; uygulama içi ajan ve Claude/ChatGPT/Codex bunları kendiliğinden alır):

- `ghl_generate_image`: prompt, model, en-boy oranı, seed, referans `image_url`, ham `params`, `wait_seconds` (varsayılan 60)
- `ghl_generate_video`: prompt, süre, en-boy oranı, başlangıç görseli; `wait_seconds` belirtilmezse `job_id` değerini hemen döndürür
- `ghl_generate_audio`: `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe`: `audio_url` veya `upload_id`, `language`
- `ghl_get_media_job`: durum, dosya URL'leri (medya kütüphanesi), metin, maliyet, hata

<a id="add-any-provider-with-an-http-template"></a>
## HTTP şablonuyla istediğiniz sağlayıcıyı ekleme

Yapay zeka stüdyosu → **Özel sağlayıcılar** → *+ Şablon*. Anahtar için BYOK ayarlarında *Özel sağlayıcı (HTTP)* türünde bir bağlantı (kimlik doğrulama biçimi bearer / header / query) ve isterseniz bir temel URL oluşturun.

| Alan | Anlamı |
| --- | --- |
| Adres | `https://…` veya bağlantının temel URL'sinden sonraki yol; `{{api_key}}` burada ve üst bilgilerde kullanılabilir (başka hiçbir yerde) |
| Yöntem, Üst bilgiler | `POST`/`GET`/`PUT`, JSON olarak ek üst bilgiler |
| JSON body | `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}` yer tutucuları. Bir metin içinde kaçışlanırlar; tek başına metnin tamamı olan `"{{seed}}"` JSON türünü korur (sayı, nesne, boşsa `null`) |
| Sonuç yolu | dosyanın bulunduğu yer: `images[0].url`, `output`, `data[*].url`, `$.result.video` (bir URL, URL listesi veya `url` içeren nesneler) ya da **Base64** verisi. Konuşmadan metne için: *Metin yolu* |
| Eşzamansız | ilk yanıttaki değerleri kullanan durum URL'si (`https://api.example.com/v1/tasks/{{response.id}}`), durum yolu + “tamamlandı” değerleri, isteğe bağlı başarısızlık yolu/değerleri ve hata yolu, aralık |

Örnek: eşzamansız bir görsel API'si:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Yanıt olarak dosyanın kendisini döndüren API'ler (birçok TTS hizmeti) sonuç yolu gerektirmez: geçerli bir medya dosyası olan ikili yanıt olduğu gibi alınır. Kendi ağınızda barındırdığınız hizmetler (ComfyUI, yerel bir TTS), sunucu `PGHL_ALLOW_PRIVATE_FETCH=1` ile çalışmıyorsa SSRF koruması tarafından engellenir.

<a id="security--rights"></a>
## Güvenlik ve yetkiler

- İşler, dosyalar, şablonlar ve girdiler alt hesapla sınırlıdır; diğer alt hesaplar 404 alır. Saklanan dosya adları, medya kütüphanesindeki gibi rastgeledir (24 karakter).
- Müşteri girişleri *Social Planner*, *Huniler ve siteler*, *Kampanyalar ve şablonlar* veya *Kurslar* içerik bölümlerinden birine ihtiyaç duyar; menü girdisi *Social Planner* bölümünü izler. SaaS modunda, paket bu bölümlerin hiçbirini içermiyorsa Yapay zeka stüdyosu kapalıdır; duraklatılmış hesaplar salt okunurdur. Sosyal kanallarda paylaşım yapmak için ayrıca sosyal medya bölümü gerekir.
- Bir alt hesabın API anahtarları ve MCP OAuth token'ları yalnızca kendi alt hesabına erişir; cihaz token'ları (`ghm_…`) yalnızca `/api/mobile/genmedia` üzerinde çalışır.
- Prompt'lar ve parametreler doğrulanır (uzunluk, ≤ 20 KB JSON nesnesi, en-boy oranları, süreler); referans dosyalar kendi yüklemeleriniz veya herkese açık `https://` linkleri olmalıdır; kie.ai görev yolları, bağlantının sunucusundaki `/api/…` yolları olmalıdır.

<a id="configuration"></a>
## Yapılandırma

| Değişken | Varsayılan | Anlamı |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | saklanan en büyük sonuç |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | türe göre 15/20/45 | bu kadar dakika sonra işten vazgeçilir |
| `PGHL_ALLOW_PRIVATE_FETCH` | kapalı | özel/LAN adreslerine izin verir (kendi barındırdığınız üreticiler) |

## API

REST uç noktaları için [docs/api.md → Yapay zeka stüdyosu](api.md#ai-studio-media-generation), `POST /api/mobile/genmedia` için [Mobil uygulama](api.md#mobile-app) bölümüne bakın.

<a id="to-verify-with-real-keys"></a>
## Gerçek anahtarlarla doğrulanacaklar

Adaptörler sağlayıcıların herkese açık belgelerine (Ekim 2026) göre yazılmıştır ve canlı hesaplarla değil, kayıtlı yanıt yapılarını taklit eden sahte hizmetlerle test edilmiştir. Gerçek anahtarlarla kontrol etmeye değer noktalar: model başına fal girdi alan adları (`image_size` ile `aspect_ratio` farkı, süre biçimleri), kie.ai market model id'leri ve Suno/Midjourney eski uç noktaları, Gemini `imageConfig` ve Veo `durationSeconds` türleri, data URL'leriyle OpenAI `images/edits` JSON'u, Stability multipart alan adları, ElevenLabs maliyet üst bilgisinin adı, token gerektiren Replicate dosya URL'leri ve fal/Replicate webhook imzaları.
