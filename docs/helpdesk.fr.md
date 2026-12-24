[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · **Français** · [Português](helpdesk.pt.md) · [Italiano](helpdesk.it.md) · [Türkçe](helpdesk.tr.md) · [Bahasa Indonesia](helpdesk.id.md) · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Service : tickets, SLA, base de connaissances, sondages et score de santé

Le service d’assistance de HyperLevel – comparable à HubSpot Service Hub. Le menu **Service** contient *Tickets*, *Base de connaissances* et *Sondages* ; les réglages se trouvent sous **Paramètres → Service**. Droits : zone **Service** (les connexions clients ont besoin de la case « Service ») ; les réglages du service relèvent de la zone *Paramètres*, les scores de santé de *Contacts*. En mode SaaS, l’offre doit inclure la zone « Service » (les offres existantes ne la reçoivent pas automatiquement – cochez-la sous Agence → SaaS → Offre).

Aucun identifiant nécessaire : les réponses partent par la méthode d’envoi configurée (Paramètres → E-mail et SMS, canaux pour WhatsApp) ; e-mail → ticket fonctionne via un transfert vers une URL de webhook.

## Tickets

Un ticket a un objet, une description, un **statut** (une étape d’un pipeline de tickets), une **priorité** (basse, normale, haute, urgente), une catégorie, des tags, un **responsable** (connexion) et une **équipe/file**, un contact (et un champ vide `company_id` pour un futur objet entreprise), une **source** (e-mail, chat, WhatsApp, SMS, formulaire, portail, téléphone, manuel, API, workflow), une date d’échéance, des notes internes et un **historique** avec messages du client, réponses, notes, changements de statut, de priorité et d’affectation, alertes SLA et évaluations.

**Pipelines :** par défaut, *Nouveau → En cours → En attente du client → Résolu → Clos*. Sous *Paramètres → Service → Pipelines*, vous pouvez créer autant de pipelines que vous voulez avec leurs propres étapes ; chaque étape a une signification (*Nouveau*, *Ouvert*, *En attente*, *Résolu*, *Clos*) et éventuellement « Suspendre le SLA ».

**Vues :** liste ou kanban (glisser-déposer entre les étapes), filtres par statut, priorité, responsable (« Affecté à moi », « Non affecté »), équipe, catégorie, source, SLA (« expire bientôt », « dépassé ») et recherche (objet, texte, contact, `#numéro`). Les filtres peuvent être enregistrés comme **vue** – pour vous seul ou pour l’équipe. **Actions groupées :** statut, priorité, affectation, équipe, tag, fusion, suppression.

**Fusion :** les doublons (p. ex. quelqu’un a écrit deux fois) en un seul ticket : historique, tags et contact passent au ticket cible, les autres sont clos et renvoient à la cible.

<a id="where-tickets-come-from"></a>
### D’où viennent les tickets

| Voie | Fonctionnement |
| --- | --- |
| Conversations | Bouton **Créer un ticket** dans la conversation – relie la conversation et reprend le dernier message du client. Si un ticket existe déjà, le bouton y mène. |
| Boîte de support | *Paramètres → Service → E-mail → ticket* : saisissez l’URL affichée (`/hooks/<sous-compte>/support-email?key=…`) comme cible d’un transfert d’e-mails (Cloudflare Email Workers, ImprovMX, Mailgun Routes …; JSON ou formulaire avec `from`, `to`, `subject`, `text`/`html`). Chaque e-mail devient un ticket ou atterrit dans le ticket ouvert de l’expéditeur ; si le service renvoie le même e-mail (même `Message-Id`), il n’est accepté qu’une fois. |
| E-mails entrants normaux | même page : « Ticket si une règle correspond » (vers l’adresse de support, l’objet contient, domaine de l’expéditeur) ou « chaque e-mail ». Facultativement aussi les e-mails de la synchronisation de boîte (IMAP) – à partir du moment où vous l’activez, pas d’anciens e-mails. |
| Formulaires | Formulaire → Paramètres → **Créer un ticket pour chaque envoi** (priorité, catégorie, équipe). Un champ « Objet »/« Demande » devient l’objet, toutes les réponses la description. |
| Portail client | « Mes demandes » dans le portail des membres (voir plus bas). |
| Appels | Bouton ticket dans la liste des appels – avec transcription de la messagerie vocale, appel lié. |
| API / MCP / workflow | `POST /api/tickets`, `ghl_create_ticket`, action de workflow **Créer un ticket**. |

**Les réponses dans le ticket** partent par l’envoi normal (e-mail, SMS, chat en direct, WhatsApp) vers le contact, apparaissent aussi dans Conversations et portent `[Ticket #123]` dans l’objet pour les e-mails. Si le client répond (avec ce numéro, ou sur n’importe quel canal tant qu’un ticket est ouvert), le message atterrit dans le ticket ; *En attente du client* et *Résolu* repassent alors à *En cours*. Facultativement, HyperLevel envoie un **accusé de réception** (Paramètres → Service → Réponses).

**Réponses types** avec variables : `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (valeur de repli : `{{contact.first_name|du}}`). Pendant que vous écrivez, HyperLevel suggère des **articles d’aide** adaptés (un clic insère titre et lien).

<a id="assignment"></a>
### Affectation

*Paramètres → Service → Équipes et affectation* : **Manuelle**, **Tourniquet dans l’équipe par défaut** ou **par catégorie** (règle catégorie → équipe ou personne, sinon tourniquet). Les équipes ont des membres et distribuent les tickets à tour de rôle ; dans un ticket, « ↻ Suivant dans l’équipe » choisit à la main. **Charge** (onglet dans Tickets) : tickets ouverts, en attente, urgents et en retard par personne, ceux résolus ces 7 derniers jours, ceux non affectés.

<a id="slas"></a>
## SLA

Un objectif par priorité pour la **première réponse** et la **résolution** (heures, 8 h = un jour ouvré). « Heures ouvrables » ne compte que les heures d’ouverture du sous-compte (dans son fuseau horaire, sans jours fériés/jours de fermeture), « 24 h/24 » chaque minute. Par défaut : urgente 1 h/1 jour, haute 4 h/3 jours, normale 1 jour/5 jours, basse 2/10 jours. Dans une étape avec « Suspendre le SLA » (*En attente du client*), le délai de résolution s’arrête puis reprend avec le temps restant. Si la priorité change, les nouveaux objectifs s’appliquent ; si un ticket résolu est rouvert, le délai de résolution repart de zéro.

Les minuteurs apparaissent dans la liste, le kanban et le ticket (« Réponse dans 3 h », jaune « expire bientôt » à partir de 75 % du temps – réglable, rouge « en retard »). L’horloge d’arrière-plan écrit l’alerte et le dépassement dans l’historique, les signale par push et déclenche les workflows **SLA sur le point d’expirer** et **SLA dépassé**. Escalade intégrée (désactivable) : notifier le responsable par e-mail + push, relever la priorité d’un niveau, transférer à une équipe. Davantage via un workflow (modèle « SLA dépassé : priorité haute + notifier l’équipe ») : action **Mettre à jour / escalader le ticket** (statut, priorité « un niveau au-dessus », équipe, responsable y compris tourniquet, note, notification) et **Notifier l’équipe**.

**Déclencheurs de workflow :** ticket créé, statut du ticket modifié, ticket affecté, SLA sur le point d’expirer, SLA dépassé, score de santé en baisse – avec filtres (priorité, catégorie, pipeline, étape, responsable, première réponse/résolution, couleur). Pour que chaque ticket démarre le workflow, cochez « Le contact peut entrer plusieurs fois » dans le workflow. Dans le workflow, les données du ticket sont disponibles comme `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}` etc.

<a id="dashboard"></a>
## Tableau de bord

*Tickets → Aperçu* : tickets ouverts par statut, priorité et responsable, ceux non affectés, SLA dépassé / expire bientôt, **taux de SLA** (première réponse et résolution, respectés vs manqués), temps moyen de première réponse et de résolution, tendance (tickets ouverts par jour, nouveaux vs résolus), CSAT et NPS – sur 7, 30 ou 90 jours.

<a id="knowledge-base--help-center"></a>
## Base de connaissances et centre d’aide

Catégories et articles en Markdown (titres, listes, liens, images, avis, code, liens vidéo) avec aperçu, brouillon/publié, tags comme termes de recherche, titre/description SEO, `noindex`. Les brouillons peuvent être consultés via un lien d’aperçu secret.

Vous activez le **centre d’aide** sous *Paramètres → Service → Portail et centre d’aide* (adresse, titre, message d’accueil, couleur, SEO, mention « Rien trouvé ? »). Il se trouve à `https://<votre-domaine>/help/<adresse>`, sur chaque domaine de site web connecté du sous-compte sous `/help` (aussi dans son `sitemap.xml`) et éventuellement sur un domaine propre (p. ex. `help.entreprise.fr`, enregistrement CNAME/A vers le serveur). Les visiteurs cherchent (titre, tags, texte), parcourent par catégorie, évaluent les articles avec « Cela vous a-t-il aidé ? » (une fois par visiteur et par jour) et accèdent au portail client via « Envoyer une demande ». Chaque page a un titre, une description, un canonical, des balises Open Graph et du JSON-LD ; `/help/<adresse>/sitemap.xml` liste tous les articles. Vues et évaluations apparaissent dans la liste des articles.

