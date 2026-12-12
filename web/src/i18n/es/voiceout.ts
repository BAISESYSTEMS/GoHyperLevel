import type { Catalog } from '../registry';

/** Spanish – outbound AI calls under the AI phone agent (pages/VoiceOutbound.tsx). */
export default {
  Absendernummer: 'Número de origen',
  'Anruf läuft – das Telefon des Kontakts klingelt.': 'Llamando: el teléfono del contacto está sonando.',
  'Ausgehende KI-Anrufe': 'Llamadas salientes de IA',
  'Der KI-Telefonagent ruft Kontakte an – zum Qualifizieren, für einen Termin oder als Erinnerung. Im großen Stil über die Workflow-Aktion „KI-Anruf starten“; die Ergebnisse (angenommen, Termin gebucht, nicht erreicht, Mailbox) starten eigene Auslöser.':
    'El agente telefónico de IA llama a contactos para calificarlos, concertar una cita o enviar un recordatorio. A gran escala, mediante la acción de automatización «Iniciar llamada de IA»; los resultados (contestada, cita reservada, sin respuesta, buzón de voz) activan sus propios disparadores.',
  Ergebnis: 'Resultado',
  Gespeichert: 'Guardado',
  'Heute: {n} von {max}': 'Hoy: {n} de {max}',
  'Höchstens Anrufe pro Tag': 'Máximo de llamadas al día',
  'Jetzt anrufen': 'Llamar ahora',
  'KI-Anruf starten': 'Iniciar llamada de IA',
  Kontakt: 'Contacto',
  'Leitfaden / Prompt': 'Guion / prompt',
  'Mailbox-Nachricht (Standard)': 'Mensaje de buzón de voz (predeterminado)',
  'Name, E-Mail oder Telefon…': 'Nombre, correo o teléfono…',
  'Nicht angerufen: {reason}': 'No se llamó: {reason}',
  'Noch keine ausgehenden KI-Anrufe.': 'Aún no hay llamadas salientes de IA.',
  Speichern: 'Guardar',
  Standard: 'Predeterminado',
  'Twilio-Nummer oder eine bestätigte eigene Nummer (Einstellungen → Telefonie).': 'Un número de Twilio o un número propio verificado (Configuración → Telefonía).',
  'Vorher prüft der Server Nicht stören, Einwilligung (§ 7 UWG – für Werbeanrufe eine bestätigte), Anrufzeiten, Feiertage und das Tageslimit.':
    'Antes, el servidor comprueba el modo No molestar, el consentimiento (§ 7 UWG; para llamadas comerciales, uno confirmado), el horario de llamadas, los festivos y el límite diario.',
  'Was der Agent fragen, anbieten oder vermeiden soll. Platzhalter wie {{contact.first_name}} gehen.': 'Lo que el agente debe preguntar, ofrecer o evitar. Se admiten marcadores como {{contact.first_name}}.',
  'Wird gesprochen, wenn ein Anrufbeantworter abnimmt. Leer = auflegen.': 'Se reproduce cuando responde un contestador. Vacío = colgar.',
  Zeit: 'Hora',
  Ziel: 'Objetivo',
  Zusammenfassung: 'Resumen',
  'keine Nummer': 'sin número',
  läuft: 'en curso',
  'nicht angerufen': 'sin llamar',
  ändern: 'cambiar',
  // sent by the server: goals and results
  Qualifizieren: 'Calificar',
  'Termin vereinbaren': 'Concertar una cita',
  'Termin-Erinnerung': 'Recordatorio de cita',
  Angenommen: 'Contestada',
  'Termin gebucht': 'Cita reservada',
  'Nicht erreicht': 'Sin respuesta',
  Mailbox: 'Buzón de voz',
} satisfies Catalog;
