[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · **Français** · [Português](objects.pt.md) · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Entreprises, objets personnalisés, associations et lead scoring

Le CRM relationnel comme dans HubSpot : en plus des contacts et des affaires, il y a des **entreprises**, des **objets personnalisés** (p. ex. véhicules, contrats, biens immobiliers), des **associations** entre n’importe quels enregistrements avec des étiquettes, une page **Propriétés** pour tous les champs et le **lead scoring**. Il n’y a rien à configurer et aucun identifiant – tout tourne sur votre propre serveur.

<a id="companies"></a>
## Entreprises

Menu **Entreprises** (sous Contacts).

- **Champs :** nom, domaine, secteur, taille (1-10 … 1000+, un nombre est classé dans une tranche), téléphone, site web, adresse/code postal/ville/pays, responsable, étape du cycle de vie (abonné, lead, MQL, SQL, opportunité, client, évangéliste, autre), description – plus des propriétés personnalisées (voir plus bas).
- **Pas de doublons :** chaque domaine n’existe qu’une fois. Créer une entreprise avec un domaine existant met à jour l’entreprise existante (API, import, workflows). Les entreprises en double (même nom) sont regroupées avec **Fusionner** sur la page de l’entreprise – contacts, affaires, notes et champs vides suivent.
- **Contacts ↔ entreprises :** plusieurs à plusieurs, avec exactement une **entreprise principale** par contact. Le champ « Entreprise » du contact affiche toujours son nom et reste ainsi compatible avec les anciennes fonctions (variable `{{contact.company}}`, exports, Supabase) :
  - Si vous saisissez un nom d’entreprise sur le contact (formulaire, API, import), l’entreprise portant ce nom devient principale – si elle n’existe pas, elle est créée (désactivable).
  - Si vous videz le champ, l’association reste, seul « principale » est retiré. Si l’association principale est supprimée ou l’entreprise supprimée, l’entreprise suivante monte (sinon le champ devient vide).
  - Renommer une entreprise modifie le champ de tous les contacts qui l’ont comme principale.
  - Les modifications sans événement (import CSV, étape de workflow « Définir le champ ») sont reprises par la tâche d’arrière-plan en quelques minutes.
- **Automatiquement par domaine e-mail :** les contacts avec `…@firma.de` sont liés à l’entreprise `firma.de` (à la création du contact et quand une entreprise reçoit son domaine) – jamais pour les adresses de messagerie gratuite (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). Facultativement, HyperLevel crée lui-même une entreprise pour les domaines d’entreprise inconnus. Les réglages se trouvent derrière l’icône d’engrenage dans la liste des entreprises (« Associer tous les contacts maintenant » vérifie alors tous les contacts).
- **Affaires :** les nouvelles opportunités sont liées à l’entreprise principale de leur contact ; d’autres entreprises peuvent être liées dans la boîte de dialogue de l’affaire.
- **Page de l’entreprise :** propriétés (par groupe), indicateurs (contacts, valeur des affaires hors perdues, tâches ouvertes), **activité** issue des modifications de l’entreprise *et* de tous les contacts liés, notes, tâches (elles apparaissent aussi sous *Tâches*), toutes les associations avec étiquettes.
- **Liste :** recherche, filtres sur chaque champ (propriétés personnalisées comprises, nombre de contacts/affaires, valeur des affaires), choix et tri des colonnes, **vues enregistrées** par utilisateur (éventuellement visibles de l’équipe), import CSV (les colonnes sont détectées, même domaine – sinon même nom – met à jour ; fichiers en UTF-8 ou – comme depuis Excel « CSV (séparateur : virgule) » – Windows-1252) et export CSV.
- **Listes de contacts et listes intelligentes** filtrent par propriétés des entreprises liées (Contacts → « Entreprise : … »), p. ex. tous les contacts d’entreprises du secteur « Logiciel » ; le filtre fait partie de la liste intelligente et donc aussi des campagnes.

<a id="custom-objects"></a>
## Objets personnalisés

Le menu **Objets** montre tous les objets ; les objets personnalisés sont aussi listés directement en dessous dans la barre latérale.

- **Créer un objet :** nom au singulier et au pluriel, icône, description et la **propriété d’affichage** (le nom d’un enregistrement dans les listes et associations, p. ex. « Plaque d’immatriculation » – éventuellement unique). D’autres propriétés directement dans la même boîte de dialogue ou plus tard. Le nom interne commence toujours par `p_` (p. ex. `p_fahrzeuge`) et n’entre donc jamais en collision avec des types d’autres modules.
- Les **propriétés** ont un type : texte, texte multiligne, nombre, monnaie (€), date, date et heure, sélection, sélection multiple, case à cocher, URL, e-mail, téléphone, utilisateur, fichier (téléversement) – et éventuellement **obligatoire** et **unique**. Les valeurs sont vérifiées et normalisées par type à l’enregistrement (p. ex. « 1.234,50 » → 1234.5, « 03.10.2026 » → 2026-10-03, « 24.12.2026 18:00 » → 18 h dans le fuseau horaire du sous-compte, options insensibles à la casse ; un jour comme le 31 février n’existe pas).
- **Enregistrements :** liste avec recherche, filtres (comparaisons adaptées à chaque type), colonnes, tri et vues enregistrées par utilisateur ; page d’enregistrement avec propriétés, activité (chaque modification avec ancien → nouveau), notes et associations ; import CSV (en-têtes de colonnes = noms des propriétés, les propriétés uniques mettent à jour au lieu de créer des doublons, erreurs avec numéro de ligne) et export.
- Supprimer un objet supprime aussi ses enregistrements, propriétés, vues et associations (l’interface demande d’abord).

## Associations

Chaque enregistrement peut être associé à n’importe quel autre : contacts, entreprises, affaires, tâches, enregistrements d’objets personnalisés, **tickets** du service d’assistance – et les types qu’enregistrent d’autres modules. Le champ **Associations** apparaît sur les pages de contact, d’entreprise et d’enregistrement et dans la boîte de dialogue de l’affaire : chercher, associer, définir des étiquettes, marquer comme principal, retirer.

- Les **étiquettes** décrivent la relation, p. ex. contact ↔ entreprise « Décideur », « Contact de facturation », contact ↔ véhicule « Conducteur ». Vous créez les étiquettes sous *Propriétés* pour l’objet concerné ; une étiquette supprimée disparaît de toutes les associations.
- Si un enregistrement est supprimé (contact, affaire, tâche, entreprise, enregistrement, aussi via un sous-compte supprimé ou un pipeline supprimé), ses associations disparaissent automatiquement.
- Les événements `association.created` / `association.removed` vont aux webhooks.

<a id="properties"></a>
## Propriétés

Menu **Objets → Propriétés** (ou *Paramètres → Champs et tags → Toutes les propriétés*) : une page pour les champs personnalisés des **contacts** (les champs personnalisés existants – utilisables tels quels, maintenant avec groupe et description), des **entreprises**, des **affaires** et de chaque **objet personnalisé**.

- Organisez les propriétés en **groupes** (les groupes structurent les propriétés sur les pages d’entreprise et d’enregistrement), libellé, type, options, description (texte d’aide sous le champ), obligatoire, unique. Les propriétés standard sont affichées pour information.
- Les propriétés de contact proposent les types que la page du contact prend en charge (texte, multiligne, nombre, date, sélection, case à cocher, e-mail, téléphone, URL) ; il n’y a pas d’obligatoire/unique.
- Vous modifiez les **propriétés des affaires** dans la boîte de dialogue de l’affaire du pipeline.
- Quand vous supprimez une propriété d’entreprises, d’affaires ou d’objets, ses valeurs sont supprimées ; les champs de contact conservent leurs valeurs (comme avant). « Unique » ne peut être activé que s’il n’y a pas de valeurs en double.

## Workflows

- **Déclencheurs :** « Entreprise créée », « Entreprise mise à jour », « Propriété de l’entreprise modifiée » (propriété et éventuellement une nouvelle valeur, p. ex. étape = `customer`), « Enregistrement (objet personnalisé) créé/mis à jour », « Propriété de l’enregistrement modifiée » (par objet). Les workflows s’exécutent par contact – les **contacts associés à l’enregistrement** sont démarrés, éventuellement seulement avec une certaine étiquette (p. ex. seulement « Décideur ») ou seulement ceux dont c’est l’entreprise principale. Variables : `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Actions :** « Créer une entreprise/un enregistrement » (valeurs avec variables, entreprise par domaine sans doublon, association immédiate avec le contact – avec une étiquette et comme entreprise principale), « Mettre à jour l’entreprise/l’enregistrement » (l’enregistrement du déclencheur, tous les enregistrements associés au contact, ou l’entreprise principale), « Associer des enregistrements » (trouver via une propriété, p. ex. entreprise avec domaine = `{{contact.email}}` – les adresses e-mail deviennent le domaine –, éventuellement créer si aucun ne correspond ; ou l’enregistrement du déclencheur).

## Lead scoring

Menu **Lead scoring** (Marketing). Un ou plusieurs **modèles** par sous-compte ; l’un est le **score principal** (colonne, filtre et tri dans la liste des contacts).

- **Propriétés (adéquation) :** points quand un contact correspond – champs du contact (source, e-mail, ville …), champs personnalisés, tags, origine issue de l’attribution (première/dernière source, support, campagne, nombre de visites) et **propriétés des entreprises liées** (secteur, taille, étape, propriétés d’entreprise personnalisées). Comparaisons : est, n’est pas, contient, est vide/non vide, supérieur/inférieur à.
- **Activité (engagement) :** points par événement – e-mail ouvert, lien cliqué, formulaire envoyé, visite de page (attribution), rendez-vous réservé, message reçu (tout canal ou seulement chat, WhatsApp, SMS, réponse par e-mail), appel tenu, affaire créée ; par critère éventuellement un **maximum de points** et une **période** (p. ex. seulement les clics des 90 derniers jours). L’activité antérieure compte aussi (lue à partir des données existantes).
- Les **points négatifs** soustraient (messagerie gratuite, domaine concurrent …) ; le score ne descend jamais sous 0, et il y a un **plafond** facultatif (p. ex. 100).
- **Dégradation :** p. ex. −10 % par 30 jours sans activité (dernière ouverture, clic, envoi, réservation, message …).
- **Seuils** avec noms, p. ex. MQL à partir de 50, SQL à partir de 80 – ils apparaissent comme étiquette sur le contact et dans la liste.
- **Recalculé** immédiatement lors d’événements correspondants (nouveaux tags, formulaires, clics, rendez-vous, messages, modifications d’entreprise …) et chaque nuit (dégradation, périodes) ; « Recalculer » fonctionne à tout moment. Après modification des règles, il est recalculé immédiatement.
- **Sur le contact :** score avec seuil, détail par critère et **historique** (quand, pourquoi, ▲/▼).
- **Liste des contacts :** colonne « Score » (triable), filtre « Score : à partir de MQL/SQL » – aussi dans les listes intelligentes et donc dans les campagnes. API : `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL ou plus), `?sort=score`.
- **Déclencheurs de workflow :** « Le lead score atteint un seuil » (modèle, seuil – seulement en franchissant le seuil à la hausse) et « Le lead score a changé » (a monté/baissé, score minimal) ; variables `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshots, Supabase, rapports, import

- Les **snapshots** incluent les **définitions** : objets personnalisés, toutes les propriétés avec groupes, groupes/descriptions des champs de contact, étiquettes d’association et modèles de lead scoring – jamais entreprises, enregistrements ni scores.
- **Miroir Supabase :** tables supplémentaires `ghl_companies` (avec `custom` en JSON), `ghl_object_records` (`object_type` = clé comme `p_fahrzeuge`, `object_label`, `display`, `properties` en JSON) et `ghl_associations` (avec noms d’étiquettes). Le SQL se trouve, comme d’habitude, sous *Agence → Intégrations → Miroir Supabase* (à exécuter une fois de plus).
- **Rapports :** sources de données « Entreprises » (secteur, taille, étape, responsable, ville, créé le, valeur des affaires totale/gagnée/ouverte, nombre de contacts/affaires, propriétés d’entreprise personnalisées), pour chaque objet personnalisé une source « <pluriel> (objet) » avec ses propriétés comme regroupements et indicateurs, et « Scores de leads » (modèle, seuil, score, score moyen, part au-dessus d’un seuil, champs du contact).
- **Import HubSpot** (*Applis → HubSpot*) : les entreprises arrivent dans ce module (sans doublons même lors d’un import répété – via l’ID HubSpot, sinon le domaine), leurs contacts sont associés (première entreprise = principale).

<a id="permissions"></a>
## Droits

Entreprises, enregistrements, associations, vues et scores relèvent de la zone **Contacts et tâches** ; créer/modifier des objets, propriétés, étiquettes et modèles de scoring nécessite les **paramètres du sous-compte** (les listes peuvent être lues par tous). Les clés d’agence « lecture seule » ne peuvent rien modifier.

<a id="api--mcp"></a>
## API et MCP

Tous les points d’accès dans [api.md](api.md#companies-objects--associations). Outils MCP : `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Pour les développeurs : connecter d’autres modules

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` enregistre un type d’enregistrement propre (avec `table`, les associations sont supprimées automatiquement à la suppression), plus `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Exemple du service d’assistance : `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – propriétés par objet (`defs`, `validate`, `createProperty`), activité et notes par enregistrement.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}` (idempotent pour les imports avec `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact` ; `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`.
- Nouveaux crochets dans le noyau : `app.services.supabaseTables` (vos propres tables miroir avec SQL), `app.services.workflowTriggerFilters` (filtres pour vos propres déclencheurs), `app.services.contactSorts` (vos propres ordres de tri pour la liste des contacts).
