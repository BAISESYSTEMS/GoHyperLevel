[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · **简体中文**

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# 邮箱同步：Gmail 与 Outlook / Microsoft 365

HyperLevel 可以通过 Google（Gmail API）和 Microsoft（Graph）的官方 API **原生**接入邮箱，无需 IMAP，也无需 SMTP 密码。（较早的 [IMAP 同步](self-hosting.md#connect-an-e-mail-mailbox-gmail)仍保留，供其他服务商使用。）

- **收件箱、已发送邮件和草稿**会成为对话和消息：系统按邮件地址匹配联系人，会话串、附件、标签/文件夹以及已读、星标和归档状态也一并同步。
- **双向同步：** 在 HyperLevel 中归档、加标签、标记已读/未读和加星标，Gmail/Outlook 中随之变化，反之亦然。草稿也一样：在任一处都可以创建、编辑、发送和删除。
- **通过您自己的邮箱从 HyperLevel 回复**，保持在同一会话串中（Gmail 使用 `threadId` + `In-Reply-To`/`References`，Graph 使用 `createReply`），支持签名、附件、草稿或**定时发送**。
- 尽可能使用**推送**（Gmail → Cloud Pub/Sub，Graph 变更通知），否则每 3 分钟轮询一次。
- **工作流邮件**可以选择通过已连接的邮箱发出（服务商为 *已连接的邮箱*）。
- **MCP 工具** `ghl_mailbox_list`、`ghl_mail_search`、`ghl_mail_draft`、`ghl_mail_send`，供 HyperLevel Agent、Claude 和 Codex 使用。

目录：[设置](#setup-for-the-agency-once) · [连接](#connecting-a-mailbox) · [同步如何运作](#how-the-sync-works) ·
[发送](#sending-and-drafts) · [推送](#push-notifications) · [政策与审核](#google-restricted-scopes-and-what-to-do-about-them) ·
[Microsoft 同意](#microsoft-permissions-and-admin-consent) · [安全](#security-and-privacy) · [API 与 MCP](#api-and-mcp) ·
[故障排查](#troubleshooting) · [开发者](#for-developers)

<a id="setup-for-the-agency-once"></a>
## 代理商设置（仅需一次）

邮箱连接复用代理商的 Google 和 Microsoft OAuth 应用（**代理商 → 集成 → 设置 → Google 与 Microsoft（OAuth）**，或 `PGHL_GOOGLE_CLIENT_ID/SECRET`、`PGHL_MS_CLIENT_ID/SECRET/TENANT`）。如果日历同步已经可用，**重定向 URI 就已注册好**，邮箱使用的是同一组。您需要补充的内容如下。

<a id="redirect-uris-to-register"></a>
### 需要注册的重定向 URI

| 位置 | URI |
| --- | --- |
| Google Cloud Console → Credentials → 您的 OAuth 客户端（类型 *Web application*）→ *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → 平台 *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

如果使用正式的代理商域名（白标），其地址会在同一张卡片中显示为第二个 URI，请两个都注册。流程会返回到您当前登录所用的地址。浏览器不会调用其他任何地址。

仅**推送**（可选，见下文）需要服务器之间的地址，它们*不是*重定向 URI：

| 用途 | URL |
| --- | --- |
| Gmail Pub/Sub 推送端点 | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail`（设置卡片会在末尾附上密钥一并显示） |
| Graph 变更通知 | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` 和 `…/graph/lifecycle`（为每个邮箱自动创建） |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google：启用 API 并添加权限范围

1. 在您的 OAuth 应用所在的 Google Cloud 项目中：**APIs & Services → Library → Gmail API → Enable。**（如需推送，还要启用 *Cloud Pub/Sub API*。）
2. **OAuth consent screen → Data access (scopes)：** 添加
   - `…/auth/gmail.modify`（读取、加标签、归档、起草、发送，除永久删除外的所有操作），
   - `…/auth/gmail.send`，
   - `…/auth/gmail.readonly`（仅“只读”访问级别需要），
   - 以及 `openid` 和 `email`（日历/SSO 已经有了）。
3. 决定应用的发布方式，这一点很重要，见[下文](#google-restricted-scopes-and-what-to-do-about-them)。

有人连接时，HyperLevel 只会请求所选**访问级别**对应的权限范围：

| 访问级别 | Gmail 权限范围 | Microsoft Graph 权限范围（委托） |
| --- | --- | --- |
| **完全**：读取、发送、管理 | `gmail.modify`、`gmail.send` | `Mail.ReadWrite`、`Mail.Send`、`offline_access` |
| **只读**：同步，从不更改或发送 | `gmail.readonly` | `Mail.Read`、`offline_access` |
| **仅发送**：不同步（用于工作流邮件） | `gmail.send` | `Mail.Send`、`offline_access` |
| 共享邮箱（Microsoft） | – | `.Shared` 变体：`Mail.ReadWrite.Shared`、`Mail.Send.Shared`（或 `Mail.Read.Shared`） |

Google 允许用户在授权页面取消勾选个别权限；如果缺少必需的权限，HyperLevel 会撤销授权，并要求带着全部权限重新连接。

<a id="microsoft-app-registration"></a>
### Microsoft：应用注册

在用于日历的同一个 Entra 应用注册中：**API permissions → Microsoft Graph → Delegated permissions**
→ 添加 `Mail.ReadWrite`、`Mail.Send`（共享邮箱还需添加 `Mail.ReadWrite.Shared`、`Mail.Send.Shared`；
只读访问添加 `Mail.Read`）。`offline_access`、`openid`、`email` 已经有了。参见
[Microsoft 权限与管理员同意](#microsoft-permissions-and-admin-consent)。

<a id="connecting-a-mailbox"></a>
## 连接邮箱

**设置 → 邮件与短信 → 连接邮箱（Gmail / Outlook）。** 请选择

- **服务商**（Gmail / Google Workspace，Outlook / Microsoft 365；Outlook 还可以填写您的账号能打开的**共享邮箱**地址），
- **适用对象：** *此子账户*（该子账户的整个团队都在其中工作；需要设置模块的权限）或 *仅限我*（只有您能使用的**个人**邮箱），
- **访问级别**（完全、只读、仅发送）。

系统会跳转到 Google/Microsoft，您授权后返回；首次导入在后台运行（显示“正在导入”）。每个子账户可以有多个邮箱，个人邮箱也可以有多个。重新连接同一个账号时，邮箱及其所有设置都会保留（只替换令牌）。

| | 子账户邮箱 | 个人邮箱 |
| --- | --- | --- |
| 邮件归入 | 始终归入该子账户 | 归入您的**规则**指向的子账户（第一条匹配的规则生效；可设置默认子账户；其余一律**不导入**） |
| 谁可以使用 | 子账户中拥有 *对话* 权限的所有人（读取、回复、归档、加标签）；管理需要 *设置* 权限 | 仅所有者，且只能在浏览器或应用中使用，**绝不能通过 API 密钥、代理商密钥或 MCP** |
| 规则可指向 | – | 仅所有者有权使用的子账户（保存时*以及*每次同步时都会检查） |

个人邮箱在您添加规则或默认子账户之前**不会导入任何内容**，因此私人邮件不会意外进入 CRM。通过个人邮箱进来的邮件，对其归入的子账户可见（这是该子账户的 CRM 数据），但只有所有者可以在服务商处更改它。

<a id="settings-per-mailbox"></a>
### 每个邮箱的设置

邮箱卡片上的 *设置*：名称、签名、**同步时间段**（30 天到一年，默认 90 天）、**文件夹/标签选择器**、发件人筛选（所有发件人，或仅限已有联系人）、跳过 Gmail 的“促销”和“社交”分类、新收到的邮件是否可以触发工作流、**跟踪打开与点击**（默认关闭，见下文）、路由规则、推送状态以及 *全部重新导入*。
更改文件夹或扩大时间段会触发重新读取（已知邮件会被识别，不会产生重复）。

- Gmail：系统标签 *收件箱、已发送、草稿*、您自己的标签，以及 *所有邮件*（除垃圾邮件和回收站外的全部内容）。默认：收件箱、已发送、草稿。
- Outlook：常用文件夹（Inbox、Sent Items、Drafts、Archive）以及 Inbox 下直接建立的文件夹。默认：Inbox、Sent Items、Drafts、Archive。类别即标签。

垃圾邮件 / Junk 和回收站 / Deleted Items 从不导入。

<a id="how-the-sync-works"></a>
## 同步如何运作

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| 首次导入 | 在时间段内按所选标签执行 `users.messages.list`；`historyId` 在列出**之前**获取，因此期间到达的邮件不会遗漏 | 对每个所选文件夹执行一次 `messages/delta` 查询，按 `receivedDateTime` 筛选 |
| 之后 | 从已保存的 `historyId` 起执行 `users.history.list`（邮件新增/删除，标签添加/移除） | 每个文件夹已保存的 `deltaLink` |
| 游标过旧 | HTTP 404 → 重新读取时间段 | HTTP 410 → 重新读取该文件夹 |
| ID | 邮件 ID | 不可变 ID（`Prefer: IdType="ImmutableId"`），因此邮件移动后 ID 保持不变 |
| 正文 | `format=full`，识别字符集，优先纯文本 | `Prefer: outlook.body-content-type="text"` |

- 较长的首次导入会分多次运行（每次约 150 封邮件），并从中断处继续。
- **映射：** 每个联系人一个对话（与 HyperLevel 中其他地方一致）；每封远程邮件是其中的一条消息。`mailbox_messages` 行保存会话串 ID、文件夹、标签、已读/星标标记、附件以及 RFC `Message-ID`。
- **同一封邮件出现两次**（在第二个邮箱中的副本、从 HyperLevel 发出的邮件、从 *已发送* 返回的工作流邮件）会通过 `Message-ID` / 服务商 ID 识别并关联，不会重复。
- **标记，双向。** 您在 HyperLevel 中更改的已读、星标、归档和标签会立即应用到我们这边的副本，并排队等待发送给服务商（带重试和退避的发件队列；待处理的更改绝不会被服务商较旧的状态覆盖）。服务商处的更改会在下一次同步/推送时到达。打开对话也会在服务商处将其邮件标为已读。
  归档：Gmail 移除 `INBOX`；Outlook 移到 *Archive* 文件夹。加星标：Gmail 为 `STARRED`；Outlook 为标记。
- **在服务商处删除或移入回收站：** 邮件**仍保留在对话中**（历史记录很有价值），只会被标记；**未发送的草稿**在这里也会消失。
- **工作流：** 首次导入之后新收到的邮件会触发 `message.inbound`（与 webhook 邮件相同）。导入本身从不触发，超过 48 小时的邮件也不会。
- **客户服务：** 启用 *邮件 → 工单 → 包含已导入的邮件* 后，这些邮件也会成为工单（从开启时起，不会一下涌入大量工单）。
- 有意保留的限制：每封邮件的文本最多 100 000 个字符，我们发送的每封邮件附件最多 8 MB，收件人最多 50 个。

故障：网络和服务商问题会触发退避（3 分钟，逐次加倍，最长一小时；遵循 `Retry-After`）。授权被撤销或过期会使邮箱停止，并显示**重新连接**；在重新连接之前，后台任务不会处理它。

<a id="sending-and-drafts"></a>
## 发送与草稿

在对话中：**通过邮箱回复**（邮箱选择器、To/Cc/Bcc、主题、正文、附件、签名、*稍后发送*、*保存为草稿*）。回复

- 保持在会话串中：Gmail 会带上被回复邮件的 `threadId`、`In-Reply-To` 和 `References`（以及 `Re:` 主题）；Outlook 对该邮件使用 `createReply`（因此 Outlook 保留其对话）；
- 在联系人的对话中记为由该邮箱的名称发送，之后出现在 *已发送* 中的副本也会被识别；
- 带有该邮箱的**签名**（每封邮件可单独开关）。

另外还支持：从任意邮箱发送新邮件（`POST /api/mail/send`）、**定时发送**（最多提前 90 天；由后台任务发送；如果 Gmail/Outlook 拒绝（繁忙、触发速率限制），最多重试三次，然后显示失败；但如果发送完全没有得到响应（超时、等待期间连接中断），则不会重复，因为邮件可能已经发出：它会被标记为失败，并提示去 *已发送* 中查看；服务器在发送时崩溃或重启的邮件也一样：在 *发送中* 状态停留 30 分钟后，会被标记为失败并附上该提示，绝不会自动重新发送），以及**保存在邮箱中的草稿**：创建、更改、发送和删除都可以在 HyperLevel 中完成，并显示在 Gmail/Outlook 中；在那边写的草稿也会出现在这里（在 Gmail 中编辑会让草稿获得新的邮件 ID，映射会随之更新）。

**打开与点击跟踪（需主动开启）。** 为邮箱开启 *跟踪打开与点击* 后，从 HyperLevel 通过它发送的邮件（新邮件、回复、定时发送）会带有与营销活动邮件相同的计数像素和跟踪链接；回复编辑器中有开关，可让单封邮件不跟踪。默认关闭，因为跟踪一对一邮件可能需要收件人同意。只统计真人：Apple Mail、图片代理和链接扫描器会被识别，并显示为“+N 次自动访问”。不跟踪：草稿、纯文本部分、在 HyperLevel 之外发送的邮件。详情与隐私：[docs/email-tracking.md](email-tracking.md)。

附件：最多 10 个文件，每封邮件合计 8 MB。超过 3 MB 的 Outlook 文件通过上传会话传输。已收到附件的下载按需从服务商以流式传输，并且始终作为普通下载提供（`octet-stream`、`Content-Disposition: attachment`、沙箱化）。

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### 通过邮箱发送子账户的邮件

*设置 → 邮件与短信 → 服务商 → 已连接的邮箱*，选择该子账户的某个邮箱。之后工作流、营销活动和收件箱中的普通消息都会通过它发送（因此会出现在它的 *已发送* 文件夹中）。退订页脚和跟踪保持不变。Gmail 和 Microsoft 各有发送限制（Gmail 免费账号每天约 500 个收件人，Workspace 为 2 000 个；Exchange Online 每天 10 000 个收件人，每分钟 30 个）。邮箱不是群发工具；面向大量收件人的营销活动，请使用邮件 API 服务商。

<a id="push-notifications"></a>
## 推送通知

没有推送时，邮箱每 3 分钟轮询一次（启用推送时每 15 分钟轮询一次作为保底）。启用推送后，邮件几秒内就会显示。

### Gmail → Cloud Pub/Sub

1. 在 Google Cloud 项目中：创建一个 **Pub/Sub 主题**，例如 `projects/my-project/topics/gmail-push`，并授予 Google 账号 **`gmail-api-push@system.gserviceaccount.com`** 在该主题上的 *Pub/Sub Publisher* 角色。
2. 在该主题上创建**推送订阅**，端点使用 *代理商 → 集成 → 设置 → 邮箱同步：推送* 中的地址（`https://…/hooks/mailbox/gmail?key=…`）。
3. 建议：为订阅启用**身份验证**，使用一个服务账号（授予 Pub/Sub 的服务代理在其上的 *Service Account Token Creator* 角色）和一个受众（默认：不含密钥的端点 URL）。在卡片中填写**服务账号**（如果设置了自定义受众，也一并填写）。之后 HyperLevel 会在每次调用时验证 Google 签名的 OpenID 令牌：签名（Google 公布的密钥）、颁发者、有效期、**受众**、已验证的邮件地址 = 固定的**服务账号**。未设置服务账号时，只检查 URL 中的共享密钥（恒定时间比较；可通过 *更新密钥* 轮换）。
4. 在卡片中填写**主题**并保存。之后每个 Gmail 邮箱都会启动一次 `users.watch`（也可通过 *设置 → （重新）设置推送* 启动）；HyperLevel 会在七天到期之前续订。

推送只是一个提示（“有变化”，加上 history ID）；同步本身通过 API 读取。未知地址、重复投递和无法读取的正文会被确认并忽略。

<a id="microsoft-graph-change-notifications"></a>
### Microsoft Graph 变更通知

需要一个**公开的 https 地址**（`PGHL_BASE_URL`）。HyperLevel 为每个邮箱在 `me/messages`（或 `users/<shared>/messages`）上创建一个订阅，带有随机的 **`clientState`**（已加密），响应 Microsoft 的**验证握手**（`validationToken` 以纯文本原样返回），并且只接受 `clientState` 匹配的通知（否则返回 `401`）。订阅有效期不足 3 天；后台会续订，**生命周期**端点处理 `reauthorizationRequired`（续订）、`subscriptionRemoved`（重新订阅）和 `missed`（立即读取）。如果无法创建订阅（没有公开地址、防火墙），则改为轮询邮箱，并由卡片说明原因。

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Google 受限权限范围及应对方法

Google 对 Gmail 权限范围进行了分级：**`gmail.modify` 和 `gmail.readonly` 属于“受限”**，`gmail.send` 属于“敏感”。
对于在服务器上存储受限权限范围数据的**公开正式版应用**（HyperLevel 就是如此），Google 要求**OAuth 应用验证，外加每年一次的安全评估（CASA，由认可的评估机构进行）**，这需要真实的投入和费用，而且规则会变化，因此在据此规划之前，请先核对 Google 当前的要求。

这对您意味着：

| 方案 | 适用情形 | 需要审核？ | 注意事项 |
| --- | --- | --- | --- |
| **您自己的代理商应用，处于“Testing”并添加测试用户** | 您和您的团队/客户（您列出的测试用户最多 100 个） | 不需要 | 测试模式下**刷新令牌 7 天后过期**，需每周重新连接（卡片显示*重新连接*） |
| **内部应用（Google Workspace）** | 所有人都在同一个 Workspace 组织内；将授权页面的用户类型设为 *Internal* | 不需要 | 仅限该组织的账号；令牌不会过期 |
| **正式版，已验证** | 许多外部客户连接他们的 Gmail | 验证**以及** CASA | 费用、时间、每年重新评估 |
| **仅发送**（`gmail.send`，访问级别 *仅发送*） | 您只需要通过 Gmail 发送（工作流邮件） | 敏感权限范围验证，无需 CASA | 不同步，不读取 |
| **使用应用专用密码的 IMAP**（较早的 [IMAP 同步](self-hosting.md#connect-an-e-mail-mailbox-gmail)） | 小型部署，不想使用 OAuth 应用 | 不需要 | 没有推送，没有双向标签/标记，没有会话串回复 |

对于自托管的代理商，常见做法是 *Testing*（每周重新连接）或 *Internal*。未经验证的正式版应用限制为 100 个用户，并会显示警告页面。授权页面需要应用名称、支持邮箱和授权域名；这些都不是 HyperLevel 的限制，而是 Google 对 Gmail 数据的政策。

<a id="microsoft-permissions-and-admin-consent"></a>
## Microsoft 权限与管理员同意

Microsoft Graph 的**委托邮件权限无需 Microsoft 的特殊审核**：`Mail.ReadWrite`、`Mail.Send`、`Mail.Read` 以及 `.Shared` 变体，任何已注册的应用都可以申请。仍有两件事可能造成阻碍：

- **租户同意设置。** 许多组织只允许用户同意一小部分低风险权限（或仅限来自*已验证发布者*的应用）。这时需要**租户管理员授予一次同意**：Entra admin center → Enterprise applications → 您的应用 → Permissions → *Grant admin consent*，或者把
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>` 发给管理员。之后该租户的所有用户都可以正常完成连接流程。
- **共享邮箱**需要 `.Shared` 权限范围，*并且*登录的人在 Exchange 管理中心中对该邮箱拥有 **Full Access**（读取/管理）或 **Send As / Send on Behalf**（发送）。HyperLevel 会在连接时检查访问权限。

租户设置：`common` 同时接受工作账号和个人账号，`organizations` 仅接受工作账号，也可以填写租户 ID。
应用的客户端密钥会过期（最长 24 个月），请在到期前创建新的。

<a id="security-and-privacy"></a>
## 安全与隐私

- 令牌（访问令牌和刷新令牌）与所有已存储的凭据一样，使用 AES-256-GCM 加密，绝不会离开服务器；API 响应中不包含任何令牌（密钥泄露测试覆盖了新增的路由）。
- OAuth 流程使用 PKCE（S256）和带签名的 `state`，该 `state` 10 分钟后过期，绑定到浏览器会话，且只能使用一次。连接需要浏览器登录；密钥和 MCP 无法连接或断开邮箱。
- 子账户隔离：每个路由都按子账户筛选；一个子账户的邮箱对其他子账户不可见（租户隔离测试中同样如此）。模块：管理 = *设置*，在收件箱中工作 = *对话*。
- 个人邮箱只有其所有者可以在会话或应用中使用。
- Pub/Sub 令牌和 Graph `clientState` 的检查见上文；webhook 不会泄露任何信息，并会确认无法使用的正文。
- 每次写入都会记录在审计日志中（`mailbox.connect`、`mailbox.disconnect`、`mailboxes.update`、`mail.send.create`、`mail.conversations.reply.create`、`mail.drafts.*`、`mail.send.scheduled`、`mailbox.tracking` 等）。
- **断开连接**会在 Google 处撤销授权（Microsoft 无法撤销单个令牌，还需要在 *myaccount.microsoft.com → Privacy → Apps* 中移除该应用），停止推送，并删除令牌和同步映射。对话中已有的邮件**会保留**（如需移除，请删除联系人，或使用 GDPR 删除功能）。
- GDPR：删除联系人时，也会移除其邮件的映射行；邮箱本身的邮件属于邮箱所有者。
- Agent 安全：HyperLevel Agent 将邮件视为不可信内容；`ghl_mail_send` 是*敏感*工具（发送前会询问，除非管理员关闭了该功能），`ghl_mail_draft` 只创建草稿。

<a id="api-and-mcp"></a>
## API 与 MCP

路由（按子账户划分，`x-location-id`；由*模块*决定谁可以调用）：

| 模块 | 路由 |
| --- | --- |
| 设置 | `GET /api/mailboxes`（邮箱、服务商、推送就绪状态），`POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`，`PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`，`DELETE /api/mailboxes/:id`，`POST /api/mailboxes/:id/sync` `{full?}`，`GET /api/mailboxes/:id/folders`，`POST /api/mailboxes/:id/push` `{enable}` |
| 代理商 | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| 对话 | `GET /api/mail/mailboxes`，`GET/POST /api/mail/mailboxes/:id/labels`，`GET /api/mail/conversations/:id`，`POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`，`POST …/labels` `{add[], remove[]}`，`POST …/reply`，`POST /api/mail/send`，`GET/POST /api/mail/drafts`，`PUT/DELETE /api/mail/drafts/:id`，`POST /api/mail/drafts/:id/send`，`GET /api/mail/scheduled`，`DELETE /api/mail/scheduled/:id`，`GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`，`GET /api/mail/attachments/:messageId/:index?mailbox=` |
| 公开 | `GET /oauth/<google\|microsoft>/callback`（与日历和 Business Profile 共用），`POST /hooks/mailbox/gmail`，`POST /hooks/mailbox/graph` 和 `/hooks/mailbox/graph/lifecycle` |
| 收件箱钩子 | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` 按邮箱筛选；各行带有 `mail: {folder, labels, label_names, mailboxes}`；`GET /api/conversations/:id/messages` 会为每条消息增加 `mail`（文件夹、标签、标记、带下载 URL 的附件） |
| 移动应用 | `GET /api/mobile/mailboxes`，`POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

发送请求体：`{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`。

MCP 工具（每个工具都是对上述路由的转发，因此权限和审计日志同样适用）：

- `ghl_mailbox_list`：该子账户的邮箱（不含个人邮箱）、状态、能力。
- `ghl_mail_search`：搜索已同步的邮件（`q`、`mailbox_id`、`folder`、`unread`、`label`、`limit`），`remote=true` 会在 Gmail/Outlook 处搜索。
- `ghl_mail_draft`：在邮箱中创建草稿（带 `draft_id` 时更改草稿）；不会发送任何内容。
- `ghl_mail_send`：发送、在会话串中回复（`reply_to_message_id`）、发送草稿（`draft_id`）或定时发送（`send_at`）。

<a id="troubleshooting"></a>
## 故障排查

| 现象 | 原因 / 解决办法 |
| --- | --- |
| “代理商尚未配置 Google 应用” | 在 *代理商 → 集成* 中填写 OAuth 应用 |
| Google：*Access blocked* / “app not verified” | 该账号不是应用的**测试用户**（Testing），或者应用为 *Internal* 而该账号不在该组织内 |
| Google：每周都需要重新连接 | 应用处于 *Testing*：刷新令牌 7 天后过期，请改用 *Internal*，或发布并通过验证 |
| Google：`Gmail API has not been used in project … or it is disabled` | 在 Cloud 项目中启用 **Gmail API** |
| Microsoft：“Need admin approval” | 需要租户管理员授予同意，见上文 |
| Outlook 共享邮箱：“无权访问共享邮箱” | 该账号需要对其拥有 Full Access / Send As |
| 邮箱显示**重新连接** | 授权已被撤销或已过期（更改密码、管理员操作、测试模式 7 天限制）：点击卡片上的 *重新连接* |
| 邮件没有在几秒内到达 | 未配置推送，改为每 3 分钟轮询一次；请查看推送卡片 |
| 个人邮箱没有导入任何内容 | 添加路由规则或默认子账户 |
| “没有可归档的内容” | 该邮件在您无权更改的邮箱中（他人的个人邮箱、只读访问） |
| 邮件缺失 | 在同步时间段之外、在未选中的文件夹/标签中、在垃圾邮件/回收站中，或在 Gmail 的“促销”/“社交”中（可在设置中关闭该选项） |

<a id="for-developers"></a>
## 开发者

- 文件：`server/modules/mailboxes.ts`（表、OAuth 连接、设置、同步任务、收件箱钩子、目录条目），
  `mailbox-mail.ts`（`/api/mail/*`、工作流传输、MCP 工具、移动端），`mailbox-push.ts`（推送端点、注册、
  续订）；`server/services/mailbox-sync.ts`（引擎、发件队列），`mailbox-gmail.ts` 和 `mailbox-graph.ts`（位于
  同一个 `MailApi` 之后的客户端），`mailbox-send.ts`、`mailbox-actions.ts`、`mailbox-access.ts`、`mailbox-push.ts`（令牌检查），
  `mailbox-kit.ts`（类型、权限范围、MIME）；界面位于 `web/src/pages/Mailboxes.tsx`。
- OAuth：`oauth_connections` 的用途 `mail`；`modules/oauth-connect.ts` 将共享的回调交给
  `app.services.oauthPurposes.mail`。令牌来自 `app.services.oauth.token(connectionId)`。
- 添加到 `modules/conversations.ts` 的收件箱钩子：`app.services.conversationFilters`、`conversationRows`、`messageRows`。
  服务商 `mailbox` 通过 `app.services.emailTransports` 接入 `deliverEmail`。
- 测试通过 `app.services.oauthFetch` 使用模拟的 Gmail/Graph/OAuth 端点（`tests/mailbox-fakes.ts`）：
  `mailbox-gmail`、`mailbox-graph`、`mailbox-push`、`mailbox-graph-push`、`mailbox-access`、`mailbox-unit`。不会与
  真实服务通信。
