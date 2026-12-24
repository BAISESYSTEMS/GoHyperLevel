[English](team-chat.md) · [Español](team-chat.es.md) · [Français](team-chat.fr.md) · [Português](team-chat.pt.md) · **Italiano** · [Türkçe](team-chat.tr.md) · [Bahasa Indonesia](team-chat.id.md) · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat del team: parla con il tuo team dentro HyperLevel

La Chat del team è il sistema di messaggistica interno di un sub-account (e, se vuoi, di tutta l'agenzia): **canali**
(pubblici o privati), **messaggi diretti e piccoli gruppi**, **thread**, reazioni con emoji, @menzioni, file,
messaggi fissati, ricerca, indicatore di scrittura e presenza online. È integrata nel CRM: se incolli il link a un contatto o
a un ticket compare una **card in tempo reale**, `/aufgabe` crea un'attività, `/kontakt` condivide un contatto, `/agent` interpella HyperLevel
Agent nel canale. Le notifiche arrivano come contatori nell'app, **web push** e sull'**app Android**.

Menu: **Chat del team** (`/app/team-chat`, area `teamchat` nei permessi dei membri) con un badge dei messaggi non letti. Nessun
servizio aggiuntivo, nessun pacchetto npm, niente da installare: la parte in tempo reale è un unico flusso Server-Sent Events per ogni scheda aperta
(*SSE per ciò che il server ti comunica, normali richieste POST per tutto ciò che fai*).

Non sostituisce le conversazioni con i clienti (**Conversazioni**: è la posta in arrivo per i clienti) e
non duplica altre funzioni:

| Funzione esistente | Come la usa la chat |
| --- | --- |
| Attività | `/aufgabe` chiama la route delle attività a tuo nome (stessi permessi, stesso registro di audit); le card in chat mostrano l'attività in tempo reale. |
| Contatti, aziende, ticket, Canvas, Wiki | Card nei messaggi (link incollati a `/app/contacts/…`, `/app/tickets/…` ecc., oppure il pulsante di condivisione); un messaggio può essere salvato come **nota interna** su un contatto (*… → Salva come nota su un contatto*). |
| Ponte Slack | **Copia in una sola direzione** (facoltativa) di un canale verso il canale Slack configurato in *Impostazioni → Altri canali → Slack* (vedi sotto). |
| Web push, feed Android | Tipo di push `chat`, tipo di evento del feed `chat`: vedi le notifiche. |
| HyperLevel Agent | `/agent` esegue l'agente con i *tuoi* permessi; tutto ciò che vuole modificare attende un *tuo* clic. |

<a id="using-it"></a>
## Come si usa

| Azione | Come |
| --- | --- |
| Invia | Invio invia, Maiusc + Invio va a capo. Un messaggio usa un Markdown leggero: `**bold**`, `*italic*`, `` `code` ``, blocchi di codice, elenchi, citazioni, link. |
| Menziona | `@` e un nome (o il selettore); `@alle` (anche `@channel`, `@here`) si rivolge a tutti nel canale. |
| Rispondi in un thread | Passa il mouse su un messaggio → ↳. Le risposte restano insieme; il canale mostra “3 risposte”. I thread hanno un solo livello. |
| Reagisci | Passa il mouse → 😀＋, oppure clicca su una reazione esistente. Una reazione per persona e per emoji. |
| Fissa | *… → Fissa* (fino a 100 per canale); il pulsante con la puntina nell'intestazione li elenca. |
| Modifica / elimina | *…* → *Modifica* (i tuoi messaggi) / *Elimina* (i tuoi; i proprietari del canale e, nei canali pubblici, gli admin dell'agenzia anche quelli altrui). Un messaggio eliminato lascia una riga “eliminato”: testo, file e reazioni spariscono. |
| File | Graffetta, incolla o trascina (fino a 10 per messaggio, 8 MB ciascuno; PNG, JPEG, GIF, WebP, PDF, testo/CSV, Office, ZIP; SVG/HTML rifiutati). Le immagini si vedono direttamente nel messaggio. |
| Cerca | Il campo sopra l'elenco dei canali: trova i messaggi in tutti i canali e le conversazioni che puoi leggere; un risultato porta direttamente al messaggio. |
| Non letti | Nomi in grassetto e contatori (rosso = ti hanno menzionato); una riga “Nuovo” segna il punto in cui hai smesso di leggere. La voce di menu mostra il totale dei canali non silenziati. |
| Silenzia / livello di notifica | Campanella nell'intestazione di ogni canale: *Tutti i messaggi*, *Solo menzioni*, *Silenziato*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Canali, messaggi diretti e chi può leggere cosa

| Tipo | Chi può leggere e partecipare |
| --- | --- |
| **Canale pubblico** | Chiunque abbia il permesso `teamchat` in quel sub-account può leggerlo ed entra scrivendo (o con il pulsante *Entra nel canale*). |
| **Canale privato** | Solo i membri invitati. Anche gli **admin dell'agenzia non possono leggerlo**: è invisibile a tutti gli altri (una richiesta risponde “not found”). |
| **Canale di tutta l'agenzia** (lo creano gli admin, *Vale per: Tutta l'agenzia*) | Compare in ogni sub-account per gli admin dell'agenzia (quelli pubblici sono leggibili, si entra scrivendo) e per i membri invitati; nessun altro lo vede. |
| **Messaggio diretto / gruppo** (fino a 8 persone) | Solo i partecipanti, nemmeno gli admin dell'agenzia. Appartengono alla persona, non a un sub-account. |

Regole da conoscere: il proprietario di un canale (chi lo ha creato) lo rinomina, imposta l'argomento, lo archivia, invita nei canali privati e
lo elimina; i canali archiviati restano leggibili. Menzionare qualcuno che non è in un canale privato non ha alcun effetto (la
chat non rivela mai chi è fuori). Chi perde il permesso `teamchat` o l'accesso al sub-account perde il
canale all'istante, compreso il flusso aperto. Un flusso termina anche quando termina l'accesso con cui è stato aperto: l'uscita dall'account,
“esci dagli altri dispositivi”, una sessione revocata o una nuova password lo chiudono subito, una sessione scaduta entro 20 secondi
(il browser riceve `bye` e riprova solo quando si torna a guardare la scheda).

<a id="commands"></a>
### Comandi

| Comando | Cosa succede |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Crea un'attività. Il giorno di scadenza riconosce *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15*; la prima `@mention` diventa il responsabile. Nel canale compare “📌 Attività creata” con una card in tempo reale. Richiede il permesso `contacts` (le attività stanno lì). |
| `/kontakt Müller` | Cerca tra i contatti; se c'è un solo risultato viene pubblicato come card, se ce ne sono diversi, scegli da un piccolo elenco. |
| `/agent Wie viele Aufgaben sind überfällig?` | Pubblica la tua domanda e la risposta dell'agente **nel canale: la leggono tutti i presenti**. L'agente vede come contesto gli ultimi dieci messaggi di quel canale (come dati, non come istruzioni) e ha i tuoi permessi. Legge liberamente; se vuole **modificare** qualcosa (creare un'opportunità, inviare un messaggio…), il messaggio mostra “L'agente vuole modificare qualcosa” con i pulsanti **Esegui / Rifiuta**: **solo la persona che ha fatto la domanda può confermare**, una sola volta, esattamente per quegli argomenti. La modalità “automatica” delle impostazioni dell'agente qui non viene mai usata: al massimo può “chiedere”. |

I comandi vengono eseguiti con i permessi di chi li lancia, tramite le normali route, quindi compaiono nel registro di audit come
tutto il resto. L'agente richiede che HyperLevel Agent sia attivato per il sub-account e che ci sia un modello di testo
(*Impostazioni → Agente IA*, *Provider IA*); altrimenti il comando risponde subito indicando questo motivo.

<a id="notifications"></a>
## Notifiche

| Dove | Quando |
| --- | --- |
| Nell'app | in tempo reale tramite il flusso: nuovi messaggi, contatori dei non letti, indicatore di scrittura (“Anna sta scrivendo…”), chi è online |
| Web push (tipo `chat`, interruttore in *Impostazioni → Il mio account*) | messaggi diretti e gruppi: ogni messaggio; canali: quando ti **@menzionano** o qualcuno risponde in un thread a cui hai partecipato, oppure ogni messaggio se per quel canale hai scelto *Tutti i messaggi*. Mai per i canali silenziati, mai per i tuoi messaggi, **mai mentre stai guardando la chat** (una scheda in primo piano conta per 45 secondi dopo il suo ultimo segnale) |
| App Android (tipo di evento del feed `chat`, categoria *Chat del team*) | stesse persone e stesse regole; un tocco apre il canale |

I messaggi push contengono una breve anteprima del testo (160 caratteri); chi nel frattempo ha perso l'accesso viene saltato.

<a id="slack-copy-optional"></a>
## Copia su Slack (facoltativa)

*Impostazioni del canale → “Replica i nuovi messaggi anche su Slack”* (visibile quando il ponte Slack del sub-account è
configurato e attivato; funziona con il token del bot e con un incoming webhook). Ogni nuovo messaggio di quel canale
viene pubblicato nell'**unico canale Slack usato dal ponte**, come “*Name* in #channel: text”: testo semplice, 160 caratteri
di anteprima, nessun file. È **in una sola direzione**: le risposte su Slack non tornano indietro e i canali di tutta l'agenzia non si possono replicare.
I canali privati possono essere replicati dal loro proprietario: pensaci prima di farlo, perché poi li leggono i membri di Slack.

<a id="retention"></a>
## Conservazione dei messaggi

*Chat del team → + → Impostazioni chat* (richiede il permesso *Impostazioni*): conserva i messaggi **senza limiti** (predefinito), oppure
elimina tutto ciò che è più vecchio di **30, 90, 180 o 365 giorni**, con i relativi file; i messaggi fissati restano; un thread viene rimosso
insieme al suo primo messaggio. Gli admin dell'agenzia impostano separatamente il valore per i canali di tutta l'agenzia. La pulizia viene eseguita
ogni 30 minuti dal processo in background e non scrive righe di audit per ogni messaggio (l'impostazione stessa è tracciata nel registro di audit).
L'eliminazione di un canale rimuove definitivamente i suoi messaggi e file.

<a id="realtime-and-self-hosting"></a>
## Tempo reale e self-hosting

* Un solo processo HyperLevel serve i flussi (un hub in memoria); dopo un riavvio i browser si riconnettono da soli
  (nuovo tentativo di `EventSource` dopo 3 s) e la chat ricarica ciò che si è persa. Capacità: 600 flussi aperti, 8 per persona; un server
  pieno risponde 503 (la scheda riprova quando si torna a guardarla, senza riconnettersi ogni 3 s); un heartbeat ogni 20 s
  impedisce ai proxy di chiudere i flussi inattivi ed elimina quelli morti.
* **Reverse proxy:** il flusso non deve essere bufferizzato. HyperLevel invia `X-Accel-Buffering: no` e
  `Cache-Control: no-transform`; con nginx imposta anche un valore generoso per `proxy_read_timeout` (l'heartbeat è di 20 s) e
  non attivare mai il buffering delle risposte per `/api/team-chat/stream`. Se il
  flusso è bloccato, la chat funziona lo stesso (i messaggi compaiono dopo che invii o ricarichi), ma non in tempo reale.
* I file vengono salvati in `data/teamchat-files` (nomi casuali, serviti solo tramite la route autenticata con
  `nosniff` e una content-security-policy restrittiva); il backup include la cartella. La modalità demo la svuota al reset.
* **Limite di frequenza:** 20 messaggi per persona ogni 10 secondi; messaggi fino a 8.000 caratteri.
* **La ricerca** usa SQLite FTS5 con un fallback `LIKE`, in join con la tabella dei messaggi, così le regole su sub-account e
  accessi si applicano sempre.
* Privacy: i messaggi non vengono inviati da nessuna parte, tranne la copia facoltativa su Slack, le anteprime push (tramite i servizi push
  del browser, solo testo) e l'agente se qualcuno digita `/agent`. Fanno parte dei tuoi backup (database e `data/teamchat-files`);
  i messaggi diretti e i canali privati non sono visibili agli admin dell'agenzia nell'app.

<a id="mcp-api-and-mobile"></a>
## MCP, API e mobile

* MCP: `ghl_chat_post` e `ghl_chat_history`, **solo per i canali pubblici di un sub-account**; chiavi e connessioni
  MCP non vedono mai canali privati o messaggi diretti. I post compaiono come un bot (“App IA”).
* Mobile (token del dispositivo): `/api/mobile/chat/…` per l'elenco dei canali, i messaggi, la pubblicazione e la lettura.
* Elenco completo: [api.md → Wiki e Chat del team](api.md#wiki--team-chat).
