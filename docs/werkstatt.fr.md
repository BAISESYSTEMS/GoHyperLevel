[English](werkstatt.md) · [Español](werkstatt.es.md) · **Français** · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Werkstatt, plugins et Marktplatz

Les souhaits que les personnes soumettent sont construits par des agents IA – d’abord uniquement pour la personne (ou le
sous-compte) qui les a souhaités, puis, s’ils font leurs preuves, pour tout le monde.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- La **Werkstatt** (l’Atelier, `/app/werkstatt`) est l’endroit où un souhait est construit : *Faire construire* sur un
  souhait (ou dans l’écran de fin de « Nouveau souhait ») amène l’IA à proposer un plan, le demandeur le confirme, la
  construction s’exécute avec un journal, un suivi des coûts et un budget mensuel par sous-compte.
- La **Marktplatz** (la Place de marché, `/app/marktplatz`) est l’endroit où les plugins sont découverts et installés –
  avec catégories, recherche, captures d’écran, notes, nombre d’installations, écrans de consentement, mises à jour et
  désinstallation.
- Les **plugins** sont de petites applications qui s’exécutent dans un bac à sable : une page de menu, un panneau sur la
  page d’un contact ou d’une affaire, un widget de tableau de bord, une action de workflow ou une tâche planifiée.

Les deux noms se trouvent dans une seule constante, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts) ;
renommez-les là, et les messages du serveur ainsi que l’application web suivent. L’interface est en allemand ; cette page
est en français.

