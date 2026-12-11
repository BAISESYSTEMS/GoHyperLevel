import type { BuiltinTemplate } from './hq-template.js';
import { HQ_MAILS, type HqMailKey } from './hq-template-mails.js';
import { DEMO_HQ_MAILS } from './demo-seed-hq-mails.js';

/** An independent English copy for the fictional demo. Operational keys and references stay intact. */
export function englishDemoHq(source: BuiltinTemplate): BuiltinTemplate {
  const t = structuredClone(source);
  t.name = 'Software & SaaS company (HQ)';
  t.description = 'A starting point for a small software company: customer lifecycle, agency partners and press, double opt-in forms, onboarding, win-back, support, help center, community, CEO dashboard and recurring routines.';
  const s = t.snapshot;
  const fields: Record<string, [string, string[]?]> = {
    plan: ['Plan'], mrr: ['MRR (€ / month)'], quelle: ['Source', ['Landing page', 'Waitlist', 'Referral', 'Agency partner', 'Press', 'Social Media', 'Community', 'GitHub', 'Migration from HighLevel', 'Cloud signup', 'Other']],
    betrieb: ['Hosting'], testphase_ende: ['Trial ends on'], kuendigungsgrund: ['Cancellation reason'], intervall: ['Billing', ['Monthly', 'Yearly']], cloud_konto: ['Cloud account (ID)'],
  };
  for (const f of s.custom_fields) {
    const entry = fields[f.key];
    if (entry) { f.label = entry[0]; if (entry[1]) f.options = entry[1]; }
  }
  const formText: Record<string, { name: string; labels: string[]; options?: Record<number, string[]>; settings: Record<string, string> }> = {
    'f-warteliste': { name: 'Waitlist & newsletter', labels: ['First name', 'Email', 'Which plan interests you?', 'Source', 'Yes, I want to join the waitlist and receive the newsletter (about one email per week). I can unsubscribe at any time.'], settings: { title: 'Join the waitlist', submit_text: 'Sign up', thank_you: 'Almost done. Please confirm your signup using the email we just sent you.' } },
    'f-demo': { name: 'Demo request', labels: ['First name', 'Email', 'Company', 'How large is your team?', 'What would you like to see in the demo?', 'I have read the privacy policy and agree to the storage of my information for processing.'], options: { 3: ['Just me', '2–5', '6–20', 'More than 20', 'Agency with clients'] }, settings: { title: 'Request a demo', submit_text: 'Request a demo', thank_you: 'Thank you! We will suggest times within one business day.' } },
    'f-support': { name: 'Support', labels: ['First name', 'Email', 'What is your question about?', 'Subject', 'Describe your issue', 'I have read the privacy policy and agree to the storage of my information for processing.'], options: { 2: ['Technical', 'Billing & plan', 'Migration', 'Self-hosting', 'Privacy'] }, settings: { title: 'Support', submit_text: 'Submit', thank_you: 'Thank you. Your ticket is open and you will receive an email confirmation.' } },
    'f-feature': { name: 'Feature request', labels: ['First name', 'Email', 'What would you like?', 'What problem would it solve?', 'How important is it?', 'I have read the privacy policy and agree to the storage of my information for processing.'], options: { 4: ['Nice to have', 'Important', 'I cannot switch without it'] }, settings: { title: 'Feature request', submit_text: 'Send request', thank_you: 'Thank you! Your request will be added to our roadmap list.' } },
  };
  for (const f of s.forms) {
    const tr = formText[f.id]; if (!tr) continue;
    f.name = tr.name;
    f.fields = f.fields.map((field, i) => ({ ...field, label: tr.labels[i] ?? field.label, ...(tr.options?.[i] ? { options: tr.options[i] } : {}) }));
    Object.assign(f.settings, tr.settings);
    if (f.id === 'f-support') f.settings.ticket_category = 'Technical';
  }
  const workflowNames: Record<string, string> = {
    'w-waitlist': 'Waitlist: double opt-in confirmed → welcome series', 'w-trial': 'Trial: onboarding (days 0/1/3/7/12) with check-in',
    'w-trial-end': 'Trial ending (3 days before) → offer', 'w-customer': 'Customer joined → clean up pipeline and tags',
    'w-churn': 'Cancellation → thanks, reason and win-back after 45 days', 'w-sla-warning': 'Support: SLA at risk → notify team',
    'w-sla-breached': 'Support: SLA breached → mark and escalate', 'w-feature': 'Feature request → roadmap tag and thanks', 'w-demo': 'Demo request → task to suggest times',
  };
  const stepText: Record<string, Record<number, Record<string, string>>> = {
    'w-trial': { 12: { title: 'Check-in call: {{contact.first_name}} {{contact.last_name}}', description: 'Halfway through the trial. Spend 15 minutes on what works, what is missing and whether the plan fits. Record the result in a contact note.' } },
    'w-trial-end': { 2: { title: 'Trial ending: follow up with {{contact.first_name}}', description: 'Did the offer fit? Call if there are questions; otherwise set the status to customer or cancelled.' } },
    'w-customer': { 2: { subject: 'New customer: {{contact.first_name}} {{contact.last_name}}', body: 'Plan: {{contact.custom.plan|unknown}} – MRR: {{contact.custom.mrr|?}} €' } },
    'w-churn': { 3: { title: 'Record cancellation reason: {{contact.first_name}} {{contact.last_name}}', description: 'Enter the reason in the cancellation reason field for the monthly report.' } },
    'w-sla-warning': { 0: { subject: 'SLA at risk: {{event.ticket.subject|Ticket}}', body: 'A ticket is approaching its deadline. Please respond or reassign it now.' }, 1: { title: 'SLA at risk: {{event.ticket.subject|Ticket}}', description: 'Reply to the customer (even an update helps) or reassign the ticket.' } },
    'w-sla-breached': { 1: { subject: 'SLA breached: {{event.ticket.subject|Ticket}}', body: 'The deadline has passed. Apologize to the customer and discuss the reason at the weekly meeting.' } },
    'w-feature': { 2: { subject: 'New feature request from {{contact.first_name}}', body: 'See the feature request form submissions. Review them at the Friday roadmap meeting.' } },
    'w-demo': { 0: { title: 'Schedule demo: {{contact.first_name}} ({{contact.company|no company}})', description: 'Send two suggested times within one business day.' } },
  };
  const mailKeys = Object.keys(HQ_MAILS) as HqMailKey[];
  for (const w of s.workflows) {
    w.name = workflowNames[w.id] ?? w.name;
    w.steps = w.steps.map((step, i) => {
      const mail = mailKeys.find((key) => step.subject === HQ_MAILS[key].subject && step.body === HQ_MAILS[key].body);
      return { ...step, ...(mail ? { subject: DEMO_HQ_MAILS[mail].subject, body: DEMO_HQ_MAILS[mail].body } : {}), ...(stepText[w.id]?.[i] ?? {}) };
    });
  }
  s.templates = s.templates.map((template) => {
    const key = mailKeys.find((k) => template.name === HQ_MAILS[k].name && template.subject === HQ_MAILS[k].subject);
    return key ? { ...template, ...DEMO_HQ_MAILS[key] } : template;
  });
  const productDescriptions = ['For independent professionals: one login, every area.', 'For teams and small businesses.', 'For agencies with client sub-accounts.'];
  s.products.forEach((p, i) => { p.description = productDescriptions[i] ?? p.description; });
  const group = s.community_groups?.[0];
  if (group) {
    group.description = 'A place for customers, self-hosters and agency partners to share questions, tips, templates and requests.';
    const channelNames = ['Announcements', 'Welcome & introductions', 'Questions & help', 'Self-hosting', 'Migration from HighLevel', 'Templates & automation', 'Feature requests', 'Agency partners'];
    group.channels = group.channels.map((c: Record<string, any>, i: number) => ({ ...c, name: channelNames[i] ?? c.name, ...(c.category ? { category: i < 5 ? 'Help' : 'Discussion' } : {}) }));
  }
  const x = t.extras;
  if (x.helpdesk) {
    x.helpdesk.categories = ['Technical', 'Billing & plan', 'Migration', 'Self-hosting', 'Privacy', 'Feature request'];
    x.helpdesk.auto_reply = { ...x.helpdesk.auto_reply, subject: `${DEMO_HQ_MAILS.supportReceived.subject} [Ticket #{{ticket.number}}]`, body: DEMO_HQ_MAILS.supportReceived.body };
    x.helpdesk.help_center = { ...x.helpdesk.help_center, title: 'Help center', intro: 'How can we help? Answers about cloud, self-hosting, pricing, migration and privacy.' };
  }
  const kb = [
    {
      name: 'Cloud or self-hosting', description: 'The differences and how to choose.', title: 'Cloud or self-hosting: which is right for me?',
      excerpt: 'HyperLevel is available hosted in the cloud or on your own server. The features are the same, but the work differs.',
      body: '## At a glance\n\n- **Cloud:** We manage the server, updates, backups and deliverability. You pay monthly.\n- **Self-hosting:** You run HyperLevel on your own server with Docker. The software is open source (AGPL) and free; you manage the server, maintenance and backups.\n\n## Choose cloud\n\nChoose cloud if you want to focus on your business instead of servers.\n\n## Choose self-hosting\n\nChoose self-hosting if you have server experience or must keep data in-house.\n\n## Switching\n\nYou can switch at any time and take your data with you using the export.', tags: ['cloud', 'self-hosting'],
    },
    {
      name: 'Pricing & plans', description: 'Plans, trials and cancellation.', title: 'How much does HyperLevel cost?',
      excerpt: 'Solo €49.99, Team & Company €99.99, Agency €199 per month. Self-hosting is free.',
      body: '| Plan | Monthly price | For whom |\n| --- | --- | --- |\n| Solo | €49.99 | Independent professionals |\n| Team & Company | €99.99 | Teams and small businesses |\n| Agency | €199 | Agencies with client sub-accounts |\n| Self-hosted | €0 | People who run their own server |\n\nBefore publishing, check tax, annual discounts and cancellation terms against your pricing page.\n\n## Trial\n\nTry it free for 14 days without a credit card. You decide what to do next.', tags: ['pricing'],
    },
    {
      name: 'Migration', description: 'Move from HighLevel, HubSpot and other tools.', title: 'Moving from HighLevel',
      excerpt: 'Import contacts, pipelines, appointments and more with a preview, then check the results.',
      body: '## Steps\n\n1. Open **Migration** in HyperLevel and select HighLevel.\n2. Enter the API key for the HighLevel sub-account.\n3. Review the preview and mapping, then start the migration. A migration can be undone.\n\n## Check afterward\n\n- Workflows arrive as drafts and should be tested before activation.\n- Reconnect domains and email sending.\n- Consent that could not be proven in HighLevel cannot be proven here either.\n\nNeed help? Contact us through the support form.', tags: ['migration', 'highlevel'],
    },
    {
      name: 'Privacy', description: 'GDPR, data processing and where your data is stored.', title: 'GDPR & data processing agreements',
      excerpt: 'Where data is stored, how to obtain a data processing agreement and what HyperLevel records.',
      body: '## Where is my data stored?\n\nCloud: on servers in the EU (enter the specific provider and location here). Self-hosting: wherever you run it.\n\n## Data processing agreement\n\nFor cloud service, we enter a data processing agreement under GDPR Article 28. It is available at signup or on request through the support form.\n\n## App features\n\nDouble opt-in with proof, consent logs, per-contact data export and deletion, retention periods and an audit log.\n\n*This article is not legal advice.*', tags: ['gdpr', 'data-processing'],
    },
  ];
  x.kb?.forEach((category, i) => {
    const tr = kb[i]; if (!tr) return;
    category.name = tr.name; category.description = tr.description;
    if (category.articles[0]) Object.assign(category.articles[0], { title: tr.title, excerpt: tr.excerpt, body: tr.body, tags: tr.tags });
  });
  const dashboard = x.dashboards?.[0];
  if (dashboard) {
    dashboard.name = 'CEO dashboard (SaaS)';
    const titles = ['MRR', 'ARR', 'Active subscriptions', 'Active trials', 'Lead → customer', 'New leads', 'Cancellations', 'Support SLA rate', 'Customer lifecycle', 'Leads by source', 'MRR by billing interval', 'Support: first response and resolution'];
    dashboard.widgets.forEach((widget, i) => { widget.title = titles[i] ?? widget.title; });
  }
  if (x.routines) {
    x.routines.project = 'CEO routines';
    x.routines.description = 'Recurring tasks from docs/company-playbook.md: daily, weekly, monthly, quarterly and yearly.';
    const routines = [
      ['Morning review (15 min): inbox, SLA tickets, tasks, trials', 'Review tickets at risk of breaching SLA, new messages, tasks due today and trials at day 3, 7 or 12.'],
      ['Weekly review (30 min) with the CEO dashboard', 'Review MRR, trials, lead-to-customer rate, cancellations and SLA rate. Record three decisions for the week.'],
      ['Roadmap meeting: review feature requests', 'Review contacts with the roadmap:wunsch tag and feature request submissions. Record the top three and reply.'],
      ['Monthly close: invoices, reminders, DATEV export, metrics', 'Review open invoices and reminders, complete receipts, send the export to the accountant and record monthly figures in the wiki.'],
      ['Quarterly review: prices, channels, goals, permissions', 'Update the profit calculator with actual figures, evaluate channels by cost per customer, set next quarter goals and review team permissions and API keys.'],
      ['Annual check: accounts, data processing, retention, insurance', 'Send documents to the accountant, review data processing agreements and deletion periods, and update privacy documentation.'],
    ];
    x.routines.tasks.forEach((task, i) => { if (routines[i]) [task.title, task.description] = routines[i]; });
  }
  return t;
}