Les articles publiés alimentent automatiquement les connaissances de l’**assistant IA** (suggestions de réponses, chatbot) ; MCP cherche avec `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portail client « Mes demandes »

Dans le portail des membres (`/portal/<sous-compte>/tickets`, lien en haut et une carte sur la page d’accueil) : les clients voient leurs tickets avec statut (« En attente de votre part »), lisent les réponses de l’équipe, répondent et envoient de nouvelles demandes (objet, sujet, message). Ils ne voient jamais les notes internes, affectations ni détails du SLA. Les contacts avec un ticket (ou un cours/la communauté) peuvent se connecter ; avec « Tout contact ayant une adresse e-mail peut se connecter », tout contact connu. Les formulaires du portail sont protégés contre les pages étrangères (origine + jeton).

<a id="satisfaction-csat--nps"></a>
## Satisfaction (CSAT) et NPS

**CSAT :** quand un ticket est résolu ou clos, le contact (éventuellement avec délai) reçoit un lien signé – par e-mail avec cinq boutons smiley, sinon par SMS. La page demande 1–5 et un commentaire ; seul l’envoi compte (les scanners de messagerie qui ouvrent les liens ne votent pas). Le résultat est affiché sur le ticket, sur le contact, dans le tableau de bord et sous *Sondages → Satisfaction* (moyenne, part de satisfaits, taux de réponse, répartition, commentaires). Événement `csat.received`. Le sondage n’est envoyé qu’une fois par ticket : c’est noté sur le ticket avant l’envoi – si le ticket est rouvert et résolu à nouveau, aucun second n’est envoyé (pas même tant que le premier est encore en route). *Envoyer le sondage* sur le ticket l’envoie volontairement une fois de plus ; un double clic dessus est rejeté tant qu’il est en route. Un sondage de satisfaction compte juridiquement comme de la publicité : les contacts avec « Ne pas déranger », un retrait de consentement ou sans consentement au titre de la [barrière d’envoi](consent.md#the-send-gate) n’en reçoivent pas (pas même à la main), et l’e-mail porte le lien de désabonnement.

**NPS :** *Sondages → Recommandation* → sondage avec une question, canal (e-mail/SMS), audience (tags ou liste intelligente) et texte avec `{{nps_link}}`. « Envoyer » écrit à tous les contacts correspondants (sans « Ne pas déranger ») en arrière-plan, « Écrire aux nouveaux contacts » plus tard seulement aux nouveaux. Chaque destinataire est réservé avant l’envoi, de sorte que deux exécutions simultanées ne les contactent pas deux fois ; un message en cours d’envoi pendant un redémarrage n’est pas renvoyé mais compté comme échoué (« Envoi interrompu ») après 30 minutes. Chaque lien est personnel et signé ; les réponses (0–10 + raison) peuvent être modifiées. NPS = % de promoteurs (9–10) − % de détracteurs (0–6). Événement `nps.received`.

<a id="customer-health-score"></a>
## Score de santé client

0–100 par contact avec un feu tricolore (vert à partir de 70, jaune à partir de 40 – réglable) à partir de signaux pondérés : tickets ouverts, tickets en retard (SLA), dernière évaluation CSAT, dernier NPS, jours depuis la dernière activité, factures en retard, statut des affaires (gagnée/ouverte/perdue sur la dernière année) et engagement par e-mail (ouvertures/clics sur les 90 derniers jours). Chaque signal donne 0–100 points ; les signaux sans données ne comptent pas. Pondérations, seuils et « en baisse depuis » se trouvent sous *Paramètres → Service → Score de santé*.

Le score est recalculé dès que quelque chose de pertinent se produit (ticket, évaluation, paiement, affaire, message, ouverture d’e-mail) et sinon toutes les 12 heures en arrière-plan. Il apparaît comme **colonne et filtre** dans *Contacts* (peut aussi être enregistré dans des listes intelligentes) et dans la carte **Service** sur la page du contact (avec détail, tickets et sondages). Si la couleur se dégrade ou que la valeur baisse d’au moins 15 points, le déclencheur **Score de santé en baisse** démarre (`health_score.dropped` avec `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Rapports et import