- [Captures d’écran](#screenshots)
- [Architecture](#architecture)
- [Directives, approbation et budget](#policy-approval-and-budget)
- [Modèle minimal et Denkstufe](#model-gate-and-denkstufe)
- [Sicherheitsnetz](#sicherheitsnetz)
- [Dans le chat de l’agent](#in-the-agent-chat)
- [Licence : cœur AGPL et Pro](#license-agpl-core-and-pro)
- [Modèle de sécurité](#security-model)
- [Écrire un plugin à la main](#writing-a-plugin-by-hand)
- [Marktplatz](#marktplatz)
- [Niveau 3 : fonctions du cœur et feature flags](#stage-3-core-features-and-feature-flags)
- [Outils MCP et l’agent](#mcp-tools-and-the-agent)
- [Configuration](#configuration)
- [Test de fumée en direct](#live-smoke-test)
- [Comment tester la Werkstatt](#so-testest-du-die-werkstatt) (guide pour les testeurs)

<a id="screenshots"></a>
## Captures d’écran

| | Clair | Sombre | Téléphone |
| --- | --- | --- | --- |
| Le plan de construction (ce qui est créé, autorisations, coût) | [![Plan](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Plan, sombre](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Plan, téléphone](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Un plugin en cours d’exécution (Deal-Ampel, iframe en bac à sable) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, sombre](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, téléphone](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| La Marktplatz | [![Marktplatz](assets/marktplatz.png)](assets/marktplatz.png) | [![Marktplatz, sombre](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marktplatz, téléphone](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

Le Sicherheitsnetz et le chat de l’agent (réalisés par `scripts/werkstatt-safety-screenshots.ts`, IA scriptée, données
de démonstration fictives) :

| | Clair | Sombre | Téléphone |
| --- | --- | --- | --- |
| Chat de l’agent : le plan sous forme de carte, confirmé avec le propre bouton de la personne | [![Plan dans le chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Plan dans le chat, sombre](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Plan dans le chat, téléphone](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat de l’agent : terminé, avec l’aperçu en bac à sable, Ouvrir / Faire modifier / Écarter | [![Chat terminé](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Chat terminé, sombre](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Chat terminé, téléphone](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat de l’agent : « mach die Karten kräftiger » → version 2 avec le résumé des différences | [![Modification dans le chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Modification dans le chat, sombre](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Modification dans le chat, téléphone](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Boîte de dialogue de publication : contrôle et second avis côte à côte | [![Publication](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Publication, sombre](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Publication, téléphone](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Les versions avec leurs sceaux et les différences | [![Versions](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versions, sombre](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versions, téléphone](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| Le modèle minimal refuse (un modèle courant est connecté) | [![Modèle minimal](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Modèle minimal, sombre](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Modèle minimal, téléphone](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Directives : Mindest-Modell (modèle minimal) | [![Règle de modèle](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Règle de modèle, sombre](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Règle de modèle, téléphone](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Fournisseurs d’IA → Niveau de réflexion (Denkstufe) | [![Denkstufe](assets/ai-effort.png)](assets/ai-effort.png) | [![Denkstufe, sombre](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Denkstufe, téléphone](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

La page de détail d’un plugin avec l’aperçu en direct ([image](assets/marktplatz-detail.png)), une commande terminée avec
son journal ([image](assets/werkstatt-build-done.png)) et l’écran des directives ([image](assets/werkstatt-policy.png)).
Elles sont réalisées à partir d’une instance de démonstration fictive par `scripts/werkstatt-screenshots.ts` (IA scriptée,
sans clés ; voir [Configuration](#configuration)).

## Architecture

Tout constitue son propre ensemble de modules ; rien n’a été ajouté aux modules de fonctions existants, à l’exception de
petits points d’accroche (`app.services`, une liste de gardes, le registre des actions de workflow).

| Module | Ce qu’il fait |
| --- | --- |
| `modules/werkstatt.ts` | Constructions : analyse → plan → consentement → (approbation) → construction, journal, progression, coût, notifications dans l’application, directives, essai à blanc |
| `modules/plugins.ts` | Stockage des plugins (versions, installations, portées de déploiement), la route du pont, les routes d’interface isolées, l’action de workflow `plugin_action`, le planificateur de tâches, export/import |
| `modules/marktplatz.ts` | Catalogue, installation avec consentement, mises à jour, avis, captures d’écran, contrôle de sécurité par l’IA et publication |
| `modules/werkstatt-core.ts` | Niveau 3 : spécification + issue GitHub pour un agent de code, suivi de l’état, « im Kern enthalten » (inclus dans le cœur) |
| `modules/werkstatt-tools.ts` | Outils MCP et l’indication pour l’agent |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` et l’écran d’administration |
| `modules/ai-effort.ts` | Paramètres du niveau de réflexion (valeur par défaut de l’agence, par capacité, par sous-compte) pour `aiRun` et le chat de l’agent |
| `modules/license.ts` | `app.services.license.has('pro')` – un bouchon qui répond oui tant qu’aucun système de licence n’existe |
| `services/werkstatt/*` | Logique pure : manifeste, contrôles statiques, pont, exécuteur en bac à sable, étapes déclaratives, prompts de génération, directives, santé, modèle minimal (`modelgate.ts`, `models.ts`), signature (`signing.ts`, `trust.ts`), second avis, différences entre versions et badges |
| `services/ai-effort.ts` | Quel niveau de réflexion un modèle prend et ce que reçoit chaque fournisseur |
| `web/src/werkstatt/ChatCards.tsx` | Les cartes du chat de l’agent (plan, progression en direct, aperçu, différences) – un chunk chargé à la demande |

**Deux niveaux de construction.** L’IA (via `app.services.aiRun`, elle fonctionne donc avec Anthropic, OpenAI et toute
connexion compatible OpenAI comme OpenRouter ; sortie structurée) décide pour chaque souhait :

1. **Stufe 1 « Einrichtung »** (niveau 1 « Configuration ») – pas de code. Un plan composé de briques existantes, créé
   via l’API normale en tant qu’utilisateur demandeur, uniquement dans son sous-compte : workflows (en brouillon), champs
   personnalisés, objets personnalisés, propriétés, rapports, tableaux de bord, agents IA personnalisés (privés), modèles,
   formulaires, pipelines, tags. Tout peut être annulé.
2. **Stufe 2 « Mini-App »** (niveau 2 « Mini-appli ») – un plugin : manifeste + interface + logique serveur facultative.
   L’IA est traitée comme un auteur non fiable : sa sortie est analysée, validée, contrôlée statiquement et testée
   elle-même dans le bac à sable ; les problèmes sont renvoyés au modèle (jusqu’au nombre de *tours de correction* des
   directives, 2 par défaut) avant que la construction n’abandonne avec un message lisible. Le journal est conservé.

**La vie d’une commande :** `planning` → `planned` (le plan : ce qui est créé, autorisations, coût estimé) →
`awaiting_approval` (uniquement si les directives le demandent) → `building` → `done` | `failed` ; `cancelled`,
`rejected` et `undone` sont les autres issues. Pendant le travail, la construction affiche une ligne de progression avec
le nom des étapes (« Schritt 2 von 3: … », « Plugin wird überarbeitet (Versuch 2 von 3) ») – la page interroge le serveur
toutes les 1,5 s.

**Notifications.** Plan prêt, approbation nécessaire, approuvé/refusé, terminé/échoué : une entrée dans l’application
(bandeau sur la page de la Werkstatt, badge sous l’élément de menu), une notification push et – pour les décisions que
quelqu’un attend – un e-mail. La demande d’approbation est envoyée à tous les admins avec deux boutons push *Approuver* /
*Refuser* et deux liens dans l’e-mail (`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Les liens ne font
qu’**ouvrir** la commande avec son plan et une boîte de dialogue de confirmation – rien n’est jamais décidé par un lien ou
par un appui sur un bouton de la notification elle-même. Le type de push `werkstatt` peut être désactivé par
utilisateur comme les autres types ; les e-mails respectent l’interrupteur « E-Mail bei Antworten » (e-mail en cas de
réponses) de *Bugs et souhaits*. Les commandes et alertes qui appartiennent à un sous-compte arrivent aussi dans le fil de
notifications de l’application mobile (`/api/mobile/feed`, type d’événement `werkstatt`) ; les versions de l’application
qui ne connaissent pas ce type l’ignorent.

**Cycle de vie d’un plugin.** Un plugin a des versions (`1.0.0`, `1.0.1`, …) avec un journal des modifications ; la
première démarre en **privé** (uniquement son auteur). *Faire modifier* écrit une nouvelle version à partir d’un retour
dans le chat (l’estimation est affichée d’abord) ; les anciennes versions restent et peuvent être restaurées. Une version
qui demande plus d’autorisations que la version active nécessite un nouveau consentement avant de devenir active. Portées
de déploiement : `private` → `location` (le sous-compte) → `agency` (tous les sous-comptes, admins uniquement) →
`marketplace` (admins uniquement, après le contrôle de sécurité).

<a id="policy-approval-and-budget"></a>
## Directives, approbation et budget

*Atelier → Directives* (admins ; pour toute l’agence, stocké dans `agency_settings`). Les valeurs par défaut sont sûres :

| Paramètre | Par défaut | Signification |
| --- | --- | --- |
| Qui peut construire (`who`) | `admins` | `admins`, `team` (personnes disposant du droit « Paramètres ») ou `everyone` (tout le monde) d’un sous-compte |
| Personnes / sous-comptes autorisés en plus (`allow_users`, `allow_locations`) | vide | Ne fait qu’accorder : ces personnes (ou tout le monde dans ces sous-comptes) peuvent construire même lorsque `who` vaut `admins`. Ne restreint jamais un `who` plus large. |
| Approbation (`approval`) | activée | Les constructions par des non-admins attendent l’approbation d’un admin |
| Budget (`budget_usd`, `budgets`) | 5 $ par sous-compte et par mois | Tous les coûts IA de la Werkstatt (plans, constructions, modifications, contrôles, spécifications) comptent ; une fois épuisé, plus rien de nouveau ne démarre. Montant propre par sous-compte possible. |
| Tours de correction (`repair_rounds`) | 2 | Combien de fois le modèle peut réparer une réponse inutilisable ou un contrôle échoué (0–4) |
| Logique serveur (`server_logic`) | `script` | `script` (bac à sable), `declarative` (étapes uniquement) ou `off` |
| Hôtes externes (`allowed_hosts`) | aucun | Hôtes qu’un plugin peut déclarer pour des images/polices/scripts/connexions |
| Arrêt d’urgence (`kill`) | 10 erreurs en 10 min et ≥ 50 %, ou une moyenne de 8000 ms sur ≥ 10 appels | Voir [Arrêt d’urgence](#kill-switch) |
| Modèle minimal (`model_gate`) | activé, les quatre familles, versions plus récentes, Stufe 1 avec le modèle normal | Voir [Modèle minimal](#model-gate-mindest-modell) |
| Second avis (`second_opinion`) | activé | Pro ; la publication attend un second avis lorsqu’un second modèle est connecté |
| Plugins signés (`trusted_keys`) | aucun | Clés publiques Ed25519 dont les bundles signés comptent comme « signé » (les clés HyperLevel sont intégrées) |
| Fonctions du cœur (`core`) | – | Dépôt GitHub, agent (`@codex` / `@claude`), sous-compte détenant le jeton GitHub |

Coûts : le plan affiche le modèle et une estimation (cas typique et pire cas avec tours de correction) avant que le
demandeur ne confirme ; le coût réel de la construction (d’après l’utilisation déclarée par le fournisseur) est ajouté à
la commande et au total du mois. La connexion IA utilisée est celle que `aiRun` résout pour le sous-compte : le routage
BYOK pour « Text » (celui du sous-compte ou celui de l’agence), sinon la propre clé Anthropic/OpenAI de l’assistant.
**L’Assistant IA doit être activé dans le sous-compte** (Paramètres → Assistant IA) – la Werkstatt l’indique exactement
ainsi lorsque ce n’est pas le cas.

<a id="model-gate-and-denkstufe"></a>
## Modèle minimal et Denkstufe

<a id="model-gate-mindest-modell"></a>
### Modèle minimal (Mindest-Modell)

Écrire du code et le juger ne vaut que ce que vaut le modèle qui s’en charge. La Werkstatt travaille donc uniquement avec
un **modèle de pointe** : *Atelier → Directives → Modèle minimal*. Quatre familles sont intégrées, reconnues sans tenir
compte de la casse et aussi derrière un préfixe de fournisseur OpenRouter (`anthropic/claude-opus-5.5`) :

| Famille | Motifs |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- Les **versions plus récentes de ces familles** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) comptent aussi (interrupteur,
  activé par défaut). Les versions sont comparées, pas devinées : `claude-opus-4-20250514` n’est pas plus récent.
- Les admins peuvent désactiver les familles une par une et ajouter **leurs propres motifs** (`*my-model*` ; des globs
  avec au moins trois caractères fixes, donc pas de `*` générique).
- **La Stufe 1 peut utiliser le modèle normal** (interrupteur, activé par défaut) : planifier et construire une
  configuration à partir de briques existantes (sans code) fonctionne avec ce qui est connecté. Un plan de Mini-App
  réalisé avec un modèle plus faible est affiché avec le refus ; *Recréer le plan* le planifie à nouveau dès qu’un modèle
  de pointe est connecté.
- Ce qui est soumis au contrôle : l’écriture de plugins (`werkstatt_build`, y compris « Faire modifier »), le contrôle
  de sécurité et le second avis, les spécifications pour le cœur – et, lorsque la Stufe 1 est désactivée, le plan aussi.
  La vérification a lieu avant qu’un seul token ne soit dépensé, puis à nouveau au démarrage de la construction.
- Le refus est formulé simplement, avec un lien : « Für die Werkstatt brauchst du ein Spitzenmodell (z. B. GPT-6 Sol,
  Astra, Claude Opus 5.5 oder Fable 5.5) – aktuell ist „…“ eingestellt. Wähle unter Einstellungen → KI-Anbieter bei
  „Werkstatt“ ein passendes Modell (`/app/settings/ai-providers`). » (Pour la Werkstatt, il vous faut un modèle de
  pointe … ; choisissez sous Paramètres → Fournisseurs d’IA, pour « Werkstatt », un modèle adapté.) Les membres sont
  invités à s’adresser à un admin.

**Quel modèle sert la Werkstatt** est une capacité de routage à part dans *Paramètres → Fournisseurs d’IA → Quel modèle
pour quoi ?* : **Werkstatt** (constructions, modifications, plans, spécifications ; se rabat sur **Text**) et
**Werkstatt: Zweitmeinung** (le second relecteur, voir [Sicherheitsnetz](#sicherheitsnetz)). Un identifiant de modèle
peut être saisi pour l’un comme pour l’autre.

<a id="denkstufe-reasoning-effort"></a>
### Denkstufe (niveau de réflexion)

*Paramètres → Fournisseurs d’IA → Niveau de réflexion* : l’intensité avec laquelle les modèles réfléchissent. Un
**niveau de réflexion (par défaut)** – intégré : **maximal (`xhigh`)** – et un niveau facultatif par capacité : agent
IA, Werkstatt (construction, modification, spécifications), Werkstatt (contrôle, second avis), textes IA rapides,
résumés, agent téléphonique. Il peut être défini pour toute l’agence et, facultativement, par sous-compte (la valeur
propre du sous-compte l’emporte). Un niveau plus élevé coûte plus de tokens et prend plus de temps ; l’agent
téléphonique et les textes rapides se contentent généralement d’un niveau plus bas. **La Werkstatt ne descend jamais
en dessous de « hoch » (élevé)** – un réglage inférieur est relevé.

Ce que reçoit un fournisseur :

| Protocole | Paramètre |
| --- | --- |
| Anthropic Messages | `output_config.effort` (famille Claude 5 ; Haiku n’en a pas) |
| OpenAI Responses | `reasoning.effort` (gpt-5, série o, gpt-6) |
| Chat Completions compatible OpenAI (OpenAI, Azure, la couche de Gemini, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Un modèle qui ne peut pas prendre le niveau reçoit le **plus élevé qu’il prend en charge** et l’indique dans le journal
de construction : *« KI: claude-sonnet-5-5 · Denkstufe hoch (xhigh → high, vom Modell nicht unterstützt) »*. Un modèle
sans aucun contrôle de réflexion ne reçoit rien lors des appels courants. Si un fournisseur refuse le niveau, un appel
courant est répété une fois sans lui ; la Werkstatt (qui ne doit pas réfléchir moins en silence) échoue à la place avec
un message clair. Le modèle et le niveau de réflexion sont affichés sur chaque construction, sur chaque version de plugin
(rangée de badges) et dans l’essai à blanc. Voir `services/ai-effort.ts` pour la table des modèles.

## Sicherheitsnetz

Le filet de sécurité autour de ce que construisent les agents IA, de la première ligne jusqu’à la Marktplatz :

- **Avant l’exécution :** contrôles statiques, l’autotest dans le bac à sable avec **une exécution de fumée par point
  d’entrée** (page, chaque panneau avec le contexte de son contact ou de son affaire, chaque widget, chaque action et
  tâche) – un panneau qui plante fait échouer la version même si la page fonctionne.
- **Rangée de badges sur chaque version** (page du plugin → *Versions*) : statique ✓ · tests ✓ (avec « 3/3
  Einstiegspunkte », points d’entrée) · contrôle de sécurité réussi · second avis · signé / « non vérifié » · modèle et
  niveau de réflexion. Sous le journal des modifications, un résumé des différences indique ce qui a changé (nouvelles
  autorisations, points d’entrée, lignes de code d’interface et de code serveur).
- **Avant la Marktplatz :** le contrôle de sécurité par l’IA (liste de contrôle, uniquement avec un modèle de pointe),
  puis – **Pro** – un **second avis** par un *autre* modèle de pointe autorisé. Il doit être différent du modèle qui a
  écrit la version et de celui qui a fait le premier contrôle ; il répond à la même liste de contrôle de manière
  indépendante, et la boîte de dialogue de publication affiche les deux verdicts côte à côte avec ce qui diffère. Un
  second avis négatif bloque la publication ; les remarques nécessitent le même « lu » explicite. Lorsqu’un second
  modèle est connecté (routage *Werkstatt: Zweitmeinung*) et que les directives le demandent (par défaut), la
  publication l’attend.
- **Pendant l’exécution :** santé par plugin (erreurs, **temps de réponse moyen**, utilisation), l’[arrêt
  d’urgence](#kill-switch) avec notification, et le retour en arrière en un clic.
- **Les propositions pour le cœur ne sont jamais déployées automatiquement.** *Proposer comme fonction du cœur* ne fait
  qu’écrire une spécification et ouvrir une issue ; la pull request nécessite une CI au vert (vérification des types,
  tests, build) et une relecture humaine, et la fonction démarre derrière un feature flag (`core.<slug>`, désactivé).
  L’issue le précise.

<a id="in-the-agent-chat"></a>
## Dans le chat de l’agent

Le HyperLevel Agent gère tout le cycle de vie dans la conversation (*Realtime Feature Lifecycle*) :

1. **Un souhait** (« Ich hätte gern eine Ampel, die zeigt, welche Deals lange liegen » – j’aimerais un feu tricolore
   qui montre quelles affaires traînent depuis longtemps) – l’agent vérifie d’abord la Marktplatz (`ghl_list_plugins`),
   puis appelle `ghl_build_from_wish` (planification uniquement : quelques centimes, ne construit rien).
2. **Le plan sous forme de carte** dans le chat : ce qui est construit, les autorisations avec leur risque, le coût estimé,
   le modèle et le niveau de réflexion – ainsi que le message du modèle minimal si le modèle connecté est trop faible.
   La personne confirme avec le **propre bouton de la carte** (même route que dans la Werkstatt, même consentement : la
   confirmation doit énumérer exactement les autorisations du plan). L’agent lui-même ne confirme jamais un plan, sauf si
   la personne dit « ja, bauen » (oui, construire) dans le chat – et même alors, la confirmation de l’agent demande
   d’abord (classe *sensitive*, y compris en mode « Autonom »).
3. **Progression en direct :** la même carte affiche le nom des étapes pendant la construction (interrogation
   périodique), et « En attente d’approbation » lorsque les directives demandent l’approbation d’un admin.
4. **Une carte d’aperçu :** le plugin terminé apparaît en ligne dans un cadre en bac à sable (`sandbox="allow-scripts"`,
   sans `allow-same-origin` ; panneaux en mode données d’exemple) avec ses sceaux et les boutons **Ouvrir**, **Faire
   modifier** (un champ de texte avec l’estimation du coût), **Version précédente** et **Écarter**.
5. **Modifications par la conversation :** « Mach die Karten dunkler » (rends les cartes plus sombres) →
   `ghl_change_plugin` → version 2 avec le résumé des différences dans la carte et dans la réponse de l’agent ; l’ancienne
   version reste, le retour en arrière se fait en un clic.
6. Les **admins** gèrent le cycle de vie depuis le chat : `ghl_plugin_overview` (approbations en attente, plugins avec leur
   santé, état du contrôle et de la Marktplatz) et `ghl_plugin_admin` (approuver ou refuser une commande, contrôle, second
   avis, publier, dépublier, revenir en arrière, désactiver, activer, portée de déploiement, proposition pour le cœur).
   Chacun demande une confirmation ; la publication nécessite l’identifiant du contrôle et l’approbation explicite de
   l’admin, exactement comme la boîte de dialogue.

Seule la carte la plus récente d’une commande est interactive ; les plus anciennes se réduisent à une ligne. Les cartes
forment un seul chunk chargé à la demande lorsqu’un résultat de ces outils est à l’écran.

<a id="license-agpl-core-and-pro"></a>
## Licence : cœur AGPL et Pro

L’environnement d’exécution des plugins et les **constructions locales avec votre propre clé IA** restent dans le cœur
AGPL et ne demandent jamais de licence : la construction, le bac à sable, le déploiement privé/sous-compte/toute
l’agence, l’export/import de bundles non signés, le contrôle de sécurité unique par l’IA, l’arrêt d’urgence, le retour en
arrière et le chat de l’agent. Quelques éléments autour sont **Pro** et se trouvent derrière une vérification de licence
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`) :

| Fonction Pro | Où |
| --- | --- |
| Publier sur la **Marktplatz** et installer depuis celle-ci (par sous-compte, avec écrans de consentement) | routes de publication, d’installation, de mise à jour |
| Installer des **plugins signés par HyperLevel** (Ed25519) | import d’un bundle dont la signature est valide pour une clé de confiance |
| Le **second avis** par un autre modèle de pointe | boîte de dialogue de publication |
| Le **déploiement avancé** : un pourcentage des sous-comptes | étape « Prozent » (pourcentage) du feature flag |

Parcourir la Marktplatz, exécuter les plugins installés et tout ce qui est mentionné plus haut restent disponibles sans
licence ; une licence manquante donne un message simple (« … ist eine Pro-Funktion – dafür ist eine HyperLevel-Pro-Lizenz
nötig. Plugins bauen und nutzen funktioniert weiterhin ohne Lizenz. » – … est une fonction Pro, une licence
HyperLevel Pro est nécessaire ; construire et utiliser des plugins fonctionne toujours sans licence), et les écrans
signalent ces endroits par un petit **Pro**.

**Il n’existe pas encore de système de licence.** `modules/license.ts` enregistre un bouchon dont `has()` vaut toujours
`true`, si bien que rien n’est verrouillé aujourd’hui et que les auto-hébergeurs n’ont rien à changer. Un futur module de
licence n’aura qu’à assigner son propre `app.services.license = { has(feature) }` ; `hasPro()` traite un service absent
comme sous licence.

**Plugins signés.** Un bundle (`*.gohigh-plugin.json`) peut porter une signature Ed25519 sur son contenu (JSON canonique
de `format, bundle_version, plugin, version, integrity`). À l’import, l’application la vérifie avec les clés auxquelles
elle fait confiance :

| Résultat | Signification | Installation |
| --- | --- | --- |
| **signiert** (signé) | signature valide d’une clé de confiance (« von HyperLevel signiert » – signé par HyperLevel – pour les clés intégrées) | Pro |
| **ungeprüft** (non vérifié : pas de signature, ou une clé que cette installation ne connaît pas) | avertissement avec la raison | uniquement après que la personne qui importe a coché « ich weiß, dass das Paket ungeprüft ist » (je sais que le paquet n’est pas vérifié, `accept_unverified`) |
| **ungültig** (invalide) | la signature ne correspond pas au contenu – modifié après la signature ou falsifié | refusé, aucun moyen de contourner |

Clés de confiance : les clés HyperLevel intégrées (`services/werkstatt/trusted-keys.ts`, clés publiques uniquement ;
l’identifiant intégré l’emporte toujours, personne ne peut se l’approprier via les paramètres), `PGHL_PLUGIN_TRUSTED_KEYS`
(JSON), et *Atelier → Directives → Plugins signés*. Une installation qui définit `PGHL_PLUGIN_SIGNING_KEY` signe ses
propres exports. `scripts/werkstatt-sign.mjs` crée des clés et signe/vérifie des bundles pour les éditeurs :

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Mainteneurs :** la paire de clés d’éditeur HyperLevel doit être générée par HyperLevel (ne jamais commiter la moitié
> privée) ; sa moitié publique va dans `GOHIGH_PUBLIC_KEYS`. Tant qu’aucune clé n’y figure, aucun bundle ne compte comme
> signé par HyperLevel.

<a id="security-model"></a>
## Modèle de sécurité

Un plugin est du code écrit par une IA (ou par un inconnu, s’il est importé). La conception part du principe qu’il est
hostile et superpose les défenses ; aucune d’elles ne repose sur le bon comportement du plugin.

**Isolation de l’interface (navigateur).** L’interface du plugin est un document servi par une route dédiée
(`/plugin-frame/<version>`) et intégré en tant que `<iframe sandbox="allow-scripts">` – **sans** `allow-same-origin`, il
a donc une origine opaque : pas de cookies, pas de localStorage, pas d’accès à l’application. Sa CSP (en-tête de réponse
*et* directive `sandbox` de l’iframe) : `default-src 'none'` ; scripts/styles uniquement en ligne (plus les hôtes
déclarés et autorisés par l’admin) ; `connect-src 'none'` ; pas de frames, de workers, d’objets. Il ne communique avec
l’application que par `postMessage` avec une **page hôte** (`/plugin-host/<id>`, CSP avec nonce,
`frame-ancestors 'self'`). La page hôte vérifie chaque requête par rapport à un catalogue fixe d’opérations et au
manifeste, puis la relaie à `POST /api/plugins/<id>/call`. Le cookie de session et l’en-tête CSRF appartiennent au cadre
de l’application, jamais au plugin. Une navigation du cadre est détectée et le plugin est arrêté.

**Le pont** (`services/werkstatt/bridge.ts`) est le seul endroit où les requêtes des plugins deviennent des appels d’API.
Pour chaque appel, il vérifie : (1) que l’opération figure dans le catalogue ; (2) que la **portée du manifeste** du
plugin l’autorise (une portée non déclarée est refusée et comptée comme un événement) ; (3) le **propre domaine de droits
de l’utilisateur** (`contacts`, `conversations`, …) – un membre sans accès aux conversations ne peut pas les lire via un
plugin ; (4) que l’appel est effectué **en tant que cet utilisateur, fixé au sous-compte courant** via l’appelant de
routes interne (jamais un emplacement venant du corps de la requête) ; des gardes refusent tout ce qui sort d’une liste
autorisée de routes pour `via=plugin` ; (5) les limites : 600 appels par minute par plugin et par utilisateur, IA 30 appels
par heure par plugin et par sous-compte, stockage 100 clés / 64 Ko par valeur / 512 Ko par plugin et par sous-compte. Les
enregistrements qu’un plugin crée sont suivis afin que *Désinstaller → nettoyer* puisse les supprimer. Il n’existe
délibérément **aucune portée pour envoyer des messages, supprimer des enregistrements ou effectuer des paiements**.

**Logique serveur dans un processus enfant** (tâches, actions de workflow en `server_mode: "script"`) : le modèle de
permissions de Node 22 (`node --permission` sans aucun `--allow-*` : pas de système de fichiers, pas de processus enfants,
pas de workers, pas d’addons, pas de WASI), `--max-old-space-size=96`, `--disallow-code-generation-from-strings`, un délai
d’expiration strict avec `SIGKILL`, une limite d’appels (200 par exécution) et l’IPC vers le pont comme seule issue. Dans
le processus enfant, le code s’exécute dans un contexte `vm` sans autorité ambiante (pas de `process`, `require`,
minuteurs, tableaux typés ; génération de code à partir de chaînes désactivée) et seules des chaînes JSON franchissent la
frontière – jamais des objets de l’hôte.

**Contrôles statiques avant qu’une version puisse être active** (`services/werkstatt/checks.ts`) : limites de taille
(interface 200 Ko, serveur 100 Ko, étapes 40 Ko, total 320 Ko), API interdites (réseau, stockage, eval/Function,
`window.open`, navigation, workers, import dynamique, indices d’obfuscation …), balises/attributs interdits (`iframe`,
`object`, `embed`, `base`, `meta`, `link`, gestionnaires d’événements en ligne avec des URL, `javascript:`), URL et hôtes
externes uniquement s’ils sont déclarés dans le manifeste **et** figurent sur la liste autorisée de l’admin, opérations
utilisées par rapport aux portées déclarées, points d’entrée par rapport au code. Ensuite, l’**autotest** exécute chaque
gestionnaire et les scripts d’interface dans le bac à sable avec des données d’exemple (rien de réel n’est lu ni écrit).

**Limites, en toute honnêteté.**

- Le modèle de permissions de Node ne restreint **pas** le réseau. L’exécuteur modifie chaque fonction qui ouvre une
  connexion (net/tls/http/https/http2/dgram/dns) et la sonde du bac à sable le vérifie, mais la garantie la plus forte
  est un espace de noms réseau propre : là où `unshare -rn` fonctionne (Linux avec espaces de noms utilisateur), le
  processus enfant s’exécute dans l’un d’eux et n’a aucun périphérique réseau. L’écran d’état (*Directives → Sandbox*)
  indique lequel des deux protège ce serveur. Définissez `PGHL_PLUGIN_NETNS=off` pour désactiver l’espace de noms.
- `vm` n’est pas une frontière de sécurité à lui seul ; c’est une couche sous le modèle de permissions, la limite de
  mémoire, le délai d’expiration et l’espace de noms.
- Les contrôles statiques fonctionnent au niveau des expressions régulières ; du code obfusqué peut passer à travers.
  L’isolation à l’exécution est la vraie protection – c’est pourquoi les deux existent et pourquoi un plugin publié
  reçoit en plus un contrôle par l’IA.
- Un bug du moteur du navigateur pourrait permettre de sortir d’un bac à sable d’iframe ; gardez le navigateur à jour.
  WebRTC est neutralisé dans l’amorce du cadre et interdit statiquement ; le préchargement DNS est désactivé par en-tête.
- L’IA qui écrit un plugin peut subir une injection de prompt via le texte du souhait. Le souhait est traité comme une
  donnée, la sortie est analysée strictement, et rien de ce que dit le modèle n’est exécuté avant les contrôles,
  l’autotest et – pour le partage – le contrôle et un admin.

<a id="why-two-kinds-of-server-logic"></a>
### Pourquoi deux types de logique serveur

Certains serveurs ne peuvent pas exécuter le processus enfant restreint par les permissions (un ancien Node, un bac à
sable qui l’interdit, un conteneur sans `unshare`). La Werkstatt connaît donc les **étapes déclaratives** – une liste
d’appels aux mêmes opérations avec `{{templates}}`, `foreach` et `if`, interprétée par le serveur lui-même. Aucun code ne
s’exécute, il n’y a donc rien dont s’échapper. Les directives peuvent l’imposer (`server_logic: declarative`), et la
Werkstatt s’y rabat automatiquement lorsque la sonde du bac à sable échoue, en le signalant à l’utilisateur dans le plan.
Les plugins script sont l’option flexible ; les plugins déclaratifs sont ceux dont on peut toujours être sûr qu’ils
fonctionnent partout.

<a id="kill-switch"></a>
### Arrêt d’urgence

Chaque erreur d’un plugin (rapports d’erreur de l’interface, exécutions échouées, appels refusés) est un événement.
Lorsqu’un plugin a `errors` événements en `window_min` minutes et qu’ils représentent au moins `ratio` de ses
événements, il est désactivé dans tous les sous-comptes, les admins sont prévenus et une erreur automatique est
enregistrée dans *Bugs et souhaits* (la capture d’erreurs existante). Un admin peut le réactiver (*Plugin → Réactiver*)
ou l’arrêter à la main.

**La lenteur compte aussi.** Lorsque le temps de réponse moyen des appels, tâches et actions d’un plugin sur la fenêtre
atteint `latency_ms` (8000 ms par défaut, 0 = désactivé) et qu’il y en a eu au moins `min_calls`, le plugin est désactivé
de la même manière (« Zu langsam: im Schnitt 900 ms in 10 Minuten … » – trop lent : en moyenne 900 ms en 10 minutes …).
La page de la Werkstatt et la carte de santé du plugin affichent la moyenne des dernières 24 heures et le taux d’erreurs.

**Qui est prévenu.** Les admins et l’auteur du plugin reçoivent une note dans l’application (type `alarm`), une
notification push avec le bouton *Revenir en arrière* et un e-mail avec le même lien. Le lien
(`/app/werkstatt/plugins/<id>?action=rollback`) ne fait qu’**ouvrir** la confirmation du retour en arrière – rien n’est
annulé par un lien ou un bouton de la notification elle-même.

**Retour en arrière en un clic** (`POST /api/plugins/:id/rollback {version_id?}`) : la version précédant la version
active (ou celle indiquée) s’exécute à nouveau – pour l’auteur, pour chaque installation qui était fixée sur la mauvaise
version et, si la Marktplatz le proposait, pour la fiche (lorsque l’ancienne version n’a jamais été contrôlée, la fiche
est retirée à la place). Un plugin arrêté est réactivé avec un compteur remis à zéro ; la mauvaise version reste dans la
liste. Un retour en arrière ne demande jamais de nouvelles autorisations : l’ancienne version s’exécutait déjà, ce dont
elle a besoin a donc été accepté.

<a id="writing-a-plugin-by-hand"></a>
## Écrire un plugin à la main

Vous n’avez pas besoin de l’IA. Un plugin est un bundle JSON (`*.gohigh-plugin.json`) ; *Atelier → Mes plugins →
Importer un plugin* le prend, affiche la liste de consentement et exécute les mêmes contrôles et le même autotest que pour
un plugin écrit par l’IA. *Exporter* en crée un à partir de n’importe quel plugin que vous pouvez voir – c’est aussi ainsi
que les auto-hébergeurs partagent des plugins.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

L’importateur valide à nouveau tout, ne fait jamais confiance aux identifiants ni aux indicateurs, et démarre le plugin
en **privé et non contrôlé**.

<a id="manifest-reference"></a>
### Référence du manifeste

| Champ | Type | Remarques |
| --- | --- | --- |
| `name` | chaîne, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Rendu unique par installation (suffixe) |
| `icon` | nom de style Lucide, p. ex. `gift`, `sparkles`, `traffic-cone`, `star` | Les noms inconnus affichent une pièce de puzzle |
| `version` | `x.y.z` | Le serveur la définit pour les nouvelles versions |
| `description` | chaîne, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | liste de clés de portée (max. 20) | Uniquement ce que le code utilise – le contrôle signale celles qui ne servent pas |
| `entries.page` | `{ title, icon? }` | Une page dans le menu sous *Place de marché* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (max. 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (max. 3) | Tableau de bord |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (max. 5) | Étape de workflow *Action de plugin* ; les champs sont des modèles à champs de fusion |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (max. 3) | `at` est l’heure locale du sous-compte |
| `server` | `{ mode: "script"\|"declarative" }` | Requis pour les actions et les tâches |
| `externalHosts` | liste de noms d’hôte (max. 5) | Effectif uniquement si un admin les a autorisés ; par défaut : aucun |
| `author` | chaîne | facultatif |

Au moins un point d’entrée est requis. Les clés inconnues sont rejetées. Les `id` sont en `a-z0-9_` et commencent par une
lettre.

**Portées** (`services/werkstatt/manifest.ts` ; l’écran de consentement affiche le libellé, une indication et le risque) :

| Portée | Autorise | Risque |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | lire les contacts, notes, tâches / créer, modifier, tagger | moyen / élevé |
| `notes:write` | ajouter des notes aux contacts | moyen |
| `tasks:read` / `tasks:write` | vos tâches / créer, modifier, terminer | faible / moyen |
| `conversations:read` | messages avec les contacts | élevé |
| `opportunities:read` / `opportunities:write` | affaires et pipelines / déplacer, changer le statut et la valeur | faible / élevé |
| `calendars:read` | rendez-vous | faible |
| `companies:read` / `companies:write` | entreprises | faible / moyen |
| `tickets:read`, `invoices:read` | tickets, factures et devis | moyen |
| `objects:read` / `objects:write` | enregistrements d’objets personnalisés | faible / moyen |
| `reports:read` | exécuter des requêtes de rapport | moyen |
| `ai:run` | texte avec le fournisseur d’IA du sous-compte (coûte des tokens, 30 par heure) | moyen |

Chaque opération nécessite en plus le propre domaine de droits de l’utilisateur. `storage.*` (stockage du plugin) est
toujours autorisé.

**API d’interface** (dans `ui_html`, un fragment de body avec `<style>`/`<script>` en ligne ; pas de `<html>`, `<head>`,
`<iframe>` …) :

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

Les opérations sont de la forme `gohigh.<area>.<name>(args)` et renvoient des promesses : `contacts.list/get/create/update/tag`,
`notes.add`, `tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Arguments et résultats exacts : le bloc *Funktionen* du
guide de rédaction dans [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) et
[`ops.ts`](../server/services/werkstatt/ops.ts). Des variables CSS prêtes à l’emploi (`--bg --panel --text --muted --line --brand …`,
clair/sombre) et des classes (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …) sont fournies avec le cadre. Non
disponibles : `fetch`, `XMLHttpRequest`, stockage, cookies, `eval`, `window.open`, `parent`, `postMessage`.

**Script serveur** (`server_js`, `server.mode: "script"`) : JavaScript simple, sans `import`/`require`/`process`/minuteurs.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

Les tâches et les actions s’exécutent en tant que l’utilisateur qui a installé le plugin (installation privée : cette
personne ; sous-compte ou toute l’agence : l’admin qui l’a mis à disposition), avec au maximum 200 appels et 10 secondes
par exécution.

**Étapes déclaratives** (`steps`, `server.mode: "declarative"`) :

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Étapes : `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. Au maximum 50 étapes, 3 niveaux, 200 itérations. Modèles : `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Exemples** pour démarrer (et à installer depuis *Atelier → Mes plugins → Exemples*) : `geburtstags-erinnerungen`
(tâche quotidienne qui crée des tâches, plus une page), `deal-ampel` (widget de tableau de bord et page qui affichent les
affaires sous forme de feux tricolores), `notizen-zusammenfassung` (panneau de contact, résumé par l’IA),
`followup-aufgabe` (action de workflow déclarative). Source : [`examples.ts`](../server/services/werkstatt/examples.ts).

## Marktplatz

- **Installation.** Par sous-compte (droit d’équipe « Paramètres ») ou seulement pour vous-même. L’écran de consentement
  énumère exactement les autorisations du manifeste avec leur risque ; le serveur n’accepte l’installation que si le
  consentement correspond exactement à cette liste. Les plugins dont la logique serveur ou les hôtes externes ne sont
  pas autorisés par les directives ne peuvent pas être installés.
- Les **mises à jour** affichent le journal des modifications depuis la version installée ; les nouvelles autorisations
  nécessitent un nouveau consentement, les autorisations inchangées se mettent à jour sans demander.
- La **désinstallation** retire le plugin du sous-compte ; facultativement aussi les données qu’il a stockées et les
  enregistrements qu’il y a créés.
- **Notes et avis.** Toute personne qui a le plugin (y compris tant qu’il est encore privé – la note aide l’admin à
  décider) peut le noter de 1 à 5 et écrire un commentaire ; la Marktplatz affiche la moyenne, le nombre de notes et les
  installations.
- **Captures d’écran** : les auteurs/admins en téléversent jusqu’à quatre ; les admins peuvent en capturer une
  automatiquement (sur activation, voir [Configuration](#configuration)). La page de détail propose aussi un **aperçu en
  direct avec des données d’exemple** qui s’exécute dans le même bac à sable – aucune donnée réelle n’est impliquée.
- **Curation.** Seuls les admins publient, en deux étapes : un **contrôle de sécurité par l’IA** (une liste de contrôle :
  portées minimales, pas d’exfiltration, pas de ressources externes, pas d’API dangereuses, traitement des données,
  écritures justifiées, injection dans l’IA, conformité à la description, robustesse) fusionné avec les constats propres
  du programme (qui ne peuvent que dégrader le verdict), puis l’approbation propre de l’admin. `fail` bloque, `warn`
  nécessite un « ich habe die Hinweise gelesen » (j’ai lu les remarques) explicite. Un contrôle se rapporte à la version
  exacte. Seul un modèle de pointe effectue le contrôle ([Modèle minimal](#model-gate-mindest-modell)) ; avec **Pro**, un
  **second avis** par un autre modèle de pointe intervient entre les deux ([Sicherheitsnetz](#sicherheitsnetz)). La
  publication, l’installation et la mise à jour via la Marktplatz sont des fonctions Pro
  ([Licence](#license-agpl-core-and-pro)) ; la navigation est gratuite.
- **Santé** par plugin : installations, utilisation, erreurs (24 h / 7 j), votes pour le souhait, note – et l’arrêt
  d’urgence.
- **Export / import** sous forme de bundle JSON (voir plus haut).

<a id="stage-3-core-features-and-feature-flags"></a>
## Niveau 3 : fonctions du cœur et feature flags

Pour un plugin populaire, les admins choisissent *Proposer comme fonction du cœur* : l’IA écrit une spécification à
partir du souhait, du code du plugin et de ses données d’utilisation ; le module **github-codex** ouvre une issue dans le
dépôt configuré avec une instruction `@codex` ou `@claude` (le jeton GitHub est celui, scellé, de *Paramètres → Outils IA
→ GitHub pour Codex* ; le dépôt et l’agent se trouvent dans les directives ou sont saisis dans la boîte de dialogue). Sans
jeton ni dépôt, la boîte de dialogue le signale et la spécification est conservée – l’issue pourra être ouverte plus
tard sous *Atelier → Fonctions du cœur*. La proposition est suivie : issue → pull request → fusionnée. Lorsque la
version du cœur est livrée (saisie à la main, ou automatiquement lorsque l’application atteint la version cible d’une
proposition fusionnée), le plugin est marqué **« im Kern enthalten »** (inclus dans le cœur) et ses installations sont
**migrées** (désactivées, données conservées) ou **retirées** (supprimées) ; toutes les personnes qui l’avaient sont
prévenues.

Les **feature flags** permettent de déployer les fonctions du cœur par étapes : `Aus → Privat (chosen users) →
Sub-Accounts (chosen) → Prozent (a stable share of sub-accounts) → Alle` (désactivé → privé (utilisateurs choisis) →
sous-comptes (choisis) → pourcentage (une part stable des sous-comptes) → tous), chaque étape incluant les précédentes.
L’étape du pourcentage est le déploiement avancé et une fonction **Pro** (les autres étapes sont gratuites).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

L’application web peut demander à `GET /api/flags/me` les flags activés pour l’utilisateur connecté. Écran
d’administration : *Atelier → Fonctions*.

<a id="mcp-tools-and-the-agent"></a>
## Outils MCP et l’agent

| Outil | Quoi |
| --- | --- |
| `ghl_list_plugins` | Plugins visibles dans le sous-compte (et sur la Marktplatz), avec statut et santé |
| `ghl_install_plugin` | Installer un plugin de la Marktplatz. Le premier appel ne fait qu’afficher les autorisations ; avec `accept_permissions: true` (après que l’utilisateur les a vues), il installe (Pro) |
| `ghl_build_from_wish` | Lancer une construction à partir d’un souhait ou d’un texte – mêmes directives, modèle minimal, approbation et budget que dans l’application ; **planifie uniquement** (le chat affiche le plan sous forme de carte) ; avec `build_id`, `confirm` et `accept_permissions`, il confirme le plan. `wait: false` répond immédiatement |
| `ghl_plugin_status` | Version, statut, santé, sceaux par version, constructions d’un plugin ; l’état en direct et les différences d’une construction |
| `ghl_change_plugin` | « Faire modifier » : une nouvelle version à partir d’une conversation, renvoie le résumé des différences |
| `ghl_discard_plugin` | Supprimer un plugin de l’utilisateur (destructif : demande toujours) |
| `ghl_plugin_overview` | Admins : commandes en attente d’approbation, plugins avec santé, état du contrôle et de la Marktplatz |
| `ghl_plugin_admin` | Admins : `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Ils nécessitent une identité d’utilisateur (une clé d’agence ou une session), car l’installation et la construction se
font toujours *en tant que quelqu’un*. La classe d’agent d’un appel suit le risque : la planification est une écriture
ordinaire (quelques centimes) ; confirmer une construction, modifier, écarter et l’outil d’administration sont
*sensitive* (une carte de confirmation même en mode « Autonom »). Le HyperLevel Agent en est informé dans son prompt
(`app.services.agentPromptExtras`), voir [Dans le chat de l’agent](#in-the-agent-chat).

## Configuration

| Paramètre | Où | Remarques |
| --- | --- | --- |
| Directives | Atelier → Directives | voir plus haut |
| Connexion IA | Paramètres → Fournisseurs d’IA / Agence → Outils IA | Anthropic, OpenAI ou tout préréglage compatible OpenAI ; le routage « Text » décide qui sert `aiRun` |
| Assistant IA activé | Paramètres → Assistant IA | par sous-compte |
| Niveau de réflexion | Paramètres → Fournisseurs d’IA → Niveau de réflexion | par défaut `xhigh` ; par capacité ; la Werkstatt jamais en dessous de `high` |
| Routage « Werkstatt », « Werkstatt: Zweitmeinung » | Paramètres → Fournisseurs d’IA → Quel modèle pour quoi ? | quel modèle construit / donne le second avis |
| Modèle minimal, plugins signés, second avis | Atelier → Directives | voir [Modèle minimal](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | environnement | JSON `[{"id","label","public_key"}]` : d’autres éditeurs dont les bundles signés comptent comme « signé » |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | environnement | PEM PKCS#8 (`\n` autorisé) + identifiant : cette installation signe ses exports avec et lui fait confiance |
| `PGHL_PLUGIN_NETNS=off` | environnement | Ne pas utiliser `unshare -rn` pour le processus enfant |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | environnement | Capturer automatiquement les captures d’écran de la Marktplatz avec un Chromium headless sur le serveur (désactivé par défaut : cela exécute un navigateur sur du code de plugin) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | environnement | Nécessaire dans les conteneurs sans espaces de noms utilisateur ; supprime le propre bac à sable de Chromium – uniquement dans un conteneur jetable |

Les captures d’écran de la documentation et du README sont réalisées avec
`npm run build && node --import tsx scripts/werkstatt-screenshots.ts` (une IA scriptée, sans clés).

<a id="live-smoke-test"></a>
## Test de fumée en direct

`scripts/werkstatt-smoke.mjs` vérifie une instance en cours d’exécution **sans rien construire ni dépenser** : il
énumère les directives (qui peut construire, approbation, budget), les connexions IA et le routage, effectue un *essai à
blanc* pour un souhait d’exemple (directives, disponibilité de l’IA, budget, estimation du coût, taille du prompt – aucun
appel au modèle, rien n’est enregistré) et vérifie la configuration GitHub pour les propositions pour le cœur.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Une clé d’agence en lecture seule suffit. Le code de sortie 0 signifie que tout ce qui est nécessaire est en place, 1
signifie que quelque chose bloque la construction (les lignes marquées `FAIL`). `--live-plan` (sur activation, dépense
quelques centimes) demande réellement un plan à l’IA et annule la commande ensuite ; `--json` affiche le résultat dans un
format lisible par une machine.

<a id="so-testest-du-die-werkstatt"></a>
## Comment tester la Werkstatt

Pour toutes les personnes qui essaient la Werkstatt pour la première fois – en tant que membre de son propre sous-compte
(p. ex. Mia) et en tant qu’admin de l’agence.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Préparation (admin, une seule fois, env. 5 minutes)

1. **Connecter l’IA.** *Agence → Outils IA* (ou *Paramètres → Fournisseurs d’IA*) : créer une connexion –
   Anthropic, OpenAI ou un service compatible OpenAI comme **OpenRouter** (saisir la clé, choisir le modèle) – et la
   sélectionner sous *Routage* pour **Text**. Conseil : prendre un modèle puissant ; les Mini-Apps sont de longues
   réponses JSON. **Important :** seul un **modèle de pointe** écrit et contrôle les Mini-Apps (GPT-6 Sol, Astra,
   Claude Opus 5.5 ou Fable 5.5 ; via OpenRouter p. ex. `anthropic/claude-opus-5.5`). Choisissez ce modèle dans le même
   routage pour **Werkstatt** – sinon la Werkstatt planifie certes des configurations, mais refuse les Mini-Apps avec un
   message clair et un lien vers cet endroit. *Atelier → Directives → Modèle minimal* affiche et modifie la règle.
   *Facultatif :* choisir pour **Werkstatt: Zweitmeinung** un **autre** modèle de pointe (Pro) – un second modèle
   contrôle alors, avant la publication, indépendamment du premier.
2. **Activer l’Assistant IA** dans chaque sous-compte où l’on construit (*Paramètres → Assistant IA*, interrupteur sur
   activé). Y compris dans le sous-compte où vous effectuez le contrôle de sécurité en tant qu’admin.
3. **Débloquer la Werkstatt.** *Atelier → Directives* : « Qui peut construire » reste sur *Admins seulement* ; sous
   **Personnes autorisées en plus**, cocher le testeur (p. ex. Mia) ou son sous-compte. Laisser **Approbation par un
   admin** activée, vérifier le **budget** (par défaut 5 $ par sous-compte et par mois). Enregistrer.
4. *Facultatif pour l’étape 9 :* sous *Paramètres → Outils IA → GitHub pour Codex*, saisir un jeton GitHub et définir
   dans les directives, sous *Fonctions du cœur*, le dépôt (`besitzer/name`).
5. **Regarder le niveau de réflexion :** *Paramètres → Fournisseurs d’IA → Niveau de réflexion*. La valeur par défaut est
   « maximal (xhigh) » ; la Werkstatt ne demande jamais moins que « hoch » (élevé). Pour l’agent téléphonique et les
   textes rapides, vous pouvez régler plus bas (économise des coûts et du temps).
6. **Vérifier :** `node scripts/werkstatt-smoke.mjs` (voir [Test de fumée en direct](#live-smoke-test)) indique si tout
   est prêt – sans frais – et affiche le modèle, le niveau de réflexion, le modèle minimal et l’état Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### Le déroulement, étape par étape (en tant que membre)

1. **Soumettre un souhait.** En haut à droite *Feedback → Soumettre un souhait*, p. ex. « Je voudrais voir d’un coup
   d’œil quelles affaires n’ont pas été touchées depuis longtemps – vert, jaune, rouge. »
2. **Faire construire.** Dans la fenêtre « Merci ! » (ou plus tard sur la page du souhait), cliquer sur **Faire
   construire**, puis *Créer le plan*. Vous voyez en direct ce que l’IA est en train de faire (« L’IA analyse le
   souhait … »). Cela prend généralement une demi-minute ; vous pouvez fermer la fenêtre – la commande se trouve ensuite
   sous *Atelier → Commandes*.
3. **Vérifier le plan.** Le plan indique le niveau (*Configuration* ou *Mini-appli*), **ce qui est construit**, **quelles
   autorisations** sont nécessaires (lecture/modification, risque) et les **coûts IA estimés**. Cocher la case,
   *Envoyer pour validation* (ou *Construire maintenant* si aucune approbation n’est nécessaire). En dessous figure
   **avec quel modèle et quel niveau de réflexion** la construction est faite. Si le modèle est trop faible, on y trouve
   le message « Pour la Werkstatt, il vous faut un modèle de pointe … » avec le bouton *Vers les fournisseurs IA* – après
   la correction, *Recréer le plan* refait le plan.
4. **Approbation (admin).** L’admin reçoit une indication dans l’application (menu *Atelier*, bandeau « Nouveau pour
   vous »), une notification push avec **Approuver / Refuser** et un e-mail avec les mêmes liens. Les liens ouvrent la
   commande avec le plan et les coûts ; la décision n’est prise que dans la boîte de dialogue. Jusque-là, le membre voit
   **« En attente d’approbation »** et est prévenu de la décision.
5. **Construction.** Après l’approbation, la construction s’exécute ; la progression apparaît en direct dans le journal
   (« L’IA écrit le plugin », « Contrôle de sécurité et autotest en cours », pour les configurations « Étape 2 sur 3 … »).
   Si la réponse de l’IA est inutilisable, elle reçoit jusqu’à *Tours de correction* tentatives supplémentaires –
   ensuite, un message d’erreur lisible figure dans la commande et le journal est conservé.
6. **Le plugin privé.** Le plugin terminé n’est actif **que pour le membre** (il apparaît sous l’élément de menu *Place
   de marché* ou sous forme de panneau/widget). Les autres – même dans le même sous-compte – ne le voient pas. Sous
   *Atelier → Mes plugins*, on voit les autorisations, la santé, les versions.
7. **Tester et noter.** Essayer le plugin, sur la page du plugin *Tester et noter* (1–5 étoiles + commentaire). Si
   quelque chose ne plaît pas : **Faire modifier** (affiche les coûts estimés) → nouvelle version après approbation (le
   cas échéant) ; l’ancienne reste et peut être réactivée sous *Versions*. Chaque version porte des **sceaux** (statique ✓,
   tests ✓, contrôle, second avis, signature, modèle · niveau de réflexion) et un résumé de ce qui a changé. **Revenir en
   arrière** (sous *Santé*) refait de la version précédente la version courante en un clic.
8. **Publier (admin).** Sur le plugin, *Publier sur la place de marché* : d’abord le **contrôle de sécurité par l’IA**
   (liste de contrôle avec résultat), puis, avec Pro et un second modèle, le **second avis** – les deux verdicts figurent
   côte à côte, en cas de divergence avec le point sur lequel ils diffèrent –, puis votre propre confirmation. Le plugin
   apparaît ensuite sur la *Place de marché* pour tous les sous-comptes.
9. **Installer dans un autre sous-compte.** Un membre de l’équipe d’un autre sous-compte ouvre la *Place de marché*,
   regarde l’**aperçu en direct avec des données d’exemple**, lit les autorisations et installe.
10. **Fonction du cœur (admin).** Sur le plugin, *Proposer comme fonction du cœur* : l’IA écrit une spécification et crée
    une issue GitHub (`@codex` ou `@claude`). S’il manque le jeton GitHub, la boîte de dialogue indique exactement ce
    qu’il faut faire – la spécification reste enregistrée. L’état (issue → PR → fusionnée) figure sous *Atelier →
    Fonctions du cœur*. Rien de tout cela n’est livré automatiquement : la CI, une relecture humaine et un feature flag
    passent avant.
11. **Arrêt d’urgence et retour en arrière (admin, facultatif).** Sous *Directives → Arrêt d’urgence*, vous pouvez
    définir un seuil bas (p. ex. temps de réponse 300 ms) et appeler le plugin plusieurs fois : il se désactive, les
    admins et l’auteur reçoivent une indication, un push et un e-mail avec **Revenir en arrière** – un clic, et la version
    précédente tourne à nouveau.

<a id="im-agent-chat-testen"></a>
### Tester dans le chat de l’agent

1. *Paramètres → Fournisseurs d’IA* : une connexion pour l’agent (routage **KI-Agent**). L’agent a besoin d’un modèle
   qui prend en charge les outils ; la Werkstatt elle-même utilise le routage « Werkstatt ».
2. Dans le chat (Ctrl/⌘ + J), exprimer un souhait : « J’aimerais un feu tricolore qui montre quelles affaires traînent
   depuis longtemps. » L’agent planifie et affiche le **plan sous forme de carte**. C’est *vous* qui cliquez sur
   *Construire maintenant* – l’agent ne confirme jamais de lui-même.
3. La carte affiche **en direct** les étapes, puis un **aperçu** dans le bac à sable avec *Ouvrir*, *Faire modifier*,
   *Version précédente* et *Écarter*.
4. « Donne aux cartes une bordure plus marquée » : l’agent pose brièvement une question, construit la **version 2** et
   résume la modification ; la carte affiche les différences.
5. En tant qu’admin : « Y a-t-il des approbations ? » – l’agent affiche les commandes en attente ; « Approuve la
   commande », « Contrôle le plugin », « Publie-le », « Reviens à la version précédente » – chaque action demande
   confirmation au préalable.

<a id="wenn-etwas-nicht-klappt"></a>
### Si quelque chose ne fonctionne pas

| Message | Signification / solution |
| --- | --- |
| « Dans la Werkstatt, seuls les admins construisent … » | Le testeur n’est pas débloqué : Directives → *Personnes autorisées en plus* |
| « L’Assistant IA est désactivé. » | Paramètres → activer l’Assistant IA (dans le sous-compte du testeur) |
| « Aucune clé d’API … enregistrée » | La connexion manque ou est désactivée : vérifier les Fournisseurs d’IA, définir le routage pour *Text* |
| « Le budget mensuel de la Werkstatt est épuisé » | Directives → augmenter le budget (possible par sous-compte) |
| « Même après … tentatives, l’IA n’a fourni aucun plan/plugin utilisable » | Le modèle ne sait pas produire de réponses structurées (JSON) – choisir un modèle plus puissant, décrire le souhait plus précisément ou augmenter les tours de correction |
| « Le plugin n’a pas réussi le contrôle automatique » | Les contrôles (accès interdits, autotest) sont listés dans le journal ; une nouvelle tentative ou *Faire modifier* aide généralement |
| « Le bac à sable pour scripts n’est pas disponible sur ce serveur » | Seuls les plugins déclaratifs fonctionnent (voir [Pourquoi deux types de logique serveur](#why-two-kinds-of-server-logic)) |
| « Aucun jeton GitHub n’est encore enregistré » | Paramètres → Outils IA → GitHub pour Codex ; dépôt dans les directives |
| « Pour la Werkstatt, il vous faut un modèle de pointe (p. ex. GPT-6 Sol, Astra, Claude Opus 5.5 ou Fable 5.5) … » | Paramètres → Fournisseurs d’IA → choisir un modèle de pointe pour **Werkstatt** ; ou ajouter ses propres motifs sous *Directives → Modèle minimal*. Les configurations (Stufe 1) fonctionnent aussi sans |
| « … n’accepte pas le niveau de réflexion « xhigh » » | Le modèle du fournisseur refuse le paramètre : choisir un autre modèle ou – uniquement pour les appels courants – baisser le niveau de réflexion (la Werkstatt ne descend jamais en dessous de « hoch ») |
| « … est une fonction Pro » | La publication sur la Marktplatz, les plugins signés, le second avis et le déploiement par pourcentage nécessitent la licence Pro ; construire et utiliser, non |
| « Non vérifié : ce paquet n’est pas signé … » | Un paquet sans signature valide : ne l’installer qu’après avoir coché explicitement la case, vérifier sa provenance |
| « Le second avis doit venir d’un autre modèle … » | Pour *Werkstatt: Zweitmeinung*, choisir un autre modèle de pointe que celui qui a construit et contrôlé en premier |

Tout ce qui est créé pendant les tests peut être annulé : les configurations via *Tout annuler* dans la commande, les
plugins via *Désinstaller* (facultativement avec nettoyage) ou *Supprimer*.
