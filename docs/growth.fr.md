[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · **Français** · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Croissance : attribution, affiliés et rapports publicitaires

Trois modules qui fonctionnent ensemble :

- **Attribution** – d’où viennent les leads, les clients et le chiffre d’affaires (UTM, gclid/fbclid, référent, page d’entrée), premier et dernier point de contact sur le contact, rapport par source/campagne/funnel. Sans Google Analytics, sans Meta Pixel : tout passe par votre propre serveur.
- **Gestionnaire d’affiliés** – les partenaires font la promotion avec leur propre lien (`?ref=<code>`), gagnent une commission sur les ventes et voient leurs chiffres dans un petit espace partenaire.
- **Rapports publicitaires** – dépenses, clics et leads de Meta Ads et Google Ads (en lecture seule, chaque jour), reliés à l’attribution en coût par lead (CPL) et ROAS. Facultativement, l’API Conversions renvoie à Meta les leads et les achats.
- **Gestionnaire de publicités** – créez des campagnes pour Meta et Google Ads directement dans HyperLevel (en pause, avec vérification et confirmation), gérez-les et récupérez comme contacts les leads des publicités à formulaire. Le gestionnaire définit automatiquement les paramètres UTM, les chiffres apparaissent dans le même rapport publicitaire – voir [docs/ads-manager.md](ads-manager.md).

Menu : **Attribution** (sous *Marketing*) et **Affiliés** (sous *Revenus*). Autorisations : le rapport relève de la zone *Tableau de bord*, le suivi et les réglages des comptes publicitaires de *Paramètres*, les affiliés de *Factures et produits*.

## Attribution

<a id="what-is-captured"></a>
### Ce qui est capturé

| Où | Comment |
| --- | --- |
| Pages de funnel et de site web | À chaque requête, le serveur lit les paramètres UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), les ID de clic (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), le code d’affilié (`ref`) et le référent. La page reçoit un jeton de visiteur signé que transmettent les formulaires, les réservations de rendez-vous intégrées, les liens d’achat et le chat en direct. |
| Liens d’achat `/buy/…` | comme les pages de funnel ; le jeton traverse Stripe Checkout jusqu’à l’achat |
| Formulaires `/f/…` | les paramètres UTM de la page où se trouve le formulaire |
| Réservation de rendez-vous, chat en direct | jeton ou adresse de la page sur laquelle tourne la réservation ou le chat |
| autres sites web (WordPress et cie) | avec le script sous *Attribution → Suivi et comptes publicitaires* (voir plus bas) |

Sans UTM : ID de clic → source de la plateforme publicitaire (`google / cpc`, `facebook / social` …), moteur de recherche connu → `organic`, réseau social → `social`, autre site web → `referral`, rien du tout → `(direkt)`. Un lien d’affilié sans UTM apparaît comme `affiliate / affiliate`.

Sur le **contact** (carte *Origine*), vous trouvez le premier et le dernier point de contact avec campagne, funnel et heure, et en dessous tout l’historique. Le « dernier contact » est la dernière visite *non directe* avant la conversion (quelqu’un qui vient d’abord via Google puis tape l’adresse reste attribué à Google).

<a id="report"></a>
### Rapport

*Attribution → Rapport* : période (avec 7/30/90 jours et « Année »), regroupé par **source**, **source / support**, **campagne** ou **funnel**, attribué selon le **premier** ou le **dernier contact**. Par ligne : nouveaux leads (contacts créés dans la période), affaires gagnées avec valeur (selon le jour où elles ont été gagnées), clients payants et chiffre d’affaires (factures payées y compris Stripe, selon la date de paiement). **CSV** télécharge le tableau (avec BOM, s’ouvre dans Excel avec les trémas intacts).

Les contacts sans données (import, manuel, sans consentement) apparaissent comme `(unbekannt)`.

<a id="filtering-contacts--smart-lists"></a>
### Filtrer les contacts et listes intelligentes

