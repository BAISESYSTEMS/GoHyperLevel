[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · **한국어** · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Stripe 결제

하위 계정마다 **자체 Stripe 계정**을 연결해요. 연결하면 다음을 사용할 수 있어요.

- **청구서:** 미결제 청구서의 고객 링크(`/i/…`)에 **“지금 결제(카드, SEPA, Apple Pay …)”**가 표시돼요. 이 버튼은 고객의 이메일 주소와 함께 **미결제 금액**으로 Stripe Checkout을 열어요. 손대지 않은 청구서는 모든 항목이 그대로 들어가요(세금 포함, 부가가치세 포함). 일부가 이미 결제되었거나 대변표로 차감되었거나, 최종 청구서에서 부분 청구서로 차감된 경우에는 차감 내역을 밝힌 **“잔액 청구서 RE-…”** 한 줄만 표시돼요(항목과 동일하게 부가가치세 안내 포함). 미결제 금액이 없으면 버튼도 없어요. 결제가 끝나면 청구서가 **결제됨**으로 바뀌고(날짜와 Stripe 참조 번호 포함), 워크플로 트리거 **“청구서 결제됨”**이 실행되며, 발신 웹훅에는 `invoice.paid`가 전달돼요(`via: "Stripe"` 포함).
- **제품:** 모든 제품에는 공개 **구매 링크** `https://<domain>/buy/<product-id>`가 있어요. 짧은 이름을 정하면 `…/buy/online-kurs`처럼 쓸 수 있어요. 구매가 끝나면 이메일 주소로 연락처를 만들거나 기존 연락처와 연결하고, **결제된 청구서**를 만들며(원하면 이메일로 자동 전송), 연락처에 태그 **`kauf:<short-name>`**을 붙여요(예: 강의 이용 권한 부여용). 그리고 워크플로 트리거 **“제품 구매됨”**이 실행돼요(`contactId`, `productId`, `invoiceId`가 담긴 `product.purchased`).
- **구독 제품**(월별/연별 주기)은 Stripe 구독으로 운영돼요. 갱신될 때마다 여기에 결제된 청구서가 만들어지고, 고객이 해지하면 구매 태그가 다시 제거돼요.
- **청구서 및 견적서**에서는 “Stripe 연결됨”이 상태를 보여 주고, “Stripe 경유”는 온라인으로 결제된 청구서를 표시해요. 청구서에는 결제 시점과 참조 번호가 나와요(Stripe 대시보드 링크).

**다른 결제 제공업체:** Stripe 외에 **PayPal**(“나중에 결제” 포함)과 **Mollie**(iDEAL, SEPA 계좌이체, 카드, Klarna)도 연결할 수 있어요. *설정 → Stripe 및 결제*에서 설정해요. 그러면 구매 페이지에 “결제 수단”을 묻는 단계가 생기고, 청구서에는 “지금 결제” 옆에 결제 페이지로 이어지는 두 번째 버튼이 생겨요(결제 페이지에서 기프트 카드도 사용할 수 있어요). [온라인 스토어](store.md)에서는 연결된 모든 제공업체를 사용할 수 있어요. 구독과 분할 결제는 Stripe에서만 가능해요. 설정과 흐름은 [payment-providers.md](payment-providers.md)에서 확인해 주세요.

<a id="setup-5-minutes"></a>
## 설정 (5분)

1. **시크릿 키:** Stripe 대시보드 → *개발자* → *API 키* → “시크릿 키”(`sk_live_…`. 시험해 볼 때는 테스트 모드의 `sk_test_…`를 먼저 쓰세요). 앱의 **설정 → Stripe**에 입력하고 저장해요. 앱이 바로 키를 확인해요(“연결 테스트”는 언제든 쓸 수 있어요).
2. **웹훅:** Stripe 대시보드 → *개발자* → *웹훅* → **“엔드포인트 추가”**
   - 엔드포인트 URL: `https://<your-domain>/hooks/stripe/<locationId>`. 완성된 주소는 설정 → Stripe에 표시되며 바로 복사할 수 있어요.
   - 이벤트: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`. 구독 제품에는 `invoice.paid`와 `customer.subscription.deleted`도 필요해요. 선택 사항으로 `charge.refunded`(워크플로 트리거 “결제 환불됨”), `invoice.payment_failed`와 `checkout.session.async_payment_failed`(트리거 “결제 실패”, [docs/workflow-actions.md](workflow-actions.md#triggers)), `customer.subscription.deleted`(트리거 “구독 해지 / 종료”)를 추가할 수 있어요. `charge.refunded`: 환불은 `payment.refunded`로 전달되고(웹훅/워크플로) 제휴 수수료도 취소돼요([docs/growth.md](growth.md#affiliate-manager)).
   - 트리거 **결제 중단(장바구니 이탈)**을 쓰려면 `checkout.session.expired`도 추가해 주세요([이메일 마케팅](email-marketing.md#abandoned-cart)). 이 이벤트로 Stripe가 24시간 뒤에 결제되지 않은 결제 페이지를 알려 줘요.
   - [분할 결제](payment-plans.md)와 [독촉 관리](dunning.md)를 쓰려면 `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated`도 추가해 주세요(위에서 말한 `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed`도 함께). 분할 결제와 구독에는 Stripe의 *설정 → 구독 및 이메일 → 결제 실패*에서 **Smart Retries**를 설정해 주세요.
   - 만든 뒤에는 엔드포인트의 **서명 시크릿**(`whsec_…`)을 확인해서 설정 → Stripe에 입력해 주세요.
3. **결제 수단:** Stripe 대시보드 → *설정* → *결제 수단*. Checkout에는 그곳에서 활성화된 수단이 모두 자동으로 표시돼요(카드, SEPA 자동이체, Apple Pay, Google Pay, Klarna …). Stripe Checkout에서는 Apple Pay에 별도의 도메인 인증이 필요 없어요.

키와 서명 시크릿은 암호화되어 저장되고 브라우저로 다시 전송되지 않아요(힌트로 `sk_test_…abcd`만 표시돼요). “연결 해제”를 누르면 둘 다 삭제되고, “지금 결제”와 구매 링크는 꺼져요.

<a id="buy-links"></a>
## 구매 링크

제품 → 제품의 **“구매 링크”**를 복사하고 톱니바퀴 아이콘으로 조정해요.

| 설정 | 효과 |
| --- | --- |
| 짧은 이름 | 제품 ID 대신 `/buy/<short-name>`을 사용해요(모든 하위 계정에서 고유해야 해요) |
| 구매자 태그 | 기본값은 `kauf:<short-name>`이에요(짧은 이름이 없으면 제품 이름에서 가져와요) |
| 구매 후 이동할 페이지 | 예: 강의 페이지나 감사 페이지(`https://…`). 없으면 앱이 감사 페이지를 보여 줘요 |
| 구매 링크 활성 | 끄면 페이지에 접근할 수 없어요 |

링크를 열면 가격(세금 포함)과 “지금 구매”가 있는 작은 제품 페이지가 나와요. 설정해 두었다면 오더 범프와 할인 코드 입력란도 함께 표시돼요(아래 참고). 링크에 `?email=kunde@example.com`을 붙이면 Stripe에 이메일 주소가 미리 입력돼요(퍼널이나 이메일에서 쓰기 편해요).

<a id="order-bump-upsell-and-discount-codes"></a>
## 오더 범프, 업셀, 할인 코드

이것도 구매 링크의 톱니바퀴 대화상자에서 설정하고 *저장*으로 저장해요. **추가 키나 추가 웹훅 이벤트는 필요 없어요**.

| 설정 | 효과 |
| --- | --- |
| 오더 범프 | 두 번째 제품(일회성 구매, 같은 통화)이 구매 페이지에 체크박스로 표시돼요. 자체 문구도 넣을 수 있어요. 체크하면 Stripe Checkout에 두 번째 항목이 추가되고, 결제된 청구서에 두 항목이 모두 들어가요(각각 자체 세율 적용). 연락처에는 구매 태그가 둘 다 붙고, “제품 구매됨”은 두 제품 모두에 대해 실행돼요(범프 이벤트에는 `via: "order_bump"`가 담겨요). 구독 제품에도 쓸 수 있어요(범프는 첫 결제 때 한 번만 청구돼요). |
| 원클릭 업셀 | 결제 직후에 제안하는 제품 하나(일회성 구매)예요. 이를 위해 Checkout이 Stripe 고객을 만들고 결제 수단을 저장해요(`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “네, 추가할게요”를 누르면 아무것도 다시 입력하지 않아도 결제돼요(PaymentIntent `off_session`, `confirm`). 별도의 결제된 청구서가 만들어지고, 태그와 “제품 구매됨”도 일반 구매와 똑같이 처리돼요. 은행이 확인을 요구하거나(3-D Secure, `authentication_required`) 카드가 거절되면, 고객은 업셀 제품용 일반 Stripe 결제 페이지로 이어져요(고객 정보와 이메일은 미리 입력돼요). “괜찮아요”를 누르면 감사 페이지나 메인 제품의 이동 페이지로 가요. 제안은 1시간 동안 유효하고 한 번만 수락할 수 있어요. 일회성 구매 뒤에만 가능해요(구독 뒤에는 불가). 대화상자에서 제안 횟수와 수락 횟수를 확인할 수 있어요. |
| 할인 코드 | 제품별 자체 코드예요. 비율 또는 고정 금액(세금 포함)이고, 만료일과 최대 사용 횟수를 정할 수 있으며 끌 수도 있어요. 구매자가 구매 페이지에 코드를 입력하면 바로 확인되고 합계가 갱신돼요. Checkout은 할인된 가격으로 결제하고, 청구서에는 할인이 별도 행으로 표시돼요. 메인 제품의 일회성 구매에만 적용돼요. 최대 횟수를 정하면 구매자가 Stripe 결제 페이지에 있는 동안 사용 1회가 예약돼요. 결제 페이지는 31분 뒤에 만료되고, 구매가 완료되지 않으면 코드는 다시 사용할 수 있어요(SEPA 결제는 은행이 응답할 때까지 유지돼요). 그래서 “선착순 10명” 코드는 동시 구매자가 많아도 딱 10번만 나가요. |
| Stripe 쿠폰 코드 허용 | Stripe 결제 페이지에 프로모션 코드 입력란을 표시해요(`allow_promotion_codes`). 코드는 Stripe 대시보드(*제품 카탈로그 → 쿠폰*)에서 만들어요. Stripe가 적용한 할인은 청구서에 “쿠폰(Stripe)” 행으로 표시돼요. 자체 할인 코드가 사용되면 Stripe 입력란은 꺼져요. |

**Stripe 대시보드에서 업셀을 위해 할 일:** 따로 없어요. 카드, Apple Pay, Google Pay, SEPA는 이후 결제를 위해 저장할 수 있어요. SEPA의 경우 업셀 결제는 처음에 “처리 중”이고, 앱이 10분마다 Stripe에 확인해서 입금이 확인되는 즉시 청구서를 발행해요.

**A/B 테스트:** A/B 테스트가 진행 중인 퍼널 페이지의 구매 링크에는 방문자 ID(`?ab=…`)가 자동으로 붙어요. 이 값이 구매 페이지를 거쳐 Checkout 메타데이터로 전달되어 구매가 올바른 버전에 귀속돼요.

<a id="what-happens-when-someone-pays"></a>
## 결제되면 일어나는 일

- Stripe가 `/hooks/stripe/<locationId>`로 결제를 알려요. 서명(`Stripe-Signature`, 타임스탬프 + 본문에 대한 HMAC-SHA256)을 검증하고, 5분보다 오래됐거나 틀리면 거부해요.
- 각 이벤트는 한 번만 처리돼요(Stripe는 오류가 나면 웹훅을 다시 보내요). 청구서가 두 번 “결제됨”이 되는 일은 없고, 구매 한 건에 청구서가 두 개 만들어지는 일도 없어요.
- 고객이 Stripe에서 돌아오면 앱이 Stripe에 직접 확인해요. 그래서 웹훅이 아직 도착하지 않았어도 청구서는 바로 결제됨으로 표시돼요.
- **SEPA 자동이체**는 며칠이 걸려요. Stripe가 입금을 확인할 때까지(`checkout.session.async_payment_succeeded`) 결제는 “처리 중”이에요. 그동안 청구서에는 “지금 결제” 대신 결제가 처리 중이라는 안내가 표시되고, 두 번째 결제 페이지는 열리지 않아요(고객이 두 번 결제할 수 있기 때문이에요). 3주 동안 응답이 없으면 버튼이 다시 나타나요. 실패하면 연락처 활동에 표시되고, 청구서는 다시 온라인으로 결제할 수 있어요.
- “지금 결제”를 더블 클릭해도 결제 페이지는 두 개가 아니라 하나만 열려요. 30분 안에 돌아오면 같은 페이지가 나와요(미결제 금액이 같다면요).
- 들어온 금액만 반영하고, 미결제 금액을 넘지 않아요. 미결제 금액만큼이 들어오면 청구서가 결제됨이 되고, 그보다 적으면 **부분 결제**로 반영돼요(청구서는 잔액이 남은 채 미결제 상태로 유지돼요). 더 많이 들어온 경우, 예를 들어 결제 페이지를 연 뒤 결제하기 전에 계좌이체나 대변표가 먼저 반영된 경우에는 미결제 금액만 반영돼요. 어긋난 경우(초과, 부족, 다른 통화, 미결제 금액이 없는 청구서로 들어온 금액)는 모두 청구서 로그(`payment.mismatch`)와 연락처 활동에 남아서 환불을 놓치지 않아요. 같은 결제(웹훅 재시도, PaymentIntent 이벤트, Stripe에서 돌아오기)는 한 번만 반영돼요.
- 구매 링크와 Stripe 결제는 청구서 번호 범위의 다음 번호가 붙은 **확정된** 청구서를 만들어요(GoBD, [invoicing.md](invoicing.md) 참고). 초안은 결제될 때 확정돼요. Stripe에서 환불해도 청구서가 저절로 취소되지는 않아요. 청구서의 “취소 처리”로 직접 취소해 주세요(결제가 포함된 예약에서만 자동으로 취소돼요).

<a id="testing"></a>
## 테스트

테스트 모드(`sk_test_…`)에서는 테스트 카드 `4242 4242 4242 4242`와 미래의 아무 만료일, 아무 보안 코드로 결제해요. 공개 주소가 없는 로컬 환경에서는 [Stripe CLI](https://docs.stripe.com/stripe-cli)가 웹훅을 전달해 줘요.

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
