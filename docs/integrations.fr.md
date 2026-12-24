[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · **Français** · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Intégrations : Zapier, Make, n8n, REST hooks, webhooks entrants, migration HubSpot, Lexware Office/sevDesk

Tout ce que les utilisateurs de HubSpot connaissent d’« Apps et intégrations » – auto-hébergé, sans place de marché. Vue d’ensemble avec état en direct :

- **Agence → Intégrations → Catalogue** : toutes les intégrations intégrées (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, profil Google, Todoist, Postiz, OpenShorts (studio vidéo), Norman, Supabase, Anthropic, comptes publicitaires, SMTP/IMAP, MCP) plus Zapier, Make, n8n, REST hooks, webhooks entrants et les migrations Umzug depuis HubSpot/GHL – avec recherche, catégories, état (configuré / incomplet / ouvert / prêt à l’emploi) et instructions. Les intégrations par sous-compte affichent « x sous-comptes sur y configurés ». Les anciennes cartes de paramètres se trouvent sous **Configuration**. Les modules ajoutent leurs propres entrées, y compris une sonde d’état, via `app.services.catalogExtra` (p. ex. le studio vidéo).
- **Sous-compte → Apps** : le même catalogue pour le sous-compte actuel. Les connexions clients ne voient les réglages d’agence que comme « Configuré par l’agence ». Sous les intégrations intégrées apparaissent les applis correspondantes de **Composio** (250+ applis avec connexion gérée) ; plus les onglets *Applis Composio*, *Événements d’applis*, *IA et MCP* et *Connexions directes* (Slack/Discord, Notion, Google Sheets) – voir [docs/connectors.md](connectors.md).

L’état vient des points d’accès d’état existants (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) – aucune API externe n’est appelée. API : `GET /api/integrations/catalog` (sous-compte), `GET /api/agency/integrations/catalog` (admins seulement).

## REST hooks

Déclencheurs instantanés pour les outils d’automatisation suivant le modèle REST hook (comme d’usage avec Zapier) : l’outil enregistre une URL cible pour un déclencheur, et HyperLevel y envoie chaque événement correspondant par `POST`.

| Point d’accès | Objet |
| --- | --- |
| `GET /api/hooks/me` | Tester la connexion (nom/ID du sous-compte) |
| `GET /api/hooks/triggers` | Déclencheurs avec filtres |
| `GET /api/hooks/triggers/:key/sample` | Données d’exemple : les trois derniers vrais événements des 30 derniers jours, sinon un modèle (l’effacement RGPD d’un contact supprime ses exemples et livraisons) |
| `POST /api/hooks` | S’abonner : `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` fonctionnent aussi) → abonnement avec `id` et `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Lister, mettre en pause/reprendre (`{status: active\|paused}`), modifier les filtres, se désabonner |
| `POST /api/hooks/:id/test` | Livrer un exemple tout de suite |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Journal des livraisons (30 jours), détails avec charge utile/réponse, renvoyer |

**Déclencheurs** (`event`) : `contact.created`, `contact.updated`, `contact.tagged` (filtre `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (propres, Google et [autres plateformes](reputation.md) – champ `source`), `any` (tous les événements, facultativement `events: [...]`).

**Charge utile** : `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – `id` est le même pour chaque événement (pour la déduplication), `contact` est le contact complet, `data` les données brutes (p. ex. `data.opportunity`, `data.appointment`, `data.invoice`).

**Livraison** : en-tête `x-pghl-signature = sha256(secret + body)` (comme pour les webhooks sortants), plus `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = livré. Erreurs réseau, délais dépassés (10 s), 408, 429 et 5xx sont réessayés : après 1 min, 5 min, 30 min, 2 h et 6 h (6 tentatives au plus). Les autres 4xx sont définitifs. **410 Gone** trois fois de suite → l’abonnement est désactivé (réactivez-le dans la liste). Les cibles dans des réseaux internes sont bloquées.

