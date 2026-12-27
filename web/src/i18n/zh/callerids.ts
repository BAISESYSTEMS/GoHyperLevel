import type { Catalog } from '../registry';

/** Simplified Chinese – callerids. */
export default {
  'Bestätigungsanruf starten': '发起验证来电',
  'Bezeichnung (optional)': '名称（可选）',
  'Danach ist die Nummer als Absender wählbar. Kam kein Anruf, schließe das Fenster und starte es neu.': '完成后，该号码即可选作主叫号码。如果没有来电，请关闭窗口并重新开始。',
  'Eigene Nummer als Absender': '自有号码作为主叫号码',
  'Eigene Nummer bestätigen': '验证自有号码',
  'Erste Twilio-Nummer ({n})': '第一个 Twilio 号码（{n}）',
  'Gespeichert': '已保存',
  'Ich habe den Code eingegeben': '我已输入验证码',
  'Im Format +49…; die Nummer muss gerade erreichbar sein.': '格式为 +49…；该号码此刻必须可接通。',
  'Nummer bestätigen': '验证号码',
  'Nummer': '号码',
  'Prüfen': '检查',
  'Ruf mit deiner bestehenden Festnetz- oder Handynummer an, statt mit der Twilio-Nummer: Twilio ruft die Nummer einmal an, du tippst den angezeigten Code ein. Gilt für Browser-Telefon, Power-Dialer, Klick-Anruf und KI-Anrufe. Eingehende Anrufe auf diese Nummer laufen weiter wie bisher.': '用您现有的固话或手机号码外呼，而不是 Twilio 号码：Twilio 会拨打该号码一次，您输入显示的验证码即可。适用于浏览器电话、批量外呼、点击拨号和 AI 通话。该号码的来电仍按原有方式处理。',
  'Standard-Absender': '默认主叫号码',
  'Status': '状态',
  'Twilio ruft jetzt {n} an. Nimm ab und tippe diesen Code ein:': 'Twilio 正在拨打 {n}。请接听并输入此验证码：',
  'bestätigt': '已验证',
  'fehlgeschlagen': '失败',
  'wartet auf Code {code}': '等待验证码 {code}',
  'z. B. Büro': '例如：办公室',
  '{n} als Absender entfernen?': '移除 {n} 作为主叫号码？',
  '{n} entfernen': '移除 {n}',
} satisfies Catalog;
