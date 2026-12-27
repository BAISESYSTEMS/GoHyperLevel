[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · **简体中文**

<a id="email-designer-drag--drop"></a>
# 邮件设计器（拖放）

> **模板库** 中有 60 个现成的德语模板；A/B 测试、分群和送达率请见[邮件营销](email-marketing.md)。

设计邮件的方式与 GoHighLevel 一样：把区块拖到左侧的画布上，在右侧调整，即可完成。邮件设计器可在以下位置使用：

- **营销活动** → 打开某个营销活动 → *内容* → **使用邮件设计器设计**，
- **营销活动 → 模板** → 模板（邮件）→ **使用邮件设计器设计**，
- **自动化** → 步骤 **发送邮件** → **使用邮件设计器设计**。

在[简单模式](theming.md#einfach-modus)下，区块的对齐方式、间距、颜色和字号（按钮还包括颜色、圆角和全宽，图片还包括宽度）、分区的背景和间距，以及整封邮件的外观都在 **外观** 下，只要与默认值不同就会展开。

纯文本或 HTML 邮件仍与以前一样可用；*以文本编写* 可以再次关闭设计。无需任何凭据，邮件通过 **设置 → 邮件与短信** 中设置的发送方式发出（未设置 SMTP 时，邮件只会被保存）。

<a id="using-the-designer"></a>
## 使用设计器

| 区域 | 功能 |
| --- | --- |
| 左侧：区块 | **布局**（含 1、2 或 3 列的分区），**内容**：标题、文本、图片、按钮、分隔线、间距、社交媒体、视频、HTML、页脚。可拖动（或点按 = 插入到所选内容之后）。**我的分区**：已保存、可重复使用的分区。**模板**：6 个入门模板（新闻简报、优惠、活动邀请、评价请求、欢迎、简洁信函）。 |
| 中间：画布 | 移动区块（也可在列与分区之间移动），通过手柄拖动分区；区块或分区上的工具栏：上移、下移、创建副本、删除。 |
| 右侧：设置 | 每个区块有其内容和外观（间距、对齐方式、颜色、字号），每个分区有列的划分（50/50、33/67、67/33、33/33/33）、背景和内边距。未选择任何内容时：宽度（默认 600 px）、背景、内容颜色、字体、文字和链接颜色、预览文本（Preheader）以及检查（错误与提示）。**插入占位符** 会在光标处插入 `{{contact.first_name}}` 等占位符。 |
| 顶部 | 主题、撤销/重做（Ctrl+Z / Ctrl+Y）、桌面端/手机、**预览**（使用示例数据“Max Mustermann”）、**文本**（文本版本）、**测试**（向某个地址发送测试邮件，主题带 `[TEST]`）、保存，✕ 或 Esc 关闭。Del 删除所选区块。 |

文本区块支持 **粗体**（`**bold**`）、*斜体*（`*italic*`）、链接（`[text](https://…)`）和列表（以 `- ` 或 `1. ` 开头的行），工具栏可直接插入。图片来自已上传的文件（或通过地址）；视频区块显示一张链接到视频的缩略图（YouTube 会自动获取）。

**页脚：** 公司名称、地址（默认为 *设置 → 公司* 中的 `{{location.address}}`）、提示文字、退订链接，以及可选的 **偏好设置链接**（文字由您决定；若不单独填写，只要已关联[偏好中心](consent.md)，发送时会在“Abmelden”（退订）旁边加上“Einstellungen”（设置））。**营销活动必须有页脚**，没有页脚或没有地址时，发送不会开始。如果模板或工作流邮件中缺少页脚，会自动附加一个包含公司、地址和退订链接的小页脚。

<a id="what-happens-when-you-save"></a>
## 保存时会发生什么

设计会与文本一起以 JSON（`design`）保存。**服务器** 会将其转换为：

- 成品 HTML（`body`，`is_html = 1`）：带内联样式的表格布局、Outlook 按钮（VML）、在手机上堆叠的列、深色模式提示、替代文字、已转义的文本、仅限 `http(s)`、`mailto:` 和 `tel:` 链接，以及不含脚本/表单/iframe 的 HTML 区块，
- 文本版本（`body_text`），由设计生成（链接显示为“文字（地址）”，按钮显示为“按钮文字：地址”）。

占位符保留在 HTML 中，只在发送时按收件人替换（值已做 HTML 安全处理）。个人退订链接在保存的 HTML 中存为 `%%unsubscribe_url%%`，发送时再填入；在文本中，您可以用 `{{unsubscribe_url}}` 自行添加该链接。打开/点击跟踪和触发链接的工作方式与其他所有邮件相同。

由于由服务器渲染，API、MCP 和工作流发送的始终是成品 HTML，它们无需了解任何关于设计的内容。

## API

以下字段用于 `POST /api/templates`、`PATCH /api/templates/:id`、`POST /api/campaigns`、`PATCH /api/campaigns/:id`，以及工作流步骤 `send_email`（在 `steps` 中）：

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- 区块类型：`heading`（`text`，`level` 1–3）、`text`（`text`）、`image`（`src`、`alt`、`href`、`width`）、`button`（`label`、`href`、`background`、`textColor`、`radius`、`fullWidth`）、`divider`（`color`、`thickness`、`width` %）、`spacer`（`height`）、`social`（`variant: icons|text`，`items: [{network, url}]`，平台：facebook、instagram、linkedin、x、youtube、tiktok、whatsapp、website、email）、`video`（`url`、`thumbnail`、`caption`、`alt`）、`html`（`html`）、`footer`（`company`、`address`、`text`、`unsubscribeLabel`）。每个区块的 `style`：`paddingY`、`paddingX`、`align`、`color`、`background`、`fontSize`。
- 缺失的值会使用默认值，颜色必须是 `#rgb`/`#rrggbb`，数值会被限制在有效范围内；未知的区块类型 → 400。
- 响应包含 `design`（已整理）、`body`（HTML）和 `body_text`。`design: null` 会切换回普通邮件；如果提交了新的 `body` 而没有 `design`，设计同样会被丢弃。
- `GET /api/templates/:id` 返回包含其设计的模板。

围绕设计器的接口：

| 接口 | 用途 |
| --- | --- |
| `GET /api/email-builder/starters` | 入门模板 `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML、文本和检查结果 `issues: [{level: error\|warning, text}]`，不保存 |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | 测试邮件（占位符用示例数据或联系人数据填充，每 10 分钟最多 20 封） |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | 已保存的分区 `{name, section}` |

MCP：`ghl_list_email_templates`（模板和入门模板）以及 `ghl_save_email_template`（`name`、`subject`、`body` 或 `design` 或 `starter`）。

权限：均在 *营销活动与模板* 之下；入门模板和分区可由该子账户的所有登录用户读取（包括工作流编辑器）。
