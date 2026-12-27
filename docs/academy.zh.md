[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · [Français](academy.fr.md) · [Português](academy.pt.md) · [Italiano](academy.it.md) · [Türkçe](academy.tr.md) · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · **简体中文**

<a id="academy--guided-tours"></a>
# 学院：导览教程

**学院**（菜单项 *学院*，位于最下方、*设置* 上方）教每个人如何用本应用经营公司，并且直接在真实界面中进行：导览会高亮显示相应的字段或按钮，用一两句话说明，告诉您该点击或输入什么，等您完成操作（或点击“下一步”）后再继续，必要时会跨越多个页面。

![运行中导览的学院：第一步指向包含 14 章的完整指南](assets/academy.png)

<a id="what-is-included"></a>
## 包含的内容

- **完整指南“接管公司”**：共 14 章，面向接班人，总计约五小时，每章自成一体，可随时继续：访问与安全 → 代理商概览 → 日常流程（含工单和您自己的仪表板）→ 客户与项目（含公司、自定义对象和属性）→ 营销（含线索评分和营销仪表板）→ 网站与漏斗 → 课程与社区 → 收入 → 评价 → 客户服务与支持 → AI → 设置与集成（含集成目录、Zapier/Make/n8n、HubSpot 导入和 Android 应用）→ 运维 → 最终检查清单。
- **课程“用 HyperLevel 管理您的公司”**：共十课，面向用本应用经营自己公司的创业者（公司设置、销售、营销、客户服务、财务、项目与工时、AI 与自动化、指标与每周流程、隐私与合规、扩张），每课都有一个在真实界面中完成的 10 分钟任务；在学院中有独立的分组和徽章。打印版：[kurs-firma-fuehren.md](kurs-firma-fuehren.md)（由 `web/src/tour/content/company.ts` 通过 `web/src/tour/company-course.ts` 生成），配套的运营手册：[company-playbook.md](company-playbook.md)。
- **模块导览**：110 多个导览，每个模块一个，每个 5 至 15 步，分为十组：入门、客户与日常业务、营销、网站与课程与社区、收入、评价、客户服务与支持、AI、设置与渠道、代理商与运维。包含步数和时长的完整列表见[手册附录](handbook.md#appendix-all-module-tours)以及学院本身。
- **右上角的“?”**：在每个页面上都有，显示恰好适合当前页面的导览、“继续”和完整指南。
- **进度与徽章**：按人保存在服务器上，包括已开始的导览、已完成的导览（✓）和最后一步。刷新页面后，您会直接回到正在进行的导览。
- **练习公司**（仅限代理商）：一个独立的子账户“练习公司（学院）”，内含虚构的联系人（及其公司）、商机、任务、一个预约、一个表单、一个网站、产品、一张发票、一个营销活动、一个工作流、两个工单、一篇帮助文章、含两条记录的自定义对象“项目”、关联标签以及一个线索评分模型（所有邮箱均为 `…@example.com`）。其中的邮件和短信设为“仅保存”，不会发送任何内容。带练习的导览在开始时会提示切换到该账户。创建和删除都在学院中进行；只要您身处其中，顶部就会显示黄色提示，告诉您这里的一切都只是练习。
- **交接状态**（仅限代理商）：已设置的和缺失的内容（邮件/短信发送、发票信息、渠道、电话、浏览器电话、AI 助手、AI 电话智能体、Stripe、Google、网站聊天、社交媒体计划、客户服务（分配、支持邮箱、帮助中心以及无负责人的待处理工单）、HubSpot 迁移、白标、域名、OAuth、邮箱、Supabase、Todoist、SaaS、备份、代理商密钥、已配对手机的 Android 应用）、**谁有访问权限**（含 2FA 状态）以及**待办事项**（未启用 2FA 的管理员、缺失的必填设置、无法访问的网站、已逾期的任务）。它读取现有的状态接口，绝不显示密码、令牌和密钥。
- **手册**：整个完整指南的文档版（*学院 → 手册*），可打印或“另存为 PDF”。同一版本也以 Markdown 形式提供：[handbook.md](handbook.md)（德语：[handbook.de.md](handbook.de.md)）；在应用中，它会跟随界面语言。
- **应用内指南**：每个导览结束时，“了解更多”会直接在应用中跳转到 `docs/` 中对应的指南（仅限已登录用户；客户登录只能看到不含服务器细节的指南）。

<a id="getting-started"></a>
## 开始使用

学院会在您需要的地方出现：

- **欢迎卡片“10 分钟即可上手，打开学院”**：显示在主页（仪表板和代理商概览）上，直到完成第一个导览（“熟悉导航”）；在演示中始终显示（所有访客共用一个登录）。点击 ✕ 会在此浏览器中隐藏它。新登录的用户也会在简易模式的“您想做什么？”对话框顶部看到它，点击“打开学院”会沿用所选目标并打开导览。
- **“学习” / “开始导览”**：位于主要模块的空白视图（联系人、对话、日历、表单、网站与漏斗、工作流、营销活动）、仪表板、代理商和设置的页面标题栏，以及演示横幅（“开始导览”）。该链接会启动适合当前页面的导览；如果没有，则打开学院。
- **帮助菜单“?”**：在完成第一个导览之前，它会显示“学习：10 分钟上手”。
- **菜单**：在简易模式下，*学院* 是固定菜单项之一（与仪表板、对话、联系人、日历、任务并列）。

技术细节：`web/src/tour/learn.tsx`（体积小，仅在点击时才加载导览引擎；`Empty` 为此提供属性 `learn`）和 `web/src/tour/welcome.tsx`。

<a id="using-the-academy"></a>
## 使用学院

- **下一步 / 返回** 用于翻页浏览导览，**跳过** 在完整指南中会跳到下一章（否则结束导览），**✕** 或 **Esc** 会暂停，您的进度会保留。如果有对话框打开，Esc 会先关闭对话框。
- 带 👉 的步骤会等您操作：点击、输入、切换页面或出现成功消息（“已保存”）。“下一步”始终可用。
- **帮我完成** 会在部分步骤中填入示例（例如名称），仅限无害的输入，绝不用于发送或删除。
- 在手机上，说明会显示为底部的一栏；需要时，菜单会为导览自动打开。
- 客户登录只能看到其有权使用的模块的导览和步骤；代理商导览和步骤仅限管理员。

<a id="for-developers"></a>
## 面向开发者

- 导览是 `web/src/tour/content/*.ts` 中的纯数据（类型定义在 `web/src/tour/types.ts`），引擎位于 `web/src/tour/engine.tsx`，页面位于 `web/src/pages/Academy.tsx`，服务器端位于 `server/modules/academy.ts`。
- 步骤通过 `data-tour="key"` 指向某个元素（在 `Link`、`Field`、`Stat`、`Check` 和 `Empty` 上通过属性 `tour`）。以下目标会自动提供：`nav-<route>`（菜单）、`tab-<key>`（每个标签页）、`page-head` / `page-title` / `page-actions`（页面标题栏）、`modal` / `modal-foot`、`search`、`jump`、`help`、`project-switcher`、`account`。只添加属性，绝不改动布局。
- 步骤类型：`info`、`click`（点击该元素后继续）、`navigate`（`to`：路由；`to: 'forms/'` = 任意子页面）、`fill`（等待输入值；对于选择列表，则等待 `demo.fill` 中的选项）、`wait`（`toast`、`appear` 或 `route`）。`route` 在该步骤之前打开页面，`optional` 允许元素缺失（此时由 `missing` 说明），`admin`/`perm` 隐藏步骤，`demo` 即“帮我完成”。
- `tests/academy.test.ts` 会检查：每个目标在代码中都作为 `data-tour` 存在，路由和标签页都真实存在，指南链接指向已有的标题，并且 `docs/handbook.md` / `docs/handbook.de.md` 是最新的（每段文字在 `web/src/tour/handbook.en.ts` 中都有一行英文）。页面即 `web/src/main.tsx` 中所有的 `case '…':`（也包括没有菜单项的，例如 `properties`）。如果章节重新编号，它们的 ID 会改变；`server/modules/academy.ts` 中的迁移会带上已保存的进度（见 `002-journey-service-chapter`）。修改完整指南后，请重新生成手册：

  ```
  npm run docs:gen
  ```

### API

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| GET | `/api/academy` | 每个导览的进度、正在进行的导览、练习公司 |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}`：保存当前位置；`active` = 进行中（刷新后继续） |
| DELETE | `/api/academy/tours/:id` | 重置某个导览 |
| DELETE | `/api/academy/active` | 不再有正在进行的导览 |
| POST / DELETE | `/api/academy/sandbox` | 创建（含演示数据）/ 删除练习公司，仅限管理员 |
| GET | `/api/academy/docs`、`/api/academy/docs/:name` | 来自 `docs/` 的指南（管理员可看全部，客户登录可看部分） |
