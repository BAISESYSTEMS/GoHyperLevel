import type { App } from '../core/app.js';

interface DemoMessage {
  id: string;
  location_id: string;
  conversation_id: string;
  source: string;
  channel: string;
  direction: string;
  subject: string;
  body: string;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LONG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_NAMES: Record<string, string> = { Montag: 'Monday', Dienstag: 'Tuesday', Mittwoch: 'Wednesday', Donnerstag: 'Thursday', Freitag: 'Friday', Samstag: 'Saturday', Sonntag: 'Sunday' };
const DAY_SHORT: Record<string, string> = { Mo: 'Mon', Di: 'Tue', Mi: 'Wed', Do: 'Thu', Fr: 'Fri', Sa: 'Sat', So: 'Sun' };
const MONTH_NUMBERS: Record<string, number> = { Januar: 1, Februar: 2, März: 3, April: 4, Mai: 5, Juni: 6, Juli: 7, August: 8, September: 9, Oktober: 10, November: 11, Dezember: 12 };

function time12(hourText: string, minuteText: string) {
  const hour = Number(hourText);
  return `${hour % 12 || 12}:${minuteText} ${hour < 12 ? 'AM' : 'PM'}`;
}

function formatShortDate(day: number, month: number, year: number, hourText: string, minuteText: string) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return `${DAYS[date.getUTCDay()]}, ${MONTHS[month - 1]} ${day}, ${year}, ${time12(hourText, minuteText)}`;
}

/** Translate only the known German date format written by the demo seed; keep its date, time, and zone. */
function appointmentDate(value: string) {
  const match = value.match(/^(?:Mo|Di|Mi|Do|Fr|Sa|So)\., (\d{2})\.(\d{2})\.(\d{4}), (\d{2}):(\d{2})(.*)$/);
  if (!match) return value;
  return `${formatShortDate(Number(match[1]), Number(match[2]), Number(match[3]), match[4], match[5])}${match[6]}`;
}

function webinarDate(value: string) {
  const match = value.match(/^(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag), (\d{1,2})\. ([\p{L}]+) (\d{4}) um (\d{2}):(\d{2}) (MEZ|MESZ)$/u);
  if (!match) return value;
  const month = MONTH_NUMBERS[match[3]];
  if (!month) return value;
  const timezone = match[7] === 'MEZ' ? 'CET' : 'CEST';
  return `${DAY_NAMES[match[1]]}, ${LONG_MONTHS[month - 1]} ${Number(match[2])}, ${match[4]} at ${time12(match[5], match[6])} ${timezone}`;
}

function localizeAppointment(message: DemoMessage): DemoMessage {
  const series = message.subject.startsWith('Terminserie bestätigt:');
  const subject = message.subject
    .replace(/^Terminserie bestätigt:/, 'Recurring appointments confirmed:')
    .replace(/^Termin bestätigt:/, 'Appointment confirmed:');
  let body = message.body
    .replace(/^Hallo /m, 'Hi ')
    .replace(/„([^“]+)“/g, '“$1”');

  if (series) {
    body = body
      .replace('deine Terminserie ist gebucht:', 'Your recurring appointments are booked:')
      .replace('Wöchentlich', 'Weekly')
      .replace('Monatlich', 'Monthly')
      .replace('Täglich', 'Daily')
      .replace(/\((Mo|Di|Mi|Do|Fr|Sa|So)\)/, (_all, day: string) => `(${DAY_SHORT[day]})`)
      .replace(/Die nächsten Termine:/, 'Upcoming appointments:')
      .replace(/Jeden Termin kannst du einzeln verwalten oder absagen – der Link steht in der Erinnerung vor dem Termin\./, 'You can manage or cancel each appointment individually. The reminder before each appointment contains the link.')
      .replace(/Nächster Termin:/, 'Next appointment:')
      .replace(/(\d+)× um (\d{2}):(\d{2}) Uhr/g, (_all, count: string, hour: string, minute: string) => `for ${count} sessions at ${time12(hour, minute)}`)
      .replace(/- ((?:Mo|Di|Mi|Do|Fr|Sa|So)\., \d{2}\.\d{2}\.\d{4}, \d{2}:\d{2})/g, (_all, date: string) => `- ${appointmentDate(date)}`);
  } else {
    body = body
      .replace('dein Termin “', 'Your appointment “')
      .replace('” am ', '” on ')
      .replace(' ist bestätigt.', ' is confirmed.')
      .replace('Termin verwalten oder absagen:', 'Manage or cancel your appointment:')
      .replace('Bis bald!', 'See you soon!')
      .replace(/ on ((?:Mo|Di|Mi|Do|Fr|Sa|So)\., \d{2}\.\d{2}\.\d{4}, \d{2}:\d{2}(?: \([^\n)]+\))?)/, (_all, date: string) => ` on ${appointmentDate(date)}`);
  }
  return { ...message, subject, body };
}

