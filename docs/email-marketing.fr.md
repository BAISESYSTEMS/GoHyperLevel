[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · **Français** · [Português](email-marketing.pt.md) · [Italiano](email-marketing.it.md) · [Türkçe](email-marketing.tr.md) · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# E-mail marketing : tests, segments, modèles et délivrabilité

Des campagnes avec la profondeur de Klaviyo, ActiveCampaign ou Brevo – sans services supplémentaires. Tout se trouve sous **Campagnes** : l’onglet *Campagnes* (avec test A/B, relance et heure d’envoi dans le brouillon), *Segments*, *Galerie de modèles*, *Modèles*, *Délivrabilité* et *Liens de déclenchement*. Les pages se chargent séparément, de sorte que le reste de l’appli ne grossit pas.

- [Mode simple](#simple-mode)
- [Tests A/B](#ab-tests)
- [Relance des non-ouvreurs](#reminder-to-non-openers)
- [Envoyer au meilleur moment](#send-at-the-best-time)
- [Segments par comportement](#segments-by-behavior)
- [Campagnes WhatsApp avec modèles](#whatsapp-campaigns-with-templates)
- [Panier abandonné](#abandoned-cart)
- [Galerie de modèles](#template-gallery)
- [Délivrabilité](#deliverability)
- [Centre de préférences dans le pied de page](#preference-center-in-the-footer)
- [API REST et MCP](#rest-api-and-mcp)
- [Pour les développeurs](#for-developers)

<a id="simple-mode"></a>
## Mode simple

En [mode simple](theming.md#einfach-modus), le brouillon de campagne n’affiche que nom, canal, objet, contenu, liste intelligente,
tags, test et envoi. Sous **Plus de champs** se trouvent : nom de l’expéditeur et *Le texte est du HTML*, segment ainsi que « Avec l’un de ces
tags »/« Sans tags », **Test A/B et relance des non-ouvreurs** et **Heure d’envoi par contact et vitesse**. Chaque zone
s’ouvre d’elle-même dès que quelque chose y est défini. Dans le concepteur d’e-mails, couleurs, espacements, alignement et
aspect des boutons d’un bloc, d’une section et de l’e-mail entier se trouvent sous **Apparence** (ouvert dès que quelque chose diffère de la
valeur par défaut). Le mode pro montre tout comme avant.

<a id="ab-tests"></a>
## Tests A/B

Dans le brouillon d’une **campagne e-mail** → carte **Test A/B** → *Tester l’objet ou le contenu*.

| Réglage | Signification |
| --- | --- |
| Variantes | A (l’original) et 1 à 3 autres. Chaque variante a un **objet**, facultativement un **nom d’expéditeur** (l’adresse reste la même) et facultativement **son propre contenu** (dans le concepteur d’e-mails ; *Concevoir son propre contenu* part d’une copie de l’original). Une variante doit différer de l’original par quelque chose. |
| Groupe de test | 5 à 50 % des destinataires (20 % par défaut), répartis également entre les variantes. Les groupes sont aléatoires mais reproductibles (le même brouillon donne la même répartition). Chaque variante a besoin d’au moins 2 destinataires, sinon la campagne part vers tout le monde sans test (la raison est indiquée dans le résultat). |
| Gagnant selon | **Ouvertures** (personnes), **clics** ou **chiffre d’affaires** (factures payées du contact dans les 14 jours après l’e-mail). La comparaison se fait par destinataire, pas sur le nombre brut. Les ouvertures par machine (Apple Mail, proxy d’images de Gmail, scanners) ne comptent jamais. |
| Temps d’attente | 1 heure à 14 jours (24 heures par défaut). |

**Déroulement :** à l’envoi, les e-mails de test partent vers le groupe de test et tous les autres destinataires attendent (statut *en attente du gagnant*, la campagne affiche *Test A/B en cours*). Après le temps d’attente, le serveur détermine le gagnant et l’envoie à tous ceux qui attendaient. En cas d’égalité, la mesure suivante décide (clics, puis ouvertures), puis la plus petite lettre ; sans un seul événement, l’original part.

**Résultat :** dans la campagne, la carte *Test A/B : résultat* montre pour chaque variante envoyés, ouverts, cliqués, acheteurs, chiffre d’affaires et une évaluation par rapport à l’original (« nettement meilleur », « pas de différence nette », « trop tôt », probabilité d’être meilleur). Pendant que le test attend, vous pouvez **déterminer le gagnant tout de suite** (automatiquement, ou fixer une variante avec « Envoyer B »). Ensuite, la décision est définitive. Dans le brouillon, *Test* envoie une variante précise à un contact de test si vous le souhaitez.

<a id="reminder-to-non-openers"></a>
## Relance des non-ouvreurs

Carte **Relance des non-ouvreurs** dans le brouillon (ou plus tard sur une campagne en cours ou envoyée) : nouvel **objet**, délai (1 heure à 30 jours, 72 heures par défaut après la fin de l’envoi), facultativement un autre nom d’expéditeur.

- Sont relancés ceux qui ont reçu l’e-mail et **ne l’ont pas ouvert ni cliqué en tant que personne**. Un programme de messagerie qui charge les images en arrière-plan ne compte pas comme une ouverture – ces lecteurs ne sont donc pas ignorés par erreur.
- La relance devient une campagne à part entière (marquée *Relance* dans la liste). Elle ne part qu’une seule fois et ne relance pas de nouveau. Quiconque s’est désabonné entre-temps, a activé « Ne pas déranger » ou retiré son consentement est ignoré, comme pour toute campagne.
- Sur une campagne dont l’envoi est terminé, il y a aussi **Envoyer aux non-ouvreurs maintenant**. Sans non-ouvreurs, aucune relance n’est créée (la raison est indiquée dans la carte).

<a id="send-at-the-best-time"></a>
## Envoyer au meilleur moment

Sous *Envoi* → **Heure d’envoi** → *Au meilleur moment par contact*. Dans les 24 heures, chaque contact reçoit l’e-mail à l’heure où il ouvre d’habitude ses e-mails.

- La base, ce sont les **ouvertures par des personnes** (table `email_events`, pas d’ouvertures par machine) des derniers mois – par contact une répartition horaire dans le fuseau horaire du projet, lissée sur les heures voisines (une seule ouverture à 3 h du matin ne fait pas un meilleur moment).
- **Repli :** les contacts sans données propres reçoivent l’heure la plus populaire de tout le projet, et sans aucune donnée l’*heure d’envoi par défaut* (*Délivrabilité → Paramètres*, 10 h par défaut).
- L’envoi est étalé avec un décalage fixe en minutes, différent pour chaque contact (pas de ruée à l’heure pile). Celui qui est déjà dans son heure reçoit l’e-mail immédiatement ; tous les autres à la prochaine heure correspondante, au plus tard après 24 heures. L’heure est calculée une fois au départ (pour les tests A/B quand le gagnant est envoyé).
- *Afficher la répartition* montre au préalable combien de destinataires tombent sur quelle heure et combien de données existent. Les changements d’heure d’été sont pris en compte par mois ; en milieu de mois, une heure peut être décalée.
- Peut être combiné avec la planification (*Planifié pour*) et avec le plan de montée en charge.

<a id="segments-by-behavior"></a>
## Segments par comportement

**Campagnes → Segments** (REST : `/api/segments`). Un segment est une audience enregistrée composée de **conditions**, combinées par *toutes* (ET) ou *au moins une* (OU) – les groupes peuvent être imbriqués jusqu’à 4 niveaux (60 conditions au plus), et chaque condition et chaque groupe peut être inversé avec *non*. En bas, le segment montre **en direct** combien de contacts correspondent, avec des exemples.

| Condition | Exemple |
| --- | --- |
| Comportement e-mail | a ouvert / cliqué / n’a pas ouvert / a reçu – n’importe quelle campagne ou une précise, dans les N derniers jours |
| Achat | a acheté (un produit précis) / n’a pas acheté, dans les N derniers jours |
| Page visitée | la page d’entrée d’une visite contient `/preise`, dans les N derniers jours (depuis le suivi des visiteurs de l’[attribution](growth.md) : funnels, sites web, liens avec UTM) |
| Formulaire | a envoyé / n’a pas envoyé un formulaire précis |
| Tag, champ de contact | tag présent ; le champ est / contient / commence par / est vide / supérieur à / avant une date …, aussi les champs personnalisés |
| Consentement | le consentement pour e-mail, SMS ou WhatsApp existe / manque (le verdict de la barrière d’envoi) |
| Dernière activité, créé | dans les N derniers jours / il y a plus de N jours ; jamais actif |
| Intérêt pour les e-mails | actif dans les N derniers jours / n’ouvre jamais bien qu’au moins X e-mails soient arrivés |
| Vérification d’adresse, Ne pas déranger | l’adresse est OK / risquée / invalide / non vérifiée ; a « Ne pas déranger » |
| Autre segment | est membre d’un autre segment enregistré |

**Démarrages rapides** dans la boîte de dialogue : *A cliqué mais n’a pas acheté*, *Pas ouvert depuis longtemps*, *Nouveau sur la liste*, *A visité la page des prix, n’a pas acheté*, *Lecteurs actifs*.

**Les utiliser :**
- **Dans les campagnes :** carte *Destinataires* → *Segment (comportement)*. Le segment est combiné aux tags et à la liste intelligente (tout doit s’appliquer). La barrière d’envoi s’applique comme toujours : consentement, « Ne pas déranger » et vérification d’adresse passent toujours en premier.
- **Dans les workflows :** déclencheurs **Un contact entre dans un segment** et **… quitte un segment** (`segment.entered`, `segment.left`). Pour cela, activez *Surveiller les entrées et sorties* sur le segment ; l’appartenance est recalculée toutes les 5 minutes. À l’activation (et après une définition modifiée), les membres d’aujourd’hui sont seulement notés et ne déclenchent rien.
- *Démarrer une campagne* crée tout de suite un brouillon à partir du segment ; *Voir les contacts* liste les membres.

Un segment ne peut pas être supprimé tant qu’il est utilisé par un brouillon, une campagne planifiée ou en cours, un workflow actif ou un autre segment. S’il est tout de même retiré, une campagne n’atteint personne avec lui (jamais tout le monde).

<a id="whatsapp-campaigns-with-templates"></a>
## Campagnes WhatsApp avec modèles

Canal **WhatsApp** dans la campagne. Ce qui est envoyé est un **modèle approuvé** par Meta (la connexion et les modèles viennent de *Paramètres → Canaux*, voir [meta-channels.md](meta-channels.md)). Les valeurs des variables du modèle peuvent contenir des champs de fusion (`{{contact.first_name|du}}`).

- Le serveur lit la **catégorie** chez Meta ; elle ne vient jamais du navigateur. Les modèles **Marketing** sont de la publicité : seuls les contacts avec un **consentement WhatsApp** valide reçoivent le message (la [barrière d’envoi](consent.md)). Les **modèles de service (Utilitaire)** n’exigent pas de consentement publicitaire – « Ne pas déranger » et les numéros manquants restent toutefois exclus. Les **modèles de code à usage unique (Authentification)** ne peuvent pas être envoyés comme campagne.
- Les modèles manquants ou non approuvés, les variables non remplies et une connexion manquante sont refusés avant l’envoi avec un message clair. Le nombre de destinataires montre combien sont ignorés faute de consentement.
- Vitesse, planification et segments s’appliquent comme pour l’e-mail ; test A/B, relance et heure d’envoi n’existent que pour l’e-mail.

<a id="abandoned-cart"></a>
## Panier abandonné

Déclencheur **Paiement abandonné (panier abandonné)** (`checkout.abandoned`) et modèle de workflow **Série panier abandonné** (*Automatisations → Nouveau workflow*).

- Stripe signale `checkout.session.expired` quand une page de paiement non réglée expire après 24 heures. **Activez cet événement dans le webhook Stripe** (voir [stripe.md](stripe.md)). Seuls les achats de produits de ce projet sont pris en compte, pas les liens de facture.
- Le contact est reconnu par son adresse e-mail (depuis le paiement ou le lien d’achat). Les adresses inconnues ne créent un contact que si *Délivrabilité → Paramètres → Panier abandonné* l’autorise – par défaut : non. Celui qui a acheté le produit entre-temps ne reçoit rien.
- L’**e-boutique** ([store.md](store.md#abandoned-carts)) signale aussi `checkout.abandoned` : un panier avec une adresse e-mail et sans commande payée après le délai défini (60 minutes par défaut). `{{event.recovery_url}}` mène alors au paiement avec le panier, `{{event.source}}` vaut `store`.
- Le contact reçoit le tag `warenkorbabbruch` (l’achat le retire de nouveau). L’événement contient `{{event.product_name}}`, `{{event.recovery_url}}` (lien vers la page d’achat), `{{event.amount_cents}}` et `{{event.currency}}`.
- Le modèle envoie trois e-mails de la galerie de modèles (E-commerce : *Warenkorb: du hast etwas vergessen* (« Panier : tu as oublié quelque chose »), *noch unsicher?* (« encore hésitant ? »), *letzte Erinnerung* (« dernier rappel »)) après 0, 2 et 5 jours. Après chaque attente, un objectif vérifie si le tag est toujours là ; celui qui a acheté entre-temps quitte la série. Les e-mails publicitaires exigent ici aussi un consentement valide.

<a id="template-gallery"></a>
## Galerie de modèles

**Campagnes → Galerie de modèles** : 60 modèles allemands prêts à l’emploi et adaptatifs dans 13 catégories – Newsletter, Offre et réduction, Bienvenue, Événement et invitation, Webinaire, Cours et formation, Facture et paiement, Fêtes et saisons, B2B et ventes, Coach et conseil, Artisanat et services, E-commerce, Retour d’expérience et réactivation.

- **Recherche** dans le nom, la description et les mots-clés (tolérante aux trémas : « gruesse » trouve « Grüße ») ; les nombres sur les catégories appartiennent à la recherche.
- Un clic ouvre l’**aperçu** (ordinateur et smartphone, avec des données d’exemple). *Créer une nouvelle campagne avec* ou *Enregistrer comme modèle personnel* (apparaît sous *Modèles*). Dans le brouillon de campagne, *Choisir dans la galerie* reprend le modèle dans la campagne en cours (facultativement avec l’objet du modèle).
- Les modèles sont des conceptions tout à fait ordinaires du [concepteur d’e-mails](email-builder.md) : vous pouvez tout modifier ensuite. Ils ont un texte d’aperçu, un pied de page avec adresse et lien de désabonnement, un contraste suffisant et de grandes zones tactiles. *Sie* / *du* (vouvoiement/tutoiement) et *Service* (facture, commande – pas de publicité) sont indiqués sur le modèle.

<a id="deliverability"></a>
## Délivrabilité

**Campagnes → Délivrabilité** (la vérification de SPF, DKIM et DMARC du domaine d’expéditeur se trouve dans [deliverability.md](deliverability.md)).

**Réputation.** Taux de rebonds, de plaintes et de désabonnements des e-mails de campagne – au total, **par campagne, par domaine de destinataire et par semaine** (30 jours à 1 an) :

| Valeur | Avertissement à partir de | Critique à partir de |
| --- | --- | --- |
| Rebonds | 2 % | 5 % |
| Plaintes pour spam | 0,1 % | 0,3 % |
| Désabonnements | 0,5 % | 1 % |

En dessous de 100 e-mails envoyés, les taux ont peu de sens (« trop peu de données ») ; seules plusieurs plaintes avertissent tôt. Chaque avertissement dit quoi faire. Les désabonnements sont attribués au dernier e-mail de campagne que le contact a reçu dans les 7 jours précédents. L’avertissement apparaît aussi dans la campagne et dans la fenêtre d’envoi.

**Plan de montée en charge.** Les nouveaux domaines d’expéditeur ont besoin de temps. Le plan (*Doux* environ 6 semaines à partir de 20 e-mails/jour, *Standard* environ 4 semaines à partir de 50, *Rapide* environ 2,5 semaines à partir de 100) limite les **e-mails de campagne par jour** et relève la limite chaque jour jusqu’au fonctionnement normal. Les campagnes s’y tiennent à l’envoi ; ce qui ne rentre plus part le lendemain, et les contacts qui ont ouvert des e-mails le plus récemment passent en premier. Si les valeurs deviennent critiques, **la limite est divisée par deux**. *Pause* lève la limite jusqu’à la reprise.

**Hygiène de la liste.**
- **Soft bounces répétés :** à partir de 3 (réglable 2–10) échecs de distribution consécutifs (90 jours), l’adresse est mise sur « Ne pas déranger » – automatiquement toutes les heures ou d’un clic (*Tout exclure*).
- **Segment de désengagement :** contacts qui reçoivent des e-mails depuis N mois (6 par défaut) mais n’ouvrent ni ne cliquent jamais, dans un segment créé automatiquement *Désengagement : pas ouvert depuis longtemps* – facultativement aussi avec le tag `inaktiv`. Envoyez d’abord un e-mail de réactivation, puis nettoyez.

**Vérification d’adresse.** Vérifie l’orthographe, si le domaine peut recevoir des e-mails (**MX**, avec un enregistrement A en repli, « null MX » = invalide), les **domaines jetables**, les **adresses de rôle** (`info@`, `support@` …) et suggère une correction pour les fautes de frappe dans les domaines connus (`gmial.com`). Résultat : *OK*, *risquée* (arrive, mais mauvais pari) ou *invalide* (rebondit). Les nouveaux contacts sont vérifiés en arrière-plan ; les campagnes écartent les adresses invalides (réglable aussi pour les adresses jetables et de rôle). Une panne DNS ne rend jamais une adresse invalide. *Taguer les invalides* leur donne le tag *E-Mail prüfen* (« vérifier l’e-mail ») ; *Vérifier les adresses à la main* teste jusqu’à 200 adresses immédiatement. Les requêtes DNS ne tournent que sur le serveur en marche (les tests et exécutions hors ligne vérifient l’orthographe et les listes de mots).

**Réglages :** limite de soft bounces, exclusion automatique, mois jusqu’à « inactif », règles de la vérification d’adresse, heure d’envoi par défaut, panier abandonné pour adresses inconnues.

<a id="preference-center-in-the-footer"></a>
## Centre de préférences dans le pied de page

Le [centre de préférences](consent.md) (choisir des sujets et des canaux au lieu de se désabonner complètement) est lié automatiquement dans les e-mails de campagne **à côté de « Se désabonner »** tant que *Paramètres → Consentement → Les e-mails publicitaires lient la page des préférences* est activé. Dans le concepteur, le texte du lien peut être modifié dans le bloc de pied de page (*Lien des préférences*) ; si vous définissez votre propre lien avec `{{preferences_url}}`, vous n’en recevez pas un second. Le lien de désabonnement reste dans tous les cas ; le suivi ne redirige aucun des deux liens.

<a id="conditional-content"></a>
## Contenu conditionnel

Dans chaque e-mail, SMS, message de workflow et document avec variables, vous pouvez lier des sections à des conditions – dans le concepteur d’e-mails, écrivez-le simplement dans un bloc de texte :

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Opérateurs :** `==`, `!=`, `contains`/`enthält` (le texte contient), `has`/`hat` (la liste contient – p. ex. tags), `>`, `>=`, `<`, `<=` (nombres) ; sans opérateur, le champ doit seulement être rempli, `not`/`!` devant l’inverse. La casse n’a pas d’importance. Un opérateur en toutes lettres est précédé d’une espace (`contact.tags has "VIP"`, pas `contact.tagshas "VIP"`).
- Les blocs peuvent être imbriqués et avoir `{{else}}` ; un bloc incomplet reste tel quel (le message ne casse jamais). Les modèles de plus de 2 millions de caractères ne sont pas évalués et partent inchangés.
- Sur les sites web, il existe la même chose avec les paramètres du lien : `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Techniquement : `services/template-conditions.ts` (analyseur, pur, linéaire : un scanner de balises écrit à la main au lieu d’une regex avec retour arrière, de sorte qu’un modèle forgé ne puisse pas bloquer le serveur), branché via `templatePass` dans `core/template.ts` par `modules/template-conditions.ts` ; tests dans `tests/gaps-sites-marketing.test.ts` et `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## API REST et MCP

| Point d’accès | Objet |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Résultats du test A/B (variantes, taux, évaluation, statut) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Déterminer le gagnant maintenant (automatiquement sans `key`), pendant que le test attend |
| `POST/DELETE /api/campaigns/:id/resend` | Configurer la relance des non-ouvreurs (`{subject, after_hours, sender_name?, now?}`) ou la supprimer |
| `GET /api/campaigns/:id/sto` | Répartition des heures d’envoi pour la sélection actuelle de destinataires |
| `PATCH /api/campaigns/:id` | en plus `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}` ; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segments ; `count` compte une définition non enregistrée `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galerie de modèles |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Plan de montée en charge (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Taux par campagne, domaine, semaine avec seuils et avertissements |
| `GET/PUT /api/deliverability/settings` | Réglages pour hygiène, vérification d’adresse, heure d’envoi, panier abandonné |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Soft bounces et désengagement |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Vérification d’adresse |

Outils MCP : `ghl_campaign_ab_results` (résultat A/B et relance), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (lister, chercher, reprendre un modèle), `ghl_deliverability_report`. Autorisations : zone *Campagnes* ; segments et galerie peuvent être consultés par tous ceux qui ont un accès en lecture.

<a id="for-developers"></a>
## Pour les développeurs

Logique et base de données sont séparées, chaque fonction a son propre module – aucune fonction ne vit dans `server.ts` ni dans l’état.

| Fichier | Contenu |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Configuration, répartition, gagnant (pur) et les chiffres de la base de données |
| `server/services/mk-sto.ts` | Répartition horaire, lissage, meilleur moment, heure d’envoi par contact |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Valider la définition, la traduire en **une** condition SQL, compter, surveiller |
| `server/services/campaign-run.ts` | Boucle d’envoi : audience, répartition, limite de montée en charge, heure d’envoi, WhatsApp, gagnant, relance |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Délivrabilité |
| `server/services/mk-whatsapp.ts` | Vérification du modèle WhatsApp d’une campagne |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Modèles (blocs de construction, thèmes, 60 conceptions), recherche, aperçu |
| `server/modules/mk-abandoned.ts` | Déclencheur `checkout.abandoned` via `app.services.stripeTaps` et le modèle de workflow |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Interface (segments, galerie et délivrabilité ne sont chargés qu’à l’ouverture de l’onglet) |

**Chaque destinataire exactement une fois :** avant l’envoi, le destinataire est réservé (statut *sending*) ; une seconde exécution d’envoi simultanée – « Envoyer » et le planificateur – le saute. Une campagne n’est terminée que lorsque rien n’attend et que plus rien n’est en vol. Un message qui était en vol pendant un redémarrage du serveur n’est pas répété (le fournisseur l’a peut-être déjà accepté) : après 30 minutes, il apparaît dans la liste comme *Erreur* avec « Versand unterbrochen » (« envoi interrompu »).

Tests : `tests/mk-*.test.ts` (gagnant A/B, relance, heure d’envoi, segments et comptage, panier abandonné, limites de montée en charge, seuils, vérification d’adresse, WhatsApp, galerie, lien des préférences) et isolation des locataires dans `tests/tenant-isolation.test.ts` (jeux de données dans `tests/security-fixtures.ts`).
