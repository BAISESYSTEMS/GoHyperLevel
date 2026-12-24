[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · **日本語** · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# AIメディア生成（KI-Studio）

自分のAIプロバイダーと、そのプロバイダーが提供するすべてのモデルで、**画像、動画、音楽、テキスト読み上げ、文字起こし**を作成します。HyperLevelはAIを再販しません。自分のAPIキーを接続し（BYOK、*bring your own key*）、料金はプロバイダーに直接支払います。結果はダウンロードされてHyperLevelに保管されるため、プロバイダーのリンクが失効しても、メール、ファネル、投稿には影響しません。

場所：**マーケティング → AIスタジオ**（タブ：*画像*、*動画*、*音声*、*テキスト読み上げ*、*カスタムプロバイダー*）、メールビルダー、ファネルビルダー、ソーシャルプランナーのコンポーザー、ブログ/コース/コミュニティの画像フィールドにある**AI画像を生成**ボタン、3つのワークフローアクション、5つのMCPツール、モバイルAPI。

<a id="connect-a-provider-byok"></a>
## プロバイダーを接続する（BYOK）

キーは共通のAI接続レジストリに保管されます。**設定 → AIプロバイダー（BYOK）**（サブアカウントのすべてのAI機能に共通の場所）です。AIスタジオはプロバイダーを呼び出すたびにレジストリへ接続を問い合わせ（`app.services.aiConnections.resolve(locationId, capability, connectionId?)`）、キーをジョブ、ログ、ブラウザーに保存することはありません。接続がない場合、すべての画面、ツール、アクションに次のメッセージが表示されます：*「先に「設定 → AIプロバイダー（BYOK）」でプロバイダーを接続してください」*

機能（capability）：`image`、`video`、`audio_tts`（テキスト読み上げ）、`audio_music`（音楽とサウンド）、`stt`（音声文字起こし）。1つの接続で複数の機能を使えます。モデル欄には自由にテキストを入力できるため、新しいモデルも公開された日から使えます。

<a id="providers"></a>
## プロバイダー

| プロバイダー（プリセットID） | できること | 認証（標準） | 使用するエンドポイント | モデルIDの例 |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | 画像、動画、TTS、音楽、STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | 画像、動画、TTS、音楽、STT | `Bearer` | マーケット：`POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`、独自エンドポイント：Veo 3 `/api/v1/veo/generate` + `/record-info`、Runway `/api/v1/runway/generate` + `/record-detail`、GPT-4o画像 `/api/v1/gpt4o-image/generate`、Flux Kontext `/api/v1/flux/kontext/generate`、Midjourney `/api/v1/mj/generate`、Suno `/api/v1/generate`（+ `/record-info`） | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` （Suno）、`elevenlabs/text-to-speech-multilingual-v2`。独自エンドポイント： `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | 画像、動画、TTS、音楽、STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` または `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, コミュニティモデル（Whisper、MusicGenなど）は `owner/name:version` |
| **OpenAI** (`openai`) | 画像、動画（Sora）、TTS、STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits`（JSON、参照画像）, `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | 画像、動画（Veo）、TTS、音楽（Lyria）、STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` （Nano Banana、TTS、Lyria、文字起こし）、`POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}`（Veo）、旧式の `:predict`（Imagen） | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash`（STT） |
| **Stability AI** (`stability`) | 画像、音楽 | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` （multipart、同期） | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS（ボイス一覧）、音楽、STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | 画像、動画 | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo`（画像から動画）, `veo3.1` |
| **Luma Dream Machine** (`luma`) | 画像、動画 | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **Custom HTTP** (`custom_http`) | すべて | 接続の設定に従う | 自分で作成するテンプレート | 何でも可（下記参照） |

ベースURLは接続から取得されます（EUのエンドポイントやプロキシも使えます）。標準は公式のURLです。不明なプリセットIDはHTTPテンプレートにフォールバックするため、新しいプリセットもそのまま動作します。

<a id="input-mapping"></a>
### 入力のマッピング

