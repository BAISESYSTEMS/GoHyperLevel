[English](canvas.md) · [Español](canvas.es.md) · **Français** · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas – tableaux infinis pour dessiner, planifier et concevoir

Le Canvas est le tableau blanc et la surface de conception de HyperLevel : un tableau infini par sous-compte où les gens
**et les agents IA** dessinent ensemble – cartes mentales, organigrammes, parcours client, wireframes, mises en page de
publications sociales – à côté de **cartes dynamiques du CRM** (contacts, affaires, tickets, rapports, pipelines entiers).
Pensez Excalidraw ou Miro, mais relié au reste de HyperLevel : une note adhésive devient une tâche, un workflow
devient un diagramme, un cadre devient une page de funnel, et Claude, ChatGPT ou l’agent HyperLevel peuvent dessiner sur le
même tableau pendant que vous regardez.

Menu : **Canvas** (`/app/canvas`, zone `canvas` dans les droits des membres). Pas de service supplémentaire, pas de paquet npm :
l’éditeur est du React + SVG, la scène est du JSON simple, les exports sont rendus par HyperLevel lui-même.

<a id="using-the-editor"></a>
## Utiliser l’éditeur

| Action | Comment |
| --- | --- |
| Se déplacer | Molette de la souris / deux doigts déplacent, `Ctrl` + molette ou pincement zoome, `Espace` + glisser (ou l’outil main) saisit le tableau, la mini-carte saute, `⇧1` ajuste tout, `⇧2` la sélection |
| Dessiner | Rectangle `R`, ellipse `O`, losange `D`, ligne `L`, flèche `A`, stylo `P` (lissé, sensible à la pression), texte `T` (ou double-clic), note adhésive `S`, cadre `F`, gomme `X` |
| Flèches | Commencez ou terminez une flèche sur une forme et elle **s’accroche** : elle suit quand la forme bouge. Droite, coudée ou courbe, avec des pointes et une étiquette (double-clic) |
| Cadres / plans de travail | Préréglages Bureau 1440, Tablette 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Diapositive 16:9. Ce qui est déposé dedans appartient au cadre et le suit |
| Insérer | Images (téléversement, glisser-déposer, coller avec `Ctrl V`, médiathèque, **Studio IA**), icônes du jeu d’icônes de l’appli, tableaux (coller depuis Excel), graphiques (barres, courbe, aire, camembert, anneau), modèles, texte Mermaid, **cartes CRM dynamiques** |
| Style | Couleurs, remplissage, trait, opacité, coins, police, taille – et **Dessiné à la main** : les mêmes formes avec un aspect de croquis dessiné à la main |
| Sélectionner | Clic, `⇧` clic, cadre de sélection, lasso (`Q` ou `Ctrl` + glisser), `Ctrl A` ; les groupes se sélectionnent d’un bloc |
| Organiser | Guides intelligents et magnétisme de grille, aligner et répartir, ordre d’empilement (`[` `]`), grouper `Ctrl G`, verrouiller `Ctrl L`, masquer, panneau des calques |
| Modifier | Annuler/rétablir `Ctrl Z` / `Ctrl ⇧ Z`, copier/coller (aussi entre tableaux), dupliquer `Ctrl D` ou `Alt` + glisser, les flèches du clavier déplacent d’un cran |
| Commenter | `C` épingle un commentaire à un élément ou un endroit ; `@Nom` mentionne un collègue (push + notification dans l’appli) ; résoudre les fils |
| Aide | `?` liste tous les raccourcis. Les modes sombre et clair suivent l’appli ; l’éditeur fonctionne au toucher et au stylet (téléphones, tablettes, l’appli Android) |

<a id="templates"></a>
### Modèles

Carte mentale, organigramme, parcours client, plan de funnel, processus de vente, organigramme d’entreprise, SWOT, kanban, kit
de wireframes et mises en page de publications sociales – disponibles à la création d’un tableau, depuis la barre d’outils et comme `template` dans
l’API / MCP. Ce sont des éléments ordinaires : modifiez-les comme tout ce que vous dessinez.

<a id="boards-access-and-sharing"></a>
### Tableaux, accès et partage

* Un tableau appartient à un sous-compte. Le créateur est le **propriétaire** ; les admins d’agence comptent comme propriétaires partout.
* **L’accès de l’équipe** détermine ce que tous les autres avec le droit `canvas` dans ce sous-compte peuvent faire :
  `edit`, `view` (regarder et commenter) ou `none` (privé). Le propriétaire peut donner à certaines personnes un autre rôle
  (*Partager → Équipe*).