Dans **Contacts**, il existe (dès que des données existent) des filtres par source et campagne, sur le premier ou le dernier contact seulement ; `(ohne Herkunft)` montre les contacts sans données. « Enregistrer le filtre » crée une liste intelligente – les campagnes vers cette liste intelligente utilisent le même filtre. Via l’API : `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Paramètres UTM dans les publicités

- **Meta Ads** (publicité → *Paramètres d’URL*) : `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (compte → *Modèle de suivi*) : `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – le balisage automatique (`gclid`) peut rester activé en plus.

Pour les rapports publicitaires, `utm_campaign` doit correspondre au **nom de la campagne** ou à l’**ID de la campagne** (la casse n’a pas d’importance).

<a id="embedding-other-websites"></a>
### Intégrer d’autres sites web

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

Le script (prêt à copier sous *Suivi et comptes publicitaires*) signale la visite à `/api/public/attribution/<locationId>/touch`, n’enregistre le jeton qu’avec consentement dans un cookie propre sur **ce** site web, et l’ajoute aux liens et iframes vers les formulaires (`/f/`), les réservations de rendez-vous (`/book/`) et les liens d’achat (`/buy/`) ; le chat en direct le lit aussi.

Consentement depuis votre bannière de cookies :

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Consentement sur les pages de funnel

Pour des raisons de sécurité, les pages de funnel tournent dans un bac à sable – les scripts de la page n’y peuvent pas définir de cookies. C’est pourquoi :

- Cochez **« Afficher un petit avis propre avec ‹ Accepter / Non › sur les pages de funnel (seulement avec ‹ Seulement avec consentement ›) »** : un avis simple avec *Accepter / Non merci* en bas de chaque page de funnel (seulement dans le mode « Seulement avec consentement » et tant qu’aucun choix n’a été fait).
- ou votre propre bannière renvoie vers `<website>/pghl-consent?v=1` (oui) ou `?v=0` (non), facultativement avec `&r=/page` comme chemin de retour (seulement des chemins du même site web). Sur le domaine de l’appli, le chemin est `/p/<funnel>/pghl-consent`, pour les liens d’achat `/a/consent?v=1&r=/buy/…`.
- La **bannière de cookies de HyperLevel** (*Paramètres → Consentement et mentions légales → Bannière de cookies*, [docs/consent.md](consent.md#cookie-banner-cmp)) remplace le petit avis : si elle est activée, une **seule** bannière apparaît. Le cookie visiteur `pghl_vid` est défini quand *Statistiques* ou *Marketing* est autorisé ; le choix est enregistré dans le cookie `pghl_cmp` (avec `pghl_consent` comme forme courte) et journalisé.

<a id="settings"></a>
### Paramètres

*Attribution → Suivi et comptes publicitaires → Suivi* :

| Paramètre | Effet |
| --- | --- |
| Capturer l’origine | désactivé = rien n’est capturé |
| Cookie visiteur | **Seulement avec consentement** (par défaut), **Toujours** (seulement avec une base légale propre), **Jamais** |
| Durée de vie du cookie | 1–730 jours, 90 par défaut |
| Bannière d’avis | voir plus haut |

<a id="privacy-gdpr-tdddg"></a>
## Confidentialité (RGPD, TDDDG)

- **Pas de suivi tiers.** Aucun script tiers n’est chargé ; toutes les données sont dans votre base de données.
- **Cookie `pghl_vid` :** un ID aléatoire (sans nom, sans e-mail), first-party, `HttpOnly`, `SameSite=Lax`, durée de vie réglable. Il n’est **pas** techniquement nécessaire – selon l’art. 25 TDDDG (autrefois TTDSG), il exige un consentement. C’est pourquoi « Seulement avec consentement » est la valeur par défaut. Ne choisissez « Toujours » que si vous pouvez justifier correctement une autre base légale.
- **Cookie `pghl_consent` :** enregistre seulement le choix (oui/non), et est pour cela techniquement nécessaire.
- **Sans consentement**, rien n’est enregistré sur l’appareil : le jeton n’existe que dans la page qui a été ouverte. Si quelqu’un y envoie un formulaire, l’origine de *cette* visite est attribuée au nouveau contact (le visiteur envoie les données avec le formulaire). Les visites directes sans cookie ne laissent aucune trace.
- **Non, c’est non :** avec `pghl_consent=0` ou Global Privacy Control activé (`Sec-GPC: 1`, sans oui explicite), la visite n’est pas capturée du tout.
- **Minimisation des données :** page d’entrée et référent sont enregistrés sans la chaîne de requête (elle contient parfois des e-mails ou des jetons). Les visites qui ne sont pas devenues un contact sont supprimées par l’appli après l’expiration de la durée de vie du cookie. Les aperçus de liens et les robots sont ignorés.
- **Suppression :** quand un contact est supprimé, tout son historique d’origine disparaît avec lui (droit à l’effacement).
- **Politique de confidentialité**, formulation proposée : *« Nous enregistrons sur notre propre serveur quelle publicité ou quel site web vous a conduit à nous (paramètres de campagne, page référente, page d’entrée). Avec votre consentement (art. 6, par. 1, point a RGPD, art. 25, par. 1 TDDDG), nous définissons pour cela un cookie propre avec un identifiant aléatoire (durée de vie 90 jours). Les données ne sont pas transmises à des tiers. »* – plus les paragraphes sur l’API Conversions de Meta et le programme d’affiliation, s’ils sont utilisés.
- **API Conversions (Meta) :** transmet à Meta e-mail, téléphone et nom sous forme de hachage SHA-256, ainsi que l’ID de clic. C’est un transfert de données personnelles à Meta (États-Unis, responsabilité conjointe) et il exige un **consentement** et une mention dans la politique de confidentialité. Désactivé par défaut ; quand il est activé, seuls sont envoyés les contacts venus par des publicités Meta **et** dont le consentement « Suivi et cookies → Marketing » est confirmé (bannière de cookies ou enregistré à la main) – comme pour les conversions hors ligne de Google Ads. Sans consentement, la conversion apparaît dans la liste comme *bloquée*.
- **Conversions hors ligne (Google Ads) :** transmet à Google ID de clic (gclid/gbraid/wbraid), valeur et – avec les conversions améliorées pour les leads – e-mail et téléphone sous forme de hachage SHA-256. HyperLevel ne téléverse que les contacts dont le consentement « Suivi et cookies → Marketing » est confirmé (vérifié à l’événement et juste avant le téléversement) et les signale avec `consent.adUserData: GRANTED`. N’oubliez pas la mention dans la politique de confidentialité. Configuration : [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Les rapports publicitaires** ne lisent que des chiffres de campagne agrégés – aucune donnée personnelle.
- **Programme d’affiliation :** nom, e-mail et coordonnées bancaires des partenaires sont enregistrés pour le règlement (art. 6, par. 1, point b RGPD). Les partenaires ne voient jamais les noms ni les e-mails des clients qu’ils ont recommandés, seulement date, type et montant de la commission.

<a id="affiliate-manager"></a>
## Gestionnaire d’affiliés

<a id="setup"></a>
### Configuration

1. **Affiliés → Programmes → + Programme** :
   - **Commission** en pourcentage du chiffre d’affaires net ou comme montant fixe par vente,
   - **Compte :** dernier ou premier clic,
   - **Durée de vie du cookie** (âge maximal du clic à l’arrivée du lead ; le cookie visiteur lui-même suit l’attribution, réglez donc là la durée au moins aussi longue),
   - **Renouvellements d’abonnement** (commission récurrente oui/non),
   - **Paiement à partir de** (montant minimal), **période de rétention** (0 = approuver à la main, sinon automatiquement après N jours, p. ex. 14 pour le droit de rétractation),
   - **Lien cible** des liens partenaires (vide = votre premier funnel), inscription publique, activer immédiatement, conditions.
2. Partagez le **lien d’inscription** (`https://<domain>/affiliate/<program>/join`) ou créez les partenaires à la main sous *Affiliés → + Affilié*. Chaque partenaire est aussi créé comme contact avec le tag `affiliate`.
3. Les partenaires se connectent à l’**espace partenaire** `https://<domain>/affiliate/<program>` avec leur e-mail (lien de connexion valable 30 minutes, à usage unique, cookie propre – séparé des connexions admin et membre). Pour cela, l’envoi SMTP doit être configuré sous **Paramètres → E-mail et SMS** ; *Envoyer le lien de connexion* sur l’affilié l’envoie à la main.

