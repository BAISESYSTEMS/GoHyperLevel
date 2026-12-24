[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · [Português](canvas.pt.md) · **Italiano** · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas: board infinite per disegnare, pianificare e progettare

Il Canvas è la lavagna e superficie di design di HyperLevel: una board infinita per ogni sub-account, in cui persone
**e agenti IA** disegnano insieme (mappe mentali, diagrammi di flusso, customer journey, wireframe, layout di
post social) accanto a **card live dal CRM** (contatti, opportunità, ticket, report, intere pipeline).
Pensa a Excalidraw o Miro, ma collegato al resto di HyperLevel: una nota adesiva diventa un'attività, un workflow
diventa un diagramma, un riquadro diventa una pagina funnel, e Claude, ChatGPT o HyperLevel Agent possono disegnare sulla
stessa board mentre guardi.

Menu: **Canvas** (`/app/canvas`, area `canvas` nei permessi dei membri). Nessun servizio aggiuntivo, nessun pacchetto npm:
l'editor è React + SVG, la scena è semplice JSON, le esportazioni vengono renderizzate da HyperLevel stesso.

<a id="using-the-editor"></a>
## Usare l'editor

| Cosa fare | Come |
| --- | --- |
| Spostarsi | La rotellina del mouse / due dita scorrono la vista, `Ctrl` + rotellina o il pizzico fanno zoom, `Space` + trascinamento (o lo strumento mano) afferra la board, la minimappa fa saltare da un punto all'altro, `⇧1` adatta tutto alla vista, `⇧2` la selezione |
| Disegnare | Rettangolo `R`, ellisse `O`, rombo `D`, linea `L`, freccia `A`, penna `P` (tratto ammorbidito, sensibile alla pressione), testo `T` (o doppio clic), nota adesiva `S`, riquadro `F`, gomma `X` |
| Frecce | Fai partire o terminare una freccia su una forma e **si aggancia**: la segue quando la forma si muove. Dritte, ad angolo retto o curve, con punte ed etichetta (doppio clic) |
| Riquadri / artboard | Formati predefiniti Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. Gli elementi rilasciati al loro interno appartengono al riquadro e si spostano con lui |
| Inserire | Immagini (caricamento, drag & drop, incolla con `Ctrl V`, libreria media, **Studio IA**), icone dal set di icone dell'app, tabelle (incolla da Excel), grafici (a barre, a linee, ad area, a torta, ad anello), modelli, testo Mermaid, **card live dal CRM** |
| Stile | Colori, riempimento, tratto, opacità, angoli, font, dimensione, e **Disegnato a mano**: le stesse forme con un aspetto da schizzo fatto a mano |
| Selezionare | Clic, `⇧` clic, rettangolo di selezione, lazo (`Q` o `Ctrl` + trascinamento), `Ctrl A`; i gruppi si selezionano come un unico elemento |
| Disporre | Guide intelligenti e aggancio alla griglia, allineamento e distribuzione, ordine di sovrapposizione (`[` `]`), raggruppamento `Ctrl G`, blocco `Ctrl L`, nascondi, pannello livelli |
| Modificare | Annulla/ripeti `Ctrl Z` / `Ctrl ⇧ Z`, copia/incolla (anche tra board), duplica con `Ctrl D` o `Alt` + trascinamento, i tasti freccia spostano di poco |
| Commentare | `C` fissa un commento a un elemento o a un punto; `@Name` menziona un collega (notifica push + nell'app); le discussioni si possono risolvere |
| Aiuto | `?` elenca tutte le scorciatoie. Le modalità scura e chiara seguono l'app; l'editor funziona con tocco e penna (telefoni, tablet, l'app Android) |

<a id="templates"></a>
### Modelli

Mappa mentale, diagramma di flusso, customer journey, piano del funnel, processo di vendita, organigramma, SWOT, kanban, kit
wireframe e layout per post social: disponibili quando crei una board, dalla barra degli strumenti e come `template`
nell'API / MCP. Sono elementi normali: li modifichi come qualsiasi cosa disegni.

<a id="boards-access-and-sharing"></a>
### Board, accesso e condivisione

* Una board appartiene a un sub-account. Chi la crea è il **proprietario**; gli admin dell'agenzia valgono ovunque come proprietari.
* L'**accesso del team** decide cosa può fare chiunque altro abbia il permesso `canvas` in quel sub-account:
  `edit`, `view` (guardare e commentare) o `none` (privata). Il proprietario può assegnare a singole persone un ruolo diverso
  (*Condividi → Team*).
* **Link pubblico** (*Condividi → Link pubblico*): pagina in sola lettura con zoom e spostamento, senza login, che si aggiorna
  da sola. Lì le card del CRM non mostrano dati live. Fino a 10 link per board, ciascuno revocabile, con un contatore di visualizzazioni.
* **Le chiavi API e le connessioni MCP** agiscono per l'intero sub-account (come ogni altra API). Una chiave in sola lettura
  non può disegnare.
* **Versioni:** la board si salva da sola ogni 30 minuti mentre viene modificata (vengono conservate le ultime 30), puoi
  salvare versioni con un nome e ripristinarne una: prima viene salvato lo stato attuale, non si perde nulla.

<a id="crm-on-the-board"></a>
## Il CRM sulla board

* **Card live**: `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (un report salvato come grafico o numeri) e `pipeline` (l'intera board con fasi e opportunità). Mostrano
  il record **attuale**, si aggiornano ogni minuto e lo aprono con un doppio clic. Ogni card viene letta con i
  permessi di chi guarda: un membro senza l'area `helpdesk` vede una card di errore al posto di un ticket, i record
  di altri sub-account non compaiono mai. I link pubblici e le esportazioni di pagine condivise non contengono mai dati live.
* **Sul canvas:** le pagine di contatti, aziende, ticket, pipeline e workflow hanno un pulsante *Sul canvas* che mette il
  record come card live (un workflow come diagramma) su una board esistente o nuova e apre subito la board.
* **Nota adesiva → attività od opportunità:** seleziona delle note (o qualsiasi forma con testo) → *Come attività* / *Come opportunità*. La
  prima riga diventa il titolo, un importo come “5.000 €” diventa il valore dell'opportunità. La nota viene sostituita da una card live
  del nuovo record. Ogni scrittura passa dalla procedura normale (stessi permessi, convalida, registro di audit).
* **Workflow → diagramma:** *⋯ → Workflow come diagramma* disegna trigger, passaggi e diramazioni di un'automazione
  come diagramma di flusso; il riquadro contiene un link al workflow.
* **Diagramma di flusso → bozza di workflow:** *⋯ → Diagramma di flusso → bozza di workflow* trasforma un diagramma di flusso in un workflow in
  **bozza** (inizio → trigger, forme → passaggi come email, SMS, attesa, tag, attività, rombi → if/else). Non viene
  eseguito nulla finché non lo controlli e lo attivi.
* **Riquadri → pagine funnel:** *⋯ → Riquadri → pagine funnel* (o *Come pagine funnel* nell'inspector) crea
  una pagina per ogni riquadro, da sinistra a destra: il testo grande o in grassetto diventa intestazione, l'altro testo paragrafi, le forme
  colorate con testo pulsanti, le immagini restano immagini.

## Output

*Esporta* renderizza l'intera board, la selezione o un singolo riquadro come **PNG** (1–4×, facoltativamente trasparente o
scuro), **SVG** (il testo resta testo) o **PDF** (vettoriale; se vuoi, una pagina per riquadro). Da lì:

* *Nella libreria media / usa…* salva l'immagine nella libreria media e la propone come **bozza di post social**
  (Social Planner), **bozza di campagna email**, immagine per una **pagina funnel** o semplicemente come link.
* Le stesse esportazioni sono disponibili per gli agenti (`ghl_canvas_export`) e come link
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## IA

* **Fai disegnare l'IA** (`K` sulla board, o nella panoramica delle board): descrivi in una frase un diagramma di flusso, una mappa mentale, un organigramma,
  un diagramma o un wireframe. Il risultato è un disegno normale e modificabile (nodi, frecce agganciate,
  gruppi come riquadri) posizionato in un punto libero. Se c'è una selezione, il suo testo viene usato come contesto.
* **Spiega selezione**: scrive un breve riepilogo della selezione come nota accanto a essa.
* **Trasforma in attività**: ricava attività dalla selezione e le dispone come card attività live.
* **Riordina layout**: dispone le forme collegate (albero, flusso o griglia) senza alcuna chiamata all'IA.

Usa la connessione IA del sub-account (*Impostazioni → IA*, scopo “Canvas”) e viene conteggiata nel
limite IA mensile. Senza connessione i pulsanti rispondono con un errore chiaro; tutto il resto funziona.

<a id="agents-and-mcp"></a>
## Agenti e MCP

Ogni board è un'API, quindi gli agenti lavorano esattamente sugli stessi oggetti che vedono le persone. Le modifiche compaiono **in tempo reale** a
tutti quelli che stanno guardando, con un **cursore dell'agente etichettato** (il nome della chiave o “Agente IA (per conto di …)”).
Un clic su una persona (o un agente) nell'intestazione la **segue**: la tua vista resta centrata sul suo cursore finché non sposti la vista,
fai zoom o premi ✕. *Il team è qui → Mostra i cursori degli altri: Disattivato* nasconde i cursori degli altri e smette di inviare il tuo
([Collaborazione in tempo reale](collaboration.md)).

| Strumento | Cosa fa |
| --- | --- |
| `ghl_canvas_list` | Board di un sub-account, con numero di elementi, ultima modifica e chi sta guardando |
| `ghl_canvas_create` | Nuova board: vuota, da un modello, da Mermaid o con elementi |
| `ghl_canvas_get` | Elementi come JSON, uno **schema testuale** (riquadri, contenuti, frecce da → a) e/o un'immagine SVG |
| `ghl_canvas_add_elements` | Molti elementi in una volta; le frecce si collegano con `from`/`to`; `ref` assegna nomi, `at` posiziona accanto a qualcosa, `in` inserisce in un riquadro, `layout` dispone |
| `ghl_canvas_update_elements` | Modifica i campi; `base_version` segnala i conflitti, `strict` rifiuta le scritture obsolete |
| `ghl_canvas_delete_elements` | Elimina (i riquadri portano con sé il loro contenuto) |
| `ghl_canvas_layout` | Layout automatico: albero, flusso, mappa mentale, radiale, griglia, per elementi esistenti o un nuovo grafo |
| `ghl_canvas_from_mermaid` | Diagramma di flusso, mappa mentale o diagramma di sequenza Mermaid come elementi modificabili |
| `ghl_canvas_export` | PNG / SVG / PDF nella libreria media, restituisce l'URL |
| `ghl_canvas_comment` | Commenta un elemento o un punto; `@Name` invia una notifica |

**HyperLevel Agent** (Ctrl/⌘ + J) offre questi strumenti automaticamente (gruppo “Canvas”); quando una board è aperta
sa quale. Prova: *“Disegna il customer journey del nostro corso online su questa board”*, *“Crea un'attività per ogni
nota qui”*, *“Esporta il riquadro ‘Mobile’ come PNG e trasformalo in una bozza di post social”*.
Claude, ChatGPT e Codex usano gli stessi strumenti tramite `/mcp`. I risultati degli strumenti includono un `link` alla board
(`/app/canvas/<id>?focus=<ids>` la apre con lo zoom su quanto appena disegnato).

<a id="the-scene-model"></a>
## Il modello della scena

Una board è una lista piatta di elementi con id stabili; le coordinate sono in unità della board (1 unità = 1 px al 100%),
`x`/`y` è l'angolo in alto a sinistra, `y` cresce verso il basso. Puro JSON: è ciò che l'API memorizza e che gli agenti leggono.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Tipi: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (penna), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Campi comuni: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, testo (`text fontSize font bold italic align valign
color`), struttura (`groupIds frameId locked hidden name link meta`). Campi per tipo: `points`, `start`/`end`
(agganci), `route`, `startHead`/`endHead` (linee), `preset` (riquadri), `src` (immagini: solo file della
libreria media), `icon`, `cells`/`header` (tabelle), `chart`, `card {kind,id}`. Ogni campo viene convalidato e limitato
in scrittura; i campi sconosciuti vengono scartati, `null` ne rimuove uno facoltativo. Il server assegna `version` e `seed`.

Limiti: 5.000 elementi per board, 1.000 operazioni per richiesta, 10.000 caratteri di testo, 4.000 punti per
tratto, 400 celle di tabella, 200 valori di grafico, 8 MB per immagine.

## API

Tutte le route sono nell'area `canvas`; `X-Location-Id` (o `?locationId=`) seleziona il sub-account come
ovunque. Dettagli sull'accesso: owner > edit > view, vedi sopra.

| Metodo | Percorso | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Elenca le board (+ @menzioni non lette) / crea (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Elenco dei modelli · commenti aperti che mi menzionano · immagini della libreria media |
| GET / PATCH / DELETE | `/api/canvas/:id` | Leggi (`?outline=1&svg=1`) / rinomina, impostazioni, `team_access` / elimina |
| POST | `/api/canvas/:id/duplicate` | Copia una board |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}`: versioni degli elementi, unione campo per campo, risultati per operazione (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Creazione adatta agli agenti: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Recupero delle modifiche dopo una riconnessione |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (lo stream di una persona termina insieme al suo login, per uscita, revoca o scadenza, o al suo accesso alla board; lo stream di una chiave o di una connessione MCP termina quando la chiave viene eliminata o la connessione disconnessa). Board piena (200 spettatori): 503 invece dello stream |
| POST | `/api/canvas/:id/presence` | Cursore/selezione (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Inserisci un modello / testo Mermaid / layout automatico |
| POST | `/api/canvas/:id/cards` | Risolve le card live (`refs: [{kind,id}]`) con i permessi del chiamante |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Rendering (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Come sopra, salvato nella libreria media (restituisce `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Carica un'immagine (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 MB, contenuto verificato) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Chi può vedere la board / imposta il ruolo di una persona (proprietario) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Link pubblici (proprietario) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versioni |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Commenti con `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Note → attività/opportunità (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Workflow → diagramma, diagramma di flusso → bozza di workflow, riquadri → pagine funnel |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Pagina pubblica in sola lettura e il relativo JSON (senza login) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Per l'app Android: board di tutti i sub-account visibili, renderizzate come SVG |

**Concorrenza:** ogni elemento ha una `version`. Le modifiche vengono unite campo per campo (per ogni campo vince l'ultimo che scrive),
con `baseVersion` chi perde la corsa tra due scritture riceve un risultato `conflict` con l'elemento unito, `strict: true` fa invece
rifiutare al server le scritture obsolete. Gli elementi eliminati lasciano una tombstone, così un aggiornamento in ritardo non li fa
ricomparire: ci riesce solo un `add` (l'annullamento di una modifica).

<a id="security"></a>
## Sicurezza

* Il testo non viene **mai** emesso come markup: SVG e PDF sono costruiti solo da valori sottoposti a escape; i link sono limitati
  a `http(s)://` e `/app/…`; le immagini provengono solo dalla libreria media (`/uploads/<file>`), gli endpoint SVG
  inviano una `Content-Security-Policy` rigorosa.
* Ogni route filtra per sub-account; board, commenti, link e versioni di altri sub-account sono
  invisibili (fa parte dei test di isolamento tra tenant). Le card live usano i permessi di area del chiamante.
* I link pubblici sono token impossibili da indovinare (viene memorizzato solo lo SHA-256), revocabili, in sola lettura e nascondono i dati
  live del CRM; la pagina non carica risorse di terze parti e ha una `Content-Security-Policy` rigorosa.
* Gli agenti sono vincolati al sub-account e ai permessi della chiave o dell'utente; le modifiche compaiono nel registro di audit
  (`canvas.edit`, al massimo una riga per persona e board ogni 10 minuti durante la modifica).

<a id="phones-tablets-and-the-android-app"></a>
## Telefoni, tablet e l'app Android

L'editor è pensato per tocco e penna: un dito disegna (con uno strumento) o sposta la vista (con lo strumento di selezione), due
dita spostano la vista e fanno zoom, una pressione prolungata apre il menu contestuale, i pannelli si aprono dal basso (bottom sheet) e la barra degli strumenti diventa una
barra scorrevole. Nell'app Android gira nella WebView dell'app come il resto della web app (lì si apre
`/app/canvas`). Per elenchi e anteprime nativi, l'API dell'app mette a disposizione `GET /api/mobile/canvases` (tutte le board dei
sub-account visibili, con `access`, `web_url`, `svg_url`) e `GET /api/mobile/canvases/:id/svg` (un'immagine
renderizzata della board, `?theme=dark`, `?max=<px>`), usando il token del dispositivo e i permessi dell'utente.
