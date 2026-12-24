[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · **简体中文**

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# 集成：Zapier、Make、n8n、REST hooks、入站 Webhook、HubSpot 迁移、Lexware Office/sevDesk

HubSpot 用户熟悉的“应用与集成”功能，这里都有——可自托管，无需应用市场。带实时状态的概览：

- **代理商 → 集成 → 目录**：所有内置集成（Stripe、Twilio、Meta/WhatsApp、Google/Microsoft、Google 资料、Todoist、Postiz、OpenShorts（视频工作室）、Norman、Supabase、Anthropic、广告账户、SMTP/IMAP、MCP），以及 Zapier、Make、n8n、REST hooks、入站 Webhook 和来自 HubSpot/GHL 的数据迁移——支持搜索、分类、状态（已设置/不完整/待处理/就绪）和说明。按子账户设置的集成会显示“已设置 x/y 个子账户”。原来的设置卡片现在位于**设置**下。各模块可通过 `app.services.catalogExtra` 添加自己的条目，包括状态探测（例如视频工作室）。
- **子账户 → 应用**：当前子账户的同一目录。客户登录只会看到代理商设置，显示为“由代理商设置”。内置集成下方会显示来自 **Composio** 的匹配应用（250 多个应用，带托管登录）；另有“Composio 应用”“应用事件”“AI 与 MCP”和“直接连接”（Slack/Discord、Notion、Google Sheets）几个标签页——参见 [docs/connectors.md](connectors.md)。

状态来自现有的状态接口（`GET /api/stripe`、`/api/telephony/settings`、`/api/settings/meta`、`/api/ai/settings`、`/api/ads/accounts`、`/api/agency/todoist` 等），不会调用任何外部 API。API：`GET /api/integrations/catalog`（子账户）、`GET /api/agency/integrations/catalog`（仅限管理员）。

## REST hooks

面向自动化工具的即时触发器，遵循 REST hook 模式（Zapier 中常见的做法）：工具为某个触发器注册目标 URL，HyperLevel 会把每个匹配的事件通过 `POST` 发送到该地址。

| 接口 | 用途 |
| --- | --- |
| `GET /api/hooks/me` | 测试连接（子账户的名称/ID） |
| `GET /api/hooks/triggers` | 带筛选条件的触发器 |
| `GET /api/hooks/triggers/:key/sample` | 示例数据：最近 30 天内最新的三个真实事件，没有则返回模板（按 GDPR 删除联系人时，会一并移除其示例和送达记录） |
| `POST /api/hooks` | 订阅：`{target_url, event, filters?, source?, label?}`（`hookUrl`/`url`/`targetUrl` 同样可用）→ 返回带 `id` 和 `secret` 的订阅 |
| `GET /api/hooks`、`GET/PATCH/DELETE /api/hooks/:id` | 列表、暂停/恢复（`{status: active\|paused}`）、更改筛选条件、取消订阅 |
| `POST /api/hooks/:id/test` | 立即送达一条示例 |
| `GET /api/hooks/deliveries`、`GET /api/hooks/deliveries/:id`、`POST /api/hooks/deliveries/:id/retry` | 送达日志（30 天）、含请求体/响应的详情、重新发送 |

**触发器**（`event`）：`contact.created`、`contact.updated`、`contact.tagged`（筛选条件 `tag`）、`opportunity.created`（`pipeline_id`）、`opportunity.stage_changed`（`pipeline_id`、`stage_id`）、`opportunity.won`、`opportunity.lost`（`pipeline_id`）、`form.submitted`（`form_id`）、`appointment.booked`、`appointment.cancelled`（`calendar_id`）、`invoice.paid`、`product.purchased`（`product_id`）、`task.completed`、`message.inbound`（`channel`）、`call.missed`、`review.received`（自有评价、Google 评价和[其他平台](reputation.md)的评价，字段为 `source`）、`any`（所有事件，可选 `events: [...]`）。

**载荷**：`{id, event, type, location_id, occurred_at, contact_id, contact, data}`——同一个事件的 `id` 始终相同（用于去重），`contact` 是完整的联系人，`data` 是原始数据（例如 `data.opportunity`、`data.appointment`、`data.invoice`）。

**送达**：请求头 `x-pghl-signature = sha256(secret + body)`（与外发 Webhook 相同），另有 `x-pghl-event`、`x-pghl-delivery`、`x-pghl-hook`、`x-pghl-attempt`。2xx 表示已送达。网络错误、超时（10 秒）、408、429 和 5xx 会重试：依次在 1 分钟、5 分钟、30 分钟、2 小时和 6 小时后重试（最多 6 次）。其他 4xx 为最终结果，不再重试。连续三次返回 **410 Gone** 时，订阅会被停用（可在列表中重新启用）。指向内部网络的目标地址会被拦截。

**操作**（`POST /api/hooks/actions/<action>`，它们通过常规 REST API 在内部运行，使用相同的权限、检查和日志）：`create_contact`、`update_contact`（按 `contact_id`/`email`/`phone`，另有 `new_email`）、`add_tag`、`remove_tag`、`create_opportunity`（销售管道/阶段可按 ID **或名称**指定）、`move_stage`、`create_task`、`add_note`、`send_message`、`create_invoice_draft`（`items: [{name, qty, price}]`，价格为不含税欧元，或使用 `price_cents`）。如果联系人无法通过邮箱/电话识别，`add_tag`、`create_opportunity`、`create_task`、`add_note`、`send_message` 和 `create_invoice_draft` 会自动创建该联系人。**搜索**：`GET /api/hooks/search/contacts?email|phone|q|id`、`GET /api/hooks/search/opportunities?contact_id|email|status|q|id`（各最多返回 10 条）。

登录方式：子账户密钥（`pghl_…`，设置 → API 与 Webhook）或代理商密钥（`pghla_…`）加 `x-location-id`。在界面中，**设置 → API 与 Webhook** 会显示订阅（来源 Zapier/Make/n8n/API、状态、最近一次响应）和送达日志。

## Zapier

代码仓库中提供了现成的私有应用：`integrations/zapier/`（Zapier Platform CLI）。是否上传由您自行决定：

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

在 Zapier 中连接：地址（例如 `https://crm.example.com`）、API 密钥，使用代理商密钥时还需填写子账户 ID。内含：全部 17 个即时触发器、10 个操作、“查找联系人（或创建）”“查找商机”，以及销售管道、阶段、标签、表单、日历、产品的下拉列表。详情：[integrations/zapier/README.md](../integrations/zapier/README.md)。

## Make

`integrations/make/` 中提供了 JSON 形式的自定义应用（基础配置、连接、带关联/取消关联的专用 Webhook、即时触发器、操作、搜索、RPC）。请在 Make 的 **Custom Apps** 下创建，并粘贴各部分内容：[integrations/make/README.md](../integrations/make/README.md)。

## n8n

`integrations/n8n/` 中提供了可导入的模板（仅使用 Webhook、HTTP Request 和手动触发节点）：创建订阅、接收事件、表单 → 商机、赢单 → 发票草稿、外部线索、未接来电 → 回电。在 n8n 中的访问方式：使用请求头认证“HyperLevel API”，值为 `Authorization: Bearer pghl_…`。[integrations/n8n/README.md](../integrations/n8n/README.md)。

<a id="inbound-webhooks"></a>
## 入站 Webhook

工作流触发器**“已收到 Webhook（含字段映射）”**（`webhook.received`）——适用于只能“向某个 URL 发送 Webhook”的工具（网店、Typeform、Calendly、您自己的网站）：

- 每个使用此触发器的工作流都会获得一个保密 URL：`https://<domain>/hooks/in/<token>`（在触发器中复制；点击“新 URL”会使旧地址失效）。
- 最近五次请求会保存为**测试数据**（最多保留 30 天）；“等待测试数据”会立即显示新的请求。在**测试模式**下，请求只会被保存，工作流不会启动。如果工作流未启用，该 URL 会返回 409（测试数据仍会保存）。按 GDPR 删除联系人时，包含其邮箱地址或电话号码的测试数据会一并移除。
- **字段映射**：JSON 中的路径（`customer.email`、`items.0.sku`、`order[0].id`）→ 联系人字段、自定义字段（`custom.<key>`）、标签或“免打扰”；“自动对应”会按名称推荐字段，“预览”会在不保存的情况下显示结果。没有映射时，会直接读取 `email`、`phone`、`first_name`、`last_name`、`name`、`company` 等字段以及 `tags`（或从 `contact` 中读取）。此外，每个工作流还可设置固定标签。
- 系统按邮箱/电话创建或合并联系人，然后启动工作流；在工作流中，整个 JSON 可通过 `{{webhook.…}}` 使用。
- **可选签名**：“要求签名”会生成一个密钥（只显示一次，加密保存）。之后每个请求都必须携带 `X-Signature-256: sha256=<原始请求体的 HMAC-SHA256，十六进制>`（也可使用 `X-Hub-Signature-256`、`X-Pghl-Hmac`，Base64 同样可行），否则返回 401。
- 每个 URL 的**限制**：默认每分钟 60 个请求（可设 1–600），超出则返回 429。
- **重试**：如果发送方附带了投递 ID（`webhook-id`、`svix-id`、`Idempotency-Key`、`X-Webhook-Id`、`X-Delivery-Id`、`X-GitHub-Delivery`、`X-Shopify-Webhook-Id` 等），同一次投递只会启动一次工作流（保留 7 天）；重试会收到 `{ok: true, duplicate: true}`。没有 ID 时，每个请求都会计入。

API（登录或使用密钥）：`GET/PUT /api/inbound-webhooks/:workflowId`（`{mapping: [{from, to}], tags, capture, rate_limit}`）、`POST …/secret`（`{enabled: false}` 表示关闭）、`POST …/rotate`、`POST …/preview`（`{capture_id?, payload?, mapping?}`）、`DELETE …/captures`。经典触发器“入站 Webhook”（`/hooks/workflow/:id?key=`）同样通过投递 ID 识别重试，并对缺少邮箱、电话和名称的请求返回 400（否则会创建空联系人）。

<a id="hubspot-import"></a>
## HubSpot 导入

**设置 → 导入 → 从 HubSpot 迁移**会把一个 HubSpot 账号导入当前子账户。

1. 在 HubSpot 中：Settings → Integrations → **Private Apps** → “Create a private app”。权限范围（只读）：`crm.objects.contacts.read`、`crm.objects.companies.read`、`crm.objects.deals.read`、`crm.objects.owners.read`、`crm.schemas.contacts.read`、`crm.lists.read`、`tickets`、`sales-email-read`。
2. 输入令牌（`pat-…`）——系统会进行校验（`/account-info/v3/details`），**加密**保存且不再显示；“断开连接”会将其删除。
3. 选择要导入的部分并运行**试运行**：显示 HubSpot 中各部分的数量、已导入的数量和新增的数量。
4. **开始导入**：在后台运行，显示各步骤的进度并记录日志；可“暂停”和“继续”（出错或服务器重启后也可以，会从保存的位置接着运行）。

| HubSpot | HyperLevel |
| --- | --- |
| Owner | 邮箱相同的用户（用于联系人、商机、任务的“负责人”）；没有匹配时：在日志中留下提示 |
| Contact properties | 自定义字段（您自己创建的全部字段，外加职位、生命周期阶段、线索状态、行业、州/省、手机）；选择值以纯文本导入 |
| Contacts | 联系人（姓名、邮箱、电话/手机、公司、地址、网站、生日、创建日期、来源“HubSpot”）；邮箱相同的现有联系人会被合并 |
| Companies | 公司模块（如已安装，`app.services.companies`），否则写入联系人字段“公司”的公司名称 |
| Deal pipelines + stages | 销售管道及相同的阶段（您之后自行添加的阶段会保留） |
| Deals | 商机（金额、阶段、根据阶段判断赢单/输单、负责人）；没有联系人的商机会被计数并跳过 |
| Notes | 联系人的备注（HTML → 文本，保留原日期） |
| Tasks | 任务（已完成/待完成、截止日期、负责人） |
| Calls, e-mails, meetings | 联系人时间线中的动态（`hubspot.call` 等，保留原日期） |
| Tickets | 客服工单模块（如已安装，`app.services.ticketsImport`），否则跳过并留下提示 |
| Contact lists | 以列表名称命名的标签 |

可多次运行：每个 HubSpot ID 都会被记住（`hubspot_ids`），再次运行时会更新而不是重复创建。已导入的联系人不会触发任何工作流/Webhook。HubSpot 的限制：两次调用之间会短暂停顿；遇到 429 时会等待 `Retry-After`（否则依次等待 1 秒、2 秒、4 秒……直到 30 秒，最多 6 次），5xx 同样处理；之后运行会中止，可以继续。如果某一部分缺少权限范围（403），该部分会被跳过并留下提示。

API（仅限已登录界面时使用）：`GET /api/import/hubspot`（不含令牌的连接信息、各部分、最近一次试运行和导入）、`PUT/DELETE /api/import/hubspot/connection` `{token}`、`POST /api/import/hubspot/dry-run` `{parts}`、`POST /api/import/hubspot/start` `{parts}`（parts：`owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`）、`GET /api/import/hubspot/jobs[/:id]`、`POST /api/import/hubspot/jobs/:id/pause|resume`。

**面向公司/客服模块**（用于让导入使用它们的钩子）：`app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }`（或者使用 `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`）以及 `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`。

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office 与 sevDesk：实时同步

发票由 HyperLevel 开具——连续编号、已锁定的单据、PDF 和 XRechnung——您的会计软件会自动收到一份副本。此前只有一次性的[数据迁移](umzug.md)导入和手动关联（`ghl_link_invoice`）。

**位置：**子账户 → **应用 → 会计**（在集成目录中也以 *Lexware Office（实时同步）* / *sevDesk（实时同步）* 的名称出现）。每个子账户只能使用一个软件。

**连接：**

| 软件 | 需要输入的内容 | 获取位置 |
| --- | --- | --- |
| Lexware Office（原 lexoffice） | Public API 的 API 密钥 | Lexware Office → *Settings → Extensions → Public API*（德语界面：Einstellungen → Erweiterungen → Public API）→ 创建密钥（需要包含 API 访问的套餐） |
| sevDesk | API 令牌 | sevDesk → *Settings → Users*（德语界面：Einstellungen → Benutzer）→ 您的用户 → *API token* |

密钥以加密方式保存（使用服务器密钥的 AES-256-GCM），绝不会返回给浏览器——页面只显示 `…abcd`。**测试连接**会调用 `GET /v1/profile`（Lexware）或 `GET /SevUser`（sevDesk；如果您没有指定，第一个用户会成为 sevDesk 发票上的联系人）。

**处理流程：**

1. 发票或贷项通知单被**锁定**（手动锁定、付款时、通过红字发票、经由 Stripe、由报价单生成），事件 `invoice.finalised` 会把它放入队列。每个单据、每个软件只有一个任务：重复的事件、手动传送或之后的更改都不会产生第二个任务。
2. 在软件中查找或创建**客户**：先通过已保存的关联，再通过自定义联系人字段中的客户编号（默认键为 `customer_number`，数据迁移导入会填充它），再通过邮箱地址，否则创建为新客户（公司加联系人，或个人；账单地址、邮箱、电话、增值税号）。在 Lexware 中也可以改用*集合客户*。
3. **单据**：
   - **Lexware Office：**一张销售凭证（`POST /v1/vouchers`，类型为 `salesinvoice` / `salescreditnote`），以 HyperLevel 的编号作为凭证编号，包含发票日期、服务日期和到期日，每个税率一条明细（不含税金额、税额、税率、记账类别，默认为*收入* `8f8664a8-fd86-11e1-a21f-0800200c9a66`），随后附上 HyperLevel 的 PDF（`POST /v1/vouchers/{id}/files`）。Lexware 会记账该凭证，但不会再开具第二张发票。最终发票入账时不含已扣除的定金发票，因为那些已经单独入账。
   - **sevDesk：**一张发票（`POST /Invoice/Factory/saveInvoice`），带 HyperLevel 的编号、全部明细（不含税单价、税率、单位）、根据 HyperLevel 的税务处理确定的税务规则（标准征税 → 1，出口 → 2，欧盟内部供货 → 3，免税 § 4 → 4，逆向征收 → 5，小企业 § 19 → 11；同时发送旧版 `taxType`），发票类型 `RE`/`TR`/`ER`，然后*标记为已发送*（`PUT /Invoice/{id}/sendBy`，使用 `VPDF`，不会发送任何邮件）。贷项通知单和红字发票会成为 sevDesk 的贷项通知单（`POST /CreditNote/Factory/saveCreditNote`），带 HyperLevel 的编号。
4. 软件中的 ID 保存在 **`invoice_links`** 中（服务商 `lexware` / `sevdesk`）——发票列表会显示徽标，`ghl_list_invoices` 会返回它。
5. 每两小时一次（以及点击**同步付款**时），HyperLevel 会向软件查询**已关联的未付发票**（Lexware `GET /v1/payments/{id}`，sevDesk `GET /Invoice/{id}`）。软件中收到而 HyperLevel 尚不知道的款项，会通过常规付款流程记录（`recordPayment`，来源 `lexware` / `sevdesk`，日期取自软件）：发票变为*已付款*或*部分付款*，`invoice.paid` 会启动工作流，并触发记账；如已启用，还会触发 Google Ads 离线转化。

**绝不重复：**除了每个单据只有一个任务外，软件中的 ID 一旦产生就会立即保存（任务也会记住进行到了哪一步：已创建、已附 PDF、已标记为已发送）；重新尝试时会从该处继续，而不是从头开始。创建任何内容之前，HyperLevel 会先在软件中查找编号相同的单据（`GET /v1/vouchers?voucherNumber=`、`GET /Invoice?invoiceNumber=`），找到就直接关联——这也涵盖了在“已创建”和“已保存”之间中断的运行。已关联到其他服务商（例如 Norman）的发票会被跳过。

**限制与错误：**Lexware 每个密钥每秒允许两个请求，HyperLevel 会据此控制同一密钥的每次调用节奏（sevDesk：每秒四个）。遇到 `429` 时会等待 `Retry-After`；`5xx` 和连接中断会在一次运行内等待后重试三次；之后会依次在 1 分钟、5 分钟、15 分钟、1 小时、3 小时、6 小时和 12 小时后再次尝试，然后任务停止。密钥被拒绝（`401/403`）或单据被软件拒绝（`400/406/422`）时会立即停止。所有情况都会记录在页面上的**日志**中；已停止的任务有**重试**按钮，只要有任务失败，目录条目就会显示为黄色。

**较早的发票：**点击**传送较早的发票**会把某个日期之后、尚未关联到任何地方的已锁定发票加入队列（每次点击 200 张）。

**选项（映射）：**客户匹配（查找或创建 / Lexware 集合客户）、存放客户编号的自定义字段、贷项通知单开/关、付款同步开/关；Lexware：附上 PDF、记账类别；sevDesk：标记为已发送、联系人（SevUser ID）、单位 ID。关闭*自动传送*会暂停同步，但不会丢失密钥。

**（暂）不包括：**在 HyperLevel 中记录的付款不会传到软件中（请在软件中记账，或交给银行导入）；在软件中扣除的提前付款折扣会使 HyperLevel 中的余额保持未付；软件中的更改或删除不会同步回来；每个子账户只能使用一个软件。该集成依据两款软件的公开 API 文档开发，并已针对模拟环境测试——请先用真实账号检查一张发票、一张贷项通知单和一笔付款（尤其是 sevDesk 的邮箱搜索 `GET /CommunicationWay`、贷项通知单字段，以及 Lexware 针对逆向征收/免税销售的记账类别）。

API（子账户，*设置*模块）：`GET /api/books-sync`（服务商、选项、状态、计数——不含密钥）、`PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`、`DELETE /api/books-sync`、`POST /api/books-sync/test`、`GET /api/books-sync/jobs?status=`、`GET /api/books-sync/log`、`POST /api/books-sync/jobs/:id/retry`、`POST /api/books-sync/invoices/:id/push`、`POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`、`POST /api/books-sync/pull`。代码：`server/modules/books-sync.ts`（队列、钩子、路由）、`server/services/books-sync-model.ts`（载荷、节奏、等待）、`server/services/books-sync-http.ts`（客户端；测试钩子 `app.services.booksSyncFetch` / `booksSyncSleep`）。

<a id="openapi--api-reference"></a>
## OpenAPI 与 API 参考

- `GET /api/openapi.json`——公开 REST API 和 REST hooks 的 OpenAPI 3.1（包含用于送达的 `webhooks` 部分），例如可用于 Postman、Insomnia、n8n 或代码生成器。
- `GET /api/docs.html`——由我们渲染的网页版参考（不使用 CDN，不含脚本）。`/api/docs` 本身已经是项目文档 API，因此加上 `.html`。

两者都由手写的路由目录生成（`server/services/openapi.ts`）；测试会检查每个已记录的路径在路由器中都存在。
