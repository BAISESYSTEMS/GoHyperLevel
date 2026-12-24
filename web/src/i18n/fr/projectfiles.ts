import type { Catalog } from '../registry';

/** French – projectfiles. */
export default {
  'Dateien': 'Fichiers',
  '{n} Dateien': { one: '{n} fichier', other: '{n} fichiers' },
  'Gelöscht': 'Supprimé',
  'Herunterladen': 'Télécharger',
  'Löschen': 'Supprimer',
  '„{path}“ endgültig löschen?': 'Supprimer « {path} » définitivement ?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Pas encore de fichiers. Claude dépose ici les instructions et fichiers de connaissances d’un projet Claude ou des fichiers d’un dépôt (MCP : ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
