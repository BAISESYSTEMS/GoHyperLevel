[English](team-chat.md) · [Español](team-chat.es.md) · **Français** · [Português](team-chat.pt.md) · [Italiano](team-chat.it.md) · [Türkçe](team-chat.tr.md) · [Bahasa Indonesia](team-chat.id.md) · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat d’équipe – parler à son équipe dans HyperLevel

Le chat d’équipe est la messagerie interne d’un sous-compte (et, si vous le souhaitez, de toute l’agence) : **canaux**
(publics ou privés), **messages directs et petits groupes**, **fils de discussion**, réactions emoji, @mentions, fichiers,
messages épinglés, recherche, indicateurs de saisie et présence. Il est intégré au CRM : coller un lien vers un contact ou un
ticket affiche une **carte dynamique**, `/aufgabe` crée une tâche, `/kontakt` partage un contact, `/agent` interroge l’agent HyperLevel
dans le canal. Les notifications arrivent sous forme de compteurs dans l’appli, de **web push** et dans l’**appli Android**.

Menu : **Chat d’équipe** (`/app/team-chat`, zone `teamchat` dans les droits des membres) avec une pastille de non-lus. Pas de service supplémentaire,
pas de paquet npm, rien à installer : la partie temps réel est un flux Server-Sent-Events par onglet ouvert
(*SSE pour ce que le serveur vous dit, requêtes POST ordinaires pour tout ce que vous faites*).

Il ne remplace pas les conversations clients (**Conversations** – c’est la boîte de réception pour les clients) et ne
fait pas doublon avec d’autres éléments :

| Élément existant | Comment le chat l’utilise |
| --- | --- |
| Tâches | `/aufgabe` appelle la route des tâches en votre nom (mêmes droits, même journal d’audit) ; les cartes du chat montrent la tâche en direct. |
| Contacts, entreprises, tickets, Canvas, Wiki | Cartes dans les messages (liens collés vers `/app/contacts/…`, `/app/tickets/…` etc., ou le bouton de partage) ; un message peut être enregistré comme **note interne** sur un contact (*… → Enregistrer comme note sur un contact*). |
| Passerelle Slack | **Copie à sens unique** facultative d’un canal vers le canal Slack configuré sous *Paramètres → Autres canaux → Slack* (voir plus bas). |
| Web push, flux Android | Type de push `chat`, type d’événement de flux `chat` – voir notifications. |
| Agent HyperLevel | `/agent` exécute l’agent avec *vos* droits ; tout ce qu’il veut modifier attend *votre* clic. |

<a id="using-it"></a>
## Utilisation

| Action | Comment |
| --- | --- |
| Envoyer | Entrée envoie, Maj + Entrée passe à la ligne. Un message est du Markdown allégé : `**gras**`, `*italique*`, `` `code` ``, blocs de code, listes, citations, liens. |
| Mentionner | `@` et un nom (ou le sélecteur) ; `@alle` (aussi `@channel`, `@here`) s’adresse à tout le monde dans le canal. |
| Répondre dans un fil | Survolez un message → ↳. Les réponses restent ensemble ; le canal affiche « 3 réponses ». Les fils n’ont qu’un niveau. |
| Réagir | Survol → 😀＋, ou cliquez sur une réaction existante. Une réaction par personne et par emoji. |
| Épingler | *… → Épingler* (jusqu’à 100 par canal) ; le bouton d’épingle dans l’en-tête les liste. |
| Modifier / supprimer | *…* → *Modifier* (ses propres messages) / *Supprimer* (les siens ; les propriétaires de canal et – dans les canaux publics – les admins d’agence pour ceux des autres). Un message supprimé laisse une ligne « supprimé », son texte, ses fichiers et réactions disparaissent. |
| Fichiers | Trombone, collage ou dépôt (jusqu’à 10 par message, 8 Mo chacun ; PNG, JPEG, GIF, WebP, PDF, texte/CSV, Office, ZIP – SVG/HTML refusés). Les images s’affichent dans le message. |
| Recherche | Le champ au-dessus de la liste des canaux : trouve des messages dans tous les canaux et conversations que vous pouvez lire ; un résultat saute au message. |
| Non lu | Noms en gras et compteurs (rouge = vous avez été mentionné) ; une ligne « Nouveau » marque où vous vous êtes arrêté de lire. L’entrée de menu affiche le total des canaux non mis en sourdine. |
| Sourdine / volume | Cloche dans l’en-tête par canal : *Tous les messages*, *Mentions uniquement*, *Muet*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Canaux, messages directs et qui peut lire quoi

