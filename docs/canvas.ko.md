[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · **한국어** · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# 캔버스 – 그리기, 기획, 디자인을 위한 무한 보드

캔버스는 HyperLevel의 화이트보드이자 디자인 작업 공간이에요. 하위 계정마다 무한 보드가 하나씩 있고, 사람과
**AI 에이전트**가 함께 마인드맵, 순서도, 고객 여정, 와이어프레임, 소셜 게시물 레이아웃을 그려요. 옆에는
**CRM의 실시간 카드**(연락처, 거래, 티켓, 보고서, 파이프라인 전체)를 둘 수 있어요.
Excalidraw나 Miro와 비슷하지만 HyperLevel의 나머지 기능과 연결되어 있어요. 스티커 메모는 작업이 되고,
워크플로는 다이어그램이 되고, 프레임은 퍼널 페이지가 돼요. Claude, ChatGPT, HyperLevel 에이전트도
같은 보드에 그릴 수 있고, 그 과정을 바로 볼 수 있어요.

메뉴: **캔버스**(`/app/canvas`, 멤버 권한의 영역 `canvas`). 별도 서비스도 npm 패키지도 필요 없어요.
편집기는 React와 SVG로 만들어졌고, 장면은 일반 JSON이며, 내보내기는 HyperLevel이 직접 렌더링해요.

<a id="using-the-editor"></a>
## 편집기 사용하기

| 하고 싶은 일 | 방법 |
| --- | --- |
| 이동 | 마우스 휠 또는 두 손가락으로 화면을 이동해요. `Ctrl` + 휠 또는 핀치로 확대/축소하고, `Space` + 드래그(또는 손 도구)로 보드를 잡아 끌어요. 미니맵을 누르면 그 위치로 이동하고, `⇧1`은 전체 보기, `⇧2`는 선택 영역 보기예요 |
| 그리기 | 사각형 `R`, 타원 `O`, 마름모 `D`, 선 `L`, 화살표 `A`, 펜 `P`(부드럽게 보정, 필압 지원), 텍스트 `T`(또는 더블클릭), 스티커 메모 `S`, 프레임 `F`, 지우개 `X` |
| 화살표 | 화살표의 시작이나 끝을 도형에 놓으면 **붙어요**. 도형을 옮기면 화살표도 따라와요. 직선, 직각, 곡선이 있고 화살촉과 라벨(더블클릭)을 넣을 수 있어요 |
| 프레임 / 아트보드 | 프리셋: 데스크톱 1440, 태블릿 834, 모바일 390, 소셜 1080×1080 / 1080×1350 / 1200×675, 스토리, A4, 슬라이드 16:9. 안에 놓은 항목은 프레임에 속하고 프레임과 함께 움직여요 |
| 삽입 | 이미지(업로드, 드래그 앤 드롭, `Ctrl V`로 붙여넣기, 미디어 라이브러리, **AI 스튜디오**), 앱 아이콘 세트의 아이콘, 표(Excel에서 붙여넣기), 차트(막대, 선, 영역, 원, 도넛), 템플릿, Mermaid 텍스트, **CRM 실시간 카드** |
| 스타일 | 색, 채우기, 선, 불투명도, 모서리, 글꼴, 크기. 그리고 **손그림**: 같은 도형을 스케치처럼 손으로 그린 느낌으로 보여줘요 |
| 선택 | 클릭, `⇧` 클릭, 영역 선택, 올가미(`Q` 또는 `Ctrl` + 드래그), `Ctrl A`. 그룹은 하나로 선택돼요 |
| 정렬 | 스마트 가이드와 격자 맞춤, 정렬과 균등 배분, 순서(`[` `]`), 그룹 `Ctrl G`, 잠금 `Ctrl L`, 숨기기, 레이어 패널 |
| 편집 | 실행 취소/다시 실행 `Ctrl Z` / `Ctrl ⇧ Z`, 복사/붙여넣기(보드 사이에서도 가능), 복제 `Ctrl D` 또는 `Alt` + 드래그, 방향키로 조금씩 이동 |
| 댓글 | `C`로 요소나 특정 위치에 댓글을 고정해요. `@이름`으로 동료를 멘션하면 푸시와 앱 알림이 가요. 스레드는 해결 처리할 수 있어요 |
| 도움말 | `?`를 누르면 모든 단축키가 나와요. 다크/라이트 모드는 앱 설정을 따라요. 편집기는 터치와 펜을 지원해요(휴대폰, 태블릿, Android 앱) |

<a id="templates"></a>
### 템플릿

마인드맵, 순서도, 고객 여정, 퍼널 계획, 영업 프로세스, 조직도, SWOT, 칸반, 와이어프레임 키트, 소셜 게시물
레이아웃이 있어요. 보드를 만들 때, 도구 모음에서, 그리고 API / MCP의 `template`으로 사용할 수 있어요.
모두 일반 요소라서 직접 그린 것처럼 편집할 수 있어요.

<a id="boards-access-and-sharing"></a>
### 보드, 접근 권한, 공유

* 보드는 하나의 하위 계정에 속해요. 만든 사람이 **소유자**이고, 에이전시 관리자는 어디서나 소유자로 취급돼요.
* **팀 접근 권한**은 그 하위 계정에서 `canvas` 권한이 있는 다른 모든 사람이 할 수 있는 일을 정해요.
  `edit`(편집), `view`(보기와 댓글), `none`(비공개)이 있어요. 소유자는 특정 사람에게 다른 역할을 줄 수 있어요
  (*공유 → 팀*).
* **공개 링크**(*공유 → 공개 링크*): 확대/축소와 이동만 되는 읽기 전용 페이지예요. 로그인이 필요 없고 스스로
  새로고침돼요. 여기서 CRM 카드는 실시간 데이터를 보여주지 않아요. 보드당 링크는 최대 10개이고, 각각 철회할 수 있으며
  조회수가 집계돼요.
* **API 키와 MCP 연결**은 하위 계정 전체를 대신해 동작해요(다른 모든 API와 같아요). 읽기 전용 키로는
  그릴 수 없어요.
* **버전:** 보드를 편집하는 동안 30분마다 자동으로 저장돼요(최근 30개를 보관해요). 이름을 붙인 버전을 저장하고
  복원할 수도 있어요. 복원하기 전에 현재 상태를 먼저 저장하므로 잃는 것이 없어요.

<a id="crm-on-the-board"></a>
## 보드 위의 CRM

* **실시간 카드** – `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (저장된 보고서를 차트나 숫자로), `pipeline`(단계와 거래가 있는 보드 전체)이 있어요. **현재** 레코드를
  보여주고, 1분마다 새로고침되며, 더블클릭하면 레코드가 열려요. 각 카드는 보는 사람 자신의 권한으로 읽어요.
  `helpdesk` 영역 권한이 없는 멤버에게는 티켓 대신 오류 카드가 보이고, 다른 하위 계정의 레코드는 절대 보이지 않아요.
  공개 링크와 공유 페이지의 내보내기에는 실시간 데이터가 들어가지 않아요.
* **캔버스로:** 연락처, 회사, 티켓, 파이프라인, 워크플로 페이지에는 *캔버스로* 버튼이 있어요. 이 버튼은 레코드를
  실시간 카드(워크플로는 다이어그램)로 기존 보드나 새 보드에 놓고, 그 보드를 바로 열어줘요.
* **스티커 메모 → 작업 또는 거래:** 메모(또는 텍스트가 있는 도형)를 선택하고 *작업으로* / *거래로*를 눌러요.
  첫 줄이 제목이 되고, “5.000 €” 같은 금액은 거래 금액이 돼요. 메모는 새 레코드의 실시간 카드로 바뀌어요.
  모든 쓰기는 일반 경로로 실행돼요(같은 권한, 검증, 감사 로그).
* **워크플로 → 다이어그램:** *⋯ → 워크플로를 다이어그램으로*는 자동화의 트리거, 단계, 분기를
  순서도로 그려줘요. 프레임은 워크플로로 연결돼요.
* **순서도 → 워크플로 초안:** *⋯ → 순서도 → 워크플로 초안*은 순서도를 **초안** 워크플로로 바꿔줘요
  (시작 → 트리거, 도형 → 이메일, SMS, 대기, 태그, 작업 같은 단계, 마름모 → if/else). 검토하고 켜기 전까지는
  아무것도 실행되지 않아요.
* **프레임 → 퍼널 페이지:** *⋯ → 프레임 → 퍼널 페이지*(또는 인스펙터의 *퍼널 페이지로*)는
  프레임마다 페이지를 하나씩 왼쪽에서 오른쪽 순서로 만들어요. 크거나 굵은 텍스트는 제목, 다른 텍스트는 문단,
  텍스트가 있는 색 도형은 버튼이 되고, 이미지는 이미지로 남아요.

<a id="output"></a>
## 출력

*내보내기*는 보드 전체, 선택 영역, 또는 프레임 하나를 **PNG**(1~4배, 투명 또는 다크 선택 가능),
**SVG**(텍스트는 텍스트로 유지), **PDF**(벡터, 원하면 프레임마다 한 페이지)로 렌더링해요. 그다음에는 이렇게 할 수 있어요.

* *미디어 라이브러리에 저장 / 사용…*은 이미지를 미디어 라이브러리에 저장하고, **소셜 게시물 초안**
  (소셜 플래너), **이메일 캠페인 초안**, **퍼널 페이지** 이미지 또는 링크로 쓸 수 있게 해줘요.
* 같은 내보내기를 에이전트(`ghl_canvas_export`)와 링크
  (`GET /api/canvas/:id/export?format=png&frame_id=…`)로도 사용할 수 있어요.

## AI

* **AI로 그리기**(보드에서 `K`, 또는 보드 목록에서): 순서도, 마인드맵, 조직도, 다이어그램, 와이어프레임을
  한 문장으로 설명해요. 결과는 편집할 수 있는 일반 그림(노드, 연결된 화살표, 프레임으로 된 그룹)이며
  빈 자리에 놓여요. 선택 항목이 있으면 그 텍스트가 맥락으로 쓰여요.
* **선택 항목 설명** – 선택 항목의 짧은 요약을 그 옆에 메모로 써줘요.
* **작업으로 변환** – 선택 항목에서 작업을 도출해 실시간 작업 카드로 배치해요.
* **레이아웃 정리** – 연결된 도형을 트리, 흐름, 격자로 정리해요. AI 호출은 필요 없어요.

하위 계정의 AI 연결(*설정 → AI*, 용도 “캔버스”)을 사용하고, 월간 AI 한도에 포함돼요. 연결이 없으면
버튼이 명확한 오류를 보여주고, 나머지 기능은 모두 그대로 동작해요.

<a id="agents-and-mcp"></a>
## 에이전트와 MCP

모든 보드는 API이므로 에이전트는 사람이 보는 것과 똑같은 개체를 다뤄요. 편집 내용은 보는 모든 사람에게
**실시간**으로 나타나고, **이름이 붙은 에이전트 커서**가 함께 보여요(키 이름 또는 “AI 에이전트 (…을(를) 대신해)”).
헤더에서 사람(또는 에이전트)을 클릭하면 그 사람을 **따라가요**. 화면을 이동하거나 확대/축소하거나 ✕를 누르기 전까지
보기가 그 사람의 커서에 맞춰져요. *팀이 여기 있어요 → 다른 사람의 마우스 포인터 표시: 꺼짐*으로 설정하면 다른 사람의 커서가
숨겨지고 내 커서도 더 이상 전송되지 않아요
([실시간 협업](collaboration.md)).

| 도구 | 기능 |
| --- | --- |
| `ghl_canvas_list` | 하위 계정의 보드 목록. 요소 수, 마지막 변경, 보고 있는 사람이 함께 나와요 |
| `ghl_canvas_create` | 새 보드. 빈 보드, 템플릿, Mermaid 또는 요소로 만들어요 |
| `ghl_canvas_get` | 요소를 JSON으로, **텍스트 개요**(프레임, 내용, 화살표 from → to)로, 또는 SVG 이미지로 가져와요 |
| `ghl_canvas_add_elements` | 요소를 한 번에 많이 추가해요. 화살표는 `from`/`to`로 연결하고, `ref`는 이름을 붙이고, `at`은 다른 요소 옆에 놓고, `in`은 프레임 안에 넣고, `layout`은 정렬해요 |
| `ghl_canvas_update_elements` | 필드를 변경해요. `base_version`은 충돌을 알려주고, `strict`는 오래된 쓰기를 거부해요 |
| `ghl_canvas_delete_elements` | 삭제해요(프레임은 안의 내용도 함께 삭제돼요) |
| `ghl_canvas_layout` | 자동 레이아웃: 트리, 흐름, 마인드맵, 방사형, 격자. 기존 요소나 새 그래프에 사용해요 |
| `ghl_canvas_from_mermaid` | Mermaid 순서도, 마인드맵, 시퀀스 다이어그램을 편집 가능한 요소로 만들어요 |
| `ghl_canvas_export` | PNG / SVG / PDF를 미디어 라이브러리에 저장하고 URL을 돌려줘요 |
| `ghl_canvas_comment` | 요소나 특정 위치에 댓글을 달아요. `@이름`은 알림을 보내요 |

**HyperLevel 에이전트**(Ctrl/⌘ + J)는 이 도구들을 자동으로 제공해요(그룹 “캔버스”). 보드가 열려 있으면
어느 보드인지 알고 있어요. 이렇게 시도해 보세요. *“이 보드에 우리 온라인 강의의 고객 여정을 그려 줘”*, *“여기 있는
메모마다 작업을 만들어 줘”*, *“‘모바일’ 프레임을 PNG로 내보내서 소셜 게시물 초안으로 만들어 줘”*.
Claude, ChatGPT, Codex는 `/mcp`를 통해 같은 도구를 사용해요. 도구 결과에는 보드로 가는 `link`가 들어 있어요
(`/app/canvas/<id>?focus=<ids>`는 방금 그린 부분에 맞춰 확대된 상태로 보드를 열어요).

<a id="the-scene-model"></a>
## 장면 모델

보드는 고정된 id를 가진 요소의 평면 목록이에요. 좌표는 보드 단위(100%에서 1단위 = 1px)이고,
`x`/`y`는 왼쪽 위 모서리이며 `y`는 아래로 커져요. 순수한 JSON이고, API가 저장하고 에이전트가 읽는 형식이에요.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

유형: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw`(펜), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. 공통 필드: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, 텍스트(`text fontSize font bold italic align valign
color`), 구조(`groupIds frameId locked hidden name link meta`). 유형별 필드: `points`, `start`/`end`
(바인딩), `route`, `startHead`/`endHead`(선), `preset`(프레임), `src`(이미지: 미디어 라이브러리 파일만),
`icon`, `cells`/`header`(표), `chart`, `card {kind,id}`. 모든 필드는 쓸 때 검증되고 범위가 조정돼요.
알 수 없는 필드는 버려지고, `null`은 선택 필드를 제거해요. `version`과 `seed`는 서버가 지정해요.

한도: 보드당 요소 5,000개, 요청당 작업 1,000개, 텍스트 10,000자, 스트로크당 점 4,000개, 표 셀 400개,
차트 값 200개, 이미지당 8 MB.

## API

모든 경로는 `canvas` 영역 아래에 있어요. `X-Location-Id`(또는 `?locationId=`)로 다른 곳과 똑같이 하위 계정을
선택해요. 접근 권한의 세부 사항: 소유자 > 편집 > 보기, 위 내용을 참고해 주세요.

| Method | Path | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | 보드 목록(+ 읽지 않은 @멘션) / 만들기(`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | 템플릿 목록 · 나를 멘션한 미해결 댓글 · 미디어 라이브러리의 이미지 |
| GET / PATCH / DELETE | `/api/canvas/:id` | 읽기(`?outline=1&svg=1`) / 이름 변경, 설정, `team_access` / 삭제 |
| POST | `/api/canvas/:id/duplicate` | 보드 복사 |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` – 요소 버전, 필드별 병합, 작업별 결과(`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | 에이전트용 간편 생성: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | 재연결 후 따라잡기 |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye`(사람의 스트림은 로그인이 끝나거나(로그아웃, 철회, 만료) 보드 접근 권한이 없어지면 종료돼요. 키나 MCP 연결의 스트림은 키가 삭제되거나 연결이 끊기면 종료돼요). 보드가 가득 찬 경우(시청자 200명): 스트림 대신 503 |
| POST | `/api/canvas/:id/presence` | 커서/선택(`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | 템플릿 / Mermaid 텍스트 / 자동 레이아웃 삽입 |
| POST | `/api/canvas/:id/cards` | 호출한 사람의 권한으로 실시간 카드 조회(`refs: [{kind,id}]`) |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | 렌더링(`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | 같은 기능이며 미디어 라이브러리에 저장(`src`, `url`, `id` 반환) |
| POST | `/api/canvas/:id/media` | 이미지 업로드(`data:` URL, PNG/JPEG/GIF/WebP, ≤ 8 MB, 내용 검사) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | 보드를 볼 수 있는 사람 / 사람별 역할 설정(소유자) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | 공개 링크(소유자) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | 버전 |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | `element_id`, `x`/`y`, `parent_id`, `mentions`가 있는 댓글 |
| POST | `/api/canvas/:id/convert` | 메모 → 작업/거래(`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | 워크플로 → 다이어그램, 순서도 → 워크플로 초안, 프레임 → 퍼널 페이지 |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | 공개 읽기 전용 페이지와 그 JSON(로그인 없음) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Android 앱용: 볼 수 있는 모든 하위 계정의 보드를 SVG로 렌더링 |

**동시성:** 모든 요소에는 `version`이 있어요. 변경 내용은 필드별로 병합돼요(필드마다 마지막에 쓴 쪽이 우선).
`baseVersion`을 쓰면 경합에서 진 쓰기가 병합된 요소와 함께 `conflict` 결과로 돌아오고, `strict: true`를 쓰면
서버가 오래된 쓰기를 거부해요. 삭제된 요소는 삭제 표시를 남기므로 늦게 도착한 업데이트가 되살리지 못해요.
되살리는 것은 `add`(실행 취소)뿐이에요.

<a id="security"></a>
## 보안

* 텍스트는 **절대** 마크업으로 출력되지 않아요. SVG와 PDF는 이스케이프된 값만으로 만들어요. 링크는
  `http(s)://`와 `/app/…`로 제한되고, 이미지는 미디어 라이브러리(`/uploads/<file>`)에서만 가져오며,
  SVG 엔드포인트는 엄격한 `Content-Security-Policy`를 보내요.
* 모든 경로는 하위 계정으로 필터링돼요. 다른 하위 계정의 보드, 댓글, 링크, 버전은 보이지 않아요
  (테넌트 격리 테스트의 일부예요). 실시간 카드는 호출한 사람의 영역 권한을 사용해요.
* 공개 링크는 추측할 수 없는 토큰이에요(SHA-256만 저장). 철회할 수 있고, 읽기 전용이며, 실시간
  CRM 데이터를 숨겨요. 페이지는 외부 리소스를 불러오지 않고 엄격한 `Content-Security-Policy`를 사용해요.
* 에이전트는 키 또는 사용자의 하위 계정과 권한에 묶여 있어요. 변경 내용은 감사 로그에 나타나요
  (`canvas.edit`, 편집하는 동안 사람과 보드당 10분에 최대 한 줄).

<a id="phones-tablets-and-the-android-app"></a>
## 휴대폰, 태블릿, Android 앱

편집기는 터치와 펜에 맞게 만들어졌어요. 손가락 하나로는 (도구를 선택한 상태에서) 그리거나 (선택 도구에서) 이동하고,
두 손가락으로는 이동과 확대/축소를 해요. 길게 누르면 컨텍스트 메뉴가 열리고, 패널은 하단 시트가 되며, 도구 모음은
스크롤 가능한 바가 돼요. Android 앱 안에서는 나머지 웹 앱과 똑같이 앱의 WebView에서 실행돼요(`/app/canvas`가
거기서 열려요). 네이티브 목록과 미리보기를 위해 앱 API가 `GET /api/mobile/canvases`(볼 수 있는 하위 계정의 모든 보드,
`access`, `web_url`, `svg_url` 포함)와 `GET /api/mobile/canvases/:id/svg`(렌더링된 보드 그림, `?theme=dark`,
`?max=<px>`)를 제공해요. 기기 토큰과 사용자의 권한을 사용해요.
