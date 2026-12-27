[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · [Français](reports.fr.md) · [Português](reports.pt.md) · **Italiano** · [Türkçe](reports.tr.md) · [Bahasa Indonesia](reports.id.md) · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Report e dashboard

Le tue analisi su tutte le aree, come la reportistica di HubSpot: report composti liberamente, più dashboard con una griglia in cui trascinare e ridimensionare, modelli, condivisione, modalità TV ed email periodiche. Menu **Report** (subito sotto *Dashboard*; dalla dashboard anche tramite **Dashboard personalizzate**). Non servono credenziali né pacchetti aggiuntivi: tutti i grafici li disegna l'app.

<a id="creating-a-report"></a>
## Creare un report

**Report → Crea report** (oppure **+ Report**). A sinistra imposti il report e l'anteprima a destra mostra subito il risultato.

1. Scegli la **Fonte dati** (vedi la tabella qui sotto).
2. **Tipo di grafico**: Metrica (con confronto con il periodo precedente), Linee, Area, Colonne, In pila, Barre, Torta, Anello, Imbuto (ad es. fasi della pipeline), Heatmap (ad es. giorno della settimana × ora), Tabella (ordinabile cliccando sulla colonna). Quando cambi tipo, il builder imposta i raggruppamenti adatti (Linee → per data, Heatmap → giorno della settimana e ora, Imbuto → fase).
3. **Metriche** (fino a 6): Numero, metriche calcolate della fonte (win rate, previsione di fatturato ponderata, MRR, tasso di assenze…), totale/media/min/max dei campi numerici, “Conta valori unici”. I grafici mostrano la prima metrica (o tutte quelle con la stessa unità), la tabella le mostra tutte.
4. **Raggruppa per** (fino a 2): qualsiasi campo; i campi data per giorno, settimana, mese, trimestre, anno, giorno della settimana o ora, sempre nel fuso orario del sub-account. I giorni o le settimane senza dati compaiono come 0. Con due raggruppamenti, il secondo definisce le serie (in pila); le serie oltre l'ottava vengono riunite in “Altro”.
5. **Filtri** (fino a 20): è / non è / è uno tra / contiene / inizia con / è vuoto; per i numeri maggiore/minore/tra; per le date nel periodo (ad es. “Ultimi 30 giorni”) / prima del / dopo il; sì/no; “ha il tag”.
6. **Periodo**: quale campo data (ad es. *Creato il*, *Vinta il*, *Pagata il*) e quale periodo: Oggi, Ieri, Questa settimana/Settimana scorsa, Ultimi 7/30/90/365 giorni, Questo mese/Mese scorso, Questo trimestre/Trimestre scorso, Quest'anno/Anno scorso, Ultimi 12 mesi, Tutto il periodo oppure da–a. **Confronta con il periodo precedente** affianca a ogni valore quello del periodo precedente; “Questo mese” (fino a oggi) viene confrontato con gli stessi giorni del mese scorso, “Ultimi 30 giorni” con i 30 giorni precedenti. **Mantieni il periodo nella dashboard** rende il report indipendente dal periodo della dashboard (ad es. “Valore pipeline aperta” su tutti i dati).
7. **Sub-account**: “Solo questo sub-account” o “Tutti i miei sub-account (agenzia)” (vista agenzia; per questo ogni fonte ha il gruppo *Sub-account*).
8. **Al massimo (top N)**: solo gli N gruppi più grandi.

In alto: passaggio tra **Tabella/Grafico**, **CSV** (per Excel: punto e virgola, virgola decimale), **Vai alla dashboard** (esistente o nuova), **Salva in libreria** (nome, descrizione, visibile solo a me / al team di questo sub-account / a tutti gli admin). I report salvati si trovano in **Libreria**; i report di altri si possono salvare come copia.

<a id="data-sources"></a>
### Fonti dati

| Fonte | Contenuto | Esempi |
| --- | --- | --- |
| Contatti | Fonte, Responsabile, Città, Tag, “Ha un'opportunità”, “È cliente”, prima/ultima fonte (attribuzione) | Lead per fonte, Lead → opportunità |
| Opportunità | Pipeline, Fase, Stato, Valore, Valuta, Valore ponderato, Probabilità, Motivo della perdita, Chiusura prevista (anche “Scaduto”), Creata/Vinta/Persa/Chiusa il, Giorni alla chiusura, campi del contatto | Valore pipeline per fase, win rate, previsione di fatturato (anche per mese di chiusura), motivi della perdita, velocità delle opportunità |
| Attività | Responsabile, aperte/completate, scadute, con scadenza/completate il | Attività per utente, tasso di completamento |
| Appuntamenti | Calendario, Stato, Origine, Durata, Anticipo | Tasso di assenze, tasso di presenza, tasso di annullamento |
| Messaggi | Canale, Direzione, Stato, Inviato da, aperti/cliccati (solo persone), aperti in automatico | Messaggi per canale, tasso di apertura |
| Conversazioni | non lette, contrassegnate, iniziate il | nuove conversazioni per settimana |
| Chiamate | Direzione, Stato, risposta, Collaboratore, Durata | Chiamate per utente, tasso di risposta, minuti di chiamata |
| Fatture e pagamenti | Tipo, Stato, scaduta (dal giorno successivo alla scadenza, nel fuso orario del sub-account), Fattura di abbonamento, lordo/netto/imposta, cliente | fatturato pagato, importi in sospeso/scaduti |
| Fatturato per prodotto | Voci di fattura con quantità e fatturato netto | Fatturato per prodotto |
| Abbonamenti (MRR) | fatture ricorrenti convertite su base mensile | MRR, ARR, MRR per intervallo |
| Campagne | Destinatari per campagna | inviati, tasso di apertura/clic (solo persone; Apple Mail, proxy e scanner sono elencati a parte come “Aperto/Cliccato in automatico” – [docs/email-tracking.md](email-tracking.md)) |
| Moduli inviati | Modulo, campi del contatto | Invii, conversione in opportunità/cliente |
| Attribuzione (punti di contatto) | Punti di contatto per tipo, canale, fonte, mezzo, campagna, funnel | visitatori unici per canale |
| Provvigioni affiliati | Partner, programma, stato, importo | Provvigione per partner |
| Iscrizioni ai corsi | Corso, stato, iniziato/completato | Tasso di completamento |

Ci sono inoltre “Aziende”, una fonte per ogni oggetto personalizzato con le sue proprietà e “Lead score” ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). Altri moduli (ad es. i ticket) possono registrare fonti proprie, vedi [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Campi personalizzati dei contatti

I campi personalizzati dei contatti (*Impostazioni → Campi personalizzati*) sono disponibili nella fonte **Contatti** sotto **Campi personalizzati**: i **campi numerici** come metrica (totale, media, min, max – ad es. “Totale del budget per pacchetto”, anche come elemento di una dashboard), **Scelta**, **Sì/No**, **Data** e campi di testo per raggruppare e filtrare. Ogni campo vale solo nei sub-account in cui è stato creato; i campi nuovi o modificati sono subito disponibili. Dettagli tecnici: `server/modules/report-custom-fields.ts` (estende la fonte `contacts` in `app.services.reportSources`, chiave del campo `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilità delle fasi (previsione ponderata)

**Opportunità → Modifica pipeline**: a destra di ogni fase, la probabilità in % che un'opportunità venga vinta in quella fase. Vuoto = automatica in base alla posizione (con 4 fasi 20/40/60/80%). Le opportunità vinte contano al 100%, quelle perse allo 0%. La **Previsione fatturato (ponderata)** è la somma di valore × probabilità di tutte le opportunità aperte. Da ora in poi l'app registra al cambio di stato la data in cui un'opportunità viene vinta o persa; per le opportunità più vecchie vale l'ultima modifica.

<a id="expected-close-loss-reason-and-currency"></a>
### Chiusura prevista, motivo della perdita e valuta

Ogni opportunità ha una **data di chiusura prevista** facoltativa, una **valuta** (predefinita EUR) e, quando è impostata su “Persa”, un **motivo della perdita**. La data alimenta la previsione per mese (dashboard Vendite: *Previsione per mese di chiusura previsto*, modello di Living Boards `forecast_by_close_month`); il filtro *Chiusura scaduta* mostra le opportunità aperte la cui data è passata. Scegli i motivi dall'elenco della pipeline (**Opportunità → Modifica pipeline → Motivi della perdita**, un motivo per riga; vuoto = elenco predefinito) oppure scrivine uno tu. *Opportunità perse per motivo* (dashboard Vendite, modello di board `lost_reasons`) raggruppa per `lost_reason` con numero e `calc:lost_value`. Gli importi in valute diverse **non vengono convertiti**: nel kanban i totali compaiono affiancati per valuta, mentre nei report li separa il raggruppamento `currency`.

Il motivo della perdita è **obbligatorio** quando si passa a “Persa”: nell'interfaccia, tramite API (`lost_reason`), MCP (`ghl_update_opportunity`), il REST hook `move_stage` e l'app mobile. I passaggi dei workflow hanno un campo “Motivo della perdita”; se resta vuoto, vi viene inserito “Per Automation” (app mobile senza indicazione: “Per App”). Tornando su Aperta il motivo viene eliminato; le opportunità perse prima di questo aggiornamento restano modificabili senza motivo.

<a id="dashboards"></a>
## Dashboard

**Report → Dashboard** mostra la tua dashboard predefinita (o la prima); in alto a sinistra puoi passare a una qualsiasi delle dashboard che hai il permesso di vedere.

- **Riga dei filtri**: periodo (vale per tutti i widget senza un periodo fisso), sub-account o tutti, Auto-aggiornamento (1/5/15/60 minuti), *Con periodo precedente*, ricarica.
- **Modifica**: trascina i widget dalla maniglia, ridimensionali dall'angolo in basso a destra (griglia a 12 colonne, gli altri si spostano di conseguenza), cambia il titolo direttamente, con ✕ li rimuovi. Con la tastiera: porta il focus sulla maniglia, sposta con i tasti freccia, ridimensiona con Maiusc. **+ Widget** recupera un report salvato o apre il builder; la matita su un widget lo modifica nel builder (**Aggiorna widget**).
- **Condivisione**: solo io, team di questo sub-account o tutti gli admin. Le dashboard condivise sono in sola lettura per gli altri e ogni persona vede **solo i numeri dei sub-account e delle aree a cui ha accesso**. Qui si trova anche **Come mia dashboard predefinita**.
- **Modalità TV**: a tutto schermo per il monitor in ufficio, si aggiorna almeno ogni minuto; Esc o ✕ la chiude.
- Sul telefono i widget sono disposti uno sotto l'altro.

<a id="templates"></a>
### Modelli

**Report → Modelli → Dashboard da modello** crea con un clic:

- **Vendite**: valore pipeline aperta, previsione di fatturato ponderata, win rate, velocità delle opportunità, valore pipeline per fase (imbuto), previsione per fase, fatturato vinto per mese, opportunità per responsabile.
- **Marketing**: nuovi lead, lead → opportunità, moduli inviati, tasso di apertura, lead per fonte, lead per settimana, rendimento delle campagne, conversione dei moduli.
- **Fatturato**: MRR, fatturato pagato, fatture in sospeso e scadute, fatturato per mese e prodotto, fatture in sospeso per cliente, MRR per intervallo.
- **Attività recenti**: chiamate, messaggi in uscita, attività completate, tasso di risposta, chiamate/messaggi/attività per utente, heatmap dei messaggi in entrata.
- **Appuntamenti**: appuntamenti, tassi di assenze, presenza e annullamento, appuntamenti per calendario e per settimana, tasso di assenze per calendario, heatmap.

<a id="schedules-report-by-e-mail"></a>
## Programmazioni (report via email)

In una dashboard, **Via email**: ogni giorno, ogni settimana (nel giorno della settimana scelto) o ogni mese (giorno 1–28) all'ora scelta, fino a 20 indirizzi. L'email contiene le metriche con la variazione rispetto al periodo precedente e ogni grafico come tabella con barre (senza immagini, leggibile in qualsiasi programma di posta), più un link alla dashboard. Periodo predefinito: ieri / settimana scorsa / mese scorso. Viene inviata tramite il servizio email del sub-account (**Impostazioni → Email**, SMTP); senza SMTP viene solo registrata. I numeri sono calcolati con i permessi della persona che ha creato la programmazione. **Report → Programmazioni**: anteprima, invia ora, modifica, metti in pausa, elimina; lì compare anche il risultato dell'ultimo invio.

<a id="security--limits"></a>
## Sicurezza e limiti

- Ogni query è limitata ai sub-account dell'utente (admin: tutti, accessi dei clienti: i propri, chiavi API di un sub-account: solo quello); gli accessi dei clienti richiedono il permesso *Dashboard* e il permesso della rispettiva area (ad es. *Fatture e prodotti* per le fonti sul fatturato).
- Piani SaaS: le aree che il piano di un sub-account non include mancano anche nei suoi report.
- Tutti i valori vengono passati al database come parametri, i nomi dei campi solo dall'elenco fisso della fonte. Al massimo 1000 gruppi per report, e una query si interrompe dopo 8 secondi (“Restringi il periodo o il filtro”).

<a id="api--mcp"></a>
## API e MCP

REST sotto `/api/reports/*` (vedi [api.md](api.md)), strumenti MCP `ghl_run_report` (report libero: fonte, metriche, raggruppamenti, filtri, periodo, confronto, vista agenzia), `ghl_list_dashboards` e `ghl_get_dashboard` (tutti i widget con i numeri, facoltativamente per un altro periodo).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
