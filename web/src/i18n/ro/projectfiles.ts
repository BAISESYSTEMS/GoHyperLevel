import type { Catalog } from '../registry';

/** Romanian – projectfiles. */
export default {
  'Dateien': 'Fișiere',
  '{n} Dateien': { one: '{n} fișier', few: '{n} fișiere', other: '{n} de fișiere' },
  'Gelöscht': 'Șters',
  'Herunterladen': 'Descarcă',
  'Löschen': 'Șterge',
  '„{path}“ endgültig löschen?': 'Ștergi definitiv „{path}”?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Încă nu există fișiere. Claude pune aici instrucțiunile și fișierele de cunoștințe ale unui proiect Claude sau fișiere dintr-un repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
