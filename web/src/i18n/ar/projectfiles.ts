import type { Catalog } from '../registry';

/** Arabic – projectfiles. */
export default {
  'Dateien': 'الملفات',
  '{n} Dateien': { zero: 'لا توجد ملفات', one: 'ملف واحد', two: 'ملفان', few: '{n} ملفات', many: '{n} ملفًا', other: '{n} ملف' },
  'Gelöscht': 'محذوف',
  'Herunterladen': 'تنزيل',
  'Löschen': 'حذف',
  '„{path}“ endgültig löschen?': 'هل تريد حذف «{path}» نهائيًا؟',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'لا توجد ملفات بعد. يحفظ Claude هنا التعليمات وملفات المعرفة الخاصة بمشروع Claude أو ملفات من مستودع (MCP: ghl_import_claude_project و ghl_upload_files).',
} satisfies Catalog;
