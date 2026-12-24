[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · **Italiano** · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Integrazioni: Zapier, Make, n8n, REST hook, webhook in entrata, migrazione da HubSpot, Lexware Office/sevDesk

Tutto ciò che chi usa HubSpot conosce da “App e integrazioni”, in self-hosting e senza un marketplace. Panoramica con stato in tempo reale:

- **Agenzia → Integrazioni → Catalogo**: tutte le integrazioni incorporate (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, profilo Google, Todoist, Postiz, OpenShorts (Video Studio), Norman, Supabase, Anthropic, account pubblicitari, SMTP/IMAP, MCP) più Zapier, Make, n8n, REST hook, webhook in entrata e le migrazioni da HubSpot/GHL, con ricerca, categorie, stato (configurato / incompleto / aperto / subito utilizzabile) e istruzioni. Le integrazioni per singolo sub-account mostrano “x di y sub-account configurati”. Le precedenti card delle impostazioni si trovano in **Configurazione**. I moduli aggiungono voci proprie, con tanto di controllo dello stato, tramite `app.services.catalogExtra` (ad es. il Video Studio).
- **Sub-account → App**: lo stesso catalogo per il sub-account corrente. Gli accessi dei clienti vedono le impostazioni dell'agenzia solo come “Configurato dall'agenzia”. Sotto le integrazioni incorporate compaiono le app corrispondenti di **Composio** (oltre 250 app con accesso gestito); in più ci sono le schede *App Composio*, *Eventi app*, *IA e MCP* e *Connessioni dirette* (Slack/Discord, Notion, Google Sheets): vedi [docs/connectors.md](connectors.md).

Lo stato arriva dagli endpoint di stato esistenti (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …): non viene chiamata nessuna API esterna. API: `GET /api/integrations/catalog` (sub-account), `GET /api/agency/integrations/catalog` (solo admin).

<a id="rest-hooks"></a>
## REST hook

Trigger immediati per gli strumenti di automazione che seguono il modello REST hook (come d'abitudine con Zapier): lo strumento registra un URL di destinazione per un trigger e HyperLevel vi invia ogni evento corrispondente con una `POST`.

| Endpoint | Scopo |
| --- | --- |
| `GET /api/hooks/me` | Testa la connessione (nome/ID del sub-account) |
| `GET /api/hooks/triggers` | Trigger con filtri |
| `GET /api/hooks/triggers/:key/sample` | Dati di esempio: gli ultimi tre eventi reali degli ultimi 30 giorni, altrimenti un modello (la cancellazione GDPR di un contatto rimuove i suoi esempi e le sue consegne) |
| `POST /api/hooks` | Sottoscrivi: `{target_url, event, filters?, source?, label?}` (vanno bene anche `hookUrl`/`url`/`targetUrl`) → sottoscrizione con `id` e `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Elenca, metti in pausa/riprendi (`{status: active\|paused}`), cambia i filtri, annulla la sottoscrizione |
| `POST /api/hooks/:id/test` | Consegna subito un esempio |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Registro delle consegne (30 giorni), dettagli con payload/risposta, nuovo invio |

**Trigger** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (filtro `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (recensioni proprie, di Google e di [altre piattaforme](reputation.md): campo `source`), `any` (tutti gli eventi, facoltativamente `events: [...]`).

**Payload**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}`: `id` è lo stesso per ogni evento (per la deduplicazione), `contact` è il contatto completo, `data` sono i dati grezzi (ad es. `data.opportunity`, `data.appointment`, `data.invoice`).

**Consegna**: header `x-pghl-signature = sha256(secret + body)` (come per i webhook in uscita), più `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = consegnato. Gli errori di rete, i timeout (10 s), 408, 429 e 5xx vengono ritentati: dopo 1 min, 5 min, 30 min, 2 h e 6 h (max 6 tentativi). Gli altri 4xx sono definitivi. **410 Gone** tre volte di fila → la sottoscrizione viene disattivata (riattivala nell'elenco). Le destinazioni nelle reti interne sono bloccate.

**Azioni** (`POST /api/hooks/actions/<action>`, vengono eseguite internamente tramite la normale REST API con gli stessi permessi, controlli e registro): `create_contact`, `update_contact` (tramite `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/fase tramite ID **o nome**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` in euro netti o `price_cents`). Se un contatto non è noto tramite email/telefono, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` e `create_invoice_draft` lo creano. **Ricerche**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (max 10 ciascuna).

Accesso: chiave del sub-account (`pghl_…`, Impostazioni → API e webhook) o chiave dell'agenzia (`pghla_…`) più `x-location-id`. Nell'interfaccia, **Impostazioni → API e webhook** mostra le sottoscrizioni (fonte Zapier/Make/n8n/API, stato, ultima risposta) e il registro delle consegne.

## Zapier

Nel repository c'è un'app privata già pronta: `integrations/zapier/` (Zapier Platform CLI). Decidi tu se caricarla:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Connessione in Zapier: indirizzo (ad es. `https://crm.example.com`), chiave API e, per le chiavi dell'agenzia, l'ID del sub-account. Sono inclusi: tutti i 17 trigger come trigger immediati, le 10 azioni, “Trova contatto (o crea)”, “Trova opportunità” ed elenchi a discesa per pipeline, fasi, tag, moduli, calendari, prodotti. Dettagli: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Un'app personalizzata in formato JSON in `integrations/make/` (base, connessione, webhook dedicato con attach/detach, trigger immediato, azioni, ricerche, RPC). Creala in Make in **Custom Apps** e incolla le sezioni: [integrations/make/README.md](../integrations/make/README.md).

## n8n

Modelli importabili in `integrations/n8n/` (solo nodi webhook, richiesta HTTP e trigger manuale): creare una sottoscrizione, ricevere eventi, modulo → trattativa, trattativa vinta → bozza di fattura, lead dall'esterno, chiamata persa → richiamata. Accesso in n8n: autenticazione tramite header “HyperLevel API” con `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhook in entrata

Trigger del workflow **“Webhook ricevuto (con corrispondenza campi)”** (`webhook.received`): per gli strumenti che sanno solo “inviare un webhook a un URL” (negozi, Typeform, Calendly, i tuoi siti web):

- Ogni workflow con questo trigger riceve un URL segreto `https://<domain>/hooks/in/<token>` (copialo nel trigger; “Nuovo URL” invalida quello vecchio).
- Le ultime cinque richieste vengono salvate come **dati di prova** (per al massimo 30 giorni); “Attendi dati di prova” mostra subito quelle nuove. In **modalità test** la richiesta viene solo salvata, il workflow non parte. Se il workflow non è attivo, l'URL risponde con 409 (i dati di prova vengono comunque salvati). La cancellazione GDPR di un contatto rimuove i dati di prova che contengono il suo indirizzo email o il suo numero di telefono.
- **Corrispondenza campi**: percorso nel JSON (`customer.email`, `items.0.sku`, `order[0].id`) → campo del contatto, campo personalizzato (`custom.<key>`), tag o “Non disturbare”; “Abbina automaticamente” propone i campi in base al nome, “Anteprima” mostra il risultato senza salvare. Senza corrispondenza, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … e `tags` vengono letti direttamente (o da `contact`). In più, tag fissi per ogni workflow.
- Il contatto viene creato o unito tramite email/telefono, poi il workflow parte; nel workflow l'intero JSON è disponibile come `{{webhook.…}}`.
- **Firma facoltativa**: “Richiedi firma” genera un secret (visibile una sola volta, salvato cifrato). Da quel momento ogni richiesta deve includere `X-Signature-256: sha256=<HMAC-SHA256 of the raw body, hex>` (vanno bene anche `X-Hub-Signature-256`, `X-Pghl-Hmac` e Base64), altrimenti 401.
- **Limite** per URL: per impostazione predefinita 60 richieste al minuto (1–600), oltre 429.
- **Nuovi tentativi**: se il mittente include un ID di consegna (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), la stessa consegna avvia il workflow una sola volta (per 7 giorni); il nuovo tentativo riceve `{ok: true, duplicate: true}`. Senza ID, ogni richiesta conta.

API (accesso o chiave): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` la disattiva), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Il trigger classico “Webhook in entrata” (`/hooks/workflow/:id?key=`) riconosce i nuovi tentativi dagli stessi ID di consegna e rifiuta con 400 le richieste senza email, telefono o nome (altrimenti venivano creati contatti vuoti).

<a id="hubspot-import"></a>
## Importazione da HubSpot

**Impostazioni → Importazione → Migra da HubSpot** porta un account HubSpot nel sub-account corrente.

1. In HubSpot: Settings → Integrations → **Private Apps** → “Create a private app”. Scope (lettura): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Inserisci il token (`pat-…`): viene verificato (`/account-info/v3/details`), salvato **cifrato** e non viene più mostrato; “Disconnetti” lo elimina.
3. Scegli le parti ed esegui una **simulazione**: per ogni area, numero in HubSpot, già importati, nuovi.
4. **Avvia importazione**: viene eseguita in background con l'avanzamento per ogni passaggio e un registro; “Metti in pausa” e “Riprendi” (anche dopo errori o un riavvio del server: riparte dalla posizione salvata).

| HubSpot | HyperLevel |
| --- | --- |
| Proprietario | Utente con la stessa email (per “assegnato a” su contatti, trattative, attività); senza corrispondenza: una nota nel registro |
| Proprietà dei contatti | campi personalizzati (tutti quelli che hai creato tu, più qualifica, fase del ciclo di vita, stato del lead, settore, regione, cellulare); i valori di selezione come testo semplice |
| Contatti | contatti (nome, email, telefono/cellulare, azienda, indirizzo, sito web, compleanno, data di creazione, fonte “HubSpot”); i contatti esistenti con la stessa email vengono uniti |
| Aziende | modulo aziende, se installato (`app.services.companies`), altrimenti il nome dell'azienda nel campo del contatto “Azienda” |
| Pipeline delle trattative + fasi | pipeline con le stesse fasi (le fasi che aggiungi in seguito vengono mantenute) |
| Trattative | opportunità (valore, fase, vinta/persa in base alla fase, responsabile); le trattative senza contatto vengono contate e saltate |
| Note | note sul contatto (HTML → testo, data originale) |
| Attività | attività (completate/aperte, scadenza, responsabile) |
| Chiamate, email, riunioni | attività nella cronologia del contatto (`hubspot.call` ecc., data originale) |
| Ticket | modulo helpdesk, se installato (`app.services.ticketsImport`), altrimenti saltati con una nota |
| Liste di contatti | tag con il nome della lista |

Si può eseguire più volte: ogni ID di HubSpot viene memorizzato (`hubspot_ids`), una seconda esecuzione aggiorna invece di duplicare. I contatti importati non attivano workflow/webhook. Limiti di HubSpot: una breve pausa tra le chiamate; con 429 si attende `Retry-After` (altrimenti 1 s, 2 s, 4 s … fino a 30 s, max 6 tentativi), lo stesso per 5xx; dopodiché l'esecuzione si interrompe e può essere ripresa. Se manca lo scope per una parte (403), quella parte viene saltata con una nota.

API (solo dopo aver effettuato l'accesso all'interfaccia): `GET /api/import/hubspot` (connessione senza token, parti, ultima simulazione e ultima importazione), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (parti: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Per i moduli aziende/helpdesk** (un hook perché l'importazione li utilizzi): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (in alternativa `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) e `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office e sevDesk: sincronizzazione live

HyperLevel emette la fattura (numero senza buchi, documento finalizzato, PDF e XRechnung) e il tuo software di contabilità ne riceve automaticamente una copia. Prima c'erano solo l'importazione una tantum della [Migrazione](umzug.md) e il collegamento manuale (`ghl_link_invoice`).

**Dove:** sub-account → **App → Contabilità** (anche nel catalogo delle integrazioni come *Lexware Office (sincronizzazione live)* / *sevDesk (sincronizzazione live)*). Un programma per sub-account.

**Connetti:**

| Programma | Cosa inserisci | Dove lo trovi |
| --- | --- | --- |
| Lexware Office (in precedenza lexoffice) | Chiave API della Public API | Lexware Office → *Settings → Extensions → Public API* (in tedesco: Einstellungen → Erweiterungen → Public API) → crea una chiave (serve un piano con accesso alle API) |
| sevDesk | Token API | sevDesk → *Settings → Users* (in tedesco: Einstellungen → Benutzer) → il tuo utente → *API token* |

La chiave viene salvata sigillata (AES-256-GCM con la chiave del server) e non viene mai restituita al browser: la pagina mostra solo `…abcd`. **Testa connessione** chiama `GET /v1/profile` (Lexware) o `GET /SevUser` (sevDesk; se non ne imposti uno, il primo utente diventa il referente nelle fatture sevDesk).

**Cosa succede:**

1. Una fattura o una nota di credito viene **finalizzata** (a mano, al pagamento, tramite una fattura di storno, tramite Stripe, da un preventivo): l'evento `invoice.finalised` la mette in coda. Una sola elaborazione per documento e programma: un evento ripetuto, un trasferimento manuale o una modifica successiva non ne creano mai una seconda.
2. Il **cliente** viene trovato o creato nel programma: prima tramite il collegamento salvato, poi tramite il numero cliente di un campo contatto personalizzato (chiave predefinita `customer_number`, che la migrazione compila), poi tramite l'indirizzo email, altrimenti come nuovo cliente (azienda con referente, oppure persona; indirizzo di fatturazione, email, telefono, partita IVA). In Lexware si può usare invece il *cliente collettivo*.
3. Il **documento**:
   - **Lexware Office:** un giustificativo in uscita (`POST /v1/vouchers`, tipo `salesinvoice` / `salescreditnote`) con il numero di HyperLevel come numero del giustificativo, data della fattura, della prestazione e di scadenza, una voce per ogni aliquota (netto, imposta, aliquota, categoria di registrazione, per impostazione predefinita *Entrate* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), dopodiché viene allegato il PDF di HyperLevel (`POST /v1/vouchers/{id}/files`). Lexware registra il giustificativo ma non emette una seconda fattura. Una fattura a saldo viene registrata senza le fatture di acconto detratte, che erano già state registrate singolarmente.
   - **sevDesk:** una fattura (`POST /Invoice/Factory/saveInvoice`) con il numero di HyperLevel, tutte le voci (prezzi netti, aliquota, unità), la regola fiscale ricavata dal trattamento fiscale di HyperLevel (tassazione ordinaria → 1, esportazione → 2, cessione intracomunitaria → 3, esente § 4 → 4, reverse charge → 5, piccola impresa § 19 → 11; viene inviato anche il vecchio `taxType`), tipo di fattura `RE`/`TR`/`ER`, poi *segnata come inviata* (`PUT /Invoice/{id}/sendBy` con `VPDF`: non viene spedito nulla via email). Le note di credito e le fatture di storno diventano note di credito sevDesk (`POST /CreditNote/Factory/saveCreditNote`) con il numero di HyperLevel.
4. L'ID nel programma viene salvato in **`invoice_links`** (provider `lexware` / `sevdesk`): l'elenco delle fatture mostra il badge, `ghl_list_invoices` lo restituisce.
5. Ogni due ore (e con **Sincronizza pagamenti**), HyperLevel chiede al programma le **fatture collegate ancora aperte** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Quanto lì risulta incassato oltre a ciò che HyperLevel conosce viene registrato tramite il normale percorso di pagamento (`recordPayment`, fonte `lexware` / `sevdesk`, data presa dal programma): la fattura diventa *Pagata* o *pagata in parte*, `invoice.paid` avvia i workflow, la contabilità e, se attivata, la conversione offline di Google Ads.

**Mai due volte:** oltre all'unica elaborazione per documento, l'ID nel programma viene salvato non appena esiste (e l'elaborazione ricorda fin dove è arrivata: creato, PDF allegato, segnato come inviato); un nuovo tentativo riprende da lì invece di ricominciare. Prima di creare qualsiasi cosa, HyperLevel cerca nel programma un documento con lo stesso numero (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) e lo collega: così è coperta anche un'esecuzione interrotta tra la creazione e il salvataggio. Una fattura già collegata a un altro provider (ad es. Norman) viene saltata.

**Limiti ed errori:** Lexware consente due richieste al secondo per chiave; HyperLevel distanzia di conseguenza ogni chiamata di una chiave (sevDesk: quattro al secondo). Con `429` si attende `Retry-After`; gli errori `5xx` e le connessioni cadute vengono ritentati tre volte, con un'attesa, all'interno della stessa esecuzione; dopodiché segue un nuovo tentativo dopo 1 min, 5 min, 15 min, 1 h, 3 h, 6 h e 12 h, poi l'elaborazione si ferma. Con una chiave rifiutata (`401/403`) o un documento rifiutato dal programma (`400/406/422`) l'elaborazione si ferma subito. Tutto finisce nel **registro** della pagina; le elaborazioni ferme hanno il pulsante **Riprova** e la voce nel catalogo resta gialla finché c'è un'elaborazione non riuscita.

**Fatture precedenti:** **Trasferisci fatture precedenti** mette in coda le fatture finalizzate a partire da una data che non sono ancora collegate da nessuna parte (200 per clic).

**Opzioni (corrispondenza):** abbinamento dei clienti (associa o crea / cliente collettivo di Lexware), campo personalizzato con il numero cliente, note di credito attive/disattivate, sincronizzazione dei pagamenti attiva/disattivata, Lexware: allega il PDF, categoria di registrazione; sevDesk: segna come inviata, referente (ID SevUser), ID dell'unità. Disattivando *Trasferisci automaticamente* la sincronizzazione va in pausa senza dimenticare la chiave.

**Non (ancora) incluso:** i pagamenti registrati in HyperLevel non vengono inviati al programma (registrali lì o lascia che lo faccia l'importazione bancaria); uno sconto per pagamento anticipato detratto nel programma lascia il residuo aperto in HyperLevel; le modifiche o le eliminazioni fatte nel programma non vengono riportate in HyperLevel; un solo programma per sub-account. L'integrazione segue la documentazione delle API pubbliche di entrambi i programmi ed è testata con dei mock: verifica prima una fattura, una nota di credito e un pagamento con un account reale (in particolare la ricerca email di sevDesk `GET /CommunicationWay`, i campi delle note di credito e le categorie di registrazione di Lexware per le vendite in reverse charge / esenti).

API (sub-account, area *Impostazioni*): `GET /api/books-sync` (provider, opzioni, stato, contatori, senza chiave), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Codice: `server/modules/books-sync.ts` (coda, hook, route), `server/services/books-sync-model.ts` (payload, ritmo delle chiamate, attese), `server/services/books-sync-http.ts` (client; hook di test `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI e riferimento API

- `GET /api/openapi.json`: OpenAPI 3.1 della REST API pubblica e dei REST hook (inclusa una sezione `webhooks` per le consegne), ad es. per Postman, Insomnia, n8n o generatori di codice.
- `GET /api/docs.html`: il riferimento come pagina web, generata da noi (senza CDN, senza script). `/api/docs` è già l'API dei documenti dei progetti, da cui `.html`.

Entrambi sono generati da un catalogo di route scritto a mano (`server/services/openapi.ts`); un test verifica che ogni percorso documentato esista nel router.
