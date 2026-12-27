[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · **हिन्दी** · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# AI मीडिया जनरेशन (AI स्टूडियो)

अपने AI प्रोवाइडर के साथ **इमेज, वीडियो, संगीत, टेक्स्ट-टू-स्पीच और ट्रांसक्रिप्ट** बनाएँ – वह जो भी मॉडल देता है, उनमें से कोई भी। HyperLevel AI को कभी दोबारा नहीं बेचता: आप अपनी कुंजी कनेक्ट करते हैं (BYOK, *bring your own key*) और भुगतान सीधे प्रोवाइडर को करते हैं। नतीजे डाउनलोड होकर HyperLevel में रखे जाते हैं, इसलिए प्रोवाइडर के लिंक की मियाद ख़त्म होने पर भी आपके ईमेल, फ़नल या पोस्ट नहीं टूटते।

कहाँ: **मार्केटिंग → AI स्टूडियो** (टैब *इमेज*, *वीडियो*, *ऑडियो*, *स्पीच*, *अपने प्रोवाइडर*), ईमेल बिल्डर, फ़नल बिल्डर, सोशल प्लानर कंपोज़र और ब्लॉग/कोर्स/कम्युनिटी के इमेज फ़ील्ड में **AI इमेज बनाएँ** बटन, तीन वर्कफ़्लो एक्शन, पाँच MCP टूल और मोबाइल API।

<a id="connect-a-provider-byok"></a>
## प्रोवाइडर कनेक्ट करें (BYOK)

कुंजियाँ साझा AI कनेक्शन रजिस्ट्री में रहती हैं: **सेटिंग → AI प्रोवाइडर (BYOK)** (सब-अकाउंट की हर AI सुविधा के लिए एक ही जगह)। AI स्टूडियो प्रोवाइडर को कॉल करते समय हर बार रजिस्ट्री से कनेक्शन माँगता है (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) और कुंजियों को कभी जॉब, लॉग या ब्राउज़र में नहीं रखता। कनेक्शन के बिना हर स्क्रीन, टूल और एक्शन यही कहता है: *“कृपया पहले सेटिंग → AI प्रोवाइडर (BYOK) में कोई प्रोवाइडर कनेक्ट करें”*।

क्षमताएँ: `image`, `video`, `audio_tts` (टेक्स्ट से आवाज़), `audio_music` (संगीत और साउंड) और `stt` (आवाज़ से टेक्स्ट)। एक कनेक्शन इनमें से कई क्षमताएँ दे सकता है; मॉडल फ़ील्ड हमेशा खुला टेक्स्ट लेती है, इसलिए नए मॉडल रिलीज़ के दिन ही काम करते हैं।

<a id="providers"></a>
## प्रोवाइडर

| प्रोवाइडर (प्रीसेट id) | क्या कर सकता है | ऑथ (डिफ़ॉल्ट) | इस्तेमाल होने वाले एंडपॉइंट | मॉडल id के उदाहरण |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | इमेज, वीडियो, TTS, संगीत, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | इमेज, वीडियो, TTS, संगीत, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; अपने एंडपॉइंट: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; अपने एंडपॉइंट: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | इमेज, वीडियो, TTS, संगीत, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` या `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, कम्युनिटी मॉडल के लिए `owner/name:version` (जैसे Whisper, MusicGen) |
| **OpenAI** (`openai`) | इमेज, वीडियो (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, रेफ़रेंस इमेज), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | इमेज, वीडियो (Veo), TTS, संगीत (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, ट्रांसक्रिप्शन), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), पुराना `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | इमेज, संगीत | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, सिंक्रोनस) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (आवाज़ों की लिस्ट), संगीत, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | इमेज, वीडियो | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (इमेज से वीडियो), `veo3.1` |
| **Luma Dream Machine** (`luma`) | इमेज, वीडियो | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **Custom HTTP** (`custom_http`) | सब कुछ | कनेक्शन से | आपका टेम्पलेट | कुछ भी – नीचे देखें |

बेस URL कनेक्शन से आते हैं (EU एंडपॉइंट या प्रॉक्सी भी चलता है); डिफ़ॉल्ट आधिकारिक वाले हैं। अज्ञात प्रीसेट id HTTP टेम्पलेट पर लौट आती है, इसलिए नए प्रीसेट भी चलते रहते हैं।

<a id="input-mapping"></a>
### इनपुट मैपिंग

फ़ॉर्म की फ़ील्ड (प्रॉम्प्ट, नेगेटिव प्रॉम्प्ट, आस्पेक्ट रेशियो, अवधि, सीड, आवाज़, भाषा, रेफ़रेंस इमेज/ऑडियो) हर प्रोवाइडर के अपने फ़ील्ड नामों से जोड़ी जाती हैं – जैसे fal पर FLUX के लिए `image_size: "landscape_16_9"`, OpenAI के लिए `size: "1536x1024"`, Runway के लिए `ratio: "1280:720"`, Veo के लिए `aspectRatio`। मॉडल आपस में काफ़ी अलग होते हैं, इसलिए **उन्नत पैरामीटर (JSON)** बिना बदले आगे भेजे जाते हैं और बनाई गई फ़ील्ड को ओवरराइड करते हैं: इनसे आप किसी मॉडल का हर विकल्प इस्तेमाल कर सकते हैं (स्टेप्स, गाइडेंस, LoRA, कैमरा कंट्रोल, `generate_audio`, रेज़ोल्यूशन …)।

<a id="pricing-notes"></a>
### कीमत पर नोट

प्रोवाइडर जब लागत बताता है तब HyperLevel उसे दिखाता है (kie.ai क्रेडिट, OpenAI इमेज टोकन, ElevenLabs कैरेक्टर, fal/Replicate कंप्यूट सेकंड); Stability अपनी लिस्ट कीमत अनुमान (≈) के रूप में दिखाता है। आमतौर पर इतना खर्च होता है – प्रोवाइडर की ताज़ा प्राइस लिस्ट हमेशा देख लें:

- **fal.ai** – हर आउटपुट पर (इमेज लगभग एक सेंट के कुछ दसवें हिस्से से कुछ सेंट तक, वीडियो प्रति सेकंड); प्रीपेड क्रेडिट।
- **kie.ai** – हर टास्क पर क्रेडिट (उनके डॉक्स के अनुसार इमेज आमतौर पर 10–50 क्रेडिट, वीडियो 100–500)।
- **Replicate** – आधिकारिक मॉडल हर आउटपुट पर, बाकी GPU समय के प्रति सेकंड पर।
- **OpenAI** – इमेज क्वालिटी/साइज़ के अनुसार (टोकन आधारित), TTS प्रति कैरेक्टर, ट्रांसक्रिप्शन प्रति मिनट, Sora वीडियो के प्रति सेकंड।
- **Gemini** – Nano Banana प्रति इमेज, Veo वीडियो के प्रति सेकंड, TTS प्रति टोकन; कुछ मॉडल के लिए फ़्री टियर।
- **Stability AI** – क्रेडिट (हर एक $0.01): Ultra 8, Core 3, SD 3.5 Large 6.5।
- **ElevenLabs** – आपके प्लान के कैरेक्टर; संगीत प्रति जनरेशन।
- **Runway / Luma** – वीडियो के प्रति सेकंड या प्रति जनरेशन क्रेडिट।

<a id="how-a-job-runs"></a>
## जॉब कैसे चलता है

1. कोई अनुरोध (AI स्टूडियो, एडिटर बटन, वर्कफ़्लो, MCP, ऐप) `genmedia_jobs` में एक जॉब बनाता है (सब-अकाउंट, उपयोगकर्ता, प्रोवाइडर, मॉडल, क्षमता, इनपुट, स्टेटस) और तुरंत लौट आता है।
2. जॉब बैकग्राउंड में भेजा जाता है। सिंक्रोनस API (OpenAI इमेज/स्पीच, Stability, ElevenLabs, Gemini `generateContent`) वहीं पूरे हो जाते हैं; एसिंक्रोनस वाले (fal क्यू, kie टास्क, Replicate प्रेडिक्शन, Gemini/Veo ऑपरेशन, OpenAI Sora, Runway, Luma) को **शेड्यूलर बढ़ते अंतराल पर पोल** करता है।
3. अगर HyperLevel किसी सार्वजनिक `https://` पते पर चलता है, तो जो प्रोवाइडर इसे सपोर्ट करते हैं उन्हें **हर जॉब का अपना कॉलबैक URL** (`/hooks/genmedia/<token>`, 24 रैंडम बाइट, केवल SHA-256 के रूप में सहेजा गया) मिलता है। साइन किए हुए कॉलबैक जाँचे जाते हैं – fal.ai (ED25519, इसके JWKS से), Replicate (अकाउंट के वेबहुक सीक्रेट से HMAC), kie.ai (जब कनेक्शन में `webhookSecret` हो तब HMAC)। बिना साइन वाले कॉलबैक (Luma, सीक्रेट के बिना kie, जाली) पर कभी भरोसा नहीं किया जाता: वे बस HyperLevel से तुरंत प्रोवाइडर से स्थिति पूछवाते हैं।
4. नतीजे **SSRF गार्ड** के साथ डाउनलोड होते हैं (कोई प्राइवेट, लूपबैक, लिंक-लोकल या मेटाडेटा पता नहीं – लिटरल और रिज़ॉल्व हुए IP पर जाँचा जाता है, हर रीडायरेक्ट पर फिर से; प्रोवाइडर की कुंजी केवल प्रोवाइडर के अपने होस्ट को भेजी जाती है), **साइज़ सीमाओं** के साथ (इमेज 30 MB, ऑडियो 60 MB, वीडियो 200 MB) और बाइट्स से **टाइप जाँच** के साथ (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A – HTML/SVG कभी नहीं)। Gemini की कच्ची PCM स्पीच WAV बन जाती है।
5. फ़ाइलें `data/genmedia/` में रखी जाती हैं और `/genmedia/f/<random>.<ext>` पर परोसी जाती हैं (वीडियो सीक के लिए बाइट रेंज के साथ)। **मीडिया लाइब्रेरी में** किसी नतीजे की कॉपी मीडिया लाइब्रेरी (`/uploads/…`) में रख देता है; जॉब हटाने पर लाइब्रेरी की कॉपी बनी रहती हैं। अपलोड किए गए इनपुट (रेफ़रेंस इमेज, ट्रांसक्राइब करने की रिकॉर्डिंग) 30 दिन बाद हटा दिए जाते हैं।
6. अस्थायी त्रुटियाँ (नेटवर्क, 429, 5xx) बैकऑफ़ के साथ 5 बार तक दोहराई जाती हैं – सबमिट तभी दोहराया जाता है जब प्रोवाइडर ने 429/5xx में जवाब दिया हो, ताकि टाइमआउट से कभी दूसरा पेड जॉब न बने। जॉब 15 मिनट (इमेज, ऑडियो), 20 मिनट (ट्रांसक्रिप्ट) या 45 मिनट (वीडियो) बाद टाइमआउट हो जाते हैं। हर सब-अकाउंट में एक साथ अधिकतम 10 जॉब चलते हैं।

