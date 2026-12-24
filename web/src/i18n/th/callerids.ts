import type { Catalog } from '../registry';

/** Thai – callerids. */
export default {
  'Bestätigungsanruf starten': 'เริ่มการโทรยืนยัน',
  'Bezeichnung (optional)': 'ป้ายกำกับ (ไม่บังคับ)',
  'Danach ist die Nummer als Absender wählbar. Kam kein Anruf, schließe das Fenster und starte es neu.': 'หลังจากนั้นจะเลือกหมายเลขนี้เป็นหมายเลขผู้โทรได้ หากไม่มีสายเข้า ให้ปิดหน้าต่างแล้วเริ่มใหม่',
  'Eigene Nummer als Absender': 'ใช้หมายเลขของตนเองเป็นหมายเลขผู้โทร',
  'Eigene Nummer bestätigen': 'ยืนยันหมายเลขของตนเอง',
  'Erste Twilio-Nummer ({n})': 'หมายเลข Twilio แรก ({n})',
  'Gespeichert': 'บันทึกแล้ว',
  'Ich habe den Code eingegeben': 'ป้อนรหัสแล้ว',
  'Im Format +49…; die Nummer muss gerade erreichbar sein.': 'ในรูปแบบ +49… และหมายเลขต้องรับสายได้ในขณะนี้',
  'Nummer bestätigen': 'ยืนยันหมายเลข',
  'Nummer': 'หมายเลข',
  'Prüfen': 'ตรวจสอบ',
  'Ruf mit deiner bestehenden Festnetz- oder Handynummer an, statt mit der Twilio-Nummer: Twilio ruft die Nummer einmal an, du tippst den angezeigten Code ein. Gilt für Browser-Telefon, Power-Dialer, Klick-Anruf und KI-Anrufe. Eingehende Anrufe auf diese Nummer laufen weiter wie bisher.': 'โทรออกด้วยหมายเลขโทรศัพท์บ้านหรือมือถือที่มีอยู่แทนหมายเลข Twilio: Twilio จะโทรเข้าหมายเลขนั้นหนึ่งครั้ง แล้วให้พิมพ์รหัสที่แสดง ใช้ได้กับโทรศัพท์ในเบราว์เซอร์ Power Dialer การคลิกเพื่อโทร และการโทรด้วย AI สายเรียกเข้าที่หมายเลขนี้ยังทำงานเหมือนเดิม',
  'Standard-Absender': 'หมายเลขผู้โทรเริ่มต้น',
  'Status': 'สถานะ',
  'Twilio ruft jetzt {n} an. Nimm ab und tippe diesen Code ein:': 'Twilio กำลังโทรไปที่ {n} รับสายแล้วพิมพ์รหัสนี้:',
  'bestätigt': 'ยืนยันแล้ว',
  'fehlgeschlagen': 'ล้มเหลว',
  'wartet auf Code {code}': 'รอรหัส {code}',
  'z. B. Büro': 'เช่น สำนักงาน',
  '{n} als Absender entfernen?': 'นำ {n} ออกจากหมายเลขผู้โทรหรือไม่',
  '{n} entfernen': 'นำ {n} ออก',
} satisfies Catalog;
