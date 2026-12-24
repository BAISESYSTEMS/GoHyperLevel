[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · **Українська** · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Генерація ШІ-медіа (ШІ-студія)

Створюйте **зображення, відео, музику, озвучення тексту та транскрипції** з власним ШІ-провайдером – будь-якою моделлю, яку він пропонує. HyperLevel ніколи не перепродає ШІ: ви підключаєте власний ключ (BYOK, *bring your own key*) і платите провайдеру напряму. Результати скачуються й зберігаються в HyperLevel, тож посилання провайдера можуть спливати, не ламаючи ваші листи, воронки чи дописи.

Де: **Маркетинг → ШІ-студія** (вкладки *Зображення*, *Відео*, *Аудіо*, *Мовлення*, *Власні провайдери*), кнопка **Згенерувати ШІ-зображення** в конструкторі листів, конструкторі воронок, редакторі Планувальника соцмереж і в полях зображень блогу, курсів і Спільноти, три дії сценаріїв, п’ять інструментів MCP та мобільний API.

<a id="connect-a-provider-byok"></a>
## Підключення провайдера (BYOK)

Ключі зберігаються в спільному реєстрі ШІ-підключень: **Налаштування → ШІ-провайдери (BYOK)** (одне місце для всіх ШІ-функцій субакаунта). Під час кожного звернення до провайдера ШІ-студія запитує підключення в реєстру (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) і ніколи не зберігає ключі в завданнях, журналах чи браузері. Без підключення кожен екран, інструмент і дія повідомляють: *«Спочатку підключіть провайдера в Налаштування → ШІ-провайдери (BYOK)»*.

Можливості: `image`, `video`, `audio_tts` (озвучення тексту), `audio_music` (музика та звуки) і `stt` (розпізнавання мовлення). Одне підключення може обслуговувати кілька з них; поле моделі завжди приймає довільний текст, тому нові моделі працюють у день виходу.

<a id="providers"></a>
## Провайдери

| Провайдер (id пресета) | Уміє | Автентифікація (стандартна) | Використовувані ендпоінти | Приклади id моделей |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | зображення, відео, TTS, музика, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | зображення, відео, TTS, музика, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; власні ендпоінти: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, зображення GPT-4o `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; власні ендпоінти: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | зображення, відео, TTS, музика, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` або `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` для моделей спільноти (наприклад, Whisper, MusicGen) |
| **OpenAI** (`openai`) | зображення, відео (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, референсне зображення), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | зображення, відео (Veo), TTS, музика (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, транскрибування), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), застарілий `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | зображення, музика | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, синхронно) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (список голосів), музика, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | зображення, відео | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (із зображення у відео), `veo3.1` |
| **Luma Dream Machine** (`luma`) | зображення, відео | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **Custom HTTP** (`custom_http`) | усе | з підключення | ваш шаблон | будь-що – див. нижче |

Базові URL беруться з підключення (працює й ендпоінт у ЄС або проксі); стандартними є офіційні. Невідомий id пресета обробляється HTTP-шаблоном, тож нові пресети продовжують працювати.

<a id="input-mapping"></a>
### Зіставлення вхідних даних

Поля форми (промпт, негативний промпт, співвідношення сторін, тривалість, seed, голос, мова, референсне зображення/аудіо) зіставляються з назвами полів кожного провайдера – наприклад, `image_size: "landscape_16_9"` для FLUX на fal, `size: "1536x1024"` для OpenAI, `ratio: "1280:720"` для Runway, `aspectRatio` для Veo. Моделі дуже різні, тому **Додаткові параметри (JSON)** передаються без змін і мають перевагу над згенерованими полями: з ними доступна будь-яка опція моделі (кроки, guidance, LoRA, керування камерою, `generate_audio`, роздільна здатність …).

<a id="pricing-notes"></a>
### Про ціни

HyperLevel показує вартість, коли провайдер її повідомляє (кредити kie.ai, токени зображень OpenAI, символи ElevenLabs, секунди обчислень fal/Replicate); для Stability показано прейскурантну ціну як оцінку (≈). Типові порядки величин – завжди перевіряйте актуальний прайс-лист провайдера:

- **fal.ai** – за результат (зображення приблизно від кількох десятих цента до кількох центів, відео – за секунду); передоплачений кредит.
- **kie.ai** – кредити за завдання (за їхньою документацією: зображення зазвичай 10–50 кредитів, відео 100–500).
- **Replicate** – офіційні моделі за результат, інші за секунду часу GPU.
- **OpenAI** – зображення за якістю/розміром (за токенами), TTS за символ, транскрибування за хвилину, Sora за секунду відео.
- **Gemini** – Nano Banana за зображення, Veo за секунду відео, TTS за токен; для деяких моделей є безкоштовний рівень.
- **Stability AI** – кредити (по $0.01): Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** – символи з вашого тарифу; музика за кожну генерацію.
- **Runway / Luma** – кредити за секунду відео або за генерацію.

<a id="how-a-job-runs"></a>
## Як виконується завдання

1. Запит (ШІ-студія, кнопка редактора, сценарій, MCP, застосунок) створює завдання в `genmedia_jobs` (субакаунт, користувач, провайдер, модель, можливість, вхідні дані, статус) і одразу повертає відповідь.
2. Завдання надсилається у фоні. Синхронні API (зображення та мовлення OpenAI, Stability, ElevenLabs, Gemini `generateContent`) завершуються тут же; асинхронні (черга fal, завдання kie, predictions Replicate, операції Gemini/Veo, OpenAI Sora, Runway, Luma) **опитує планувальник** зі зростаючим інтервалом.
3. Якщо HyperLevel працює за публічною адресою `https://`, провайдери, які це підтримують, отримують **окремий callback URL для кожного завдання** (`/hooks/genmedia/<token>`, 24 випадкові байти, зберігається лише як SHA-256). Підписані виклики перевіряються – fal.ai (ED25519 через його JWKS), Replicate (HMAC із секретом вебхука облікового запису), kie.ai (HMAC, якщо підключення містить `webhookSecret`). Непідписаним викликам (Luma, kie без секрету, підроблені) ніколи не довіряють: вони лише змушують HyperLevel одразу запитати провайдера.
4. Результати скачуються із **захистом від SSRF** (жодних приватних, loopback, link-local чи metadata-адрес – перевіряється буквальна та розв’язана IP-адреса, повторно на кожному перенаправленні; ключ провайдера надсилається лише на власні хости провайдера), **обмеженнями розміру** (зображення 30 МБ, аудіо 60 МБ, відео 200 МБ) і **перевіркою типу за байтами** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A – ніколи HTML/SVG). Сире PCM-мовлення Gemini перетворюється на WAV.
5. Файли зберігаються в `data/genmedia/` і віддаються за адресою `/genmedia/f/<random>.<ext>` (з підтримкою byte range для перемотування відео). **У медіатеку** копіює результат у медіатеку (`/uploads/…`); видалення завдання залишає копії в медіатеці. Завантажені вхідні файли (референсні зображення, записи для транскрибування) видаляються через 30 днів.
6. Тимчасові помилки (мережа, 429, 5xx) повторюються до 5 разів із backoff – надсилання лише тоді, коли провайдер відповів 429/5xx, тож тайм-аут ніколи не створює другого платного завдання. Завдання завершуються за тайм-аутом через 15 хв (зображення, аудіо), 20 хв (транскрипції) або 45 хв (відео). Не більше 10 завдань одночасно на субакаунт.