जॉब पूरा होने पर इवेंट `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) चलता है – इसे वर्कफ़्लो ट्रिगर **AI मीडिया तैयार** और आउटगोइंग वेबहुक के लिए इस्तेमाल किया जा सकता है; त्रुटि होने पर `genmedia.failed` चलता है।

<a id="using-results-everywhere"></a>
## नतीजे हर जगह इस्तेमाल करें

- **गैलरी** (हर टैब में): प्रीव्यू, प्रोवाइडर की लागत, *डाउनलोड*, *मीडिया लाइब्रेरी में*, *सोशल पोस्ट* (सोशल प्लानर में ड्राफ़्ट – इमेज सामान्य रास्ते से, वीडियो साइन किए गए मीडिया लिंक के रूप में), *ईमेल/फ़नल में* (लाइब्रेरी में जोड़ता है और लिंक कॉपी करता है), *दोबारा* (वही सेटिंग), *वेरिएशन* (नया सीड), *संपादित करें* (सेटिंग को फ़ॉर्म में लोड करें), *रद्द करें*/*हटाएँ*।
- ईमेल बिल्डर के इमेज पिकर, फ़नल बिल्डर के इमेज फ़ील्ड, सोशल कंपोज़र और ब्लॉग/कोर्स/कम्युनिटी इमेज पिकर में **AI इमेज बनाएँ**: प्रॉम्प्ट → इमेज → वह मीडिया लाइब्रेरी और फ़ील्ड में पहुँच जाती है।
- **वीडियो स्टूडियो**: OpenShorts के AI शॉर्ट्स अपनी fal.ai कुंजी इस्तेमाल करते हैं; इसके API में अभी b-roll इनपुट नहीं है, इसलिए बनाए गए वीडियो इसमें जुड़े नहीं हैं (डाउनलोड करें या लिंक इस्तेमाल करें)।
- **Voice AI**: फ़ोन एजेंट Twilio `<Say>` आवाज़ों से बोलता है; हर बारी में ElevenLabs/OpenAI ऑडियो चलाने के लिए पहले से बनाए ऑडियो के साथ `<Play>` फ़्लो चाहिए और इससे देरी बढ़ती है, इसलिए इसे जोड़ा नहीं गया है।

<a id="workflow-actions"></a>
## वर्कफ़्लो एक्शन

| एक्शन | फ़ील्ड | नतीजा कहाँ जाता है |
| --- | --- | --- |
| **AI इमेज बनाएँ** (`genmedia_image`) | कनेक्शन (वैकल्पिक), मॉडल, मर्ज फ़ील्ड वाला प्रॉम्प्ट, आस्पेक्ट रेशियो | कस्टम फ़ील्ड (लिंक), संपर्क पर नोट (लिंक के साथ), सोशल पोस्ट ड्राफ़्ट, या केवल AI स्टूडियो |
| **AI वीडियो बनाएँ** (`genmedia_video`) | + अवधि | वही |
| **टेक्स्ट से आवाज़** (`genmedia_tts`) | मर्ज फ़ील्ड वाला टेक्स्ट, आवाज़ | कस्टम फ़ील्ड या नोट |

एक्शन जॉब शुरू करके वर्कफ़्लो को आगे बढ़ा देता है; नतीजा प्रोवाइडर के काम पूरा करने पर आता है (हमेशा मीडिया लाइब्रेरी में भी)। आगे के काम ट्रिगर **AI मीडिया तैयार** से जोड़ें – जैसे `{{event.url}}` के साथ संपर्क को ईमेल भेजना।

<a id="mcp-tools"></a>
## MCP टूल

सब-अकाउंट तक सीमित (वही अधिकार, जाँच और ऑडिट लॉग जो UI में हैं; ऐप के अंदर का एजेंट और Claude/ChatGPT/Codex इन्हें अपने-आप पा लेते हैं):

- `ghl_generate_image` – प्रॉम्प्ट, मॉडल, आस्पेक्ट रेशियो, सीड, रेफ़रेंस `image_url`, कच्चे `params`, `wait_seconds` (डिफ़ॉल्ट 60)
- `ghl_generate_video` – प्रॉम्प्ट, अवधि, आस्पेक्ट रेशियो, शुरुआती इमेज; `wait_seconds` सेट न हो तो `job_id` तुरंत लौटाता है
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` या `upload_id`, `language`
- `ghl_get_media_job` – स्टेटस, फ़ाइल URL (मीडिया लाइब्रेरी), टेक्स्ट, लागत, त्रुटि