* **Lien public** (*Partager → Lien public*) : page en lecture seule avec zoom et déplacement, sans connexion, qui s’actualise
  d’elle-même. Les cartes CRM n’y montrent aucune donnée en direct. Jusqu’à 10 liens par tableau, chacun révocable, avec un compteur de vues.
* **Les clés d’API et connexions MCP** agissent pour tout le sous-compte (comme toute autre API). Une clé en lecture seule
  ne peut pas dessiner.
* **Versions :** le tableau s’enregistre toutes les 30 minutes pendant qu’il est modifié (les 30 dernières sont conservées), vous pouvez
  enregistrer des versions nommées et en restaurer une – l’état actuel est d’abord enregistré, rien n’est perdu.

<a id="crm-on-the-board"></a>
## Le CRM sur le tableau

* **Cartes dynamiques** – `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (un rapport enregistré en graphique ou en chiffres) et `pipeline` (le tableau entier avec étapes et affaires). Elles montrent
  l’enregistrement **actuel**, s’actualisent chaque minute et l’ouvrent au double-clic. Chaque carte est lue avec les
  droits propres du lecteur : un membre sans la zone `helpdesk` voit une carte d’erreur au lieu d’un ticket, les enregistrements
  d’autres sous-comptes ne s’affichent jamais. Les liens publics et les exports de pages partagées ne contiennent jamais de données en direct.
* **Sur le Canvas :** les pages de contact, d’entreprise, de ticket, de pipeline et de workflow ont un bouton *Sur le Canvas* qui place
  l’enregistrement comme carte dynamique (un workflow comme diagramme) sur un tableau existant ou nouveau et ouvre le tableau sur place.
* **Note adhésive → tâche ou affaire :** sélectionnez des notes (ou toute forme avec du texte) → *En tâche* / *En affaire*. La
  première ligne devient le titre, un montant comme « 5 000 € » la valeur de l’affaire. La note est remplacée par une carte dynamique
  du nouvel enregistrement. Chaque écriture passe par la route normale (mêmes droits, validation, journal d’audit).
* **Workflow → diagramme :** *⋯ → Workflow en diagramme* dessine déclencheur, étapes et branches d’une automatisation
  comme organigramme ; le cadre renvoie vers le workflow.
* **Organigramme → brouillon de workflow :** *⋯ → Organigramme → Brouillon de workflow* transforme un organigramme en **brouillon** de
  workflow (début → déclencheur, formes → étapes comme e-mail, SMS, attente, tag, tâche, losanges → si/sinon). Rien ne
  s’exécute avant que vous le vérifiiez et l’activiez.
* **Cadres → pages de funnel :** *⋯ → Cadre → Pages de funnel* (ou *En pages de funnel* dans l’inspecteur) crée
  une page par cadre, de gauche à droite : un texte grand ou en gras devient des titres, un autre texte des paragraphes, des formes
  colorées avec du texte des boutons, les images restent des images.

<a id="output"></a>
## Sortie

*Exporter* rend le tableau entier, la sélection ou un cadre en **PNG** (1–4×, éventuellement transparent ou
sombre), **SVG** (le texte reste du texte) ou **PDF** (vectoriel ; une page par cadre si vous le souhaitez). De là :

* *Dans la médiathèque / utiliser …* enregistre l’image dans la médiathèque et la propose comme **brouillon de publication sociale**
  (planificateur social), **brouillon de campagne e-mail**, image de **page de funnel** ou simplement un lien.
* Les mêmes exports sont disponibles pour les agents (`ghl_canvas_export`) et comme liens
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## IA

* **Dessiner avec l’IA** (`K` sur le tableau, ou dans la vue d’ensemble des tableaux) : décrivez un organigramme, une carte mentale, un organigramme d’entreprise,
  un diagramme ou un wireframe en une phrase. Le résultat est un dessin normal et modifiable (nœuds, flèches accrochées,
  groupes comme cadres) placé à un endroit libre. Avec une sélection, le texte sert de contexte.
* **Expliquer la sélection** – écrit un court résumé de la sélection comme note à côté.
* **Transformer en tâches** – déduit des tâches de la sélection et les dispose comme cartes de tâches dynamiques.
* **Ranger la mise en page** – dispose les formes reliées (arbre, flux ou grille) sans aucun appel IA.

Cela utilise la connexion IA du sous-compte (*Paramètres → IA*, objet « Canvas ») et compte dans la
limite IA mensuelle. Sans connexion, les boutons répondent par une erreur claire ; tout le reste fonctionne.

<a id="agents-and-mcp"></a>
## Agents et MCP

Chaque tableau est une API, de sorte que les agents travaillent sur exactement les mêmes objets que les gens voient. Les modifications apparaissent **en direct** pour
tous ceux qui regardent, avec un **curseur d’agent étiqueté** (le nom de la clé ou « Agent IA (pour le compte de …) »).
Un clic sur une personne (ou un agent) dans l’en-tête la **suit** : votre vue reste centrée sur son curseur jusqu’à ce que vous déplaciez,
zoomiez ou appuyiez sur ✕. *L’équipe est ici → Afficher les curseurs des autres : Désactivé* masque les curseurs des autres et cesse d’envoyer le vôtre
([Collaboration en direct](collaboration.md)).

| Outil | Fait |
| --- | --- |
| `ghl_canvas_list` | Tableaux d’un sous-compte, avec nombre d’éléments, dernière modification et qui regarde |
| `ghl_canvas_create` | Nouveau tableau – vide, à partir d’un modèle, de Mermaid ou avec des éléments |
| `ghl_canvas_get` | Éléments en JSON, un **plan textuel** (cadres, contenus, flèches de → vers) et/ou une image SVG |
| `ghl_canvas_add_elements` | Beaucoup d’éléments à la fois ; les flèches relient par `from`/`to` ; `ref` nomme, `at` place à côté de quelque chose, `in` place dans un cadre, `layout` organise |
| `ghl_canvas_update_elements` | Modifier des champs ; `base_version` signale les conflits, `strict` refuse les écritures périmées |
| `ghl_canvas_delete_elements` | Supprimer (les cadres emportent leur contenu) |
| `ghl_canvas_layout` | Mise en page automatique : arbre, flux, carte mentale, radiale, grille – pour des éléments existants ou un nouveau graphe |
| `ghl_canvas_from_mermaid` | Organigramme, carte mentale ou diagramme de séquence Mermaid comme éléments modifiables |
| `ghl_canvas_export` | PNG / SVG / PDF dans la médiathèque, renvoie l’URL |
| `ghl_canvas_comment` | Commenter un élément ou un endroit ; `@Nom` notifie |

L’**agent HyperLevel** (Ctrl/⌘ + J) propose automatiquement ces outils (groupe « Canvas ») ; quand un tableau est ouvert,
il sait lequel. Essayez : *« Dessine sur ce tableau le parcours client de notre cours en ligne »*, *« Crée une tâche pour chaque
note ici »*, *« Exporte le cadre ‹ Mobile › en PNG et fais-en un brouillon de publication sociale »*.
Claude, ChatGPT et Codex utilisent les mêmes outils via `/mcp`. Les résultats des outils incluent un `link` vers le tableau
(`/app/canvas/<id>?focus=<ids>` l’ouvre zoomé sur ce qui vient d’être dessiné).

<a id="the-scene-model"></a>
## Le modèle de scène

Un tableau est une liste plate d’éléments avec des ids stables ; les coordonnées sont des unités de tableau (1 unité = 1 px à 100 %),
`x`/`y` est le coin supérieur gauche, `y` croît vers le bas. Du pur JSON – c’est ce que l’API stocke et que les agents lisent.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Types : `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (stylo), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Champs communs : `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, texte (`text fontSize font bold italic align valign
color`), structure (`groupIds frameId locked hidden name link meta`). Champs par type : `points`, `start`/`end`
(accroches), `route`, `startHead`/`endHead` (lignes), `preset` (cadres), `src` (images : fichiers de la médiathèque
uniquement), `icon`, `cells`/`header` (tableaux), `chart`, `card {kind,id}`. Chaque champ est validé et borné à
l’écriture ; les champs inconnus sont ignorés, `null` supprime un champ facultatif. Le serveur attribue `version` et `seed`.

Limites : 5 000 éléments par tableau, 1 000 opérations par requête, 10 000 caractères de texte, 4 000 points par
trait, 400 cellules de tableau, 200 valeurs de graphique, 8 Mo par image.

## API

Toutes les routes relèvent de la zone `canvas` ; `X-Location-Id` (ou `?locationId=`) choisit le sous-compte comme
partout ailleurs. Détails de l’accès : propriétaire > edit > view, voir plus haut.

| Méthode | Chemin | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Lister les tableaux (+ @mentions non lues) / créer (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Liste des modèles · commentaires ouverts qui me mentionnent · images de la médiathèque |
| GET / PATCH / DELETE | `/api/canvas/:id` | Lire (`?outline=1&svg=1`) / renommer, réglages, `team_access` / supprimer |
| POST | `/api/canvas/:id/duplicate` | Copier un tableau |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` – versions d’éléments, fusion par champ, résultats par opération (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Création adaptée aux agents : `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Rattrapage après une reconnexion |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE** : `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (le flux d’une personne se termine avec sa connexion – déconnectée, révoquée, expirée – ou son accès au tableau ; le flux d’une clé ou d’une connexion MCP se termine quand la clé est supprimée ou la connexion coupée). Tableau plein (200 spectateurs) : 503 au lieu d’un flux |
| POST | `/api/canvas/:id/presence` | Curseur/sélection (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Insérer un modèle / un texte Mermaid / une mise en page automatique |
| POST | `/api/canvas/:id/cards` | Résoudre des cartes dynamiques (`refs: [{kind,id}]`) avec les droits de l’appelant |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Rendu (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Idem, enregistré dans la médiathèque (renvoie `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Téléverser une image (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 Mo, contenu vérifié) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Qui peut voir le tableau / définir le rôle d’une personne (propriétaire) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Liens publics (propriétaire) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versions |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Commentaires avec `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Notes → tâches/affaires (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Workflow → diagramme, organigramme → brouillon de workflow, cadres → pages de funnel |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Page publique en lecture seule et son JSON (sans connexion) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Pour l’appli Android : tableaux de tous les sous-comptes visibles, rendus en SVG |

**Concurrence :** chaque élément a une `version`. Les modifications sont fusionnées par champ (le dernier écrivain gagne par champ),
`baseVersion` transforme une course perdue en un résultat `conflict` avec l’élément fusionné, `strict: true` fait que le
serveur refuse les écritures périmées. Les éléments supprimés laissent une pierre tombale, de sorte qu’une mise à jour tardive ne les ressuscite pas –
seul un `add` (annuler) le fait.

<a id="security"></a>
## Sécurité

* Le texte n’est **jamais** émis comme balisage : SVG et PDF sont construits à partir de valeurs échappées uniquement ; les liens sont limités
  à `http(s)://` et `/app/…` ; les images uniquement depuis la médiathèque (`/uploads/<fichier>`), les points d’accès SVG
  envoient une `Content-Security-Policy` stricte.
* Chaque route filtre par sous-compte ; tableaux, commentaires, liens et versions d’autres sous-comptes sont
  invisibles (fait partie des tests d’isolation des locataires). Les cartes dynamiques utilisent les droits de zone de l’appelant.
* Les liens publics sont des jetons impossibles à deviner (seul le SHA-256 est stocké), révocables, en lecture seule et masquent les
  données CRM en direct ; la page ne charge aucune ressource tierce et porte une `Content-Security-Policy` stricte.
* Les agents sont liés au sous-compte et aux droits de la clé ou de l’utilisateur ; les modifications apparaissent dans le journal d’audit
  (`canvas.edit`, au plus une ligne par personne et par tableau toutes les 10 minutes pendant la modification).

<a id="phones-tablets-and-the-android-app"></a>
## Téléphones, tablettes et l’appli Android

L’éditeur est conçu pour le toucher et le stylet : un doigt dessine (avec un outil) ou déplace (avec l’outil de sélection), deux
doigts déplacent et zooment, l’appui long ouvre le menu contextuel, les panneaux deviennent des feuilles du bas et la barre d’outils une
barre défilante. Dans l’appli Android, il s’exécute dans la WebView de l’appli comme le reste de la web-app (`/app/canvas`
s’y ouvre). Pour les listes et aperçus natifs, l’API de l’appli fournit `GET /api/mobile/canvases` (tous les tableaux des
sous-comptes visibles, avec `access`, `web_url`, `svg_url`) et `GET /api/mobile/canvases/:id/svg` (une image rendue du
tableau, `?theme=dark`, `?max=<px>`), avec le jeton d’appareil et les droits de l’utilisateur.
