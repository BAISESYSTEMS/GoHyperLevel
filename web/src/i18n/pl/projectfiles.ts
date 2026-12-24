import type { Catalog } from '../registry';

/** Polish – projectfiles. */
export default {
  'Dateien': 'Pliki',
  '{n} Dateien': { one: '{n} plik', few: '{n} pliki', many: '{n} plików', other: '{n} pliku' },
  'Gelöscht': 'Usunięto',
  'Herunterladen': 'Pobierz',
  'Löschen': 'Usuń',
  '„{path}“ endgültig löschen?': 'Trwale usunąć „{path}”?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Nie ma jeszcze plików. Claude zapisuje tu instrukcje i pliki wiedzy projektu Claude lub pliki z repozytorium (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
