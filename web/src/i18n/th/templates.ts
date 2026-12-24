import type { Catalog } from '../registry';

/** Thai – templates. */
export default {
  'Geladen: {forms} Formulare, {workflows} Workflows, {articles} Hilfe-Artikel, {routines} Routinen': 'โหลดแล้ว: แบบฟอร์ม {forms}, เวิร์กโฟลว์ {workflows}, บทความช่วยเหลือ {articles}, รูทีน {routines}',
  'Nicht alles ging: {list}': 'บางรายการไม่สำเร็จ: {list}',
  'Vorlagen von {brand}': 'เทมเพลตจาก {brand}',
  'Fertige Startpakete für eine ganze Firma – mit einem Klick in einen Sub-Account geladen. Workflows kommen als Entwurf, Hilfe-Artikel als Entwurf.': 'ชุดเริ่มต้นสำเร็จรูปสำหรับทั้งบริษัท โหลดเข้าบัญชีย่อยได้ในคลิกเดียว เวิร์กโฟลว์และบทความช่วยเหลือจะเข้ามาเป็นฉบับร่าง',
  'hier geladen': 'โหลดที่นี่แล้ว',
  '{pipelines} Pipelines · {forms} Formulare · {workflows} Workflows · {templates} E-Mail-Vorlagen · {articles} Hilfe-Artikel · {dashboards} Dashboard · {routines} Routinen': 'ไปป์ไลน์ {pipelines} · แบบฟอร์ม {forms} · เวิร์กโฟลว์ {workflows} · เทมเพลตอีเมล {templates} · บทความช่วยเหลือ {articles} · แดชบอร์ด {dashboards} · รูทีน {routines}',
  'In Sub-Account laden': 'โหลดเข้าบัญชีย่อย',
  '„{name}“ laden': 'โหลด “{name}”',
  'Abbrechen': 'ยกเลิก',
  'Lädt …': 'กำลังโหลด …',
  'Laden': 'โหลด',
  'Fügt alles als Kopie hinzu. Bestehendes bleibt unverändert; ein leerer Sub-Account bekommt statt der Standard-Pipeline die drei Pipelines der Vorlage.': 'เพิ่มทุกอย่างเป็นสำเนา ข้อมูลเดิมไม่เปลี่ยนแปลง บัญชีย่อยที่ว่างจะได้ไปป์ไลน์สามรายการของเทมเพลตแทนไปป์ไลน์เริ่มต้น',
  'Ziel-Sub-Account': 'บัญชีย่อยปลายทาง',
  'Workflows gleich aktivieren (sonst als Entwurf – empfohlen, bis E-Mail-Versand und Texte geprüft sind)': 'เปิดใช้งานเวิร์กโฟลว์ทันที (ไม่เช่นนั้นจะเป็นฉบับร่าง แนะนำจนกว่าจะตรวจสอบการส่งอีเมลและข้อความแล้ว)',
  'Diese Vorlage ist hier schon geladen – ein zweites Mal legt alles doppelt an.': 'โหลดเทมเพลตนี้ที่นี่ไปแล้ว การโหลดอีกครั้งจะสร้างทุกอย่างซ้ำ',
  'Pipelines': 'ไปป์ไลน์',
  'Formulare': 'แบบฟอร์ม',
  'Workflows': 'เวิร์กโฟลว์',
} satisfies Catalog;
