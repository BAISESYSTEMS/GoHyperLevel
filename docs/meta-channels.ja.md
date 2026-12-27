[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · **日本語** · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp、Messenger、Instagram

WhatsApp Business（Cloud API）、Facebook Messenger、Instagram Directは、メール、SMS、ライブチャットと並んで**会話**に直接届きます。サブアカウントごとに、専用の番号と、Instagramアカウント付きの1つまたは[複数のページ](#multiple-pages-and-instagram-accounts)を接続します。

- **受信トレイ：**すべての会話とメッセージにチャネルアイコンが付き、チャネルごとのフィルターがあります。画像、音声メッセージ、動画、ドキュメントはメッセージ内でそのまま表示され、位置情報は地図リンクになります。ステータスは*送信済み → 配信済み → 既読*（または理由付きの*失敗*）です。
- **返信：**入力欄に*WhatsApp*、*Messenger*、*Instagram*のタブが表示されます。24時間ウィンドウが開いているかどうかも入力欄に表示されます。ウィンドウ外のWhatsAppでは、承認済みの**テンプレート**を使用します（プレビューと差し込み項目の入力ができます）。
- **コンタクト：**WhatsAppの送信者は電話番号（E.164形式、コンタクトモジュールと同じ）で照合します。既存のコンタクトは再利用され、名前は変更されません。Messenger/Instagramの送信者は、Metaプロフィールの名前（Metaが公開している範囲）とタグ`messenger`または`instagram`が付いたコンタクトとして作成されます。PSID/IGSIDとコンタクトの対応はアプリが記憶します。
- **オートメーション：**トリガー「メッセージ受信」でチャネル*WhatsApp/Messenger/Instagram*を指定できます。アクションは**「WhatsApp送信」**です（24時間ウィンドウ内はテキスト、ウィンドウ外はテンプレート、または常にどちらか一方。`{{contact.first_name}}`などの差し込み項目も使えます）。「STOP」と届くと「連絡停止」に設定されます。
- **APIとMCP：**`POST /api/messages`で`channel: whatsapp|messenger|instagram`を指定します。テンプレートは`POST /api/messages/meta`で送信します。MCPツールは`ghl_send_message`（全チャネル）、`ghl_list_whatsapp_templates`、`ghl_send_whatsapp`です。

前提条件：HyperLevelが公開**https**アドレス（`PGHL_BASE_URL`）で到達できること。そうでないと、Metaはメッセージを配信できません。

<a id="1-create-the-meta-app"></a>
## 1. Metaアプリの作成

1. [business.facebook.com](https://business.facebook.com)でビジネスポートフォリオを用意します（上限を引き上げるには、後で認証を受けてください）。
2. [developers.facebook.com](https://developers.facebook.com/apps) → **アプリを作成**（Create app）→ ユースケース*その他（Other）*→ タイプ**ビジネス（Business）**を選び、ビジネスポートフォリオに紐付けます。
3. **アプリ設定（App settings）→ ベーシック（Basic）：****アプリシークレット**をコピーします。HyperLevelの**設定 → チャネル → アプリシークレット**に入力してください。入力しないと、HyperLevelはメッセージを一切受け付けません。配信はすべて署名`X-Hub-Signature-256`で検証されます。

## 2. WhatsApp Business

1. アプリで**製品を追加（Add product）→ WhatsApp**を選びます。**WhatsApp → API設定（API Setup）**で、自社の番号を追加します（試す場合はテスト用番号も使えます）。この番号は、通常のWhatsAppアプリで同時に使用していないものにしてください。
2. ここで**電話番号ID**（*Phone number ID*。電話番号そのものではありません）と**WhatsApp BusinessアカウントID**（*WhatsApp Business Account ID*）をコピーします。
3. **永続トークン**を作成します（API設定ページのトークンは24時間で失効します）。
   - ビジネス設定 → **ユーザー → システムユーザー（System users）** → *追加*（ロールは管理者）。
   - *アセットを割り当て*：アプリとWhatsAppアカウント（フルコントロール）。
   - *新しいトークンを生成*：アプリを選び、有効期限は**なし（Never）**、権限は`whatsapp_business_messaging`と`whatsapp_business_management`にします。
4. HyperLevelの**設定 → チャネル**で、電話番号ID、アカウントID、トークンを入力 → **保存** → **接続をテスト**（表示名、番号、品質評価が表示されます）。
5. **Webhook：**アプリの**WhatsApp → 設定（Configuration）→ Webhookを編集**で、**コールバックURL**（`https://<domain>/hooks/meta/<locationId>`）とHyperLevelの**検証トークン**を入力 → *検証して保存*。続いて、Webhookフィールド**`messages`**を購読します。
   別の方法として、HyperLevelの**「MetaでWebhookを購読」**を使うと、このWhatsAppアカウントにだけコールバックURLが設定され（Webhookの上書き）、アプリがそのアカウントに購読されます。それでも`messages`フィールドはアプリで購読する必要があります。
6. アプリを**ライブ**に切り替えます。開発モードでは、メッセージは登録済みのテスト用番号にしか届きません（エラー「not allowed to send to this number」）。
7. **WhatsApp Manager**で支払い方法を追加し、**テンプレート**を作成します（カテゴリはMarketing、Utility、Authentication）。承認済みのテンプレートは数分後にHyperLevelに表示されます（一覧は5分間キャッシュされます）。対応しているのは、テキストヘッダー、画像/動画/ドキュメントヘッダー（httpsリンク経由）、差し込み項目`{{1}}`または名前付きの`{{vorname}}`、そして返信、電話、リンクの各ボタンです。

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook MessengerとInstagram Direct

1. Facebookページはビジネスポートフォリオに属し、Instagramのプロアカウントはそのページにリンクされている必要があります。Instagramアプリで：**設定 → メッセージとストーリーズへの返信 → 連携ツール → メッセージへのアクセスを許可**。
2. アプリで**製品を追加 → Messenger**を選びます（Instagramの場合は、*Facebookログイン*付きの**Instagram**も追加します）。
3. **ページトークン：**ページをアセットとしてシステムユーザーに割り当て、`pages_messaging`、`pages_manage_metadata`、`pages_show_list`、Instagramの場合はさらに`instagram_basic`と`instagram_manage_messages`の権限でトークンを生成します（有効期限は*なし*）。
4. **ページID**（ページ → 基本情報 → ページの透明性）と**InstagramアカウントID**（Graph APIエクスプローラで`GET /<page-id>?fields=instagram_business_account`）、およびトークンをHyperLevelに入力します → 保存 → 接続をテスト。
5. **Webhook：****Messenger → 設定 → Webhooks**（オブジェクト*Page*）と、オブジェクト**Instagram**の両方に、同じコールバックURLと同じ検証トークンを入力します。フィールドは`messages`、`messaging_postbacks`、`message_deliveries`、`message_reads`です（任意で`message_reactions`）。
6. ページがアプリを購読する必要があります。HyperLevelの**「MetaでWebhookを購読」**がこれを行います（`POST /<page-id>/subscribed_apps`）。アプリのMessenger設定にある「ページを追加」でも行えます。
7. 不特定の人からのメッセージを受け取るには、アプリで`pages_messaging`と`instagram_manage_messages`の**アプリレビュー**（高度なアクセス権）が必要です。それまでは、アプリでロールを持つ人とだけ動作します。

名前はMetaプロフィール（`first_name/last_name`または`name/username`）から取得されます。権限がない場合、コンタクト名は「Messengerコンタクト」または「Instagramコンタクト」になり、名前を変更できます。

<a id="multiple-pages-and-instagram-accounts"></a>
## 複数のページとInstagramアカウント

1つのサブアカウントに、**複数のFacebookページ**（それぞれにリンクされたInstagramアカウント付き）を接続できます。例：支店やブランドごとに1ページ。**設定 → チャネル → ページとInstagramアカウント** → *+ 別のページ*で、ページID、必要に応じてInstagramアカウントID、そして**そのページの**トークンを入力します。*接続をテスト*ではすべてのページの名前とユーザー名が読み込まれ、*MetaでWebhookを購読*ではすべてのページが購読されます。

- **受信：**すべてのメッセージは、ページIDまたはInstagramアカウントID（Webhookの`entry.id`）によって正しいページに割り当てられます。同じアプリシークレットを使うサブアカウント間でも同様です。
- **受信トレイ：**ページが2つ以上ある場合、メッセージにはサブチャネルとしてページが表示されます（「Messenger · 北支店」、「Instagram · @brand」）。入力欄には、どのページから返信されるかが表示されます。
- **返信：**Facebookはページごとに別々の個人ID（PSID/IGSID）を割り当てます。HyperLevelは相手がどのページに書き込んだかを記憶し、**そのページのトークン**で返信します。ページを削除すると、そのコンタクトには返信できなくなります（エラー「… is no longer connected」）。
- **移行：**これまでの単一ページは、アップデート時に自動的に一覧の最初のページになり（移行`002-pages`）、そのコンタクトも引き続きこのページに割り当てられます。`PUT /api/settings/meta`のフィールド`page_id`、`page_token`、`ig_account_id`は、今までどおりこの最初のページを編集します。
- [Facebookからの口コミ](reputation.md)ではいずれか1つのページを選びます。[受信トレイのコメント](social-comments.md)には、コメントされた投稿のページのトークンで返信します。[コメントからDM](comment-to-dm.md)は最初のページで動作します。

<a id="comments-under-posts-comment-to-dm"></a>
## 投稿へのコメント（コメントからDM）

同じ接続は[コメントからDM](comment-to-dm.md)にも使われます。Instagramの投稿、リール、またはFacebookの投稿のコメントにキーワードが含まれると、HyperLevelが公開で返信し、リンク付きのメッセージを非公開で送信します。そのためには、Webhookでさらに、Instagramの`comments`とページの`feed`を購読し（*コメントからDM*ページの*コメントを購読*ボタンでAPI経由で行えます）、権限`instagram_manage_comments`、`pages_manage_engagement`、`pages_read_engagement`、`pages_manage_metadata`も必要です。他人のアカウントでは、アプリに高度なアクセス権（アプリレビュー）が必要です。詳細はガイドをご覧ください。

<a id="one-meta-app-for-several-sub-accounts"></a>
## 複数のサブアカウントで1つのMetaアプリを使う

Metaアプリでは、製品ごとにコールバックURLを**1つ**しか設定できません。方法は2つあります。

- **クライアントごとに別のアプリ**：それぞれが自分の`…/hooks/meta/<locationId>`を入力します。
- **代理店用の1つのアプリ**：すべてのサブアカウントに**同じアプリシークレット**を入力し、アプリにはそのうちいずれか1つのサブアカウントのコールバックURLを設定します。HyperLevelは、電話番号ID、ページID、またはInstagram IDによって、各メッセージを正しいサブアカウントに割り当てます（同じアプリシークレットを持つサブアカウントの間のみ）。WhatsAppでは、「MetaでWebhookを購読」がWhatsAppアカウントごとに専用のアドレスを設定します。

どのサブアカウントにも属さないIDへのメッセージは無視されます。その旨は**設定 → チャネル**に表示されます。

<a id="24-hour-window-and-costs"></a>
## 24時間ウィンドウと料金

- **ウィンドウ：**自由なテキストを送信できるのは、コンタクトの最後のメッセージから24時間以内に限られます。WhatsAppでは、ウィンドウ外（および最初のメッセージ）には**承認済みテンプレート**だけが使えます。MessengerとInstagramは、ウィンドウ外では何も送信できません（メッセージタグはここでは未対応です）。HyperLevelは送信前にこれを確認し、状態を入力欄に表示します。
- **WhatsAppは有料です：**Metaは、テンプレートに対してカテゴリ（Marketing、Utility、Authentication）と受信者の国に応じて課金します。以前は24時間の会話ごとでしたが、現在はテンプレートメッセージごとです。ウィンドウ内の返信は現在無料です。最新の料金は[WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing)をご覧ください。MessengerとInstagramは無料です。

<a id="what-the-app-stores"></a>
## アプリが保存する内容

- IDは平文で保存され、**トークンとアプリシークレットは暗号化**されます（データフォルダーにあるサーバーキーによるAES-256-GCM）。これらがブラウザーに返されることはありません。サーバーキーを変更した場合は、トークンを入力し直す必要があります。
- メッセージは通常のメッセージテーブルに保存されます（`channel` = `whatsapp`/`messenger`/`instagram`）。Metaのメッセージはそれぞれ1回だけ保存されます（Metaはエラー時に複数回配信します）。
- メディアは参照としてのみ保存されます。WhatsAppのファイルは、表示したときにだけHyperLevelがGraph API経由で取得します（Metaは30日間保持します）。Messenger/Instagramの添付ファイルはMetaのCDNリンク経由です。その際、トークンはMeta自身のサーバーにしか送られません。
- WhatsApp Businessアプリ、Meta Business Suite、Instagramで直接書いたメッセージは表示されません（Metaは送信しないか、「エコー」としてのみ送信し、これは無視されます）。

<a id="troubleshooting"></a>
## トラブルシューティング

| メッセージ | 原因 |
| --- | --- |
| Meta：「Callback URL could not be verified」 | 検証トークンのコピーミス、httpsでアドレスに到達できない、またはプロキシが`/hooks/`をブロックしている |
| 受信メッセージがない、「まだ何も受信していません」 | フィールド`messages`が未購読、ページが未購読、アプリが開発モード |
| サーバーログに401「Invalid signature」 | HyperLevelのアプリシークレットがアプリと一致していない |
| 「Access token invalid or expired」 | 短期トークンが使われています。永続的なシステムユーザートークンを入力してください |
| 「Outside the 24-hour window」 | テンプレートを送信するか、コンタクトからの書き込みを待ってください |
| 「Recipient is not allowed as a test number」 | アプリがまだ開発モードです |
| 「…to unknown ID … ignored」 | 設定の電話番号ID/ページID/Instagram IDを確認してください |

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

その他のエンドポイント：`GET /api/messages/meta/status?contact_id=`（チャネル、受信者、ウィンドウの状態、`via` = 返信に使うページ）、`GET /api/messages/meta/media/:messageId`（受信メッセージのファイル）、`GET/PUT/DELETE /api/settings/meta`（`pages`付き）、`GET/POST /api/settings/meta/pages`（`{page_id, ig_account_id, page_token}`）、`PATCH/DELETE /api/settings/meta/pages/:id`、`POST /api/settings/meta/test`、`POST /api/settings/meta/subscribe`、`GET /api/conversations?channel=whatsapp`。公開：`GET/POST /hooks/meta/:locationId`（MetaのWebhook）。
