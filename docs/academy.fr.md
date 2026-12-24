[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · **Français** · [Português](academy.pt.md) · [Italiano](academy.it.md) · [Türkçe](academy.tr.md) · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Académie – visites guidées

L’**Académie** (entrée de menu *Académie*, tout en bas au-dessus de *Paramètres*) apprend à chacun à diriger l’entreprise avec l’appli – directement dans la vraie interface : la visite met en évidence le champ ou le bouton, l’explique en une phrase ou deux, vous dit sur quoi cliquer ou quoi saisir, attend que vous l’ayez fait (ou que vous cliquiez sur « Suivant ») et passe à la suite – sur plusieurs pages si nécessaire.

![L’Académie avec une visite en cours : la première étape pointe vers le guide complet de 14 chapitres](assets/academy.png)

<a id="what-is-included"></a>
## Ce qui est inclus

- **Guide complet « Reprendre l’entreprise »** – 14 chapitres pour un successeur, environ cinq heures au total, chaque chapitre isolément et reprenable à tout moment : Accès et sécurité → Vue d’ensemble de l’agence → Routine quotidienne (avec tickets et votre propre tableau de bord) → Clients et projets (avec entreprises, objets personnalisés et propriétés) → Marketing (avec lead scoring et tableau de bord marketing) → Sites web et funnels → Cours et communauté → Chiffre d’affaires → Réputation → Service et support → IA → Paramètres et intégrations (avec le catalogue d’intégrations, Zapier/Make/n8n, import HubSpot et l’appli Android) → Exploitation → Liste de contrôle finale.
- **Cours « Diriger son entreprise avec HyperLevel »** – dix leçons pour les fondateurs qui dirigent leur propre entreprise avec l’appli (création de l’entreprise, ventes, marketing, service client, finances, projets et temps, IA et automatisation, indicateurs et routine hebdomadaire, confidentialité et conformité, croissance), chacune avec une tâche de 10 minutes dans la vraie interface ; son propre groupe et ses propres badges dans l’Académie. Version imprimée : [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (générée à partir de `web/src/tour/content/company.ts` via `web/src/tour/company-course.ts`), et le manuel d’exploitation qui l’accompagne : [company-playbook.md](company-playbook.md).
- **Visites de modules** – plus de 110 visites, une pour chaque zone avec 5 à 15 étapes, en dix groupes : Premiers pas, Clients et activité quotidienne, Marketing, Sites web, cours et communauté, Chiffre d’affaires, Réputation, Service et support, IA, Paramètres et canaux, et Agence et exploitation. La liste complète avec nombre d’étapes et durée figure dans l’[annexe du manuel](handbook.md#appendix-all-module-tours) et dans l’Académie elle-même.
- **« ? » en haut à droite** – sur chaque page : les visites qui correspondent exactement à cette page, « Continuer » et le guide complet.
- **Progression et badges** – enregistrés par personne sur le serveur : visites commencées, visites terminées (✓), dernière étape. Si vous rechargez la page, vous revenez directement dans la visite en cours.
- **Entreprise d’entraînement** (agence uniquement) – un sous-compte séparé « Entreprise d’entraînement (Académie) » avec des contacts inventés (et leurs entreprises), des affaires, des tâches, un rendez-vous, un formulaire, un site web, des produits, une facture, une campagne, un workflow, deux tickets, un article d’aide, l’objet personnalisé « Projets » avec deux enregistrements, des étiquettes d’association et un modèle de lead scoring (tous les e-mails `…@example.com`). E-mail et SMS y sont réglés sur « Enregistrer seulement » – rien n’est envoyé. Les visites avec exercices proposent d’y basculer au départ. Créez-la et supprimez-la dans l’Académie ; tant que vous y êtes, un bandeau jaune en haut vous rappelle que tout n’est qu’entraînement.
- **État du transfert** (agence uniquement) – ce qui est configuré et ce qui manque (envoi d’e-mails/SMS, données de facturation, canaux, téléphonie, téléphone navigateur, assistant IA, agent téléphonique IA, Stripe, Google, chat du site web, planificateur social, service – affectation, boîte de support, centre d’aide et tickets ouverts sans responsable –, migration HubSpot, marque blanche, domaines, OAuth, boîtes aux lettres, Supabase, Todoist, SaaS, sauvegardes, clés d’agence, appli Android avec téléphones associés), **qui a accès** (avec l’état 2FA) et **points ouverts** (admins sans 2FA, configuration obligatoire manquante, sites web en panne, tâches en retard). Il lit les points d’accès d’état existants – mots de passe, jetons et clés ne sont jamais affichés.
- **Manuel** – tout le guide complet sous forme de document (*Académie → Manuel*), pour l’impression ou « Enregistrer au format PDF ». La même version est disponible en Markdown dans [handbook.md](handbook.md) (allemand : [handbook.de.md](handbook.de.md)) ; dans l’appli, elle suit la langue de l’interface.
- **Guides dans l’appli** – à la fin de chaque visite, « Pour en savoir plus » mène au guide correspondant de `docs/`, directement dans l’appli (uniquement connecté ; les connexions clients ne voient que les guides sans détails de serveur).

<a id="getting-started"></a>
## Premiers pas

L’Académie est proposée là où vous en avez besoin :

- **Carte de bienvenue « Prêt en 10 minutes – démarrer l’Académie »** – sur la page d’accueil (tableau de bord et vue d’ensemble de l’agence) jusqu’à ce que la première visite (« Trouver ses repères ») soit terminée ; dans la démo toujours (tous les visiteurs partagent une seule connexion). ✕ la masque dans ce navigateur. Les nouvelles connexions la voient aussi en haut de la boîte de dialogue « Que voulez-vous faire ? » du mode simple – « Démarrer l’Académie » reprend les objectifs choisis et ouvre la visite.
- **« Apprendre » / « Démarrer la visite »** – dans les vues vides des zones principales (contacts, conversations, calendrier, formulaires, sites web et funnels, workflows, campagnes), dans l’en-tête de page du tableau de bord, de l’agence et des paramètres, et dans le bandeau de la démo (« Démarrer la visite guidée »). Le lien lance la visite qui correspond à la page ; s’il n’y en a pas, il ouvre l’Académie.
- **Menu d’aide « ? »** – tant que la première visite n’est pas terminée, il affiche « Apprendre : prêt en 10 minutes ».
- **Menu** – en mode simple, *Académie* fait partie des entrées fixes (à côté de tableau de bord, conversations, contacts, calendrier, tâches).

Techniquement : `web/src/tour/learn.tsx` (petit, ne charge le moteur de visites qu’au clic ; `Empty` a la propriété `learn` pour cela) et `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Utiliser l’Académie

- **Suivant / Retour** feuillettent la visite, **Passer** saute au chapitre suivant dans le guide complet (sinon cela termine la visite), **✕** ou **Échap** met en pause – votre progression est conservée. Si une boîte de dialogue est ouverte, Échap ferme d’abord la boîte de dialogue.
- Les étapes avec 👉 vous attendent : pour un clic, une saisie, un changement de page ou un message de réussite (« Enregistré »). « Suivant » fonctionne toujours.
- **Faites-le pour moi** remplit un exemple dans certaines étapes (p. ex. un nom) – seulement pour des saisies anodines, jamais pour envoyer ou supprimer.
- Sur mobile, l’explication apparaît comme une barre en bas ; le menu s’ouvre de lui-même pour la visite si nécessaire.
- Les connexions clients ne voient que les visites et étapes des zones qu’elles peuvent utiliser ; les visites et étapes d’agence seulement les admins.

<a id="for-developers"></a>
## Pour les développeurs

- Les visites sont de simples données dans `web/src/tour/content/*.ts` (types dans `web/src/tour/types.ts`), le moteur est dans `web/src/tour/engine.tsx`, la page dans `web/src/pages/Academy.tsx`, le serveur dans `server/modules/academy.ts`.
- Une étape pointe vers un élément via `data-tour="key"` (sur `Link`, `Field`, `Stat`, `Check` et `Empty` via la propriété `tour`). Disponibles automatiquement : `nav-<route>` (menu), `tab-<key>` (chaque onglet), `page-head` / `page-title` / `page-actions` (en-tête de page), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. N’ajoutez que des attributs, ne modifiez jamais la mise en page.
- Types d’étapes : `info`, `click` (continue après un clic sur l’élément), `navigate` (`to` : route ; `to: 'forms/'` = n’importe quelle sous-page), `fill` (attend une valeur ; pour une liste de sélection, l’option de `demo.fill`), `wait` (`toast`, `appear` ou `route`). `route` ouvre la page avant l’étape, `optional` autorise un élément manquant (`missing` l’explique alors), `admin`/`perm` masquent des étapes, `demo` est « Faites-le pour moi ».
- `tests/academy.test.ts` vérifie que chaque cible existe comme `data-tour` dans le code, que routes et onglets sont réels, que les liens de guides pointent vers des titres existants et que `docs/handbook.md` / `docs/handbook.de.md` sont à jour (avec une ligne anglaise dans `web/src/tour/handbook.en.ts` pour chaque texte). Les pages sont tous les `case '…':` dans `web/src/main.tsx` (aussi sans entrée de menu, p. ex. `properties`). Si des chapitres sont renumérotés, leurs ID changent – une migration dans `server/modules/academy.ts` reporte la progression enregistrée (voir `002-journey-service-chapter`). Après des modifications du guide complet, régénérez le manuel :

  ```
  npm run docs:gen
  ```

### API

| Méthode | Chemin | Objet |
| --- | --- | --- |
| GET | `/api/academy` | Progression par visite, visite en cours, entreprise d’entraînement |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}` – enregistrer la position ; `active` = en cours (continue après un rechargement) |
| DELETE | `/api/academy/tours/:id` | Réinitialiser une visite |
| DELETE | `/api/academy/active` | Plus aucune visite en cours |
| POST / DELETE | `/api/academy/sandbox` | Créer (avec données de démo) / supprimer l’entreprise d’entraînement – admins uniquement |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Guides de `docs/` (admins tous, connexions clients une sélection) |
