import type { Catalog } from '../registry';

/** Italian – projectfiles. */
export default {
  'Dateien': 'File',
  '{n} Dateien': { one: '{n} file', other: '{n} file' },
  'Gelöscht': 'Eliminato',
  'Herunterladen': 'Scarica',
  'Löschen': 'Elimina',
  '„{path}“ endgültig löschen?': 'Eliminare definitivamente “{path}”?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Ancora nessun file. Qui Claude salva le istruzioni e i file di conoscenza di un progetto Claude o i file di un repository (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
