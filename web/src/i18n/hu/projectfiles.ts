import type { Catalog } from '../registry';

/** Hungarian – projectfiles. */
export default {
  'Dateien': 'Fájlok',
  '{n} Dateien': { one: '{n} fájl', other: '{n} fájl' },
  'Gelöscht': 'Törölve',
  'Herunterladen': 'Letöltés',
  'Löschen': 'Törlés',
  '„{path}“ endgültig löschen?': 'Véglegesen törli: „{path}”?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Még nincsenek fájlok. A Claude ide teszi egy Claude-projekt utasításait és tudásfájljait vagy egy repó fájljait (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
