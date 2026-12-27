[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · **Français** · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# Éditeur d’e-mails (glisser-déposer)

> 60 modèles allemands prêts à l’emploi se trouvent dans la **galerie de modèles** ; les tests A/B, segments et la délivrabilité sont décrits dans [E-mail marketing](email-marketing.md).

Concevez des e-mails comme dans GoHighLevel : faites glisser des blocs sur le canevas à gauche, ajustez-les à droite, c’est fini. L’éditeur est disponible dans

- **Campagnes** → ouvrir une campagne → *Contenu* → **Concevoir avec l’éditeur d’e-mails**,
- **Campagnes → Modèles** → modèle (e-mail) → **Concevoir avec l’éditeur d’e-mails**,
- **Automatisations** → étape **Envoyer un e-mail** → **Concevoir avec l’éditeur d’e-mails**.

En [mode simple](theming.md#einfach-modus), alignement, espacement, couleurs et taille de police d’un bloc (pour un bouton aussi couleurs, coins et pleine largeur, pour une image la largeur), l’arrière-plan et l’espacement d’une section ainsi que l’apparence de l’e-mail entier se trouvent sous **Apparence** – ouvert dès que quelque chose diffère de la valeur par défaut.

Les e-mails en texte brut ou HTML continuent de fonctionner comme avant ; *Écrire en texte* désactive de nouveau une conception. Aucun identifiant n’est nécessaire – les e-mails partent par la méthode d’envoi configurée sous **Paramètres → E-mail et SMS** (sans SMTP, les e-mails sont seulement enregistrés).

<a id="using-the-designer"></a>
## Utiliser l’éditeur

| Zone | Ce que vous obtenez |
| --- | --- |
| Gauche : blocs | **Mise en page** (une section à 1, 2 ou 3 colonnes), **Contenu** : titre, texte, image, bouton, séparateur, espace, réseaux sociaux, vidéo, HTML, pied de page. Faites-les glisser (ou toucher = insérer après la sélection). **Mes sections** : sections enregistrées et réutilisables. **Modèles** : 6 modèles de départ (newsletter, offre, invitation à un événement, demande d’avis, bienvenue, lettre simple). |
| Milieu : canevas | Déplacez des blocs (aussi entre colonnes et sections), faites glisser les sections par leur poignée ; barre d’outils sur un bloc/une section : monter, descendre, dupliquer, supprimer. |
| Droite : réglages | Pour chaque bloc son contenu et son apparence (espacement, alignement, couleurs, taille de police), pour chaque section la répartition des colonnes (50/50, 33/67, 67/33, 33/33/33), l’arrière-plan et la marge intérieure. Sans sélection : largeur (600 px par défaut), arrière-plan, couleur du contenu, police, couleur du texte et des liens, texte d’aperçu (préheader) et la vérification (erreurs/conseils). **Insérer une variable** place `{{contact.first_name}}` et consorts au curseur. |
| Haut | Objet, annuler/rétablir (Ctrl+Z / Ctrl+Y), ordinateur/mobile, **Aperçu** (avec données d’exemple « Max Mustermann »), **Texte** (la version texte), **Test** (e-mail de test vers une adresse, objet avec `[TEST]`), Enregistrer, ✕ ou Échap ferme. Suppr supprime le bloc sélectionné. |

Les blocs de texte prennent en charge le **gras** (`**gras**`), l’*italique* (`*italique*`), les liens (`[texte](https://…)`) et les listes (lignes commençant par `- ` ou `1. `) – la barre d’outils les insère. Les images viennent des téléversements (ou par adresse) ; les blocs vidéo affichent une vignette (automatique pour YouTube) qui renvoie à la vidéo.

**Pied de page :** nom de l’entreprise, adresse (par défaut `{{location.address}}` de *Paramètres → Entreprise*), texte d’information, lien de désabonnement et un **lien de préférences** facultatif (le texte est à votre convenance ; sans saisie propre, l’envoi ajoute « Einstellungen » (paramètres) à côté de « Abmelden » (se désabonner) tant que le [centre de préférences](consent.md) est lié). **Dans les campagnes, le pied de page est obligatoire** – sans pied de page ou sans adresse, l’envoi ne démarre pas. S’il manque dans les modèles ou les e-mails de workflow, un petit pied de page avec entreprise, adresse et lien de désabonnement est ajouté automatiquement.

<a id="what-happens-when-you-save"></a>
## Ce qui se passe à l’enregistrement

La conception est enregistrée en JSON (`design`) à côté du texte. Le **serveur** en fait

- le HTML fini (`body`, `is_html = 1`) : mise en page en tableaux avec styles en ligne, boutons Outlook (VML), colonnes empilées sur mobile, indications pour le mode sombre, textes alternatifs, texte échappé, seulement des liens `http(s)`, `mailto:` et `tel:`, blocs HTML sans scripts/formulaires/iframes,
- la version texte (`body_text`), construite à partir de la conception (liens sous la forme « texte (adresse) », boutons sous la forme « libellé : adresse »).

Les variables restent dans le HTML et ne sont remplacées par destinataire qu’à l’envoi (les valeurs sont sûres pour le HTML). Le lien de désabonnement personnel est stocké dans le HTML enregistré comme `%%unsubscribe_url%%` et rempli à l’envoi ; dans le texte, vous pouvez le lier vous-même avec `{{unsubscribe_url}}`. Le suivi des ouvertures/clics et les liens déclencheurs fonctionnent comme pour tous les autres e-mails.

Comme le serveur effectue le rendu, l’API, MCP et les workflows envoient toujours le HTML fini – ils n’ont rien à savoir des conceptions.

## API

Champs sur `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` et sur les étapes de workflow `send_email` (dans `steps`) :

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- Types de blocs : `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, réseaux : facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` par bloc : `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Les valeurs manquantes reçoivent des valeurs par défaut, les couleurs doivent être `#rgb`/`#rrggbb`, les nombres sont bornés ; types de blocs inconnus → 400.
- La réponse contient `design` (nettoyé), `body` (HTML) et `body_text`. `design: null` revient à un e-mail simple ; un nouveau `body` sans `design` supprime aussi la conception.
- `GET /api/templates/:id` renvoie un modèle avec sa conception.

Autour de l’éditeur :

| Point d’accès | Objet |
| --- | --- |
| `GET /api/email-builder/starters` | Modèles de départ `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, texte et la vérification `issues: [{level: error\|warning, text}]`, sans enregistrer |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | E-mail de test (variables remplies avec des données d’exemple ou du contact, 20 au plus par 10 minutes) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Sections enregistrées `{name, section}` |

MCP : `ghl_list_email_templates` (modèles + modèles de départ) et `ghl_save_email_template` (`name`, `subject`, `body` ou `design` ou `starter`).

Droits : tout sous *Campagnes et modèles* ; les modèles de départ et les sections peuvent être lus par toutes les connexions du sous-compte (éditeur de workflow compris).
