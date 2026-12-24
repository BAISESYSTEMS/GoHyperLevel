/**
 * Languages and translation namespaces of the app – the one list the runtime (./index.ts) and `npm run i18n:check`
 * (scripts/i18n-check.mjs) share. How to translate or add a language: docs/translating.md.
 *
 * German is the source language: the texts in the code are German and double as the message ids (`t('Speichern')`).
 * A catalog maps them to another language (`en/core.ts`: `Speichern: 'Save'`). A text missing from a catalog shows in
 * English (the build puts it there: scripts/i18n-english.ts), one English does not have either in German – never as a raw key. Each catalog is a chunk of its own, loaded when the language is in use, so German users
 * download no catalog at all.
 */

/** Plural forms of one text (Intl.PluralRules categories, `zero` = an explicit text for 0). `other` is required. */
export interface PluralForms {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
  /** English forms the build put in for a language without its own: they follow the English plural rule. */
  en?: true;
}
export type Catalog = Record<string, string | PluralForms>;

export interface LocaleInfo {
  /** The language's name in itself, as the menus show it. */
  name: string;
  /** The formatting locale when the browser asks for no regional variant of the language. */
  intl: string;
  /** Fixed calendar and digits in every region (the `-u-` part of the formatting locale): `ca-gregory-nu-latn`. */
  u?: string;
  /** Written from right to left: the whole page is mirrored (`dir="rtl"`). */
  rtl?: true;
}

/** The languages of the app, in the order of the menus. The server has the same list: server/i18n/lang.ts. */
export const LOCALES = {
  de: { name: 'Deutsch', intl: 'de-DE' },
  en: { name: 'English', intl: 'en-GB' },
  es: { name: 'Español', intl: 'es-ES' },
  fr: { name: 'Français', intl: 'fr-FR' },
  pt: { name: 'Português', intl: 'pt-BR' },
  it: { name: 'Italiano', intl: 'it-IT' },
  tr: { name: 'Türkçe', intl: 'tr-TR' },
  id: { name: 'Bahasa Indonesia', intl: 'id-ID' },
  hi: { name: 'हिन्दी', intl: 'hi-IN' },
  ja: { name: '日本語', intl: 'ja-JP' },
  ko: { name: '한국어', intl: 'ko-KR' },
  ar: { name: 'العربية', intl: 'ar-AE', u: 'ca-gregory-nu-latn', rtl: true },
  nl: { name: 'Nederlands', intl: 'nl-NL' },
  uk: { name: 'Українська', intl: 'uk-UA' },
  pl: { name: 'Polski', intl: 'pl-PL' },
  sv: { name: 'Svenska', intl: 'sv-SE' },
  th: { name: 'ไทย', intl: 'th-TH', u: 'ca-gregory-nu-latn' },
  zh: { name: '简体中文', intl: 'zh-CN' },
  'zh-Hant': { name: '繁體中文', intl: 'zh-TW' },
  ru: { name: 'Русский', intl: 'ru-RU' },
  da: { name: 'Dansk', intl: 'da-DK' },
  vi: { name: 'Tiếng Việt', intl: 'vi-VN' },
  ro: { name: 'Română', intl: 'ro-RO' },
  hu: { name: 'Magyar', intl: 'hu-HU' },
  cs: { name: 'Čeština', intl: 'cs-CZ' },
  el: { name: 'Ελληνικά', intl: 'el-GR' },
  nb: { name: 'Norsk bokmål', intl: 'nb-NO' },
  he: { name: 'עברית', intl: 'he-IL', u: 'ca-gregory-nu-latn', rtl: true },
  fa: { name: 'فارسی', intl: 'fa-IR', u: 'ca-gregory-nu-latn', rtl: true },
  bn: { name: 'বাংলা', intl: 'bn-BD', u: 'nu-latn' },
} as const satisfies Record<string, LocaleInfo>;
export type Locale = keyof typeof LOCALES;
export const SOURCE_LOCALE = 'de' satisfies Locale;

/**
 * Namespaces: the texts of a group of files (paths relative to web/src). `complete: true` means every text in those files
 * is translated into English – `npm run i18n:check` fails on a missing one and lists what the other languages lack. `server: true` holds messages the
 * server sends (its error texts), which the check finds in server/ instead of web/src.
 * The metadata is read by the check only; the app itself loads <lang>/<namespace>.ts (catalogs/<lang>.ts).
 */
