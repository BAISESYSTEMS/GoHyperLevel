[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · **日本語** · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# メールデザイナー（ドラッグ＆ドロップ）

> **テンプレートギャラリー**に、ドイツ語のテンプレートが60種類用意されています。A/Bテスト、セグメント、到達率については[メールマーケティング](email-marketing.md)をご覧ください。

GoHighLevelと同じように、メールをデザインできます。左側のブロックをキャンバスにドラッグし、右側で調整すれば完了です。メールデザイナーは次の場所から使えます。

- **キャンペーン** → キャンペーンを開く → *コンテンツ* → **メールデザイナーでデザイン**
- **キャンペーン → テンプレート** → テンプレート（メール）→ **メールデザイナーでデザイン**
- **オートメーション** → ステップ **メール送信** → **メールデザイナーでデザイン**

[シンプルモード](theming.md#einfach-modus)では、ブロックの配置、余白、色、文字サイズ（ボタンでは色、角の丸み、全幅も、画像では幅も）、セクションの背景と余白、メール全体の見た目が**表示**にまとめられています。初期値と異なる設定があると自動的に開きます。

テキストメールやHTMLメールはこれまでどおり使えます。*テキストで書く*を選ぶと、デザインをオフに戻せます。認証情報は不要です。メールは**設定 → メールとSMS**で設定した送信方法で配信されます（SMTPがない場合、メールは保存されるだけです）。

<a id="using-the-designer"></a>
## デザイナーの使い方

| エリア | 内容 |
| --- | --- |
| 左：ブロック | **レイアウト**（1、2、3列のセクション）、**コンテンツ**：見出し、テキスト、画像、ボタン、区切り線、スペース、SNS、動画、HTML、フッター。ドラッグして配置します（タップすると選択中の要素の後ろに挿入されます）。**マイセクション**：保存して再利用できるセクション。**テンプレート**：スターターテンプレート6種類（ニュースレター、オファー、イベント招待、口コミのお願い、ようこそ、シンプルな手紙）。 |
| 中央：キャンバス | ブロックを移動できます（列やセクションをまたいでも可能）。セクションはハンドルをドラッグして動かします。ブロックやセクションのツールバーには、上へ、下へ、複製、削除があります。 |
| 右：設定 | ブロックごとに内容と見た目（余白、配置、色、文字サイズ）、セクションごとに列の比率（50/50、33/67、67/33、33/33/33）、背景、内側の余白を設定します。何も選択していないときは、幅（初期値600 px）、背景、コンテンツの色、フォント、テキストとリンクの色、プレビューテキスト（プリヘッダー）、チェック（エラーとヒント）を設定します。**差し込み項目を挿入**を使うと、カーソル位置に`{{contact.first_name}}`などが入ります。 |
| 上部 | 件名、元に戻す／やり直し（Ctrl+Z / Ctrl+Y）、デスクトップ／スマートフォン、**プレビュー**（サンプルデータ「Max Mustermann」を使用）、**テキスト**（テキスト版）、**テスト**（1件のアドレスへのテストメール。件名に`[TEST]`が付きます）、保存。✕またはEscで閉じます。Delで選択中のブロックを削除します。 |

テキストブロックでは、**太字**（`**bold**`）、*斜体*（`*italic*`）、リンク（`[text](https://…)`）、リスト（行頭が`- `または`1. `の行）を使えます。ツールバーから挿入できます。画像はアップロード済みのファイルから選ぶか、アドレスで指定します。動画ブロックにはサムネイルが表示され（YouTubeは自動）、クリックすると動画にリンクします。

**フッター：**会社名、住所（初期値は*設定 → 会社*の`{{location.address}}`）、注意書き、配信停止リンク、任意の**設定リンク**を設定します。設定リンクの文言は自由に決められます。自分で入力しない場合は、[設定センター](consent.md)がリンクされているかぎり、送信時に「Abmelden」（配信停止）の隣へ「Einstellungen」（設定）が追加されます。**キャンペーンではフッターが必須です**。フッターがない場合や住所がない場合は、送信が始まりません。テンプレートやワークフローのメールでフッターがないときは、会社名、住所、配信停止リンクを含む小さなフッターが自動的に追加されます。

<a id="what-happens-when-you-save"></a>
## 保存したときの動作

デザインは、テキストとは別にJSON（`design`）として保存されます。**サーバー**が、これを次の2つに変換します。

- 完成したHTML（`body`、`is_html = 1`）：インラインスタイルのテーブルレイアウト、Outlook用ボタン（VML）、スマートフォンでは縦に並ぶ列、ダークモード対応、代替テキスト、エスケープ済みのテキスト、`http(s)`・`mailto:`・`tel:`のリンクのみ、スクリプト・フォーム・iframeを含まないHTMLブロック
- テキスト版（`body_text`）：デザインから生成されます（リンクは「text (address)」、ボタンは「label: address」の形式）。

差し込み項目はHTMLの中に残り、送信時に宛先ごとに置き換えられます（値はHTMLに対して安全な形になります）。個別の配信停止リンクは、保存されたHTMLでは`%%unsubscribe_url%%`として保持され、送信時に埋め込まれます。テキストでは`{{unsubscribe_url}}`で自分でリンクできます。開封・クリックの計測とトリガーリンクは、他のメールと同じように動作します。

サーバー側でレンダリングするため、API、MCP、ワークフローは常に完成したHTMLを送信します。デザインについて何も知る必要はありません。

## API

`POST /api/templates`、`PATCH /api/templates/:id`、`POST /api/campaigns`、`PATCH /api/campaigns/:id`、およびワークフローのステップ`send_email`（`steps`内）のフィールドです。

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

- ブロックの種類：`heading`（`text`、`level` 1〜3）、`text`（`text`）、`image`（`src`、`alt`、`href`、`width`）、`button`（`label`、`href`、`background`、`textColor`、`radius`、`fullWidth`）、`divider`（`color`、`thickness`、`width` %）、`spacer`（`height`）、`social`（`variant: icons|text`、`items: [{network, url}]`、ネットワーク：facebook、instagram、linkedin、x、youtube、tiktok、whatsapp、website、email）、`video`（`url`、`thumbnail`、`caption`、`alt`）、`html`（`html`）、`footer`（`company`、`address`、`text`、`unsubscribeLabel`）。ブロックごとの`style`：`paddingY`、`paddingX`、`align`、`color`、`background`、`fontSize`。
- 値がない項目には初期値が入ります。色は`#rgb`または`#rrggbb`の形式で指定します。数値は範囲内に丸められます。未知のブロックの種類は400になります。
- レスポンスには、`design`（整形済み）、`body`（HTML）、`body_text`が含まれます。`design: null`を指定すると、通常のメールに戻ります。`design`なしで新しい`body`を送った場合も、デザインは破棄されます。
- `GET /api/templates/:id`は、デザインを含むテンプレートを返します。

デザイナー周辺のエンドポイントです。

| エンドポイント | 用途 |
| --- | --- |
| `GET /api/email-builder/starters` | スターターテンプレート `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML、テキスト、チェック結果`issues: [{level: error\|warning, text}]`（保存はしません） |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | テストメール（差し込み項目はサンプルまたはコンタクトのデータで置き換えられます。10分間に最大20件） |
| `GET/POST /api/email-builder/sections`、`DELETE /api/email-builder/sections/:id` | 保存したセクション `{name, section}` |

MCP：`ghl_list_email_templates`（テンプレートとスターターテンプレート）と`ghl_save_email_template`（`name`、`subject`、`body`、`design`、`starter`のいずれか）。

権限：すべて*キャンペーンとテンプレート*の権限に含まれます。スターターテンプレートとセクションは、サブアカウントのすべてのログインユーザーが読み取れます（ワークフローエディターを含みます）。
