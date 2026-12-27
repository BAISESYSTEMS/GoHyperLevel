import type { Catalog } from '../registry';

/** Russian – projectfiles. */
export default {
  'Dateien': 'Файлы',
  '{n} Dateien': { one: '{n} файл', few: '{n} файла', many: '{n} файлов', other: '{n} файла' },
  'Gelöscht': 'Удалено',
  'Herunterladen': 'Скачать',
  'Löschen': 'Удалить',
  '„{path}“ endgültig löschen?': 'Удалить «{path}» навсегда?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Файлов пока нет. Claude сохраняет здесь инструкции и файлы знаний проекта Claude или файлы из репозитория (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
