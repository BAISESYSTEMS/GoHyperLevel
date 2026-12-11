import type { App } from '../core/app.js';
import type { User } from '../core/http.js';
import { id, now, token } from '../core/util.js';
import { demoData, type LocPlan } from './demo-seed-data.js';
import { localizeDemoProjects } from './demo-seed-templates.js';
import { getOrCreateConversation } from './messaging.js';

/**
 * The showcases of the demo seed beyond the CRM basics (services/demo-seed.ts): deal quotes, an XRechnung, a recurring
 * appointment, inbox notes and WhatsApp, a workflow with a paused step on the canvas, imported reviews, call scripts, a project
 * with a Gantt chart and time entries, Office documents, a webinar, report dashboards, the online store with orders and a gift
 * card, a course with a community, custom objects and lead scoring. Each part only runs where the plan asks for it; failures
 * are collected by the kit, never thrown.
 */

export interface Kit {
  app: App;
  me: User;
  L: string;
  en: boolean;
  plan: LocPlan;
  contacts: any[];
  contact: (i: number) => any;
  call: <T = any>(method: string, path: string, body?: Record<string, any>) => Promise<T | undefined>;
  step: (label: string, fn: () => unknown) => Promise<void>;
  inDays: (d: number, hour: number, minute?: number) => string;
  ymd: (d: number) => string;
  rand: () => number;
  /** A second random stream for the later additions (demo-seed-more.ts, payments): they leave `rand` – and with it the rest of the demo – as it was. */
  aux: () => number;
  /** The moment the seed counts from (its `now` option): nothing is dated after it. */
  nowMs: number;
  /** Ids of rows whose dates the history already set (demo-seed-history.ts) – the final backdating leaves them alone. */
  dated: Set<string>;
}

const SALUTATION = (c: any) => `${c.first_name} ${c.last_name}`.trim();

/** Two deal quotes: one sent (waiting for the customer), one draft. */
export async function seedQuotes(k: Kit, deals: { id: string; name: string; value: number; status: string }[], products: any[]) {
  const open = deals.filter((d) => d.status === 'open').slice(0, 2);
  for (const [i, d] of open.entries()) {
    const p = products[i % Math.max(products.length, 1)];
    const items = [{ name: d.name, qty: 1, price_cents: Math.round(d.value * 100 * 0.84), tax_rate: 19 }, ...(p ? [{ name: p.name, qty: 1, price_cents: p.price_cents, tax_rate: 19 }] : [])];
    const q = await k.call('POST', '/api/quotes', { deal_id: d.id, title: `${k.en ? 'Quote' : 'Angebot'}: ${d.name}`, valid_days: 30, items });
    if (q?.id && i === 0) await k.call('POST', `/api/quotes/${q.id}/send`, {});
  }
}

/** One invoice to a public authority with a Leitweg-ID – downloadable as XRechnung. */
export async function seedXRechnung(k: Kit, product: any) {
  const c = k.contact(5);
  await k.call('POST', '/api/invoices', {
    contact_id: c.id,
    title: `${product.name} – ${k.en ? 'City Administration Framework Agreement' : 'Rahmenvertrag Stadtverwaltung'}`,
    items: [{ name: product.name, qty: 4, price_cents: product.price_cents, tax_rate: 19 }],
    leitweg_id: '04011000-1234512345-35',
    buyer_ref: k.en ? 'Purchase order 2026-0815' : 'Bestellung 2026-0815',
    issued_at: k.inDays(-3, 9),
    due_at: k.inDays(27, 12),
  });
}

/** A weekly series that started three weeks ago and runs on – the calendar shows it in the past and the future. */
export async function seedSeries(k: Kit, calendarId: string) {
  const [title, day] = k.plan.series;
  const offset = ((['MO', 'TU', 'WE', 'TH', 'FR'].indexOf(day) + 1 - new Date(k.inDays(-21, 12)).getDay() + 7) % 7) - 21;
  await k.call('POST', '/api/appointment-series', { calendar_id: calendarId, contact_id: k.contact(2).id, title, start: k.inDays(offset, 16), recurrence: `FREQ=WEEKLY;BYDAY=${day};COUNT=10`, force: true });
}