<a id="add-any-provider-with-an-http-template"></a>
## HTTP टेम्पलेट से कोई भी प्रोवाइडर जोड़ें

AI स्टूडियो → **अपने प्रोवाइडर** → *+ टेम्पलेट*। कुंजी के लिए BYOK सेटिंग में *अपना प्रोवाइडर (HTTP)* प्रकार का कनेक्शन बनाएँ (ऑथ शैली bearer / header / query) और चाहें तो बेस URL भी दें।

| फ़ील्ड | मतलब |
| --- | --- |
| पता | `https://…` या कनेक्शन के बेस URL के बाद का पाथ; `{{api_key}}` यहाँ और हेडर में चलता है (कहीं और नहीं) |
| मेथड, हेडर | `POST`/`GET`/`PUT`, अतिरिक्त हेडर JSON के रूप में |
| JSON बॉडी | प्लेसहोल्डर `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`। स्ट्रिंग के अंदर इन्हें एस्केप किया जाता है; पूरी स्ट्रिंग के रूप में `"{{seed}}"` JSON टाइप बनाए रखता है (संख्या, ऑब्जेक्ट, खाली होने पर `null`) |
| नतीजे का पाथ | फ़ाइल कहाँ है: `images[0].url`, `output`, `data[*].url`, `$.result.video` (एक URL, URL की लिस्ट या `url` वाले ऑब्जेक्ट) – या **Base64** डेटा। आवाज़ से टेक्स्ट के लिए: *टेक्स्ट पाथ* |
| एसिंक्रोनस | पहले जवाब की वैल्यू वाला स्टेटस URL (`https://api.example.com/v1/tasks/{{response.id}}`), स्टेटस पाथ + “पूरा” वैल्यू, वैकल्पिक विफलता पाथ/वैल्यू और त्रुटि पाथ, अंतराल |

