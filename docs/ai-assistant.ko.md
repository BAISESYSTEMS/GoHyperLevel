[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · **한국어** · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# AI 어시스턴트 (Conversation AI)

모든 하위 계정은 **Claude**(Anthropic) 또는 **OpenAI**(GPT)를 기반으로 한 자체 AI 어시스턴트를 둘 수 있어요 ([AI 제공업체](#ai-provider-anthropic-or-openai)). 어시스턴트는 받은편지함에서 답변 제안과 요약을 작성하고, 원하면 웹사이트 채팅에 직접 답하고, 수신 이메일의 답장 초안을 만들어요. 워크플로와 MCP에서도 쓸 수 있어요. 비용은 고객의 Anthropic 계정(자체 API 키)으로 청구되고 월 한도가 적용돼요.

<a id="setup"></a>
## 초기 설정

1. [Anthropic Console](https://console.anthropic.com/settings/keys)의 **API Keys**에서 키를 만들어요 (`sk-ant-`로 시작해요). Anthropic 계정에 크레딧이나 결제 수단을 추가해 주세요.
2. **설정 → AI 어시스턴트 → 초기 설정:** 키를 붙여넣고 **연결 테스트**(Models API로 키를 확인하며 토큰은 쓰지 않아요)를 누른 뒤 **AI 어시스턴트 켜기**를 체크하고 저장해요.
3. 모델을 선택해요. **Claude Sonnet 5.5**(기본, 빠르고 저렴), **Claude Opus 5.5**(가장 강력, 더 비쌈), **Claude Haiku 4.5**(가장 저렴) 중에서 고를 수 있어요.
4. **말투 및 페르소나**와 **회사 정보**를 입력해요.
5. **지식:** 질문 및 답변과 자유 입력 텍스트를 관리해요. 원하면 **프로젝트 프로필**(짧은 설명, 설명, 목표, 웹사이트. 메모, 서버, 저장소는 제외)과 이 하위 계정의 퍼널 및 웹사이트에 있는 **FAQ 블록**도 함께 전달돼요.
6. **사용량 및 한도:** 월 한도를 미국 달러로 설정해요 (기본 $20). 토큰 한도는 선택 사항이에요.

키는 암호화되어 저장되고(서버 시크릿으로 AES-256-GCM) 브라우저로 다시 전송되지 않아요. 마지막 4자리만 표시돼요. 에이전시가 환경 변수 `PGHL_ANTHROPIC_API_KEY`로 모든 하위 계정에 쓸 키를 하나 지정할 수도 있어요 (하위 계정에 자체 키가 없을 때 적용되고, 월 한도는 하위 계정별로 계속 적용돼요).


<a id="ai-provider-anthropic-or-openai"></a>
## AI 제공업체: Anthropic 또는 OpenAI

어시스턴트는 하위 계정별로 **Claude**(Anthropic, 기본) 또는 **OpenAI**(GPT, Responses API 사용)로 실행돼요. 에이전시 기본값도 있어요.

- **설정 → AI 어시스턴트 → 초기 설정 → AI 제공업체:** “에이전시와 동일”(에이전시 기본값 따름), “Anthropic (Claude)”, “OpenAI (GPT)” 중에서 선택해요. OpenAI는 OpenAI API 키([platform.openai.com → API keys](https://platform.openai.com/api-keys), `sk-`로 시작)를 입력하고 모델을 선택한 뒤 **OpenAI 테스트**(Models API로 키를 확인하며 토큰은 쓰지 않아요)를 눌러요. OpenAI를 선택하면 Anthropic 키와 모델 입력란은 뒤로 물러나요.
- **모델:** GPT-5 mini(기본, 빠르고 저렴), GPT-5.1(가장 강력), GPT-5 nano(가장 저렴), GPT-4.1 mini(사고 없음, 매우 빠름. 채팅과 전화에 적합) 중에서 고르거나, 다른 모델 ID를 자유롭게 입력할 수 있어요 (`ft:gpt-4.1-mini:org::id` 같은 파인튜닝 모델도 가능해요). 추론 모델은 해당 모델이 지원하는 **추론 강도**로 실행돼요 (기본 `xhigh`, 모델이 받아들이는 수준까지 낮춰요. *설정 → AI 제공업체 → 사고 단계*, [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort) 참고). 짧은 텍스트와 전화 에이전트는 낮게 설정하면 비용과 시간을 아낄 수 있어요.
- **에이전시 기본값 (에이전시 → AI 도구 → AI 제공업체):** 에이전시의 제공업체, 모델, 필요하면 OpenAI 키를 지정해요. 자체 선택이나 키가 없는 모든 하위 계정이 이 값을 써요. OpenAI 키 순서는 하위 계정의 키 → 에이전시의 키 → 서버 환경의 `PGHL_OPENAI_API_KEY`예요.
- **모든 기능이 선택한 제공업체를 사용해요:** 답변 제안, 요약, 챗봇, 이메일 초안, 워크플로 액션 “AI 텍스트 생성”, 전화 에이전트, 동영상 재활용, 앱의 받아쓰기가 해당돼요 (`app.services.aiRun`은 특정 제공업체를 알지 못해요). JSON 응답(요약, 챗봇, 전화 에이전트, 재활용, 받아쓰기)은 OpenAI에서 **Structured Outputs**(`text.format: json_schema`, 스키마가 허용하면 strict)를 사용해요. 그래서 파싱이 두 제공업체에서 똑같이 동작해요.
- **한도와 로그는 하위 계정별로 유지돼요:** 월 한도, SaaS 요금제의 한도, **사용량 및 한도**의 로그는 OpenAI 호출도 포함하고, OpenAI 정가로 계산해요 (캐시된 입력은 더 저렴하고, 알 수 없는 모델은 비싼 모델 기준으로 보수적으로 계산해요). 요청은 `store: false`로 전송돼요.
- 키는 Anthropic 키와 똑같이 암호화되어 저장되고(AES-256-GCM) 브라우저로 다시 전송되지 않아요 (마지막 4자리만 표시).

<a id="in-the-inbox-conversations"></a>
## 받은편지함에서 (대화)

- **답변 제안**(채널 탭 옆, 연락처 페이지에도 있어요): 선택한 채널에 맞는 초안을 텍스트 입력란에 작성해요 (이메일은 인사말과 맺음말 포함, SMS는 짧게, 채팅은 편하게). AI에게 줄 안내를 덧붙일 수도 있어요. 예: “화요일 예약을 제안해 줘”. **전송**을 누르기 전에는 아무것도 전송되지 않아요.
- **AI 어시스턴트 사이드바:** **요약**(2~4문장과 다음 단계, 저장되어 유지돼요), 이 대화에서의 챗봇 상태(활성 / 사유와 함께 팀에 인계됨 / 일시중지됨)와 **봇 일시중지** 또는 **봇이 다시 이어받게 하기**, 봇이 만든 거래/작업 링크가 있어요.
- 봇의 메시지와 AI 초안은 보라색으로 표시돼요 (“AI 어시스턴트” / “AI 초안”).

함께 전송되는 정보: 연락처 데이터(이름, 이메일, 전화번호, 회사, 도시, 태그, 사용자 지정 필드), 진행 중인 거래, 대화의 최근 메시지 20개, 지식, 영업시간 상태를 포함한 현재 시각이에요.

<a id="live-chat-bot"></a>
## 실시간 채팅 봇

**설정 → AI 어시스턴트 → 실시간 채팅 봇** (실시간 채팅 자체는 설정 → 실시간 채팅에서 켜져 있어야 해요):

| 모드 | 동작 |
| --- | --- |
| 꺼짐 | 봇은 답하지 않아요. 팀을 위한 제안만 제공해요 |
| 영업시간 외 | 입력한 영업시간 밖에서만 답해요 (하위 계정의 시간대 기준). “시작”과 “종료”에 같은 시각을 넣으면 24시간이에요 |
| 항상 | 모든 채팅 메시지에 답해요 |

봇의 답변은 채팅에서 🤖로 시작하고, 누가 물어보면 AI라고 솔직하게 말해요. 저장된 지식만 사용하고 가격이나 약속을 지어내지 않아요.

**봇이 방문자에 대해 아는 것:** 이 채팅(방문자 세션 시작 이후)과 이름뿐이에요. 연락처의 이메일, SMS, 다른 메시지, 저장된 전화번호, 주소, 거래는 받지 않아요. 채팅에 알려진 이메일 주소를 입력했다고 해서 그 사람이라는 증거가 되지는 않기 때문이에요 ([보안 검토, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). 받은편지함에서 팀을 위한 제안은 계속 전체 기록을 볼 수 있어요.

**팀에 인계** – 아래 경우에 봇이 인계 문구를 작성하고, 이후 이 대화에서는 응답하지 않고, 회사 이메일(설정 → 회사)로 이메일을 보내고, 워크플로 트리거 **“AI 어시스턴트가 팀에 인계”**를 실행해요.

- 방문자가 사람을 요청할 때 (“직원과 이야기하고 싶어요”, “전화 주세요”, “사람과 통화할래요” …)
- 키워드가 나올 때 (기본: Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz, 즉 불만, 클레임, 변호사, 해지, 개인정보 보호이며 자유롭게 바꿀 수 있어요)
- AI 스스로 인계하려 하거나 확신이 없을 때 (최소 확신도, 기본 60%)
- 대화당 봇 답변 최대 횟수에 도달했을 때 (기본 8)
- AI에 연결할 수 없거나, 쓸 수 없는 응답이 오거나, 월 한도에 도달했을 때

팀원이 직접 대화에 글을 쓰면 봇은 두 시간 동안 나서지 않아요. 봇 답변은 시간당, 하위 계정당 최대 120개예요.

**리드:** 이름이나 이메일이 없으면 봇이 물어보고 (켜져 있을 때) 연락처를 보완해요. 빈 필드만 채우고, 다른 연락처가 이미 가진 이메일 주소는 넣지 않아요. 구매 의사가 있으면 원하는 경우 대화당 한 번 **거래**(선택한 파이프라인/단계)와 작업 “Chat-Lead nachfassen”(채팅 리드 후속 연락)을 만들고 팀에 알려요.

<a id="booking-appointments"></a>
### 예약 잡기

**AI 어시스턴트 → 실시간 채팅 봇 → 예약 잡기:** “웹사이트 채팅 봇이 예약을 잡을 수 있음”이 켜져 있으면, 봇은 허용된 캘린더의 앞으로 2주간 빈 시간을 받고 (예약 페이지 및 AI 전화 에이전트와 같은 규칙), 특정 날짜를 조회할 수 있어요. 방문자가 시간을 확정하고 이름과 성, 이메일(또는 전화번호)을 알려 주면 바로 예약해요. 답변에는 **일정 변경**과 **취소** 링크가 담긴 확인 내용이 들어가고, 확인 이메일과 캘린더 리마인더는 일반 예약과 똑같이 전송돼요. 봇은 유료 캘린더나 필수 질문이 있는 캘린더는 예약하지 않고, 연락처당 하루 최대 2건까지만 예약해요 (최대 10건까지 조정 가능). AI가 예약할 수 있는 캘린더는 안전 수준이 “예약 잡기”인 AI 에이전트와 MCP에도 똑같이 적용돼요. 자세한 내용은 [booking.md](booking.md#ai-books-appointments)를 참고해 주세요.

기술적으로는 응답의 JSON 개체에 `booking` 필드(`action`: `none`, `check_slots`, `book`, 그리고 `calendar_id`, `date`, `time`)가 담겨요. 조회 후에는 서버가 결과와 함께 모델에 다시 물어보고 (메시지당 최대 3회 호출), 예약된 시간은 서버가 직접 답변에 덧붙여요.

기술적으로 모델은 모든 채팅 메시지에 고정된 JSON 개체(`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`)로 응답해요. API가 스키마를 강제하고(Structured Outputs) 서버도 엄격하게 확인해요. 알 수 없거나 빠진 필드, 잘못된 유형, 유효하지 않은 이메일/전화번호가 있으면 답변하지 않고 인계해요.

<a id="e-mail-drafts"></a>
## 이메일 초안

**“수신 이메일에 답장 초안 만들기”**를 켜면 웹훅으로 들어오는 모든 이메일에 대해 대화에 초안이 만들어져요 (시간당 최대 30개). 이메일은 **자동으로 전송되지 않아요**. 초안을 확인한 뒤 **전송** 또는 **버리기**를 눌러 주세요. IMAP 동기화나 가져오기로 받은 메일은 초안을 만들지 않아요.

<a id="workflow-action-generate-ai-text"></a>
## 워크플로 액션 “AI 텍스트 생성”

자리표시자(`{{contact.first_name}}`, `{{contact.custom.<field>}}` …)를 넣은 지시문이에요. 연락처 데이터와 최근 메시지 10개가 자동으로 함께 전송돼요. 결과는 선택에 따라 다음 위치로 가요.

- 필드 (사용자 지정 필드 또는 회사/도시/국가/웹사이트/소스). 이후 이메일 등에서 `{{contact.custom.<field>}}`로 쓸 수 있어요.
- 대화의 이메일 초안 (전송되지 않아요)
- 메모

오류(예: 한도 도달)는 워크플로 실행 로그에 표시돼요.

<a id="ai-phone-agent"></a>
## AI 전화 에이전트

이 어시스턴트는 전화도 받아요. **설정 → 전화 → AI 전화 에이전트** (Twilio 필요). 여기의 지식, 모델, 월 한도를 그대로 사용하고, 예약을 잡고, 메시지를 받고, 통화를 연결해요. 모든 대화 턴과 요약은 **사용량 및 한도**에 “AI 전화 에이전트”로 표시돼요. 한도에 도달했거나 어시스턴트가 꺼져 있으면 에이전트는 받지 않고 일반 전화 기능(착신 전환/음성 사서함)이 대신 동작해요. 설정과 흐름은 [self-hosting.md](self-hosting.md#ai-phone-agent)를 참고해 주세요.

<a id="prompt-optimizer"></a>
## 프롬프트 최적화

*AI 에이전트 → 프롬프트 테스트* (*설정* 영역 포함): **AI 에이전트**, **AI 전화 에이전트**(페르소나 + 지침), **사용자 지정 프롬프트**의 지침을 위한 테스트 케이스예요. 케이스마다 전형적인 고객 메시지와 좋은 답변이 해야 할 일을 적어요 (“첫 상담은 무료라고 말한다”, “영업시간을 지어내지 않는다”).

- **지금 테스트:** 모델이 현재 지침으로 모든 케이스에 답하고, 두 번째로 엄격한 호출이 답변을 평가해요 (통과 여부, 0~10점, 근거). 결과는 저장되어 변경할 때마다 같은 테스트를 다시 실행할 수 있어요. 케이스마다 AI 호출이 2번 들어가고 (로그의 목적은 `prompt_lab`, 같은 월 한도 적용), 테스트당 최대 10개 케이스예요.
- **개선안 제안:** 실패한 케이스를 바탕으로 AI가 수정한 지침과 변경 목록을 제안해요 (지어낸 사실은 `[PREIS]` 같은 자리표시자로 바뀌어요). 제안을 검토하고 **적용**을 누르기 전에는 아무것도 바뀌지 않아요. 적용은 에이전트 또는 전화 에이전트의 경로를 거쳐요 (로그, 실행 취소).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (선택 사항 `{prompt}` = 저장하지 않고 초안 테스트), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. 모듈 `server/modules/prompt-lab.ts`.
- *AI 에이전트*에서 볼 수 있는 에이전트만 해당돼요. 동료의 비공개 에이전트(와 그 테스트)는 관리자도 볼 수 없고, 하위 계정 API 키는 공유 에이전트만 볼 수 있어요.

## MCP

도구 `ghl_ai_suggest_reply` (`conversation_id` 또는 `contact_id`, 선택 사항 `channel`, `instruction`, 에이전시 키에서는 `location_id`): `{text, subject, channel}`을 반환해요. 아무것도 전송하지 않고 월 한도에는 포함돼요.

<a id="costs-log-and-security"></a>
## 비용, 로그, 보안

- **모든 호출이 기록돼요** (목적, 모델, 입력/출력/캐시 토큰, 비용, 소요 시간, 오류). **사용량 및 한도**에서 월 합계, 목적별 내역, 최근 호출을 볼 수 있어요. 비용은 Anthropic 정가 기준 추정치이고, 기준은 Anthropic의 청구 내역이에요.
- **월 한도:** 도달하면 어시스턴트가 더 이상 호출을 처리하지 않아요 (받은편지함과 워크플로 로그에 메시지가 표시되고, 챗봇은 팀에 인계해요).
- **프롬프트 캐싱:** 고정 규칙과 지식은 시스템 프롬프트의 앞부분에 있어 캐시돼요. 반복 요청은 그 부분의 일부 비용만 내요 (“그중 캐시 사용분”으로 표시).
- **시크릿:** 전송 전에 모든 텍스트에서 API 키, 토큰, 비밀번호(“Passwort: …”), 카드 번호, IBAN을 제거해요. 이름이 `passwort`, `token`, `iban`, `zugang` 같은 사용자 지정 필드는 아예 전송하지 않아요.
- Anthropic **오류**(잘못된 키, 요청 한도, 과부하, 거부된 요청)는 독일어 메시지로 표시되고, 과부하일 때는 한 번 다시 시도해요.
- Sonnet 5.5와 Opus 5.5에서는 안전 거부 시 Anthropic의 서버 측 폴백이 켜져 있어요 (`fallbacks: "default"`, 베타 `server-side-fallback-2026-07-01`). 계정이 이 베타를 모르면 베타 없이 다시 시도해요.

## API

| 메서드 | 경로 | 영역 | 용도 |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | 전체 | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | 설정 | 설정 읽기/저장 (`api_key`로 지정, `api_key: null`로 제거) |
| POST | `/api/ai/test` | 설정 | 키 확인 (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | 설정 | AI 제공업체 `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (키는 반환되지 않아요) |
| POST | `/api/ai/provider/test` | 설정 | OpenAI 키 확인 (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | 관리자 | 에이전시 기본 제공업체, 모델, OpenAI 키 |
| GET | `/api/ai/usage?limit=` | 설정 | 월 합계, 목적별, 최근 호출 |
| GET/PUT | `/api/ai-booking/settings` | 설정 | 예약 잡기: `{chat_bot, calendars, per_contact_day}`와 `bookable`이 있는 캘린더 ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | 대화 | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | 대화 | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | 대화 | 봇 상태와 요약. PATCH `{bot_status: active \| paused}` |
