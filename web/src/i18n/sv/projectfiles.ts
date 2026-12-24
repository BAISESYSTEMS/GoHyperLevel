import type { Catalog } from '../registry';

/** Swedish – projectfiles. */
export default {
  'Dateien': 'Filer',
  '{n} Dateien': { one: '{n} fil', other: '{n} filer' },
  'Gelöscht': 'Raderat',
  'Herunterladen': 'Ladda ner',
  'Löschen': 'Radera',
  '„{path}“ endgültig löschen?': 'Radera ”{path}” permanent?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Inga filer än. Claude lägger här instruktioner och kunskapsfiler från ett Claude-projekt eller filer från ett repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