| Type | Qui peut lire et rejoindre |
| --- | --- |
| **Canal public** | Toute personne avec le droit `teamchat` dans ce sous-compte peut le lire et le rejoint en écrivant (ou avec le bouton *Rejoindre le canal*). |
| **Canal privé** | Seulement les membres invités. **Les admins d’agence ne peuvent pas le lire non plus** – il est invisible pour tous les autres (une requête répond « introuvable »). |
| **Canal pour toute l’agence** (créé par les admins, *Valable pour : toute l’agence*) | Apparaît dans chaque sous-compte pour les admins d’agence (les publics lisibles, rejoindre en écrivant) et pour les membres invités ; personne d’autre ne le voit. |
| **Message direct / groupe** (jusqu’à 8 personnes) | Uniquement les participants – pas même les admins d’agence. Ils appartiennent à la personne, pas à un sous-compte. |

Règles utiles à connaître : un propriétaire de canal (le créateur) renomme, définit le sujet, archive, invite dans les canaux privés et
supprime ; les canaux archivés restent lisibles. Mentionner quelqu’un qui n’est pas dans un canal privé ne fait rien (le
chat ne révèle jamais qui est à l’extérieur). Les personnes qui perdent le droit `teamchat` ou l’accès au sous-compte perdent le
canal aussitôt, y compris leur flux ouvert. Un flux se termine aussi avec la connexion avec laquelle il a été ouvert : se déconnecter,
« déconnecter les autres appareils », une session révoquée ou un nouveau mot de passe le terminent aussitôt, une session expirée dans les 20 secondes
(le navigateur reçoit `bye` et ne réessaie que lorsque l’onglet est de nouveau consulté).

<a id="commands"></a>
### Commandes

| Commande | Ce qui se passe |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Crée une tâche. Le jour d’échéance comprend *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15* ; la première `@mention` devient la personne affectée. Le canal reçoit « 📌 Tâche créée » avec une carte dynamique. Nécessite le droit `contacts` (les tâches s’y trouvent). |
| `/kontakt Müller` | Recherche des contacts ; un résultat est publié comme carte, plusieurs proposent un petit sélecteur. |
| `/agent Wie viele Aufgaben sind überfällig?` | Publie votre question et la réponse de l’agent **dans le canal – tout le monde la lit**. L’agent voit les dix derniers messages de ce canal comme contexte (comme données, pas comme instructions) et a vos droits. Il lit librement ; s’il veut **modifier** quelque chose (créer une affaire, envoyer un message …), le message affiche « L’agent souhaite modifier quelque chose » avec des boutons **Exécuter / Refuser** – **seule la personne qui a demandé peut confirmer**, une fois, pour exactement ces arguments. Le mode « automatique » des réglages de l’agent n’est jamais utilisé ici : au maximum, il peut « demander ». |

Les commandes s’exécutent avec les droits de l’appelant via les routes normales, elles apparaissent donc dans le journal d’audit comme
tout le reste. L’agent nécessite que l’agent HyperLevel soit activé pour le sous-compte et un modèle de texte
(*Paramètres → Agent IA*, *Fournisseurs d’IA*) ; sinon la commande répond aussitôt avec cette raison.

## Notifications

| Où | Quand |
| --- | --- |
| Dans l’appli | en direct via le flux : nouveaux messages, compteurs de non-lus, saisie (« Anna écrit … »), qui est en ligne |
| Web push (type `chat`, réglable sous *Paramètres → Mon compte*) | messages directs et groupes : chaque message ; canaux : quand vous êtes **@mentionné** ou que quelqu’un répond dans un fil auquel vous avez participé – ou chaque message si vous avez choisi *Tous les messages* pour ce canal. Jamais pour les canaux en sourdine, jamais pour vos propres messages, **jamais pendant que vous regardez le chat** (un onglet au premier plan compte pendant 45 secondes après son dernier signal) |
| Appli Android (type d’événement de flux `chat`, catégorie *Chat d’équipe*) | les mêmes personnes et règles ; un appui ouvre le canal |

