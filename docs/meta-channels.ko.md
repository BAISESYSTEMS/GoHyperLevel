[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · **한국어** · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

# WhatsApp, Messenger & Instagram

WhatsApp Business(Cloud API), Facebook Messenger, Instagram Direct의 메시지가 이메일, SMS, 실시간 채팅과 함께 **대화**에 바로 들어와요. 하위 계정마다 자체 번호 하나와 [Instagram 계정이 연결된 페이지 하나 이상](#multiple-pages-and-instagram-accounts)을 연결할 수 있어요.

- **받은편지함:** 모든 대화와 메시지에 채널 아이콘이 표시되고, 채널별 필터가 있어요. 이미지, 음성 메시지, 동영상, 문서는 메시지 안에서 바로 볼 수 있고, 위치는 지도 링크로 표시돼요. 상태는 *전송됨 → 전달됨 → 읽음*(또는 이유와 함께 *실패*)으로 보여요.
- **답장:** 입력란에 *WhatsApp*, *Messenger*, *Instagram* 탭이 표시돼요. 입력란에서 24시간 창이 열려 있는지 확인할 수 있어요. 창이 닫힌 뒤에는 WhatsApp에서 승인된 **템플릿**을 사용해요(미리보기, 자리표시자 입력).
- **연락처:** WhatsApp 발신자는 전화번호(E.164, 연락처 모듈과 같은 형식)로 찾아 연결해요. 기존 연락처를 그대로 쓰고 이름은 바꾸지 않아요. Messenger/Instagram 발신자는 Meta 프로필의 이름(Meta가 제공하는 범위 안에서)과 태그 `messenger` 또는 `instagram`이 붙은 연락처로 만들어지고, 앱이 PSID/IGSID → 연락처 매핑을 기억해요.
- **자동화:** 트리거 “메시지 수신됨”에서 채널 *WhatsApp/Messenger/Instagram*을 선택할 수 있어요. 액션은 **“WhatsApp 전송”**이에요(24시간 창 안에서는 텍스트, 그 밖에는 템플릿으로 보내거나, 항상 둘 중 하나로 보내요. `{{contact.first_name}}` 같은 자리표시자를 쓸 수 있어요). “STOP”을 받으면 “연락 금지”로 설정돼요.
- **API & MCP:** `channel: whatsapp|messenger|instagram`을 지정한 `POST /api/messages`, 템플릿은 `POST /api/messages/meta`를 사용해요. MCP 도구는 `ghl_send_message`(모든 채널), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`예요.

전제 조건: HyperLevel을 공개 **https** 주소(`PGHL_BASE_URL`)로 접속할 수 있어야 해요. 그렇지 않으면 Meta가 메시지를 전달하지 못해요.

<a id="1-create-the-meta-app"></a>
## 1. Meta 앱 만들기

1. [business.facebook.com](https://business.facebook.com)에 비즈니스 포트폴리오를 준비해 주세요(더 높은 한도를 위해 나중에 인증해 주세요).
2. [developers.facebook.com](https://developers.facebook.com/apps)에서 **Create app** → 사용 사례 *Other* → 유형 **Business**를 선택하고 비즈니스 포트폴리오에 연결해요.
3. **App settings → Basic:** **앱 시크릿**을 복사해요. HyperLevel의 **설정 → 채널 → 앱 시크릿**에 입력해요. 이 값이 없으면 HyperLevel은 메시지를 받지 않아요. 모든 전달은 서명 `X-Hub-Signature-256`으로 검증해요.

## 2. WhatsApp Business

1. 앱에서 **Add product → WhatsApp**을 선택해요. **WhatsApp → API Setup**에서 내 번호를 추가해요(테스트할 때는 테스트 번호를 사용해도 돼요). 이 번호는 일반 WhatsApp 앱에서 동시에 사용하고 있으면 안 돼요.
2. 같은 화면에서 **전화번호 ID**(*Phone number ID*, 전화번호 자체가 아니에요)와 **WhatsApp Business 계정 ID**(*WhatsApp Business Account ID*)를 복사해요.
3. **영구 토큰**을 만들어요(API 페이지의 토큰은 24시간 후에 만료돼요).
   - Business settings → **Users → System users** → *Add*(역할 Admin).
   - *Assign assets*: 앱과 WhatsApp 계정(전체 제어).
   - *Generate new token*: 앱을 선택하고, 만료 **Never**, 권한 `whatsapp_business_messaging`과 `whatsapp_business_management`를 선택해요.
4. HyperLevel의 **설정 → 채널**에서 전화번호 ID, 계정 ID, 토큰을 입력하고 → **저장** → **연결 테스트**를 선택해요(표시 이름, 번호, 품질 등급이 표시돼요).
5. **웹훅:** 앱의 **WhatsApp → Configuration → Edit webhook**에서 **콜백 URL**(`https://<domain>/hooks/meta/<locationId>`)과 HyperLevel의 **Verify 토큰**을 입력하고 → *Verify and save*를 선택해요. 그런 다음 웹훅 필드 **`messages`**를 구독해요.
   또는 HyperLevel의 **“Meta에서 웹훅 구독”**을 사용하면 이 WhatsApp 계정에만 콜백 URL이 설정되고(웹훅 오버라이드) 앱이 계정에 구독돼요. 이때도 앱에서 `messages` 필드는 구독해야 해요.
6. 앱을 **Live**로 전환해요. 개발 모드에서는 등록된 테스트 번호로만 메시지가 가요(오류 “not allowed to send to this number”).
7. **WhatsApp Manager**에서 결제 수단을 추가하고 **템플릿**을 만들어요(카테고리 Marketing, Utility, Authentication). 승인된 템플릿은 몇 분 뒤에 HyperLevel에 표시돼요(목록은 5분간 캐시돼요). 텍스트 헤더, 이미지/동영상/문서 헤더(https 링크로), 자리표시자 `{{1}}` 또는 이름 있는 `{{vorname}}`, 그리고 답장, 전화, 링크 버튼을 지원해요.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger와 Instagram Direct

1. Facebook 페이지는 비즈니스 포트폴리오에 속해 있어야 하고, Instagram 프로페셔널 계정은 그 페이지에 연결되어 있어야 해요. Instagram 앱에서 **설정 → 메시지 및 스토리 답글 → 연결된 도구 → 메시지 액세스 허용**을 선택해요.
2. 앱에서 **Add product → Messenger**를 선택해요(Instagram은 *Facebook Login*을 사용하는 **Instagram**도 추가해요).
3. **페이지 토큰:** 시스템 사용자에게 페이지를 자산으로 할당하고, `pages_messaging`, `pages_manage_metadata`, `pages_show_list`, Instagram의 경우 `instagram_basic`과 `instagram_manage_messages` 권한으로 토큰을 생성해요(만료 *Never*).
4. **페이지 ID**(페이지 → About → Page transparency)와 **Instagram 계정 ID**(Graph API Explorer에서: `GET /<page-id>?fields=instagram_business_account`)를 토큰과 함께 HyperLevel에 입력하고 → 저장 → 연결 테스트를 선택해요.
5. **웹훅:** **Messenger → Settings → Webhooks**(객체 *Page*)와 객체 **Instagram**에 같은 콜백 URL과 같은 Verify 토큰을 입력해요. 필드는 `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads`예요(선택 사항으로 `message_reactions`).
6. 페이지가 앱을 구독해야 해요. HyperLevel의 **“Meta에서 웹훅 구독”**이 이를 처리해요(`POST /<page-id>/subscribed_apps`). 앱의 Messenger 설정에서 “Add page”를 사용해도 돼요.
7. 임의의 사용자가 보내는 메시지를 받으려면 `pages_messaging`과 `instagram_manage_messages`에 대한 **앱 검수**(Advanced Access)가 필요해요. 그 전에는 앱에서 역할이 있는 사용자와만 작동해요.

이름은 Meta 프로필에서 가져와요(`first_name/last_name` 또는 `name/username`). 권한이 없으면 연락처 이름이 “Messenger 연락처” 또는 “Instagram 연락처”가 되고, 나중에 변경할 수 있어요.

## Multiple pages and Instagram accounts

하위 계정 하나에 **Facebook 페이지 여러 개**(각각 Instagram 계정 연결)를 연결할 수 있어요. 예를 들어 지점이나 브랜드마다 페이지 하나를 둘 수 있어요. **설정 → 채널 → 페이지 및 Instagram 계정** → *+ 다른 페이지*에서 페이지 ID, 필요하면 Instagram 계정 ID, 그리고 **이** 페이지의 토큰을 입력해요. *연결 테스트*는 모든 페이지의 이름과 사용자 이름을 읽고, *Meta에서 웹훅 구독*은 모든 페이지를 구독해요.

- **수신:** 모든 메시지는 페이지 ID 또는 Instagram 계정 ID(웹훅의 `entry.id`)로 올바른 페이지에 배정돼요. 같은 앱 시크릿을 쓰는 여러 하위 계정 사이에서도 마찬가지예요.
- **받은편지함:** 페이지가 둘 이상이면 메시지에 페이지가 하위 채널로 표시되고(“Messenger · Branch North”, “Instagram · @brand”), 입력란에는 답장이 어느 페이지로 나가는지 표시돼요.
- **답장:** Facebook은 페이지마다 별도의 사용자 ID(PSID/IGSID)를 부여해요. HyperLevel은 상대가 어느 페이지에 썼는지 기억하고 **그 페이지의 토큰**으로 답장해요. 페이지를 제거하면 그 페이지의 연락처에는 더 이상 답장할 수 없어요(오류 “… is no longer connected”).
- **마이그레이션:** 기존의 단일 페이지는 업데이트 중에 자동으로 목록의 첫 번째 페이지가 됐고(마이그레이션 `002-pages`), 그 연락처도 계속 이 페이지에 배정돼요. `PUT /api/settings/meta`의 `page_id`, `page_token`, `ig_account_id` 필드는 지금도 이 첫 번째 페이지를 편집해요.
- [Facebook 리뷰](reputation.md)는 페이지 중 하나를 선택하고, [받은편지함의 댓글](social-comments.md)은 댓글이 달린 게시물의 페이지 토큰으로 답글을 보내요. [댓글 → DM](comment-to-dm.md)은 첫 번째 페이지로 작동해요.

<a id="comments-under-posts-comment-to-dm"></a>
## 게시물 댓글(댓글 → DM)

같은 연결로 [댓글 → DM](comment-to-dm.md)도 사용할 수 있어요. Instagram 게시물, 릴스, Facebook 게시물의 댓글에 키워드가 나타나면 HyperLevel이 공개 답글을 달고 링크가 담긴 메시지를 비공개로 보내요. 이를 위해 웹훅에서 Instagram `comments`와 페이지 `feed`를 추가로 구독하고(*댓글 → DM* 페이지의 *댓글 구독* 버튼이 API로 처리해 줘요), 권한 `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`가 필요해요. 다른 사람의 계정에는 앱에 Advanced Access(앱 검수)가 필요해요. 자세한 내용은 가이드를 참고해 주세요.

<a id="one-meta-app-for-several-sub-accounts"></a>
## 하나의 Meta 앱으로 여러 하위 계정 사용하기

Meta 앱은 제품당 콜백 URL을 **하나**만 가질 수 있어요. 방법은 두 가지예요.

- **고객마다 별도 앱:** 각 앱에 자체 `…/hooks/meta/<locationId>`를 입력해요.
- **에이전시 앱 하나:** 모든 하위 계정에 **같은 앱 시크릿**을 입력하고, 이 하위 계정 중 아무거나 하나의 콜백 URL을 앱에 입력해요. HyperLevel은 전화번호 ID, 페이지 ID, Instagram ID로 각 메시지를 올바른 하위 계정에 배정해요(앱 시크릿이 같은 하위 계정 사이에서만). WhatsApp은 “Meta에서 웹훅 구독”이 어차피 WhatsApp 계정마다 별도의 주소를 설정해요.

어떤 하위 계정에도 속하지 않는 ID로 온 메시지는 무시돼요. 이 안내는 **설정 → 채널**에 표시돼요.

<a id="24-hour-window-and-costs"></a>
## 24시간 창과 비용

- **창:** 자유 텍스트는 연락처가 마지막으로 메시지를 보낸 뒤 24시간 이내에만 보낼 수 있어요. WhatsApp은 창이 닫힌 뒤(그리고 첫 메시지)에는 **승인된 템플릿**만 사용할 수 있어요. Messenger와 Instagram은 창이 닫히면 아무것도 보낼 수 없어요(메시지 태그는 여기서 지원하지 않아요). HyperLevel은 전송 전에 이를 확인하고 입력란에 상태를 표시해요.
- **WhatsApp은 비용이 들어요:** Meta는 템플릿에 대해 카테고리(Marketing, Utility, Authentication)와 수신자의 국가별로 요금을 청구해요. 예전에는 24시간 대화당이었지만 지금은 템플릿 메시지당이에요. 창 안에서의 답장은 현재 무료예요. 최신 요금: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger와 Instagram은 무료예요.

<a id="what-the-app-stores"></a>
## 앱이 저장하는 정보

- ID는 일반 텍스트로, **토큰과 앱 시크릿은 암호화**해서 저장해요(데이터 폴더의 서버 키를 사용한 AES-256-GCM). 이 값들은 브라우저로 반환되지 않아요. 서버 키를 바꾸면 토큰을 다시 입력해야 해요.
- 메시지는 일반 메시지 테이블에 저장되고(`channel` = `whatsapp`/`messenger`/`instagram`), Meta 메시지는 하나당 한 번만 저장돼요(오류가 나면 Meta가 여러 번 전달해요).
- 미디어는 참조로만 저장해요. HyperLevel은 WhatsApp 파일을 볼 때만 Graph API로 가져오고(Meta는 30일간 보관해요), Messenger/Instagram 첨부파일은 Meta CDN 링크로 가져와요. 이때 토큰은 Meta 자체 서버로만 전송돼요.
- WhatsApp Business 앱, Meta Business Suite, Instagram에서 직접 작성한 메시지는 표시되지 않아요(Meta가 보내지 않거나 “echo”로만 보내는데, 이는 무시돼요).

<a id="troubleshooting"></a>
## 문제 해결

| 메시지 | 원인 |
| --- | --- |
| Meta: “Callback URL could not be verified” | Verify 토큰을 잘못 복사했거나, https로 주소에 접속할 수 없거나, 프록시가 `/hooks/`를 차단하고 있어요 |
| 수신 메시지가 없고 “Nothing received yet”가 표시돼요 | `messages` 필드를 구독하지 않았거나, 페이지를 구독하지 않았거나, 앱이 개발 모드예요 |
| 서버 로그에 401 “Invalid signature” | HyperLevel의 앱 시크릿이 앱과 일치하지 않아요 |
| “Access token invalid or expired” | 단기 토큰을 사용했어요. 시스템 사용자의 영구 토큰을 입력해 주세요 |
| “Outside the 24-hour window” | 템플릿을 보내거나 연락처가 메시지를 보낼 때까지 기다려 주세요 |
| “Recipient is not allowed as a test number” | 앱이 아직 개발 모드예요 |
| “…to unknown ID … ignored” | 설정에서 전화번호 ID/페이지 ID/Instagram ID를 확인해 주세요 |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

추가 엔드포인트: `GET /api/messages/meta/status?contact_id=`(채널, 수신자, 창 상태, `via` = 답장에 쓰는 페이지), `GET /api/messages/meta/media/:messageId`(수신 메시지의 파일), `GET/PUT/DELETE /api/settings/meta`(`pages` 포함), `GET/POST /api/settings/meta/pages`(`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. 공개: `GET/POST /hooks/meta/:locationId`(Meta 웹훅).
