[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · **한국어** · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# 메일함 동기화: Gmail과 Outlook / Microsoft 365

HyperLevel은 Google(Gmail API)과 Microsoft(Graph)의 **공식 API로 메일함을 직접** 사용할 수 있어요.
IMAP도, SMTP 비밀번호도 필요 없어요. (기존 [IMAP 동기화](self-hosting.md#connect-an-e-mail-mailbox-gmail)는 다른
제공업체용으로 계속 쓸 수 있어요.)

- **받은편지함, 보낸편지함, 초안**이 대화와 메시지가 돼요. 연락처는 이메일 주소로 매칭되고, 스레드, 첨부파일,
  라벨/폴더, 읽음, 별표, 보관 상태도 함께 가져와요.
- **양방향:** HyperLevel에서 보관, 라벨 지정, 읽음/읽지 않음 표시, 별표를 하면 Gmail/Outlook에도 반영되고, 반대로도 반영돼요.
  초안도 마찬가지예요. 어느 쪽에서든 만들고, 편집하고, 전송하고, 삭제할 수 있어요.
- **HyperLevel에서 내 메일함으로 답장**하면 같은 스레드에 이어져요 (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`). 서명, 첨부파일, 초안, **예약 전송**도 지원해요.
- 가능한 곳에서는 **푸시**를 쓰고 (Gmail → Cloud Pub/Sub, Graph 변경 알림), 그렇지 않으면 3분마다 확인해요.
- **워크플로 이메일**은 원하면 연결된 메일함으로 보낼 수 있어요 (제공업체 *연결된 메일함*).
- HyperLevel Agent, Claude, Codex용 **MCP 도구** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send`.

목차: [설정](#setup-for-the-agency-once) · [연결](#connecting-a-mailbox) · [동기화 방식](#how-the-sync-works) ·
[전송](#sending-and-drafts) · [푸시](#push-notifications) · [정책과 심사](#google-restricted-scopes-and-what-to-do-about-them) ·
[Microsoft 동의](#microsoft-permissions-and-admin-consent) · [보안](#security-and-privacy) · [API와 MCP](#api-and-mcp) ·
[문제 해결](#troubleshooting) · [개발자용](#for-developers)

<a id="setup-for-the-agency-once"></a>
## 에이전시 설정 (한 번만)

메일함 연결은 에이전시의 Google 및 Microsoft OAuth 앱을 그대로 써요 (**에이전시 → 연동 → 초기 설정 →
Google 및 Microsoft (OAuth)**, 또는 `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`).
캘린더 동기화가 이미 되고 있다면 **리디렉션 URI도 이미 등록되어 있어요**. 메일도 같은 URI를 써요. 추가할 내용은 다음과 같아요.

<a id="redirect-uris-to-register"></a>
### 등록할 리디렉션 URI

| 위치 | URI |
| --- | --- |
| Google Cloud Console → Credentials → OAuth 클라이언트 (유형 *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → 플랫폼 *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

라이브 에이전시 도메인(화이트 라벨)이 있으면 같은 카드에 두 번째 URI로 그 주소가 표시돼요. 둘 다 등록해 주세요.
로그인한 주소로 흐름이 돌아와요. 브라우저가 호출하는 주소는 이 밖에 없어요.

**푸시**(선택 사항, 아래 참고)에만 서버 간 주소가 따로 있어요. 이 주소들은 리디렉션 URI가 *아니에요*.

| 용도 | URL |
| --- | --- |
| Gmail Pub/Sub 푸시 엔드포인트 | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (설정 카드에는 비밀 키가 붙은 주소가 표시돼요) |
| Graph 변경 알림 | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` 와 `…/graph/lifecycle` (메일함마다 자동으로 만들어져요) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: API 활성화와 범위 추가

1. OAuth 앱이 있는 Google Cloud 프로젝트에서 **APIs & Services → Library → Gmail API → Enable**을 선택해요.
   (푸시를 쓰려면 *Cloud Pub/Sub API*도 활성화해요.)
2. **OAuth consent screen → Data access (scopes)**에서 다음을 추가해요.
   - `…/auth/gmail.modify` (읽기, 라벨, 보관, 초안, 전송. 영구 삭제를 제외한 모든 기능),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (*읽기 전용* 권한 수준에서만 필요해요),
   - 그리고 `openid`와 `email` (캘린더/SSO용으로 이미 있어요).
3. 앱을 어떻게 게시할지 정해요. 중요한 부분이에요. [아래](#google-restricted-scopes-and-what-to-do-about-them)를 참고해 주세요.

누군가 연결할 때 HyperLevel은 선택한 **권한 수준**에 해당하는 범위만 정확히 요청해요.

| 권한 수준 | Gmail 범위 | Microsoft Graph 범위 (위임) |
| --- | --- | --- |
| **전체**: 읽기, 전송, 관리 | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **읽기 전용**: 동기화만 하고 변경이나 전송은 하지 않음 | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **전송 전용**: 동기화 없음 (워크플로 이메일용) | `gmail.send` | `Mail.Send`, `offline_access` |
| 공유 메일함 (Microsoft) | – | `.Shared` 변형: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (또는 `Mail.Read.Shared`) |

Google은 동의 화면에서 개별 권한의 선택을 해제할 수 있게 해요. 필요한 권한이 빠지면 HyperLevel은 동의를 취소하고
모든 권한으로 다시 연결하도록 안내해요.

<a id="microsoft-app-registration"></a>
### Microsoft: 앱 등록

캘린더에 쓰는 것과 같은 Entra 앱 등록에서 **API permissions → Microsoft Graph → Delegated permissions**로 가서
`Mail.ReadWrite`, `Mail.Send`를 추가해요 (공유 메일함이면 `Mail.ReadWrite.Shared`, `Mail.Send.Shared`,
읽기 전용이면 `Mail.Read`도 추가해요). `offline_access`, `openid`, `email`은 이미 있어요.
[Microsoft 권한과 관리자 동의](#microsoft-permissions-and-admin-consent)도 참고해 주세요.

<a id="connecting-a-mailbox"></a>
## 메일함 연결

**설정 → 이메일 및 SMS → 메일함 연결 (Gmail / Outlook).** 다음을 선택해요.

- **제공업체** (Gmail / Google Workspace, Outlook / Microsoft 365. Outlook은 내 계정으로 열 수 있는 **공유 메일함**의
  주소를 선택적으로 입력해요),
- **사용 대상:** *이 하위 계정* (그 하위 계정의 팀 전체가 사용해요. 설정 영역에 대한 권한이 필요해요) 또는
  *나만* (나만 쓸 수 있는 **개인** 메일함),
- **권한 수준** (전체, 읽기 전용, 전송 전용).

Google/Microsoft로 이동해서 동의한 뒤 돌아오면, 첫 가져오기가 백그라운드에서 시작돼요 ("가져오는 중").
하위 계정 하나에 메일함 여러 개를 연결해도 되고, 개인 메일함도 여러 개 연결할 수 있어요. 같은 계정을 다시 연결하면
메일함과 모든 설정이 유지돼요 (토큰만 교체돼요).

| | 하위 계정 메일함 | 개인 메일함 |
| --- | --- | --- |
| 메일이 저장되는 곳 | 항상 그 하위 계정 | **규칙**이 가리키는 하위 계정 (먼저 일치한 규칙이 적용돼요. 기본 하위 계정은 선택 사항이고, 나머지는 **가져오지 않아요**) |
| 사용할 수 있는 사람 | 하위 계정에서 *대화* 권한이 있는 모든 멤버 (읽기, 답장, 보관, 라벨). 관리는 *설정* 권한 필요 | 소유자만, 브라우저나 앱에서만. **API 키, 에이전시 키, MCP로는 사용할 수 없어요** |
| 규칙이 가리킬 수 있는 곳 | – | 소유자가 사용할 수 있는 하위 계정만 (저장할 때와 동기화할 때마다 확인해요) |

개인 메일함은 규칙이나 기본 하위 계정을 추가하기 전에는 **아무것도** 가져오지 않아요. 그래서 개인 메일이 실수로
CRM에 들어가는 일은 없어요. 개인 메일함으로 들어온 메일은 저장된 하위 계정에서 볼 수 있지만 (그 하위 계정의 CRM
데이터이므로), 제공업체 쪽에서 바꿀 수 있는 사람은 소유자뿐이에요.

<a id="settings-per-mailbox"></a>
### 메일함별 설정

메일함 카드의 *설정*에서 이름, 서명, **동기화 기간** (30일에서 1년까지, 기본 90일), **폴더 /
라벨 선택**, 발신자 필터 (모든 발신자 또는 이미 있는 연락처만), Gmail의 프로모션과 소셜 카테고리 건너뛰기,
새로 받은 메일이 워크플로를 시작할 수 있는지, **열람 및 클릭 추적** (기본값은 꺼짐. 아래 참고),
라우팅 규칙, 푸시 상태, *전체 다시 가져오기*를 설정해요.
폴더를 바꾸거나 기간을 늘리면 다시 가져와요 (이미 있는 메일은 인식되어 중복되지 않아요).

- Gmail: 시스템 라벨 *받은편지함, 보낸편지함, 초안*, 직접 만든 라벨, *전체 메일* (스팸과 휴지통을 제외한 모든 메일).
  기본값은 받은편지함, 보낸편지함, 초안이에요.
- Outlook: 기본 폴더 (받은 편지함, 보낸 항목, 임시 보관함, 보관함)와 받은 편지함 바로 아래의 폴더. 기본값은
  받은 편지함, 보낸 항목, 임시 보관함, 보관함이에요. 카테고리가 라벨이에요.

스팸 / 정크 메일과 휴지통 / 삭제된 항목은 가져오지 않아요.

<a id="how-the-sync-works"></a>
## 동기화 방식

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| 첫 가져오기 | 선택한 라벨마다 기간 안에서 `users.messages.list`. 그 사이에 도착한 메일을 놓치지 않도록 `historyId`는 목록을 조회하기 **전에** 가져와요 | 선택한 폴더마다 `messages/delta` 쿼리 한 번, `receivedDateTime`으로 필터링 |
| 이후 | 저장된 `historyId`부터 `users.history.list` (메시지 추가/삭제, 라벨 추가/제거) | 폴더별로 저장된 `deltaLink` |
| 커서가 너무 오래됨 | HTTP 404 → 기간을 다시 읽어요 | HTTP 410 → 그 폴더를 다시 읽어요 |
| ID | 메시지 ID | 불변 ID (`Prefer: IdType="ImmutableId"`). 메시지를 옮겨도 ID가 유지돼요 |
| 본문 | `format=full`, 문자 인코딩 인식, 일반 텍스트 우선 | `Prefer: outlook.body-content-type="text"` |

- 처음 가져오는 양이 많으면 여러 번으로 나누어 처리해요 (한 번에 약 150개). 멈춘 곳에서 이어서 진행해요.
- **매핑:** 연락처 하나당 대화 하나 (HyperLevel 어디서나 같아요). 원격 메시지 하나가 그 대화의 메시지 하나가 돼요.
  `mailbox_messages` 행에 스레드 ID, 폴더, 라벨, 읽음/별표 플래그, 첨부파일, RFC `Message-ID`가 저장돼요.
- **같은 메일이 두 번 들어오는 경우** (두 번째 메일함에 있는 사본, HyperLevel에서 보낸 메일, *보낸편지함*에서 다시 들어온 워크플로
  이메일)는 `Message-ID` / 제공업체 ID로 인식해서 연결하고, 중복해서 만들지 않아요.
- **플래그, 양방향.** HyperLevel에서 바꾼 읽음, 별표, 보관, 라벨은 HyperLevel의 사본에 바로 반영되고 제공업체로 보낼
  대기열에 들어가요 (재시도와 백오프가 있는 아웃박스예요. 대기 중인 변경은 제공업체의 더 오래된 상태로 덮어쓰지 않아요).
  제공업체에서 바뀐 내용은 다음 동기화/푸시 때 들어와요. 대화를 열면 제공업체에서도 그 메일이 읽음으로 표시돼요.
  보관 = Gmail은 `INBOX` 제거, Outlook은 *보관함* 폴더로 이동. 별표 = Gmail은 `STARRED`, Outlook은 플래그예요.
- **제공업체에서 삭제하거나 휴지통으로 보낸 경우:** 메시지는 **대화에 그대로 남고** (기록이 중요해요) 표시만 돼요.
  **전송하지 않은 초안**은 여기서도 사라져요.
- **워크플로:** 첫 가져오기 이후 새로 받은 메일은 `message.inbound`를 발생시켜요 (웹훅 메일과 같아요). 가져오기 자체와
  48시간보다 오래된 메일은 발생시키지 않아요.
- **헬프데스크:** *이메일 → 티켓*에서 *가져온 메일 포함*을 켜면 그 메일도 티켓이 돼요 (켠 시점부터 적용되고, 한꺼번에 몰리지 않아요).
- 의도적으로 유지하는 제한: 메일 하나당 텍스트 100 000자, 전송하는 메일 하나당 첨부파일 8 MB, 수신자 50명.

오류: 네트워크와 제공업체 문제는 백오프로 재시도해요 (3분에서 시작해 두 배씩 늘리고 최대 1시간까지. `Retry-After`를 따라요).
동의가 취소되었거나 만료되면 메일함이 멈추고 **다시 연결**이 표시돼요. 다시 연결할 때까지 백그라운드 작업은 그 메일함을 건드리지 않아요.

<a id="sending-and-drafts"></a>
## 전송과 초안

대화에서 **메일함으로 답장** (메일함 선택, 받는 사람/참조/숨은 참조, 제목, 본문, 첨부파일, 서명, *나중에 보내기*,
*초안으로 저장*)을 선택해요. 답장은 다음과 같이 처리돼요.

- 스레드에 이어져요. Gmail에는 답장한 메일의 `threadId`, `In-Reply-To`, `References`가 전달되고 (제목에 `Re:`도 붙어요),
  Outlook은 그 메시지에 `createReply`를 써요 (그래서 Outlook의 대화가 유지돼요).
- 연락처의 대화에는 메일함 이름으로 보낸 것으로 기록되고, 나중에 *보낸편지함*에 나타나는 사본도 인식돼요.
- 메일함의 **서명**이 붙어요 (메일마다 켜고 끌 수 있어요).

그 밖에도 다음을 사용할 수 있어요. 아무 메일함에서나 새 메일 보내기 (`POST /api/mail/send`), **예약 전송** (최대 90일 후까지.
백그라운드 작업이 전송해요. Gmail/Outlook이 거부하면 (바쁨, 속도 제한) 최대 세 번 다시 시도한 뒤 오류로 표시해요. 하지만 전송에
대한 응답이 전혀 없었다면 (시간 초과, 대기 중 연결 끊김) 메일이 이미 나갔을 수 있으므로 다시 시도하지 않아요. 실패로 표시하고
*보낸편지함*을 확인하라는 안내를 남겨요. 서버가 전송 중에 중단되거나 재시작된 메일도 마찬가지로 *전송 중* 상태가 30분 지나면
그 안내와 함께 실패로 표시하고, 자동으로 다시 전송하지 않아요), 그리고 **메일함에 보관되는 초안**이에요. 만들기, 변경, 전송,
삭제를 HyperLevel에서 하면 Gmail/Outlook에도 나타나고, 거기서 작성한 초안도 여기에 나타나요 (Gmail에서 편집하면 초안에 새 메시지
ID가 부여되는데, 매핑이 그에 맞춰 따라가요).

**열람 및 클릭 추적 (선택).** 메일함에서 *열람 및 클릭 추적*을 켜면, 그 메일함을 통해 HyperLevel에서 보낸 메일
(새 메일, 답장, 예약 전송)에 캠페인 메일과 같은 픽셀과 추적 링크가 들어가요. 답장 작성 화면에는 메일 한 통만 추적 없이
보내는 스위치가 있어요. 1:1 메일을 추적하려면 수신자의 동의가 필요할 수 있어서 기본값은 꺼짐이에요. 사람이 연 경우만
집계하고, Apple Mail, 이미지 프록시, 링크 스캐너는 인식해서 "+N건 자동 접속"으로 표시해요. 추적하지 않는 것: 초안, 텍스트
부분, HyperLevel 밖에서 보낸 메일. 자세한 내용과 개인정보 보호: [docs/email-tracking.md](email-tracking.md).

첨부파일: 메일 하나당 최대 10개, 합계 8 MB. 3 MB가 넘는 Outlook 파일은 업로드 세션으로 처리해요. 받은 첨부파일의
다운로드는 필요할 때 제공업체에서 스트리밍하고, 항상 일반 다운로드로만 제공해요 (`octet-stream`,
`Content-Disposition: attachment`, 샌드박스 적용).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### 메일함을 통한 하위 계정의 이메일

*설정 → 이메일 및 SMS → 제공업체 → 연결된 메일함*에서 하위 계정의 메일함 중 하나를 선택해요. 그러면 워크플로,
캠페인, 받은편지함에서 보내는 일반 메시지가 그 메일함을 거쳐요 (그래서 메일함의 *보낸편지함* 폴더에 나타나요). 수신거부 푸터와
추적은 그대로예요. Gmail과 Microsoft에는 각자의 전송 한도가 있어요 (Gmail은 무료 계정 하루 수신자 약 500명, Workspace는 2 000명.
Exchange Online은 하루 수신자 10 000명, 분당 30명). 메일함은 대량 발송용이 아니에요.
많은 사람에게 캠페인을 보낼 때는 이메일 API 제공업체를 써 주세요.

<a id="push-notifications"></a>
## 푸시 알림

푸시가 없으면 메일함을 3분마다 확인해요 (푸시를 켠 경우 안전장치로 15분마다 확인해요). 푸시를 쓰면 메일이 몇 초 안에 나타나요.

### Gmail → Cloud Pub/Sub

1. Google Cloud 프로젝트에서 **Pub/Sub 토픽**을 만들어요 (예: `projects/my-project/topics/gmail-push`). 그리고 Google 계정
   **`gmail-api-push@system.gserviceaccount.com`**에 그 토픽의 *Pub/Sub Publisher* 역할을 부여해요.
2. 그 토픽에 **푸시 구독**을 만들고, 엔드포인트에는 *에이전시 → 연동 → 초기 설정 → 메일함 동기화: 푸시*에 표시된 주소
   (`https://…/hooks/mailbox/gmail?key=…`)를 입력해요.
3. 권장: 구독에 서비스 계정으로 **인증**을 켜고 (Pub/Sub의 서비스 에이전트에 그 서비스 계정의
   *Service Account Token Creator* 역할을 부여해요) 대상(audience)을 지정해요 (기본값: 키를 뺀 엔드포인트 URL).
   카드에 **서비스 계정**을 입력해요 (대상을 직접 지정했다면 그것도 입력해요). 그러면 HyperLevel은 호출할 때마다 Google이
   서명한 OpenID 토큰을 확인해요. 서명 (Google이 공개한 키), 발급자, 만료, **대상**, 인증된 이메일 = 고정된
   **서비스 계정**을 검사해요. 서비스 계정이 없으면 URL의 공유 비밀 키만 확인해요 (상수 시간 비교.
   *키 갱신*으로 교체해요).
4. 카드에 **토픽**을 입력하고 저장해요. 그러면 모든 Gmail 메일함에서 `users.watch`가 시작돼요 (*설정 →
   푸시 새로 설정*으로도 가능해요). HyperLevel은 7일이 지나기 전에 갱신해요.

푸시는 힌트일 뿐이에요 ("무언가 바뀌었다"는 알림과 history ID). 실제 동기화는 API로 읽어요. 알 수 없는 주소,
중복 전달, 읽을 수 없는 본문은 수신 확인만 하고 무시해요.

<a id="microsoft-graph-change-notifications"></a>
### Microsoft Graph 변경 알림

**공개 https 주소**(`PGHL_BASE_URL`)가 필요해요. HyperLevel은 메일함마다 `me/messages` (공유 메일함이면
`users/<shared>/messages`)에 임의의 **`clientState`** (암호화 저장)로 구독 하나를 만들고, Microsoft의 **검증 핸드셰이크**에
응답하며 (`validationToken`을 일반 텍스트로 그대로 돌려줘요), `clientState`가 일치하는 알림만 받아요 (아니면 `401`).
구독은 3일 미만 유지돼요. 백그라운드에서 갱신하고, **lifecycle** 엔드포인트가 `reauthorizationRequired` (갱신),
`subscriptionRemoved` (다시 구독), `missed` (지금 읽기)를 처리해요. 구독을 만들 수 없으면 (공개 주소 없음, 방화벽)
메일함을 주기적으로 확인하고, 카드에 그 이유가 표시돼요.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Google 제한된 범위와 대처 방법

Google은 Gmail 범위를 분류해요. **`gmail.modify`와 `gmail.readonly`는 "restricted"(제한)**, `gmail.send`는 "sensitive"(민감)예요.
제한된 범위의 데이터를 서버에 저장하는 **공개 프로덕션 앱**(HyperLevel이 그런 경우예요)은 Google에서
**OAuth 앱 인증과 매년 보안 평가(CASA, 승인된 평가 기관이 수행)**를 요구해요. 실제로 노력과 비용이 들고
규칙도 바뀌므로, 계획을 세우기 전에 Google의 최신 요건을 확인해 주세요.

선택지는 다음과 같아요.

| 선택지 | 적합한 경우 | 심사 | 단점 |
| --- | --- | --- | --- |
| **"Testing" 상태의 자체 에이전시 앱 + 테스트 사용자** | 나와 팀/고객 (직접 등록하는 테스트 사용자 최대 100명) | 없음 | 테스트 모드에서는 **리프레시 토큰이 7일 후 만료돼요**. 매주 다시 연결해야 해요 (카드에 *다시 연결*이 표시돼요) |
| **내부 앱 (Google Workspace)** | 모두 하나의 Workspace 조직에 속한 경우. 동의 화면의 사용자 유형을 *Internal*로 설정해요 | 없음 | 그 조직의 계정만 가능. 토큰은 만료되지 않아요 |
| **프로덕션, 인증 완료** | 외부 고객이 많이 Gmail을 연결하는 경우 | 인증 **및** CASA | 비용, 시간, 매년 재평가 |
| **전송 전용** (`gmail.send`, 권한 수준 *전송 전용*) | Gmail로 보내기만 하면 되는 경우 (워크플로 이메일) | 민감 범위 인증, CASA 없음 | 동기화 없음, 읽기 없음 |
| **앱 비밀번호를 쓰는 IMAP** (기존 [IMAP 동기화](self-hosting.md#connect-an-e-mail-mailbox-gmail)) | 소규모 환경, OAuth 앱이 필요 없는 경우 | 없음 | 푸시 없음, 라벨/플래그 양방향 반영 없음, 스레드 답장 없음 |

직접 호스팅하는 에이전시라면 보통 *Testing* (매주 다시 연결) 또는 *Internal*을 선택해요. 인증받지 않은 프로덕션 앱은
경고 화면과 함께 사용자 100명으로 제한돼요. 동의 화면에는 앱 이름, 지원 이메일, 승인된 도메인이 필요해요.
이 중 어느 것도 HyperLevel의 제한이 아니에요. Gmail 데이터에 대한 Google의 정책이에요.

<a id="microsoft-permissions-and-admin-consent"></a>
## Microsoft 권한과 관리자 동의

Microsoft Graph **위임 메일 권한은 Microsoft의 별도 심사가 필요 없어요**. `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read`와 `.Shared` 변형은 등록된 앱이면 누구나 요청할 수 있어요. 그래도 다음 두 가지가 걸림돌이 될 수 있어요.

- **테넌트 동의 설정.** 많은 조직이 위험이 낮은 권한의 짧은 목록에만 (또는 *인증된 게시자*의 앱에만) 사용자가 동의하도록
  허용해요. 그런 경우 **테넌트 관리자가 한 번 동의를 부여해야 해요**. Entra 관리 센터 →
  Enterprise applications → 해당 앱 → Permissions → *Grant admin consent*를 선택하거나, 관리자에게
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`를 보내 주세요. 그러면 그 테넌트의 모든
  사용자가 연결 흐름을 쓸 수 있어요.
- **공유 메일함**에는 `.Shared` 범위가 필요하고, *또한* 로그인한 사람이 Exchange 관리 센터에서 그 메일함에 대해 **전체 액세스**
  (읽기/관리) 또는 **다른 사용자로 보내기 / 대신 보내기** (전송) 권한을 갖고 있어야 해요. HyperLevel은 연결할 때 접근 권한을 확인해요.

테넌트 설정: `common`은 회사 계정과 개인 계정을 모두 허용하고, `organizations`는 회사 계정만 허용해요. 테넌트 ID를 직접 입력할 수도 있어요.
앱의 클라이언트 시크릿은 만료돼요 (최대 24개월). 그 전에 새로 만들어 주세요.

<a id="security-and-privacy"></a>
## 보안과 개인정보

- 토큰(액세스 및 리프레시)은 저장되는 다른 모든 자격 증명과 마찬가지로 AES-256-GCM으로 암호화되고 서버 밖으로 나가지 않아요.
  API 응답에도 들어 있지 않아요 (새 라우트도 비밀 유출 테스트에 포함돼요).
- OAuth 흐름은 PKCE(S256)와 서명된 `state`를 사용해요. `state`는 10분 후 만료되고, 브라우저 세션에 묶여 있으며,
  한 번만 쓸 수 있어요. 연결하려면 브라우저 로그인이 필요해요. 키와 MCP로는 메일함을 연결하거나 연결 해제할 수 없어요.
- 하위 계정 격리: 모든 라우트가 하위 계정으로 필터링해요. 한 하위 계정의 메일함은 다른 하위 계정에서 보이지 않아요
  (테넌트 격리 테스트에도 포함돼요). 영역: 관리 = *설정*, 받은편지함 작업 = *대화*.
- 개인 메일함은 소유자가 세션이나 앱에서만 사용할 수 있어요.
- Pub/Sub 토큰과 Graph `clientState` 검사는 위에 설명했어요. 웹훅은 아무 정보도 노출하지 않고, 사용할 수 없는 본문은
  수신 확인만 해요.
- 모든 쓰기 작업은 감사 로그에 남아요 (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **연결 해제**하면 Google에서 동의가 철회되고 (Microsoft는 토큰 하나만 철회하는 방법이 없으므로
  *myaccount.microsoft.com → Privacy → Apps*에서도 앱을 제거해 주세요), 푸시가 중단되고, 토큰과 동기화 매핑이 삭제돼요.
  이미 대화에 있는 메일은 **그대로 남아요** (제거하려면 연락처를 삭제하거나 GDPR 삭제를 사용해요).
- GDPR: 연락처를 삭제하면 그 메일의 매핑 행도 함께 삭제돼요. 메일함 안의 메일 자체는 메일함 소유자의 것이에요.
- 에이전트 안전: HyperLevel Agent는 메일을 신뢰할 수 없는 콘텐츠로 취급해요. `ghl_mail_send`는 *민감* 도구예요 (관리자가
  끄지 않는 한 보내기 전에 확인을 요청해요). `ghl_mail_draft`는 초안만 만들어요.

<a id="api-and-mcp"></a>
## API와 MCP

라우트 (하위 계정 범위, `x-location-id`. *영역*에 따라 호출할 수 있는 사람이 정해져요):

| 영역 | 라우트 |
| --- | --- |
| 설정 | `GET /api/mailboxes` (메일함, 제공업체, 푸시 준비 상태), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| 에이전시 | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| 대화 | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| 공개 | `GET /oauth/<google\|microsoft>/callback` (캘린더 및 Business Profile과 공유), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` 와 `/hooks/mailbox/graph/lifecycle` |
| 받은편지함 훅 | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>`는 메일함으로 필터링해요. 행에 `mail: {folder, labels, label_names, mailboxes}`가 포함돼요. `GET /api/conversations/:id/messages`는 각 메시지에 `mail` (폴더, 라벨, 플래그, 다운로드 URL이 있는 첨부파일)을 추가해요 |
| 모바일 앱 | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

전송 본문: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

MCP 도구 (모든 도구는 이 라우트들로 연결되는 중계이므로 권한과 감사 로그가 그대로 적용돼요):

- `ghl_mailbox_list` – 하위 계정의 메일함 (개인 메일함은 제외), 상태, 가능한 작업.
- `ghl_mail_search` – 동기화된 메일 검색 (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`). `remote=true`이면 Gmail/Outlook에서 검색해요.
- `ghl_mail_draft` – 메일함에 초안을 만들어요 (`draft_id`가 있으면 변경해요). 전송은 하지 않아요.
- `ghl_mail_send` – 전송, 스레드에 답장 (`reply_to_message_id`), 초안 전송 (`draft_id`), 예약 (`send_at`).

<a id="troubleshooting"></a>
## 문제 해결

| 증상 | 원인 / 해결 |
| --- | --- |
| "에이전시에 등록된 Google 앱이 아직 없어요" | *에이전시 → 연동*에서 OAuth 앱을 입력해요 |
| Google: *Access blocked* / "app not verified" | 그 계정이 앱의 **테스트 사용자**가 아니거나 (Testing), 앱이 *Internal*인데 계정이 그 조직에 속하지 않아요 |
| Google: 매주 다시 연결해야 해요 | 앱이 *Testing* 상태예요. 리프레시 토큰이 7일 후 만료돼요. *Internal*을 쓰거나, 게시해서 인증받아 주세요 |
| Google: `Gmail API has not been used in project … or it is disabled` | Cloud 프로젝트에서 **Gmail API**를 활성화해요 |
| Microsoft: "Need admin approval" | 테넌트 관리자가 동의해야 해요. 위를 참고해 주세요 |
| Outlook 공유 메일함: "공유 메일함에 접근할 수 없어요" | 그 계정에 전체 액세스 / 다른 사용자로 보내기 권한이 필요해요 |
| 메일함에 **다시 연결**이 표시돼요 | 동의가 철회되었거나 만료됐어요 (비밀번호 변경, 관리자, 7일 테스트 제한). 카드에서 *다시 연결*을 선택해요 |
| 메일이 몇 초 안에 도착하지 않아요 | 푸시가 설정되지 않아 3분마다 확인하는 중이에요. 푸시 카드를 참고해 주세요 |
| 개인 메일함에서 아무것도 가져오지 않아요 | 라우팅 규칙이나 기본 하위 계정을 추가해요 |
| "보관할 메일이 없어요" | 변경 권한이 없는 메일함의 메일이에요 (다른 사람의 개인 메일함, 읽기 전용 권한) |
| 메일이 없어요 | 동기화 기간 밖에 있거나, 선택하지 않은 폴더/라벨에 있거나, 스팸/휴지통에 있거나, Gmail의 프로모션/소셜에 있어요 (설정에서 끌 수 있어요) |

<a id="for-developers"></a>
## 개발자용

- 파일: `server/modules/mailboxes.ts` (테이블, OAuth 연결, 설정, 동기화 작업, 받은편지함 훅, 카탈로그 항목),
  `mailbox-mail.ts` (`/api/mail/*`, 워크플로 전송, MCP 도구, 모바일), `mailbox-push.ts` (푸시 엔드포인트, 등록,
  갱신). `server/services/mailbox-sync.ts` (엔진, 아웃박스), `mailbox-gmail.ts`와 `mailbox-graph.ts` (하나의 `MailApi`
  뒤에 있는 클라이언트), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (토큰 검사),
  `mailbox-kit.ts` (타입, 범위, MIME). UI는 `web/src/pages/Mailboxes.tsx`.
- OAuth: `oauth_connections`의 `mail` 용도. `modules/oauth-connect.ts`가 공유 콜백을
  `app.services.oauthPurposes.mail`에 넘겨요. 토큰은 `app.services.oauth.token(connectionId)`에서 가져와요.
- `modules/conversations.ts`에 추가된 받은편지함 훅: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  `mailbox` 제공업체는 `app.services.emailTransports`를 통해 `deliverEmail`에 연결돼요.
- 테스트는 `app.services.oauthFetch`를 통해 가짜 Gmail/Graph/OAuth 엔드포인트(`tests/mailbox-fakes.ts`)를 사용해요:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. 실제
  서비스와는 통신하지 않아요.
