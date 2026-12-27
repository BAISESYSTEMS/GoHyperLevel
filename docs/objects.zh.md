[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · [Português](objects.pt.md) · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · **简体中文**

<a id="companies-custom-objects-associations--lead-scoring"></a>
# 公司、自定义对象、关联与线索评分

与 HubSpot 类似的关系型 CRM：除联系人和商机外，还有**公司**、**自定义对象**（例如车辆、合同、房产）、任意记录之间带标签的**关联**、集中管理所有字段的**属性**页面，以及**线索评分**。无需任何设置，也不需要凭据，一切都在您自己的服务器上运行。

<a id="companies"></a>
## 公司

菜单**公司**（位于联系人下方）。

- **字段：**名称、域名、行业、规模（1-10 … 1000+，填写数字时会自动归入相应区间）、电话、网站、地址/邮编/城市/国家、负责人、生命周期阶段（订阅者、线索、MQL、SQL、商机、客户、推广者、其他）、描述，以及自定义属性（见下文）。
- **无重复：**每个域名只存在一次。用已有域名创建公司时，会更新现有公司（API、导入、工作流）。名称相同的重复公司可在公司页面用**合并**合并，联系人、商机、备注和空字段会一并移入。
- **联系人 ↔ 公司：**多对多，每位联系人有且仅有一家**主要公司**。联系人上的“公司”字段始终显示其名称，因此与旧功能保持兼容（占位符 `{{contact.company}}`、导出、Supabase）：
  - 如果在联系人上输入公司名称（表单、API、导入），则以该名称的公司作为主要公司；若该公司不存在，则会创建（可关闭）。
  - 如果清空该字段，关联仍保留，只是取消“主要”。如果主要关联被移除或公司被删除，则由下一家公司接替（否则该字段为空）。
  - 重命名公司时，所有以该公司为主要公司的联系人的字段都会随之更改。
  - 没有触发事件的更改（CSV 导入、工作流“设置字段”）会在几分钟内由后台任务处理。
- **按邮箱域名自动关联：**邮箱为 `…@firma.de` 的联系人会关联到公司 `firma.de`（在创建联系人时，以及公司获得域名时），免费邮箱地址除外（gmail.com、web.de、gmx.de、t-online.de、outlook.com、icloud.com 等）。HyperLevel 还可以为未知的公司域名自动创建公司。相关设置位于公司列表中的齿轮图标后（“立即同步全部联系人”会检查所有联系人）。
- **商机：**新商机会关联到其联系人的主要公司；还可以在商机对话框中关联其他公司。
- **公司页面：**属性（按分组）、指标（联系人数、不含输单的商机金额、待完成任务）、来自公司变更*以及*所有已关联联系人的**动态**、备注、任务（也会显示在*任务*中）、所有带标签的关联。
- **列表：**搜索、对每个字段的筛选（包括自定义属性、联系人/商机数量、商机金额）、选择并排序列、按用户保存的**视图**（可选择对团队可见）、CSV 导入（自动识别列，域名相同则更新，否则按名称相同更新；文件为 UTF-8，或像 Excel 的“CSV（逗号分隔）”那样为 Windows-1252）以及 CSV 导出。
- **联系人列表与智能列表**可按已关联公司的属性筛选（联系人 → “公司：…”），例如行业为“软件”的公司的所有联系人；该筛选会成为智能列表的一部分，因此也会用于营销活动。

<a id="custom-objects"></a>
## 自定义对象

菜单**对象**显示所有对象；自定义对象也会直接列在侧边栏中它的下方。

- **创建对象：**单数和复数名称、图标、描述以及**显示属性**（记录在列表和关联中显示的名称，例如“车牌号”，可设为唯一）。其他属性可以直接在同一对话框中添加，也可以稍后添加。内部名称始终以 `p_` 开头（例如 `p_fahrzeuge`），因此不会与其他模块的类型冲突。
- **属性**有类型：文本、多行文本、数字、货币（€）、日期、日期和时间、单选、多选、复选框、URL、邮箱、电话、用户、文件（上传），还可以设为**必填**和**唯一**。保存时会按类型检查并规范化数值（例如“1.234,50” → 1234.5，“03.10.2026” → 2026-10-03，“24.12.2026 18:00” → 子账户时区的 18 点，选项不区分大小写；2 月 31 日这样的日期并不存在）。
- **记录：**带搜索的列表、筛选（适合各类型的比较方式）、列、排序以及按用户保存的视图；记录页面包含属性、动态（每次更改，旧值 → 新值）、备注和关联；CSV 导入（列标题 = 属性名称，唯一属性会更新而不是创建重复项，错误会附带行号）和导出。
- 删除对象时，也会一并移除它的记录、属性、视图和关联（界面会先询问）。

<a id="associations"></a>
## 关联

每条记录都可以与任何其他记录关联：联系人、公司、商机、任务、自定义对象的记录、帮助台**工单**，以及其他模块注册的类型。**关联**字段显示在联系人、公司和记录页面以及商机对话框中：搜索、关联、设置标签、标记为主要、移除。

- **标签**用来描述关系，例如联系人 ↔ 公司的“决策人”“收款联系人”，联系人 ↔ 车辆的“司机”。标签在对应对象的*属性*下创建；删除标签后，它会从所有关联中消失。
- 如果记录被删除（联系人、商机、任务、公司、记录，包括因子账户或销售管道被删除而删除），其关联会自动消失。
- 事件 `association.created` / `association.removed` 会发送到 Webhook。

<a id="properties"></a>
## 属性

菜单**对象 → 属性**（或*设置 → 字段与标签 → 所有属性*）：一个页面集中管理**联系人**（现有的自定义字段，可原样使用，现在带有分组和描述）、**公司**、**商机**以及每个**自定义对象**的自定义字段。

- 将属性整理到**分组**中（分组用于组织公司和记录页面上的属性），并设置标签、类型、选项、描述（显示在字段下方的帮助文字）、必填、唯一。标准属性仅供参考显示。
- 联系人属性提供联系人页面支持的类型（文本、多行文本、数字、日期、单选、复选框、邮箱、电话、URL）；那里没有必填/唯一。
- **商机属性**在销售管道的商机对话框中编辑。
- 删除公司、商机或对象的属性时，其值也会被移除；联系人字段会保留其值（与以前一样）。只有在没有重复值时，才能开启“唯一”。

<a id="workflows"></a>
## 工作流

- **触发器：**“公司已创建”“公司已更新”“公司属性已更改”（属性，以及可选的新值，例如阶段 = `customer`）、“记录（自定义对象）已创建/已更新”、“记录属性已更改”（按对象）。工作流按联系人运行，会启动**与该记录关联的联系人**，可选择只启动带特定标签的联系人（例如只有“决策人”），或只启动以该记录为主要公司的联系人。占位符：`{{event.company.name}}`、`{{event.company.custom.<key>}}`、`{{event.record.display}}`、`{{event.record.properties.<key>}}`、`{{event.property}}`、`{{event.value}}`。
- **操作：**“创建公司/记录”（值可使用占位符，按域名匹配公司而不产生重复，可立即与联系人关联，并带标签和设为主要公司）、“更新公司/记录”（触发器中的记录、与联系人关联的所有记录，或主要公司）、“关联记录”（通过属性查找，例如域名 = `{{contact.email}}` 的公司，邮箱地址会转换为域名，没有匹配项时可选择创建；或使用触发器中的记录）。

<a id="lead-scoring"></a>
## 线索评分

菜单**线索评分**（营销）。每个子账户可有一个或多个**模型**，其中一个为**主评分**（用于联系人列表中的列、筛选和排序）。

- **属性（匹配度）：**联系人符合条件时加分，条件包括联系人字段（来源、邮箱、城市等）、自定义字段、标签、归因中的获客来源（首次/最近来源、媒介、营销活动、访问次数）以及**已关联公司的属性**（行业、规模、阶段、自定义公司属性）。比较方式：等于、不等于、包含、为空/不为空、大于/小于。
- **活动（互动度）：**每个事件加分，包括邮件已打开、链接已点击、表单已提交、页面访问（归因）、已预约、收到消息（任意渠道，或仅聊天、WhatsApp、短信、邮件回复）、已通话、已创建商机；每项条件还可以设置**最高分数**和**时间段**（例如只计算最近 90 天的点击）。更早的活动也会计入（从现有数据中读取）。
- **负分**会扣分（免费邮箱、竞争对手域名等）；评分不会低于 0，还可以设置**上限**（例如 100）。
- **衰减：**例如每 30 天无活动则减少 10%（最近一次打开、点击、提交、预约、消息等）。
- **阈值**可命名，例如 50 分起为 MQL，80 分起为 SQL，它们会作为标签显示在联系人和列表中。
- **重新计算：**在发生相关事件时（新标签、表单、点击、预约、消息、公司变更等）立即重新计算，并且每晚也会重新计算（衰减、时间段）；“重新计算”随时可用。更改规则后会立即重新计算。
- **在联系人上：**显示带阈值的评分、按条件的明细以及**历史记录**（时间、原因、▲/▼）。
- **联系人列表：**“评分”列（可排序）、“评分：从 MQL/SQL 起”筛选，也可用于智能列表，从而用于营销活动。API：`GET /api/contacts?score_min=50`、`?score_label=SQL`（= SQL 或更高）、`?sort=score`。
- **工作流触发器：**“线索评分达到阈值”（模型、阈值，仅在上升越过阈值时触发）和“线索评分已变化”（上升/下降、最低评分）；占位符 `{{event.score}}`、`{{event.label}}`、`{{event.previous}}`。

<a id="snapshots-supabase-reports-import"></a>
## 快照、Supabase、报告、导入

- **快照**包含**定义**：自定义对象、所有带分组的属性、联系人字段的分组/描述、关联标签以及线索评分模型，但不包含公司、记录或评分。
- **Supabase 镜像：**额外的表 `ghl_companies`（其中 `custom` 为 JSON）、`ghl_object_records`（`object_type` = 键，例如 `p_fahrzeuge`，另有 `object_label`、`display`，`properties` 为 JSON）和 `ghl_associations`（含标签名称）。SQL 照常位于*代理商 → 集成 → Supabase 镜像*（请再运行一次）。
- **报告：**数据源包括“公司”（行业、规模、阶段、负责人、城市、创建日期、商机金额合计/赢单/进行中、联系人/商机数量、自定义公司属性）、为每个自定义对象提供的“<复数名称>（对象）”数据源（其属性可用作分组和指标），以及“线索评分”（模型、阈值、评分、平均评分、超过某阈值的占比、联系人字段）。
- **HubSpot 导入**（*应用 → HubSpot*）：公司会进入本模块（即使重复导入也不会产生重复项，依据 HubSpot ID，否则依据域名），其联系人会被关联（第一家公司 = 主要公司）。

<a id="permissions"></a>
## 权限

公司、记录、关联、视图和评分属于**联系人与任务**模块；创建/更改对象、属性、标签和评分模型需要**子账户设置**权限（列表所有人都可查看）。“只读”代理商密钥无法进行任何更改。

<a id="api--mcp"></a>
## API 与 MCP

所有端点见 [api.md](api.md#companies-objects--associations)。MCP 工具：`ghl_list_companies`、`ghl_upsert_company`、`ghl_list_object_types`、`ghl_search_records`、`ghl_upsert_record`、`ghl_associate`、`ghl_lead_score`。

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## 面向开发者：连接其他模块

- `app.services.associations`：`registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` 注册您自己的记录类型（提供 `table` 时，删除时会自动移除关联），另有 `link(loc, a, b, {labels, primary})`、`unlink`、`list(loc, ref, {type, label})`、`ids`、`primary`、`setPrimary`、`removeAll`、`onChange`。帮助台示例：`registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`。
- `app.services.objectSchema`：每个对象的属性（`defs`、`validate`、`createProperty`），以及每条记录的动态和备注。
- `app.services.companies`：`upsert(loc, input)` → `{id, created, company}`（对带 `external_source`/`external_id` 的导入是幂等的）、`linkContact`、`get`、`update`、`list`、`findByDomain`、`syncContact`；`app.services.customObjects`：`types`、`type`、`upsert`、`update`、`get`、`list`。
- 核心中的新钩子：`app.services.supabaseTables`（带 SQL 的您自己的镜像表）、`app.services.workflowTriggerFilters`（您自己触发器的筛选器）、`app.services.contactSorts`（联系人列表的您自己的排序方式）。
