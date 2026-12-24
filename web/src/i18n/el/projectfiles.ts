import type { Catalog } from '../registry';

/** Greek – projectfiles. */
export default {
  'Dateien': 'Αρχεία',
  '{n} Dateien': { one: '{n} αρχείο', other: '{n} αρχεία' },
  'Gelöscht': 'Διαγράφηκε',
  'Herunterladen': 'Λήψη',
  'Löschen': 'Διαγραφή',
  '„{path}“ endgültig löschen?': 'Οριστική διαγραφή του «{path}»;',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Δεν υπάρχουν ακόμη αρχεία. Το Claude αποθηκεύει εδώ τις οδηγίες και τα αρχεία γνώσεων ενός έργου Claude ή αρχεία από ένα repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
