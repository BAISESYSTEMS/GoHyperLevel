[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · **简体中文**

<a id="ai-assistant-conversation-ai"></a>
# AI 助手（Conversation AI）

每个子账户都可以拥有自己的 AI 助手，基于 **Claude**（Anthropic）或 **OpenAI**（GPT）（[AI 服务商](#ai-provider-anthropic-or-openai)）。它会在收件箱中撰写回复建议和摘要，如有需要还可以自行回复网站聊天，为收到的电子邮件生成回复草稿，并可用于工作流和 MCP。费用通过客户自己的 Anthropic 账号（自有 API 密钥）结算，并按月设置上限。

<a id="setup"></a>
## 设置

1. 在 [Anthropic Console](https://console.anthropic.com/settings/keys) 的 **API Keys** 下创建一个密钥（以 `sk-ant-` 开头）。请在 Anthropic 账号中充值或添加付款方式。
2. **设置 → AI 助手 → 设置：** 粘贴密钥，点击 **测试连接**（通过 Models API 检查密钥，不消耗 token），勾选 **开启 AI 助手**，然后保存。
3. 选择模型：**Claude Sonnet 5.5**（默认，快速且便宜）、**Claude Opus 5.5**（最强，较贵）或 **Claude Haiku 4.5**（最便宜）。
4. 填写 **语气与人设** 和 **公司概况**。
5. **知识：** 维护问答和自由文本。此外，还可以一并发送 **项目档案**（简介、描述、目标、网站，不含备注、服务器和代码仓库）以及此子账户在漏斗与网站中的 **FAQ 区块**。
6. **用量与限额：** 以美元计的月度限额（默认 20 美元），也可另设 token 限额。

密钥以加密方式存储（使用服务器密钥的 AES-256-GCM），绝不会回传到浏览器，只显示最后四位字符。此外，代理商也可以在环境变量中为所有子账户统一设置一个密钥：`PGHL_ANTHROPIC_API_KEY`（子账户没有自己的密钥时生效；月度限额仍按子账户计算）。


<a id="ai-provider-anthropic-or-openai"></a>
## AI 服务商：Anthropic 或 OpenAI

助手运行在 **Claude**（Anthropic，默认）或 **OpenAI**（GPT，通过 Responses API）上，按子账户选择，并可设置代理商默认值。

- **设置 → AI 助手 → 设置 → AI 服务商：**“与代理商相同”（沿用代理商默认值）、“Anthropic (Claude)”或“OpenAI (GPT)”。选择 OpenAI 时，请填写 OpenAI API 密钥（来自 [platform.openai.com → API keys](https://platform.openai.com/api-keys)，以 `sk-` 开头），选择模型，然后点击 **测试 OpenAI**（通过 Models API 检查密钥，不消耗 token）。选择 OpenAI 时，Anthropic 密钥和模型字段会退到次要位置。
- **模型：** GPT-5 mini（默认，快速且便宜）、GPT-5.1（最强）、GPT-5 nano（最便宜）、GPT-4.1 mini（不进行思考，非常快，适合聊天和电话），也可以手动输入任意其他模型 ID（包括微调模型，例如 `ft:gpt-4.1-mini:org::id`）。推理模型按其能力对应的 **推理强度** 运行（默认 `xhigh`，并降至模型可接受的级别；*设置 → AI 服务商 → 推理强度*，参见 [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)）。若要节省成本和时间，可调低短文本和电话智能体的强度。
- **代理商默认值（代理商 → AI 工具 → AI 服务商）：** 代理商的服务商、模型，以及可选的 OpenAI 密钥，所有没有自行选择或自有密钥的子账户都会使用。OpenAI 密钥的优先顺序：子账户的密钥 → 代理商的密钥 → 服务器环境中的 `PGHL_OPENAI_API_KEY`。
- **所有功能都使用所选服务商：** 回复建议、摘要、聊天机器人、电子邮件草稿、工作流操作“生成 AI 文本”、电话智能体、视频再利用以及应用内听写（`app.services.aiRun` 不关心具体服务商）。JSON 回答（摘要、聊天机器人、电话智能体、再利用、听写）在 OpenAI 上使用 **Structured Outputs**（`text.format: json_schema`，在 schema 允许时启用 strict），因此两种服务商的解析方式一致。
- **限额和日志仍按子账户计算：** 月度限额、SaaS 套餐的限额以及 **用量与限额** 下的日志也会统计 OpenAI 调用，并按 OpenAI 的公开价格计费（缓存的输入更便宜；未知模型会谨慎地按昂贵模型计价）。请求以 `store: false` 发出。
- 密钥与 Anthropic 密钥一样加密存储（AES-256-GCM），绝不会回传到浏览器（只显示最后四位字符）。

<a id="in-the-inbox-conversations"></a>
## 在收件箱中（对话）

- **建议回复**（位于渠道标签旁，联系人页面上也有）：为所选渠道撰写草稿并填入文本框（电子邮件含称呼和结尾署名，短信简短，聊天随和）。还可以给 AI 附上提示，例如“提议周二预约”。在您点击 **发送** 之前，不会发送任何内容。
- **AI 助手侧边栏：** **总结**（2 到 4 句话加下一步，会保存下来）、此对话中聊天机器人的状态（已启用 / 已转交团队并附原因 / 已暂停），以及 **暂停机器人** 或 **让机器人重新接管**，还有机器人所创建的商机和任务的链接。
- 机器人发出的消息和 AI 草稿以紫色标记（“AI 助手”/“AI 草稿”）。

一并发送的内容：联系人数据（姓名、电子邮件、电话、公司、城市、标签、自定义字段）、进行中的商机、对话的最近 20 条消息、知识库，以及带营业时间状态的当前时间。

<a id="live-chat-bot"></a>
## 在线聊天机器人

**设置 → AI 助手 → 在线聊天机器人**（在线聊天本身必须已在设置 → 在线聊天中启用）：

| 模式 | 行为 |
| --- | --- |
| 关 | 机器人从不回复，只为团队提供建议 |
| 营业时间外 | 仅在所填营业时间之外回复（按子账户的时区）；“从”和“到”填同一时间表示全天 |
| 始终 | 回复每一条聊天消息 |

机器人的回复在聊天中以 🤖 开头；如果有人询问，机器人会如实说明自己是 AI。它只使用已存储的知识，不会编造价格或承诺。

**机器人对访客了解什么：** 只有这次聊天（从访客会话开始算起）和姓名。它不会获得该联系人的电子邮件、短信和其他消息，也看不到已存储的电话号码、地址或商机；有人在聊天中输入一个已知的电子邮件地址，并不能证明他就是本人（[安全审查，O-2](security-review-2026-10.md#follow-up-fixes-after-0041)）。收件箱中给团队的建议仍然可以看到完整的历史记录。

**转交团队：** 机器人会撰写转交说明，之后在此对话中不再发言，向公司电子邮件（设置 → 公司）发送一封邮件，并触发工作流触发器 **“AI 助手转交团队”**，情形如下：

- 访客要求真人服务（“请员工接听”“请回电”“我要和真人说话”等），
- 出现关键词（默认：Beschwerde、Reklamation、Anwalt、Kündigung、Datenschutz，即投诉、索赔、律师、解约、数据保护；可自由修改），
- AI 自己想要转交，或对答案没有把握（最低置信度，默认 60%），
- 每个对话的机器人回复数达到上限（默认 8 条），
- 无法连接 AI、返回的答案无法使用，或已达到月度限额。

如果团队成员自己在对话中发言，机器人会回避两小时。每个子账户每小时最多 120 条机器人回复。

**线索：** 如果缺少姓名或电子邮件，机器人会询问（如已启用）并补全联系人，只补全空字段，并且不会使用其他联系人已有的电子邮件地址。出现购买意向时，如您愿意，它会在每个对话中创建一次 **商机**（所选销售管道/阶段）和一项任务“Chat-Lead nachfassen”（跟进聊天线索），并通知团队。

<a id="booking-appointments"></a>
### 预约

**AI 助手 → 在线聊天机器人 → 预约：** 如果启用了“网站聊天机器人可以预约”，机器人会获得已开放日历在未来两周内的空闲时间（规则与预约页面和 AI 电话智能体相同），可以查询某一天，并在访客确认时间且提供名字和姓氏以及电子邮件（或电话）后立即预约。回复中包含确认信息，以及 **改期** 和 **取消** 的链接；确认邮件和日历的提醒与其他预约一样发出。机器人从不预约付费日历或带有必填问题的日历，且每个联系人每天最多预约两次（可调至最多 10 次）。AI 可以预约哪些日历，同样适用于安全级别为“预约”的 AI 智能体和 MCP，详情参见 [booking.md](booking.md#ai-books-appointments)。

从技术上讲，回复的 JSON 对象此时带有一个字段 `booking`（`action`：`none`、`check_slots` 或 `book`，另有 `calendar_id`、`date`、`time`）；查询之后，服务器会带着结果再次询问模型（每条消息最多调用三次），并自行把已预约的时间附加到回复中。

从技术上讲，模型对每条聊天消息都返回一个固定的 JSON 对象（`reply`、`confidence`、`handoff`、`handoff_reason`、`lead {first_name, last_name, email, phone}`、`buying_intent`、`intent_summary`）。API 会强制执行该 schema（Structured Outputs），服务器也会严格检查：字段未知或缺失、类型错误、电子邮件/电话号码无效，则不回复而是转交。

<a id="e-mail-drafts"></a>
## 电子邮件草稿

启用 **“为收到的电子邮件创建回复草稿”** 后，每封通过 webhook 到达的电子邮件都会在对话中生成一份草稿（每小时最多 30 份）。电子邮件 **绝不会自动发送**，请检查草稿，然后点击 **发送** 或 **放弃**。通过 IMAP 同步或导入获取的邮件不会触发草稿。

<a id="workflow-action-generate-ai-text"></a>
## 工作流操作“生成 AI 文本”

一项带占位符的任务（`{{contact.first_name}}`、`{{contact.custom.<field>}}` 等）；联系人数据和最近 10 条消息会自动一并发送。结果按您的选择放入：

- 某个字段（自定义字段或公司/城市/国家/网站/来源），之后可以在电子邮件等处通过 `{{contact.custom.<field>}}` 使用，
- 对话中的电子邮件草稿（不发送），
- 备注。

错误（例如已达限额）会出现在工作流运行的日志中。

<a id="ai-phone-agent"></a>
## AI 电话智能体

这位助手也可以接听电话：**设置 → 电话 → AI 电话智能体**（需要 Twilio）。它使用此处的知识、模型和月度限额，可以预约、记录留言和转接电话；每一轮对话和摘要都会在 **用量与限额** 下显示为“AI 电话智能体”。如果已达限额或助手已关闭，智能体不会接听，而是由常规电话功能（转接/语音信箱）接管。设置与流程：[self-hosting.md](self-hosting.md#ai-phone-agent)。

<a id="prompt-optimizer"></a>
## 提示词优化器

*AI 智能体 → 提示词测试*（在 *设置* 模块中）：为 **AI 智能体**、**AI 电话智能体**（人设加指令）或 **自定义提示词** 的指令创建测试用例，每个用例包含一条典型的客户消息，以及一个好答案应当做到什么（“说明首次咨询免费”“不编造营业时间”）。

- **立即测试：** 模型用当前指令回答每个用例，第二次严格的调用对答案打分（通过与否、0 到 10 分、理由）。结果会保存下来，因此每次修改后都可以再次运行同一测试。每个用例消耗两次 AI 调用（日志中的用途为 `prompt_lab`，计入同一月度限额）；每个测试最多 10 个用例。
- **建议改进：** AI 根据未通过的用例提出修订后的指令，并列出改动清单（编造的事实会替换为占位符，例如 `[PREIS]`）。在您查看建议并点击 **应用** 之前，不会有任何改动，应用时会经过智能体或电话智能体的路径（日志、撤销）。
- API：`GET|POST /api/prompt-lab`、`PATCH|DELETE /api/prompt-lab/:id`、`POST /api/prompt-lab/:id/run`（可选 `{prompt}` = 不保存而直接测试草稿）、`POST …/improve`、`POST …/apply` `{instructions}`。MCP：`ghl_prompt_tests`、`ghl_prompt_test_run`。模块 `server/modules/prompt-lab.ts`。
- 只包含您在 *AI 智能体* 下也能看到的 AI 智能体：其他人看不到同事的私人智能体（及其测试），管理员也不例外；子账户 API 密钥只能看到共享的智能体。

## MCP

工具 `ghl_ai_suggest_reply`（`conversation_id` 或 `contact_id`，可选 `channel`、`instruction`，使用代理商密钥时需 `location_id`）：返回 `{text, subject, channel}`，不发送任何内容，并计入月度限额。

<a id="costs-log-and-security"></a>
## 费用、日志与安全

- **每次调用都会记录日志**（用途、模型、输入/输出/缓存 token、费用、时长、错误），**用量与限额** 显示月度合计、按用途的明细以及最近的调用。费用按 Anthropic 的公开价格估算，以 Anthropic 的账单为准。
- **月度限额：** 一旦达到，助手会拒绝后续调用（收件箱和工作流日志中会有提示；聊天机器人会转交团队）。
- **提示词缓存：** 固定规则和知识位于系统提示词的最前面并被缓存；重复请求只需支付其中很小的一部分（显示为“其中来自缓存”）。
- **机密信息：** 发送前，所有文本中的 API 密钥、token、密码（“Passwort: …”）、银行卡号和 IBAN 都会被移除；名称类似 `passwort`、`token`、`iban`、`zugang` 的自定义字段则完全不会发送。
- 来自 Anthropic 的 **错误**（密钥无效、速率限制、过载、请求被拒绝）会以德语消息显示；过载时会重试一次。
- 对于 Sonnet 5.5 和 Opus 5.5，已启用 Anthropic 针对安全拒绝的服务器端回退（`fallbacks: "default"`，beta `server-side-fallback-2026-07-01`）；如果账号不认识该 beta，则不带它重试。

## API

| 方法 | 路径 | 模块 | 用途 |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | 全部 | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | 设置 | 读取/保存设置（`api_key` 用于设置，`api_key: null` 用于移除） |
| POST | `/api/ai/test` | 设置 | 检查密钥（`{api_key?, model?}`） |
| GET/PUT | `/api/ai/provider` | 设置 | AI 服务商 `{provider: "" \| anthropic \| openai, openai_model, openai_key}`（密钥绝不返回） |
| POST | `/api/ai/provider/test` | 设置 | 检查 OpenAI 密钥（`{openai_key?, model?}`） |
| GET/PUT | `/api/agency/ai-provider` | 管理 | 代理商默认服务商、模型和 OpenAI 密钥 |
| GET | `/api/ai/usage?limit=` | 设置 | 月度合计、按用途、最近的调用 |
| GET/PUT | `/api/ai-booking/settings` | 设置 | 预约：`{chat_bot, calendars, per_contact_day}`，以及带 `bookable` 的日历（[booking.md](booking.md#ai-books-appointments)） |
| POST | `/api/ai/suggest` | 对话 | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | 对话 | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | 对话 | 机器人状态和摘要；PATCH `{bot_status: active \| paused}` |
