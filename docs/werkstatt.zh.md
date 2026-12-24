[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · **简体中文**

<a id="werkstatt-plugins-and-marktplatz"></a>
# 工坊、插件与应用市场

用户提交的需求由 AI 智能体来构建：起初只供提出需求的人（或子账户）使用，证明好用之后，再面向所有人。

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- **工坊**（`/app/werkstatt`）是构建需求的地方：在某个需求上（或在“新建建议”的完成界面中）点击 *开始构建*，AI 会提出计划，由请求人确认，随后开始构建，并附带日志、费用跟踪和每个子账户的月度预算。
- **应用市场**（`/app/marktplatz`）是发现和安装插件的地方，提供分类、搜索、截图、评分、安装量、授权同意界面、更新和卸载。
- **插件**是在沙箱中运行的小应用：菜单页面、联系人/商机页面上的面板、仪表板小组件、工作流操作或计划作业。

两个名称都定义在同一个常量中：[`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts)。在那里改名后，服务器消息和网页应用都会随之更改。界面的原始语言是德语，本页为中文。

- [截图](#screenshots)
- [架构](#architecture)
- [策略、审批与预算](#policy-approval-and-budget)
- [模型门槛与思考深度](#model-gate-and-denkstufe)
- [安全网](#sicherheitsnetz)
- [在智能体聊天中](#in-the-agent-chat)
- [许可证：AGPL 核心与 Pro](#license-agpl-core-and-pro)
- [安全模型](#security-model)
- [手动编写插件](#writing-a-plugin-by-hand)
- [应用市场](#marktplatz)
- [级别 3：核心功能与功能开关](#stage-3-core-features-and-feature-flags)
- [MCP 工具与智能体](#mcp-tools-and-the-agent)
- [配置](#configuration)
- [实机冒烟测试](#live-smoke-test)
- [如何测试工坊](#so-testest-du-die-werkstatt)（测试指南，原文为德语）

<a id="screenshots"></a>
## 截图

| | 浅色 | 深色 | 手机 |
| --- | --- | --- | --- |
| 构建计划（将创建的内容、权限、费用） | [![计划](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![计划，深色](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![计划，手机](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| 运行中的插件（商机红绿灯，沙箱 iframe） | [![插件](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![插件，深色](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![插件，手机](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| 应用市场 | [![应用市场](assets/marktplatz.png)](assets/marktplatz.png) | [![应用市场，深色](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![应用市场，手机](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

安全网与智能体聊天（由 `scripts/werkstatt-safety-screenshots.ts` 生成，使用脚本化 AI 和虚构的演示数据）：

| | 浅色 | 深色 | 手机 |
| --- | --- | --- | --- |
| 智能体聊天：计划以卡片形式显示，由本人点击按钮确认 | [![聊天中的计划](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![聊天中的计划，深色](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![聊天中的计划，手机](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| 智能体聊天：已完成，带沙箱预览以及“打开”/“发起变更”/“放弃” | [![聊天中已完成](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![聊天中已完成，深色](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![聊天中已完成，手机](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| 智能体聊天：“把卡片做得更醒目” → 版本 2，附差异摘要 | [![聊天中的变更](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![聊天中的变更，深色](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![聊天中的变更，手机](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| 发布对话框：审核与第二意见并排显示 | [![发布](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![发布，深色](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![发布，手机](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| 各版本及其审核标识和差异 | [![版本](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![版本，深色](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![版本，手机](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| 模型门槛拒绝（连接的是日常模型） | [![模型门槛](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![模型门槛，深色](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![模型门槛，手机](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| 策略：最低模型要求 | [![模型策略](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![模型策略，深色](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![模型策略，手机](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| AI 服务商 → 思考深度 | [![思考深度](assets/ai-effort.png)](assets/ai-effort.png) | [![思考深度，深色](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![思考深度，手机](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

另有带实时预览的插件详情页（[图片](assets/marktplatz-detail.png)）、已完成的任务及其日志（[图片](assets/werkstatt-build-done.png)）和策略界面（[图片](assets/werkstatt-policy.png)）。这些截图由 `scripts/werkstatt-screenshots.ts` 从虚构的演示实例生成（脚本化 AI，无需密钥；参见[配置](#configuration)）。

<a id="architecture"></a>
## 架构

所有内容都是独立的一组模块；除了少量小型挂接点（`app.services`、一份守卫列表、工作流操作注册表）之外，没有向现有功能模块添加任何东西。

| 模块 | 作用 |
| --- | --- |
| `modules/werkstatt.ts` | 构建：分析 → 计划 → 同意 →（审批）→ 构建，以及日志、进度、费用、应用内提示、策略、试运行 |
| `modules/plugins.ts` | 插件存储（版本、安装、推出范围）、桥接路由、隔离的界面路由、工作流操作 `plugin_action`、作业调度器、导出/导入 |
| `modules/marktplatz.ts` | 目录、经同意后安装、更新、评价、截图、AI 安全审核和发布 |
| `modules/werkstatt-core.ts` | 级别 3：规格说明 + 交给编码智能体的 GitHub Issue、状态跟踪、“已包含在核心中” |
| `modules/werkstatt-tools.ts` | MCP 工具和智能体提示 |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` 和管理界面 |
| `modules/ai-effort.ts` | `aiRun` 和智能体聊天的思考深度设置（代理商默认、按能力、按子账户） |
| `modules/license.ts` | `app.services.license.has('pro')`：一个占位实现，在许可证系统出现之前始终返回“是” |
| `services/werkstatt/*` | 纯逻辑：清单、静态检查、桥接、沙箱运行器、声明式步骤、生成提示词、策略、运行状况、模型门槛（`modelgate.ts`、`models.ts`）、签名（`signing.ts`、`trust.ts`）、第二意见、版本差异和标识 |
| `services/ai-effort.ts` | 某个模型接受哪种思考深度，以及每个服务商会收到什么 |
| `web/src/werkstatt/ChatCards.tsx` | 智能体聊天的卡片（计划、实时进度、预览、差异），按需加载的代码块 |

**构建分两个级别。** AI（通过 `app.services.aiRun`，因此适用于 Anthropic、OpenAI 以及 OpenRouter 等任何兼容 OpenAI 的连接；使用结构化输出）会针对每个需求决定：

1. **级别 1“设置”**：不含代码。由现有组件组成的计划，以请求人的身份通过普通 API 创建，且仅限其子账户：工作流（作为草稿）、自定义字段、自定义对象、属性、报告、仪表板、自定义 AI 智能体（私有）、模板、表单、销售管道、标签。所有内容都可以撤销。
2. **级别 2“迷你应用”**：一个插件，即清单 + 界面 + 可选的服务端逻辑。AI 被视为不可信的作者：其输出会被解析、验证、静态检查，并在沙箱中自测；发现的问题会返回给模型（最多达到策略中的 *修正轮次*，默认 2），之后构建才会放弃并给出易读的消息。日志会保留。

**任务的生命周期：** `planning` → `planned`（计划：将创建的内容、权限、预计费用）→ `awaiting_approval`（仅当策略要求时）→ `building` → `done` | `failed`；其他结束状态为 `cancelled`、`rejected` 和 `undone`。构建进行时会显示带步骤名称的进度行（“第 2 步，共 3 步：…”、“正在修改插件（第 2 次，共 3 次）”），页面每 1.5 秒轮询一次。

**通知。** 计划就绪、需要审批、已批准/已拒绝、完成/失败：应用内会出现一条记录（工坊页面上的横条、菜单项下的角标），并发送推送通知；对于有人在等待的决定，还会发送邮件。审批请求会发给所有管理员，带有两个推送按钮 *批准* / *拒绝*，邮件中则有两个链接（`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`）。这些链接只会**打开**任务及其计划和一个确认对话框，绝不会仅凭链接或点击通知上的按钮就作出决定。推送类型 `werkstatt` 可以像其他类型一样按用户关闭；邮件则遵循 *错误与建议* 中的“团队回复或状态变更时发送邮件”开关。属于某个子账户的任务和警报也会进入手机应用的通知流（`/api/mobile/feed`，事件类型 `werkstatt`）；不认识该类型的应用版本会跳过它。

**插件的生命周期。** 插件有多个版本（`1.0.0`、`1.0.1`……）并附变更日志；第一个版本起初为**私有**（仅作者可用）。*发起变更* 会根据聊天反馈编写新版本（先显示预估费用）；旧版本会保留并可恢复。如果某个版本申请的权限多于当前启用的版本，则需要重新同意后才能启用。推出范围：`private` → `location`（子账户）→ `agency`（所有子账户，仅限管理员）→ `marketplace`（仅限管理员，且须通过安全审核）。

<a id="policy-approval-and-budget"></a>
## 策略、审批与预算

*工坊 → 策略*（管理员；适用于整个代理商，存储在 `agency_settings` 中）。默认值是安全的：

| 设置 | 默认值 | 含义 |
| --- | --- | --- |
| 谁可以发起构建（`who`） | `admins` | `admins`、`team`（拥有“设置”权限的人员）或子账户的 `everyone` |
| 额外允许的人员/子账户（`allow_users`、`allow_locations`） | 空 | 仅用于授予：即使 `who` 为 `admins`，这些人（或这些子账户中的所有人）也可以构建。绝不会限制范围更宽的 `who`。 |
| 审批（`approval`） | 开 | 非管理员发起的构建需等待管理员批准 |
| 预算（`budget_usd`、`budgets`） | 每个子账户每月 5 $ | 工坊的所有 AI 费用（计划、构建、变更、审核、规格说明）都计入；用完后不会再启动新的任务。可为每个子账户单独设置金额。 |
| 修正轮次（`repair_rounds`） | 2 | 模型可以修正不可用的回答或未通过的检查的次数（0–4） |
| 服务端逻辑（`server_logic`） | `script` | `script`（沙箱）、`declarative`（仅步骤）或 `off` |
| 外部主机（`allowed_hosts`） | 无 | 插件可以为图片/字体/脚本/连接声明的主机 |
| 紧急停止（`kill`） | 10 分钟内 10 次错误且 ≥ 50 %，或在 ≥ 10 次调用中平均达到 8000 毫秒 | 参见[紧急停止](#kill-switch) |
| 最低模型要求（`model_gate`） | 开，全部四个系列，含较新版本，级别 1 可用普通模型 | 参见[模型门槛](#model-gate-mindest-modell) |
| 第二意见（`second_opinion`） | 开 | Pro；已连接第二个模型时，发布前须等待第二意见 |
| 已签名插件（`trusted_keys`） | 无 | Ed25519 公钥，用其签名的插件包视为“已签名”（HyperLevel 的密钥已内置） |
| 核心功能（`core`） | – | GitHub 仓库、智能体（`@codex` / `@claude`）、保存 GitHub 令牌的子账户 |

费用：在请求人确认之前，计划会显示所用模型和预估费用（一般情况，以及含修正轮次的最坏情况）；构建的实际费用（来自服务商的用量数据）会计入该任务和当月总额。所用的 AI 连接由 `aiRun` 为该子账户确定：“文本”的 BYOK 分配（子账户自己的或代理商的），否则使用助手自己的 Anthropic/OpenAI 密钥。**必须在子账户中开启 AI 助手**（设置 → AI 助手）；未开启时，工坊会准确地给出这一提示。

<a id="model-gate-and-denkstufe"></a>
## 模型门槛与思考深度

<a id="model-gate-mindest-modell"></a>
### 模型门槛（最低模型要求）

编写和评判代码的质量，取决于背后的模型。因此工坊只使用**顶级模型**：*工坊 → 策略 → 最低模型要求*。内置四个系列，匹配时不区分大小写，也能识别带 OpenRouter 供应商前缀的名称（`anthropic/claude-opus-5.5`）：

| 系列 | 模式 |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **这些系列的较新版本**（GPT-7 Sol、Claude Opus 5.6、Fable 6……）同样有效（开关，默认开启）。版本通过比较得出，而非猜测：`claude-opus-4-20250514` 并不更新。
- 管理员可以逐个关闭系列，并添加**自定义模式**（`*my-model*`；通配模式至少包含三个固定字符，因此不能只写 `*`）。
- **级别 1 可以使用普通模型**（开关，默认开启）：用现有组件规划和构建配置（不含代码）时，连接任何模型都可以。用较弱模型制定的迷你应用计划会连同拒绝消息一起显示；连接顶级模型后，点击 *重新生成计划* 即可重新规划。
- 受门槛限制的内容：编写插件（`werkstatt_build`，也包括“发起变更”）、安全审核和第二意见、核心规格说明；如果关闭了级别 1 的开关，则计划也受限制。检查在消耗任何 token 之前进行，构建开始时会再检查一次。
- 拒绝消息使用通俗的语言并附链接：“工坊需要顶级模型（例如 GPT-6 Sol、Astra、Claude Opus 5.5 或 Fable 5.5），当前选择的是‘…’。请在 设置 → AI 服务商 的‘工坊’中选择合适的模型（`/app/settings/ai-providers`）。”（普通成员会被告知联系管理员）。

**由哪个模型为工坊服务**，是 *设置 → AI 服务商 → 哪个模型用于什么？* 中单独的分配项：**工坊**（构建、变更、计划、规格说明；未设置时使用**文本**），以及**工坊：第二意见**（第二个审核者，参见[安全网](#sicherheitsnetz)）。两者都可以直接输入模型 ID。

<a id="denkstufe-reasoning-effort"></a>
### 思考深度（reasoning effort）

*设置 → AI 服务商 → 思考深度*：模型思考的深入程度。有一个**思考深度（默认）**，内置值为**最高（`xhigh`）**，还可以按能力单独设置级别：AI 智能体、工坊（构建、变更、规格说明）、工坊（审核、第二意见）、快速 AI 文本、摘要、电话智能体。可以为整个代理商设置，也可以按子账户设置（子账户自己的值优先）。级别越高，消耗的 token 越多，耗时也越长；电话智能体和快速文本通常用较低级别即可。**工坊绝不会低于“高”**，更低的设置会被自动提高。

各服务商收到的参数：

| 接口 | 参数 |
| --- | --- |
| Anthropic Messages | `output_config.effort`（Claude 5 系列；Haiku 没有） |
| OpenAI Responses | `reasoning.effort`（gpt-5、o 系列、gpt-6） |
| 兼容 OpenAI 的 Chat Completions（OpenAI、Azure、Gemini 的兼容层、Groq……） | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

如果模型不支持所选级别，则使用**其支持的最高级别**，并在构建日志中注明：*“AI：claude-sonnet-5-5 · 思考级别 高（xhigh → high，模型不支持）”*。对于完全没有推理控制的模型，日常调用中不会发送任何相关参数。如果服务商拒绝该级别，日常调用会去掉该参数重试一次；而工坊（不允许悄悄降低思考深度）则会失败并给出明确的消息。模型和思考深度会显示在每次构建、每个插件版本（标识行）以及试运行中。模型对照表见 `services/ai-effort.ts`。

<a id="sicherheitsnetz"></a>
## 安全网

为 AI 智能体构建的内容提供的安全网，从第一行代码一直到应用市场：

- **运行之前：** 静态检查，以及沙箱自测，**每个入口进行一次冒烟运行**（页面、每个面板及其联系人或商机的上下文、每个小组件、每个操作和作业）。即使页面正常，只要有一个面板崩溃，该版本就不通过。
- **每个版本都有标识行**（插件页面 → *版本*）：静态 ✓ · 测试 ✓（附“3/3 个入口”）· 安全审核已通过 · 第二意见 · 已签名 /“未验证”· 模型和思考深度。变更日志下方的差异摘要会说明改了什么（新权限、入口、界面和服务端代码的行数）。
- **进入应用市场之前：** 先进行 AI 安全审核（检查清单，仅限顶级模型），然后（**Pro**）由*另一个*允许的顶级模型给出**第二意见**。它必须既不同于编写该版本的模型，也不同于进行首次审核的模型；它独立回答同一份检查清单，发布对话框会并排显示两份结论及其差异。第二意见未通过会阻止发布；若有提示，同样需要明确勾选“已阅读”。如果已连接第二个模型（分配项 *工坊：第二意见*）且策略要求（默认），发布会等待第二意见。
- **运行期间：** 每个插件的运行状况（错误、**平均响应时间**、使用量）、带通知的[紧急停止](#kill-switch)，以及一键回滚。
- **核心功能建议绝不会自动部署。** *建议作为核心功能* 只会编写规格说明并创建 Issue；Pull Request 需要 CI 全部通过（类型检查、测试、构建）和人工审查，并且该功能起初位于功能开关之后（`core.<slug>`，关闭）。Issue 中会写明这一点。

<a id="in-the-agent-chat"></a>
## 在智能体聊天中

HyperLevel 智能体可以在对话中完成整个生命周期（*Realtime Feature Lifecycle*）：

1. **提出需求**（“我想要一个红绿灯，显示哪些商机搁置了很久”）：智能体先查看应用市场（`ghl_list_plugins`），然后调用 `ghl_build_from_wish`（仅规划：只花几美分，不构建任何内容）。
2. **计划以卡片形式**显示在聊天中：将要构建的内容、权限及其风险、预计费用、模型和思考深度；如果连接的模型太弱，还会显示模型门槛的消息。本人用**卡片自己的按钮**确认（与工坊使用相同的路由、相同的同意流程：确认时列出的权限必须与计划完全一致）。智能体自己绝不会确认计划，除非对方在聊天中说“好的，构建”；即便如此，智能体的确认操作仍会先询问（类别为 *sensitive*，在“自主”模式下也是如此）。
3. **实时进度：** 构建运行时，同一张卡片会显示步骤名称（轮询）；策略要求管理员批准时，显示“等待审批”。
4. **预览卡片：** 完成的插件直接显示在沙箱框架中（`sandbox="allow-scripts"`，不含 `allow-same-origin`；面板使用示例数据模式），附带审核标识以及按钮**打开**、**发起变更**（带费用预估的文本框）、**上一版本**和**放弃**。
5. **在对话中修改：** “把卡片显示得更深一些” → `ghl_change_plugin` → 版本 2，差异摘要显示在卡片和智能体的回答中；旧版本保留，一键即可回滚。
6. **管理员**可在聊天中管理整个生命周期：`ghl_plugin_overview`（待审批项、插件及其运行状况、审核和应用市场状态）和 `ghl_plugin_admin`（批准或拒绝任务、审核、第二意见、发布、下架、回滚、停用、启用、推出范围、核心功能建议）。每项操作都会要求确认；发布需要审核 ID 和管理员的明确批准，与对话框中完全一样。

一个任务只有最新的卡片可以交互；较早的卡片会收缩为一行。这些卡片是一个按需加载的代码块，仅当屏幕上出现这些工具的结果时才加载。

<a id="license-agpl-core-and-pro"></a>
## 许可证：AGPL 核心与 Pro

插件运行时和**使用您自己的 AI 密钥进行的本地构建**都保留在 AGPL 核心中，绝不会要求许可证：构建、沙箱、私有/子账户/全代理商推出、未签名插件包的导出/导入、单次 AI 安全审核、紧急停止、回滚和智能体聊天。围绕它们的少数功能属于 **Pro**，需要通过许可证检查（`app.services.license.has('pro')`、`services/werkstatt/license.ts`）：

| Pro 功能 | 位置 |
| --- | --- |
| 发布到**应用市场**以及从中安装（按子账户，带授权同意界面） | 发布、安装、更新路由 |
| 安装 **HyperLevel 签名的插件**（Ed25519） | 导入签名对受信任密钥有效的插件包 |
| 由另一个顶级模型给出的**第二意见** | 发布对话框 |
| **高级推出**：按子账户的百分比 | 功能开关的“百分比”阶段 |

浏览应用市场、运行已安装的插件以及上述所有内容，在没有许可证时仍然可用；缺少许可证时会显示通俗易懂的消息（“… 是专业版功能，需要 HyperLevel Pro 许可证。没有许可证时，仍可构建和使用插件。”），界面也会用一个小小的 **Pro** 标出这些位置。

**目前还没有许可证系统。** `modules/license.ts` 注册了一个占位实现，其 `has()` 始终为 `true`，因此现在没有任何内容被锁定，自托管用户也无需更改任何东西。将来的许可证模块只需设置自己的 `app.services.license = { has(feature) }`；`hasPro()` 会把缺少该服务视为已获许可。

**已签名插件。** 插件包（`*.gohigh-plugin.json`）可以附带针对其内容的 Ed25519 签名（`format, bundle_version, plugin, version, integrity` 的规范化 JSON）。导入时，应用会用其信任的密钥进行核对：

| 结果 | 含义 | 安装 |
| --- | --- | --- |
| **已签名** | 受信任密钥的有效签名（内置密钥显示“由 HyperLevel 签名”） | Pro |
| **未验证**（没有签名，或此安装不认识该密钥） | 警告并说明原因 | 仅当导入者勾选“我知道此插件包未经验证”（`accept_unverified`）之后 |
| **无效** | 签名与内容不匹配：签名后被修改或为伪造 | 拒绝，无法绕过 |

受信任的密钥：内置的 HyperLevel 密钥（`services/werkstatt/trusted-keys.ts`，仅公钥；内置 ID 始终优先，任何人都无法通过设置冒用）、`PGHL_PLUGIN_TRUSTED_KEYS`（JSON），以及 *工坊 → 策略 → 已签名插件*。设置了 `PGHL_PLUGIN_SIGNING_KEY` 的安装会为自己的导出内容签名。发布者可用 `scripts/werkstatt-sign.mjs` 生成密钥，并签名/验证插件包：

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **维护者须知：** HyperLevel 发布者密钥对必须由 HyperLevel 生成（切勿提交私钥部分）；其公钥部分写入 `GOHIGH_PUBLIC_KEYS`。在那里列出密钥之前，任何插件包都不会被视为由 HyperLevel 签名。

<a id="security-model"></a>
## 安全模型

插件是由 AI（如果是导入的，则是由陌生人）编写的代码。设计上假定它怀有恶意，并层层设防；没有任何一层防护依赖插件自觉守规矩。

**界面隔离（浏览器）。** 插件界面是由专用路由（`/plugin-frame/<version>`）提供的文档，以 `<iframe sandbox="allow-scripts">` 嵌入，**不含** `allow-same-origin`，因此它的源是不透明的：没有 Cookie，没有 localStorage，无法访问应用。其 CSP（响应头*以及* iframe 的 `sandbox` 指令）为：`default-src 'none'`；脚本/样式仅限内联（外加已声明且经管理员允许的主机）；`connect-src 'none'`；不允许框架、worker 和 object。它只能通过 `postMessage` 与**宿主页面**（`/plugin-host/<id>`，nonce CSP，`frame-ancestors 'self'`）通信，从而与应用交互。宿主页面会根据固定的操作目录和清单检查每个请求，再转发到 `POST /api/plugins/<id>/call`。会话 Cookie 和 CSRF 请求头属于应用的框架，绝不会属于插件。如果检测到该框架发生导航，插件会被停止。

**桥接**（`services/werkstatt/bridge.ts`）是插件请求变成 API 调用的唯一位置。对每次调用，它会检查：(1) 该操作在目录中；(2) 插件的**清单权限范围**允许该操作（未声明的范围会被拒绝并计为一个事件）；(3) **用户自己的权限模块**（`contacts`、`conversations`……），没有对话访问权限的成员无法通过插件读取对话；(4) 调用以**该用户的身份进行，并固定在当前子账户**，通过内部路由调用器执行（绝不采用请求正文中的 location）；对于 `via=plugin`，守卫会拒绝路由允许列表之外的一切；(5) 限制：每个插件和用户每分钟 600 次调用，每个插件和子账户每小时 30 次 AI 调用，每个插件和子账户的存储为 100 个键 / 每个值 64 KB / 共 512 KB。插件创建的记录会被跟踪，以便通过 *卸载 → 清理* 将其移除。系统特意**没有提供发送消息、删除记录或付款的权限范围**。

**子进程中的服务端逻辑**（`server_mode: "script"` 时的作业和工作流操作）：使用 Node 22 的权限模型（`node --permission`，不带任何 `--allow-*`：无文件系统、无子进程、无 worker、无 addon、无 WASI）、`--max-old-space-size=96`、`--disallow-code-generation-from-strings`、以 `SIGKILL` 强制执行的超时、调用次数限制（每次运行 200 次），并以到桥接的 IPC 作为唯一出口。在子进程内部，代码运行在没有任何环境权限的 `vm` 上下文中（没有 `process`、`require`、计时器和类型化数组；禁止从字符串生成代码），并且只有 JSON 字符串能跨越边界，宿主对象绝不会跨越。

**版本启用前的静态检查**（`services/werkstatt/checks.ts`）：大小限制（界面 200 KB，服务端 100 KB，步骤 40 KB，合计 320 KB）；禁止的 API（网络、存储、eval/Function、`window.open`、导航、worker、动态导入、混淆迹象……）；禁止的标签/属性（`iframe`、`object`、`embed`、`base`、`meta`、`link`、带 URL 的内联事件处理程序、`javascript:`）；外部 URL 和主机仅在清单中已声明**并且**在管理员允许列表中时才可使用；所用操作与已声明范围的比对；入口与代码的比对。随后，**自测**会在沙箱中用示例数据运行每个处理程序和界面脚本（不会读取或写入任何真实数据）。

**坦诚说明局限。**

- Node 的权限模型**不会**限制网络。运行器会修补每个能打开连接的函数（net/tls/http/https/http2/dgram/dns），沙箱探测也会加以验证，但最强的保证是独立的网络命名空间：在 `unshare -rn` 可用的地方（支持用户命名空间的 Linux），子进程会在其中运行，完全没有网络设备。状态界面（*策略 → 沙箱*）会显示此服务器由哪一种方式保护。设置 `PGHL_PLUGIN_NETNS=off` 可停用命名空间。
- `vm` 本身并不是安全边界；它只是权限模型、内存上限、超时和命名空间之下的一层。
- 静态检查停留在正则表达式层面，经过混淆的代码可能会漏网。运行时隔离才是真正的保护，因此两者并存，已发布的插件还要接受 AI 审核。
- 浏览器引擎的漏洞可能会突破 iframe 沙箱，请保持浏览器为最新版本。WebRTC 会在框架引导时被禁用，并在静态检查中被禁止；DNS 预取通过响应头关闭。
- 编写插件的 AI 可能通过需求文本遭到提示词注入。需求被当作数据处理，输出会被严格解析，而且在通过检查和自测之前（若要共享，还需通过审核并经管理员批准），模型所说的任何内容都不会被执行。

<a id="why-two-kinds-of-server-logic"></a>
### 为什么有两种服务端逻辑

有些服务器无法运行权限受限的子进程（Node 版本较旧、沙箱禁止、容器中没有 `unshare`）。因此工坊还支持**声明式步骤**：一份对相同操作的调用列表，带有 `{{templates}}`、`foreach` 和 `if`，由服务器自行解释执行。没有代码运行，也就没有什么可以逃逸。策略可以强制使用这种方式（`server_logic: declarative`）；沙箱探测失败时，工坊也会自动改用它，并在计划中告知用户。脚本插件是灵活的选择；声明式插件则可以放心地在任何地方运行。

<a id="kill-switch"></a>
### 紧急停止

插件的每个错误（界面错误报告、失败的运行、被拒绝的调用）都是一个事件。如果插件在 `window_min` 分钟内出现 `errors` 个错误事件，且这些事件至少占其全部事件的 `ratio`，它就会在所有子账户中被关闭，管理员会收到通知，并且会在 *错误与建议* 中自动创建一条错误记录（使用现有的错误捕获）。管理员可以重新开启它（*插件 → 重新开启*），也可以手动将其关停。

**缓慢同样计入。** 如果插件的调用、作业和操作在该时间窗口内的平均响应时间达到 `latency_ms`（默认 8000 毫秒，0 = 关闭），并且至少有 `min_calls` 次，插件会以同样方式被关闭（“过慢：10 分钟内平均 900 ms…”）。工坊页面和插件的运行状况卡片会显示最近 24 小时的平均值和错误率。

**谁会收到通知。** 管理员和插件作者会收到应用内提示（类型 `alarm`）、带有按钮 *回滚* 的推送通知，以及包含相同链接的邮件。该链接（`/app/werkstatt/plugins/<id>?action=rollback`）只会**打开**回滚确认，绝不会仅凭链接或通知上的按钮就执行回滚。

**一键回滚**（`POST /api/plugins/:id/rollback {version_id?}`）：当前启用版本的前一个版本（或指定的版本）会重新运行，对作者、对每个固定在问题版本上的安装都生效；如果应用市场提供该插件，则对其上架条目也生效（若旧版本从未经过审核，则改为下架该条目）。已关停的插件会重新开启，此前的记录清零；有问题的版本仍保留在列表中。回滚绝不会申请新权限：旧版本此前运行过，它所需的权限早已获得同意。

<a id="writing-a-plugin-by-hand"></a>
## 手动编写插件

您并不需要 AI。一个插件就是一个 JSON 包（`*.gohigh-plugin.json`）；*工坊 → 我的插件 → 导入插件* 会接收它，显示授权同意列表，并运行与 AI 编写的插件相同的检查和自测。*导出* 可将您能看到的任何插件制作成插件包，自托管用户也是这样共享插件的。

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

导入程序会重新验证所有内容，绝不信任 ID 或标志，并且插件起初为**私有且未经审核**。

<a id="manifest-reference"></a>
### 清单参考

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | 字符串，2–60 | |
| `slug` | `a-z0-9-`，2–40 | 在每个安装中保证唯一（加后缀） |
| `icon` | Lucide 风格的名称，例如 `gift`、`sparkles`、`traffic-cone`、`star` | 未知名称显示为拼图块 |
| `version` | `x.y.z` | 新版本由服务器设置 |
| `description` | 字符串，5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | 权限范围键的列表（最多 20 个） | 仅列出代码用到的；审核会标出未使用的 |
| `entries.page` | `{ title, icon? }` | 菜单中 *应用市场* 下方的页面 |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]`（最多 3 个） | `height` 为 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]`（最多 3 个） | 仪表板 |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]`（最多 5 个） | 工作流步骤 *插件操作*；字段是可使用合并字段的模板 |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]`（最多 3 个） | `at` 为子账户的当地时间 |
| `server` | `{ mode: "script"\|"declarative" }` | 有操作和作业时必填 |
| `externalHosts` | 主机名列表（最多 5 个） | 仅在管理员允许后生效；默认：无 |
| `author` | 字符串 | 可选 |

至少需要一个入口。未知的键会被拒绝。`id` 由 `a-z0-9_` 组成，并以字母开头。

**权限范围**（`services/werkstatt/manifest.ts`；授权同意界面会显示名称、提示和风险）：

| 权限范围 | 允许 | 风险 |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | 读取联系人、备注、任务 / 创建、更新、设置标签 | 中 / 高 |
| `notes:write` | 为联系人添加备注 | 中 |
| `tasks:read` / `tasks:write` | 您的任务 / 创建、更新、完成 | 低 / 中 |
| `conversations:read` | 与联系人的消息 | 高 |
| `opportunities:read` / `opportunities:write` | 商机和销售管道 / 移动、更改状态和金额 | 低 / 高 |
| `calendars:read` | 预约 | 低 |
| `companies:read` / `companies:write` | 公司 | 低 / 中 |
| `tickets:read`, `invoices:read` | 工单、发票和报价单 | 中 |
| `objects:read` / `objects:write` | 自定义对象的记录 | 低 / 中 |
| `reports:read` | 运行报告查询 | 中 |
| `ai:run` | 使用子账户的 AI 服务商生成文本（消耗 token，每小时 30 次） | 中 |

每个操作还需要用户自己拥有相应的权限模块。`storage.*`（插件存储）始终允许。

**界面 API**（在 `ui_html` 中使用，即带内联 `<style>`/`<script>` 的 body 片段；不含 `<html>`、`<head>`、`<iframe>` 等）：

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

操作的形式为 `gohigh.<area>.<name>(args)`，返回 promise：`contacts.list/get/create/update/tag`、`notes.add`、`tasks.list/create/update`、`conversations.list/messages`、`opportunities.list/update`、`pipelines.list`、`appointments.list`、`companies.list/create`、`tickets.list`、`invoices.list`、`objects.types/list/create`、`reports.run`、`ai.complete`、`storage.get/set/remove/list`。确切的参数和结果见 [`generate.ts`](../server/services/werkstatt/generate.ts)（`AUTHORING_GUIDE`）中编写指南的 *Funktionen* 部分，以及 [`ops.ts`](../server/services/werkstatt/ops.ts)。框架自带现成的 CSS 变量（`--bg --panel --text --muted --line --brand …`，浅色/深色）和类（`gh-card`、`gh-row`、`gh-btn`、`gh-table`、`gh-badge` 等）。不可用的有：`fetch`、`XMLHttpRequest`、存储、Cookie、`eval`、`window.open`、`parent`、`postMessage`。

**服务端脚本**（`server_js`，`server.mode: "script"`）：纯 JavaScript，没有 `import`/`require`/`process`/计时器。

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

作业和操作以安装插件的用户身份运行（私有安装：该用户本人；子账户或全代理商安装：开放该插件的管理员），每次运行最多 200 次调用和 10 秒。

**声明式步骤**（`steps`，`server.mode: "declarative"`）：

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

步骤：`{op, args?, as?}`、`{foreach, as, do, limit?}`、`{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`、`{set, value}`、`{result}`。最多 50 个步骤、3 层嵌套、200 次迭代。模板：`{{input.field}}`、`{{contact.id}}`、`{{today}}`、`{{today_md}}`、`{{name.path|fallback}}`。

可作为起点的**示例**（也可从 *工坊 → 我的插件 → 可试用的示例* 安装）：`geburtstags-erinnerungen`（创建任务的每日作业，外加一个页面）、`deal-ampel`（以红绿灯显示商机的仪表板小组件和页面）、`notizen-zusammenfassung`（联系人面板，AI 摘要）、`followup-aufgabe`（声明式工作流操作）。源代码：[`examples.ts`](../server/services/werkstatt/examples.ts)。

<a id="marktplatz"></a>
## 应用市场

- **安装。** 为子账户安装（需要团队权限“设置”），或仅为自己安装。授权同意界面会准确列出清单中的权限及其风险；只有当同意的内容与该列表完全一致时，服务器才接受安装。如果策略不允许插件的服务端逻辑或外部主机，则无法安装。
- **更新**会显示自已安装版本以来的变更日志；新权限需要重新同意，权限未变的则直接更新，无需询问。
- **卸载**会将插件从子账户中移除；还可以选择同时移除它存储的数据以及在该子账户中创建的记录。
- **评分与评价。** 任何拥有该插件的人（即使插件仍为私有，此时评分有助于管理员作决定）都可以给出 1–5 分并写下备注；应用市场会显示平均分、评价数和安装量。
- **截图**：作者/管理员最多可上传四张；管理员可以自动截取一张（需主动启用，参见[配置](#configuration)）。详情页还提供**使用示例数据的实时预览**，在同一沙箱中运行，不涉及真实数据。
- **审核发布。** 只有管理员可以发布，分两步：先进行 **AI 安全审核**（检查清单：权限范围最小化、无数据外泄、无外部资源、无危险 API、数据处理、写入操作有正当理由、AI 注入、与描述相符、健壮性），并与程序自身的检查结果合并（后者只会让结论更严格）；然后由管理员本人批准。`fail` 会阻止发布，`warn` 需要明确勾选“我已阅读提示”。一次审核只对应该确切版本。只有顶级模型才能审核（[模型门槛](#model-gate-mindest-modell)）；使用 **Pro** 时，中间还会加入由另一个顶级模型给出的**第二意见**（[安全网](#sicherheitsnetz)）。通过应用市场发布、安装和更新属于 Pro 功能（[许可证](#license-agpl-core-and-pro)）；浏览免费。
- 每个插件的**运行状况**：安装量、使用量、错误（24 小时 / 7 天）、需求的票数、评分，以及紧急停止。
- 以 JSON 包形式**导出/导入**（见上文）。

<a id="stage-3-core-features-and-feature-flags"></a>
## 级别 3：核心功能与功能开关

对于热门插件，管理员可以选择 *建议作为核心功能*：AI 会根据需求、插件代码和使用数据编写规格说明；**github-codex** 模块会在配置的仓库中创建带有 `@codex` 或 `@claude` 指令的 Issue（GitHub 令牌使用 *设置 → AI 工具 → 面向 Codex 的 GitHub* 中加密保存的令牌；仓库和智能体取自策略，或在对话框中输入）。如果没有令牌或仓库，对话框会加以说明，规格说明会保留，之后可以在 *工坊 → 核心功能* 中创建 Issue。建议会被持续跟踪：Issue → Pull Request → 已合并。核心版本交付后（手动录入，或当应用达到已合并建议的目标版本时自动处理），插件会标记为**已包含在核心中**，其安装会**迁移**（关闭，保留数据）或**退役**（移除）；所有安装过它的人都会收到通知。

**功能开关**让核心功能分阶段推出：`Aus → Privat (chosen users) → Sub-Accounts (chosen) → Prozent (a stable share of sub-accounts) → Alle`，即 关 → 私有（选定用户）→ 子账户（选定）→ 百分比（稳定比例的子账户）→ 全部，每个阶段都包含之前的阶段。百分比阶段属于高级推出，是 **Pro** 功能（其他阶段免费）。

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

网页应用可以通过 `GET /api/flags/me` 查询已登录用户所启用的开关。管理界面：*工坊 → 功能*。

<a id="mcp-tools-and-the-agent"></a>
## MCP 工具与智能体

| 工具 | 作用 |
| --- | --- |
| `ghl_list_plugins` | 子账户（和应用市场）中可见的插件，含状态和运行状况 |
| `ghl_install_plugin` | 安装应用市场中的插件。第一次调用只显示权限；带上 `accept_permissions: true`（在用户看过权限之后）才会安装（Pro） |
| `ghl_build_from_wish` | 根据需求或文本启动构建，策略、模型门槛、审批和预算与应用中相同；**仅规划**（聊天以卡片显示计划）；带上 `build_id`、`confirm` 和 `accept_permissions` 则确认计划。`wait: false` 会立即返回 |
| `ghl_plugin_status` | 插件的版本、状态、运行状况、各版本的审核标识、构建记录；以及某次构建的实时状态和差异 |
| `ghl_change_plugin` | “发起变更”：通过对话生成新版本，返回差异摘要 |
| `ghl_discard_plugin` | 删除用户的某个插件（破坏性操作：始终询问） |
| `ghl_plugin_overview` | 管理员：等待审批的任务、插件及其运行状况、审核和应用市场状态 |
| `ghl_plugin_admin` | 管理员：`approve_build`、`reject_build`、`review`、`second_opinion`、`publish`、`unpublish`、`rollback`、`disable`、`enable`、`scope`、`core_proposal` |

这些工具需要用户身份（代理商密钥或会话），因为安装和构建始终*以某个人的身份*进行。调用的智能体类别取决于风险：规划是普通写入操作（花费几美分）；确认构建、变更、放弃以及管理工具则属于 *sensitive*（即使在“自主”模式下也会显示确认卡片）。HyperLevel 智能体会在其提示词中得知这一点（`app.services.agentPromptExtras`），参见[在智能体聊天中](#in-the-agent-chat)。

<a id="configuration"></a>
## 配置

| 设置 | 位置 | 说明 |
| --- | --- | --- |
| 策略 | 工坊 → 策略 | 见上文 |
| AI 连接 | 设置 → AI 服务商 / 代理商 → AI 工具 | Anthropic、OpenAI 或任何兼容 OpenAI 的预设；“文本”的分配决定由谁为 `aiRun` 服务 |
| 开启 AI 助手 | 设置 → AI 助手 | 按子账户 |
| 思考深度 | 设置 → AI 服务商 → 思考深度 | 默认 `xhigh`；按能力设置；工坊绝不低于 `high` |
| 分配“工坊”、“工坊：第二意见” | 设置 → AI 服务商 → 哪个模型用于什么？ | 由哪个模型构建 / 给出第二意见 |
| 最低模型要求、已签名插件、第二意见 | 工坊 → 策略 | 参见[模型门槛](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | 环境变量 | JSON `[{"id","label","public_key"}]`：更多发布者，其签名的插件包视为“已签名” |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | 环境变量 | PKCS#8 PEM（允许 `\n`）+ ID：此安装用它为导出内容签名，并信任它 |
| `PGHL_PLUGIN_NETNS=off` | 环境变量 | 不为子进程使用 `unshare -rn` |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | 环境变量 | 使用服务器上的无头 Chromium 自动截取应用市场截图（默认关闭：它会在浏览器中运行插件代码） |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | 环境变量 | 在没有用户命名空间的容器中需要；会移除 Chromium 自身的沙箱，仅限在一次性容器中使用 |

文档和 README 的截图通过 `npm run build && node --import tsx scripts/werkstatt-screenshots.ts` 生成（脚本化 AI，无需密钥）。

<a id="live-smoke-test"></a>
## 实机冒烟测试

`scripts/werkstatt-smoke.mjs` 会检查正在运行的实例，**不构建任何内容，也不产生任何费用**：它会列出策略（谁可以构建、审批、预算）、AI 连接和分配，为一个示例需求执行*试运行*（策略、AI 就绪情况、预算、费用预估、提示词大小；不调用模型，不存储任何内容），并检查用于核心功能建议的 GitHub 设置。

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

只读的代理商密钥就足够了。退出代码 0 表示所需的一切均已就绪，1 表示有问题阻碍构建（标有 `FAIL` 的行）。`--live-plan`（需主动启用，花费几美分）会真正向 AI 请求一份计划，之后取消该任务；`--json` 以机器可读的形式输出结果。

<a id="so-testest-du-die-werkstatt"></a>
## 如何测试工坊

适用于所有第一次试用工坊的人：作为自己子账户的成员（例如 Mia），以及作为代理商的管理员。

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### 准备工作（管理员，仅需一次，约 5 分钟）

1. **连接 AI。** *代理商 → AI 工具*（或 *设置 → AI 服务商*）：创建一个连接，可以是 Anthropic、OpenAI 或 **OpenRouter** 等兼容 OpenAI 的服务（填写密钥，选择模型），然后在 *哪个模型用于什么？* 中为**文本**选择该连接。提示：请选用强大的模型，迷你应用是很长的 JSON 回答。
   **重要：** 只有**顶级模型**才能编写和检查迷你应用（GPT-6 Sol、Astra、Claude Opus 5.5 或 Fable 5.5；通过 OpenRouter 时例如 `anthropic/claude-opus-5.5`）。请在同一处分配中为**工坊**选择该模型；否则工坊虽然可以规划“设置”类任务，但会拒绝迷你应用，并给出明确的消息和指向此处的链接。*工坊 → 策略 → 最低模型要求* 可查看和更改该规则。
   *可选：* 为**工坊：第二意见**选择**另一个**顶级模型（Pro），这样发布前会由第二个模型独立于第一个模型进行审核。
2. **开启 AI 助手**，在每个要进行构建的子账户中都要开启（*设置 → AI 助手*，打开开关）。您作为管理员进行安全审核的子账户也需要开启。
3. **开放工坊。** *工坊 → 策略*：“谁可以发起构建？”保持为 *仅管理员*；在**额外允许的人员**下勾选测试者（例如 Mia）或其子账户。保持**管理员审批**开启，检查**预算**（默认每个子账户每月 5 $）。保存。
4. *可选，用于第 9 步：* 在 *设置 → AI 工具 → 面向 Codex 的 GitHub* 中填写 GitHub 令牌，并在策略的 *核心功能* 中指定仓库（`besitzer/name`）。
5. **查看思考深度：** *设置 → AI 服务商 → 思考深度*。默认为“最高（xhigh）”；工坊的请求绝不会低于“高”。电话智能体和快速文本可以设得低一些（节省费用和时间）。
6. **检查：** `node scripts/werkstatt-smoke.mjs`（参见[实机冒烟测试](#live-smoke-test)）会报告一切是否就绪，不产生费用，并显示模型、思考深度、最低模型要求和 Pro 状态。

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### 分步流程（作为成员）

1. **提交需求。** 点击右上角的 *反馈 → 提交建议*，例如“我想一眼看出哪些商机很久没有处理了：绿、黄、红。”
2. **开始构建。** 在“谢谢！”窗口中（或之后在建议页面上）点击**开始构建**，然后点击 *生成计划*。您可以实时看到 AI 正在做什么（“AI 正在分析需求…”）。这通常需要半分钟；您可以关闭窗口，之后任务会出现在 *工坊 → 任务* 中。
3. **检查计划。** 计划会显示级别（*设置* 或 *迷你应用*）、**将要构建的内容**、**所需权限**（读取/更改、风险）以及**预计 AI 费用**。勾选确认，然后点击 *提交审批*（无需审批时为 *立即构建*）。下方会注明**使用哪个模型和哪种思考深度**进行构建。如果模型太弱，那里会显示消息“工坊需要顶级模型…”以及按钮 *前往 AI 服务商*；更正之后，点击 *重新生成计划* 即可再次生成计划。
4. **审批（管理员）。** 管理员会收到应用内提示（菜单 *工坊*，横条“您的新内容”）、带有**批准 / 拒绝**的推送消息，以及包含相同链接的邮件。链接会打开任务及其计划和费用；只有在对话框中才会作出决定。在此之前，成员会看到“**等待审批**”，并会收到关于决定的通知。
5. **构建。** 批准后构建开始运行；进度实时显示在日志中（“AI 正在编写插件”、“正在进行安全检查和自检”，“设置”类任务则为“第 2 步，共 3 步…”）。如果 AI 的回答不可用，它最多可以再尝试 *修正轮次* 所设的次数；之后任务中会显示易读的错误消息，日志会保留。
6. **私有插件。** 完成的插件**仅对该成员**启用（出现在菜单项 *应用市场* 下，或作为面板/小组件出现）。其他人即使在同一子账户中也看不到它。在 *工坊 → 我的插件* 中可以查看权限、运行状况和版本。
7. **试用与评价。** 试用插件，然后在插件页面点击 *试用与评价*（1–5 星 + 备注）。如果有不满意的地方：点击**发起变更**（会显示预计费用）→ 经审批后（如需要）生成新版本；旧版本会保留，可在 *版本* 中重新启用。每个版本都带有**审核标识**（静态 ✓、测试 ✓、审核、第二意见、签名、模型 · 思考深度）以及变更内容摘要。点击**回滚**（位于 *运行状况*），一键即可让上一版本重新成为当前版本。
8. **发布（管理员）。** 在插件上点击 *发布到应用市场*：先进行 **AI 安全审核**（带结果的检查清单）；如果有 Pro 和第二个模型，接着是**第二意见**，两份结论并排显示，如有不一致，会标出存在分歧的项目；最后由您自己确认。之后，它会出现在 *应用市场* 中，对所有子账户可见。
9. **在另一个子账户中安装。** 另一个子账户的团队成员打开 *应用市场*，查看**使用示例数据的实时预览**，阅读权限，然后安装。
10. **核心功能（管理员）。** 在插件上点击 *建议作为核心功能*：AI 会编写规格说明并创建 GitHub Issue（`@codex` 或 `@claude`）。如果缺少 GitHub 令牌，对话框会准确说明该怎么做，规格说明仍会保存。当前状态（Issue → PR → 已合并）显示在 *工坊 → 核心功能* 中。这一切都不会自动交付：在此之前还有 CI、人工审查和功能开关。
11. **紧急停止与回滚（管理员，可选）。** 在 *策略 → 紧急停止* 中，您可以设置较低的阈值（例如响应时间 300 毫秒），然后多次调用该插件：它会自动关停，管理员和作者会收到应用内提示、推送和邮件，其中带有**回滚**；点击一下，上一版本就会重新运行。

<a id="im-agent-chat-testen"></a>
### 在智能体聊天中测试

1. *设置 → AI 服务商*：为智能体准备一个连接（分配项 **AI 智能体**）。智能体需要支持工具调用的模型；工坊本身使用“工坊”分配项。
2. 在聊天中（Ctrl/⌘ + J）说出一个需求：“我想要一个红绿灯，显示哪些商机搁置了很久。”智能体会进行规划，并**以卡片形式显示计划**。由*您*点击 *立即构建*，智能体绝不会自行确认。
3. 卡片会**实时**显示各个步骤，随后在沙箱中显示**预览**，并提供 *打开*、*发起变更*、*上一版本* 和 *放弃*。
4. “把卡片的边框加粗一些”：智能体会简短确认，构建**版本 2** 并总结变更；卡片会显示差异。
5. 作为管理员：“有待审批的内容吗？”，智能体会显示等待中的任务；“批准这个任务”、“审核这个插件”、“发布它”、“回滚它”，每项操作都会事先询问。

<a id="wenn-etwas-nicht-klappt"></a>
### 遇到问题时

| 消息 | 含义 / 解决方法 |
| --- | --- |
| “在工坊中仅管理员可以构建…” | 测试者尚未开通：策略 → *额外允许的人员* |
| “AI 助手已关闭。” | 设置 → 开启 AI 助手（在测试者的子账户中） |
| “未设置 … API 密钥” | 连接缺失或已关闭：检查 AI 服务商，为 *文本* 设置分配 |
| “工坊的月度预算已用完” | 策略 → 提高预算（可按子账户设置） |
| “AI 尝试 … 次后仍未给出可用的计划/插件” | 该模型无法给出结构化（JSON）回答：请选择更强的模型、更详细地描述需求，或增加修正轮次 |
| “插件未通过自动检查” | 各项检查（禁止的访问、自测）都列在日志中；重试或 *发起变更* 通常有帮助 |
| “此服务器不支持脚本沙盒” | 只能运行声明式插件（参见[为什么有两种服务端逻辑](#why-two-kinds-of-server-logic)） |
| “尚未保存 GitHub 令牌” | 设置 → AI 工具 → 面向 Codex 的 GitHub；仓库在策略中设置 |
| “工坊需要顶级模型（例如 GPT-6 Sol、Astra、Claude Opus 5.5 或 Fable 5.5）…” | 设置 → AI 服务商 → 为**工坊**选择顶级模型；或在 *策略 → 最低模型要求* 中添加自定义模式。“设置”类任务（级别 1）没有顶级模型也可以进行 |
| “…不接受思考深度‘xhigh’” | 服务商的模型拒绝该参数：请选择其他模型，或降低思考深度（仅适用于日常调用，工坊绝不会低于“高”） |
| “… 是专业版功能” | 发布到应用市场、已签名插件、第二意见和按百分比推出需要 Pro 许可证；构建和使用则不需要 |
| “未验证：此软件包未签名…” | 没有有效签名的插件包：只有在明确勾选后才能安装，请核实其来源 |
| “二次评审必须使用与…不同的模型…” | 请在 *工坊：第二意见* 中选择另一个顶级模型，不能与构建和首次审核所用的模型相同 |

测试过程中产生的一切都可以撤销：“设置”类任务可在任务中点击 *全部撤销*，插件可通过 *卸载*（可选择同时清理）或 *删除* 处理。
