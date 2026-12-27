import type { Catalog } from '../registry';

/** Danish – projectfiles. */
export default {
  'Dateien': 'Filer',
  '{n} Dateien': { one: '{n} fil', other: '{n} filer' },
  'Gelöscht': 'Slettet',
  'Herunterladen': 'Download',
  'Löschen': 'Slet',
  '„{path}“ endgültig löschen?': 'Slet „{path}“ permanent?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Ingen filer endnu. Claude gemmer her instruktioner og vidensfiler fra et Claude-projekt eller filer fra et repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
