import type { Catalog } from '../registry';

/** Turkish – projectfiles. */
export default {
  'Dateien': 'Dosyalar',
  '{n} Dateien': { one: '{n} dosya', other: '{n} dosya' },
  'Gelöscht': 'Silindi',
  'Herunterladen': 'İndir',
  'Löschen': 'Sil',
  '„{path}“ endgültig löschen?': '“{path}” kalıcı olarak silinsin mi?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'Henüz dosya yok. Claude, bir Claude projesinin talimat ve bilgi dosyalarını veya bir repodaki dosyaları buraya koyar (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
