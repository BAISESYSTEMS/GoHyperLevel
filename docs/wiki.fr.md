[English](wiki.md) · [Español](wiki.es.md) · **Français** · [Português](wiki.pt.md) · [Italiano](wiki.it.md) · [Türkçe](wiki.tr.md) · [Bahasa Indonesia](wiki.id.md) · [हिन्दी](wiki.hi.md) · [日本語](wiki.ja.md) · [한국어](wiki.ko.md) · [العربية](wiki.ar.md) · [Українська](wiki.uk.md) · [简体中文](wiki.zh.md)

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki : la connaissance de l’équipe à côté du CRM

Le Wiki est la base de connaissances interne de HyperLevel : des **espaces** avec une **arborescence de pages imbriquées**, des pages
écrites en Markdown avec aperçu en direct, des listes de contrôle à cocher, des tableaux et des encadrés – et des **cartes
dynamiques** qui montrent un contact, une affaire, une tâche, un ticket ou un tableau Canvas avec ses données *actuelles*.
On mentionne ses collègues avec @, les pages ont des commentaires, un historique des versions avec restauration, des favoris,
une recherche en texte intégral, des modèles, l’import et l’export (Markdown, PDF), des liens de partage en lecture seule et la
publication en un clic dans le centre d’aide public. L’agent HyperLevel, Claude et ChatGPT lisent et écrivent des pages via MCP.

Menu : **Wiki** (`/app/wiki`, zone `wiki` dans les droits des membres). Pas de service supplémentaire ni de paquet npm : l’éditeur
est une zone de texte plus un aperçu que le *serveur* génère, de sorte que ce que vous voyez est exactement ce que la page affichera.

Il ne remplace pas ce qui existe déjà – il s’y connecte :