/** WhatsApp threads (inbound, an answer that is only stored) and internal notes on conversations. */
export async function seedInboxExtras(k: Kit) {
  const db = k.app.db;
  const lines: [string, string][] = [
    k.en
      ? ['Hi! Is anything available tomorrow morning?', 'Yes, 10:30 works – should I book the appointment?']
      : ['Hallo! Ist morgen Vormittag noch etwas frei?', 'Ja, 10:30 Uhr ginge – soll ich den Termin eintragen?'],
    k.en ? ['Thanks for the quick reply 🙌', ''] : ['Danke für die schnelle Antwort 🙌', ''],
    k.en
      ? ['Can I pay by invoice?', 'Of course, the invoice will arrive by email with 14 days to pay.']
      : ['Kann ich auch per Rechnung zahlen?', 'Klar, die Rechnung kommt per E-Mail – 14 Tage Zahlungsziel.'],
  ];
  for (const [i, [text, answer]] of lines.entries()) {
    const c = k.contact(i * 4 + 3);
    await k.step('whatsapp', () => {
      const conv = getOrCreateConversation(k.app, k.L, c.id);
      const msg = (direction: 'in' | 'out', body: string) =>
          db.insert('messages', { id: id(), location_id: k.L, conversation_id: conv, contact_id: c.id, channel: 'whatsapp', direction, subject: '', body, status: direction === 'in' ? 'received' : 'logged', error: '', source: direction === 'in' ? (k.en ? 'Incoming' : 'eingehend') : 'Demo', created_at: now() });
      msg('in', text);
      if (answer) msg('out', answer);
      db.run('UPDATE conversations SET last_message_at = ?, last_message = ?, unread = unread + ? WHERE id = ?', now(), (answer || text).slice(0, 120), answer ? 0 : 1, conv);
    });
  }
  const convs = db.all<{ id: string }>('SELECT id FROM conversations WHERE location_id = ? ORDER BY last_message_at DESC LIMIT 3', k.L);
  const notes = k.en
    ? ['Internal note: Customer prefers callbacks in the morning.', 'Quote sent – follow up in three days.', 'Please reissue the invoice with the purchase order number.']
    : ['Interne Notiz: Kunde bevorzugt Rückrufe am Vormittag.', 'Angebot ist raus – in drei Tagen nachfassen.', 'Bitte Rechnung mit Bestellnummer neu ausstellen.'];
  for (const [i, c] of convs.entries()) await k.call('POST', `/api/inbox/conversations/${c.id}/notes`, { body: notes[i % notes.length] });
}

/** The first workflow gets a paused step and a sticky note on the canvas (docs/workflow-actions.md). */
export async function seedWorkflowCanvas(k: Kit, workflowId: string) {
  const wf = await k.call('GET', `/api/workflows/${workflowId}`);
  const steps: any[] = Array.isArray(wf?.steps) ? wf.steps : [];
  if (steps.length < 2) return;
  const paused = steps.length > 2 ? 1 : steps.length - 1;
  await k.call('PATCH', `/api/workflows/${workflowId}`, {
    steps: steps.map((s, i) => (i === paused ? { ...s, disabled: true } : s)),
    settings: { ...(wf.settings ?? {}), layout: { v: 1, notes: [{ id: 'demo-hinweis', x: 360, y: 40, w: 240, h: 120, text: k.en ? `Demo: Step ${paused + 1} is paused – the workflow skips it and continues with the next one.` : `Demo: Schritt ${paused + 1} ist pausiert – der Workflow überspringt ihn und macht mit dem nächsten weiter.`, color: 'yellow' }] } },
  });
}

/** Reviews from other platforms (an import source per portal, as for platforms without an API). */
export async function seedReviewPlatforms(k: Kit) {
  const texts = k.en
    ? ['Very friendly and reliable – highly recommended.', 'Quick reply and fair prices.', 'The appointment worked well and everything was done neatly.', 'Good advice, although the wait was a little long.', 'Excellent! I will be back.', 'Everything went very smoothly.']
    : ['Sehr freundlich und zuverlässig – klare Empfehlung.', 'Schnelle Antwort, faire Preise.', 'Termin hat gepasst, alles sauber erledigt.', 'Gute Beratung, nur die Wartezeit war etwas lang.', 'Top! Gerne wieder.', 'Hat alles bestens geklappt.'];
  for (const [pi, platform] of k.plan.platforms.entries()) {
    const src = await k.call('POST', '/api/review-sources', { source: 'import', platform_label: platform, label: platform, profile_url: `https://${k.en ? 'reviews' : 'bewertungen'}.example.org/${k.plan.key}/${pi}` });
    if (!src?.id) continue;
    const rows = Array.from({ length: 9 + ((pi + k.plan.key.length) % 4) }, (_, i) => {
      const rating = i % 6 === 2 ? 4 : i % 13 === 7 ? 3 : 5;
      const who = SALUTATION(k.contact(pi * 5 + i)).replace(/,/g, '');
      return `${who},${rating},"${texts[(i + pi) % texts.length]}",${k.ymd(-(3 + i * 27 + pi * 5))}`;
    });
    await k.call('POST', `/api/review-sources/${src.id}/import`, { csv: ['author,rating,text,date', ...rows].join('\n') });
  }
}

