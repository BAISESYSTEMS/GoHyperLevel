import type { Catalog } from '../registry';

/** Traditional Chinese – callerids. */
export default {
  'Bestätigungsanruf starten': '開始驗證通話',
  'Bezeichnung (optional)': '名稱（選填）',
  'Danach ist die Nummer als Absender wählbar. Kam kein Anruf, schließe das Fenster und starte es neu.': '之後即可選此號碼作為來電顯示。如果沒有接到電話，請關閉視窗後重新開始。',
  'Eigene Nummer als Absender': '以自己的號碼作為來電顯示',
  'Eigene Nummer bestätigen': '驗證自己的號碼',
  'Erste Twilio-Nummer ({n})': '第一個 Twilio 號碼（{n}）',
  'Gespeichert': '已儲存',
  'Ich habe den Code eingegeben': '我已輸入驗證碼',
  'Im Format +49…; die Nummer muss gerade erreichbar sein.': '格式為 +49…；號碼目前必須能接聽。',
  'Nummer bestätigen': '驗證號碼',
  'Nummer': '號碼',
  'Prüfen': '檢查',
  'Ruf mit deiner bestehenden Festnetz- oder Handynummer an, statt mit der Twilio-Nummer: Twilio ruft die Nummer einmal an, du tippst den angezeigten Code ein. Gilt für Browser-Telefon, Power-Dialer, Klick-Anruf und KI-Anrufe. Eingehende Anrufe auf diese Nummer laufen weiter wie bisher.': '以現有的市話或手機號碼撥出，而非 Twilio 號碼：Twilio 會撥打該號碼一次，請輸入顯示的驗證碼。適用於瀏覽器電話、強力撥號器、點擊撥號和 AI 通話。撥入該號碼的來電照常運作。',
  'Standard-Absender': '預設來電顯示',
  'Status': '狀態',
  'Twilio ruft jetzt {n} an. Nimm ab und tippe diesen Code ein:': 'Twilio 正在撥打 {n}。請接聽並輸入此驗證碼：',
  'bestätigt': '已驗證',
  'fehlgeschlagen': '失敗',
  'wartet auf Code {code}': '等待驗證碼 {code}',
  'z. B. Büro': '例如：辦公室',
  '{n} als Absender entfernen?': '要移除來電顯示號碼 {n} 嗎？',
  '{n} entfernen': '移除 {n}',
} satisfies Catalog;
