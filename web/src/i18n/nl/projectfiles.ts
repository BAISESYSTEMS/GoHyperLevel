import type { Catalog } from '../registry';

/** Dutch – projectfiles. */
export default {
  'Dateien': 'Bestanden',
  '{n} Dateien': { one: '{n} bestand', other: '{n} bestanden' },
  'Gelöscht': 'Verwijderd',
  'Herunterladen': 'Downloaden',
  'Löschen': 'Verwijderen',
  '„{path}“ endgültig löschen?': '‘{path}’ definitief verwijderen?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Nog geen bestanden. Claude bewaart hier de instructies en kennisbestanden van een Claude-project of bestanden uit een repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
