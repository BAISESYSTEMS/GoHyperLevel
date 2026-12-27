[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · **简体中文**

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# 画布：用于绘图、规划和设计的无限画布

画布是 HyperLevel 的白板与设计平台：每个子账户拥有一块无限画布，团队成员**与 AI 智能体**在上面共同绘制思维导图、流程图、客户旅程、线框图和社交帖子版式，并可放置来自 CRM 的**实时卡片**（联系人、商机、工单、报告，乃至整条销售管道）。
可以把它想象成 Excalidraw 或 Miro，但与 HyperLevel 的其他功能深度相连：便签可以变成任务，工作流可以变成图表，框架可以变成漏斗页面，Claude、ChatGPT 或 HyperLevel 智能体还能在您眼前，直接在同一块画布上绘制。

菜单：**画布**（`/app/canvas`，成员权限中的模块为 `canvas`）。无需额外服务，也无需 npm 包：编辑器基于 React + SVG，场景是纯 JSON，导出由 HyperLevel 自行渲染。

<a id="using-the-editor"></a>
## 使用编辑器

| 操作 | 方法 |
| --- | --- |
| 移动视图 | 鼠标滚轮或双指平移，`Ctrl` + 滚轮或捏合缩放，`Space` + 拖动（或使用手形工具）抓取画布，点击小地图可跳转，`⇧1` 适应全部内容，`⇧2` 适应所选内容 |
| 绘制 | 矩形 `R`，椭圆 `O`，菱形 `D`，直线 `L`，箭头 `A`，画笔 `P`（平滑，支持压感），文本 `T`（或双击），便签 `S`，框架 `F`，橡皮擦 `X` |
| 箭头 | 将箭头的起点或终点放在图形上，它会**吸附**：图形移动时箭头随之移动。可选直线、折线或曲线，带箭头样式和标签（双击添加） |
| 框架 / 画板 | 预设：桌面 1440、平板 834、手机 390、社交 1080×1080 / 1080×1350 / 1200×675、快拍、A4、幻灯片 16:9。放入其中的内容属于该框架，并随框架一起移动 |
| 插入 | 图片（上传、拖放、用 `Ctrl V` 粘贴、媒体库、**AI 工作室**）、应用图标集中的图标、表格（可从 Excel 粘贴）、图表（柱状图、折线图、面积图、饼图、环形图）、模板、Mermaid 文本、**CRM 实时卡片** |
| 样式 | 颜色、填充、描边、不透明度、圆角、字体、字号，以及**手绘**：同样的图形呈现为手绘草图风格 |
| 选择 | 单击、`⇧` 单击、框选、套索（`Q` 或 `Ctrl` + 拖动）、`Ctrl A`；编组后作为整体选中 |
| 排列 | 智能参考线与网格吸附、对齐与分布、层级顺序（`[` `]`）、编组 `Ctrl G`、锁定 `Ctrl L`、隐藏、图层面板 |
| 编辑 | 撤销/重做 `Ctrl Z` / `Ctrl ⇧ Z`，复制/粘贴（也可在画布之间），复制副本 `Ctrl D` 或 `Alt` + 拖动，方向键微调位置 |
| 评论 | `C` 将评论固定在某个元素或某处位置；`@姓名` 提及同事（推送与应用内通知）；可将讨论串标为已解决 |
| 帮助 | `?` 列出所有快捷键。深色与浅色模式跟随应用；编辑器支持触控和手写笔（手机、平板、Android 应用） |

<a id="templates"></a>
### 模板

思维导图、流程图、客户旅程、漏斗规划、销售流程、组织架构图、SWOT、看板、线框图套件和社交帖子版式：可在创建看板时、从工具栏以及在 API / MCP 中通过 `template` 使用。它们都是普通元素，可以像您自己绘制的内容一样编辑。

<a id="boards-access-and-sharing"></a>
### 画布、访问权限与共享

* 一块画布属于一个子账户。创建者为**所有者**；代理商管理员在所有画布上都视同所有者。
* **团队访问权限**决定该子账户中拥有 `canvas` 权限的其他所有人可以做什么：`edit`（编辑）、`view`（查看和评论）或 `none`（私有）。所有者可以为个别成员指定不同的角色（*共享 → 团队*）。
* **公开链接**（*共享 → 公开链接*）：只读页面，支持缩放和平移，无需登录，并会自动刷新。CRM 卡片在其中不显示实时数据。每块画布最多 10 个链接，每个都可撤销，并带有浏览计数。
* **API 密钥与 MCP 连接**作用于整个子账户（与其他 API 相同）。只读密钥无法绘制。
* **版本：**编辑期间画布每 30 分钟自动保存一次（保留最近 30 个），您也可以保存命名版本并恢复其中一个；恢复前会先保存当前状态，不会丢失任何内容。

<a id="crm-on-the-board"></a>
## 画布上的 CRM

* **实时卡片**：`contact`、`company`、`deal`、`task`、`ticket`、`appointment`、`project`、`report`（以图表或数字显示已保存的报告）和 `pipeline`（包含阶段和商机的整个看板）。它们显示**当前**记录，每分钟刷新一次，双击即可打开记录。每张卡片都按查看者本人的权限读取：没有 `helpdesk` 模块权限的成员会看到错误卡片，而不是工单；其他子账户的记录永远不会显示。公开链接以及共享页面的导出永远不含实时数据。
* **放到画布：**联系人、公司、工单、销售管道和工作流页面都有一个*放到画布*按钮，可将该记录作为实时卡片（工作流则作为图表）放到现有画布或新画布上，并直接打开该画布。
* **便签 → 任务或商机：**选择便签（或任何带文本的图形）→ *转为任务* / *转为商机*。第一行成为标题，类似“5.000 €”的金额成为商机金额。便签会被新记录的实时卡片取代。每次写入都走常规路由（相同的权限、校验和审计日志）。
* **工作流 → 图表：***⋯ → 工作流转为图表*会将自动化的触发器、步骤和分支绘制成流程图；框架会链接回该工作流。
* **流程图 → 工作流草稿：***⋯ → 流程图 → 工作流草稿*会将流程图转为**草稿**工作流（起点 → 触发器，图形 → 邮件、短信、等待、标签、任务等步骤，菱形 → 条件分支）。在您检查并启用之前，不会运行任何内容。
* **框架 → 漏斗页面：***⋯ → 框架 → 漏斗页面*（或检查器中的*转为漏斗页面*）会按从左到右的顺序为每个框架创建一个页面：大号或粗体文本成为标题，其他文本成为段落，带文本的彩色图形成为按钮，图片仍保持为图片。

<a id="output"></a>
## 输出

*导出*会将整块画布、所选内容或单个框架渲染为 **PNG**（1 至 4 倍，可选透明或深色）、**SVG**（文本保持为文本）或 **PDF**（矢量；可选每个框架一页）。之后可以：

* *存入媒体库 / 使用…*会将图片存入媒体库，并可将其用作**社交帖子草稿**（Social Planner）、**邮件营销草稿**、**漏斗页面**图片，或仅获取链接。
* 智能体可使用相同的导出功能（`ghl_canvas_export`），也可通过链接获取（`GET /api/canvas/:id/export?format=png&frame_id=…`）。

## AI

* **让 AI 绘制**（在画布上按 `K`，或在画布总览中）：用一句话描述流程图、思维导图、组织架构图、示意图或线框图。结果是一份普通、可编辑的绘图（节点、已绑定的箭头、作为框架的分组），放置在空闲位置。如果有选中内容，则以该文本作为上下文。
* **解释所选内容**：将所选内容的简短摘要写成一条便签，放在其旁边。
* **转为任务**：从所选内容中提炼任务，并以实时任务卡片的形式排布。
* **整理布局**：整理相互连接的图形（树状、流程或网格），无需调用 AI。

它使用子账户的 AI 连接（*设置 → AI*，用途“画布”），并计入每月 AI 额度。没有连接时，这些按钮会给出明确的错误提示；其他功能均可正常使用。

<a id="agents-and-mcp"></a>
## 智能体与 MCP

每块画布都是一个 API，因此智能体操作的正是人们看到的同一批对象。修改会对所有正在查看的人**实时**显示，并带有**带标签的智能体光标**（密钥名称，或“AI 智能体（受…委托）”）。点击页眉中的某个人（或智能体）即可**跟随**：您的视图会一直以对方的光标为中心，直到您平移、缩放或点击 ✕。*团队在此 → 显示他人的鼠标指针：关*会隐藏他人的光标，同时停止发送您自己的光标（[实时协作](collaboration.md)）。

| 工具 | 功能 |
| --- | --- |
| `ghl_canvas_list` | 子账户的画布，含元素数量、最近修改时间和正在查看的人 |
| `ghl_canvas_create` | 新建画布：空白、基于模板、基于 Mermaid 或带元素 |
| `ghl_canvas_get` | 以 JSON 获取元素、**文本大纲**（框架、内容、箭头 from → to）和/或 SVG 图像 |
| `ghl_canvas_add_elements` | 一次添加多个元素；箭头通过 `from`/`to` 连接；`ref` 命名，`at` 放在某物旁边，`in` 放入框架，`layout` 排布 |
| `ghl_canvas_update_elements` | 修改字段；`base_version` 报告冲突，`strict` 拒绝过期的写入 |
| `ghl_canvas_delete_elements` | 删除（框架会连同其内容一起删除） |
| `ghl_canvas_layout` | 自动布局：树状、流程、思维导图、放射状、网格，可用于现有元素或新图 |
| `ghl_canvas_from_mermaid` | 将 Mermaid 流程图、思维导图或时序图转为可编辑元素 |
| `ghl_canvas_export` | 将 PNG / SVG / PDF 存入媒体库，并返回 URL |
| `ghl_canvas_comment` | 对元素或某处位置发表评论；`@姓名` 会发送通知 |

**HyperLevel 智能体**（Ctrl/⌘ + J）会自动提供这些工具（分组“画布”）；打开某块画布时，它知道是哪一块。可以试试：*“把我们在线课程的客户旅程画到这块画布上”*、*“为这里的每条便签创建一个任务”*、*“把‘手机’框架导出为 PNG，并据此生成社交帖子草稿”*。Claude、ChatGPT 和 Codex 通过 `/mcp` 使用同样的工具。工具结果包含指向画布的 `link`（`/app/canvas/<id>?focus=<ids>` 会打开画布，并缩放到刚刚绘制的内容）。

<a id="the-scene-model"></a>
## 场景模型

画布是一个扁平的元素列表，元素 ID 稳定；坐标为画布单位（100 % 时 1 单位 = 1 px），`x`/`y` 为左上角，`y` 向下增大。纯 JSON：这就是 API 存储、智能体读取的内容。

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

类型：`rect`、`ellipse`、`diamond`、`line`、`arrow`、`draw`（画笔）、`text`、`sticky`、`frame`、`image`、`icon`、`table`、`chart`、`card`。通用字段：`x y w h angle z`，`stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`，文本（`text fontSize font bold italic align valign
color`），结构（`groupIds frameId locked hidden name link meta`）。类型专有字段：`points`、`start`/`end`（绑定）、`route`、`startHead`/`endHead`（直线）、`preset`（框架）、`src`（图片：仅限媒体库文件）、`icon`、`cells`/`header`（表格）、`chart`、`card {kind,id}`。每个字段在写入时都会校验并限制范围；未知字段会被丢弃，`null` 会移除可选字段。服务器负责分配 `version` 和 `seed`。

限制：每块画布 5,000 个元素，每次请求 1,000 个操作，10,000 个文本字符，每条笔画 4,000 个点，400 个表格单元格，200 个图表数值，每张图片 8 MB。

## API

所有路由都属于 `canvas` 模块；与其他地方一样，通过 `X-Location-Id`（或 `?locationId=`）选择子账户。访问权限详情：所有者 > 编辑 > 查看，见上文。

| 方法 | 路径 | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | 列出画布（含未读 @提及）/ 创建（`name`、`template`、`mermaid`、`elements`、`team_access`、`settings`） |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | 模板列表 · 提及我的未解决评论 · 媒体库中的图片 |
| GET / PATCH / DELETE | `/api/canvas/:id` | 读取（`?outline=1&svg=1`）/ 重命名、设置、`team_access` / 删除 |
| POST | `/api/canvas/:id/duplicate` | 复制画布 |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}`：元素版本、按字段合并、每个操作的结果（`ok`、`conflict`、`rejected`、`locked`、`deleted`、`missing`、`error`） |
| POST | `/api/canvas/:id/elements` | 便于智能体使用的创建方式：`refs`、`at`、`in`、`from`/`to`、`layout`、`origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | 重新连接后的增量同步 |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**：`hello`、`ops`、`presence`、`leave`、`comment`、`board`、`reload`、`deleted`、`bye`（个人的数据流会随其登录结束，包括退出登录、被撤销、已过期，或失去该画布的访问权限；密钥或 MCP 连接的数据流会在密钥被删除或连接断开时结束）。画布已满（200 名查看者）：返回 503，而不是数据流 |
| POST | `/api/canvas/:id/presence` | 光标/选择（`clientId`、`x`、`y`、`sel`） |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | 插入模板 / Mermaid 文本 / 自动布局 |
| POST | `/api/canvas/:id/cards` | 按调用者的权限解析实时卡片（`refs: [{kind,id}]`） |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | 渲染（`frame_id`、`ids`、`scale`、`theme`、`transparent`、`pages=frames`） |
| POST | `/api/canvas/:id/export` | 同上，并存入媒体库（返回 `src`、`url`、`id`） |
| POST | `/api/canvas/:id/media` | 上传图片（`data:` URL，PNG/JPEG/GIF/WebP，≤ 8 MB，会检查内容） |
| GET / PUT | `/api/canvas/:id/people` · `/members` | 谁能看到画布 / 设置个人角色（所有者） |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | 公开链接（所有者） |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | 版本 |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | 评论，含 `element_id`、`x`/`y`、`parent_id`、`mentions` |
| POST | `/api/canvas/:id/convert` | 便签 → 任务/商机（`element_ids`、`to`，…） |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | 工作流 → 图表，流程图 → 工作流草稿，框架 → 漏斗页面 |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | 公开只读页面及其 JSON（无需登录） |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | 供 Android 应用使用：所有可见子账户的画布，渲染为 SVG |