/** A call script with branches (shown next to the browser phone and the power dialer). */
export async function seedCallScript(k: Kit) {
  if (!k.plan.script) return;
  await k.call('POST', '/api/call-scripts', {
    name: k.plan.script,
    steps: [
      { id: 'start', title: k.en ? 'Greeting' : 'Begrüßung', text: k.en ? `Hello, this is {{user.name}} from ${k.plan.name}. You contacted us recently – do you have five minutes to talk?` : `Hallo, hier ist {{user.name}} von ${k.plan.name}. Sie hatten bei uns angefragt – passt es gerade für fünf Minuten?`, options: [{ label: k.en ? 'Yes' : 'Ja', next: 'bedarf' }, { label: k.en ? 'Later' : 'Später', next: 'rueckruf' }] },
      { id: 'bedarf', title: k.en ? 'Understand their needs' : 'Bedarf klären', text: k.en ? 'What do you need, when should it be ready, and do you have a budget in mind?' : 'Worum geht es genau, bis wann soll es fertig sein und gibt es schon ein Budget?', options: [{ label: k.en ? 'Good fit' : 'Passt zu uns', next: 'termin' }, { label: k.en ? 'Not a fit' : 'Passt nicht', next: '' }] },
      { id: 'termin', title: k.en ? 'Schedule an appointment' : 'Termin vereinbaren', text: k.en ? 'I can suggest a time – morning or afternoon?' : 'Dann schlage ich einen Termin vor – vormittags oder nachmittags?', options: [] },
      { id: 'rueckruf', title: k.en ? 'Callback' : 'Rückruf', text: k.en ? 'When can I call you back? I will add a task to remind me.' : 'Wann darf ich Sie zurückrufen? Ich trage es mir als Aufgabe ein.', options: [] },
    ],
  });
}

/** A project with dated tasks (Gantt chart) and time entries over the last two weeks. */
export async function seedProject(k: Kit) {
  const pm = k.plan.pm;
  if (!pm) return;
  const p = await k.call('POST', '/api/pm/projects', { name: pm.name, color: '#0f766e', ...(pm.template ? { template: pm.template, start: k.ymd(-10) } : {}) });
  if (!p?.id) return;
  for (const [title, start, days, milestone] of pm.tasks ?? [])
    await k.call('POST', '/api/pm/tasks', { project_id: p.id, title, start_at: k.ymd(start), due_at: k.ymd(start + days - 1), ...(milestone ? { milestone: true } : {}) });
  if (k.en) localizeDemoProjects(k.app, k.L);
  const tasks = k.app.db.all<{ id: string; title: string }>('SELECT id, title FROM tasks WHERE project_id = ? AND parent_id IS NULL ORDER BY start_at LIMIT 6', p.id);
  // a couple of tasks already done, so the chart shows progress
  for (const t of tasks.slice(0, 2)) await k.call('PATCH', `/api/pm/tasks/${t.id}`, { done: true });
  for (let i = 0; i < 8 && tasks.length; i++) {
    const t = tasks[i % Math.min(tasks.length, 3)];
    await k.call('POST', '/api/pm/time', { task_id: t.id, minutes: 30 + ((i * 47) % 180), date: k.ymd(-(1 + i * 2)), note: k.en ? `Work on “${t.title}”` : `Arbeit an „${t.title}“`, billable: i % 4 !== 3 });
  }
}

