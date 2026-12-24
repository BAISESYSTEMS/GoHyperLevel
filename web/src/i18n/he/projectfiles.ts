import type { Catalog } from '../registry';

/** Hebrew – projectfiles. */
export default {
  'Dateien': 'קבצים',
  '{n} Dateien': { one: 'קובץ {n}', two: '{n} קבצים', other: '{n} קבצים' },
  'Gelöscht': 'נמחק',
  'Herunterladen': 'הורדה',
  'Löschen': 'מחיקה',
  '„{path}“ endgültig löschen?': 'למחוק את „{path}” לצמיתות?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'אין עדיין קבצים. Claude מאחסן כאן הוראות וקובצי ידע של פרויקט Claude או קבצים ממאגר (MCP: ghl_import_claude_project, ghl_upload_files).',
} satisfies Catalog;
