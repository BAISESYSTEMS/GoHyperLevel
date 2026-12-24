[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · [Français](helpdesk.fr.md) · [Português](helpdesk.pt.md) · **Italiano** · [Türkçe](helpdesk.tr.md) · [Bahasa Indonesia](helpdesk.id.md) · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Assistenza: ticket, SLA, knowledge base, sondaggi e health score

L'helpdesk di HyperLevel, paragonabile a HubSpot Service Hub. Il menu **Assistenza** contiene *Ticket*, *Knowledge base* e *Sondaggi*; le impostazioni si trovano in **Impostazioni → Assistenza**. Permessi: area **Assistenza** (gli accessi dei clienti richiedono la casella “Assistenza”); le impostazioni dell'assistenza fanno parte dell'area *Impostazioni*, gli health score di *Contatti*. In modalità SaaS il piano deve includere l'area “Assistenza” (i piani esistenti non la ricevono automaticamente: selezionala in Agenzia → SaaS → Piano).

Non servono credenziali: le risposte partono con il metodo di invio configurato (Impostazioni → Email e SMS, i canali per WhatsApp); la funzione email → ticket usa un inoltro verso un URL webhook.

<a id="tickets"></a>
## Ticket

Un ticket ha oggetto, descrizione, **stato** (una fase di una pipeline di ticket), **priorità** (bassa, normale, alta, urgente), categoria, tag, **responsabile** (login) e **team/coda**, contatto (e un campo vuoto `company_id` per un futuro oggetto azienda), **fonte** (email, chat, WhatsApp, SMS, modulo, portale, telefono, manuale, API, workflow), scadenza, note interne e una **cronologia** con messaggi del cliente, risposte, note, cambi di stato, priorità e assegnazione, avvisi SLA e valutazioni.

**Pipeline:** quella predefinita è *Nuovo → In lavorazione → In attesa del cliente → Risolto → Chiuso*. In *Impostazioni → Assistenza → Pipeline* puoi creare quante pipeline vuoi, ciascuna con le proprie fasi; ogni fase ha un significato (*Nuovo*, *Aperto*, *In attesa*, *Risolto*, *Chiuso*) e, facoltativamente, “Metti in pausa SLA”.

**Viste:** lista o kanban (trascinamento tra le fasi), filtri per stato, priorità, responsabile (“Assegnati a me”, “Non assegnato”), team, categoria, fonte, SLA (“in scadenza”, “superato”) e ricerca (oggetto, testo, contatto, `#number`). I filtri si possono salvare come **vista**, solo per te o per il team. **Azioni di massa:** stato, priorità, assegnazione, team, tag, unione, eliminazione.

**Unione:** i duplicati (ad es. qualcuno ha scritto due volte) confluiscono in un solo ticket: cronologia, tag e contatto passano a questo, gli altri vengono chiusi e rimandano al ticket di destinazione.

<a id="where-tickets-come-from"></a>
### Da dove arrivano i ticket

| Canale | Come funziona |
| --- | --- |
| Conversazioni | Pulsante **Crea ticket** nella conversazione: collega la conversazione e riprende l'ultimo messaggio del cliente. Se esiste già un ticket, il pulsante ti porta lì. |
| Casella di supporto | *Impostazioni → Assistenza → Email → ticket*: inserisci l'URL mostrato (`/hooks/<sub-account>/support-email?key=…`) come destinazione di un inoltro email (Cloudflare Email Workers, ImprovMX, Mailgun Routes…; JSON o modulo con `from`, `to`, `subject`, `text`/`html`). Ogni email diventa un ticket o finisce nel ticket aperto del mittente; se il servizio invia di nuovo la stessa email (stesso `Message-Id`), viene accettata una sola volta. |
| Normali email in arrivo | stessa pagina: “Ticket se una regola corrisponde” (all'indirizzo di supporto, oggetto contiene, dominio del mittente) o “Ogni email in arrivo diventa un ticket”. Facoltativamente anche le email dalla sincronizzazione della casella (IMAP), dal momento in cui la attivi: nessuna email vecchia. |
| Moduli | Modulo → Impostazioni → **Crea un ticket per ogni invio** (priorità, categoria, team). Un campo “Subject”/“Anliegen” diventa l'oggetto, tutte le risposte la descrizione. |
| Portale clienti | “Le mie richieste” nell'area membri (vedi sotto). |
| Chiamate | Pulsante Ticket nell'elenco delle chiamate: con la trascrizione della segreteria e la chiamata collegata. |
| API / MCP / workflow | `POST /api/tickets`, `ghl_create_ticket`, azione del workflow **Crea ticket**. |

**Le risposte nel ticket** partono con il normale invio (email, SMS, live chat, WhatsApp) verso il contatto, compaiono anche in Conversazioni e, via email, riportano `[Ticket #123]` nell'oggetto. Se il cliente risponde (con questo numero, oppure su qualsiasi canale finché c'è un ticket aperto), il messaggio finisce nel ticket; *In attesa del cliente* e *Risolto* tornano allora a *In lavorazione*. Facoltativamente HyperLevel invia una **conferma di ricezione** (Impostazioni → Assistenza → Risposte).

**Risposte predefinite** con segnaposto: `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (valore di riserva: `{{contact.first_name|du}}`). Mentre scrivi, HyperLevel suggerisce gli **articoli di assistenza** pertinenti (un clic inserisce titolo e link).

<a id="assignment"></a>
### Assegnazione

*Impostazioni → Assistenza → Team e assegnazione*: **Manuale**, **Round robin nel team predefinito** o **per categoria** (regola categoria → team o persona, altrimenti round robin). I team hanno membri e distribuiscono i ticket a turno; in un ticket, “↻ Prossima persona del team” sceglie a mano. **Carico di lavoro** (scheda in Ticket): ticket aperti, in attesa, urgenti e scaduti per persona, quelli risolti negli ultimi 7 giorni, quelli non assegnati.

<a id="slas"></a>
## SLA

Un obiettivo per ogni priorità per la **prima risposta** e la **risoluzione** (ore, 8 h = un giorno lavorativo). “Orario di apertura” conta solo gli orari di apertura del sub-account (nel suo fuso orario, senza festività e giorni di chiusura), “24 ore su 24” conta ogni minuto. Predefinito: urgente 1 h/1 giorno, alta 4 h/3 giorni, normale 1 giorno/5 giorni, bassa 2/10 giorni. In una fase con “Metti in pausa SLA” (*In attesa del cliente*) il tempo di risoluzione si ferma e poi riprende con il tempo residuo. Se cambia la priorità, valgono i nuovi obiettivi; se un ticket risolto viene riaperto, il tempo di risoluzione riparte da capo.

I timer compaiono nella lista, nel kanban e nel ticket (“Risposta tra 3 h”, “in scadenza” in giallo dal 75% del tempo, regolabile, “scaduta” in rosso). Il timer in background scrive avviso e superamento nella cronologia, li segnala con notifica push e attiva i workflow **SLA in scadenza** e **SLA superato**. Escalation integrata (si può disattivare): avvisa il responsabile via email e push, alza la priorità di un livello, passa il ticket a un team. Per fare di più usa un workflow (modello “SLA superato: priorità alta + avvisa il team”): azione **Modifica ticket / escalation** (stato, priorità “un livello in più”, team, responsabile incl. round robin, nota, notifica) e **Avvisa il team**.

**Trigger dei workflow:** ticket creato, stato ticket modificato, ticket assegnato, SLA in scadenza, SLA superato, health score in calo, con filtri (priorità, categoria, pipeline, fase, responsabile, prima risposta/risoluzione, colore). Perché ogni ticket avvii il workflow, seleziona “Il contatto può entrare più volte” nel workflow. Nel workflow i dati del ticket sono disponibili come `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}` ecc.

## Dashboard

*Ticket → Panoramica*: ticket aperti per stato, priorità e responsabile, quelli non assegnati, SLA superato / in scadenza, **rispetto SLA** (prima risposta e risoluzione, rispettati e mancati), tempo medio di prima risposta e di risoluzione, andamento (ticket aperti al giorno, nuovi e risolti), CSAT e NPS, per 7, 30 o 90 giorni.

<a id="knowledge-base--help-center"></a>
## Knowledge base e centro assistenza

Categorie e articoli in Markdown (intestazioni, elenchi, link, immagini, avvisi, codice, link video) con anteprima, bozza/pubblicato, tag come termini di ricerca, titolo e descrizione SEO, `noindex`. Le bozze si possono vedere tramite un link di anteprima segreto.

Il **centro assistenza** si attiva in *Impostazioni → Assistenza → Portale e centro assistenza* (indirizzo, titolo, messaggio di benvenuto, colore, SEO, nota “Non hai trovato nulla?”). Si trova all'indirizzo `https://<your-domain>/help/<address>`, su ogni dominio di sito web connesso del sub-account sotto `/help` (anche nella sua `sitemap.xml`) e, facoltativamente, su un dominio proprio (ad es. `help.company.com`, record CNAME/A che punta al server). I visitatori cercano (titolo, tag, testo), sfogliano per categoria, valutano gli articoli con “È stato utile?” (una volta per visitatore al giorno) e raggiungono il portale clienti tramite “Invia una richiesta”. Ogni pagina ha titolo, descrizione, canonical, tag Open Graph e JSON-LD; `/help/<address>/sitemap.xml` elenca tutti gli articoli. Visualizzazioni e valutazioni compaiono nell'elenco degli articoli.

