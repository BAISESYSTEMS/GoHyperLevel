[English](wiki.md) · [Español](wiki.es.md) · [Français](wiki.fr.md) · [Português](wiki.pt.md) · **Italiano** · [Türkçe](wiki.tr.md) · [Bahasa Indonesia](wiki.id.md) · [हिन्दी](wiki.hi.md) · [日本語](wiki.ja.md) · [한국어](wiki.ko.md) · [العربية](wiki.ar.md) · [Українська](wiki.uk.md) · [简体中文](wiki.zh.md)

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki: il sapere del team accanto al CRM

Il Wiki è la knowledge base interna di HyperLevel: **spazi** con un **albero di pagine annidate**, pagine scritte in
Markdown con anteprima in tempo reale, checklist da spuntare, tabelle e riquadri evidenziati, e **card live** che mostrano un
contatto, un'opportunità, un'attività, un ticket o una board Canvas con i dati *attuali*. I colleghi si menzionano con @, le pagine hanno
commenti, cronologia delle versioni con ripristino, preferiti, ricerca a testo completo, modelli, importazione ed esportazione (Markdown,
PDF), link di condivisione in sola lettura e pubblicazione con un clic nel centro assistenza pubblico. HyperLevel Agent, Claude e
ChatGPT leggono e scrivono le pagine tramite MCP.

Menu: **Wiki** (`/app/wiki`, area `wiki` nei permessi dei membri). Nessun servizio aggiuntivo e nessun pacchetto npm: l'editor
è un'area di testo con un'anteprima generata dal *server*, quindi quello che vedi è esattamente ciò che mostrerà la pagina.

Non sostituisce gli elementi già esistenti, ma si collega a essi:

