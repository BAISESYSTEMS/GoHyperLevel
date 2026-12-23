import type { Catalog } from '../registry';

/** Japanese – templates. */
export default {
  'Geladen: {forms} Formulare, {workflows} Workflows, {articles} Hilfe-Artikel, {routines} Routinen': '読み込みました：フォーム{forms}件、ワークフロー{workflows}件、ヘルプ記事{articles}件、ルーティン{routines}件',
  'Nicht alles ging: {list}': '一部読み込めませんでした：{list}',
  'Vorlagen von {brand}': '{brand}のテンプレート',
  'Fertige Startpakete für eine ganze Firma – mit einem Klick in einen Sub-Account geladen. Workflows kommen als Entwurf, Hilfe-Artikel als Entwurf.': '会社まるごとの完成済みスターターキットを、ワンクリックでサブアカウントに読み込みます。ワークフローとヘルプ記事は下書きとして追加されます。',
  'hier geladen': '読み込み済み',
  '{pipelines} Pipelines · {forms} Formulare · {workflows} Workflows · {templates} E-Mail-Vorlagen · {articles} Hilfe-Artikel · {dashboards} Dashboard · {routines} Routinen': 'パイプライン{pipelines}個 · フォーム{forms}個 · ワークフロー{workflows}個 · メールテンプレート{templates}個 · ヘルプ記事{articles}個 · ダッシュボード{dashboards}個 · ルーティン{routines}個',
  'In Sub-Account laden': 'サブアカウントへ読み込み',
  '„{name}“ laden': '「{name}」を読み込み',
  'Abbrechen': 'キャンセル',
  'Lädt …': '読み込み中…',
  'Laden': '読み込み',
  'Fügt alles als Kopie hinzu. Bestehendes bleibt unverändert; ein leerer Sub-Account bekommt statt der Standard-Pipeline die drei Pipelines der Vorlage.': 'すべてをコピーとして追加します。既存の内容は変更されません。空のサブアカウントには、標準のパイプラインの代わりにテンプレートの3つのパイプラインが入ります。',
  'Ziel-Sub-Account': '読み込み先のサブアカウント',
  'Workflows gleich aktivieren (sonst als Entwurf – empfohlen, bis E-Mail-Versand und Texte geprüft sind)': 'ワークフローをすぐに有効化（メール送信と文面を確認するまでは下書きのままがおすすめです）',
  'Diese Vorlage ist hier schon geladen – ein zweites Mal legt alles doppelt an.': 'このテンプレートはすでに読み込み済みです。もう一度読み込むと、すべてが重複して作成されます。',
  'Pipelines': 'パイプライン',
  'Formulare': 'フォーム',
  'Workflows': 'ワークフロー',
} satisfies Catalog;
