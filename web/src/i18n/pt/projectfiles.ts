import type { Catalog } from '../registry';

/** Brazilian Portuguese – projectfiles. */
export default {
  'Dateien': 'Arquivos',
  '{n} Dateien': { one: '{n} arquivo', other: '{n} arquivos' },
  'Gelöscht': 'Excluído',
  'Herunterladen': 'Baixar',
  'Löschen': 'Excluir',
  '„{path}“ endgültig löschen?': 'Excluir “{path}” definitivamente?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Ainda sem arquivos. O Claude coloca aqui instruções e arquivos de conhecimento de um projeto do Claude ou arquivos de um repositório (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