フォームの項目（プロンプト、ネガティブプロンプト、アスペクト比、長さ、シード、音声、言語、参照画像/音声）は、各プロバイダーのフィールド名に変換されます。例：falのFLUXでは `image_size: "landscape_16_9"`、OpenAIでは `size: "1536x1024"`、Runwayでは `ratio: "1280:720"`、Veoでは `aspectRatio` です。モデルごとの違いが大きいため、**詳細パラメーター（JSON）**はそのまま渡され、生成されたフィールドより優先されます。これを使えば、モデルが持つすべてのオプション（ステップ数、ガイダンス、LoRA、カメラコントロール、`generate_audio`、解像度など）を指定できます。

<a id="pricing-notes"></a>
### 料金の目安

HyperLevelは、プロバイダーが費用を報告する場合にその金額を表示します（kie.aiのクレジット、OpenAIの画像トークン、ElevenLabsの文字数、fal/Replicateの計算秒数）。Stabilityは定価を概算（≈）で表示します。おおよその目安を次に示します。最新の料金は必ずプロバイダーの料金表で確認してください。

- **fal.ai**：出力ごと（画像は1枚あたり数分の1セント〜数セント程度、動画は1秒ごと）。前払いクレジット制です。
- **kie.ai**：タスクごとのクレジット（同社のドキュメントでは、画像は通常10〜50クレジット、動画は100〜500クレジット）。
- **Replicate**：公式モデルは出力ごと、それ以外はGPU時間の秒数ごと。
- **OpenAI**：画像は品質とサイズ（トークン制）、TTSは文字数、文字起こしは分数、Soraは動画の秒数ごと。
- **Gemini**：Nano Bananaは画像ごと、Veoは動画の秒数ごと、TTSはトークンごと。一部のモデルには無料枠があります。
- **Stability AI**：クレジット制（1クレジット = $0.01）。Ultraは8、Coreは3、SD 3.5 Largeは6.5です。
- **ElevenLabs**：プランに含まれる文字数。音楽は生成ごと。
- **Runway / Luma**：動画の秒数または生成ごとのクレジット。

<a id="how-a-job-runs"></a>
## ジョブの流れ

1. リクエスト（AIスタジオ、エディターのボタン、ワークフロー、MCP、アプリ）が `genmedia_jobs`（サブアカウント、ユーザー、プロバイダー、モデル、機能、入力、ステータス）にジョブを作成し、すぐに応答を返します。
2. ジョブはバックグラウンドで送信されます。同期APIの場合（OpenAIの画像/音声、Stability、ElevenLabs、Gemini `generateContent`）はその場で完了します。非同期の場合（falのキュー、kieのタスク、Replicateのprediction、Gemini/Veoのオペレーション、OpenAI Sora、Runway、Luma）は、**スケジューラーが間隔を延ばしながらポーリング**します。
3. HyperLevelが公開された `https://` アドレスで動作している場合、対応するプロバイダーにはジョブごとの**コールバックURL**（`/hooks/genmedia/<token>`、ランダムな24バイト、SHA-256でのみ保存）が渡されます。署名付きのコールバックは検証されます。fal.ai（JWKSによるED25519）、Replicate（アカウントのWebhookシークレットによるHMAC）、kie.ai（接続に `webhookSecret` がある場合のHMAC）です。署名のないコールバック（Luma、シークレットなしのkie、偽造されたもの）は信頼されず、HyperLevelがすぐにプロバイダーへ問い合わせるきっかけになるだけです。
4. 結果は次の条件でダウンロードされます。**SSRFガード**（プライベート、ループバック、リンクローカル、メタデータのアドレスは不可。リテラルと解決後のIPを確認し、リダイレクトのたびに再確認。プロバイダーのキーはプロバイダー自身のホストにのみ送信）、**サイズ制限**（画像30 MB、音声60 MB、動画200 MB）、**バイト列によるタイプ確認**（PNG、JPEG、WebP、GIF、MP4/MOV/WebM、MP3/WAV/OGG/FLAC/M4A。HTML/SVGは不可）。GeminiのPCM形式の音声はWAVに変換されます。
5. ファイルは `data/genmedia/` に保存され、`/genmedia/f/<random>.<ext>` で配信されます（動画のシーク用にバイト範囲に対応）。**メディアライブラリへ**を使うと、結果がメディアライブラリ（`/uploads/…`）にコピーされます。ジョブを削除しても、ライブラリ内のコピーは残ります。アップロードした入力（参照画像、文字起こし用の録音）は30日後に削除されます。
6. 一時的なエラー（ネットワーク、429、5xx）は、バックオフを挟んで最大5回再試行されます。送信の再試行は、プロバイダーが429/5xxを返した場合に限られるため、タイムアウトで有料ジョブが二重に作られることはありません。ジョブは、15分（画像、音声）、20分（文字起こし）、45分（動画）でタイムアウトします。サブアカウントごとの同時実行は最大10ジョブです。

