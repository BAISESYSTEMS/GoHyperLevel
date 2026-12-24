[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · **العربية** · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# إنشاء الوسائط بالذكاء الاصطناعي (استوديو الذكاء الاصطناعي)

أنشئ **الصور والفيديوهات والموسيقى وتحويل النص إلى كلام والتفريغ النصي** عبر مزوّد الذكاء الاصطناعي الخاص بك، بأي نموذج يقدّمه. لا يعيد HyperLevel بيع خدمات الذكاء الاصطناعي: أنت تربط مفتاحك الخاص (BYOK، أي *bring your own key*) وتدفع للمزوّد مباشرة. تُنزَّل النتائج وتُحفظ في HyperLevel، لذا قد تنتهي صلاحية روابط المزوّد دون أن يتأثر بريدك الإلكتروني أو مسارات التحويل أو منشوراتك.

الأماكن: **التسويق ← استوديو الذكاء الاصطناعي** (الألسنة *صورة* و*فيديو* و*صوت* و*الكلام* و*مزوّدون مخصصون*)، وزر **إنشاء صورة بالذكاء الاصطناعي** في منشئ البريد الإلكتروني ومنشئ مسارات التحويل ومحرر Social Planner وحقول الصور في المدونة والدورات والمجتمع، وثلاثة إجراءات في سير العمل، وخمس أدوات MCP، وواجهة API للجوال.

<a id="connect-a-provider-byok"></a>
## ربط مزوّد (BYOK)

تُحفظ المفاتيح في سجل اتصالات الذكاء الاصطناعي المشترك: **الإعدادات ← مزوّدو الذكاء الاصطناعي (BYOK)** (مكان واحد لكل ميزات الذكاء الاصطناعي في الحساب الفرعي). يطلب استوديو الذكاء الاصطناعي من السجل اتصالًا في كل مرة يستدعي فيها مزوّدًا (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`)، ولا يخزّن المفاتيح أبدًا في المهام أو السجلات أو المتصفح. وبدون اتصال تعرض كل شاشة وأداة وإجراء الرسالة: *«يُرجى أولًا ربط مزوّد ضمن الإعدادات ← مزوّدو الذكاء الاصطناعي (BYOK)»*.

القدرات: `image` و`video` و`audio_tts` (تحويل النص إلى كلام) و`audio_music` (الموسيقى والمؤثرات) و`stt` (تحويل الكلام إلى نص). يمكن لاتصال واحد أن يخدم عدة قدرات؛ وحقل النموذج يقبل دائمًا نصًا حرًا، فتعمل النماذج الجديدة في يوم صدورها.

<a id="providers"></a>
## المزوّدون

| المزوّد (معرّف الإعداد المسبق) | ما يستطيعه | المصادقة (الافتراضية) | نقاط النهاية المستخدمة | أمثلة على معرّفات النماذج |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | الصور والفيديو وتحويل النص إلى كلام والموسيقى وتحويل الكلام إلى نص | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | الصور والفيديو وتحويل النص إلى كلام والموسيقى وتحويل الكلام إلى نص | `Bearer` | السوق: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`؛ نقاط النهاية الخاصة: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`؛ نقاط النهاية الخاصة: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | الصور والفيديو وتحويل النص إلى كلام والموسيقى وتحويل الكلام إلى نص | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` أو `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, و`owner/name:version` لنماذج المجتمع (مثل Whisper وMusicGen) |
| **OpenAI** (`openai`) | الصور والفيديو (Sora) وتحويل النص إلى كلام وتحويل الكلام إلى نص | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON، صورة مرجعية), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | الصور والفيديو (Veo) وتحويل النص إلى كلام والموسيقى (Lyria) وتحويل الكلام إلى نص | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana وتحويل النص إلى كلام وLyria والتفريغ), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), و`:predict` القديمة (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (تحويل الكلام إلى نص) |
| **Stability AI** (`stability`) | الصور والموسيقى | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (متعدد الأجزاء، متزامن) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | تحويل النص إلى كلام (قائمة الأصوات) والموسيقى وتحويل الكلام إلى نص | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | الصور والفيديو | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (من صورة إلى فيديو), `veo3.1` |
| **Luma Dream Machine** (`luma`) | الصور والفيديو | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP مخصص** (`custom_http`) | كل شيء | من الاتصال | قالبك | أي شيء – انظر أدناه |

تأتي عناوين URL الأساسية من الاتصال (فيمكن استخدام نقطة نهاية أوروبية أو خادم وكيل)؛ والقيم الافتراضية هي العناوين الرسمية. أي معرّف إعداد مسبق غير معروف يعود إلى قالب HTTP، لذا تستمر الإعدادات المسبقة الجديدة في العمل.

<a id="input-mapping"></a>
### ربط حقول الإدخال

تُربط حقول النموذج (الوصف، والوصف السلبي، ونسبة الأبعاد، والمدة، والبذرة، والصوت، واللغة، والصورة أو الصوت المرجعي) بأسماء الحقول لدى كل مزوّد، مثل `image_size: "landscape_16_9"` لنموذج FLUX على fal، و`size: "1536x1024"` لدى OpenAI، و`ratio: "1280:720"` لدى Runway، و`aspectRatio` لدى Veo. تختلف النماذج كثيرًا، لذا تُمرَّر **معلمات متقدمة (JSON)** دون تغيير وتتقدّم على الحقول المولّدة: بها يمكنك استخدام كل خيار يوفّره النموذج (الخطوات، والتوجيه، وLoRA، والتحكم بالكاميرا، و`generate_audio`، والدقة …).

<a id="pricing-notes"></a>
### ملاحظات حول الأسعار

يعرض HyperLevel التكلفة عندما يبلغ عنها المزوّد (رصيد kie.ai، ورموز الصور لدى OpenAI، وأحرف ElevenLabs، وثواني الحوسبة لدى fal وReplicate)؛ أما Stability فيعرض سعر القائمة تقديريًا (≈). فيما يلي الأحجام التقريبية المعتادة – راجع دائمًا قائمة الأسعار الحالية لدى المزوّد:

- **fal.ai** – لكل ناتج (الصور من بضعة أعشار السنت إلى بضعة سنتات للصورة، والفيديو بالثانية)؛ رصيد مدفوع مسبقًا.
- **kie.ai** – أرصدة لكل مهمة (بحسب وثائقهم: الصور عادةً 10–50 رصيدًا، والفيديوهات 100–500).
- **Replicate** – النماذج الرسمية لكل ناتج، وغيرها بحسب ثواني وحدة GPU.
- **OpenAI** – الصور بحسب الجودة والحجم (بالرموز)، وتحويل النص إلى كلام لكل حرف، والتفريغ لكل دقيقة، وSora لكل ثانية فيديو.
- **Gemini** – Nano Banana لكل صورة، وVeo لكل ثانية فيديو، وتحويل النص إلى كلام لكل رمز؛ مع شريحة مجانية لبعض النماذج.
- **Stability AI** – أرصدة (0.01 $ للرصيد): Ultra بـ 8، وCore بـ 3، وSD 3.5 Large بـ 6.5.
- **ElevenLabs** – أحرف من خطتك؛ والموسيقى لكل عملية إنشاء.
- **Runway / Luma** – أرصدة لكل ثانية فيديو أو لكل عملية إنشاء.

<a id="how-a-job-runs"></a>
## كيف تعمل المهمة

1. يُنشئ الطلب (من استوديو الذكاء الاصطناعي أو زر المحرر أو سير العمل أو MCP أو التطبيق) مهمة في `genmedia_jobs` (الحساب الفرعي، والمستخدم، والمزوّد، والنموذج، والقدرة، والمدخلات، والحالة) ويرجع فورًا.
2. تُرسَل المهمة في الخلفية. تنتهي واجهات API المتزامنة (صور وكلام OpenAI وStability وElevenLabs وGemini `generateContent`) في الحال؛ أما غير المتزامنة (طابور fal ومهام kie وتنبؤات Replicate وعمليات Gemini/Veo وSora من OpenAI وRunway وLuma) فيستعلم عنها **المجدوِل** بفاصل زمني متزايد.
3. إذا كان HyperLevel يعمل على عنوان عام `https://`، يحصل المزوّدون الذين يدعمون ذلك على **عنوان استدعاء خاص بكل مهمة** (`/hooks/genmedia/<token>`، من 24 بايتًا عشوائيًا، ولا يُخزَّن إلا بصيغة SHA-256). يُتحقق من الاستدعاءات الموقّعة – fal.ai (ED25519 عبر JWKS) وReplicate (HMAC بسر webhook الخاص بالحساب) وkie.ai (HMAC عندما يحمل الاتصال `webhookSecret`). أما الاستدعاءات غير الموقّعة (Luma، وkie بدون سر، والمزوّرة) فلا يوثق بها أبدًا: كل ما تفعله أنها تجعل HyperLevel يسأل المزوّد فورًا.
4. تُنزَّل النتائج مع **حماية SSRF** (لا عناوين خاصة أو حلقة محلية أو link-local أو عناوين البيانات الوصفية – يُفحص العنوان الحرفي وعنوان IP المحلَّل، ويُفحص من جديد عند كل إعادة توجيه؛ ولا يُرسل مفتاح المزوّد إلا إلى مضيفات المزوّد نفسه)، و**حدود للحجم** (الصور 30 ميغابايت، والصوت 60 ميغابايت، والفيديو 200 ميغابايت)، و**فحص للنوع من البايتات** (PNG وJPEG وWebP وGIF وMP4/MOV/WebM وMP3/WAV/OGG/FLAC/M4A – ولا HTML/SVG أبدًا). ويتحول كلام Gemini بصيغة PCM الخام إلى WAV.
5. تُخزَّن الملفات ضمن `data/genmedia/` وتُقدَّم على `/genmedia/f/<random>.<ext>` (مع نطاقات البايتات للتنقل داخل الفيديو). **إلى مكتبة الوسائط** ينسخ النتيجة إلى مكتبة الوسائط (`/uploads/…`)؛ وحذف المهمة يُبقي نسخ المكتبة. وتُزال المدخلات المرفوعة (الصور المرجعية والتسجيلات المراد تفريغها) بعد 30 يومًا.
6. تُعاد محاولة الأخطاء العابرة (الشبكة، و429، و5xx) حتى 5 مرات مع تأخير متزايد – ولا يُعاد الإرسال إلا إذا ردّ المزوّد بـ 429/5xx، فلا تنشأ مهمة مدفوعة ثانية بسبب انتهاء مهلة. وتنتهي مهلة المهام بعد 15 دقيقة (الصور والصوت) أو 20 دقيقة (التفريغ) أو 45 دقيقة (الفيديو). وبحد أقصى 10 مهام قيد التشغيل لكل حساب فرعي.

عند انتهاء المهمة يُطلق الحدث `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) – ويمكن استخدامه مشغّلًا في سير العمل باسم **اكتمل إنشاء الوسائط بالذكاء الاصطناعي** ومع webhooks الصادرة؛ وعند الأخطاء يُطلق `genmedia.failed`.

<a id="using-results-everywhere"></a>
## استخدام النتائج في كل مكان

- **المعرض** (لكل لسان): المعاينة، وتكلفة المزوّد، و*تنزيل*، و*إلى مكتبة الوسائط*، و*منشور اجتماعي* (مسودة في Social Planner – الصور عبر المسار المعتاد، والفيديوهات كرابط وسائط موقّع)، و*إلى البريد/مسار التحويل* (يضيف إلى المكتبة وينسخ الرابط)، و*من جديد* (الإعدادات نفسها)، و*صيغة مختلفة* (بذرة جديدة)، و*تعديل* (تحميل الإعدادات في النموذج)، و*إلغاء*/*حذف*.
- **إنشاء صورة بالذكاء الاصطناعي** في منتقي الصور بمنشئ البريد الإلكتروني، وحقول الصور في منشئ مسارات التحويل، ومحرر المنشورات الاجتماعية، ومنتقي الصور في المدونة والدورات والمجتمع: الوصف ← الصورة ← تصل إلى مكتبة الوسائط وإلى الحقل.
- **استوديو الفيديو**: تستخدم مقاطع OpenShorts القصيرة بالذكاء الاصطناعي مفتاح fal.ai الخاص بها؛ ولا يوجد إدخال للقطات B-roll في واجهتها البرمجية بعد، لذا لا ترتبط الفيديوهات المنشأة بها (نزّلها أو استخدم الرابط بدلًا من ذلك).
- **Voice AI**: يتحدث وكيل الهاتف عبر أصوات Twilio `<Say>`؛ أما تشغيل صوت ElevenLabs/OpenAI في كل ردّ فيتطلب تدفق `<Play>` مع صوت مولَّد مسبقًا ويضيف تأخيرًا، لذا لم يُربط.

<a id="workflow-actions"></a>
## إجراءات سير العمل

| الإجراء | الحقول | وجهة النتيجة |
| --- | --- | --- |
| **إنشاء صورة بالذكاء الاصطناعي** (`genmedia_image`) | الاتصال (اختياري)، والنموذج، والوصف مع حقول الدمج، ونسبة الأبعاد | حقل مخصص (رابط)، أو ملاحظة على جهة الاتصال (مع الرابط)، أو مسودة منشور اجتماعي، أو استوديو الذكاء الاصطناعي فقط |
| **إنشاء فيديو بالذكاء الاصطناعي** (`genmedia_video`) | + المدة | الوجهات نفسها |
| **تحويل النص إلى كلام** (`genmedia_tts`) | النص مع حقول الدمج، والصوت | حقل مخصص أو ملاحظة |

يبدأ الإجراء المهمة ويواصل سير العمل؛ وتصل النتيجة عندما ينتهي المزوّد (وتكون دائمًا في مكتبة الوسائط أيضًا). اربط الخطوات التالية بالمشغّل **اكتمل إنشاء الوسائط بالذكاء الاصطناعي** – مثلًا أرسل إلى جهة الاتصال بريدًا إلكترونيًا يتضمن `{{event.url}}`.

<a id="mcp-tools"></a>
## أدوات MCP

محصورة في الحساب الفرعي (بالصلاحيات والفحوص وسجل التدقيق نفسها في الواجهة؛ ويحصل عليها الوكيل داخل التطبيق وClaude/ChatGPT/Codex تلقائيًا):

- `ghl_generate_image` – الوصف، والنموذج، ونسبة الأبعاد، والبذرة، و`image_url` مرجعية، و`params` خام، و`wait_seconds` (الافتراضي 60)
- `ghl_generate_video` – الوصف، والمدة، ونسبة الأبعاد، وصورة البداية؛ ويرجع `job_id` فورًا ما لم يُضبط `wait_seconds`
- `ghl_generate_audio` – `kind: tts | music`، و`text`، و`voice`، و`duration`
- `ghl_transcribe` – `audio_url` أو `upload_id`، و`language`
- `ghl_get_media_job` – الحالة، وعناوين URL للملفات (مكتبة الوسائط)، والنص، والتكلفة، والخطأ

<a id="add-any-provider-with-an-http-template"></a>
## إضافة أي مزوّد بقالب HTTP

استوديو الذكاء الاصطناعي ← **مزوّدون مخصصون** ← *+ قالب*. أنشئ اتصالًا من نوع «مزوّد مخصص (HTTP)» في إعدادات BYOK للمفتاح (أسلوب المصادقة: bearer أو header أو query)، واختياريًا عنوانًا أساسيًا.

| الحقل | المعنى |
| --- | --- |
| العنوان | `https://…` أو مسار بعد العنوان الأساسي للاتصال؛ ويُسمح بـ `{{api_key}}` هنا وفي الرؤوس (ولا يُسمح به في أي مكان آخر) |
| الطريقة، رؤوس الطلب | `POST`/`GET`/`PUT`، ورؤوس إضافية بصيغة JSON |
| نص JSON | العناصر النائبة `{{prompt}}` و`{{negative_prompt}}` و`{{aspect_ratio}}` و`{{duration}}` و`{{seed}}` و`{{voice}}` و`{{language}}` و`{{model}}` و`{{image_url}}` و`{{audio_url}}` و`{{params.<field>}}` و`{{params}}`. داخل نص تُهرَّب رموزها؛ و`"{{seed}}"` بوصفها سلسلة كاملة تحافظ على نوع JSON (رقم، أو كائن، أو `null` عند الفراغ) |
| مسار النتيجة | مكان الملف: `images[0].url` أو `output` أو `data[*].url` أو `$.result.video` (رابط، أو قائمة روابط، أو كائنات فيها `url`) – أو بيانات **Base64**. في تحويل الكلام إلى نص: *مسار النص* |
| غير متزامن | عنوان الحالة بقيم من الرد الأول (`https://api.example.com/v1/tasks/{{response.id}}`)، ومسار الحالة مع قيم «تم»، ومسار الفشل وقيمه واختياريًا مسار الخطأ، والفاصل الزمني |

مثال – واجهة API غير متزامنة للصور:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

الواجهات التي ترد بالملف نفسه (كثير من خدمات تحويل النص إلى كلام) لا تحتاج إلى مسار نتيجة: يُؤخذ الرد الثنائي كما هو إذا كان ملف وسائط صالحًا. أما الخدمات المستضافة ذاتيًا داخل شبكتك (ComfyUI، أو خدمة محلية لتحويل النص إلى كلام) فتحجبها حماية SSRF ما لم يعمل الخادم مع `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## الأمان والصلاحيات

- المهام والملفات والقوالب والمدخلات محصورة في الحساب الفرعي؛ وتحصل الحسابات الفرعية الأخرى على 404. وأسماء الملفات المخزّنة عشوائية (24 حرفًا)، مثل مكتبة الوسائط.
- تحتاج عمليات تسجيل دخول العملاء إلى أحد أقسام المحتوى: *Social Planner* أو *مسارات التحويل والمواقع* أو *الحملات والقوالب* أو *الدورات*؛ ويتبع عنصر القائمة قسم *Social Planner*. في وضع SaaS يُغلق استوديو الذكاء الاصطناعي إذا استثنت الخطة هذه الأقسام كلها، وتكون الحسابات المتوقفة مؤقتًا للقراءة فقط. والنشر في القنوات الاجتماعية يتطلب أيضًا القسم الاجتماعي.
- مفاتيح API الخاصة بالحساب الفرعي ورموز MCP OAuth تصل إلى حسابها الفرعي فقط؛ ورموز الأجهزة (`ghm_…`) تعمل على `/api/mobile/genmedia` فقط.
- يُتحقق من الأوصاف والمعلمات (الطول، وكائن JSON بحد أقصى 20 كيلوبايت، ونسب الأبعاد، والمدد)؛ ويجب أن تكون الملفات المرجعية عمليات رفع خاصة بك أو روابط عامة `https://`؛ ويجب أن تكون مسارات مهام kie.ai مسارات `/api/…` على مضيف الاتصال.

<a id="configuration"></a>
## الإعدادات

| المتغير | القيمة الافتراضية | المعنى |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | أكبر نتيجة يُحتفظ بها |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 بحسب النوع | التوقف عن المهمة بعد هذا العدد من الدقائق |
| `PGHL_ALLOW_PRIVATE_FETCH` | معطّل | السماح بالعناوين الخاصة/الشبكة المحلية (المولّدات المستضافة ذاتيًا) |

<a id="api"></a>
## واجهة API

راجع [docs/api.md ← استوديو الذكاء الاصطناعي](api.md#ai-studio-media-generation) لنقاط نهاية REST، و[تطبيق الجوال](api.md#mobile-app) لـ `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## ما يجب التحقق منه بمفاتيح حقيقية

تتبع المحوّلات الوثائق العامة للمزوّدين (أكتوبر 2026) وتُختبر بمحاكيات بصيغة الردود المسجّلة، لا بحسابات فعلية. ومن المفيد التحقق بمفاتيح حقيقية من: أسماء حقول الإدخال في fal لكل نموذج (`image_size` مقابل `aspect_ratio`، وصيغ المدة)، ومعرّفات نماذج السوق في kie.ai ونقاط نهاية Suno/Midjourney القديمة، وأنواع `imageConfig` في Gemini و`durationSeconds` في Veo، وJSON الخاص بـ `images/edits` في OpenAI مع data URL، وأسماء حقول multipart في Stability، واسم ترويسة التكلفة في ElevenLabs، وروابط ملفات Replicate التي تحتاج إلى الرمز، وتواقيع webhook في fal وReplicate.
