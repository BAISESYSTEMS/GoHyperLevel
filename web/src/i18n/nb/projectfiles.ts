import type { Catalog } from '../registry';

/** Norwegian Bokmål – projectfiles. */
export default {
  'Dateien': 'Filer',
  '{n} Dateien': { one: '{n} fil', other: '{n} filer' },
  'Gelöscht': 'Slettet',
  'Herunterladen': 'Last ned',
  'Löschen': 'Slett',
  '„{path}“ endgültig löschen?': 'Slette «{path}» permanent?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Ingen filer ennå. Claude legger her instruksjoner og kunnskapsfiler fra et Claude-prosjekt eller filer fra et repo (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
