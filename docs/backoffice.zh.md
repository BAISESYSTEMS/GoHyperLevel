[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · **简体中文**

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# 后台：会计（简易版）、库存与人事

与 CRM 同处一个系统的三个模块，面向德国小型企业：**会计**（Buchhaltung，简易会计，为税务顾问做准备）、**库存与采购**（Lager & Einkauf）和**人事**（Personal，基础人事管理）。菜单组为**后台**；每个模块都有自己的权限（`accounting`、`inventory`、`personal`），在 SaaS 模式下还必须包含在套餐中。

> **法律声明，请务必阅读。**
> 此会计模块是“**简易会计，为税务顾问做准备**”（Buchhaltung light, Vorbereitung für den Steuerberater）。它**不是经认证的会计软件**，**未获 GoBD 认证**，**不提供税务咨询**，也**不向税务局传送任何数据**（不支持 ELSTER）。它在可行范围内遵循 GoBD 原则（见下表），但记账流程是否符合 GoBD，取决于公司的使用方式、公司的流程文档及其税务顾问，而不取决于本软件。每份报表和每次导出都应与税务顾问一起核对并定稿。金额以 EUR 计（数据中保留货币字段）。会计界面顶部、报表以及状态响应（`disclaimer`）中都会显示同样的声明。

目录：[权限](#permissions-and-who-sees-what) · [会计](#1-bookkeeping-light) · [库存](#2-stock-and-purchasing) · [人事](#3-hr-basics) · [智能体、工作流、API](#agents-workflows-and-api) · [供其他模块使用的钩子](#hooks-for-other-modules) · [自托管](#self-hosting-checklist) · [未包含的功能](#not-included)

<a id="permissions-and-who-sees-what"></a>
## 权限以及谁能看到什么

| 模块 | 开放 | 说明 |
| --- | --- | --- |
| `accounting`：会计（凭证、分录、报告） | `/api/accounting/*` | 成员需要勾选此项；代理商管理员始终拥有。 |
| `inventory`：库存与采购 | `/api/inventory/*` | |
| `personal`：人事（员工、缺勤） | `/api/hr/*` | **必须明确授予。** 拥有“所有模块”的登录（客户登录的默认设置）*不会*获得人事模块，因为人事数据过于敏感，不适合默认开放。代理商管理员始终拥有。 |

人事模块对**敏感字段**（薪资、IBAN、税号、社保号、税级、医保机构、出生日期）以及标记为“机密”的文档设有第二道关卡：仅限代理商管理员和人事部门在*人事 → 设置 → 访问敏感数据*中列出的人员，且只能在浏览器会话中访问（绝不能通过 API 密钥、MCP 或移动端令牌），每次读取和更改都会写入审计日志（谁、涉及哪位人员，但绝不记录具体值）。其他所有人，包括不在该名单上的人事人员，都能看到合同数据，但看不到这些字段。

每个登录在*人事 → 我的专区*（`/api/me/hr/*`）中**只能看到自己的记录**：合同数据（不含内部备注）、休假余额、本人的缺勤、人事部门共享给本人的文档、本人的清单，以及（如果管理他人）其团队的申请。团队日历需要有员工记录（或人事/上级权限），因为其中会显示同事的姓名。

<a id="1-bookkeeping-light"></a>
## 1. 简易会计

<a id="what-is-implemented-against-the-gobd-principles"></a>
### 针对 GoBD 原则已实现的内容

| 原则 | 系统中的实现 | 未涵盖 |
| --- | --- | --- |
| 分录不可更改或删除（Unveränderbarkeit） | 已入账的分录及其分录行在数据库层面不可更改（SQLite 触发器拒绝 `UPDATE`/`DELETE`）。更正通过**冲销分录**进行，它对调借方与贷方并引用原分录；原分录保留。分录带有 SHA-256 哈希值，与前一条分录链式关联（`GET /api/accounting/verify` 重新计算整条链，并报告第一个断点）。 | 任何能直接访问数据库文件的人仍可替换整个文件。这是托管方面的问题（备份、访问控制），文件内部的软件无法解决。 |
| 可追溯性（Nachvollziehbarkeit） | 每次入账都有连续编号、日期、摘要、来源（发票、付款、凭证、银行、Stripe、手动）、用户以及指向单据的链接。会计**审计跟踪**（`acc_audit`，只可追加，从不清理）记录谁在何时做了什么。 | 流程文档（Verfahrensdokumentation）由公司自行负责。 |
| 完整性与有序性 | 连续编号且无断号；日记账可导出为 CSV。 | |
| 凭证归档（Belegarchiv） | 凭证一到达（上传、手机拍照、转发邮件）即连同其 **SHA-256 哈希值**归档，只写入一次，绝不覆盖或删除。`GET /api/accounting/documents/:id/verify` 会重新计算磁盘上文件的哈希值。完全相同的重复文件（哈希值相同）会被识别。 | 保存期限以及到期后的删除未自动化。出于隐私删除某个*联系人*时，只会移除与该联系人的关联；分录会保留（法定保存义务）。 |
| 期间锁定（Festschreibung） | `POST /api/accounting/periods/lock {through: "2025-12"}` 锁定截至该月（含）的所有月份。锁定**无法撤销**；已锁定的月份不再接受任何入账（包括冲销），更正须计入当前期间。 | |
| 及时性 | 自动分录的入账日期以单据为准（发票日期、付款日期、银行日期）；系统会记录分录的生成时间。 | |

<a id="set-up"></a>
### 设置

*会计 → 设置*（或 `POST /api/accounting/setup {standard: "skr03"|"skr04"}`）：科目表（SKR03 或 SKR04，精选约 150 个实用科目，可扩展），自动分录所需角色的**科目映射**（银行、应收账款、应付账款、19/7/0 % 收入、增值税科目、Stripe 清算科目、Stripe 手续费等），公司适用标准征税还是小规模经营者规则（§ 19 UStG），**按应收计税（Soll）或按实收计税（Ist）**（增值税按发票日期或按付款计算），会计年度的起始月份，以及 DATEV 编号（税务顾问编号和委托人编号、科目编号长度）。在为子账户完成此模块的设置之前，不会进行任何入账。

<a id="receipts-inbox-belege"></a>
### 凭证接收（Belege）

1. **获取凭证：** 上传（PDF、PNG/JPEG/WebP/HEIC、XML 发票；8 MB），通过移动端 API 用手机拍照，或**通过邮件转发**：邮件转发服务（Cloudflare Email Workers、Make、Zapier、n8n 等）将附件以 JSON 格式发送到 `POST /hooks/<sub-account>/receipts?key=…`。密钥显示在*设置 → 凭证接收*中，可以更换；密钥以加密封存的方式存储。可通过允许的发件人名单限制谁可以发送。
2. **读取凭证：**
   - **XRechnung / ZUGFeRD (CII) / UBL** 直接从 XML 中*精确*读取（也包括嵌入在 ZUGFeRD PDF 中的 XML）：供应商、编号、日期、各税率的不含税金额/增值税/含税金额、到期日、IBAN。读取使用小型的安全 XML 解析器（不处理实体，不处理外部引用）。
   - 其他情况下，如果子账户有 AI 连接且其模型支持图像识别（*设置 → AI*，Anthropic 或 OpenAI），则由 **AI** 读取 PDF 和照片。其结果被视为**不可信数据**：每个字段都会校验（日期、金额、税率 0/7/19、不含税 + 增值税 = 含税），不合理的值会被丢弃，凭证始终在*待审核*中等待人工处理。
   - 没有支持图像识别的连接时，字段需**手动**录入；其他一切不变。
   - 系统会根据供应商（从同一供应商以往的凭证中学习）或关键词（燃油、软件、电话、差旅等）建议**费用科目**。
3. **检查并入账：** 供应商、日期、各税率的金额、科目、已付款或未付（应付账款）。入账会创建分录（费用、进项税、银行或应付账款），并与已归档的凭证关联。反向征收的采购（§ 13b）使用标记代码 `rc19`（金额为不含税；系统会同时记入自行申报的税额和相应的进项税）。

<a id="tax-codes"></a>
### 税码

| 代码 | 含义 | 增值税预申报（Kz） | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | 含 19 % / 7 % 增值税的收入 | 81 / 86（计税依据） | 3 / 2 |
| `ust0` | 免税收入 | – | – |
| `ust_ig` | 欧盟内部供货（免税） | 41 | – |
| `ust_export` | 出口（免税） | 43 | – |
| `ust_rc` | 反向征收，由接收方缴税 | 21 | – |
| `kl` | 小规模经营者（§ 19），不计增值税 | – | – |
| `vst19` / `vst7` | 进项税 19 % / 7 % | 66 | 9 / 8 |
| `vst0` | 无进项税的费用 | – | – |
| `rc19` | § 13b 采购，自行申报 19 % | 46 / 47（计税依据 / 税额），进项税 67 | 94 |

每次入账有一个借方科目、一个贷方科目、一个金额（含税；`rc19` 为不含税）和一个税码，并展开为**借贷平衡的分录行**（每条分录的借方合计始终等于贷方合计，在代码中检查一次，提交前再检查一次）。金额四舍五入到整分，恰为半分时向远离零的方向进位。

<a id="auto-posting"></a>
### 自动入账

开启*设置 → 自动入账*后（各部分可单独开启），HyperLevel 会自行入账：

- **发票**在开出时（已发送/未付）入账：借记应收账款，贷记各税率（19/7/0 %）的收入和销项增值税；小规模经营者的发票不计增值税；反向征收、欧盟内部供货、出口和免税发票记入各自的收入科目（按发票的税务处理方式）。仅限已定稿的发票，草稿绝不入账。已取消的发票由其**冲销发票**（Stornorechnung）冲销，**贷项通知单**（Gutschrift）则反向入账，并以原编号作为参考；最终结算发票会减去已扣除的进度款发票（[invoicing.md](invoicing.md)）。
- **付款**（标记为已付款、部分付款、Stripe 结账）按付款日期入账：银行（或 Stripe 清算科目）对应收账款。入账具有幂等性：每个来源都有一个键（`invoice:<id>:issue`、`invoice:<id>:pay:<n>`、`stripe:<payout>` 等），因此重试或再次启动绝不会重复入账，余额也会与账簿核对。
- **Stripe：** 银行卡付款记入**清算科目**（1360 / 1460）；提现时记清算科目 → 银行，手续费（从余额交易中读取）记入手续费科目；退款会反向入账。这需要 Stripe 模块的 Stripe webhook（`payout.paid`、`charge.refunded` 等），无需额外凭据。
- 后台定时任务作为保障，补上服务器关闭期间遗漏的内容。
- **与 Norman 并用：** 如果您同时使用两者，已与 Norman 关联的发票（发票列表中的徽标）由 Norman 一方入账。请开启*跳过已与 Norman 关联的发票*（`autopost.skip_linked`），以免在此处重复入账。

`POST /api/accounting/autopost/run` 可手动执行补记。

<a id="bank-import-and-matching"></a>
### 银行导入与匹配

*银行 → 导入*：**CSV**（常见的德国银行导出格式：表头识别，`;` 或 `,` 分隔符，日期格式和使用小数逗号的金额格式，借方/贷方分列或带正负号的金额，UTF-8 和 Windows-1252）以及 **CAMT.053**（XML，银行对客户的对账单）。每一行都有一个去重键（日期、金额、文本、交易对方），因此再次导入同一文件不会增加任何内容。

*银行 → 连接银行账户*（银行同步）：企业账户的已入账交易通过 **Enable Banking** 自动获取。这是一家持牌的 PSD2 访问服务商，几乎覆盖所有德国银行和储蓄银行（Sparkasse）。只读：仅限余额和已入账交易，不能付款。代理商只需注册一次 Enable Banking 应用（*代理商访问权限*：应用 ID + RSA 私钥，以加密封存的方式存储；重定向 URL `…/oauth/bank/enablebanking/callback` 在 Enable Banking 中填写）。随后，拥有“设置”权限的人员选择银行，直接在银行页面登录（HyperLevel 绝不会看到银行密码），授权最长有效 180 天；卡片会在到期前 14 天发出提醒，并提供“重新连接”。首次同步从该账户通过对账单文件导入的最后一行的次日开始（否则回溯 90 天），因此文件导入与同步不会重复；带有银行自身参考号的行以 IBAN + 参考号为键。之后，后台任务大约每 8 小时读取一次每个连接（根据 PSD2，银行每天允许四次无人值守的读取）；“立即获取”会发送操作人员的 IP 和浏览器信息，使其成为账户持有人在场的读取。新的行会立即与未付发票和未付凭证匹配；待处理（尚未入账）的交易会被跳过。“断开连接”会终止在银行的授权；已获取的行会保留。服务器端：`server/services/bank-sync.ts`（客户端、映射）、`server/modules/accounting-bank-sync.ts`（路由、任务）。

匹配功能会为每一行建议未付发票（收款）或未付凭证（付款），并根据用途中的发票编号（60）、金额（35）和交易对方名称（15）计分；达到 50 分即成为候选，唯一且明确的候选会被预先选中。**未经点击不会入账**（*确认*）：确认后，付款按**银行日期**入账（允许部分付款），`book` 将该行记入您选择的科目（手续费、利息、私人），`ignore` 将其隐藏。在期间锁定之前，以上操作均可重置。

<a id="reports"></a>
### 报表

所有报表都根据账簿计算，是供税务顾问参考的预览。

- **EÜR**（收支盈余计算，收付实现制，按资金流入/流出）：按组列出经营收入和支出、已收取和已支付的增值税、已向税务局缴纳的增值税、以资产购置形式显示的资产折旧、利润。赊账分录在结清入账时计入（部分付款按比例计入）；反向征收的税额相互抵消。
- **SuSa**（Summen- und Saldenliste，科目余额表）和按组列示的 **BWA**（经营分析）；资产负债类科目逐年结转，损益类科目随会计年度重置。
- **USt 预申报（USt-Voranmeldung）：** 栏位号 **81、86、41、43、21、46/47、66、67** 的数据以及应缴税额，可按月、季度或年，按发票日期（Soll）或按付款（Ist）计算。*仅用于准备，不支持 ELSTER。*
- **未清项**（应收账款和应付账款），含账龄和逾期天数，可指定截至日期。
- **日记账**，CSV 格式（分号分隔，带 BOM 的 UTF-8，公式已做无害化处理）。

<a id="datev-export-buchungsstapel-extf"></a>
### DATEV 导出（分录批次，EXTF）

`GET /api/accounting/datev/preview` 显示将要导出的内容；`GET /api/accounting/datev/export?from=&to=` 下载文件。格式如下，便于您的税务顾问了解：

- **EXTF**，标头版本 **700**，数据类别 **21**（Buchungsstapel，分录批次），格式版本 **13**；标头行有 31 个字段（格式名称、税务顾问编号和委托人编号、会计年度开始日期、科目编号长度、日期范围、名称、货币 EUR 等），第二行为该版本的 **125 个列标题**，之后每条入账占一行。
- **编码：Windows-1252**（DATEV 所称的“ANSI”），无字节顺序标记，行尾为 **CR LF**，分隔符为 `;`，文本置于双引号中（文本内的引号写两次），金额使用小数逗号且无千位分隔符。Windows-1252 中不存在的字符会替换为 `?`。
- 使用的列：*Umsatz*（含税）、*Soll/Haben*、*WKZ* `EUR`、*Konto* / *Gegenkonto*、*BU-Schlüssel*、*Belegdatum*（`TTMM`）、*Belegfeld 1*（单据编号，仅限 DATEV 允许的字符）、*Buchungstext*（60 个字符）、*Beleglink*（`BEDI "<GUID>"`，见下文的凭证部分）、*Festschreibung*（0）、*Fälligkeit*。其他所有列均存在但为空。
- **税费：** 金额以**含税**形式导出，税费由 **BU 码**（BU-Schlüssel）标识（如果是自动科目，则由科目标识；导出时会检查带自动功能的科目不会同时带有 BU 码）。DATEV 会自行拆分税额，因此不会导出单独的增值税行。
- **凭证：** `GET /api/accounting/datev/documents?from=&to=` 是一个 ZIP（仅存储，不压缩），用于 **DATEV Belegtransfer / DATEV Unternehmen online**，其中包含
  - `document.xml`，采用 DATEV 的 *Document v06.0* 格式（命名空间 `http://xml.datev.de/bedi/tps/document/v06.0`）：标头含日期、税务顾问编号和委托人编号（符合架构时）以及公司名称；每个文件对应一个 `document`，带有 **GUID**、`type="1"`（**Rechnungseingang**，即收到并已入账的凭证）或 `type="2"`（**Rechnungsausgang**，即由开票功能入账的发票和贷项通知单）、`processID="1"`（*buchungsrelevant*，与入账相关；`&process=archive` 则为 `2`，仅归档）、简短说明和关键词，以及作为 `extension xsi:type="File"` 的文件；
  - 文件：原始凭证；对于发票，则为其**首个已归档的 PDF**（即已发送的那份，ZUGFeRD 或普通 PDF），如果没有归档，则为新生成的 PDF；
  - `index.csv`（分录、日期、单据编号、往来方、金额、文件、SHA-256 及校验、Rechnungseingang/-ausgang、GUID）。如果 Belegtransfer 只应看到 `document.xml` 和文件，可用 `&index=0` 将其省略。
- **凭证链接（Beleglink）：** 带有单据的分录，其 EXTF 行在 *Beleglink* 列中带有 `BEDI "<GUID>"`，与 `document.xml` 中该单据的 GUID 相同。GUID 由子账户和单据推导得出，因此无论何时、以何种顺序导出，分录批次与凭证 ZIP 都能对应。付款不带链接（其单据就是发票）。导出时使用 `&beleglink=0` 会让该列为空（适用于凭证不提交给 DATEV 的情况）。请先导入凭证，再导入分录批次，以便 DATEV 解析链接。
- **凭证导出的限制：** 测试套件中未按 DATEV 的 XSD 进行验证（格式遵循 DATEV 公布的架构），每个 ZIP 最多 4,999 份文档（请选择更短的时间段），不含账簿数据文件（`accountsReceivableLedger`/`accountsPayableLedger`），也不含存储库文件夹；没有凭证的手动分录，其单据不包含在内。
- 未涵盖：成本中心、提前付款折扣（Skonto）、定金、DATEV Rechnungswesen 的特殊情形、DATEV XML 接口的 XML 账簿格式。
- **在正式依赖此功能之前，请先与您的税务顾问测试一次导入。** 格式遵循 DATEV 公布的说明；此导出未经 DATEV 认证。

<a id="2-stock-and-purchasing"></a>
## 2. 库存与采购

*库存与采购*：标签页为库存 · 库存变动 · 库位 · 盘点 · 采购订单 · 估值 · 设置。

- **物品**具有 SKU（在子账户内唯一）、名称、单位、**EAN**（会校验：EAN-8/13、UPC-A、GTIN-14 校验位）、可选的**规格**（物品可以有主物品）、与产品模块中某个**产品**的关联、最低库存、补货数量和供应商（CRM 联系人加上供应商处的物品编号）。有历史记录的物品只能停用。
- **库位**（存放地点）；有一个默认库位（“Hauptlager”）。有库存的库位无法停用。
- **库存变动：** 入库（含单位成本）、出库、库位间调拨、更正（也可为负数）。变动日志只可追加，并保存每次变动后的移动平均成本（因此可以计算**截至任意日期**的估值）。除非开启*允许负库存*，否则负库存会被拒绝。
- **自动出库：** 当发票**已付款**（默认）或**已发送**时，发票明细项对应的库存会自动出库；也可设为从不出库（*设置 → 自动出库*）。明细项通过其文本中的 SKU（`[SKU-123]` 或完整名称）、关联的产品或物品名称对应到物品；有歧义的匹配会被跳过，绝不猜测。`POST /api/inventory/issue-from-invoice/:id` 可手动执行；每张发票只出库一次。已付款的**网店订单**始终会将其商品出库（规格的 SKU 位于发票明细项上），网店的规格和库存就是这些物品（[store.md](store.md#products-variants-and-stock)）。
- **最低库存：** 当库存降至或低于最低值时，**每次下降触发一次**事件 `stock.low`（工作流触发器，附供应商联系人），拥有*库存与采购*模块的用户会收到推送通知。提高最低值或补货后，会重新启用此提醒。
- **盘点（Inventur）：** 盘点会列出账面数量（开始时冻结）；请填入清点的数量；完成时会将**差异**登记为更正变动。
- **采购订单：** 草稿 → 已下单（可选择通过邮件发送给供应商联系人）→ 部分交付 → 已交付。收货会按订单的单位成本登记入库，并触发 `purchase_order.received`。
- **估值：** 按移动平均成本计算的库存价值，按物品和库位列出，可截至今天或过去任意日期（截止日在子账户所在时区的午夜结束）；支持 CSV 导出。

<a id="3-hr-basics"></a>
## 3. 基础人事管理

*人事*：人事人员的标签页为员工 · 缺勤 · 日历 · 休假账户 · 工作时间 · 清单 · 法定节假日 · 设置；此外每位员工都有**我的专区**。

- **员工**可以是 HyperLevel 登录用户，也可以是没有任何登录的人员。合同数据：编号（P-001 等）、姓名、联系信息、职位、部门、上级（某个登录）、聘用类型（全职、兼职、迷你兼职、实习/培训、自由职业）、入职/离职日期、试用期、通知期、每周工时、**工作日**（例如周一至周四）、每年休假天数、节假日所在**联邦州**、内部备注（仅人事）。可以关联 CRM 联系人，使工作流能联系到此人。只有已离职的人员才能删除，且只能由有权查看敏感数据的人员执行；工资资料（Lohnunterlagen）的保存期限（6–10 年）由雇主负责。
- **敏感字段**存储在一个加密封存的数据块中（AES-256-GCM，密钥处理方式与其他机密相同），需要通过上文所述的第二道关卡。**文档**（合同、证明、工资单等，8 MB，PDF/图片/文本/Office）具有可见范围：*仅人事*、*员工可见*或*机密*。
- **缺勤：** 类型为**休假**、**病假报备**和**其他**（带名称，例如特殊假）。工作日天数根据员工的工作日、**所在联邦州的法定节假日**以及半天（首日和/或末日）计算。系统会检查申请：不早于入职日期、不晚于离职日期，没有重叠（同一天的两个半天可以），休假**余额**充足（按日历年计算，跨年时也是如此），且员工不能登记过去的休假。**病假报备**只记录某人不在岗，**绝不记录原因**（健康数据）：不保存任何原因；可选标记表示有医生证明。如果开启了*设置 → 病假报备无需批准*，则会自动批准。休假和其他假期需经过**申请 → 批准**，由人事部门或员工的上级批准；**任何人都不能批准自己的申请**（代理商管理员除外，因为没有人的级别高于他们）。人事部门可以直接登记为已批准的缺勤，或有意超出余额（`force`）。
- **团队日历：** 人事部门可看到所有类型和状态；同事可看到自己的申请和已批准的缺勤，后者仅显示为“休假”或“缺勤”（绝不会标明是病假）。
- **休假计算**（`server/services/hr-leave.ts`，纯函数，已测试）：
  - *节假日：* 以复活节为基准的节假日（耶稣受难日、复活节星期一、耶稣升天节、圣灵降临节星期一、基督圣体节）以及各联邦州的固定节假日，包括主显节（BW、BY、ST）、妇女节（BE，MV 自 2023 年起）、宗教改革日、诸圣节、忏悔祈祷日（SN）、世界儿童节（TH）和柏林的一次性节假日。仅在联邦州部分地区适用的地方性节假日（例如巴伐利亚的圣母升天节、奥格斯堡和平节）**不**包含在内。
  - *额度：* 整年为全部年度天数；入职或离职当年为**每个完整受雇月 1/12**，小数部分达到半天的向上取整，不足半天的保留原值（§ 5 BUrlG）。
  - *余额：* 额度 + 结转 + 调整 − 已批准的休假；已申请的休假为*待处理*，会减少*可用*天数。**结转**按年登记（系统建议采用上一年未使用的剩余天数，以*最多可结转天数*为上限）；在**失效日**（默认 3 月 31 日，可关闭）之前未使用的结转将作废；在此之前休的假优先使用结转天数。
- **清单：** 标准的**入职流程**和**离职流程**模板在每个子账户中创建一次（可编辑或替换）；为员工启动清单时，会根据入职日期（入职流程）或离职日期（离职流程）确定截止日期。条目归属于人事部门、员工、上级或 IT；员工自行勾选自己的条目。
- **工作时间概览：** 按员工列出某一时间段的应出勤工时（每周工时按工作日分配，减去节假日和已批准的缺勤）、缺勤天数，以及（在连接了工时记录模块时）已记录的工时和差额。工时来自项目规划器的工时记录（*Zeiterfassung*），按登录匹配：已结束且未在工时表中被拒绝的记录，按子账户所在时区逐日计算。请参阅[钩子](#hooks-for-other-modules)。人事模块本身不记录工时。

<a id="agents-workflows-and-api"></a>
## 智能体、工作流与 API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### MCP 工具（HyperLevel 智能体、Claude、Codex）

| 工具 | 模块 | 功能 |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | 某一时间段的分录、收入、费用、损益、最大费用类别、未清应收账款/应付账款 |
| `ghl_euer_report` | accounting | 某一年或某一时间段的 EÜR |
| `ghl_vat_overview` | accounting | 某月/季度/年的增值税预申报各栏位数据 |
| `ghl_open_items` | accounting | 未清应收账款或应付账款 |
| `ghl_receipt_status` | accounting | 凭证接收的数量统计和最新凭证，或单份凭证 |
| `ghl_stock_levels` | inventory | 每个物品的库存（搜索、仅偏低） |
| `ghl_low_stock` | inventory | 达到或低于最低库存的物品 |
| `ghl_stock_movement` | inventory | 登记入库、出库或更正（会更改库存） |
| `ghl_create_absence_request` | personal | 为员工提交缺勤申请（按 ID 或邮箱）；绝不批准，绝不跳过检查，绝不会看到敏感字段 |

这些工具通过常规路由运行，因此适用相同的权限、隔离和审计日志；它们位于工具组*后台*中。

<a id="workflow-triggers"></a>
### 工作流触发器

| 触发器 | 触发时机 | 事件数据 |
| --- | --- | --- |
| `stock.low` | 库存降至或低于最低值（每次下降触发一次） | `contactId`（供应商）、`articleId`、`sku`、`name`、`qty`、`min_stock`、`reorder_qty`、`unit`、`supplier` |
| `purchase_order.received` | 采购订单已全部收货 | 订单 ID 和编号、供应商 |
| `receipt.received` | 收到凭证（上传、照片、邮件） | `receiptId`、`source`、`file` |
| `receipt.booked` | 凭证已入账 | `contactId`、`receiptId`、`entryId`、`entryNumber`、`supplier`、`invoiceNo`、`gross_cents`、`account`、`payment` |
| `absence.requested` | 已申请或登记缺勤 | `contactId`（已关联或按邮箱匹配）、`absenceId`、`employeeId`、`name`、`type`、`label`、`start_date`、`end_date`、`days`、`status` |
| `absence.approved` | 已批准（包括自动确认的病假报备） | 同上 |
| `absence.rejected` | 已拒绝 | 同上 |

工作流需要一个联系人才能运行；如果事件没有联系人（员工没有 CRM 联系人，也没有匹配的邮箱），工作流不会启动。推送通知会发送给批准人（申请）、员工（决定）和拥有*库存与采购*模块的用户（库存偏低）。

<a id="api-overview"></a>
### API 概览

所有路由都是子账户路由（`x-location-id` 或 API 密钥），并列在 `docs/api.md` 中。简要如下：

- `/api/accounting/…`：`status`、`setup`、`settings`、`accounts`、`tax-codes`、`entries`（+ `/:id/storno`）、`periods`、`periods/lock`、`audit`、`verify`、`summary`、`receipts`（+ `/status`、`/:id/extract|discard|book`）、`documents/:id`（+ `/verify`）、`inbound`（+ `/rotate`）、`bank/*`、`reports/susa|bwa|euer|ustva|open-items|journal.csv`、`datev/preview|export|documents`、`autopost/run`
- `/api/inventory/…`：`status`、`settings`、`places`、`articles`（+ `from-product`）、`stock`、`low-stock`、`movements`、`transfers`、`valuation`、`counts`、`orders`、`issue-from-invoice/:id`
- `/api/hr/…`：`access`、`settings`、`users`、`employees`（+ `/:id/sensitive|documents|balance|leave-years/:year`）、`documents/:id`、`absences`（+ `/:id/approve|reject|cancel`）、`calendar`、`holidays`、`status`、`working-time`、`checklist-templates`、`checklists`
- `/api/me/hr/…`：调用者自己的记录：`/api/me/hr`、`balance`、`absences`（+ `/:id/cancel|decide`）、`approvals`、`calendar`、`holidays`、`documents`、`checklists`
- `/hooks/<sub-account>/receipts?key=…`：公开的凭证接收地址（JSON，每次调用最多 24 MB 和 10 个附件，受密钥保护）

<a id="mobile-api"></a>
### 移动端 API

`GET/POST /api/mobile/receipts`、`GET/POST /api/mobile/absences`（+ `/:id/cancel`、`/calendar`、`/approvals`、`/:id/decide`）和 `GET /api/mobile/stock/low`：对上述路由的轻量转发，模块和检查均相同（文档见 `docs/api.md` → Mobile-App）。设备令牌绝不会访问到 `/api/hr`，因此敏感字段在手机上保持锁定。

<a id="hooks-for-other-modules"></a>
## 供其他模块使用的钩子

- `app.services.stripeEvents: ((app, event) => void)[]`：对于自身不处理的事件，Stripe 模块会调用这些函数；会计模块用它们处理提现、手续费和退款。
- `app.services.accounting`：供发票一侧（和测试）触发补记入账；`app.services.accountingPending` / `accountingFlush` 让测试和关闭流程等待后台工作完成。
- **工时记录（项目规划器）↔ 人事**，两个方向都是普通的服务钩子，因此任何一侧都可以替换：
  - 人事模块**提供** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]`（已批准的缺勤和此人所在联邦州的法定节假日，`value` 为 1 或 0.5），以及 `app.services.absences.targetHours(locationId, userId, from, to)` → 小时数，如果该登录不是员工则为 `null`。
  - 人事模块**使用** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }`（同步或 promise）。如果没有模块提供它，工作时间概览只显示应出勤工时和缺勤（`tracking_connected: false`）。
  - `modules/backoffice-time.ts` 是与项目规划器的衔接部分：当 `pm_time_entries` 表存在且没有其他模块先注册提供者时，它会基于该表注册 `workingTimeProvider`（只读，仅提供每个登录的合计，不会传出任何备注、任务或项目）。
- `app.services.hrBalance(locationId, employeeId, year)`：休假余额；`app.services.hrHolidays(year, state)`：节假日。
- `app.services.privacyErase`：会计、库存和人事模块注册钩子，**解除**与被删除联系人的关联，而不是删除须保存的记录。

<a id="self-hosting-checklist"></a>
## 自托管检查清单

无需新的软件包，也无需新的环境变量。每个子账户：

1. **会计 → 设置：** 选择 SKR03/SKR04，检查科目映射、增值税模式、Soll/Ist、会计年度起始月份；如果税务顾问使用 DATEV，请填写税务顾问编号和委托人编号；决定是否跳过已与 Norman 关联的发票。
2. **凭证接收（可选）：** 将邮件转发服务指向*设置 → 凭证接收*中显示的 URL（`/hooks/<sub-account>/receipts?key=…`，JSON，包含 `from`、`subject` 和 `attachments: [{ filename, content_type, content (base64) }]`，每封邮件最多 10 个）。请妥善保密密钥；如已泄露，请更换；并添加允许的发件人。
3. **AI 读取（可选）：** 在*设置 → AI* 中添加使用支持图像识别的模型的 AI 连接（Anthropic 或 OpenAI）。没有此连接时，凭证需手动录入。真实凭证会从您的服务器传送到该服务商，请在隐私政策中说明。
4. **Stripe（可选）：** 现有的 Stripe webhook 已足够；请确保它也传送 `payout.paid` 和 `charge.refunded`，以便进行清算科目入账。
5. **权限：** 为会计人员授予 `accounting`，为仓库人员授予 `inventory`，为人事人员（明确）授予 `personal`，并将少数可以查看薪资的人员列在*人事 → 设置*中。请将员工与其登录关联，以便他们提交缺勤申请。
6. **备份：** 账簿、凭证归档（`<data dir>/acc-docs`）和人事文档（`<data dir>/hr-docs`）都属于必须备份的内容；平台的数据库备份涵盖数据表，但不包括文件。
7. **节假日：** 为每个子账户设置默认联邦州，如有不同，请为相应员工单独设置。

<a id="not-included"></a>
## 未包含的功能

ELSTER 传送、经认证的 GoBD 合规性、FinTS/EBICS（银行同步通过 Enable Banking 以 PSD2 方式进行，只读）、工资核算（Lohnabrechnung）、工时记录、DATEV 账簿 XML（Rechnungsdaten）和成本核算、多币种分录（货币字段已存在，数值为 EUR）、折旧计划（资产按购置入账），以及联邦州以下级别的地方性节假日。
