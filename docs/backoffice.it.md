[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · **Italiano** · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back office: contabilità (light), magazzino e personale

Tre aree nello stesso sistema del CRM, pensate per le piccole imprese tedesche: **Contabilità** (contabilità light, preparazione per il commercialista), **Magazzino e acquisti** (scorte e approvvigionamento) e **Personale** (funzioni HR di base). Gruppo di menu **Back office**; ogni area ha il proprio permesso (`accounting`, `inventory`, `personal`) e, in modalità SaaS, deve far parte del piano.

> **Avviso legale: da leggere con attenzione.**
> La contabilità è **“Contabilità light, preparazione per il commercialista”**. **Non è un software di contabilità certificato**, **non ha alcuna certificazione GoBD**, **non è consulenza fiscale** e **non trasmette nulla all'ufficio imposte (Finanzamt)** (niente ELSTER). Segue i principi GoBD dove è praticabile (vedi la tabella qui sotto), ma se un processo contabile è conforme alla GoBD dipende da come l'azienda lo usa, dalla sua documentazione delle procedure e dal suo commercialista, non da questo software. Ogni report e ogni export va controllato e completato con il commercialista. Gli importi sono in EUR (il campo della valuta viene conservato nei dati). Lo stesso avviso compare in cima alla schermata della contabilità, nei report e nella risposta di stato (`disclaimer`).

Contenuto: [Permessi](#permissions-and-who-sees-what) · [Contabilità](#1-bookkeeping-light) · [Magazzino](#2-stock-and-purchasing) · [Personale](#3-hr-basics) · [Agenti, workflow, API](#agents-workflows-and-api) · [Hook per altri moduli](#hooks-for-other-modules) · [Self-hosting](#self-hosting-checklist) · [Non incluso](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Permessi e chi vede cosa

| Area | Apre | Note |
| --- | --- | --- |
| `accounting` – Contabilità (giustificativi, registrazioni, report) | `/api/accounting/*` | Ai membri serve la spunta; gli admin dell'agenzia hanno sempre accesso. |
| `inventory` – Magazzino e acquisti | `/api/inventory/*` | |
| `personal` – Personale (dipendenti, assenze) | `/api/hr/*` | **Va concesso espressamente.** Un login con “tutte le aree” (l'impostazione predefinita dei login dei clienti) *non* ottiene l'area Personale: i dati del personale sono troppo sensibili per un valore predefinito. Gli admin dell'agenzia hanno sempre accesso. |

L'area Personale ha una seconda barriera per i **campi sensibili** (stipendio, IBAN, codice fiscale, numero di previdenza sociale, classe fiscale, cassa malattia, data di nascita) e per i documenti contrassegnati come “riservato”: vi accedono solo gli admin dell'agenzia e le persone che l'HR indica in *Personale → Impostazioni → Accesso ai dati sensibili*, solo in una sessione del browser (mai con chiavi API, MCP o token mobili), e ogni lettura e modifica viene scritta nel registro di audit (chi, quale persona, mai i valori). Tutti gli altri, compreso il personale HR che non è in quell'elenco, vedono i dati contrattuali ma non quei campi.

Ogni login vede **solo la propria scheda** in *Personale → La mia area* (`/api/me/hr/*`): dati contrattuali (senza note interne), saldo ferie, le proprie assenze, i documenti che l'HR ha condiviso, le proprie checklist e, per chi gestisce altre persone, le richieste del proprio team. Il calendario del team richiede una scheda dipendente (o i permessi di HR o di responsabile), perché mostra i nomi dei colleghi.

<a id="1-bookkeeping-light"></a>
## 1. Contabilità light

<a id="what-is-implemented-against-the-gobd-principles"></a>
### Cosa è realizzato rispetto ai principi GoBD

| Principio | Nel sistema | Non coperto |
| --- | --- | --- |
| Le registrazioni non si possono modificare né eliminare (Unveränderbarkeit) | Le registrazioni contabilizzate e le loro righe sono immutabili a livello di database (i trigger SQLite rifiutano `UPDATE`/`DELETE`). Una correzione è una **registrazione di storno** che scambia dare e avere e rimanda all'originale; l'originale resta. Le registrazioni portano un hash SHA-256 concatenato alla registrazione precedente (`GET /api/accounting/verify` ricalcola la catena e segnala la prima interruzione). | Chi ha accesso diretto al file del database può comunque sostituire l'intero file: è una questione di hosting (backup, controllo degli accessi), non qualcosa che un software dentro il file possa risolvere. |
| Tracciabilità (Nachvollziehbarkeit) | Ogni registrazione ha un numero progressivo, data, testo, origine (fattura, pagamento, giustificativo, banca, Stripe, manuale), l'utente e un collegamento al documento. L'**audit trail** della contabilità (`acc_audit`, solo aggiunte, mai ripulito) registra chi ha fatto cosa e quando. | La documentazione delle procedure (Verfahrensdokumentation) spetta all'azienda. |
| Completezza e ordine | Numeri progressivi senza salti; il libro giornale si può esportare in CSV. | |
| Archivio dei documenti (Belegarchiv) | I giustificativi vengono archiviati nel momento in cui arrivano (caricamento, foto dal telefono, email inoltrata) con il loro **hash SHA-256**, scritti una sola volta, mai sovrascritti né eliminati. `GET /api/accounting/documents/:id/verify` ricalcola l'hash del file su disco. I duplicati esatti (stesso hash) vengono riconosciuti. | I periodi di conservazione e l'eliminazione alla loro scadenza non sono automatizzati. La cancellazione per motivi di privacy di un *contatto* rimuove solo il collegamento al contatto; le registrazioni restano (obbligo di conservazione). |
| Chiusura di un periodo (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` blocca tutti i mesi fino a quello indicato incluso. Un blocco **non si può annullare**; in un mese bloccato non viene accettata alcuna registrazione (nemmeno uno storno): le correzioni vanno nel periodo corrente. | |
| Tempestività | La data contabile delle registrazioni automatiche segue il documento (data della fattura, data del pagamento, data bancaria); il sistema registra quando sono state fatte. | |

<a id="set-up"></a>
### Configurazione

*Contabilità → Impostazioni* (oppure `POST /api/accounting/setup {standard: "skr03"|"skr04"}`): il piano dei conti (SKR03 o SKR04, una selezione pratica di circa 150 conti, ampliabile), la **corrispondenza** dei ruoli necessari alle registrazioni automatiche (banca, crediti, debiti, ricavi 19/7/0%, conti IVA, conto transitorio Stripe, commissioni Stripe…), se l'azienda applica l'IVA ordinaria o il regime delle piccole imprese (§ 19 UStG), **l'IVA per competenza (Soll) o per cassa (Ist)** (IVA in base alla data della fattura o al pagamento), il primo mese dell'esercizio e i numeri DATEV (numero del commercialista e numero cliente, lunghezza dei conti). Non viene registrato nulla prima che l'area sia stata configurata per il sub-account.

<a id="receipts-inbox-belege"></a>
### Ricezione dei giustificativi (Belege)

1. **Fai arrivare un giustificativo:** caricamento (PDF, PNG/JPEG/WebP/HEIC, fatture XML; 8 MB), foto dal telefono tramite l'API mobile, oppure **inoltro via email**: un servizio di inoltro email (Cloudflare Email Workers, Make, Zapier, n8n…) invia gli allegati come JSON a `POST /hooks/<sub-account>/receipts?key=…`. La chiave è indicata in *Impostazioni → Ricezione giustificativi* e si può rinnovare; viene salvata cifrata. Un elenco di mittenti consentiti può limitare chi può inviare.
2. **Fallo leggere:**
   - **XRechnung / ZUGFeRD (CII) / UBL** vengono letti *esattamente* dall'XML (anche dall'XML incorporato in un PDF ZUGFeRD): fornitore, numero, data, netto/IVA/lordo per aliquota, scadenza, IBAN, con un piccolo parser XML sicuro (nessuna entità, nessun riferimento esterno).
   - Negli altri casi l'**IA** legge PDF e foto, se il sub-account ha una connessione IA il cui modello supporta il riconoscimento immagini (*Impostazioni → Assistente IA*, Anthropic o OpenAI). Il risultato viene trattato come **dati non attendibili**: ogni campo viene validato (date, importi, aliquote 0/7/19, netto + IVA = lordo), i valori non plausibili vengono scartati e il giustificativo resta sempre in *Da verificare* in attesa di una persona.
   - Senza una connessione con riconoscimento immagini i campi si inseriscono **a mano**; per il resto non cambia nulla.
   - Il sistema suggerisce il **conto di costo** in base al fornitore (appreso dai giustificativi precedenti dello stesso fornitore) o a parole chiave (carburante, software, telefono, viaggi…).
3. **Controlla e registra:** fornitore, data, importi per aliquota IVA, conto, pagato o in sospeso (debito). Con la registrazione si crea la scrittura (costo, IVA a credito, banca o debito) collegata al documento archiviato. Gli acquisti in reverse charge (§ 13b) usano il codice `rc19` (l'importo è netto; il sistema registra l'imposta autoliquidata e la corrispondente IVA a credito).

<a id="tax-codes"></a>
### Codici IVA

| Codice | Significato | Dichiarazione IVA (Kz) | BU DATEV |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Ricavi con IVA al 19% / 7% | 81 / 86 (imponibile) | 3 / 2 |
| `ust0` | Ricavi esenti da imposta | – | – |
| `ust_ig` | Cessione intracomunitaria (esente) | 41 | – |
| `ust_export` | Esportazione (esente) | 43 | – |
| `ust_rc` | Reverse charge, l'imposta è dovuta dal destinatario | 21 | – |
| `kl` | Piccola impresa (§ 19), senza IVA | – | – |
| `vst19` / `vst7` | IVA a credito 19% / 7% | 66 | 9 / 8 |
| `vst0` | Costo senza IVA a credito | – | – |
| `rc19` | Acquisto § 13b, 19% autoliquidato | 46 / 47 (imponibile / imposta), IVA a credito 67 | 94 |

Una registrazione ha un conto in dare, un conto in avere, un importo (lordo; per `rc19` il netto) e un codice IVA, e si sviluppa in **righe in pareggio** (la somma del dare è uguale alla somma dell'avere, sempre, per ogni registrazione: verificato nel codice e di nuovo prima del commit). Si arrotonda al centesimo intero; i mezzi centesimi si arrotondano allontanandosi dallo zero.

<a id="auto-posting"></a>
### Registrazione automatica

Con *Impostazioni → Registrazione automatica* attiva (ogni parte separatamente), HyperLevel registra da solo:

- **Fatture** al momento dell'emissione (inviata / in sospeso): credito contro ricavi e IVA a debito per aliquota (19/7/0%); fatture di piccole imprese senza IVA; fatture in reverse charge, intracomunitarie, di esportazione ed esenti su conti di ricavo propri (in base al trattamento fiscale della fattura). Solo fatture finalizzate: le bozze non vengono mai registrate. Una fattura annullata viene stornata con la sua **fattura di storno** (Stornorechnung), e una **nota di credito** (Gutschrift) viene registrata con segno inverso e il numero originale come riferimento; da una fattura finale si sottraggono le fatture parziali da detrarre ([invoicing.md](invoicing.md)).
- **Pagamenti** (contrassegnati come pagati, pagamenti parziali, checkout Stripe) alla data del pagamento: banca (o conto transitorio Stripe) contro il credito. La registrazione è idempotente: ogni origine ha una chiave (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>`…), quindi un nuovo tentativo o un secondo avvio non registra mai due volte, e il saldo viene confrontato con la contabilità generale.
- **Stripe:** i pagamenti con carta vanno su un **conto transitorio** (1360 / 1460); un accredito registra conto transitorio → banca e le commissioni (lette dalle transazioni del saldo) sul conto delle commissioni; i rimborsi vengono registrati in senso inverso. Serve il webhook Stripe del modulo Stripe (`payout.paid`, `charge.refunded`…), senza credenziali aggiuntive.
- Un processo periodico in background fa da rete di sicurezza per tutto ciò che è sfuggito mentre il server era spento.
- **Convivenza con Norman:** le fatture collegate a Norman (il badge nell'elenco delle fatture) vengono registrate da Norman, se usi entrambi. Attiva *Salta le fatture collegate a Norman* (`autopost.skip_linked`) perché qui non vengano registrate due volte.

`POST /api/accounting/autopost/run` esegue a mano il recupero delle registrazioni mancanti.

<a id="bank-import-and-matching"></a>
### Importazione bancaria e abbinamento

*Banca → Importa*: **CSV** (i consueti export delle banche tedesche: riconoscimento dell'intestazione, separatori `;` o `,`, formati di data e importo con virgola decimale, colonne dare/avere o importi con segno, UTF-8 e Windows-1252) e **CAMT.053** (XML, estratto conto da banca a cliente). Ogni riga riceve una chiave contro i duplicati (data, importo, testo, controparte), quindi importare di nuovo lo stesso file non aggiunge nulla.

*Banca → Connetti conto bancario* (sincronizzazione bancaria): i movimenti contabilizzati di un conto aziendale arrivano da soli tramite **Enable Banking**, un provider di accesso PSD2 autorizzato che raggiunge quasi tutte le banche e Sparkassen tedesche. Sola lettura: saldi e movimenti contabilizzati, nessun pagamento. L'agenzia registra una sola volta un'applicazione Enable Banking (*Accesso agenzia*: ID dell'applicazione + chiave privata RSA, salvata cifrata; l'URL di reindirizzamento `…/oauth/bank/enablebanking/callback` va inserito in Enable Banking). Una persona con il permesso “Impostazioni” sceglie poi la banca, accede direttamente sul sito della banca (HyperLevel non vede mai la password bancaria) e il consenso dura fino a 180 giorni: la card avvisa 14 giorni prima della scadenza e propone “Riconnetti”. La prima sincronizzazione parte dal giorno successivo all'ultima riga già importata da un estratto conto di quel conto (altrimenti 90 giorni indietro), così le importazioni da file e la sincronizzazione non creano doppioni; le righe con il riferimento della banca hanno come chiave IBAN + riferimento. In seguito un processo in background legge ogni connessione circa ogni 8 ore (con la PSD2 le banche consentono quattro letture automatiche al giorno); “Recupera ora” invia l'IP e il browser della persona, e la lettura vale così come eseguita in presenza del titolare del conto. Le nuove righe vengono abbinate subito a fatture e giustificativi in sospeso; i movimenti in attesa (non ancora contabilizzati) vengono saltati. “Disconnetti” termina il consenso presso la banca; le righe già recuperate restano. Server: `server/services/bank-sync.ts` (client, corrispondenza), `server/modules/accounting-bank-sync.ts` (route, processo).

Per ogni riga l'abbinamento propone fatture in sospeso (denaro in entrata) o giustificativi in sospeso (denaro in uscita) con un punteggio basato sul numero di fattura nella causale (60), sull'importo (35) e sul nome della controparte (15); da 50 punti in su è un candidato, e un unico candidato chiaro viene preselezionato. **Nulla viene registrato senza un clic** (*Conferma*): la conferma registra il pagamento alla **data bancaria** (sono ammessi pagamenti parziali), `book` registra una riga su un conto a tua scelta (commissioni, interessi, privato), `ignore` la nasconde. Tutto si può reimpostare finché il periodo non è bloccato.

<a id="reports"></a>
### Report

Tutti i report sono calcolati dalla contabilità generale e sono anteprime per il commercialista.

- **Entrate/uscite (EÜR)** (principio di cassa, per incassi e pagamenti): entrate e uscite d'esercizio per gruppo, IVA incassata e pagata, IVA versata all'ufficio imposte (Finanzamt), ammortamento dei beni indicato come acquisto di beni, utile. Le registrazioni con pagamento differito contano quando viene registrato il saldo (in proporzione per i pagamenti parziali); l'imposta in reverse charge si compensa.
- **Bilancio di verifica (SuSa)** (Summen- und Saldenliste) e **Report gestionale (BWA)** per gruppi; i conti patrimoniali vengono riportati di anno in anno, i conti economici si azzerano con l'esercizio.
- **Dichiarazione IVA (USt-Voranmeldung):** i codici **81, 86, 41, 43, 21, 46/47, 66, 67** e l'importo da versare, per mese, trimestre o anno, in base alla data della fattura (Soll) o al pagamento (Ist). *Solo preparazione, niente ELSTER.*
- **Partite aperte** (crediti e debiti) con anzianità e giorni di ritardo, a una data scelta.
- **Libro giornale** in CSV (punto e virgola, UTF-8 con BOM, formule neutralizzate).

<a id="datev-export-buchungsstapel-extf"></a>
### Export DATEV (lotto di registrazioni, EXTF)

`GET /api/accounting/datev/preview` mostra cosa verrebbe esportato; `GET /api/accounting/datev/export?from=&to=` scarica il file. Il formato, perché il tuo commercialista sappia cosa aspettarsi:

- **EXTF**, versione dell'intestazione **700**, categoria di dati **21** (Buchungsstapel), versione del formato **13**; la riga di intestazione ha 31 campi (nome del formato, numero del commercialista e numero cliente, inizio dell'esercizio, lunghezza dei conti, intervallo di date, nome, valuta EUR…), la seconda riga contiene le **125 intestazioni di colonna** di quella versione, poi segue una riga per registrazione.
- **Codifica: Windows-1252** (l'“ANSI” di DATEV), senza byte-order mark, fine riga **CR LF**, `;` come separatore, testo tra virgolette doppie (le virgolette interne vengono raddoppiate), importi con virgola decimale e senza separatore delle migliaia. I caratteri che non esistono in Windows-1252 vengono sostituiti da `?`.
- Colonne usate: *Umsatz* (lordo), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (numero del documento, limitato ai caratteri ammessi da DATEV), *Buchungstext* (60 caratteri), *Beleglink* (`BEDI "<GUID>"`, vedi i documenti qui sotto), *Festschreibung* (0), *Fälligkeit*. Tutte le altre colonne sono presenti e vuote.
- **Imposta:** l'importo viene esportato **lordo** e l'imposta è determinata dal **BU-Schlüssel** (o dal conto, se è un conto automatico: l'export verifica che un conto con funzione automatica non riceva anche un codice BU). DATEV scorpora l'imposta da solo, quindi non vengono esportate righe IVA separate.
- **Documenti:** `GET /api/accounting/datev/documents?from=&to=` è uno ZIP (metodo “stored”, senza compressione) per **DATEV Belegtransfer / DATEV Unternehmen online** con
  - `document.xml` nel formato DATEV *Document v06.0* (namespace `http://xml.datev.de/bedi/tps/document/v06.0`): intestazione con data, numero del commercialista e numero cliente (quando rispettano lo schema) e nome dell'azienda; un `document` per file con un **GUID**, `type="1"` (**Rechnungseingang**: giustificativi registrati) o `type="2"` (**Rechnungsausgang**: fatture e note di credito registrate dalla fatturazione), `processID="1"` (*buchungsrelevant*; `&process=archive` dà `2`, solo archivio), una breve descrizione e parole chiave, e il file come `extension xsi:type="File"`;
  - i file: il giustificativo originale e, per una fattura, il suo **primo PDF archiviato** (quello inviato, ZUGFeRD o semplice) o, se non ne è stato archiviato nessuno, un PDF generato al momento;
  - `index.csv` (registrazione, date, numero del documento, partner, importo, file, SHA-256 con verifica, Rechnungseingang/-ausgang, GUID); `&index=0` lo esclude, se Belegtransfer deve vedere solo `document.xml` e i file.
- **Beleglink:** le righe EXTF di una registrazione con documento riportano `BEDI "<GUID>"` nella colonna *Beleglink*, con lo stesso GUID che quel documento ha in `document.xml`. Il GUID è ricavato dal sub-account e dal documento, quindi il lotto di registrazioni e lo ZIP dei documenti corrispondono, indipendentemente da quando e in che ordine vengono esportati. I pagamenti non hanno un link (il loro documento è la fattura). `&beleglink=0` nell'export lascia vuota la colonna (se i documenti non vanno a DATEV). Importa prima i documenti, poi il lotto di registrazioni, così DATEV può risolvere i link.
- **Limiti dell'export dei documenti:** non validato rispetto all'XSD di DATEV nella suite di test (il formato segue lo schema pubblicato da DATEV), al massimo 4.999 documenti per ZIP (scegli un periodo più breve), nessun file di dati dei partitari (`accountsReceivableLedger`/`accountsPayableLedger`) e nessuna cartella di repository; i documenti delle registrazioni manuali senza giustificativo non sono inclusi.
- Non coperto: centri di costo, sconto cassa (Skonto), acconti, casi particolari di DATEV Rechnungswesen, i formati XML dei partitari dell'interfaccia XML di DATEV.
- **Prova un'importazione con il tuo commercialista prima di farci affidamento.** Il formato segue la descrizione pubblicata da DATEV; l'export non è certificato da DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Magazzino e acquisti

*Magazzino e acquisti*: schede Giacenza · Movimenti · Ubicazioni · Inventario · Ordini · Valorizzazione · Impostazioni.

- Gli **articoli** hanno uno SKU (univoco per sub-account), nome, unità, **EAN** (validato: cifra di controllo EAN-8/13, UPC-A, GTIN-14), **varianti** facoltative (un articolo può avere un articolo padre), un collegamento a un **prodotto** del modulo Prodotti, scorta minima, quantità di riordino e un fornitore (un contatto CRM più il codice articolo del fornitore). Gli articoli con movimenti si possono solo disattivare.
- **Ubicazioni** (luoghi di stoccaggio); un'ubicazione predefinita (“Hauptlager”). Un'ubicazione con giacenza non si può disattivare.
- **Movimenti:** entrata merci (con costo unitario), uscita merci, trasferimento tra ubicazioni, rettifica (anche negativa). Il registro dei movimenti è a sole aggiunte e conserva il costo medio ponderato dopo ogni movimento (così la valorizzazione si può calcolare **a qualsiasi data**). La giacenza negativa viene rifiutata, a meno che non sia attiva l'opzione *Consenti giacenza negativa*.
- **Uscita merci automatica:** le voci di una fattura vengono scaricate dal magazzino quando la fattura è **pagata** (predefinito), quando è **inviata** oppure mai (*Impostazioni → Uscita merci automatica*). Una voce viene abbinata a un articolo tramite lo SKU nel testo (`[SKU-123]` o il nome completo), il prodotto collegato o il nome dell'articolo; gli abbinamenti ambigui vengono saltati, senza mai tirare a indovinare. `POST /api/inventory/issue-from-invoice/:id` la esegue a mano; ogni fattura viene scaricata una sola volta. Gli **ordini del negozio online** pagati scaricano sempre la merce (lo SKU della variante è nella voce della fattura): le varianti e la giacenza del negozio sono questi articoli ([store.md](store.md#products-variants-and-stock)).
- **Scorta minima:** quando la giacenza raggiunge il minimo o scende al di sotto, **una volta per ogni calo** scatta l'evento `stock.low` (trigger dei workflow, con il contatto del fornitore) e gli utenti con l'area *Magazzino e acquisti* ricevono una notifica push. Se alzi il minimo o rifornisci il magazzino, l'evento si riattiva.
- **Inventario (Inventur):** un conteggio elenca le quantità teoriche (congelate all'avvio); inserisci ciò che hai contato; alla chiusura le **differenze** vengono registrate come movimenti di rettifica.
- **Ordini:** bozza → ordinato (facoltativamente inviato via email al contatto del fornitore) → consegnato in parte → consegnato. Il ricevimento registra l'entrata merci con il costo unitario dell'ordine e fa scattare `purchase_order.received`.
- **Valorizzazione:** valore della giacenza al costo medio ponderato, per articolo e ubicazione, a oggi o a qualsiasi data passata (la data di riferimento termina a mezzanotte nel fuso orario del sub-account); export CSV.

<a id="3-hr-basics"></a>
## 3. Funzioni HR di base

*Personale*: schede per il personale HR: Dipendenti · Assenze · Calendario del team · Saldi ferie · Orario di lavoro · Checklist · Festività · Impostazioni; in più **La mia area** per ogni dipendente.

- I **dipendenti** possono essere login di HyperLevel o persone senza login. Dati contrattuali: numero (P-001…), nome, recapiti, posizione, reparto, responsabile (un login), tipo di impiego (tempo pieno, part-time, minijob, tirocinio / apprendistato, collaborazione freelance), data di inizio/fine, periodo di prova, preavviso, ore settimanali, **giorni lavorativi** (ad es. lunedì–giovedì), giorni di ferie all'anno, **regione** per le festività, note interne (solo HR). Si può collegare un contatto CRM, così i workflow possono raggiungere la persona. L'eliminazione è possibile solo per chi ha lasciato l'azienda, da parte di chi può vedere i dati sensibili; il rispetto dei periodi di conservazione della documentazione retributiva (Lohnunterlagen, 6–10 anni) è responsabilità del datore di lavoro.
- I **campi sensibili** sono salvati in un unico blocco cifrato (AES-256-GCM, stessa gestione delle chiavi degli altri segreti) e richiedono la seconda barriera descritta sopra. I **documenti** (contratto, certificati, buste paga…, 8 MB, PDF/immagini/testo/Office) hanno una visibilità: *solo HR*, *Visibile al dipendente* o *riservato*.
- **Assenze:** tipi **ferie**, **comunicazione di malattia** e **altro** (con un'etichetta, ad es. permesso speciale). I giorni lavorativi vengono contati in base ai giorni di lavoro del dipendente, alle **festività della regione** e alle mezze giornate (inizio e/o fine). La richiesta viene verificata: non prima dell'inizio né dopo la fine del rapporto di lavoro, nessuna sovrapposizione (due mezze giornate nello stesso giorno vanno bene), **saldo** sufficiente per le ferie (per anno solare, anche a cavallo d'anno), e i dipendenti non possono inserire ferie nel passato. Le **comunicazioni di malattia** registrano che una persona è assente, **mai il perché** (dati sanitari): non viene salvato alcun motivo; un'indicazione facoltativa segnala che esiste un certificato medico. Vengono approvate automaticamente se *Impostazioni → Le comunicazioni di malattia non richiedono approvazione* è attivo. Le ferie e gli altri permessi passano per **richiesta → approvazione** da parte dell'HR o del responsabile del dipendente; **nessuno approva la propria richiesta** (tranne gli admin dell'agenzia: sopra di loro non c'è nessuno). L'HR può inserire un'assenza già approvata o superare deliberatamente il saldo (`force`).
- **Calendario del team:** l'HR vede ogni tipo e stato; i colleghi vedono le assenze approvate come “Ferie” o semplicemente “assente” (la malattia mai come tale) e le proprie richieste.
- **Calcolo delle ferie** (`server/services/hr-leave.ts`, funzioni pure, testate):
  - *Festività:* legate alla Pasqua (Venerdì Santo, Lunedì dell'Angelo, Ascensione, Lunedì di Pentecoste, Corpus Domini) e festività fisse per Bundesland, tra cui Epifania (BW, BY, ST), Giornata della donna (BE, MV dal 2023), Giorno della Riforma, Ognissanti, Giorno di penitenza e preghiera (SN), Giornata mondiale dell'infanzia (TH) e le festività una tantum di Berlino. Le festività locali valide solo in alcune parti di una regione (ad es. l'Assunzione, Mariä Himmelfahrt, in Baviera, o la Festa della pace di Augusta) **non** sono incluse.
  - *Spettanza:* tutti i giorni annuali per un anno intero; nell'anno di ingresso o di uscita **1/12 per ogni mese intero di impiego**, con le frazioni di almeno mezza giornata arrotondate per eccesso e quelle inferiori mantenute (§ 5 BUrlG).
  - *Saldo:* spettanza + riporto + rettifiche − ferie approvate; le ferie richieste sono *in attesa* e riducono quelle *disponibili*. Il **riporto** si inserisce per anno (il sistema suggerisce il residuo non goduto dell'anno precedente, limitato da *Massimo di giorni riportabili*); il riporto non usato entro la **data di scadenza** (predefinita il 31 marzo, disattivabile) decade; le ferie godute fino ad allora consumano prima il riporto.
- **Checklist:** i modelli standard di **onboarding** e **offboarding** vengono creati una volta per sub-account (modificali o sostituiscili); quando ne avvii una per un dipendente, le scadenze vengono fissate a partire dalla data di inizio (onboarding) o di fine (offboarding). I punti spettano all'HR, al dipendente, al responsabile o all'IT; i dipendenti spuntano i propri.
- **Panoramica dell'orario di lavoro:** per ogni dipendente le ore previste di un periodo (ore settimanali distribuite sui giorni lavorativi, meno festività e assenze approvate), i giorni di assenza e, quando è collegato un modulo di registrazione delle ore, le ore registrate e la differenza. Le ore provengono dal registro ore della pianificazione progetti (*Registro ore*), abbinate tramite il login: voci concluse che non sono state rifiutate in un foglio ore, conteggiate per giorno nel fuso orario del sub-account. Vedi [Hook](#hooks-for-other-modules). L'area Personale di per sé non registra le ore.

<a id="agents-workflows-and-api"></a>
## Agenti, workflow e API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Strumenti MCP (agente HyperLevel, Claude, Codex)

| Strumento | Area | Cosa fa |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Registrazioni, entrate, uscite, risultato, principali tipi di costo, crediti/debiti aperti per un periodo |
| `ghl_euer_report` | accounting | EÜR per un anno o un periodo |
| `ghl_vat_overview` | accounting | Codici della dichiarazione IVA per mese/trimestre/anno |
| `ghl_open_items` | accounting | Crediti o debiti aperti |
| `ghl_receipt_status` | accounting | Conteggi dei giustificativi ricevuti e gli ultimi giustificativi, oppure un singolo giustificativo |
| `ghl_stock_levels` | inventory | Giacenza per articolo (ricerca, solo scorte basse) |
| `ghl_low_stock` | inventory | Articoli con giacenza pari o inferiore alla scorta minima |
| `ghl_stock_movement` | inventory | Registra un'entrata, un'uscita o una rettifica (modifica la giacenza) |
| `ghl_create_absence_request` | personal | Presenta una richiesta di assenza per un dipendente (tramite ID o email): non approva mai, non salta mai le verifiche, non vede mai i campi sensibili |

Gli strumenti passano per le normali route, quindi valgono gli stessi permessi, lo stesso isolamento e lo stesso registro di audit; si trovano nel gruppo di strumenti *Back office*.

<a id="workflow-triggers"></a>
### Trigger dei workflow

| Trigger | Scatta quando | Dati dell'evento |
| --- | --- | --- |
| `stock.low` | la giacenza raggiunge il minimo o scende al di sotto (una volta per ogni calo) | `contactId` (fornitore), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | un ordine è stato ricevuto per intero | ID e numero dell'ordine, fornitore |
| `receipt.received` | è arrivato un giustificativo (caricamento, foto, email) | `receiptId`, `source`, `file` |
| `receipt.booked` | un giustificativo è stato registrato | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | un'assenza è stata richiesta o annotata | `contactId` (collegato o tramite email), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | approvata (anche comunicazioni di malattia confermate automaticamente) | gli stessi |
| `absence.rejected` | rifiutata | gli stessi |

I workflow hanno bisogno di un contatto per cui essere eseguiti; se un evento non ne ha uno (un dipendente senza contatto CRM né corrispondenza via email), il workflow non parte. Le notifiche push arrivano a chi approva (richiesta), al dipendente (decisione) e agli utenti di *Magazzino e acquisti* (scorta bassa).

<a id="api-overview"></a>
### Panoramica delle API

Tutte le route sono route di sub-account (`x-location-id` o una chiave API) e sono elencate in `docs/api.md`. In breve:

- `/api/accounting/…` – `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` – `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` – `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` – la scheda di chi effettua la chiamata: `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` – la ricezione pubblica dei giustificativi (JSON, fino a 24 MB e 10 allegati per chiamata, protetta da chiave)

<a id="mobile-api"></a>
### API mobile

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) e `GET /api/mobile/stock/low`: semplici inoltri alle route qui sopra, con le stesse aree e verifiche (documentati in `docs/api.md` → Mobile-App). Un token del dispositivo non raggiunge mai `/api/hr`, quindi sul telefono i campi sensibili restano chiusi.

<a id="hooks-for-other-modules"></a>
## Hook per altri moduli

- `app.services.stripeEvents: ((app, event) => void)[]` – il modulo Stripe li richiama per gli eventi che non gestisce da solo; la contabilità li usa per accrediti, commissioni e rimborsi.
- `app.services.accounting` – usato dal lato fatture (e dai test) per avviare una registrazione di recupero; `app.services.accountingPending` / `accountingFlush` permettono ai test e allo spegnimento di attendere le operazioni in background.
- **Registro ore (pianificazione progetti) ↔ Personale**: entrambe le direzioni sono semplici hook di servizio, quindi ciascun lato si può sostituire:
  - L'area Personale **offre** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (assenze approvate e festività della regione della persona, `value` 1 o 0,5) e `app.services.absences.targetHours(locationId, userId, from, to)` → ore, oppure `null` se il login non è un dipendente.
  - L'area Personale **utilizza** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (sincrono o una promise). Se nessun modulo lo fornisce, la panoramica dell'orario di lavoro mostra solo ore previste e assenze (`tracking_connected: false`).
  - `modules/backoffice-time.ts` fa da raccordo con la pianificazione progetti: registra `workingTimeProvider` a partire da `pm_time_entries` (sola lettura, solo somme per login: note, attività e progetti non ne escono) quando quella tabella esiste e nessun altro modulo ha già registrato un provider.
- `app.services.hrBalance(locationId, employeeId, year)` – saldo ferie; `app.services.hrHolidays(year, state)` – le festività.
- `app.services.privacyErase`: contabilità, magazzino e personale registrano hook che **scollegano** un contatto cancellato invece di eliminare i record soggetti a conservazione.

<a id="self-hosting-checklist"></a>
## Checklist per il self-hosting

Nessun nuovo pacchetto e nessuna nuova variabile d'ambiente. Per ogni sub-account:

1. **Contabilità → Impostazioni:** scegli SKR03/SKR04, controlla la corrispondenza, il regime IVA, Soll/Ist e l'inizio dell'esercizio; inserisci il numero del commercialista e il numero cliente, se il commercialista usa DATEV; decidi se saltare le fatture collegate a Norman.
2. **Ricezione giustificativi (facoltativo):** indirizza un servizio di inoltro email all'URL indicato in *Impostazioni → Ricezione giustificativi* (`/hooks/<sub-account>/receipts?key=…`, JSON con `from`, `subject` e `attachments: [{ filename, content_type, content (base64) }]`, fino a 10 per email). Tieni segreta la chiave; rinnovala se è trapelata; aggiungi i mittenti consentiti.
3. **Lettura con l'IA (facoltativo):** aggiungi una connessione IA con un modello che supporta il riconoscimento immagini (Anthropic o OpenAI) in *Impostazioni → Assistente IA*. Senza, i giustificativi si inseriscono a mano. I giustificativi reali lasciano il tuo server e vanno a quel provider: indicalo nella tua informativa sulla privacy.
4. **Stripe (facoltativo):** basta il webhook Stripe esistente; assicurati che invii anche `payout.paid` e `charge.refunded` per le registrazioni sul conto transitorio.
5. **Permessi:** assegna `accounting` a chi tiene la contabilità, `inventory` al personale di magazzino, `personal` al personale HR (espressamente) e indica le poche persone che possono vedere gli stipendi in *Personale → Impostazioni*. Collega i dipendenti ai loro login, così possono richiedere le assenze.
6. **Backup:** la contabilità generale, l'archivio dei documenti (`<data dir>/acc-docs`) e i documenti del personale (`<data dir>/hr-docs`) fanno parte di ciò che va salvato; il backup del database della piattaforma copre le tabelle, non i file.
7. **Festività:** imposta la regione predefinita per ogni sub-account e per ogni dipendente per cui è diversa.

<a id="not-included"></a>
## Non incluso

Trasmissione ELSTER, conformità GoBD certificata, FinTS/EBICS (la sincronizzazione bancaria avviene via PSD2 tramite Enable Banking, in sola lettura), elaborazione delle buste paga (Lohnabrechnung), registrazione delle ore, XML dei partitari DATEV (Rechnungsdaten) e contabilità dei costi, registrazioni in più valute (il campo della valuta esiste, i valori sono in EUR), piani di ammortamento (i beni vengono registrati come acquisti) e festività locali al di sotto del livello regionale.
