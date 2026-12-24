[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · **Italiano** · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Manuale: subentrare nell'azienda con HyperLevel

Questo manuale è la versione stampata della guida completa **“Subentrare nell'azienda”** dell'**Academy** (la voce di menu *Academy* in HyperLevel). In 14 capitoli accompagna chi subentra attraverso tutto ciò che serve per gestire l'azienda: dall'accesso sicuro alla routine quotidiana fino alla gestione del server. In totale richiede circa 5 ore; ogni capitolo si può fare da solo e riprendere più tardi.

> Il modo migliore è fare i capitoli direttamente nell'app: lì il tour evidenzia ogni campo e ogni pulsante, lo spiega e aspetta finché non l'hai provato. Per esercitarti, l'Academy può creare, se vuoi, un'**azienda di prova** con clienti inventati: lì non si rompe nulla e non viene inviato niente.

**Indice**

1. [Accesso e sicurezza](#capitolo-1-accesso-e-sicurezza) – Password, accesso a due fattori, dispositivi, chi ha accesso e dove stanno le credenziali (mai in chiaro).
2. [Panoramica agenzia](#capitolo-2-panoramica-agenzia) – Progetti e clienti, il selettore progetti, Ctrl+K e le sessioni Claude di ogni progetto.
3. [Routine quotidiana](#capitolo-3-routine-quotidiana) – Il giro di 15 minuti di ogni mattina: posta in arrivo (incl. WhatsApp e chiamate), attività, appuntamenti, pipeline, ticket e la tua dashboard.
4. [Clienti e progetti](#capitolo-4-clienti-e-progetti) – Schede di contatti e aziende, oggetti personalizzati e proprietà, scheda progetto, monitoraggio dei siti web, documenti e artefatti Claude.
5. [Marketing](#capitolo-5-marketing) – Campagne con il designer di email, Social Planner, workflow, attribuzione, affiliati, pubblicità, lead scoring e report di marketing.
6. [Siti web e funnel](#capitolo-6-siti-web-e-funnel) – Builder di pagine, blog, test A/B, moduli, prenotazione da calendario e domini personalizzati.
7. [Corsi e community](#capitolo-7-corsi-e-community) – Corsi online, area membri e gruppi della community: accesso, moderazione, membri.
8. [Fatturato](#capitolo-8-fatturato) – Fatture e preventivi, Stripe, prodotti e link di acquisto, contabilità con Norman, contratti.
9. [Reputazione](#capitolo-9-reputazione) – Raccogliere recensioni, collegare il profilo Google, rispondere alle recensioni.
10. [Assistenza e supporto](#capitolo-10-assistenza-e-supporto) – Ticket e SLA, assegnazione, casella di supporto, knowledge base, soddisfazione (CSAT/NPS) e clienti a rischio nell'health score.
11. [IA](#capitolo-11-ia) – Assistente IA nella posta in arrivo e nella chat, agente telefonico IA e gli strumenti Claude (MCP).
12. [Impostazioni e integrazioni](#capitolo-12-impostazioni-e-integrazioni) – Canali, telefonia, Stripe, catalogo integrazioni, Zapier/Make/n8n, importazione da HubSpot, OAuth, Todoist, Supabase, app Android, SaaS, white label, domini, snapshot.
13. [Gestione](#capitolo-13-gestione) – Backup, registro, la routine settimanale sulle risorse del server e cosa fare quando un sito web è giù.
14. [Checklist finale](#capitolo-14-checklist-finale) – Spunta tutto: accessi, invio, pagamenti, backup, siti web, automazioni. A quel punto il passaggio di consegne è completo.

---

## Capitolo 1: Accesso e sicurezza

Password, accesso a due fattori, dispositivi, chi ha accesso e dove stanno le credenziali (mai in chiaro). *(circa 20 minuti)*

1. **Ti diamo il benvenuto nel passaggio di consegne** – Questa guida ti accompagna in 14 capitoli attraverso tutto ciò che ti serve per gestire l'azienda con HyperLevel. Ogni capitolo dura 10–35 minuti. Puoi mettere in pausa in qualsiasi momento con ✕: nell'Academy si riprende esattamente da qui.
2. **Regola di base per le credenziali** – Password, chiavi API e token vanno in un **gestore di password** (ad es. 1Password o Bitwarden), mai in note, email, chat o nella scheda progetto. HyperLevel non mostra mai più i secret salvati, solo “salvato”.
3. **La tua password** *(Impostazioni → Il mio account)* – Hai ricevuto la password da un'altra persona? Allora cambiala subito: lunga, unica, dal gestore di password.
4. **Attiva l'accesso a due fattori** – Con la 2FA una password rubata non basta più. All'accesso HyperLevel chiede anche un codice di 6 cifre della tua app di autenticazione. – *Come fare:* Clicca su **Configura 2FA**, scansiona il codice QR con l'app e inserisci il codice.
5. **Metti al sicuro i codici di backup** – Dopo l'attivazione compaiono i codici di backup. Salvali nel gestore di password o stampali: servono se perdi il cellulare.
6. **Dispositivi connessi** – In un passaggio di consegne: disconnetti tutti gli altri dispositivi. Dopo resterai connesso solo tu.
7. **Chi ha accesso?** *(Impostazioni → Team)* – Elimina gli accessi degli ex collaboratori e controlla chi è **Admin**. Ogni admin dovrebbe avere il simbolo verde 2FA; altrimenti usa “Reimposta 2FA” e fagliela configurare di nuovo.
8. **Stato del passaggio di consegne** *(Academy)* – Qui vedi a colpo d'occhio chi è ancora senza 2FA, cosa è configurato e cosa manca. Ci torneremo alla fine.
9. **Chiavi per Claude & co.** *(Agenzia → API e MCP)* – Le chiavi dell'agenzia consentono a Claude (MCP) e ad altri programmi di accedere. Elimina quelle sconosciute o vecchie; quelle nuove vengono mostrate una sola volta: mettile subito nel gestore di password.
10. **Chiavi API del sub-account** *(Impostazioni → API e webhook)* – Lo stesso per ogni sub-account: elimina ciò che non conosci. “Ultimo uso” mostra cosa serve ancora.
11. **Account al di fuori di HyperLevel** – Elenca tutti gli account che appartengono all'azienda: provider del dominio, server (ad es. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, casella email. Per ciascuno: credenziali nel gestore di password, 2FA attiva, email di fatturazione e di contatto aggiornate.

**Cosa hai imparato:**

- Dove vanno le credenziali: nel gestore di password, mai in note o email
- Proteggere il proprio accesso con 2FA e codici di backup
- Disconnettere i dispositivi estranei
- Controllare accessi, admin e chiavi

Per saperne di più: [Funzioni: sicurezza](../README.md#features)

---

## Capitolo 2: Panoramica agenzia

Progetti e clienti, il selettore progetti, Ctrl+K e le sessioni Claude di ogni progetto. *(circa 15 minuti)*

1. **Tutti i progetti** *(Agenzia → Progetti)* – Ogni card è un progetto o un cliente (sub-account), con stato, raggiungibilità del sito web, opportunità aperte, attività e posta. Con un clic ci entri.
2. **Il tuo progetto** *(Progetto)* – Ogni progetto ha una scheda: di cosa si tratta, come va, dove si trova ogni cosa.
3. **Selettore progetti** – In alto a sinistra passi da un progetto all'altro, con ricerca. Quelli usati di recente stanno in cima.
4. **Ctrl+K** – La barra dei comandi trova progetti, pagine, documenti e sessioni Claude. – *Come fare:* Clicca su **Vai** o premi Ctrl+K.
5. **Provalo** – Digita il nome di un progetto e premi Invio. Esc chiude la barra.
6. **Sessioni Claude** – Per molti progetti c'è una sessione Claude (claude.ai/code) in cui si lavora al progetto. Il link è qui e nel pulsante Claude: così prendi in mano anche lo sviluppo in corso.
7. **Documenti e artefatti** – Report, bozze di progetto e artefatti Claude del progetto. Leggili una volta quando subentri.
8. **Clienti** *(Agenzia → Clienti)* – Tutti i clienti con contatti, siti web e accessi. Qui crei anche i nuovi clienti.
9. **Su tutti i progetti** *(Agenzia → Progetti)* – Contatti, opportunità, attività e documenti ci sono anche a livello di tutti i progetti: comodo per la panoramica del mattino.
10. **L'aiuto c'è sempre** – Se su una pagina non sai come andare avanti, clicca in alto a destra sul **?**: da lì parte il tour adatto.

**Cosa hai imparato:**

- Trovare tutti i progetti e i clienti
- Spostarsi in fretta con il selettore progetti e Ctrl+K
- Dove si trovano le sessioni Claude e i documenti di un progetto
- Usare le liste su tutti i progetti

Per saperne di più: [Come agenzia](../README.md#features)

---

## Capitolo 3: Routine quotidiana

Il giro di 15 minuti di ogni mattina: posta in arrivo (incl. WhatsApp e chiamate), attività, appuntamenti, pipeline, ticket e la tua dashboard. *(circa 20 minuti)*

1. **Il giro del mattino** – Ogni mattina lo stesso giro, circa 15 minuti: 1. Dashboard, 2. Posta in arrivo, 3. chiamate perse, 4. attività, 5. appuntamenti, 6. pipeline e, se fate assistenza clienti: 7. ticket. Con più progetti: prima la panoramica agenzia.
2. **1. Dashboard** *(Dashboard)* – Basta uno sguardo: nuovi contatti, messaggi, appuntamenti, fatturato. Numeri insoliti? Approfondisci.
3. **2. Posta in arrivo: solo le novità** *(Conversazioni)* – Email, SMS, WhatsApp, Messenger, Instagram, chat e chiamate arrivano tutte qui. – *Come fare:* Clicca su **Nuovo**.
4. **Smaltisci la posta** – Dall'alto in basso: apri, rispondi o salva come attività. In “Bozze” attendono la tua approvazione le risposte dell'assistente IA e le bozze di email importate.
5. **Rispondi** – In fondo alla cronologia scegli il canale e scrivi. Per WhatsApp vale la finestra di 24 ore: dopo, solo con un modello.
6. **3. Chiamate perse** *(Chiamate)* – Chi ha chiamato senza trovare nessuno, con la segreteria da ascoltare. – *Come fare:* Clicca su **Perse**.
7. **Richiama** – “Richiama” fa squillare prima te (cellulare o browser) e poi ti collega.
8. **4. Attività** *(Attività)* – Cosa scade oggi, cosa è scaduto (rosso)? Spunta quelle completate, crea le nuove con una data.
9. **5. Appuntamenti** *(Calendario)* – I prossimi appuntamenti. Dopo un appuntamento imposta lo stato (presente / assente): conta per la dashboard e può avviare workflow.
10. **6. Pipeline** *(Opportunità)* – Fai avanzare le opportunità, aggiorna i valori, segna quelle vinte e quelle perse. Una pipeline curata è la tua previsione di fatturato.
11. **7. Ticket** *(Ticket)* – Fate supporto? Usa “Ordina per SLA” e filtra per “Non assegnato”: ciò che è a rischio viene per primo. Di più nel capitolo “Assistenza e supporto”.
12. **La tua dashboard del mattino** *(Report)* – In **Report** crei con un clic una dashboard da un modello (ad es. “Vendite” o “Attività”) e con “Via email” te la fai inviare ogni mattina.
13. **Tutti i progetti insieme** *(Agenzia → Attività)* – Con più progetti: Agenzia → Attività mostra tutte le attività aperte di tutti i progetti, prima quelle scadute.
14. **Consiglio: push sul cellulare** *(Impostazioni → Il mio account)* – Attiva le notifiche push, così non devi controllare di continuo: nuovi messaggi, attività in scadenza, pagamenti.

**Cosa hai imparato:**

- L'ordine fisso del giro del mattino
- Smaltire messaggi non letti e chiamate perse
- Tenere d'occhio attività e appuntamenti
- Curare la pipeline
- Usare una propria dashboard in Report

Per saperne di più: [Funzioni in breve](../README.md#features)

---

## Capitolo 4: Clienti e progetti

Schede di contatti e aziende, oggetti personalizzati e proprietà, scheda progetto, monitoraggio dei siti web, documenti e artefatti Claude. *(circa 25 minuti)*

1. **Trovare un cliente** *(Contatti)* – Nome, email, telefono o azienda: la ricerca trova tutto. – *Come fare:* Cerca un cliente, ad es. “Anna”.
2. **Apri** – Un clic sulla riga apre la scheda del contatto con tutti i dati e la cronologia. – *Come fare:* Clicca su un contatto.
3. **La scheda** – Tutti i dati, campi personalizzati, tag, “Non disturbare” e azioni: chiamare, richiedere una recensione, scrivere una fattura.
4. **La cronologia** – Tutto ciò che è successo con il cliente: messaggi, appuntamenti, moduli, acquisti, note, attività. Per i clienti importanti, leggi tutto una volta.
5. **Tag** – I tag controllano newsletter, workflow e accessi ai corsi. Cambiali con attenzione: un tag rimosso può ad es. togliere l'accesso a un corso.
6. **Aziende** *(Aziende)* – I contatti appartengono alle aziende, automaticamente tramite il campo “Azienda” o il dominio email. La pagina dell'azienda mostra tutti i suoi contatti, opportunità, ticket e attività.
7. **Aziende duplicate** – Dopo un subentro le aziende sono spesso doppie (“Esempio S.r.l.” e “Esempio”). Cerca il nome e uniscile nella pagina dell'azienda con “Unisci”.
8. **Oggetti personalizzati** *(Oggetti)* – Ci sono oggetti personalizzati come progetti, contratti o veicoli? Si trovano qui e nella barra laterale, con record e collegamenti a contatti e aziende.
9. **La scheda progetto** *(Progetto)* – Di che progetto si tratta, quali obiettivi, quali link, quali server? Tienila aggiornata: è la memoria dell'azienda.
10. **Monitoraggio sito web** – Verde = il sito web risponde. Il controllo avviene ogni 10 minuti; in caso di disservizio arriva un avviso.
11. **Inserisci il sito web** – Se manca l'indirizzo, anche il monitoraggio è disattivato.
12. **Documenti e artefatti** – Bozze di progetto, report e artefatti Claude. Claude salva i report direttamente qui tramite gli strumenti MCP.
13. **Tutti i documenti** *(Agenzia → Documenti)* – Tutti i documenti di tutti i progetti in un unico posto, reperibili anche con Ctrl+K.
14. **Proprietà** *(Proprietà)* – Ti manca un'informazione (ad es. “Fine contratto”)? In Proprietà crei campi personalizzati per contatti, aziende, opportunità e oggetti personalizzati, in gruppi e con testo di aiuto.

**Cosa hai imparato:**

- Trovare un cliente e vedere tutto su di lui
- Usare tag e note in modo sensato
- Aziende, oggetti personalizzati e proprietà
- Tenere aggiornata la scheda progetto
- Monitoraggio sito web, documenti e artefatti Claude

Per saperne di più: [Funzioni: contatti e progetti](../README.md#features)

---

## Capitolo 5: Marketing

Campagne con il designer di email, Social Planner, workflow, attribuzione, affiliati, pubblicità, lead scoring e report di marketing. *(circa 30 minuti)*

1. **Cosa è in corso adesso?** – Quando subentri, guarda prima cosa succede in automatico: workflow attivi, campagne programmate, post social programmati. Prima capisci, poi modifica.
2. **Campagne** *(Campagne)* – Newsletter via email o SMS. Le campagne programmate partono da sole: controlla che siano ancora adatte.
3. **Modelli e designer** – I modelli sono usati dalla posta in arrivo e da ogni workflow. Si creano con il designer di email (ha un suo tour).
4. **Automazioni** *(Automazioni)* – I workflow girano in background, ad es. email di benvenuto, promemoria, “Chiamata persa → SMS”. Lo stato “attivo” significa che è davvero in funzione.
5. **Controlla la lista** – Apri una volta ogni workflow attivo: trigger, passaggi, cronologia. Ciò che non serve più a nessuno, mettilo in pausa invece di eliminarlo.
6. **Social Planner** *(Social Planner)* – Post programmati per Instagram, Facebook, LinkedIn & co. nel calendario mensile.
7. **Da dove arrivano i clienti?** *(Attribuzione → Report)* – L'attribuzione mostra lead, opportunità e fatturato per fonte, campagna o funnel, senza alcun tracciamento di terze parti.
8. **Pubblicità** – Se sono collegati Meta Ads o Google Ads: costo per lead e fatturato per ogni euro di pubblicità, campagna per campagna. Così vedi quale annuncio rende.
9. **Affiliati** *(Affiliati)* – I partner che ti consigliano ricevono una provvigione. Una volta al mese: approva e versa le provvigioni.
10. **Lead scoring** *(Lead scoring)* – I punti per proprietà adatte e interazioni mostrano chi è pronto a comprare. Da una soglia come MQL o SQL un workflow può avvisare il team vendite: controlla che regole e soglie siano ancora giuste.
11. **Dashboard marketing** *(Report → Modelli)* – Il modello “Marketing” mostra nuovi lead, Lead → opportunità, lead per fonte e rendimento campagne: con un clic diventa una tua dashboard.
12. **Approfondire** – Per ogni area c'è un tour del modulo con esercizi: Campagne, Designer di email, Workflow, “Webhook ricevuto”, Social Planner, Attribuzione, Affiliati, Lead scoring e Report.

**Cosa hai imparato:**

- Cosa è in corso tra campagne e workflow
- Dove si creano newsletter e modelli
- Programmare i post social
- Da dove arrivano i clienti e quanto costa la pubblicità
- Quali lead sono pronti a comprare (lead scoring)

Per saperne di più: [Attribuzione, affiliati e pubblicità](growth.md)

---

## Capitolo 6: Siti web e funnel

Builder di pagine, blog, test A/B, moduli, prenotazione da calendario e domini personalizzati. *(circa 30 minuti)*

1. **Tutte le pagine** *(Funnel e siti web)* – Funnel (sequenze come iscrizione → grazie) e siti web completi. Ogni card mostra visualizzazioni e dominio.
2. **La lista** – Apri una volta ogni sito web e clicca su “Live ↗”: sembra tutto a posto, le note legali (Impressum) e l'informativa sulla privacy sono corrette?
3. **Modifica** – Le pagine sono fatte di blocchi (hero, testo, immagine, modulo, calendario, FAQ, prezzi…) con anteprima in tempo reale. Il tour “Funnel e siti web” lo mostra passo per passo.
4. **Blog** – Ogni sito web ha un blog (scheda “Blog” nell'editor). I post si possono programmare; Claude può scrivere le bozze.
5. **Test A/B** – Per ogni pagina puoi testare due versioni l'una contro l'altra (scheda “Test A/B”) e mettere online la vincente con un clic.
6. **Moduli** *(Moduli e sondaggi)* – Moduli e sondaggi creano contatti e avviano workflow. In “Moduli inviati” vedi tutto ciò che è arrivato.
7. **Lista moduli** – Tieni d'occhio i moduli inviati: se non arriva più nulla, forse un modulo è guasto o è sparito dal sito web.
8. **Prenotazione online** *(Calendario)* – I calendari hanno una pagina di prenotazione pubblica. – *Come fare:* Clicca su **Calendario**.
9. **Link di prenotazione** – Questo link si trova su siti web, nelle email e nell'agente telefonico IA. Non cambiarlo alla leggera.
10. **Domini** *(Agenzia → Domini)* – Domini personalizzati: record A presso il provider del dominio che punta al server, HTTPS arriva da sé. Importante: rinnova i domini per tempo!

**Cosa hai imparato:**

- Quali siti web e funnel ci sono e come si modificano
- Dove si trovano blog e test A/B
- Moduli e pagine di prenotazione
- Come funzionano i domini

Per saperne di più: [Blog e corsi](courses.md)

---

## Capitolo 7: Corsi e community

Corsi online, area membri e gruppi della community: accesso, moderazione, membri. *(circa 15 minuti)*

1. **Corsi** *(Corsi)* – Corsi con moduli e lezioni. I membri studiano nell'area membri, senza password: ricevono un link di accesso via email.
2. **Lista corsi** – Stato, lezioni, partecipanti. Apri un corso per vedere contenuto, partecipanti e accesso.
3. **Area membri** – Indirizzo e aspetto dell'area membri. Senza un invio email funzionante i link di accesso non arrivano!
4. **Come si ottiene l'accesso** – Tramite tag (ad es. kauf:kurs), con l'acquisto di un prodotto, tramite workflow o a mano. Se il tag viene rimosso, l'accesso sparisce.
5. **Community** *(Community)* – Gruppi con canali, post, eventi e classifica nell'area membri.
6. **Moderazione** – Controlla regolarmente le segnalazioni: nascondi o elimina post, oppure blocca membri. I post come team li scrivi nel gruppo.

**Cosa hai imparato:**

- Come sono strutturati i corsi e come i membri ottengono l'accesso
- L'area membri (accesso con link via email)
- Gruppi della community e moderazione

Per saperne di più: [Community](community.md)

---

## Capitolo 8: Fatturato

Fatture e preventivi, Stripe, prodotti e link di acquisto, contabilità con Norman, contratti. *(circa 30 minuti)*

1. **Fatture** *(Fatture e preventivi)* – In alto: quanto è in sospeso e quanto è stato pagato. Una volta alla settimana: sollecita le fatture scadute.
2. **La lista** – Stato per ogni fattura. Un badge blu **Norman** significa che la fattura è già in contabilità.
3. **Preventivi e abbonamenti** – Il cliente può accettare i preventivi online. Gli abbonamenti sono fatture che si ripetono automaticamente: controlla che debbano essere tutti ancora attivi.
4. **Dati di fatturazione** *(Impostazioni → Fatture)* – Numerazione, IVA (USt), termini di pagamento e, molto importante: coordinate bancarie e codice fiscale. Se il conto cambia, aggiornalo qui.
5. **Stripe** *(Impostazioni → Stripe)* – Con Stripe i clienti pagano con carta, SEPA o Apple/Google Pay. “Live” significa soldi veri, “Modalità test” no.
6. **Verifica il webhook** – Se qui c'è scritto “mancante”, i pagamenti non vengono registrati automaticamente. Le istruzioni sono subito sotto.
7. **Prodotti e link di acquisto** *(Prodotti)* – Servizi con prezzi. Con Stripe ogni prodotto ha un link di acquisto (/buy/…), con order bump, upsell e codici sconto facoltativi.
8. **Contabilità con Norman** – Claude trasferisce le fatture pagate in Norman (contabilità) tramite gli strumenti MCP, giustificativo incluso. Se ne occupano la sessione Claude o il tuo commercialista; controlla ogni mese che tutte le fatture abbiano il badge Norman.
9. **Contratti** *(Contratti)* – Contratti da modelli, firmati online, con checksum e registro. Puoi stampare in PDF i contratti firmati in qualsiasi momento.

**Cosa hai imparato:**

- Tenere d'occhio fatture in sospeso e pagate
- Controllare dati di fatturazione e Stripe
- Prodotti, link di acquisto e abbonamenti
- Come le fatture arrivano in contabilità (Norman)
- Far firmare i contratti online

Per saperne di più: [Stripe e pagamenti](stripe.md)

---

## Capitolo 9: Reputazione

Raccogliere recensioni, collegare il profilo Google, rispondere alle recensioni. *(circa 10 minuti)*

1. **Recensioni** *(Recensioni)* – Media e distribuzione. L'obiettivo: nuove recensioni con regolarità, sono l'argomento di vendita più forte.
2. **Richieste** – Invia una richiesta dopo ogni incarico concluso, meglio in automatico tramite workflow dopo l'appuntamento.
3. **Google** – Le nuove recensioni Google compaiono qui. Rispondi a tutte, anche a quelle negative, con cortesia e in modo obiettivo.
4. **Widget** – Il widget delle recensioni mostra le buone recensioni sul sito web. È installato? Altrimenti copia il codice e inseriscilo nel sito web.
5. **Collega il profilo Google** *(Impostazioni → Recensioni)* – Con il profilo dell'attività collegato rispondi direttamente da HyperLevel e pubblichi post su Google.

**Cosa hai imparato:**

- Inviare richieste di recensione
- Leggere le recensioni Google e rispondere
- Il widget delle recensioni

Per saperne di più: [Recensioni Google](self-hosting.md#google-reviews)

---

## Capitolo 10: Assistenza e supporto

Ticket e SLA, assegnazione, casella di supporto, knowledge base, soddisfazione (CSAT/NPS) e clienti a rischio nell'health score. *(circa 20 minuti)*

1. **L'assistenza in breve** – Se l'azienda fa assistenza clienti, passa per i ticket: ogni richiesta ha un numero, un responsabile e una scadenza. Quando subentri, chiarisci prima: chi gestisce i ticket e quali tempi sono stati promessi ai clienti?
2. **Ticket aperti** *(Ticket)* – Filtra per “Non assegnato” e “SLA: Superato”. Ciò che compare lì è il problema più urgente: distribuiscilo per primo.
3. **La lista** – Un clic apre il ticket con cronologia, risposte, note interne, SLA e soddisfazione. Il tour “Ticket” mostra tutto passo per passo.
4. **Panoramica** *(Ticket → Panoramica)* – Percentuali SLA, tempi di risposta e di risoluzione, CSAT e NPS delle ultime settimane: così vedi come sta andando l'assistenza.
5. **Carico di lavoro** *(Ticket → Carico di lavoro)* – Chi ha quanti ticket aperti, urgenti e scaduti? Se qualcuno è sovraccarico o lascia l'azienda, qui ridistribuisci.
6. **SLA e assegnazione** *(Impostazioni → Assistenza)* – Quali scadenze valgono per ogni priorità e contano solo gli orari di apertura? In “Team e assegnazione” è indicato chi riceve i nuovi ticket: controlla se ex collaboratori sono ancora nei team.
7. **Casella di supporto** – In “Email → ticket” è indicato quali email diventano ticket. Anche l'inoltro presso il provider email (ad es. support@…) va nella lista degli account.
8. **Knowledge base** *(Knowledge base)* – Articoli di assistenza per il centro assistenza pubblico: sono utili anche per rispondere e per l'assistente IA. Rivedi per primi gli articoli superati (prezzi, procedure).
9. **Soddisfazione** *(Sondaggi → Soddisfazione (CSAT))* – Dopo ogni ticket risolto il cliente valuta con 1–5 smiley. Leggi le valutazioni negative delle ultime settimane e, se serve, richiama.
10. **Clienti a rischio** *(Contatti)* – L'health score riassume ticket, recensioni, attività, fatture in sospeso e opportunità in un semaforo. Filtra per “critico”: sono i clienti da chiamare per primi dopo il passaggio di consegne.

**Cosa hai imparato:**

- Dove arrivano le richieste dei clienti e chi le gestisce
- Controllare scadenze SLA, team e assegnazione
- Tenere aggiornati knowledge base e centro assistenza
- Misurare la soddisfazione e riconoscere i clienti a rischio

Per saperne di più: [Assistenza: ticket, SLA e altro](helpdesk.md)

---

## Capitolo 11: IA

Assistente IA nella posta in arrivo e nella chat, agente telefonico IA e gli strumenti Claude (MCP). *(circa 20 minuti)*

1. **Assistente IA** *(Impostazioni → Assistente IA)* – Claude propone risposte nella posta in arrivo, riassume e può rispondere nella chat del sito web. In alto: attivo/disattivato, modello, consumo.
2. **Chiave e costi** – La chiave Anthropic passa per un account Anthropic dell'azienda: controlla a chi appartiene e dove va la fattura.
3. **Tenere aggiornate le conoscenze** – Se cambiano prezzi, servizi o orari di apertura, aggiornali qui, altrimenti l'assistente racconta cose superate.
4. **Nella posta in arrivo** *(Conversazioni)* – I suggerimenti compaiono accanto alla cronologia. Nulla viene mai inviato automaticamente.
5. **Agente telefonico IA** *(Impostazioni → Telefonia)* – Risponde alle chiamate, prenota appuntamenti e prende messaggi. Dopo ogni chiamata trovi un riepilogo sul contatto.
6. **Strumenti Claude (MCP)** *(Agenzia → API e MCP)* – Tramite MCP Claude lavora direttamente con HyperLevel: contatti, opportunità, posta in arrivo, bozze del blog, report, contabilità. Ogni modifica è nel registro.
7. **Sessioni Claude** – Lo sviluppo e i compiti più grandi si svolgono nelle sessioni Claude di ogni progetto (Progetto → Sessioni Claude). Lì trovi anche a cosa si è lavorato per ultimo.

**Cosa hai imparato:**

- Cosa può fare l'assistente IA e cosa no
- Curare conoscenze e limite
- Come lavora l'agente telefonico IA
- Come Claude lavora con l'azienda tramite MCP

Per saperne di più: [Assistente IA](ai-assistant.md)

---

## Capitolo 12: Impostazioni e integrazioni

Canali, telefonia, Stripe, catalogo integrazioni, Zapier/Make/n8n, importazione da HubSpot, OAuth, Todoist, Supabase, app Android, SaaS, white label, domini, snapshot. *(circa 45 minuti, solo per l'agenzia)*

1. **Una parola sui secret** – In tutte le impostazioni vale: password, token e chiavi salvati non vengono mai più mostrati. Se devi cambiarne uno, inserisci semplicemente quello nuovo: quello vecchio non serve.
2. **Dati aziendali** *(Impostazioni → Azienda)* – Nome, indirizzo, telefono, email per le notifiche al team: in un passaggio di consegne di solito è la prima cosa che cambia.
3. **Invio email** *(Impostazioni → Email e SMS)* – “Solo salvataggio” significa che non parte nessuna email. Controlla che SMTP sia configurato e inviati un messaggio di prova.
4. **Canali** *(Impostazioni → Canali)* – WhatsApp, Messenger e Instagram tramite l'app Meta. I token appartengono a un utente di sistema nel Meta Business Manager dell'azienda.
5. **Telefonia** *(Impostazioni → Telefonia)* – Accesso e numero Twilio, inoltro, segreteria, telefono nel browser e agente telefonico IA.
6. **Stripe** *(Impostazioni → Stripe)* – L'account Stripe del sub-account. L'accesso alla dashboard Stripe va nel gestore di password.
7. **Catalogo integrazioni** *(App)* – Il catalogo mostra per ogni sub-account quali integrazioni sono configurate, incomplete o ancora da fare, con accesso diretto all'impostazione. Ideale come checklist quando subentri.
8. **Zapier, Make e n8n** *(Impostazioni → API e webhook)* – Quali strumenti di automazione sono collegati al sistema? Ogni sottoscrizione mostra fonte e ultima risposta. Metti in pausa ciò che non conosci e chiarisci di chi è l'account Zapier, Make o n8n.
9. **Migrazione da HubSpot** *(Impostazioni → Importazione)* – L'azienda arriva da HubSpot (o GoHighLevel)? Qui trasferisci i dati, con simulazione e ripetibile più volte. Dopo disconnetti di nuovo il token HubSpot.
10. **Google e Microsoft** *(Agenzia → Integrazioni)* – Le app OAuth dell'agenzia per la sincronizzazione del calendario e il profilo Google. Appartengono a un account Google Cloud o Microsoft dell'azienda.
11. **Caselle email** – Sincronizzazione IMAP delle caselle email, con regole su quale email va in quale progetto.
12. **Todoist** – Sincronizzazione delle attività con Todoist: usa l'account Todoist il cui token è salvato qui. Se cambia: inserisci il nuovo token.
13. **Mirror Supabase** – Replica i dati in un database Supabase per altri progetti. Non lo usi? Lascialo semplicemente disattivato.
14. **App per il cellulare** *(Impostazioni → Il mio account)* – L'app Android porta posta in arrivo, attività, numeri e widget sul cellulare (codice QR in “Vai all'app”, cellulari associati in “Dispositivi (app)”: disconnetti quelli estranei). Su iPhone e iPad HyperLevel funziona come web app dalla schermata Home, con notifiche e numero sull'icona.
15. **Modalità SaaS** *(Agenzia → SaaS)* – Vende HyperLevel ai clienti in abbonamento, con lo Stripe dell'agenzia. Controlla gli abbonamenti dei clienti in corso.
16. **White label** *(Agenzia → White label)* – Nome, logo, colore, testi di accesso ed **Email dell'assistenza**: quando subentri, è meglio che la cambi con la tua.
17. **Domini** *(Agenzia → Domini)* – Tutti i domini con il loro stato. I domini stessi sono presso il provider del dominio: segna le scadenze nel calendario!
18. **Snapshot** *(Agenzia → Snapshot)* – Pacchetti di partenza per nuovi clienti. Esporta una volta come file i tuoi snapshot più importanti: è anche un backup dei tuoi modelli.

**Cosa hai imparato:**

- Quali integrazioni ci sono e dove si impostano
- Che i secret non vengono mai più mostrati, solo sostituiti
- Controllare strumenti di automazione, importazioni e cellulari associati
- Impostazioni a livello di agenzia: white label, domini, SaaS, snapshot

Per saperne di più: [Gestione e integrazioni](self-hosting.md)

---

## Capitolo 13: Gestione

Backup, registro, la routine settimanale sulle risorse del server e cosa fare quando un sito web è giù. *(circa 20 minuti, solo per l'agenzia)*

1. **Backup** *(Impostazioni → Sub-account)* – Automatici ogni giorno, gli ultimi 14 restano sul server. Scaricane uno adesso e conservalo in un secondo posto; ripeti ogni mese. – *Come fare:* Clicca su **Scarica ora**.
2. **Cosa c'è nel backup** – L'intero database (tutti i sub-account, contatti, fatture…). Immagini e file caricati si trovano inoltre nella cartella dati del server: ne fa il backup anche il provider del server.
3. **Il registro** *(Agenzia → Registro)* – Ogni modifica con data e ora, persona e canale (interfaccia, API, MCP). Se qualcosa è cambiato “da solo”, qui trovi la causa.
4. **Routine settimanale del server** – Una volta alla settimana (10 minuti): 1) L'ultimo backup è di oggi? 2) Tutti i siti web sono verdi? 3) Nel pannello del server (ad es. Hostinger → VPS) controlla CPU, memoria RAM e spazio su disco: oltre l'80% di disco occupato significa ripulire vecchi backup/log o passare a un pacchetto più grande. 4) Ci sono avvisi dal provider del dominio o del server?
5. **Sito web giù: passaggio 1** *(Agenzia → Progetti)* – Un punto rosso significa che il sito web non risponde. Aprilo tu nel browser (anche dal cellulare senza Wi-Fi): forse è stata solo una cosa breve.
6. **Sito web giù: passaggio 2** – Se continua: controlla presso il provider del dominio che il dominio sia pagato e che il record A punti al server. Poi verifica nel pannello del server che il server sia in funzione; se serve, riavvialo.
7. **Sito web giù: passaggio 3** – Se non basta: apri la sessione Claude del progetto (Ctrl+K → “Claude:…”) e descrivi cosa vedi. Informa brevemente i clienti, con onestà e indicando i tempi.
8. **Avvisi sul cellulare** *(Impostazioni → Il mio account)* – Con le notifiche push sai subito quando un sito web va giù e quando torna a funzionare.
9. **Aggiornamenti** – Le nuove versioni di HyperLevel vengono installate da uno sviluppatore o da Claude (vedi la sessione Claude). Prima fai sempre un backup; le modifiche al database avvengono automaticamente all'avvio.

**Cosa hai imparato:**

- Scaricare i backup e conservarli al sicuro
- Ricostruire nel registro chi ha modificato cosa
- La routine settimanale del server
- Il piano di emergenza quando un sito web è giù

Per saperne di più: [Backup](backups.md)

---

## Capitolo 14: Checklist finale

Spunta tutto: accessi, invio, pagamenti, backup, siti web, automazioni. A quel punto il passaggio di consegne è completo. *(circa 15 minuti, solo per l'agenzia)*

1. **Lo stato del passaggio di consegne** *(Academy)* – Scorri i punti aperti dall'alto in basso. Ogni punto ha un link al posto in cui si risolve.
2. **☐ Accessi** – Tutte le password nel gestore di password, 2FA per tutti gli admin, vecchi accessi, chiavi e cellulari estranei (dispositivi dell'app) rimossi, account presso i provider di domini, server, pagamenti e IA intestati a te.
3. **☐ Invio** – Invio email configurato e verificato con un messaggio di prova; anche SMS/WhatsApp, se li usate.
4. **☐ Soldi** – Coordinate bancarie e codice fiscale sulle fatture corretti, webhook Stripe configurato, abbonamenti controllati, contabilità (Norman) aggiornata.
5. **☐ Sicurezza operativa** – Un backup è conservato fuori sede, tutti i siti web sono verdi, i domini rinnovati, la routine settimanale del server è in calendario.
6. **☐ Automatismi** – Conosci tutti i workflow attivi, le campagne e i post programmati, i report via email e le sottoscrizioni di Zapier, Make o n8n. Ciò che non va più bene è in pausa.
7. **☐ Assistenza** – I ticket aperti sono assegnati, obiettivi SLA e team sono corretti, la casella di supporto inoltra a HyperLevel e gli articoli di assistenza sono aggiornati.
8. **☐ Clienti e team** – Email dell'assistenza e mittente cambiati con i tuoi, team informato, clienti più importanti contattati di persona.
9. **Il manuale** *(Academy → Manuale)* – Stampa il manuale o salvalo in PDF, per il raccoglitore in ufficio.
10. **Ce l'hai fatta!** *(Academy)* – Ora l'azienda è nelle tue mani. 🎉 I tour dei moduli restano da consultare e il **?** in alto a destra aiuta su ogni pagina.

**Cosa hai imparato:**

- Tutti gli accessi sono tuoi e al sicuro
- Invio, pagamenti e backup funzionano
- Sai cosa succede in automatico e dove controllare
- Il manuale stampato è pronto

Per saperne di più: [Manuale](handbook.md)

---

## Appendice: tutti i tour dei moduli

Oltre alla guida completa, ogni area ha un tour breve (5–15 passaggi). Lo trovi nell'Academy o con il **?** in alto a destra in ogni pagina.

### Primi passi

- **Come orientarti** (10 passaggi, circa 5 min) – Menu, selettore progetti, ricerca, Ctrl+K e il “?”: l'interfaccia in cinque minuti.
- **L'Academy e l'azienda di prova** (7 passaggi, circa 4 min) – Guida completa, tour dei moduli, badge, stato del passaggio di consegne e manuale.
- **Annulla modifica, cronologia e cestino** (8 passaggi, circa 3 min) – Ogni modifica si può annullare: avviso dopo la modifica, Ctrl+Z, cronologia e cestino.
- **Segnalazione errori e lista dei desideri** (15 passaggi, circa 4 min) – Segnala un errore con uno screenshot, leggi le risposte in “Le mie segnalazioni” e vota le nuove funzioni.

### Corso: Gestisci la tua azienda

- **Configurazione aziendale: branding, team, permessi, dati fiscali** (6 passaggi, circa 15 min) – Dati aziendali, logo e colori, dati fiscali e di fatturazione, il team con i permessi giusti: le fondamenta di tutto il resto.
- **Vendite: pipeline, lead scoring, sequenze, preventivi** (6 passaggi, circa 15 min) – Da potenziale cliente a cliente: una pipeline adatta al tuo processo di vendita, lead scoring, sequenze personali e preventivi con firma.
- **Marketing: funnel, moduli, email, social, attribuzione** (6 passaggi, circa 15 min) – Landing page e lista d'attesa, moduli con double opt-in, newsletter, Social Planner e la domanda su quale canale porti davvero clienti.
- **Assistenza clienti: posta in arrivo, helpdesk, SLA, knowledge base** (6 passaggi, circa 15 min) – Tutti i canali in un'unica posta in arrivo, ticket con SLA, una knowledge base che risponde alle domande prima che vengano poste.
- **Finanze: fatture, SEPA, solleciti, DATEV, calcolatore utili** (6 passaggi, circa 20 min) – Fatture con XRechnung/ZUGFeRD, addebito diretto SEPA, solleciti automatici, esportazione DATEV, contabilità essenziale e il calcolatore utili per i tuoi prezzi.
- **Progetti e tempo** (6 passaggi, circa 10 min) – Attività, progetti, routine ricorrenti e registro ore, così la roadmap e la tua settimana non vivono solo nella tua testa.
- **Collaboratori IA e automazione** (6 passaggi, circa 15 min) – Workflow che si occupano della routine e agenti IA con limiti chiari: bozze, approvazioni, registro. Nulla arriva ai clienti senza controllo.
- **Metriche e routine settimanale** (6 passaggi, circa 15 min) – Il cockpit del CEO con MRR, ARR, periodi di prova, conversioni, disdette, fonti e SLA, più una revisione settimanale in 30 minuti.
- **Privacy e compliance: GDPR, DPA, conservazione, GoBD** (6 passaggi, circa 15 min) – Consensi con prova, trattamento dei dati per conto del titolare, termini di cancellazione e giustificativi immodificabili: cosa fa l'app e cosa devi regolare tu.
- **Crescere: team, ruoli, snapshot, modalità agenzia** (6 passaggi, circa 15 min, agenzia) – Quando le cose crescono: ruoli invece di singoli permessi, modelli invece di lavoro manuale, modalità agenzia per i partner, e quando assumere invece di automatizzare.

### Clienti e attività quotidiana

- **Leggere la dashboard** (7 passaggi, circa 3 min) – Metriche, nuovi contatti, appuntamenti, pipeline e fonti dei lead a colpo d'occhio.
- **Scheda progetto e monitoraggio sito web** (11 passaggi, circa 5 min) – Stato, controllo del sito web ogni 10 minuti, obiettivi, documenti, sessioni Claude e note sui server per ogni progetto.
- **Posta in arrivo: tutti i messaggi in un unico posto** (7 passaggi, circa 5 min) – Email, SMS, chat, WhatsApp, Messenger, Instagram e chiamate: leggi, filtra, rispondi.
- **Chiamate e telefono nel browser** (7 passaggi, circa 4 min) – Elenco chiamate, chiamate perse, segreteria, richiamate e telefonate direttamente nel browser.
- **Calendari e prenotazione online** (9 passaggi, circa 6 min) – Vedi gli appuntamenti, crea calendari con pagina di prenotazione, imposta disponibilità e promemoria.
- **Sincronizzazione calendario con Google e Outlook** (7 passaggi, circa 4 min) – Connetti il tuo calendario Google o Outlook, per evitare doppie prenotazioni.
- **Gestire i contatti** (13 passaggi, circa 7 min) – Cerca, filtra, crea, assegna tag, leggi la cronologia, importa ed esporta.
- **Pipeline e opportunità** (10 passaggi, circa 5 min) – Trascina le opportunità come card tra le fasi, tieni aggiornati i valori, segnale come vinte o perse.
- **Attività** (7 passaggi, circa 3 min) – Crea cose da fare, assegna una scadenza, spuntale, anche dal contatto.
- **Power dialer: smaltire le liste di chiamata** (7 passaggi, circa 6 min) – Trasforma smart list o tag in una lista di chiamata, chiama un contatto dopo l'altro, registra l'esito, fissa le richiamate: consenso, “Non disturbare” e orari di chiamata vengono rispettati automaticamente.
- **Posta in arrivo del team: assegna, rimanda, annota** (13 passaggi, circa 7 min) – Chi fa cosa: viste, responsabili, stato, posticipo, note interne, scadenze di risposta e regole per le nuove conversazioni.
- **Calendari di team: round robin, domande, pagamento, video** (13 passaggi, circa 8 min) – Distribuisci le prenotazioni nel team, poni domande, fai pagare al momento della prenotazione, genera link video e usa i moduli di routing.
- **Pianificazione progetti: progetti, board e Gantt** (15 passaggi, circa 8 min) – Pianifica progetti con attività, sottoattività e dipendenze: come lista, board, calendario o diagramma di Gantt.
- **Registro ore: timer, fogli ore, fatturazione** (14 passaggi, circa 6 min) – Registra le ore con il timer o a posteriori, approva le settimane, analizza i report e ricavane le fatture.
- **Report e dashboard** (11 passaggi, circa 7 min) – Dashboard da modello, periodo e filtri, condivisione, invio via email e creazione di report personalizzati.
- **Aziende** (12 passaggi, circa 6 min) – Elenco aziende con viste, associazione automatica tramite dominio email, la pagina dell'azienda con i collegamenti e l'unione dei duplicati.
- **Oggetti personalizzati e collegamenti** (14 passaggi, circa 7 min) – Tipi di record tuoi come veicoli o contratti: builder di oggetti, record e collegamenti con etichette.
- **Proprietà e gruppi** (12 passaggi, circa 5 min) – Campi personalizzati per contatti, aziende, opportunità e oggetti personalizzati, in gruppi, con tipo e testo di aiuto, e le etichette per i collegamenti.
- **Wiki: fissare le conoscenze del team** (12 passaggi, circa 7 min) – Pagine in spazi e livelli, con card in tempo reale dal CRM, checklist, commenti, cronologia e link di condivisione.
- **Chat del team: accordarsi in fretta** (9 passaggi, circa 6 min) – Canali, messaggi diretti e thread, con card dal CRM, comandi come /aufgabe e l'agente IA.
- **Living Boards: la tua area di lavoro, come la vuoi tu** (12 passaggi, circa 7 min) – Componi una tua pagina iniziale con dei blocchi, trascinandoli o dicendo alla board cosa vuoi vedere, con cronologia e annullamento delle modifiche.
- **Sequenze: contattare i nuovi clienti in più passaggi** (11 passaggi, circa 7 min) – Dalla tua casella: email, attività e chiamate con tempi di attesa, e si ferma appena qualcuno risponde.
- **Quote, duplicati e accesso** (10 passaggi, circa 8 min) – Obiettivi e classifica per il team, unire per bene i contatti duplicati e stabilire chi vede quali record.

### Marketing

- **Campagne e newsletter** (11 passaggi, circa 7 min) – Newsletter via email o SMS a tag o smart list, con invio di prova e programmazione.
- **Email marketing: segmenti, test e consegna** (13 passaggi, circa 8 min) – Modelli pronti, pubblici in base al comportamento, test A/B, invio nel momento migliore e consegna email: più aperture e meno cartelle spam.
- **Designer di email** (10 passaggi, circa 6 min) – Belle email con il drag & drop: sezioni, blocchi, anteprima su cellulare, email di prova.
- **Automazioni (workflow)** (11 passaggi, circa 8 min) – Trigger → azioni: invia email automaticamente, assegna tag, crea attività, attendi, dirama.
- **Social Planner** (5 passaggi, circa 4 min) – Programma i post per Instagram, Facebook, LinkedIn & co. nel calendario mensile.
- **Video Studio** (8 passaggi, circa 5 min) – Da video lunghi, short scelti dall'IA con sottotitoli: controllali, adattali e programmali nel Social Planner.
- **Attribuzione e pubblicità** (9 passaggi, circa 6 min) – Da dove arrivano lead e fatturato (UTM, campagne, funnel), più costo per lead e ROAS da Meta Ads e Google Ads.
- **Affiliati (programma partner)** (8 passaggi, circa 5 min) – I partner ti consigliano con un proprio link: approva e versa le provvigioni.
- **Workflow: trovare e impostare i passaggi** (12 passaggi, circa 6 min) – Oltre 130 azioni e oltre 140 trigger: selezione con ricerca e aiuto, moduli per ogni passaggio, trigger per tema e filtri per ogni trigger.
- **Workflow: test, versioni e scambio** (9 passaggi, circa 5 min) – Testa con dati di esempio, leggi il registro di ogni passaggio, pubblica le bozze, recupera le versioni e scambia i workflow in JSON.
- **Lead scoring: MQL e SQL** (12 passaggi, circa 7 min) – Punti per proprietà adatte e interazioni, soglie come MQL e SQL, decadimento e il punteggio sul contatto e nella lista contatti.
- **Canvas: disegnare, pianificare, progettare** (15 passaggi, circa 8 min) – Board infinite con forme, frecce, note e design, con card in tempo reale dal CRM, disegno con l'IA e lavoro condiviso.
- **Annunci: Meta e Google** (15 passaggi, circa 8 min) – Crea, controlla e gestisci campagne su Facebook, Instagram e Google direttamente in HyperLevel: tutto parte in pausa e i soldi si spendono solo dopo la tua conferma.
- **Webinar: iscrizioni e vendite automatizzate** (15 passaggi, circa 8 min) – Riproduci un video all'orario fissato, raccogli le iscrizioni, invia promemoria, mostra domande e offerta e scopri chi ha partecipato e per quanto tempo.
- **Da commento a DM su Instagram e Facebook** (9 passaggi, circa 6 min) – A una parola chiave in un commento rispondi in pubblico, invia il link in privato e crea il contatto.
- **“Webhook ricevuto” nei workflow** (10 passaggi, circa 6 min) – Ricevi dati da negozi, Typeform & co. tramite webhook: URL segreto, dati di prova, corrispondenza campi e firma.

### Siti web, corsi e community

- **Creare funnel e siti web** (13 passaggi, circa 8 min) – Landing page e siti web completi a blocchi, con anteprima in tempo reale, SEO e dominio personalizzato.
- **Builder di siti web: modelli, sezioni e design** (9 passaggi, circa 9 min) – Parti da uno di 23 modelli, trascina sezioni con colonne, rifinisci per cellulare e tablet, definisci colori e intestazione una volta per tutto il sito web.
- **Raccolte, reindirizzamenti, accessibilità e statistiche** (9 passaggi, circa 8 min) – Gestisci team, progetti o prodotti come raccolta, reindirizza i vecchi indirizzi, verifica l'accessibilità della pagina e vedi a ogni passaggio dove i visitatori abbandonano.
- **Scrivere il blog** (6 passaggi, circa 5 min) – Post in Markdown con immagine di copertina: in bozza, programmati o pubblicati, con RSS e sitemap.
- **Test A/B** (5 passaggi, circa 5 min) – Testa due versioni di una pagina l'una contro l'altra, con obiettivo, ripartizione e vincitrice con un clic.
- **Moduli e sondaggi** (14 passaggi, circa 8 min) – Crea campi, invia i lead nel CRM, avvia workflow, incorpora: anche domanda per domanda, con punteggi e modelli pronti.
- **Corsi e area membri** (14 passaggi, circa 9 min) – Corsi online con video tuoi, moduli e lezioni: accesso tramite tag, acquisto, workflow o a mano; percorsi formativi, cohort, discussione e analisi.
- **Community** (15 passaggi, circa 10 min) – Gruppi con canali, post, eventi, punti e classifica: con pagina di iscrizione pubblica, piani a pagamento, statistiche, sfide, chiamate dal vivo e messaggi.
- **Quiz, compiti e certificati** (10 passaggi, circa 8 min) – Verifica le conoscenze, valuta i compiti e rilascia certificati con PDF e pagina di verifica.

### Fatturato

- **Fatture e preventivi** (15 passaggi, circa 7 min) – Scrivi la fattura, finalizzala, inviala come PDF/XRechnung, registra i pagamenti, stornala: conforme a GoBD, con preventivi e abbonamenti.
- **Prodotti e link di acquisto** (7 passaggi, circa 5 min) – Crea servizi con prezzi e vendili con Stripe su una pagina di acquisto /buy/…, con order bump e upsell.
- **Collegare Stripe e order bump** (5 passaggi, circa 5 min) – Pagamento online con carta, SEPA, Apple/Google Pay: chiavi, webhook, modalità di test, order bump e upsell.
- **Firmare contratti online** (5 passaggi, circa 4 min) – Modelli con segnaposto, link per la firma, checksum e registro.
- **Contabilità leggera: giustificativi, registrazioni, DATEV** (14 passaggi, circa 8 min) – Raccogli i giustificativi, prepara le registrazioni, riconcilia la banca e consegna tutto al commercialista: senza sostituire un software certificato.
- **Magazzino e acquisti** (11 passaggi, circa 6 min) – Articoli, giacenze e ubicazioni, scorta minima con avviso, ordini ai fornitori, inventario e valorizzazione del magazzino.
- **Calcolatore utili: cosa resta?** (15 passaggi, circa 8 min) – Inserisci prezzi, numero di clienti, costi e imposte e vedi subito cosa resta dopo tutto: con tabella, break-even, previsione e scenari.
- **Pagamento a rate: i clienti pagano a rate** (8 passaggi, circa 5 min) – Aggancia un piano rateale a un prodotto, offrilo nella pagina di acquisto e vedi chi ha pagato e quanto.
- **Solleciti: pagamenti non riusciti e fatture scadute** (14 passaggi, circa 8 min) – Recupera i pagamenti degli abbonamenti non riusciti, sollecita le fatture scadute e lascia che i clienti gestiscano da soli il loro abbonamento.
- **SEPA: addebito diretto senza provider di pagamento** (12 passaggi, circa 7 min) – Raccogli i mandati, incassa le fatture aperte con addebito diretto, registra gli insoluti e genera file di bonifico per i fornitori.
- **Preventivi: dall'opportunità alla firma** (11 passaggi, circa 8 min) – Voci sull'opportunità, un preventivo con opzioni e acconto, firma online e fattura.
- **Contabilità: Lexware Office e sevDesk** (6 passaggi, circa 4 min) – Le fatture finalizzate passano da sole a Lexware Office o sevDesk, gli incassi tornano indietro e, se vuoi, le opportunità vinte vanno a Google Ads.

### Reputazione

- **Raccogliere recensioni** (7 passaggi, circa 4 min) – Invia richieste di recensione: 4–5★ vanno su Google, le critiche restano interne. In più un widget per il sito web.
- **Profilo dell'attività su Google** (5 passaggi, circa 4 min) – Connetti il profilo: tutte le recensioni, risposta diretta, pubblicazione di post su Google.

### Assistenza e supporto

- **Ticket: gestire le richieste dei clienti** (14 passaggi, circa 8 min) – Filtri, viste, creare un ticket, rispondere o aggiungere note, SLA sotto controllo, più la panoramica e il carico di lavoro del team.
- **Knowledge base e centro assistenza** (11 passaggi, circa 6 min) – Scrivi articoli di assistenza in categorie, pubblicali e mostrali nel centro assistenza pubblico, anche come suggerimento quando rispondi.
- **Sondaggi (CSAT e NPS) e health score** (9 passaggi, circa 6 min) – Soddisfazione dopo i ticket risolti, raccomandazione con il sondaggio NPS e il semaforo dei clienti basato su tutti i segnali.
- **Configurare l'assistenza: SLA, team e assegnazione** (12 passaggi, circa 10 min) – Obiettivi SLA e orari di apertura, pipeline dei ticket, team e regole di assegnazione, email → ticket, risposte, CSAT, portale e health score.

### IA

- **Analizzare le conversazioni: riepilogo, attività, scorecard** (9 passaggi, circa 6 min) – Trascrivi e analizza chiamate registrate e registrazioni delle riunioni: riepilogo, attività, sentiment, quota di parlato, parole riempitive, e valutale con le scorecard.
- **Configurare l'assistente IA** (10 passaggi, circa 6 min) – Claude suggerisce risposte, riassume e segue la chat del sito web: con la tua chiave e un limite mensile.
- **Agente telefonico IA** (6 passaggi, circa 5 min) – Claude risponde alle chiamate, prenota appuntamenti, prende messaggi e inoltra le chiamate.
- **Collegare strumenti IA (Codex, ChatGPT, Claude)** (10 passaggi, circa 5 min) – Codex, Claude Code, Cursor, ChatGPT e Claude.ai lavorano direttamente con HyperLevel: con una chiave propria o tramite accesso (OAuth).
- **Strumenti Claude (MCP)** (5 passaggi, circa 4 min, agenzia) – Claude e simili lavorano direttamente con HyperLevel: contatti, opportunità, posta in arrivo, bozze per il blog, report.
- **L'agente IA** (10 passaggi, circa 5 min) – Un collaboratore IA in ogni pagina: cerca, riassume, crea e svolge attività, con conferma prima di ogni modifica.
- **Provider IA (BYOK)** (8 passaggi, circa 4 min) – Qualsiasi modello con la tua chiave: OpenAI, Anthropic, Gemini, OpenRouter, Groq, modelli locali, fal.ai, kie.ai e altri.
- **AI Studio: crea app in chat (beta)** (5 passaggi, circa 3 min) – Con la tua chiave Claude, OpenAI o OpenRouter crei in chat piccole app e siti web, li controlli in anteprima e li pubblichi a un indirizzo proprio.
- **Studio IA: immagini, video e voce** (12 passaggi, circa 5 min) – Con il tuo provider IA (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs…) genera immagini, video, musica e voce, con qualsiasi modello.
- **Officina: fai realizzare le tue richieste** (15 passaggi, circa 6 min) – Una richiesta diventa un piano e, dopo la tua conferma, una configurazione o un plugin tutto tuo: all'inizio solo per te.
- **Marketplace: scoprire e installare plugin** (8 passaggi, circa 4 min) – Plugin con categorie, ricerca, anteprima dal vivo e valutazioni: li installi con un elenco chiaro dei permessi.
- **Voce e riconoscimento vocale** (10 passaggi, circa 6 min) – Una voce tua per l'agente telefonico e l'agente IA, pulsante del microfono, segreteria come testo: con il tuo provider (ElevenLabs, OpenAI, Deepgram, locale…).
- **Creare workflow con l'IA** (8 passaggi, circa 5 min) – Descrivi un flusso in parole semplici, controlla la proposta e salvala come bozza.

### Impostazioni e canali

- **Menu telefonico, orari e code** (9 passaggi, circa 7 min) – Accogli chi chiama con un annuncio, smistalo con i tasti, rispetta orari di apertura e festività, fai squillare gruppi e code e testa prima il flusso.
- **Acquistare e assegnare numeri, chiamate per fonte** (5 passaggi, circa 6 min) – Acquista e rilascia numeri su Twilio, dai a ogni numero una destinazione, usa numeri di tracciamento per campagna e numeri del pool per il sito web, con analisi delle chiamate per fonte.
- **Connettere la casella: Gmail e Outlook** (12 passaggi, circa 5 min) – Connetti direttamente Gmail o Outlook: email nella posta in arrivo, risposta da HyperLevel nello stesso thread, archiviazione, etichette, bozze e invio programmato.
- **Modalità spaziale e XR: lavorare con sguardo, pinch e visore** (9 passaggi, circa 5 min) – Comandi grandi per Vision Pro, Quest e Android XR, quattro pagine affiancate sullo schermo gigante del visore e board come pannelli sospesi nello spazio.
- **Proteggere il tuo account** (6 passaggi, circa 4 min) – Password, accesso a due fattori, dispositivi connessi e tema chiaro/scuro.
- **Personalizzare l'aspetto** (11 passaggi, circa 5 min) – Tema, colore d'accento, colori delle aree, barra laterale stretta, pacchetto di icone e aree presenti nel menu.
- **App e notifiche push** (5 passaggi, circa 3 min) – Installa HyperLevel come app e ricevi notifiche push per messaggi, siti web irraggiungibili, attività e pagamenti.
- **Impostazioni: le basi** (11 passaggi, circa 7 min) – Dati aziendali, invio di email e SMS, dati di fatturazione, campi personalizzati e tag, API.
- **Consenso e aspetti legali** (11 passaggi, circa 8 min) – Raccogli consensi dimostrabili, banner cookie, testi legali e pagina d'ordine secondo il diritto tedesco: come bozza, non come consulenza legale.
- **Canali: WhatsApp, Messenger, Instagram** (5 passaggi, circa 5 min) – Connetti l'app Meta perché i messaggi di WhatsApp, Messenger e Instagram arrivino nella posta in arrivo.
- **Altri canali: Telegram, Discord, Slack, push** (7 passaggi, circa 6 min) – Connetti un bot Telegram, una community Discord, Slack per il team e le notifiche push del browser ai contatti.
- **Telefonia e telefono nel browser** (5 passaggi, circa 6 min) – Connetti Twilio, inoltro, orari di apertura, segreteria e telefonate dal browser.
- **Chat del sito web** (5 passaggi, circa 3 min) – Fumetto di chat per qualsiasi sito web: i messaggi arrivano nella posta in arrivo e, se vuoi, risponde l'assistente IA.
- **Team e accessi** (6 passaggi, circa 4 min, agenzia) – Crea accessi per collaboratori e clienti, assegna permessi per area, reimposta la 2FA.
- **Il tuo account cloud** (11 passaggi, circa 5 min) – Solo per account in hosting: piano e fatture, team, consumi, esportazione dei dati ed eliminazione dell'account.
- **Migrazione: dal vecchio strumento a qui** (14 passaggi, circa 7 min) – Importa contatti, opportunità, ticket, progetti, pagine wiki, tabelle, moduli, appuntamenti e altro da 24 strumenti, da Mailchimp a sevDesk, con anteprima, simulazione e annullamento.
- **Verificare la consegna email** (9 passaggi, circa 5 min) – Controlla SPF, DKIM, DMARC e MX del tuo dominio mittente e copia i record DNS mancanti con istruzioni in tedesco, così le campagne non finiscono nello spam.
- **Memoria delle conoscenze (Cognee)** (9 passaggi, circa 5 min) – Interroga un grafo di conoscenza creato da wiki, note, ticket e simili: solo con ciò che il tuo sub-account condivide espressamente, con oscuramento e cancellazione.
- **Catalogo integrazioni e app** (7 passaggi, circa 4 min) – Cosa è connesso e cosa si può ancora fare: tutte le integrazioni con stato, guida e accesso diretto alla configurazione.
- **Composio: connettere oltre 250 app** (9 passaggi, circa 6 min) – Connetti Slack, HubSpot, Shopify, Google Sheets e simili tramite Composio, usali nei workflow, ricevi gli eventi delle app e rendili disponibili per IA e MCP.
- **Nango: app con le proprie app OAuth** (7 passaggi, circa 5 min) – Connetti centinaia di API tramite Nango: l'agenzia configura una sola volta un'app OAuth per provider, i sub-account cliccano solo su “Connetti”.
- **Server MCP esterni come strumenti** (8 passaggi, circa 6 min) – Collega GitHub, Notion, Linear, Zapier e simili tramite MCP: approva gli strumenti, usali nei workflow e nell'agente IA, passali a Claude e Codex.
- **Zapier, Make e n8n (REST hook)** (7 passaggi, circa 5 min) – Chiave API per ogni strumento, trigger immediati tramite REST hook, registro delle consegne e riferimento API.
- **Migrazione da HubSpot** (8 passaggi, circa 5 min) – Recupera da HubSpot contatti, aziende, opportunità, note, attività, attività recenti e ticket: con simulazione e avanzamento.
- **App per il cellulare e widget** (7 passaggi, circa 4 min) – Installa e associa l'app Android, gestisci i dispositivi associati, widget e notifiche.
- **iPhone e iPad: HyperLevel come app** (9 passaggi, circa 4 min) – Aggiungi alla schermata Home, attiva le notifiche e il numero sull'icona, vista iPad e scorciatoie da tastiera.

### Agenzia e operatività

- **Personale: ferie, assenze, dipendenti** (13 passaggi, circa 7 min) – Richiedi e approva le ferie, calendario del team, dati dei dipendenti con campi retributivi protetti e checklist per ingresso e uscita.
- **Panoramica agenzia** (7 passaggi, circa 5 min, agenzia) – Tutti i progetti con metriche e stato dei siti web, contatti, opportunità, attività e documenti di tutti i progetti.
- **Clienti e snapshot** (5 passaggi, circa 4 min, agenzia) – Nuovi clienti in pochi secondi: sub-account da un pacchetto iniziale, accesso per il cliente, branding proprio.
- **Modalità SaaS** (5 passaggi, circa 5 min, agenzia) – Vendi sub-account in abbonamento: piani, pagina di registrazione, limiti, pagamenti tramite lo Stripe dell'agenzia.
- **Gestione cloud** (12 passaggi, circa 7 min, agenzia) – Gestire la versione in hosting: metriche, clienti, prezzi, fair use, pagamenti non riusciti, Stripe e testi legali.
- **White label e domini** (7 passaggi, circa 5 min, agenzia) – Nome, logo, colore e dominio dell'app tutti tuoi, più domini per i siti web dei clienti.
- **Accesso: SSO, passkey e regole** (7 passaggi, circa 6 min, agenzia) – Come accedono team e clienti: Google, Microsoft, GitHub, Apple, un tuo provider SSO, passkey, link via email, con regole per i nuovi account e la 2FA.
- **Integrazioni: OAuth, caselle email, Postiz** (5 passaggi, circa 5 min, agenzia) – App Google/Microsoft per i calendari e il profilo Google, sincronizzazione IMAP della casella email e Social Planner.
- **Sincronizzazione Todoist** (5 passaggi, circa 3 min, agenzia) – Sincronizza in entrambe le direzioni le attività di tutti i progetti con il tuo Todoist.
- **Mirror Supabase** (5 passaggi, circa 3 min, agenzia) – Progetti, contatti, opportunità, attività, fatture e documenti, di continuo nel tuo Supabase.
- **Gestione: backup, registro, guasti** (6 passaggi, circa 6 min, agenzia) – Fai i backup, leggi il registro, controlla le risorse del server e scopri cosa fare se un sito web è irraggiungibile.
- **Link partner** (5 passaggi, circa 2 min, agenzia) – Link “Crea account” verso i provider: sostituisci i link partner, disattivali uno per uno o tutti e vedi i clic.
