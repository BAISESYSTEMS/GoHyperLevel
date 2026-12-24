[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · **한국어** · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# 백오피스: 회계(간편), 재고, 인사

독일 소규모 사업체를 위한 세 영역이 CRM과 같은 시스템에 들어 있어요. **회계**(Buchhaltung, 간편 회계, 세무사 전달용 준비), **재고 및 구매**(Lager & Einkauf), **인사**(Personal, 인사 기본 기능)예요. 메뉴 그룹은 **백오피스**이고, 영역마다 별도 권한(`accounting`, `inventory`, `personal`)이 있으며 SaaS 모드에서는 요금제에 포함되어 있어야 해요.

> **법적 안내: 꼭 읽어 주세요.**
> 이 회계 기능은 **“간편 회계, 세무사 전달용 준비”**(Buchhaltung light, Vorbereitung für den Steuerberater)예요. **인증된 회계 소프트웨어가 아니고**, **GoBD 인증이 없으며**, **세무 자문이 아니고**, **세무서로 아무것도 전송하지 않아요**(ELSTER 없음). 실무적으로 가능한 범위에서 GoBD 원칙을 따르지만(아래 표 참고), 분개 절차가 GoBD를 준수하는지는 이 소프트웨어가 아니라 회사의 사용 방식, 절차 문서, 세무사가 결정해요. 모든 보고서와 내보내기는 세무사와 함께 검토하고 확정하는 것을 전제로 해요. 금액은 EUR예요(통화 필드는 데이터에 유지돼요). 같은 안내가 회계 화면 상단, 보고서, 상태 응답(`disclaimer`)에도 표시돼요.

목차: [권한](#permissions-and-who-sees-what) · [회계](#1-bookkeeping-light) · [재고](#2-stock-and-purchasing) · [인사](#3-hr-basics) · [에이전트, 워크플로, API](#agents-workflows-and-api) · [다른 모듈용 훅](#hooks-for-other-modules) · [자체 호스팅](#self-hosting-checklist) · [포함되지 않는 기능](#not-included)

<a id="permissions-and-who-sees-what"></a>
## 권한과 볼 수 있는 범위

| 영역 | 열리는 경로 | 참고 |
| --- | --- | --- |
| `accounting` – 회계(증빙, 분개, 보고서) | `/api/accounting/*` | 멤버는 체크가 필요해요. 에이전시 관리자는 항상 권한이 있어요. |
| `inventory` – 재고 및 구매 | `/api/inventory/*` | |
| `personal` – 인사(직원, 부재) | `/api/hr/*` | **명시적으로 부여해야 해요.** “모든 영역” 권한이 있는 로그인(고객 로그인의 기본값)에도 인사는 포함되지 *않아요*. 인사 데이터는 기본으로 열어 두기에는 너무 민감해요. 에이전시 관리자는 항상 권한이 있어요. |

인사에는 **민감한 필드**(급여, IBAN, 납세자 번호, 사회보험 번호, 세금 등급, 건강보험, 생년월일)와 “기밀”로 표시된 서류를 위한 두 번째 관문이 있어요. 에이전시 관리자와 *인사 → 설정 → 민감한 데이터 접근*에 등록된 사람만, 그리고 브라우저 세션에서만 볼 수 있어요(API 키, MCP, 모바일 토큰으로는 절대 불가). 모든 조회와 변경은 감사 로그에 기록돼요(누가 누구의 데이터를 조회하거나 변경했는지만 남고 값은 절대 남지 않아요). 그 외의 사람은 목록에 없는 인사 담당자를 포함해 계약 데이터는 볼 수 있지만 이 필드는 볼 수 없어요.

모든 로그인은 *인사 → 내 영역*(`/api/me/hr/*`)에서 **자신의 레코드만** 볼 수 있어요. 계약 데이터(내부 메모 제외), 휴가 잔여 일수, 본인의 부재, 인사팀이 공유한 서류, 본인의 체크리스트가 보이고, 팀을 관리하는 사람에게는 팀의 신청도 보여요. 팀 캘린더에는 동료의 이름이 표시되므로 직원 레코드(또는 인사/상사 권한)가 필요해요.

<a id="1-bookkeeping-light"></a>
## 1. 간편 회계

<a id="what-is-implemented-against-the-gobd-principles"></a>
### GoBD 원칙에 따라 구현된 내용

| 원칙 | 시스템의 구현 | 다루지 않는 부분 |
| --- | --- | --- |
| 분개를 변경하거나 삭제할 수 없음(Unveränderbarkeit) | 기록된 분개와 그 행은 데이터베이스 수준에서 변경할 수 없어요(SQLite 트리거가 `UPDATE`/`DELETE`를 거부해요). 정정은 차변과 대변을 바꾸고 원본을 참조하는 **역분개**(Storno)로 해요. 원본은 그대로 남아요. 분개에는 이전 분개와 연결된 SHA-256 해시가 있어요(`GET /api/accounting/verify`가 체인을 다시 계산하고 처음 끊어진 곳을 알려줘요). | 데이터베이스 파일에 직접 접근할 수 있는 사람은 여전히 파일 전체를 바꿀 수 있어요. 이는 호스팅의 문제(백업, 접근 통제)이며 파일 안의 소프트웨어가 해결할 수 있는 일이 아니에요. |
| 추적 가능성(Nachvollziehbarkeit) | 모든 분개에는 일련번호, 날짜, 적요, 소스(청구서, 결제, 증빙, 은행, Stripe, 수동), 사용자, 문서 링크가 있어요. 회계 **감사 기록**(`acc_audit`, 추가만 가능하고 정리되지 않음)은 누가 언제 무엇을 했는지 기록해요. | 절차 문서(Verfahrensdokumentation)는 회사가 직접 마련해야 해요. |
| 완전성과 순서 | 빠짐없는 일련번호. 분개장은 CSV로 내보낼 수 있어요. | |
| 증빙 보관(Belegarchiv) | 증빙은 도착하는 즉시(업로드, 휴대폰 사진, 전달된 메일) **SHA-256 해시**와 함께 보관돼요. 한 번만 기록되고 덮어쓰거나 삭제되지 않아요. `GET /api/accounting/documents/:id/verify`는 디스크에 있는 파일의 해시를 다시 계산해요. 완전히 같은 중복(같은 해시)은 인식돼요. | 보존 기간과 그 이후의 삭제는 자동화되어 있지 않아요. *연락처*의 개인정보 삭제는 연락처와의 연결만 제거하고, 분개는 남아요(보존 의무). |
| 기간 확정(Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}`는 해당 월까지 모든 월을 확정해요. 확정은 **되돌릴 수 없어요**. 확정된 월에는 어떤 분개도(역분개도) 받지 않으며, 정정은 현재 기간에 기록해요. | |
| 적시성 | 자동 분개의 분개일은 문서를 따라요(청구일, 결제일, 은행 거래일). 언제 분개됐는지는 시스템이 기록해요. | |

<a id="set-up"></a>
### 초기 설정

*회계 → 설정*(또는 `POST /api/accounting/setup {standard: "skr03"|"skr04"}`)에서 다음을 정해요. 계정과목표(SKR03 또는 SKR04, 실무에 맞게 고른 약 150개 계정과목, 확장 가능), 자동 분개에 필요한 역할의 **매핑**(은행, 매출채권, 매입채무, 매출 19/7/0%, 부가가치세 계정, Stripe 정산 계정, Stripe 수수료 등), 일반과세 또는 소규모 사업자 규정(§ 19 UStG) 적용 여부, **발생 기준(Soll) 또는 현금 기준(Ist) 과세**(청구일 또는 결제 시점 기준 부가가치세), 회계연도의 첫 달, DATEV 번호(세무사 번호와 수임처 번호, 계정과목 번호 길이)예요. 하위 계정에서 이 영역을 설정하기 전에는 아무것도 분개되지 않아요.

<a id="receipts-inbox-belege"></a>
### 증빙 수신함(Belege)

1. **증빙 들여오기:** 업로드(PDF, PNG/JPEG/WebP/HEIC, XML 청구서, 8 MB), 모바일 API를 통한 휴대폰 사진, 또는 **메일 전달**을 이용해요. 메일 전달 서비스(Cloudflare Email Workers, Make, Zapier, n8n …)가 첨부파일을 JSON으로 `POST /hooks/<sub-account>/receipts?key=…`에 보내요. 키는 *설정 → 증빙 수신함*에 표시되고 갱신할 수 있으며, 암호화되어 저장돼요. 허용된 발신자 목록으로 보낼 수 있는 사람을 제한할 수 있어요.
2. **판독하기:**
   - **XRechnung / ZUGFeRD (CII) / UBL**은 XML에서 *정확하게* 읽어요(ZUGFeRD PDF에 포함된 XML도 가능). 공급업체, 번호, 날짜, 세율별 세금 별도 금액/부가가치세/세금 포함 금액, 기한, IBAN을 작고 안전한 XML 파서(엔티티와 외부 참조 없음)로 읽어요.
   - 그 외에는 하위 계정에 이미지 인식을 지원하는 모델의 AI 연결이 있으면(*설정 → AI*, Anthropic 또는 OpenAI) **AI**가 PDF와 사진을 읽어요. 결과는 **신뢰할 수 없는 데이터**로 취급돼요. 모든 필드를 검증하고(날짜, 금액, 세율 0/7/19, 세금 별도 + 부가가치세 = 세금 포함), 타당하지 않은 값은 버리며, 증빙은 항상 *검토 필요* 상태에서 사람의 확인을 기다려요.
   - 이미지 인식이 가능한 연결이 없으면 필드를 **직접** 입력해요. 그 밖에는 달라지는 것이 없어요.
   - 시스템은 공급업체(같은 공급업체의 이전 증빙에서 학습) 또는 키워드(연료, 소프트웨어, 전화, 출장 등)로 **비용 계정**을 제안해요.
3. **확인하고 분개하기:** 공급업체, 날짜, 세율별 금액, 계정과목, 결제 완료 또는 미결제(매입채무)를 확인해요. 분개하면 보관된 문서에 연결된 분개(비용, 매입세액, 은행 또는 매입채무)가 만들어져요. Reverse Charge 매입(§ 13b)은 표시 코드 `rc19`를 사용해요(금액은 세금 별도이고, 시스템이 스스로 산정한 세금과 그에 대응하는 매입세액을 분개해요).

<a id="tax-codes"></a>
### 세금 코드

| 코드 | 의미 | 부가가치세 신고(Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | 부가가치세 19% / 7% 매출 | 81 / 86(과세표준) | 3 / 2 |
| `ust0` | 면세 매출 | – | – |
| `ust_ig` | EU 역내 공급(면세) | 41 | – |
| `ust_export` | 수출(면세) | 43 | – |
| `ust_rc` | Reverse Charge, 공급받는 자가 납세 의무 부담 | 21 | – |
| `kl` | 소규모 사업자(§ 19), 부가가치세 없음 | – | – |
| `vst19` / `vst7` | 매입세액 19% / 7% | 66 | 9 / 8 |
| `vst0` | 매입세액 없는 비용 | – | – |
| `rc19` | § 13b 매입, 19% 자체 산정 | 46 / 47(과세표준 / 세금), 매입세액 67 | 94 |

분개에는 차변 계정 하나, 대변 계정 하나, 금액(세금 포함, `rc19`는 세금 별도), 세금 코드가 있고, 이는 **균형이 맞는 행**으로 펼쳐져요(분개마다 차변 합계와 대변 합계가 항상 같고, 코드에서 확인한 뒤 커밋 전에 다시 확인해요). 반올림은 센트 단위이며, 절반은 0에서 먼 쪽으로 올려요.

<a id="auto-posting"></a>
### 자동 분개

*설정 → 자동 분개*를 켜면(항목별로 따로 설정) HyperLevel이 직접 분개해요.

- **청구서**는 발행될 때(전송됨 / 미결제) 분개돼요. 매출채권을 세율별(19/7/0%) 매출과 매출세액에 대응시켜요. 소규모 사업자 청구서는 부가가치세 없이, Reverse Charge, EU 역내, 수출, 면세 청구서는 각각의 매출 계정에 분개해요(청구서의 세금 처리 기준). 확정된 청구서만 해당하고 초안은 절대 분개되지 않아요. 취소된 청구서는 **취소 청구서**(Stornorechnung)로 역분개되고, **대변표**(Gutschrift)는 원래 번호를 참조로 하여 반대로 분개돼요. 최종 청구서에서는 차감된 중간 청구서를 빼요([invoicing.md](invoicing.md)).
- **결제**(결제 완료 표시, 부분 결제, Stripe 결제)는 결제일에 분개돼요. 은행(또는 Stripe 정산 계정)을 매출채권에 대응시켜요. 이 분개는 멱등이에요. 각 소스에 키(`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …)가 있어서 재시도하거나 다시 시작해도 두 번 분개되지 않고, 잔액은 원장과 대조해요.
- **Stripe:** 카드 결제는 **정산 계정**(1360 / 1460)으로 들어가요. 지급이 이루어지면 정산 계정 → 은행으로 분개하고, 수수료(잔액 거래에서 읽음)는 수수료 계정에 분개해요. 환불은 반대로 분개돼요. 이를 위해 Stripe 모듈의 Stripe 웹훅(`payout.paid`, `charge.refunded` …)이 필요하고, 추가 인증 정보는 필요 없어요.
- 서버가 꺼져 있는 동안 놓친 것은 백그라운드 작업이 주기적으로 보완해요.
- **Norman과 함께 사용:** Norman과 연결된 청구서(청구서 목록의 배지)는 둘 다 사용하는 경우 Norman 쪽에서 분개해요. 여기서 두 번 분개되지 않도록 *Norman과 연결된 청구서 건너뛰기*(`autopost.skip_linked`)를 켜 주세요.

`POST /api/accounting/autopost/run`으로 누락분 분개를 수동으로 실행할 수 있어요.

<a id="bank-import-and-matching"></a>
### 은행 가져오기와 매칭

*은행 → 가져오기*: **CSV**(일반적인 독일 은행 내보내기 파일: 머리글 인식, 구분자 `;` 또는 `,`, 소수점 쉼표를 쓰는 날짜와 금액 형식, 차변/대변 열 또는 부호 있는 금액, UTF-8과 Windows-1252)와 **CAMT.053**(XML, 은행이 고객에게 보내는 거래명세서)을 지원해요. 각 행에는 중복 방지 키(날짜, 금액, 적요, 거래 상대방)가 있어서 같은 파일을 다시 가져와도 아무것도 추가되지 않아요.

*은행 → 은행 계좌 연결*(은행 동기화): 사업용 계좌의 기장된 거래가 **Enable Banking**을 통해 자동으로 들어와요. 거의 모든 독일 은행과 Sparkasse에 연결되는 인가된 PSD2 접근 제공업체예요. 읽기 전용이라 잔액과 기장된 거래만 읽고 결제는 하지 않아요. 에이전시가 Enable Banking 애플리케이션을 한 번 등록해요(*에이전시 접근 정보*: 애플리케이션 ID + RSA 개인 키, 암호화 저장. 리디렉션 URL `…/oauth/bank/enablebanking/callback`은 Enable Banking에 입력해요). 그다음 “설정” 권한이 있는 사람이 은행을 고르고 은행에서 직접 로그인해요(HyperLevel은 은행 비밀번호를 절대 볼 수 없어요). 동의는 최대 180일 동안 유효하고, 카드가 만료 14일 전에 경고하며 “다시 연결”을 제공해요. 첫 동기화는 해당 계좌의 명세서 파일에서 이미 가져온 마지막 행의 다음 날부터 시작하므로(없으면 90일 전부터) 파일 가져오기와 동기화가 겹치지 않아요. 은행 자체 참조 번호가 있는 행은 IBAN + 참조 번호를 키로 사용해요. 이후에는 백그라운드 작업이 약 8시간마다 모든 연결을 읽어요(PSD2에 따라 은행은 사용자 없이 하루 4회 읽기를 허용해요). “지금 가져오기”는 사용자의 IP와 브라우저 정보를 보내므로 계좌 소유자가 있는 상태의 읽기가 돼요. 새 행은 바로 미결제 청구서와 증빙에 매칭되고, 대기 중인(아직 기장되지 않은) 거래는 건너뛰어요. “연결 해제”는 은행의 동의를 종료하고, 이미 불러온 행은 그대로 남아요. 서버: `server/services/bank-sync.ts`(클라이언트, 매핑), `server/modules/accounting-bank-sync.ts`(라우트, 작업).

매칭은 행마다 미결제 청구서(입금) 또는 미처리 증빙(출금)을 점수와 함께 제안해요. 점수는 적요에 있는 청구서 번호(60), 금액(35), 거래 상대방 이름(15)으로 계산해요. 50점부터 후보가 되고, 명확한 후보가 하나뿐이면 미리 선택돼요. **클릭 없이는 아무것도 분개되지 않아요**(*확인*). 확인하면 결제가 **은행 거래일**로 분개되고(부분 결제 가능), `book`은 행을 원하는 계정과목(수수료, 이자, 개인)에 분개하고, `ignore`는 행을 숨겨요. 기간이 확정되기 전까지는 모두 초기화할 수 있어요.

<a id="reports"></a>
### 보고서

모든 보고서는 원장에서 계산되며 세무사를 위한 미리보기예요.

- **EÜR**(현금 기준, 유입/유출 시점에 따름): 그룹별 사업 수입과 지출, 받은 부가가치세와 낸 부가가치세, 세무서에 납부한 부가가치세, 자산의 감가상각은 자산 매입으로 표시, 이익. 외상 분개는 정산이 분개될 때 반영되고(부분 결제는 비례 계산), Reverse Charge 세금은 서로 상쇄돼요.
- **SuSa**(Summen- und Saldenliste, 합계잔액시산표)와 그룹별 **BWA**. 재무상태표 계정은 해마다 이월되고, 손익 계정은 회계연도마다 초기화돼요.
- **USt-Voranmeldung**(부가가치세 예정신고): 월, 분기, 연도별로 주요 항목 **81, 86, 41, 43, 21, 46/47, 66, 67**과 납부 금액을 청구일 기준(Soll) 또는 결제 기준(Ist)으로 보여줘요. *준비용이며 ELSTER는 없어요.*
- **미결 항목**(매출채권과 매입채무): 기준일 현재의 경과 일수와 연체 일수를 표시해요.
- **분개장** CSV(세미콜론, BOM 포함 UTF-8, 수식 무력화).

<a id="datev-export-buchungsstapel-extf"></a>
### DATEV 내보내기(Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview`는 내보낼 내용을 보여주고, `GET /api/accounting/datev/export?from=&to=`는 파일을 다운로드해요. 세무사가 무엇을 받게 될지 알 수 있도록 형식을 설명해요.

- **EXTF**, 헤더 버전 **700**, 데이터 범주 **21**(Buchungsstapel, 분개 묶음), 형식 버전 **13**. 헤더 행에는 31개 필드(형식 이름, 세무사 번호와 수임처 번호, 회계연도 시작일, 계정과목 번호 길이, 날짜 범위, 이름, 통화 EUR …)가 있고, 두 번째 행에는 해당 버전의 **열 머리글 125개**, 그다음에는 분개마다 한 행이 있어요.
- **인코딩: Windows-1252**(DATEV의 “ANSI”), 바이트 순서 표시 없음, 줄 끝은 **CR LF**, 구분자는 `;`, 텍스트는 큰따옴표로 묶음(따옴표는 두 번 씀), 금액은 소수점 쉼표를 쓰고 천 단위 구분 기호 없음. Windows-1252에 없는 문자는 `?`로 바뀌어요.
- 사용하는 열: *Umsatz*(세금 포함), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum*(`TTMM`), *Belegfeld 1*(문서 번호, DATEV가 허용하는 문자로 제한), *Buchungstext*(60자), *Beleglink*(`BEDI "<GUID>"`, 아래 문서 항목 참고), *Festschreibung*(0), *Fälligkeit*. 다른 모든 열은 존재하지만 비어 있어요.
- **세금:** 금액은 **세금 포함**으로 내보내고, 세금은 **BU-Schlüssel**(또는 자동 계정이면 계정과목)로 전달돼요. 내보내기는 자동 기능이 있는 계정과목에 BU 키가 추가로 붙지 않는지 확인해요. DATEV가 세금을 직접 분리하므로 별도의 부가가치세 행은 내보내지 않아요.
- **문서:** `GET /api/accounting/datev/documents?from=&to=`는 **DATEV Belegtransfer / DATEV Unternehmen online**용 ZIP(압축 없이 저장)이에요. 내용은 다음과 같아요.
  - `document.xml`: DATEV 형식 *Document v06.0*(네임스페이스 `http://xml.datev.de/bedi/tps/document/v06.0`)이에요. 헤더에는 날짜, 세무사 번호와 수임처 번호(스키마에 맞는 경우), 회사 이름이 있어요. 파일마다 `document` 하나가 있고 **GUID**, `type="1"`(**Rechnungseingang**: 분개된 증빙) 또는 `type="2"`(**Rechnungsausgang**: 청구 기능에서 분개된 청구서와 대변표), `processID="1"`(*buchungsrelevant*, `&process=archive`를 쓰면 보관 전용인 `2`), 짧은 설명과 키워드, `extension xsi:type="File"` 형태의 파일이 들어 있어요.
  - 파일: 원본 증빙, 그리고 청구서의 경우 **처음 보관된 PDF**(전송된 파일, ZUGFeRD 또는 일반)예요. 보관된 것이 없으면 새로 렌더링한 PDF가 들어가요.
  - `index.csv`(분개, 날짜, 문서 번호, 거래처, 금액, 파일, 검사 결과를 포함한 SHA-256, Rechnungseingang/-ausgang, GUID): Belegtransfer가 `document.xml`과 파일만 봐야 한다면 `&index=0`으로 제외해요.
- **Beleglink:** 문서가 있는 분개의 EXTF 행은 *Beleglink* 열에 `BEDI "<GUID>"`를 담고, 이 GUID는 `document.xml`에 있는 해당 문서의 GUID와 같아요. GUID는 하위 계정과 문서에서 만들어지므로 언제 어떤 순서로 내보내도 분개 묶음과 문서 ZIP이 서로 맞아요. 결제에는 링크가 없어요(결제의 문서는 청구서예요). 내보낼 때 `&beleglink=0`을 쓰면 열이 비어 있어요(문서를 DATEV로 보내지 않는 경우). DATEV가 링크를 찾을 수 있도록 문서를 먼저 가져온 다음 분개 묶음을 가져와 주세요.
- **문서 내보내기의 한계:** 테스트 모음에서 DATEV의 XSD로 검증하지 않았고(형식은 DATEV가 공개한 스키마를 따라요), ZIP당 문서는 최대 4,999개이며(더 짧은 기간을 선택해 주세요), 원장 데이터 파일(`accountsReceivableLedger`/`accountsPayableLedger`)과 저장소 폴더는 없어요. 증빙이 없는 수동 분개의 문서는 포함되지 않아요.
- 다루지 않는 기능: 비용 센터, 조기 결제 할인(Skonto), 선금, DATEV Rechnungswesen의 특수 사례, DATEV XML 인터페이스의 XML 원장 형식.
- **실제로 사용하기 전에 세무사와 함께 가져오기를 테스트해 주세요.** 형식은 DATEV가 공개한 설명을 따르지만, 이 내보내기는 DATEV 인증을 받지 않았어요.

<a id="2-stock-and-purchasing"></a>
## 2. 재고 및 구매

*재고 및 구매*: 탭은 재고 · 이동 내역 · 보관 위치 · 재고 실사 · 구매 주문 · 평가 · 설정이에요.

- **품목**에는 SKU(하위 계정마다 고유), 이름, 단위, **EAN**(EAN-8/13, UPC-A, GTIN-14 체크 디지트 검증), 선택 사항인 **옵션**(품목에 상위 품목을 둘 수 있음), 제품 모듈의 **제품** 링크, 최소 재고, 재주문 수량, 공급업체(CRM 연락처와 공급업체 품목 번호)가 있어요. 이력이 있는 품목은 비활성화만 할 수 있어요.
- **보관 위치**: 기본 보관 위치가 하나 있어요(“Hauptlager”). 재고가 있는 보관 위치는 비활성화할 수 없어요.
- **이동:** 입고(단위당 단가 포함), 출고, 보관 위치 간 이동, 보정(음수도 가능). 이동 로그는 추가만 가능하고, 이동이 있을 때마다 그 직후의 이동평균 단가를 저장해요(그래서 **어떤 날짜 기준으로도** 평가를 계산할 수 있어요). *마이너스 재고 허용*이 켜져 있지 않으면 마이너스 재고는 거부돼요.
- **자동 출고:** 청구서가 **결제**됐을 때(기본값), **발송**됐을 때, 또는 안 함(*설정 → 자동 출고*) 중에서 정한 시점에 청구서 항목의 재고를 출고해요. 항목은 텍스트에 있는 SKU(`[SKU-123]` 또는 이름 전체), 연결된 제품, 품목 이름으로 품목에 매칭돼요. 모호한 매칭은 추측하지 않고 건너뛰어요. `POST /api/inventory/issue-from-invoice/:id`로 수동 실행할 수 있고, 모든 청구서는 한 번만 출고돼요. 결제된 **온라인 스토어 주문**은 항상 상품을 출고해요(옵션의 SKU가 청구서 항목에 있어요). 스토어의 옵션과 재고가 바로 이 품목이에요([store.md](store.md#products-variants-and-stock)).
- **최소 재고:** 재고가 최소 수량 이하로 내려가면 **내려갈 때마다 한 번** 이벤트 `stock.low`가 발생하고(공급업체 연락처가 포함된 워크플로 트리거), *재고* 영역 권한이 있는 사용자에게 푸시 알림이 가요. 최소 재고를 올리거나 재고를 채우면 다시 작동해요.
- **재고 실사(Inventur):** 실사 목록에는 장부 수량(시작할 때 고정)이 나와요. 실제로 센 수량을 입력하고 완료하면 **차이**가 보정 기록으로 반영돼요.
- **구매 주문:** 초안 → 주문됨(선택 시 공급업체 연락처에 이메일 전송) → 부분 입고됨 → 입고됨. 입고하면 주문의 단위당 단가로 입고가 기록되고 `purchase_order.received`가 발생해요.
- **평가:** 이동평균 단가 기준의 재고 가치를 품목과 보관 위치별로, 오늘 또는 과거의 어떤 날짜 기준으로도 볼 수 있어요(기준일은 하위 계정 시간대의 자정에 끝나요). CSV로 내보낼 수 있어요.

<a id="3-hr-basics"></a>
## 3. 인사 기본 기능

*인사*: 인사 담당자용 탭은 직원 · 부재 · 캘린더 · 휴가 현황 · 근무 시간 · 체크리스트 · 공휴일 · 설정이에요. 모든 직원에게는 **내 영역**이 있어요.

- **직원**은 HyperLevel 로그인일 수도 있고 로그인이 없는 사람일 수도 있어요. 계약 데이터: 번호(P-001 …), 이름, 연락처 정보, 직책, 부서, 상사(로그인), 고용 형태(풀타임, 파트타임, 미니잡, 직업훈련, 프리랜서), 입사일/퇴사일, 수습 기간, 퇴직 통보 기간, 주당 근무 시간, **근무일**(예: 월–목), 연간 휴가 일수, 공휴일 기준 **연방주**, 내부 메모(인사 전용). CRM 연락처를 연결하면 워크플로가 이 사람에게 연락할 수 있어요. 삭제는 퇴사한 사람에 한해 민감한 데이터를 볼 수 있는 사람만 할 수 있어요. 급여 서류(Lohnunterlagen)의 보존 기간(6–10년)은 고용주의 책임이에요.
- **민감한 필드**는 암호화된 블록 하나에 저장되고(AES-256-GCM, 다른 비밀 값과 같은 키 처리) 위에서 설명한 두 번째 관문이 필요해요. **서류**(계약서, 증명서, 급여 명세서 …, 8 MB, PDF/이미지/텍스트/Office)에는 공개 대상이 있어요. *인사 전용*, *직원에게 공개*, *기밀* 중 하나예요.
- **부재:** 유형은 **휴가**, **병가**, **기타**(특별 휴가 같은 이름 포함)예요. 근무일 수는 직원의 근무일, **연방주의 공휴일**, 반일(시작일 및/또는 종료일)을 반영해 계산해요. 신청 시 다음을 확인해요. 고용 시작 전이나 종료 후가 아닐 것, 겹치지 않을 것(하루에 반일 두 번은 가능), 휴가는 **잔여 일수**가 충분할 것(역년 기준, 연말을 넘는 경우도 포함), 그리고 직원은 과거 날짜로 휴가를 신청할 수 없어요. **병가 신고**는 부재 사실만 기록하고 **사유는 절대 기록하지 않아요**(건강 데이터). 사유는 저장되지 않으며, 선택 사항인 표시로 진단서가 있는지만 나타내요. *설정 → 병가 신고는 승인이 필요 없어요*가 켜져 있으면 자동으로 승인돼요. 휴가와 기타 부재는 인사팀이나 직원의 상사가 처리하는 **신청 → 승인** 과정을 거쳐요. **누구도 자신의 신청을 승인할 수 없어요**(위에 아무도 없는 에이전시 관리자는 예외). 인사팀은 부재를 바로 승인된 상태로 등록하거나 의도적으로 잔여 일수를 초과할 수 있어요(`force`).
- **팀 캘린더:** 인사팀은 모든 유형과 상태를 볼 수 있어요. 동료에게는 승인된 부재가 “휴가” 또는 “부재 중”으로만 보이고(병가는 절대 병가로 표시되지 않음) 자신의 신청도 보여요.
- **휴가 계산**(`server/services/hr-leave.ts`, 순수 함수, 테스트됨):
  - *공휴일:* 부활절 기준 공휴일(성금요일, 부활절 월요일, 예수 승천일, 성령강림절 월요일, 성체 축일)과 연방주별 고정 공휴일이에요. 주현절(BW, BY, ST), 여성의 날(BE, 2023년부터 MV), 종교개혁 기념일, 만성절, 속죄와 기도의 날(SN), 세계 어린이날(TH), 베를린의 일회성 공휴일이 포함돼요. 주의 일부에서만 적용되는 지역 공휴일(예: 바이에른의 성모 승천일(Mariä Himmelfahrt), 아우크스부르크 평화 축제)은 포함되지 **않아요**.
  - *부여 일수:* 1년 전체 근무하면 연간 일수 전부가 부여돼요. 입사 또는 퇴사 연도에는 **고용 기간 만 1개월마다 1/12**이 부여돼요. 소수점 이하가 0.5일 이상이면 올림하고, 그보다 작으면 그대로 둬요(§ 5 BUrlG).
  - *잔여 일수:* 부여 일수 + 이월 + 조정 − 승인된 휴가. 신청한 휴가는 *대기 중*이며 *사용 가능* 일수를 줄여요. **이월**은 연도별로 입력해요(시스템이 작년에 쓰지 않은 나머지를 *이월 가능한 최대 일수* 한도 내에서 제안해요). **만료일**(기본값 3월 31일, 끌 수 있음)까지 쓰지 않은 이월 휴가는 소멸하고, 그때까지 사용한 휴가는 이월분부터 차감해요.
- **체크리스트:** 표준 **온보딩** 및 **오프보딩** 템플릿이 하위 계정마다 한 번 만들어져요(편집하거나 교체할 수 있어요). 직원에게 체크리스트를 시작하면 입사일(온보딩) 또는 퇴사일(오프보딩)을 기준으로 기한이 정해져요. 항목은 인사팀, 직원, 상사, IT 중 하나가 담당하고, 직원은 자신의 항목을 체크해요.
- **근무 시간 개요:** 직원별로 기간의 목표 시간(주당 근무 시간을 근무일에 나눈 뒤 공휴일과 승인된 부재 제외), 부재 일수, 그리고 시간 기록 모듈이 연결되어 있으면 기록된 시간과 차이를 보여줘요. 시간은 프로젝트 플래너의 *시간 기록*에서 로그인 기준으로 매칭해 가져와요. 타임시트에서 거절되지 않은 완료된 기록을 하위 계정의 시간대에 따라 날짜별로 집계해요. [훅](#hooks-for-other-modules)을 참고해 주세요. 인사 자체는 시간을 기록하지 않아요.

<a id="agents-workflows-and-api"></a>
## 에이전트, 워크플로, API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### MCP 도구(HyperLevel 에이전트, Claude, Codex)

| 도구 | 영역 | 기능 |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | 기간의 분개, 수익, 비용, 손익, 주요 비용 항목, 미결 매출채권/매입채무 |
| `ghl_euer_report` | accounting | 연도 또는 기간의 EÜR |
| `ghl_vat_overview` | accounting | 월/분기/연도의 부가가치세 신고 주요 항목 |
| `ghl_open_items` | accounting | 미결 매출채권 또는 매입채무 |
| `ghl_receipt_status` | accounting | 증빙 수신함의 개수와 최근 증빙, 또는 증빙 하나 |
| `ghl_stock_levels` | inventory | 품목별 재고(검색, 부족한 품목만) |
| `ghl_low_stock` | inventory | 최소 재고 이하인 품목 |
| `ghl_stock_movement` | inventory | 입고, 출고, 보정 기록(재고가 바뀜) |
| `ghl_create_absence_request` | personal | 직원의 부재 신청 등록(ID 또는 이메일 기준). 승인하지 않고, 검사를 건너뛰지 않으며, 민감한 필드를 절대 보지 않음 |

도구는 일반 라우트를 거치므로 같은 권한, 격리, 감사 로그가 적용돼요. 도구 그룹은 *백오피스*예요.

<a id="workflow-triggers"></a>
### 워크플로 트리거

| 트리거 | 발생 시점 | 이벤트 데이터 |
| --- | --- | --- |
| `stock.low` | 재고가 최소 수량 이하로 내려감(내려갈 때마다 한 번) | `contactId`(공급업체), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | 구매 주문이 전부 입고됨 | 주문 ID와 번호, 공급업체 |
| `receipt.received` | 증빙이 도착함(업로드, 사진, 메일) | `receiptId`, `source`, `file` |
| `receipt.booked` | 증빙이 분개됨 | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | 부재가 신청되거나 등록됨 | `contactId`(연결된 연락처 또는 이메일 기준), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | 승인됨(자동으로 확인된 병가 신고 포함) | 동일 |
| `absence.rejected` | 거절됨 | 동일 |

워크플로는 실행 대상 연락처가 필요해요. 이벤트에 연락처가 없으면(CRM 연락처도 이메일 일치도 없는 직원) 워크플로가 시작되지 않아요. 푸시 알림은 승인자(신청), 직원(결정), *재고* 사용자(재고 부족)에게 가요.

<a id="api-overview"></a>
### API 개요

모든 라우트는 하위 계정 라우트(`x-location-id` 또는 API 키)이고 `docs/api.md`에 나와 있어요. 요약하면 다음과 같아요.

- `/api/accounting/…` – `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries`(+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts`(+ `/status`, `/:id/extract|discard|book`), `documents/:id`(+ `/verify`), `inbound`(+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` – `status`, `settings`, `places`, `articles`(+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` – `access`, `settings`, `users`, `employees`(+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences`(+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` – 호출한 사람 자신의 레코드: `/api/me/hr`, `balance`, `absences`(+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` – 공개 증빙 수신함(JSON, 호출당 최대 24 MB 및 첨부파일 10개, 키로 보호)

<a id="mobile-api"></a>
### 모바일 API

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences`(+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`), `GET /api/mobile/stock/low`는 같은 영역 권한과 검사를 적용해 위의 라우트로 넘겨주는 얇은 중계예요(`docs/api.md` → Mobile-App에 문서화). 기기 토큰은 `/api/hr`에 절대 접근할 수 없으므로 민감한 필드는 휴대폰에서 닫혀 있어요.

<a id="hooks-for-other-modules"></a>
## 다른 모듈용 훅

- `app.services.stripeEvents: ((app, event) => void)[]` – Stripe 모듈이 직접 처리하지 않는 이벤트에 대해 호출해요. 회계는 이를 지급, 수수료, 환불에 사용해요.
- `app.services.accounting` – 청구서 쪽(및 테스트)에서 누락분 분개를 실행할 때 사용해요. `app.services.accountingPending` / `accountingFlush`로 테스트와 종료 과정이 백그라운드 작업을 기다릴 수 있어요.
- **시간 기록(프로젝트 플래너) ↔ 인사**: 양방향 모두 단순한 서비스 훅이라서 어느 쪽이든 교체할 수 있어요.
  - 인사가 **제공**하는 것: `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]`(승인된 부재와 해당 직원 연방주의 공휴일, `value`는 1 또는 0.5), 그리고 `app.services.absences.targetHours(locationId, userId, from, to)` → 시간 또는 로그인이 직원이 아니면 `null`.
  - 인사가 **사용**하는 것: `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }`(동기 또는 프로미스). 제공하는 모듈이 없으면 근무 시간 개요에는 목표 시간과 부재만 표시돼요(`tracking_connected: false`).
  - `modules/backoffice-time.ts`는 플래너와의 연결 코드예요. 해당 테이블이 있고 다른 모듈이 먼저 제공자를 등록하지 않았다면 `pm_time_entries`에서 `workingTimeProvider`를 등록해요(읽기 전용, 로그인별 합계만. 메모, 작업, 프로젝트는 밖으로 나가지 않아요).
- `app.services.hrBalance(locationId, employeeId, year)` – 휴가 잔여 일수. `app.services.hrHolidays(year, state)` – 공휴일.
- `app.services.privacyErase`: 회계, 재고, 인사는 보존 대상 레코드를 삭제하는 대신 삭제된 연락처의 **연결을 해제**하는 훅을 등록해요.

<a id="self-hosting-checklist"></a>
## 자체 호스팅 체크리스트

새 패키지도 새 환경 변수도 필요 없어요. 하위 계정마다 다음을 진행해요.

1. **회계 → 설정:** SKR03/SKR04를 선택하고 매핑, 부가가치세 방식, Soll/Ist, 회계연도 시작 월을 확인해요. 세무사가 DATEV를 사용하면 세무사 번호와 수임처 번호를 입력해요. Norman과 연결된 청구서를 건너뛸지 정해요.
2. **증빙 수신함(선택 사항):** 메일 전달 서비스가 *설정 → 증빙 수신함*에 표시된 URL로 보내도록 설정해요(`/hooks/<sub-account>/receipts?key=…`, `from`, `subject`, `attachments: [{ filename, content_type, content (base64) }]`가 있는 JSON, 메일당 최대 10개). 키는 비밀로 유지하고, 유출되면 갱신하고, 허용된 발신자를 추가해 주세요.
3. **AI 판독(선택 사항):** *설정 → AI*에서 이미지 인식이 가능한 모델(Anthropic 또는 OpenAI)의 AI 연결을 추가해요. 없으면 증빙을 직접 입력해요. 실제 증빙이 서버를 떠나 해당 제공업체로 전송되므로 개인정보 처리방침에 이를 명시해 주세요.
4. **Stripe(선택 사항):** 기존 Stripe 웹훅이면 충분해요. 정산 계정 분개를 위해 `payout.paid`와 `charge.refunded`도 전달되는지 확인해 주세요.
5. **권한:** 회계 담당자에게 `accounting`, 창고 직원에게 `inventory`, 인사 담당자에게 `personal`(명시적으로)을 부여해요. 급여를 볼 수 있는 소수의 사람은 *인사 → 설정*에 등록해요. 직원이 부재를 신청할 수 있도록 직원을 로그인과 연결해요.
6. **백업:** 원장, 증빙 보관소(`<data dir>/acc-docs`), 인사 서류(`<data dir>/hr-docs`)는 반드시 백업해야 해요. 플랫폼의 데이터베이스 백업은 테이블을 포함하지만 파일은 포함하지 않아요.
7. **공휴일:** 하위 계정마다 기본 연방주를 설정하고, 다른 직원은 직원별로 설정해요.

<a id="not-included"></a>
## 포함되지 않는 기능

ELSTER 전송, 인증된 GoBD 준수, FinTS/EBICS(은행 동기화는 Enable Banking을 통한 PSD2이며 읽기 전용), 급여 계산(Lohnabrechnung), 시간 기록, DATEV 원장 XML(Rechnungsdaten)과 원가 회계, 다중 통화 분개(통화 필드는 있지만 값은 EUR), 감가상각 계획(자산은 매입으로 분개됨), 연방주보다 작은 단위의 지역 공휴일은 포함되지 않아요.
