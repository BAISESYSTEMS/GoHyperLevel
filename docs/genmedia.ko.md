[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · **한국어** · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# AI 미디어 생성 (AI 스튜디오)

내 AI 제공업체와 그 제공업체가 지원하는 모든 모델로 **이미지, 동영상, 음악, 음성 변환(TTS), 전사**를 만들어요. HyperLevel은 AI를 재판매하지 않아요. 내 키를 직접 연결하고(BYOK, *bring your own key*) 비용은 제공업체에 직접 내요. 결과물은 HyperLevel에 다운로드해 보관하므로, 제공업체의 링크가 만료돼도 이메일, 퍼널, 게시물은 문제없이 유지돼요.

위치: **마케팅 → AI 스튜디오** (탭 *이미지*, *동영상*, *오디오*, *음성*, *사용자 지정 제공업체*), 이메일 빌더, 퍼널 빌더, 소셜 플래너 작성 화면, 블로그/강의/커뮤니티 이미지 필드의 **AI 이미지 생성** 버튼, 워크플로 액션 3개, MCP 도구 5개, 모바일 API예요.

<a id="connect-a-provider-byok"></a>
## 제공업체 연결 (BYOK)

키는 공용 AI 연결 레지스트리에 있어요. **설정 → AI 제공업체 (BYOK)** (하위 계정의 모든 AI 기능을 한곳에서 관리해요). AI 스튜디오는 제공업체를 호출할 때마다 레지스트리에서 연결을 가져오고(`app.services.aiConnections.resolve(locationId, capability, connectionId?)`), 키를 Job, 로그, 브라우저에 저장하지 않아요. 연결이 없으면 모든 화면, 도구, 액션에 이렇게 표시돼요. *“먼저 설정 → AI 제공업체(BYOK)에서 제공업체를 연결해 주세요.”*

기능(capability): `image`, `video`, `audio_tts` (텍스트 음성 변환), `audio_music` (음악 및 사운드), `stt` (음성 텍스트 변환). 연결 하나로 여러 기능을 쓸 수 있어요. 모델 필드에는 항상 자유롭게 입력할 수 있어서 새 모델도 출시 당일부터 쓸 수 있어요.

<a id="providers"></a>
## 제공업체

| 제공업체 (프리셋 ID) | 지원 기능 | 인증 (기본) | 사용하는 엔드포인트 | 모델 ID 예시 |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | 이미지, 동영상, TTS, 음악, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | 이미지, 동영상, TTS, 음악, STT | `Bearer` | 마켓: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`, 자체 엔드포인트: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`, 자체 엔드포인트: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | 이미지, 동영상, TTS, 음악, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` 또는 `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, 커뮤니티 모델은 `owner/name:version` (예: Whisper, MusicGen) |
| **OpenAI** (`openai`) | 이미지, 동영상 (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, 참조 이미지), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | 이미지, 동영상 (Veo), TTS, 음악 (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, 전사), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), 이전 방식 `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | 이미지, 음악 | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (멀티파트, 동기) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (음성 목록), 음악, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | 이미지, 동영상 | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (이미지 → 동영상), `veo3.1` |
| **Luma Dream Machine** (`luma`) | 이미지, 동영상 | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **사용자 지정 HTTP** (`custom_http`) | 전부 | 연결에서 가져와요 | 내 템플릿 | 무엇이든 – 아래 참고 |

기본 URL은 연결에서 가져와요(EU 엔드포인트나 프록시도 쓸 수 있어요). 기본값은 공식 주소예요. 알 수 없는 프리셋 ID는 HTTP 템플릿으로 처리돼서, 새 프리셋도 계속 동작해요.

<a id="input-mapping"></a>
### 입력 매핑

양식 필드(프롬프트, 네거티브 프롬프트, 화면 비율, 길이, 시드, 음성, 언어, 참조 이미지/오디오)는 제공업체별 필드 이름으로 매핑돼요. 예: fal의 FLUX는 `image_size: "landscape_16_9"`, OpenAI는 `size: "1536x1024"`, Runway는 `ratio: "1280:720"`, Veo는 `aspectRatio`. 모델마다 차이가 크기 때문에 **고급 파라미터 (JSON)** 는 그대로 전달되고, 생성된 필드보다 우선해요. 이걸 쓰면 모델이 지원하는 모든 옵션(steps, guidance, LoRA, 카메라 제어, `generate_audio`, 해상도 …)을 쓸 수 있어요.

<a id="pricing-notes"></a>
### 요금 안내

HyperLevel은 제공업체가 비용을 알려 주면 그 금액을 표시해요(kie.ai 크레딧, OpenAI 이미지 토큰, ElevenLabs 글자 수, fal/Replicate 연산 시간). Stability는 정가를 추정치(≈)로 표시해요. 대략적인 규모는 다음과 같아요. 항상 제공업체의 최신 요금표를 확인해 주세요.

- **fal.ai** – 결과물당 요금(이미지는 대략 1센트 미만에서 몇 센트, 동영상은 초당). 선불 크레딧이에요.
- **kie.ai** – 작업당 크레딧(공식 문서 기준 이미지는 보통 10~50크레딧, 동영상은 100~500크레딧).
- **Replicate** – 공식 모델은 결과물당, 그 외는 GPU 사용 시간(초)당.
- **OpenAI** – 이미지는 품질/크기별(토큰 기준), TTS는 글자당, 전사는 분당, Sora는 동영상 초당.
- **Gemini** – Nano Banana는 이미지당, Veo는 동영상 초당, TTS는 토큰당. 일부 모델은 무료 구간이 있어요.
- **Stability AI** – 크레딧(1개당 $0.01): Ultra 8, Core 3, SD 3.5 Large 6.5.
- **ElevenLabs** – 요금제에 포함된 글자 수. 음악은 생성당.
- **Runway / Luma** – 동영상 초당 또는 생성당 크레딧.

<a id="how-a-job-runs"></a>
## Job이 실행되는 방식

1. 요청(AI 스튜디오, 편집기 버튼, 워크플로, MCP, 앱)이 들어오면 `genmedia_jobs`에 Job이 만들어져요(하위 계정, 사용자, 제공업체, 모델, 기능, 입력, 상태). 그리고 바로 응답해요.
2. Job은 백그라운드에서 제출돼요. 동기 API(OpenAI 이미지/음성, Stability, ElevenLabs, Gemini `generateContent`)는 그 자리에서 끝나요. 비동기 API(fal 큐, kie 태스크, Replicate 예측, Gemini/Veo 작업, OpenAI Sora, Runway, Luma)는 **스케줄러가 폴링**하고, 간격은 점점 길어져요.
3. HyperLevel이 공개 `https://` 주소에서 실행되면, 지원하는 제공업체에는 **Job별 콜백 URL**(`/hooks/genmedia/<token>`, 무작위 24바이트, SHA-256으로만 저장)을 보내요. 서명된 콜백은 검증해요. fal.ai(JWKS를 통한 ED25519), Replicate(계정 웹훅 시크릿으로 HMAC), kie.ai(연결에 `webhookSecret`이 있으면 HMAC)예요. 서명 없는 콜백(Luma, 시크릿 없는 kie, 위조된 콜백)은 절대 신뢰하지 않아요. 이런 콜백은 HyperLevel이 제공업체에 곧바로 상태를 확인하게 만들 뿐이에요.
4. 결과는 **SSRF 방어**를 거쳐 다운로드해요(사설, 루프백, 링크 로컬, 메타데이터 주소는 차단해요. 주소 문자열과 확인된 IP를 모두 검사하고 리다이렉트마다 다시 검사해요. 제공업체 키는 그 제공업체의 호스트로만 보내요). **크기 제한**(이미지 30MB, 오디오 60MB, 동영상 200MB)과 **바이트 기반 유형 검사**(PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A, HTML/SVG는 절대 안 돼요)도 적용돼요. Gemini의 원시 PCM 음성은 WAV로 변환해요.
5. 파일은 `data/genmedia/` 아래에 저장되고 `/genmedia/f/<random>.<ext>` 주소로 제공돼요(동영상 탐색을 위해 바이트 범위 요청을 지원해요). **미디어 라이브러리로**를 누르면 결과가 미디어 라이브러리(`/uploads/…`)에 복사돼요. Job을 삭제해도 라이브러리의 사본은 남아요. 업로드한 입력(참조 이미지, 전사할 녹음)은 30일 뒤 제거돼요.
6. 일시적인 오류(네트워크, 429, 5xx)는 백오프를 두고 최대 5번 재시도해요. 제출은 제공업체가 429/5xx로 응답했을 때만 재시도하므로, 시간 초과로 유료 Job이 두 번 만들어지는 일은 없어요. Job은 15분(이미지, 오디오), 20분(전사), 45분(동영상) 뒤에 시간 초과로 처리돼요. 하위 계정당 동시에 실행되는 Job은 최대 10개예요.

