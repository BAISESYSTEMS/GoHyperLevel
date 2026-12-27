[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · **简体中文**

<a id="ai-media-generation-ki-studio"></a>
# AI 媒体生成（KI-Studio）

使用您自己的 AI 服务商及其提供的任意模型，创建**图片、视频、音乐、文本转语音和转写文本**。HyperLevel 从不转售 AI：您连接自己的密钥（BYOK，*bring your own key*），并直接向服务商付费。生成结果会下载并保存在 HyperLevel 中，因此即使服务商的链接过期，也不会影响您的邮件、漏斗或帖子。

入口：**营销 → AI 工作室**（标签页 *图片*、*视频*、*音频*、*语音*、*自定义服务商*）、邮件编辑器、漏斗编辑器、社交发布器编辑区以及博客/课程/社区图片字段中的**生成 AI 图片**按钮、三个工作流动作、五个 MCP 工具和移动端 API。

<a id="connect-a-provider-byok"></a>
## 连接服务商（BYOK）

密钥保存在共享的 AI 连接注册表中：**设置 → AI 服务商（BYOK）**（子账户的所有 AI 功能共用这一处）。AI 工作室每次调用服务商时，都会向注册表请求一个连接（`app.services.aiConnections.resolve(locationId, capability, connectionId?)`），绝不会把密钥存放在任务、日志或浏览器中。未连接时，每个界面、工具和动作都会提示：*“请先在‘设置 → AI 服务商（BYOK）’中连接一个服务商”*。

能力类型：`image`、`video`、`audio_tts`（文本转语音）、`audio_music`（音乐与音效）和 `stt`（语音转文字）。一个连接可以同时支持多种能力；模型字段始终接受自由文本，因此新模型发布当天即可使用。

<a id="providers"></a>
## 服务商

| 服务商（预设 ID） | 支持功能 | 认证方式（默认） | 使用的端点 | 示例模型 ID |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | 图片、视频、TTS、音乐、STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | 图片、视频、TTS、音乐、STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; own endpoints: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate`（Suno）, `elevenlabs/text-to-speech-multilingual-v2`; own endpoints: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | 图片、视频、TTS、音乐、STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` or `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, 社区模型使用 `owner/name:version`（例如 Whisper、MusicGen） |
| **OpenAI** (`openai`) | 图片、视频（Sora）、TTS、STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, reference image), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | 图片、视频（Veo）、TTS、音乐（Lyria）、STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transcription), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), legacy `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash`（STT） |
| **Stability AI** (`stability`) | 图片、音乐 | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, synchronous) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS（含声音列表）、音乐、STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | 图片、视频 | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo`（图生视频）, `veo3.1` |
| **Luma Dream Machine** (`luma`) | 图片、视频 | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **Custom HTTP** (`custom_http`) | 全部 | 取自连接 | 您的模板 | 任意，见下文 |

基础地址取自连接（可以使用欧盟端点或代理）；默认值为官方地址。未知的预设 ID 会回退到 HTTP 模板，因此新的预设同样可以正常使用。

<a id="input-mapping"></a>
### 输入映射

表单字段（提示词、反向提示词、宽高比、时长、种子、声音、语言、参考图片/音频）会映射为各服务商自己的字段名，例如 fal 上 FLUX 使用 `image_size: "landscape_16_9"`，OpenAI 使用 `size: "1536x1024"`，Runway 使用 `ratio: "1280:720"`，Veo 使用 `aspectRatio`。各模型差异很大，因此**高级参数（JSON）**会原样透传，并优先于自动生成的字段：借助它，您可以使用模型的每一个选项（步数、引导系数、LoRA、镜头控制、`generate_audio`、分辨率……）。

<a id="pricing-notes"></a>
### 价格说明

当服务商返回费用时，HyperLevel 会显示该费用（kie.ai 积分、OpenAI 图片 token、ElevenLabs 字符数、fal/Replicate 计算秒数）；Stability 显示其标价作为估算值（≈）。以下为典型的数量级，请务必以服务商当前的价格表为准：

- **fal.ai** – 按输出计费（图片每张约零点几美分到几美分，视频按秒计费）；预付额度。
- **kie.ai** – 每个任务消耗积分（其文档：图片通常 10–50 积分，视频 100–500 积分）。
- **Replicate** – 官方模型按输出计费，其他模型按 GPU 运行秒数计费。
- **OpenAI** – 图片按质量/尺寸计费（基于 token），TTS 按字符，转写按分钟，Sora 按视频秒数。
- **Gemini** – Nano Banana 按图片，Veo 按视频秒数，TTS 按 token；部分模型有免费额度。
- **Stability AI** – 积分（每个 $0.01）：Ultra 8，Core 3，SD 3.5 Large 6.5。
- **ElevenLabs** – 使用您套餐中的字符数；音乐按每次生成计费。
- **Runway / Luma** – 按视频秒数或每次生成消耗积分。

<a id="how-a-job-runs"></a>
## 任务如何运行

1. 一个请求（AI 工作室、编辑器按钮、工作流、MCP、应用）会在 `genmedia_jobs` 中创建一个任务（子账户、用户、服务商、模型、能力、输入、状态），并立即返回。
2. 任务在后台提交。同步 API（OpenAI 图片/语音、Stability、ElevenLabs、Gemini `generateContent`）当场完成；异步 API（fal 队列、kie 任务、Replicate 预测、Gemini/Veo 操作、OpenAI Sora、Runway、Luma）由**调度器轮询**，轮询间隔逐步增大。
3. 如果 HyperLevel 运行在公网 `https://` 地址上，支持回调的服务商会获得**每个任务专属的回调 URL**（`/hooks/genmedia/<token>`，24 个随机字节，仅以 SHA-256 存储）。带签名的回调会经过验证：fal.ai（通过其 JWKS 使用 ED25519）、Replicate（使用账号 webhook 密钥的 HMAC）、kie.ai（连接中包含 `webhookSecret` 时使用 HMAC）。不带签名的回调（Luma、未设置密钥的 kie、伪造的回调）绝不会被信任：它们只会让 HyperLevel 立即向服务商查询。
4. 结果的下载设有 **SSRF 防护**（不允许私有、环回、链路本地或元数据地址，对字面地址和解析后的 IP 都会检查，每次重定向时再次检查；服务商密钥只会发送到服务商自己的主机）、**大小限制**（图片 30 MB，音频 60 MB，视频 200 MB）以及**基于字节的类型检查**（PNG、JPEG、WebP、GIF、MP4/MOV/WebM、MP3/WAV/OGG/FLAC/M4A，绝不接受 HTML/SVG）。Gemini 的原始 PCM 语音会转换为 WAV。
5. 文件存放在 `data/genmedia/` 下，并通过 `/genmedia/f/<random>.<ext>` 提供访问（视频支持字节范围请求以便拖动进度）。**存入媒体库**会把结果复制到媒体库（`/uploads/…`）；删除任务时，媒体库中的副本会保留。上传的输入文件（参考图片、待转写的录音）会在 30 天后删除。
6. 临时性错误（网络、429、5xx）最多重试 5 次并采用退避；提交请求仅在服务商返回 429/5xx 时才会重试，因此超时绝不会产生第二个付费任务。任务超时时间：15 分钟（图片、音频）、20 分钟（转写）或 45 分钟（视频）。每个子账户最多同时运行 10 个任务。

任务完成时会触发事件 `genmedia.completed`（`{contactId?, jobId, capability, url, urls, text}`），可用作工作流触发器**AI 媒体已完成**，也可用于出站 webhook；出错时触发 `genmedia.failed`。

<a id="using-results-everywhere"></a>
## 在各处使用结果

- **图库**（每个标签页）：预览、服务商费用、*下载*、*存入媒体库*、*社交帖子*（在社交发布器中创建草稿，图片走常规路径，视频使用签名媒体链接）、*用于邮件/漏斗*（加入媒体库并复制链接）、*重来*（相同设置）、*变体*（新种子）、*编辑*（将设置载入表单）、*取消*/*删除*。
- 邮件编辑器图片选择器、漏斗编辑器图片字段、社交发布器以及博客/课程/社区图片选择器中的**生成 AI 图片**：提示词 → 图片 → 图片会进入媒体库和对应字段。
- **视频工作室**：OpenShorts 的 AI 短视频使用其自己的 fal.ai 密钥；其 API 目前没有 B-roll 输入，因此生成的视频尚未接入（请改为下载或使用链接）。
- **语音 AI**：电话智能体通过 Twilio `<Say>` 声音朗读；若要在每轮对话中播放 ElevenLabs/OpenAI 音频，需要采用预先生成音频的 `<Play>` 流程，并且会增加延迟，因此尚未接入。

<a id="workflow-actions"></a>
## 工作流动作

| 动作 | 字段 | 结果去向 |
| --- | --- | --- |
| **生成 AI 图片**（`genmedia_image`） | 连接（可选）、模型、含合并字段的提示词、宽高比 | 自定义字段（链接）、联系人备注（含链接）、社交帖子草稿，或仅保存在 AI 工作室 |
| **生成 AI 视频**（`genmedia_video`） | + 时长 | 同上 |
| **文字转语音**（`genmedia_tts`） | 含合并字段的文本、声音 | 自定义字段或备注 |

该动作会启动任务并让工作流继续运行；结果在服务商完成后送达（同时始终会进入媒体库）。后续步骤可使用触发器**AI 媒体已完成**串联，例如用 `{{event.url}}` 给联系人发送一封邮件。

<a id="mcp-tools"></a>
## MCP 工具

按子账户划分范围（权限、检查和审计日志与界面相同；应用内智能体以及 Claude/ChatGPT/Codex 会自动获得这些工具）：

- `ghl_generate_image` – 提示词、模型、宽高比、种子、参考 `image_url`、原始 `params`、`wait_seconds`（默认 60）
- `ghl_generate_video` – 提示词、时长、宽高比、起始图片；除非设置了 `wait_seconds`，否则立即返回 `job_id`
- `ghl_generate_audio` – `kind: tts | music`、`text`、`voice`、`duration`
- `ghl_transcribe` – `audio_url` 或 `upload_id`、`language`
- `ghl_get_media_job` – 状态、文件 URL（媒体库）、文本、费用、错误

<a id="add-any-provider-with-an-http-template"></a>
## 使用 HTTP 模板添加任意服务商

AI 工作室 → **自定义服务商** → *+ 模板*。请在 BYOK 设置中为密钥创建一个类型为“自定义服务商（HTTP）”的连接（认证方式 bearer / header / query），并可选填基础地址。

| 字段 | 含义 |
| --- | --- |
| 地址 | `https://…` 或连接基础地址之后的路径；`{{api_key}}` 可用于此处和请求头（其他位置不可用） |
| 方法、请求头 | `POST`/`GET`/`PUT`，额外请求头以 JSON 填写 |
| JSON 请求体 | 占位符 `{{prompt}}`、`{{negative_prompt}}`、`{{aspect_ratio}}`、`{{duration}}`、`{{seed}}`、`{{voice}}`、`{{language}}`、`{{model}}`、`{{image_url}}`、`{{audio_url}}`、`{{params.<field>}}`、`{{params}}`。在字符串内部会被转义；整个字符串为 `"{{seed}}"` 时会保留 JSON 类型（数字、对象，为空时为 `null`） |
| 结果路径 | 文件所在位置：`images[0].url`、`output`、`data[*].url`、`$.result.video`（一个 URL、URL 列表或带 `url` 的对象），或 **Base64** 数据。语音转文字：*文本路径* |
| 异步 | 状态 URL 可使用首次响应中的值（`https://api.example.com/v1/tasks/{{response.id}}`）、状态路径与“完成”值、可选的失败路径/值和错误路径、轮询间隔 |

示例：一个异步图片 API：

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

直接以文件作为响应的 API（许多 TTS 服务）不需要结果路径：如果二进制响应是有效的媒体文件，则原样采用。您自己网络中的自托管服务（ComfyUI、本地 TTS）会被 SSRF 防护拦截，除非服务器以 `PGHL_ALLOW_PRIVATE_FETCH=1` 运行。

<a id="security--rights"></a>
## 安全与权限

- 任务、文件、模板和输入均限定在子账户范围内；其他子账户会得到 404。保存的文件名是随机的（24 个字符），与媒体库相同。
- 客户登录需要具备以下内容模块之一：*Social Planner*、*漏斗与网站*、*营销活动与模板*或*课程*；菜单项跟随 *Social Planner*。在 SaaS 模式下，如果套餐不含上述任何模块，AI 工作室会关闭；已暂停的账号为只读。发布到社交渠道还需要社交模块权限。
- 子账户的 API 密钥和 MCP OAuth 令牌只能访问其所属的子账户；设备令牌（`ghm_…`）仅适用于 `/api/mobile/genmedia`。
- 提示词和参数会经过校验（长度、JSON 对象 ≤ 20 KB、宽高比、时长）；参考文件必须是自己上传的文件或公开的 `https://` 链接；kie.ai 的任务路径必须是连接所在主机上的 `/api/…` 路径。

<a id="configuration"></a>
## 配置

| 变量 | 默认值 | 含义 |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | 可保留的最大结果大小 |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 按类型 15/20/45 | 超过此分钟数后放弃任务 |
| `PGHL_ALLOW_PRIVATE_FETCH` | 关闭 | 允许私有/局域网地址（自托管生成器） |

## API

REST 端点请参阅 [docs/api.md → KI-Studio](api.md#ai-studio-media-generation)，`POST /api/mobile/genmedia` 请参阅 [Mobile-App](api.md#mobile-app)。

<a id="to-verify-with-real-keys"></a>
## 需用真实密钥验证的事项

这些适配器依据各服务商的公开文档（2026 年 10 月）编写，并用按录制格式构造的模拟服务测试，而非真实账号。建议用真实密钥检查：各模型在 fal 上的输入字段名（`image_size` 与 `aspect_ratio`、时长格式）、kie.ai 市场模型 ID 以及 Suno/Midjourney 旧版端点、Gemini 的 `imageConfig` 和 Veo 的 `durationSeconds` 类型、带 data URL 的 OpenAI `images/edits` JSON、Stability 的 multipart 字段名、ElevenLabs 的费用响应头名称、需要令牌的 Replicate 文件 URL，以及 fal/Replicate 的 webhook 签名。
