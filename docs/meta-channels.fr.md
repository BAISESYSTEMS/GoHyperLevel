[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · **Français** · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger et Instagram

WhatsApp Business (Cloud API), Facebook Messenger et Instagram Direct arrivent directement dans **Conversations** – à côté de l’e-mail, du SMS et du chat en direct. Chaque sous-compte connecte son propre numéro et une ou [plusieurs pages avec leurs comptes Instagram](#multiple-pages-and-instagram-accounts).

- **Boîte de réception :** une icône de canal sur chaque conversation et chaque message, un filtre par canal, images/messages vocaux/vidéos/documents directement dans le message, positions comme lien de carte, statut *envoyé → remis → lu* (ou *échoué* avec la raison).
- **Répondre :** le champ de saisie affiche les onglets *WhatsApp*, *Messenger* ou *Instagram*. Le champ indique si la fenêtre de 24 heures est ouverte. En dehors de la fenêtre, WhatsApp propose les **modèles** approuvés (aperçu, remplir les variables).
- **Contacts :** les expéditeurs WhatsApp sont associés par numéro de téléphone (E.164, comme dans le module de contacts) – les contacts existants sont réutilisés et non renommés. Les expéditeurs Messenger/Instagram reçoivent un contact avec le nom du profil Meta (dans la mesure où Meta le fournit) et le tag `messenger` ou `instagram` ; l’appli mémorise l’association PSID/IGSID → contact.
- **Automatisations :** déclencheur « Message reçu » avec canal *WhatsApp/Messenger/Instagram* ; action **« Envoyer WhatsApp »** (texte dans la fenêtre de 24 heures, sinon un modèle – ou toujours l’un des deux ; les variables comme `{{contact.first_name}}` fonctionnent). « STOP » active « Ne pas déranger ».
- **API et MCP :** `POST /api/messages` avec `channel: whatsapp|messenger|instagram`, modèles via `POST /api/messages/meta` ; outils MCP `ghl_send_message` (tous canaux), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Prérequis : HyperLevel est joignable à une adresse **https** publique (`PGHL_BASE_URL`), sinon Meta ne peut pas livrer les messages.

<a id="1-create-the-meta-app"></a>
## 1. Créer l’appli Meta

1. Ayez un portefeuille d’entreprise sur [business.facebook.com](https://business.facebook.com) (vérifiez-le plus tard pour des limites plus élevées).
2. Sur [developers.facebook.com](https://developers.facebook.com/apps) → **Créer une appli** → cas d’usage *Autre* → type **Entreprise** → reliez-la au portefeuille d’entreprise.
3. **Paramètres de l’appli → Général :** copiez la **clé secrète de l’appli**. Elle va dans HyperLevel sous **Paramètres → Canaux → Clé secrète de l’appli**. Sans elle, HyperLevel n’accepte aucun message – chaque livraison est vérifiée avec la signature `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. Dans l’appli, **Ajouter un produit → WhatsApp**. Sous **WhatsApp → Configuration de l’API**, ajoutez un numéro à vous (ou utilisez le numéro de test pour essayer). Le numéro ne doit pas fonctionner en même temps dans l’appli WhatsApp ordinaire.
2. Copiez-y l’**ID du numéro de téléphone** (*Phone number ID*, pas le numéro lui-même) et l’**ID du compte WhatsApp Business** (*WhatsApp Business Account ID*).
3. Créez un **jeton permanent** (le jeton de la page API expire après 24 heures) :
   - Paramètres de l’entreprise → **Utilisateurs → Utilisateurs système** → *Ajouter* (rôle Admin).
   - *Attribuer des actifs* : l’appli et le compte WhatsApp (contrôle total).
   - *Générer un nouveau jeton* : choisissez l’appli, expiration **Jamais**, autorisations `whatsapp_business_messaging` et `whatsapp_business_management`.
4. Dans HyperLevel, **Paramètres → Canaux** : saisissez l’ID du numéro de téléphone, l’ID du compte et le jeton → **Enregistrer** → **Tester la connexion** (affiche le nom affiché, le numéro et la note de qualité).
5. **Webhook :** dans l’appli sous **WhatsApp → Configuration → Modifier le webhook**, saisissez l’**URL de rappel** (`https://<domaine>/hooks/meta/<locationId>`) et le **jeton de vérification** de HyperLevel → *Vérifier et enregistrer*. Abonnez-vous ensuite au champ de webhook **`messages`**.
   Sinon, **« S’abonner aux webhooks chez Meta »** dans HyperLevel définit l’URL de rappel pour ce seul compte WhatsApp (remplacement de webhook) et abonne l’appli au compte ; le champ `messages` doit tout de même être abonné dans l’appli.
6. Passez l’appli en **Live**. En mode développement, les messages ne vont qu’aux numéros de test enregistrés (erreur « not allowed to send to this number »).
7. Dans le **WhatsApp Manager**, ajoutez un moyen de paiement et créez des **modèles** (catégorie Marketing, Utilitaire ou Authentification). Les modèles approuvés apparaissent dans HyperLevel après quelques minutes (la liste est mise en cache 5 minutes). Sont pris en charge : en-têtes de texte, en-têtes image/vidéo/document (via lien https), variables `{{1}}` ou nommées `{{vorname}}`, et boutons de réponse, de téléphone et de lien.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger et Instagram Direct

1. La page Facebook appartient au portefeuille d’entreprise ; le compte professionnel Instagram est lié à la page. Dans l’appli Instagram : **Paramètres → Messages et réponses aux stories → Outils connectés → Autoriser l’accès aux messages**.
2. Dans l’appli, **Ajouter un produit → Messenger** (pour Instagram aussi **Instagram** avec *Facebook Login*).
3. **Jeton de page :** attribuez la page comme actif à l’utilisateur système et générez un jeton (expiration *Jamais*) avec `pages_messaging`, `pages_manage_metadata`, `pages_show_list` et, pour Instagram, `instagram_basic` et `instagram_manage_messages`.
4. Saisissez dans HyperLevel l’**ID de la page** (page → À propos → Transparence de la page) et l’**ID du compte Instagram** (dans le Graph API Explorer : `GET /<page-id>?fields=instagram_business_account`), plus le jeton → Enregistrer → Tester la connexion.
5. **Webhooks :** sous **Messenger → Paramètres → Webhooks** (objet *Page*) et pour l’objet **Instagram**, saisissez la même URL de rappel et le même jeton de vérification. Champs : `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (éventuellement `message_reactions`).
6. La page doit abonner l’appli : **« S’abonner aux webhooks chez Meta »** dans HyperLevel le fait (`POST /<page-id>/subscribed_apps`) ; sinon utilisez « Ajouter une page » dans les paramètres Messenger de l’appli.
7. Pour les messages de n’importe qui, l’appli a besoin d’une **vérification de l’appli** (Advanced Access) pour `pages_messaging` et `instagram_manage_messages`. D’ici là, cela ne fonctionne qu’avec des personnes ayant un rôle dans l’appli.

Les noms viennent du profil Meta (`first_name/last_name` ou `name/username`). Si l’autorisation manque, le contact s’appelle « Contact Messenger » ou « Contact Instagram » et peut être renommé.

<a id="multiple-pages-and-instagram-accounts"></a>
## Plusieurs pages et comptes Instagram

Un sous-compte peut connecter **plusieurs pages Facebook** (chacune avec un compte Instagram lié) – p. ex. une page par agence ou par marque. Sous **Paramètres → Canaux → Pages et comptes Instagram** → *+ Autre page* : saisissez l’ID de la page, éventuellement l’ID du compte Instagram, et le jeton de **cette** page ; *Tester la connexion* lit les noms et identifiants de toutes les pages, et *S’abonner aux webhooks chez Meta* abonne chaque page.

- **Entrant :** chaque message est affecté à la bonne page via l’ID de page ou l’ID de compte Instagram (`entry.id` du webhook) – y compris entre sous-comptes avec la même clé secrète d’appli.
- **Boîte de réception :** avec plus d’une page, la page apparaît comme sous-canal sur le message (« Messenger · Agence Nord », « Instagram · @marque »), et le champ de saisie indique par quelle page part la réponse.
- **Répondre :** Facebook attribue des ID de personne distincts (PSID/IGSID) par page. HyperLevel mémorise à quelle page quelqu’un a écrit et répond avec le **jeton de cette page**. Si une page est retirée, on ne peut plus répondre à ses contacts (erreur « … n’est plus connectée »).
- **Migration :** l’ancienne page unique est automatiquement devenue la première page de la liste lors de la mise à jour (migration `002-pages`), et ses contacts lui restent affectés. Les champs `page_id`, `page_token`, `ig_account_id` de `PUT /api/settings/meta` modifient toujours cette première page.
- Les [avis de Facebook](reputation.md) choisissent l’une des pages, les [commentaires dans la boîte de réception](social-comments.md) répondent avec le jeton de la page dont la publication a été commentée. [Comment to DM](comment-to-dm.md) fonctionne avec la première page.

<a id="comments-under-posts-comment-to-dm"></a>
## Commentaires sous les publications (comment to DM)

La même connexion porte aussi [Comment to DM](comment-to-dm.md) : quand un mot-clé apparaît dans un commentaire sous une publication Instagram, un Reel ou une publication Facebook, HyperLevel répond publiquement et envoie en privé un message avec un lien. Pour cela, abonnez-vous en plus dans le webhook : Instagram `comments`, page `feed` (le bouton *S’abonner aux commentaires* sur la page *Comment to DM* le fait via l’API) et les autorisations `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata` ; pour les comptes d’autrui, l’appli a besoin d’Advanced Access (vérification de l’appli) – détails dans le guide.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Une appli Meta pour plusieurs sous-comptes

Une appli Meta n’a qu’**une seule** URL de rappel par produit. Deux voies :

- **Une appli distincte par client** – chacun saisit sa propre `…/hooks/meta/<locationId>`.
- **Une appli d’agence** – saisissez **la même clé secrète d’appli** dans tous les sous-comptes et utilisez dans l’appli l’URL de rappel de l’un quelconque de ces sous-comptes. HyperLevel affecte chaque message au bon sous-compte via l’ID du numéro de téléphone, l’ID de page ou l’ID Instagram (seulement entre sous-comptes ayant la même clé secrète d’appli). Pour WhatsApp, « S’abonner aux webhooks chez Meta » définit de toute façon une adresse propre par compte WhatsApp.

Les messages vers des ID qui n’appartiennent à aucun sous-compte sont ignorés ; la mention s’affiche sous **Paramètres → Canaux**.

<a id="24-hour-window-and-costs"></a>
## Fenêtre de 24 heures et coûts

- **Fenêtre :** vous ne pouvez envoyer du texte libre que dans les 24 heures suivant le dernier message du contact. Sur WhatsApp, en dehors de la fenêtre (et pour le tout premier message), seul un **modèle approuvé** fonctionne ; Messenger et Instagram n’autorisent rien en dehors de la fenêtre (les message tags ne sont pas pris en charge ici). HyperLevel le vérifie avant l’envoi et affiche l’état dans le champ de saisie.
- **WhatsApp coûte de l’argent :** Meta facture les modèles par catégorie (Marketing, Utilitaire, Authentification) et par pays du destinataire – auparavant par conversation de 24 heures, désormais par message modèle. Les réponses dans la fenêtre sont actuellement gratuites. Prix actuels : [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger et Instagram sont gratuits.

<a id="what-the-app-stores"></a>
## Ce que l’appli enregistre

- Les ID en clair, **jetons et clé secrète de l’appli chiffrés** (AES-256-GCM avec la clé du serveur du dossier de données) ; ils ne sont jamais renvoyés au navigateur. Si la clé du serveur est changée, les jetons doivent être saisis de nouveau.
- Les messages dans la table de messages normale (`channel` = `whatsapp`/`messenger`/`instagram`), chaque message Meta une seule fois (Meta livre plusieurs fois en cas d’erreur).
- Les médias seulement comme référence : HyperLevel ne récupère les fichiers WhatsApp que lorsque vous les consultez, via la Graph API (Meta les conserve 30 jours), et les pièces jointes Messenger/Instagram via le lien CDN de Meta. Le jeton ne va ainsi qu’aux propres serveurs de Meta.
- Les messages écrits directement dans l’appli WhatsApp Business, Meta Business Suite ou Instagram n’apparaissent pas (Meta ne les envoie pas, ou seulement comme « écho », qui est ignoré).

<a id="troubleshooting"></a>
## Dépannage

| Message | Cause |
| --- | --- |
| Meta : « L’URL de rappel n’a pas pu être vérifiée » | Jeton de vérification mal copié, adresse non joignable en https, ou un proxy bloque `/hooks/` |
| Aucun message entrant, « Rien reçu pour l’instant » | Champ `messages` non abonné, page non abonnée, appli en mode développement |
| 401 « Invalid signature » dans le journal du serveur | La clé secrète de l’appli dans HyperLevel ne correspond pas à l’appli |
| « Jeton d’accès invalide ou expiré » | Un jeton de courte durée a été utilisé – saisissez un jeton permanent d’utilisateur système |
| « Hors de la fenêtre de 24 heures » | Envoyez un modèle ou attendez que le contact écrive |
| « Le destinataire n’est pas autorisé comme numéro de test » | Appli encore en mode développement |
| « …vers un ID inconnu … ignoré » | Vérifiez l’ID du numéro de téléphone/l’ID de page/l’ID Instagram dans les paramètres |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Autres points d’accès : `GET /api/messages/meta/status?contact_id=` (canaux, destinataires, état de la fenêtre, `via` = page de la réponse), `GET /api/messages/meta/media/:messageId` (fichier d’un message entrant), `GET/PUT/DELETE /api/settings/meta` (avec `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Public : `GET/POST /hooks/meta/:locationId` (webhook Meta).