Коли завдання завершується, спрацьовує подія `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) – її можна використати як тригер сценарію **ШІ-медіа готове** та для вихідних вебхуків; у разі помилки – `genmedia.failed`.

<a id="using-results-everywhere"></a>
## Використання результатів усюди

- **Галерея** (на кожній вкладці): перегляд, вартість у провайдера, *Скачати*, *У медіатеку*, *Допис у соцмережі* (чернетка в Планувальнику соцмереж – зображення звичайним шляхом, відео як підписане медіапосилання), *У лист/воронку* (додає в медіатеку та копіює посилання), *Заново* (ті самі налаштування), *Варіація* (новий seed), *Змінити* (завантажити налаштування у форму), *Скасувати*/*Видалити*.
- **Згенерувати ШІ-зображення** у виборі зображення конструктора листів, у полях зображень конструктора воронок, у редакторі дописів і у виборі зображення блогу, курсів і Спільноти: промпт → зображення → воно потрапляє в медіатеку та в поле.
- **Відеостудія**: ШІ-ролики OpenShorts використовують власний ключ fal.ai; в API поки немає входу для b-roll, тому згенеровані відео туди не підключені (натомість скачайте файл або скористайтеся посиланням).
- **Voice AI**: телефонний агент говорить голосами Twilio `<Say>`; відтворення аудіо ElevenLabs/OpenAI на кожній репліці потребувало б схеми `<Play>` із заздалегідь згенерованим аудіо й додало б затримку, тому це не підключено.

<a id="workflow-actions"></a>
## Дії сценаріїв

| Дія | Поля | Куди потрапляє результат |
| --- | --- | --- |
| **Згенерувати ШІ-зображення** (`genmedia_image`) | підключення (необов’язково), модель, промпт із полями злиття, співвідношення сторін | власне поле (посилання), нотатка контакту (з посиланням), чернетка допису в соцмережі або лише ШІ-студія |
| **Згенерувати ШІ-відео** (`genmedia_video`) | + тривалість | так само |
| **Текст у мовлення** (`genmedia_tts`) | текст із полями злиття, голос | власне поле або нотатка |

Дія запускає завдання та продовжує сценарій; результат надходить, коли провайдер закінчить (і завжди також потрапляє в медіатеку). Подальші кроки прив’язуйте тригером **ШІ-медіа готове** – наприклад, надішліть контакту лист із `{{event.url}}`.

<a id="mcp-tools"></a>
## Інструменти MCP

Обмежені субакаунтом (ті самі права, перевірки та журнал аудиту, що й в інтерфейсі; вбудований агент і Claude/ChatGPT/Codex отримують їх автоматично):

- `ghl_generate_image` – промпт, модель, співвідношення сторін, seed, референсний `image_url`, сирі `params`, `wait_seconds` (стандартно 60)
- `ghl_generate_video` – промпт, тривалість, співвідношення сторін, початкове зображення; повертає `job_id` одразу, якщо не задано `wait_seconds`
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` або `upload_id`, `language`
- `ghl_get_media_job` – статус, URL файлів (медіатека), текст, вартість, помилка

