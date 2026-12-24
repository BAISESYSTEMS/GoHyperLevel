[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · [Français](academy.fr.md) · [Português](academy.pt.md) · **Italiano** · [Türkçe](academy.tr.md) · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Academy: tour guidati

L'**Academy** (voce di menu *Academy*, in fondo, sopra *Impostazioni*) insegna a tutti come gestire l'azienda con l'app, direttamente nell'interfaccia vera: il tour evidenzia il campo o il pulsante, lo spiega in una o due frasi, ti dice dove cliccare o cosa scrivere, aspetta finché non l'hai fatto (o finché non premi “Avanti”) e poi prosegue, anche su più pagine se serve.

![L'Academy con un tour in corso: il primo passaggio indica la guida completa con 14 capitoli](assets/academy.png)

<a id="what-is-included"></a>
## Cosa comprende

- **Guida completa “Prendere in mano l'azienda”**: 14 capitoli per chi subentra, circa cinque ore in tutto, ogni capitolo a sé e riprendibile in qualsiasi momento: Accesso e sicurezza → Panoramica agenzia → Routine quotidiana (con i ticket e la tua dashboard personale) → Clienti e progetti (con aziende, oggetti personalizzati e proprietà) → Marketing (con il lead scoring e la dashboard di marketing) → Siti web e funnel → Corsi e community → Fatturato → Reputazione → Assistenza e supporto → IA → Impostazioni e integrazioni (con il catalogo delle integrazioni, Zapier/Make/n8n, l'importazione da HubSpot e l'app Android) → Operatività → Checklist finale.
- **Corso “Gestisci la tua azienda con HyperLevel”**: dieci lezioni per chi ha fondato un'azienda e la gestisce con l'app (configurazione dell'azienda, vendite, marketing, assistenza clienti, finanze, progetti e tempo, IA e automazione, metriche e routine settimanale, privacy e compliance, crescita), ciascuna con un compito di 10 minuti nell'interfaccia vera; ha un gruppo e badge propri nell'Academy. Versione stampata: [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (generata da `web/src/tour/content/company.ts` tramite `web/src/tour/company-course.ts`), e il manuale operativo che la accompagna: [company-playbook.md](company-playbook.md).
- **Tour dei moduli**: più di 110 tour, uno per ogni area, ciascuno con 5–15 passaggi, in dieci gruppi: Primi passi, Clienti e attività quotidiana, Marketing, Siti web, corsi e community, Fatturato, Reputazione, Assistenza e supporto, IA, Impostazioni e canali, e Agenzia e operatività. L'elenco completo con numero di passaggi e durata è nell'[appendice del manuale](handbook.md#appendix-all-module-tours) e nell'Academy stessa.
- **“?” in alto a destra**: in ogni pagina, i tour adatti proprio a quella pagina, “Continua” e la guida completa.
- **Avanzamento e badge**: salvati per ogni persona sul server: tour iniziati, tour completati (✓), ultimo passaggio. Se ricarichi la pagina, torni subito al tour in corso.
- **Azienda di prova** (solo agenzia): un sub-account separato “Azienda di prova (Academy)” con contatti inventati (e le relative aziende), opportunità, attività, un appuntamento, un modulo, un sito web, prodotti, una fattura, una campagna, un workflow, due ticket, un articolo di assistenza, l'oggetto personalizzato “Progetti” con due record, etichette di associazione e un modello di lead scoring (tutte le email sono `…@example.com`). Lì email e SMS sono impostati su “Solo salvataggio”: non viene inviato nulla. I tour con esercizi propongono all'inizio di passare a quel sub-account. L'azienda di prova si crea e si elimina nell'Academy; finché ci sei dentro, un avviso giallo in alto ti ricorda che è tutto solo un'esercitazione.
- **Passaggio di consegne** (solo agenzia): cosa è configurato e cosa manca (invio di email/SMS, dati di fatturazione, canali, telefonia, telefono nel browser, assistente IA, agente telefonico IA, Stripe, Google, chat del sito web, Social Planner, assistenza – assegnazione, casella email di supporto, centro assistenza e ticket aperti senza responsabile –, migrazione da HubSpot, white label, domini, OAuth, caselle email, Supabase, Todoist, SaaS, backup, chiavi dell'agenzia, app Android con i cellulari abbinati), **chi ha accesso** (con lo stato 2FA) e **punti aperti** (admin senza 2FA, configurazioni obbligatorie mancanti, siti web non raggiungibili, attività scadute). Legge dagli endpoint di stato esistenti: password, token e chiavi non vengono mai mostrati.
- **Manuale**: l'intera guida completa in un unico documento (*Academy → Manuale*), da stampare o da salvare con “Salva come PDF”. La stessa versione è disponibile in Markdown in [handbook.md](handbook.md) (tedesco: [handbook.de.md](handbook.de.md)); nell'app segue la lingua dell'interfaccia.
- **Guide nell'app**: alla fine di ogni tour, “Approfondisci” porta alla guida corrispondente in `docs/`, direttamente nell'app (solo dopo l'accesso; gli accessi dei clienti vedono solo le guide senza dettagli sul server).

<a id="getting-started"></a>
## Primi passi

L'Academy ti viene proposta dove serve:

- **Scheda di benvenuto “Parti in 10 minuti: avvia l'Academy”**: nella pagina iniziale (dashboard e panoramica agenzia) finché non è completato il primo tour (“Come orientarti”); nella demo sempre (tutti i visitatori condividono un unico accesso). ✕ la nasconde in questo browser. I nuovi accessi la vedono anche in cima alla finestra “Cosa vuoi fare?” della modalità semplice: “Avvia l'Academy” riprende gli obiettivi scelti e apre il tour.
- **“Impara” / “Avvia il tour”**: nelle viste vuote delle aree principali (contatti, conversazioni, calendario, moduli, siti web e funnel, workflow, campagne), nell'intestazione di dashboard, agenzia e impostazioni, e nel banner della demo (“Avvia tour guidato”). Il link avvia il tour adatto alla pagina; se non ce n'è uno, apre l'Academy.
- **Menu di aiuto “?”**: finché il primo tour non è completato, mostra “Impara: si parte in 10 minuti”.
- **Menu**: in modalità semplice, *Academy* è una delle voci fisse (accanto a dashboard, conversazioni, contatti, calendario, attività).

Dal punto di vista tecnico: `web/src/tour/learn.tsx` (piccolo, carica il motore dei tour solo al clic; per questo `Empty` ha la prop `learn`) e `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Usare l'Academy

- **Avanti / Indietro** scorrono il tour, **Salta** passa al capitolo successivo nella guida completa (altrimenti termina il tour), **✕** o **Esc** lo mettono in pausa: l'avanzamento resta salvato. Se è aperta una finestra di dialogo, Esc chiude prima quella.
- I passaggi con 👉 aspettano te: un clic, un inserimento, un cambio di pagina o un messaggio di conferma (“Salvato”). “Avanti” funziona sempre.
- **Fallo per me** in alcuni passaggi inserisce un esempio (per es. un nome): solo per inserimenti innocui, mai per inviare o eliminare.
- Sul cellulare la spiegazione compare come una barra in basso; quando serve, il tour apre il menu da sé.
- Gli accessi dei clienti vedono solo i tour e i passaggi delle aree che possono usare; i tour e i passaggi per l'agenzia sono visibili solo agli admin.

<a id="for-developers"></a>
## Per chi sviluppa

- I tour sono semplici dati in `web/src/tour/content/*.ts` (tipi in `web/src/tour/types.ts`), il motore è in `web/src/tour/engine.tsx`, la pagina in `web/src/pages/Academy.tsx`, il server in `server/modules/academy.ts`.
- Un passaggio punta a un elemento tramite `data-tour="key"` (su `Link`, `Field`, `Stat`, `Check` ed `Empty` tramite la prop `tour`). Disponibili automaticamente: `nav-<route>` (menu), `tab-<key>` (ogni scheda), `page-head` / `page-title` / `page-actions` (intestazione della pagina), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Aggiungi solo attributi, non cambiare mai il layout.
- Tipi di passaggio: `info`, `click` (prosegue dopo un clic sull'elemento), `navigate` (`to`: route; `to: 'forms/'` = qualsiasi sottopagina), `fill` (attende un valore; per un elenco a discesa, l'opzione di `demo.fill`), `wait` (`toast`, `appear` o `route`). `route` apre la pagina prima del passaggio, `optional` consente che l'elemento manchi (in tal caso lo spiega `missing`), `admin`/`perm` nascondono i passaggi, `demo` è “Fallo per me”.
- `tests/academy.test.ts` controlla che ogni destinazione esista come `data-tour` nel codice, che route e schede siano reali, che i link alle guide puntino a intestazioni esistenti e che `docs/handbook.md` / `docs/handbook.de.md` siano aggiornati (con una riga in inglese in `web/src/tour/handbook.en.ts` per ogni testo). Le pagine sono tutti i `case '…':` in `web/src/main.tsx` (anche senza voce di menu, per es. `properties`). Se i capitoli vengono rinumerati, i loro ID cambiano: una migrazione in `server/modules/academy.ts` porta con sé l'avanzamento salvato (vedi `002-journey-service-chapter`). Dopo modifiche alla guida completa, rigenera il manuale:

  ```
  npm run docs:gen
  ```

### API

| Metodo | Percorso | Scopo |
| --- | --- | --- |
| GET | `/api/academy` | Avanzamento per tour, tour in corso, azienda di prova |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}`: salva la posizione; `active` = in corso (riprende dopo il ricaricamento) |
| DELETE | `/api/academy/tours/:id` | Azzera un tour |
| DELETE | `/api/academy/active` | Nessun tour è più in corso |
| POST / DELETE | `/api/academy/sandbox` | Crea (con dati demo) / elimina l'azienda di prova: solo admin |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Guide da `docs/` (tutte per gli admin, una selezione per gli accessi dei clienti) |
