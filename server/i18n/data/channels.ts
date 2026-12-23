import { localizeData, localizeErrors, type DataDict, type DataLang } from '../data.js';

/**
 * Channels: what "Test connection" and "Subscribe" answer in the settings (server/modules/meta-channels.ts, telegram.ts,
 * discord.ts, slack-bridge.ts, igcomments.ts, sms-providers.ts with server/services/sms-providers.ts). Names of pages,
 * accounts and bots stay as they are; the parts of a line are joined with " · " and translated one by one. Keys: the
 * German texts in those files; see server/i18n/data.ts.
 */
export const CHANNELS_TEXTS: DataDict = {
  en: {
    // WhatsApp, Messenger, Instagram
    verbunden: 'connected',
    'Qualität {v0}': 'quality {v0}',
    'Konto „{v0}“': 'account “{v0}”',
    'Business-Konto-ID fehlt (für Vorlagen nötig)': 'the Business account ID is missing (needed for templates)',
    'Seite „{v0}“': 'page “{v0}”',
    'App abonniert, Webhook-Adresse gesetzt': 'App subscribed, webhook address set',
    'Seite „{v0}“ abonniert (Messenger und Instagram)': 'Page “{v0}” subscribed (Messenger and Instagram)',
    'Seite abonniert (Messenger und Instagram)': 'Page subscribed (Messenger and Instagram)',
    'Seite abonniert: Kommentare (feed) und Nachrichten': 'Page subscribed: comments (feed) and messages',
    'Instagram-Konto abonniert: Kommentare (comments) und Nachrichten': 'Instagram account subscribed: comments and messages',
    // Telegram, Discord, Slack
    'Webhook aktiv': 'webhook active',
    'Webhook zeigt woandershin': 'webhook points somewhere else',
    'Webhook noch nicht gesetzt': 'webhook not set yet',
    '{v0} wartende Updates': '{v0} updates waiting',
    '{v0} Server': '{v0} servers',
    'verbindet …': 'connecting …',
    'Testnachricht gesendet': 'Test message sent',
    'Testnachricht in {v0} gesendet': 'Test message sent to {v0}',
    // SMS providers
    'Guthaben {v0}': 'balance {v0}',
    Verbunden: 'Connected',
    'Kanal „{v0}“ ({v1})': 'channel “{v0}” ({v1})',
    'Kanal „{v0}“': 'channel “{v0}”',
    'Konto {v0}': 'account {v0}',
  },
  es: {
    // WhatsApp, Messenger, Instagram
    verbunden: 'conectado',
    'Qualität {v0}': 'calidad {v0}',
    'Konto „{v0}“': 'cuenta “{v0}”',
    'Business-Konto-ID fehlt (für Vorlagen nötig)': 'falta el ID de la cuenta de WhatsApp Business (necesario para las plantillas)',
    'Seite „{v0}“': 'página “{v0}”',
    'App abonniert, Webhook-Adresse gesetzt': 'App suscrita, dirección del webhook configurada',
    'Seite „{v0}“ abonniert (Messenger und Instagram)': 'Página “{v0}” suscrita (Messenger e Instagram)',
    'Seite abonniert (Messenger und Instagram)': 'Página suscrita (Messenger e Instagram)',
    'Seite abonniert: Kommentare (feed) und Nachrichten': 'Página suscrita: comentarios (feed) y mensajes',
    'Instagram-Konto abonniert: Kommentare (comments) und Nachrichten': 'Cuenta de Instagram suscrita: comentarios (comments) y mensajes',
    // Telegram, Discord, Slack
    'Webhook aktiv': 'webhook activo',
    'Webhook zeigt woandershin': 'el webhook apunta a otro sitio',
    'Webhook noch nicht gesetzt': 'webhook aún sin configurar',
    '{v0} wartende Updates': '{v0} actualizaciones pendientes',
    '{v0} Server': '{v0} servidores',
    'verbindet …': 'conectando …',
    'Testnachricht gesendet': 'Mensaje de prueba enviado',
    'Testnachricht in {v0} gesendet': 'Mensaje de prueba enviado a {v0}',
    // SMS providers
    'Guthaben {v0}': 'saldo {v0}',
    Verbunden: 'Conectado',
    'Kanal „{v0}“ ({v1})': 'canal “{v0}” ({v1})',
    'Kanal „{v0}“': 'canal “{v0}”',
    'Konto {v0}': 'cuenta {v0}',
  },
};

/** What a connection test answered: `info` from this dictionary, `error` from the error texts. */
export const localizeTest = <T>(value: T, lang: DataLang | null): T => localizeErrors(localizeData(value, lang, CHANNELS_TEXTS, ['info']), lang);
