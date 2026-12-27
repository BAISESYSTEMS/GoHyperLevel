[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · **한국어** · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# 이메일 디자이너 (드래그 앤 드롭)

> 독일어로 된 기성 템플릿 60개가 **템플릿 갤러리**에 있어요. A/B 테스트, 세그먼트, 전달률은 [이메일 마케팅](email-marketing.md)에서 설명해요.

GoHighLevel에서 하던 방식 그대로 이메일을 디자인해요. 왼쪽의 블록을 캔버스에 끌어다 놓고, 오른쪽에서 조정하면 끝이에요. 디자이너는 다음 위치에서 사용할 수 있어요.

- **캠페인** → 캠페인 열기 → *콘텐츠* → **이메일 디자이너로 디자인**,
- **캠페인 → 템플릿** → 템플릿(이메일) → **이메일 디자이너로 디자인**,
- **자동화** → 단계 **이메일 전송** → **이메일 디자이너로 디자인**.

[간단 모드](theming.md#einfach-modus)에서는 블록의 정렬, 간격, 색상, 글자 크기(버튼은 색상, 모서리, 전체 너비도, 이미지는 너비), 섹션의 배경과 간격, 이메일 전체의 모양이 **화면 스타일** 아래에 있어요. 기본값과 다르게 하고 싶을 때 열어 보세요.

일반 텍스트 이메일과 HTML 이메일은 예전처럼 그대로 쓸 수 있어요. *텍스트로 작성*을 선택하면 디자인이 다시 꺼져요. 별도의 로그인 정보는 필요 없어요. 이메일은 **설정 → 이메일 및 SMS**에서 설정한 발송 방식으로 나가요(SMTP가 없으면 이메일은 저장만 돼요).

<a id="using-the-designer"></a>
## 디자이너 사용하기

| 영역 | 사용할 수 있는 기능 |
| --- | --- |
| 왼쪽: 블록 | **레이아웃**(열이 1개, 2개, 3개인 섹션), **콘텐츠**: 제목, 텍스트, 이미지, 버튼, 구분선, 여백, 소셜 미디어, 동영상, HTML, 푸터. 끌어다 놓아요(탭하면 선택한 항목 뒤에 삽입돼요). **내 섹션**: 저장해 두고 다시 쓸 수 있는 섹션. **템플릿**: 시작용 템플릿 6개(뉴스레터, 프로모션, 이벤트 초대, 리뷰 요청, 환영, 심플한 편지). |
| 가운데: 캔버스 | 블록을 옮겨요(열과 섹션 사이에서도 가능). 섹션은 핸들로 끌어요. 블록/섹션의 도구 모음: 위로, 아래로, 복제, 삭제. |
| 오른쪽: 설정 | 블록마다 내용과 모양(간격, 정렬, 색상, 글자 크기), 섹션마다 열 분할(50/50, 33/67, 67/33, 33/33/33), 배경, 안쪽 여백. 아무것도 선택하지 않으면 너비(기본 600px), 배경, 콘텐츠 색상, 글꼴, 텍스트 및 링크 색상, 미리보기 텍스트(프리헤더), 검사(오류/안내)가 나와요. **자리표시자 삽입**은 커서 위치에 `{{contact.first_name}}` 같은 자리표시자를 넣어요. |
| 상단 | 제목, 실행 취소/다시 실행(Ctrl+Z / Ctrl+Y), 데스크톱/휴대폰, **미리보기**(샘플 데이터 “Max Mustermann” 사용), **텍스트**(텍스트 버전), **테스트**(주소 하나로 보내는 테스트 이메일, 제목에 `[TEST]` 추가), 저장, ✕ 또는 Esc로 닫기. Del은 선택한 블록을 삭제해요. |

텍스트 블록은 **굵게**(`**bold**`), *기울임*(`*italic*`), 링크(`[text](https://…)`), 목록(줄 시작이 `- ` 또는 `1. `)을 지원해요. 도구 모음에서 삽입할 수 있어요. 이미지는 업로드한 파일(또는 주소)에서 가져와요. 동영상 블록은 동영상으로 연결되는 썸네일을 보여줘요(YouTube는 자동).

**푸터:** 회사 이름, 주소(기본값은 *설정 → 회사*의 `{{location.address}}`), 안내 문구, 수신거부 링크, 선택 사항인 **설정 링크**(텍스트는 자유롭게 정할 수 있어요. 직접 입력하지 않으면 [설정 센터](consent.md)가 연결된 경우 전송 시 “Abmelden”(수신거부) 옆에 “Einstellungen”(설정)이 추가돼요). **캠페인에서는 푸터가 필수예요.** 푸터가 없거나 주소가 없으면 전송이 시작되지 않아요. 템플릿이나 워크플로 이메일에 푸터가 없으면 회사, 주소, 수신거부 링크가 들어간 작은 푸터가 자동으로 덧붙여져요.

<a id="what-happens-when-you-save"></a>
## 저장하면 일어나는 일

디자인은 텍스트와 함께 JSON(`design`)으로 저장돼요. **서버**가 이것을 다음으로 변환해요.

- 완성된 HTML(`body`, `is_html = 1`): 인라인 스타일이 적용된 테이블 레이아웃, Outlook 버튼(VML), 휴대폰에서 세로로 쌓이는 열, 다크 모드 힌트, 대체 텍스트, 이스케이프된 텍스트, `http(s)`, `mailto:`, `tel:` 링크만 허용, 스크립트/양식/iframe이 없는 HTML 블록,
- 디자인에서 만든 텍스트 버전(`body_text`)(링크는 “텍스트 (주소)”, 버튼은 “라벨: 주소”).

자리표시자는 HTML에 그대로 남고, 전송할 때 수신자별로 바뀌어요(값은 HTML에 안전하게 처리돼요). 개인별 수신거부 링크는 저장된 HTML에 `%%unsubscribe_url%%`로 저장되고 전송할 때 채워져요. 텍스트에서는 `{{unsubscribe_url}}`로 직접 연결할 수 있어요. 열람/클릭 추적과 트리거 링크는 다른 모든 이메일과 똑같이 작동해요.

서버가 렌더링하기 때문에 API, MCP, 워크플로는 항상 완성된 HTML을 보내요. 디자인에 대해 아무것도 알 필요가 없어요.

## API

`POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id`의 필드, 그리고 워크플로 단계 `send_email`(`steps` 안)의 필드예요.

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- 블록 유형: `heading`(`text`, `level` 1–3), `text`(`text`), `image`(`src`, `alt`, `href`, `width`), `button`(`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider`(`color`, `thickness`, `width` %), `spacer`(`height`), `social`(`variant: icons|text`, `items: [{network, url}]`, 네트워크: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video`(`url`, `thumbnail`, `caption`, `alt`), `html`(`html`), `footer`(`company`, `address`, `text`, `unsubscribeLabel`). 블록별 `style`: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- 빠진 값은 기본값으로 채워지고, 색상은 `#rgb`/`#rrggbb` 형식이어야 하며, 숫자는 허용 범위로 조정돼요. 알 수 없는 블록 유형은 400을 반환해요.
- 응답에는 `design`(정리된 상태), `body`(HTML), `body_text`가 들어 있어요. `design: null`을 보내면 일반 이메일로 돌아가요. `design` 없이 새 `body`를 보내도 디자인은 버려져요.
- `GET /api/templates/:id`는 디자인을 포함한 템플릿을 반환해요.

디자이너 주변 엔드포인트예요.

| 엔드포인트 | 용도 |
| --- | --- |
| `GET /api/email-builder/starters` | 시작용 템플릿 `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | 저장하지 않고 HTML, 텍스트, 검사 결과 `issues: [{level: error\|warning, text}]` 반환 |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | 테스트 이메일(자리표시자는 샘플 또는 연락처 데이터로 채워지며, 10분당 최대 20개) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | 저장된 섹션 `{name, section}` |

MCP: `ghl_list_email_templates`(템플릿 + 시작용 템플릿)와 `ghl_save_email_template`(`name`, `subject`, `body` 또는 `design` 또는 `starter`).

권한: 모든 기능은 *캠페인 및 템플릿* 아래에 있어요. 시작용 템플릿과 섹션은 하위 계정의 모든 로그인 사용자가 읽을 수 있어요(워크플로 편집기 포함).
