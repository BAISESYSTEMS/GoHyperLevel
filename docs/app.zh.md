[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · [Français](app.fr.md) · [Português](app.pt.md) · [Italiano](app.it.md) · [Türkçe](app.tr.md) · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · **简体中文**

<a id="installing-the-app--push-notifications"></a>
# 安装应用与推送通知

在手机上使用有两种方式：可安装的网页应用（见下文），或原生 [Android 应用](#android-app)。

界面是一个可安装的网页应用（PWA）：主屏幕或开始菜单中有独立图标，窗口独立且没有浏览器地址栏，离线也能启动（显示上次加载的数据），并通过推送向您的设备报告新动态。

<a id="installing"></a>
## 安装

- **Chrome / Edge（Windows、Mac、Linux、Android）：** 底部会出现“安装应用”，也可以使用地址栏右侧的安装图标。只要浏览器支持，**设置 → 我的账号** 中也有一个按钮。
- **iPhone / iPad：** 在 Safari 中点按 *共享* → **“添加到主屏幕”**。在 iOS 上，推送从 16.4 起可用，且仅限以这种方式安装的应用。

名称、颜色和图标来自品牌设置（代理商 → 白标；在客户登录域名下则使用客户的品牌）。图标（带两个箭头的蓝色方块）以 `icon.svg` 提供，另有 192/512 px 的 PNG，以及“maskable”变体。

<a id="turning-on-notifications"></a>
## 开启通知

**设置 → 我的账号 → 通知：** 勾选“此设备上的通知”，允许浏览器的提示，然后点击“发送测试通知”。此设置按设备生效；所有已开启通知的设备都列在下方，可逐个移除。

以下情况会通知您（可以关闭，对您的所有设备生效）：

| 类型 | 时机 | 通知对象 |
| --- | --- | --- |
| 新消息 | 收到电子邮件、短信、在线聊天（每个对话最多每 30 秒一次） | 该联系人的负责人，否则为所有有权访问该子账户对话的人 |
| 网站宕机 / 恢复在线 | 项目资料中的网站监控 | 所有有权访问该子账户的人 |
| 任务 | 分配给您（由他人、工作流、API 或 MCP 分配）；每天早上 8 点起：今天到期的任务 | 被分配的人 |
| 付款与购买 | 发票通过 Stripe 付款、产品被购买 | 所有有权访问发票的人 |

点击通知会打开对应页面（并切换到正确的子账户）。

<a id="technical-details--operations"></a>
## 技术细节与运维

- 推送需要 **HTTPS**（或 `localhost`）。不涉及任何第三方服务：应用直接与浏览器的推送服务（Google、Mozilla、Apple、Microsoft）通过 Web Push（VAPID + 按 RFC 8291 加密的消息）通信。
- VAPID 密钥在首次启动时生成并存放在数据库中（私钥部分已加密）。备份中包含这些密钥，因此迁移后现有订阅仍可继续使用。
- 可选：设置 `PGHL_PUSH_CONTACT=mailto:du@example.com`，推送服务会收到这个联系地址（默认为第一位管理员的电子邮件地址）。
- Service Worker（`/sw.js`，范围 `/app`）只缓存应用本身，以及为离线启动而缓存的您自己账号的最新 API 响应；退出登录时，该缓存会被删除。公开页面（预约、表单、发票、漏斗）不受影响。它只保留名实相符的文件（绝不会把 HTML 页面存成脚本文件名，也不会存错误响应），并且仅当离线启动页所需的全部文件都在缓存中时才提供该页面。如果界面无法启动，`/boot-guard.js` 会在 10 秒后用“应用无法启动”（刷新、清除离线数据）取代空白页，详见 [Android 应用](android-app.md#if-the-page-stays-blank-troubleshooting)。
- 其他模块通过 `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })` 发送各自的通知。

<a id="android-app"></a>
## Android 应用

除网页应用外，还有原生 Android 应用（包名 `org.gohigh.android`，如果您自行构建，则为您自己的包 ID；名称和颜色来自品牌设置，例如“HyperLevel”）。它会显示您有权访问的**所有**子账户的收件箱、任务、预约、商机、通话、数据和项目，提供主屏幕小组件，并以通知形式报告新动态。其余所有内容都以本界面的网页视图打开。

<a id="installing"></a>
### 安装

- 在手机上打开 **`https://<your-domain>/android`**（或用相机扫描该页面上的二维码）→ **下载应用** → 打开 `hyperlevel.apk` → 在浏览器中选择“允许来自此来源的应用” → **安装**。如果 Google Play Protect 发出警告：点击“更多详情” → “仍然安装”（该应用并非来自 Play 商店）。
- 使用您平时的登录信息登录应用（也可使用双重验证码）。应用会自行提示更新。
- 在 **设置 → 我的账号** 中，顶部的 **“手机应用”** 卡片链接到 `/android`。

<a id="pairing--devices"></a>
### 配对与设备

登录应用后，应用会用当前会话一次性换取**设备密钥**（`ghm_…`）。该密钥只保存在手机上；服务器仅存储其 SHA-256 哈希，且不会再次显示。该密钥仅对应用接口（`/api/mobile/*`）有效，并以已登录用户的身份操作：代理商管理员可看到所有子账户，客户登录只能看到自己的子账户，并且只能看到已与其共享的模块；SaaS 套餐（隐藏的模块、暂停的账号为只读）的限制与在浏览器中完全一致。

**设置 → 我的账号 → 设备（应用）** 列出所有已配对的手机（名称、应用版本、上次使用、IP），并带有**退出登录**。在*更改密码*、*退出所有其他设备*时，以及管理员重置该登录账号的密码（*团队*）或将其在各处退出登录（`POST /api/users/:id/sessions/revoke`）时，设备也会被退出登录。已退出登录的设备会收到 `401`，并要求重新登录。从应用中所做的每项更改都会在更改日志中以渠道 **“应用”** 记录；每台设备限制为每分钟 300 次请求。

<a id="widgets--notifications"></a>
### 小组件与通知

- **小组件**读取 `GET /api/mobile/summary`（今日 / 7 天内新线索、进行中的商机及金额、本月赢单、今日 / 本月收入及 30 天曲线、未付发票、未读对话、今日任务 / 已逾期任务、今日预约、今日未接来电、星级评分、在线 / 离线网站、近 14 天的线索），另有收件箱、任务、预约、商机、通话、评价、付款和社交帖子，均可按所有子账户或单个子账户查看。“今天”指对应子账户所在时区的当天。
- **通知**由应用自己通过 `GET /api/mobile/feed?since=<cursor>` 获取（不需要推送服务）：新收到的消息（每个对话最多每 30 秒一次）、未接来电、新线索 / 联系人、已付款发票、网站宕机 / 恢复在线、到期任务（在到期时间，或在到期日当天 8 点，仅通知被分配的人）以及新评价。首次获取只返回游标，不含旧通知。只有至少配对了一部手机时才会保存这些内容，并保留 14 天。
- 点按通知会在应用中打开对应页面，例如 `/app/conversations?c=<id>&loc=<sub-account>`。**`?loc=`** 会先切换到该子账户（前提是您有权查看）；`?c=` 会直接打开某个对话。

<a id="publishing-a-new-app-version-agency"></a>
### 发布新的应用版本（代理商）

**设置 → 我的账号 → 设备（应用） → 上传新应用版本：** 选择已签名的发布版 APK，填写版本代码（`versionCode`，不得低于当前版本；相同的代码会替换该构建）、版本名称和“更新内容”。通过脚本时，可使用管理员登录或代理商密钥（写入权限）：

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

文件（最大 200 MB）存放在 `<PGHL_DATA_DIR>/mobile-app/` 下（保留最近三个版本），服务器会计算 SHA-256 校验和。随后即可通过 `/android`、`/downloads/hyperlevel.apk`（别名 `/downloads/gohigh.apk`）和 `GET /api/mobile/app`（应用的更新检查，含 `min_supported_code`，更旧的应用随后必须更新；可选请求头 `x-min-supported-code`）获取。

### App Links

`/.well-known/assetlinks.json` 向 Android 确认，指向此域名的链接可以在应用中打开。默认使用应用的发布证书（`51:33:42:92:…:05:DF`），这方面无需任何操作。如果使用不同的签名密钥：请在*上传新应用版本*中填写 SHA-256 指纹（多个指纹以逗号分隔），或通过 `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}`，或通过环境变量 `PGHL_ANDROID_CERT_SHA256`（仅在代理商处未填写任何内容时生效）。该文件必须能在应用需要打开其链接的每个域名上访问（主地址和代理商应用域名）。
