import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { formatInTz } from '../server/core/time.js';
import { localizeActivities } from '../server/i18n/activity-log.js';
import * as W from '../server/i18n/data/activity-words.js';
import { ACTIVITY_TEXTS } from '../server/i18n/data/activities.js';
import { SEPA_TEXTS } from '../server/i18n/data/status-sepa.js';
import { errorText } from '../server/i18n/errors-en.js';
import { errorTextOf } from '../server/i18n/errors.js';
import { needLang } from '../server/i18n/packs.js';
import { GOALS } from '../server/modules/voice-outbound.js';
import { calLabel } from '../server/services/ai-booking.js';
import { handoffAfter, handoffBefore } from '../server/services/ai-context.js';
import { CHANNEL_LABEL, PURPOSE_LABEL, SOURCE_LABEL } from '../server/services/consent-model.js';
import { logActivity } from '../server/services/contacts.js';
import { deDate } from '../server/services/creator-kit.js';
import { planLabel, type PlanLike } from '../server/services/creator-plans.js';
import { DEFAULT_DISPOSITIONS } from '../server/services/dialer.js';
import { DEFAULT_LEVELS } from '../server/services/dunning-model.js';
import { knownError } from '../server/services/meta.js';
import { AUTO_LOST_REASON, DEFAULT_LOST_REASONS } from '../server/services/opportunities.js';
import { describeRecurrence, type Recurrence } from '../server/services/pm-recur.js';
import { RETURN_CODES, SCHEME_LABELS } from '../server/services/sepa-model.js';
import { PLATFORM_LABEL } from '../server/services/social-comments.js';
import { SOURCE_LABELS } from '../server/services/umzug-core.js';
import { OUTCOMES } from '../server/services/voice-ai.js';
import { whenText } from '../server/services/webinar-store.js';
import { callsOf, filled, germanWords, parsed, sourceTexts, tableOf, textsOf } from './i18n-german.js';
import { newApp, type T } from './wfx-helpers.js';

/**
 * The history of a contact in the language of the web app (header x-pghl-lang). logActivity stores it in German; what the server
 * says is translated when it is read, and what people, other apps or an AI wrote stays as it is.
 */
const EN = { 'x-pghl-lang': 'en' };
const ES = { 'x-pghl-lang': 'es' };
const LANGS = ['en', 'es'] as const;
const errorTextEs = errorTextOf('es')!;
type Data = Record<string, any>;
const say = (type: string, summary: string, data: Data = {}) => LANGS.map((lang) => localizeActivities([{ type, summary, data }], lang)[0].summary);