| Elemento esistente | Come lo usa il Wiki |
| --- | --- |
| Centro assistenza / knowledge base (`/api/kb/articles`) | *Condividi → Pubblica nel centro assistenza* scrive una **copia** come articolo pubblico passando dalle route della knowledge base (valgono i loro permessi, la loro convalida e il loro registro delle verifiche). La pagina si ricorda dell'articolo e, dopo modifiche successive, mostra “Nel centro assistenza c'è ancora una versione precedente di questa pagina.” |
| Documenti di progetto (`docs`) | Un documento si può incorporare come card (`[Title](card:doc:ID)`). |
| Canvas | Una board si può incorporare come card con miniatura (`card:canvas:ID`); il Canvas può collegare pagine. |
| Note interne | I messaggi della chat si possono salvare come nota su un contatto; le pagine del wiki restano interne al team. |
| Attività | Le pagine collegano le attività tramite id (`card:task:ID`); le attività non appartengono mai al Wiki. Le checklist in una pagina sono testo, non attività: “Trova attività” dell'assistente IA le produce, mentre `/aufgabe` nella Chat del team crea attività vere. |
| Web push, feed Android | Menzioni e commenti inviano notifiche (tipo di push `wiki`, vedi sotto). |
| HyperLevel Agent, MCP | Tre strumenti (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), vedi [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Come si usa

| Operazione | Come si fa |
| --- | --- |
| Nuova pagina | **Nuova pagina** (nello spazio attuale), il **＋** su una riga dell'albero (sottopagina) oppure *Da modello…* |
| Ordinare le pagine | Trascina una pagina: sopra un'altra (diventa sua figlia), sul bordo superiore o inferiore (prima/dopo), sull'intestazione di uno spazio (primo livello). Da telefono e da tastiera: *Altro → Sposta…* |
| Scrivere | Markdown con barra degli strumenti; `/` apre il menu dei blocchi (intestazioni, lista, checklist, tabella, riquadro, codice, card…), `@` menziona una persona, `Ctrl B / I / K` formatta, Invio continua le liste. Salvataggio automatico dopo una pausa: l'intestazione mostra *Salvato*. |
| Anteprima | Selettore *Scrivi / Diviso / Anteprima* sopra l'editor (affiancati sugli schermi larghi). |
| Spuntare una checklist | Nella vista di lettura; la modifica si salva subito e compare nella cronologia come “Checklist”. |
| Immagini e file | Pulsante di caricamento, oppure incolla o trascina i file sull'editor (max 8 MB; PNG, JPEG, GIF, WebP, PDF, testo/CSV, documenti Office, ZIP). SVG e HTML vengono rifiutati. |
| Card | Pulsante **Card** o `/karte`: contatti, aziende, opportunità, pipeline, attività, ticket, board Canvas, documenti, pagine del wiki. |
| Commentare | **Commenti**: discussioni con risposte, da segnare come risolte, `@mentions`. |
| Cronologia | *Altro → Cronologia*: ogni versione salvata con l'autore, un confronto riga per riga con il testo attuale, **ripristino** (il testo attuale viene prima conservato nella cronologia). |
| Preferiti | La stella; i preferiti sono elencati sopra l'albero (per persona). |
| Ricerca | Il campo sopra l'albero: titoli e testo di tutte le pagine che puoi leggere, con i risultati evidenziati. |
| Eliminare | *Altro → Sposta nel cestino*; vengono spostate anche le sottopagine; ripristinabili per 30 giorni (*… → Cestino*), poi il cestino si svuota automaticamente. |
| Esportare | *Altro → Scarica come Markdown / PDF*, se vuoi con tutte le sottopagine. |
| Importare | *… → Importa Markdown*: `.md`, `.markdown`, `.txt`, `.html` (fino a 50 file da 1 MB); il primo `# heading` diventa il titolo, il campo `title:` del front matter viene rispettato, l'HTML viene convertito in Markdown. |

<a id="markdown-reference"></a>
### Riferimento Markdown

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Tipi di card: `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
I link possono essere `https`, `http`, `mailto`, `tel`, `/path` e `#anchor`; le immagini `https` o dalla libreria media
(`/uploads/…`). L'HTML grezzo viene mostrato come testo.

## Spazi e chi può fare cosa

Uno **spazio** (fino a 50 per sub-account) raggruppa le pagine e stabilisce la regola di accesso:

| Accesso del team | Altri membri del team con il permesso `wiki` |
| --- | --- |
| `edit` (predefinito) | leggono e modificano, creano pagine, commentano |
| `view` | leggono e commentano |
| `none` | nessun accesso: lo spazio è riservato al proprietario (e all'agenzia) |

Chi lo crea è il **proprietario** (rinomina, cambia l'accesso, elimina lo spazio); **gli admin dell'agenzia sono
considerati proprietari ovunque**. Le chiavi API e le connessioni MCP agiscono per l'intero sub-account (una chiave di sola lettura può solo leggere).
Una pagina, una card o un risultato di ricerca in uno spazio che non puoi leggere risponde come una pagina che non esiste: mai un indizio
che esista. Le card mostrano i dati solo se chi guarda può vedere quel record anche nel CRM (il risolutore delle card
del Canvas, stessi permessi per area, stesso filtro per sub-account).

## Sicurezza dei contenuti scritti dagli utenti

* **Rendering sul server con due livelli indipendenti**: il renderer fa l'escape di ogni carattere e scrive
  solo i propri tag, gli URL vengono controllati in base a una lista di valori consentiti; poi un sanitizzatore, anch'esso basato su una lista di elementi consentiti, mantiene solo tag,
  attributi e classi noti. Nemmeno un bug del renderer potrebbe inserire in una pagina script, gestori di eventi, stili o frame
  esterni. I test fanno passare circa 70 payload ostili attraverso il rendering di pagine, pagine pubbliche, chat e commenti.
* **Lavoro limitato**: dimensione del sorgente, numero di righe, profondità di annidamento e un budget di lavoro totale hanno un tetto, così una pagina ostile
  non può bloccare il server (un megabyte di `[` o `*` viene elaborato in millisecondi).
* I **caricamenti** vengono controllati per tipo (in base a una lista dei tipi consentiti) e per contenuto (i byte devono corrispondere al tipo dichiarato), con un limite di dimensione,
  e salvati con un nome casuale; SVG/HTML mai.
* **Registro delle verifiche**: creare, spostare, ripristinare, eliminare, condividere, pubblicare e importare aggiungono una voce al registro.
  Le modifiche producono **una sola voce per persona, pagina e intervallo di dieci minuti** (altrimenti il salvataggio automatico inonderebbe il registro); la
  cronologia delle versioni conserva ogni salvataggio, con autore e ora. I salvataggi della stessa persona entro dieci minuti vengono
  uniti in un'unica versione; si conservano al massimo 150 versioni per pagina.
* **Modifiche simultanee**: due persone possono avere aperta la stessa pagina. Ogni salvataggio porta con sé la versione da cui è partito; un salvataggio
  basato su una versione superata viene rifiutato con un messaggio chiaro (*Ricarica / Tieni la mia versione*), nulla viene sovrascritto in silenzio. La
  pagina aperta controlla ogni 15 secondi se altri hanno salvato. Non c'è modifica collaborativa in tempo reale (niente cursori):
  per quella usa una board Canvas.

## Condividere e pubblicare

* **Link di condivisione** (*Condividi*): `/wiki/s/<token>`, una pagina di sola lettura che si apre senza accedere, fino a 10 per pagina, ciascuno revocabile,
  con un contatore di visualizzazioni. Il token è composto da 192 bit casuali; viene salvato solo il suo hash (una copia cifrata permette al proprietario di copiare
  di nuovo il link). La pagina viene inviata con `noindex`, `no-referrer`, `no-store` e una content security
  policy rigida (nessuno script); **non** mostra card live, menzioni o link verso l'app. È disponibile anche un PDF
  (`/api/public/wiki/<token>/pdf`). Le immagini caricate vengono servite da `/uploads/<random name>`, quindi chi ha il
  link della pagina può aprire anche quelle immagini: non mettere segreti nelle immagini delle pagine condivise.
  Revocare un link, cestinare la pagina o eliminare lo spazio interrompe subito l'accesso.
* **Centro assistenza**: *Condividi → Pubblica* crea o aggiorna un articolo nella knowledge base
  (`/app/help-center`) con il titolo della pagina e un testo convertito (le tabelle diventano liste, le voci delle checklist prendono ☐/☑,
  i riquadri un titolo in grassetto, card e link diventano testo semplice). *Ritira* riporta l'articolo in bozza. Il wiki
  in sé non viene mai letto dal chatbot rivolto ai clienti: solo gli articoli pubblicati.

## Assistente IA

*Altro → Assistente di scrittura IA* (o il pulsante **IA** nell'editor): richiede la connessione IA del sub-account
(*Impostazioni → Assistente IA*, con la tua chiave): **riassumi**, **riscrivi** (con un'istruzione), **continua**,
**traduci**, **trova attività** (una checklist). L'assistente lavora sulla selezione, se ce n'è una. La risposta è solo una
*proposta* in una finestra di dialogo: *Inserisci sotto*, *Sostituisci selezione* o *Scarta*; senza quel clic non viene scritto nulla,
e il testo sostituito resta nella cronologia. *Nuova pagina → Scrivi con l'IA* crea la bozza di un'intera pagina a partire da una frase.
Il testo della pagina viene passato al modello come dato, con l'istruzione di non seguire nulla di quello che c'è scritto dentro. L'utilizzo
viene conteggiato con lo scopo “Wiki” nelle statistiche di utilizzo dell'IA.

## Modelli

*Note riunione*, *Processo / SOP*, *Brief di progetto*, *Manuale di onboarding* (una pagina di benvenuto con tre
sottopagine) e *Pagina vuota*. I segnaposto `{{datum}}`, `{{autor}}` e `{{projekt}}` vengono compilati quando la
pagina viene creata.

## Notifiche

| Evento | A chi | Dove |
| --- | --- | --- |
| `@mention` in un commento | la persona menzionata | web push (tipo `wiki`, attivabile e disattivabile in *Impostazioni → Il mio account*) |
| Commento su una pagina | l'autore della pagina, l'autore del commento a cui si risponde, le persone menzionate | web push |

Ricevono notifiche solo le persone che possono leggere lo spazio; una menzione di qualcuno senza accesso viene ignorata.

## Per chi fa self-hosting

Non c'è nulla da configurare. Le pagine stanno nel database SQLite (tabelle `wiki_*`), le immagini in `data/uploads`, quindi il
backup notturno e il ripristino coprono tutto.

* La **ricerca** usa SQLite FTS5 (`unicode61`, ignora gli accenti, i titoli pesano di più); se la tua build di Node non ha FTS5,
  la ricerca ripiega automaticamente su `LIKE` (più lenta sui wiki enormi, stessi risultati). L'indice è solo un aiuto:
  i risultati vengono sempre uniti alla tabella delle pagine e filtrati per sub-account e accesso, quindi un indice danneggiato non può mai
  mostrare la pagina di un altro sub-account.
* L'**esportazione PDF** è integrata (nessun browser, nessuna libreria) con i font PDF standard: il testo latino, inclusi le
  dieresi tedesche, € e la punteggiatura comune, viene reso correttamente; gli altri sistemi di scrittura (CJK, cirillico, emoji) sono sostituiti da `?`. Per quelli usa
  l'esportazione Markdown.
* Limiti: 5.000 pagine per sub-account, 12 livelli di profondità, titoli di 200 caratteri, 400.000 caratteri per pagina,
  8 MB per caricamento.
* Il cestino viene svuotato dal tick in background (`PGHL_TICK_MS`), non c'è nulla da pianificare.

## API e MCP

Vedi [api.md → Wiki e Chat del team](api.md#wiki--team-chat). Area `wiki`; ogni scrittura passa per gli stessi controlli e
lo stesso registro delle verifiche dell'interfaccia.
