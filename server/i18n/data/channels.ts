import { localizeData, localizeErrors, type DataDict, type DataLang } from '../data.js';

/**
 * Channels: what "Test connection" and "Subscribe" answer in the settings (server/modules/meta-channels.ts, telegram.ts,
 * discord.ts, slack-bridge.ts, igcomments.ts, sms-providers.ts with server/services/sms-providers.ts). Names of pages,
 * accounts and bots stay as they are; the parts of a line are joined with " · " and translated one by one. Keys: the
 * German texts in those files; see server/i18n/data.ts.
 */
export const CHANNELS_TEXTS: DataDict = {
  name: 'CHANNELS_TEXTS',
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
    // fields of the email and SMS providers
    'API-Schlüssel': 'API key',
    'Webhook-Signing-Secret': 'Webhook signing secret',
    'Server-API-Token': 'Server API token',
    'Configuration Set (für Zustell-Meldungen)': 'Configuration set (for delivery reports)',
    'SNS-Topic-ARN (nur diese Meldungen annehmen)': 'SNS topic ARN (accept only these reports)',
    'Versand-Domain': 'Sending domain',
    Region: 'Region',
    'Absender (Nummer oder Name, max. 11 Zeichen)': 'Sender (number or name, max. 11 characters)',
    '+4930… oder Firma': '+4930… or company name',
    'Signatur-Geheimnis (Webhooks)': 'Signing secret (webhooks)',
    'Workspace-ID': 'Workspace ID',
    'SMS-Kanal-ID': 'SMS channel ID',
    'Signature Secret (signierte Webhooks)': 'Signature secret (signed webhooks)',
    // how a provider proves that a webhook is genuine
    'Svix-Signatur (svix-id, svix-timestamp, svix-signature)': 'Svix signature (svix-id, svix-timestamp, svix-signature)',
    'Geheimer Schlüssel in der Webhook-Adresse (Postmark signiert nicht)': 'Secret key in the webhook address (Postmark does not sign)',
    'Signatur von Amazon SNS (Zertifikat von sns.<region>.amazonaws.com) + Schlüssel in der Adresse': 'Signature of Amazon SNS (certificate from sns.<region>.amazonaws.com) + key in the address',
    'Geheimer Schlüssel in der Webhook-Adresse': 'Secret key in the webhook address',
    'HMAC-Signatur (timestamp + token) mit dem Webhook Signing Key': 'HMAC signature (timestamp + token) with the webhook signing key',
    'HMAC-Signatur (X-Signature, X-Timestamp, X-Nonce), wenn ein Signatur-Geheimnis eingetragen ist; sonst Schlüssel in der Adresse': 'HMAC signature (X-Signature, X-Timestamp, X-Nonce) if a signing secret is set; otherwise the key in the address',
    'HMAC-Signatur (messagebird-signature, messagebird-request-timestamp), wenn ein Signing Key eingetragen ist': 'HMAC signature (messagebird-signature, messagebird-request-timestamp) if a signing key is set',
    'Signiertes JWT (HS256 mit dem Signature Secret, payload_hash), wenn eingetragen': 'Signed JWT (HS256 with the signature secret, payload_hash) if set',
    'X-Plivo-Signature-V2 (HMAC mit dem Auth Token) – immer geprüft': 'X-Plivo-Signature-V2 (HMAC with the auth token); always checked',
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
    // fields of the email and SMS providers
    'API-Schlüssel': 'Clave de API',
    'Webhook-Signing-Secret': 'Secreto de firma del webhook',
    'Server-API-Token': 'Token de API del servidor',
    'Configuration Set (für Zustell-Meldungen)': 'Configuration set (para los avisos de entrega)',
    'SNS-Topic-ARN (nur diese Meldungen annehmen)': 'ARN del tema de SNS (aceptar solo estos avisos)',
    'Versand-Domain': 'Dominio de envío',
    Region: 'Región',
    'Absender (Nummer oder Name, max. 11 Zeichen)': 'Remitente (número o nombre, máx. 11 caracteres)',
    '+4930… oder Firma': '+4930… o el nombre de la empresa',
    'Signatur-Geheimnis (Webhooks)': 'Secreto de firma (webhooks)',
    'Workspace-ID': 'ID del workspace',
    'SMS-Kanal-ID': 'ID del canal SMS',
    'Signature Secret (signierte Webhooks)': 'Secreto de firma (webhooks firmados)',
    // how a provider proves that a webhook is genuine
    'Svix-Signatur (svix-id, svix-timestamp, svix-signature)': 'Firma de Svix (svix-id, svix-timestamp, svix-signature)',
    'Geheimer Schlüssel in der Webhook-Adresse (Postmark signiert nicht)': 'Clave secreta en la dirección del webhook (Postmark no firma)',
    'Signatur von Amazon SNS (Zertifikat von sns.<region>.amazonaws.com) + Schlüssel in der Adresse': 'Firma de Amazon SNS (certificado de sns.<region>.amazonaws.com) + clave en la dirección',
    'Geheimer Schlüssel in der Webhook-Adresse': 'Clave secreta en la dirección del webhook',
    'HMAC-Signatur (timestamp + token) mit dem Webhook Signing Key': 'Firma HMAC (timestamp + token) con la webhook signing key',
    'HMAC-Signatur (X-Signature, X-Timestamp, X-Nonce), wenn ein Signatur-Geheimnis eingetragen ist; sonst Schlüssel in der Adresse': 'Firma HMAC (X-Signature, X-Timestamp, X-Nonce) si hay un secreto de firma; si no, la clave en la dirección',
    'HMAC-Signatur (messagebird-signature, messagebird-request-timestamp), wenn ein Signing Key eingetragen ist': 'Firma HMAC (messagebird-signature, messagebird-request-timestamp) si hay una signing key',
    'Signiertes JWT (HS256 mit dem Signature Secret, payload_hash), wenn eingetragen': 'JWT firmado (HS256 con el secreto de firma, payload_hash) si está indicado',
    'X-Plivo-Signature-V2 (HMAC mit dem Auth Token) – immer geprüft': 'X-Plivo-Signature-V2 (HMAC con el auth token); siempre se comprueba',
  },
};

/** What a connection test answered: `info` from this dictionary, `error` from the error texts. */
export const localizeTest = <T>(value: T, lang: DataLang | null): T => localizeErrors(localizeData(value, lang, CHANNELS_TEXTS, ['info']), lang);