/** Office documents (generated locally – no document engine needed for the list). */
export async function seedOffice(k: Kit) {
  for (const [kind, name, content] of k.plan.office ?? []) {
    if (kind === 'docx') await k.call('POST', '/api/office/files', { kind, name, text: typeof content === 'string' ? `${content}\n\n${k.plan.name} – ${k.en ? 'fictional demo document, free to edit.' : 'erfundenes Demo-Dokument, frei bearbeitbar.'}` : k.en ? `${name}\n\n${k.plan.name}\n\nThis fictional document is part of the demo. You can edit it freely.` : `${name}\n\n${k.plan.name}\n\nDieses Dokument ist erfunden und gehört zur Demo. Es darf frei bearbeitet werden.` });
    else
      await k.call('POST', '/api/office/files', {
        kind,
        name,
        rows: Array.isArray(content) ? content : [
          k.en ? ['Item', 'Quantity', 'Unit price (€)', 'Total (€)'] : ['Position', 'Menge', 'Einzelpreis (€)', 'Summe (€)'],
          [k.en ? 'Materials' : 'Material', 12, 18.5, 222],
          [k.en ? 'Labor (hours)' : 'Arbeitszeit (Std.)', 16, 78, 1248],
          [k.en ? 'Travel' : 'Anfahrt', 3, 39, 117],
        ],
      });
  }
}

/** A published on-demand webinar with registrations. */
export async function seedWebinar(k: Kit) {
  if (!k.plan.webinar) return;
  const w = await k.call('POST', '/api/webinars', {
    title: k.plan.webinar,
    description: k.en ? 'Fictional demo webinar: 45 minutes, including Q&A.' : 'Erfundenes Demo-Webinar: 45 Minuten mit Fragerunde.',
    presenter_name: k.me.name,
    video: { type: 'url', url: 'https://videos.example.org/demo-webinar.mp4' },
    duration_s: 2700,
    schedule: { ondemand: { enabled: true } },
  });
  if (w?.id) await k.call('PATCH', `/api/webinars/${w.id}`, { status: 'published' });
  if (!w?.id) return;
  for (let i = 0; i < 16; i++) await k.call('POST', `/api/webinars/${w.id}/registrations`, { contact_id: k.contact(i + 7).id });
  // The sessions lie in the past weeks, most people watched (part of) it – and no "starts now" reminders go out after each reset.
  await k.step('webinar sessions', () => {
    const db = k.app.db;
    const today = Math.min(Date.parse(k.inDays(0, 9)), k.nowMs - 60_000);
    db.tx(() => {
      for (const [i, r] of db.all<{ id: string }>('SELECT id FROM webinar_registrations WHERE webinar_id = ? ORDER BY rowid', w.id).entries()) {
        const session = today - (3 + ((i * 7) % 52)) * 864e5 + 10 * 3600e3;
        const watched = i % 5 === 1 || i % 7 === 3 ? 0 : 0.35 + k.aux() * 0.65;
        db.run(
          'UPDATE webinar_registrations SET session_start = ?, created_at = ?, attended_at = ?, watched_s = ?, watch_pct = ? WHERE id = ?',
          new Date(session).toISOString(),
          new Date(session - (1 + (i % 6)) * 864e5).toISOString(),
          watched ? new Date(session + 120e3).toISOString() : null,
          Math.round(2700 * watched),
          Math.round(100 * watched),
          r.id,
        );
      }
    });
  });
}

