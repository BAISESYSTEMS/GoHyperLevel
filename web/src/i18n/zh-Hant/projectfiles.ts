import type { Catalog } from '../registry';

/** Traditional Chinese – projectfiles. */
export default {
  'Dateien': '檔案',
  '{n} Dateien': { other: '{n} 個檔案' },
  'Gelöscht': '已刪除',
  'Herunterladen': '下載',
  'Löschen': '刪除',
  '„{path}“ endgültig löschen?': '要永久刪除「{path}」嗎？',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': '尚無檔案。Claude 會在此存放 Claude 專案的指示與知識檔案，或儲存庫中的檔案（MCP：ghl_import_claude_project、ghl_upload_files）。',
} satisfies Catalog;