Job이 끝나면 `genmedia.completed` 이벤트(`{contactId?, jobId, capability, url, urls, text}`)가 발생해요. 워크플로 트리거 **AI 미디어 완료**와 아웃바운드 웹훅에 쓸 수 있어요. 오류가 나면 `genmedia.failed`가 발생해요.

<a id="using-results-everywhere"></a>
## 결과를 어디서나 사용하기

- **갤러리**(탭별): 미리보기, 제공업체 비용, *다운로드*, *미디어 라이브러리로*, *소셜 게시물*(소셜 플래너에 초안으로 만들어요. 이미지는 일반 경로로, 동영상은 서명된 미디어 링크로), *이메일/퍼널로*(라이브러리에 추가하고 링크를 복사해요), *다시*(같은 설정), *변형*(새 시드), *편집*(설정을 양식에 적용), *취소*/*삭제*.
- 이메일 빌더의 이미지 선택기, 퍼널 빌더의 이미지 필드, 소셜 작성 화면, 블로그/강의/커뮤니티 이미지 선택기에 있는 **AI 이미지 생성**: 프롬프트 → 이미지 → 미디어 라이브러리와 해당 필드에 들어가요.
- **비디오 스튜디오**: OpenShorts의 AI 쇼츠는 자체 fal.ai 키를 사용해요. API에 아직 B-roll 입력이 없어서, 생성한 동영상은 연동되지 않아요(다운로드하거나 링크를 사용해 주세요).
- **Voice AI**: 전화 에이전트는 Twilio `<Say>` 음성으로 말해요. ElevenLabs/OpenAI 오디오를 턴마다 재생하려면 미리 생성한 오디오를 쓰는 `<Play>` 흐름이 필요하고 지연도 늘어나서, 연동하지 않았어요.

<a id="workflow-actions"></a>
## 워크플로 액션

| 액션 | 필드 | 결과 저장 위치 |
| --- | --- | --- |
| **AI 이미지 생성** (`genmedia_image`) | 연결(선택 사항), 모델, 자리표시자를 쓴 프롬프트, 화면 비율 | 사용자 지정 필드(링크), 연락처 메모(링크 포함), 소셜 게시물 초안, 또는 AI 스튜디오에만 |
| **AI 동영상 생성** (`genmedia_video`) | + 길이 | 위와 같음 |
| **텍스트 음성 변환** (`genmedia_tts`) | 자리표시자를 쓴 텍스트, 음성 | 사용자 지정 필드 또는 메모 |

액션은 Job을 시작하고 워크플로를 계속 진행해요. 결과는 제공업체가 끝내면 도착하고, 항상 미디어 라이브러리에도 저장돼요. 이어지는 작업은 트리거 **AI 미디어 완료**로 연결해 주세요. 예: `{{event.url}}`을 넣어 연락처에게 이메일을 보내요.

<a id="mcp-tools"></a>
## MCP 도구

하위 계정 범위로 동작해요(UI와 같은 권한, 검사, 감사 로그를 써요. 앱 내 에이전트와 Claude/ChatGPT/Codex는 자동으로 사용할 수 있어요).

- `ghl_generate_image` – 프롬프트, 모델, 화면 비율, 시드, 참조 `image_url`, 원시 `params`, `wait_seconds` (기본 60)
- `ghl_generate_video` – 프롬프트, 길이, 화면 비율, 시작 이미지. `wait_seconds`를 지정하지 않으면 `job_id`를 바로 반환해요
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` 또는 `upload_id`, `language`
- `ghl_get_media_job` – 상태, 파일 URL(미디어 라이브러리), 텍스트, 비용, 오류

<a id="add-any-provider-with-an-http-template"></a>
## HTTP 템플릿으로 모든 제공업체 추가하기

AI 스튜디오 → **사용자 지정 제공업체** → *+ 템플릿*. 키를 넣을 *사용자 지정 제공업체 (HTTP)* 유형의 연결을 BYOK 설정에서 만들어 주세요(인증 방식은 bearer / 헤더 / 쿼리 중에서 선택하고, 기본 URL은 선택 사항이에요).

| 필드 | 의미 |
| --- | --- |
| 주소 | `https://…` 또는 연결의 기본 URL 뒤에 붙는 경로. `{{api_key}}`는 여기와 헤더에서만 쓸 수 있어요 |
| 메서드, 헤더 | `POST`/`GET`/`PUT`, 추가 헤더는 JSON으로 입력해요 |
| JSON 본문 | 자리표시자 `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. 문자열 안에서는 이스케이프돼요. `"{{seed}}"`처럼 문자열 전체이면 JSON 유형(숫자, 객체, 비어 있으면 `null`)이 유지돼요 |
| 결과 경로 | 파일의 위치: `images[0].url`, `output`, `data[*].url`, `$.result.video` (URL, URL 목록, 또는 `url`이 있는 객체). 또는 **Base64** 데이터. 음성 텍스트 변환은 *텍스트 경로* |
| 비동기 | 첫 응답의 값을 쓰는 상태 URL(`https://api.example.com/v1/tasks/{{response.id}}`), 상태 경로와 “완료” 값, 선택 사항으로 실패 경로/값과 오류 경로, 간격 |

예시: 비동기 이미지 API

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

파일 자체를 응답으로 돌려주는 API(많은 TTS 서비스)는 결과 경로가 필요 없어요. 유효한 미디어 파일인 바이너리 응답은 그대로 사용해요. 내 네트워크의 자체 호스팅 서비스(ComfyUI, 로컬 TTS)는 서버를 `PGHL_ALLOW_PRIVATE_FETCH=1`로 실행하지 않는 한 SSRF 방어에 막혀요.

<a id="security--rights"></a>
## 보안 및 권한

- Job, 파일, 템플릿, 입력은 하위 계정 범위로 관리돼요. 다른 하위 계정에서는 404가 나와요. 저장되는 파일 이름은 미디어 라이브러리처럼 무작위(24자)예요.
- 고객 로그인에는 콘텐츠 영역인 *소셜 플래너*, *퍼널 및 웹사이트*, *캠페인 및 템플릿*, *강의* 중 하나가 필요해요. 메뉴 항목은 *소셜 플래너*를 따라가요. SaaS 모드에서는 요금제에 이 영역이 모두 빠져 있으면 AI 스튜디오가 닫히고, 일시중지된 계정은 읽기 전용이에요. 소셜 채널에 게시하려면 소셜 영역도 필요해요.
- 하위 계정의 API 키와 MCP OAuth 토큰은 해당 하위 계정에만 접근할 수 있어요. 기기 토큰(`ghm_…`)은 `/api/mobile/genmedia`에서만 동작해요.
- 프롬프트와 파라미터는 검증해요(길이, JSON 객체 20KB 이하, 화면 비율, 길이). 참조 파일은 내가 업로드한 파일이거나 공개 `https://` 링크여야 해요. kie.ai 태스크 경로는 연결 호스트의 `/api/…` 경로여야 해요.

<a id="configuration"></a>
## 설정

| 변수 | 기본값 | 의미 |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | 보관하는 결과 파일의 최대 크기 |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 유형별 15/20/45 | 이 시간(분)이 지나면 Job을 포기해요 |
| `PGHL_ALLOW_PRIVATE_FETCH` | 꺼짐 | 사설/LAN 주소 허용(자체 호스팅 생성기용) |

## API

REST 엔드포인트는 [docs/api.md → AI 스튜디오](api.md#ai-studio-media-generation)를, `POST /api/mobile/genmedia`는 [모바일 앱](api.md#mobile-app)을 참고해 주세요.

<a id="to-verify-with-real-keys"></a>
## 실제 키로 확인할 사항

어댑터는 제공업체의 공개 문서(2026년 10월)를 따르며, 실제 계정이 아니라 기록된 응답 형태를 흉내 낸 가짜 서버로 테스트했어요. 실제 키로 확인해 볼 만한 항목은 다음과 같아요. 모델별 fal 입력 필드 이름(`image_size`와 `aspect_ratio`, 길이 형식), kie.ai 마켓 모델 ID와 Suno/Midjourney 이전 엔드포인트, Gemini `imageConfig`와 Veo `durationSeconds` 유형, 데이터 URL을 쓰는 OpenAI `images/edits` JSON, Stability 멀티파트 필드 이름, ElevenLabs 비용 헤더 이름, 토큰이 필요한 Replicate 파일 URL, fal/Replicate 웹훅 서명이에요.
