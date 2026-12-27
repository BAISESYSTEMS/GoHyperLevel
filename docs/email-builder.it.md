[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · **Italiano** · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# Designer di email (trascina e rilascia)

> Nella **Galleria modelli** trovi 60 modelli in tedesco pronti all'uso; test A/B, segmenti e consegna email sono descritti in [Email marketing](email-marketing.md).

Crea le email come in GoHighLevel: a sinistra trascini i blocchi nell'area di lavoro, a destra li regoli, fatto. Il designer è disponibile in

- **Campagne** → apri una campagna → *Contenuto* → **Crea con il designer di email**,
- **Campagne → Modelli** → modello (email) → **Crea con il designer di email**,
- **Automazioni** → passaggio **Invia email** → **Crea con il designer di email**.

In [modalità semplice](theming.md#einfach-modus), allineamento, spaziatura, colori e dimensione del font di un blocco (per un pulsante anche colori, angoli e larghezza intera, per un'immagine la larghezza), lo sfondo e la spaziatura di una sezione e l'aspetto dell'intera email si trovano sotto **Aspetto**, che è aperto non appena qualcosa differisce dal valore predefinito.

Le email in solo testo o in HTML continuano a funzionare come prima; *Scrivi come testo* disattiva di nuovo un design. Non servono credenziali: le email partono con il metodo di invio configurato in **Impostazioni → Email e SMS** (senza SMTP le email vengono solo salvate).

<a id="using-the-designer"></a>
## Usare il designer

| Area | Cosa offre |
| --- | --- |
| A sinistra: blocchi | **Layout** (una sezione con 1, 2 o 3 colonne), **Contenuto**: intestazione, testo, immagine, pulsante, separatore, spazio, social media, video, HTML, footer. Trascinali (o toccali = inserimento dopo la selezione). **Le mie sezioni**: sezioni salvate e riutilizzabili. **Modelli**: 6 modelli di partenza (Newsletter, Offerta, Invito a un evento, Richiesta di recensione, Ti diamo il benvenuto, Lettera semplice). |
| Al centro: area di lavoro | Sposta i blocchi (anche tra colonne e sezioni), trascina le sezioni dalla maniglia; barra degli strumenti su un blocco o una sezione: su, giù, duplica, elimina. |
| A destra: impostazioni | Per ogni blocco il contenuto e l'aspetto (spaziatura, allineamento, colori, dimensione del font), per ogni sezione la suddivisione delle colonne (50/50, 33/67, 67/33, 33/33/33), lo sfondo e il margine interno. Se non è selezionato nulla: larghezza (predefinita 600 px), sfondo, colore del contenuto, font, colore del testo e dei link, testo di anteprima (preheader) e il controllo (errori/note). **Inserisci segnaposto** mette `{{contact.first_name}}` e simili nella posizione del cursore. |
| In alto | Oggetto, annulla/ripeti (Ctrl+Z / Ctrl+Y), desktop/telefono, **Anteprima** (con i dati di esempio “Max Mustermann”), **Testo** (la versione testuale), **Test** (email di prova a un indirizzo, oggetto con `[TEST]`), Salva, ✕ o Esc chiude. Canc elimina il blocco selezionato. |

I blocchi di testo supportano il **grassetto** (`**bold**`), il *corsivo* (`*italic*`), i link (`[text](https://…)`) e gli elenchi (righe che iniziano con `- ` o `1. `): li inserisce la barra degli strumenti. Le immagini provengono dai file caricati (o da un indirizzo); i blocchi video mostrano una miniatura (automatica per YouTube) che rimanda al video.

**Footer:** nome dell'azienda, indirizzo (predefinito `{{location.address}}` da *Impostazioni → Azienda*), testo informativo, link di disiscrizione e un **link alle preferenze** facoltativo (il testo lo decidi tu; se non ne inserisci uno, all'invio viene aggiunto “Einstellungen” (impostazioni) accanto ad “Abmelden” (disiscriviti), purché il [centro preferenze](consent.md) sia collegato). Nelle **campagne il footer è obbligatorio**: senza footer o senza indirizzo l'invio non parte. Se manca nei modelli o nelle email dei workflow, viene aggiunto automaticamente in coda un piccolo footer con azienda, indirizzo e link di disiscrizione.

<a id="what-happens-when-you-save"></a>
## Cosa succede quando salvi

Il design viene salvato come JSON (`design`) accanto al testo. Il **server** lo trasforma in

- l'HTML finito (`body`, `is_html = 1`): layout a tabelle con stili inline, pulsanti per Outlook (VML), colonne impilate sul telefono, indicazioni per la modalità scura, testi alternativi, testo sottoposto a escaping, solo link `http(s)`, `mailto:` e `tel:`, blocchi HTML senza script, moduli o iframe,
- la versione testuale (`body_text`), ricavata dal design (i link come “testo (indirizzo)”, i pulsanti come “etichetta: indirizzo”).

I segnaposto restano nell'HTML e vengono sostituiti per ogni destinatario solo al momento dell'invio (i valori sono sicuri per l'HTML). Il link personale di disiscrizione è memorizzato nell'HTML salvato come `%%unsubscribe_url%%` e viene compilato all'invio; nel testo puoi inserirlo tu con `{{unsubscribe_url}}`. Il tracciamento di aperture e clic e i link trigger funzionano come per tutte le altre email.

Poiché il rendering avviene sul server, l'API, MCP e i workflow inviano sempre l'HTML finito: non hanno bisogno di sapere nulla dei design.

## API

Campi in `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` e nei passaggi dei workflow `send_email` (in `steps`):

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

- Tipi di blocco: `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, reti: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` per blocco: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- I valori mancanti ricevono i predefiniti, i colori devono essere `#rgb`/`#rrggbb`, i numeri vengono limitati all'intervallo consentito; tipi di blocco sconosciuti → 400.
- La risposta contiene `design` (ripulito), `body` (HTML) e `body_text`. `design: null` torna a un'email semplice; anche un nuovo `body` senza `design` scarta il design.
- `GET /api/templates/:id` restituisce un modello con il suo design.

Intorno al designer:

| Endpoint | Scopo |
| --- | --- |
| `GET /api/email-builder/starters` | Modelli di partenza `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, testo e il controllo `issues: [{level: error\|warning, text}]`, senza salvare |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | Email di prova (segnaposto compilati con dati di esempio o del contatto, al massimo 20 ogni 10 minuti) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Sezioni salvate `{name, section}` |

MCP: `ghl_list_email_templates` (modelli + modelli di partenza) e `ghl_save_email_template` (`name`, `subject`, `body` o `design` o `starter`).

Permessi: tutto ricade sotto *Campagne e modelli*; i modelli di partenza e le sezioni sono leggibili da tutti gli utenti del sub-account (incluso l'editor dei workflow).
