[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · [Français](email-marketing.fr.md) · [Português](email-marketing.pt.md) · **Italiano** · [Türkçe](email-marketing.tr.md) · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# Email marketing: test, segmenti, modelli e consegna

Campagne con la profondità di Klaviyo, ActiveCampaign o Brevo, senza servizi aggiuntivi. Trovi tutto in **Campagne**: la scheda *Campagne* (con test A/B, promemoria e ora di invio nella bozza), *Segmenti*, *Galleria modelli*, *Modelli*, *Consegna email* e *Link trigger*. Le pagine si caricano separatamente, così il resto dell'app non diventa più pesante.

- [Modalità semplice](#simple-mode)
- [Test A/B](#ab-tests)
- [Promemoria a chi non apre](#reminder-to-non-openers)
- [Invio all'ora migliore](#send-at-the-best-time)
- [Segmenti per comportamento](#segments-by-behavior)
- [Campagne WhatsApp con modelli](#whatsapp-campaigns-with-templates)
- [Carrello abbandonato](#abandoned-cart)
- [Galleria modelli](#template-gallery)
- [Consegna email](#deliverability)
- [Centro preferenze nel piè di pagina](#preference-center-in-the-footer)
- [API REST e MCP](#rest-api-and-mcp)
- [Per chi sviluppa](#for-developers)

<a id="simple-mode"></a>
## Modalità semplice

In [modalità semplice](theming.md#einfach-modus), la bozza della campagna mostra solo nome, canale, oggetto, contenuto, smart list,
tag, test e invio. Dietro **Altri campi** trovi: nome del mittente e *Il testo è HTML*, segmento e “Con uno di questi
tag”/“Senza tag”, **Test A/B e promemoria a chi non apre** e **Ora di invio per contatto e velocità**. Ogni area
si apre da sola non appena contiene qualcosa di impostato. Nell'editor email, i colori, le spaziature, l'allineamento e
l'aspetto dei pulsanti di un blocco, di una sezione e dell'intera email si trovano in **Aspetto** (aperto appena qualcosa differisce
dall'impostazione predefinita). La modalità Pro mostra tutto come prima.

<a id="ab-tests"></a>
## Test A/B

Nella bozza di una **campagna email** → card **Test A/B** → *Testa oggetto o contenuto*.

| Impostazione | Significato |
| --- | --- |
| Varianti | A (originale) e altre 1–3. Ogni variante ha un **oggetto**, facoltativamente un **nome del mittente** (l'indirizzo resta lo stesso) e facoltativamente un **contenuto proprio** (nell'editor email; *Crea un contenuto proprio* parte da una copia dell'originale). Una variante deve differire dall'originale in qualcosa. |
| Gruppo di test | 5–50% dei destinatari (predefinito 20%), divisi in parti uguali tra le varianti. I gruppi sono casuali ma ripetibili (la stessa bozza dà la stessa distribuzione). Ogni variante richiede almeno 2 destinatari, altrimenti la campagna va a tutti senza test (il motivo è indicato nel risultato). |
| Vincitore in base a | **Aperture** (persone), **clic** o **fatturato** (fatture pagate del contatto nei 14 giorni successivi all'email). Il confronto è per destinatario, non sul conteggio grezzo. Le aperture automatiche (Apple Mail, proxy immagini di Gmail, scanner) non contano mai. |
| Tempo di attesa | Da 1 ora a 14 giorni (predefinito 24 ore). |

**Flusso:** all'invio, le email di test vanno al gruppo di test e tutti gli altri destinatari attendono (stato *in attesa del vincitore*, la campagna mostra *test A/B in corso*). Trascorso il tempo di attesa, il server determina il vincitore e lo invia a tutti quelli che hanno atteso. In caso di parità decide la metrica successiva (clic, poi aperture), poi la lettera che viene prima nell'alfabeto; senza alcun evento parte l'originale.

**Risultato:** nella campagna, la card *Test A/B: risultato* mostra per ogni variante inviate, aperte, cliccate, acquirenti, fatturato e una valutazione rispetto all'originale (“nettamente migliore”, “nessuna differenza chiara”, “ancora troppo presto”, probabilità di essere migliore). Mentre il test è in attesa, puoi **determinare subito il vincitore** (automaticamente, oppure fissando una variante con “Invia B”). Dopo, la decisione è definitiva. Nella bozza, *Testa* invia, se vuoi, una variante specifica a un contatto di test.

<a id="reminder-to-non-openers"></a>
## Promemoria a chi non apre

Card **Promemoria a chi non apre** nella bozza (o più tardi su una campagna in corso o inviata): nuovo **oggetto**, momento dell'invio (da 1 ora a 30 giorni, predefinito 72 ore dopo la fine dell'invio), facoltativamente un nome del mittente diverso.

- Riceve il promemoria chi ha ricevuto l'email e **non l'ha aperta né cliccata di persona**. Un programma di posta che carica le immagini in background non conta come apertura, quindi questi lettori non vengono saltati per errore.
- Il promemoria diventa una campagna a sé (contrassegnata come *Promemoria* nell'elenco). Parte una sola volta e non genera un altro promemoria. Chi nel frattempo si è disiscritto, ha impostato “Non disturbare” o ha revocato il consenso viene saltato, come in qualsiasi campagna.
- Su una campagna che ha terminato l'invio c'è anche **Invia ora a chi non apre**. Se tutti l'hanno già aperta, non viene creato alcun promemoria (il motivo è indicato nella card).

<a id="send-at-the-best-time"></a>
## Invio all'ora migliore

In *Invio* → **Ora di invio** → *All'ora migliore per contatto*. Nell'arco di 24 ore, ogni contatto riceve l'email nell'ora in cui di solito apre le email.

- La base sono le **aperture fatte da persone** (tabella `email_events`, senza aperture automatiche) degli ultimi mesi: per ogni contatto una distribuzione oraria nel fuso orario del progetto, smussata sulle ore vicine (una singola apertura alle 3 di notte non crea un'ora migliore).
- **Ripiego:** i contatti senza dati propri ricevono l'ora più frequente dell'intero progetto e, senza alcun dato, l'*ora di invio predefinita* (*Consegna email → Impostazioni*, di default le 10).
- L'invio viene distribuito con uno scarto fisso in minuti, diverso per ogni contatto (nessun picco allo scoccare dell'ora). Chi si trova già nella propria ora riceve l'email subito; tutti gli altri nella successiva ora adatta, al più tardi dopo 24 ore. L'orario viene calcolato una sola volta all'avvio (nei test A/B quando viene inviato il vincitore).
- *Mostra distribuzione* mostra in anticipo quanti destinatari cadono in quale ora e quanti dati ci sono. I cambi dell'ora legale sono considerati per mese; a metà mese un'ora può risultare sfasata.
- Si può combinare con la programmazione (*Programmato per*) e con il piano di warm-up.

<a id="segments-by-behavior"></a>
## Segmenti per comportamento

**Campagne → Segmenti** (REST: `/api/segments`). Un segmento è un pubblico salvato composto da **condizioni**, combinate con *tutte* (AND) o *almeno una* (OR): i gruppi possono essere annidati fino a 4 livelli (al massimo 60 condizioni) e ogni condizione e ogni gruppo si possono invertire con *non*. In basso, il segmento mostra **in tempo reale** quanti contatti corrispondono, con esempi.

| Condizione | Esempio |
| --- | --- |
| Comportamento email | ha aperto / ha cliccato / non ha aperto / ha ricevuto: una campagna qualsiasi o una specifica, negli ultimi N giorni |
| Acquisto | ha comprato (un prodotto specifico) / non ha comprato, negli ultimi N giorni |
| Pagina visitata | la pagina di ingresso di una visita contiene `/preise`, negli ultimi N giorni (dal tracciamento dei visitatori dell'[attribuzione](growth.md): funnel, siti web, link con UTM) |
| Modulo | ha inviato / non ha inviato un modulo specifico |
| Tag, campo del contatto | tag presente; il campo è / contiene / inizia con / vuoto / maggiore di / precedente a una data…, anche campi personalizzati |
| Consenso | il consenso per email, SMS o WhatsApp esiste / manca (il verdetto del controllo di invio) |
| Ultima attività, creazione | negli ultimi / da più di N giorni; mai attivo |
| Interesse per le email | attivo negli ultimi N giorni / non apre mai sebbene siano arrivate almeno X email |
| Verifica indirizzi, Non disturbare | l'indirizzo è a posto / rischioso / non valido / non verificato; ha “Non disturbare” |
| Altro segmento | fa parte di un altro segmento salvato |

**Avvii rapidi** nella finestra di dialogo: *Clic ma nessun acquisto*, *Nessuna apertura da tempo*, *Nuovi in lista*, *Pagina prezzi visitata, nessun acquisto*, *Lettori attivi*.

**Come usarli:**
- **Nelle campagne:** card *Destinatari* → *Segmento (comportamento)*. Il segmento si combina con tag e smart list (deve valere tutto). Il controllo di invio si applica come sempre: consenso, “Non disturbare” e verifica indirizzi vengono comunque prima.
- **Nei workflow:** trigger **Il contatto entra in un segmento** e **… esce da un segmento** (`segment.entered`, `segment.left`). Per usarli, attiva *Monitora ingressi e uscite* sul segmento; l'appartenenza viene ricalcolata ogni 5 minuti. Quando lo attivi (e dopo una modifica della definizione), i membri di oggi vengono solo annotati e non attivano nulla.
- *Avvia campagna* crea subito una bozza dal segmento; *Visualizza contatti* elenca i membri.

Un segmento non si può eliminare finché è usato da una bozza, da una campagna programmata o in corso, da un workflow attivo o da un altro segmento. Se viene rimosso comunque, una campagna con quel segmento non raggiunge nessuno (mai tutti).

<a id="whatsapp-campaigns-with-templates"></a>
## Campagne WhatsApp con modelli

Canale **WhatsApp** nella campagna. Ciò che viene inviato è un **modello approvato** da Meta (la connessione e i modelli provengono da *Impostazioni → Canali*, vedi [meta-channels.md](meta-channels.md)). I valori per i segnaposto del modello possono contenere campi unione (`{{contact.first_name|du}}`).

- Il server legge la **categoria** da Meta; non arriva mai dal browser. I modelli **Marketing** sono pubblicità: ricevono il messaggio solo i contatti con un **consenso WhatsApp** valido (il [controllo di invio](consent.md)). I **modelli di servizio (Utility)** non richiedono il consenso alle comunicazioni promozionali, ma “Non disturbare” e numeri mancanti restano comunque esclusi. I **modelli con codice monouso (Authentication)** non si possono inviare come campagna.
- I modelli mancanti o non approvati, i segnaposto non compilati e una connessione mancante vengono rifiutati prima dell'invio con un messaggio chiaro. Il conteggio dei destinatari mostra quanti vengono saltati per mancanza di consenso.
- Velocità, programmazione e segmenti valgono come per le email; test A/B, promemoria e ora di invio esistono solo per le email.

<a id="abandoned-cart"></a>
## Carrello abbandonato

Trigger **Checkout abbandonato (carrello abbandonato)** (`checkout.abandoned`) e il modello di workflow **Serie carrello abbandonato** (*Automazioni → Nuovo workflow*).

- Stripe segnala `checkout.session.expired` quando una pagina di pagamento non pagata scade dopo 24 ore. **Attiva questo evento nel webhook di Stripe** (vedi [stripe.md](stripe.md)). Vengono considerati solo gli acquisti di prodotti di questo progetto, non i link alle fatture.
- Il contatto viene riconosciuto dal suo indirizzo email (dal checkout o dal link di acquisto). Gli indirizzi sconosciuti creano un contatto solo se *Consegna email → Impostazioni → Carrello abbandonato* lo consente (predefinito: no). Chi nel frattempo ha comprato il prodotto non riceve nulla.
- Anche il **negozio online** ([store.md](store.md#abandoned-carts)) segnala `checkout.abandoned`: un carrello con un indirizzo email e nessun ordine pagato dopo il tempo impostato (predefinito 60 minuti). `{{event.recovery_url}}` porta allora al checkout con il carrello, `{{event.source}}` è `store`.
- Il contatto riceve il tag `warenkorbabbruch` (l'acquisto lo rimuove di nuovo). L'evento contiene `{{event.product_name}}`, `{{event.recovery_url}}` (link alla pagina di acquisto), `{{event.amount_cents}}` e `{{event.currency}}`.
- Il modello invia tre email della galleria modelli (E-commerce: *Carrello: hai dimenticato qualcosa*, *Carrello: hai ancora dubbi?*, *Carrello: ultimo promemoria*) dopo 0, 2 e 5 giorni. Dopo ogni attesa, un obiettivo controlla se il tag c'è ancora; chi nel frattempo ha comprato esce dalla serie. Anche qui le email promozionali richiedono un consenso valido.

<a id="template-gallery"></a>
## Galleria modelli

**Campagne → Galleria modelli**: 60 modelli pronti e responsive in tedesco, in 13 categorie: Newsletter, Offerte e sconti, Benvenuto, Eventi e inviti, Webinar, Corsi e formazione, Fatture e pagamenti, Festività e stagioni, B2B e vendite, Coach e consulenza, Artigiani e servizi, E-commerce, Feedback e riattivazione.

- **Ricerca** in nome, descrizione e parole chiave (gli umlaut non sono un ostacolo: “gruesse” trova “Grüße”); i numeri sulle categorie fanno parte della ricerca.
- Un clic apre l'**anteprima** (computer e smartphone, con dati di esempio). *Crea una nuova campagna con il modello* o *Salva come modello personale* (compare in *Modelli*). Nella bozza della campagna, *Scegli dalla galleria* porta il modello nella campagna corrente (facoltativamente con l'oggetto del modello).
- I modelli sono normalissimi design dell'[editor email](email-builder.md): dopo puoi modificare tutto. Hanno testo di anteprima, un piè di pagina con indirizzo e link di disiscrizione, contrasto sufficiente e ampie aree toccabili. *Lei* / *tu* (forma di cortesia o informale) e *Servizio* (fattura, ordine: non pubblicità) sono indicati sul modello.

<a id="deliverability"></a>
## Consegna email

**Campagne → Consegna email** (la verifica di SPF, DKIM e DMARC del dominio del mittente è in [deliverability.md](deliverability.md)).

**Reputazione.** Tasso di bounce, reclami e disiscrizioni delle email delle campagne: complessivo, **per campagna, per dominio del destinatario e per settimana** (da 30 giorni a 1 anno):

| Valore | Avviso da | Critico da |
| --- | --- | --- |
| Bounce | 2% | 5% |
| Reclami spam | 0,1% | 0,3% |
| Disiscrizioni | 0,5% | 1% |

Sotto le 100 email inviate, i tassi sono poco significativi (“dati insufficienti”); solo diversi reclami fanno scattare un avviso anticipato. Ogni avviso dice che cosa fare. Le disiscrizioni vengono attribuite all'ultima email di campagna ricevuta dal contatto nei 7 giorni precedenti. L'avviso compare anche nella campagna e nella finestra di invio.

**Piano di warm-up.** I nuovi domini mittente hanno bisogno di tempo. Il piano (*Graduale* circa 6 settimane a partire da 20 email al giorno, *Standard* circa 4 settimane da 50, *Rapido* circa 2,5 settimane da 100) limita le **email di campagna al giorno** e alza il limite ogni giorno fino al funzionamento normale. Le campagne lo rispettano durante l'invio; ciò che non ci sta più parte il giorno dopo, e i contatti che hanno aperto email più di recente vengono per primi. Se i valori diventano critici, **il limite viene dimezzato**. *Metti in pausa* toglie il limite finché non riprendi.

**Pulizia della lista.**
- **Soft bounce ripetuti:** a partire da 3 (regolabile da 2 a 10) mancate consegne di fila (90 giorni), l'indirizzo viene impostato su “Non disturbare”, automaticamente ogni ora o con un clic (*Escludi tutti*).
- **Segmento Sunset:** i contatti che ricevono email da N mesi (predefinito 6) ma non aprono né cliccano mai, in un segmento creato automaticamente, *Sunset: lange nicht geöffnet* (“Sunset: nessuna apertura da tempo”), facoltativamente anche con il tag `inaktiv`. Invia prima un'email di riattivazione, poi fai pulizia.

**Verifica indirizzi.** Controlla l'ortografia, se il dominio può ricevere email (**MX**, con un record A come ripiego, “null MX” = non valido), i **domini usa e getta**, gli **indirizzi di ruolo** (`info@`, `support@`…) e suggerisce una correzione per i refusi in domini noti (`gmial.com`). Risultato: *a posto*, *rischioso* (arriva, ma è una cattiva scommessa) o *non valido* (torna indietro). I nuovi contatti vengono verificati in background; le campagne escludono gli indirizzi non validi (regolabile anche per indirizzi usa e getta e di ruolo). Un'interruzione del DNS non rende mai non valido un indirizzo. *Tagga i non validi* assegna loro il tag *E-Mail prüfen* (“controlla l'email”); *Verifica indirizzi manualmente* testa subito fino a 200 indirizzi. Le query DNS vengono eseguite solo sul server in funzione (i test e le esecuzioni offline controllano ortografia ed elenchi di parole).

**Impostazioni:** limite dei soft bounce, esclusione automatica, mesi prima di “non attivo”, regole della verifica indirizzi, ora di invio predefinita, carrello abbandonato per indirizzi sconosciuti.

<a id="preference-center-in-the-footer"></a>
## Centro preferenze nel piè di pagina

Il [centro preferenze](consent.md) (scegliere argomenti e canali invece di disiscriversi del tutto) viene collegato automaticamente nelle email delle campagne **accanto a “Disiscriviti”** finché *Impostazioni → Consenso → Le email promozionali contengono il link alla pagina delle preferenze* è attivo. Nell'editor, il testo del link si può cambiare nel blocco del piè di pagina (*Link alle preferenze*); se inserisci un tuo link con `{{preferences_url}}`, non ne ricevi un secondo. Il link di disiscrizione resta in ogni caso; il tracciamento non reindirizza nessuno dei due link.

<a id="conditional-content"></a>
## Contenuto condizionale

In ogni email, SMS, messaggio di workflow e documento con segnaposto puoi legare delle sezioni a condizioni: nell'editor email basta scriverle in un blocco di testo:

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Operatori:** `==`, `!=`, `contains`/`enthält` (il testo contiene), `has`/`hat` (la lista contiene, ad es. i tag), `>`, `>=`, `<`, `<=` (numeri); senza operatore basta che il campo sia compilato, `not`/`!` davanti lo inverte. Maiuscole e minuscole non contano. Un operatore scritto a parole va preceduto da uno spazio (`contact.tags has "VIP"`, non `contact.tagshas "VIP"`).
- I blocchi possono essere annidati e avere `{{else}}`; un blocco incompleto resta così com'è (il messaggio non si rompe mai). I modelli con più di 2 milioni di caratteri non vengono valutati e partono invariati.
- Sui siti web c'è la stessa cosa con i parametri del link: `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Dal punto di vista tecnico: `services/template-conditions.ts` (parser, puro, lineare: uno scanner di tag scritto a mano invece di una regex con backtracking, così un modello costruito ad arte non può bloccare il server), agganciato tramite `templatePass` in `core/template.ts` da `modules/template-conditions.ts`; test in `tests/gaps-sites-marketing.test.ts` e `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## API REST e MCP

| Endpoint | Scopo |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Risultati del test A/B (varianti, tassi, valutazione, stato) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Determina il vincitore ora (automaticamente senza `key`), mentre il test è in attesa |
| `POST/DELETE /api/campaigns/:id/resend` | Configura il promemoria a chi non apre (`{subject, after_hours, sender_name?, now?}`) o lo rimuove |
| `GET /api/campaigns/:id/sto` | Distribuzione delle ore di invio per la selezione attuale dei destinatari |
| `PATCH /api/campaigns/:id` | inoltre `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}`; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segmenti; `count` conta una definizione non salvata `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galleria modelli |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Piano di warm-up (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Tassi per campagna, dominio e settimana, con soglie e avvisi |
| `GET/PUT /api/deliverability/settings` | Impostazioni per pulizia, verifica indirizzi, ora di invio, carrello abbandonato |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Soft bounce e Sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Verifica indirizzi |

Strumenti MCP: `ghl_campaign_ab_results` (risultato A/B e promemoria), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (elenco, ricerca, acquisizione di un modello), `ghl_deliverability_report`. Permessi: area *Campagne*; i segmenti e la galleria sono visibili a chiunque abbia accesso in lettura.

<a id="for-developers"></a>
## Per chi sviluppa

Logica e database sono separati, ogni funzione ha il proprio modulo: nessuna funzione vive in `server.ts` o nello stato.

| File | Contenuto |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Configurazione, suddivisione, vincitore (puro) e i numeri dal database |
| `server/services/mk-sto.ts` | Distribuzione oraria, smussamento, ora migliore, ora di invio per contatto |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Valida la definizione, la traduce in **una** condizione SQL, conta, monitora |
| `server/services/campaign-run.ts` | Ciclo di invio: pubblico, suddivisione, limite di warm-up, ora di invio, WhatsApp, vincitore, promemoria |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Consegna email |
| `server/services/mk-whatsapp.ts` | Controllo del modello WhatsApp di una campagna |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Modelli (blocchi, temi, 60 design), ricerca, anteprima |
| `server/modules/mk-abandoned.ts` | Trigger `checkout.abandoned` tramite `app.services.stripeTaps` e il modello di workflow |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Interfaccia (segmenti, galleria e consegna email vengono caricati solo quando si apre la scheda) |

**Ogni destinatario esattamente una volta:** prima dell'invio, il destinatario viene riservato (stato *invio in corso*); una seconda esecuzione di invio contemporanea (“Invia” e lo scheduler) lo salta. Una campagna è completata solo quando non c'è più nulla in attesa né in transito. Un messaggio che era in transito durante un riavvio del server non viene ripetuto (il provider potrebbe averlo già accettato): dopo 30 minuti compare nell'elenco come *Errore* con “Versand unterbrochen” (“invio interrotto”).

Test: `tests/mk-*.test.ts` (vincitore A/B, promemoria, ora di invio, segmenti e conteggio, carrello abbandonato, limiti di warm-up, soglie, verifica indirizzi, WhatsApp, galleria, link alle preferenze) e isolamento dei tenant in `tests/tenant-isolation.test.ts` (seed in `tests/security-fixtures.ts`).
