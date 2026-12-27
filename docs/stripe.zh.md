[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · **简体中文**

<a id="stripe-payments"></a>
# Stripe 付款

每个子账户连接**各自的 Stripe 账号**。连接之后：

- **发票：**每张未付发票的客户链接（`/i/…`）上都会显示**“立即付款（银行卡、SEPA、Apple Pay …）”**。该按钮会以客户的邮箱地址打开 Stripe Checkout，金额为**未付金额**：未经改动的发票按全部明细项收取（含税，含增值税）；如果其中一部分已付款、已用贷项通知单冲抵，或者（在最终发票上）已通过部分发票扣除，则只显示一行**“余款发票 RE-…”**，并注明扣除了哪些内容（附增值税说明，与明细项相同）。如果已没有未付金额，就不会显示按钮。付款后，发票会被设为**已付款**（附日期和 Stripe 参考号），工作流触发器**“发票已付款”**随之触发，对外 Webhook 会收到 `invoice.paid`（带 `via: "Stripe"`）。
- **产品：**每个产品都有一个公开的**购买链接** `https://<domain>/buy/<product-id>`，设置了短名称后则为 `…/buy/online-kurs`。购买完成后：系统会按邮箱地址创建或匹配联系人，创建一张**已付发票**（如您希望，可自动通过邮件发送），联系人会获得标签 **`kauf:<short-name>`**（例如用于解锁课程），工作流触发器**“已购买产品”**随之触发（`product.purchased`，附带 `contactId`、`productId`、`invoiceId`）。
- **订阅产品**（按月或按年周期）以 Stripe 订阅的方式运行：每次续费都会在此创建一张已付发票，客户取消订阅时，购买标签会被再次移除。
- 在**发票与报价单**中，“Stripe 已连接”显示连接状态，“通过 Stripe”标记在线付款的发票；发票上会显示付款时间和参考号（链接到 Stripe 仪表板）。

**其他支付服务商：**除 Stripe 外，您还可以连接 **PayPal**（含“先买后付”）和 **Mollie**（iDEAL、SEPA 银行转账、银行卡、Klarna），位置在 *设置 → Stripe 与付款*。之后购买页面会询问“付款方式”，发票上会在“立即付款”旁多出第二个按钮，指向付款页面（在那里也可以兑换礼品卡），[网店](store.md)也会提供每一个已连接的服务商。订阅和分期付款仍由 Stripe 处理。设置与流程：[payment-providers.md](payment-providers.md)。

<a id="setup-5-minutes"></a>
## 设置（5 分钟）

1. **Secret key：**Stripe 仪表板 → *Developers* → *API keys* → “Secret key”（`sk_live_…`；如需试用，请先在测试模式下使用 `sk_test_…`）。在应用的 **设置 → Stripe** 中输入并保存，应用会立即检查该密钥（随时可以点击“测试连接”）。
2. **Webhook：**Stripe 仪表板 → *Developers* → *Webhooks* → **“Add endpoint”**
   - Endpoint URL：`https://<your-domain>/hooks/stripe/<locationId>`，完整地址显示在 设置 → Stripe 下，可直接复制。
   - 事件：`checkout.session.completed`、`checkout.session.async_payment_succeeded`、`checkout.session.async_payment_failed`；订阅产品还需要 `invoice.paid` 和 `customer.subscription.deleted`。可选：`charge.refunded`（工作流触发器“付款已退款”）、`invoice.payment_failed` 和 `checkout.session.async_payment_failed`（触发器“付款失败”，[docs/workflow-actions.md](workflow-actions.md#triggers)），以及 `customer.subscription.deleted`（触发器“订阅已取消 / 已结束”）。`charge.refunded`：退款会上报 `payment.refunded`（Webhook 与工作流），并冲回联盟佣金（[docs/growth.md](growth.md#affiliate-manager)）。
   - 如需使用触发器**结账已放弃（购物车放弃）**，还需添加 `checkout.session.expired`（[邮件营销](email-marketing.md#abandoned-cart)）：这样 Stripe 会在 24 小时后上报未付款的付款页面。
   - 如需使用[分期付款](payment-plans.md)和[催款](dunning.md)，还需添加：`invoice.payment_failed`、`invoice.payment_action_required`、`customer.subscription.updated`（以及上文所述的 `invoice.paid`、`customer.subscription.deleted`、`checkout.session.completed`）。对于分期付款和订阅，请在 Stripe 的 *Settings → Subscriptions and emails → Failed payments* 中设置 **Smart Retries**。
   - 创建之后，显示该 Endpoint 的**签名密钥**（`whsec_…`），并输入到 设置 → Stripe 中。
3. **付款方式：**Stripe 仪表板 → *Settings* → *Payment methods*。Checkout 会自动显示那里已启用的所有方式（银行卡、SEPA 直接借记、Apple Pay、Google Pay、Klarna …）。使用 Stripe Checkout 时，Apple Pay 无需单独验证域名。

密钥和签名密钥以加密方式存储，绝不会回传到浏览器（只显示提示 `sk_test_…abcd`）。“断开连接”会同时删除两者；之后“立即付款”和购买链接都会关闭。

<a id="buy-links"></a>
## 购买链接

产品 → 复制产品上的**“购买链接”**，并通过齿轮图标进行调整：

| 设置 | 作用 |
| --- | --- |
| 短名称 | 用 `/buy/<short-name>` 代替产品 ID（在所有子账户中唯一） |
| 买家标签 | 默认为 `kauf:<short-name>`（没有短名称时：取自产品名称） |
| 购买后跳转 | 例如课程页面或感谢页面（`https://…`）；否则应用会显示感谢页面 |
| 购买链接已启用 | 关闭 = 页面无法访问 |

该链接会打开一个简单的产品页面，显示价格（含税）和“立即购买”；如已设置，还会有订单加购和折扣码输入框（见下文）。在链接后加上 `?email=kunde@example.com`，即可在 Stripe 中预填邮箱地址（适合从漏斗或邮件中使用）。

<a id="order-bump-upsell-and-discount-codes"></a>
## 订单加购、追加销售与折扣码

同样在购买链接的齿轮对话框中，点击*保存*即可。**无需其他密钥，也无需其他 Webhook 事件**。

| 设置 | 作用 |
| --- | --- |
| 订单加购 | 第二个产品（一次性购买、同一货币）以复选框形式显示在购买页面上，并附有自己的文字。勾选后 → Stripe Checkout 中多出第二个明细项；已付发票包含两个明细项（各按自己的税率）。联系人会获得两个购买标签，两个产品都会触发“已购买产品”（加购事件带有 `via: "order_bump"`）。订阅产品同样适用（加购部分随首次付款一次性收取）。 |
| 一键追加销售 | 付款后立即推荐的一个产品（一次性购买）。为此，Checkout 会创建一个 Stripe 客户并保存付款方式（`customer_creation=always`、`payment_intent_data.setup_future_usage=off_session`）。点击“是，添加”后无需重新输入任何信息即可扣款（PaymentIntent `off_session`、`confirm`）；系统会创建单独的已付发票，标签和“已购买产品”与任何购买相同。如果银行要求确认（3-D Secure、`authentication_required`）或银行卡被拒，客户会转到普通的 Stripe 付款页面，继续支付追加销售产品（客户和邮箱已预填）。点击“不用了”则转到感谢页面，或转到主产品的跳转地址。该优惠有效期为一小时，只能接受一次。仅适用于一次性购买之后（订阅之后不适用）。对话框中会显示推荐了多少次、被接受了多少次。 |
| 折扣码 | 每个产品可设置自己的折扣码：百分比或固定金额（含税），可选择设置到期日和最大兑换次数，也可以关闭。买家在购买页面输入折扣码（即时检查，合计随之更新）；Checkout 按折后价收款，发票上会把折扣显示为单独一行。仅适用于主产品，且仅限一次性购买。设置了最大次数时，买家停留在 Stripe 付款页面期间会预留一次兑换：该页面在 31 分钟后过期，如果购买未完成，折扣码就会重新可用（SEPA 付款会一直占用，直到银行回复）。因此即使有许多买家同时购买，“前 10 名”的折扣码也只会发出十次。 |
| 允许 Stripe 优惠码 | 在 Stripe 付款页面上显示优惠码输入框（`allow_promotion_codes`）。您在 Stripe 仪表板中创建这些优惠码（*Product catalog → Coupons*）。Stripe 给予的折扣会在发票上显示为一行“优惠券（Stripe）”。如果兑换的是您自己的折扣码，则 Stripe 的输入框会关闭。 |

**追加销售在 Stripe 仪表板中的设置：**无需任何额外操作，银行卡、Apple Pay、Google Pay 和 SEPA 都可以保存供之后付款使用。使用 SEPA 时，追加销售的付款起初处于“处理中”；应用每 10 分钟向 Stripe 查询一次，款项一经确认就开具发票。

**A/B 测试：**在正在进行 A/B 测试的漏斗页面上，购买链接会自动带上访客 ID（`?ab=…`）；它会经由购买页面传入 Checkout 元数据，使该次购买归入正确的版本。

<a id="what-happens-when-someone-pays"></a>
## 有人付款时会发生什么

- Stripe 将付款上报到 `/hooks/stripe/<locationId>`。系统会校验签名（`Stripe-Signature`，对时间戳 + 正文做 HMAC-SHA256）；超过 5 分钟或签名错误 → 拒绝。
- 每个事件只处理一次（出错时 Stripe 会重复发送 Webhook）。发票绝不会被标记为“已付款”两次，一次购买也绝不会产生两张发票。
- 客户从 Stripe 返回时，应用会直接向 Stripe 查询，因此即使 Webhook 还在路上，发票也会立刻显示为已付款。
- **SEPA 直接借记**需要几天时间：在 Stripe 确认款项（`checkout.session.async_payment_succeeded`）之前，付款处于“处理中”。在此期间，发票上会显示一条付款正在处理的提示，取代“立即付款”，也不会再打开第二个付款页面（否则客户会付两次）；三周后仍无回复，按钮会重新出现。如果失败，联系人的动态中会显示，发票也可以重新在线付款。
- 双击“立即付款”只会打开一个付款页面，而不是两个；30 分钟内再次回来的客户会得到同一个页面（只要未付金额不变）。
- 收到多少就记多少，绝不超过未付金额：收到的款项等于未付金额时，发票变为已付款；少于未付金额时，记为**部分付款**（发票保持未付，余额仍待支付）。如果收到的更多，例如在打开付款页面与付款之间有银行转账或贷项通知单到账，则只记入未付金额。每一种偏差（多付、少付、其他货币、为没有未付金额的发票付款）都会出现在发票的日志（`payment.mismatch`）和联系人的动态中，以免遗漏退款。同一笔付款（Webhook 重试、PaymentIntent 事件、从 Stripe 返回）只会记账一次。
- 购买链接和 Stripe 付款会创建**已定稿**的发票，使用发票编号段中的下一个编号（GoBD，见 [invoicing.md](invoicing.md)）；草稿会在付款时定稿。在 Stripe 中退款本身不会作废发票，您需要在发票上点击“作废”来处理（只有带付款的预约才会自动处理）。

<a id="testing"></a>
## 测试

在测试模式（`sk_test_…`）下，使用测试银行卡 `4242 4242 4242 4242`，到期日填任意未来日期，安全码任意。在本地没有公网地址时，可由 [Stripe CLI](https://docs.stripe.com/stripe-cli) 转发 Webhook：

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