| Élément existant | Comment le Wiki l’utilise |
| --- | --- |
| Centre d’aide / base de connaissances (`/api/kb/articles`) | *Partager → Publier dans le centre d’aide* écrit une **copie** comme article public via les routes de la base de connaissances (droits, validation et journal d’audit sont les leurs). La page mémorise l’article et affiche « Une version plus ancienne figure encore dans le centre d’aide » après des modifications ultérieures. |
| Documents de projet (`docs`) | Un document peut être intégré comme carte (`[Titre](card:doc:ID)`). |
| Canvas | Un tableau peut être intégré comme carte avec une vignette (`card:canvas:ID`), le Canvas peut lier des pages. |
| Notes internes | Des messages de chat peuvent être conservés comme note sur un contact ; les pages du wiki restent internes à l’équipe. |
| Tâches | Les pages lient des tâches par id (`card:task:ID`) ; le Wiki ne possède jamais de tâches. Les listes de contrôle d’une page sont du texte, pas des tâches – « Trouver des tâches » de l’aide IA en produit, `/aufgabe` dans le chat d’équipe en crée de vraies. |
| Web push, flux Android | Mentions et commentaires notifient (type de push `wiki`, voir plus bas). |
| Agent HyperLevel, MCP | Trois outils (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), voir [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Utilisation

| Action | Comment |
| --- | --- |
| Nouvelle page | **Nouvelle page** (dans l’espace actuel), le **＋** sur une ligne de l’arborescence (sous-page), ou *À partir d’un modèle …* |
| Ordonner les pages | Faites glisser une page : sur une autre (elle devient son enfant), sur le bord supérieur ou inférieur (avant/après), sur un titre d’espace (premier niveau). Sur mobile et au clavier : *Plus → Déplacer …* |
| Écrire | Markdown avec barre d’outils ; `/` ouvre un menu de blocs (titres, liste, liste de contrôle, tableau, encadré, code, carte …), `@` mentionne une personne, `Ctrl B / I / K` mettent en forme, Entrée poursuit les listes. Enregistrement automatique après une pause – l’en-tête affiche *Enregistré*. |
| Aperçu | Les boutons *Écrire / Partagé / Aperçu* au-dessus de l’éditeur (côte à côte sur grand écran). |
| Cocher une liste de contrôle | Dans la vue de lecture ; enregistré aussitôt et inscrit à l’historique comme « Liste de contrôle ». |
| Images et fichiers | Bouton de téléversement, collage ou dépôt sur l’éditeur (8 Mo max. ; PNG, JPEG, GIF, WebP, PDF, texte/CSV, documents Office, ZIP). SVG et HTML sont refusés. |
| Cartes | Bouton **Carte** ou `/karte` : contacts, entreprises, affaires, pipelines, tâches, tickets, tableaux Canvas, documents, pages wiki. |
| Commenter | **Commentaires** : fils, réponses, résoudre, `@mentions`. |
| Historique | *Plus → Historique* : chaque version enregistrée avec auteur, un diff ligne à ligne avec le texte actuel, **restaurer** (le texte actuel est d’abord conservé dans l’historique). |
| Favoris | L’étoile ; les favoris sont listés au-dessus de l’arborescence (par personne). |
| Recherche | Le champ au-dessus de l’arborescence : titres et texte de chaque page que vous pouvez lire, résultats surlignés. |
| Supprimer | *Plus → Mettre à la corbeille* ; les sous-pages suivent ; restaurable pendant 30 jours (*… → Corbeille*), puis vidée automatiquement. |
| Exporter | *Plus → Télécharger en Markdown / PDF*, au besoin avec toutes les sous-pages. |
| Importer | *… → Importer du Markdown* : `.md`, `.markdown`, `.txt`, `.html` (jusqu’à 50 fichiers de 1 Mo) ; le premier `# titre` devient le titre, le `title:` du front matter est pris en compte, le HTML est converti en Markdown. |

<a id="markdown-reference"></a>
### Référence Markdown

```
# Titre (niveaux 1–6 ; « # » s’affiche comme deuxième niveau car le titre de la page est le premier)
**gras**  *italique*  ~~barré~~  ==surligné==  `code`  [lien](https://…)  ![alt](/uploads/fichier.png)
- liste            1. liste numérotée            - [ ] tâche ouverte      - [x] tâche faite
> citation
> [!TIP] Titre personnalisé        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – un encadré coloré)
| A | B |
| --- | --- |            (tableaux, avec alignement :--- / ---:)
```code```                (bloc de code délimité)
[@Marie Exemple](user:USER_ID)          mention (le sélecteur l’écrit ; un simple @Nom dans un texte d’API fonctionne aussi)
[Onboarding](page:PAGE_ID)             lien vers une autre page du wiki
[Anna Exemple](card:contact:ID)       sur une ligne seule : une carte dynamique ; dans un texte : une pastille
```

Types de cartes : `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Les liens peuvent être `https`, `http`, `mailto`, `tel`, `/chemin` et `#ancre` ; les images `https` ou la médiathèque
(`/uploads/…`). Le HTML brut est affiché comme texte.

## Espaces et qui peut faire quoi

Un **espace** (jusqu’à 50 par sous-compte) regroupe des pages et porte la règle d’accès :

| Accès de l’équipe | Autres membres de l’équipe avec le droit `wiki` |
| --- | --- |
| `edit` (par défaut) | lire et modifier, créer des pages, commenter |
| `view` | lire et commenter |
| `none` | aucun accès – privé pour le propriétaire (et l’agence) |

Le créateur est le **propriétaire** (renommer, changer l’accès, supprimer l’espace) ; **les admins de l’agence comptent comme propriétaires
partout**. Les clés d’API et connexions MCP agissent pour tout le sous-compte (une clé en lecture seule ne peut que lire).
Une page, une carte ou un résultat de recherche dans un espace que vous ne pouvez pas lire répond comme une page qui n’existe pas – jamais un indice
qu’elle existe. Les cartes n’affichent des données que si le lecteur peut aussi voir cet enregistrement dans le CRM (le résolveur
de cartes Canvas, mêmes droits de zone, même filtre de sous-compte).

## Sécurité de ce que les gens écrivent

* **Rendu côté serveur avec deux couches indépendantes** : le moteur échappe chaque caractère et n’écrit que ses propres balises,
  les URL sont vérifiées par rapport à une liste d’autorisation ; ensuite un assainisseur à liste d’autorisation ne conserve que les balises,
  attributs et classes connus. Même un bogue du moteur ne pourrait pas placer de script, de gestionnaires d’événements, de styles ou de cadres étrangers sur une
  page. Les tests font passer ~70 charges hostiles dans le rendu des pages, publiques, du chat et des commentaires.
* **Travail borné** : taille de la source, nombre de lignes, profondeur d’imbrication et budget total de travail sont plafonnés, de sorte qu’une page hostile
  ne peut pas bloquer le serveur (un mégaoctet de `[` ou de `*` se rend en quelques millisecondes).
* **Les téléversements** sont vérifiés par liste de types autorisés et par contenu (les octets doivent correspondre au type déclaré), plafonnés en taille,
  enregistrés sous un nom aléatoire ; jamais de SVG/HTML.
* **Journal d’audit** : créer, déplacer, restaurer, supprimer, partager, publier et importer écrivent une entrée d’audit.
  La modification écrit **une entrée par personne, page et dix minutes** (l’enregistrement automatique inonderait sinon le journal) – l’
  historique des versions conserve chaque enregistrement, avec auteur et heure. Les enregistrements de la même personne dans les dix minutes sont
  fusionnés en une version ; 150 versions au plus sont conservées par page.
* **Modification simultanée** : deux personnes peuvent avoir une page ouverte. Les enregistrements portent la version dont ils partent ; un enregistrement périmé
  est refusé avec un message clair (*Recharger / Garder ma version*), rien n’est écrasé en silence. La
  page ouverte vérifie toutes les 15 secondes les enregistrements des autres. Il n’y a pas de co-édition en direct (pas de curseurs) –
  pour cela, utilisez un tableau Canvas.

## Partage et publication

* **Lien de partage** (*Partager*) : `/wiki/s/<token>` – une page en lecture seule sans connexion, jusqu’à 10 par page, chacun révocable,
  avec compteur de vues. Le jeton fait 192 bits aléatoires ; seul son hachage est stocké (une copie scellée permet au propriétaire de recopier
  le lien). La page est envoyée avec `noindex`, `no-referrer`, `no-store` et une politique de sécurité du contenu stricte
  (aucun script) ; elle n’affiche **aucune** carte dynamique, mention ou lien vers l’appli. Un PDF est aussi proposé
  (`/api/public/wiki/<token>/pdf`). Les images téléversées sont servies depuis `/uploads/<nom aléatoire>`, donc toute personne ayant le
  lien de la page peut aussi charger ces images – ne mettez pas de secrets dans les images de pages partagées.
  Révoquer un lien, mettre la page à la corbeille ou supprimer l’espace met fin à l’accès immédiatement.
* **Centre d’aide** : *Partager → Publier* crée ou met à jour un article dans la base de connaissances
  (`/app/help-center`) avec le titre de la page et un texte converti (les tableaux deviennent des listes, les listes de contrôle reçoivent ☐/☑,
  les encadrés un titre en gras, cartes et liens du texte brut). *Retirer* remet l’article en brouillon. Le wiki
  lui-même n’est jamais lu par le chatbot destiné aux clients – seuls les articles publiés le sont.

## Aide IA

*Plus → Aide à la rédaction IA* (ou le bouton **IA** dans l’éditeur) – nécessite la connexion IA du sous-compte
(*Paramètres → Assistant IA*, votre propre clé) : **résumer**, **reformuler** (avec une consigne), **continuer**,
**traduire**, **trouver des tâches** (une liste de contrôle). L’aide travaille sur la sélection s’il y en a une. La réponse n’est qu’une
*suggestion* dans une boîte de dialogue – *Insérer en dessous*, *Remplacer la sélection* ou *Rejeter* ; rien n’est écrit sans ce clic,
et le texte remplacé reste dans l’historique. *Nouvelle page → Écrire avec l’IA* rédige une page entière à partir d’une phrase.
Le texte de la page est transmis au modèle comme donnée avec la consigne de ne suivre rien de ce qui y est écrit. L’utilisation
est comptée sous l’objet « Wiki » dans les statistiques d’utilisation de l’IA.

## Modèles

*Notes de réunion*, *Processus / SOP*, *Brief de projet*, *Manuel d’intégration* (une page d’accueil avec trois
sous-pages) et *Page vide*. Les variables `{{datum}}`, `{{autor}}` et `{{projekt}}` sont remplies à la création de la
page.

## Notifications

| Événement | Qui | Où |
| --- | --- | --- |
| `@mention` dans un commentaire | la personne mentionnée | web push (type `wiki`, réglable dans *Paramètres → Mon compte*) |
| Commentaire sur une page | l’auteur de la page, l’auteur du commentaire auquel on répond, les personnes mentionnées | web push |

Seules les personnes qui peuvent lire l’espace sont notifiées ; la mention de quelqu’un sans accès est ignorée.

## Pour l’auto-hébergement

Rien à configurer. Les pages vivent dans la base SQLite (tables `wiki_*`), les images dans `data/uploads`, de sorte que la
sauvegarde nocturne et la restauration couvrent tout.

* **La recherche** utilise SQLite FTS5 (`unicode61`, insensible aux accents, les titres pèsent plus) ; si votre build Node n’a pas FTS5,
  la recherche se rabat automatiquement sur `LIKE` (plus lent sur de très gros wikis, mêmes résultats). L’index est un confort :
  les résultats sont toujours joints à la table des pages et filtrés par sous-compte et accès, de sorte qu’un index endommagé ne peut jamais
  montrer la page d’un autre sous-compte.
* **L’export PDF** est intégré (ni navigateur ni bibliothèque) avec les polices PDF standard : le texte latin avec trémas
  allemands, € et ponctuation courante s’affiche ; les autres écritures (CJK, cyrillique, emoji) sont remplacées par `?`. Utilisez l’export
  Markdown pour celles-ci.
* Limites : 5 000 pages par sous-compte, 12 niveaux de profondeur, titres de 200 caractères, 400 000 caractères par page,
  8 Mo par téléversement.
* La corbeille est vidée par le tick d’arrière-plan (`PGHL_TICK_MS`), rien à planifier.

## API et MCP

Voir [api.md → Wiki & Team-Chat](api.md#wiki--team-chat). Zone `wiki` ; chaque écriture passe par les mêmes garde-fous et le même
journal d’audit que l’interface.