<a id="add-any-provider-with-an-http-template"></a>
## Додавання будь-якого провайдера через HTTP-шаблон

ШІ-студія → **Власні провайдери** → *+ Шаблон*. Створіть у налаштуваннях BYOK підключення типу *Власний провайдер (HTTP)* для ключа (тип автентифікації bearer / header / query) і за потреби базовий URL.

| Поле | Значення |
| --- | --- |
| Адреса | `https://…` або шлях після базового URL підключення; `{{api_key}}` дозволено тут і в заголовках (більше ніде) |
| Метод, заголовки | `POST`/`GET`/`PUT`, додаткові заголовки як JSON |
| Тіло JSON | змінні `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Усередині рядка вони екрануються; `"{{seed}}"` як цілий рядок зберігає тип JSON (число, об’єкт, `null`, якщо порожньо) |
| Шлях до результату | де лежить файл: `images[0].url`, `output`, `data[*].url`, `$.result.video` (URL, список URL або об’єктів з `url`) – або дані **Base64**. Розпізнавання мовлення: *Шлях до тексту* |
| Асинхронно | URL статусу зі значеннями з першої відповіді (`https://api.example.com/v1/tasks/{{response.id}}`), шлях до статусу + значення «виконано», за потреби шлях/значення помилки та шлях до тексту помилки, інтервал |

Приклад – асинхронний API зображень:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Для API, які відповідають самим файлом (багато TTS-сервісів), шлях до результату не потрібен: бінарна відповідь, що є дійсним медіафайлом, приймається як є. Власні сервіси у вашій мережі (ComfyUI, локальний TTS) блокує захист від SSRF, якщо сервер не запущено з `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Безпека та права

- Завдання, файли, шаблони та вхідні дані обмежені субакаунтом; інші субакаунти отримують 404. Назви збережених файлів випадкові (24 символи), як у медіатеці.
- Клієнтським входам потрібна одна з областей вмісту *Планувальник соцмереж*, *Воронки й сайти*, *Кампанії та шаблони* або *Курси*; пункт меню орієнтується на *Планувальник соцмереж*. У режимі SaaS ШІ-студія закрита, якщо тариф не містить жодної з цих областей, а призупинені облікові записи доступні лише для читання. Публікація в соцмережах додатково потребує області соцмереж.
- Ключі API субакаунта та токени MCP OAuth мають доступ лише до свого субакаунта; токени пристроїв (`ghm_…`) працюють тільки на `/api/mobile/genmedia`.
- Промпти та параметри перевіряються (довжина, об’єкт JSON ≤ 20 КБ, співвідношення сторін, тривалості); референсні файли мають бути власними завантаженнями або публічними посиланнями `https://`; шляхи завдань kie.ai мають бути шляхами `/api/…` на хості підключення.

<a id="configuration"></a>
## Конфігурація

| Змінна | Стандартно | Значення |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | найбільший результат, що зберігається |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 залежно від типу | припинити завдання після стількох хвилин |
| `PGHL_ALLOW_PRIVATE_FETCH` | вимк. | дозволити приватні/LAN-адреси (власні генератори) |

## API

REST-ендпоінти описано в [docs/api.md → ШІ-студія](api.md#ai-studio-media-generation), а `POST /api/mobile/genmedia` – у розділі [Мобільний застосунок](api.md#mobile-app).

<a id="to-verify-with-real-keys"></a>
## Що перевірити зі справжніми ключами

Адаптери відповідають публічній документації провайдерів (жовтень 2026) і протестовані на заглушках із записаною структурою відповідей, а не на справжніх облікових записах. Варто перевірити зі справжніми ключами: назви вхідних полів fal для кожної моделі (`image_size` чи `aspect_ratio`, формати тривалості), id моделей kie.ai Market і застарілі ендпоінти Suno/Midjourney, типи Gemini `imageConfig` та Veo `durationSeconds`, JSON для OpenAI `images/edits` із data URL, назви полів multipart у Stability, назву заголовка вартості ElevenLabs, URL файлів Replicate, для яких потрібен токен, і підписи вебхуків fal/Replicate.
