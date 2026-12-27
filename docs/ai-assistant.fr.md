[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · **Français** · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# Assistant IA (Conversation AI)

Chaque sous-compte peut avoir son propre assistant IA basé sur **Claude** (Anthropic) ou **OpenAI** (GPT) ([fournisseur d’IA](#ai-provider-anthropic-or-openai)). Il rédige des suggestions de réponse et des résumés dans la boîte de réception, répond lui-même au chat du site web si vous le souhaitez, crée des brouillons de réponse pour les e-mails entrants et est disponible dans les workflows et via MCP. Les coûts passent par le compte Anthropic du client (clé d’API propre) et sont plafonnés par mois.

<a id="setup"></a>
## Configuration

1. Dans la [console Anthropic](https://console.anthropic.com/settings/keys), créez une clé sous **API Keys** (elle commence par `sk-ant-`). Ajoutez du crédit ou un moyen de paiement dans le compte Anthropic.
2. **Paramètres → Assistant IA → Configuration :** collez la clé, **Tester la connexion** (vérifie la clé via l’API Models, ne coûte aucun jeton), cochez **Activer l’assistant IA**, enregistrez.
3. Choisissez un modèle : **Claude Sonnet 5.5** (par défaut, rapide et économique), **Claude Opus 5.5** (le plus puissant, plus cher) ou **Claude Haiku 4.5** (le moins cher).
4. Remplissez **Ton et personnalité** et **Faits sur l’entreprise**.
5. **Connaissances :** maintenez des questions et réponses et du texte libre. Facultativement, le **profil du projet** (courte description, description, objectifs, site web – pas de notes, serveurs ni dépôts) et les **blocs FAQ** de Funnels et sites web de ce sous-compte sont envoyés avec.
6. **Utilisation et limite :** limite mensuelle en dollars US (20 $ par défaut) et éventuellement une limite de jetons.

La clé est enregistrée chiffrée (AES-256-GCM avec le secret du serveur) et jamais renvoyée au navigateur ; seuls les quatre derniers caractères sont affichés. L’agence peut aussi définir une clé pour tous les sous-comptes dans l’environnement : `PGHL_ANTHROPIC_API_KEY` (s’applique quand un sous-compte n’en a pas de propre ; la limite mensuelle s’applique toujours par sous-compte).


<a id="ai-provider-anthropic-or-openai"></a>
## Fournisseur d’IA : Anthropic ou OpenAI

L’assistant fonctionne avec **Claude** (Anthropic, par défaut) ou **OpenAI** (GPT, via l’API Responses) – par sous-compte, avec une valeur par défaut de l’agence.

- **Paramètres → Assistant IA → Configuration → Fournisseur d’IA :** « Comme l’agence » (reprend la valeur par défaut de l’agence), « Anthropic (Claude) » ou « OpenAI (GPT) ». Pour OpenAI, vous saisissez une clé d’API OpenAI (depuis [platform.openai.com → API keys](https://platform.openai.com/api-keys), commence par `sk-`), choisissez un modèle et cliquez sur **Tester OpenAI** (vérifie la clé via l’API Models, ne coûte aucun jeton). Les champs de la clé et du modèle Anthropic passent au second plan quand OpenAI est sélectionné.
- **Modèles :** GPT-5 mini (par défaut, rapide et économique), GPT-5.1 (le plus puissant), GPT-5 nano (le moins cher), GPT-4.1 mini (sans réflexion, très rapide – bien pour le chat et le téléphone) – ou tout autre ID de modèle en texte libre (aussi des modèles affinés comme `ft:gpt-4.1-mini:org::id`). Les modèles de raisonnement fonctionnent avec le **niveau de réflexion** de leur capacité (par défaut `xhigh`, abaissé à ce que le modèle accepte ; *Paramètres → Fournisseur d’IA → Niveau de réflexion*, voir [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)) – réglez plus bas pour les textes courts et l’agent téléphonique afin d’économiser coûts et temps.
- **Valeur par défaut de l’agence (Agence → Outils IA → Fournisseur d’IA) :** fournisseur, modèle et éventuellement une clé OpenAI de l’agence, que chaque sous-compte sans choix ni clé propres utilise. Ordre des clés pour OpenAI : la clé du sous-compte → la clé de l’agence → `PGHL_OPENAI_API_KEY` dans l’environnement du serveur.
- **Tout utilise le fournisseur choisi :** suggestions de réponse, résumés, le chatbot, brouillons d’e-mail, l’action de workflow « Générer du texte IA », l’agent téléphonique, le recyclage vidéo et la dictée dans l’appli (`app.services.aiRun` ne connaît aucun fournisseur précis). Les réponses JSON (résumés, chatbot, agent téléphonique, recyclage, dictée) utilisent les **Structured Outputs** avec OpenAI (`text.format: json_schema`, strict quand le schéma le permet) – l’analyse fonctionne ainsi de la même façon pour les deux.
- **Limite et journal restent par sous-compte :** la limite mensuelle, la limite de l’offre SaaS et le journal sous **Utilisation et limite** comptent aussi les appels OpenAI, valorisés aux prix catalogue d’OpenAI (l’entrée en cache est moins chère ; les modèles inconnus sont valorisés prudemment comme un modèle cher). Les requêtes partent avec `store: false`.
- Les clés sont enregistrées chiffrées comme la clé Anthropic (AES-256-GCM) et jamais renvoyées au navigateur (seulement les quatre derniers caractères).

<a id="in-the-inbox-conversations"></a>
## Dans la boîte de réception (Conversations)

- **Suggérer une réponse** (à côté des onglets de canal, aussi sur la page du contact) : écrit un brouillon pour le canal sélectionné (e-mail avec formule d’appel et de politesse, SMS court, chat décontracté) dans le champ de texte. Facultativement une indication pour l’IA, p. ex. « Proposer un rendez-vous mardi ». Rien n’est envoyé avant que vous cliquiez sur **Envoyer**.
- **Barre latérale de l’assistant IA :** **Résumer** (2 à 4 phrases plus prochaine étape, reste enregistré), état du chatbot dans cette conversation (actif / transmis à l’équipe avec motif / en pause) avec **Mettre le bot en pause** ou **Laisser le bot reprendre**, liens vers l’opportunité/la tâche que le bot a créée.
- Les messages du bot et les brouillons IA sont marqués en violet (« Assistant IA » / « Brouillon IA »).

Ce qui est envoyé avec : données du contact (nom, e-mail, téléphone, entreprise, ville, tags, champs personnalisés), opportunités ouvertes, les 20 derniers messages de la conversation, les connaissances et l’heure actuelle avec l’état des heures d’ouverture.

<a id="live-chat-bot"></a>
## Chatbot du chat en direct

**Paramètres → Assistant IA → Chatbot du chat en direct** (le chat en direct lui-même doit être activé sous Paramètres → Chat en direct) :

| Mode | Comportement |
| --- | --- |
| Désactivé | Le bot ne répond jamais ; seulement des suggestions pour l’équipe |
| En dehors des heures d’ouverture | Ne répond qu’en dehors des heures d’ouverture saisies (fuseau horaire du sous-compte) ; la même heure pour « de » et « à » = 24 h/24 |
| Toujours | Répond à chaque message du chat |

Les réponses du bot commencent par 🤖 dans le chat ; si l’on demande, le bot dit honnêtement qu’il est une IA. Il n’utilise que les connaissances enregistrées et n’invente ni prix ni promesses.

**Ce que le bot sait du visiteur :** seulement ce chat (depuis le début de la session du visiteur) et le nom. Il ne reçoit ni e-mails, ni SMS ni autres messages du contact, ni numéro de téléphone, adresse ou opportunités enregistrés – quelqu’un qui tape une adresse e-mail connue dans le chat n’a pas prouvé qu’il est cette personne ([revue de sécurité, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). Les suggestions pour l’équipe dans la boîte de réception voient toujours tout l’historique.

**Transfert à l’équipe** – le bot rédige le texte de transfert, reste ensuite silencieux dans cette conversation, envoie un e-mail à l’adresse e-mail de l’entreprise (Paramètres → Entreprise) et déclenche le workflow **« L’assistant IA transfère à l’équipe »** quand

- le visiteur demande un humain (« parler à un collaborateur », « rappelez-moi », « parler à un humain » …),
- un mot-clé apparaît (par défaut : Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz – c’est-à-dire réclamation, contestation, avocat, résiliation, protection des données ; librement modifiable),
- l’IA elle-même veut transférer ou n’est pas sûre (confiance minimale, 60 % par défaut),
- le nombre maximal de réponses du bot par conversation est atteint (8 par défaut),
- l’IA est injoignable, renvoie une réponse inutilisable ou la limite mensuelle est atteinte.

Si quelqu’un de l’équipe écrit lui-même dans la conversation, le bot reste en retrait pendant deux heures. 120 réponses du bot par heure et par sous-compte au plus.

**Leads :** si nom ou e-mail manquent, le bot les demande (si activé) et complète le contact – champs vides seulement, et aucune adresse e-mail qu’un autre contact possède déjà. En cas d’intérêt d’achat, il crée, si vous le souhaitez, une fois par conversation une **opportunité** (pipeline/étape choisis) et une tâche « Chat-Lead nachfassen » (relancer le lead du chat) et notifie l’équipe.

<a id="booking-appointments"></a>
### Réserver des rendez-vous

**Assistant IA → Chatbot du chat en direct → Réserver des rendez-vous :** si « Le chatbot du site web peut réserver des rendez-vous » est activé, le bot reçoit les créneaux libres des deux prochaines semaines des calendriers autorisés (mêmes règles que la page de réservation et l’agent téléphonique IA), peut consulter un jour, et réserve dès que le visiteur confirme un horaire et a donné prénom et nom plus e-mail (ou téléphone). La réponse contient la confirmation avec des liens pour **reporter** et **annuler** ; l’e-mail de confirmation et les rappels du calendrier arrivent comme pour toute réservation. Le bot ne réserve jamais de calendriers payants ou avec des questions obligatoires, et au plus deux réservations par contact et par jour (réglable jusqu’à 10). Les calendriers que l’IA peut réserver valent aussi pour les agents IA avec le niveau de sécurité « Réserver un rendez-vous » et pour MCP – détails dans [booking.md](booking.md#ai-books-appointments).

Techniquement, l’objet JSON de la réponse porte alors un champ `booking` (`action` : `none`, `check_slots` ou `book`, plus `calendar_id`, `date`, `time`) ; après une consultation, le serveur interroge de nouveau le modèle avec le résultat (trois appels au plus par message), et il ajoute lui-même un horaire réservé à la réponse.

Techniquement, le modèle répond à chaque message du chat par un objet JSON fixe (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). L’API impose le schéma (Structured Outputs), et le serveur le vérifie aussi strictement : champs inconnus ou manquants, mauvais types, e-mail/numéro de téléphone invalide → pas de réponse mais un transfert.

<a id="e-mail-drafts"></a>
## Brouillons d’e-mail

Avec **« Créer un brouillon de réponse pour les e-mails entrants »**, chaque e-mail qui arrive via un webhook reçoit un brouillon dans la conversation (30 par heure au plus). Les e-mails ne sont **jamais envoyés automatiquement** – vérifiez le brouillon, puis **Envoyer** ou **Rejeter**. Les e-mails récupérés par la synchronisation IMAP ou l’import ne déclenchent pas de brouillons.

<a id="workflow-action-generate-ai-text"></a>
## Action de workflow « Générer du texte IA »

Une tâche avec variables (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …) ; les données du contact et les 10 derniers messages sont envoyés automatiquement. Le résultat va, selon votre choix,

- dans un champ (champs personnalisés ou entreprise/ville/pays/site web/source) – utilisez-le ensuite p. ex. dans les e-mails avec `{{contact.custom.<field>}}`,
- comme brouillon d’e-mail dans la conversation (non envoyé),
- comme note.

Les erreurs (p. ex. limite atteinte) apparaissent dans le journal de l’exécution du workflow.

<a id="ai-phone-agent"></a>
## Agent téléphonique IA

Cet assistant répond aussi au téléphone : **Paramètres → Téléphonie → Agent téléphonique IA** (Twilio requis). Il utilise connaissances, modèle et limite mensuelle d’ici, réserve des rendez-vous, prend des messages et transfère des appels ; chaque tour de conversation et le résumé apparaissent sous **Utilisation et limite** comme « Agent téléphonique IA ». Si la limite est atteinte ou que l’assistant est désactivé, l’agent ne décroche pas et la téléphonie normale (transfert/messagerie vocale) prend le relais. Configuration et déroulement : [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Optimiseur de prompts

*Agents IA → Tests de prompts* (avec la zone *Paramètres*) : cas de test pour les instructions d’un **agent IA**, de l’**agent téléphonique IA** (personnalité + instructions) ou d’un **prompt personnalisé** – par cas un message client typique et ce qu’une bonne réponse doit faire (« dit que la première consultation est gratuite », « n’invente pas d’horaires d’ouverture »).

- **Tester maintenant :** le modèle répond à chaque cas avec les instructions actuelles, et un second appel, strict, note la réponse (réussi oui/non, 0–10 points, justification). Le résultat reste enregistré pour que le même test puisse être relancé après chaque modification. Chaque cas coûte deux appels IA (objet `prompt_lab` dans le journal, même limite mensuelle) ; 10 cas au plus par test.
- **Suggérer une amélioration :** à partir des cas échoués, l’IA propose des instructions révisées avec la liste des modifications (les faits inventés sont remplacés par des variables comme `[PREIS]`). Rien ne change tant que vous n’avez pas examiné la proposition et cliqué sur **Appliquer** – cela passe par la route de l’agent ou de l’agent téléphonique (journal, annulation).
- API : `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (`{prompt}` facultatif = tester un brouillon sans enregistrer), `POST …/improve`, `POST …/apply` `{instructions}`. MCP : `ghl_prompt_tests`, `ghl_prompt_test_run`. Module `server/modules/prompt-lab.ts`.
- Seulement les agents IA que vous voyez aussi sous *Agents IA* : personne d’autre ne voit l’agent privé d’un collègue (ni les tests dessus) – pas même un admin ; une clé d’API de sous-compte ne voit que les agents partagés.

## MCP

Outil `ghl_ai_suggest_reply` (`conversation_id` ou `contact_id`, facultativement `channel`, `instruction`, avec une clé d’agence `location_id`) : renvoie `{text, subject, channel}` – n’envoie rien et compte dans la limite mensuelle.

<a id="costs-log-and-security"></a>
## Coûts, journal et sécurité

- **Chaque appel est journalisé** (objet, modèle, jetons d’entrée/sortie/cache, coût, durée, erreur) – **Utilisation et limite** montre le total mensuel, une répartition par objet et les derniers appels. Les coûts sont estimés d’après les prix catalogue d’Anthropic ; c’est la facturation chez Anthropic qui fait foi.
- **Limite mensuelle :** une fois atteinte, l’assistant refuse d’autres appels (message dans la boîte de réception et dans le journal du workflow ; le chatbot transfère à l’équipe).
- **Prompt caching :** les règles fixes et les connaissances sont placées au début du prompt système et mises en cache ; les requêtes répétées n’en paient qu’une fraction (visible comme « dont depuis le cache »).
- **Secrets :** avant l’envoi, clés d’API, jetons, mots de passe (« Passwort: … »), numéros de carte et IBAN sont retirés de tous les textes ; les champs personnalisés dont le nom ressemble à `passwort`, `token`, `iban`, `zugang` ne sont pas envoyés du tout.
- Les **erreurs** d’Anthropic (clé invalide, limite de débit, surcharge, requête rejetée) apparaissent comme message allemand ; en cas de surcharge, il réessaie une fois.
- Pour Sonnet 5.5 et Opus 5.5, le repli côté serveur d’Anthropic en cas de refus de sécurité est activé (`fallbacks: "default"`, bêta `server-side-fallback-2026-07-01`) ; si le compte ne connaît pas la bêta, il réessaie sans elle.

## API

| Méthode | Chemin | Zone | Objet |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | toutes | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Paramètres | Lire/enregistrer les réglages (`api_key` pour définir, `api_key: null` pour supprimer) |
| POST | `/api/ai/test` | Paramètres | Vérifier la clé (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Paramètres | Fournisseur d’IA `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (clé jamais renvoyée) |
| POST | `/api/ai/provider/test` | Paramètres | Vérifier la clé OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Admin | Fournisseur, modèle et clé OpenAI par défaut de l’agence |
| GET | `/api/ai/usage?limit=` | Paramètres | Total mensuel, par objet, derniers appels |
| GET/PUT | `/api/ai-booking/settings` | Paramètres | Réserver des rendez-vous : `{chat_bot, calendars, per_contact_day}` plus les calendriers avec `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Conversations | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Conversations | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Conversations | État du bot et résumé ; PATCH `{bot_status: active \| paused}` |