उदाहरण – एक एसिंक्रोनस इमेज API:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

जो API फ़ाइल को ही जवाब में लौटाते हैं (कई TTS सेवाएँ), उन्हें नतीजे के पाथ की ज़रूरत नहीं: अगर बाइनरी जवाब वैध मीडिया फ़ाइल है तो उसे जस का तस ले लिया जाता है। आपके अपने नेटवर्क की सेल्फ़-होस्टेड सेवाएँ (ComfyUI, लोकल TTS) SSRF गार्ड रोक देता है, जब तक सर्वर `PGHL_ALLOW_PRIVATE_FETCH=1` के साथ न चल रहा हो।

<a id="security--rights"></a>
## सुरक्षा और अधिकार

- जॉब, फ़ाइलें, टेम्पलेट और इनपुट सब-अकाउंट तक सीमित हैं; दूसरे सब-अकाउंट को 404 मिलता है। सहेजी गई फ़ाइलों के नाम रैंडम होते हैं (24 अक्षर), बिल्कुल मीडिया लाइब्रेरी की तरह।
- क्लाइंट लॉगिन को कंटेंट के इन क्षेत्रों में से एक चाहिए: *सोशल प्लानर*, *फ़नल और वेबसाइट*, *कैंपेन और टेम्पलेट* या *कोर्स*; मेन्यू एंट्री *सोशल प्लानर* के अनुसार चलती है। SaaS मोड में अगर प्लान इन सभी क्षेत्रों को छोड़ देता है तो AI स्टूडियो बंद रहता है, और रोके गए अकाउंट केवल पढ़ सकते हैं। सोशल चैनलों पर पोस्ट करने के लिए अतिरिक्त रूप से सोशल क्षेत्र चाहिए।
- सब-अकाउंट की API कुंजियाँ और MCP OAuth टोकन केवल अपने सब-अकाउंट तक पहुँचते हैं; डिवाइस टोकन (`ghm_…`) केवल `/api/mobile/genmedia` पर काम करते हैं।
- प्रॉम्प्ट और पैरामीटर जाँचे जाते हैं (लंबाई, JSON ऑब्जेक्ट ≤ 20 KB, आस्पेक्ट रेशियो, अवधि); रेफ़रेंस फ़ाइलें आपकी अपनी अपलोड की हुई या सार्वजनिक `https://` लिंक होनी चाहिए; kie.ai टास्क पाथ कनेक्शन के होस्ट पर `/api/…` पाथ होने चाहिए।