Dans l’espace partenaire : lien et code personnels, clics, leads, ventes, commission ouverte/approuvée/versée, liste des commissions et des paiements, coordonnées de paiement propres (IBAN ou PayPal).

<a id="how-counting-works"></a>
### Comment fonctionne le comptage

- **Clic :** une requête vers une page de funnel/site web, un lien d’achat ou une page avec le script de suivi avec `?ref=<code>` d’un partenaire actif. Le même visiteur ou la même connexion ne compte qu’une fois par 24 heures ; les clics depuis la connexion avec laquelle le partenaire s’est connecté en dernier ne comptent pas. L’ID visiteur et le hachage de connexion d’un clic sont supprimés après deux jours ; le clic lui-même (page, référent, compté) reste pour les chiffres.
- **Lead :** le visiteur devient un contact (formulaire, rendez-vous, chat, achat) et a un clic partenaire dans la durée de vie du cookie. Recommandé une fois, recommandé pour toujours.
- **L’auto-recommandation** (même contact ou même e-mail que le partenaire) n’est pas comptée et apparaît dans l’activité.
- **Commission :** chaque facture payée d’un client recommandé – réglée à la main, payée via Stripe ou achetée via un lien d’achat – crée une commission (statut *ouverte*). Les renouvellements d’abonnement (abonnement Stripe, factures récurrentes) seulement si le programme l’autorise. Chaque facture ne compte qu’une fois.
- **Annulation, remboursement, avoir :** un remboursement Stripe (`charge.refunded`, abonnez-vous-y en plus dans le webhook Stripe), une facture annulée ou un **avoir / une correction de facture** pour la facture → une commission ouverte/approuvée est annulée, et pour un remboursement partiel ou un avoir partiel, elle est réduite proportionnellement (pour les avoirs en proportion du montant net crédité ; un avoir déjà établi avant le paiement compte dès la création de la commission). Si la commission a déjà été versée ou figure dans un paiement ouvert, elle reste telle quelle, et une **rétrofacturation** négative est créée, compensée avec le paiement suivant – jamais plus que ce qui a été versé. Un remboursement et un avoir pour le même argent ne comptent pas deux fois (la plus grande réduction s’applique). Une résiliation d’abonnement ne met fin qu’aux commissions futures.

