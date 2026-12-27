import type { Catalog } from '../registry';

/** Ukrainian – projectfiles. */
export default {
  'Dateien': 'Файли',
  '{n} Dateien': { one: '{n} файл', few: '{n} файли', many: '{n} файлів', other: '{n} файлу' },
  'Gelöscht': 'Видалено',
  'Herunterladen': 'Скачати',
  'Löschen': 'Видалити',
  '„{path}“ endgültig löschen?': 'Видалити «{path}» назавжди?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Файлів ще немає. Claude зберігає тут інструкції та файли знань проєкту Claude або файли з репозиторію (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