Les messages push portent un court aperçu de texte (160 caractères) ; les personnes qui ont perdu l’accès entre-temps sont ignorées.

<a id="slack-copy-optional"></a>
## Copie Slack (facultatif)

*Réglages du canal → « Refléter les nouveaux messages dans Slack »* (visible quand la passerelle Slack du sous-compte est
configurée et activée ; fonctionne avec le jeton de bot et avec un webhook entrant). Chaque nouveau message de ce canal
est publié dans **l’unique canal Slack utilisé par la passerelle**, sous la forme « *Nom* dans #canal : texte » – texte brut, 160 caractères
d’aperçu, sans fichiers. C’est **à sens unique** : les réponses Slack ne reviennent pas, et les canaux pour toute l’agence ne peuvent pas être reflétés.
Les canaux privés peuvent être reflétés par leur propriétaire – réfléchissez avant, les membres de Slack les liront alors.

<a id="retention"></a>
## Conservation

*Chat d’équipe → + → Réglages du chat* (nécessite le droit *Paramètres*) : conserver les messages **sans limite** (par défaut) ou
supprimer tout ce qui est plus ancien que **30, 90, 180 ou 365 jours**, avec leurs fichiers ; les messages épinglés restent ; un fil est supprimé
avec son premier message. Les admins d’agence définissent la valeur pour les canaux de toute l’agence séparément. Le nettoyage s’exécute
toutes les 30 minutes dans le tick d’arrière-plan et n’écrit pas de lignes d’audit par message (le réglage lui-même est audité).
Supprimer un canal supprime définitivement ses messages et fichiers.

<a id="realtime-and-self-hosting"></a>
## Temps réel et auto-hébergement

* Un processus HyperLevel sert les flux (un hub en mémoire) ; un redémarrage fait se reconnecter les navigateurs d’eux-mêmes
  (`EventSource` retry 3 s) et le chat recharge ce qu’il a manqué. Capacité : 600 flux ouverts, 8 par personne ; un serveur
  plein répond 503 (l’onglet réessaie quand il est de nouveau consulté – pas de reconnexion toutes les 3 s) ; un battement de cœur toutes les 20 s
  empêche les proxys de fermer les flux inactifs et abandonne les flux morts.
* **Proxy inverse :** le flux ne doit pas être mis en tampon. HyperLevel envoie `X-Accel-Buffering: no` et
  `Cache-Control: no-transform` ; avec nginx, réglez aussi `proxy_read_timeout` généreusement (le battement de cœur est de 20 s) et
  n’activez jamais la mise en tampon des réponses pour `/api/team-chat/stream`. Si le
  flux est bloqué, le chat fonctionne quand même – les messages apparaissent après envoi ou rechargement – mais pas en direct.
* Les fichiers sont stockés sous `data/teamchat-files` (noms aléatoires, servis uniquement via la route authentifiée avec
  `nosniff` et une politique de sécurité du contenu verrouillée) ; la sauvegarde couvre le dossier. Le mode démo le vide à la réinitialisation.
* **Limite de débit :** 20 messages par personne par 10 secondes ; messages jusqu’à 8 000 caractères.
* **La recherche** est SQLite FTS5 avec un repli `LIKE`, jointe à la table des messages pour que les règles de sous-compte et d’
  accès s’appliquent toujours.
* Confidentialité : les messages ne sont envoyés nulle part, sauf la copie Slack facultative, les aperçus push (via les services push
  des navigateurs, texte seul) et l’agent si quelqu’un tape `/agent`. Ils font partie de vos propres sauvegardes (base de données et `data/teamchat-files`) ;
  les messages directs et canaux privés ne sont pas visibles des admins d’agence dans l’appli.

<a id="mcp-api-and-mobile"></a>
## MCP, API et mobile

* MCP : `ghl_chat_post` et `ghl_chat_history` – **canaux publics d’un seul sous-compte uniquement** ; clés et connexions
  MCP ne voient jamais les canaux privés ni les messages directs. Les publications apparaissent comme un bot (« Appli IA »).
* Mobile (jeton d’appareil) : `/api/mobile/chat/…` pour la liste des canaux, les messages, publier et lire.
* Liste complète : [api.md → Wiki & Team-Chat](api.md#wiki--team-chat).
