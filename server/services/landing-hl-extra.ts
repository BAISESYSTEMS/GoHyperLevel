import type { Lang } from './landing/langs.js';

/**
 * What /vergleich/highlevel says for one language only: who it fits, the state of the translation, payments and invoices in the
 * readers' countries, when HighLevel is the better choice, and the questions people type into search engines. A language without an
 * entry shows the page as it was. Rules: only what the code does today, name what is missing just as plainly, never call the app
 * "checked by native speakers", never write that HyperLevel copies HighLevel. Checked against gohighlevel.com/pricing and HighLevel's
 * help article on platform languages on 2026-12-23.
 */
export interface HlExtra {
  title: string;
  description: string;
  fits: string;
  /** Only while the cloud is a waitlist. */
  cloudSoon: string;
  langH2: string;
  lang: string;
  langHelp: string;
  shotAlt: string;
  landH2: string;
  land: string[];
  betterH2: string;
  better: string[];
  faqH2: string;
  faq: [string, string][];
}

export const HL_EXTRA: Partial<Record<Lang, HlExtra>> = {
  en: {
    title: 'Open-source GoHighLevel alternative you can self-host: {b}',
    description: '{b} is an open-source CRM for agencies: contacts, bookings, funnels, invoices. No license fee on your own server. Prices, differences and how to move from HighLevel.',
    fits: '{b} fits if you manage clients in separate accounts and can run a server, or know someone who can. The software is free, you pay for the server.',
    cloudSoon: 'Our hosted cloud is still in the works.',
    langH2: 'In English',
    lang: 'The whole interface and the docs are in English. {b} is written in German first, so a phrase may read oddly here and there.',
    langHelp: 'Found one? Tell us on GitHub',
    shotAlt: 'The dashboard of {b} in English, with sample data',
    landH2: 'Payments, texts and invoices',
    land: ['Payments through your own Stripe or PayPal account.', 'Text messages and calls through your own Twilio account, billed by Twilio directly.', 'Email through your own provider.', 'Not included: US sales tax lookup. You set the tax rate yourself.'],
    betterH2: 'When HighLevel is the better choice',
    better: ['You do not want to run a server.', 'You need an app from the App Store or Play Store.', 'You rely on many funnels and workflows. Our import does not bring those over.', 'You want phone support.'],
    faqH2: 'Questions about switching',
    faq: [
      ['Is it really free?', 'The software is (AGPL-3.0). You pay your own providers for the server, texts and email.'],
      ['Where is the code?', 'On GitHub, all of it. You can read it, change it and run it with Docker.'],
      ['What moves over?', 'Contacts, custom fields, tags, pipelines, deals, calendars and appointments.'],
      ['Is {b} part of HighLevel?', 'No. It is an independent project.'],
    ],
  },
  de: {
    title: 'Alternative zu GoHighLevel: Open Source, auf Deutsch – {b}',
    description: '{b} ist ein CRM mit offenem Quellcode für Agenturen: Kontakte, Termine, Funnels, Rechnungen. Auf dem eigenen Server ohne Lizenzkosten. Preise, Unterschiede und Umzug von HighLevel.',
    fits: '{b} passt zu dir, wenn du Kunden in eigenen Konten betreust und einen Server betreiben kannst oder jemanden dafür hast. Die Software kostet nichts, den Server zahlst du selbst.',
    cloudSoon: 'Unsere Cloud ist noch in Planung.',
    langH2: 'Auf Deutsch',
    lang: 'Deutsch ist die Sprache, in der {b} entsteht. Oberfläche, Handbuch und Hilfe sind auf Deutsch.',
    langHelp: 'Etwas klingt holprig? Sag es uns auf GitHub',
    shotAlt: 'Das Dashboard von {b} auf Deutsch, mit Beispieldaten',
    landH2: 'Für Deutschland, Österreich und die Schweiz',
    land: ['E-Rechnung als ZUGFeRD und XRechnung.', 'SEPA-Lastschrift mit eigenem Mandat.', 'Zahlung über Stripe, PayPal oder Mollie.', 'Die Buchhaltung bereitet für den Steuerberater vor, sie ersetzt ihn nicht.'],
    betterH2: 'Wann HighLevel besser passt',
    better: ['Du willst keinen Server betreiben.', 'Du brauchst eine App aus dem App Store oder Play Store.', 'Du hast viele Funnels und Workflows. Die übernimmt unser Import nicht.', 'Du möchtest Support am Telefon.'],
    faqH2: 'Fragen zum Wechsel',
    faq: [
      ['Ist {b} wirklich kostenlos?', 'Die Software ja (AGPL-3.0). Server, SMS und E-Mail-Versand zahlst du bei deinen Anbietern.'],
      ['Was zieht mit um?', 'Kontakte, eigene Felder, Tags, Pipelines, Deals, Kalender und Termine.'],
      ['Wo liegen meine Daten?', 'Auf deinem Server, bei dem Anbieter, den du aussuchst. Für die DSGVO gibt es Einwilligungen, Auskunft und Löschung in der App.'],
      ['Gehört {b} zu HighLevel?', 'Nein. Es ist ein unabhängiges Projekt.'],
    ],
  },
  fr: {
    title: 'Alternative à GoHighLevel open source, en français – {b}',
    description: '{b} est un CRM open source pour les agences : contacts, rendez-vous, funnels, factures. Sans frais de licence sur votre serveur. Prix, différences et migration depuis HighLevel.',
    fits: '{b} vous convient si vous gérez vos clients dans des comptes séparés et que vous pouvez administrer un serveur, ou connaissez quelqu’un qui le fait. Le logiciel est gratuit, vous payez le serveur.',
    cloudSoon: 'Notre cloud est encore en préparation.',
    langH2: 'En français',
    lang: 'L’interface et les guides sont en français, avec le vouvoiement. Une IA a fait la traduction, des francophones ne l’ont pas encore relue.',
    langHelp: 'Une phrase sonne faux ? Dites-le-nous sur GitHub',
    shotAlt: 'Le tableau de bord de {b} en français, avec des données de démonstration',
    landH2: 'Paiements et factures en France',
    land: ['Factures au format Factur-X (identique à ZUGFeRD).', 'Paiement par Stripe, PayPal ou Mollie, avec vos propres comptes.', 'WhatsApp dans la boîte de réception, SMS via votre compte Twilio.', 'Ce qui manque : aucun raccordement à une plateforme agréée pour la facturation électronique.'],
    betterH2: 'Quand HighLevel convient mieux',
    better: ['Vous ne voulez pas gérer de serveur.', 'Il vous faut une application de l’App Store ou du Play Store.', 'Vous avez beaucoup de funnels et de workflows : notre import ne les reprend pas.', 'Vous souhaitez une assistance par téléphone.'],
    faqH2: 'Questions sur le changement',
    faq: [
      ['Est-ce vraiment gratuit ?', 'Le logiciel, oui (AGPL-3.0). Vous payez le serveur, les SMS et l’envoi d’e-mails à vos propres fournisseurs.'],
      ['Que peut-on transférer ?', 'Les contacts, champs personnalisés, tags, pipelines, opportunités, calendriers et rendez-vous.'],
      ['HighLevel existe-t-il aussi en français ?', 'Oui, d’après son centre d’aide. La différence tient plutôt au code ouvert, à l’hébergement chez vous et au prix.'],
      ['{b} fait-il partie de HighLevel ?', 'Non. C’est un projet indépendant.'],
    ],
  },
  pt: {
    title: 'Alternativa ao GoHighLevel open source, em português – {b}',
    description: '{b} é um CRM de código aberto para agências: contatos, agendamentos, funis e faturas. Sem custo de licença no seu próprio servidor. Preços, diferenças e migração do HighLevel.',
    fits: 'O {b} serve para você se atende clientes em contas separadas e consegue manter um servidor, ou conhece alguém que consiga. O software é gratuito, você paga o servidor.',
    cloudSoon: 'Nossa nuvem ainda está em preparação.',
    langH2: 'Em português',
    lang: 'A interface e os guias estão em português do Brasil. A tradução foi feita por IA e ainda precisa da revisão de falantes nativos.',
    langHelp: 'Alguma frase soou estranha? Avise no GitHub',
    shotAlt: 'O painel do {b} em português, com dados de demonstração',
    landH2: 'Pagamentos e mensagens no Brasil',
    land: ['WhatsApp na caixa de entrada, junto com e-mail e SMS.', 'Pagamentos pela sua própria conta Stripe ou PayPal.', 'O que falta: não há integração direta com o Pix.', 'O que falta: o {b} não emite nota fiscal eletrônica (NF-e ou NFS-e).'],
    betterH2: 'Quando o HighLevel é a melhor escolha',
    better: ['Você não quer cuidar de um servidor.', 'Você precisa de um app na App Store ou na Play Store.', 'Você depende de muitos funis e workflows. Nossa importação não traz esses itens.', 'Você quer suporte por telefone.'],
    faqH2: 'Perguntas sobre a mudança',
    faq: [
      ['É gratuito mesmo?', 'O software, sim (AGPL-3.0). Servidor, SMS e envio de e-mails você paga aos seus próprios fornecedores.'],
      ['O que dá para migrar?', 'Contatos, campos personalizados, tags, pipelines, oportunidades, calendários e compromissos.'],
      ['Funciona com WhatsApp?', 'Sim. Você conecta sua própria conta do WhatsApp Business e paga as tarifas da Meta diretamente.'],
      ['O {b} faz parte do HighLevel?', 'Não. É um projeto independente.'],
    ],
  },
  es: {
    title: 'Alternativa a GoHighLevel de código abierto, en español – {b}',
    description: '{b} es un CRM de código abierto para agencias: contactos, citas, funnels y facturas. Sin coste de licencia en tu propio servidor. Precios, diferencias y cómo cambiar desde HighLevel.',
    fits: '{b} encaja contigo si gestionas a tus clientes en cuentas separadas y puedes administrar un servidor, o conoces a alguien que pueda. El software es gratis, el servidor lo pagas tú.',
    cloudSoon: 'Nuestra nube todavía está en preparación.',
    langH2: 'En español',
    lang: 'La interfaz y las guías están en español. La traducción empezó con aportaciones de la comunidad en GitHub y se completó con IA. Aún falta que hablantes nativos la revisen entera.',
    langHelp: '¿Algo suena raro? Cuéntanoslo en GitHub',
    shotAlt: 'El panel de {b} en español, con datos de demostración',
    landH2: 'Pagos, mensajes y facturas',
    land: ['WhatsApp en la bandeja de entrada, junto con el correo y los SMS.', 'Pagos con tu propia cuenta de Stripe, PayPal o Mollie.', 'Lo que falta: no hay conexión con Bizum.', 'Lo que falta: {b} no genera Facturae ni envía registros a VERI*FACTU.'],
    betterH2: 'Cuándo encaja mejor HighLevel',
    better: ['No quieres administrar un servidor.', 'Necesitas una app de la App Store o de Play Store.', 'Dependes de muchos funnels y workflows. Nuestra importación no los trae.', 'Quieres soporte por teléfono.'],
    faqH2: 'Preguntas sobre el cambio',
    faq: [
      ['¿Es gratis de verdad?', 'El software sí (AGPL-3.0). El servidor, los SMS y el envío de correos los pagas a tus propios proveedores.'],
      ['¿Cómo me cambio desde HighLevel?', 'Creas un token en HighLevel, lo pegas en {b} en Configuración → Importación y eliges la subcuenta. Los pasos están más abajo en esta página.'],
      ['¿Qué se traslada?', 'Contactos, campos personalizados, etiquetas, pipelines, oportunidades, calendarios y citas.'],
      ['¿{b} es parte de HighLevel?', 'No. Es un proyecto independiente.'],
    ],
  },
};