**Rapports** (menu *Rapports*) : sources *Tickets* (statut/étape, type de statut, priorité, catégorie, source, responsable, équipe, pipeline, tags, créé/première réponse/résolu/clos le, temps de première réponse et de résolution en minutes, SLA dépassé – global, première réponse, résolution –, CSAT ; indicateurs taux de SLA, taux de résolution, temps moyen de première réponse, temps moyen de résolution), *Satisfaction (CSAT)* (note, satisfait oui/non, commentaire, responsable ; note moyenne, part de satisfaits), *Recommandation (NPS)* (note, promoteur/passif/détracteur, sondage ; NPS) et *Score de santé client* (score, feu tricolore, évolution) – chacune avec des champs du contact. Droits : zone *Service* (score de santé : *Contacts*).

**Import HubSpot** (*Paramètres → Import*, partie « Tickets ») : les tickets HubSpot deviennent des tickets HyperLevel – pipeline par nom (sinon le premier), étape par nom ou signification (« New » → Nouveau, « Waiting on contact » → En attente du client, « Waiting on us » → En cours, « Closed » → Clos), priorité LOW/MEDIUM/HIGH/URGENT → basse/normale/haute/urgente, responsable et contact comme dans le reste de l’import, date de création d’origine. Un second passage met à jour au lieu de dupliquer (ID HubSpot sur le ticket). Les tickets importés ne reçoivent pas d’échéances SLA et ne déclenchent aucun workflow.

