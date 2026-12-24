[English](ios-web-app.md) · [Español](ios-web-app.es.md) · [Français](ios-web-app.fr.md) · [Português](ios-web-app.pt.md) · [Italiano](ios-web-app.it.md) · [Türkçe](ios-web-app.tr.md) · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · **简体中文**

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone、iPad 与折叠屏设备：可安装的网页应用

我们刻意没有提供原生 iOS 应用：HyperLevel 在 iPhone 和 iPad 上以**主屏幕网页应用**的方式运行，拥有不带浏览器工具栏的独立窗口、带有贵代理商名称和徽标的图标、推送通知、图标上的数字，以及专为手机、iPad（竖屏、横屏、分屏、台前调度）和 iPhone Duo 等折叠屏设备设计的布局。无需 App Store，无需审核，无需构建：更新就是一次部署。

| 部分 | 内容 | 位置 |
| --- | --- | --- |
| **安装** | 主屏幕 meta 标签、各种尺寸的触控图标、适配当前所有 iPhone/iPad/折叠屏的浅色与深色启动画面、带有 `display: standalone` 的 manifest；全部采用您代理商的颜色、名称和徽标 | `web/index.html`（head 行在构建时写入）、`/manifest.webmanifest`、`/pwa/icon/*`、`/pwa/splash/*` |
| **安装指引** | 一张友好的卡片“添加到主屏幕”，画出了分享图标，在 iOS 上登录几秒后显示（已安装的应用中从不显示），按人记住 | `web/src/ios/InstallSheet.tsx`，另见 *设置 → 我的账号 → iPhone & iPad* |
| **推送** | 来自已安装应用的 Web Push（iOS/iPadOS 16.4 及以上），带有明确的**开启通知**按钮，点击通知会打开对应页面 | `web/src/pages/PushSettings.tsx`、`web/public/sw.js`、`server/modules/push.ts` |
| **角标** | 应用图标上的未读消息数（Badging API），由应用设置，也由每条推送消息设置 | `web/src/ios/badge.ts`、`server/modules/pwa-ios.ts`（`GET /api/app-badge`） |
| **手机布局** | 小于 600 px：底部栏（首页、消息、联系人、任务、更多），一次只显示一个窗格，适配键盘 | `web/src/ios/TabBar.tsx`、`web/src/ios/ios.css` |
| **iPad / 展开布局** | 从 600 px 起：侧边栏变为图标栏；从 720 px 起：列表与记录并排显示（收件箱、联系人、任务；联系人仅在打开某个联系人时并排，否则显示完整表格），商机以抽屉形式打开 | `web/src/ios/MasterDetail.tsx`、`web/src/ios/ios.css` |
| **键盘、手写笔、指针** | ⌘K、⌘N、⌘/（按住 ⌘ 查看概览）、Esc；Apple Pencil 可在每个字段中书写（Scribble）；指针悬停状态，轻点后不会残留悬停效果 | `web/src/ios/IosLayer.tsx`、`web/src/ios/shortcuts.ts` |

一切都由现有部分构建而成（Service Worker、Web Push、manifest、白标品牌），不需要新的服务，自行托管的用户无需任何设置，也不需要 npm 包。Web Push 和安装需要 **HTTPS**（有效证书，或 `localhost`）。

<a id="what-was-tested-and-what-was-not"></a>
## 已测试的内容与未测试的内容

向客户做出承诺时，请务必如实说明这一点。