/** The online store: open, products published, orders in every state and a gift card. */
export async function seedStore(k: Kit, products: any[]) {
  if (!k.plan.store || !products.length) return;
  await k.call('PUT', '/api/store/settings', { enabled: true, name: k.plan.name, slug: 'hafenbohne', notify_email: '' });
  for (const p of products) await k.call('PUT', `/api/store/products/${p.id}`, { published: true, kind: 'physical', weight_g: 520 });
  const states: [status: string, fulfilment: string][] = [
    ['paid', 'delivered'], ['paid', 'delivered'], ['paid', 'shipped'], ['paid', 'shipped'], ['paid', 'processing'], ['paid', 'unfulfilled'],
    ['paid', 'delivered'], ['pending', 'unfulfilled'], ['refunded', 'cancelled'], ['paid', 'delivered'], ['paid', 'delivered'], ['paid', 'unfulfilled'],
  ];
  await k.step('store orders', () => {
    const db = k.app.db;
    for (const [i, [status, fulfilment]] of states.entries()) {
      const c = k.contact(i * 2 + 1);
      const lines = [products[i % products.length], ...(i % 3 === 0 ? [products[(i + 1) % products.length]] : [])].map((p, j) => {
        const qty = 1 + ((i + j) % 2);
        const unit = Math.round(p.price_cents * 1.07);
        return { product_id: p.id, article_id: null, name: p.name, variant: '', sku: '', qty, unit_cents: unit, total_cents: unit * qty, kind: 'physical', image: '', stock: null };
      });
      const goods = lines.reduce((n, l) => n + l.total_cents, 0);
      const shipping = goods >= 4000 ? 0 : 490;
      const created = k.inDays(-(2 + i * 7), 10 + (i % 8));
      const seq = db.get<{ seq: number }>('UPDATE store_settings SET seq = seq + 1 WHERE location_id = ? RETURNING seq', k.L)?.seq ?? 1000 + i;
      db.insert('store_orders', {
        id: id(), location_id: k.L, number: `B-${seq}`, token: token(18), contact_id: c.id, email: c.email, name: SALUTATION(c), phone: c.phone ?? '',
        address: k.en
          ? { company: '', street: `${i + 2} Harbor Road`, postal_code: '92101', city: 'San Diego', country: 'US' }
          : { company: '', street: `Hafenweg ${i + 2}`, postal_code: '24103', city: 'Kiel', country: 'DE' },
        items: lines, invoice_items: [], tax_mode: 'standard', shipping: { id: 'standard', name: k.en ? 'Standard shipping' : 'Standardversand', price_cents: shipping },
        goods_cents: goods, shipping_cents: shipping, tax_cents: Math.round((goods + shipping) * 0.065), total_cents: goods + shipping, gift_cents: 0,
        refunded_cents: status === 'refunded' ? goods + shipping : 0, currency: 'EUR', status, fulfilment,
        carrier: ['shipped', 'delivered'].includes(fulfilment) ? 'dhl' : '', tracking_number: ['shipped', 'delivered'].includes(fulfilment) ? `00340434${String(161094 + i * 37).padStart(10, '0')}` : '',
        provider: status === 'pending' ? '' : 'demo', note: i === 4 ? (k.en ? 'Please wrap as a gift.' : 'Bitte als Geschenk verpacken.') : '', meta: { demo: true },
        created_at: created, paid_at: status === 'pending' ? null : created, shipped_at: ['shipped', 'delivered'].includes(fulfilment) ? created : null, delivered_at: fulfilment === 'delivered' ? created : null, updated_at: created,
      });
    }
  });
  await k.call('POST', '/api/gift-cards', { amount_cents: 5000, contact_id: k.contact(4).id, recipient_name: SALUTATION(k.contact(9)), recipient_email: k.contact(9).email, message: k.en ? 'Happy birthday – enjoy your treat!' : 'Alles Gute zum Geburtstag – lass es dir schmecken!', note: k.en ? 'Sold in store' : 'Im Laden verkauft' });
  await k.call('POST', '/api/gift-cards', { amount_cents: 2500, note: k.en ? 'Instagram giveaway' : 'Gewinnspiel Instagram' });
}