Gli articoli pubblicati confluiscono automaticamente nelle conoscenze dell'**Assistente IA** (suggerimenti di risposta, chatbot); MCP li cerca con `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portale clienti “Le mie richieste”

Nell'area membri (`/portal/<sub-account>/tickets`, link in alto e una card nella pagina iniziale): i clienti vedono i propri ticket con lo stato (“In attesa di te”), leggono le risposte del team, rispondono e inviano nuove richieste (oggetto, argomento, messaggio). Non vedono mai note interne, assegnazioni o dettagli SLA. Possono accedere i contatti con un ticket (o un corso/community); con “Ogni contatto con email può accedere”, ogni contatto conosciuto. I moduli nel portale sono protetti contro le pagine esterne (origin + token).

<a id="satisfaction-csat--nps"></a>
## Soddisfazione (CSAT) e NPS

**CSAT:** quando un ticket viene risolto o chiuso, il contatto riceve (facoltativamente con un ritardo) un link firmato: via email con cinque pulsanti smiley, altrimenti via SMS. La pagina chiede un voto da 1 a 5 e un commento; conta solo l'invio (gli scanner di posta che aprono i link non votano). Il risultato compare sul ticket, sul contatto, nella dashboard e in *Sondaggi → Soddisfazione* (media, quota di soddisfatti, tasso di risposta, distribuzione, commenti). Evento `csat.received`. Il sondaggio parte una sola volta per ticket: viene annotato sul ticket prima dell'invio; se il ticket viene riaperto e risolto di nuovo, non ne parte un secondo (nemmeno mentre il primo è ancora in fase di invio). *Invia sondaggio* sul ticket lo invia di proposito un'altra volta; un doppio clic viene rifiutato mentre l'invio è in corso. Un sondaggio di soddisfazione è legalmente pubblicità: i contatti con “Non disturbare”, con una revoca del consenso o senza consenso secondo la [regola di invio](consent.md#the-send-gate) non lo ricevono (nemmeno a mano), e l'email contiene il link di disiscrizione.

**NPS:** *Sondaggi → Raccomandazione* → sondaggio con una domanda, canale (email/SMS), pubblico (tag o smart list) e testo con `{{nps_link}}`. “Invia” scrive in background a tutti i contatti corrispondenti (esclusi quelli con “Non disturbare”), “Scrivi ai nuovi contatti” in seguito solo ai nuovi. Ogni destinatario viene riservato prima dell'invio, così due esecuzioni contemporanee non gli scrivono due volte; un messaggio che era in fase di invio durante un riavvio non viene inviato di nuovo, ma dopo 30 minuti viene contato come non riuscito (“Invio interrotto”). Ogni link è personale e firmato; le risposte (0–10 + motivo) si possono cambiare. NPS = % promotori (9–10) − % detrattori (0–6). Evento `nps.received`.

<a id="customer-health-score"></a>
## Health score clienti

Da 0 a 100 per contatto, con un semaforo (verde da 70, giallo da 40, regolabile) basato su segnali ponderati: ticket aperti, ticket scaduti (SLA), ultima valutazione CSAT, ultimo NPS, giorni dall'ultima attività, fatture scadute, stato delle opportunità (vinte/aperte/perse nell'ultimo anno) e interazioni via email (aperture e clic negli ultimi 90 giorni). Ogni segnale dà da 0 a 100 punti; i segnali senza dati non contano. Pesi, soglie e la diminuzione da cui il valore risulta “In calo” si trovano in *Impostazioni → Assistenza → Health score*.