- **已在本仓库中测试：**纯逻辑（检测、带关闭记忆的安装提示、推送步骤、角标、分享、键盘、宽度类别、折叠读取），服务器（manifest、按品牌绘制的白标图标和启动画面、角标计数、推送负载），针对模拟缓存的 Service Worker（推送中的角标、不会离开应用的通知点击、订阅变更、离线页面、缓存大小），CSS 防护（dvh、16 px 字段、括号配对），以及**在无头 Chromium 中使用 iOS 用户代理、按 iPhone 15、iPhone SE、iPad Pro 12.9"（横屏与竖屏）、iPad mini、分屏（507 和 678 px）和 iPhone Duo（折叠与展开）的视口运行的布局，浅色与深色均包含**，命令为 `npm run ios:shots`。同一次运行还会**在一个会话中把窗口从 466×678 切换到 890×626 再切换回 466×678，并检查路由、页面、滚动位置、打开的对话框、打开的菜单、已输入的文本、选区和焦点在不重新加载的情况下是否保持不变。**
- **未在真机上测试：**真实的 iPhone、iPad 或 iPhone Duo。Chromium 不是 WebKit：Safari 自带的工具栏、屏幕键盘（通过缩小可视视口来模拟）、添加到主屏幕、Apple 的推送服务和 Badging API 按 Apple 的文档应当如此运行，但未在此处实际运行。如有出入，请连同设备和 iOS 版本一并反馈。

<a id="install"></a>
## 安装

1. 在 **Safari** 中打开 HyperLevel 并登录（iOS/iPadOS 16.4 及以上版本中的其他浏览器同样可以添加网页应用；Instagram 或 Gmail 等应用内置浏览器则不行，请在 Safari 中打开链接）。
2. 点击**分享**（iPhone：底部栏，iPad：右上角；较新的 iOS 中它可能位于 **⋯** 下），向下滑动，点击**添加到主屏幕**，保持**作为网页应用打开**开启，点击**添加**。
3. 此后请从该图标打开 HyperLevel。您需要在应用内**再登录一次**：Safari 与主屏幕应用不共享 Cookie。之后会话的有效期与您的登录一致（Cookie 有存续期，因此关闭应用后仍然有效）。

在 iPhone 或 iPad 的浏览器中登录几秒后，卡片会自动出现。点击 *知道了* 会将其隐藏两周，第二次隐藏两个月，第三次（或点击 *不再显示*）则永久隐藏，并按人在该设备上记住。在已安装的应用、安卓应用或其他系统中从不显示。同样的指引始终可在 *设置 → 我的账号 → iPhone & iPad* 中找到。

<a id="white-label"></a>
### 白标

代理商的**名称、颜色和徽标**（*代理商 → 品牌*，或客户在自己域名上的专属品牌）用于

- manifest（`name`、`short_name`、`theme_color`）和 `apple-mobile-web-app-title`，
- **触控图标**（120、152、167、180 和 1024 px，不透明且铺满，iOS 会自行处理圆角）和安卓图标（192、512 以及一个可遮罩的 512），由服务器按品牌色绘制并加上徽标（上传或链接的 PNG/JPEG；SVG 或没有徽标时使用名称的首字母），
- **启动画面**：应用图标和名称置于应用自身的背景色上，分浅色和深色，覆盖 `server/services/pwa-devices.ts` 中列出的每种屏幕。

未更改任何品牌时，使用随附的 HyperLevel 图标（由 `icon-1024.png` 缩放而来）。图片按需生成（几毫秒；最大的 iPad 图片约 150 毫秒），保存在内存中，并由浏览器缓存一小时。

> **iOS 在添加应用时读取名称、图标和启动画面。**更改品牌后，请先从主屏幕移除应用，再重新添加，才能看到新的外观。

<a id="push-notifications-on-iphone-and-ipad"></a>
## iPhone 和 iPad 上的推送通知

Apple 的要求，以及 HyperLevel 如何满足：

| 要求 | 在 HyperLevel 中 |
| --- | --- |
| iOS/iPadOS **16.4 或更高版本** | 版本较旧时，设置页面会给出提示（`push-flow.ts`）。 |
| 应用必须**在主屏幕上**（Safari 标签页没有 `PushManager`） | manifest 中的 `display: standalone`；设置页面会说明“请先添加到主屏幕”，并带有打开指引的按钮。 |
| 权限只能**通过点击**来请求 | *设置 → 我的账号 → 通知 → **开启通知***：点击处理函数的第一个 `await` 就是 `Notification.requestPermission()`。 |
| **每一条**推送都必须显示通知（静默推送会导致订阅被移除） | Service Worker 总会显示一条通知，负载无法读取时显示通用通知。 |
| 有效的 **VAPID** 联系方式 | 管理员的邮箱地址，或 `PGHL_PUSH_CONTACT`（`mailto:` 或 `https:` 地址）。Apple 的端点 `web.push.apple.com` 可被接受。 |

