[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · **한국어** · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# 성장: 어트리뷰션, 제휴 파트너, 광고 보고서

함께 동작하는 세 가지 모듈이에요.

- **어트리뷰션** – 리드, 고객, 매출이 어디에서 오는지 알려 줘요 (UTM, gclid/fbclid, 리퍼러, 진입 페이지). 연락처에 첫 접점과 마지막 접점이 기록되고, 소스, 캠페인, 퍼널별로 보고서를 볼 수 있어요. Google Analytics와 Meta 픽셀 없이 모두 자체 서버에서 처리해요.
- **제휴 매니저** – 파트너가 자신의 링크(`?ref=<code>`)로 홍보하고, 판매에 대한 수수료를 받으며, 작은 파트너 영역에서 자신의 수치를 확인해요.
- **광고 보고서** – Meta Ads와 Google Ads의 지출, 클릭, 리드를 매일 읽기 전용으로 가져와요. 어트리뷰션과 연결해 리드당 비용(CPL)과 ROAS를 계산해요. 원하면 Conversions API로 리드와 구매를 Meta에 다시 보고할 수 있어요.
- **광고 관리자** – HyperLevel 안에서 바로 Meta와 Google Ads 캠페인을 만들고(일시중지 상태, 점검과 확인 포함) 관리해요. 리드 광고의 리드는 연락처로 가져와요. 관리자가 UTM 파라미터를 자동으로 설정하고, 수치는 같은 광고 보고서에 표시돼요. [docs/ads-manager.md](ads-manager.md)를 참고해 주세요.

메뉴: **어트리뷰션** (*마케팅* 아래)과 **제휴 파트너** (*매출* 아래). 권한: 보고서는 *대시보드* 영역에, 트래킹과 광고 계정 설정은 *설정*에, 제휴 파트너는 *청구서 및 제품*에 속해요.

<a id="attribution"></a>
## 어트리뷰션

<a id="what-is-captured"></a>
### 수집되는 정보

| 위치 | 방식 |
| --- | --- |
| 퍼널 및 웹사이트 페이지 | 서버가 요청마다 UTM 파라미터(`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), 클릭 ID(`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), 제휴 코드(`ref`), 리퍼러를 읽어요. 페이지는 서명된 방문자 토큰을 받고, 양식, 삽입된 예약, 구매 링크, 실시간 채팅이 이 토큰을 함께 전달해요. |
| 구매 링크 `/buy/…` | 퍼널 페이지와 같아요. 토큰이 Stripe Checkout을 거쳐 구매까지 이어져요 |
| 양식 `/f/…` | 양식이 있는 페이지의 UTM 파라미터 |
| 예약, 실시간 채팅 | 토큰 또는 예약이나 채팅이 실행되는 페이지의 주소 |
| 다른 웹사이트 (WordPress 등) | *어트리뷰션 → 트래킹 및 광고 계정*의 스크립트 사용 (아래 참고) |

UTM이 없으면 이렇게 분류해요. 클릭 ID가 있으면 광고 플랫폼의 소스(`google / cpc`, `facebook / social` …), 알려진 검색 엔진이면 `organic`, 소셜 네트워크면 `social`, 다른 웹사이트면 `referral`, 아무 정보도 없으면 `(direkt)`예요. UTM이 없는 제휴 링크는 `affiliate / affiliate`로 표시돼요.

**연락처**(카드 *유입 경로*)에서 캠페인, 퍼널, 시간이 포함된 첫 접점과 마지막 접점을 볼 수 있고, 그 아래에 전체 기록이 있어요. “마지막 접점”은 전환 직전의 마지막 *직접 방문이 아닌* 방문이에요 (처음에 Google로 들어왔다가 나중에 주소를 직접 입력해도 Google로 집계돼요).

<a id="report"></a>
### 보고서

*어트리뷰션 → 보고서*: 기간(7/30/90일과 “1년” 포함), **소스**, **소스 / 매체**, **캠페인**, **퍼널** 기준으로 묶고, **첫** 접점 또는 **마지막** 접점으로 귀속해요. 행마다 신규 리드(해당 기간에 만든 연락처), 성사된 거래와 거래 금액(성사된 날짜 기준), 결제 고객과 매출(Stripe 포함 결제된 청구서, 결제일 기준)이 나와요. **CSV**는 표를 다운로드해요 (BOM 포함, Excel에서 움라우트가 깨지지 않고 열려요).

데이터가 없는 연락처(가져오기, 수동 입력, 동의 없음)는 `(unbekannt)`로 표시돼요.

<a id="filtering-contacts--smart-lists"></a>
### 연락처 필터링과 스마트 리스트

**연락처**에는 (데이터가 생기는 즉시) 소스와 캠페인 필터가 있고, 첫 접점 또는 마지막 접점만 선택할 수 있어요. `(ohne Herkunft)`는 데이터가 없는 연락처를 보여 줘요. “필터 저장”으로 스마트 리스트를 만들 수 있고, 그 스마트 리스트로 보내는 캠페인은 같은 필터를 사용해요. API로는 `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`를 사용해요.

<a id="utm-parameters-in-ads"></a>
### 광고의 UTM 파라미터

- **Meta Ads** (광고 → *URL 파라미터*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (계정 → *추적 템플릿*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – 자동 태깅(`gclid`)은 함께 켜 둬도 돼요.

광고 보고서에서는 `utm_campaign`이 **캠페인 이름** 또는 **캠페인 ID**와 일치해야 해요 (대소문자는 상관없어요).

<a id="embedding-other-websites"></a>
### 다른 웹사이트에 삽입

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

이 스크립트(*트래킹 및 광고 계정*에서 바로 복사할 수 있어요)는 방문을 `/api/public/attribution/<locationId>/touch`에 보고해요. 토큰은 동의가 있을 때만 **이** 웹사이트의 자체 쿠키에 저장하고, 양식(`/f/`), 예약(`/book/`), 구매 링크(`/buy/`)로 연결되는 링크와 iframe에 토큰을 붙여요. 실시간 채팅도 이 토큰을 읽어요.

쿠키 배너의 동의:

```js
window.pghlConsent = true;        // 스크립트보다 먼저 또는 나중에:
pghl.consent(true);               // 동의, 쿠키가 설정돼요
pghl.consent(false);              // 거부, 쿠키가 삭제돼요
// 또는 배너가 쿠키 pghl_consent=1(동의) 또는 0(거부)을 설정해요
```

<a id="consent-on-funnel-pages"></a>
### 퍼널 페이지의 동의

보안상 퍼널 페이지는 샌드박스에서 실행돼요. 페이지의 스크립트는 그곳에서 쿠키를 설정할 수 없어요. 그래서 다음 중 하나를 사용해요.

- **“퍼널 페이지에 ‘동의 / 아니요’ 안내를 직접 표시 (‘동의한 경우에만’일 때만)”**를 선택해요. 모든 퍼널 페이지 하단에 *동의 / 아니요* 선택이 있는 간단한 안내가 표시돼요 (“동의한 경우에만” 모드이고 아직 선택하지 않은 경우에만).
- 또는 직접 만든 배너에서 `<website>/pghl-consent?v=1`(동의) 또는 `?v=0`(거부)으로 연결해요. 돌아갈 경로는 `&r=/page`로 지정할 수 있어요 (같은 웹사이트의 경로만 가능). 앱 도메인에서는 경로가 `/p/<funnel>/pghl-consent`이고, 구매 링크는 `/a/consent?v=1&r=/buy/…`예요.
- **HyperLevel의 쿠키 배너**(*설정 → 동의 및 법적 고지 → 쿠키 배너*, [docs/consent.md](consent.md#cookie-banner-cmp))는 이 간단한 안내를 대신해요. 켜져 있으면 배너는 **하나만** 표시돼요. 방문자 쿠키 `pghl_vid`는 *통계* 또는 *마케팅*을 허용했을 때 설정되고, 선택 내용은 쿠키 `pghl_cmp`에 저장돼요 (`pghl_consent`는 축약형). 선택은 로그에도 기록돼요.

<a id="settings"></a>
### 설정

*어트리뷰션 → 트래킹 및 광고 계정 → 트래킹*:

| 설정 | 효과 |
| --- | --- |
| 유입 경로 수집 | 꺼짐 = 아무것도 수집하지 않아요 |
| 방문자 쿠키 | **동의한 경우에만** (기본), **항상** (자체 법적 근거가 있을 때만), **사용 안 함** |
| 쿠키 유효 기간 | 1~730일, 기본 90일 |
| 안내 배너 | 위 내용 참고 |

<a id="privacy-gdpr-tdddg"></a>
## 개인정보 보호 (GDPR, TDDDG)

- **제3자 추적은 없어요.** 제3자 스크립트를 불러오지 않고, 모든 데이터는 내 데이터베이스에 있어요.
- **쿠키 `pghl_vid`:** 임의의 ID예요 (이름과 이메일 없음). 퍼스트 파티, `HttpOnly`, `SameSite=Lax`이고 유효 기간을 조정할 수 있어요. 기술적으로 **필수는 아니며**, TDDDG 제25조(구 TTDSG)에 따라 동의가 필요해요. 그래서 “동의한 경우에만”이 기본값이에요. “항상”은 다른 법적 근거를 제대로 증명할 수 있을 때만 선택해 주세요.
- **쿠키 `pghl_consent`:** 선택(예/아니요)만 저장하고, 이를 위해 기술적으로 필요해요.
- **동의가 없으면** 기기에는 아무것도 저장되지 않아요. 토큰은 열려 있는 페이지 안에만 존재해요. 그 페이지에서 양식을 제출하면 *이번* 방문의 유입 경로가 새 연락처에 귀속돼요 (방문자가 양식과 함께 데이터를 보내요). 쿠키 없는 직접 방문은 기록이 남지 않아요.
- **거부는 거부예요:** `pghl_consent=0`이거나 Global Privacy Control이 켜져 있으면(`Sec-GPC: 1`, 명시적인 동의 없음) 방문을 전혀 수집하지 않아요.
- **데이터 최소화:** 진입 페이지와 리퍼러는 쿼리 문자열 없이 저장해요 (이메일이나 토큰이 들어 있는 경우가 있어요). 연락처가 되지 않은 방문은 쿠키 유효 기간이 지나면 앱이 삭제해요. 링크 미리보기와 크롤러는 무시해요.
- **삭제:** 연락처를 삭제하면 전체 유입 경로 기록도 함께 사라져요 (삭제권).
- **개인정보 처리방침** 문구 제안: *“어떤 광고나 웹사이트를 통해 방문하셨는지(캠페인 파라미터, 이전 페이지, 진입 페이지)를 자체 서버에 저장합니다. 동의하신 경우(GDPR 제6조 제1항 (a), TDDDG 제25조 제1항) 이를 위해 임의의 식별자가 담긴 자체 쿠키를 설정합니다 (유효 기간 90일). 데이터는 제3자에게 제공하지 않습니다.”* – Meta Conversions API와 제휴 프로그램을 사용한다면 해당 항목도 추가해 주세요.
- **Conversions API (Meta):** 이메일, 전화번호, 이름을 SHA-256 해시로, 그리고 클릭 ID를 Meta에 전송해요. 이는 Meta(미국, 공동 책임)로의 개인정보 이전에 해당하므로 **동의**와 개인정보 처리방침의 안내가 필요해요. 기본값은 꺼짐이에요. 켜면 Meta 광고를 통해 들어온 연락처 **이면서** “추적 및 쿠키 → 마케팅” 동의가 확인된(쿠키 배너 또는 수동 기록) 연락처만 전송돼요. Google Ads의 오프라인 전환과 같아요. 동의가 없으면 전환은 목록에 *차단됨*으로 표시돼요.
- **오프라인 전환 (Google Ads):** 클릭 ID(gclid/gbraid/wbraid), 값, 그리고 리드용 향상된 전환을 사용하면 이메일과 전화번호를 SHA-256 해시로 Google에 전송해요. HyperLevel은 “추적 및 쿠키 → 마케팅” 동의가 확인된 연락처만 업로드하고 (이벤트 시점과 업로드 직전에 확인), `consent.adUserData: GRANTED`로 보고해요. 개인정보 처리방침의 안내를 잊지 마세요. 설정 방법: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **광고 보고서**는 집계된 캠페인 수치만 읽어요. 개인정보는 없어요.
- **제휴 프로그램:** 정산을 위해 파트너의 이름, 이메일, 계좌 정보를 저장해요 (GDPR 제6조 제1항 (b)). 파트너는 추천한 고객의 이름이나 이메일을 볼 수 없고, 수수료의 날짜, 유형, 금액만 볼 수 있어요.

<a id="affiliate-manager"></a>
## 제휴 매니저

<a id="setup"></a>
### 설정

1. **제휴 파트너 → 프로그램 → + 프로그램**:
   - **수수료**: 순매출의 비율 또는 판매당 고정 금액,
   - **적용 기준:** 마지막 클릭 또는 첫 클릭,
   - **쿠키 유효 기간** (리드가 들어올 때 클릭이 최대 얼마나 오래되었어도 되는지. 방문자 쿠키 자체는 어트리뷰션 설정을 따르므로 거기서 최소한 같은 기간으로 설정해 주세요),
   - **구독 갱신** (반복 수수료 예/아니요),
   - **지급 기준 금액** (최소 금액), **보류 기간** (0 = 수동 승인, 그 외에는 N일 후 자동 승인. 예: 철회권을 위해 14일),
   - 파트너 링크의 **대상 링크** (비어 있으면 첫 번째 퍼널), 공개 가입, 즉시 활성화, 약관.
2. **가입 링크**(`https://<domain>/affiliate/<program>/join`)를 공유하거나 *제휴 파트너 → + 제휴 파트너*에서 파트너를 직접 만들어요. 모든 파트너는 `affiliate` 태그가 붙은 연락처로도 만들어져요.
3. 파트너는 이메일로 **파트너 영역** `https://<domain>/affiliate/<program>`에 로그인해요 (로그인 링크, 30분간 유효, 1회용, 별도 쿠키 사용. 관리자 및 멤버 로그인과는 분리돼요). 이를 위해 **설정 → 이메일 및 SMS**에서 SMTP 발송이 설정되어 있어야 해요. 제휴 파트너의 *로그인 링크 전송*으로 직접 보낼 수도 있어요.

파트너 영역에서는 개인 링크와 코드, 클릭, 리드, 판매, 수수료(미지급/승인됨/지급 완료), 수수료와 지급 목록, 자신의 지급 정보(IBAN 또는 PayPal)를 볼 수 있어요.

<a id="how-counting-works"></a>
### 집계 방식

- **클릭:** 활성 파트너의 `?ref=<code>`가 붙은 퍼널/웹사이트 페이지, 구매 링크, 또는 트래킹 스크립트가 있는 페이지로의 요청이에요. 같은 방문자 또는 같은 연결은 24시간 안에 최대 한 번만 집계돼요. 파트너가 마지막으로 로그인한 연결에서의 클릭은 집계되지 않아요. 클릭의 방문자 ID와 연결 해시는 이틀 후 삭제돼요. 클릭 자체(페이지, 리퍼러, 집계 여부)는 수치를 위해 남아요.
- **리드:** 방문자가 연락처가 되고(양식, 예약, 채팅, 구매) 쿠키 유효 기간 안에 파트너 클릭이 있는 경우예요. 한 번 추천된 사람은 계속 추천된 상태로 유지돼요.
- **본인 추천**(파트너와 같은 연락처 또는 같은 이메일)은 집계되지 않고 활동에 표시돼요.
- **수수료:** 추천된 고객의 결제된 청구서마다(수동으로 결제 처리, Stripe로 결제, 구매 링크로 구매) 수수료가 생성돼요 (상태 *미지급*). 구독 갱신(Stripe 구독, 반복 청구서)은 프로그램에서 허용한 경우에만 해당해요. 청구서 하나는 한 번만 집계돼요.
- **취소, 환불, 대변표:** Stripe 환불(`charge.refunded`, Stripe 웹훅에서 추가로 구독해 주세요), 취소된 청구서, 또는 청구서에 대한 **대변표 / 청구서 정정**이 있으면 → 미지급/승인된 수수료는 취소되고, 부분 환불이나 부분 대변표는 비례해서 줄어요 (대변표는 대변 처리된 순액에 비례해서. 결제 전에 이미 작성된 대변표는 수수료가 생성될 때 바로 반영돼요). 수수료가 이미 지급되었거나 미결 지급에 포함되어 있으면 그대로 두고, 음수 **차지백**이 생성되어 다음 지급에서 상계돼요. 지급된 금액보다 많이 차감되지는 않아요. 같은 금액에 대한 환불과 대변표는 이중으로 집계되지 않아요 (더 큰 차감이 적용돼요). 구독 해지는 이후의 수수료만 종료해요.

<a id="approving-and-paying-out"></a>
### 승인과 지급

1. *수수료* (필터 “미지급”) → 선택 → **승인** (또는 보류 기간 후 자동).
2. *지급* → **지급 만들기**: 합계가 지급 기준 금액에 도달한 파트너별로 승인된 모든 수수료를 묶어요.
3. **CSV**(IBAN/PayPal이 포함된 모든 미결 지급) 또는 **SEPA 파일**(`pain.001.001.03`, 다음 날 실행)을 다운로드해 온라인 뱅킹에 업로드해요. SEPA 파일에는 **설정 → 청구서**의 IBAN/BIC를 사용해요. PayPal 파트너는 CSV에만 들어 있어요.
4. 이체 후 **지급 완료**를 클릭해 주세요. 그러면 수수료가 *지급 완료*로 표시돼요.

그 밖에도 수동 입력(음수 포함)용 *대변표 / 보정*, 개별 수수료용 *취소 처리*가 있어요.

<a id="workflows"></a>
### 워크플로

트리거 **“새 제휴 파트너”**(`affiliate.created`)와 **“수수료 생성”**(`affiliate.commission_created`)이 있고, `contactId`는 각각 파트너의 연락처예요 (예: 환영 이메일, “수수료를 받았어요”). 데이터: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` 또는 `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## 광고 보고서 (Meta Ads, Google Ads)

*어트리뷰션 → 트래킹 및 광고 계정*. 모든 키는 암호화되어 저장되고 브라우저로 다시 전송되지 않아요. 앱은 매일 최근 7일(처음에는 30일)을 가져와요. 플랫폼이 수치를 나중에 소급해서 수정하기 때문이에요. “30일 가져오기”와 “지금 가져오기”는 언제든 사용할 수 있어요.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *사용자 → 시스템 사용자*에서 시스템 사용자를 만들고(직원 역할이면 충분해요), **광고 계정**을 배정해요 (권한 *광고 계정 보기*).
2. Meta 앱에서 **`ads_read`** 권한으로 *토큰 생성*을 하고, 만료는 “없음”으로 설정해요.
3. 앱에 **광고 계정 ID**(`act_1234567890` 또는 숫자만)와 **토큰**을 입력해요. “연결 테스트”는 최근 7일을 가져와요.

읽어 오는 것은 `GET /v23.0/act_<id>/insights`(캠페인 수준, 일별)예요. 지출, 노출, 클릭, 리드(액션 `lead`)가 포함돼요. API 버전은 필요하면 `PUT /api/ads/accounts/meta`의 `api_version`으로 변경할 수 있어요.

**Conversions API (선택):** 이벤트 관리자의 픽셀/데이터세트 ID를 입력하고 체크박스를 선택해요. 그러면 위의 토큰에도 데이터세트 접근 권한이 필요해요 (또는 별도의 CAPI 토큰을 입력해요. 이벤트 관리자 → 설정 → *액세스 토큰 생성*). 전송되는 것은 `Lead`(양식, 예약, 채팅에서의 첫 접촉)와 `Purchase`(결제된 모든 청구서, 금액 포함)이고, `action_source: system_generated`로 해시된 이메일/전화번호/이름, `external_id`, 그리고 있으면 `fbclid`의 `fbc`가 함께 전송돼요. 전환은 각각 정확히 한 번만 전송돼요 (`event_id` `lead_<contact>` / `purchase_<invoice>`). **테스트 코드**를 사용하면 *테스트 이벤트*에 표시돼요. “전송한 전환” 목록에서 상태와 오류를 볼 수 있어요. 개인정보 보호: 위 내용을 참고해 주세요.

### Google Ads

Google Ads API에는 네 가지가 필요해요. 한 번만 설정하면 이후에는 자동으로 동작해요.

1. **개발자 토큰:** Google Ads (관리자 계정/MCC) → *도구 → API 센터*. 자신의 계정에는 “Explorer”/“Basic” 액세스로 충분해요. 테스트 토큰은 테스트 계정만 읽을 수 있어요.
2. **OAuth 클라이언트:** [Google Cloud Console](https://console.cloud.google.com) → 프로젝트 만들기 → *Google Ads API* 사용 설정 → *API 및 서비스 → 사용자 인증 정보 → OAuth 클라이언트 ID* (유형 “웹 애플리케이션”, 승인된 리디렉션 URI `https://developers.google.com/oauthplayground`). 클라이언트 ID와 클라이언트 보안 비밀번호를 메모해 두세요.
3. **새로고침 토큰** (자체 로그인 양식 없이 수동으로): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → 톱니바퀴 아이콘 → *Use your own OAuth credentials* → 클라이언트 ID/보안 비밀번호 입력 → 왼쪽에 스코프 `https://www.googleapis.com/auth/adwords` 입력 → 광고 계정에 접근할 수 있는 Google 계정으로 *Authorize APIs* → *Exchange authorization code for tokens* → **새로고침 토큰**을 복사해요. (OAuth 동의 화면이 “테스트”로 설정되어 있으면 토큰이 7일 후 만료돼요. “프로덕션”으로 바꿔 주세요.)
4. 광고 계정의 **고객 ID**(`123-456-7890`, Google Ads 오른쪽 위). 관리자 계정을 통해 접근한다면 그 ID도 **관리자 계정 ID**로 입력해요.

읽어 오는 것은 `googleAds:searchStream`(API `v21`, `api_version`으로 변경 가능)이고, 캠페인별 일별 비용, 노출, 클릭, 전환이에요.

<a id="cpl-and-roas"></a>
### CPL과 ROAS

*어트리뷰션 → 광고: CPL 및 ROAS*: 캠페인별로 지출, 클릭, CTR, 플랫폼 기준 리드, **CRM의 리드**(`utm_campaign`이 캠페인의 이름 또는 ID와 일치하는 연락처. Meta 캠페인은 소스 facebook/instagram, Google은 소스 google 기준), **리드당 비용**(지출 ÷ CRM 리드), **매출**(해당 기간 이 리드들의 결제된 청구서), **ROAS**(매출 ÷ 지출)를 보여 줘요. 위쪽에는 일별 지출이 있어요. 리드는 선택에 따라 마지막 접점(기본) 또는 첫 접점으로 집계돼요.

## API

| 영역 | 엔드포인트 |
| --- | --- |
| 어트리뷰션 | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (같은 파라미터), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; 필터 `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| 제휴 파트너 | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| 광고 | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| 공개 | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, 파트너 영역 `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

MCP 도구: `ghl_attribution_report`(소스/캠페인/퍼널별 리드, 거래, 매출)와 `ghl_list_affiliates`(수치가 포함된 파트너, 계좌 정보 제외).