const FILES = ['server/modules', 'server/services'].flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`));
const filesWith = (call: string) => FILES.filter((f) => readFileSync(f, 'utf8').includes(`${call}(`));

/** What fills the other gaps. */
const V = '3,21';
/** Data in every sentence: names, the stand-in for a caller without a name, a number or an email address, and codes, which German shows as they are too. */
const DATA = ['Google', 'Outlook', 'Telegram', 'Discord', 'Slack', 'Push', 'Unbekannt', 'api', 'auto', 'bank', 'manual', 'payment_failed', 'purchase', 'sepa', 'tag'];
/** … and the words that read the same in the language, such as "API" and "Webinar: {v0}". */
const same = (lang: 'en' | 'es') => {
  const kept = [SEPA_TEXTS, ...Object.values(W)].flatMap((d) => Object.keys(d.en).filter((de) => d[lang][de] === de));
  return new Set([...DATA, ...kept.map((de) => filled(de, V))]);
};
const SAME = { en: same('en'), es: same('es') };
/** The row of a changed field names its field and the person as well (the other sentences do without). */
const rowOf = (text: string, label = V): Data => ({ field: 'city', label, actor: V, ...(text.startsWith('Deal „') ? { opportunityId: 'x' } : {}) });

/** The German left in a sentence, and the word of the server in its gap that stayed as it is although it reads differently. */
function problems(type: string, sentence: (x: string) => string, word?: string): string[] {
  const de = sentence(word ?? V);
  const asData = say(type, sentence('§'), rowOf(de, '§'));
  return say(type, de, rowOf(de, word)).flatMap((x, i) => {
    if (germanWords(x).length) return [`${de} → ${x}`];
    return word && !SAME[LANGS[i]].has(word) && x === asData[i].replace('§', word) ? [`${LANGS[i]}: „${word}“ in: ${de}`] : [];
  });
}

/** What the source hands to a function: its parameter, or an option in it. */
function passed(name: string, arg: number, option?: string): string[] {
  const found = filesWith(name).flatMap((f) => callsOf(parsed(f), name)).flatMap((call) => {
    let from: ts.Expression | undefined = call.arguments[arg];
    if (option) {
      const p = from && ts.isObjectLiteralExpression(from) ? from.properties.find((x) => x.name?.getText() === option) : undefined;
      from = p && ts.isPropertyAssignment(p) ? p.initializer : undefined;
    }
    return from ? textsOf(from).sentences.map((s) => s.key).filter(Boolean) : [];
  });
  return [...new Set(found)];
}

describe('what the server writes', () => {
  it('every sentence has an English and a Spanish text, with the words in its gaps (a new one needs its two lines)', () => {
    const keys = new Set([ACTIVITY_TEXTS, W.FIELD_TEXTS, W.TASK_TEXTS].flatMap((d) => Object.keys(d.en)));
    const missing: string[] = [];
    const elsewhere: string[] = [];
    let found = 0;
    for (const call of filesWith('logActivity').flatMap((f) => callsOf(parsed(f), 'logActivity'))) {
      const type = textsOf(call.arguments[3]).sentences[0].key;
      const { sentences, open } = textsOf(call.arguments[4]);
      elsewhere.push(...open.map((x) => x.getText()));
      for (const { key, gaps, at } of sentences) {
        if (!key || key === '{v0}: {v1}') continue; // nothing said yet; a meeting note: its title and its text
        found++;
        const de = filled(key, V);
        // the note on a quote is a message of the server, like the one the quote shows
        if (type === 'quote.problem' ? errorText(de) === de || errorTextEs(de) === de : !keys.has(key)) missing.push(`${key} (${at})`);
        else missing.push(...problems(type, () => de));
        gaps.forEach((gap, i) => {
          for (const word of textsOf(gap).sentences) if (/\p{L}{2}/u.test(word.key)) missing.push(...problems(type, (x) => filled(key.replace(`{v${i}}`, () => x), V), filled(word.key, V)));
        });
      }
    }
    // a push message brings its own text (modules/contact-push.ts → services/channel-kit.ts)
    for (const key of sourceTexts('server/modules/contact-push.ts', { props: ['activity'] })) if (!keys.has(key)) missing.push(key);
    expect(missing).toEqual([]);
    // the texts that do not stand in the file of the call: that one, the words on a voicemail and the error of a call
    expect(elsewhere.sort()).toEqual(['c.error', 'c.transcription', 'r.activity']);
    expect(found).toBeGreaterThan(320);
  });

  it('the words that come from another file (a new one needs its two lines in data/activity-words.ts)', () => {
    const NAMES_IN_FRONT: Record<string, string[]> = { '{v0}-Import': Object.values(SOURCE_LABELS), '{v0}-Kommentar': Object.values(PLATFORM_LABEL) };
    const sources = [...passed('upsertContact', 2, 'source'), ...passed('upsertContact', 3, 'source')].flatMap((key) => NAMES_IN_FRONT[key]?.map((n) => key.replace('{v0}', n)) ?? [key]);
    const reasons = [...passed('revokeAccess', 4), ...passed('setPurchaseAccess', 7)];
    const paidBy = [...passed('markInvoicePaid', 3), ...passed('recordPayment', 5, 'via'), 'Gutschein', 'PayPal', 'Mollie'];
    const proofs = Object.values(SOURCE_LABEL).flatMap((x) => [x, `${x} „Müller, Köln“`]);
    const handedOver = [
      ...['Ich möchte mit einem Menschen sprechen', 'Chef'].map((x) => handoffBefore(x, { keywords: ['chef'], botReplies: 0, maxReplies: 5 })),
      ...[1, 5].map((n) => handoffBefore('Hallo', { keywords: [], botReplies: n, maxReplies: 1 })),
      ...[{ handoff: true }, { handoff: true, handoff_reason: 'x' }, { confidence: 0.4 }, { confidence: 1 }].map((x) => handoffAfter({ reply: '', ...x } as any, 0.6)),
    ].map(String); // null: no hand-over
    const rhythms = (['daily', 'weekly', 'monthly', 'yearly'] as const).flatMap((freq) =>
      [1, 2].flatMap((interval) =>
        [{ type: 'never' }, { type: 'count', count: 5 }, { type: 'date', date: '2026-12-31' }].map((end) =>
          describeRecurrence({ freq, interval, weekdays: [0, 1, 2, 3, 4, 5, 6], day_of_month: 15, mode: 'completion', end } as Recurrence),
        ),
      ),
    );
    const plans = [['week', 1], ['week', 2], ['month', 1], ['month', 3], ['month', 12]].flatMap(([interval, interval_count]) =>
      [[2, null], [2, 5000], [4, 5000]].map(([installments, first]) => planLabel({ interval, interval_count, installments, amount_cents: 9900, first_amount_cents: first } as PlanLike)),
    );
    const metaErrors = [...new Set(Array.from({ length: 200_000 }, (_, code) => knownError(code)))].filter((x) => x !== undefined);
    const WORDS: [type: string, sentence: (x: string) => string, words: string[]][] = [
      ['contact.created', (x) => `Kontakt angelegt (${x})`, sources],
      ['contact.email_differs', (x) => `Abweichende E-Mail-Adresse aus „${x}“ nicht übernommen (unbestätigt): a@example.com`, sources],
      ['deal.field_changed', (x) => `Deal „Dach“ – ${x} geändert · ${V}`, tableOf('server/modules/field-history.ts', 'DEAL_FIELDS')],
      ['whatsapp.failed', (x) => `WhatsApp-Nachricht nicht zugestellt: ${x}`, metaErrors],
      ['opportunity.status_changed', (x) => `„Dach“ ist jetzt lost (Grund: ${x})`, [...DEFAULT_LOST_REASONS, AUTO_LOST_REASON]],
      ['dialer.disposition', (x) => `Power-Dialer: ${x} – Text`, DEFAULT_DISPOSITIONS.map((d) => d.label)],
      ['call.summary', (x) => `Gesprächsauswertung: ${x} – Text`, ['Telefonat', 'Gespräch']],
      ['voice_ai_call.booked', (x) => `KI-Anruf: ${x} – Text`, Object.values(OUTCOMES)],
      ['call.failed', (x) => `KI-Telefonagent · ${x}: Text`, Object.values(OUTCOMES)],
      ['ai_call.started', (x) => `KI-Anruf gestartet (${x}) von +49 30 1234`, Object.values(GOALS).map((g) => g.label)],
      ['ai.handoff', (x) => `KI-Assistent hat an das Team übergeben: ${x}`, handedOver],
      ['ai.booked', (x) => `KI-Agent hat einen Termin gebucht: ${x}`, [calLabel({ id: 'c1', name: 'Beratung', duration: 30, timezone: 'Europe/Berlin' } as any)]],
      ['consent.granted', (x) => `Einwilligung erteilt: ${x} · alle Zwecke – Formular`, Object.values(CHANNEL_LABEL)],
      ['consent.granted', (x) => `Einwilligung erteilt: SMS · ${x} – Formular`, Object.values(PURPOSE_LABEL)],
      ['consent.granted', (x) => `Einwilligung erteilt: SMS · alle Zwecke – ${x}`, proofs],
      ['course.enrolled', (x) => `Kurszugang „Malen“ erhalten (${x})`, tableOf('server/services/courses.ts', 'SOURCE_LABEL')],
      ['course.revoked', (x) => `Kurszugang „Malen“ entzogen (${x})`, reasons],
      ['invoice.paid', (x) => `Rechnung RE-1 bezahlt (119,00 €) – ${x}`, paidBy],
      ['store.order_paid', (x) => `Bestellung B-1 bezahlt (119,00 €, ${x})`, paidBy],
      ['dunning.sent', (x) => `${x} zu Rechnung RE-1 gesendet (Forderung 119,00 €, fällig bis 05.11.2026)`, DEFAULT_LEVELS.map((l) => l.label)],
      ['sepa.mandate', (x) => `SEPA-Mandat M-1 erfasst (${x}, einmalig)`, Object.values(SCHEME_LABELS)],
      ['sepa.returned', (x) => `Rücklastschrift M-1: ${x} – Rechnung RE-1 ist wieder offen`, Object.values(RETURN_CODES).map((c) => c.label)],
      ['sepa.mandate', (x) => `SEPA-Mandat M-1 widerrufen: ${x}`, ['Widerrufen', ...Object.values(RETURN_CODES).map((c) => `Rücklastschrift AC04: ${c.label}`)]],
      ['cloud.plan', (x) => `Cloud: ${x} – Solo, jährlich`, tableOf('server/modules/cloud-hq-bridge.ts', 'RULES')],
      ['appointment.series', (x) => `Terminserie geändert: ${x} um 14:00`, rhythms],
      ['payment_plan.completed', (x) => `Ratenzahlung abgeschlossen: ${x} (297,00 €)`, plans],
    ];
    expect(sources.length).toBeGreaterThan(60);
    for (const [, sentence, words] of WORDS) expect(words.length, sentence('…')).toBeGreaterThan(0);
    expect(WORDS.flatMap(([type, sentence, words]) => words.flatMap((word) => problems(type, sentence, filled(word, V))))).toEqual([]);
    const table = (file: string, ...names: string[]) => names.flatMap((n) => tableOf(`server/services/umzug-${file}.ts`, n));
    for (const kind of [...table('lexoffice', 'TYPE'), ...table('sevdesk', 'INVOICE_TYPE', 'ORDER_TYPE'), 'Gutschrift', 'Auftrag', 'Beleg']) {
      for (const status of [...table('lexoffice', 'STATUS'), ...table('sevdesk', 'PAY_STATUS', 'ORDER_STATUS')]) {
        const de = `${kind} RE-1 · 119,00 € · ${status} · aus sevDesk`;
        for (const x of say('document.imported', de, { document: kind })) {
          expect(germanWords(x), x).toEqual([]);
          for (const word of [kind, status]) expect(x.split(/ · | RE-1/), `„${word}“ in: ${x}`).not.toContain(word);
        }
      }
    }
  });

  it('sentences the server puts together', () => {
    const at = '2026-11-05T18:00:00Z';
    const berlin = 'Europe/Berlin';
    const invoice = 'Die Rechnung zu Angebot AN-2026-0001 liegt als Entwurf bereit, wurde aber nicht gesendet: Die Rechnung kann noch nicht festgeschrieben werden: ';
    const EXAMPLES: [type: string, de: string, en: string, es: string, data?: Data][] = [
      ['field.changed', 'Ort geändert · Workflow „Größe“', 'City changed · Workflow “Größe”', 'Se ha modificado: Ciudad · Workflow «Größe»', { field: 'city', label: 'Ort', actor: 'Workflow „Größe“' }],
      ['field.changed', 'region geändert · Workflow „Größe“', 'region changed · Workflow “Größe”', 'Se ha modificado: region · Workflow «Größe»', { field: 'custom.region', label: 'region', actor: 'Workflow „Größe“' }],
      ['field.changed', 'Nicht stören: aus → an · API-Schlüssel', 'Do not disturb: off → on · API key', 'No molestar: desactivado → activado · Clave de API', { field: 'dnd', label: 'Nicht stören', actor: 'API-Schlüssel' }],
      ['field.changed', 'Quelle: Formular: Kontakt → Messe · Anna', 'Source: Form: Kontakt → Messe · Anna', 'Origen: Formulario: Kontakt → Messe · Anna', { field: 'source', label: 'Quelle', actor: 'Anna' }],
      ['deal.field_changed', 'Deal „Dach“ – Verlustgrund: – → Kein Budget · Anna', 'Deal “Dach” – Loss reason: – → No budget · Anna', 'Deal «Dach» – Motivo de pérdida: – → Sin presupuesto · Anna', { field: 'lost_reason', label: 'Verlustgrund', actor: 'Anna', opportunityId: 'x' }],
      ['deal.field_changed', 'Deal „Dach – Süd“ – Stufe: Neu → Angebot · Anna', 'Deal “Dach – Süd” – Stage: Neu → Angebot · Anna', 'Deal «Dach – Süd» – Etapa: Neu → Angebot · Anna', { field: 'stage_id', label: 'Stufe', actor: 'Anna', opportunityId: 'x' }],
      ['appointment.booked', `Termin gebucht: ${formatInTz(at, berlin)}`, 'Appointment booked: Thu, 5 Nov 2026, 19:00', 'Cita reservada: jue, 5 nov 2026, 19:00'],
      ['appointment.rescheduled', `Termin in Google verschoben: ${formatInTz(at, berlin)}`, 'Appointment rescheduled in Google: Thu, 5 Nov 2026, 19:00', 'Cita reprogramada en Google: jue, 5 nov 2026, 19:00'],
      [
        'appointment.series',
        `Terminserie gebucht: ${describeRecurrence({ freq: 'weekly', interval: 2, weekdays: [1, 4], end: { type: 'date', date: '2026-12-31' } } as Recurrence)}, ab ${formatInTz(at, berlin)}`,
        'Recurring appointment booked: Every 2 weeks (Mon, Thu), until 31 Dec 2026, from Thu, 5 Nov 2026, 19:00',
        'Serie de citas reservada: Cada 2 semanas (lun, jue), hasta el 31 dic 2026, desde jue, 5 nov 2026, 19:00',
      ],
      ['webinar.registered', `Für Webinar „Größe“ angemeldet (${whenText(at, berlin)})`, 'Registered for the webinar “Größe” (Thursday, 5 November 2026, 19:00 CET)', 'Inscrito en el webinar «Größe» (jueves, 5 de noviembre de 2026, 19:00 CET)'],
      ['invoice.payment_failed', 'Zahlung für Rechnung Entwurf-x7Kp2Qa9 fehlgeschlagen (Stripe)', 'Payment for invoice Draft-x7Kp2Qa9 failed (Stripe)', 'Pago de la factura Borrador-x7Kp2Qa9 fallido (Stripe)'],
      ['dunning.sent', `1. Mahnung zu Rechnung RE-1 gesendet (Forderung 119,00 €, fällig bis ${deDate(at, berlin)})`, 'First dunning notice for invoice RE-1 sent (claim 119,00 €, due by 5 Nov 2026)', 'Se ha enviado: Primera reclamación de pago de la factura RE-1 (importe reclamado 119,00 €, vence el 5 nov 2026)'],
      ['consent.granted', 'Einwilligung erteilt: E-Mail · Newsletter, Werbung & Angebote – Formular „Größe, Farbe“', 'Consent given: Email · Newsletter, Advertising & offers – Form “Größe, Farbe”', 'Consentimiento otorgado: Correo · Boletín, Publicidad y ofertas – Formulario «Größe, Farbe»'],
      ['consent.revoked', 'Einwilligung widerrufen: alle Kanäle · alle Zwecke – Manuell „Nicht stören“', 'Consent withdrawn: all channels · all purposes – Manual “Do not disturb”', 'Consentimiento revocado: todos los canales · todas las finalidades – Manual «No molestar»'],
      [
        'payment_plan.access_off',
        'Zugang pausiert (Ratenplan ausgefallen): Tag kauf:kurs entfernt, Kurs „Malen, Zeichnen und Töpfern“ pausiert',
        'Access paused (payment plan defaulted): tag kauf:kurs removed, course “Malen, Zeichnen und Töpfern” paused',
        'Acceso en pausa (plan de pago a plazos impagado): etiqueta kauf:kurs eliminada, curso «Malen, Zeichnen und Töpfern» en pausa',
      ],
      ['sepa.mandate', 'SEPA-Mandat M-1 widerrufen: Rücklastschrift AC04: Konto erloschen', 'SEPA mandate M-1 revoked: Returned debit AC04: Account closed', 'Mandato SEPA M-1 revocado: Adeudo devuelto AC04: Cuenta cancelada'],
      ['cloud.plan', 'Cloud: Tarif gewechselt – Team & Company, jährlich (Solo → Team & Company (jährlich))', 'Cloud: Plan changed – Team & Company, yearly (Solo → Team & Company (yearly))', 'Cloud: Plan cambiado – Team & Company, anual (Solo → Team & Company (anual))'],
      ['ab.converted', 'A/B-Test „Start“: Variante B (Variante B) – Kauf', 'A/B test “Start”: variant B (variant B) – purchase', 'Test A/B «Start»: variante B (variante B) – compra'],
      ['ai.handoff', 'KI-Assistent hat an das Team übergeben: KI-Antwort unbrauchbar (Kein gültiges JSON)', 'AI assistant handed over to the team: AI answer not usable (Not valid JSON)', 'El asistente de IA ha pasado la conversación al equipo: respuesta de la IA no utilizable (JSON no válido)'],
      ['ai.lead', 'KI-Assistent hat Kontaktdaten ergänzt: Vorname, E-Mail', 'AI assistant added contact details: First name, Email', 'El asistente de IA ha añadido datos de contacto: Nombre, Correo'],
      ['voice_ai_call.message', 'KI-Anruf: Nachricht aufgenommen – Nachricht aufgenommen. Nachricht: Bitte klingeln.', 'AI call: Message recorded – Message recorded. Message: Bitte klingeln.', 'Llamada de IA: Mensaje grabado – Mensaje grabado. Mensaje: Bitte klingeln.'],
      ['voice_ai_call.hangup', 'KI-Anruf: Aufgelegt ohne Anliegen – Der Anrufer hat nichts gesagt.', 'AI call: Hung up without a request – The caller said nothing.', 'Llamada de IA: Colgó sin plantear nada – La persona que llamó no dijo nada.'],
      ['call.failed', 'Der Kontakt hat keine gültige Telefonnummer', 'The contact has no valid phone number', 'El contacto no tiene un número de teléfono válido'],
      ['call.summary', 'Gesprächsnotiz: Will ein Angebot', 'Call note: Will ein Angebot', 'Nota de conversación: Will ein Angebot', { meeting_note_id: 'n' }],
      ['document.imported', 'Rechnung RE-1 · 119,00 € · teilweise bezahlt · aus sevDesk', 'Invoice RE-1 · 119,00 € · partly paid · from sevDesk', 'Factura RE-1 · 119,00 € · pagado parcialmente · de sevDesk', { document: 'Rechnung' }],
      ['contact.merged', '„Unbekannt“ zusammengeführt', '“Unknown” merged', '«Desconocido» fusionado', { from: { id: 'x' } }],
      ['contact.merged', '„[gelöscht]“ zusammengeführt', '“[deleted]” merged', '«[eliminado]» fusionado', { from: { id: 'x', first_name: 'Anna' } }],
      ['call.failed', '[gelöscht]', '[deleted]', '[eliminado]'],
      // stored with 200 characters: the reason that broke off is left out
      [
        'quote.problem',
        `${invoice}Absender: Name fehlt (Einstellungen → Sub-Account) · Absender: vollständige Anschrift`.slice(0, 200),
        'The invoice for quote AN-2026-0001 is ready as a draft but was not sent: The invoice cannot be finalised yet: Sender: name is missing (Settings → Sub-account) · …',
        'La factura del presupuesto AN-2026-0001 está lista como borrador, pero no se ha enviado: La factura aún no se puede finalizar: Remitente: falta el nombre (Configuración → Subcuenta) · …',
      ],
      [
        'quote.problem',
        `${invoice}Absender: Steuernummer oder USt-IdNr. fehlt (Pflichtangabe nach § 14 UStG)`.slice(0, 200),
        'The invoice for quote AN-2026-0001 is ready as a draft but was not sent: The invoice cannot be finalised yet: …',
        'La factura del presupuesto AN-2026-0001 está lista como borrador, pero no se ha enviado: La factura aún no se puede finalizar: …',
      ],
    ];
    for (const [type, de, en, es, data] of EXAMPLES) expect(say(type, de, data), de).toEqual([en, es]);
  });
});

describe('any other language', () => {
  it('has its own dates, and nothing is German: what it has no text for yet shows in English', async () => {
    const booked = `Termin gebucht: ${formatInTz('2026-11-05T18:00:00Z', 'Europe/Berlin')}`;
    for (const [lang, date] of [['fr', 'jeu. 5 nov. 2026, 19:00'], ['it', 'gio 5 nov 2026, 19:00']] as const) {
      await needLang(lang);
      const inLang = (summary: string) => localizeActivities([{ type: 'x', summary, data: {} }], lang)[0].summary;
      expect(inLang(booked)).toContain(date);
      const german = Object.keys(ACTIVITY_TEXTS.en).map((key) => filled(key, V)).filter((de) => inLang(de) === de && say('x', de)[0] !== de);
      expect(german, lang).toEqual([]);
    }
  });
});

describe('what people, other apps or an AI wrote', () => {
  it('stays as it is in every gap of every sentence, also when it is a sentence of the server', () => {
    const typed = 'Notiz hinzugefügt';
    expect(say('x', typed)).toEqual(['Note added', 'Nota añadida']);
    const changed = Object.keys(ACTIVITY_TEXTS.en).flatMap((key) =>
      (key.match(/\{v\d\}/g) ?? []).flatMap((gap) => {
        const de = filled(key.replace(gap, typed), V);
        return say('x', de).filter((x) => !x.includes(typed)).map((x) => `${de} → ${x}`);
      }),
    );
    expect(changed).toEqual([]);
  });

  it('… and when it is a word the server uses elsewhere', () => {
    const EXAMPLES: [type: string, de: string, en: string, es: string, data?: Data][] = [
      ['tag.added', 'Tag „CSV-Import“ hinzugefügt', 'Tag “CSV-Import” added', 'Etiqueta «CSV-Import» añadida'],
      ['workflow.started', 'Workflow „Kein Budget“ gestartet', 'Workflow “Kein Budget” started', 'Workflow «Kein Budget» iniciado'],
      ['opportunity.created', 'Opportunity „Anruf“ in Kurse / Sonstiges', 'Opportunity “Anruf” in Kurse / Sonstiges', 'Oportunidad «Anruf» en Kurse / Sonstiges'],
      ['contact.created', 'Kontakt angelegt (Messe Köln)', 'Contact created (Messe Köln)', 'Contacto creado (Messe Köln)'],
      ['contact.merged', '„Unbekannt“ zusammengeführt', '“Unbekannt” merged', '«Unbekannt» fusionado', { from: { id: 'x', last_name: 'Unbekannt' } }],
      ['field.changed', 'Quelle: Anruf von Tom → Messe geändert · System Müller', 'Source: Anruf von Tom → Messe geändert · System Müller', 'Origen: Anruf von Tom → Messe geändert · System Müller', { field: 'source', label: 'Quelle', actor: 'System Müller' }],
      ['field.changed', 'Ort geändert · Anna', 'Ort changed · Anna', 'Se ha modificado: Ort · Anna', { field: 'custom.ort', label: 'Ort', actor: 'Anna' }],
      ['quote.declined', 'Angebot AN-1 abgelehnt: Zahlung fehlgeschlagen', 'Quote AN-1 declined: Zahlung fehlgeschlagen', 'Presupuesto AN-1 rechazado: Zahlung fehlgeschlagen'],
      ['sepa.mandate', 'SEPA-Mandat M-1 widerrufen: Kunde wünscht es', 'SEPA mandate M-1 revoked: Kunde wünscht es', 'Mandato SEPA M-1 revocado: Kunde wünscht es'],
      ['payment_plan.completed', 'Ratenzahlung abgeschlossen: Der monatliche Plan (297,00 €)', 'Payment plan completed: Der monatliche Plan (297,00 €)', 'Pago a plazos completado: Der monatliche Plan (297,00 €)'],
      ['dunning.sent', 'Letzte Mahnung zu Rechnung RE-1 gesendet (Forderung 119,00 €, fällig bis 05.11.2026)', 'Letzte Mahnung for invoice RE-1 sent (claim 119,00 €, due by 5 Nov 2026)', 'Se ha enviado: Letzte Mahnung de la factura RE-1 (importe reclamado 119,00 €, vence el 5 nov 2026)'],
      ['voice_ai_call.answered', 'KI-Anruf: Fragen beantwortet – Der Anrufer fragt nach dem Preis. Termin gebucht.', 'AI call: Questions answered – Der Anrufer fragt nach dem Preis. Termin gebucht.', 'Llamada de IA: Preguntas respondidas – Der Anrufer fragt nach dem Preis. Termin gebucht.'],
      ['call.summary', 'Termin gebucht: Anna Groß', 'Termin gebucht: Anna Groß', 'Termin gebucht: Anna Groß', { meeting_note_id: 'n' }],
      ['sequence.email', 'Sequenz „Start“: Aufgabe „Anrufen“', 'Sequence “Start”: Aufgabe „Anrufen“', 'Secuencia «Start»: Aufgabe „Anrufen“'],
    ];
    for (const [type, de, en, es, data] of EXAMPLES) expect(say(type, de, data), de).toEqual([en, es]);
  });

  it('… and the rest of a row too; German gets the rows as they are stored', () => {
    const row = { id: 'a1', type: 'note.added', summary: 'Notiz hinzugefügt', data: { text: 'Notiz hinzugefügt' }, first_name: 'Notiz hinzugefügt', created_at: '2026-11-05T18:00:00Z' };
    expect(localizeActivities([row], 'en')).toEqual([{ ...row, summary: 'Note added' }]);
    expect(localizeActivities([row], null)).toEqual([row]);
    // a sentence nobody knows, for example one of an older version
    expect(say('x', 'Etwas ganz anderes')).toEqual(['Etwas ganz anderes', 'Etwas ganz anderes']);
  });
});

describe('in the app', () => {
  let t: T;
  let contact: string;
  let company: string;
  beforeAll(async () => {
    t = await newApp();
    const post = async (path: string, body: Data) => (await t.api.post(path, body)).data;
    contact = (await post('/api/contacts', { first_name: 'Jörg', last_name: 'Groß', email: 'joerg@example.com', city: 'Köln' })).id;
    company = (await post('/api/companies', { name: 'Größe & Söhne', contact_ids: [contact] })).id;
    await t.api.patch(`/api/contacts/${contact}`, { city: 'Zürich', dnd: true });
    await post(`/api/contacts/${contact}/tags`, { add: ['Größe M'] });
    await post(`/api/contacts/${contact}/notes`, { body: 'Ruft wieder an' });
    const invoice = await post('/api/invoices', { contact_id: contact, items: [{ name: 'Beratung', price_cents: 10000 }] });
    await post(`/api/invoices/${invoice.id}/finalise`, {});
    const steps = [{ type: 'set_fields', rows: [{ field: 'custom.region', value: 'Süd' }] }, { type: 'update_dnd', value: 'on', channels: ['sms', 'whatsapp'] }];
    const wf = await post('/api/workflows', { name: 'Begrüßung', trigger: { type: 'manual', config: {} }, steps });
    await t.api.patch(`/api/workflows/${wf.id}`, { status: 'active' });
    await post(`/api/workflows/${wf.id}/enroll`, { contact_ids: [contact] });
    await post('/api/blocked-contacts', { contact_id: contact, reason: 'spam' });
    logActivity(t.app, t.api.location, contact, 'call.failed', 'Anruf an Jörg Groß: keine Antwort');
  });
  afterAll(() => t.close());

  const EXPECTED: [de: string, en: string, es: string][] = [
    ['Kontakt angelegt (manuell)', 'Contact created (manual)', 'Contacto creado (manual)'],
    ['Ort geändert · Chef', 'City changed · Chef', 'Se ha modificado: Ciudad · Chef'],
    ['Nicht stören: aus → an · Chef', 'Do not disturb: off → on · Chef', 'No molestar: desactivado → activado · Chef'],
    ['Tag „Größe M“ hinzugefügt', 'Tag “Größe M” added', 'Etiqueta «Größe M» añadida'],
    ['Notiz hinzugefügt', 'Note added', 'Nota añadida'],
    ['Rechnung RE-1001 festgeschrieben (119,00\u00a0€)', 'Invoice RE-1001 finalised (119,00\u00a0€)', 'Factura RE-1001 cerrada (119,00\u00a0€)'],
    ['region geändert · Workflow „Begrüßung“', 'region changed · Workflow “Begrüßung”', 'Se ha modificado: region · Workflow «Begrüßung»'],
    ['Nicht stören an: sms, whatsapp', 'Do not disturb on: sms, whatsapp', 'No molestar activado: sms, whatsapp'],
    ['Als Spam markiert und blockiert', 'Marked as spam and blocked', 'Marcado como spam y bloqueado'],
    ['Anruf an Jörg Groß: keine Antwort', 'Call to Jörg Groß: no answer', 'Llamada a Jörg Groß: sin respuesta'],
  ];
  const stored = () => t.app.db.all('SELECT id, summary FROM activities WHERE contact_id = ? ORDER BY id', contact);
  /** The history by row, as each of the routes gives it. */
  const READERS: [name: string, read: (h?: Record<string, string>) => Promise<Data[]>][] = [
    ['the contact', async (h) => (await t.api.get(`/api/contacts/${contact}`, h)).data.activities],
    ['the activity feed', async (h) => (await t.api.get('/api/activities', h)).data],
    ['the timeline of the company', async (h) => (await t.api.get(`/api/companies/${company}`, h)).data.timeline.filter((x: Data) => x.kind === 'contact')],
  ];
  const texts = (rows: Data[]) => rows.map(({ id, summary }) => ({ id, summary })).sort((a, b) => (a.id < b.id ? -1 : 1));

  it('the same history in German, English and Spanish, and not in German for anybody else', async () => {
    const before = stored();
    for (const [name, read] of READERS) {
      const [de, en, es] = [await read(), await read(EN), await read(ES)];
      expect(texts(de), name).toEqual(before);
      expect(de.map((r) => r.summary), name).toEqual(expect.arrayContaining(EXPECTED.map((x) => x[0])));
      expect(en.map((r) => r.summary), name).toEqual(expect.arrayContaining(EXPECTED.map((x) => x[1])));
      expect(es.map((r) => r.summary), name).toEqual(expect.arrayContaining(EXPECTED.map((x) => x[2])));
      for (const r of [...en, ...es]) expect(germanWords(r.summary.replace('Jörg Groß', '')), r.summary).toEqual([]);
      const fr = texts(await read({ 'x-pghl-lang': 'fr' }));
      expect(fr.filter((r, i) => r.summary === before[i].summary), name).toEqual([]);
    }
    expect(stored()).toEqual(before);
  });

  it('an API key and an MCP client get German', async () => {
    const { key } = (await t.api.post('/api/api-keys', { name: 'Zapier' })).data;
    const headers = { authorization: `Bearer ${key}`, 'x-location-id': t.api.location, 'content-type': 'application/json' };
    const byKey = await (await t.api.raw(`/api/contacts/${contact}`, { headers })).json();
    expect(texts(byKey.activities)).toEqual(stored());
    const call = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'ghl_get_contact', arguments: { location_id: t.api.location, contact_id: contact } } };
    const answer = await (await t.api.raw('/mcp', { method: 'POST', headers, body: JSON.stringify(call) })).json();
    expect(texts(JSON.parse(answer.result.content[0].text).activities)).toEqual(stored());
  });
});
