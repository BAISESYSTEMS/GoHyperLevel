[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · **简体中文**

<a id="growth-attribution-affiliates--ad-reports"></a>
# 增长：归因、联盟伙伴与广告报告

三个相互配合的模块：

- **归因**：线索、客户和收入来自哪里（UTM、gclid/fbclid、来源页面、入口页面），联系人上记录首次和末次触点，并按来源/营销活动/漏斗生成报告。不使用 Google Analytics，也不使用 Meta Pixel：一切都经由您自己的服务器。
- **联盟伙伴管理**：合作伙伴用自己的链接（`?ref=<code>`）推广，从销售中获得佣金，并在小型合作伙伴专区查看自己的数据。
- **广告报告**：来自 Meta Ads 和 Google Ads 的花费、点击和线索（只读，每日获取），与归因结合后得出单条线索成本（CPL）和 ROAS。还可通过 Conversions API 将线索和购买回传给 Meta。
- **广告管理**：直接在 HyperLevel 中创建 Meta 和 Google Ads 的营销活动（创建后处于暂停状态，需检查并确认），对其进行管理，并把线索广告中的线索作为联系人取回。管理器会自动设置 UTM 参数，数据显示在同一份广告报告中，详见 [docs/ads-manager.md](ads-manager.md)。

菜单：**归因**（位于 *营销* 下）和 **联盟伙伴**（位于 *收入* 下）。权限：报告属于 *仪表板* 模块，跟踪和广告账户设置属于 *设置*，联盟伙伴属于 *发票与产品*。

<a id="attribution"></a>
## 归因

<a id="what-is-captured"></a>
### 记录哪些内容

| 位置 | 方式 |
| --- | --- |
| 漏斗页面和网站页面 | 每次请求时，服务器读取 UTM 参数（`utm_source`、`utm_medium`、`utm_campaign`、`utm_content`、`utm_term`）、点击 ID（`gclid`、`gbraid`/`wbraid`、`fbclid`、`msclkid`、`ttclid`、`li_fat_id`）、联盟代码（`ref`）和来源页面。页面会获得一个带签名的访客令牌，表单、嵌入的预约、购买链接和在线聊天都会随之发送。 |
| 购买链接 `/buy/…` | 与漏斗页面相同；令牌会一直贯穿 Stripe Checkout，直到完成购买 |
| 表单 `/f/…` | 表单所在页面的 UTM 参数 |
| 预约、在线聊天 | 令牌，或预约或聊天所在页面的地址 |
| 其他网站（WordPress 等） | 使用 *归因 → 跟踪与广告账户* 下的脚本（见下文） |

没有 UTM 时：点击 ID → 广告平台来源（`google / cpc`、`facebook / social` 等），已知搜索引擎 → `organic`，社交网络 → `social`，其他网站 → `referral`，完全没有信息 → `(direkt)`。不带 UTM 的联盟链接显示为 `affiliate / affiliate`。

在 **联系人** 上（卡片 *获客来源*）可以看到首次和末次触点，包括营销活动、漏斗和时间，下方是完整历史。“末次接触”是转化前最后一次 *非直接* 访问（先通过 Google 到访、之后直接输入网址的人，仍归于 Google）。

<a id="report"></a>
### 报告

*归因 → 报告*：时间段（可选 7/30/90 天和“年”），按 **来源**、**来源 / 媒介**、**营销活动** 或 **漏斗** 分组，按 **首次** 或 **末次接触** 归因。每行显示：新线索（时间段内创建的联系人）、赢单商机及商机金额（按赢单日期）、付费客户和收入（已付发票，含 Stripe，按付款日期）。**CSV** 可下载该表格（带 BOM，用 Excel 打开时变音符号显示正常）。

没有数据的联系人（导入、手动创建、未经同意）显示为 `(unbekannt)`。

<a id="filtering-contacts--smart-lists"></a>
### 筛选联系人与智能列表

在 **联系人** 中，一旦有数据，就可以按来源和营销活动筛选，只看首次或末次接触均可；`(ohne Herkunft)` 显示没有数据的联系人。“保存筛选”会创建智能列表，针对该智能列表的营销活动使用相同的筛选条件。通过 API：`GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`。

<a id="utm-parameters-in-ads"></a>
### 广告中的 UTM 参数

- **Meta Ads**（广告 → *URL 参数*）：`utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads**（账户 → *跟踪模板*）：`{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}`，自动标记（`gclid`）可同时保持开启。

要让广告报告生效，`utm_campaign` 必须与 **营销活动名称** 或 **营销活动 ID** 一致（不区分大小写）。

<a id="embedding-other-websites"></a>
### 嵌入其他网站

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

该脚本（可在 *跟踪与广告账户* 下直接复制）把访问报告到 `/api/public/attribution/<locationId>/touch`，仅在同意后才把令牌存入 **该** 网站自己的 Cookie，并把它附加到指向表单（`/f/`）、预约（`/book/`）和购买链接（`/buy/`）的链接及 iframe 上；在线聊天也会读取它。

来自您 Cookie 横幅的同意：

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### 漏斗页面上的同意

出于安全原因，漏斗页面在沙盒中运行，页面上的脚本无法在那里设置 Cookie。因此：

- 勾选 **“在漏斗页面显示我们自带的小提示，带‘同意 / 拒绝’（仅适用于‘仅在同意后’）”**：每个漏斗页面底部会出现一个带有 *同意 / 不用了* 的简单提示（仅在“仅在同意后”模式下，且尚未做出选择时）。
- 或者让您自己的横幅链接到 `<website>/pghl-consent?v=1`（同意）或 `?v=0`（拒绝），可用 `&r=/page` 指定返回路径（仅限同一网站上的路径）。在应用域名上，路径为 `/p/<funnel>/pghl-consent`，购买链接则为 `/a/consent?v=1&r=/buy/…`。
- **HyperLevel 的 Cookie 横幅**（*设置 → 同意与法律 → Cookie 横幅*，[docs/consent.md](consent.md#cookie-banner-cmp)）会取代这个小提示：一旦开启，只会出现 **一个** 横幅。允许 *统计* 或 *营销* 时，会设置访客 Cookie `pghl_vid`；选择结果存储在 Cookie `pghl_cmp` 中（简写形式为 `pghl_consent`），并写入日志。

<a id="settings"></a>
### 设置

*归因 → 跟踪与广告账户 → 跟踪*：

| 设置 | 作用 |
| --- | --- |
| 记录获客来源 | 关闭 = 不记录任何内容 |
| 访客 Cookie | **仅在同意后**（默认）、**始终**（仅限您有自己的法律依据时）、**从不** |
| Cookie 有效期 | 1–730 天，默认 90 |
| 提示横幅 | 见上文 |

<a id="privacy-gdpr-tdddg"></a>
## 隐私（GDPR、TDDDG）

- **没有第三方跟踪。** 不加载任何第三方脚本，所有数据都在您的数据库中。
- **Cookie `pghl_vid`：** 随机 ID（不含姓名和电子邮件），第一方，`HttpOnly`，`SameSite=Lax`，有效期可调。它在技术上 **并非必需**，依据 TDDDG（原 TTDSG）第 25 条需要征得同意。因此默认设置为“仅在同意后”。只有在您能充分证明存在其他法律依据时，才选择“始终”。
- **Cookie `pghl_consent`：** 只保存选择结果（是/否），为此在技术上是必需的。
- **未经同意时**，设备上不会存储任何内容：令牌只存在于已打开的页面中。如果有人在该页面提交表单，*本次* 访问的来源会归于新联系人（访客随表单一并发送数据）。没有 Cookie 的直接访问不留任何记录。
- **拒绝就是拒绝：** 若为 `pghl_consent=0`，或启用了 Global Privacy Control（`Sec-GPC: 1`，且没有明确同意），则完全不记录该次访问。
- **数据最小化：** 入口页面和来源页面的存储不含查询字符串（其中有时带有电子邮件或令牌）。未转化为联系人的访问，会在 Cookie 有效期届满后由应用删除。链接预览和爬虫会被忽略。
- **删除：** 删除联系人时，其完整的获客来源历史也随之消失（被遗忘权）。
- **隐私政策**，建议措辞：*“我们在自己的服务器上存储是哪个广告或网站把您带到我们这里（营销活动参数、来源页面、入口页面）。经您同意（GDPR 第 6 条第 1 款 a 项、TDDDG 第 25 条第 1 款），我们为此设置一个带随机标识符的自有 Cookie（有效期 90 天）。数据不会提供给第三方。”*，如果使用了 Meta Conversions API 和联盟计划，还需加上相应段落。
- **Conversions API（Meta）：** 将电子邮件、电话和姓名的 SHA-256 哈希值以及点击 ID 传送给 Meta。这属于向 Meta（美国，共同控制者）传输个人数据，需要 **同意**，并且要在隐私政策中说明。默认关闭；开启后，只发送通过 Meta 广告到来 **且** “跟踪与 Cookie → 营销”同意已确认（通过 Cookie 横幅或手动记录）的联系人，与 Google Ads 的离线转化相同。没有同意时，该转化在列表中显示为 *已拦截*。
- **离线转化（Google Ads）：** 将点击 ID（gclid/gbraid/wbraid）、金额，以及在线索增强型转化中电子邮件和电话的 SHA-256 哈希值传送给 Google。HyperLevel 只上传“跟踪与 Cookie → 营销”同意已确认的联系人（在事件发生时和上传前各检查一次），并以 `consent.adUserData: GRANTED` 上报。别忘了在隐私政策中加以说明。设置方法：[docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads)。
- **广告报告** 只读取汇总后的营销活动数据，不含个人数据。
- **联盟计划：** 合作伙伴的姓名、电子邮件和银行信息会为结算而存储（GDPR 第 6 条第 1 款 b 项）。合作伙伴看不到所推荐客户的姓名或电子邮件，只能看到佣金的日期、类型和金额。

<a id="affiliate-manager"></a>
## 联盟伙伴管理

<a id="setup"></a>
### 设置

1. **联盟伙伴 → 计划 → + 计划**：
   - **佣金**：按净收入的百分比，或每笔销售的固定金额，
   - **计入：** 最后一次或第一次点击，
   - **Cookie 有效期**（线索到来时，点击最多可以多久以前；访客 Cookie 本身遵循归因设置，因此请把那里的有效期设置得至少一样长），
   - **订阅续费**（是否计周期性佣金），
   - **起付金额**（最低金额）、**保留期**（0 = 手动批准，否则在 N 天后自动批准，例如为遵守撤回权设为 14 天），
   - 合作链接的 **目标链接**（留空 = 您的第一个漏斗）、公开注册、立即启用、条款。
2. 分享 **注册链接**（`https://<domain>/affiliate/<program>/join`），或在 *联盟伙伴 → + 联盟伙伴* 下手动创建合作伙伴。每位合作伙伴同时会被创建为联系人，并带有标签 `affiliate`。
3. 合作伙伴用电子邮件登录 **合作伙伴专区** `https://<domain>/affiliate/<program>`（登录链接有效期 30 分钟，仅可使用一次，使用独立的 Cookie，与管理员和成员登录互不相通）。为此，必须在 **设置 → 邮件与短信** 下设置好 SMTP 发送；在联盟伙伴上点击 *发送登录链接* 可手动发送。

合作伙伴专区中可以看到：个人链接和代码、点击、线索、销售、待处理/已批准/已支付的佣金、佣金和结算列表，以及自己的收款信息（IBAN 或 PayPal）。

<a id="how-counting-works"></a>
### 计数规则

- **点击：** 对漏斗/网站页面、购买链接或带有跟踪脚本的页面发出的请求，且带有某位已启用合作伙伴的 `?ref=<code>`。同一访客或同一连接在 24 小时内最多计一次；来自合作伙伴上次登录所用连接的点击不计入。点击的访客 ID 和连接哈希值会在两天后删除；点击本身（页面、来源页面、是否计入）保留用于统计。
- **线索：** 访客成为联系人（表单、预约、聊天、购买），且在 Cookie 有效期内存在合作伙伴的点击。一旦被推荐，就一直是被推荐的。
- **自我推荐**（与合作伙伴是同一联系人或同一电子邮件）不计入，并显示在动态中。
- **佣金：** 被推荐客户的每张已付发票，无论是手动设为已付、通过 Stripe 支付还是经购买链接购买，都会产生一笔佣金（状态 *待处理*）。订阅续费（Stripe 订阅、周期性发票）只有在计划允许时才计入。每张发票只计一次。
- **取消、退款、贷项通知单：** Stripe 退款（`charge.refunded`，请另外在 Stripe Webhook 中订阅它）、已取消的发票，或针对该发票的 **贷项通知单 / 发票更正** → 待处理/已批准的佣金会被取消；部分退款或部分贷项通知单则按比例减少（贷项通知单按已贷记净额的比例；在付款前就已开出的贷项通知单，在佣金产生时即计入）。如果佣金已经支付，或位于未结结算中，则保持原样，并产生一笔负数的 **冲回**，在下一次结算时抵扣，但不会超过已支付的金额。针对同一笔款项的退款和贷项通知单不会重复计算（以较大的减少额为准）。取消订阅只会终止未来的佣金。

<a id="approving-and-paying-out"></a>
### 批准与支付

1. *佣金*（筛选“待处理”）→ 勾选 → **批准**（或通过保留期自动批准）。
2. *结算* → **创建结算**：只要合计达到起付金额，就按合作伙伴汇总所有已批准的佣金。
3. 下载 **CSV**（所有未结结算，含 IBAN/PayPal）或 **SEPA 文件**（`pain.001.001.03`，次日执行），并在网上银行上传。SEPA 文件使用您在 **设置 → 发票** 中的 IBAN/BIC；PayPal 合作伙伴只出现在 CSV 中。
4. 转账后，点击 **已支付**，这些佣金随即显示为 *已支付*。

另外：*贷项 / 更正* 用于手动录入（也可为负数），*取消* 用于单笔佣金。

<a id="workflows"></a>
### 工作流

触发器 **“新建联盟伙伴”**（`affiliate.created`）和 **“佣金已产生”**（`affiliate.commission_created`）；`contactId` 在两种情况下都是合作伙伴的联系人（例如欢迎邮件、“您已获得佣金”）。数据：`affiliateId`、`programId`、`affiliate.{name, email, code, status, link, portal}`，或 `commissionId`、`amount_cents`、`kind`、`customerId`、`invoiceId`。

<a id="ad-reports-meta-ads--google-ads"></a>
## 广告报告（Meta Ads 与 Google Ads）

*归因 → 跟踪与广告账户*。所有密钥均加密存储，绝不会回传给浏览器。应用每天获取最近 7 天的数据（首次为 30 天），因为各平台会事后修正数据；“获取 30 天数据”和“立即获取”随时可用。

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *用户 → 系统用户* → 创建系统用户（员工角色即可），并为其分配 **广告账户**（权限 *查看广告账户*）。
2. 为您的 Meta 应用 *生成令牌*，权限为 **`ads_read`**，有效期选“永不”。
3. 在应用中填写：**广告账户 ID**（`act_1234567890` 或只填数字）和 **令牌**。“测试连接”会获取最近 7 天的数据。

读取的是 `GET /v23.0/act_<id>/insights`（营销活动层级，按天）：花费、展示、点击和线索（操作 `lead`）。如有需要，可通过 `PUT /api/ads/accounts/meta` 中的 `api_version` 更改 API 版本。

**Conversions API（可选）：** 填写事件管理工具中的像素/数据集 ID 并勾选复选框；此时上面的令牌还需要有该数据集的访问权限（或者另外填写一个 CAPI 令牌，事件管理工具 → 设置 → *生成访问令牌*）。发送的是 `Lead`（来自表单、预约或聊天的首次联系）和 `Purchase`（每张已付发票，含金额），以 `action_source: system_generated` 发送，附带经哈希的电子邮件/电话/姓名、`external_id`，以及（如有）来自 `fbclid` 的 `fbc`。每个转化恰好发送一次（`event_id` 为 `lead_<contact>` / `purchase_<invoice>`）；使用 **测试代码** 时，它们会显示在 *测试事件* 下。“已发送的转化”列表显示状态和错误。隐私：见上文。

### Google Ads

Google Ads API 需要四样东西，设置一次后即可运行：

1. **开发者令牌：** Google Ads（管理账号/MCC）→ *工具 → API 中心*。对于您自己的账户，“Explorer”/“Basic”级别的访问权限就够了；测试令牌只能读取测试账户。
2. **OAuth 客户端：** [Google Cloud Console](https://console.cloud.google.com) → 创建项目 → 启用 *Google Ads API* → *API 和服务 → 凭据 → OAuth 客户端 ID*（类型“Web 应用”，已授权的重定向 URI 为 `https://developers.google.com/oauthplayground`）。记下客户端 ID 和客户端密钥。
3. **刷新令牌**（无需自己的登录表单，手动获取）：[OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → 齿轮图标 → *使用您自己的 OAuth 凭据* → 填入客户端 ID/密钥 → 在左侧输入范围 `https://www.googleapis.com/auth/adwords` → 使用有权访问该广告账户的 Google 账号 *授权 API* → *用授权码换取令牌* → 复制 **刷新令牌**。（如果 OAuth 同意屏幕设置为“测试”，令牌将在 7 天后过期，请将其设置为“正式版”。）
4. 广告账户的 **客户 ID**（`123-456-7890`，位于 Google Ads 右上角）；如果通过管理账号访问，还需填写其 ID 作为 **管理账号 ID**。

读取的是 `googleAds:searchStream`（API `v21`，可通过 `api_version` 更改）：每个营销活动、每天的费用、展示、点击和转化。

<a id="cpl-and-roas"></a>
### CPL 与 ROAS

*归因 → 广告：CPL 与 ROAS*：按营销活动显示花费、点击、CTR、平台统计的线索、**CRM 中的线索**（`utm_campaign` 与营销活动名称或 ID 相符的联系人；Meta 营销活动要求来源为 facebook/instagram，Google 要求来源为 google）、**单条线索成本**（花费 ÷ CRM 线索）、**收入**（这些线索在该时间段内的已付发票）和 **ROAS**（收入 ÷ 花费）。上方是每日花费。线索按您的选择，以末次接触（默认）或首次接触计算。

## API

| 模块 | 接口 |
| --- | --- |
| 归因 | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`、`GET /api/attribution/report.csv`（参数相同）、`GET /api/attribution/sources`、`GET /api/contacts/:id/attribution`、`GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`；筛选 `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| 联盟伙伴 | `GET/POST /api/affiliates/programs`、`PATCH/DELETE /api/affiliates/programs/:id`、`GET/POST /api/affiliates`（`?program_id&status`）、`PATCH/DELETE /api/affiliates/:id`、`POST /api/affiliates/:id/login-link`、`GET /api/affiliates/overview`、`GET /api/affiliates/commissions?status&affiliate_id`、`POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`、`POST /api/affiliates/commissions/approve` `{ids}`、`POST /api/affiliates/commissions/:id/reverse`、`GET/POST /api/affiliates/payouts`、`POST /api/affiliates/payouts/:id/paid`、`DELETE /api/affiliates/payouts/:id`、`GET /api/affiliates/payouts/export.csv?ids=`、`GET /api/affiliates/payouts/sepa.xml?ids=` |
| 广告 | `GET /api/ads/accounts`、`PUT/DELETE /api/ads/accounts/meta\|google`、`POST /api/ads/accounts/:platform/test`、`POST /api/ads/sync` `{platform?, days?}`、`GET /api/ads/report?from&to&model`、`GET /api/ads/capi-log` |
| 公开 | `GET /a/<locationId>/t.js`、`POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`、`GET /a/consent?v=1\|0&r=`、`<website>/pghl-consent?v=1\|0&r=`、合作伙伴专区 `/affiliate/<program>`（以及 `/join`、`/login`、`/auth`） |

MCP 工具：`ghl_attribution_report`（按来源/营销活动/漏斗统计线索、商机、收入）和 `ghl_list_affiliates`（合作伙伴及其数据，不含银行信息）。
