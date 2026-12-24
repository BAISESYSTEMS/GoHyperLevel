[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · **한국어** · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# 작업실, 플러그인, 마켓플레이스

사용자가 제출한 기능 요청을 AI 에이전트가 만들어요. 처음에는 요청한 사람(또는 하위 계정)만 쓰고, 좋은 기능으로 확인되면 모두가 쓸 수 있어요.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- **작업실**(`/app/werkstatt`)은 기능 요청을 실제로 만드는 곳이에요. 기능 요청에서(또는 “새 기능 요청”의 완료 화면에서) *제작 요청*을 누르면
  AI가 계획을 제안하고, 요청자가 계획을 확인하면 제작이 진행돼요. 로그와 비용 추적, 하위 계정별 월 예산이 함께 제공돼요.
- **마켓플레이스**(`/app/marktplatz`)는 플러그인을 찾아 설치하는 곳이에요. 카테고리, 검색, 스크린샷, 리뷰, 설치 수, 동의 화면,
  업데이트, 설치 해제를 제공해요.
- **플러그인**은 샌드박스에서 실행되는 작은 앱이에요. 메뉴 페이지, 연락처/거래 페이지의 패널, 대시보드 위젯, 워크플로 액션,
  예약된 잡이 될 수 있어요.

두 이름은 상수 하나([`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts))에 들어 있어요. 거기서 이름을 바꾸면
서버 메시지와 웹 앱에도 반영돼요. 원본 UI는 독일어이고, 이 페이지는 한국어예요.

- [스크린샷](#screenshots)
- [아키텍처](#architecture)
- [정책, 승인, 예산](#policy-approval-and-budget)
- [모델 게이트와 사고 단계](#model-gate-and-denkstufe)
- [안전망](#sicherheitsnetz)
- [에이전트 채팅에서](#in-the-agent-chat)
- [라이선스: AGPL 코어와 Pro](#license-agpl-core-and-pro)
- [보안 모델](#security-model)
- [플러그인 직접 작성하기](#writing-a-plugin-by-hand)
- [마켓플레이스](#marktplatz)
- [3단계: 핵심 기능과 기능 플래그](#stage-3-core-features-and-feature-flags)
- [MCP 도구와 에이전트](#mcp-tools-and-the-agent)
- [구성](#configuration)
- [라이브 스모크 테스트](#live-smoke-test)
- [작업실 테스트 방법](#so-testest-du-die-werkstatt) (테스터용 안내, 원문은 독일어)

<a id="screenshots"></a>
## 스크린샷

| | 라이트 | 다크 | 휴대폰 |
| --- | --- | --- | --- |
| 제작 계획 (만들어질 내용, 권한, 비용) | [![계획](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![계획, 다크](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![계획, 휴대폰](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| 실행 중인 플러그인 (거래 신호등, 샌드박스 iframe) | [![플러그인](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![플러그인, 다크](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![플러그인, 휴대폰](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| 마켓플레이스 | [![마켓플레이스](assets/marktplatz.png)](assets/marktplatz.png) | [![마켓플레이스, 다크](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![마켓플레이스, 휴대폰](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

안전망과 에이전트 채팅 (`scripts/werkstatt-safety-screenshots.ts`로 제작, 스크립트로 정해 둔 AI, 가상의 데모 데이터):

| | 라이트 | 다크 | 휴대폰 |
| --- | --- | --- | --- |
| 에이전트 채팅: 카드로 표시된 계획, 사용자가 직접 버튼으로 확인 | [![채팅 계획](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![채팅 계획, 다크](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![채팅 계획, 휴대폰](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| 에이전트 채팅: 완료, 샌드박스 미리보기와 열기 / 변경 요청 / 버리기 | [![채팅 완료](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![채팅 완료, 다크](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![채팅 완료, 휴대폰](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| 에이전트 채팅: “카드를 더 선명하게 해 줘” → 변경 요약이 있는 버전 2 | [![채팅 변경](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![채팅 변경, 다크](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![채팅 변경, 휴대폰](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| 게시 대화상자: 검토와 세컨드 오피니언을 나란히 표시 | [![게시](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![게시, 다크](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![게시, 휴대폰](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| 인증 표시와 변경 내용이 있는 버전 목록 | [![버전](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![버전, 다크](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![버전, 휴대폰](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| 모델 게이트의 거부 (일상용 모델이 연결된 경우) | [![모델 게이트](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![모델 게이트, 다크](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![모델 게이트, 휴대폰](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| 정책: 최소 모델 | [![모델 정책](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![모델 정책, 다크](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![모델 정책, 휴대폰](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| AI 제공업체 → 사고 단계 | [![사고 단계](assets/ai-effort.png)](assets/ai-effort.png) | [![사고 단계, 다크](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![사고 단계, 휴대폰](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

그 밖에 실시간 미리보기가 있는 플러그인 상세 페이지([이미지](assets/marktplatz-detail.png)), 로그가 있는 완료된 요청
([이미지](assets/werkstatt-build-done.png)), 정책 화면([이미지](assets/werkstatt-policy.png))이 있어요. 모두 가상의 데모 인스턴스에서
`scripts/werkstatt-screenshots.ts`로 만들었어요(스크립트로 정해 둔 AI, 키 불필요. [구성](#configuration) 참고).

<a id="architecture"></a>
## 아키텍처

모든 것이 별도의 모듈로 되어 있어요. 기존 기능 모듈에는 작은 훅(`app.services`, 가드 목록, 워크플로 액션 레지스트리) 외에
아무것도 추가하지 않았어요.

| 모듈 | 역할 |
| --- | --- |
| `modules/werkstatt.ts` | 제작: 분석 → 계획 → 동의 → (승인) → 제작, 로그, 진행 상황, 비용, 앱 내 알림, 정책, 시험 실행 |
| `modules/plugins.ts` | 플러그인 저장소(버전, 설치, 배포 범위), 브리지 라우트, 격리된 UI 라우트, 워크플로 액션 `plugin_action`, 잡 스케줄러, 내보내기/가져오기 |
| `modules/marktplatz.ts` | 카탈로그, 동의를 받는 설치, 업데이트, 리뷰, 스크린샷, AI 보안 검토와 게시 |
| `modules/werkstatt-core.ts` | 3단계: 코딩 에이전트용 사양 + GitHub 이슈, 상태 추적, “핵심 포함” |
| `modules/werkstatt-tools.ts` | MCP 도구와 에이전트 힌트 |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })`와 관리자 화면 |
| `modules/ai-effort.ts` | `aiRun`과 에이전트 채팅의 사고 단계 설정(에이전시 기본값, 용도별, 하위 계정별) |
| `modules/license.ts` | `app.services.license.has('pro')`: 라이선스 시스템이 생길 때까지 항상 예라고 답하는 스텁 |
| `services/werkstatt/*` | 순수 로직: 매니페스트, 정적 검사, 브리지, 샌드박스 실행기, 선언형 단계, 생성 프롬프트, 정책, 상태, 모델 게이트(`modelgate.ts`, `models.ts`), 서명(`signing.ts`, `trust.ts`), 세컨드 오피니언, 버전 비교와 배지 |
| `services/ai-effort.ts` | 모델이 지원하는 사고 단계와 각 제공업체에 보내는 값 |
| `web/src/werkstatt/ChatCards.tsx` | 에이전트 채팅의 카드(계획, 실시간 진행 상황, 미리보기, 변경 내용). 지연 로딩되는 청크 |

**제작의 두 단계.** AI가 기능 요청마다 단계를 결정해요. AI는 `app.services.aiRun`을 거치므로 Anthropic, OpenAI, 그리고 OpenRouter 같은
모든 OpenAI 호환 연결에서 작동하고, 구조화된 출력을 사용해요.

1. **1단계 “초기 설정”**: 코드가 없어요. 기존 구성 요소로 짠 계획이며, 요청한 사용자의 권한으로 일반 API를 통해 그 사용자의 하위 계정에만
   만들어요. 대상은 워크플로(초안), 사용자 지정 필드, 사용자 지정 개체, 속성, 보고서, 대시보드, 사용자 지정 AI 에이전트(비공개), 템플릿,
   양식, 파이프라인, 태그예요. 모두 실행 취소할 수 있어요.
2. **2단계 “미니 앱”**: 플러그인이에요. 매니페스트 + UI + 선택적 서버 로직으로 구성돼요. AI는 신뢰할 수 없는 작성자로 취급해요.
   출력을 파싱하고, 유효성을 확인하고, 정적으로 검사하고, 샌드박스에서 자체 테스트해요. 문제가 있으면 모델에 다시 보내고(정책의
   *AI 수정 횟수*까지, 기본 2회), 그래도 안 되면 읽기 쉬운 메시지와 함께 제작을 중단해요. 로그는 남아요.

**요청의 진행 과정:** `planning` → `planned`(계획: 만들어질 내용, 권한, 예상 비용) →
`awaiting_approval`(정책이 요구할 때만) → `building` → `done` | `failed`. 그 밖의 종료 상태는 `cancelled`, `rejected`, `undone`이에요.
작업하는 동안 단계 이름이 있는 진행 줄이 표시돼요(“3단계 중 2단계: …”, “플러그인 수정 중 (시도 2/3)”). 페이지는 1.5초마다
상태를 확인해요.

**알림.** 계획 준비됨, 승인 필요, 승인됨/거절됨, 완료/실패 시 앱에 항목이 표시되고(작업실 페이지의 띠, 메뉴 항목의 배지) 푸시 알림이 가요.
누군가 기다리는 결정이라면 이메일도 가요. 승인 요청은 모든 관리자에게 가며, 푸시에는 *승인* / *거절* 버튼 2개, 이메일에는 링크 2개가 있어요
(`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). 링크는 계획이 있는 요청과 확인 대화상자를 **열기만** 해요.
링크나 알림의 버튼을 누르는 것만으로 결정되는 일은 없어요.
푸시 종류 `werkstatt`는 다른 종류처럼 사용자별로 끌 수 있어요. 이메일은 *오류 및 기능 요청*의 “답변 시 이메일” 스위치를 따라요.
하위 계정에 속한 요청과 경보는 휴대폰 앱의 알림 피드에도 표시돼요(`/api/mobile/feed`, 이벤트 유형 `werkstatt`).
이 유형을 모르는 앱 버전은 건너뛰어요.

**플러그인 수명 주기.** 플러그인에는 변경 로그가 있는 버전(`1.0.0`, `1.0.1`, …)이 있어요. 첫 버전은 **비공개**(작성자만)로 시작해요.
*변경 요청*은 채팅 피드백을 바탕으로 새 버전을 작성해요(예상 비용을 먼저 표시). 이전 버전은 남아 있고 복원할 수 있어요.
활성 버전보다 더 많은 권한을 요청하는 버전은 새로 동의를 받아야 활성화돼요. 배포 범위: `private` → `location`(하위 계정) →
`agency`(모든 하위 계정, 관리자만) → `marketplace`(관리자만, 보안 검토 후).

<a id="policy-approval-and-budget"></a>
## 정책, 승인, 예산

*작업실 → 정책*(관리자용, 에이전시 전체에 적용, `agency_settings`에 저장). 기본값은 안전하게 설정되어 있어요.

| 설정 | 기본값 | 의미 |
| --- | --- | --- |
| 누가 제작을 요청할 수 있나요? (`who`) | `admins` | `admins`, `team`(“설정” 권한이 있는 사용자) 또는 하위 계정의 `everyone` |
| 추가로 허용할 사용자 / 하위 계정 (`allow_users`, `allow_locations`) | 비어 있음 | 허용만 해요. `who`가 `admins`여도 이 사용자(또는 이 하위 계정의 모든 사용자)는 제작할 수 있어요. 더 넓은 `who`를 제한하지는 않아요. |
| 승인 (`approval`) | 켜짐 | 관리자가 아닌 사용자의 제작은 관리자의 승인을 기다려요 |
| 예산 (`budget_usd`, `budgets`) | 하위 계정별 월 5 $ | 작업실의 모든 AI 비용(계획, 제작, 변경, 검토, 사양)이 포함돼요. 소진되면 새 작업이 시작되지 않아요. 하위 계정별로 금액을 따로 정할 수 있어요. |
| AI 수정 횟수 (`repair_rounds`) | 2 | 사용할 수 없는 응답이나 실패한 검사를 모델이 고칠 수 있는 횟수 (0–4) |
| 서버 로직 (`server_logic`) | `script` | `script`(샌드박스), `declarative`(단계만) 또는 `off` |
| 외부 호스트 (`allowed_hosts`) | 없음 | 플러그인이 이미지/글꼴/스크립트/연결용으로 선언할 수 있는 호스트 |
| 긴급 정지 (`kill`) | 10분 동안 오류 10건 및 50% 이상, 또는 호출 10건 이상의 평균이 8000 ms | [긴급 정지](#kill-switch) 참고 |
| 최소 모델 (`model_gate`) | 켜짐, 4개 계열 모두, 더 새로운 버전 포함, 1단계는 일반 모델 사용 | [모델 게이트](#model-gate-mindest-modell) 참고 |
| 세컨드 오피니언 (`second_opinion`) | 켜짐 | Pro. 두 번째 모델이 연결되어 있으면 세컨드 오피니언이 나와야 게시할 수 있어요 |
| 서명된 플러그인 (`trusted_keys`) | 없음 | 이 공개 Ed25519 키로 서명한 번들은 “서명됨”으로 간주돼요 (HyperLevel 키는 내장) |
| 핵심 기능 (`core`) | – | GitHub 저장소, 에이전트(`@codex` / `@claude`), GitHub 토큰이 있는 하위 계정 |

비용: 요청자가 확인하기 전에 계획에 모델과 예상 비용(일반적인 경우와 수정 횟수를 모두 쓴 최대 비용)이 표시돼요. 실제 제작 비용(제공업체의
사용량 기준)은 요청과 월 합계에 더해져요. AI 연결은 `aiRun`이 하위 계정에 맞게 고른 것을 사용해요. “텍스트”의 BYOK 라우팅(하위 계정 자체
또는 에이전시의 연결)이 우선이고, 없으면 어시스턴트 자체의 Anthropic/OpenAI 키를 써요. **하위 계정에서 AI 어시스턴트가 켜져 있어야 해요**
(설정 → AI 어시스턴트). 꺼져 있으면 작업실이 바로 그 내용을 안내해요.

<a id="model-gate-and-denkstufe"></a>
## 모델 게이트와 사고 단계

<a id="model-gate-mindest-modell"></a>
### 모델 게이트 (최소 모델)

코드 작성과 평가의 품질은 사용하는 모델에 달려 있어요. 그래서 작업실은 **최상위 모델**로만 작업해요: *작업실 → 정책 → 최소 모델*.
4개 계열이 내장되어 있고, 대소문자를 구분하지 않으며, OpenRouter의 제공업체 접두사가 붙어도 인식해요
(`anthropic/claude-opus-5.5`).

| 계열 | 패턴 |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **이 계열의 더 최신 버전**(GPT-7 Sol, Claude Opus 5.6, Fable 6 …)도 인정돼요(스위치, 기본 켜짐). 버전은 추측하지 않고 비교해요.
  `claude-opus-4-20250514`는 더 최신이 아니에요.
- 관리자는 계열을 하나씩 끄고 **사용자 지정 패턴**을 추가할 수 있어요(`*my-model*`. 고정 문자가 3자 이상인 글롭이어야 하므로 전체를
  뜻하는 `*`는 안 돼요).
- **1단계는 일반 모델을 쓸 수 있어요**(스위치, 기본 켜짐). 기존 구성 요소로 설정을 계획하고 만드는 일(코드 없음)은 어떤 모델이 연결되어
  있어도 작동해요. 성능이 낮은 모델로 만든 미니 앱 계획은 거부 메시지와 함께 표시돼요. 최상위 모델을 연결한 뒤 *계획 다시 만들기*를
  누르면 계획을 새로 세워요.
- 게이트 적용 대상: 플러그인 작성(`werkstatt_build`, “변경 요청” 포함), 보안 검토와 세컨드 오피니언, 핵심 기능 사양. 1단계 허용을 끄면
  계획도 포함돼요. 검사는 토큰을 하나라도 쓰기 전에 이루어지고, 제작이 시작될 때 다시 이루어져요.
- 거부 메시지는 링크가 있는 쉬운 문장이에요: “작업실에는 최상위 모델이 필요해요 (예: GPT-6 Sol, Astra, Claude Opus 5.5 또는 Fable 5.5).
  현재 “…”이(가) 선택돼 있어요. 설정 → AI 제공업체의 “작업실”에서 알맞은 모델을 선택해 주세요 (`/app/settings/ai-providers`).”
  (멤버에게는 관리자에게 문의하라고 안내해요.)

**작업실에 쓰이는 모델**은 별도의 라우팅 용도로 정해요(*설정 → AI 제공업체 → 어떤 모델을 어디에 쓸까요?*). **작업실**(제작, 변경, 계획,
사양. 지정하지 않으면 **텍스트** 사용)과 **작업실: 세컨드 오피니언**(두 번째 검토자, [안전망](#sicherheitsnetz) 참고)이 있어요.
둘 다 모델 ID를 직접 입력할 수 있어요.

<a id="denkstufe-reasoning-effort"></a>
### 사고 단계 (추론 강도)

*설정 → AI 제공업체 → 사고 단계*: 모델이 얼마나 깊이 생각할지 정해요. **사고 단계 (기본)** 하나(내장값은 **최대**, `xhigh`)와
용도별 단계(선택 사항)가 있어요. 용도는 AI 에이전트, 작업실(제작, 변경, 사양), 작업실(검토, 세컨드 오피니언), 빠른 AI 텍스트, 요약,
전화 에이전트예요. 에이전시 전체에 설정할 수 있고, 원하면 하위 계정별로도 설정할 수 있어요(하위 계정의 값이 우선). 단계가 높을수록 토큰이
더 들고 시간이 더 걸려요. 전화 에이전트와 빠른 텍스트는 보통 낮은 단계로도 충분해요. **작업실은 “높음” 아래로 내려가지 않아요.** 더 낮게
설정하면 자동으로 올려요.

제공업체에 보내는 값:

| 연결 방식 | 매개변수 |
| --- | --- |
| Anthropic Messages | `output_config.effort` (Claude 5 계열, Haiku에는 없음) |
| OpenAI Responses | `reasoning.effort` (gpt-5, o 시리즈, gpt-6) |
| OpenAI 호환 Chat Completions (OpenAI, Azure, Gemini의 호환 레이어, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

해당 단계를 지원하지 않는 모델에는 **지원하는 가장 높은 단계**를 보내고 제작 로그에 남겨요: *“AI: claude-sonnet-5-5 · 사고 단계 높음
(xhigh → high, 모델이 지원하지 않음)”*. 추론 제어가 전혀 없는 모델에는 일상적인 호출에서 아무 값도 보내지 않아요. 제공업체가 단계를
거부하면 일상적인 호출은 단계 없이 한 번 더 시도해요. 작업실은 몰래 덜 생각하면 안 되므로 명확한 메시지와 함께 실패해요. 모델과 사고 단계는
모든 제작, 모든 플러그인 버전(배지 줄), 시험 실행에 표시돼요. 모델 표는 `services/ai-effort.ts`를 참고해 주세요.

<a id="sicherheitsnetz"></a>
## 안전망

AI 에이전트가 만드는 결과물을 첫 줄부터 마켓플레이스까지 지키는 안전망이에요.

- **실행 전:** 정적 검사와 샌드박스 자체 테스트를 하고, **진입점마다 스모크 실행을 1회** 해요(페이지, 해당 연락처나 거래의 컨텍스트가 있는
  모든 패널, 모든 위젯, 모든 액션과 잡). 페이지가 작동해도 패널이 멈추면 그 버전은 통과하지 못해요.
- **모든 버전의 배지 줄**(플러그인 페이지 → *버전*): 정적 ✓ · 테스트 ✓(“진입점 3/3개” 표시) · 보안 검토 통과 · 세컨드 오피니언 ·
  서명됨 / “미검증” · 모델과 사고 단계. 변경 로그 아래의 변경 요약에서 무엇이 바뀌었는지 볼 수 있어요(새 권한, 진입점, UI와 서버 코드의
  줄 수).
- **마켓플레이스 게시 전:** AI 보안 검토(체크리스트, 최상위 모델만)를 하고, 이어서 **Pro**에서는 허용된 *다른* 최상위 모델의
  **세컨드 오피니언**을 받아요. 이 모델은 해당 버전을 작성한 모델, 첫 검토를 한 모델과 달라야 해요. 같은 체크리스트에 독립적으로 답하고,
  게시 대화상자에 두 판정과 차이점이 나란히 표시돼요. 세컨드 오피니언이 불합격이면 게시할 수 없고, 안내가 있으면 마찬가지로 “읽었어요”라고
  명시적으로 확인해야 해요. 두 번째 모델이 연결되어 있고(라우팅 *작업실: 세컨드 오피니언*) 정책이 요구하면(기본값) 결과가 나올 때까지
  게시를 기다려요.
- **실행 중:** 플러그인별 상태(오류, **평균 응답 시간**, 사용량), 알림이 있는 [긴급 정지](#kill-switch), 클릭 한 번으로 되돌리기가 있어요.
- **핵심 기능 제안은 자동으로 배포되지 않아요.** *핵심 기능으로 제안*은 사양을 작성하고 이슈를 열기만 해요. 풀 리퀘스트는 CI(타입 검사,
  테스트, 빌드)를 통과하고 사람의 리뷰를 받아야 하며, 기능은 꺼진 기능 플래그(`core.<slug>`) 뒤에서 시작해요. 이슈에도 그렇게 적혀 있어요.

<a id="in-the-agent-chat"></a>
## 에이전트 채팅에서

HyperLevel Agent는 대화 안에서 전체 수명 주기를 진행해요(*Realtime Feature Lifecycle*).

1. **기능 요청**(“어떤 거래가 오래 멈춰 있는지 보여 주는 신호등이 있으면 좋겠어요”): 에이전트가 먼저 마켓플레이스를 확인하고
   (`ghl_list_plugins`) `ghl_build_from_wish`를 호출해요(계획만 세워요. 몇 센트가 들고 아무것도 만들지 않아요).
2. **계획 카드**가 채팅에 표시돼요. 만들어질 내용, 권한과 위험도, 예상 비용, 모델과 사고 단계가 나오고, 연결된 모델의 성능이 부족하면
   모델 게이트의 메시지도 나와요. 사용자는 **카드의 버튼**으로 직접 확인해요(작업실과 같은 라우트, 같은 동의. 확인 요청에는 계획의 권한이
   정확히 나열되어야 해요). 사용자가 채팅에서 “네, 만들어 주세요”라고 하지 않는 한 에이전트가 직접 계획을 확인하는 일은 없어요. 그렇게
   말한 경우에도 에이전트는 확인 전에 먼저 물어봐요(*sensitive* 등급, “자율”에서도 마찬가지).
3. **실시간 진행 상황:** 제작하는 동안 같은 카드에 단계 이름이 표시돼요(폴링). 정책상 관리자 승인이 필요하면 “승인 대기”로 표시돼요.
4. **미리보기 카드:** 완성된 플러그인이 샌드박스 프레임에 바로 표시돼요(`sandbox="allow-scripts"`, `allow-same-origin` 없음, 패널은
   샘플 데이터 모드). 인증 표시와 함께 **열기**, **변경 요청**(예상 비용이 있는 텍스트 필드), **이전 버전**, **버리기** 버튼이 있어요.
5. **대화로 변경:** “카드를 더 어둡게 해 줘” → `ghl_change_plugin` → 버전 2. 변경 요약이 카드와 에이전트의 답변에 나와요. 이전 버전은
   남아 있고, 클릭 한 번으로 되돌릴 수 있어요.
6. **관리자**는 채팅에서 수명 주기를 관리해요. `ghl_plugin_overview`(대기 중인 승인, 플러그인의 상태, 검토와 마켓플레이스 상태)와
   `ghl_plugin_admin`(요청 승인이나 거절, 검토, 세컨드 오피니언, 게시, 게시 취소, 되돌리기, 끄기, 켜기, 배포 범위, 핵심 기능 제안)을
   사용해요. 모두 확인을 요청해요. 게시에는 대화상자와 똑같이 검토 ID와 관리자의 명시적인 승인이 필요해요.

요청마다 가장 최근 카드만 조작할 수 있고, 이전 카드는 한 줄로 줄어들어요. 카드는 지연 로딩되는 청크 하나이며, 이 도구들의 결과가 화면에
나타날 때 불러와요.

<a id="license-agpl-core-and-pro"></a>
## 라이선스: AGPL 코어와 Pro

플러그인 런타임과 **내 AI 키를 쓰는 로컬 제작**은 AGPL 코어에 남아 있고 라이선스를 요구하지 않아요. 제작, 샌드박스, 비공개/하위 계정/에이전시
전체 배포, 서명되지 않은 번들의 내보내기/가져오기, 1회의 AI 보안 검토, 긴급 정지, 되돌리기, 에이전트 채팅이 여기에 포함돼요.
주변 기능 몇 가지는 **Pro**이며 라이선스 확인을 거쳐요
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`).

| Pro 기능 | 위치 |
| --- | --- |
| **마켓플레이스**에 게시하고 마켓플레이스에서 설치하기 (하위 계정별, 동의 화면 포함) | 게시, 설치, 업데이트 라우트 |
| **HyperLevel이 서명한 플러그인** 설치 (Ed25519) | 신뢰할 수 있는 키의 유효한 서명이 있는 번들 가져오기 |
| 다른 최상위 모델의 **세컨드 오피니언** | 게시 대화상자 |
| **확장 롤아웃**: 하위 계정의 일정 비율 | 기능 플래그 단계 “퍼센트” |

마켓플레이스 둘러보기, 설치된 플러그인 실행, 위에 적은 모든 기능은 라이선스 없이도 계속 사용할 수 있어요. 라이선스가 없으면 쉬운 문장으로
안내해요(“…은(는) Pro 기능이에요. HyperLevel Pro 라이선스가 필요해요. 플러그인 제작과 사용은 라이선스 없이도 계속 가능해요.”).
화면에서는 이런 곳에 작은 **Pro** 표시가 붙어요.

**아직 라이선스 시스템은 없어요.** `modules/license.ts`는 `has()`가 항상 `true`인 스텁을 등록해요. 그래서 지금은 잠긴 기능이 없고, 직접
호스팅하는 경우에도 바꿀 것이 없어요. 앞으로 라이선스 모듈이 생기면 자체 `app.services.license = { has(feature) }`를 지정하기만 하면 돼요.
`hasPro()`는 서비스가 없으면 라이선스가 있는 것으로 처리해요.

**서명된 플러그인.** 번들(`*.gohigh-plugin.json`)에는 내용에 대한 Ed25519 서명을 넣을 수 있어요
(`format, bundle_version, plugin, version, integrity`의 정규화된 JSON). 가져올 때 앱이 신뢰하는 키로 서명을 확인해요.

| 결과 | 의미 | 설치 |
| --- | --- | --- |
| **서명됨** | 신뢰할 수 있는 키의 유효한 서명 (내장 키는 “HyperLevel 서명”) | Pro |
| **미검증** (서명이 없거나 이 설치에서 모르는 키) | 이유를 알려 주는 경고 | 가져오는 사람이 “이 패키지가 미검증임을 알고 있으며, 내 책임으로 설치해요.”를 체크한 경우만 (`accept_unverified`) |
| **유효하지 않음** | 서명이 내용과 일치하지 않음: 서명 후 수정됐거나 위조됨 | 거부, 우회 방법 없음 |

신뢰할 수 있는 키: 내장된 HyperLevel 키(`services/werkstatt/trusted-keys.ts`, 공개 키만. 내장 ID가 항상 우선하므로 설정에서 누구도 가로챌 수
없어요), `PGHL_PLUGIN_TRUSTED_KEYS`(JSON), *작업실 → 정책 → 서명된 플러그인*. `PGHL_PLUGIN_SIGNING_KEY`를 설정한 설치는 내보내는
번들에 직접 서명해요. `scripts/werkstatt-sign.mjs`는 게시자를 위해 키를 만들고 번들에 서명하거나 서명을 확인해요.

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **관리 담당자:** HyperLevel 게시자 키 쌍은 HyperLevel이 직접 생성해야 해요(비공개 키는 절대 커밋하지 않아요). 공개 키는
> `GOHIGH_PUBLIC_KEYS`에 넣어요. 거기에 키가 등록될 때까지는 어떤 번들도 HyperLevel 서명으로 인정되지 않아요.

<a id="security-model"></a>
## 보안 모델

플러그인은 AI가(가져온 경우에는 모르는 사람이) 작성한 코드예요. 그래서 플러그인이 악의적이라고 가정하고 방어를 여러 겹으로 설계했어요.
어떤 방어도 플러그인이 올바르게 동작할 것이라는 기대에 의존하지 않아요.

**UI 격리 (브라우저).** 플러그인 UI는 전용 라우트(`/plugin-frame/<version>`)에서 제공되는 문서이고
`<iframe sandbox="allow-scripts">`로 삽입돼요. `allow-same-origin`이 **없으므로** 불투명 출처(opaque origin)를 가져요. 쿠키도,
localStorage도, 앱 접근도 없어요. CSP(응답 헤더 *및* iframe의 `sandbox` 지시문)는 다음과 같아요. `default-src 'none'`, 스크립트/스타일은
인라인만(선언되고 관리자가 허용한 호스트는 추가로 가능), `connect-src 'none'`, 프레임, 워커, object 금지. 앱과는 `postMessage`로 **호스트 페이지**를
통해서만 통신해요(`/plugin-host/<id>`, nonce CSP, `frame-ancestors 'self'`). 호스트 페이지는 모든 요청을 고정된 작업 카탈로그와 매니페스트에
비추어 확인한 뒤 `POST /api/plugins/<id>/call`로 전달해요. 세션 쿠키와 CSRF 헤더는 앱의 프레임에 속하고 플러그인에는 절대 넘어가지 않아요.
프레임이 다른 곳으로 이동하면 이를 감지해서 플러그인을 중지해요.

**브리지**(`services/werkstatt/bridge.ts`)는 플러그인 요청이 API 호출로 바뀌는 유일한 곳이에요. 호출마다 다음을 확인해요.
(1) 작업이 카탈로그에 있는지. (2) 플러그인의 **매니페스트 권한 범위**(scope)가 허용하는지(선언되지 않은 범위는 거부하고 이벤트로 집계).
(3) **사용자 본인의 권한 영역**(`contacts`, `conversations`, …)에 맞는지. 대화에 접근할 수 없는 멤버는 플러그인으로도 대화를 읽을 수 없어요.
(4) 호출은 내부 라우트 호출기를 통해 **그 사용자의 권한으로, 현재 하위 계정에 고정해서** 이루어져요(요청 본문의 하위 계정 값(location)은 절대 쓰지 않아요).
가드는 `via=plugin`에 대해 허용 목록에 있는 라우트 외에는 모두 거부해요. (5) 한도: 플러그인과 사용자별로 분당 호출 600건, AI는 플러그인과
하위 계정별로 시간당 호출 30건, 저장소는 플러그인과 하위 계정별로 키 100개 / 값당 64 KB / 총 512 KB. 플러그인이 만든 레코드는 추적되므로
*설치 해제 → 정리*로 제거할 수 있어요. **메시지 전송, 레코드 삭제, 결제를 위한 권한 범위는 의도적으로 없어요.**

**자식 프로세스의 서버 로직**(잡, `server_mode: "script"`인 워크플로 액션): Node 22의 권한 모델(`node --permission`, `--allow-*` 없음: 파일
시스템, 자식 프로세스, 워커, 애드온, WASI 모두 불가), `--max-old-space-size=96`, `--disallow-code-generation-from-strings`, `SIGKILL`을 쓰는
엄격한 시간 제한, 호출 한도(실행당 200건)를 적용하고, 밖으로 나가는 길은 브리지로 가는 IPC뿐이에요. 자식 프로세스 안에서 코드는 주변
권한이 없는 `vm` 컨텍스트에서 실행돼요(`process`, `require`, 타이머, typed array 없음, 문자열로 코드 생성 불가). 경계를 넘는 것은 JSON
문자열뿐이고 호스트 객체는 절대 넘어가지 않아요.

**버전을 활성화하기 전의 정적 검사**(`services/werkstatt/checks.ts`): 크기 제한(UI 200 KB, 서버 100 KB, 단계 40 KB, 총 320 KB),
금지된 API(네트워크, 저장소, eval/Function, `window.open`, 페이지 이동, 워커, 동적 import, 난독화 징후 …), 금지된 태그/속성(`iframe`, `object`,
`embed`, `base`, `meta`, `link`, URL이 있는 인라인 이벤트 핸들러, `javascript:`)을 확인해요. 외부 URL과 호스트는 매니페스트에 선언되어 있고
**동시에** 관리자의 허용 목록에 있어야만 돼요. 사용한 작업과 선언한 권한 범위, 진입점과 코드도 서로 비교해요. 그다음 **자체 테스트**가
샘플 데이터로 샌드박스에서 모든 핸들러와 UI 스크립트를 실행해요(실제 데이터는 읽거나 쓰지 않아요).

**솔직하게 밝히는 한계.**

- Node의 권한 모델은 네트워크를 제한하지 **않아요**. 실행기는 연결을 여는 모든 함수(net/tls/http/https/http2/dgram/dns)를 패치하고 샌드박스
  점검이 이를 확인해요. 하지만 가장 강력한 보장은 별도의 네트워크 네임스페이스예요. `unshare -rn`이 작동하는 환경(사용자 네임스페이스가
  있는 Linux)에서는 자식 프로세스가 그 안에서 실행되고 네트워크 장치가 아예 없어요. 상태 화면(*정책 → 스크립트 샌드박스*)에서 둘 중 무엇이
  이 서버를 보호하는지 볼 수 있어요. 네임스페이스를 끄려면 `PGHL_PLUGIN_NETNS=off`를 설정해 주세요.
- `vm`만으로는 보안 경계가 되지 않아요. 권한 모델, 메모리 제한, 시간 제한, 네임스페이스 아래에 있는 한 겹일 뿐이에요.
- 정적 검사는 정규식 수준이라 난독화된 코드가 빠져나갈 수 있어요. 실제 보호는 런타임 격리가 맡아요. 그래서 두 가지가 모두 있고, 게시된
  플러그인은 AI 검토도 받아요.
- 브라우저 엔진의 버그로 iframe 샌드박스를 벗어날 수 있으니 브라우저를 최신 상태로 유지해 주세요. WebRTC는 프레임 부트스트랩에서 무력화하고
  정적으로도 금지해요. DNS 프리페치는 헤더로 꺼요.
- 플러그인을 작성하는 AI는 요청 문구를 통한 프롬프트 인젝션을 당할 수 있어요. 요청은 데이터로 취급하고, 출력은 엄격하게 파싱해요. 검사와
  자체 테스트, 그리고 공유할 때는 검토와 관리자 승인을 거치기 전까지 모델이 말한 어떤 것도 실행되지 않아요.

<a id="why-two-kinds-of-server-logic"></a>
### 서버 로직이 두 종류인 이유

일부 서버는 권한이 제한된 자식 프로세스를 실행할 수 없어요(오래된 Node, 이를 금지하는 샌드박스, `unshare`가 없는 컨테이너). 그래서 작업실에는
**선언형 단계**도 있어요. `{{templates}}`, `foreach`, `if`를 사용해 같은 작업을 호출하는 목록이고, 서버가 직접 해석해요. 코드가 실행되지
않으므로 벗어날 것도 없어요. 정책으로 강제할 수 있고(`server_logic: declarative`), 샌드박스 점검이 실패하면 작업실이 자동으로 이 방식으로
전환하고 계획에서 사용자에게 알려요. 스크립트 플러그인은 유연한 선택지이고, 선언형 플러그인은 어디서나 실행된다고 항상 믿을 수 있는
선택지예요.

<a id="kill-switch"></a>
### 긴급 정지

플러그인의 모든 오류(UI 오류 보고, 실패한 실행, 거부된 호출)는 이벤트예요. 플러그인에서 `window_min`분 동안 `errors`건의 이벤트가 발생하고 그
비율이 전체 이벤트의 `ratio` 이상이면 모든 하위 계정에서 꺼져요. 관리자에게 알림이 가고, *오류 및 기능 요청*에 자동 오류가 등록돼요(기존 오류
수집 기능). 관리자는 플러그인을 다시 켜거나(*플러그인 → 다시 켜기*) 직접 끌 수 있어요.

**느린 것도 포함돼요.** 해당 기간 동안 플러그인의 호출, 잡, 액션의 평균 응답 시간이 `latency_ms`(기본 8000 ms, 0 = 끔)에 이르고 그 수가
`min_calls`건 이상이면 같은 방식으로 플러그인이 꺼져요(“너무 느려요: 10분 동안 평균 900 ms …”). 작업실 페이지와 플러그인의 상태 카드에
최근 24시간의 평균과 오류율이 표시돼요.

**알림을 받는 사람.** 관리자와 플러그인 작성자는 앱 내 알림(종류 `alarm`), *되돌리기* 버튼이 있는 푸시 알림, 같은 링크가 있는 이메일을 받아요.
링크(`/app/werkstatt/plugins/<id>?action=rollback`)는 되돌리기 확인 창을 **열기만** 해요. 링크나 알림의 버튼만으로 되돌려지는 일은 없어요.

**클릭 한 번으로 되돌리기**(`POST /api/plugins/:id/rollback {version_id?}`): 활성 버전의 바로 앞 버전(또는 지정한 버전)이 다시 실행돼요.
작성자, 문제가 있는 버전에 고정된 모든 설치, 그리고 마켓플레이스에 올라가 있었다면 그 등록 항목에도 적용돼요(이전 버전이 검토된 적이 없으면 대신
마켓플레이스에서 내려요). 꺼진 플러그인은 기록이 초기화된 상태로 다시 켜지고, 문제가 있는 버전은 목록에 남아요. 되돌리기는 새 권한을 요청하지
않아요. 이전 버전은 이미 실행된 적이 있으므로 필요한 권한도 이미 동의를 받았어요.

<a id="writing-a-plugin-by-hand"></a>
## 플러그인 직접 작성하기

AI가 없어도 돼요. 플러그인은 JSON 번들 하나(`*.gohigh-plugin.json`)예요. *작업실 → 내 플러그인 → 플러그인 가져오기*에서 번들을 받아 동의 목록을
표시하고, AI가 작성한 플러그인과 똑같은 검사와 자체 테스트를 실행해요. 볼 수 있는 플러그인은 모두 *내보내기*로 번들을 만들 수 있어요. 직접
호스팅하는 사용자끼리도 이 방법으로 플러그인을 공유해요.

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

가져오기는 모든 것을 다시 검증하고, ID나 플래그를 절대 그대로 믿지 않으며, 플러그인을 **비공개 및 미검토** 상태로 시작해요.

<a id="manifest-reference"></a>
### 매니페스트 참조

| 필드 | 유형 | 설명 |
| --- | --- | --- |
| `name` | 문자열, 2–60자 | |
| `slug` | `a-z0-9-`, 2–40자 | 설치마다 고유하게 만들어져요 (접미사) |
| `icon` | Lucide 형식의 이름, 예: `gift`, `sparkles`, `traffic-cone`, `star` | 알 수 없는 이름은 퍼즐 조각으로 표시돼요 |
| `version` | `x.y.z` | 새 버전에서는 서버가 정해요 |
| `description` | 문자열, 5–400자 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | 권한 범위 키 목록 (최대 20개) | 코드에서 쓰는 것만 넣어요. 사용하지 않는 것은 검토에서 지적돼요 |
| `entries.page` | `{ title, icon? }` | 메뉴의 *마켓플레이스* 아래에 있는 페이지 |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (최대 3개) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (최대 3개) | 대시보드 |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (최대 5개) | 워크플로 단계 *플러그인 액션*. 필드는 자리표시자를 쓸 수 있는 템플릿이에요 |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (최대 3개) | `at`은 하위 계정의 현지 시간이에요 |
| `server` | `{ mode: "script"\|"declarative" }` | 액션과 잡에 필수 |
| `externalHosts` | 호스트 이름 목록 (최대 5개) | 관리자가 허용한 경우에만 적용돼요. 기본값: 없음 |
| `author` | 문자열 | 선택 사항 |

진입점이 1개 이상 필요해요. 알 수 없는 키는 거부돼요. `id`는 `a-z0-9_`로 이루어지고 영문자로 시작해요.

**권한 범위(scope)** (`services/werkstatt/manifest.ts`. 동의 화면에 이름, 설명, 위험도가 표시돼요):

| 권한 범위 | 허용 내용 | 위험도 |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | 연락처, 메모, 작업 읽기 / 만들기, 업데이트, 태그 지정 | 보통 / 높음 |
| `notes:write` | 연락처에 메모 추가 | 보통 |
| `tasks:read` / `tasks:write` | 내 작업 / 만들기, 업데이트, 완료 처리 | 낮음 / 보통 |
| `conversations:read` | 연락처와 주고받은 메시지 | 높음 |
| `opportunities:read` / `opportunities:write` | 거래와 파이프라인 / 이동, 상태와 금액 변경 | 낮음 / 높음 |
| `calendars:read` | 예약 | 낮음 |
| `companies:read` / `companies:write` | 회사 | 낮음 / 보통 |
| `tickets:read`, `invoices:read` | 티켓, 청구서와 견적서 | 보통 |
| `objects:read` / `objects:write` | 사용자 지정 개체의 레코드 | 낮음 / 보통 |
| `reports:read` | 보고서 쿼리 실행 | 보통 |
| `ai:run` | 하위 계정의 AI 제공업체로 텍스트 생성 (토큰 소모, 시간당 30건) | 보통 |

모든 작업에는 사용자 본인의 권한 영역도 필요해요. `storage.*`(플러그인 저장소)는 항상 허용돼요.

**UI API** (`ui_html` 안에서 사용. 인라인 `<style>`/`<script>`가 있는 body 조각이며 `<html>`, `<head>`, `<iframe>` 등은 쓸 수 없어요):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

작업은 `gohigh.<area>.<name>(args)` 형식이고 프로미스를 반환해요: `contacts.list/get/create/update/tag`, `notes.add`,
`tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. 정확한 인수와 결과는
[`generate.ts`](../server/services/werkstatt/generate.ts)에 있는 작성 가이드(`AUTHORING_GUIDE`)의 *Funktionen* 블록과
[`ops.ts`](../server/services/werkstatt/ops.ts)를 참고해 주세요. 바로 쓸 수 있는 CSS 변수(`--bg --panel --text --muted --line --brand …`,
라이트/다크)와 클래스(`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …)가 프레임에 들어 있어요. 사용할 수 없는 것:
`fetch`, `XMLHttpRequest`, 브라우저 저장소, 쿠키, `eval`, `window.open`, `parent`, `postMessage`.

**서버 스크립트** (`server_js`, `server.mode: "script"`): 일반 JavaScript이며 `import`/`require`/`process`/타이머는 없어요.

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

잡과 액션은 플러그인을 설치한 사용자의 권한으로 실행돼요(비공개 설치: 설치한 본인, 하위 계정 또는 에이전시 전체: 공유한 관리자). 실행당 최대
호출 200건, 10초예요.

**선언형 단계** (`steps`, `server.mode: "declarative"`):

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

단계: `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. 최대 50단계, 중첩 3단계, 반복 200회예요. 템플릿: `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**예시**로 시작할 수 있어요(*작업실 → 내 플러그인 → 예시*에서 설치도 가능): `geburtstags-erinnerungen`(작업을 만드는 매일 실행 잡과 페이지),
`deal-ampel`(거래를 신호등으로 보여 주는 대시보드 위젯과 페이지), `notizen-zusammenfassung`(연락처 패널, AI 요약),
`followup-aufgabe`(선언형 워크플로 액션). 소스:
[`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## 마켓플레이스

- **설치.** 하위 계정 전체에(팀 권한 “설정” 필요) 또는 나만 쓰도록 설치해요. 동의 화면에는 매니페스트의 권한과 위험도가 정확히 표시되고, 서버는
  동의한 내용이 그 목록과 같을 때만 설치를 허용해요. 정책에서 허용하지 않는 서버 로직이나 외부 호스트를 쓰는 플러그인은 설치할 수 없어요.
- **업데이트**에는 설치된 버전 이후의 변경 로그가 표시돼요. 새 권한에는 새로 동의해야 하고, 권한이 그대로면 묻지 않고 업데이트해요.
- **설치 해제**하면 하위 계정에서 플러그인이 제거돼요. 원하면 플러그인이 저장한 데이터와 그곳에 만든 레코드도 함께 제거할 수 있어요.
- **평점과 리뷰.** 플러그인이 있는 사람은 누구나(아직 비공개일 때도 가능. 관리자의 결정에 도움이 돼요) 1–5점을 주고 메모를 남길 수 있어요.
  마켓플레이스에는 평균, 개수, 설치 수가 표시돼요.
- **스크린샷**: 작성자/관리자가 최대 4개까지 업로드해요. 관리자는 자동으로 캡처할 수도 있어요(직접 켜야 해요. [구성](#configuration) 참고).
  상세 페이지에는 같은 샌드박스에서 실행되는 **샘플 데이터 실시간 미리보기**도 있어요. 실제 데이터는 쓰지 않아요.
- **선별.** 관리자만 두 단계를 거쳐 게시해요. 먼저 **AI 보안 검토**(체크리스트: 최소한의 권한 범위, 데이터 유출 없음, 외부 리소스 없음, 위험한
  API 없음, 데이터 처리, 정당한 쓰기, AI 인젝션, 설명과의 일치, 안정성)를 하고 프로그램의 자체 검사 결과를 합쳐요(판정을 나쁘게만 바꿀 수
  있어요). 그다음 관리자가 직접 승인해요. `fail`이면 게시할 수 없고, `warn`이면 “안내를 읽었어요”라고 명시적으로 확인해야 해요. 검토는
  정확히 그 버전에만 적용돼요. 검토는 최상위 모델만 할 수 있어요([모델 게이트](#model-gate-mindest-modell)). **Pro**에서는 그 사이에 다른
  최상위 모델의 **세컨드 오피니언**이 들어가요([안전망](#sicherheitsnetz)). 마켓플레이스를 통한 게시, 설치, 업데이트는 Pro 기능이고
  ([라이선스](#license-agpl-core-and-pro)), 둘러보기는 무료예요.
- 플러그인별 **상태**: 설치 수, 사용량, 오류(24시간 / 7일), 기능 요청의 투표 수, 평점, 그리고 긴급 정지.
- JSON 번들로 **내보내기 / 가져오기**(위 참고).

<a id="stage-3-core-features-and-feature-flags"></a>
## 3단계: 핵심 기능과 기능 플래그

인기 있는 플러그인은 관리자가 *핵심 기능으로 제안*을 선택할 수 있어요. AI가 기능 요청, 플러그인 코드, 사용 데이터를 바탕으로 사양을 작성하고,
**github-codex** 모듈이 설정된 저장소에 `@codex` 또는 `@claude` 지시가 담긴 이슈를 열어요(GitHub 토큰은 *설정 → AI 도구 → Codex용 GitHub*에
암호화되어 저장된 것을 쓰고, 저장소와 에이전트는 정책에 있거나 대화상자에서 입력해요). 토큰이나 저장소가 없으면 대화상자가 알려 주고 사양은
보관돼요. 이슈는 나중에 *작업실 → 핵심 기능*에서 열 수 있어요. 제안은 이슈 → 풀 리퀘스트 → 병합됨 순서로 추적돼요. 핵심 버전이 배포되면(직접
입력하거나, 병합된 제안의 목표 버전에 앱이 도달하면 자동으로) 플러그인이 **핵심 포함**으로 표시되고, 설치된 항목은 **이전**(꺼짐, 데이터 유지)되거나
**종료**(제거)돼요. 사용하던 모든 사람에게 알림이 가요.

**기능 플래그**로 핵심 기능을 단계별로 배포할 수 있어요: `Aus → Privat (chosen users) → Sub-Accounts (chosen) → Prozent
(a stable share of sub-accounts) → Alle`(꺼짐 → 비공개(선택한 사용자) → 하위 계정(선택) → 퍼센트(고정된 비율의 하위 계정) → 전체). 각 단계는
앞 단계를 포함해요. 퍼센트 단계는 확장 롤아웃이며 **Pro** 기능이에요(다른 단계는 무료).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

웹 앱은 `GET /api/flags/me`로 로그인한 사용자에게 켜져 있는 플래그를 조회할 수 있어요. 관리자 화면:
*작업실 → 기능*.

<a id="mcp-tools-and-the-agent"></a>
## MCP 도구와 에이전트

| 도구 | 내용 |
| --- | --- |
| `ghl_list_plugins` | 하위 계정(및 마켓플레이스)에서 볼 수 있는 플러그인과 그 상태 |
| `ghl_install_plugin` | 마켓플레이스 플러그인 설치. 첫 호출은 권한만 보여 주고, `accept_permissions: true`로 호출하면(사용자가 권한을 본 후) 설치해요 (Pro) |
| `ghl_build_from_wish` | 기능 요청이나 텍스트로 제작 시작. 정책, 모델 게이트, 승인, 예산은 앱과 같아요. **계획만 세워요**(채팅에 계획이 카드로 표시돼요). `build_id`, `confirm`, `accept_permissions`를 함께 보내면 계획을 확인해요. `wait: false`면 바로 응답해요 |
| `ghl_plugin_status` | 플러그인의 버전, 상태, 건전성, 버전별 인증 표시, 제작 내역. 제작의 실시간 상태와 변경 내용 |
| `ghl_change_plugin` | “변경 요청”: 대화로 새 버전을 만들고 변경 요약을 반환해요 |
| `ghl_discard_plugin` | 사용자의 플러그인 삭제 (되돌릴 수 없는 작업이라 항상 물어봐요) |
| `ghl_plugin_overview` | 관리자용: 승인을 기다리는 요청, 플러그인의 상태, 검토와 마켓플레이스 상태 |
| `ghl_plugin_admin` | 관리자용: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

설치와 제작은 항상 *누군가의 권한으로* 이루어지므로 이 도구에는 사용자 신원(에이전시 키 또는 세션)이 필요해요. 호출의 에이전트 등급은 위험도를
따라요. 계획은 일반 쓰기(몇 센트)이고, 제작 확인, 변경, 버리기, 관리자 도구는 *sensitive*예요(“자율”에서도 확인 카드 표시). HyperLevel Agent는
프롬프트로 이 내용을 전달받아요(`app.services.agentPromptExtras`). [에이전트 채팅에서](#in-the-agent-chat)를 참고해 주세요.

<a id="configuration"></a>
## 구성

| 설정 | 위치 | 설명 |
| --- | --- | --- |
| 정책 | 작업실 → 정책 | 위 참고 |
| AI 연결 | 설정 → AI 제공업체 / 에이전시 → AI 도구 | Anthropic, OpenAI 또는 OpenAI 호환 프리셋. “텍스트” 라우팅이 `aiRun`을 처리할 연결을 정해요 |
| AI 어시스턴트 켜기 | 설정 → AI 어시스턴트 | 하위 계정별 |
| 사고 단계 | 설정 → AI 제공업체 → 사고 단계 | 기본값 `xhigh`. 용도별 설정 가능. 작업실은 `high` 아래로 내려가지 않아요 |
| 라우팅 “작업실”, “작업실: 세컨드 오피니언” | 설정 → AI 제공업체 → 어떤 모델을 어디에 쓸까요? | 제작하는 모델 / 세컨드 오피니언을 내는 모델 |
| 최소 모델, 서명된 플러그인, 세컨드 오피니언 | 작업실 → 정책 | [모델 게이트](#model-gate-mindest-modell) 참고 |
| `PGHL_PLUGIN_TRUSTED_KEYS` | 환경 변수 | JSON `[{"id","label","public_key"}]`: 서명한 번들이 “서명됨”으로 간주되는 추가 게시자 |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | 환경 변수 | PKCS#8 PEM(`\n` 허용) + ID: 이 설치는 이 키로 내보내기에 서명하고 이 키를 신뢰해요 |
| `PGHL_PLUGIN_NETNS=off` | 환경 변수 | 자식 프로세스에 `unshare -rn`을 쓰지 않아요 |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | 환경 변수 | 서버의 헤드리스 Chromium으로 마켓플레이스 스크린샷을 자동 캡처해요 (기본 꺼짐: 플러그인 코드를 브라우저에서 실행하기 때문이에요) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | 환경 변수 | 사용자 네임스페이스가 없는 컨테이너에서 필요해요. Chromium 자체 샌드박스를 제거하므로 일회용 컨테이너에서만 사용해 주세요 |

문서와 README의 스크린샷은 `npm run build && node --import tsx scripts/werkstatt-screenshots.ts`로 만들어요
(스크립트로 정해 둔 AI, 키 불필요).

<a id="live-smoke-test"></a>
## 라이브 스모크 테스트

`scripts/werkstatt-smoke.mjs`는 실행 중인 인스턴스를 **아무것도 만들거나 지출하지 않고** 점검해요. 정책(제작할 수 있는 사람, 승인, 예산)과 AI 연결,
라우팅을 나열하고, 예시 기능 요청으로 *시험 실행*을 하고(정책, AI 준비 상태, 예산, 예상 비용, 프롬프트 크기. 모델 호출도 저장도 없어요), 핵심 기능
제안을 위한 GitHub 설정을 확인해요.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

읽기 전용 에이전시 키면 충분해요. 종료 코드 0은 필요한 것이 모두 준비됐다는 뜻이고, 1은 제작을 막는 문제가 있다는 뜻이에요(`FAIL`로 표시된 줄).
`--live-plan`(직접 켜야 하고 몇 센트가 들어요)은 AI에 실제로 계획을 요청한 뒤 그 요청을 취소해요. `--json`은 결과를 기계가 읽을 수 있는 형식으로
출력해요.

<a id="so-testest-du-die-werkstatt"></a>
## 작업실 테스트 방법

작업실을 처음 써 보는 모든 사람을 위한 안내예요. 자기 하위 계정의 멤버(예: Mia)와 에이전시 관리자의 입장에서 각각 설명해요.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### 준비 (관리자, 한 번만, 약 5분)

1. **AI 연결.** *에이전시 → AI 도구*(또는 *설정 → AI 제공업체*)에서 연결을 만들어요. Anthropic, OpenAI 또는 **OpenRouter** 같은 OpenAI 호환
   서비스를 쓸 수 있어요(키 입력, 모델 선택). 그다음 *라우팅*에서 **텍스트**에 이 연결을 선택해요. 팁: 성능이 좋은 모델을 쓰세요. 미니 앱은 긴
   JSON 응답이에요.
   **중요:** 미니 앱은 **최상위 모델**만 작성하고 검토해요(GPT-6 Sol, Astra, Claude Opus 5.5 또는 Fable 5.5. OpenRouter에서는 예:
   `anthropic/claude-opus-5.5`). 같은 라우팅의 **작업실**에서 이 모델을 선택해 주세요. 그러지 않으면 작업실이 초기 설정은 계획하지만 미니 앱은
   명확한 메시지와 이곳으로 오는 링크를 보여 주며 거부해요. *작업실 → 정책 → 최소 모델*에서 규칙을 보고 바꿀 수 있어요.
   *선택 사항:* **작업실: 세컨드 오피니언**에서 **다른** 최상위 모델을 선택해요(Pro). 그러면 게시 전에 두 번째 모델이 첫 번째 모델과
   독립적으로 검토해요.
2. 제작할 모든 하위 계정에서 **AI 어시스턴트 켜기**(*설정 → AI 어시스턴트*, 스위치 켜기). 관리자로서 보안 검토를 하는 하위 계정에서도
   켜 주세요.
3. **작업실 사용 허용.** *작업실 → 정책*에서 “누가 제작을 요청할 수 있나요?”는 *관리자만*으로 두고, **추가로 허용할 사용자**에서 테스터(예: Mia)나
   그 하위 계정을 체크해요. **관리자 승인**은 켜 둔 채로 **예산**을 확인하고(기본값은 하위 계정별 월 5 $) 저장해요.
4. *선택 사항, 9단계용:* *설정 → AI 도구 → Codex용 GitHub*에 GitHub 토큰을 입력하고, 정책의 *핵심 기능*에서 저장소(`besitzer/name`, 소유자/이름)를
   지정해요.
5. **사고 단계 확인:** *설정 → AI 제공업체 → 사고 단계*. 기본값은 “최대 (xhigh)”이고, 작업실은 “높음”보다 낮게 요청하지 않아요. 전화
   에이전트와 빠른 텍스트는 더 낮게 설정해도 돼요(비용과 시간 절약).
6. **점검:** `node scripts/werkstatt-smoke.mjs`([라이브 스모크 테스트](#live-smoke-test) 참고)가 모두 준비됐는지 비용 없이 알려 주고, 모델,
   사고 단계, 최소 모델, Pro 상태를 보여 줘요.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### 단계별 진행 과정 (멤버로서)

1. **기능 요청 제출.** 오른쪽 위의 *피드백 → 기능 요청 제출*을 눌러요. 예: “어떤 거래를 오랫동안 손대지 않았는지 초록, 노랑, 빨강으로 한눈에 보고
   싶어요.”
2. **제작 요청.** “감사해요!” 창에서(또는 나중에 기능 요청 페이지에서) **제작 요청**을 누르고 *계획 만들기*를 눌러요. AI가 지금 무엇을 하는지
   실시간으로 볼 수 있어요(“AI가 요청을 분석하는 중…”). 보통 30초 정도 걸려요. 창을 닫아도 돼요. 요청은 이후 *작업실 → 요청*에 있어요.
3. **계획 확인.** 계획에는 단계(*초기 설정* 또는 *미니 앱*), **만들어질 내용**, **필요한 권한**(읽기/변경, 위험도), **예상 AI 비용**이 표시돼요.
   체크한 뒤 *승인 요청*을 눌러요(승인이 필요 없으면 *지금 만들기*). 그 아래에 **제작에 사용하는 모델과 사고 단계**가 나와요. 모델의 성능이
   부족하면 “작업실에는 최상위 모델이 필요해요 …”라는 메시지와 *AI 제공업체로 이동* 버튼이 표시돼요. 모델을 바꾼 뒤 *계획 다시 만들기*를
   누르면 계획을 다시 만들어요.
4. **승인 (관리자).** 관리자는 앱 내 알림(메뉴 *작업실*, “새 소식” 띠), **승인 / 거절** 버튼이 있는 푸시 알림, 같은 링크가 있는 이메일을
   받아요. 링크를 누르면 계획과 비용이 있는 요청이 열리고, 결정은 대화상자에서만 이루어져요. 그때까지 멤버에게는 **승인 대기**로 표시되고,
   결정되면 알림이 가요.
5. **제작.** 승인되면 제작이 시작되고 진행 상황이 로그에 실시간으로 표시돼요(“AI가 플러그인을 작성하고 있어요”, “보안 검사와 자체 테스트를 실행하고
   있어요”, 초기 설정에서는 “3단계 중 2단계 …”). AI의 응답을 사용할 수 없으면 *AI 수정 횟수*까지 다시 시도해요. 그래도 안 되면 요청에 읽기
   쉬운 오류 메시지가 표시되고 로그는 남아요.
6. **비공개 플러그인.** 완성된 플러그인은 **해당 멤버에게만** 활성화돼요(메뉴 항목 *마켓플레이스* 아래 또는 패널/위젯으로 표시). 같은 하위 계정에
   있는 사람을 포함해 다른 사람에게는 보이지 않아요. *작업실 → 내 플러그인*에서 권한, 상태, 버전을 볼 수 있어요.
7. **테스트 및 리뷰.** 플러그인을 써 보고 플러그인 페이지에서 *테스트 및 리뷰*를 해요(별 1–5개 + 메모). 마음에 들지 않는 점이 있으면
   **변경 요청**(예상 비용 표시) → (필요하면) 승인 후 새 버전이 나와요. 이전 버전은 남아 있고 *버전*에서 다시 활성화할 수 있어요. 모든 버전에는
   **인증 표시**(정적 ✓, 테스트 ✓, 검토, 세컨드 오피니언, 서명, 모델 · 사고 단계)와 변경 요약이 있어요. *상태*의 **되돌리기**를 누르면 클릭 한
   번으로 이전 버전이 다시 현재 버전이 돼요.
8. **게시 (관리자).** 플러그인에서 *마켓플레이스에 게시*를 눌러요. 먼저 **AI 보안 검토**(체크리스트와 결과)를 하고, Pro이면서 두 번째 모델이 있으면
   **세컨드 오피니언**을 받아요. 두 판정이 나란히 표시되고, 다르면 어느 항목이 다른지도 나와요. 마지막으로 직접 확인하면 모든 하위 계정의
   *마켓플레이스*에 표시돼요.
9. **다른 하위 계정에 설치.** 다른 하위 계정의 팀 멤버가 *마켓플레이스*를 열고 **샘플 데이터 실시간 미리보기**를 본 뒤, 권한을 읽고 설치해요.
10. **핵심 기능 (관리자).** 플러그인에서 *핵심 기능으로 제안*을 눌러요. AI가 사양을 작성하고 GitHub 이슈를 만들어요(`@codex` 또는 `@claude`).
    GitHub 토큰이 없으면 무엇을 해야 하는지 대화상자에 정확히 나오고, 사양은 저장된 상태로 남아요. 진행 상태(이슈 → PR → 병합됨)는
    *작업실 → 핵심 기능*에 있어요. 어떤 것도 자동으로 배포되지 않아요. CI, 사람의 리뷰, 기능 플래그를 먼저 거쳐요.
11. **긴급 정지와 되돌리기 (관리자, 선택 사항).** *정책 → 긴급 정지*에서 낮은 기준(예: 응답 시간 300 ms)을 설정하고 플러그인을 여러 번 호출해
    보세요. 플러그인이 꺼지고, 관리자와 작성자가 **되돌리기**가 있는 앱 내 알림, 푸시, 이메일을 받아요. 클릭 한 번이면 이전 버전이 다시 실행돼요.

<a id="im-agent-chat-testen"></a>
### 에이전트 채팅에서 테스트하기

1. *설정 → AI 제공업체*: 에이전트용 연결을 설정해요(라우팅 **AI 에이전트**). 에이전트에는 도구 사용을 지원하는 모델이 필요해요. 작업실 자체는
   “작업실” 라우팅을 사용해요.
2. 채팅(Ctrl/⌘ + J)에서 기능을 요청해요: “어떤 거래가 오래 멈춰 있는지 보여 주는 신호등이 있으면 좋겠어요.” 에이전트가 계획을 세우고
   **계획을 카드로** 보여 줘요. *지금 만들기*는 *직접* 눌러요. 에이전트가 스스로 확인하는 일은 없어요.
3. 카드에 단계가 **실시간**으로 표시되고, 이어서 샌드박스 **미리보기**가 *열기*, *변경 요청*, *이전 버전*, *버리기*와 함께 나와요.
4. “카드 테두리를 더 진하게 해 줘”: 에이전트가 짧게 되묻고 **버전 2**를 만든 뒤 변경 사항을 요약해요. 카드에 차이점이 표시돼요.
5. 관리자라면: “승인할 게 있어?”라고 물으면 에이전트가 대기 중인 요청을 보여 줘요. “요청을 승인해 줘”, “플러그인을 검토해 줘”, “게시해 줘”,
   “되돌려 줘”도 할 수 있어요. 모든 액션은 실행 전에 물어봐요.

<a id="wenn-etwas-nicht-klappt"></a>
### 잘 안될 때

| 메시지 | 의미 / 해결 방법 |
| --- | --- |
| “작업실에서는 관리자만 제작할 수 있어요 …” | 테스터에게 권한이 없어요: 정책 → *추가로 허용할 사용자* |
| “AI 어시스턴트가 꺼져 있어요.” | 설정 → AI 어시스턴트 켜기 (테스터의 하위 계정에서) |
| “… API 키가 등록되지 않았어요” | 연결이 없거나 꺼져 있어요: AI 제공업체를 확인하고 *텍스트* 라우팅을 설정해 주세요 |
| “작업실의 월 예산은 소진됨 …” | 정책 → 예산을 늘려 주세요 (하위 계정별로 가능) |
| “AI가 …회 시도했지만 사용할 수 있는 계획/플러그인을 만들지 못했어요” | 모델이 구조화된 (JSON) 응답을 할 수 없어요. 더 좋은 모델을 선택하거나, 요청을 더 자세히 설명하거나, AI 수정 횟수를 늘려 주세요 |
| “플러그인이 자동 검사를 통과하지 못했어요” | 검사 항목(금지된 접근, 자체 테스트)이 로그에 나열돼 있어요. 다시 시도하거나 *변경 요청*을 하면 대부분 해결돼요 |
| “이 서버에서는 스크립트 샌드박스를 사용할 수 없어요” | 선언형 플러그인만 실행돼요 ([서버 로직이 두 종류인 이유](#why-two-kinds-of-server-logic) 참고) |
| “아직 GitHub 토큰이 등록되지 않았어요” | 설정 → AI 도구 → Codex용 GitHub. 저장소는 정책에서 설정해요 |
| “작업실에는 최상위 모델이 필요해요 (예: GPT-6 Sol, Astra, Claude Opus 5.5 또는 Fable 5.5) …” | 설정 → AI 제공업체 → **작업실**에서 최상위 모델을 선택하거나, *정책 → 최소 모델*에서 사용자 지정 패턴을 추가해 주세요. 초기 설정(1단계)은 없어도 돼요 |
| “…이(가) 사고 단계 “xhigh”를 받아들이지 않아요” | 제공업체의 모델이 매개변수를 거부해요: 다른 모델을 선택하거나, 일상적인 호출에 한해 사고 단계를 낮춰 주세요 (작업실은 “높음” 아래로 내려가지 않아요) |
| “…은(는) Pro 기능이에요” | 마켓플레이스 게시, 서명된 플러그인, 세컨드 오피니언, 비율 롤아웃에는 Pro 라이선스가 필요해요. 제작과 사용에는 필요 없어요 |
| “미검증: 이 패키지는 서명되지 않았어요 …” | 유효한 서명이 없는 패키지예요: 명시적으로 체크한 뒤에만 설치하고, 출처를 확인해 주세요 |
| “세컨드 오피니언은 … 다른 모델이어야 해요 …” | *작업실: 세컨드 오피니언*에서 제작하고 처음 검토한 모델과 다른 최상위 모델을 선택해 주세요 |

테스트하면서 생긴 것은 모두 되돌릴 수 있어요. 초기 설정은 요청의 *모두 실행 취소*로, 플러그인은 *설치 해제*(원하면 정리 포함)나 *삭제*로
되돌려요.