/** Online coach: a community with posts and an affiliate programme (the courses come from demo-seed-depth.ts). */
export async function seedCreator(k: Kit) {
  const group = await k.call('POST', '/api/community/groups', { name: 'FitWerk Community', description: k.en ? 'Share questions, ideas, and wins with other members.' : 'Austausch, Fragen und Erfolge der Teilnehmer.' });
  const posts: [string, string, boolean][] = k.en ? [
      ['Welcome to the community!', 'Introduce yourself: Who are you, and what is your goal for the next 30 days?', true],
      ['Live Q&A on Thursday', 'We will answer your questions live on Thursday at 7 pm.', false],
      ['Recipe of the week: overnight oats', 'Oats, yogurt, and berries – prepare them in the evening and enjoy them in the morning.', false],
      ['Day 12 complete 💪', 'I did 20 push-ups in a row for the first time today. Thanks for the encouragement!', false],
      ['Question: Should I train with sore muscles?', 'Should I take a break or keep going gently? What do you do?', false],
    ] : [
      ['Willkommen in der Community!', 'Stell dich gern kurz vor: Wer bist du und was ist dein Ziel für die nächsten 30 Tage?', true],
      ['Live-Q&A am Donnerstag', 'Donnerstag um 19 Uhr beantworten wir eure Fragen live.', false],
      ['Rezept der Woche: Overnight Oats', 'Haferflocken, Joghurt, Beeren – abends vorbereiten, morgens genießen.', false],
      ['Tag 12 geschafft 💪', 'Heute zum ersten Mal 20 Liegestütze am Stück. Danke für die Motivation hier!', false],
      ['Frage: Training bei Muskelkater?', 'Lieber Pause oder locker weitermachen? Wie handhabt ihr das?', false],
    ];
  if (group?.id)
    for (const [title, body, pinned] of posts)
      await k.call('POST', `/api/community/groups/${group.id}/posts`, { title, body, pinned });
  const program = await k.call('POST', '/api/affiliates/programs', { name: k.en ? 'FitWerk Partner Program' : 'FitWerk Partnerprogramm', commission_type: 'percent', commission_value: 25, cookie_days: 60 });
  if (program?.id)
    for (const [name, mail] of [
      k.en ? ['Lisa Moves (Instagram)', 'lisa.moves@social.example'] : ['Lisa Bewegt (Instagram)', 'lisa.bewegt@example.net'],
      k.en ? ['Healthy & Happy Podcast', 'editorial@healthy-happy.example'] : ['Podcast „Gesund & Glücklich“', 'redaktion@gesund-gluecklich.example'],
    ])
      await k.call('POST', '/api/affiliates', { program_id: program.id, name, email: mail, status: 'active' });
}

/** Agency: a custom object for projects and a lead-scoring model. */
export async function seedAgencyObjects(k: Kit) {
  const projects = await k.call('POST', '/api/object-types', {
    singular: k.en ? 'Project' : 'Projekt',
    plural: k.en ? 'Projects' : 'Projekte',
    description: k.en ? 'Client projects managed by the agency' : 'Kundenprojekte der Agentur',
    properties: [
      { label: k.en ? 'Status' : 'Status', type: 'select', options: k.en ? ['Quoted', 'In progress', 'Complete'] : ['Angebot', 'Läuft', 'Fertig'] },
      { label: k.en ? 'Budget' : 'Budget', type: 'number' },
    ],
  });
  if (projects?.key)
    for (const [i, [name, status, budget]] of ([
      ...(k.en
        ? [['Morgenrot Bakery Website Relaunch', 'In progress', 6800], ['Brandt Woodworks Online Store', 'Quoted', 12500], ['Seidel Law Firm SEO', 'Complete', 4200]]
        : [['Relaunch Bäckerei Morgenrot', 'Läuft', 6800], ['Shop Holzwerk Brandt', 'Angebot', 12500], ['SEO Kanzlei Seidel', 'Fertig', 4200]]),
    ] as const).entries())
      await k.call('POST', `/api/objects/${projects.key}/records`, { properties: { name, status, budget }, associations: [{ type: 'contact', id: k.contact(i).id }] });
  await k.call('POST', '/api/lead-scoring/models', {
    name: k.en ? 'Lead Score' : 'Lead-Score',
    rules: [
      { kind: 'property', field: 'tag', op: 'has', value: 'VIP', points: 40 },
      { kind: 'property', field: 'tag', op: 'has', value: k.en ? 'Prospect' : 'Interessent', points: 20 },
      { kind: 'property', field: 'source', op: 'equals', value: k.en ? 'Referral' : 'Empfehlung', points: 20 },
      { kind: 'event', event: 'form.submitted', points: 10, max_points: 30 },
      { kind: 'event', event: 'appointment.booked', points: 25 },
    ],
    decay: { percent: 10, days: 30 },
    max_score: 100,
  });
}

/** White-label: the client sub-accounts log in under the agency's name and colour. */
export async function seedClientBranding(k: Kit) {
  if (k.plan.key === 'agency') return;
  const agencyName = demoData(k.en).AGENCY_NAME;
  await k.call('PATCH', `/api/agency/locations/${k.L}/branding`, { name: agencyName, color: '#0f766e', login_title: `${k.plan.name} – ${k.en ? 'Client Portal' : 'Kundenportal'}`, login_text: k.en ? `Managed by ${agencyName}. Everything here is fictional.` : `Betreut von ${agencyName}. Alles hier ist erfunden.` });
}