<a id="api-mcp--events"></a>
## API, MCP et événements

Points d’accès : [docs/api.md](api.md#service-helpdesk). Outils MCP : `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Événements (webhooks et workflows, tous avec `ticketId` et `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, `contactId` si un contact est joint) : `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Plus `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Pour les développeurs

Modules : `server/modules/tickets.ts` (tables, tickets, pipelines, équipes, vues, réponses types, réglages, e-mail → ticket, formulaires, actions de workflow, MCP), `helpdesk-sla.ts` (horloge SLA, escalade, tableau de bord, charge), `knowledge-base.ts` (articles, centre d’aide, recherche, connaissances IA), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (via `app.services.portalKit`). Logique partagée : `server/services/tickets.ts` (créer/modifier/répondre/fusionner, routage entrant), briques pures dans `services/helpdesk.ts`, `services/helpdesk-sla.ts` (calcul des heures ouvrables) et `services/health-score.ts`. D’autres modules peuvent créer des tickets via `app.services.helpdesk.createTicket/updateTicket`, les imports passent par `app.services.ticketsImport` (idempotent par `external_source` + `external_id`) ; `helpdesk-reports.ts` enregistre les sources de rapports ; de nouvelles connaissances pour l’assistant IA arrivent via `app.services.aiKnowledge`.
