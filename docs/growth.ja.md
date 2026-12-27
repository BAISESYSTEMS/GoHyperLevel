[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · **日本語** · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# グロース：アトリビューション、アフィリエイト、広告レポート

連携して動く3つのモジュールです。

- **アトリビューション** – リード、顧客、売上がどこから来たかを記録します（UTM、gclid/fbclid、リファラー、流入ページ）。コンタクトには最初と最後のタッチポイントが残り、ソース、キャンペーン、ファネルごとにレポートを確認できます。Google AnalyticsもMeta Pixelも不要で、すべて自社のサーバー上で処理されます。
- **アフィリエイト管理** – パートナーが専用リンク（`?ref=<code>`）で宣伝し、販売に応じたコミッションを受け取ります。数字は小さなパートナーエリアで確認できます。
- **広告レポート** – Meta AdsとGoogle Adsの費用、クリック、リードを毎日取得します（読み取り専用）。アトリビューションと組み合わせて、リード単価（CPL）とROASを算出します。必要に応じて、Conversions APIでリードと購入をMetaに送り返せます。
- **広告マネージャー** – MetaとGoogle AdsのキャンペーンをHyperLevel内で作成します（一時停止状態で、チェックと確認つき）。管理のほか、リード広告のリードをコンタクトとして取得することもできます。UTMパラメーターはマネージャーが自動で設定し、数字は同じ広告レポートに表示されます。詳しくは [docs/ads-manager.md](ads-manager.md) をご覧ください。

メニュー：**アトリビューション**（*マーケティング*の下）と**アフィリエイト**（*売上*の下）。権限：レポートは*ダッシュボード*、トラッキングと広告アカウントの設定は*設定*、アフィリエイトは*請求書と商品*のセクションに属します。

<a id="attribution"></a>
## アトリビューション

<a id="what-is-captured"></a>
### 記録される内容

| 場所 | 方法 |
| --- | --- |
| ファネルとWebサイトのページ | リクエストのたびに、サーバーがUTMパラメーター（`utm_source`、`utm_medium`、`utm_campaign`、`utm_content`、`utm_term`）、クリックID（`gclid`、`gbraid`/`wbraid`、`fbclid`、`msclkid`、`ttclid`、`li_fat_id`）、アフィリエイトコード（`ref`）、リファラーを読み取ります。ページには署名つきの訪問者トークンが付与され、フォーム、埋め込みの予約、購入リンク、ライブチャットがこれを引き継ぎます。 |
| 購入リンク `/buy/…` | ファネルページと同じです。トークンはStripe Checkoutを経由して購入まで引き継がれます |
| フォーム `/f/…` | フォームが置かれているページのUTMパラメーター |
| 予約受付、ライブチャット | トークン、または予約やチャットが動いているページのアドレス |
| 他のWebサイト（WordPressなど） | *アトリビューション → トラッキングと広告アカウント*のスクリプトを使用（下記参照） |

UTMがない場合：クリックIDがあれば広告プラットフォームのソース（`google / cpc`、`facebook / social` など）、既知の検索エンジンは`organic`、ソーシャルネットワークは`social`、他のWebサイトは`referral`、何もなければ`(direkt)`になります。UTMのないアフィリエイトリンクは`affiliate / affiliate`と表示されます。

**コンタクト**（カード*流入元*）には、キャンペーン、ファネル、日時つきで最初と最後のタッチポイントが表示され、その下に全履歴が並びます。「ラストタッチ」とは、コンバージョン前の最後の*ダイレクトではない*訪問です（最初にGoogle経由で来て、後からアドレスを直接入力した人は、引き続きGoogleに帰属します）。

<a id="report"></a>
### レポート

*アトリビューション → レポート*：期間（7日/30日/90日と「年」）を選び、**ソース**、**ソース / メディア**、**キャンペーン**、**ファネル**のいずれかでグループ化し、**ファーストタッチ**または**ラストタッチ**で帰属させます。行ごとに、新規リード（期間内に作成されたコンタクト）、受注した商談と商談金額（受注日基準）、有料顧客と売上（Stripeを含む支払い済み請求書、支払日基準）が表示されます。**CSV**で表をダウンロードできます（BOMつきで、Excelでもウムラウトが正しく開きます）。

データのないコンタクト（インポート、手動作成、同意なし）は`(unbekannt)`と表示されます。

<a id="filtering-contacts--smart-lists"></a>
### コンタクトの絞り込みとスマートリスト

**コンタクト**には、（データがある場合）ソースとキャンペーンのフィルターがあり、ファーストタッチのみ、またはラストタッチのみで絞り込めます。`(ohne Herkunft)`はデータのないコンタクトを表示します。「フィルターを保存」でスマートリストが作成され、そのスマートリストに対するキャンペーンにも同じフィルターが使われます。APIでは次のように指定します：`GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`

<a id="utm-parameters-in-ads"></a>
### 広告のUTMパラメーター

- **Meta Ads**（広告 → *URLパラメーター*）：`utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads**（アカウント → *トラッキングテンプレート*）：`{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – 自動タグ設定（`gclid`）は併せてオンのままで構いません。

広告レポートでは、`utm_campaign`が**キャンペーン名**または**キャンペーンID**と一致している必要があります（大文字と小文字は区別しません）。

<a id="embedding-other-websites"></a>
### 他のWebサイトへの埋め込み

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

このスクリプト（*トラッキングと広告アカウント*でそのままコピーできます）は、訪問を`/api/public/attribution/<locationId>/touch`に報告します。トークンは同意がある場合のみ、**このWebサイト**専用のCookieに保存されます。さらに、フォーム（`/f/`）、予約受付（`/book/`）、購入リンク（`/buy/`）へのリンクとiframeにトークンが付与され、ライブチャットもこれを読み取ります。

Cookieバナーからの同意：

```js
window.pghlConsent = true;        // スクリプトの前、または後から：
pghl.consent(true);               // はい：Cookieを設定します
pghl.consent(false);              // いいえ：Cookieを削除します
// または、バナーがCookie pghl_consent=1（はい）か0（いいえ）を設定します
```

<a id="consent-on-funnel-pages"></a>
### ファネルページでの同意

セキュリティ上の理由から、ファネルページはサンドボックス内で動作します。ページ上のスクリプトはそこでCookieを設定できません。そのため、次のいずれかを行います。

- **「ファネルページに「同意する / いいえ」の簡易通知を独自に表示する（「同意がある場合のみ」の場合に限る）」**にチェックを入れます。すべてのファネルページの下部に、*同意する / いいえ*のシンプルな通知が表示されます（「同意がある場合のみ」モードで、まだ選択されていない間に限ります）。
- または、独自のバナーから`<website>/pghl-consent?v=1`（同意する）または`?v=0`（同意しない）へリンクします。戻り先のパスは`&r=/page`で指定できます（同じWebサイト内のパスのみ）。アプリのドメインでは`/p/<funnel>/pghl-consent`、購入リンクでは`/a/consent?v=1&r=/buy/…`になります。
- **HyperLevelのCookieバナー**（*設定 → 同意と法務 → Cookieバナー*、[docs/consent.md](consent.md#cookie-banner-cmp)）は、簡易通知の代わりになります。オンにすると、バナーは**1つ**だけ表示されます。訪問者Cookie`pghl_vid`は、*統計*または*マーケティング*が許可された場合に設定されます。選択内容はCookie`pghl_cmp`（短縮形は`pghl_consent`）に保存され、ログに記録されます。

<a id="settings"></a>
### 設定

*アトリビューション → トラッキングと広告アカウント → トラッキング*：

| 設定 | 効果 |
| --- | --- |
| 流入元を取得 | オフ = 何も取得しません |
| 訪問者Cookie | **同意がある場合のみ**（既定）、**常に取得**（自社で別の法的根拠がある場合のみ）、**取得しない** |
| Cookieの有効期間 | 1〜730日、既定は90日 |
| 通知バナー | 上記参照 |

<a id="privacy-gdpr-tdddg"></a>
## プライバシー（GDPR、TDDDG）

- **第三者によるトラッキングはありません。** 第三者のスクリプトは読み込まれず、すべてのデータは自社のデータベースに保存されます。
- **Cookie `pghl_vid`：** ランダムなID（名前もメールアドレスも含みません）で、ファーストパーティ、`HttpOnly`、`SameSite=Lax`、有効期間は調整できます。技術的に必須では**ありません**。TDDDG第25条（旧TTDSG）により同意が必要です。そのため、既定は「同意がある場合のみ」です。「常に」は、別の法的根拠を適切に説明できる場合にのみ選択してください。
- **Cookie `pghl_consent`：** 選択内容（はい/いいえ）のみを保存します。この目的のため、技術的に必須です。
- **同意がない場合**、端末には何も保存されません。トークンは開かれたページ内にのみ存在します。そのページでフォームが送信されると、**この**訪問の流入元が新しいコンタクトに帰属されます（訪問者のブラウザーがフォームと一緒にデータを送ります）。Cookieなしのダイレクト訪問は記録されません。
- **「いいえ」は「いいえ」：** `pghl_consent=0`の場合、またはGlobal Privacy Controlが有効な場合（`Sec-GPC: 1`で、明示的な「はい」がないとき）、訪問はまったく取得されません。
- **データの最小化：** 流入ページとリファラーは、クエリ文字列なしで保存されます（メールアドレスやトークンが含まれることがあるためです）。コンタクトにならなかった訪問は、Cookieの有効期間が過ぎるとアプリが削除します。リンクプレビューとクローラーは無視されます。
- **削除：** コンタクトを削除すると、流入元の全履歴も一緒に削除されます（消去の権利）。
- **プライバシーポリシー**の文例：*「当社は、どの広告またはWebサイトからお越しいただいたか（キャンペーンパラメーター、参照元ページ、流入ページ）を、自社のサーバーに保存します。お客様の同意（GDPR第6条第1項(a)、TDDDG第25条第1項）がある場合に限り、この目的でランダムな識別子を持つ自社のCookieを設定します（有効期間90日）。データは第三者に提供されません。」* – Meta Conversions APIとアフィリエイトプログラムを利用する場合は、それぞれの段落も追加してください。
- **Conversions API（Meta）：** メールアドレス、電話番号、氏名をSHA-256ハッシュで、またクリックIDとともにMetaに送信します。これはMeta（米国、共同管理者）への個人データの移転にあたり、**同意**とプライバシーポリシーへの記載が必要です。既定ではオフです。オンにした場合、Meta広告経由のコンタクトで、かつ同意「トラッキングとCookie → マーケティング」が確認できているもの（Cookieバナーまたは手動で記録）のみが送信されます。これはGoogle Adsのオフラインコンバージョンと同じです。同意がない場合、そのコンバージョンは一覧に*ブロック済み*と表示されます。
- **オフラインコンバージョン（Google Ads）：** クリックID（gclid/gbraid/wbraid）、価値、さらにリード向けの拡張コンバージョンではメールアドレスと電話番号をSHA-256ハッシュで、Googleに送信します。HyperLevelがアップロードするのは、同意「トラッキングとCookie → マーケティング」が確認できているコンタクトのみです（イベント時とアップロード直前に確認）。これらは`consent.adUserData: GRANTED`として報告されます。プライバシーポリシーへの記載も忘れないでください。セットアップ：[docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads)
- **広告レポート**が読み取るのは集計されたキャンペーンの数字のみで、個人データは含まれません。
- **アフィリエイトプログラム：** パートナーの氏名、メールアドレス、銀行情報は、精算のために保存されます（GDPR第6条第1項(b)）。パートナーには、紹介した顧客の氏名やメールアドレスは表示されません。表示されるのは、コミッションの日付、種類、金額のみです。

<a id="affiliate-manager"></a>
## アフィリエイト管理

<a id="setup"></a>
### セットアップ

1. **アフィリエイト → プログラム → + プログラム**：
   - **コミッション**：純売上に対する割合、または1件の販売あたりの固定額。
   - **カウント対象：**最後のクリックまたは最初のクリック。
   - **Cookieの有効期間**（リードが発生した時点で、クリックが最大どれだけ前まで有効か。訪問者Cookie自体はアトリビューションの設定に従うため、そちらも同じ長さ以上にしてください）。
   - **サブスクリプションの更新**（継続コミッションの有無）。
   - **支払い下限**（最低金額）と**保留期間**（0 = 手動で承認。それ以外はN日後に自動承認。例：クーリングオフ期間に合わせて14日）。
   - パートナーリンクの**リンク先**（空 = 最初のファネル）、一般公開の登録、即時有効化、利用規約。
2. **登録リンク**（`https://<domain>/affiliate/<program>/join`）を共有するか、*アフィリエイト → + アフィリエイト*でパートナーを手動で作成します。パートナーは全員、タグ`affiliate`つきのコンタクトとしても作成されます。
3. パートナーは、メールアドレスで**パートナーエリア** `https://<domain>/affiliate/<program>` にログインします（ログインリンクは30分間有効で1回のみ使用でき、専用のCookieを使います。管理者やメンバーのログインとは別です）。そのためには、**設定 → メールとSMS**でSMTP送信をセットアップしておく必要があります。アフィリエイトの*ログインリンクを送信*で、手動送信もできます。

パートナーエリアには、個人用のリンクとコード、クリック、リード、販売、コミッション（未承認/承認済み/支払い済み）、コミッションと支払いの一覧、自分の支払い情報（IBANまたはPayPal）が表示されます。

<a id="how-counting-works"></a>
### カウントの仕組み

- **クリック：**有効なパートナーの`?ref=<code>`がついた、ファネル/Webサイトのページ、購入リンク、またはトラッキングスクリプトのあるページへのリクエストです。同じ訪問者または同じ接続は、24時間に最大1回までカウントされます。パートナーが最後にログインした接続からのクリックはカウントされません。クリックの訪問者IDと接続ハッシュは2日後に削除されます。クリック自体（ページ、リファラー、カウント済みかどうか）は、数字のために残ります。
- **リード：**訪問者がコンタクトになり（フォーム、予約、チャット、購入）、Cookieの有効期間内にパートナーのクリックがある場合です。一度紹介されたら、紹介されたままです。
- **自己紹介**（パートナーと同じコンタクトまたは同じメールアドレス）はカウントされず、アクティビティに表示されます。
- **コミッション：**紹介された顧客の支払い済み請求書ごとに（手動で支払い済みにしたもの、Stripe経由で支払われたもの、購入リンクで購入されたもの）、コミッションが作成されます（ステータス*未承認*）。サブスクリプションの更新（Stripeのサブスクリプション、定期請求書）は、プログラムで許可されている場合のみ対象です。請求書1件につき1回だけカウントされます。
- **キャンセル、返金、クレジットノート：**Stripeの返金（`charge.refunded`。Stripe Webhookで追加登録してください）、取り消された請求書、またはその請求書に対する**クレジットノート/請求書の修正**があると、未承認/承認済みのコミッションは取り消されます。一部返金や一部のクレジットノートの場合は、比例して減額されます（クレジットノートの場合は、クレジットされた税抜金額に比例します。支払い前にすでに作成されていたクレジットノートは、コミッションの作成時にすぐ反映されます）。コミッションがすでに支払い済み、または未完了の支払いに含まれている場合はそのまま残り、マイナスの**チャージバック**が作成されて次回の支払いと相殺されます（支払った額を超えることはありません）。同じ金額に対する返金とクレジットノートは二重にはカウントされません（大きいほうの減額が適用されます）。サブスクリプションの解約は、今後のコミッションを終了させるだけです。

<a id="approving-and-paying-out"></a>
### 承認と支払い

1. *コミッション*（フィルター「未承認」）→ チェックを入れる → **承認**（または保留期間により自動承認）。
2. *支払い* → **支払いを作成**：合計が支払い下限に達したパートナーごとに、承認済みのコミッションをすべてまとめます。
3. **CSV**（IBAN/PayPalつきの未完了の支払いすべて）または**SEPAファイル**（`pain.001.001.03`、実行は翌日）をダウンロードして、オンラインバンキングにアップロードします。SEPAファイルには、**設定 → 請求書**のIBAN/BICが使われます。PayPalのパートナーはCSVにのみ含まれます。
4. 振込後に**支払い済み**をクリックします。コミッションは*支払い済み*と表示されます。

そのほか：手動入力用の*クレジットノート/修正*（マイナスも可）、個別のコミッション用の*取り消し*があります。

<a id="workflows"></a>
### ワークフロー

トリガーは**「新規アフィリエイト」**（`affiliate.created`）と**「コミッション作成」**（`affiliate.commission_created`）です。`contactId`は、いずれの場合もパートナーのコンタクトです（例：ウェルカムメール、「コミッションが発生しました」）。データ：`affiliateId`、`programId`、`affiliate.{name, email, code, status, link, portal}`、または`commissionId`、`amount_cents`、`kind`、`customerId`、`invoiceId`。

<a id="ad-reports-meta-ads--google-ads"></a>
## 広告レポート（Meta AdsとGoogle Ads）

*アトリビューション → トラッキングと広告アカウント*。キーはすべて暗号化して保存され、ブラウザーに返されることはありません。アプリは毎日直近7日分を取得します（初回は30日分）。プラットフォーム側で数字が後から修正されるためです。「30日分を取得」と「今すぐ取得」はいつでも使えます。

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *ユーザー → システムユーザー*でシステムユーザーを作成し（従業員ロールで十分です）、**広告アカウント**を割り当てます（権限は*広告アカウントを表示*）。
2. Metaアプリ用に*トークンを生成*します。権限は**`ads_read`**、有効期限は「なし」にします。
3. アプリに**広告アカウントID**（`act_1234567890`または数字のみ）と**トークン**を入力します。「接続をテスト」で直近7日分を取得します。

読み取るのは`GET /v23.0/act_<id>/insights`（キャンペーン単位、日別）の、費用、インプレッション、クリック、リード（アクション`lead`）です。APIバージョンは、必要に応じて`PUT /api/ads/accounts/meta`の`api_version`で変更できます。

**Conversions API（任意）：**イベントマネージャーのピクセル/データセットIDを入力してチェックを入れます。上記のトークンにはデータセットへのアクセス権も必要です（または、別のCAPIトークンを入力します。イベントマネージャー → 設定 → *アクセストークンを生成*）。送信されるのは、`Lead`（フォーム、予約、チャットからの最初のコンタクト）と`Purchase`（支払い済み請求書ごと、金額つき）で、`action_source: system_generated`として、ハッシュ化したメールアドレス/電話番号/氏名、`external_id`、さらにある場合は`fbclid`由来の`fbc`が付きます。各コンバージョンは、ちょうど1回だけ送信されます（`event_id`は`lead_<contact>` / `purchase_<invoice>`）。**テストコード**を使うと、*テストイベント*に表示されます。「送信済みコンバージョン」の一覧には、ステータスとエラーが表示されます。プライバシーについては上記をご覧ください。

### Google Ads

Google Ads APIには4つの準備が必要です。一度設定すれば、あとは自動で動きます。

1. **デベロッパートークン：**Google Ads（マネージャーアカウント/MCC）→ *ツール → APIセンター*。自社のアカウントなら「Explorer」/「Basic」アクセスで十分です。テストトークンで読み取れるのはテストアカウントのみです。
2. **OAuthクライアント：**[Google Cloud Console](https://console.cloud.google.com) → プロジェクトを作成 → *Google Ads API*を有効化 → *APIとサービス → 認証情報 → OAuthクライアントID*（種類は「ウェブアプリケーション」、承認済みのリダイレクトURIは`https://developers.google.com/oauthplayground`）。クライアントIDとクライアントシークレットを控えます。
3. **リフレッシュトークン**（独自のログインフォームなし、手動）：[OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → 歯車アイコン → *Use your own OAuth credentials* → クライアントID/シークレットを入力 → 左側でスコープ`https://www.googleapis.com/auth/adwords`を入力 → 広告アカウントにアクセスできるGoogleアカウントで*Authorize APIs* → *Exchange authorization code for tokens* → **リフレッシュトークン**をコピーします。（OAuth同意画面が「テスト」の場合、トークンは7日で失効します。「本番」に切り替えてください。）
4. 広告アカウントの**カスタマーID**（`123-456-7890`、Google Ads右上）。マネージャーアカウント経由でアクセスする場合は、そのIDも**マネージャーアカウントID**として入力します。

読み取るのは`googleAds:searchStream`（API `v21`、`api_version`で変更可能）の、キャンペーンと日ごとの費用、インプレッション、クリック、コンバージョンです。

<a id="cpl-and-roas"></a>
### CPLとROAS

*アトリビューション → 広告：CPLとROAS*：キャンペーンごとに、費用、クリック、CTR、プラットフォームによるリード、**CRMのリード**（`utm_campaign`がキャンペーンの名前またはIDと一致するコンタクト。Metaのキャンペーンはソースがfacebook/instagram、Googleはソースがgoogleのもの）、**リード単価**（費用 ÷ CRMのリード）、**売上**（期間内のこれらのリードの支払い済み請求書）、**ROAS**（売上 ÷ 費用）が表示されます。その上に、日ごとの費用が表示されます。リードは、選択に応じてラストタッチ（既定）またはファーストタッチでカウントされます。

## API

| 領域 | エンドポイント |
| --- | --- |
| アトリビューション | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv`（同じパラメーター）, `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`、フィルター：`GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| アフィリエイト | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| 広告 | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| 公開 | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, パートナーエリア `/affiliate/<program>`（+ `/join`, `/login`, `/auth`) |

MCPツール：`ghl_attribution_report`（ソース/キャンペーン/ファネルごとのリード、商談、売上）と`ghl_list_affiliates`（数字つきのパートナー一覧。銀行情報は含まれません）。
