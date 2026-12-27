[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · [Français](email-marketing.fr.md) · [Português](email-marketing.pt.md) · [Italiano](email-marketing.it.md) · [Türkçe](email-marketing.tr.md) · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · **简体中文**

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# 邮件营销：测试、分群、模板与送达率

具备 Klaviyo、ActiveCampaign 或 Brevo 级别的营销活动能力，无需额外服务。所有功能都在 **营销活动** 下：*营销活动* 标签页（草稿中含 A/B 测试、提醒和发送时间）、*分群*、*模板库*、*模板*、*送达率* 和 *触发链接*。这些页面会单独加载，因此应用的其余部分不会变大。

- [简单模式](#simple-mode)
- [A/B 测试](#ab-tests)
- [提醒未打开者](#reminder-to-non-openers)
- [在最佳时间发送](#send-at-the-best-time)
- [按行为分群](#segments-by-behavior)
- [使用模板的 WhatsApp 营销活动](#whatsapp-campaigns-with-templates)
- [弃购提醒](#abandoned-cart)
- [模板库](#template-gallery)
- [送达率](#deliverability)
- [页脚中的偏好中心](#preference-center-in-the-footer)
- [REST API 与 MCP](#rest-api-and-mcp)
- [面向开发者](#for-developers)

<a id="simple-mode"></a>
## 简单模式

在[简单模式](theming.md#einfach-modus)下，营销活动草稿只显示名称、渠道、主题、内容、智能列表、标签、测试和发送。在 **更多字段** 中可以找到：发件人名称和 *文本为 HTML*、分群以及“包含任一标签”/“不含标签”、**A/B 测试与未打开者提醒** 和 **各联系人发送时间与速度**。只要某个区域中有任何设置，该区域就会自动展开。在邮件设计器中，区块、分区和整封邮件的颜色、间距、对齐方式和按钮外观都在 **外观** 下（只要与默认值不同就会展开）。专业模式则和以前一样显示全部内容。

<a id="ab-tests"></a>
## A/B 测试

在 **邮件营销活动** 的草稿中 → **A/B 测试** 卡片 → *测试主题或内容*。

| 设置 | 含义 |
| --- | --- |
| 版本 | A（原版）以及另外 1–3 个版本。每个版本都有一个 **主题**，可选 **发件人名称**（地址保持不变），还可选 **单独的内容**（在邮件设计器中设置；*单独设计内容* 会以原版的副本作为起点）。每个版本至少要有一处与原版不同。 |
| 测试组 | 收件人的 5–50%（默认 20%），在各版本之间平均分配。分组是随机的，但可重复（同一份草稿得到相同的分配）。每个版本至少需要 2 名收件人，否则营销活动会不经测试直接发送给所有人（原因会显示在结果中）。 |
| 获胜依据 | **打开**（真人）、**点击** 或 **收入**（联系人在邮件发出后 14 天内已付款的发票）。比较的是每位收件人的情况，而不是原始计数。机器打开（Apple Mail、Gmail 图片代理、扫描程序）从不计入。 |
| 等待时间 | 1 小时到 14 天（默认 24 小时）。 |

**流程：** 发送时，测试邮件发给测试组，其余收件人等待（状态为 *等待获胜版本*，营销活动显示 *A/B 测试进行中*）。等待时间结束后，服务器确定获胜版本，并发送给所有在等待的收件人。如果打平，则由下一项指标决定（先看点击，再看打开），然后取字母较小的版本；如果没有任何事件，则发送原版。

**结果：** 在营销活动中，*A/B 测试：结果* 卡片会按版本显示已发送、已打开、已点击、购买者、收入，以及与原版相比的评估（“明显更好”、“无明显差异”、“为时尚早”、更优的概率）。测试等待期间，您可以 **立即确定获胜版本**（自动确定，或用“发送 B”指定某个版本）。此后决定即为最终结果。在草稿中，*测试* 可以按需把指定版本发送给测试联系人。

<a id="reminder-to-non-openers"></a>
## 提醒未打开者

草稿中（或之后在进行中或已发送的营销活动上）的 **提醒未打开者** 卡片：新的 **主题**、时间（1 小时到 30 天，默认发送结束后 72 小时），以及可选的另一个发件人名称。

- 收到邮件但 **没有以真人身份打开或点击** 的人会收到提醒。邮件程序在后台加载图片不算打开，因此这些读者不会被误跳过。
- 提醒会成为一个独立的营销活动（在列表中标记为 *提醒*）。它只发送一次，不会再次提醒。期间已退订、设置了“免打扰”或撤回了同意的人会被跳过，与任何营销活动一样。
- 在已发送完毕的营销活动上，还有 **立即发送给未打开者**。如果没有未打开者，则不会创建提醒（原因会显示在卡片中）。

<a id="send-at-the-best-time"></a>
## 在最佳时间发送

在 *发送* → **发送时间** → *在每位联系人的最佳时间*。在 24 小时内，每位联系人会在其通常打开邮件的那个小时收到邮件。

- 依据是最近几个月 **真人的打开记录**（表 `email_events`，不含机器打开）：为每位联系人按项目时区生成按小时的分布，并用相邻小时做平滑处理（凌晨 3 点的一次打开不会形成最佳时间）。
- **回退规则：** 没有自己数据的联系人使用整个项目最受欢迎的小时；完全没有数据时使用 *默认发送时间*（*送达率 → 设置*，默认上午 10 点）。
- 发送会按每位联系人不同的固定分钟偏移错开（整点不会拥堵）。已经处在其时段内的联系人会立即收到邮件；其余人在下一个匹配的小时收到，最迟 24 小时后。时间在开始时计算一次（A/B 测试则在发送获胜版本时计算）。
- *显示分布* 会事先显示有多少收件人落在哪个小时，以及有多少数据。夏令时变化按月考虑；在月中，某个小时可能会有偏差。
- 可与定时发送（*计划发送时间*）和预热计划组合使用。

<a id="segments-by-behavior"></a>
## 按行为分群

**营销活动 → 分群**（REST：`/api/segments`）。分群是由 **条件** 组成的已保存受众，条件之间用 *全部*（AND）或 *至少一个*（OR）组合；分组最多可嵌套 4 层（最多 60 个条件），每个条件和每个分组都可以用 *非* 取反。分群底部会 **实时** 显示匹配的联系人数量，并附带示例。

| 条件 | 示例 |
| --- | --- |
| 邮件行为 | 已打开 / 已点击 / 未打开 / 已收到：任意营销活动或指定营销活动，最近 N 天内 |
| 购买 | 已购买（指定产品）/ 未购买，最近 N 天内 |
| 访问过的页面 | 访问的入口页面包含 `/preise`，最近 N 天内（来自[归因](growth.md)的访客跟踪：漏斗、网站、带 UTM 的链接） |
| 表单 | 已提交 / 未提交指定表单 |
| 标签、联系人字段 | 带有某标签；字段等于 / 包含 / 以…开头 / 为空 / 大于 / 早于某日期……，也包括自定义字段 |
| 同意 | 已有 / 缺少邮件、短信或 WhatsApp 的同意（发送闸门的判定） |
| 最近活动、创建时间 | 最近 N 天内 / 早于 N 天前；从未活跃 |
| 对邮件的兴趣 | 最近 N 天内活跃 / 虽然至少收到 X 封邮件却从不打开 |
| 地址检查、免打扰 | 地址正常 / 有风险 / 无效 / 未检查；已设置“免打扰” |
| 其他分群 | 属于另一个已保存的分群 |

对话框中的 **快速开始**：*点击但未购买*、*长期未打开*、*新加入名单*、*访问过价格页面但未购买*、*活跃读者*。

**使用方式：**
- **在营销活动中：** *收件人* 卡片 → *分群（行为）*。分群会与标签和智能列表组合（必须全部满足）。发送闸门照常生效：同意、“免打扰”和地址检查仍然优先。
- **在工作流中：** 触发器 **联系人加入分群** 和 **联系人离开分群**（`segment.entered`、`segment.left`）。为此请在分群上开启 *监控加入和退出*；成员关系每 5 分钟重新计算一次。开启时（以及定义更改后），当前的现有成员只会被记录，不会触发任何操作。
- *启动营销活动* 会立即用该分群创建草稿；*查看联系人* 会列出成员。

只要分群还被草稿、已计划或进行中的营销活动、已启用的工作流或另一个分群使用，就无法删除。如果仍被移除，使用它的营销活动将不会发给任何人（绝不会发给所有人）。

<a id="whatsapp-campaigns-with-templates"></a>
## 使用模板的 WhatsApp 营销活动

在营销活动中选择 **WhatsApp** 渠道。发送的是经 Meta **审核通过的模板**（连接和模板来自 *设置 → 渠道*，参见 [meta-channels.md](meta-channels.md)）。模板占位符的值可以包含合并字段（`{{contact.first_name|du}}`）。

- 服务器会从 Meta 读取 **类别**，绝不来自浏览器。**营销** 模板属于广告：只有拥有有效 **WhatsApp 同意** 的联系人才会收到消息（即[发送闸门](consent.md)）。**服务模板（Utility）** 不需要广告同意，但“免打扰”和缺少号码的联系人仍会被排除。**一次性验证码模板（Authentication）** 不能作为营销活动发送。
- 缺少或未通过审核的模板、未填写的占位符以及缺少连接，都会在发送前被拒绝，并给出清晰的提示。收件人数量会显示有多少人因缺少同意而被跳过。
- 发送速度、定时和分群的规则与邮件相同；A/B 测试、提醒和发送时间仅适用于邮件。

<a id="abandoned-cart"></a>
## 弃购提醒

触发器 **结账已放弃（弃单）**（`checkout.abandoned`）和工作流模板 **弃购系列**（*自动化 → 新建工作流*）。

- 当未付款的支付页面在 24 小时后过期时，Stripe 会报告 `checkout.session.expired`。请 **在 Stripe Webhook 中启用此事件**（参见 [stripe.md](stripe.md)）。只考虑本项目的产品购买，不包括发票链接。
- 系统通过邮箱地址（来自结账或购买链接）识别联系人。只有在 *送达率 → 设置 → 弃购提醒* 允许时，未知地址才会创建联系人，默认不创建。期间已购买该产品的人不会收到任何内容。
- **网店**（[store.md](store.md#abandoned-carts)）也会报告 `checkout.abandoned`：购物车带有邮箱地址，并且在设定时间（默认 60 分钟）后没有已付款订单。此时 `{{event.recovery_url}}` 会指向带有该购物车的结账页，`{{event.source}}` 为 `store`。
- 联系人会获得标签 `warenkorbabbruch`（购买后会再次移除）。事件包含 `{{event.product_name}}`、`{{event.recovery_url}}`（购买页面链接）、`{{event.amount_cents}}` 和 `{{event.currency}}`。
- 该模板会在 0、2 和 5 天后发送模板库中的三封邮件（电商类：*Warenkorb: du hast etwas vergessen*（“购物车：您落下了东西”）、*noch unsicher?*（“还在犹豫？”）、*letzte Erinnerung*（“最后提醒”））。每次等待之后，目标检查会确认标签是否仍在；期间已购买的人会退出该系列。广告邮件在这里同样需要有效的同意。

<a id="template-gallery"></a>
## 模板库

**营销活动 → 模板库**：60 个现成的、自适应的德语模板，分为 13 个类别：新闻简报、优惠与折扣、欢迎、活动与邀请、网络研讨会、课程与培训、发票与付款、节假日与季节、B2B 与销售、教练与咨询、手工业与服务、电商、反馈与重新激活。

- 可 **搜索** 名称、描述和关键词（容忍变音符号：“gruesse”能找到“Grüße”）；类别上的数字对应搜索结果。
- 点击会打开 **预览**（电脑和智能手机，带示例数据）。可以 *用它新建营销活动*，或 *存为自定义模板*（会出现在 *模板* 下）。在营销活动草稿中，*从模板库选择* 会把模板用于当前营销活动（可选同时采用模板的主题）。
- 这些模板就是[邮件设计器](email-builder.md)中完全普通的设计：之后可以随意修改。它们带有预览文本、含地址和退订链接的页脚、足够的对比度和较大的点击区域。模板上会标注 *Sie* / *du*（正式 / 非正式称呼）和 *Service*（发票、订单，非广告）。

<a id="deliverability"></a>
## 送达率

**营销活动 → 送达率**（发件域名的 SPF、DKIM 和 DMARC 检查见 [deliverability.md](deliverability.md)）。

**信誉。** 营销邮件的退回率、投诉率和退订率：总体、**按营销活动、按收件人域名和按周**（30 天到 1 年）：

| 数值 | 警告起点 | 严重起点 |
| --- | --- | --- |
| 退回 | 2% | 5% |
| 垃圾邮件投诉 | 0.1% | 0.3% |
| 退订 | 0.5% | 1% |

发送不足 100 封邮件时，比率几乎没有参考意义（“数据太少”）；只有多起投诉才会提前预警。每条警告都会说明该怎么做。退订会归因于联系人在此前 7 天内收到的最后一封营销邮件。警告也会显示在营销活动和发送窗口中。

**预热计划。** 新的发件域名需要时间。该计划（*稳妥*：约 6 周，从每天 20 封邮件起；*标准*：约 4 周，从 50 封起；*快速*：约 2.5 周，从 100 封起）会限制 **每天的营销邮件数量**，并每天提高上限，直到正常运行。营销活动在发送时遵守该限制；放不下的部分在第二天发出，最近打开过邮件的联系人优先。如果数值变为严重，**上限会减半**。*暂停* 会解除上限，直到您恢复为止。

**名单维护。**
- **反复软退回：** 连续 3 次（可调整为 2–10 次）投递失败（90 天内）后，该地址会被设为“免打扰”，每小时自动执行，或点击一下执行（*全部排除*）。
- **休眠分群：** 已收到邮件 N 个月（默认 6 个月）却从不打开或点击的联系人，会进入自动创建的分群 *休眠：长期未打开*，也可选同时加上标签 `inaktiv`。请先发送一封重新激活邮件，再做清理。

**地址检查。** 检查拼写、域名能否接收邮件（**MX**，以 A 记录为备用，“null MX”= 无效）、**一次性域名**、**角色地址**（`info@`、`support@` 等），并对知名域名中的拼写错误给出更正建议（`gmial.com`）。结果：*正常*、*有风险*（能送达，但风险较大）或 *无效*（会退回）。新联系人会在后台检查；营销活动会忽略无效地址（对一次性地址和角色地址也可调整）。DNS 故障绝不会使地址变为无效。*标记无效地址* 会给它们加上标签 *E-Mail prüfen*（“检查邮箱”）；*手动检查地址* 会立即测试最多 200 个地址。DNS 查询只在运行中的服务器上执行（测试和离线运行只检查拼写和词表）。

**设置：** 软退回上限、自动排除、多少个月后视为“不活跃”、地址检查规则、默认发送时间、针对未知地址的弃购提醒。

<a id="preference-center-in-the-footer"></a>
## 页脚中的偏好中心

只要 *设置 → 同意 → 广告邮件链接到偏好页面* 处于开启状态，[偏好中心](consent.md)（选择主题和渠道，而不是完全退订）就会自动链接在营销邮件中 **“退订”旁边**。在设计器中，可以在页脚区块里更改链接文字（*偏好链接*）；如果您用 `{{preferences_url}}` 设置了自己的链接，就不会再多出第二个。退订链接始终保留；跟踪也不会重定向这两个链接。

<a id="conditional-content"></a>
## 条件内容

在每封邮件、短信、工作流消息和带占位符的文档中，都可以让某些段落取决于条件：在邮件设计器中，直接写进文本区块即可：

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **运算符：** `==`、`!=`、`contains`/`enthält`（文本包含）、`has`/`hat`（列表包含，例如标签）、`>`、`>=`、`<`、`<=`（数字）；没有运算符时，字段只需非空；前面加 `not`/`!` 表示取反。不区分大小写。单词运算符前要有一个空格（`contact.tags has "VIP"`，而不是 `contact.tagshas "VIP"`）。
- 区块可以嵌套，也可以带 `{{else}}`；不完整的区块会保持原样（消息绝不会因此损坏）。超过 200 万个字符的模板不会被计算，会原样发出。
- 在网站上，可以用链接的参数实现同样的效果：`{{#if url.quelle == "facebook"}}…{{/if}}`（[sites.md](sites.md#seo--access)）。
- 技术实现：`services/template-conditions.ts`（解析器，纯函数，线性复杂度：用手写的标签扫描器代替会回溯的正则表达式，因此精心构造的模板无法阻塞服务器），由 `modules/template-conditions.ts` 通过 `core/template.ts` 中的 `templatePass` 接入；测试位于 `tests/gaps-sites-marketing.test.ts` 和 `tests/sec-w10b-template.test.ts`。

<a id="rest-api-and-mcp"></a>
## REST API 与 MCP

| 端点 | 用途 |
| --- | --- |
| `GET /api/campaigns/:id/ab` | A/B 测试的结果（版本、比率、评估、状态） |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | 在测试等待期间立即确定获胜版本（不带 `key` 时自动确定） |
| `POST/DELETE /api/campaigns/:id/resend` | 设置未打开者提醒（`{subject, after_hours, sender_name?, now?}`）或将其移除 |
| `GET /api/campaigns/:id/sto` | 当前所选收件人的发送小时分布 |
| `PATCH /api/campaigns/:id` | 另外支持 `ab`、`resend`、`send_mode`（`now`/`sto`）、`sender_name`、`wa_template` `{name, language, values}`；`filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | 分群；`count` 会统计未保存的定义 `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | 模板库 |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | 预热计划（`{plan: conservative\|standard\|fast, domain?}`、`{paused}`） |
| `GET /api/deliverability/reputation?days=` | 按营销活动、域名、周统计的比率，含阈值和警告 |
| `GET/PUT /api/deliverability/settings` | 名单维护、地址检查、发送时间、弃购提醒的设置 |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | 软退回与休眠 |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | 地址检查 |

MCP 工具：`ghl_campaign_ab_results`（A/B 结果和提醒）、`ghl_list_segments`、`ghl_segment_count`、`ghl_save_segment`、`ghl_email_gallery`（列出、搜索、采用模板）、`ghl_deliverability_report`。权限：*营销活动* 模块；所有拥有读取权限的人都可以查看分群和模板库。

<a id="for-developers"></a>
## 面向开发者

逻辑与数据库相互分离，每个函数都有自己的模块：没有任何函数位于 `server.ts` 或 state 中。

| 文件 | 内容 |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | 配置、分组、获胜版本（纯函数）以及来自数据库的数据 |
| `server/services/mk-sto.ts` | 小时分布、平滑、最佳时间、每位联系人的发送时间 |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | 校验定义、将其转换为 **一个** SQL 条件、计数、监控 |
| `server/services/campaign-run.ts` | 发送循环：受众、分组、预热上限、发送时间、WhatsApp、获胜版本、提醒 |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | 送达率 |
| `server/services/mk-whatsapp.ts` | 检查营销活动的 WhatsApp 模板 |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | 模板（构建块、主题、60 个设计）、搜索、预览 |
| `server/modules/mk-abandoned.ts` | 通过 `app.services.stripeTaps` 提供触发器 `checkout.abandoned` 和工作流模板 |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | 界面（分群、模板库和送达率只在打开对应标签页时才加载） |

**每位收件人恰好一次：** 发送前会先预留收件人（状态为 *发送中*）；同时运行的第二个发送进程（“发送”与调度器）会跳过他们。只有当没有任何内容在等待、也没有任何内容在传输中时，营销活动才算完成。服务器重启时正在传输的消息不会重发（服务商可能已经接收）：30 分钟后，它会在列表中显示为 *错误*，并附带“Versand unterbrochen”（“发送已中断”）。

测试：`tests/mk-*.test.ts`（A/B 获胜版本、提醒、发送时间、分群与计数、弃购提醒、预热上限、阈值、地址检查、WhatsApp、模板库、偏好链接）以及 `tests/tenant-isolation.test.ts` 中的租户隔离（种子数据在 `tests/security-fixtures.ts`）。
