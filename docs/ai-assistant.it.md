[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · **Italiano** · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# Assistente IA (Conversation AI)

Ogni sub-account può avere il proprio assistente IA basato su **Claude** (Anthropic) o **OpenAI** (GPT) ([Provider IA](#ai-provider-anthropic-or-openai)). Scrive suggerimenti di risposta e riepiloghi nella posta in arrivo, se vuoi risponde da solo nella chat del sito web, crea bozze di risposta per le email in entrata ed è disponibile nei workflow e tramite MCP. I costi passano dall'account Anthropic del cliente (chiave API propria) e hanno un tetto mensile.

<a id="setup"></a>
## Configurazione

1. Nella [Anthropic Console](https://console.anthropic.com/settings/keys) crea una chiave in **API Keys** (inizia con `sk-ant-`). Aggiungi del credito o un metodo di pagamento nell'account Anthropic.
2. **Impostazioni → Assistente IA → Configurazione:** incolla la chiave, **Testa connessione** (verifica la chiave tramite la Models API, non consuma token), spunta **Attiva assistente IA** e salva.
3. Scegli un modello: **Claude Sonnet 5.5** (predefinito, veloce ed economico), **Claude Opus 5.5** (il più potente, più costoso) o **Claude Haiku 4.5** (il più economico).
4. Compila **Tono e personalità** e **Informazioni sull'azienda**.
5. **Conoscenze:** gestisci domande e risposte e testo libero. Facoltativamente vengono inviati anche la **Scheda progetto** (descrizione breve, descrizione, obiettivi, sito web: niente note, server o repo) e i **blocchi FAQ** di Funnel e siti web di questo sub-account.
6. **Utilizzo e limite:** limite mensile in dollari USA (predefinito 20 $) e, facoltativamente, un limite di token.

La chiave viene salvata cifrata (AES-256-GCM con il segreto del server) e non viene mai rimandata al browser; si vedono solo gli ultimi quattro caratteri. In alternativa l'agenzia può impostare nell'ambiente un'unica chiave per tutti i sub-account: `PGHL_ANTHROPIC_API_KEY` (vale quando un sub-account non ne ha una propria; il limite mensile si applica comunque per ogni sub-account).

<a id="ai-provider-anthropic-or-openai"></a>
## Provider IA: Anthropic o OpenAI

L'assistente funziona con **Claude** (Anthropic, predefinito) o con **OpenAI** (GPT, tramite la Responses API): la scelta è per sub-account, con un valore predefinito dell'agenzia.

- **Impostazioni → Assistente IA → Configurazione → Provider IA:** “Come l'agenzia” (riprende il valore predefinito dell'agenzia), “Anthropic (Claude)” o “OpenAI (GPT)”. Per OpenAI inserisci una chiave API di OpenAI (da [platform.openai.com → API keys](https://platform.openai.com/api-keys), inizia con `sk-`), scegli un modello e clicca su **Testa OpenAI** (verifica la chiave tramite la Models API, non consuma token). Finché è selezionato OpenAI, i campi per la chiave e il modello di Anthropic passano in secondo piano.
- **Modelli IA:** GPT-5 mini (predefinito, veloce ed economico), GPT-5.1 (il più potente), GPT-5 nano (il più economico), GPT-4.1 mini (senza ragionamento, molto veloce: ideale per chat e telefono), oppure qualsiasi altro ID modello come testo libero (anche modelli ottimizzati come `ft:gpt-4.1-mini:org::id`). I modelli di ragionamento lavorano con il **livello di ragionamento** della rispettiva funzione (predefinito `xhigh`, abbassato a quello che il modello accetta; *Impostazioni → Provider IA → Livello di ragionamento*, vedi [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)): per risparmiare costi e tempo, impostalo più basso per i testi brevi e per l'agente telefonico.
- **Valore predefinito dell'agenzia (Agenzia → Strumenti IA → Provider IA):** provider, modello e, facoltativamente, una chiave OpenAI dell'agenzia, usati da ogni sub-account che non ha una scelta o una chiave propria. Ordine delle chiavi per OpenAI: chiave del sub-account → chiave dell'agenzia → `PGHL_OPENAI_API_KEY` nell'ambiente del server.
- **Tutto usa il provider selezionato:** suggerimenti di risposta, riepiloghi, il chat bot, le bozze email, l'azione del workflow “Genera testo IA”, l'agente telefonico, il riciclo dei video e la dettatura nell'app (`app.services.aiRun` non conosce un provider specifico). Con OpenAI le risposte JSON (riepiloghi, chat bot, agente telefonico, riciclo, dettatura) usano gli **Structured Outputs** (`text.format: json_schema`, in modalità strict quando lo schema lo consente), quindi la lettura funziona allo stesso modo con entrambi.
- **Limite e registro restano per sub-account:** il limite mensile, il limite del piano SaaS e il registro in **Utilizzo e limite** contano anche le chiamate a OpenAI, calcolate con i prezzi di listino di OpenAI (l'input in cache costa meno; i modelli sconosciuti sono stimati con prudenza come un modello costoso). Le richieste partono con `store: false`.
- Le chiavi sono salvate cifrate come la chiave Anthropic (AES-256-GCM) e non vengono mai rimandate al browser (si vedono solo gli ultimi quattro caratteri).

<a id="in-the-inbox-conversations"></a>
## Nella posta in arrivo (Conversazioni)

- **Suggerisci risposta** (accanto alle schede dei canali, anche nella pagina del contatto): scrive nel campo di testo una bozza per il canale selezionato (email con saluto iniziale e finale, SMS breve, chat informale). Facoltativamente puoi dare un'indicazione all'IA, ad es. “Proponi un appuntamento martedì”. Non viene inviato nulla finché non clicchi su **Invia**.
- **Barra laterale Assistente IA:** **Riassumi** (2–4 frasi più il passo successivo, resta salvato), stato del chat bot in questa conversazione (attivo / passata al team con il motivo / in pausa) con **Metti in pausa il bot** o **Riaffida al bot**, link all'opportunità o all'attività create dal bot.
- I messaggi del bot e le bozze dell'IA sono evidenziati in viola (“Assistente IA” / “Bozza IA”).

Cosa viene inviato: dati del contatto (nome, email, telefono, azienda, città, tag, campi personalizzati), opportunità aperte, gli ultimi 20 messaggi della conversazione, le conoscenze e l'ora attuale con lo stato degli orari di apertura.

<a id="live-chat-bot"></a>
## Bot della live chat

**Impostazioni → Assistente IA → Bot della live chat** (la live chat stessa deve essere attiva in Impostazioni → Live chat):

| Modalità | Comportamento |
| --- | --- |
| Disattivato | Il bot non risponde mai; solo suggerimenti per il team |
| Fuori dagli orari di apertura | Risponde solo fuori dagli orari di apertura inseriti (fuso orario del sub-account); la stessa ora in “da” e “a” = 24 ore su 24 |
| Sempre | Risponde a ogni messaggio in chat |

In chat le risposte del bot iniziano con 🤖; se qualcuno lo chiede, il bot dice onestamente di essere un'IA. Usa solo le conoscenze salvate e non si inventa prezzi o promesse.

**Cosa sa il bot del visitatore:** solo questa chat (dall'inizio della sessione del visitatore) e il nome. Non riceve le email, gli SMS e gli altri messaggi del contatto, il numero di telefono salvato, l'indirizzo o le opportunità: chi digita in chat un indirizzo email conosciuto non ha ancora dimostrato di essere quella persona ([verifica di sicurezza, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). I suggerimenti per il team nella posta in arrivo continuano a vedere tutta la cronologia.

**Passaggio al team**: il bot scrive il testo di passaggio, dopo resta in silenzio in questa conversazione, invia un'email all'email aziendale (Impostazioni → Azienda) e attiva il trigger del workflow **“L'assistente IA passa al team”** quando

- il visitatore chiede di parlare con una persona (“vorrei parlare con un collaboratore”, “richiamatemi”, “voglio parlare con una persona” …),
- compare una parola chiave (predefinite: Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz, cioè lamentela, reclamo, avvocato, disdetta, protezione dei dati; modificabili liberamente),
- l'IA stessa vuole passare la conversazione o non è sicura (sicurezza minima, predefinita 60%),
- viene raggiunto il numero massimo di risposte del bot per conversazione (predefinito 8),
- l'IA non è raggiungibile, restituisce una risposta inutilizzabile o il limite mensile è raggiunto.

Se qualcuno del team scrive di persona nella conversazione, il bot resta in disparte per due ore. Al massimo 120 risposte del bot all'ora per sub-account.

**Lead:** se mancano il nome o l'email, il bot li chiede (se l'opzione è attiva) e completa il contatto: solo i campi vuoti, e mai un indirizzo email che appartiene già a un altro contatto. Quando c'è interesse all'acquisto, se vuoi crea una sola volta per conversazione un'**opportunità** (pipeline e fase scelte) e un'attività “Chat-Lead nachfassen” (ricontattare il lead della chat) e avvisa il team.

<a id="booking-appointments"></a>
### Prenotare appuntamenti

**Assistente IA → Bot della live chat → Prenota appuntamenti:** se è attivo “Il chat bot del sito può prenotare appuntamenti”, il bot riceve gli orari liberi delle prossime due settimane dei calendari abilitati (stesse regole della pagina di prenotazione e dell'agente telefonico IA), può controllare un giorno specifico e prenota non appena il visitatore conferma un orario e ha indicato nome e cognome più l'email (o il telefono). La risposta contiene la conferma con i link per **spostare** e **annullare**; l'email di conferma e i promemoria del calendario arrivano come per qualsiasi prenotazione. Il bot non prenota mai calendari a pagamento o con domande obbligatorie, e al massimo due appuntamenti per contatto al giorno (regolabile fino a 10). La scelta dei calendari prenotabili dall'IA vale anche per gli agenti IA con livello di sicurezza “Prenota appuntamenti” e per MCP: i dettagli sono in [booking.md](booking.md#ai-books-appointments).

Dal punto di vista tecnico, l'oggetto JSON della risposta contiene in questo caso un campo `booking` (`action`: `none`, `check_slots` o `book`, più `calendar_id`, `date`, `time`); dopo un controllo, il server interroga di nuovo il modello con il risultato (al massimo tre chiamate per messaggio) e aggiunge lui stesso alla risposta l'orario prenotato.

Dal punto di vista tecnico, il modello risponde a ogni messaggio della chat con un oggetto JSON fisso (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). L'API impone lo schema (Structured Outputs) e anche il server lo controlla in modo rigoroso: campi sconosciuti o mancanti, tipi errati, email o numero di telefono non validi → nessuna risposta, ma un passaggio al team.

<a id="e-mail-drafts"></a>
## Bozze email

Con **“Crea una bozza di risposta per le email in entrata”**, ogni email che arriva tramite un webhook riceve una bozza nella conversazione (al massimo 30 all'ora). Le email **non vengono mai inviate automaticamente**: controlla la bozza, poi **Invia** o **Scarta**. Le email recuperate con la sincronizzazione IMAP o con l'importazione non generano bozze.

<a id="workflow-action-generate-ai-text"></a>
## Azione del workflow “Genera testo IA”

Le istruzioni per l'IA, con segnaposto (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …); i dati del contatto e gli ultimi 10 messaggi vengono inviati automaticamente. Il risultato finisce, a tua scelta,

- in un campo (campi personalizzati oppure azienda/città/paese/sito web/fonte): poi puoi usarlo, ad es., nelle email con `{{contact.custom.<field>}}`,
- in una bozza email nella conversazione (non inviata),
- in una nota.

Gli errori (ad es. limite raggiunto) compaiono nel registro dell'esecuzione del workflow.

<a id="ai-phone-agent"></a>
## Agente telefonico IA

Questo assistente risponde anche al telefono: **Impostazioni → Telefonia → Agente telefonico IA** (serve Twilio). Usa le conoscenze, il modello e il limite mensile impostati qui, prenota appuntamenti, prende messaggi e inoltra le chiamate; ogni turno di conversazione e il riepilogo compaiono in **Utilizzo e limite** come “Agente telefonico IA”. Se il limite è raggiunto o l'assistente è disattivato, l'agente non risponde e subentra la telefonia normale (inoltro/segreteria). Configurazione e funzionamento: [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Ottimizzatore di prompt

*Agenti IA → Test dei prompt* (serve l'area *Impostazioni*): casi di test per le istruzioni di un **agente IA**, dell'**agente telefonico IA** (personalità + istruzioni) o di un **prompt personalizzato**. Per ogni caso: un tipico messaggio del cliente e che cosa deve fare una buona risposta (“dice che la prima consulenza è gratuita”, “non inventa gli orari di apertura”).

- **Testa ora:** il modello risponde a ogni caso con le istruzioni attuali e una seconda chiamata, severa, valuta la risposta (superato sì/no, 0–10 punti, motivazione). Il risultato resta salvato, così puoi ripetere lo stesso test dopo ogni modifica. Ogni caso costa due chiamate all'IA (scopo `prompt_lab` nel registro, stesso limite mensile); al massimo 10 casi per test.
- **Proponi un miglioramento:** partendo dai casi non superati, l'IA propone istruzioni rivedute con l'elenco delle modifiche (i fatti inventati vengono sostituiti da segnaposto come `[PREIS]`). Non cambia nulla finché non controlli la proposta e clicchi su **Applica**: la modifica passa dalla route dell'agente o dell'agente telefonico (registro, annullamento).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (con `{prompt}` facoltativo = testa una bozza senza salvare), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. Modulo `server/modules/prompt-lab.ts`.
- Solo gli agenti IA che puoi vedere anche in *Agenti IA*: nessun altro vede l'agente privato di un collega (né i relativi test), nemmeno un admin; una chiave API del sub-account vede solo gli agenti condivisi.

## MCP

Strumento `ghl_ai_suggest_reply` (`conversation_id` o `contact_id`, facoltativamente `channel`, `instruction`, con una chiave dell'agenzia `location_id`): restituisce `{text, subject, channel}`, non invia nulla e conta per il limite mensile.

<a id="costs-log-and-security"></a>
## Costi, registro e sicurezza

- **Ogni chiamata viene registrata** (scopo, modello, token di input/output/cache, costo, durata, errore): **Utilizzo e limite** mostra il totale mensile, la ripartizione per scopo e le ultime chiamate. I costi sono stimati in base ai prezzi di listino di Anthropic; fa fede la fatturazione di Anthropic.
- **Limite mensile:** una volta raggiunto, l'assistente rifiuta altre chiamate (messaggio nella posta in arrivo e nel registro del workflow; il chat bot passa al team).
- **Prompt caching:** le regole fisse e le conoscenze si trovano all'inizio del prompt di sistema e vengono messe in cache; le richieste ripetute ne pagano solo una frazione (visibile come “di cui dalla cache”).
- **Segreti:** prima dell'invio, chiavi API, token, password (“Passwort: …”), numeri di carta e IBAN vengono rimossi da tutti i testi; i campi personalizzati con nomi come `passwort`, `token`, `iban`, `zugang` non vengono proprio inviati.
- **Gli errori** di Anthropic (chiave non valida, rate limit, sovraccarico, richiesta rifiutata) compaiono come messaggio in tedesco; in caso di sovraccarico viene fatto un nuovo tentativo.
- Per Sonnet 5.5 e Opus 5.5 è attivo il fallback lato server di Anthropic in caso di rifiuti per motivi di sicurezza (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`); se l'account non conosce la beta, la richiesta viene ripetuta senza.

## API

| Metodo | Percorso | Area | Scopo |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | tutte | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Impostazioni | Legge/salva le impostazioni (`api_key` per impostarla, `api_key: null` per rimuoverla) |
| POST | `/api/ai/test` | Impostazioni | Verifica la chiave (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Impostazioni | Provider IA `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (la chiave non viene mai restituita) |
| POST | `/api/ai/provider/test` | Impostazioni | Verifica la chiave OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Admin | Provider, modello e chiave OpenAI predefiniti dell'agenzia |
| GET | `/api/ai/usage?limit=` | Impostazioni | Totale mensile, per scopo, ultime chiamate |
| GET/PUT | `/api/ai-booking/settings` | Impostazioni | Prenotazione appuntamenti: `{chat_bot, calendars, per_contact_day}` più i calendari con `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Conversazioni | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Conversazioni | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Conversazioni | Stato del bot e riepilogo; PATCH `{bot_status: active \| paused}` |