<a id="approving-and-paying-out"></a>
### Approuver et payer

1. *Commissions* (filtre « Ouvertes ») → cocher → **approuver** (ou automatiquement via la période de rétention).
2. *Paiements* → **Créer des paiements** : regroupe toutes les commissions approuvées par partenaire dès que le total atteint le seuil de paiement.
3. Téléchargez le **CSV** (tous les paiements ouverts avec IBAN/PayPal) ou le **fichier SEPA** (`pain.001.001.03`, exécution le lendemain) et téléversez-le dans la banque en ligne. Le fichier SEPA utilise votre IBAN/BIC de **Paramètres → Factures** ; les partenaires PayPal ne figurent que dans le CSV.
4. Après le virement, cliquez sur **Versé** – les commissions apparaissent alors comme *versées*.

Aussi : *Avoir / correction* pour les saisies manuelles (aussi négatives), *Annuler* pour des commissions individuelles.

### Workflows

Déclencheurs **« Nouvel affilié »** (`affiliate.created`) et **« Commission créée »** (`affiliate.commission_created`) ; `contactId` est à chaque fois le contact du partenaire (p. ex. e-mail de bienvenue, « Vous avez gagné une commission »). Données : `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` ou `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Rapports publicitaires (Meta Ads et Google Ads)

*Attribution → Suivi et comptes publicitaires*. Toutes les clés sont enregistrées chiffrées et jamais renvoyées au navigateur. L’appli récupère chaque jour les 7 derniers jours (30 la première fois), car les plateformes corrigent les chiffres rétroactivement ; « Récupérer 30 jours » et « Récupérer maintenant » sont disponibles à tout moment.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Utilisateurs → Utilisateurs système* → créez un utilisateur système (le rôle Employé suffit), attribuez-lui le **compte publicitaire** (autorisation *Voir le compte publicitaire*).
2. *Générer un jeton* pour votre appli Meta avec l’autorisation **`ads_read`**, expiration « Jamais ».
3. Saisissez dans l’appli : **ID du compte publicitaire** (`act_1234567890` ou seulement les chiffres) et le **jeton**. « Tester la connexion » récupère les 7 derniers jours.

Ce qui est lu, c’est `GET /v23.0/act_<id>/insights` (niveau campagne, par jour) : dépenses, impressions, clics et leads (action `lead`). La version de l’API peut être modifiée au besoin via `api_version` dans `PUT /api/ads/accounts/meta`.

**API Conversions (facultatif) :** saisissez l’ID du pixel/jeu de données du Gestionnaire d’événements et cochez la case ; le jeton ci-dessus a alors aussi besoin d’un accès au jeu de données (ou vous saisissez un jeton CAPI distinct, Gestionnaire d’événements → Paramètres → *Générer un jeton d’accès*). Sont envoyés `Lead` (premier contact depuis un formulaire, un rendez-vous ou un chat) et `Purchase` (chaque facture payée, avec montant) comme `action_source: system_generated` avec e-mail/téléphone/nom hachés, `external_id` et – s’il existe – `fbc` issu du `fbclid`. Chaque conversion part exactement une fois (`event_id` `lead_<contact>` / `purchase_<invoice>`) ; avec le **code de test**, elles apparaissent sous *Événements de test*. La liste « Conversions envoyées » montre statut et erreurs. Confidentialité : voir plus haut.

### Google Ads

L’API Google Ads exige quatre choses – à configurer une fois, puis elle tourne :

1. **Jeton développeur :** Google Ads (compte administrateur/MCC) → *Outils → Centre API*. Pour vos propres comptes, l’accès « Explorer »/« Basic » suffit ; un jeton de test ne lit que des comptes de test.
2. **Client OAuth :** [Google Cloud Console](https://console.cloud.google.com) → créez un projet → activez l’*API Google Ads* → *API et services → Identifiants → ID client OAuth* (type « Application Web », URI de redirection autorisé `https://developers.google.com/oauthplayground`). Notez l’ID client et le secret client.
3. **Jeton d’actualisation** (sans formulaire de connexion propre, manuellement) : [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → icône d’engrenage → *Utiliser vos propres identifiants OAuth* → saisissez ID/secret client → à gauche, saisissez le scope `https://www.googleapis.com/auth/adwords` → *Authorize APIs* avec le compte Google qui a accès au compte publicitaire → *Exchange authorization code for tokens* → copiez le **jeton d’actualisation**. (Si l’écran de consentement OAuth est sur « Test », le jeton expire après 7 jours – passez-le à « En production ».)
4. **ID client** du compte publicitaire (`123-456-7890`, en haut à droite dans Google Ads) ; si l’accès passe par un compte administrateur, aussi son ID comme **ID du compte administrateur**.

Ce qui est lu, c’est `googleAds:searchStream` (API `v21`, modifiable via `api_version`) : coût, impressions, clics et conversions par campagne et par jour.

<a id="cpl-and-roas"></a>
### CPL et ROAS

*Attribution → Publicités : CPL et ROAS* : par campagne dépenses, clics, CTR, leads selon la plateforme, **leads dans le CRM** (contacts dont `utm_campaign` correspond au nom ou à l’ID de la campagne – pour les campagnes Meta avec source facebook/instagram, pour Google avec source google), **coût par lead** (dépenses ÷ leads CRM), **chiffre d’affaires** (factures payées de ces leads dans la période) et **ROAS** (chiffre d’affaires ÷ dépenses). Au-dessus, les dépenses par jour. Les leads comptent selon le dernier (par défaut) ou le premier contact, à votre choix.

## API

| Zone | Points d’accès |
| --- | --- |
| Attribution | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (mêmes paramètres), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}` ; filtre `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Affiliés | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Publicités | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Public | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, espace partenaire `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Outils MCP : `ghl_attribution_report` (leads, affaires, chiffre d’affaires par source/campagne/funnel) et `ghl_list_affiliates` (partenaires avec chiffres, sans coordonnées bancaires).
