import type { Catalog } from '../registry';

/** Czech – projectfiles. */
export default {
  'Dateien': 'Soubory',
  '{n} Dateien': { one: '{n} soubor', few: '{n} soubory', many: '{n} souboru', other: '{n} souborů' },
  'Gelöscht': 'Smazáno',
  'Herunterladen': 'Stáhnout',
  'Löschen': 'Smazat',
  '„{path}“ endgültig löschen?': 'Trvale smazat „{path}“?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Zatím žádné soubory. Claude sem ukládá pokyny a soubory znalostí z projektu Claude nebo soubory z repozitáře (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