设置页面会引导您完成各个步骤：*先安装* → *开启通知* → *开*（可选择通知哪些内容，并带有测试按钮）；*已屏蔽* 会说明开关所在的位置（iOS **设置 → 通知 → HyperLevel**）；当 iOS 已授予权限但此设备不再登记时（订阅被替换，或有其他人登录），会出现 *重新连接设备*。当推送服务替换订阅时，Service Worker 也会自行重新订阅（`pushsubscriptionchange`）。

**通知的深层链接。**点击通知会打开或切换到已安装的应用，并在正确的子账户（`?loc=`）中显示通知所指向的页面（`/app/conversations/<id>`、`/app/tasks` 等）。只会打开 `/app` 内的路径，其他任何路径都会进入首页。

<a id="the-number-on-the-app-icon"></a>
### 应用图标上的数字

图标显示未读消息数（包括您有权查看的所有子账户，且仅在您有权使用收件箱时；底部栏的数字只统计屏幕上当前的子账户）。它由以下两方设置：

- 应用本身：每当应用回到前台、导航之后，以及可见期间每 90 秒一次（`GET /api/app-badge`），以及
- **Service Worker**：取自每条推送消息中的 `badge` 数字，因此应用关闭时也是正确的。

数字为 0 时消失。iOS 只有在允许通知之后才允许显示角标。不支持 Badging API 的浏览器则什么也不显示。

<a id="layouts"></a>
## 布局

布局取决于**窗口的宽度，而不是用户代理**，因此同一套代码可服务于手机、分屏中的 iPad、台前调度窗口，以及展开的折叠屏设备。

| 宽度 | 类别 | 效果 | 设备 |
| --- | --- | --- | --- |
| 小于 600 px | 紧凑 | 底部栏，菜单作为 **更多** 后面的抽屉，显示列表**或**记录（带有 *‹ 列表* / *‹ 任务*） | iPhone（320–440 px）、折叠的 iPhone Duo（466）、iPad 侧拉和 1/3 分屏（320–507） |
| 600 – 1023 px | 中等 | 侧边栏始终为图标栏；从 **720 px** 起列表和记录并排显示 | 竖屏 iPad（744–834）、1/2 和 2/3 分屏、展开的 iPhone Duo（竖握 626，横握 890）、横屏 iPhone |
| 1024 px 及以上 | 扩展 | 完整侧边栏（或您选择的图标栏），收件箱为三栏 | 横屏 iPad、台前调度窗口、桌面端 |

在能容纳两个窗格的地方，由盒子自身上的 CSS 容器查询来决定（`MasterDetail.tsx`）：**收件箱**（视图 | 列表 | 对话，逐步折叠）、**联系人**（列表 | 联系人）、**任务**（列表 | 任务，含标题、描述、截止日期和完成状态）。**商机**会在右侧以抽屉形式打开，让销售管道保持可见。更窄时，同样的页面一次只显示一个窗格。

**键盘。**在 iOS 上，屏幕键盘会缩小可视视口，但不会缩小布局视口。`viewport.ts` 测量两者的差值（`visualViewport`），设置 `--vv-h`/`--kb-h` 和 `data-keyboard="open"`；随后外壳会跟随可见部分，底部栏让开位置，输入框保持在按键上方，获得焦点的字段会滚动到可见位置。

**原生手感。**

