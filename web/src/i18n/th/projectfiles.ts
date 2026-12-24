import type { Catalog } from '../registry';

/** Thai – projectfiles. */
export default {
  'Dateien': 'ไฟล์',
  '{n} Dateien': { other: '{n} ไฟล์' },
  'Gelöscht': 'ลบแล้ว',
  'Herunterladen': 'ดาวน์โหลด',
  'Löschen': 'ลบ',
  '„{path}“ endgültig löschen?': 'ลบ “{path}” อย่างถาวรหรือไม่',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).': 'ยังไม่มีไฟล์ Claude จะเก็บคำสั่งและไฟล์ความรู้ของโปรเจกต์ Claude หรือไฟล์จาก repository ไว้ที่นี่ (MCP: ghl_import_claude_project, ghl_upload_files)',
} satisfies Catalog;