Lo score viene ricalcolato appena succede qualcosa di rilevante (ticket, valutazione, pagamento, opportunità, messaggio, apertura di un'email) e altrimenti ogni 12 ore in background. Compare come **colonna e filtro** in *Contatti* (si può salvare anche nelle smart list) e nella card **Assistenza** della pagina del contatto (con dettaglio, ticket e sondaggi). Se il colore cambia in peggio o il valore scende di almeno 15 punti, parte il trigger **Health score in calo** (`health_score.dropped` con `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Report e importazione

**Report** (menu *Report*): fonti *Ticket* (stato/fase, tipo di stato, priorità, categoria, fonte, responsabile, team, pipeline, tag, data di creazione/prima risposta/risoluzione/chiusura, tempo di prima risposta e di risoluzione in minuti, SLA violato – in totale, per la prima risposta, per la risoluzione –, CSAT; metriche rispetto SLA, tasso di risoluzione, tempo medio di prima risposta, tempo medio di risoluzione), *Soddisfazione (CSAT)* (valutazione, soddisfatto sì/no, commento, responsabile; valutazione media, quota di soddisfatti), *Raccomandazione (NPS)* (valutazione, promotore/passivo/detrattore, sondaggio; NPS) e *Health score clienti* (score, semaforo, variazione), ciascuna con i campi del contatto. Permessi: area *Assistenza* (health score: *Contatti*).

**Importazione da HubSpot** (*Impostazioni → Importazione*, parte “Ticket”): i ticket di HubSpot diventano ticket di HyperLevel: pipeline in base al nome (altrimenti la prima), fase in base al nome o al significato (“New” → Nuovo, “Waiting on contact” → In attesa del cliente, “Waiting on us” → In lavorazione, “Closed” → Chiuso), priorità LOW/MEDIUM/HIGH/URGENT → bassa/normale/alta/urgente, responsabile e contatto come nel resto dell'importazione, data di creazione originale. Una seconda esecuzione aggiorna invece di duplicare (ID HubSpot sul ticket). I ticket importati non ricevono scadenze SLA e non attivano workflow.

<a id="api-mcp--events"></a>
## API, MCP ed eventi

Endpoint: [docs/api.md](api.md#service-helpdesk). Strumenti MCP: `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Eventi (webhook e workflow, tutti con `ticketId` e `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, `contactId` se è collegato un contatto): `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Inoltre `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Per sviluppatori

Moduli: `server/modules/tickets.ts` (tabelle, ticket, pipeline, team, viste, risposte predefinite, impostazioni, email → ticket, moduli, azioni dei workflow, MCP), `helpdesk-sla.ts` (timer SLA, escalation, dashboard, carico di lavoro), `knowledge-base.ts` (articoli, centro assistenza, ricerca, conoscenze IA), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (tramite `app.services.portalKit`). Logica condivisa: `server/services/tickets.ts` (creazione/modifica/risposta/unione, instradamento in entrata), componenti puri in `services/helpdesk.ts`, `services/helpdesk-sla.ts` (calcolo sull'orario di apertura) e `services/health-score.ts`. Altri moduli possono creare ticket tramite `app.services.helpdesk.createTicket/updateTicket`, le importazioni passano da `app.services.ticketsImport` (idempotenti per `external_source` + `external_id`); `helpdesk-reports.ts` registra le fonti dei report; le nuove conoscenze per l'Assistente IA arrivano tramite `app.services.aiKnowledge`.