**Actions** (`POST /api/hooks/actions/<action>`, elles s’exécutent en interne via l’API REST normale avec les mêmes droits, vérifications et journal) : `create_contact`, `update_contact` (par `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/étape par ID **ou nom**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` en euros HT ou `price_cents`). Si un contact n’est pas connu par e-mail/téléphone, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` et `create_invoice_draft` le créent. **Recherches** : `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (10 au plus chacune).

Connexion : clé de sous-compte (`pghl_…`, Paramètres → API et webhooks) ou clé d’agence (`pghla_…`) plus `x-location-id`. Dans l’interface, **Paramètres → API et webhooks** montre les abonnements (source Zapier/Make/n8n/API, statut, dernière réponse) et le journal des livraisons.

## Zapier

Une appli privée prête à l’emploi se trouve dans le dépôt : `integrations/zapier/` (Zapier Platform CLI). Vous décidez vous-même de la téléverser ou non :

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Connexion dans Zapier : adresse (p. ex. `https://crm.example.com`), clé d’API, et pour les clés d’agence l’ID du sous-compte. Inclus : les 17 déclencheurs comme déclencheurs instantanés, les 10 actions, « Trouver un contact (ou le créer) », « Trouver une opportunité », et des listes déroulantes pour pipelines, étapes, tags, formulaires, calendriers, produits. Détails : [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Une appli personnalisée en JSON dans `integrations/make/` (base, connexion, webhook dédié avec attach/detach, déclencheur instantané, actions, recherches, RPC). Créez-la dans Make sous **Custom Apps** et collez les sections : [integrations/make/README.md](../integrations/make/README.md).

## n8n

Modèles importables dans `integrations/n8n/` (seulement des nœuds webhook, requête HTTP et déclencheur manuel) : créer un abonnement, recevoir des événements, formulaire → affaire, affaire gagnée → brouillon de facture, lead de l’extérieur, appel manqué → rappel. Accès dans n8n : authentification par en-tête « HyperLevel API » avec `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhooks entrants

Déclencheur de workflow **« Webhook reçu (avec correspondance de champs) »** (`webhook.received`) – pour les outils qui savent seulement « envoyer un webhook à une URL » (boutiques, Typeform, Calendly, vos propres sites web) :

- Chaque workflow avec ce déclencheur reçoit une URL secrète `https://<domain>/hooks/in/<token>` (copiez-la dans le déclencheur, « Nouvelle URL » invalide l’ancienne).
- Les cinq dernières requêtes sont enregistrées comme **données de test** (30 jours au plus) ; « Attendre des données de test » affiche aussitôt les nouvelles. En **mode test**, la requête est seulement enregistrée, le workflow ne démarre pas. Si le workflow n’est pas actif, l’URL répond 409 (les données de test sont tout de même enregistrées). L’effacement RGPD d’un contact supprime les données de test contenant son adresse e-mail ou son numéro de téléphone.
- **Correspondance de champs** : chemin dans le JSON (`customer.email`, `items.0.sku`, `order[0].id`) → champ de contact, champ personnalisé (`custom.<key>`), tags ou « Ne pas déranger » ; « Associer automatiquement » suggère des champs par nom, « Aperçu » montre le résultat sans enregistrer. Sans correspondance, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … et `tags` sont lus directement (ou depuis `contact`). Plus des tags fixes par workflow.
- Le contact est créé ou fusionné par e-mail/téléphone, puis le workflow démarre ; dans le workflow, tout le JSON est disponible sous `{{webhook.…}}`.
- **Signature facultative** : « Exiger une signature » génère un secret (visible une fois, enregistré chiffré). Chaque requête doit alors porter `X-Signature-256: sha256=<HMAC-SHA256 du corps brut, hex>` (aussi `X-Hub-Signature-256`, `X-Pghl-Hmac`, le Base64 fonctionne aussi) – sinon 401.
- **Limite** par URL : 60 requêtes par minute par défaut (1–600), au-delà 429.
- **Nouvelles tentatives** : si l’expéditeur joint un ID de livraison (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), la même livraison ne démarre le workflow qu’une fois (pendant 7 jours) ; la nouvelle tentative reçoit `{ok: true, duplicate: true}`. Sans ID, chaque requête compte.

API (connexion ou clé) : `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` le désactive), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Le déclencheur classique « Webhook entrant » (`/hooks/workflow/:id?key=`) reconnaît les nouvelles tentatives aux mêmes ID de livraison et rejette avec 400 les requêtes sans e-mail, téléphone ni nom (sinon des contacts vides étaient créés).

