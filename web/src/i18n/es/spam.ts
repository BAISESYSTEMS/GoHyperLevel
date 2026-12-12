import type { Catalog } from '../registry';

/** Spanish – mark as spam and block sender (pages/InboxSpam.tsx). */
export default {
  Spam: 'Spam',
  Belästigung: 'Acoso',
  Sonstiges: 'Otro',
  Blockiert: 'Bloqueado',
  '{m} Nachrichten, {c} Anrufe abgefangen': '{m} mensajes, {c} llamadas interceptados',
  'Blockierung aufgehoben': 'Bloqueo retirado',
  Entsperren: 'Desbloquear',
  'Als Spam markieren und Absender blockieren': 'Marcar como spam y bloquear al remitente',
  'Als Spam markieren & blockieren': 'Marcar como spam y bloquear',
  'Absender blockiert': 'Remitente bloqueado',
  Blockieren: 'Bloquear',
  'Neue Nachrichten dieses Absenders werden still archiviert – ohne Benachrichtigung und ohne Workflow. Anrufe werden abgewiesen. Die Konversation verschwindet aus dem Posteingang (Filter „Spam“).':
    'Los mensajes nuevos de este remitente se archivan en silencio: sin notificación y sin workflow. Las llamadas se rechazan. La conversación desaparece de la bandeja de entrada (filtro “Spam”).',
  Grund: 'Motivo',
  'Notiz (optional)': 'Nota (opcional)',
  'Rückgängig jederzeit mit „Entsperren“ in der Konversation.': 'Puedes deshacerlo en cualquier momento con “Desbloquear” en la conversación.',
} satisfies Catalog;
