[English](ios-web-app.md) · [Español](ios-web-app.es.md) · **Français** · [Português](ios-web-app.pt.md) · [Italiano](ios-web-app.it.md) · [Türkçe](ios-web-app.tr.md) · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad et pliables : la web-app installable

Il n’existe pas d’appli iOS native, c’est voulu : HyperLevel tourne sur iPhone et iPad comme **web-app depuis l’écran d’accueil** – sa propre fenêtre
sans barres de navigateur, une icône avec le nom et le logo de votre agence, des notifications push, un nombre sur l’icône, et des mises en page conçues pour
le téléphone, l’iPad (portrait, paysage, Split View, Stage Manager) et les pliables comme l’iPhone Duo. Pas d’App Store, pas de validation, pas
d’étape de build : une mise à jour est un déploiement.

| Élément | Ce que c’est | Où |
| --- | --- | --- |
| **Installation** | Balises meta d’écran d’accueil, icônes tactiles de toutes tailles, images de lancement pour chaque écran actuel d’iPhone/iPad/pliable en clair et en sombre, un manifeste avec `display: standalone` ; tout aux couleurs, au nom et au logo de votre agence | `web/index.html` (les lignes d’en-tête sont écrites au moment du build), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Guide d’installation** | Une feuille conviviale « Sur l’écran d’accueil » avec l’icône Partager dessinée, affichée quelques secondes après la connexion sur iOS (jamais dans l’appli installée), mémorisée par personne | `web/src/ios/InstallSheet.tsx`, aussi *Paramètres → Mon compte → iPhone et iPad* |
| **Push** | Web Push depuis l’appli installée (iOS/iPadOS 16.4+), un bouton explicite **Activer les notifications**, un appui sur une notification ouvre la bonne page | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Badge** | Le nombre de messages non lus sur l’icône de l’appli (API Badging) – défini par l’appli et par chaque message push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Mise en page téléphone** | Sous 600 px : une barre du bas (Accueil, Messages, Contacts, Tâches, Plus), un seul panneau à la fois, attentive au clavier | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Mise en page iPad / déplié** | À partir de 600 px : la barre latérale en rail ; à partir de 720 px : liste + fiche côte à côte (boîte de réception, contacts, tâches ; contacts seulement tant qu’un contact est ouvert – sinon le tableau complet), les affaires s’ouvrent en tiroir | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Clavier, stylet, pointeur** | ⌘K, ⌘N, ⌘/ (maintenir ⌘ pour la vue d’ensemble), Échap ; l’Apple Pencil écrit dans chaque champ (Scribble) ; états de survol avec un pointeur, pas de survol persistant après un appui | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Tout est construit à partir des éléments existants (service worker, Web Push, manifeste, personnalisation de marque) ; aucun nouveau service, aucun
réglage de l’auto-hébergeur et aucun paquet npm n’est nécessaire. Web Push et l’installation exigent **HTTPS** (un vrai certificat, ou `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Ce qui a été testé, et ce qui ne l’a pas été

Soyez clair là-dessus quand vous promettez quelque chose à des clients.

- **Testé dans ce dépôt :** la logique pure (détection, indice d’installation avec rejet, étapes push, badge, partage, clavier,
  classes de largeur, lecture du pli), le serveur (manifeste, icônes de marque et images de lancement dessinées par marque, le compteur du badge, charges
  utiles push), le service worker avec de faux caches (badge dans le push, clics de notification qui ne quittent jamais l’appli, changement
  d’abonnement, page hors ligne, taille du cache), les garde-fous CSS (dvh, champs de 16 px, accolades équilibrées), et les **mises en page dans Chromium sans interface
  avec des user agents iOS et les viewports de l’iPhone 15, de l’iPhone SE, de l’iPad Pro 12,9" (paysage et portrait), de l’iPad mini, du Split View
  (507 et 678 px) et de l’iPhone Duo (plié et déplié), en clair et en sombre** – `npm run ios:shots`. La même exécution **fait passer la
  fenêtre de 466×678 → 890×626 → 466×678 en une seule session et vérifie que la route, la page, la position de défilement, la boîte de dialogue ouverte, le menu ouvert, le texte
  saisi, la sélection et le focus survivent sans rechargement.**
- **Non testé sur du matériel :** un vrai iPhone, iPad ou iPhone Duo. Chromium n’est pas WebKit : les barres d’outils propres à Safari, le clavier
  à l’écran (il est simulé en réduisant le viewport visuel), l’installation sur l’écran d’accueil, le service push d’Apple et l’API Badging
  se comportent comme documenté par Apple mais n’ont pas été exécutés ici. Signalez tout écart avec l’appareil et la version d’iOS.

<a id="install"></a>
## Installation

1. Ouvrez HyperLevel dans **Safari** et connectez-vous (tout autre navigateur sur iOS/iPadOS 16.4+ peut aussi ajouter des web-apps ; un navigateur intégré à une appli comme
   celui d’Instagram ou de Gmail ne le peut pas – ouvrez le lien dans Safari).
2. Appuyez sur **Partager** (iPhone : la barre du bas, iPad : en haut à droite ; sur les iOS récents, il peut se trouver sous **⋯**), faites défiler, appuyez sur
   **Sur l’écran d’accueil**, laissez **Ouvrir comme web-app** activé, appuyez sur **Ajouter**.
3. Désormais, ouvrez HyperLevel depuis cette icône. Vous devez **vous reconnecter une fois** dans l’appli : Safari et l’appli de l’écran d’accueil ne
   partagent pas les cookies. La session dure ensuite aussi longtemps que votre connexion (le cookie a une durée de vie, il survit donc à la fermeture de l’appli).

La feuille apparaît d’elle-même quelques secondes après la connexion sur un iPhone ou un iPad dans un navigateur. *Compris* la masque
pendant deux semaines, la deuxième fois pendant deux mois, la troisième fois (ou *Ne plus afficher*) définitivement – mémorisé par personne sur cet
appareil. Elle ne s’affiche jamais dans l’appli installée, dans l’appli Android ni sur d’autres systèmes. Le même guide se trouve toujours sous
*Paramètres → Mon compte → iPhone et iPad*.

<a id="white-label"></a>
### Marque blanche

Le **nom, la couleur et le logo** de l’agence (*Agence → Branding*, ou l’image de marque propre d’un client sur son propre domaine) sont utilisés pour

- le manifeste (`name`, `short_name`, `theme_color`) et le `apple-mobile-web-app-title`,
- les **icônes tactiles** (120, 152, 167, 180 et 1024 px – opaques et pleine page, iOS arrondit lui-même les coins) et les icônes Android
  (192, 512 et un 512 maskable), dessinées sur le serveur dans la couleur de la marque avec le logo (un PNG/JPEG téléversé ou lié ; un SVG ou l’absence de
  logo donne la première lettre du nom),
- les **images de lancement** : l’icône de l’appli et le nom sur la couleur de fond propre à l’appli, en clair et en sombre, pour chaque écran listé dans
  `server/services/pwa-devices.ts`.

Sans changement d’image de marque, les icônes HyperLevel fournies sont utilisées (réduites à partir de `icon-1024.png`). Les images sont générées à la demande (quelques
millisecondes ; la plus grande image d’iPad environ 150 ms), conservées en mémoire et mises en cache par le navigateur pendant une heure.

> **iOS lit le nom, l’icône et l’image de lancement quand l’appli est ajoutée.** Après avoir modifié l’image de marque, retirez l’appli de
> l’écran d’accueil et ajoutez-la de nouveau pour voir le nouveau rendu.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notifications push sur iPhone et iPad

Ce qu’Apple exige, et comment HyperLevel y répond :

| Exigence | Dans HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 ou plus récent** | La page de paramètres le dit quand la version est plus ancienne (`push-flow.ts`). |
| L’appli doit être **sur l’écran d’accueil** (un onglet Safari n’a pas de `PushManager`) | `display: standalone` dans le manifeste ; la page de paramètres explique « D’abord ajouter à l’écran d’accueil » avec un bouton vers le guide. |
| L’autorisation ne peut être demandée **que depuis un appui** | *Paramètres → Mon compte → Notifications → **Activer les notifications*** : le premier `await` du gestionnaire de clic est `Notification.requestPermission()`. |
| **Chaque** push doit afficher une notification (les push silencieux font supprimer l’abonnement) | Le service worker en affiche toujours une – une notification générique quand la charge utile est illisible. |
| Un contact **VAPID** valide | L’adresse e-mail de l’admin, ou `PGHL_PUSH_CONTACT` (une adresse `mailto:` ou `https:`). Le point d’accès d’Apple `web.push.apple.com` est accepté. |

La page de paramètres guide les étapes : *D’abord installer* → *Activer les notifications* → *activé* (avec le choix de ce dont on veut être notifié
et un bouton de test) ; *bloqué* explique où se trouve l’interrupteur (iOS **Réglages → Notifications → HyperLevel**) ; *Reconnecter l’appareil*
apparaît quand iOS a l’autorisation mais que cet appareil n’est plus enregistré (il a remplacé l’abonnement, ou quelqu’un d’autre
s’est connecté). Le service worker se réabonne aussi de lui-même quand le service push remplace un abonnement (`pushsubscriptionchange`).

**Liens profonds depuis les notifications.** Un appui sur une notification ouvre ou met au premier plan l’appli installée et affiche la page concernée
(`/app/conversations/<id>`, `/app/tasks`, …) dans le bon sous-compte (`?loc=`). Seuls les chemins dans `/app` sont jamais ouverts ; tout le reste
mène à la page d’accueil.

<a id="the-number-on-the-app-icon"></a>
### Le nombre sur l’icône de l’appli

L’icône indique combien de messages sont non lus (tous les sous-comptes que vous pouvez voir, seulement si vous pouvez utiliser la boîte de réception ; le nombre de la barre du bas ne compte que le sous-compte à l’écran). Il est défini

- par l’appli chaque fois qu’elle passe au premier plan, après une navigation, et toutes les 90 secondes tant qu’elle est visible (`GET /api/app-badge`), et
- par le **service worker** à partir du nombre `badge` dans chaque message push – il est donc juste même quand l’appli est fermée.

Il disparaît à 0. iOS n’autorise un badge qu’après l’autorisation des notifications. Les navigateurs sans l’API Badging n’affichent simplement rien.

<a id="layouts"></a>
## Mises en page

La mise en page dépend de la **largeur de la fenêtre, jamais du user agent**, de sorte que le même code sert un téléphone, un iPad en Split View, une
fenêtre Stage Manager et un pliable qui s’ouvre.

| Largeur | Classe | Ce que vous obtenez | Appareils |
| --- | --- | --- | --- |
| moins de 600 px | compacte | barre du bas, menu en tiroir derrière **Plus**, liste **ou** fiche (avec *‹ Liste* / *‹ Tâches*) | iPhone (320–440 px), iPhone Duo plié (466), iPad Slide Over et Split View 1/3 (320–507) |
| 600 – 1023 px | moyenne | la barre latérale en rail d’icônes, toujours ; à partir de **720 px** liste et fiche côte à côte | iPad portrait (744–834), Split View 1/2 et 2/3, iPhone Duo déplié (626 à la verticale, 890 tenu en largeur), iPhone paysage |
| 1024 px et plus | étendue | la barre latérale complète (ou le rail choisi), trois colonnes dans la boîte de réception | iPad paysage, fenêtres Stage Manager, ordinateur |

Là où deux panneaux tiennent, le choix est une container query CSS sur la boîte elle-même (`MasterDetail.tsx`) : **boîte de réception** (vues | liste | conversation,
repliées pas à pas), **contacts** (liste | contact), **tâches** (liste | tâche avec titre, description, échéance et fait).
Une **affaire** s’ouvre en tiroir à droite pour que le pipeline reste visible. Plus étroit, les mêmes pages montrent un panneau à la fois.

**Clavier.** Le clavier à l’écran réduit le viewport visuel mais pas le viewport de mise en page sur iOS. `viewport.ts` mesure la
différence (`visualViewport`), définit `--vv-h`/`--kb-h` et `data-keyboard="open"` ; la coque suit alors la partie visible, la barre du bas
s’efface, les zones de saisie restent au-dessus des touches et un champ ciblé est amené dans la vue.

**Aspect natif.**

| Sujet | Ce qui est fait |
| --- | --- |
| Encoche, Dynamic Island, indicateur d’accueil | `viewport-fit=cover` et `env(safe-area-inset-*)` sur la coque, la barre du haut, la barre du bas, le tiroir, les boîtes de dialogue, les toasts et les boutons flottants. Le style de la barre d’état est `default` : elle reste lisible en clair et en sombre (`black-translucent` dessine toujours du texte blanc, qui disparaît sur un en-tête clair, et ne peut pas suivre le thème). |
| `100vh` | Chaque taille `vh` a un jumeau `dvh` juste après (gardé par un test) – la barre d’adresse et l’indicateur d’accueil bougent. |
| Zoom | Les champs font 16 px sur les écrans tactiles (iOS zoome sur les plus petits) ; le **zoom par pincement n’est pas bloqué** (accessibilité). `touch-action: manipulation` supprime le délai du double-appui. |
| Rebond | La page derrière ne rebondit jamais (`overscroll-behavior`) ; les zones défilantes rebondissent d’elles-mêmes. |
| Tirer pour actualiser | Dans l’appli installée, tirer une page vers le bas en haut la recharge (pas sur les pages avec leurs propres gestes : canvas, tableaux, wiki, éditeurs ; pas quand le clavier est levé). |
| Toucher | Cibles d’au moins 44 px ; pas de flash gris à l’appui mais un état appuyé ; pas de `:hover` persistant après un appui ; les boutons d’action qui apparaissaient au survol restent visibles. |
| Fichiers déposés | Un fichier déposé en dehors d’une zone de téléversement ne remplace plus l’appli par ce fichier. |

## iPad

- **Split View, Slide Over, Stage Manager :** toute largeur à partir de 320 px fonctionne, il n’y a aucune vérification d’appareil. Les classes ci-dessus changent
  pendant que vous faites glisser le séparateur ou redimensionnez la fenêtre ; rien ne se recharge et rien n’est perdu.
- **Clavier matériel :** ⌘K aller à, ⌘N l’action principale de la page (« + Contact », « + Opportunité » …), ⌘B barre latérale, ⌘Z annuler, ⌘⏎ envoyer/enregistrer, Échap ferme une
  boîte de dialogue, un menu ou la vue d’ensemble ; **⌘/** les montre tous, et **maintenir ⌘ une seconde** montre la liste courte (la superposition
  « maintenir ⌘ » du système n’est pas disponible pour les web-apps). La boîte de réception a ses propres touches (`?` les liste). L’ordre de tabulation suit la page.
- **Trackpad et souris :** états de survol et infobulles du rail, menus du clic droit là où ils existent sur ordinateur (le canvas),
  glisser-déposer des cartes de pipeline et de ticket et de fichiers dans les zones de téléversement (canvas, wiki, studio vidéo, médiathèque).
- **Apple Pencil :** champs standard, donc **Scribble** transforme l’écriture manuscrite en texte dans chaque champ ; le canvas dessine avec
  les Pointer Events et la **pression du stylet** (`pointerType: 'pen'`).
- **Feuille de partage :** les factures (*Partager* à côté de *Voir / PDF*) et les exports (rapports en CSV, le calculateur de bénéfice) passent par la feuille de
  partage du système dans l’appli installée – Mail, Messages, AirDrop, *Enregistrer dans Fichiers*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo et autres pliables

L’iPhone Duo est un iPhone pliable (2026). Les viewports CSS ci-dessous viennent de **tiers** (webmobilefirst.com, screensize.io)
qui disent qu’Apple n’avait pas encore publié de valeurs pour le navigateur – considérez-les comme des estimations ; **rien dans la mise en page n’en dépend** :

| État | Viewport (px CSS, 3×) | Classe | Mise en page |
| --- | --- | --- | --- |
| plié (5,4") | 466 × 678 | compacte | téléphone : barre du bas, un panneau |
| déplié (7,6"), tenu en largeur | 890 × 626 | moyenne | rail, liste + conversation côte à côte |
| déplié, tenu à la verticale | 626 × 890 | moyenne | rail, un panneau à la fois (sous 720 px) |

**Plier et déplier conservent votre place.** La classe de largeur est commutée sur `<html>` dans la même image que le redimensionnement ; les pages ne sont pas
remontées : route, position de défilement, boîte de dialogue ouverte, tiroir de menu ouvert, texte saisi, sélection et focus restent. Deux détails
y contribuent pour les panneaux qui n’existent que dans une seule mise en page : liste et fiche restent montées quel que soit celui qui est affiché (`MasterDetail`), et la position de lecture d’une
conversation – défilée par tout le fil quand elle est pliée et par la liste de messages quand elle est dépliée – est reportée comme part de la
hauteur de défilement (`viewport.ts`). `npm run ios:shots` vérifie tout cela sur un aller-retour 466×678 → 890×626 → 466×678.

**La charnière.** Si un navigateur la signale (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`),
`html` reçoit `data-segments="2"` et `--hinge-gap`, la boîte de réception aligne sa liste sur le premier segment et les boîtes de dialogue restent hors de l’espace.
Safari n’en publie rien aujourd’hui ; la mise en page n’en a pas besoin.