<a id="hubspot-import"></a>
## Import HubSpot

**Paramètres → Import → Migrer depuis HubSpot** amène un compte HubSpot dans le sous-compte actuel.

1. Dans HubSpot : Paramètres → Intégrations → **Applis privées** → « Créer une appli privée ». Scopes (lecture) : `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Saisissez le jeton (`pat-…`) – il est vérifié (`/account-info/v3/details`), enregistré **chiffré** et jamais réaffiché ; « Déconnecter » le supprime.
3. Choisissez les parties et lancez un **essai à blanc** : nombre par zone dans HubSpot, déjà importé, nouveau.
4. **Démarrer l’import** : tourne en arrière-plan avec progression par étape et un journal ; « Pause » et « Reprendre » (aussi après des erreurs ou un redémarrage du serveur – il continue à la position enregistrée).

| HubSpot | HyperLevel |
| --- | --- |
| Propriétaire | Utilisateur avec le même e-mail (pour « attribué à » sur contacts, affaires, tâches) ; sans correspondance : une note dans le journal |
| Propriétés de contact | champs personnalisés (tous ceux que vous avez créés, plus poste, étape du cycle de vie, statut du lead, secteur, région, téléphone mobile) ; valeurs de sélection comme texte simple |
| Contacts | contacts (nom, e-mail, téléphone/mobile, entreprise, adresse, site web, anniversaire, date de création, source « HubSpot ») ; les contacts existants avec le même e-mail sont fusionnés |
| Entreprises | module Entreprises, s’il est installé (`app.services.companies`), sinon le nom de l’entreprise dans le champ de contact « Entreprise » |
| Pipelines d’affaires + étapes | pipelines avec les mêmes étapes (vos propres étapes ajoutées plus tard sont conservées) |
| Affaires | opportunités (valeur, étape, gagnée/perdue d’après l’étape, propriétaire) ; les affaires sans contact sont comptées et ignorées |
| Notes | notes sur le contact (HTML → texte, date d’origine) |
| Tâches | tâches (faites/ouvertes, échéance, propriétaire) |
| Appels, e-mails, réunions | activités dans la chronologie du contact (`hubspot.call` etc., date d’origine) |
| Tickets | module Helpdesk, s’il est installé (`app.services.ticketsImport`), sinon ignoré avec une note |
| Listes de contacts | tags avec le nom de la liste |

Peut s’exécuter plusieurs fois : chaque ID HubSpot est mémorisé (`hubspot_ids`), une seconde exécution met à jour au lieu de dupliquer. Les contacts importés ne déclenchent ni workflows ni webhooks. Limites HubSpot : une courte pause entre les appels ; en cas de 429, `Retry-After` est attendu (sinon 1 s, 2 s, 4 s … jusqu’à 30 s, 6 tentatives au plus), de même pour 5xx ; ensuite l’exécution s’interrompt et peut être reprise. Si le scope d’une partie manque (403), cette partie est ignorée avec une note.

API (seulement connecté à l’interface) : `GET /api/import/hubspot` (connexion sans jeton, parties, dernier essai à blanc et import), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (parties : `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Pour les modules Entreprises/Helpdesk** (un crochet pour que l’import les utilise) : `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (ou bien `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) et `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office et sevDesk : synchronisation en direct

HyperLevel émet la facture – numéro sans trou, document figé, PDF et XRechnung – et votre logiciel de comptabilité en reçoit automatiquement une copie. Auparavant, il n’y avait que l’import ponctuel [Umzug](umzug.md) et la liaison manuelle (`ghl_link_invoice`).

**Où :** sous-compte → **Apps → Comptabilité** (aussi dans le catalogue d’intégrations comme *Lexware Office (synchronisation en direct)* / *sevDesk (synchronisation en direct)*). Un programme par sous-compte.

**Connecter :**

| Programme | Ce que vous saisissez | Où l’obtenir |
| --- | --- | --- |
| Lexware Office (autrefois lexoffice) | Clé d’API de la Public API | Lexware Office → *Paramètres → Extensions → Public API* (en allemand : Einstellungen → Erweiterungen → Public API) → créez une clé (une offre avec accès API est requise) |
| sevDesk | Jeton d’API | sevDesk → *Paramètres → Utilisateurs* (en allemand : Einstellungen → Benutzer) → votre utilisateur → *Jeton d’API* |

La clé est enregistrée scellée (AES-256-GCM avec la clé du serveur) et jamais renvoyée au navigateur – la page n’affiche que `…abcd`. **Tester la connexion** appelle `GET /v1/profile` (Lexware) ou `GET /SevUser` (sevDesk ; le premier utilisateur devient la personne de contact sur les factures sevDesk si vous n’en définissez pas).

**Ce qui se passe :**

1. Une facture ou un avoir est **figé** (à la main, au paiement, par une facture d’annulation, via Stripe, depuis un devis) – l’événement `invoice.finalised` le place dans la file. Une tâche par document et par programme : un événement répété, un transfert manuel ou une modification ultérieure ne crée jamais une seconde tâche.
2. Le **client** est trouvé ou créé dans le programme : d’abord via le lien enregistré, puis via le numéro de client d’un champ de contact personnalisé (clé par défaut `customer_number` – l’import Umzug le remplit), puis via l’adresse e-mail, sinon comme nouveau client (entreprise avec personne de contact, ou personne ; adresse de facturation, e-mail, téléphone, n° de TVA). Dans Lexware, le *client collectif* peut être utilisé à la place.
3. Le **document** :
   - **Lexware Office :** une pièce de vente (`POST /v1/vouchers`, type `salesinvoice` / `salescreditnote`) avec le numéro de HyperLevel comme numéro de pièce, date de facture, de prestation et d’échéance, une ligne par taux de TVA (net, taxe, taux, catégorie comptable – par défaut *Revenus* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), après quoi le PDF de HyperLevel est joint (`POST /v1/vouchers/{id}/files`). Lexware comptabilise la pièce mais n’émet pas de seconde facture. Une facture finale est comptabilisée sans les factures d’acompte déduites – celles-ci ont déjà été comptabilisées individuellement.
   - **sevDesk :** une facture (`POST /Invoice/Factory/saveInvoice`) avec le numéro de HyperLevel, toutes les lignes (prix nets, taux de TVA, unité), la règle fiscale du traitement fiscal de HyperLevel (imposition normale → 1, exportation → 2, livraison intracommunautaire → 3, exonéré art. 4 → 4, autoliquidation → 5, petite entreprise art. 19 → 11 ; l’ancien `taxType` est envoyé avec), type de facture `RE`/`TR`/`ER`, puis *marquée comme envoyée* (`PUT /Invoice/{id}/sendBy` avec `VPDF` – aucun e-mail n’est envoyé). Les avoirs et factures d’annulation deviennent des avoirs sevDesk (`POST /CreditNote/Factory/saveCreditNote`) avec le numéro de HyperLevel.
4. L’ID dans le programme est enregistré dans **`invoice_links`** (fournisseur `lexware` / `sevdesk`) – la liste des factures affiche le badge, `ghl_list_invoices` le renvoie.
5. Toutes les deux heures (et avec **Rapprocher les paiements**), HyperLevel demande au programme les **factures liées ouvertes** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Ce qui y est entré au-delà de ce que HyperLevel connaît est enregistré par le chemin de paiement normal (`recordPayment`, source `lexware` / `sevdesk`, date du programme) : la facture devient *payée* ou *partiellement payée*, `invoice.paid` démarre des workflows, la comptabilité et – si activée – la conversion hors ligne Google Ads.

**Jamais deux fois :** outre la tâche unique par document, l’ID dans le programme est enregistré dès qu’il existe (et la tâche mémorise où elle en est – créée, PDF joint, marquée comme envoyée) ; une nouvelle tentative continue à cet endroit au lieu de recommencer. Avant que quoi que ce soit soit créé, HyperLevel cherche dans le programme un document avec le même numéro (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) et le lie à la place – cela couvre aussi une exécution interrompue entre « créé » et « enregistré ». Une facture déjà liée à un autre fournisseur (p. ex. Norman) est ignorée.

**Limites et erreurs :** Lexware autorise deux requêtes par seconde et par clé ; HyperLevel cadence chaque appel d’une clé en conséquence (sevDesk : quatre par seconde). En cas de `429`, `Retry-After` est attendu ; `5xx` et connexions coupées sont réessayés trois fois avec une attente au sein d’une même exécution ; ensuite une nouvelle tentative suit après 1 min, 5 min, 15 min, 1 h, 3 h, 6 h et 12 h, puis la tâche s’arrête. Une clé refusée (`401/403`) ou un document refusé par le programme (`400/406/422`) arrête immédiatement. Tout atterrit dans le **journal** de la page ; les tâches arrêtées ont **Réessayer**, et l’entrée du catalogue passe au jaune tant qu’une tâche échoue.

**Anciennes factures :** **Transférer les anciennes factures** met en file les factures figées à partir d’une date qui ne sont encore liées nulle part (200 par clic).

**Options (correspondance) :** rapprochement des clients (trouver ou créer / client collectif Lexware), champ personnalisé avec le numéro de client, avoirs activés/désactivés, rapprochement des paiements activé/désactivé, Lexware : joindre le PDF, catégorie comptable ; sevDesk : marquer comme envoyé, personne de contact (ID SevUser), ID d’unité. Désactiver *Transférer automatiquement* met la synchronisation en pause sans oublier la clé.

**Pas (encore) inclus :** les paiements enregistrés dans HyperLevel ne vont pas au programme (comptabilisez-les là-bas ou laissez l’import bancaire le faire) ; un escompte déduit dans le programme laisse le reste ouvert dans HyperLevel ; les modifications ou suppressions dans le programme ne remontent pas ; un programme par sous-compte. L’intégration suit la documentation publique de l’API des deux programmes et est testée contre des simulations – vérifiez d’abord une facture, un avoir et un paiement avec un vrai compte (en particulier la recherche d’e-mail sevDesk `GET /CommunicationWay`, les champs d’avoir et les catégories comptables Lexware pour autoliquidation / ventes exonérées).

API (sous-compte, zone *Paramètres*) : `GET /api/books-sync` (fournisseur, options, état, compteurs – sans clé), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Code : `server/modules/books-sync.ts` (file, crochets, routes), `server/services/books-sync-model.ts` (charges utiles, cadencement, attentes), `server/services/books-sync-http.ts` (clients ; crochets de test `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI et référence d’API

- `GET /api/openapi.json` – OpenAPI 3.1 de l’API REST publique et des REST hooks (avec une section `webhooks` pour les livraisons), p. ex. pour Postman, Insomnia, n8n ou des générateurs de code.
- `GET /api/docs.html` – référence comme page web, rendue par nous (sans CDN, sans script). `/api/docs` lui-même est déjà l’API de documents des projets, d’où le `.html`.

Les deux sont générés à partir d’un catalogue de routes écrit à la main (`server/services/openapi.ts`) ; un test vérifie que chaque chemin documenté existe dans le routeur.
