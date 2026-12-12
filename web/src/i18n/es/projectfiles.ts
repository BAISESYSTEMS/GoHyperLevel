import type { Catalog } from '../registry';

/** Spanish – the project's stored files on the project profile (pages/ProjectFiles.tsx). */
export default {
  Dateien: 'Archivos',
  '{n} Dateien': { one: '{n} archivo', other: '{n} archivos' },
  Gelöscht: 'Eliminado',
  Herunterladen: 'Descargar',
  Löschen: 'Eliminar',
  '„{path}“ endgültig löschen?': '¿Eliminar “{path}” definitivamente?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).':
    'Aún no hay archivos. Claude guarda aquí las instrucciones y los archivos de conocimiento de un proyecto de Claude o archivos de un repositorio (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
