[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · **한국어** · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# 연동: Zapier, Make, n8n, REST 훅, 수신 웹훅, HubSpot 데이터 이전, Lexware Office/sevDesk

HubSpot 사용자가 “앱 및 연동”에서 알고 있는 기능을 모두 제공해요. 마켓플레이스 없이 직접 호스팅해요. 실시간 상태가 담긴 개요는 다음과 같아요.

- **에이전시 → 연동 → 카탈로그**: 기본 제공 연동 전체(Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, Google 프로필, Todoist, Postiz, OpenShorts(동영상 스튜디오), Norman, Supabase, Anthropic, 광고 계정, SMTP/IMAP, MCP)와 Zapier, Make, n8n, REST 훅, 수신 웹훅, HubSpot/GHL에서의 데이터 이전이 있어요. 검색, 카테고리, 상태(설정됨 / 미완료 / 미설정 / 바로 사용 가능), 안내를 함께 볼 수 있어요. 하위 계정별 연동에는 “하위 계정 y개 중 x개 설정됨”이 표시돼요. 이전의 설정 카드는 **초기 설정**에 있어요. 모듈은 `app.services.catalogExtra`를 통해 상태 점검을 포함한 자체 항목을 추가해요(예: 동영상 스튜디오).
- **하위 계정 → 앱**: 현재 하위 계정용 같은 카탈로그예요. 고객 로그인에는 에이전시 설정이 “에이전시에서 설정해요”으로만 표시돼요. 기본 제공 연동 아래에는 **Composio**의 해당 앱(관리형 로그인을 지원하는 250개 이상의 앱)이 나타나요. 그 밖에 *Composio 앱*, *앱 이벤트*, *AI 및 MCP*, *직접 연결*(Slack/Discord, Notion, Google Sheets) 탭이 있어요. [docs/connectors.md](connectors.md)를 참고해 주세요.

상태는 기존 상태 엔드포인트(`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …)에서 가져와요. 외부 API는 호출하지 않아요. API: `GET /api/integrations/catalog`(하위 계정), `GET /api/agency/integrations/catalog`(관리자만).

<a id="rest-hooks"></a>
## REST 훅

REST 훅 패턴(Zapier에서 일반적인 방식)을 따르는 자동화 도구용 즉시 트리거예요. 도구가 트리거에 대한 대상 URL을 등록하면, HyperLevel이 일치하는 모든 이벤트를 `POST`로 그곳에 보내요.

| 엔드포인트 | 용도 |
| --- | --- |
| `GET /api/hooks/me` | 연결 테스트(하위 계정의 이름/ID) |
| `GET /api/hooks/triggers` | 필터가 있는 트리거 |
| `GET /api/hooks/triggers/:key/sample` | 샘플 데이터: 최근 30일간 실제 이벤트 최근 3건, 없으면 템플릿(연락처의 GDPR 삭제 시 해당 샘플과 전달 기록이 제거돼요) |
| `POST /api/hooks` | 구독: `{target_url, event, filters?, source?, label?}`(`hookUrl`/`url`/`targetUrl`도 사용 가능) → `id`와 `secret`이 있는 구독 |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | 목록 조회, 일시중지/재개(`{status: active\|paused}`), 필터 변경, 구독 해지 |
| `POST /api/hooks/:id/test` | 샘플을 즉시 전달 |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | 전달 로그(30일), 페이로드/응답이 포함된 상세 정보, 다시 전송 |

**트리거**(`event`): `contact.created`, `contact.updated`, `contact.tagged`(필터 `tag`), `opportunity.created`(`pipeline_id`), `opportunity.stage_changed`(`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost`(`pipeline_id`), `form.submitted`(`form_id`), `appointment.booked`, `appointment.cancelled`(`calendar_id`), `invoice.paid`, `product.purchased`(`product_id`), `task.completed`, `message.inbound`(`channel`), `call.missed`, `review.received`(자체 리뷰, Google 리뷰, [다른 플랫폼](reputation.md) 리뷰, 필드 `source`), `any`(모든 이벤트, 필요하면 `events: [...]`).

**페이로드**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}`. `id`는 이벤트마다 동일해요(중복 제거용). `contact`는 전체 연락처이고, `data`는 원시 데이터예요(예: `data.opportunity`, `data.appointment`, `data.invoice`).

**전달**: 헤더 `x-pghl-signature = sha256(secret + body)`(발신 웹훅과 같아요)와 함께 `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`가 전송돼요. 2xx는 전달됨이에요. 네트워크 오류, 시간 초과(10초), 408, 429, 5xx는 1분, 5분, 30분, 2시간, 6시간 뒤에 다시 시도해요(최대 6회). 그 밖의 4xx는 최종이에요. **410 Gone**이 연속 3회 오면 구독이 비활성화돼요(목록에서 다시 활성화할 수 있어요). 내부 네트워크 대상은 차단돼요.

**액션**(`POST /api/hooks/actions/<action>`, 같은 권한, 검사, 로그로 일반 REST API를 통해 내부에서 실행돼요): `create_contact`, `update_contact`(`contact_id`/`email`/`phone`, `new_email`로 지정), `add_tag`, `remove_tag`, `create_opportunity`(파이프라인/단계를 ID **또는 이름**으로 지정), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft`(`items: [{name, qty, price}]`, 가격은 세금 별도 유로 또는 `price_cents`). 이메일/전화번호로 연락처를 찾을 수 없으면 `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message`, `create_invoice_draft`가 연락처를 새로 만들어요. **검색**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id`(각각 최대 10건).

로그인: 하위 계정 키(`pghl_…`, 설정 → API 및 웹훅) 또는 에이전시 키(`pghla_…`)와 `x-location-id`가 필요해요. 화면에서는 **설정 → API 및 웹훅**에 구독(소스 Zapier/Make/n8n/API, 상태, 마지막 응답)과 전달 로그가 표시돼요.

## Zapier

완성된 비공개 앱이 저장소의 `integrations/zapier/`에 있어요(Zapier Platform CLI). 업로드할지는 직접 정해요.

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Zapier에서 연결할 때는 주소(예: `https://crm.example.com`), API 키가 필요하고, 에이전시 키라면 하위 계정 ID도 필요해요. 포함된 항목: 17개 트리거 전체(즉시 트리거), 10개 액션, “연락처 찾기(또는 만들기)”, “거래 찾기”, 그리고 파이프라인, 단계, 태그, 양식, 캘린더, 제품용 드롭다운 목록이에요. 자세한 내용: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

`integrations/make/`에 JSON 형식의 사용자 지정 앱이 있어요(기본, 연결, 연결/해제가 가능한 전용 웹훅, 즉시 트리거, 액션, 검색, RPC). Make의 **Custom Apps**에서 만들고 각 섹션을 붙여넣어 주세요: [integrations/make/README.md](../integrations/make/README.md).

## n8n

`integrations/n8n/`에 가져올 수 있는 템플릿이 있어요(웹훅, HTTP 요청, 수동 트리거 노드만 사용): 구독 만들기, 이벤트 수신, 양식 → 거래, 거래 성사 → 청구서 초안, 외부 리드, 부재중 전화 → 회신 전화. n8n의 접근 설정은 `Authorization: Bearer pghl_…`를 사용하는 헤더 인증 “HyperLevel API”예요. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## 수신 웹훅

워크플로 트리거 **“웹훅 수신됨 (필드 매핑)”**(`webhook.received`)은 “URL로 웹훅 보내기”만 할 수 있는 도구(쇼핑몰, Typeform, Calendly, 자체 웹사이트)용이에요.

- 이 트리거가 있는 워크플로마다 비밀 URL `https://<domain>/hooks/in/<token>`이 생겨요(트리거에서 복사할 수 있고, “새 URL”을 누르면 이전 URL은 무효가 돼요).
- 최근 요청 5건이 **테스트 데이터**로 저장돼요(최대 30일). “테스트 데이터 대기”를 누르면 새 요청이 바로 표시돼요. **테스트 모드**에서는 요청만 저장되고 워크플로는 시작되지 않아요. 워크플로가 활성 상태가 아니면 URL은 409로 응답해요(테스트 데이터는 그래도 저장돼요). 연락처의 GDPR 삭제 시 해당 이메일 주소나 전화번호가 들어 있는 테스트 데이터가 제거돼요.
- **필드 매핑**: JSON 안의 경로(`customer.email`, `items.0.sku`, `order[0].id`) → 연락처 필드, 사용자 지정 필드(`custom.<key>`), 태그 또는 “연락 금지”. “자동 매핑”은 이름을 기준으로 필드를 제안하고, “미리보기”는 저장하지 않고 결과를 보여 줘요. 매핑이 없으면 `email`, `phone`, `first_name`, `last_name`, `name`, `company` … 와 `tags`를 직접 읽어요(또는 `contact`에서 읽어요). 워크플로별 고정 태그도 추가할 수 있어요.
- 연락처는 이메일/전화번호를 기준으로 만들어지거나 병합된 뒤 워크플로가 시작돼요. 워크플로에서는 JSON 전체를 `{{webhook.…}}`로 사용할 수 있어요.
- **선택적 서명**: “서명 필수”를 켜면 시크릿이 생성돼요(한 번만 표시되며 암호화되어 저장돼요). 이후 모든 요청에 `X-Signature-256: sha256=<원본 본문의 HMAC-SHA256, 16진수>`가 있어야 해요(`X-Hub-Signature-256`, `X-Pghl-Hmac`도 가능하고 Base64도 사용할 수 있어요). 없으면 401이에요.
- URL당 **한도**: 기본 분당 60건(1~600), 초과하면 429예요.
- **재시도**: 발신자가 전달 ID(`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …)를 포함하면 같은 전달은 워크플로를 한 번만 시작해요(7일간). 재시도에는 `{ok: true, duplicate: true}`가 반환돼요. ID가 없으면 모든 요청이 각각 처리돼요.

API(로그인 또는 키): `GET/PUT /api/inbound-webhooks/:workflowId`(`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret`(`{enabled: false}`로 끄기), `POST …/rotate`, `POST …/preview`(`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. 기존 트리거 “수신 웹훅”(`/hooks/workflow/:id?key=`)은 같은 전달 ID로 재시도를 인식하고, 이메일, 전화번호, 이름이 없는 요청은 400으로 거부해요(그렇지 않으면 빈 연락처가 만들어졌어요).

<a id="hubspot-import"></a>
## HubSpot 가져오기

**설정 → 가져오기 → HubSpot에서 데이터 이전**으로 HubSpot 계정을 현재 하위 계정으로 가져와요.

1. HubSpot에서: 설정 → 연동 → **Private Apps** → “Create a private app”. 스코프(읽기): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. 토큰(`pat-…`)을 입력해요. 토큰은 확인(`/account-info/v3/details`)한 뒤 **암호화**되어 저장되고 다시 표시되지 않아요. “연결 해제”를 누르면 삭제돼요.
3. 항목을 선택하고 **테스트 실행**을 해요. HubSpot의 영역별 개수, 이미 가져온 개수, 새 개수가 표시돼요.
4. **가져오기 시작**: 단계별 진행 상황과 로그가 표시되며 백그라운드에서 실행돼요. “일시중지”와 “재개”도 가능해요(오류나 서버 재시작 후에도 저장된 위치에서 이어져요).

| HubSpot | HyperLevel |
| --- | --- |
| Owner | 이메일이 같은 사용자(연락처, 거래, 작업의 “담당자”용). 일치하는 사용자가 없으면 로그에 안내가 남아요 |
| Contact properties | 사용자 지정 필드(직접 만든 것 전부와 직책, 라이프사이클 단계, 리드 상태, 업종, 주, 휴대폰 번호). 선택 값은 일반 텍스트로 가져와요 |
| Contacts | 연락처(이름, 이메일, 전화번호/휴대폰, 회사, 주소, 웹사이트, 생일, 생성일, 소스 “HubSpot”). 이메일이 같은 기존 연락처는 병합돼요 |
| Companies | 회사 모듈이 설치되어 있으면 그곳(`app.services.companies`), 없으면 연락처 필드 “회사”에 회사 이름 |
| Deal pipelines + stages | 단계가 같은 파이프라인(나중에 직접 추가한 단계는 유지돼요) |
| Deals | 거래(금액, 단계, 단계에 따른 성사/실패, 담당자). 연락처가 없는 거래는 집계만 하고 건너뛰어요 |
| Notes | 연락처의 메모(HTML → 텍스트, 원래 날짜) |
| Tasks | 작업(완료/미완료, 기한, 담당자) |
| Calls, e-mails, meetings | 연락처 타임라인의 활동(`hubspot.call` 등, 원래 날짜) |
| Tickets | 헬프데스크 모듈이 설치되어 있으면 그곳(`app.services.ticketsImport`), 없으면 안내와 함께 건너뛰어요 |
| Contact lists | 목록 이름으로 된 태그 |

여러 번 실행할 수 있어요. 모든 HubSpot ID가 저장되어(`hubspot_ids`) 두 번째 실행에서는 중복 생성 대신 업데이트해요. 가져온 연락처는 워크플로나 웹훅을 시작하지 않아요. HubSpot 제한: 호출 사이에 짧은 간격을 두고, 429가 오면 `Retry-After`만큼 기다려요(없으면 1초, 2초, 4초 … 최대 30초, 최대 6회). 5xx도 같아요. 그 뒤에는 실행이 중단되고 재개할 수 있어요. 항목에 필요한 스코프가 없으면(403) 안내와 함께 그 항목을 건너뛰어요.

API(화면에 로그인한 경우에만): `GET /api/import/hubspot`(토큰 없는 연결, 항목, 마지막 테스트 실행과 가져오기), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}`(parts: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**회사/헬프데스크 모듈용**(가져오기가 이를 사용하도록 하는 훅): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }`(또는 `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`)와 `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office와 sevDesk: 실시간 동기화

HyperLevel이 청구서를 발행하면(빈틈없는 번호, 확정된 문서, PDF, XRechnung) 회계 소프트웨어가 자동으로 사본을 받아요. 이전에는 일회성 [데이터 이전](umzug.md) 가져오기와 수동 연결(`ghl_link_invoice`)만 있었어요.

**위치:** 하위 계정 → **앱 → 회계**(연동 카탈로그에도 *Lexware Office (실시간 동기화)* / *sevDesk (실시간 동기화)*로 있어요). 하위 계정당 프로그램 하나만 연결할 수 있어요.

**연결:**

| 프로그램 | 입력할 내용 | 확인 위치 |
| --- | --- | --- |
| Lexware Office (이전 이름 lexoffice) | Public API의 API 키 | Lexware Office → *Settings → Extensions → Public API*(독일어: Einstellungen → Erweiterungen → Public API) → 키 만들기(API 접근이 포함된 요금제가 필요해요) |
| sevDesk | API 토큰 | sevDesk → *Settings → Users*(독일어: Einstellungen → Benutzer) → 내 사용자 → *API token* |

키는 암호화되어 저장되고(서버 키를 사용한 AES-256-GCM) 브라우저로 다시 전달되지 않아요. 페이지에는 `…abcd`만 표시돼요. **연결 테스트**는 `GET /v1/profile`(Lexware) 또는 `GET /SevUser`(sevDesk)를 호출해요(담당자를 따로 지정하지 않으면 첫 번째 사용자가 sevDesk 청구서의 담당자가 돼요).

**진행 과정:**

1. 청구서나 대변표가 **확정**되면(수동, 결제 시, 취소 청구서, Stripe, 견적서에서) `invoice.finalised` 이벤트가 대기열에 넣어요. 문서와 프로그램당 작업은 하나예요. 이벤트가 반복되거나 수동 전송, 이후 변경이 있어도 두 번째 작업은 만들어지지 않아요.
2. **고객**은 프로그램에서 찾거나 새로 만들어요. 먼저 저장된 연결로 찾고, 그다음 사용자 지정 연락처 필드(기본 키 `customer_number`, 데이터 이전 가져오기가 채워 줘요)의 고객 번호로, 그다음 이메일 주소로 찾고, 없으면 새 고객(담당자가 있는 회사 또는 개인; 청구 주소, 이메일, 전화번호, 부가가치세 ID)으로 만들어요. Lexware에서는 대신 *일괄 고객*을 사용할 수 있어요.
3. **문서**:
   - **Lexware Office:** 발행 전표(`POST /v1/vouchers`, 유형 `salesinvoice` / `salescreditnote`)를 만들어요. HyperLevel의 번호가 전표 번호이고, 청구일, 서비스일, 기한이 들어가며, 세율별로 항목 하나(세금 별도 금액, 세금, 세율, 계정 분류 기본값 *Income* `8f8664a8-fd86-11e1-a21f-0800200c9a66`)가 생겨요. 그 뒤 HyperLevel의 PDF가 첨부돼요(`POST /v1/vouchers/{id}/files`). Lexware는 전표를 기장하지만 두 번째 청구서는 발행하지 않아요. 최종 청구서는 이미 개별로 기장된 선금 청구서를 뺀 금액으로 기장돼요.
   - **sevDesk:** 청구서(`POST /Invoice/Factory/saveInvoice`)를 만들어요. HyperLevel의 번호, 모든 항목(세금 별도 가격, 세율, 단위), HyperLevel의 과세 방식에 따른 세금 규칙(일반 과세 → 1, 수출 → 2, EU 내 공급 → 3, 면세 § 4 → 4, 리버스 차지 → 5, 소규모 사업자 § 19 → 11, 이전의 `taxType`도 함께 전송), 청구서 유형 `RE`/`TR`/`ER`이 들어가고, 이후 *전송됨으로 표시*돼요(`VPDF`를 사용한 `PUT /Invoice/{id}/sendBy`, 이메일은 발송되지 않아요). 대변표와 취소 청구서는 HyperLevel의 번호로 sevDesk 대변표(`POST /CreditNote/Factory/saveCreditNote`)가 돼요.
4. 프로그램의 ID는 **`invoice_links`**에 저장돼요(제공업체 `lexware` / `sevdesk`). 청구서 목록에 배지가 표시되고 `ghl_list_invoices`가 이를 반환해요.
5. 2시간마다(그리고 **결제 동기화** 시) HyperLevel이 프로그램에 **연결된 미결제 청구서**를 물어봐요(Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). HyperLevel이 아는 금액보다 더 입금된 내용은 일반 결제 경로(`recordPayment`, 소스 `lexware` / `sevdesk`, 날짜는 프로그램 기준)로 기록돼요. 청구서는 *결제 완료* 또는 *일부 결제*가 되고, `invoice.paid`가 워크플로를 시작하며, 회계 처리와, 켜 두었다면 Google Ads 오프라인 전환도 이어져요.

**중복 없음:** 문서당 작업이 하나라는 점 외에도, 프로그램의 ID는 생기자마자 저장돼요(작업도 어디까지 진행했는지 기억해요: 생성됨, PDF 첨부됨, 전송됨으로 표시됨). 새 시도는 처음부터가 아니라 그 지점에서 이어져요. 무언가를 만들기 전에 HyperLevel은 프로그램에서 같은 번호의 문서를 검색하고(`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) 있으면 새로 만들지 않고 연결해요. 그래서 “생성됨”과 “저장됨” 사이에서 중단된 실행도 처리돼요. 이미 다른 제공업체(예: Norman)에 연결된 청구서는 건너뛰어요.

**한도와 오류:** Lexware는 키당 초당 2건의 요청을 허용하고, HyperLevel은 키별로 모든 호출 간격을 이에 맞춰요(sevDesk: 초당 4건). `429`가 오면 `Retry-After`만큼 기다려요. `5xx`와 끊어진 연결은 한 번의 실행 안에서 대기 후 3회 다시 시도하고, 그 뒤에는 1분, 5분, 15분, 1시간, 3시간, 6시간, 12시간 뒤에 새로 시도한 다음 작업이 중지돼요. 키가 거부되거나(`401/403`) 프로그램이 문서를 거부하면(`400/406/422`) 바로 중지돼요. 모든 내용은 페이지의 **로그**에 남아요. 중지된 작업에는 **다시 시도**가 있고, 실패한 작업이 있는 동안 카탈로그 항목은 노란색으로 바뀌어요.

**이전 청구서:** **이전 청구서 전송**은 어디에도 연결되지 않은 확정 청구서를 지정한 날짜부터 대기열에 넣어요(한 번 누를 때 200건).

**옵션(매핑):** 고객 매칭(찾기 또는 만들기 / Lexware 일괄 고객), 고객 번호용 사용자 지정 필드, 대변표 켜짐/꺼짐, 결제 동기화 켜짐/꺼짐, Lexware: PDF 첨부, 계정 분류, sevDesk: 전송됨으로 표시, 담당자(SevUser ID), 단위 ID. *자동 전송*을 끄면 키는 유지한 채 동기화만 일시중지돼요.

**아직 포함되지 않은 항목:** HyperLevel에서 기록한 결제는 프로그램으로 전송되지 않아요(프로그램에서 기장하거나 은행 가져오기로 처리해 주세요). 프로그램에서 공제한 현금 할인액은 HyperLevel에서 잔액으로 남아요. 프로그램에서의 변경이나 삭제는 반영되지 않아요. 하위 계정당 프로그램은 하나예요. 이 연동은 두 프로그램의 공개 API 문서를 따르고 목 데이터로 테스트했어요. 실제 계정으로 청구서 1건, 대변표 1건, 결제 1건을 먼저 확인해 주세요(특히 sevDesk 이메일 검색 `GET /CommunicationWay`, 대변표 필드, 리버스 차지/면세 매출의 Lexware 계정 분류).

API(하위 계정, 영역 *설정*): `GET /api/books-sync`(제공업체, 옵션, 상태, 카운터, 키 없음), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. 코드: `server/modules/books-sync.ts`(대기열, 훅, 라우트), `server/services/books-sync-model.ts`(페이로드, 간격 조절, 대기), `server/services/books-sync-http.ts`(클라이언트, 테스트 훅 `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI 및 API 레퍼런스

- `GET /api/openapi.json`: 공개 REST API와 REST 훅의 OpenAPI 3.1(전달용 `webhooks` 섹션 포함)이에요. 예: Postman, Insomnia, n8n, 코드 생성기용.
- `GET /api/docs.html`: 웹 페이지로 제공되는 레퍼런스로, 직접 렌더링해요(CDN과 스크립트 없음). `/api/docs` 자체는 이미 프로젝트 문서 API이므로 `.html`을 붙였어요.

둘 다 직접 작성한 라우트 카탈로그(`server/services/openapi.ts`)에서 생성돼요. 문서화된 모든 경로가 라우터에 있는지 테스트로 확인해요.
