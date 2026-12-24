import type { Catalog } from '../registry';

/** Japanese – projectfiles. */
export default {
  'Dateien': 'ファイル',
  '{n} Dateien': { other: '{n}ファイル' },
  'Gelöscht': '削除しました',
  'Herunterladen': 'ダウンロード',
  'Löschen': '削除',
  '„{path}“ endgültig löschen?': '「{path}」を完全に削除しますか？',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'ファイルはまだありません。ここには、Claudeプロジェクトの指示とナレッジファイル、またはリポジトリのファイルが保存されます（MCP：ghl_import_claude_project、ghl_upload_files）。',
} satisfies Catalog;
