import type { Catalog } from '../registry';

/** Bengali – projectfiles. */
export default {
  'Dateien': 'ফাইল',
  '{n} Dateien': { one: '{n}টি ফাইল', other: '{n}টি ফাইল' },
  'Gelöscht': 'মোছা',
  'Herunterladen': 'ডাউনলোড করুন',
  'Löschen': 'মুছুন',
  '„{path}“ endgültig löschen?': '“{path}” স্থায়ীভাবে মুছবেন?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'এখনো কোনো ফাইল নেই। Claude এখানে Claude প্রজেক্টের নির্দেশনা ও জ্ঞানের ফাইল বা রিপোর ফাইল রাখে (MCP: ghl_import_claude_project, ghl_upload_files)।',
} satisfies Catalog;
