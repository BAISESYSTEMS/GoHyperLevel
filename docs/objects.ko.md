[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · [Português](objects.pt.md) · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · **한국어** · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# 회사, 사용자 지정 개체, 연관 및 리드 스코어링

HubSpot과 같은 관계형 CRM이에요. 연락처와 거래 외에도 **회사**, **사용자 지정 개체**(예: 차량, 계약서, 부동산), 레이블이 있는 모든 레코드 간의 **연관**, 모든 필드를 모아 둔 **속성** 페이지, **리드 스코어링**이 있어요. 설정할 것도, 자격 증명도 없어요. 모든 것이 자체 서버에서 실행돼요.

<a id="companies"></a>
## 회사

**회사** 메뉴(연락처 아래)예요.

- **필드:** 이름, 도메인, 업종, 규모(1-10 … 1000+, 숫자를 입력하면 구간으로 분류돼요), 전화번호, 웹사이트, 주소/우편번호/도시/국가, 담당자, 라이프사이클 단계(구독자, 리드, MQL, SQL, 거래, 고객, 홍보 대사, 기타), 설명. 여기에 사용자 지정 속성도 있어요(아래 참고).
- **중복 없음:** 도메인은 하나만 존재해요. 이미 있는 도메인으로 회사를 만들면 기존 회사가 업데이트돼요(API, 가져오기, 워크플로). 중복 회사(같은 이름)는 회사 페이지의 **병합**으로 합쳐요. 연락처, 거래, 메모, 비어 있는 필드가 함께 옮겨져요.
- **연락처 ↔ 회사:** 다대다 관계이고, 연락처마다 **기본 회사**가 정확히 하나 있어요. 연락처의 "회사" 필드에는 항상 그 이름이 표시되므로 이전 기능과도 계속 호환돼요(자리표시자 `{{contact.company}}`, 내보내기, Supabase).
  - 연락처에 회사 이름을 입력하면(양식, API, 가져오기) 그 이름의 회사가 기본 회사가 돼요. 회사가 없으면 새로 만들어요(끌 수 있어요).
  - 필드를 비우면 연관은 유지되고 "기본"만 해제돼요. 기본 연관이 제거되거나 회사가 삭제되면 다음 회사가 기본 회사가 돼요(없으면 필드가 비어요).
  - 회사 이름을 바꾸면 그 회사를 기본 회사로 가진 모든 연락처의 필드가 바뀌어요.
  - 이벤트 없이 바뀐 내용(CSV 가져오기, 워크플로 "필드 설정")은 백그라운드 작업이 몇 분 안에 반영해요.
- **이메일 도메인으로 자동 연결:** `…@firma.de` 연락처는 `firma.de` 회사에 연결돼요(연락처를 만들 때와 회사에 도메인이 생길 때). 무료 메일 주소(gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …)는 연결하지 않아요. 선택하면 HyperLevel이 아직 없는 회사 도메인의 회사를 직접 만들어요. 설정은 회사 목록의 톱니바퀴 아이콘 뒤에 있어요("모든 연락처 지금 동기화"로 모든 연락처를 확인해요).
- **거래:** 새 거래는 연락처의 기본 회사에 연결돼요. 거래 대화상자에서 다른 회사를 더 연결할 수 있어요.
- **회사 페이지:** 속성(그룹별), 지표(연락처, 실패를 제외한 거래 금액, 미완료 작업), 회사 변경 사항 *및* 연결된 모든 연락처의 **활동**, 메모, 작업(*작업*에도 표시돼요), 레이블이 있는 모든 연관이 표시돼요.
- **목록:** 검색, 모든 필드에 대한 필터(사용자 지정 속성, 연락처/거래 개수, 거래 금액 포함), 열 선택과 정렬, 사용자별 **저장된 보기**(팀에 공개할 수도 있어요), CSV 가져오기(열을 자동으로 인식해요. 같은 도메인, 없으면 같은 이름이면 업데이트해요. 파일은 UTF-8 또는 Excel의 "CSV(쉼표로 분리)"처럼 Windows-1252) 및 CSV 내보내기가 있어요.
- **연락처 목록과 스마트 목록**은 연결된 회사의 속성으로 필터링할 수 있어요(연락처 → "회사: …"). 예를 들어 업종이 "소프트웨어"인 회사의 모든 연락처예요. 이 필터는 스마트 목록의 일부가 되므로 캠페인에도 적용돼요.

<a id="custom-objects"></a>
## 사용자 지정 개체

**개체** 메뉴에 모든 개체가 표시돼요. 사용자 지정 개체는 사이드바의 그 바로 아래에도 나열돼요.

- **개체 만들기:** 단수형과 복수형 이름, 아이콘, 설명, **표시 속성**(목록과 연관에서 레코드를 나타내는 이름, 예: "번호판". 고유하게 할 수도 있어요)을 정해요. 다른 속성은 같은 대화상자에서 바로 추가하거나 나중에 추가해요. 내부 이름은 항상 `p_`로 시작하고(예: `p_fahrzeuge`) 다른 모듈의 유형과 겹치지 않아요.
- **속성**에는 유형이 있어요. 텍스트, 여러 줄 텍스트, 숫자, 통화(€), 날짜, 날짜 및 시간, 선택, 다중 선택, 체크박스, URL, 이메일, 전화번호, 사용자, 파일(업로드)이 있고, 선택적으로 **필수**와 **고유**로 지정할 수 있어요. 저장할 때 값은 유형에 맞게 검사하고 정규화해요(예: "1.234,50" → 1234.5, "03.10.2026" → 2026-10-03, "24.12.2026 18:00" → 하위 계정 시간대의 오후 6시. 옵션은 대소문자를 구분하지 않아요. 2월 31일 같은 날짜는 없어요).
- **레코드:** 검색, 필터(유형에 맞는 비교), 열, 정렬, 사용자별 저장된 보기가 있는 목록이 있어요. 레코드 페이지에는 속성, 활동(모든 변경 사항을 이전 → 이후로 표시), 메모, 연관이 있어요. CSV 가져오기(열 머리글 = 속성 이름. 고유 속성은 중복을 만들지 않고 업데이트해요. 오류는 줄 번호와 함께 표시돼요)와 내보내기도 가능해요.
- 개체를 삭제하면 그 레코드, 속성, 보기, 연관도 함께 삭제돼요(화면에서 먼저 확인해요).

<a id="associations"></a>
## 연관

모든 레코드는 다른 모든 레코드와 연관시킬 수 있어요. 연락처, 회사, 거래, 작업, 사용자 지정 개체의 레코드, 헬프데스크 **티켓**, 그리고 다른 모듈이 등록한 유형이 해당돼요. **연관** 필드는 연락처, 회사, 레코드 페이지와 거래 대화상자에 표시돼요. 검색, 연관, 레이블 설정, 기본으로 지정, 제거를 할 수 있어요.

- **레이블**은 관계를 설명해요. 예: 연락처 ↔ 회사는 "의사 결정자", "청구 담당자", 연락처 ↔ 차량은 "운전자". 레이블은 해당 개체의 *속성*에서 만들어요. 삭제한 레이블은 모든 연관에서 사라져요.
- 레코드(연락처, 거래, 작업, 회사, 레코드)가 삭제되면(삭제된 하위 계정이나 삭제된 파이프라인을 통한 경우도 포함) 그 연관도 자동으로 사라져요.
- `association.created` / `association.removed` 이벤트는 웹훅으로 전달돼요.

<a id="properties"></a>
## 속성

**개체 → 속성** 메뉴(또는 *설정 → 필드 및 태그 → 모든 속성*)에서 **연락처**(기존 사용자 지정 필드로, 그대로 사용할 수 있고 이제 그룹과 설명이 있어요), **회사**, **거래**, 모든 **사용자 지정 개체**의 사용자 지정 필드를 한 페이지에서 관리해요.

- 속성은 **그룹**으로 정리해요(그룹은 회사와 레코드 페이지에서 속성을 구분해 줘요). 레이블, 유형, 옵션, 설명(필드 아래 도움말), 필수, 고유를 지정해요. 기본 속성은 참고용으로 표시돼요.
- 연락처 속성은 연락처 페이지가 지원하는 유형(텍스트, 여러 줄, 숫자, 날짜, 선택, 체크박스, 이메일, 전화번호, URL)을 제공해요. 필수와 고유는 없어요.
- **거래 속성**은 파이프라인의 거래 대화상자에서 편집해요.
- 회사, 거래, 개체의 속성을 삭제하면 그 값도 제거돼요. 연락처 필드는 (이전처럼) 값을 유지해요. "고유"는 중복된 값이 없을 때만 켤 수 있어요.

<a id="workflows"></a>
## 워크플로

- **트리거:** "회사 생성됨", "회사 업데이트됨", "회사 속성 변경됨"(속성과 선택적으로 새 값, 예: 단계 = `customer`), "레코드(사용자 지정 개체) 생성됨/업데이트됨", "레코드 속성 변경됨"(개체별)이 있어요. 워크플로는 연락처별로 실행돼요. **레코드에 연관된 연락처**가 시작되며, 선택적으로 특정 레이블이 있는 연락처만(예: "의사 결정자"만) 또는 그 레코드가 기본 회사인 연락처만 시작할 수 있어요. 자리표시자: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **액션:** "회사/레코드 만들기"(자리표시자가 있는 값, 도메인 기준으로 중복 없이 회사 생성, 레이블과 기본 회사 지정으로 연락처에 바로 연관), "회사/레코드 업데이트"(트리거의 레코드, 연락처에 연관된 모든 레코드 또는 기본 회사), "레코드 연관"(속성으로 찾기, 예: 도메인 = `{{contact.email}}`인 회사. 이메일 주소가 도메인이 돼요. 일치하는 것이 없으면 선택적으로 새로 만들어요. 또는 트리거의 레코드)이 있어요.

<a id="lead-scoring"></a>
## 리드 스코어링

**리드 스코어링** 메뉴(마케팅)예요. 하위 계정마다 **모델**을 하나 이상 둘 수 있고, 그중 하나가 **메인 스코어**예요(연락처 목록의 열, 필터, 정렬).

- **속성(적합도):** 연락처가 조건에 맞으면 점수를 줘요. 연락처 필드(소스, 이메일, 도시 …), 사용자 지정 필드, 태그, 어트리뷰션의 유입 경로(첫 번째/마지막 소스, 매체, 캠페인, 방문 횟수), **연결된 회사의 속성**(업종, 규모, 단계, 사용자 지정 회사 속성)을 쓸 수 있어요. 비교: 같음, 같지 않음, 포함, 비어 있음/비어 있지 않음, 보다 큼/작음.
- **활동(참여도):** 이벤트마다 점수를 줘요. 이메일 열람, 링크 클릭, 양식 제출, 페이지 방문(어트리뷰션), 예약, 메시지 수신(모든 채널, 또는 채팅, WhatsApp, SMS, 이메일 답장만), 통화 진행, 거래 생성이 있어요. 기준마다 선택적으로 **최대 점수**와 **기간**(예: 최근 90일의 클릭만)을 지정할 수 있어요. 이전 활동도 반영돼요(기존 데이터에서 읽어요).
- **감점**은 점수를 빼요(무료 메일, 경쟁사 도메인 …). 점수는 0 아래로 내려가지 않고, 선택적으로 **상한**(예: 100)을 둘 수 있어요.
- **감쇠:** 예: 활동(마지막 열람, 클릭, 제출, 예약, 메시지 …)이 없는 30일마다 −10%.
- 이름이 있는 **임계값**, 예: 50부터 MQL, 80부터 SQL. 연락처와 목록에 레이블로 표시돼요.
- 일치하는 이벤트(새 태그, 양식, 클릭, 예약, 메시지, 회사 변경 …)가 생기면 바로, 그리고 매일 밤(감쇠, 기간) **다시 계산**돼요. "다시 계산"은 언제든 실행할 수 있어요. 규칙을 바꾸면 바로 다시 계산돼요.
- **연락처에서:** 임계값이 있는 점수, 기준별 내역, **기록**(언제, 왜, ▲/▼)이 표시돼요.
- **연락처 목록:** "점수" 열(정렬 가능), "점수: MQL/SQL 이상" 필터가 있어요. 스마트 목록에도, 그래서 캠페인에도 쓸 수 있어요. API: `GET /api/contacts?score_min=50`, `?score_label=SQL`(= SQL 이상), `?sort=score`.
- **워크플로 트리거:** "리드 스코어가 임계값에 도달"(모델, 임계값. 임계값을 넘어 올라갈 때만)과 "리드 스코어 변경됨"(올랐음/내렸음, 최소 점수)이 있어요. 자리표시자: `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## 스냅샷, Supabase, 보고서, 가져오기

- **스냅샷**에는 **정의**가 포함돼요. 사용자 지정 개체, 그룹이 있는 모든 속성, 연락처 필드의 그룹/설명, 연관 레이블, 리드 스코어링 모델이 포함되고, 회사, 레코드, 점수는 포함되지 않아요.
- **Supabase 미러:** 추가 테이블 `ghl_companies`(`custom`은 JSON), `ghl_object_records`(`object_type` = `p_fahrzeuge` 같은 키, `object_label`, `display`, JSON 형식의 `properties`), `ghl_associations`(레이블 이름 포함)가 있어요. SQL은 평소처럼 *에이전시 → 연동 → Supabase 미러*에 있어요(한 번 더 실행해 주세요).
- **보고서:** 데이터 소스로 "회사"(업종, 규모, 단계, 담당자, 도시, 생성일, 거래 금액 합계/성사/진행 중, 연락처/거래 개수, 사용자 지정 회사 속성), 사용자 지정 개체마다 "<복수형> (개체)"(그 속성을 그룹과 지표로 사용), "리드 스코어"(모델, 임계값, 점수, 평균 점수, 임계값 이상 비율, 연락처 필드)가 있어요.
- **HubSpot 가져오기**(*앱 → HubSpot*): 회사는 이 모듈로 들어와요(다시 가져와도 중복이 생기지 않아요. HubSpot ID, 없으면 도메인으로 구분해요). 그 연락처는 연관돼요(첫 번째 회사 = 기본 회사).

<a id="permissions"></a>
## 권한

회사, 레코드, 연관, 보기, 점수는 **연락처 및 작업** 영역에 속해요. 개체, 속성, 레이블, 스코어링 모델을 만들거나 변경하려면 **하위 계정 설정** 권한이 필요해요(목록은 누구나 읽을 수 있어요). "읽기 전용" 에이전시 키로는 아무것도 변경할 수 없어요.

<a id="api--mcp"></a>
## API 및 MCP

모든 엔드포인트는 [api.md](api.md#companies-objects--associations)에 있어요. MCP 도구: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## 개발자용: 다른 모듈 연결

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})`로 자체 레코드 유형을 등록해요(`table`을 지정하면 삭제할 때 연관이 자동으로 제거돼요). 그 외에 `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`가 있어요. 헬프데스크 예: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – 개체별 속성(`defs`, `validate`, `createProperty`), 레코드별 활동과 메모예요.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}`(`external_source`/`external_id`가 있는 가져오기에 대해 멱등), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`. `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`예요.
- 코어의 새 훅: `app.services.supabaseTables`(SQL이 있는 자체 미러 테이블), `app.services.workflowTriggerFilters`(자체 트리거용 필터), `app.services.contactSorts`(연락처 목록용 자체 정렬 순서)예요.
