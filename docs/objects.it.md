[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · [Português](objects.pt.md) · **Italiano** · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Aziende, oggetti personalizzati, collegamenti e lead scoring

Il CRM relazionale come in HubSpot: oltre a contatti e opportunità ci sono **aziende**, **oggetti personalizzati** (ad es. veicoli, contratti, immobili), **collegamenti** con etichette tra record qualsiasi, una pagina **Proprietà** per tutti i campi e il **lead scoring**. Non c'è niente da configurare e non servono credenziali: tutto gira sul tuo server.

<a id="companies"></a>
## Aziende

Menu **Aziende** (sotto Contatti).

- **Campi:** nome, dominio, settore, dimensione (1-10 … 1000+, un numero viene inserito nella fascia corrispondente), telefono, sito web, indirizzo/CAP/città/paese, responsabile, fase del ciclo di vita (iscritto, lead, MQL, SQL, opportunità, cliente, promotore, altro), descrizione, più le proprietà personalizzate (vedi sotto).
- **Nessun duplicato:** ogni dominio esiste una sola volta. Creare un'azienda con un dominio già presente aggiorna l'azienda esistente (API, importazione, workflow). Le aziende duplicate (stesso nome) si uniscono con **Unisci** nella pagina dell'azienda: con l'unione passano anche contatti, opportunità, note e i dati per i campi rimasti vuoti.
- **Contatti ↔ aziende:** molti a molti, con esattamente una **azienda principale** per contatto. Il campo “Azienda” del contatto mostra sempre il suo nome e resta così compatibile con le funzioni precedenti (segnaposto `{{contact.company}}`, esportazioni, Supabase):
  - Se digiti il nome di un'azienda sul contatto (modulo, API, importazione), l'azienda con quel nome diventa principale; se non esiste, viene creata (si può disattivare).
  - Se svuoti il campo, il collegamento resta, si perde solo la qualifica di “principale”. Se il collegamento principale viene rimosso o l'azienda eliminata, subentra l'azienda successiva (altrimenti il campo resta vuoto).
  - Rinominare un'azienda cambia il campo in tutti i contatti che hanno questa azienda come principale.
  - Le modifiche senza evento (importazione CSV, workflow “Imposta campo”) vengono recepite dal processo in background entro pochi minuti.
- **Automaticamente in base al dominio email:** i contatti con `…@firma.de` vengono collegati all'azienda `firma.de` (quando viene creato il contatto e quando un'azienda riceve il suo dominio), mai per gli indirizzi di posta gratuita (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). Facoltativamente HyperLevel crea da sé un'azienda per i domini aziendali sconosciuti. Le impostazioni sono dietro l'icona dell'ingranaggio nella lista delle aziende (con “Sincronizza ora tutti i contatti” vengono poi controllati tutti i contatti).
- **Opportunità:** le nuove opportunità vengono collegate all'azienda principale del loro contatto; altre aziende si possono collegare nella finestra dell'opportunità.
- **Pagina dell'azienda:** proprietà (per gruppo), metriche (contatti, valore delle opportunità escluse quelle perse, attività aperte), **attività recenti** che derivano dalle modifiche dell'azienda *e* da tutti i contatti collegati, note, attività (compaiono anche sotto *Attività*), tutti i collegamenti con le etichette.
- **Lista:** ricerca, filtri su ogni campo (comprese le proprietà personalizzate, il numero di contatti/opportunità, il valore delle opportunità), scelta e ordinamento delle colonne, **viste salvate** per utente (se vuoi, visibili al team), importazione CSV (le colonne vengono riconosciute; se il dominio, o in alternativa il nome, coincide, l'azienda viene aggiornata; file in UTF-8 o, come da Excel “CSV (comma delimited)”, in Windows-1252) ed esportazione CSV.
- **Liste di contatti e smart list** permettono di filtrare in base alle proprietà delle aziende collegate (Contatti → “Azienda: …”), ad es. tutti i contatti delle aziende del settore “Software”; il filtro diventa parte della smart list e quindi anche delle campagne.

<a id="custom-objects"></a>
## Oggetti personalizzati

Il menu **Oggetti** mostra tutti gli oggetti; gli oggetti personalizzati sono elencati anche direttamente sotto, nella barra laterale.

- **Crea un oggetto:** nome al singolare e al plurale, icona, descrizione e la **proprietà visualizzata** (il nome di un record nelle liste e nei collegamenti, ad es. “Targa”, se vuoi univoca). Le altre proprietà si aggiungono nella stessa finestra o più avanti. Il nome interno inizia sempre con `p_` (ad es. `p_fahrzeuge`) e quindi non entra mai in conflitto con i tipi di altri moduli.
- Le **proprietà** hanno un tipo: testo, testo su più righe, numero, valuta (€), data, data e ora, selezione, selezione multipla, casella di controllo, URL, email, telefono, utente, file (caricamento) e, se vuoi, possono essere **obbligatorie** e **univoche**. I valori vengono controllati e uniformati in base al tipo al salvataggio (ad es. “1.234,50” → 1234.5, “03.10.2026” → 2026-10-03, “24.12.2026 18:00” → le 18 nel fuso orario del sub-account, opzioni senza distinzione tra maiuscole e minuscole; un giorno come il 31 febbraio non esiste).
- **Record:** lista con ricerca, filtri (confronti adatti a ogni tipo), colonne, ordinamento e viste salvate per utente; pagina del record con proprietà, attività (ogni modifica con vecchio → nuovo), note e collegamenti; importazione CSV (intestazioni di colonna = nomi delle proprietà, le proprietà univoche aggiornano invece di creare duplicati, errori con numero di riga) ed esportazione.
- Eliminando un oggetto si rimuovono anche i suoi record, proprietà, viste e collegamenti (l'interfaccia chiede prima conferma).

<a id="associations"></a>
## Collegamenti

Ogni record può essere collegato a qualsiasi altro: contatti, aziende, opportunità, attività, record di oggetti personalizzati, **ticket** dell'helpdesk e i tipi registrati da altri moduli. Il campo **Collegamenti** compare nelle pagine di contatti, aziende e record e nella finestra dell'opportunità: cerca, collega, imposta le etichette, segna come principale, rimuovi.

- Le **etichette** descrivono la relazione, ad es. contatto ↔ azienda “Decisore”, “Destinatario fatture”, contatto ↔ veicolo “Autista”. Le etichette si creano sotto *Proprietà* per il rispettivo oggetto; un'etichetta eliminata scompare da tutti i collegamenti.
- Se un record viene eliminato (contatto, opportunità, attività, azienda, record, anche tramite un sub-account o una pipeline eliminati), i suoi collegamenti spariscono automaticamente.
- Gli eventi `association.created` / `association.removed` vengono inviati ai webhook.

<a id="properties"></a>
## Proprietà

Menu **Oggetti → Proprietà** (o *Impostazioni → Campi e tag → Tutte le proprietà*): un'unica pagina per i campi personalizzati di **contatti** (i campi personalizzati esistenti, utilizzabili senza modifiche, ora con gruppo e descrizione), **aziende**, **opportunità** e di ogni **oggetto personalizzato**.

- Le proprietà si organizzano in **gruppi** (i gruppi le strutturano nelle pagine di aziende e record); per ciascuna imposti nome, tipo, opzioni, descrizione (testo di aiuto sotto il campo), obbligatorio e univoco. Le proprietà standard sono mostrate a titolo di riferimento.
- Le proprietà dei contatti offrono i tipi supportati dalla pagina del contatto (testo, su più righe, numero, data, selezione, casella di controllo, email, telefono, URL); lì non ci sono le opzioni obbligatorio e univoco.
- Le **proprietà dell'opportunità** si modificano nella finestra dell'opportunità della pipeline.
- Quando elimini una proprietà di aziende, opportunità o oggetti, i suoi valori vengono rimossi; i campi dei contatti mantengono i loro valori (come prima). “Univoco” si può attivare solo se non ci sono valori duplicati.

<a id="workflows"></a>
## Workflow

- **Trigger:** “Azienda creata”, “Azienda modificata”, “Proprietà dell'azienda modificata” (proprietà e, se vuoi, un nuovo valore, ad es. fase = `customer`), “Record (oggetto personalizzato) creato/modificato”, “Proprietà di un record modificata” (per oggetto). I workflow girano per contatto: vengono avviati i **contatti collegati al record**, se vuoi solo quelli con una certa etichetta (ad es. solo “Decisore”) o solo quelli per cui è l'azienda principale. Segnaposto: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Azioni:** “Crea azienda/record” (valori con segnaposto, azienda in base al dominio senza duplicati, collegamento immediato al contatto, con un'etichetta e come azienda principale), “Modifica azienda/record” (il record del trigger, tutti i record collegati al contatto o l'azienda principale), “Collega record” (cerca il record tramite una proprietà, ad es. l'azienda con dominio = `{{contact.email}}`, dove gli indirizzi email diventano il dominio, e se vuoi lo crea se nessuno corrisponde; oppure usa il record del trigger).

## Lead scoring

Menu **Lead scoring** (Marketing). Uno o più **modelli** per sub-account; uno è lo **score principale** (colonna, filtro e ordinamento nella lista dei contatti).

- **Proprietà (fit):** punti se il contatto è adatto: campi del contatto (fonte, email, città …), campi personalizzati, tag, origine dall'attribuzione (prima/ultima fonte, mezzo, campagna, numero di visite) e **proprietà delle aziende collegate** (settore, dimensione, fase, proprietà personalizzate dell'azienda). Confronti: è, non è, contiene, è vuoto/non è vuoto, maggiore/minore di.
- **Attività (engagement):** punti per evento: email aperta, link cliccato, modulo inviato, visita a una pagina (attribuzione), appuntamento prenotato, messaggio ricevuto (qualsiasi canale o solo chat, WhatsApp, SMS, risposta via email), chiamata effettuata, opportunità creata; per ogni criterio, se vuoi, un **massimo di punti** e un **periodo** (ad es. solo i clic degli ultimi 90 giorni). Contano anche le attività precedenti (lette dai dati esistenti).
- I **punti negativi** vengono sottratti (posta gratuita, dominio di un concorrente …); lo score non scende mai sotto 0 e c'è un **limite** facoltativo (ad es. 100).
- **Decadimento:** ad es. −10% ogni 30 giorni senza attività (ultima apertura, clic, invio, prenotazione, messaggio …).
- **Soglie** con un nome, ad es. MQL da 50, SQL da 80: compaiono come etichetta sul contatto e nella lista.
- **Ricalcolato** subito in caso di eventi pertinenti (nuovi tag, moduli, clic, appuntamenti, messaggi, modifiche alle aziende …) e ogni notte (decadimento, periodi); puoi usare “Ricalcola” in qualsiasi momento. Dopo aver modificato le regole, il ricalcolo avviene subito.
- **Sul contatto:** score con soglia, ripartizione per criterio e **cronologia** (quando, perché, ▲/▼).
- **Lista dei contatti:** colonna “Score” (ordinabile), filtro “Score: da MQL/SQL”, anche nelle smart list e quindi nelle campagne. API: `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL o superiore), `?sort=score`.
- **Trigger dei workflow:** “Soglia di lead score raggiunta” (modello, soglia: solo quando si sale oltre la soglia) e “Lead score modificato” (salito/sceso, score minimo); segnaposto `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshot, Supabase, report, importazione

- Gli **snapshot** includono le **definizioni**: oggetti personalizzati, tutte le proprietà con i gruppi, gruppi/descrizioni dei campi dei contatti, etichette dei collegamenti e modelli di lead scoring, mai aziende, record o score.
- **Mirror Supabase:** tabelle aggiuntive `ghl_companies` (con `custom` come JSON), `ghl_object_records` (`object_type` = chiave come `p_fahrzeuge`, `object_label`, `display`, `properties` come JSON) e `ghl_associations` (con i nomi delle etichette). L'SQL si trova, come sempre, sotto *Agenzia → Integrazioni → Mirror Supabase* (eseguilo ancora una volta).
- **Report:** fonti dati “Aziende” (settore, dimensione, fase, responsabile, città, data di creazione, valore delle opportunità totale/vinte/aperte, numero di contatti/opportunità, proprietà personalizzate dell'azienda), per ogni oggetto personalizzato una fonte “<plurale> (oggetto)” con le sue proprietà come raggruppamenti e metriche, e “Lead score” (modello, soglia, score, score medio, quota sopra una soglia, campi del contatto).
- **Importazione da HubSpot** (*App → HubSpot*): le aziende finiscono in questo modulo (senza duplicati anche ripetendo l'importazione: tramite l'ID di HubSpot, altrimenti il dominio), i loro contatti vengono collegati (prima azienda = principale).

<a id="permissions"></a>
## Permessi

Aziende, record, collegamenti, viste e score appartengono all'area **Contatti e attività**; per creare/modificare oggetti, proprietà, etichette e modelli di scoring serve l'accesso alle **impostazioni del sub-account** (le liste sono leggibili da tutti). Le chiavi dell'agenzia in “Sola lettura” non possono modificare nulla.

<a id="api--mcp"></a>
## API e MCP

Tutti gli endpoint in [api.md](api.md#companies-objects--associations). Strumenti MCP: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Per gli sviluppatori: collegare altri moduli

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` registra un tuo tipo di record (con `table`, i collegamenti vengono rimossi automaticamente all'eliminazione), oltre a `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Esempio per l'helpdesk: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – proprietà per oggetto (`defs`, `validate`, `createProperty`), attività e note per record.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}` (idempotente per le importazioni con `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`; `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`.
- Nuovi hook nel core: `app.services.supabaseTables` (le tue tabelle mirror con SQL), `app.services.workflowTriggerFilters` (filtri per i tuoi trigger), `app.services.contactSorts` (i tuoi ordinamenti per la lista dei contatti).