export const NAMESPACES = {
  // + the "Aufs Canvas" button of record pages and editors (contact, company, deal pipeline, ticket, workflow), the
  // opened/clicked note of e-mails (contact timeline, inbox, campaigns) and the sortable tiles (sortable/Sortable.tsx)
  core: { complete: true, files: ['ui.tsx', 'api.ts', 'boot.tsx', 'lazy.tsx', 'i18n/LanguageMenu.tsx', 'canvas/pin.tsx', 'pages/MailEngagement.tsx', 'QrCode.tsx', 'qr.ts', 'charts/core.tsx', 'charts/BarChart.tsx', 'charts/LineChart.tsx', 'charts/Shapes.tsx', 'charts/ReportView.tsx', 'referrals.tsx', 'pages/ContentKit.tsx', 'sortable/Sortable.tsx'] },
  errors: { complete: false, server: true, files: [] },
  shell: {
    complete: true,
    // `file#A,B` = only those components of a file (the top-bar buttons of areas that are not translated yet)
    files: ['main.tsx', 'nav.tsx', 'nav-palette.tsx', 'theme/Sidebar.tsx', 'ios/TabBar.tsx', 'ios/tabs.ts', 'ios/MasterDetail.tsx', 'pages/PmGlobal.tsx', 'demo.tsx', 'undo/Undo.tsx#ToastView,HistoryButton', 'agent/Panel.tsx#AgentButton', 'pages/Feedback.tsx#FeedbackButton'],
  },
  login: { complete: true, files: ['pages/Login.tsx', 'webauthn.ts'] },
  dashboard: { complete: true, files: ['pages/Dashboard.tsx'] },
  contacts: {
    complete: true,
    // the list's filters and badges that live in their areas' files
    files: ['pages/Contacts.tsx', 'pages/ObjectKit.tsx#CompanyFilter', 'pages/LeadScoring.tsx#LeadScoreFilter', 'pages/HealthScore.tsx#HealthBadge,HealthFilter,ContactService', 'pages/Attribution.tsx#AttributionFilter,ContactAttribution', 'pages/ContactFollowUp.tsx'],
  },
  deals: { complete: true, files: ['pages/Opportunities.tsx', 'pages/DealBoard.tsx', 'pages/deal-kit.ts', 'pages/DealList.tsx'] },
  inbox: { complete: true, files: ['pages/Conversations.tsx', 'pages/MsgDrafts.tsx', 'pages/TeamInboxKit.tsx', 'pages/MetaInbox.tsx#ChannelFilter', 'pages/Tickets.tsx#TicketFromConversation'] },
  calendar: { complete: true, files: ['pages/Calendars.tsx', 'pages/OAuthConnect.tsx#CalendarConnectionInfo'] },
  // the calendar view (day/week/month/team/agenda, drawer, booking from a slot, series) and the chat bot's "Termin buchen" settings
  calview: { complete: true, files: ['pages/CalendarView.tsx', 'pages/CalendarGrid.tsx', 'pages/CalendarDrawer.tsx', 'pages/AiBookingSettings.tsx', 'pages/calview-model.ts'] },
  settings: {
    complete: true,
    // Mein Konto's panels from other files (sign-in methods, push, app devices, iPhone app, calendar connections)
    files: ['pages/Settings.tsx', 'pages/SignInMethods.tsx', 'pages/PushSettings.tsx', 'ios/push-flow.ts', 'pages/MobileApp.tsx#AppDevices', 'ios/IosAppCard.tsx', 'ios/install.ts', 'pages/OAuthConnect.tsx#CalendarConnections,ConnectionCard'],
  },
  invoices: { complete: true, files: ['pages/Payments.tsx', 'pages/InvoiceLegal.tsx#StateBadge', 'pages/Stripe.tsx#StripeStatusBadge,StripePaidBadge'] },
  // Live-Zusammenarbeit überall (top bar, sidebar avatars, banners, the Canvas header's people)
  presence: { complete: true, files: ['presence/Presence.tsx', 'presence/canvas.tsx'] },
  // phase 2 – automations: list, editor (builder, trigger and step settings, action picker, conditions), runs, test run, versions, import, AI builder
  workflows: { complete: true, files: ['pages/Workflows.tsx', 'pages/WorkflowTools.tsx', 'pages/WebinarKit.tsx#WebinarPicker', 'pages/WorkflowRuns.tsx', 'pages/WorkflowAi.tsx', 'pages/WorkflowErrors.tsx'] },
  // the visual workflow canvas (a lazy chunk) and the builder tools both editors share: copy/paste, move, pause, validation
  wfcanvas: { complete: true, files: ['workflow-canvas/WorkflowCanvas.tsx', 'workflow-canvas/WorkflowCanvasParts.tsx', 'workflow-canvas/tools.tsx', 'workflow-canvas/clipboard.ts', 'workflow-canvas/issues.ts', 'workflow-canvas/layout.ts'] },
  // the drag-and-drop email designer (campaigns, templates, the workflow step "E-Mail senden") – a chunk of its own
  email: { complete: true, files: ['pages/EmailBuilder.tsx'] },
  // e-mail marketing: campaigns with A/B tests, reminders, send time and speed, segments, template gallery, templates,
  // deliverability (reputation, warm-up, hygiene, address checks), trigger links
  campaigns: {
    complete: true,
    files: ['pages/Campaigns.tsx', 'pages/CampaignAb.tsx', 'pages/CampaignExtras.tsx', 'pages/CampaignThrottle.tsx', 'campaign-throttle.ts', 'pages/UmzugMailBanner.tsx', 'pages/Segments.tsx', 'pages/EmailGallery.tsx', 'pages/Deliverability.tsx', 'pages/DeliverabilityTools.tsx', 'pages/MarketingKit.tsx'],
  },
  // funnels and websites: list, page builder (structure, blocks, inspector), design, CMS collections, redirects, statistics,
  // accessibility check, template gallery, blog, A/B tests of pages
  sites: {
    complete: true,
    files: ['pages/Funnels.tsx', 'pages/site/Editor.tsx', 'pages/site/Inspector.tsx', 'pages/site/Tree.tsx', 'pages/site/Fields.tsx', 'pages/site/blocks.ts', 'pages/site/model.ts', 'pages/site/Design.tsx', 'pages/site/Cms.tsx', 'pages/site/Redirects.tsx', 'pages/site/A11y.tsx', 'pages/site/Analytics.tsx', 'pages/site/Templates.tsx', 'pages/Blog.tsx', 'pages/AbTests.tsx'],
  },
  // forms & surveys: list, builder (field types, options, jumps, conditions), design & flow, scoring, security, analytics,
  // submissions, template gallery, consent setting
  forms: { complete: true, files: ['pages/Forms.tsx', 'pages/FormFields.tsx', 'pages/FormDesign.tsx', 'pages/FormConsent.tsx'] },
  // a form field into a company, deal or custom-object field (docs/forms.md#field-mapping)
  formmap: { complete: true, files: ['pages/FormMapping.tsx'] },
  // tasks and project planning: my tasks, projects (list, board, calendar, Gantt, workload), task details, settings and
  // automations, the planner's workflow steps, time tracking, budgets and profitability
  pm: {
    complete: true,
    files: ['pages/Tasks.tsx', 'pages/TaskDetail.tsx', 'pages/pm-format.ts', 'pages/Pm.tsx', 'pages/PmKit.tsx', 'pages/PmBoard.tsx', 'pages/PmList.tsx', 'pages/PmCalendar.tsx', 'pages/PmGantt.tsx', 'pages/PmWorkload.tsx', 'pages/PmTask.tsx', 'pages/PmTaskParts.tsx', 'pages/PmSettings.tsx', 'pages/PmWorkflow.tsx', 'pages/PmTime.tsx', 'pages/PmBudget.tsx', 'pages/PmProfit.tsx'],
  },
  // reports: dashboards, the report builder, schedules, and the labels of the report sources and results
  reports: { complete: true, files: ['pages/Reports.tsx', 'pages/ReportBuilder.tsx', 'pages/ReportDashboard.tsx', 'pages/ReportKit.tsx'] },
  // wiki and team chat (and their shared CollabKit: emoji menu, embeds, record picker)
  collab: { complete: true, files: ['pages/Wiki.tsx', 'pages/WikiEditor.tsx', 'pages/WikiDialogs.tsx', 'pages/TeamChat.tsx', 'pages/ChatParts.tsx', 'pages/ChatDialogs.tsx', 'pages/CollabKit.tsx'] },
  // Office: file list, file view (versions, comments, links, AI box) and the editor bridge
  office: { complete: true, files: ['pages/Office.tsx', 'pages/OfficeParts.tsx', 'pages/OfficeFile.tsx', 'pages/OfficeEditor.tsx', 'pages/office-kit.ts'] },
  // courses: list, editor (content, lessons, videos, members, settings), discussion, reviews, cohorts, analytics, learning
  // paths, the members' area settings, the course workflow step and trigger filter, a contact's courses
  courses: { complete: true, files: ['pages/Courses.tsx', 'pages/CourseTabs.tsx', 'pages/CourseVideo.tsx', 'pages/CoursePaths.tsx'] },
  // social planner: calendar, list, composer, statistics, connecting channels
  social: { complete: true, files: ['pages/Social.tsx'] },
  // helpdesk: tickets (list, board, dashboard, workload, detail with timeline and replies), helpdesk settings, the ticket
  // workflow step and trigger filter, tickets from forms and calls (TicketFromConversation belongs to inbox)
  helpdesk: {
    complete: true,
    files: [
      'pages/Tickets.tsx#PRIORITY,KIND_TONE,CHANNELS,PriorityBadge,StatusBadge,useNow,dur,slaInfo,SlaChip,useTicketMeta,ContactPicker,NewTicket,FILTER_KEYS,loadLayout,BulkBar,TicketKanban,TicketList,fmtMin,TrendChart,Bars,HelpdeskDashboard,Workload,Tickets,EVENT_ICON,FACES,eventLine,Timeline,ReplyBox,MergeModal,TicketDetail,TicketFromCall',
      'pages/HelpdeskSettings.tsx',
    ],
  },
  // AI builders: Funnel & Website AI ("Mit KI erstellen", the builder's AI side panel, the draft banner, the AI writer for blog
  // and e-mail text blocks) and "KI-Agent mit KI erstellen"
  siteai: { complete: true, files: ['pages/site/AiCreate.tsx', 'pages/site/AiPanel.tsx', 'pages/site/AiWriter.tsx', 'pages/site/ai-kit.tsx', 'agent/AgentAiCreate.tsx'] },
  // Settings → Custom Values: global placeholders {{custom_values.key}}, folders, form targets, preview
  customvalues: { complete: true, files: ['pages/CustomValues.tsx'] },
  // tag colours and categories (settings card, the shared chip component)
  tags: { complete: true, files: ['pages/TagMeta.tsx', 'tag-chip.tsx', 'color-pick.tsx'] },
  // the shared list-view building block: smart-list tabs, column picker, filter rows, table with selection, bulk bar, pager
  lists: { complete: true, files: ['pages/ListKit.tsx'] },
  // mark as spam and block sender (conversation header)
  spam: { complete: true, files: ['pages/InboxSpam.tsx'] },
  // call scripts: the panel in the browser phone and power dialer, the editor under Anrufe → Leitfäden
  callscripts: { complete: true, files: ['pages/CallScripts.tsx'] },
  // better notes: the contact's notes tab and the fields of the workflow step "Notiz"
  notes: { complete: true, files: ['pages/NotesPlus.tsx'] },
  // built-in templates on the agency's Snapshots tab ("Software- & SaaS-Firma (HQ)" – docs/company-playbook.md)
  templates: { complete: true, files: ['pages/SnapshotTemplates.tsx'] },
  // reviews from other platforms on the Bewertungen page (Trustpilot, Facebook, ProvenExpert, Yelp, Tripadvisor, import)
  reviewsources: { complete: true, files: ['pages/ReviewSources.tsx'] },
  // social comments in the inbox (reply, hide, AI suggestion) and which platforms are read
  socialcomments: { complete: true, files: ['pages/SocialComments.tsx'] },
  aistudio: { complete: true, files: ['pages/AiStudio.tsx', 'pages/AiStudioPublish.tsx'] },
  // several Facebook pages / Instagram accounts under Einstellungen → Kanäle
  metapages: { complete: true, files: ['pages/MetaPages.tsx'] },
  // outbound AI calls under the KI-Telefonagent
  voiceout: { complete: true, files: ['pages/VoiceOutbound.tsx'] },
  // own numbers as caller ID under Einstellungen → Telefonie
  callerids: { complete: true, files: ['pages/CallerIds.tsx'] },
  // the project's stored files on the Projekt-Steckbrief (slot "project.files")
  projectfiles: { complete: true, files: ['pages/ProjectFiles.tsx'] },
  // Einfach-Modus: goal setup and banner, the "Mehr" panel of the adaptive sidebar, area descriptions and quick actions
  simple: { complete: true, files: ['areas/GoalSetup.tsx', 'areas/MorePanel.tsx', 'areas/info.ts', 'areas/QuickMenu.tsx', 'areas/QuickMenuPanel.tsx', 'areas/fields.tsx', 'areas/SettingsTabs.tsx', 'areas/SetupChecklist.tsx'] },
  // operations under Agentur → System (health, alerts, off-site backup, status page incidents) and abuse handling under Agentur → Cloud
  ops: { complete: true, files: ['pages/OpsPanel.tsx', 'pages/CloudAbuse.tsx'] },
  // online store (orders, products, collections, shipping), gift cards and the PayPal/Mollie settings (docs/store.md, docs/payment-providers.md)
  store: { complete: true, files: ['pages/Shop.tsx', 'pages/GiftCards.tsx', 'pages/PayProviders.tsx'] },
  // HighLevel parity panels: several signers of a contract (slot "contract.signers"), … (docs/sales.md, docs/booking.md, docs/forms.md, docs/store.md)
  parity: { complete: true, files: ['pages/ContractSigners.tsx', 'pages/ServiceMenus.tsx', 'pages/Loyalty.tsx', 'pages/ShopAbandoned.tsx'] },
  // Fokus-Modus: the entry at the top left, the round menu button, the prompt with voice, the answer and its tiles (docs/living-boards.md#fokus-modus)
  focus: { complete: true, files: ['focus/FocusEnter.tsx', 'focus/FocusPage.tsx', 'focus/FocusPrompt.tsx', 'focus/FocusTiles.tsx'] },
  // …mit Companion: the edge button and check-in card on every page, the settings, the agent's run and the briefing in focus mode, the wake word's messages
  companion: { complete: true, files: ['companion/CompanionLayer.tsx', 'companion/CompanionSettings.tsx', 'companion/AgentRun.tsx', 'companion/Briefing.tsx', 'companion/wake.ts', 'companion/Proactive.tsx', 'companion/Growth.tsx'] },
  // HighLevel-parity gaps (CRM, inbox, automation): tags in bulk, inbox filters & message search, bulk owner, field clean-up
  crmgaps: { complete: true, files: ['pages/TagBulk.tsx', 'pages/InboxFilters.tsx', 'pages/ContactBulkOwner.tsx', 'pages/FieldCleanup.tsx', 'pages/ContactDocuments.tsx', 'pages/WorkflowFolders.tsx', 'pages/DealSmartTags.tsx', 'pages/DealForecast.tsx'] },
  // Smart Lists 2.0 on the contacts page: quick switch, save/rename/share/delete, columns with custom fields, sortable heads
  smartlists: { complete: true, files: ['pages/SmartLists.tsx'] },
  // event tickets with ticket types under Kalender → Events & Tickets (docs/booking.md#ticket-types)
  tickets: { complete: true, files: ['pages/TicketEvents.tsx'] },
  // Kalender → Vermietung: items with a quantity booked by date range (docs/booking.md#rentals)
  rentals: { complete: true, files: ['pages/Rentals.tsx'] },
  // HighLevel parity (wave 10): SEO & access and own fonts of a website, client approval and evergreen categories in the social planner,
  // agency announcements, own roles, video testimonials and prompt tests (docs/sites.md, social-planner.md, saas.md, security.md, …)
  // files in the customer portal: the share toggle on a contact's documents and the upload rules (docs/sales.md)
  portalfiles: { complete: true, files: ['pages/PortalFiles.tsx'] },
  gaps: { complete: true, files: ['pages/SiteSeo.tsx', 'pages/SocialExtras.tsx', 'pages/AgencyBanners.tsx', 'pages/RoleTemplates.tsx', 'pages/VideoTestimonials.tsx', 'pages/PromptLab.tsx', 'pages/GoogleLeads.tsx', 'pages/SystemMails.tsx', 'pages/WordPressPlugin.tsx', 'pages/ReviewBulk.tsx', 'pages/CourseAi.tsx'] },
  // Einstellungen → Darstellung → Stil & Fenster: presets, window style, corners, typeface, sidebar/top bar, background
  look: { complete: true, files: ['theme/LookStyle.tsx', 'theme/look.ts', 'theme/look-presets.ts'] },
  // Ersteinstieg: the welcome wizard (goals → data → first success), the "Erste Schritte" card on the dashboard, the academy hint and the practice-company banner
  onboarding: { complete: true, files: ['onboarding/FirstRun.tsx', 'onboarding/FirstSteps.tsx', 'onboarding/first-run-model.ts', 'tour/welcome.tsx', 'tour/help.tsx#SandboxBanner'] },
  // the Akademie page with its badges, the handbook and the guides from docs/ (tour titles and summaries: tour/handbook.en.ts)
  academy: { complete: true, files: ['pages/Academy.tsx', 'tour/docs.tsx', 'tour/catalog.ts#badges'] },
  // the assistant's panel (Strg/⌘+J): chat, history, tool cards, confirmations, voice (its top-bar button is in `shell`)
  agent: { complete: true, files: ['agent/Panel.tsx#MODE_LABEL,StatusIcon,SOURCE_LABEL,STATUS_TEXT,ToolCardView,ARG_LABELS,argValue,friendlyError,ConfirmCard,AgentPanel,TypingDots'] },
  // the rest of the app (wave 3): every page that was German only – English and Spanish
  accounting: { complete: true, files: ['pages/AccountingMore.tsx', 'pages/Accounting.tsx', 'pages/InvoiceLegal.tsx#toCents,fromCents,loc,ymd,STATE_LABEL,TYPE_LABEL,useInvoiceSettings,LockBar,FinaliseModal,StornoModal,CreditNoteModal,PaymentModal,PaymentsBox,LegalFields,DocsBox,AuditBox,ACTIONS,numberLabel', 'pages/AccountingBankSync.tsx', 'pages/InvoiceSettings.tsx', 'pages/boCommon.tsx'] },
  admin: { complete: true, files: ['pages/LoginSettings.tsx', 'pages/TeamInboxSettings.tsx', 'theme/BrandingLook.tsx', 'theme/Appearance.tsx', 'pages/SystemHealth.tsx', 'theme/themes.ts', 'pages/OAuthConnect.tsx#LABEL,CAL_LABEL,useOAuthReturn,startOAuth,OAuthApps', 'pages/Trash.tsx', 'areas/settings-nav.ts', 'pages/OAuthConsent.tsx', 'pages/MobileApp.tsx#mb,ApkUpload', 'theme/Profiles.tsx', 'theme/depts.ts'] },
  ads: { complete: true, files: ['pages/AdsWizard.tsx', 'pages/AdsAudiences.tsx', 'pages/AdsConnect.tsx', 'pages/AdsManager.tsx', 'pages/Ads.tsx', 'pages/AdsRules.tsx', 'pages/AdsConversions.tsx', 'pages/AdsKit.tsx'] },
  agency: { complete: true, files: ['pages/Saas.tsx', 'pages/Agency.tsx', 'pages/Affiliates.tsx', 'pages/AgencyPlatform.tsx', 'pages/PartnerLinks.tsx', 'pages/SaasBilling.tsx', 'pages/SaasSubscription.tsx', 'pages/AgencyLists.tsx'] },
  // names and groups of the tools an AI agent can use, sent by the server (server/services/agent-tools.ts)
  agenttools: { complete: true, server: true, files: [] },
  agents: { complete: true, files: ['agent/AgentsPage.tsx', 'agent/AgentEditor.tsx', 'agent/Panel.tsx#isMac,store,applyEvent,argSummary,prettyResult,argLabel', 'agent/context.ts', 'agent/WorkflowStep.tsx', 'agent/voice.ts', 'agent/stream.ts'] },
  ai: { complete: true, files: ['pages/AiTools.tsx', 'pages/AiAssistant.tsx', 'pages/AiSubscriptions.tsx', 'pages/McpServers.tsx', 'pages/AiConnections.tsx', 'pages/CogneeAgency.tsx', 'pages/CogneeSettings.tsx', 'pages/KnowledgeBase.tsx', 'pages/AiProvider.tsx', 'pages/AiEffort.tsx', 'pages/CogneeKit.tsx'] },
  billing: { complete: true, files: ['pages/Dunning.tsx', 'pages/Sepa.tsx', 'pages/PaymentPlans.tsx', 'pages/SepaRuns.tsx', 'pages/Stripe.tsx#statusCache,stripeStatus,useStripe,EVENTS,SUB_EVENTS,CodeList,StripeSettings,useStripePayments,StripeInvoiceBox,useProductLinks,ProductBuyLink,ProductTriggerField', 'pages/BuyOffers.tsx'] },
  boards: { complete: true, files: ['boards/BoardView.tsx', 'boards/Templates.tsx', 'boards/BoardSettings.tsx', 'boards/TemplateSave.tsx', 'boards/Actions.tsx', 'boards/Settings.tsx', 'boards/History.tsx', 'boards/PromptBar.tsx', 'boards/BoardList.tsx', 'boards/PatchCard.tsx', 'boards/Picker.tsx', 'boards/views.tsx', 'boards/EmbedHosts.tsx', 'boards/Grid.tsx', 'boards/WidgetCard.tsx', 'boards/Shelf.tsx', 'boards/Nav.tsx', 'boards/store.ts'] },
  calc: { complete: true, files: ['pages/CalcInputs.tsx', 'pages/CalcResults.tsx', 'pages/Calc.tsx', 'pages/CalcCharts.tsx', 'pages/CalcKit.tsx'] },
  calls: { complete: true, files: ['pages/CallsNumbers.tsx', 'pages/Voice.tsx', 'pages/CallsRouting.tsx', 'pages/CallsFlows.tsx', 'pages/CallsIntel.tsx', 'pages/CallsDialer.tsx', 'pages/Calls.tsx', 'pages/Phone.tsx', 'pages/VoiceAi.tsx', 'pages/CallsScorecards.tsx', 'pages/PhoneTools.tsx', 'pages/CallsNotes.tsx', 'pages/CallsKit.tsx'] },
  canvas: { complete: true, files: ['canvas/panels.tsx', 'canvas/dialogs-share.tsx', 'canvas/dialogs-crm.tsx', 'canvas/Editor.tsx', 'canvas/dialogs-insert.tsx', 'canvas/CanvasPage.tsx', 'canvas/dialogs-help.tsx', 'canvas/ai.tsx', 'canvas/comments.tsx', 'canvas/media.ts'] },
  channels: { complete: true, files: ['pages/Mailboxes.tsx', 'pages/CommentDm.tsx', 'pages/ChannelSettings.tsx', 'pages/MetaChannels.tsx', 'pages/MetaInbox.tsx#META_CHANNELS,CHANNEL_LABELS,ChannelIcon,FILTERS,MessageMedia,useMetaComposer,left,WindowState,fill,TemplatePreview,TemplateSlots,MetaComposerPanel', 'pages/ChannelProviders.tsx', 'pages/ChannelInbox.tsx'] },
  cloud: { complete: true, files: ['pages/CloudConsole.tsx', 'pages/CloudSettings.tsx', 'pages/Cloud.tsx', 'pages/CloudTeam.tsx', 'pages/CloudData.tsx', 'pages/CloudWaitlist.tsx', 'pages/CloudKit.tsx'] },
  community: { complete: true, files: ['pages/Community.tsx', 'pages/CommunityJoin.tsx', 'pages/CommunityEngage.tsx', 'pages/CommunityImport.tsx', 'pages/CommunityGrowth.tsx', 'pages/CommunityMessages.tsx', 'pages/CommunityStats.tsx', 'pages/CommunityParts.tsx'] },
  consent: { complete: true, files: ['pages/ConsentLegal.tsx', 'pages/ConsentContact.tsx', 'pages/Consent.tsx', 'pages/ConsentCmp.tsx', 'pages/ConsentCheckout.tsx', 'pages/ConsentKit.tsx'] },
  feedback: { complete: true, files: ['pages/Feedback.tsx#meCache,listeners,refreshFeedback,useFeedbackMe,KIND,StatusPill,openReport,loadImage,fileToDataUrl,sizeOf,shrink,drawScaled,canCaptureScreen,captureScreen,ScreenshotPicker,DIAG_LABEL,diagPayload,DiagnosticsView,ReportModal,MenuRow,Prefs,MyReports,Thread,Shots,ReplyBox,DiagnosticsDetails,ReportDetail,FeedbackPage', 'pages/FeedbackAdmin.tsx', 'pages/Wishes.tsx', 'feedback/diagnostics.ts'] },
  growth: { complete: true, files: ['pages/LeadScoring.tsx#OPS,CONTACT_FIELDS,COMPANY_FIELDS,ATTR_FIELDS,newId,useMeta,RuleRow,ModelEditor,LeadScoring,ScoreBadge,ContactLeadScore,modelsCache,usePrimaryModel,useLeadScores,scoreQs,pickScore,LeadScoreTriggerFilter', 'pages/Attribution.tsx#srcLabel,KIND,GROUPS,MODELS,Attribution,Report,TrackingSettings,attrQs,pickAttr', 'pages/Project.tsx', 'pages/Docs.tsx', 'pages/HealthScore.tsx#BAND,useHealthScores,FACES'] },
  hr: { complete: true, files: ['pages/HrAdmin.tsx', 'pages/Hr.tsx'] },
  integrations: { complete: true, files: ['pages/Composio.tsx', 'pages/Nango.tsx', 'pages/TodoistSync.tsx', 'pages/BooksSync.tsx', 'pages/Connectors.tsx', 'pages/RestHooks.tsx', 'pages/InboundWebhook.tsx', 'pages/Integrations.tsx', 'pages/SupabaseMirror.tsx'] },
  inventory: { complete: true, files: ['pages/Inventory.tsx'] },
  media: { complete: true, files: ['pages/VideoStudio.tsx', 'pages/KiStudio.tsx', 'pages/VideoRecycle.tsx', 'pages/GenMediaKit.tsx', 'pages/AiGallery.tsx', 'pages/ai-gallery-filter.ts'] },
  misc: { complete: true, files: ['ios/shortcuts.ts', 'ios/InstallSheet.tsx', 'companion/spoken.ts', 'pages/CreatorKit.tsx', 'pwa.tsx', 'sortable/drag.ts', 'pages/Tickets.tsx#percent,dec', 'companion/store.ts', 'companion/realtime.ts', 'a2ui/A2uiView.tsx', 'ios/IosLayer.tsx', 'pages/collab-badge.tsx', 'onboarding/home.ts', 'pages/PermissionPicker.tsx', 'pages/site/image-prep.ts'] },
  objects: { complete: true, files: ['pages/Objects.tsx', 'pages/ObjectKit.tsx#TYPE_LABELS,LIFECYCLE,objIcon,usersCache,usersLoc,useUsers,eur,PropValue,toLocalInput,PropInput,ViewsBar,RecordTable,Pager,CsvImportModal,typesCache,useAssocTypes,refreshAssocTypes,AssociationsPanel,useLabels,AssocAdd,AssocEdit,Timeline,Notes,PropertyCard,COMPANY_FILTERS,companyQs,pickCompany,DealProperties', 'pages/Companies.tsx', 'pages/Properties.tsx'] },
  quizzes: { complete: true, files: ['pages/Quizzes.tsx', 'pages/Certificates.tsx', 'pages/QuizReviews.tsx', 'pages/Surveys.tsx'] },
  reviews: { complete: true, files: ['pages/GoogleBusiness.tsx', 'pages/GoogleReviews.tsx', 'pages/ReviewReplies.tsx', 'pages/Reviews.tsx'] },
  sales: { complete: true, files: ['pages/SalesSequences.tsx', 'pages/SalesQuotes.tsx', 'pages/Contracts.tsx', 'pages/QuoteApproval.tsx', 'pages/SalesQuotas.tsx', 'pages/SalesAccess.tsx', 'pages/SalesDupes.tsx', 'pages/SalesDeal.tsx', 'pages/SalesKit.tsx', 'pages/ContactSales.tsx', 'pages/Sales.tsx'] },
  teamcal: { complete: true, files: ['pages/TeamCalendarEditor.tsx', 'pages/BookingExtras.tsx', 'pages/TeamCalendarKit.tsx'] },
  umzug: { complete: true, files: ['pages/umzug-format.ts', 'pages/UmzugZustellung.tsx', 'pages/UmzugRun.tsx', 'pages/HubSpotImport.tsx', 'pages/UmzugAssistent.tsx', 'pages/UmzugConnect.tsx', 'pages/UmzugMapping.tsx', 'pages/UmzugPointer.tsx'] },
  undo: { complete: true, files: ['undo/Undo.tsx#SHOW_MS,isMac,MOD,typing,ConflictDialog,Changes,Row,HistoryPanel,UndoLayer', 'undo/shared.ts'] },
  webinars: { complete: true, files: ['pages/WebinarTabs.tsx', 'pages/WebinarRoomTab.tsx', 'pages/WebinarStats.tsx', 'pages/Webinars.tsx', 'pages/WebinarEditor.tsx', 'pages/webinar-format.ts'] },
  werkstatt: { complete: true, files: ['werkstatt/Admin.tsx', 'werkstatt/Plugins.tsx', 'werkstatt/Marktplatz.tsx', 'werkstatt/Build.tsx', 'werkstatt/Werkstatt.tsx', 'werkstatt/ChatCards.tsx', 'werkstatt/badges.tsx', 'werkstatt/scopes.tsx', 'werkstatt/PluginFrame.tsx', 'werkstatt/WorkflowStep.tsx', 'werkstatt/Nav.tsx'] },
  xr: { complete: true, files: ['xr/engine/textures.ts', 'xr/Workspace.tsx', 'xr/SpatialCard.tsx', 'xr/XrViewer.tsx', 'xr/install.ts', 'xr/workspace-layout.ts', 'xr/engine/board-scene.ts', 'xr/SpatialSuggest.tsx', 'xr/detect.ts', 'xr/engine/canvas-scene.ts', 'xr/XrButton.tsx', 'xr/MoveMenu.tsx', 'xr/engine/renderer.ts', 'xr/engine/runtime.ts', 'xr/engine/voice.ts'] },
  // the tour card, the „?“ help, the „Lernen“ links and the handover check (the tour texts themselves: tour/handbook.en.ts / handbook.es.ts)
  tours: { complete: true, files: ['tour/engine.tsx', 'tour/handover.tsx', 'tour/learn.tsx', 'tour/markdown.tsx', 'tour/help.tsx#HelpButton'] },
} as const satisfies Record<string, { complete: boolean; server?: boolean; files: readonly string[] }>;
export type Namespace = keyof typeof NAMESPACES;