**并发：**每个元素都有一个 `version`。修改按字段合并（每个字段以最后写入者为准），`baseVersion` 会把竞争失败转为带合并后元素的 `conflict` 结果，`strict: true` 则让服务器直接拒绝过期的写入。已删除的元素会留下墓碑标记，因此迟到的更新不会使其复活，只有 `add`（撤销）才可以。

<a id="security"></a>
## 安全

* 文本**绝不会**作为标记输出：SVG 和 PDF 仅由转义后的值生成；链接仅限 `http(s)://` 和 `/app/…`；图片仅限来自媒体库（`/uploads/<file>`），SVG 端点会发送严格的 `Content-Security-Policy`。
* 每条路由都按子账户过滤；其他子账户的画布、评论、链接和版本不可见（属于租户隔离测试的一部分）。实时卡片使用调用者的模块权限。
* 公开链接是无法猜测的令牌（只存储其 SHA-256），可撤销、只读，并会隐藏实时 CRM 数据；页面不加载任何第三方资源，并带有严格的 `Content-Security-Policy`。
* 智能体受限于密钥或用户所属的子账户和权限；修改会出现在审计日志中（`canvas.edit`，编辑期间每人每块画布每 10 分钟最多记录一行）。

<a id="phones-tablets-and-the-android-app"></a>
## 手机、平板与 Android 应用

编辑器专为触控和手写笔打造：使用绘图工具时单指绘制，使用选择工具时单指平移，双指平移和缩放，长按打开上下文菜单，面板变为底部抽屉，工具栏变为可滚动的工具条。在 Android 应用中，它与网页应用的其余部分一样运行在应用的 WebView 中（`/app/canvas` 在其中打开）。对于原生列表和预览，应用 API 提供 `GET /api/mobile/canvases`（所有可见子账户的全部画布，含 `access`、`web_url`、`svg_url`）和 `GET /api/mobile/canvases/:id/svg`（画布的渲染图，`?theme=dark`、`?max=<px>`），并使用设备令牌和用户的权限。