ジョブが完了すると、イベント `genmedia.completed`（`{contactId?, jobId, capability, url, urls, text}`）が発火します。ワークフローのトリガー**AIメディア完成**や送信Webhookに使えます。エラー時は `genmedia.failed` が発火します。

<a id="using-results-everywhere"></a>
## 結果をあらゆる場所で使う

- **ギャラリー**（タブごと）：プレビュー、プロバイダーの費用、*ダウンロード*、*メディアライブラリへ*、*ソーシャル投稿*（ソーシャルプランナーの下書き。画像は通常の経路、動画は署名付きメディアリンク）、*メール/ファネルへ*（ライブラリに追加してリンクをコピー）、*再生成*（同じ設定）、*バリエーション*（新しいシード）、*編集*（設定をフォームに読み込み）、*キャンセル*/*削除*。
- メールビルダーの画像ピッカー、ファネルビルダーの画像フィールド、ソーシャルのコンポーザー、ブログ/コース/コミュニティの画像ピッカーにある**AI画像を生成**：プロンプトを入力すると画像が生成され、メディアライブラリと該当フィールドに入ります。
- **ビデオスタジオ**：OpenShortsのAIショートは独自のfal.aiキーを使います。APIにはまだB-rollの入力がないため、生成した動画はビデオスタジオには連携されていません（ダウンロードするか、リンクを使ってください）。
- **Voice AI**：電話エージェントはTwilioの `<Say>` の音声で話します。ターンごとにElevenLabs/OpenAIの音声を再生するには、事前に生成した音声を使う `<Play>` のフローが必要で、遅延も増えるため、連携していません。

<a id="workflow-actions"></a>
## ワークフローアクション

| アクション | フィールド | 結果の保存先 |
| --- | --- | --- |
| **AI画像を生成**（`genmedia_image`） | 接続（任意）、モデル、差し込み項目を使えるプロンプト、アスペクト比 | コンタクトのカスタムフィールド（リンク）、コンタクトのメモ（リンク付き）、ソーシャル投稿の下書き、またはAIスタジオのみ |
| **AI動画を生成**（`genmedia_video`） | 上記 + 長さ | 同上 |
| **テキスト読み上げ**（`genmedia_tts`） | 差し込み項目を使えるテキスト、音声 | カスタムフィールドまたはメモ |

このアクションはジョブを開始し、ワークフローはそのまま進みます。結果はプロバイダーの処理が終わった時点で届きます（常にメディアライブラリにも保存されます）。後続の処理はトリガー**AIメディア完成**でつなげます。例：`{{event.url}}` を含むメールをコンタクトに送信します。

<a id="mcp-tools"></a>
## MCPツール

サブアカウント単位です（UIと同じ権限、チェック、監査ログ。アプリ内エージェントやClaude/ChatGPT/Codexでも自動的に使えます）：

- `ghl_generate_image`：プロンプト、モデル、アスペクト比、シード、参照用の `image_url`、生の `params`、`wait_seconds`（標準は60）
- `ghl_generate_video`：プロンプト、長さ、アスペクト比、開始画像。`wait_seconds` を指定しない限り、すぐに `job_id` を返します
- `ghl_generate_audio`：`kind: tts | music`、`text`、`voice`、`duration`
- `ghl_transcribe`：`audio_url` または `upload_id`、`language`
- `ghl_get_media_job`：ステータス、ファイルURL（メディアライブラリ）、テキスト、費用、エラー

<a id="add-any-provider-with-an-http-template"></a>
## HTTPテンプレートで任意のプロバイダーを追加する

AIスタジオ → **カスタムプロバイダー** → *+ テンプレート*。キー用に、BYOK設定でタイプ*カスタムプロバイダー（HTTP）*の接続を作成し（認証方式はbearer / header / query）、必要に応じてベースURLも指定します。

| フィールド | 意味 |
| --- | --- |
| アドレス | `https://…`、または接続のベースURLに続くパス。`{{api_key}}` はこことヘッダーでのみ使えます（それ以外では不可） |
| メソッド、ヘッダー | `POST`/`GET`/`PUT`、追加のヘッダー（JSON） |
| JSON Body | 差し込み項目 `{{prompt}}`、`{{negative_prompt}}`、`{{aspect_ratio}}`、`{{duration}}`、`{{seed}}`、`{{voice}}`、`{{language}}`、`{{model}}`、`{{image_url}}`、`{{audio_url}}`、`{{params.<field>}}`、`{{params}}`。文字列の中ではエスケープされます。`"{{seed}}"` のように文字列全体で指定すると、JSONの型（数値、オブジェクト、空の場合は `null`）が保たれます |
| 結果パス | ファイルの場所：`images[0].url`、`output`、`data[*].url`、`$.result.video`（URL、URLのリスト、または `url` を持つオブジェクト）。または**Base64**データ。音声文字起こしの場合：*テキストパス* |
| 非同期 | 最初の応答の値を使ったステータスURL（`https://api.example.com/v1/tasks/{{response.id}}`）、ステータスパスと「完了」の値、任意でエラーのパスと値およびエラーメッセージのパス、間隔 |

例：非同期の画像API

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

ファイルそのものを返すAPI（多くのTTSサービス）では結果パスは不要です。有効なメディアファイルであるバイナリの応答は、そのまま受け取られます。自分のネットワーク内のセルフホスト型サービス（ComfyUI、ローカルのTTSなど）は、サーバーを `PGHL_ALLOW_PRIVATE_FETCH=1` で起動しない限り、SSRFガードによってブロックされます。

<a id="security--rights"></a>
## セキュリティと権限

- ジョブ、ファイル、テンプレート、入力はサブアカウント単位で管理されます。他のサブアカウントからは404になります。保存されるファイル名はメディアライブラリと同様にランダム（24文字）です。
- クライアントのログインには、コンテンツ領域の*ソーシャルプランナー*、*ファネルとWebサイト*、*キャンペーンとテンプレート*、*コース*のいずれかが必要です。メニューの項目は*ソーシャルプランナー*に連動します。SaaSモードでは、プランにこれらの領域がまったく含まれていない場合、AIスタジオは閉じられ、一時停止中のアカウントは読み取り専用になります。ソーシャルチャネルへの投稿には、さらにソーシャルの領域が必要です。
- サブアカウントのAPIキーとMCPのOAuthトークンは、そのサブアカウントにのみ届きます。デバイストークン（`ghm_…`）は `/api/mobile/genmedia` でのみ使えます。
- プロンプトとパラメーターは検証されます（長さ、JSONオブジェクトは20 KB以内、アスペクト比、長さ）。参照ファイルは自分でアップロードしたものか、公開されている `https://` のリンクである必要があります。kie.aiのタスクパスは、接続のホスト上の `/api/…` パスでなければなりません。

<a id="configuration"></a>
## 設定

| 変数 | 標準値 | 意味 |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | 保存する結果の最大サイズ |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | タイプ別に15/20/45 | ジョブをこの分数で打ち切る |
| `PGHL_ALLOW_PRIVATE_FETCH` | オフ | プライベート/LANアドレスを許可する（セルフホスト型の生成サービス用） |

## API

REST APIのエンドポイントは [docs/api.md → KI-Studio](api.md#ai-studio-media-generation) を、`POST /api/mobile/genmedia` は [Mobile-App](api.md#mobile-app) を参照してください。

<a id="to-verify-with-real-keys"></a>
## 実際のキーで確認すべきこと

アダプターはプロバイダーの公開ドキュメント（2026年10月時点）に従っており、実際のアカウントではなく、記録した形式のダミーでテストされています。実際のキーでの確認をおすすめする項目：モデルごとのfalの入力フィールド名（`image_size` と `aspect_ratio`、長さの形式）、kie.aiのマーケットのモデルIDとSuno/Midjourneyの旧エンドポイント、Gemini `imageConfig` とVeo `durationSeconds` の型、データURLを使ったOpenAI `images/edits` のJSON、Stabilityのmultipartのフィールド名、ElevenLabsの費用ヘッダー名、トークンが必要なReplicateのファイルURL、falとReplicateのWebhook署名。