| 主题 | 做法 |
| --- | --- |
| 刘海、灵动岛、主屏幕指示条 | 在外壳、顶栏、底部栏、抽屉、对话框、提示和浮动按钮上使用 `viewport-fit=cover` 和 `env(safe-area-inset-*)`。状态栏样式为 `default`：在浅色和深色下都保持可读（`black-translucent` 总是绘制白色文字，在浅色标题栏上会消失，也无法跟随主题）。 |
| `100vh` | 每个 `vh` 尺寸后面都紧跟一个 `dvh` 对应项（由测试保证），因为地址栏和主屏幕指示条会移动。 |
| 缩放 | 触屏上的字段为 16 px（iOS 会放大更小的字段）；**不会阻止双指缩放**（无障碍）。`touch-action: manipulation` 消除了双击延迟。 |
| 回弹 | 后面的页面从不回弹（`overscroll-behavior`）；滚动区域自行回弹。 |
| 下拉刷新 | 在已安装的应用中，在页面顶部向下拉会重新加载页面（有自己手势的页面除外：画布、看板、Wiki、编辑器；键盘弹出时也不生效）。 |
| 触摸 | 目标至少 44 px；没有灰色点按闪烁，而是按下状态；轻点后没有残留的 `:hover`；原本悬停时才淡入的操作按钮保持可见。 |
| 拖放文件 | 把文件拖到上传区域之外，不会再用该文件替换整个应用。 |

## iPad

