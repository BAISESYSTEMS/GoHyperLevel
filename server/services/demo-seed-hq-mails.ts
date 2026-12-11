/** English versions of the built-in HQ template e-mails for the English demo seed. */
import type { HqMail, HqMailKey } from './hq-template-mails.js';

const sign = '\n\nBest regards\n{{location.name}}';

export const DEMO_HQ_MAILS: Record<HqMailKey, HqMail> = {
  waitlistWelcome: {
    name: 'Waitlist 1 – Welcome',
    subject: 'You are on the waitlist 🎉',
    body: `Hi {{contact.first_name|}},

Thank you for confirming your signup – you are now on the waitlist for HyperLevel Cloud.

Here is a quick overview of what to expect:
- We invite people in waves so that we can provide good support to everyone.
- You will hear from us about once a week, no more.
- HyperLevel is open source (AGPL). You can also self-host it at any time – for free.

One favor: Please reply to this email and tell me which tool you use today and what frustrates you most about it. I read every reply myself.${sign}`,
  },
  waitlistWhy: {
    name: 'Waitlist 2 – Why we are building this',
    subject: 'Why we are building HyperLevel',
    body: `Hi {{contact.first_name|}},

Many small businesses pay for five different subscriptions for CRM, newsletters, appointments, invoices, and helpdesk – and none of them share data with the others.

HyperLevel brings it all into one interface, hosted in Germany or on your own server. We use it to run our own business – every email you receive from us comes from HyperLevel.

We will be honest about what we cannot do yet. The roadmap is public, and requests from the waitlist get our attention first.${sign}`,
  },
  waitlistInvite: {
    name: 'Waitlist 3 – Invitation',
    subject: 'Your access to HyperLevel Cloud is ready',
    body: `Hi {{contact.first_name|}},

It is time: You can now try HyperLevel Cloud free for 14 days. No credit card and no automatic contract – you decide what happens after the trial.

Plans (per month):
- Solo: €49.99
- Team & Company: €99.99
- Agency: €199
Self-hosting remains free.

If you have questions, just reply to this email.${sign}`,
  },
  trialDay0: {
    name: 'Trial day 0 – Get started',
    subject: 'Welcome – get started in 10 minutes',
    body: `Hi {{contact.first_name|}},

Welcome to your HyperLevel trial! Three steps are enough to get started:
1. Add your company details and logo (Settings → Company).
2. Import your contacts as a CSV or directly from HighLevel/HubSpot (Migration).
3. Create a pipeline or use one of our templates.

The Academy has a guided tour that shows you each step in the app.${sign}`,
  },
  trialDay1: {
    name: 'Trial day 1 – First automation',
    subject: 'Your first automation (takes 5 minutes)',
    body: `Hi {{contact.first_name|}},

Here is one small step with a big impact: Let HyperLevel greet new inquiries automatically.

Automations → New workflow → Trigger “Form submitted” → Action “Send email”. Done.

Tip: Test it with a dry run before you activate it – that way, no real customers will receive it by mistake.${sign}`,
  },
  trialDay3: {
    name: 'Trial day 3 – Migration',
    subject: 'Are you moving from HighLevel or HubSpot?',
    body: `Hi {{contact.first_name|}},

Migration is often the biggest task. That is why there is a “Migration” area: It imports contacts, pipelines, appointments, and more from HighLevel, HubSpot, and other tools – with a preview and undo.

If anything does not look right, let us know. We can help with the migration, including by screen sharing.${sign}`,
  },
  trialDay7: {
    name: 'Trial day 7 – Halfway through',
    subject: 'Halfway through: How is it going?',
    body: `Hi {{contact.first_name|}},

A week has passed. To be honest: Is HyperLevel right for your business, or is something missing?

Reply with one sentence. Critical feedback is welcome. If you like, we can have a 15-minute call and set up anything that is still getting in your way.${sign}`,
  },
  trialDay12: {
    name: 'Trial day 12 – Final stretch',
    subject: 'Two days left in your trial',
    body: `Hi {{contact.first_name|}},

Your trial ends in two days. Nothing happens automatically after that – you decide:
- Continue with Cloud: Solo €49.99, Team & Company €99.99, or Agency €199 per month.
- Self-host: free, and you can take your data with you.
- Or pause: You can export your data at any time before then.

Questions? Just reply.${sign}`,
  },
  trialOffer: {
    name: 'Trial ending – Offer',
    subject: 'Your trial is ending soon – our offer',
    body: `Hi {{contact.first_name|}},

Your trial ends in three days. If you switch to a Cloud plan now, we will set up your pipeline and first automation with you in a 30-minute session – at no extra cost.

No pressure: If HyperLevel is not right for you, please tell us. That helps us more than any review.${sign}`,
  },
  churnSorry: {
    name: 'Cancellation – Thank you and one question',
    subject: 'Sorry to see you go – one quick question',
    body: `Hi {{contact.first_name|}},

We received your cancellation. Thank you for trying HyperLevel.

May I ask why you decided to leave? One line is enough – we read every reply and make real changes based on them.

You can export your data in Settings until your contract ends. And if you want to self-host, that remains free.${sign}`,
  },
  winback: {
    name: 'Win-back – What has changed',
    subject: 'What has changed since you left',
    body: `Hi {{contact.first_name|}},

You left HyperLevel a few weeks ago. Since then, we have made several improvements – thanks in part to feedback like yours.

If you would like to take another look, reply to this email and we will give you 14 free days. If not, that is completely fine – we will not contact you again.${sign}`,
  },
  supportReceived: {
    name: 'Support – Request received',
    subject: 'We received your request',
    body: `Hi {{contact.first_name|}},

Thank you for your message – we received it as a support ticket. On business days, we usually reply within 8 business hours, and faster for urgent problems.

You can also find many answers in the Help Center (Cloud vs. self-hosting, pricing, migration, and privacy).${sign}`,
  },
  featureThanks: {
    name: 'Feature request – Thank you',
    subject: 'Thank you for your suggestion',
    body: `Hi {{contact.first_name|}},

Thank you for your suggestion! It is now on our roadmap list. Each week, we review what people need most – and we will let you know if there is progress on your request.

To be honest, we will not build every request. But we read every one.${sign}`,
  },
};