Des images de lancement et des icônes existent pour les deux écrans (`iphone-duo-folded`, `iphone-duo-open` dans `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Hors ligne et robustesse

- **Service worker** (`web/public/sw.js`) : la coque de l’appli n’est servie depuis le cache que lorsque chaque fichier qu’elle nomme est en cache (une coque à moitié en cache
  démarrerait une page blanche) ; les fichiers hachés ne sont mis en cache que s’ils sont ce que leur nom dit ; les réponses `/api` sont le repli
  hors ligne, **limité à 80 entrées par appareil** et vidé à la déconnexion ; une page propre (« Vous êtes hors ligne », mode sombre, zones de sécurité,
  *Réessayer*) apparaît quand il n’y a encore rien en cache.
- **Stockage sur iOS :** Safari supprime le stockage écrit par script d’un site après 7 jours sans visite ; **les applis ajoutées à l’écran d’accueil sont exemptées de
  ce plafond** (Intelligent Tracking Prevention de WebKit), mais iOS peut tout de même expulser du stockage quand le disque est plein. L’appli demande un stockage persistant
  (`navigator.storage.persist()`, iOS 17+), garde les caches petits et ne dépend jamais d’eux : un cache manquant, c’est un premier
  démarrage plus lent, pas une perte de données (tout vit sur votre serveur).
- **Garde de démarrage** (`web/public/boot-guard.js`) : si l’appli ne démarre pas en 10 secondes, elle remplace la page blanche par une page simple
  (ce qui s’est mal passé, *Recharger*, *Supprimer les données hors ligne*), dans les zones de sécurité, et le signale pour les utilisateurs qui ont autorisé les rapports d’erreurs.
- **Appareil photo et fichiers :** les champs de téléversement listent leurs types de fichiers (`accept="image/png,image/jpeg,…"`), de sorte qu’iOS propose *Photothèque*, *Prendre une
  photo* et *Fichiers* ; un attribut `capture` n’est volontairement pas défini – il forcerait l’appareil photo et masquerait la photothèque.
- **Cible de partage :** la Web Share Target API (recevoir des partages d’autres applis) n’est **pas disponible dans Safari**, donc le manifeste n’a pas de
  `share_target`. Le partage depuis HyperLevel fonctionne (voir plus haut).

<a id="deep-links-what-ios-allows"></a>
## Liens profonds : ce qu’iOS permet

- **Les notifications** ouvrent l’appli installée (voir plus haut).
- **Les liens dans les e-mails, messages et autres applis s’ouvrent dans Safari, pas dans l’appli installée.** iOS n’a ni Universal Links pour les web-apps de l’écran d’accueil
  ni capture de liens. Un lien vers `/app/…` montre la page dans Safari ; connectez-vous là, ou ouvrez l’appli depuis l’écran d’accueil
  et naviguez. (L’appli Android ouvre, elle, de tels liens.)
- **Dans l’appli**, les liens vers des pages hors du périmètre `/app` – une facture publique (`/i/…`), une page de réservation, un écran de consentement OAuth d’un
  autre fournisseur – s’ouvrent dans un petit navigateur intégré avec un bouton *OK*. C’est ainsi qu’iOS traite les liens hors périmètre ; connecter
  Google ou Microsoft depuis l’appli installée peut se terminer dans cette fenêtre – appuyez sur *OK* et rouvrez la page.

<a id="limits-compared-with-a-native-app"></a>
## Limites par rapport à une appli native

| | Web-app sur iPhone/iPad | Appli native |
| --- | --- | --- |
| Installation | Safari → Sur l’écran d’accueil (guidée) | App Store |
| Push | iOS 16.4+, appli installée, un appui pour autoriser ; pas de médias enrichis, pas d’actions sur l’écran verrouillé au-delà de deux boutons | tout ce qu’offre APNs, alertes critiques |
| Widgets, Siri/Raccourcis, Live Activities, extension de partage, Spotlight | **non** | oui |
| Travail en arrière-plan | aucun quand l’appli est fermée (les push réveillent brièvement le service worker) | background fetch, localisation, appels VoIP |
| Liens depuis d’autres applis | s’ouvrent dans Safari | les Universal Links ouvrent l’appli |
| Hors ligne | la coque et les dernières réponses | ce que l’appli enregistre |
| Appels téléphoniques | téléphone du navigateur tant que l’appli est ouverte ; pas de CallKit | CallKit |
| Haptique | non disponible | oui (volontairement omis) |
| Biométrie | les Passkeys (Face ID/Touch ID) fonctionnent pour la connexion | oui |
| Mises à jour | immédiates au prochain démarrage | via le store |

<a id="troubleshooting"></a>
## Dépannage

| Symptôme | Cause et correction |
| --- | --- |
| Pas de « Sur l’écran d’accueil » dans la feuille de partage | Navigateur intégré (Instagram, Gmail …) : ouvrez la page dans Safari. Les onglets de navigation privée sur d’anciennes versions d’iOS ne peuvent pas non plus l’ajouter. |
| Après l’installation, l’appli redemande la connexion | Safari et l’appli de l’écran d’accueil gardent des cookies séparés – connectez-vous une fois dans l’appli. |
| « Activer les notifications » n’est pas là | Vous êtes encore dans Safari : ouvrez HyperLevel depuis l’icône de l’écran d’accueil. iOS doit être en 16.4 ou plus récent. |
| La boîte de dialogue iOS n’est jamais apparue / « bloqué » | L’autorisation a été refusée une fois. iOS **Réglages → Notifications → HyperLevel** (ou le nom de l’appli) → autoriser. |
| La notification de test arrive mais pas les vraies | Les modes de concentration et *Notifications → Remise* les masquent ; vérifiez aussi le choix de ce dont on veut être notifié (*Mon compte*). |
| « Reconnecter l’appareil » | iOS a remplacé l’abonnement. Appuyez sur le bouton ; l’autorisation n’est nécessaire qu’une fois. |
| Pas de nombre sur l’icône | Les notifications doivent être autorisées ; 0 non lu n’affiche rien. Vérifiez *Mon compte → iPhone et iPad*. |
| Le nom ou l’icône est l’ancien | iOS le lit à l’ajout de l’appli : retirez l’appli et ajoutez-la de nouveau. |
| Écran blanc après une mise à jour | La garde de démarrage affiche une page après 10 s ; *Recharger*, puis *Supprimer les données hors ligne* si cela persiste. Aussi : fermez complètement l’appli et rouvrez-la. |
| Le clavier recouvre un champ | Signalez-le avec la version d’iOS – la mise en page suit `visualViewport` ; les claviers tiers signalent parfois leur hauteur en retard. |
| La mise en page ressemble à celle d’un téléphone sur un iPad | La fenêtre fait moins de 600 px (Slide Over, Split View étroit) – c’est la mise en page téléphone, voulue. |

<a id="for-developers"></a>
## Pour les développeurs

| Élément | Fichier |
| --- | --- |
| Table des appareils (taille CSS × ratio de pixels, une ligne par écran), lignes d’en-tête, media queries des images de lancement | `server/services/pwa-devices.ts` (sans imports ; le build l’utilise) |
| Manifeste, marque blanche, dessin des icônes et images de lancement | `server/services/pwa-ios.ts` |
| Routes `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Lignes d’en-tête dans `index.html` au build (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Détection, classes de largeur, clavier, charnière | `web/src/ios/platform.ts`, `viewport.ts` |
| Indice d’installation, étapes push, badge, partage, raccourcis, onglets | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Barre du bas, feuille d’installation, carte de paramètres, feuille de raccourcis, tirer pour actualiser, liste + fiche | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Styles | `web/src/ios/ios.css` (coque, chargé avec l’entrée), `ios-sheet.css` (différé) |
| Tests | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts` ; exécution navigateur : `npm run ios:shots` |

Un nouvel appareil est une ligne dans `IOS_DEVICES` – les lignes d’en-tête, les tailles d’image autorisées et les tests suivent. Une nouvelle page liste + fiche est
`<MasterDetail open={!!id} list={…} detail={…} />` ; les lignes de la liste peuvent porter `.md-sub` pour une seconde ligne dans la liste étroite.
Les tailles d’images de lancement sont sur liste blanche (`SPLASH_SIZES`) : on ne peut pas demander à la route des images arbitraires.

Environnement : `PGHL_PUSH_CONTACT` (contact push, `mailto:` ou `https:`). Rien d’autre.
