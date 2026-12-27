[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · **Français** · [Português](reports.pt.md) · [Italiano](reports.it.md) · [Türkçe](reports.tr.md) · [Bahasa Indonesia](reports.id.md) · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Rapports et tableaux de bord

Vos propres analyses sur toutes les zones – comme le reporting de HubSpot : rapports librement composés, plusieurs tableaux de bord avec une grille que l’on peut déplacer et redimensionner, modèles, partage, mode TV et e-mails réguliers. Menu **Rapports** (juste sous *Tableau de bord* ; depuis le tableau de bord aussi via **Tableaux de bord personnalisés**). Aucun identifiant ni paquet supplémentaire n’est nécessaire – l’appli dessine elle-même tous les graphiques.

<a id="creating-a-report"></a>
## Créer un rapport

**Rapports → Créer un rapport** (ou **+ Rapport**). Vous configurez à gauche, et l’aperçu à droite montre aussitôt le résultat.

1. Choisissez la **source de données** (voir le tableau ci-dessous).
2. **Type de graphique** : Nombre (avec comparaison à la période précédente), Courbe, Aire, Colonnes, Empilé, Barres, Camembert, Anneau, Funnel (p. ex. étapes du pipeline), Carte de chaleur (p. ex. jour de la semaine × heure), Tableau (triable en cliquant sur la colonne). Quand vous changez, le générateur définit les regroupements adaptés (Courbe → par date, Carte de chaleur → jour de la semaine et heure, Funnel → étape).
3. **Mesures** (jusqu’à 6) : Nombre, mesures calculées de la source (taux de réussite, prévision de chiffre d’affaires pondérée, MRR, taux d’absence …), somme/moy./min./max. de champs numériques, « Nombre de valeurs uniques ». Les graphiques montrent la première mesure (ou toutes avec la même unité), le tableau les montre toutes.
4. **Regrouper par** (jusqu’à 2) : n’importe quel champ ; les champs de date par jour, semaine, mois, trimestre, année, jour de la semaine ou heure – toujours dans le fuseau horaire du sous-compte. Les jours/semaines vides s’affichent à 0. Avec deux regroupements, le second devient la série (empilée) ; plus de 8 séries sont regroupées en « Autres ».
5. **Filtres** (jusqu’à 20) : est / n’est pas / est l’un de / contient / commence par / est vide ; pour les nombres supérieur/inférieur/entre ; pour les dates dans la période (p. ex. « 30 derniers jours ») / avant / après ; oui/non ; « a le tag ».
6. **Période** : quel champ de date (p. ex. *Créé le*, *Gagné le*, *Payé le*) et quelle période : Aujourd’hui, Hier, Cette semaine/Semaine dernière, 7/30/90/365 derniers jours, Ce mois/Mois dernier, Ce trimestre/Trimestre dernier, Cette année/Année dernière, 12 derniers mois, Depuis toujours, ou de–à. **Comparer avec la période précédente** oppose la période précédente à chaque valeur ; « Ce mois » (jusqu’à aujourd’hui) est comparé aux mêmes jours du mois précédent, « 30 derniers jours » aux 30 jours d’avant. **Conserver cette période sur le tableau de bord** rend le rapport indépendant de la période du tableau de bord (p. ex. « Valeur du pipeline ouvert » sur toutes les données).
7. **Sous-comptes** : « Ce sous-compte uniquement » ou « Tous mes sous-comptes (agence) » (vue agence ; chaque source a pour cela le groupe *Sous-compte*).
8. **Au maximum (top N)** : seulement les N plus grands groupes.

En haut : basculer entre **Tableau/Graphique**, **CSV** (pour Excel : point-virgule, virgule décimale), **Aller au tableau de bord** (existant ou nouveau), **Enregistrer dans la bibliothèque** (nom, description, visible par moi seul / équipe de ce sous-compte / tous les admins). Les rapports enregistrés se trouvent sous **Bibliothèque** ; les rapports d’autres personnes peuvent être enregistrés comme copie.

<a id="data-sources"></a>
### Sources de données

| Source | Contenu | Exemples |
| --- | --- | --- |
| Contacts | Source, Responsable, Ville, Tags, « A une opportunité », « Est client », première/dernière source (attribution) | Leads par source, lead → affaire |
| Opportunités | Pipeline, Étape, Statut, Valeur, Devise, Valeur pondérée, Probabilité, Motif de perte, Clôture prévue (aussi « en retard »), Créé/Gagné/Perdu/Clôturé le, Jours jusqu’à la clôture, champs du contact | Valeur du pipeline par étape, taux de réussite, prévision de chiffre d’affaires (aussi par mois de clôture), motifs de perte, vélocité des affaires |
| Tâches | Responsable, ouverte/terminée, en retard, échéance/terminée le | Tâches par utilisateur, taux d’achèvement |
| Rendez-vous | Calendrier, Statut, Origine, Durée, Délai | Taux d’absence, taux de présence, taux d’annulation |
| Messages | Canal, Direction, Statut, Envoyé par, ouvert/cliqué (personnes uniquement), ouvert par des machines | Messages par canal, taux d’ouverture |
| Conversations | non lue, étoilée, commencée le | nouvelles conversations par semaine |
| Appels | Direction, Statut, décroché, Membre de l’équipe, Durée | Appels par utilisateur, taux de réponse, minutes d’appel |
| Factures et paiements | Type, Statut, en retard (à partir du lendemain de l’échéance, dans le fuseau horaire du sous-compte), Facture d’abonnement, brut/net/taxe, client | chiffre d’affaires payé, montants ouverts/en retard |
| Chiffre d’affaires par produit | Lignes de facture avec quantité et chiffre d’affaires net | Chiffre d’affaires par produit |
| Abonnements (MRR) | factures récurrentes converties en mois | MRR, ARR, MRR par intervalle |
| Campagnes | Destinataires par campagne | envoyés, taux d’ouverture/de clic (personnes uniquement ; Apple Mail, proxys et scanners sont listés séparément comme « Ouvert/Cliqué par des machines » – [docs/email-tracking.md](email-tracking.md)) |
| Envois de formulaires | Formulaire, champs du contact | Envois, conversion en affaire/client |
| Attribution (points de contact) | Points de contact par type, canal, source, support, campagne, funnel | visiteurs uniques par canal |
| Commissions d’affiliation | Partenaire, programme, statut, montant | Commission par partenaire |
| Inscriptions aux cours | Cours, statut, commencé/terminé | Taux d’achèvement |

S’y ajoutent « Entreprises », une source pour chaque objet personnalisé avec ses propriétés, et « Scores de leads » ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). D’autres modules (p. ex. tickets) peuvent enregistrer leurs propres sources, voir [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Champs de contact personnalisés

Les champs personnalisés des contacts (*Paramètres → Champs personnalisés*) sont disponibles dans la source **Contacts** sous **Champs personnalisés** : les **champs numériques** comme mesure (somme, moy., min, max – p. ex. « Somme du budget par forfait », aussi comme bloc de tableau de bord), les champs **choix**, **oui/non**, **date** et texte pour regrouper et filtrer. Chaque champ ne vaut que dans les sous-comptes où il a été créé ; les champs nouveaux ou modifiés sont disponibles aussitôt. Détails techniques : `server/modules/report-custom-fields.ts` (étend la source `contacts` dans `app.services.reportSources`, clé de champ `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilité par étape (prévision pondérée)

**Opportunités → Modifier le pipeline** : à droite de chaque étape, la probabilité en % qu’une affaire y soit gagnée. Vide = automatique selon la position (avec 4 étapes 20/40/60/80 %). Les affaires gagnées comptent pour 100 %, les perdues pour 0 %. La **prévision de chiffre d’affaires (pondérée)** est la somme de valeur × probabilité sur toutes les affaires ouvertes. Désormais, l’appli enregistre la date de gain et de perte au changement de statut ; les affaires plus anciennes utilisent leur dernière modification.

<a id="expected-close-loss-reason-and-currency"></a>
### Clôture prévue, motif de perte et devise

Chaque affaire a une **date de clôture prévue** facultative, une **devise** (EUR par défaut) et – quand elle passe à « Perdue » – un **motif de perte**. La date pilote la prévision par mois (tableau de bord Ventes : *Prévision par mois de clôture prévu*, modèle Living Boards `forecast_by_close_month`) ; le filtre *Clôture en retard* montre les affaires ouvertes dont la date est dépassée. Vous choisissez les motifs dans la liste du pipeline (**Opportunités → Modifier le pipeline → Motifs de perte**, un motif par ligne ; vide = liste par défaut) ou écrivez le vôtre. *Affaires perdues par motif* (tableau de bord Ventes, modèle de tableau `lost_reasons`) regroupe par `lost_reason` avec le nombre et `calc:lost_value`. Les montants en devises différentes **ne sont pas convertis** : les totaux dans le kanban apparaissent côte à côte par devise, et dans les rapports le regroupement `currency` les sépare.

Le motif de perte est **obligatoire** au passage à « Perdue » – dans l’interface, via l’API (`lost_reason`), MCP (`ghl_update_opportunity`), le REST hook `move_stage` et l’appli mobile. Les étapes de workflow ont un champ « Motif de perte » ; s’il reste vide, « Par automatisation » y est inscrit (appli mobile sans saisie : « Par appli »). Repasser à Ouverte supprime le motif ; les affaires perdues avant cette mise à jour restent modifiables sans motif.

<a id="dashboards"></a>
## Tableaux de bord

**Rapports → Dashboards** affiche votre tableau de bord par défaut (ou le premier) ; en haut à gauche, vous basculez entre tous les tableaux de bord que vous pouvez voir.

- **Barre de filtres** : période (s’applique à tous les widgets sans période fixe), sous-compte ou tous, actualisation automatique (1/5/15/60 minutes), *Avec la période précédente*, recharger.
- **Modifier** : faites glisser les widgets par la poignée, redimensionnez-les au coin inférieur droit (grille de 12 colonnes, les autres se déplacent), changez le titre directement, ✕ supprime. Au clavier : placez le focus sur la poignée, déplacez avec les flèches, redimensionnez avec Maj. **+ Widget** récupère un rapport enregistré ou ouvre le générateur ; le crayon sur un widget le modifie dans le générateur (**Mettre à jour le widget**).
- **Partage** : moi seul, équipe de ce sous-compte ou tous les admins. Les tableaux de bord partagés sont en lecture seule pour les autres, et chaque personne ne voit **que les chiffres des sous-comptes et zones auxquels elle a elle-même accès**. C’est aussi là que se trouve **Comme mon tableau de bord par défaut**.
- **Mode TV** : plein écran pour l’écran du bureau, actualisé au moins chaque minute ; Échap ou ✕ y met fin.
- Sur mobile, les widgets sont empilés.

<a id="templates"></a>
### Modèles

**Rapports → Modèles → Tableau de bord à partir d’un modèle** crée en un clic :

- **Ventes** : valeur du pipeline ouvert, prévision de chiffre d’affaires pondérée, taux de réussite, vélocité des affaires, valeur du pipeline par étape (entonnoir), prévision par étape, chiffre d’affaires gagné par mois, affaires par responsable.
- **Marketing** : nouveaux leads, lead → affaire, envois de formulaires, taux d’ouverture, leads par source, leads par semaine, performance des campagnes, conversion des formulaires.
- **Chiffre d’affaires** : MRR, chiffre d’affaires payé, factures ouvertes et en retard, chiffre d’affaires par mois et produit, factures ouvertes par client, MRR par intervalle.
- **Activité** : appels, messages sortants, tâches terminées, taux de réponse, appels/messages/tâches par utilisateur, carte thermique des messages entrants.
- **Rendez-vous** : rendez-vous, taux d’absence, de présence et d’annulation, rendez-vous par calendrier et par semaine, taux d’absence par calendrier, carte thermique.

<a id="schedules-report-by-e-mail"></a>
## Envois planifiés (rapport par e-mail)

Sur un tableau de bord, **Par e-mail** : tous les jours, toutes les semaines (jour de la semaine) ou tous les mois (jour 1–28) à l’heure choisie, vers 20 adresses au plus. L’e-mail contient les mesures avec l’évolution par rapport à la période précédente et chaque graphique comme tableau avec barres (pas d’images, lisible dans tout programme de messagerie) plus un lien vers le tableau de bord. Période par défaut : hier / semaine dernière / mois dernier. Il est envoyé via la distribution d’e-mails du sous-compte (**Paramètres → E-mail**, SMTP) ; sans SMTP, il n’est que consigné. Les chiffres sont calculés avec les droits de la personne qui a créé l’envoi planifié. **Rapports → Envois planifiés** : aperçu, envoyer maintenant, modifier, mettre en pause, supprimer ; le résultat du dernier envoi y figure aussi.

<a id="security--limits"></a>
## Sécurité et limites

- Chaque requête est limitée aux sous-comptes de l’utilisateur (admins : tous, connexions clients : les leurs, clés d’API d’un sous-compte : seulement celui-ci) ; les connexions clients ont besoin du droit *Tableau de bord* et du droit de la zone concernée (p. ex. *Factures et produits* pour les sources de chiffre d’affaires).
- Offres SaaS : les zones que l’offre d’un sous-compte n’inclut pas manquent aussi dans ses rapports.
- Toutes les valeurs sont transmises à la base de données comme paramètres, les noms de champs seulement depuis la liste fixe de la source. 1000 groupes au plus par rapport, et une requête s’interrompt après 8 secondes (« Restreignez la période ou le filtre »).

<a id="api--mcp"></a>
## API et MCP

REST sous `/api/reports/*` (voir [api.md](api.md)), outils MCP `ghl_run_report` (rapport libre : source, mesures, regroupements, filtres, période, comparaison, vue agence), `ghl_list_dashboards` et `ghl_get_dashboard` (tous les widgets avec chiffres, éventuellement une autre période).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
