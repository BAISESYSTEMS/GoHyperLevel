import type { Catalog } from '../registry';

/** Traditional Chinese – spam. */
export default {
  'Spam': '垃圾訊息',
  'Belästigung': '騷擾',
  'Sonstiges': '其他',
  'Blockiert': '已封鎖',
  '{m} Nachrichten, {c} Anrufe abgefangen': '已攔截 {m} 則訊息、{c} 通來電',
  'Blockierung aufgehoben': '已解除封鎖',
  'Entsperren': '解除封鎖',
  'Als Spam markieren und Absender blockieren': '標示為垃圾訊息並封鎖寄件者',
  'Als Spam markieren & blockieren': '標示垃圾並封鎖',
  'Absender blockiert': '寄件者已封鎖',
  'Blockieren': '封鎖',
  'Neue Nachrichten dieses Absenders werden still archiviert – ohne Benachrichtigung und ohne Workflow. Anrufe werden abgewiesen. Die Konversation verschwindet aus dem Posteingang (Filter „Spam“).': '此寄件者的新訊息會靜默封存，不發通知、不觸發工作流程。來電會被拒接。對話會從收件匣移除（篩選條件「垃圾訊息」）。',
  'Grund': '原因',
  'Notiz (optional)': '備註（選填）',
  'Rückgängig jederzeit mit „Entsperren“ in der Konversation.': '可隨時在對話中按「解除封鎖」復原。',
} satisfies Catalog;