- **分屏、侧拉、台前调度：**从 320 px 起的任何宽度都可用，没有设备检查。上述类别会在您拖动分隔线或调整窗口大小时切换；不会重新加载，也不会丢失任何内容。
- **外接键盘：**⌘K 跳转，⌘N 执行页面的主要操作（“+ 联系人”、“+ 商机”等），⌘B 侧边栏，⌘Z 撤销，⌘⏎ 发送/保存，Esc 关闭对话框、菜单或概览；**⌘/** 显示全部快捷键，**按住 ⌘ 一秒**显示简短列表（系统自带的“按住 ⌘”浮层不适用于网页应用）。收件箱有自己的按键（`?` 会列出它们）。Tab 键顺序跟随页面。
- **触控板和鼠标：**图标栏的悬停状态和提示，桌面端已有的右键菜单（画布），销售管道卡片和工单卡片的拖放，以及把文件拖入上传区域（画布、Wiki、视频工作室、媒体库）。
- **Apple Pencil：**使用标准字段，因此 **Scribble** 可在每个字段中把手写转为文字；画布通过 Pointer Events 绘制，并支持**笔压**（`pointerType: 'pen'`）。
- **分享面板：**在已安装的应用中，发票（*查看 / PDF* 旁的 *共享*）和导出（CSV 格式的报告、利润计算器）会通过系统的分享面板发送：邮件、信息、AirDrop、*存储到“文件”*。

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo 和其他折叠屏设备

iPhone Duo 是一款折叠屏 iPhone（2026）。下面的 CSS 视口来自**第三方**（webmobilefirst.com、screensize.io），他们表示 Apple 尚未公布浏览器的数值，请视为估计值；**布局不依赖于这些数值**：

| 状态 | 视口（CSS px，3×） | 类别 | 布局 |
| --- | --- | --- | --- |
| 折叠（5.4"） | 466 × 678 | 紧凑 | 手机：底部栏，单窗格 |
| 展开（7.6"），横握 | 890 × 626 | 中等 | 图标栏，列表与对话并排 |
| 展开，竖握 | 626 × 890 | 中等 | 图标栏，一次一个窗格（小于 720 px） |

**折叠和展开都不会丢失您的位置。**宽度类别在调整大小的同一帧内切换到 `<html>` 上；页面不会重新挂载：路由、滚动位置、打开的对话框、打开的菜单抽屉、已输入的文本、选区和焦点都会保留。有两个细节让只存在于某一种布局中的窗格也能做到这一点：无论显示哪一个，列表和记录都保持挂载（`MasterDetail`），而对话的阅读位置（折叠时由整个对话滚动，展开时由消息列表滚动）会按滚动高度的比例延续（`viewport.ts`）。`npm run ios:shots` 会在 466×678 → 890×626 → 466×678 的往返切换中检查所有这些内容。

**铰链。**如果浏览器报告了铰链信息（`visualViewport.segments`、`@media (horizontal-viewport-segments: 2)`、`env(viewport-segment-*)`），`html` 会获得 `data-segments="2"` 和 `--hinge-gap`，收件箱会让列表与第一个分区对齐，对话框也会避开间隙。目前 Safari 没有提供其中任何一项；布局并不需要它们。

两块屏幕都有启动画面和图标（`pwa-devices.ts` 中的 `iphone-duo-folded`、`iphone-duo-open`）。

<a id="offline-and-robustness"></a>
## 离线与稳健性

- **Service Worker**（`web/public/sw.js`）：只有当应用外壳所列的每个文件都已缓存时，才会从缓存提供外壳（只缓存一部分的外壳会启动成空白页）；带哈希的文件只有在内容与文件名相符时才会缓存；`/api` 的响应是离线回退，**每台设备限 80 条**，退出登录时清除；当还没有任何缓存时，会显示专门的页面（“您已离线”，深色模式，安全区域，*重试*）。
- **iOS 上的存储：**Safari 会在网站 7 天没有访问后删除由脚本写入的存储；**添加到主屏幕的应用不受此上限限制**（WebKit 的智能防跟踪），但磁盘已满时 iOS 仍可能清除存储。应用会请求持久存储（`navigator.storage.persist()`，iOS 17 及以上），保持缓存很小，并且从不依赖它们：缺少缓存只会让首次启动变慢，不会丢失数据（所有内容都在您的服务器上）。
- **启动保护**（`web/public/boot-guard.js`）：如果应用在 10 秒内没有启动，它会用一个简单的页面替换空白页（说明出了什么问题，提供 *刷新*、*清除离线数据*），位于安全区域内，并为允许错误报告的用户上报该问题。
- **相机和文件：**上传字段会列出其文件类型（`accept="image/png,image/jpeg,…"`），因此 iOS 会提供 *照片图库*、*拍照* 和 *文件*；刻意不设置 `capture` 属性，否则会强制打开相机并隐藏图库。
- **分享目标：**Web Share Target API（接收来自其他应用的分享）在 **Safari 中不可用**，因此 manifest 中没有 `share_target`。从 HyperLevel 向外分享是可行的（见上文）。

<a id="deep-links-what-ios-allows"></a>
## 深层链接：iOS 允许什么

- **通知**会打开已安装的应用（见上文）。
- **邮件、消息和其他应用中的链接会在 Safari 中打开，而不是在已安装的应用中。**iOS 对主屏幕网页应用没有通用链接，也没有链接捕获。指向 `/app/…` 的链接会在 Safari 中显示该页面；请在那里登录，或从主屏幕打开应用再进行导航。（安卓应用则可以打开这类链接。）
- **在应用内**，指向 `/app` 范围之外页面的链接，例如公开发票（`/i/…`）、预约页面、其他服务商的 OAuth 授权页面，会在带有 *完成* 按钮的小型应用内浏览器中打开。这就是 iOS 处理范围之外链接的方式；在已安装的应用中连接 Google 或 Microsoft 时可能会停在该窗口：请点击 *完成*，然后重新打开页面。

<a id="limits-compared-with-a-native-app"></a>
## 与原生应用相比的限制

| | iPhone/iPad 上的网页应用 | 原生应用 |
| --- | --- | --- |
| 安装 | Safari → 添加到主屏幕（有引导） | App Store |
| 推送 | iOS 16.4 及以上，已安装的应用，点一下即可允许；没有富媒体，锁屏上除两个按钮外没有其他操作 | APNs 提供的一切功能，重要提醒 |
| 小组件、Siri/快捷指令、实时活动、分享扩展、聚焦搜索 | **不支持** | 支持 |
| 后台工作 | 应用关闭时没有（推送会短暂唤醒 Service Worker） | 后台获取、定位、VoIP 通话 |
| 来自其他应用的链接 | 在 Safari 中打开 | 通用链接会打开应用 |
| 离线 | 外壳和最近的响应 | 应用存储的任何内容 |
| 电话通话 | 应用打开时使用浏览器电话；没有 CallKit | CallKit |
| 触感反馈 | 不可用 | 支持（刻意省略） |
| 生物识别 | 可使用通行密钥（Face ID/Touch ID）登录 | 支持 |
| 更新 | 下次启动时立即生效 | 通过应用商店 |

<a id="troubleshooting"></a>
## 故障排查

| 现象 | 原因与解决办法 |
| --- | --- |
| 分享面板里没有“添加到主屏幕” | 应用内置浏览器（Instagram、Gmail 等）：请在 Safari 中打开页面。旧版 iOS 上的无痕浏览标签页同样无法添加。 |
| 安装后，应用再次要求登录 | Safari 与主屏幕应用使用各自独立的 Cookie，请在应用内登录一次。 |
| 没有“开启通知” | 您仍在 Safari 中：请从主屏幕图标打开 HyperLevel。iOS 必须为 16.4 或更高版本。 |
| iOS 对话框从未出现 / “已屏蔽” | 权限曾被拒绝一次。请在 iOS **设置 → 通知 → HyperLevel**（或应用的名称）中允许。 |
| 测试通知能收到，但真实通知收不到 | 专注模式和 *通知 → 送达* 会隐藏它们；同时请检查选择了通知哪些内容（*我的账号*）。 |
| “重新连接设备” | iOS 替换了订阅。请点击该按钮；只需授予一次权限。 |
| 图标上没有数字 | 必须允许通知；未读为 0 时不显示。请检查 *我的账号 → iPhone & iPad*。 |
| 名称或图标仍是旧的 | iOS 在添加应用时读取它们：请移除应用后重新添加。 |
| 更新后白屏 | 启动保护会在 10 秒后显示一个页面；先点击 *刷新*，若仍无效再点击 *清除离线数据*。另外：完全关闭应用后重新打开。 |
| 键盘遮住了字段 | 请连同 iOS 版本一起反馈：布局跟随 `visualViewport`；第三方键盘有时会延迟报告其高度。 |
| 在 iPad 上布局像手机 | 窗口窄于 600 px（侧拉、窄分屏）：这是按设计采用的手机布局。 |

<a id="for-developers"></a>
## 面向开发者

| 部分 | 文件 |
| --- | --- |
| 设备表（CSS 尺寸 × 像素比，每种屏幕一行）、head 行、启动画面媒体查询 | `server/services/pwa-devices.ts`（无导入；构建会使用它） |
| Manifest、白标品牌、图标和启动画面的绘制 | `server/services/pwa-ios.ts` |
| 路由 `/pwa/icon/:kind.png`、`/pwa/splash/:w×h-:scheme.png`、`GET /api/app-badge`、`app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| 在构建时把 head 行写入 `index.html`（`<!--ios-head-->`） | `scripts/vite-ios-head.ts` |
| 检测、宽度类别、键盘、铰链 | `web/src/ios/platform.ts`、`viewport.ts` |
| 安装提示、推送步骤、角标、分享、快捷键、标签页 | `install.ts`、`push-flow.ts`、`badge.ts`、`share.ts`、`shortcuts.ts`、`tabs.ts` |
| 底部栏、安装卡片、设置卡片、快捷键面板、下拉刷新、列表 + 记录 | `TabBar.tsx`、`InstallSheet.tsx`、`IosAppCard.tsx`、`IosLayer.tsx`、`MasterDetail.tsx` |
| 样式 | `web/src/ios/ios.css`（外壳，随入口加载）、`ios-sheet.css`（懒加载） |
| 测试 | `tests/ios-pwa.test.ts`、`tests/ios-logic.test.ts`、`tests/service-worker-ios.test.ts`；浏览器运行：`npm run ios:shots` |

新增一种设备只需在 `IOS_DEVICES` 中加一行，head 行、允许的图片尺寸和测试都会随之更新。新增一个列表 + 记录页面只需 `<MasterDetail open={!!id} list={…} detail={…} />`；列表中的行可以带有 `.md-sub`，用于在窄列表中显示第二行。启动画面的尺寸有白名单（`SPLASH_SIZES`）：该路由无法被请求任意图片。

环境变量：`PGHL_PUSH_CONTACT`（推送联系方式，`mailto:` 或 `https:`）。仅此而已。
