[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · **Français** · [Português](app.pt.md) · [Italiano](app.it.md) · [Türkçe](app.tr.md) · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Installer l’appli et notifications push

Deux façons d’arriver sur votre téléphone : la web-app installable (ci-dessous) ou l’[appli Android](#android-app) native.

L’interface est une web-app installable (PWA) : sa propre icône sur l’écran d’accueil ou dans le menu Démarrer, sa propre fenêtre sans barre de navigateur, elle démarre aussi hors ligne (avec les dernières données chargées) et signale les nouveautés à votre appareil par push.

<a id="installing"></a>
## Installation

- **Chrome / Edge (Windows, Mac, Linux, Android) :** « Installer l’appli » apparaît en bas – ou utilisez l’icône d’installation à droite de la barre d’adresse. Il y a aussi un bouton sous **Paramètres → Mon compte** tant que le navigateur le propose.
- **iPhone / iPad :** dans Safari, touchez *Partager* → **« Sur l’écran d’accueil »**. Sur iOS, le push fonctionne à partir de 16.4 et seulement dans l’appli installée de cette façon.

Nom, couleur et icône viennent de la marque (Agence → marque blanche ; sur un domaine de connexion client, la marque du client). L’icône (carré bleu avec deux flèches) est fournie comme `icon.svg` et en PNG en 192/512 px, plus une variante « maskable ».

<a id="turning-on-notifications"></a>
## Activer les notifications

**Paramètres → Mon compte → Notifications :** cochez « Notifications sur cet appareil », autorisez la demande du navigateur, « Envoyer une notification de test ». Cela vaut par appareil ; tous les appareils avec notifications sont listés en dessous et peuvent être retirés un à un.

Ce qui vous notifie (désactivable, valable pour tous vos appareils) :

| Type | Quand | À qui |
| --- | --- | --- |
| Nouveaux messages | e-mail entrant, SMS, chat en direct (au plus une fois toutes les 30 secondes par conversation) | la personne affectée au contact, sinon tous ceux qui ont accès aux conversations du sous-compte |
| Site web en panne / de nouveau en ligne | surveillance du site web dans le profil du projet | tous ceux qui ont accès au sous-compte |
| Tâches | qui vous sont affectées (par quelqu’un d’autre, par workflow, API ou MCP) ; chaque matin à partir de 8 heures : ce qui est dû aujourd’hui | la personne affectée |
| Paiements et achats | facture payée via Stripe, produit acheté | tous ceux qui ont accès aux factures |

Un clic sur la notification ouvre la page correspondante (et bascule vers le bon sous-compte).

<a id="technical-details--operations"></a>
## Détails techniques et exploitation

- Le push nécessite **HTTPS** (ou `localhost`). Aucun service tiers n’intervient : l’appli parle Web Push (VAPID + messages chiffrés selon la RFC 8291) directement avec les services push des navigateurs (Google, Mozilla, Apple, Microsoft).
- Les clés VAPID sont créées au premier démarrage et enregistrées dans la base de données (la partie privée chiffrée). Une sauvegarde les contient – après un déménagement, les abonnements existants continuent de fonctionner.
- Définissez éventuellement `PGHL_PUSH_CONTACT=mailto:vous@example.com` – les services push reçoivent cette adresse de contact (par défaut : l’adresse e-mail du premier admin).
- Le service worker (`/sw.js`, portée `/app`) ne met en cache que l’appli elle-même et – pour le démarrage hors ligne – les dernières réponses d’API de votre propre compte ; quand vous vous déconnectez, ce cache est supprimé. Les pages publiques (réservation, formulaires, factures, funnels) sont laissées tranquilles. Il ne conserve que des fichiers qui sont vraiment ce que leur nom indique (jamais une page HTML sous un nom de script, jamais une réponse d’erreur) et ne sert la page de démarrage hors ligne que si tous les fichiers dont elle a besoin sont dans le cache. Si l’interface ne démarre pas, `/boot-guard.js` remplace la page blanche après 10 secondes par « L’appli n’a pas pu démarrer » (Recharger, Effacer les données hors ligne) – voir [appli Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- D’autres modules envoient leurs propres notifications via `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## Appli Android

En plus de la web-app, il existe une appli Android native (paquet `org.gohigh.android` – votre propre ID de paquet si vous la compilez vous-même –, nom et couleurs issus de la marque, p. ex. « HyperLevel »). Elle affiche la boîte de réception, les tâches, rendez-vous, affaires, appels, chiffres et projets de **tous** les sous-comptes auxquels vous avez accès, apporte des widgets d’écran d’accueil et signale les nouveautés par notifications. Tout le reste, elle l’ouvre comme vue web de cette interface.

<a id="installing"></a>
### Installation

- Sur votre téléphone, ouvrez **`https://<votre-domaine>/android`** (ou scannez le code QR de cette page avec l’appareil photo) → **Télécharger l’appli** → ouvrez `hyperlevel.apk` → pour le navigateur, « Autoriser les applis de cette source » → **Installer**. Si Google Play Protect avertit : « Plus de détails » → « Installer quand même » (l’appli ne vient pas du Play Store).
- Connectez-vous à l’appli avec vos identifiants habituels (aussi avec un code à deux facteurs). L’appli signale elle-même les mises à jour.
- Sous **Paramètres → Mon compte**, la carte **« Appli pour votre téléphone »** en haut renvoie vers `/android`.

<a id="pairing--devices"></a>
### Association et appareils

Après votre connexion à l’appli, elle échange une fois sa session contre une **clé d’appareil** (`ghm_…`). Elle reste uniquement sur le téléphone ; le serveur la stocke sous forme de hachage SHA-256 et ne l’affiche plus jamais. La clé n’est valable que pour l’interface de l’appli (`/api/mobile/*`) et agit comme l’utilisateur connecté – les admins d’agence voient tous les sous-comptes, les connexions clients seulement les leurs et seulement les zones partagées avec eux ; l’offre SaaS (zones masquées, compte en pause = lecture seule) s’applique exactement comme dans le navigateur.

**Paramètres → Mon compte → Appareils (appli)** liste tous les téléphones associés (nom, version de l’appli, dernière utilisation, IP) avec **Se déconnecter**. Les appareils sont aussi déconnectés lors de *Changer le mot de passe*, *Déconnecter tous les autres*, et quand un admin réinitialise le mot de passe de la connexion (*Équipe*) ou la déconnecte partout (`POST /api/users/:id/sessions/revoke`). Un appareil déconnecté reçoit `401` et demande une nouvelle connexion. Chaque modification faite depuis l’appli apparaît dans le journal des modifications avec le canal **« Appli »** ; chaque appareil est limité à 300 requêtes par minute.

<a id="widgets--notifications"></a>
### Widgets et notifications

- Les **widgets** lisent `GET /api/mobile/summary` (nouveaux leads aujourd’hui/7 jours, affaires ouvertes et valeur, gagnées ce mois, chiffre d’affaires aujourd’hui/mois avec une courbe de 30 jours, factures ouvertes, conversations non lues, tâches aujourd’hui/en retard, rendez-vous aujourd’hui, appels manqués aujourd’hui, étoiles, sites web en ligne/hors ligne, leads des 14 derniers jours), plus boîte de réception, tâches, rendez-vous, affaires, appels, avis, paiements et publications sociales – chacun pour tous les sous-comptes ou un seul. « Aujourd’hui » est le jour dans le fuseau horaire du sous-compte concerné.
- Les **notifications** sont récupérées par l’appli elle-même via `GET /api/mobile/feed?since=<cursor>` (aucun service push nécessaire) : nouveaux messages entrants (au plus une fois toutes les 30 secondes par conversation), appels manqués, nouveaux leads/contacts, factures payées, site web en panne/de nouveau en ligne, tâches dues (à l’heure d’échéance, ou à 8 heures le jour d’échéance, seulement pour la personne affectée) et nouveaux avis. La première récupération ne renvoie que le curseur – pas d’anciennes notifications. Cela n’est stocké que si au moins un téléphone est associé, et pendant 14 jours.
- Un appui sur une notification ouvre la page correspondante dans l’appli, p. ex. `/app/conversations?c=<id>&loc=<sous-compte>`. **`?loc=`** bascule d’abord vers le sous-compte (si vous avez le droit de le voir) ; `?c=` ouvre directement une conversation.

<a id="publishing-a-new-app-version-agency"></a>
### Publier une nouvelle version de l’appli (agence)

**Paramètres → Mon compte → Appareils (appli) → Téléverser une nouvelle version de l’appli :** choisissez l’APK de release signé, saisissez le code de version (`versionCode`, au moins aussi élevé que l’actuel ; le même code remplace le build), le nom de version et « Nouveautés ». Par script, cela fonctionne avec une connexion admin ou une clé d’agence (écriture) :

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

Le fichier (jusqu’à 200 Mo) est stocké sous `<PGHL_DATA_DIR>/mobile-app/` (les trois dernières versions) et le serveur calcule la somme de contrôle SHA-256. Juste après, il est disponible sur `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) et `GET /api/mobile/app` (la vérification de mise à jour de l’appli, avec `min_supported_code` – les applis plus anciennes exigent alors une mise à jour ; éventuellement l’en-tête `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` confirme à Android que les liens vers ce domaine peuvent s’ouvrir dans l’appli. Par défaut, c’est le certificat de release de l’appli (`51:33:42:92:…:05:DF`) – rien à faire pour cela. Pour une autre clé de signature : saisissez l’empreinte SHA-256 sous *Téléverser une nouvelle version de l’appli* (plusieurs, séparées par des virgules), via `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}`, ou via la variable d’environnement `PGHL_ANDROID_CERT_SHA256` (valable tant que rien n’est saisi dans l’agence). Le fichier doit être accessible sur chaque domaine dont l’appli doit ouvrir les liens (adresse principale et domaine d’appli de l’agence).
