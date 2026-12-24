[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · **简体中文**

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp、Messenger 与 Instagram

WhatsApp Business（Cloud API）、Facebook Messenger 和 Instagram Direct 会直接进入**对话**，与电子邮件、短信和在线聊天并列。每个子账户连接各自的号码，以及一个或[多个主页及其 Instagram 账号](#multiple-pages-and-instagram-accounts)。

- **收件箱：**每个对话和每条消息都带有渠道图标，可按渠道筛选；图片、语音消息、视频和文档直接显示在消息中，位置以地图链接显示，状态为*已发送 → 已送达 → 已读*（或*失败*并附原因）。
- **回复：**输入框显示 *WhatsApp*、*Messenger* 或 *Instagram* 标签页，并显示 24 小时窗口是否仍然开放。窗口之外，WhatsApp 提供已获批准的**模板**（可预览、填写占位符）。
- **联系人：**WhatsApp 发件人按电话号码匹配（E.164，与联系人模块相同），已有联系人会被沿用，不会被重命名。Messenger/Instagram 发件人会新建联系人，姓名取自 Meta 个人资料（以 Meta 开放的范围为准），并带有标签 `messenger` 或 `instagram`；应用会记住 PSID/IGSID 与联系人的对应关系。
- **自动化：**触发器“收到消息”，渠道可选 *WhatsApp/Messenger/Instagram*；操作**“发送 WhatsApp”**（24 小时窗口内发送文本，否则发送模板，或始终二选一；`{{contact.first_name}}` 等占位符可用）。“STOP”会设为“免打扰”。
- **API 与 MCP：**`POST /api/messages`，参数 `channel: whatsapp|messenger|instagram`，模板通过 `POST /api/messages/meta` 发送；MCP 工具有 `ghl_send_message`（所有渠道）、`ghl_list_whatsapp_templates`、`ghl_send_whatsapp`。

前提条件：HyperLevel 可通过公网 **https** 地址访问（`PGHL_BASE_URL`），否则 Meta 无法投递消息。

<a id="1-create-the-meta-app"></a>
## 1. 创建 Meta 应用

1. 准备一个商务资产组合，位于 [business.facebook.com](https://business.facebook.com)（之后可通过验证获得更高额度）。
2. 在 [developers.facebook.com](https://developers.facebook.com/apps) 中依次进入 **创建应用** → 用例选择*其他* → 类型选择 **Business** → 关联到该商务资产组合。
3. **应用设置 → 基本：**复制**应用密钥**，填入 HyperLevel 的**设置 → 渠道 → 应用密钥**。没有它，HyperLevel 不会接收任何消息，因为每次投递都要用签名 `X-Hub-Signature-256` 验证。

## 2. WhatsApp Business

1. 在应用中点击**添加产品 → WhatsApp**。在 **WhatsApp → API 设置**下添加您自己的号码（试用时也可使用测试号码）。该号码不得同时在普通 WhatsApp 应用中使用。
2. 在此复制**电话号码 ID**（*Phone number ID*，不是号码本身）和 **WhatsApp Business 账号 ID**（*WhatsApp Business Account ID*）。
3. 创建**永久令牌**（API 页面上的令牌 24 小时后过期）：
   - Business 设置 → **用户 → 系统用户** → *添加*（角色为管理员）。
   - *分配资产*：该应用和 WhatsApp 账号（完全控制）。
   - *生成新令牌*：选择该应用，有效期选**永不**，权限选 `whatsapp_business_messaging` 和 `whatsapp_business_management`。
4. 在 HyperLevel 的**设置 → 渠道**中：填入电话号码 ID、账号 ID 和令牌 → **保存** → **测试连接**（会显示显示名称、号码和质量评级）。
5. **Webhook：**在应用中进入 **WhatsApp → 配置 → 编辑 Webhook**，填入**回调 URL**（`https://<domain>/hooks/meta/<locationId>`）和 HyperLevel 中的**验证令牌** → *验证并保存*。然后订阅 Webhook 字段 **`messages`**。
   或者，使用 HyperLevel 中的**“在 Meta 订阅 Webhook”**，仅为该 WhatsApp 账号设置回调 URL（Webhook 覆盖），并让应用订阅该账号；`messages` 字段仍需在应用中订阅。
6. 将应用切换为**上线**。开发模式下，消息只能发送到已登记的测试号码（错误提示“not allowed to send to this number”）。
7. 在 **WhatsApp Manager** 中添加付款方式并创建**模板**（类别为营销、实用或身份验证）。获批的模板几分钟后会出现在 HyperLevel 中（列表缓存 5 分钟）。支持文本页眉、图片/视频/文档页眉（通过 https 链接）、占位符 `{{1}}` 或命名占位符 `{{vorname}}`，以及回复、电话和链接按钮。

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger 与 Instagram Direct

1. Facebook 主页属于该商务资产组合；Instagram 专业账号与该主页关联。在 Instagram 应用中：**设置 → 消息和快拍回复 → 已连接的工具 → 允许访问消息**。
2. 在应用中点击**添加产品 → Messenger**（Instagram 还需添加 **Instagram** 并选择 *Facebook 登录*）。
3. **主页令牌：**将该主页作为资产分配给系统用户，并生成令牌（有效期*永不*），权限为 `pages_messaging`、`pages_manage_metadata`、`pages_show_list`；使用 Instagram 时还需 `instagram_basic` 和 `instagram_manage_messages`。
4. 在 HyperLevel 中填入**主页 ID**（主页 → 简介 → 主页透明度）和 **Instagram 账号 ID**（在 Graph API Explorer 中：`GET /<page-id>?fields=instagram_business_account`），再填入令牌 → 保存 → 测试连接。
5. **Webhook：**在 **Messenger → 设置 → Webhooks**（对象 *Page*）以及对象 **Instagram** 中，填入相同的回调 URL 和相同的验证令牌。字段：`messages`、`messaging_postbacks`、`message_deliveries`、`message_reads`（可选 `message_reactions`）。
6. 主页必须订阅该应用：HyperLevel 中的**“在 Meta 订阅 Webhook”**会完成此操作（`POST /<page-id>/subscribed_apps`）；也可以在应用的 Messenger 设置中使用“添加主页”。
7. 要接收任意用户的消息，应用需要通过 `pages_messaging` 和 `instagram_manage_messages` 的**应用审核**（高级访问权限）。在此之前，仅对在应用中拥有角色的用户有效。

姓名取自 Meta 个人资料（`first_name/last_name` 或 `name/username`）。若缺少权限，联系人会显示为“Messenger 联系人”或“Instagram 联系人”，可重命名。

<a id="multiple-pages-and-instagram-accounts"></a>
## 多个主页与 Instagram 账号

一个子账户可以连接**多个 Facebook 主页**（每个主页关联一个 Instagram 账号），例如每个分店或品牌一个主页。在**设置 → 渠道 → 主页与 Instagram 账号** → *+ 更多主页*：填入主页 ID、可选的 Instagram 账号 ID，以及**该**主页的令牌；*测试连接*会读取所有主页的名称和用户名，*在 Meta 订阅 Webhook*会为每个主页订阅。

- **接收：**每条消息都会通过主页 ID 或 Instagram 账号 ID（Webhook 的 `entry.id`）分配到正确的主页，使用相同应用密钥的各子账户之间同样如此。
- **收件箱：**有多个主页时，消息上会显示主页作为子渠道（“Messenger · Branch North”“Instagram · @brand”），输入框会显示回复将通过哪个主页发出。
- **回复：**Facebook 为每个主页分配各自的用户 ID（PSID/IGSID）。HyperLevel 会记住对方给哪个主页写过消息，并使用**该主页的令牌**回复。若移除某个主页，其联系人将无法再回复（错误提示“… is no longer connected”）。
- **迁移：**更新时，之前的单个主页会自动成为列表中的第一个主页（迁移 `002-pages`），其联系人仍归属于它。`PUT /api/settings/meta` 的字段 `page_id`、`page_token`、`ig_account_id` 仍用于编辑这第一个主页。
- 来自 Facebook 的[评价](reputation.md)会选择其中一个主页，[收件箱中的评论](social-comments.md)使用被评论帖子所属主页的令牌回复。[评论转私信](comment-to-dm.md)使用第一个主页。

<a id="comments-under-posts-comment-to-dm"></a>
## 帖子下的评论（评论转私信）

同一连接也承载[评论转私信](comment-to-dm.md)：当 Instagram 帖子、Reel 或 Facebook 帖子下的评论中出现关键词时，HyperLevel 会公开回复，并私信发送一条带链接的消息。为此，还需在 Webhook 中额外订阅：Instagram 的 `comments`、主页的 `feed`（*评论转私信*页面上的*订阅评论*按钮会通过 API 完成），并授予权限 `instagram_manage_comments`、`pages_manage_engagement`、`pages_read_engagement`、`pages_manage_metadata`；对他人的账号，应用需要高级访问权限（应用审核），详见该指南。

<a id="one-meta-app-for-several-sub-accounts"></a>
## 一个 Meta 应用对应多个子账户

一个 Meta 应用的每个产品只有**一个**回调 URL。有两种做法：

- **每个客户使用独立应用**：各自填入自己的 `…/hooks/meta/<locationId>`。
- **一个代理商应用**：在所有子账户中填入**相同的应用密钥**，并在应用中使用其中任意一个子账户的回调 URL。HyperLevel 会通过电话号码 ID、主页 ID 或 Instagram ID 将每条消息分配到正确的子账户（仅限应用密钥相同的子账户之间）。对于 WhatsApp，“在 Meta 订阅 Webhook”无论如何都会为每个 WhatsApp 账号设置单独的地址。

发往不属于任何子账户的 ID 的消息会被忽略；提示会显示在**设置 → 渠道**下。

<a id="24-hour-window-and-costs"></a>
## 24 小时窗口与费用

- **窗口：**只有在联系人最后一条消息之后的 24 小时内，才可以发送自由文本。在 WhatsApp 上，窗口之外（以及第一条消息）只能使用**已获批准的模板**；Messenger 和 Instagram 在窗口之外不允许发送任何内容（此处不支持消息标签）。HyperLevel 会在发送前检查，并在输入框中显示当前状态。
- **WhatsApp 需要付费：**Meta 按类别（营销、实用、身份验证）和收件人所在国家对模板收费，以前按每个 24 小时对话计费，现在按每条模板消息计费。窗口内的回复目前免费。当前价格见：[WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing)。Messenger 和 Instagram 免费。

<a id="what-the-app-stores"></a>
## 应用存储的内容

- ID 以明文存储，**令牌和应用密钥加密存储**（AES-256-GCM，使用数据文件夹中的服务器密钥）；它们绝不会返回给浏览器。若更换服务器密钥，需要重新填写令牌。
- 消息存放在常规消息表中（`channel` = `whatsapp`/`messenger`/`instagram`），每条 Meta 消息只存一次（出错时 Meta 会多次投递）。
- 媒体只保存引用：HyperLevel 仅在您查看时才通过 Graph API 获取 WhatsApp 文件（Meta 保留 30 天），Messenger/Instagram 附件则通过 Meta 的 CDN 链接获取。令牌在此过程中只会发送到 Meta 自己的服务器。
- 直接在 WhatsApp Business 应用、Meta Business Suite 或 Instagram 中撰写的消息不会出现（Meta 不会发送，或仅作为“echo”发送，而该类消息会被忽略）。

<a id="troubleshooting"></a>
## 故障排查

| 提示 | 原因 |
| --- | --- |
| Meta：“Callback URL could not be verified” | 验证令牌复制有误、地址无法通过 https 访问，或代理屏蔽了 `/hooks/` |
| 收不到消息，显示“尚未收到任何内容” | 未订阅字段 `messages`、主页未订阅、应用处于开发模式 |
| 服务器日志中出现 401 “Invalid signature” | HyperLevel 中的应用密钥与该应用不一致 |
| “Access token invalid or expired” | 使用了短期令牌，请填入永久的系统用户令牌 |
| “Outside the 24-hour window” | 请发送模板，或等待联系人来信 |
| “Recipient is not allowed as a test number” | 应用仍处于开发模式 |
| “…to unknown ID … ignored” | 请检查设置中的电话号码 ID/主页 ID/Instagram ID |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

更多端点：`GET /api/messages/meta/status?contact_id=`（渠道、收件人、窗口状态，`via` = 回复所用主页）、`GET /api/messages/meta/media/:messageId`（收到消息的文件）、`GET/PUT/DELETE /api/settings/meta`（含 `pages`）、`GET/POST /api/settings/meta/pages`（`{page_id, ig_account_id, page_token}`）、`PATCH/DELETE /api/settings/meta/pages/:id`、`POST /api/settings/meta/test`、`POST /api/settings/meta/subscribe`、`GET /api/conversations?channel=whatsapp`。公开端点：`GET/POST /hooks/meta/:locationId`（Meta Webhook）。
