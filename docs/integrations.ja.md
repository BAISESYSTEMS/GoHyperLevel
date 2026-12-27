[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · **日本語** · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# 連携：Zapier、Make、n8n、REST hooks、受信Webhook、HubSpotからのデータ移行、Lexware Office/sevDesk

HubSpotユーザーが「Apps & integrations」で使い慣れている機能をすべて、マーケットプレイスなしのセルフホストで利用できます。ライブステータス付きの概要は次のとおりです。

- **代理店 → 連携 → カタログ**：標準搭載のすべての連携（Stripe、Twilio、Meta/WhatsApp、Google/Microsoft、Googleプロフィール、Todoist、Postiz、OpenShorts（動画スタジオ）、Norman、Supabase、Anthropic、広告アカウント、SMTP/IMAP、MCP）に加え、Zapier、Make、n8n、REST hooks、受信Webhook、HubSpot/GHLからのデータ移行を、検索、カテゴリー、ステータス（セットアップ済み/未完了/未セットアップ/準備完了）、手順付きで表示します。サブアカウントごとの連携には「{y}件中{x}件のサブアカウントでセットアップ済み」と表示されます。これまでの設定カードは**セットアップ**にあります。モジュールは `app.services.catalogExtra` を通じて、ステータス確認を含む独自のエントリを追加できます（例：動画スタジオ）。
- **サブアカウント → アプリ**：現在のサブアカウント向けの同じカタログです。顧客のログインでは、代理店の設定は「代理店がセットアップします」としか表示されません。標準搭載の連携の下には、**Composio**（管理されたログイン付きの250以上のアプリ）の該当アプリが表示されます。さらに、*Composioアプリ*、*アプリイベント*、*AIとMCP*、*ダイレクト接続*（Slack/Discord、Notion、Google Sheets）の各タブがあります。詳しくは [docs/connectors.md](connectors.md) をご覧ください。

ステータスは既存のステータスエンドポイント（`GET /api/stripe`、`/api/telephony/settings`、`/api/settings/meta`、`/api/ai/settings`、`/api/ads/accounts`、`/api/agency/todoist` など）から取得します。外部APIは呼び出しません。API：`GET /api/integrations/catalog`（サブアカウント）、`GET /api/agency/integrations/catalog`（管理者のみ）。

## REST hooks

REST hookパターン（Zapierで一般的な方式）に沿った、オートメーションツール向けのインスタントトリガーです。ツールがトリガーごとに送信先URLを登録すると、HyperLevelは該当するすべてのイベントをそこへ `POST` で送ります。

| エンドポイント | 用途 |
| --- | --- |
| `GET /api/hooks/me` | 接続のテスト（サブアカウントの名前/ID） |
| `GET /api/hooks/triggers` | フィルター付きのトリガー |
| `GET /api/hooks/triggers/:key/sample` | サンプルデータ：直近30日間の実際のイベント3件、なければテンプレート（コンタクトのGDPR消去を行うと、そのサンプルと配信も削除されます） |
| `POST /api/hooks` | 購読：`{target_url, event, filters?, source?, label?}`（`hookUrl`/`url`/`targetUrl` も使えます）→ `id` と `secret` を持つ購読 |
| `GET /api/hooks`、`GET/PATCH/DELETE /api/hooks/:id` | 一覧、一時停止/再開（`{status: active\|paused}`）、フィルターの変更、購読解除 |
| `POST /api/hooks/:id/test` | サンプルを今すぐ配信 |
| `GET /api/hooks/deliveries`、`GET /api/hooks/deliveries/:id`、`POST /api/hooks/deliveries/:id/retry` | 配信ログ（30日間）、ペイロード/レスポンス付きの詳細、再送 |

**トリガー**（`event`）：`contact.created`、`contact.updated`、`contact.tagged`（フィルター `tag`）、`opportunity.created`（`pipeline_id`）、`opportunity.stage_changed`（`pipeline_id`、`stage_id`）、`opportunity.won`、`opportunity.lost`（`pipeline_id`）、`form.submitted`（`form_id`）、`appointment.booked`、`appointment.cancelled`（`calendar_id`）、`invoice.paid`、`product.purchased`（`product_id`）、`task.completed`、`message.inbound`（`channel`）、`call.missed`、`review.received`（自社、Google、[その他のプラットフォーム](reputation.md)。フィールド `source`）、`any`（すべてのイベント。任意で `events: [...]`）。

**ペイロード**：`{id, event, type, location_id, occurred_at, contact_id, contact, data}`。`id` は各イベントで同一です（重複排除用）。`contact` はコンタクト全体、`data` は元のデータです（例：`data.opportunity`、`data.appointment`、`data.invoice`）。

**配信**：ヘッダー `x-pghl-signature = sha256(secret + body)`（送信Webhookと同じ）に加え、`x-pghl-event`、`x-pghl-delivery`、`x-pghl-hook`、`x-pghl-attempt` を付けます。2xxは配信済みとみなします。ネットワークエラー、タイムアウト（10秒）、408、429、5xxは、1分後、5分後、30分後、2時間後、6時間後に再試行します（最大6回）。その他の4xxは最終結果です。**410 Gone** が3回続くと購読は無効化されます（一覧で再度有効化してください）。内部ネットワーク宛てのターゲットはブロックされます。

**アクション**（`POST /api/hooks/actions/<action>`。通常のREST APIを通じて、同じ権限、チェック、ログで内部的に実行されます）：`create_contact`、`update_contact`（`contact_id`/`email`/`phone`、`new_email` で指定）、`add_tag`、`remove_tag`、`create_opportunity`（パイプライン/ステージはIDまたは**名前**で指定）、`move_stage`、`create_task`、`add_note`、`send_message`、`create_invoice_draft`（`items: [{name, qty, price}]`。ユーロの税抜または `price_cents`）。メールアドレス/電話番号でコンタクトが見つからない場合、`add_tag`、`create_opportunity`、`create_task`、`add_note`、`send_message`、`create_invoice_draft` はコンタクトを作成します。**検索**：`GET /api/hooks/search/contacts?email|phone|q|id`、`GET /api/hooks/search/opportunities?contact_id|email|status|q|id`（各最大10件）。

認証：サブアカウントキー（`pghl_…`、設定 → APIとWebhook）または代理店キー（`pghla_…`）と `x-location-id` を使います。画面では**設定 → APIとWebhook**に、購読（ソースはZapier/Make/n8n/API、ステータス、最後のレスポンス）と配信ログが表示されます。

## Zapier

すぐに使えるプライベートアプリがリポジトリの `integrations/zapier/` にあります（Zapier Platform CLI）。アップロードするかどうかはご自身で決めてください。

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Zapierでの接続には、アドレス（例：`https://crm.example.com`）、APIキー、代理店キーの場合はサブアカウントIDが必要です。含まれるもの：17種類すべてのトリガー（インスタントトリガー）、10種類のアクション、「コンタクトを検索（なければ作成）」、「商談を検索」、そしてパイプライン、ステージ、タグ、フォーム、カレンダー、商品のドロップダウンリスト。詳細は [integrations/zapier/README.md](../integrations/zapier/README.md) をご覧ください。

## Make

JSON形式のカスタムアプリが `integrations/make/` にあります（base、connection、attach/detach付きの専用Webhook、インスタントトリガー、アクション、検索、RPC）。Makeの**Custom Apps**で作成し、各セクションを貼り付けてください：[integrations/make/README.md](../integrations/make/README.md)。

## n8n

インポート可能なテンプレートが `integrations/n8n/` にあります（Webhook、HTTP Request、手動トリガーの各ノードのみ）：購読の作成、イベントの受信、フォーム → 商談、受注 → 請求書の下書き、外部からのリード、不在着信 → 折り返し。n8nでのアクセス：ヘッダー認証「HyperLevel API」に `Authorization: Bearer pghl_…` を設定します。[integrations/n8n/README.md](../integrations/n8n/README.md)。

<a id="inbound-webhooks"></a>
## 受信Webhook

ワークフローのトリガー**「Webhook受信（フィールドマッピング付き）」**（`webhook.received`）は、「URLにWebhookを送る」ことしかできないツール（ショップ、Typeform、Calendly、自社サイトなど）向けです。

- このトリガーを持つワークフローにはそれぞれ、秘密のURL `https://<domain>/hooks/in/<token>` が付与されます（トリガー内でコピーできます。「新しいURL」を選ぶと、以前のURLは無効になります）。
- 直近5件のリクエストが**テストデータ**として保存されます（最長30日間）。「テストデータを待つ」を選ぶと、新しいリクエストがすぐに表示されます。**テストモード**ではリクエストを保存するだけで、ワークフローは開始しません。ワークフローが有効でない場合、URLは409を返します（テストデータは保存されます）。コンタクトのGDPR消去を行うと、そのメールアドレスまたは電話番号を含むテストデータも削除されます。
- **フィールドマッピング**：JSON内のパス（`customer.email`、`items.0.sku`、`order[0].id`）→ コンタクトのフィールド、カスタムフィールド（`custom.<key>`）、タグ、または「連絡停止」。「自動でマッピング」は名前からフィールドを提案し、「プレビュー」は保存せずに結果を表示します。マッピングがない場合、`email`、`phone`、`first_name`、`last_name`、`name`、`company` など、および `tags` は直接（または `contact` から）読み取られます。さらに、ワークフローごとに固定タグを設定できます。
- コンタクトはメールアドレス/電話番号で作成または統合され、その後ワークフローが開始します。ワークフロー内では、JSON全体を `{{webhook.…}}` として利用できます。
- **任意の署名**：「署名を必須にする」を選ぶとシークレットが生成されます（一度だけ表示され、暗号化して保存されます）。以降のすべてのリクエストには `X-Signature-256: sha256=<生のボディのHMAC-SHA256、16進数>` が必要です（`X-Hub-Signature-256`、`X-Pghl-Hmac` も使え、Base64も可）。ない場合は401になります。
- URLごとの**上限**：デフォルトは1分あたり60リクエスト（1〜600）で、超えると429になります。
- **再試行**：送信元が配信ID（`webhook-id`、`svix-id`、`Idempotency-Key`、`X-Webhook-Id`、`X-Delivery-Id`、`X-GitHub-Delivery`、`X-Shopify-Webhook-Id` など）を付けている場合、同じ配信がワークフローを開始するのは1回だけです（7日間）。再試行には `{ok: true, duplicate: true}` が返されます。IDがない場合は、すべてのリクエストが処理されます。

API（ログインまたはキー）：`GET/PUT /api/inbound-webhooks/:workflowId`（`{mapping: [{from, to}], tags, capture, rate_limit}`）、`POST …/secret`（`{enabled: false}` でオフ）、`POST …/rotate`、`POST …/preview`（`{capture_id?, payload?, mapping?}`）、`DELETE …/captures`。従来のトリガー「受信Webhook」（`/hooks/workflow/:id?key=`）も、同じ配信IDで再試行を検出し、メールアドレス、電話番号、名前のいずれもないリクエストは400で拒否します（以前は空のコンタクトが作成されていたためです）。

<a id="hubspot-import"></a>
## HubSpotインポート

**設定 → インポート → HubSpotから移行**で、HubSpotアカウントを現在のサブアカウントに取り込みます。

1. HubSpotで：Settings → Integrations → **Private Apps** → 「Create a private app」を選びます。スコープ（読み取り）：`crm.objects.contacts.read`、`crm.objects.companies.read`、`crm.objects.deals.read`、`crm.objects.owners.read`、`crm.schemas.contacts.read`、`crm.lists.read`、`tickets`、`sales-email-read`。
2. トークン（`pat-…`）を入力します。トークンは検証され（`/account-info/v3/details`）、**暗号化して**保存され、二度と表示されません。「接続解除」で削除されます。
3. 取り込む項目を選び、**テスト実行**を行います：HubSpot内の各項目の件数、インポート済み、新規の件数が表示されます。
4. **インポートを開始**：バックグラウンドで実行され、ステップごとの進捗とログが表示されます。「一時停止」と「再開」ができます（エラーやサーバー再起動の後も可。保存された位置から続行します）。

| HubSpot | HyperLevel |
| --- | --- |
| Owner | 同じメールアドレスのユーザー（コンタクト、商談、タスクの「担当者」用）。一致しない場合はログにメモを残します |
| Contact properties | カスタムフィールド（ご自身で作成したものすべてに加え、役職、ライフサイクルステージ、リードステータス、業種、都道府県、携帯電話）。選択値はプレーンテキストになります |
| Contacts | コンタクト（名前、メールアドレス、電話番号/携帯電話、会社、住所、Webサイト、誕生日、作成日、ソース「HubSpot」）。同じメールアドレスの既存コンタクトは統合されます |
| Companies | 会社モジュール（インストールされている場合。`app.services.companies`）。ない場合はコンタクトのフィールド「会社」に会社名を入れます |
| Deal pipelines + stages | 同じステージを持つパイプライン（後から追加したご自身のステージは保持されます） |
| Deals | 商談（金額、ステージ、ステージに基づく受注/失注、担当者）。コンタクトのない商談は件数に数えてスキップします |
| Notes | コンタクトのメモ（HTML → テキスト、元の日付） |
| Tasks | タスク（完了/未完了、期限、担当者） |
| Calls、e-mails、meetings | コンタクトのタイムラインのアクティビティ（`hubspot.call` など、元の日付） |
| Tickets | ヘルプデスクモジュール（インストールされている場合。`app.services.ticketsImport`）。ない場合はメモを残してスキップします |
| Contact lists | リスト名のタグ |

複数回実行できます。HubSpotのIDはすべて記憶され（`hubspot_ids`）、2回目以降は重複せずに更新されます。インポートされたコンタクトでは、ワークフローやWebhookは起動しません。HubSpotの制限：呼び出しの間に短い間隔を置きます。429の場合は `Retry-After` を待ち（ない場合は1秒、2秒、4秒…最大30秒、最大6回）、5xxも同様です。その後は実行が中断され、再開できます。ある項目のスコープがない場合（403）、その項目はメモを残してスキップされます。

API（画面にログインしている場合のみ）：`GET /api/import/hubspot`（トークンなしの接続、項目、直近のテスト実行とインポート）、`PUT/DELETE /api/import/hubspot/connection` `{token}`、`POST /api/import/hubspot/dry-run` `{parts}`、`POST /api/import/hubspot/start` `{parts}`（parts：`owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`）、`GET /api/import/hubspot/jobs[/:id]`、`POST /api/import/hubspot/jobs/:id/pause|resume`。

**会社/ヘルプデスクのモジュール向け**（インポートがそれらを使うためのフック）：`app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }`（代わりに `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})` も使えます）、および `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`。

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware OfficeとsevDesk：ライブ同期

請求書の発行（欠番のない番号、確定済みの書類、PDF、XRechnung）はHyperLevelが行い、会計ソフトにはそのコピーが自動で届きます。これまでは、一度きりの[データ移行](umzug.md)インポートと手動のリンク（`ghl_link_invoice`）しかありませんでした。

**場所：**サブアカウント → **アプリ → 会計**（連携カタログにも*Lexware Office（ライブ同期）*/*sevDesk（ライブ同期）*として表示されます）。サブアカウントごとに1つのプログラムです。

**接続：**

| プログラム | 入力するもの | 取得場所 |
| --- | --- | --- |
| Lexware Office（旧lexoffice） | Public APIのAPIキー | Lexware Office → *設定 → 拡張機能 → Public API*（ドイツ語：Einstellungen → Erweiterungen → Public API）→ キーを作成します（APIアクセスを含むプランが必要です） |
| sevDesk | APIトークン | sevDesk → *設定 → ユーザー*（ドイツ語：Einstellungen → Benutzer）→ 自分のユーザー → *APIトークン* |

キーは封印した状態で保存され（サーバーキーによるAES-256-GCM）、ブラウザーには返されません。ページには `…abcd` としか表示されません。**接続をテスト**は `GET /v1/profile`（Lexware）または `GET /SevUser`（sevDesk。担当者を設定していない場合、最初のユーザーがsevDeskの請求書の担当者になります）を呼び出します。

**実行される処理：**

1. 請求書またはクレジットノートが**確定**されます（手動、支払い時、取消請求書、Stripe経由、見積書から）。イベント `invoice.finalised` がキューに追加します。1つの書類とプログラムにつき、ジョブは1つです。イベントの重複、手動での転送、後からの変更によって2つ目のジョブが作られることはありません。
2. **顧客**がプログラム内で検索または作成されます。最初に保存済みのリンク、次にコンタクトのカスタムフィールドにある顧客番号（デフォルトのキーは `customer_number`。データ移行のインポートが入力します）、次にメールアドレスで検索し、見つからなければ新規顧客として作成します（担当者付きの会社、または個人。請求先住所、メールアドレス、電話番号、VAT ID）。Lexwareでは、代わりに*コレクティブ顧客*を使うこともできます。
3. **書類**：
   - **Lexware Office：**発行済みの伝票（`POST /v1/vouchers`、タイプ `salesinvoice` / `salescreditnote`）で、伝票番号にはHyperLevelの番号、請求日、サービス日、支払期限、税率ごとに1明細（税抜、税額、税率、計上カテゴリー。デフォルトは*収益* `8f8664a8-fd86-11e1-a21f-0800200c9a66`）を設定し、その後にHyperLevelのPDFを添付します（`POST /v1/vouchers/{id}/files`）。Lexwareは伝票を計上しますが、2通目の請求書は発行しません。最終請求書は、控除される前払い請求書を除いて計上されます。前払い請求書はすでに個別に計上済みだからです。
   - **sevDesk：**請求書（`POST /Invoice/Factory/saveInvoice`）で、HyperLevelの番号、すべての明細（税抜価格、税率、単位）、HyperLevelの課税区分に基づく税ルール（標準課税 → 1、輸出 → 2、EU域内供給 → 3、非課税 § 4 → 4、リバースチャージ → 5、小規模事業者 § 19 → 11。従来の `taxType` も併せて送信されます）、請求書タイプ `RE`/`TR`/`ER` を設定し、その後に*送信済みにする*（`PUT /Invoice/{id}/sendBy`、`VPDF` 指定。メールは送信されません）。クレジットノートと取消請求書は、HyperLevelの番号付きのsevDeskクレジットノート（`POST /CreditNote/Factory/saveCreditNote`）になります。
4. プログラム側のIDは**`invoice_links`**に保存されます（プロバイダー `lexware` / `sevdesk`）。請求書一覧にバッジが表示され、`ghl_list_invoices` もこれを返します。
5. 2時間ごと（および**支払いを同期**を押したとき）に、HyperLevelはプログラムに**リンク済みの未払い請求書**を問い合わせます（Lexware `GET /v1/payments/{id}`、sevDesk `GET /Invoice/{id}`）。HyperLevelが把握している分を超えて入金があった場合は、通常の支払いの流れ（`recordPayment`、ソース `lexware` / `sevdesk`、日付はプログラムの日付）で記録されます。請求書は*支払い済み*または*一部支払い済み*になり、`invoice.paid` がワークフローを開始し、会計処理が行われ、オンの場合はGoogle広告のオフラインコンバージョンも実行されます。

**二重処理なし：**書類ごとに1ジョブであることに加え、プログラム側のIDは発行された時点で保存され（ジョブも、作成済み、PDF添付済み、送信済みマーク済みのどこまで進んだかを記憶します）、再試行は最初からではなく続きから行われます。何かを作成する前に、HyperLevelはプログラム内で同じ番号の書類を検索し（`GET /v1/vouchers?voucherNumber=`、`GET /Invoice?invoiceNumber=`）、見つかればそれにリンクします。「作成済み」と「保存済み」の間で中断した実行もこれで対応できます。すでに別のプロバイダー（例：Norman）にリンクされている請求書はスキップされます。

**制限とエラー：**Lexwareはキーごとに毎秒2リクエストまで許可しており、HyperLevelはキーの呼び出しすべてをそれに合わせて間隔調整します（sevDeskは毎秒4回）。`429` の場合は `Retry-After` を待ちます。`5xx` と接続切れは、1回の実行内で待機を挟んで3回再試行され、その後は1分後、5分後、15分後、1時間後、3時間後、6時間後、12時間後に再試行し、それでも失敗するとジョブは停止します。キーが拒否された場合（`401/403`）や、書類がプログラムに拒否された場合（`400/406/422`）は、すぐに停止します。すべてページの**ログ**に記録され、停止したジョブには**もう一度試す**があり、ジョブが失敗している間はカタログのエントリが黄色になります。

**過去の請求書：**「過去の請求書を転送」は、日付以降の確定済みでどこにもリンクされていない請求書をキューに追加します（1回のクリックで200件）。

**オプション（マッピング）：**顧客の照合（検索または作成/Lexwareのコレクティブ顧客）、顧客番号を入れるカスタムフィールド、クレジットノートのオン/オフ、支払い同期のオン/オフ、Lexware：PDFの添付、計上カテゴリー、sevDesk：送信済みマーク、担当者（SevUserのID）、単位ID。*自動で転送*をオフにすると、キーを残したまま同期が一時停止します。

**（まだ）含まれないもの：**HyperLevelで記録した支払いはプログラムに送られません（プログラム側で計上するか、銀行インポートに任せてください）。プログラムで差し引かれた現金割引の残額は、HyperLevelでは未払いのままになります。プログラム側での変更や削除は反映されません。サブアカウントごとにプログラムは1つです。この連携は両プログラムの公開APIドキュメントに従っており、モックに対してテスト済みです。実際のアカウントで、請求書1件、クレジットノート1件、支払い1件をまず確認してください（特にsevDeskのメール検索 `GET /CommunicationWay`、クレジットノートのフィールド、リバースチャージ/非課税売上に対するLexwareの計上カテゴリー）。

API（サブアカウント、領域*設定*）：`GET /api/books-sync`（プロバイダー、オプション、ステータス、カウンター。キーなし）、`PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`、`DELETE /api/books-sync`、`POST /api/books-sync/test`、`GET /api/books-sync/jobs?status=`、`GET /api/books-sync/log`、`POST /api/books-sync/jobs/:id/retry`、`POST /api/books-sync/invoices/:id/push`、`POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`、`POST /api/books-sync/pull`。コード：`server/modules/books-sync.ts`（キュー、フック、ルート）、`server/services/books-sync-model.ts`（ペイロード、間隔調整、待機）、`server/services/books-sync-http.ts`（クライアント。テスト用フック `app.services.booksSyncFetch` / `booksSyncSleep`）。

<a id="openapi--api-reference"></a>
## OpenAPIとAPIリファレンス

- `GET /api/openapi.json`：公開REST APIとREST hooksのOpenAPI 3.1です（配信用の `webhooks` セクションを含みます）。Postman、Insomnia、n8n、コードジェネレーターなどで利用できます。
- `GET /api/docs.html`：Webページとして表示されるリファレンスで、当社がレンダリングします（CDNもスクリプトも使いません）。`/api/docs` 自体はすでにプロジェクトのドキュメントAPIであるため、`.html` が付いています。

どちらも手書きのルートカタログ（`server/services/openapi.ts`）から生成されます。ドキュメント化されたすべてのパスがルーターに存在することは、テストで確認されます。
