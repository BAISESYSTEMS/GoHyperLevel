[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · **日本語** · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# メールボックス同期：GmailとOutlook / Microsoft 365

HyperLevelは、GoogleとMicrosoftの公式API（Gmail API、Graph）を使って、メールボックスと**ネイティブに連携**できます。
IMAPもSMTPパスワードも不要です。（従来の[IMAP同期](self-hosting.md#connect-an-e-mail-mailbox-gmail)は、それ以外のプロバイダー向けに引き続き利用できます。）

- **受信トレイ、送信済みメール、下書き**が会話とメッセージになります。コンタクトはメールアドレスで照合され、スレッド、添付ファイル、ラベル/フォルダー、既読・スター・アーカイブの状態も一緒に取り込まれます。
- **双方向：** HyperLevelでアーカイブ、ラベル付け、既読/未読の切り替え、スター付けをすると、Gmail/Outlookにも反映されます。逆も同様です。下書きも、どちらの側でも作成、編集、送信、削除ができます。
- **HyperLevelから自分のメールボックスで返信**できます。同じスレッドに返信され（Gmailは`threadId`と`In-Reply-To`/`References`、Graphは`createReply`）、署名、添付ファイル、下書き、**送信予約**にも対応しています。
- 可能な場合は**プッシュ**（Gmail → Cloud Pub/Sub、Graph変更通知）を使い、それ以外は3分ごとにポーリングします。
- **ワークフローのメール**は、任意で接続済みのメールボックスから送信できます（プロバイダー「接続済みメールボックス」）。
- HyperLevel Agent、Claude、Codex向けの**MCPツール**：`ghl_mailbox_list`、`ghl_mail_search`、`ghl_mail_draft`、`ghl_mail_send`。

目次：[セットアップ](#setup-for-the-agency-once) · [接続](#connecting-a-mailbox) · [同期の仕組み](#how-the-sync-works) ·
[送信](#sending-and-drafts) · [プッシュ](#push-notifications) · [ポリシーと審査](#google-restricted-scopes-and-what-to-do-about-them) ·
[Microsoftの同意](#microsoft-permissions-and-admin-consent) · [セキュリティ](#security-and-privacy) · [APIとMCP](#api-and-mcp) ·
[トラブルシューティング](#troubleshooting) · [開発者向け](#for-developers)

<a id="setup-for-the-agency-once"></a>
## 代理店のセットアップ（初回のみ）

メールボックスの接続には、代理店のGoogleおよびMicrosoft OAuthアプリを再利用します（**代理店 → 連携 → セットアップ →
GoogleとMicrosoft（OAuth）**、または`PGHL_GOOGLE_CLIENT_ID/SECRET`、`PGHL_MS_CLIENT_ID/SECRET/TENANT`）。カレンダー同期がすでに動作している場合、
**リダイレクトURIはすでに登録済み**です。メールでも同じものを使います。追加するのは次の内容です。

<a id="redirect-uris-to-register"></a>
### 登録するリダイレクトURI

| 場所 | URI |
| --- | --- |
| Google Cloud Console → 認証情報 → 自分のOAuthクライアント（タイプ*ウェブアプリケーション*）→ *承認済みのリダイレクトURI* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → アプリの登録 → 認証 → プラットフォーム*Web* → *リダイレクトURI* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

本番の代理店ドメイン（ホワイトラベル）がある場合は、そのアドレスが同じカードに2つ目のURIとして表示されます。両方を登録してください。
フローは、ログインしているアドレスに戻ります。ブラウザーがそれ以外を呼び出すことはありません。

**プッシュ**（任意、後述）の場合のみ、サーバー間のアドレスがあります。これらはリダイレクトURIでは*ありません*。

| 用途 | URL |
| --- | --- |
| Gmail Pub/Subのプッシュエンドポイント | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail`（設定カードには秘密キーを付けた形で表示されます） |
| Graph変更通知 | `https://<PGHL_BASE_URL>/hooks/mailbox/graph`と`…/graph/lifecycle`（メールボックスごとに自動作成されます） |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google：APIを有効にしてスコープを追加する

1. OAuthアプリのGoogle Cloudプロジェクトで、**APIとサービス → ライブラリ → Gmail API → 有効にする**を選択します。（プッシュを使う場合は
   *Cloud Pub/Sub API*も有効にします。）
2. **OAuth同意画面 → データアクセス（スコープ）：**次を追加します。
   - `…/auth/gmail.modify`（読み取り、ラベル付け、アーカイブ、下書き、送信。完全削除以外のすべて）
   - `…/auth/gmail.send`
   - `…/auth/gmail.readonly`（*読み取り専用*のアクセスレベルでのみ必要）
   - さらに`openid`と`email`（カレンダー/SSOのためにすでに追加済み）
3. アプリの公開方法を決めます。重要な点なので、[後述](#google-restricted-scopes-and-what-to-do-about-them)をご覧ください。

HyperLevelは、接続時に、選択された**アクセスレベル**に必要なスコープだけを要求します。

| アクセスレベル | Gmailのスコープ | Microsoft Graphのスコープ（委任） |
| --- | --- | --- |
| **フル**：読み取り、送信、管理 | `gmail.modify`、`gmail.send` | `Mail.ReadWrite`、`Mail.Send`、`offline_access` |
| **読み取り専用**：同期のみ。変更も送信もしません | `gmail.readonly` | `Mail.Read`、`offline_access` |
| **送信専用**：同期なし（ワークフローのメール用） | `gmail.send` | `Mail.Send`、`offline_access` |
| 共有メールボックス（Microsoft） | – | `.Shared`版：`Mail.ReadWrite.Shared`、`Mail.Send.Shared`（または`Mail.Read.Shared`） |

Googleの同意画面では、個々の権限のチェックを外せます。必要な権限が欠けている場合、HyperLevelは付与を取り消し、すべての権限を付けて再度接続するよう求めます。

<a id="microsoft-app-registration"></a>
### Microsoft：アプリの登録

カレンダーで使っているものと同じEntraのアプリ登録で、**APIのアクセス許可 → Microsoft Graph → 委任されたアクセス許可**
から`Mail.ReadWrite`、`Mail.Send`を追加します（共有メールボックスの場合は`Mail.ReadWrite.Shared`、`Mail.Send.Shared`、
読み取り専用アクセスの場合は`Mail.Read`も追加します）。`offline_access`、`openid`、`email`はすでに追加されています。詳しくは
[Microsoftのアクセス許可と管理者の同意](#microsoft-permissions-and-admin-consent)をご覧ください。

<a id="connecting-a-mailbox"></a>
## メールボックスの接続

**設定 → メールとSMS → メールボックスを接続（Gmail / Outlook）。**次を選択します。

- **プロバイダー**（Gmail / Google Workspace、Outlook / Microsoft 365。Outlookでは、アカウントで開ける**共有メールボックス**のアドレスを任意で指定できます）
- **対象：***このサブアカウント*（そのサブアカウントのチーム全員が使います。設定セクションの権限が必要です）、または
  *自分のみ（個人）*（自分だけが使える**個人用**メールボックス）
- **アクセスレベル**（フル、読み取り専用、送信専用）

GoogleまたはMicrosoftに移動して同意すると、元の画面に戻ります。最初のインポートはバックグラウンドで実行されます（「インポート中」）。
1つのサブアカウントに複数のメールボックスを接続できます。個人用も複数接続できます。同じアカウントを再度接続した場合、
メールボックスとそのすべての設定は維持され、トークンだけが置き換えられます。

| | サブアカウントのメールボックス | 個人用メールボックス |
| --- | --- | --- |
| メールの保存先 | 常にそのサブアカウント | **ルール**で指定したサブアカウント（最初に一致したルールが優先。任意でデフォルトのサブアカウントを指定でき、それ以外は**インポートされません**） |
| 利用できる人 | サブアカウントで*会話*の権限を持つ全員（読み取り、返信、アーカイブ、ラベル付け）。管理には*設定*の権限が必要です | 所有者のみ。ブラウザーまたはアプリからのみ利用でき、**APIキー、代理店キー、MCPからは利用できません** |
| ルールの対象 | – | 所有者が利用できるサブアカウントのみ（保存時と同期のたびに確認されます） |

個人用メールボックスは、ルールまたはデフォルトのサブアカウントを追加するまで**何も**インポートしません。そのため、私的なメールが誤ってCRMに入ることはありません。
個人用メールボックスから取り込まれたメールは、保存先のサブアカウントから見えます（そのサブアカウントのCRMデータになるためです）が、
プロバイダー側で変更できるのは所有者だけです。

<a id="settings-per-mailbox"></a>
### メールボックスごとの設定

メールボックスカードの*設定*：名前、署名、**同期期間**（30日から1年、デフォルトは90日）、**フォルダー/
ラベルの選択**、送信者フィルター（すべての送信者、または既存のコンタクトのみ）、Gmailのプロモーションとソーシャルのカテゴリをスキップするかどうか、
新着メールでワークフローを開始できるかどうか、**開封とクリックを追跡**（デフォルトはオフ。後述）、
ルーティングルール、プッシュの状態、*すべて再取得*。
フォルダーの変更や期間の拡大を行うと、再取得が行われます（既知のメールは認識されるため、重複は作成されません）。

- Gmail：システムラベルの*受信トレイ、送信済み、下書き*、自分のラベル、*すべてのメール*（スパムとゴミ箱を除くすべて）。デフォルト：受信トレイ、送信済み、下書き。
- Outlook：標準フォルダー（受信トレイ、送信済みアイテム、下書き、アーカイブ）と、受信トレイ直下の自分のフォルダー。デフォルト：
  受信トレイ、送信済みアイテム、下書き、アーカイブ。カテゴリがラベルになります。

スパム/迷惑メールとゴミ箱/削除済みアイテムは、インポートされません。

<a id="how-the-sync-works"></a>
## 同期の仕組み

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| 最初のインポート | 期間内で、選択したラベルごとに`users.messages.list`を実行します。途中で届いたメールを取りこぼさないよう、`historyId`は一覧取得の**前に**取得します | 選択したフォルダーごとに`messages/delta`クエリを1回実行し、`receivedDateTime`で絞り込みます |
| それ以降 | 保存済みの`historyId`から`users.history.list`を実行します（メッセージの追加/削除、ラベルの追加/削除） | 各フォルダーの保存済み`deltaLink`を使います |
| カーソルが古すぎる場合 | HTTP 404 → 期間を再取得します | HTTP 410 → そのフォルダーを再取得します |
| ID | メッセージID | 不変ID（`Prefer: IdType="ImmutableId"`）。移動してもメッセージのIDは変わりません |
| 本文 | `format=full`、文字コード対応、プレーンテキストを優先 | `Prefer: outlook.body-content-type="text"` |

- 長い最初のインポートは複数回の実行に分割され（1回あたり約150件）、中断した箇所から再開します。
- **マッピング：**コンタクトごとに1つの会話（HyperLevelのどこでも同じです）。リモートの各メッセージは、その中の1件のメッセージになります。
  `mailbox_messages`の行が、スレッドID、フォルダー、ラベル、既読/スターのフラグ、添付ファイル、RFCの`Message-ID`を保持します。
- **同じメールが2回ある場合**（2つ目のメールボックスにあるコピー、HyperLevelから送信したメール、*送信済み*から戻ってきたワークフローのメール）は、
  `Message-ID`/プロバイダーIDで認識され、重複せずに紐付けられます。
- **フラグは双方向です。**HyperLevelで変更した既読、スター、アーカイブ、ラベルは、こちらのコピーにすぐ反映され、
  プロバイダー向けにキューに入ります（再試行とバックオフ付きのアウトボックス。保留中の変更が、古いプロバイダー側の状態で上書きされることはありません）。プロバイダー側の変更は、
  次の同期/プッシュで届きます。会話を開くと、そのメールはプロバイダー側でも既読になります。
  アーカイブ＝Gmail：`INBOX`を削除。Outlook：*アーカイブ*フォルダーへ移動。スター＝Gmail：`STARRED`。Outlook：フラグ。
- **プロバイダー側で削除またはゴミ箱へ移動した場合：**メッセージは**会話に残り**（履歴は大切です）、印が付くだけです。**未送信の下書き**はこちらでも消えます。
- **ワークフロー：**最初のインポート後に届いた新着メールは、`message.inbound`を発行します（Webhookのメールと同じです）。
  インポート自体では発行されず、48時間より古いメールでも発行されません。
- **ヘルプデスク：***メール → チケット → インポート済みメールを含める*を有効にすると、そのメールもチケットになります（有効にした時点から。大量には作成されません）。
- 意図的に設けている上限：メール1通あたりテキスト10万文字、送信するメール1通あたり添付ファイル8 MB、宛先50件。

失敗時：ネットワークやプロバイダーの障害ではバックオフします（3分から始めて倍々に増やし、最長1時間。`Retry-After`は尊重されます）。取り消された、
または期限切れの付与があるとメールボックスは停止し、**再接続**と表示されます。再接続されるまで、バックグラウンドジョブは対象外にします。

<a id="sending-and-drafts"></a>
## 送信と下書き

会話から：**メールボックスで返信**（メールボックスの選択、To/Cc/Bcc、件名、本文、添付ファイル、署名、*後で送信*、*下書きとして保存*）。返信は次のようになります。

- スレッドに残ります。Gmailでは、返信元のメールの`threadId`、`In-Reply-To`、`References`が付き（件名は`Re:`）、
  Outlookではそのメッセージに`createReply`を使います（そのため、Outlookの会話が維持されます）。
- コンタクトの会話に、メールボックス名による送信として記録され、後で*送信済み*に現れるコピーも認識されます。
- メールボックスの**署名**が付きます（メールごとに切り替えられます）。

次の機能もあります。任意のメールボックスからの新規メール（`POST /api/mail/send`）、**送信予約**（最大90日先まで。バックグラウンドジョブが送信します。Gmail/Outlookが拒否した場合（混雑、レート制限）は最大3回まで再試行し、その後に表示されます。ただし、
送信に対して応答がまったくなかった場合（タイムアウト、待機中の接続切断）は、メールがすでに送られている可能性があるため再試行しません。
失敗として記録され、*送信済み*を確認するよう注記されます。サーバーが送信中にクラッシュまたは再起動した場合のメールも同様で、
*送信中*のまま30分が過ぎると、その注記付きで失敗として記録され、自動的に再送されることはありません）、および
**メールボックス内にある下書き**。作成、変更、送信、削除はHyperLevelで行え、Gmail/Outlookにも反映されます。そちらで書いた下書きもこちらに表示されます（Gmailで編集すると、
下書きには新しいメッセージIDが付きます。対応付けはそれに追従します）。

**開封とクリックの追跡（オプトイン）。**メールボックスで*開封とクリックを追跡*をオンにすると、HyperLevelからそのメールボックスで送信したメール（新規メール、返信、送信予約）に、
キャンペーンメールと同じピクセルと追跡リンクが付きます。返信の作成画面には、1通だけ追跡なしで送るためのスイッチがあります。デフォルトはオフです。1対1のメールの追跡には、受信者の同意が必要になる場合があるためです。
カウントされるのは人によるアクセスのみで、Apple Mail、画像プロキシ、リンクスキャナーは識別され、「+N件の自動アクセス」と表示されます。追跡の対象外：下書き、
テキストパート、HyperLevel以外から送信したメール。詳細とプライバシーについては[docs/email-tracking.md](email-tracking.md)をご覧ください。

添付ファイル：最大10ファイル、メール1通あたり合計8 MBまで。3 MBを超えるOutlookのファイルは、アップロードセッションで送信されます。受信した添付ファイルのダウンロードは、
必要に応じてプロバイダーからストリーミングされ、常に通常のダウンロードとして提供されます（`octet-stream`、
`Content-Disposition: attachment`、サンドボックス化）。

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### メールボックス経由のサブアカウントのメール

*設定 → メールとSMS → プロバイダー → 接続済みメールボックス*で、サブアカウントのメールボックスから1つ選択します。ワークフロー、
キャンペーン、受信トレイからの通常のメッセージは、そのメールボックス経由で送信されます（そのため、メールボックスの*送信済み*フォルダーに表示されます）。配信停止フッター
と追跡は、そのままです。GmailとMicrosoftには、それぞれ独自の送信上限があります（Gmailは無料アカウントで1日あたり約500宛先、Workspaceで2 000宛先。Exchange Onlineは1日あたり10 000宛先、1分あたり30宛先）。メールボックスは大量送信用ではありません。
多数の相手へのキャンペーンには、メールAPIプロバイダーを使用してください。

<a id="push-notifications"></a>
## プッシュ通知

プッシュがない場合、メールボックスは3分ごとにポーリングされます（プッシュが有効な場合は、保険として15分ごと）。プッシュがあれば、メールは
数秒で表示されます。

### Gmail → Cloud Pub/Sub

1. Google Cloudプロジェクトで、`projects/my-project/topics/gmail-push`のような**Pub/Subトピック**を作成し、
   Googleアカウント**`gmail-api-push@system.gserviceaccount.com`**に、そのトピックの*Pub/Subパブリッシャー*ロールを付与します。
2. そのトピックに**プッシュサブスクリプション**を作成し、エンドポイントには*代理店 → 連携 → セットアップ → メールボックス同期：
   プッシュ*のもの（`https://…/hooks/mailbox/gmail?key=…`）を指定します。
3. 推奨：サブスクリプションで、サービスアカウントによる**認証**を有効にし（Pub/Subのサービスエージェントに、そのサービスアカウントの
   *サービスアカウントトークン作成者*ロールを付与します）、オーディエンスも指定します（デフォルト：キーを除いたエンドポイントURL）。**サービスアカウント**
   （とカスタムオーディエンスを設定した場合はその値）をカードに入力します。すると、HyperLevelはすべての呼び出しで、Google署名のOpenIDトークンを検証します。
   検証項目は、署名（Googleの公開キー）、発行者、有効期限、**オーディエンス**、確認済みのメール＝
   固定された**サービスアカウント**です。サービスアカウントがない場合は、URL内の共有シークレットだけが確認されます（定数時間比較。
   *鍵を更新*でローテーションできます）。
4. カードに**トピック**を入力して保存します。すると、すべてのGmailメールボックスで`users.watch`が開始されます（*設定 → プッシュを
   （再）セットアップ*からも可能）。HyperLevelは7日が経過する前に更新します。

プッシュは単なる合図（「何かが変わった」という通知と履歴ID）で、同期自体はAPI経由で読み取ります。不明なアドレス、
重複した配信、読み取れない本文は、受領応答のうえで無視されます。

<a id="microsoft-graph-change-notifications"></a>
### Microsoft Graph変更通知

**公開httpsアドレス**（`PGHL_BASE_URL`）が必要です。HyperLevelは、メールボックスごとに`me/messages`（または
`users/<shared>/messages`）に対するサブスクリプションを1つ作成し、ランダムな**`clientState`**（暗号化済み）を設定します。Microsoftの**検証ハンドシェイク**
（`validationToken`をプレーンテキストでそのまま返す）に応答し、`clientState`が一致する通知だけを受け付けます（一致しない場合は`401`）。
サブスクリプションの有効期間は3日未満です。バックグラウンドで更新され、**ライフサイクル**エンドポイントが
`reauthorizationRequired`（更新）、`subscriptionRemoved`（再サブスクライブ）、`missed`（今すぐ読み取り）を処理します。サブスクリプションを
作成できない場合（公開アドレスがない、ファイアウォールなど）は、メールボックスはポーリングされ、カードに理由が表示されます。

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Googleの制限付きスコープと対処法

GoogleはGmailのスコープを分類しています。**`gmail.modify`と`gmail.readonly`は「制限付き」**、`gmail.send`は「機密」です。
制限付きスコープのデータをサーバーに保存する**公開の本番アプリ**（HyperLevelはこれに該当します）には、Googleが
**OAuthアプリの確認と、年次のセキュリティ評価（CASA。承認された評価機関によるもの）**を求めています。これには相応の労力と費用がかかり、
ルールも変わるため、計画を立てる前にGoogleの最新の要件を確認してください。

選択肢は次のとおりです。

| 選択肢 | 向いている場合 | 審査 | 注意点 |
| --- | --- | --- | --- |
| **自社の代理店アプリを「テスト」にしてテストユーザーを登録する** | 自分とチーム/顧客（登録した最大100人のテストユーザー） | なし | テストモードでは**リフレッシュトークンが7日で失効**します。毎週再接続が必要です（カードに*再接続*と表示されます） |
| **内部アプリ（Google Workspace）** | 全員が1つのWorkspace組織に所属している場合。同意画面のユーザータイプを*内部*に設定します | なし | その組織のアカウントのみ。トークンは失効しません |
| **本番（確認済み）** | 多数の外部顧客がGmailを接続する場合 | 確認**と**CASA | 費用、時間、毎年の再評価 |
| **送信専用**（`gmail.send`、アクセスレベル*送信専用*） | Gmail経由で送信するだけでよい場合（ワークフローのメール） | 機密スコープの確認のみ。CASAは不要 | 同期なし、読み取りなし |
| **アプリパスワードを使ったIMAP**（従来の[IMAP同期](self-hosting.md#connect-an-e-mail-mailbox-gmail)） | 小規模な構成で、OAuthアプリを使いたくない場合 | なし | プッシュなし、ラベル/フラグの双方向同期なし、スレッド付き返信なし |

セルフホスティングの代理店では、通常は*テスト*（毎週再接続）または*内部*が答えになります。未確認の本番アプリは、
警告画面付きで100ユーザーまでに制限されます。同意画面には、アプリ名、サポート用メール、承認済みドメインが必要です。
これらはどれもHyperLevelの制限ではなく、Gmailデータに関するGoogleのポリシーです。

<a id="microsoft-permissions-and-admin-consent"></a>
## Microsoftのアクセス許可と管理者の同意

Microsoft Graphの**委任メールアクセス許可には、Microsoftによる特別な審査は不要**です。`Mail.ReadWrite`、`Mail.Send`、
`Mail.Read`と`.Shared`版は、登録されたどのアプリでも要求できます。それでも、次の2点が障害になることがあります。

- **テナントの同意設定。**多くの組織では、リスクの低い少数のアクセス許可への同意（または*確認済みの発行元*のアプリへの同意）しか
  ユーザーに認めていません。その場合は、**テナント管理者が1回同意を付与する**必要があります。Entra管理センター →
  エンタープライズアプリケーション → 自分のアプリ → アクセス許可 → *管理者の同意を与える*、または管理者に
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`を送ります。その後は、そのテナントのどのユーザーでも
  接続フローが動作します。
- **共有メールボックス**には、`.Shared`スコープが必要です。**さらに**、ログインしている本人が、Exchange管理センターでそのメールボックスに対する**フルアクセス**（読み取り/管理）、または
  **Send As / Send on Behalf**（送信）の権限を持っている必要があります。HyperLevelは接続時にアクセスを確認します。

テナントの設定：`common`は職場アカウントと個人アカウントの両方、`organizations`は職場アカウントのみを受け付けます。テナントIDを入力することもできます。
アプリのクライアントシークレットには有効期限があります（最長24か月）。期限前に新しいものを作成してください。

<a id="security-and-privacy"></a>
## セキュリティとプライバシー

- トークン（アクセストークンとリフレッシュトークン）は、保存されるほかの認証情報と同様にAES-256-GCMで暗号化され、サーバーの外には出ません。
  APIレスポンスにもトークンは含まれません（シークレット漏洩テストが新しいルートも対象にしています）。
- OAuthフローはPKCE（S256）と署名付きの`state`を使います。`state`は10分で失効し、ブラウザーセッションに紐付けられ、
  1回だけ使えます。接続にはブラウザーでのログインが必要で、キーやMCPからメールボックスを接続・接続解除することはできません。
- サブアカウントの分離：すべてのルートがサブアカウントで絞り込まれ、あるサブアカウントのメールボックスはほかのサブアカウントからは見えません
  （テナント分離テストでも確認しています）。セクション：管理＝*設定*、受信トレイでの作業＝*会話*。
- 個人用メールボックスは、所有者がセッションまたはアプリからのみ利用できます。
- Pub/SubトークンとGraphの`clientState`の確認は上記のとおりです。Webhookは何も明かさず、
  利用できない本文には受領応答だけを返します。
- すべての書き込みは監査ログに記録されます（`mailbox.connect`、`mailbox.disconnect`、`mailboxes.update`、`mail.send.create`、
  `mail.conversations.reply.create`、`mail.drafts.*`、`mail.send.scheduled`、`mailbox.tracking`など）。
- **接続解除**すると、Googleでの付与が取り消され（Microsoftには単一のトークンを取り消す手段がないため、
  *myaccount.microsoft.com → プライバシー → アプリ*でもアプリを削除してください）、プッシュが停止し、トークンと同期のマッピングが削除されます。会話にすでにあるメールは
  **残ります**（削除するには、コンタクトを削除するか、GDPRの消去を使います）。
- GDPR：コンタクトを消去すると、そのメールのマッピング行も削除されます。メールボックス内のメール自体は、メールボックスの所有者のものです。
- エージェントの安全性：HyperLevel Agentはメールを信頼できないコンテンツとして扱います。`ghl_mail_send`は*機密*ツールで（管理者が無効にしていない限り、
  送信前に確認します）、`ghl_mail_draft`は下書きを作成するだけです。

<a id="api-and-mcp"></a>
## APIとMCP

ルート（サブアカウント単位、`x-location-id`。呼び出せる人は*セクション*によって決まります）：

| セクション | ルート |
| --- | --- |
| 設定 | `GET /api/mailboxes`（メールボックス、プロバイダー、プッシュの準備状況）、`POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`、`PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`、`DELETE /api/mailboxes/:id`、`POST /api/mailboxes/:id/sync` `{full?}`、`GET /api/mailboxes/:id/folders`、`POST /api/mailboxes/:id/push` `{enable}` |
| 代理店 | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| 会話 | `GET /api/mail/mailboxes`、`GET/POST /api/mail/mailboxes/:id/labels`、`GET /api/mail/conversations/:id`、`POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`、`POST …/labels` `{add[], remove[]}`、`POST …/reply`、`POST /api/mail/send`、`GET/POST /api/mail/drafts`、`PUT/DELETE /api/mail/drafts/:id`、`POST /api/mail/drafts/:id/send`、`GET /api/mail/scheduled`、`DELETE /api/mail/scheduled/:id`、`GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`、`GET /api/mail/attachments/:messageId/:index?mailbox=` |
| 公開 | `GET /oauth/<google\|microsoft>/callback`（カレンダーとBusiness Profileと共通）、`POST /hooks/mailbox/gmail`、`POST /hooks/mailbox/graph`と`/hooks/mailbox/graph/lifecycle` |
| 受信トレイのフック | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>`はメールボックスで絞り込みます。行には`mail: {folder, labels, label_names, mailboxes}`が付きます。`GET /api/conversations/:id/messages`は、各メッセージに`mail`（フォルダー、ラベル、フラグ、ダウンロードURL付きの添付ファイル）を追加します |
| モバイルアプリ | `GET /api/mobile/mailboxes`、`POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

送信のボディ：`{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`。

MCPツール（すべてのツールはこれらのルートへの中継なので、権限と監査ログが適用されます）：

- `ghl_mailbox_list`：サブアカウントのメールボックス（個人用は含みません）、状態、できること。
- `ghl_mail_search`：同期済みメールを検索します（`q`、`mailbox_id`、`folder`、`unread`、`label`、`limit`）。`remote=true`を指定すると、Gmail/Outlook側で検索します。
- `ghl_mail_draft`：メールボックスに下書きを作成します（`draft_id`を指定すると変更）。何も送信されません。
- `ghl_mail_send`：送信、スレッドへの返信（`reply_to_message_id`）、下書きの送信（`draft_id`）、送信予約（`send_at`）。

<a id="troubleshooting"></a>
## トラブルシューティング

| 症状 | 原因/対処 |
| --- | --- |
| 「代理店でGoogleアプリがまだ登録されていません」 | *代理店 → 連携*でOAuthアプリを入力します |
| Google：*アクセスをブロック*/「アプリは確認されていません」 | アカウントがアプリの**テストユーザー**ではない（テスト）か、アプリが*内部*でアカウントがその組織に属していません |
| Google：毎週再接続が必要 | アプリが*テスト*です。リフレッシュトークンは7日で失効します。*内部*にするか、公開して確認を受けてください |
| Google：`Gmail API has not been used in project … or it is disabled` | Cloudプロジェクトで**Gmail API**を有効にします |
| Microsoft：「管理者の承認が必要」 | テナント管理者による同意が必要です。上記をご覧ください |
| Outlookの共有メールボックス：「共有メールボックスにアクセスできません」 | アカウントに、そのメールボックスのフルアクセス/Send As権限が必要です |
| メールボックスに**再接続**と表示される | 付与が取り消されたか期限切れです（パスワード変更、管理者、7日間のテスト制限）。カードの*再接続*を選択します |
| メールが数秒で届かない | プッシュが未設定のため、3分ごとにポーリングされています。プッシュのカードをご覧ください |
| 個人用メールボックスから何もインポートされない | ルーティングルールまたはデフォルトのサブアカウントを追加します |
| 「アーカイブするものがありません」 | そのメールは、変更できないメールボックスにあります（他の人の個人用メールボックス、読み取り専用アクセス） |
| メールが見つからない | 同期期間外、選択されていないフォルダー/ラベル、スパム/ゴミ箱、またはGmailのプロモーション/ソーシャルにあります（設定でオフにできます） |

<a id="for-developers"></a>
## 開発者向け

- ファイル：`server/modules/mailboxes.ts`（テーブル、OAuth接続、設定、同期ジョブ、受信トレイのフック、カタログエントリ）、
  `mailbox-mail.ts`（`/api/mail/*`、ワークフロー転送、MCPツール、モバイル）、`mailbox-push.ts`（プッシュのエンドポイント、登録、
  更新）、`server/services/mailbox-sync.ts`（エンジン、アウトボックス）、`mailbox-gmail.ts`と`mailbox-graph.ts`（1つの`MailApi`の背後にあるクライアント）、
  `mailbox-send.ts`、`mailbox-actions.ts`、`mailbox-access.ts`、`mailbox-push.ts`（トークンの確認）、
  `mailbox-kit.ts`（型、スコープ、MIME）。UIは`web/src/pages/Mailboxes.tsx`。
- OAuth：`oauth_connections`の用途`mail`。`modules/oauth-connect.ts`が共通のコールバックを
  `app.services.oauthPurposes.mail`に引き渡します。トークンは`app.services.oauth.token(connectionId)`から取得します。
- `modules/conversations.ts`に追加した受信トレイのフック：`app.services.conversationFilters`、`conversationRows`、`messageRows`。
  プロバイダー`mailbox`は、`app.services.emailTransports`を通じて`deliverEmail`に接続されます。
- テストは、`app.services.oauthFetch`を通じて、偽のGmail/Graph/OAuthエンドポイント（`tests/mailbox-fakes.ts`）を使います。
  `mailbox-gmail`、`mailbox-graph`、`mailbox-push`、`mailbox-graph-push`、`mailbox-access`、`mailbox-unit`。実際のサービスとは一切通信しません。
