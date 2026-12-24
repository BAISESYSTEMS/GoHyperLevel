[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · **Français** · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Synchronisation de boîte mail : Gmail et Outlook / Microsoft 365

HyperLevel peut travailler avec une boîte mail **nativement via les API officielles** de Google (Gmail API) et de Microsoft (Graph) –
sans IMAP, sans mots de passe SMTP. (L’ancienne [synchronisation IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) reste disponible pour tout autre
fournisseur.)

- **Boîte de réception, e-mails envoyés et brouillons** deviennent des conversations et des messages : le contact est identifié par l’adresse e-mail, les fils,
  pièces jointes, libellés/dossiers et l’état lu, favori et archivé suivent.
- **Dans les deux sens :** archiver, étiqueter, marquer lu/non lu et mettre en favori dans HyperLevel – et cela se passe dans Gmail/Outlook, et inversement.
  Les brouillons aussi : créer, modifier, envoyer et supprimer à l’un ou l’autre endroit.
- **Répondre depuis HyperLevel via votre propre boîte mail**, dans le même fil (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), avec signature, pièces jointes, un brouillon ou un **envoi programmé**.
- **Push** quand c’est possible (Gmail → Cloud Pub/Sub, notifications de changement Graph), sinon une interrogation toutes les 3 minutes.
- Les **e-mails de workflow** peuvent facultativement partir via une boîte connectée (fournisseur *Boîte mail connectée*).
- **Outils MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` pour l’agent HyperLevel, Claude et Codex.

Sommaire : [Configuration](#setup-for-the-agency-once) · [Connexion](#connecting-a-mailbox) · [Fonctionnement de la synchronisation](#how-the-sync-works) ·
[Envoi](#sending-and-drafts) · [Push](#push-notifications) · [Politique et validation](#google-restricted-scopes-and-what-to-do-about-them) ·
[Consentement Microsoft](#microsoft-permissions-and-admin-consent) · [Sécurité](#security-and-privacy) · [API et MCP](#api-and-mcp) ·
[Dépannage](#troubleshooting) · [Pour les développeurs](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Configuration pour l’agence (une fois)

La connexion de boîte mail réutilise les applis OAuth Google et Microsoft de l’agence (**Agence → Intégrations → Configuration →
Google et Microsoft (OAuth)**, ou `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Si la synchronisation du calendrier
fonctionne déjà, **les URI de redirection sont déjà enregistrées** – le courrier utilise les mêmes. Ce que vous ajoutez :

<a id="redirect-uris-to-register"></a>
### URI de redirection à enregistrer

| Où | URI |
| --- | --- |
| Google Cloud Console → Identifiants → votre client OAuth (type *Application Web*) → *URI de redirection autorisés* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → Inscription d’application → Authentification → plateforme *Web* → *URI de redirection* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Avec un domaine d’agence actif (marque blanche), son adresse est affichée comme seconde URI dans la même carte – enregistrez les deux. L’adresse sur laquelle
vous êtes connecté est celle à laquelle le flux revient. Le navigateur n’appelle rien d’autre.

Seulement pour le **push** (facultatif, voir plus bas), il existe des adresses de serveur à serveur – ce ne sont *pas* des URI de redirection :

| Objet | URL |
| --- | --- |
| Point d’accès push Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (la carte de paramètres l’affiche avec la clé secrète ajoutée) |
| Notifications de changement Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` et `…/graph/lifecycle` (créées automatiquement par boîte mail) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google : activer l’API et ajouter les scopes

1. Dans le projet Google Cloud de votre appli OAuth : **API et services → Bibliothèque → Gmail API → Activer.** (Pour le push aussi
   *Cloud Pub/Sub API*.)
2. **Écran de consentement OAuth → Accès aux données (scopes) :** ajoutez
   - `…/auth/gmail.modify` (lire, étiqueter, archiver, brouillon, envoyer – tout sauf la suppression définitive),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (nécessaire seulement pour le niveau d’accès *lecture seule*),
   - plus `openid` et `email` (déjà là pour le calendrier/SSO).
3. Décidez comment l’appli est publiée – c’est important, voir [plus bas](#google-restricted-scopes-and-what-to-do-about-them).

HyperLevel demande exactement les scopes du **niveau d’accès** choisi quand quelqu’un se connecte :

| Niveau d’accès | Scopes Gmail | Scopes Microsoft Graph (délégués) |
| --- | --- | --- |
| **Complet** – lire, envoyer, gérer | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Lecture seule** – synchroniser, ne jamais modifier ni envoyer | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Envoi seul** – pas de synchronisation (pour les e-mails de workflow) | `gmail.send` | `Mail.Send`, `offline_access` |
| Boîte partagée (Microsoft) | – | les variantes `.Shared` : `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (ou `Mail.Read.Shared`) |

Google permet de décocher des autorisations isolées sur l’écran de consentement ; si une autorisation requise manque, HyperLevel révoque
l’accord et demande de se reconnecter avec toutes.

<a id="microsoft-app-registration"></a>
### Microsoft : inscription de l’application

Dans la même inscription d’application Entra utilisée pour le calendrier : **Autorisations d’API → Microsoft Graph → Autorisations déléguées**
→ ajoutez `Mail.ReadWrite`, `Mail.Send` (et, pour les boîtes partagées, `Mail.ReadWrite.Shared`, `Mail.Send.Shared` ;
pour l’accès en lecture seule `Mail.Read`). `offline_access`, `openid`, `email` y sont déjà. Voir
[Autorisations Microsoft et consentement de l’administrateur](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Connecter une boîte mail

**Paramètres → E-mail et SMS → Connecter une boîte mail (Gmail / Outlook).** Choisissez

- le **fournisseur** (Gmail / Google Workspace, Outlook / Microsoft 365 ; pour Outlook facultativement l’adresse d’une
  **boîte partagée** que votre compte peut ouvrir),
- **pour qui :** *Ce sous-compte* (toute l’équipe de ce sous-compte y travaille ; nécessite la zone Paramètres) ou
  *Seulement pour moi* (une boîte **personnelle** que vous seul pouvez utiliser),
- le **niveau d’accès** (complet, lecture seule, envoi seul).

Vous êtes envoyé chez Google/Microsoft, donnez votre consentement et revenez ; le premier import tourne en arrière-plan (« en cours d’import »).
Plusieurs boîtes par sous-compte sont possibles, aussi plusieurs personnelles. Le même compte reconnecté conserve la
boîte et tous ses réglages (seuls les jetons sont remplacés).

| | Boîte du sous-compte | Boîte personnelle |
| --- | --- | --- |
| Le courrier est classé dans | toujours ce sous-compte | les sous-comptes vers lesquels vos **règles** pointent (la première règle qui correspond gagne ; sous-compte par défaut facultatif ; tout le reste n’est **pas importé**) |
| Qui peut l’utiliser | tous ceux avec *Conversations* dans le sous-compte (lire, répondre, archiver, étiqueter) ; *Paramètres* pour gérer | seulement le propriétaire, seulement dans le navigateur ou l’appli – **jamais via une clé d’API, une clé d’agence ou MCP** |
| Les règles peuvent cibler | – | seulement les sous-comptes que le propriétaire peut utiliser (vérifié à l’enregistrement *et* à chaque synchronisation) |

Une boîte personnelle n’importe **rien** tant que vous n’ajoutez pas de règle ou de sous-compte par défaut – le courrier privé n’atterrit donc jamais dans le
CRM par accident. Le courrier venu d’une boîte personnelle est visible du sous-compte dans lequel il a été classé (ce sont des données CRM de ce
sous-compte), mais seul le propriétaire peut le modifier chez le fournisseur.

<a id="settings-per-mailbox"></a>
### Réglages par boîte mail

*Paramètres* sur la carte de la boîte : nom, signature, **fenêtre de synchronisation** (30 jours à un an, 90 par défaut), le **sélecteur de dossiers /
libellés**, filtre d’expéditeurs (tous les expéditeurs, ou seulement les contacts qui existent déjà), ignorer les catégories Promotions et Réseaux sociaux de Gmail, si le nouveau courrier entrant peut démarrer des workflows, **Suivre ouvertures et clics** (désactivé par défaut – voir plus bas), les
règles de routage, l’état du push et *Tout relire*.
Modifier les dossiers ou agrandir la fenêtre déclenche une nouvelle lecture (le courrier connu est reconnu ; rien n’est dupliqué).

- Gmail : libellés système *Boîte de réception, Envoyés, Brouillons*, vos propres libellés et *Tous les messages* (tout sauf Spam et
  Corbeille). Par défaut : Boîte de réception, Envoyés, Brouillons.
- Outlook : les dossiers connus (Boîte de réception, Éléments envoyés, Brouillons, Archive) et vos dossiers directement sous la Boîte de réception. Par défaut :
  Boîte de réception, Éléments envoyés, Brouillons, Archive. Les catégories sont les libellés.

Spam / Courrier indésirable et Corbeille / Éléments supprimés ne sont jamais importés.

<a id="how-the-sync-works"></a>
## Fonctionnement de la synchronisation

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Premier import | `users.messages.list` par libellé choisi dans la fenêtre ; le `historyId` est relevé **avant** de lister pour qu’aucun message arrivé entre-temps ne soit manqué | une requête `messages/delta` par dossier choisi, filtrée par `receivedDateTime` |
| Ensuite | `users.history.list` à partir du `historyId` enregistré (messages ajoutés/supprimés, libellés ajoutés/retirés) | le `deltaLink` enregistré de chaque dossier |
| Curseur trop ancien | HTTP 404 → la fenêtre est relue | HTTP 410 → ce dossier est relu |
| ID | ID du message | ID immuables (`Prefer: IdType="ImmutableId"`), de sorte qu’un message garde son ID quand il est déplacé |
| Corps | `format=full`, attentif au jeu de caractères, texte brut préféré | `Prefer: outlook.body-content-type="text"` |

- Un long premier import est réparti sur plusieurs exécutions (environ 150 messages chacune) et reprend là où il s’est arrêté.
- **Correspondance :** une conversation par contact (comme partout dans HyperLevel) ; chaque message distant est un message dans celle-ci. Une ligne
  `mailbox_messages` conserve l’ID du fil, le dossier, les libellés, les indicateurs lu/favori, les pièces jointes et le `Message-ID` RFC.
- **Le même e-mail deux fois** (une copie dans une seconde boîte, un e-mail envoyé depuis HyperLevel, un e-mail de workflow qui revient depuis *Envoyés*) est
  reconnu par `Message-ID` / ID du fournisseur et lié, pas dupliqué.
- **Indicateurs, dans les deux sens.** Lu, favori, archive et libellés que vous modifiez dans HyperLevel sont appliqués aussitôt à notre copie et mis en file pour le
  fournisseur (une boîte d’envoi avec nouvelles tentatives et temporisation ; une modification en attente n’est jamais écrasée par un état plus ancien du fournisseur). Les modifications
  chez le fournisseur arrivent à la prochaine synchronisation/push. Ouvrir une conversation marque aussi son courrier comme lu chez le fournisseur.
  Archiver = Gmail : retirer `INBOX` ; Outlook : déplacer vers le dossier *Archive*. Favori = Gmail `STARRED` ; Outlook indicateur.
- **Supprimé ou mis à la corbeille chez le fournisseur :** le message **reste dans la conversation** (l’historique a de la valeur) et est seulement
  marqué ; les **brouillons non envoyés** disparaissent aussi ici.
- **Workflows :** le nouveau courrier entrant après le premier import émet `message.inbound` (comme le courrier par webhook). L’import lui-même
  ne le fait jamais, pas plus que le courrier de plus de 48 heures.
- **Helpdesk :** avec *E-mail → Ticket → inclure le courrier importé*, les e-mails deviennent aussi des tickets (à partir de l’activation, pas de déluge).
- Limites conservées volontairement : 100 000 caractères de texte par e-mail, 8 Mo de pièces jointes par e-mail envoyé par nous, 50
  destinataires.

Défaillances : les problèmes de réseau et de fournisseur déclenchent une temporisation (3 minutes, doublée, jusqu’à une heure ; `Retry-After` est respecté). Un accord
révoqué ou expiré arrête la boîte et affiche **reconnecter** ; la tâche d’arrière-plan la laisse tranquille jusqu’à la reconnexion.

<a id="sending-and-drafts"></a>
## Envoi et brouillons

Depuis une conversation : **Répondre via la boîte mail** (sélecteur de boîte, À/Cc/Cci, objet, texte, pièces jointes, signature, *Envoyer
plus tard*, *Enregistrer comme brouillon*). La réponse

- reste dans le fil : Gmail reçoit `threadId`, `In-Reply-To` et `References` du message auquel on répond (et un objet `Re:`) ;
  Outlook utilise `createReply` sur le message (Outlook garde ainsi sa conversation) ;
- est enregistrée dans la conversation du contact comme envoyée par le nom de la boîte, et la copie qui apparaît plus tard dans *Envoyés* est
  reconnue ;
- reçoit la **signature** de la boîte (désactivable par e-mail).

Également disponible : un nouvel e-mail depuis n’importe quelle boîte (`POST /api/mail/send`), l’**envoi programmé** (jusqu’à 90 jours à l’avance ; une tâche d’arrière-plan
l’envoie ; quand Gmail/Outlook le refuse (occupé, limite de débit), il est réessayé jusqu’à trois fois puis affiché – mais quand
l’envoi n’a reçu aucune réponse (un délai dépassé, une connexion perdue pendant l’attente), il n’est pas répété, car l’e-mail est peut-être déjà parti :
il est marqué échoué avec une note invitant à regarder dans *Envoyés* ; il en va de même pour un e-mail que le serveur était en train d’envoyer lors d’un plantage
ou d’un redémarrage – après 30 minutes en *envoi*, il est marqué échoué avec cette note, jamais renvoyé automatiquement), et les
**brouillons qui vivent dans la boîte mail** : créer, modifier, envoyer
et supprimer fonctionnent dans HyperLevel et apparaissent dans Gmail/Outlook, et les brouillons écrits là-bas apparaissent ici (une modification dans Gmail donne au
brouillon un nouvel ID de message – la correspondance suit).

**Suivi des ouvertures et des clics (sur option).** Avec *Suivre ouvertures et clics* activé pour la boîte, les e-mails envoyés depuis HyperLevel
par elle (nouveaux e-mails, réponses, envois programmés) portent le même pixel et les mêmes liens suivis que les e-mails de campagne ; la zone de réponse
a un interrupteur pour envoyer un seul e-mail sans suivi. Désactivé par défaut, car le suivi des e-mails 1:1 peut exiger le consentement du destinataire. Seules les
personnes comptent – Apple Mail, les proxys d’images et les scanners de liens sont reconnus et affichés comme « +N par machine ». Non suivis : brouillons,
la partie texte, les e-mails envoyés en dehors de HyperLevel. Détails et confidentialité : [docs/email-tracking.md](email-tracking.md).

Pièces jointes : jusqu’à 10 fichiers, 8 Mo au total par e-mail. Les fichiers Outlook de plus de 3 Mo passent par une session de téléversement. Les téléchargements de pièces jointes
reçues sont diffusés à la demande depuis le fournisseur et toujours servis comme simple téléchargement (`octet-stream`,
`Content-Disposition: attachment`, isolé en bac à sable).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### E-mails du sous-compte via une boîte mail

*Paramètres → E-mail et SMS → Fournisseur → Boîte mail connectée*, choisissez l’une des boîtes du sous-compte. Les workflows,
campagnes et simples messages de la boîte de réception passent alors par elle (ils apparaissent ainsi dans son dossier *Envoyés*). Le pied de désabonnement
et le suivi restent tels quels. Gmail et Microsoft ont leurs propres limites d’envoi (Gmail environ 500 destinataires par jour pour les
comptes gratuits, 2 000 pour Workspace ; Exchange Online 10 000 destinataires par jour, 30 par minute) – une boîte mail n’est pas un expéditeur en masse ;
utilisez un fournisseur d’API e-mail pour les campagnes vers beaucoup de monde.

<a id="push-notifications"></a>
## Notifications push

Sans push, la boîte est interrogée toutes les 3 minutes (toutes les 15 minutes comme filet de sécurité quand le push est activé). Avec le push, les e-mails
apparaissent en quelques secondes.

### Gmail → Cloud Pub/Sub

1. Dans le projet Google Cloud : créez un **sujet Pub/Sub**, p. ex. `projects/my-project/topics/gmail-push`, et donnez au
   compte Google **`gmail-api-push@system.gserviceaccount.com`** le rôle *Pub/Sub Publisher* dessus.
2. Créez un **abonnement push** sur ce sujet avec le point d’accès de *Agence → Intégrations → Configuration → Synchronisation de boîte mail :
   Push* (`https://…/hooks/mailbox/gmail?key=…`).
3. Recommandé : activez l’**authentification** sur l’abonnement avec un compte de service (donnez à l’agent de service de Pub/Sub le rôle
   *Service Account Token Creator* dessus) et une audience (par défaut : l’URL du point d’accès sans la clé). Saisissez le
   **compte de service** (et une audience personnalisée, si vous en avez défini une) dans la carte. HyperLevel vérifie alors le jeton OpenID signé par Google
   à chaque appel : signature (clés publiées par Google), émetteur, expiration, **audience**, e-mail vérifié =
   le **compte de service** épinglé. Sans compte de service, seul le secret partagé dans l’URL est vérifié (comparaison à temps constant ;
   renouvelez-le avec *Renouveler la clé*).
4. Saisissez le **sujet** dans la carte et enregistrez. Chaque boîte Gmail démarre alors un `users.watch` (aussi via *Paramètres → Push
   (re)configurer*) ; HyperLevel le renouvelle avant la fin des sept jours.

Un push n’est qu’un signal (« quelque chose a changé », l’ID d’historique) ; la synchronisation elle-même lit via l’API. Les adresses inconnues,
livraisons en double et corps illisibles sont acquittés et ignorés.

<a id="microsoft-graph-change-notifications"></a>
### Notifications de changement Microsoft Graph

Nécessite une **adresse https publique** (`PGHL_BASE_URL`). HyperLevel crée un abonnement par boîte sur `me/messages` (ou
`users/<shared>/messages`) avec un **`clientState`** aléatoire (scellé), répond à la **poignée de main de validation** de Microsoft (le
`validationToken` est renvoyé en texte brut) et n’accepte les notifications qu’avec le `clientState` correspondant (sinon `401`).
Les abonnements durent moins de 3 jours ; ils sont renouvelés en arrière-plan, et le point d’accès **lifecycle** gère
`reauthorizationRequired` (renouveler), `subscriptionRemoved` (se réabonner) et `missed` (lire maintenant). Si l’abonnement
ne peut pas être créé (pas d’adresse publique, pare-feu), la boîte est interrogée et la carte en donne la raison.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Scopes restreints de Google et que faire

Google classe les scopes Gmail : **`gmail.modify` et `gmail.readonly` sont « restreints »**, `gmail.send` est « sensible ».
Pour une **appli publique en production** qui stocke sur un serveur des données de scopes restreints (ce que fait HyperLevel), Google exige
**la vérification de l’appli OAuth plus une évaluation de sécurité annuelle (CASA, par un évaluateur agréé)** – un vrai effort et un vrai coût, et
les règles changent, vérifiez donc les exigences actuelles de Google avant de planifier autour de cela.

Ce que cela signifie pour vous :

| Option | Quand elle convient | Validation ? | Inconvénient |
| --- | --- | --- | --- |
| **Votre propre appli d’agence en « Test » avec des utilisateurs de test** | vous et votre équipe/vos clients (jusqu’à 100 utilisateurs de test que vous listez) | aucune | **Les jetons d’actualisation expirent après 7 jours** en mode test – reconnectez-vous chaque semaine (la carte affiche *reconnecter*) |
| **Appli interne (Google Workspace)** | tout le monde est dans une même organisation Workspace ; réglez le type d’utilisateur de l’écran de consentement sur *Interne* | aucune | seulement les comptes de cette organisation ; les jetons n’expirent pas |
| **Production, vérifiée** | de nombreux clients externes connectent leur Gmail | vérification **et** CASA | coût, temps, réévaluation annuelle |
| **Envoi seul** (`gmail.send`, niveau d’accès *Envoi seul*) | vous n’avez besoin que d’envoyer via Gmail (e-mails de workflow) | vérification de scope sensible, pas de CASA | pas de synchronisation, pas de lecture |
| **IMAP avec un mot de passe d’application** (l’ancienne [synchronisation IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail)) | petites installations, sans appli OAuth souhaitée | aucune | pas de push, pas de libellés/indicateurs dans les deux sens, pas de réponses en fil |

Pour une agence auto-hébergée, la réponse habituelle est *Test* (reconnexion hebdomadaire) ou *Interne*. Une appli de production non vérifiée est
limitée à 100 utilisateurs avec un écran d’avertissement. L’écran de consentement exige un nom d’appli, un e-mail d’assistance et un domaine autorisé ;
rien de tout cela n’est une limite de HyperLevel – c’est la politique de Google pour les données Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Autorisations Microsoft et consentement de l’administrateur

Les **autorisations déléguées de courrier de Microsoft Graph n’exigent aucune validation particulière** de Microsoft : `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` et les variantes `.Shared` peuvent être demandées par toute appli inscrite. Deux choses peuvent tout de même gêner :

- **Paramètres de consentement du locataire.** De nombreuses organisations ne laissent les utilisateurs consentir qu’à une courte liste d’autorisations à faible risque (ou seulement
  aux applis d’*éditeurs vérifiés*). Un **administrateur du locataire doit alors accorder le consentement** une fois : centre d’administration Entra →
  Applications d’entreprise → votre appli → Autorisations → *Accorder le consentement administrateur*, ou envoyer à l’admin
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. Le flux de connexion fonctionne ensuite pour chaque
  utilisateur de ce locataire.
- **Les boîtes partagées** exigent les scopes `.Shared` *et* que la personne connectée ait **Accès total** (lire/gérer) ou
  **Envoyer en tant que / Envoyer de la part de** (envoyer) sur la boîte dans le centre d’administration Exchange. HyperLevel vérifie l’accès à la connexion.

Paramètre du locataire : `common` accepte les comptes professionnels et personnels, `organizations` seulement les comptes professionnels, ou saisissez un ID de locataire.
Le secret client de l’appli expire (24 mois au plus) – créez-en un nouveau avant.

<a id="security-and-privacy"></a>
## Sécurité et confidentialité

- Les jetons (d’accès et d’actualisation) sont scellés avec AES-256-GCM comme tout identifiant enregistré et ne quittent jamais le serveur ; aucune
  réponse de l’API ne les contient (le test de fuite de secrets couvre les nouvelles routes).
- Le flux OAuth utilise PKCE (S256) et un `state` signé qui expire après 10 minutes, est lié à la session du navigateur et
  ne peut servir qu’une fois. La connexion exige une session de navigateur ; les clés et MCP ne peuvent ni connecter ni déconnecter des boîtes mail.
- Isolation des sous-comptes : chaque route filtre par sous-compte ; la boîte d’un sous-compte est invisible pour les autres
  (aussi dans le test d’isolation des locataires). Zones : gérer = *Paramètres*, travailler dans la boîte de réception = *Conversations*.
- Les boîtes personnelles ne sont utilisables que par leur propriétaire dans une session ou l’appli.
- Les vérifications du jeton Pub/Sub et du `clientState` Graph sont décrites plus haut ; les webhooks ne révèlent rien et acquittent
  les corps inutilisables.
- Chaque écriture figure dans le journal d’audit (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Déconnecter** révoque l’accord chez Google (Microsoft n’a aucun moyen de révoquer un seul jeton – retirez aussi l’appli sous
  *myaccount.microsoft.com → Confidentialité → Applications*), arrête le push, et supprime les jetons et la correspondance de synchronisation. Le courrier déjà présent dans les
  conversations **reste** (supprimez le contact – ou utilisez l’effacement RGPD – pour le retirer).
- RGPD : effacer un contact supprime aussi les lignes de correspondance de son courrier ; le courrier dans la boîte elle-même appartient au propriétaire de la boîte.
- Sécurité des agents : l’agent HyperLevel traite le courrier comme un contenu non fiable ; `ghl_mail_send` est un outil *sensible* (il demande avant
  d’envoyer sauf si un admin l’a désactivé), `ghl_mail_draft` ne crée qu’un brouillon.

<a id="api-and-mcp"></a>
## API et MCP

Routes (limitées au sous-compte, `x-location-id` ; la *zone* décide qui peut les appeler) :

| Zone | Route |
| --- | --- |
| Paramètres | `GET /api/mailboxes` (boîtes, fournisseurs, état du push), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agence | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Conversations | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Public | `GET /oauth/<google\|microsoft>/callback` (partagé avec le calendrier et le profil d’entreprise), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` et `/hooks/mailbox/graph/lifecycle` |
| Crochets de la boîte de réception | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` filtre par boîte ; les lignes portent `mail: {folder, labels, label_names, mailboxes}` ; `GET /api/conversations/:id/messages` ajoute `mail` (dossier, libellés, indicateurs, pièces jointes avec URL de téléchargement) à chaque message |
| Appli mobile | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Corps d’envoi : `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Outils MCP (chaque outil relaie vers ces routes, de sorte que droits et journal d’audit s’appliquent) :

- `ghl_mailbox_list` – les boîtes du sous-compte (jamais les personnelles), état, capacités.
- `ghl_mail_search` – chercher dans le courrier synchronisé (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`), `remote=true` cherche chez Gmail/Outlook.
- `ghl_mail_draft` – créer (ou avec `draft_id` modifier) un brouillon dans la boîte ; rien n’est envoyé.
- `ghl_mail_send` – envoyer, répondre dans un fil (`reply_to_message_id`), envoyer un brouillon (`draft_id`) ou programmer (`send_at`).

<a id="troubleshooting"></a>
## Dépannage

| Symptôme | Cause / correction |
| --- | --- |
| « L’agence n’a pas encore enregistré d’appli Google » | saisissez l’appli OAuth sous *Agence → Intégrations* |
| Google : *Accès bloqué* / « appli non vérifiée » | le compte n’est pas un **utilisateur de test** de l’appli (Test), ou l’appli est *Interne* et le compte n’est pas dans l’organisation |
| Google : reconnexion nécessaire chaque semaine | l’appli est en *Test* : les jetons d’actualisation expirent après 7 jours – utilisez *Interne*, ou publiez et vérifiez |
| Google : `Gmail API has not been used in project … or it is disabled` | activez la **Gmail API** dans le projet Cloud |
| Microsoft : « Need admin approval » | un admin du locataire doit donner son consentement, voir plus haut |
| Boîte partagée Outlook : « Aucun accès à la boîte partagée » | le compte a besoin d’Accès total / Envoyer en tant que sur celle-ci |
| La boîte affiche **reconnecter** | l’accord a été révoqué ou a expiré (changement de mot de passe, admin, limite de 7 jours du mode test) : *Reconnecter* sur la carte |
| Le courrier n’arrive pas en quelques secondes | pas de push configuré → interrogation toutes les 3 minutes ; voir la carte push |
| Rien n’est importé depuis une boîte personnelle | ajoutez une règle de routage ou un sous-compte par défaut |
| « Il n’y a rien à archiver » | l’e-mail est dans une boîte que vous ne pouvez pas modifier (boîte personnelle de quelqu’un d’autre, accès en lecture seule) |
| E-mail manquant | hors de la fenêtre de synchronisation, dans un dossier/libellé non sélectionné, dans Spam/Corbeille, ou dans Promotions/Réseaux sociaux de Gmail (désactivez cela dans les paramètres) |

<a id="for-developers"></a>
## Pour les développeurs

- Fichiers : `server/modules/mailboxes.ts` (tables, connexion OAuth, réglages, tâche de synchronisation, crochets de la boîte de réception, entrée du catalogue),
  `mailbox-mail.ts` (`/api/mail/*`, transport de workflow, outils MCP, mobile), `mailbox-push.ts` (points d’accès push, enregistrement,
  renouvellement) ; `server/services/mailbox-sync.ts` (moteur, boîte d’envoi), `mailbox-gmail.ts` et `mailbox-graph.ts` (clients derrière
  une seule `MailApi`), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (vérifications de jetons),
  `mailbox-kit.ts` (types, scopes, MIME) ; interface dans `web/src/pages/Mailboxes.tsx`.
- OAuth : objet `mail` de `oauth_connections` ; `modules/oauth-connect.ts` transmet le rappel partagé à
  `app.services.oauthPurposes.mail`. Les jetons viennent de `app.services.oauth.token(connectionId)`.
- Crochets de la boîte de réception ajoutés à `modules/conversations.ts` : `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  Le fournisseur `mailbox` se branche sur `deliverEmail` via `app.services.emailTransports`.
- Les tests utilisent de faux points d’accès Gmail/Graph/OAuth (`tests/mailbox-fakes.ts`) via `app.services.oauthFetch` :
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Rien ne parle aux
  vrais services.
