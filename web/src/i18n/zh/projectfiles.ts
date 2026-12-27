import type { Catalog } from '../registry';

/** Simplified Chinese – projectfiles. */
export default {
  'Dateien': '文件',
  '{n} Dateien': { other: '{n} 个文件' },
  'Gelöscht': '已删除',
  'Herunterladen': '下载',
  'Löschen': '删除',
  '„{path}“ endgültig löschen?': '永久删除“{path}”？',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': '暂无文件。Claude 会在此存放 Claude 项目的指令和知识文件，或代码仓库中的文件（MCP：ghl_import_claude_project、ghl_upload_files）。',
} satisfies Catalog;
