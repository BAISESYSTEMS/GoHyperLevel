import type { Catalog } from '../registry';

/** Vietnamese – projectfiles. */
export default {
  'Dateien': 'Tệp',
  '{n} Dateien': { other: '{n} tệp' },
  'Gelöscht': 'Đã xóa',
  'Herunterladen': 'Tải xuống',
  'Löschen': 'Xóa',
  '„{path}“ endgültig löschen?': 'Xóa vĩnh viễn “{path}”?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Chưa có tệp nào. Claude lưu tại đây hướng dẫn và tệp kiến thức của một dự án Claude hoặc tệp từ một repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