function localizeReview(message: DemoMessage, locationName: string): DemoMessage {
  const subject = message.subject.replace(`Wie war es bei ${locationName}?`, `How was your experience at ${locationName}?`);
  const body = message.body
    .replace(/^Hallo /m, 'Hi ')
    .replace(`danke, dass du bei ${locationName} warst! Wie zufrieden bist du? Deine Bewertung dauert nur 30 Sekunden:`, `Thanks for visiting ${locationName}! How was your experience? Leaving a review takes only 30 seconds:`)
    .replace('Vielen Dank!', 'Thank you!');
  return { ...message, subject, body };
}

function localizeWebinar(message: DemoMessage): DemoMessage {
  const subject = message.subject.replace(/^Du bist angemeldet:/, "You're registered:");
  const body = message.body
    .replace(/^Hallo /m, 'Hi ')
    .replace(/du bist für das Webinar „([^“]+)“ angemeldet\./, 'You are registered for the webinar “$1”.')
    .replace(/^Termin: (.+)$/m, (_all, date: string) => `Date: ${webinarDate(date)}`)
    .replace('Hier kommst du in den Webinar-Raum:', 'Join the webinar room:')
    .replace('Zum Kalender hinzufügen:', 'Add to calendar:')
    .replace('Falls du nicht kannst, sag den Termin hier ab:', 'If you cannot attend, cancel here:')
    .replace('Das ist ein automatisiertes Webinar: Das Video wird zum Termin abgespielt. Fragen, die du im Raum stellst, beantwortet dir unser Team anschließend per E-Mail.', 'This is an automated webinar. The video will play at the scheduled time. Our team will answer questions you ask in the room by email afterward.');
  return { ...message, subject, body };
}

function localizeCsat(message: DemoMessage): DemoMessage {
  const subject = message.subject.replace(/^Wie zufrieden warst du\?/, 'How satisfied were you?');
  const body = message.body
    .replace(/^(<p>)?Hallo /m, '$1Hi ')
    .replace(/wir haben dein Anliegen „(.+?)“ gelöst\. Wie zufrieden warst du mit unserer Hilfe\? Ein Klick genügt:/, 'We resolved your request “$1”. How satisfied are you with our help? One click is all it takes:')
    .replace('wir haben dein Anliegen', 'We resolved your request')
    .replace('gelöst. Wie zufrieden warst du mit unserer Hilfe? Ein Klick genügt:', 'is resolved. How satisfied are you with our help? One click is all it takes:')
    .replaceAll('title="Sehr unzufrieden"', 'title="Very dissatisfied"')
    .replaceAll('title="Unzufrieden"', 'title="Dissatisfied"')
    .replaceAll('title="Zufrieden"', 'title="Satisfied"')
    .replaceAll('title="Sehr zufrieden"', 'title="Very satisfied"')
    .replaceAll('Danke!', 'Thank you!');
  return { ...message, subject, body };
}

function localizeQuote(message: DemoMessage): DemoMessage {
  const subject = message.subject.replace(/^Ihr Angebot (.+?) von /, 'Your proposal $1 from ');
  const body = message.body
    .replace(/^Hallo /m, 'Hi ')
    .replace(/„([^“]+)“/g, '“$1”')
    .replace('vielen Dank für Ihr Interesse. Hier ist unser Angebot', 'Thank you for your interest. Here is our proposal')
    .replace(' – Sie können es online ansehen, eine Variante wählen und direkt annehmen:', ' – you can view it online, choose an option, and accept it directly:')
    .replace(/^Gültig bis (\d{2})\.(\d{2})\.(\d{4})\.$/m, (_all, day: string, month: string, year: string) => `Valid until ${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}.`)
    .replace('Viele Grüße', 'Best regards');
  return { ...message, subject, body };
}

function preview(value: string) {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
}

/** Translate only automatic messages created by this English demo seed. */
export function localizeDemoMessages(app: App, locationId: string) {
  const location = app.db.get<{ name: string }>('SELECT name FROM locations WHERE id = ?', locationId);
  if (!location) return;
  const messages = app.db.all<DemoMessage>(
    `SELECT id, location_id, conversation_id, source, channel, direction, subject, body
       FROM messages
      WHERE location_id = ? AND direction = 'out'
        AND source IN ('Terminbestätigung', 'Bewertungsanfrage', 'Webinar-Bestätigung', 'Zufriedenheit (CSAT)', 'Angebot')`,
    locationId,
  );
  app.db.tx(() => {
    for (const message of messages) {
      const localized = message.source === 'Terminbestätigung'
        ? localizeAppointment(message)
        : message.source === 'Bewertungsanfrage'
          ? localizeReview(message, location.name)
          : message.source === 'Webinar-Bestätigung'
            ? localizeWebinar(message)
            : message.source === 'Zufriedenheit (CSAT)'
              ? localizeCsat(message)
              : localizeQuote(message);
      if (localized.subject === message.subject && localized.body === message.body) continue;
      app.db.run('UPDATE messages SET subject = ?, body = ? WHERE id = ?', localized.subject, localized.body, message.id);
      const oldPreview = preview(message.body || message.subject);
      const newPreview = preview(localized.body || localized.subject);
      app.db.run('UPDATE conversations SET last_message = ? WHERE id = ? AND last_message = ?', newPreview, message.conversation_id, oldPreview);
    }
  });
}