<a id="configuration"></a>
## कॉन्फ़िगरेशन

| वेरिएबल | डिफ़ॉल्ट | मतलब |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | रखा जाने वाला सबसे बड़ा नतीजा |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | टाइप के अनुसार 15/20/45 | इतने मिनट बाद जॉब छोड़ देना |
| `PGHL_ALLOW_PRIVATE_FETCH` | बंद | प्राइवेट/LAN पतों की अनुमति दें (सेल्फ़-होस्टेड जनरेटर) |

## API

REST एंडपॉइंट के लिए [docs/api.md → KI-Studio](api.md#ai-studio-media-generation) और `POST /api/mobile/genmedia` के लिए [Mobile-App](api.md#mobile-app) देखें।

<a id="to-verify-with-real-keys"></a>
## असली कुंजियों से जाँचने लायक बातें

एडैप्टर प्रोवाइडरों के सार्वजनिक डॉक्स (अक्टूबर 2026) का पालन करते हैं और रिकॉर्ड किए गए आकार वाले नकली सर्वरों पर परखे गए हैं, असली अकाउंट पर नहीं। असली कुंजियों से इन्हें जाँचना ठीक रहेगा: हर मॉडल के लिए fal के इनपुट फ़ील्ड नाम (`image_size` बनाम `aspect_ratio`, अवधि के फ़ॉर्मैट), kie.ai के market मॉडल id और Suno/Midjourney के पुराने एंडपॉइंट, Gemini `imageConfig` और Veo `durationSeconds` के टाइप, डेटा URL के साथ OpenAI `images/edits` JSON, Stability के multipart फ़ील्ड नाम, ElevenLabs का कीमत वाला हेडर नाम, वे Replicate फ़ाइल URL जिन्हें टोकन चाहिए, और fal/Replicate के वेबहुक सिग्नेचर।
