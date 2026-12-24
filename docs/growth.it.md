[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · **Italiano** · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Crescita: attribuzione, affiliati e report degli annunci

Tre moduli che lavorano insieme:

- **Attribuzione** – da dove arrivano lead, clienti e fatturato (UTM, gclid/fbclid, referrer, pagina di ingresso), primo e ultimo touchpoint sul contatto, report per fonte/campagna/funnel. Senza Google Analytics, senza Meta Pixel: tutto passa dal tuo server.
- **Gestione affiliati** – i partner promuovono con un proprio link (`?ref=<code>`), guadagnano una provvigione sulle vendite e vedono i loro numeri in una piccola area partner.
- **Report degli annunci** – spesa, clic e lead da Meta Ads e Google Ads (in sola lettura, ogni giorno), collegati all'attribuzione per ottenere il costo per lead (CPL) e il ROAS. Facoltativamente la Conversions API segnala a Meta lead e acquisti.
- **Gestione annunci** – crea campagne per Meta e Google Ads direttamente in HyperLevel (in pausa, con verifica e conferma), gestiscile e importa come contatti i lead raccolti dagli annunci per l'acquisizione contatti. La gestione annunci imposta automaticamente i parametri UTM e i numeri compaiono nello stesso report degli annunci: vedi [docs/ads-manager.md](ads-manager.md).

Menu: **Attribuzione** (sotto *Marketing*) e **Affiliati** (sotto *Fatturato*). Permessi: il report appartiene all'area *Dashboard*, le impostazioni di tracciamento e degli account pubblicitari a *Impostazioni*, gli affiliati a *Fatture e prodotti*.

<a id="attribution"></a>
## Attribuzione

<a id="what-is-captured"></a>
### Che cosa viene rilevato

| Dove | Come |
| --- | --- |
| Pagine di funnel e siti web | A ogni richiesta il server legge i parametri UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), gli ID di clic (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), il codice affiliato (`ref`) e il referrer. La pagina riceve un token visitatore firmato, che moduli, prenotazioni di appuntamenti incorporate, link di acquisto e chat dal vivo inviano insieme ai dati. |
| Link di acquisto `/buy/…` | come le pagine dei funnel; il token passa attraverso Stripe Checkout fino all'acquisto |
| Moduli `/f/…` | i parametri UTM della pagina su cui si trova il modulo |
| Prenotazione di appuntamenti, chat dal vivo | il token o l'indirizzo della pagina su cui è attiva la prenotazione o la chat |
| altri siti web (WordPress e simili) | con lo script in *Attribuzione → Tracking e account pubblicitari* (vedi sotto) |

Senza UTM: ID di clic → fonte della piattaforma pubblicitaria (`google / cpc`, `facebook / social` …), motore di ricerca noto → `organic`, social network → `social`, altro sito web → `referral`, niente di niente → `(diretto)`. Un link di affiliazione senza UTM compare come `affiliate / affiliate`.

Sul **contatto** (card *Origine*) trovi il primo e l'ultimo touchpoint con campagna, funnel e orario, e sotto l'intera cronologia. “Ultimo contatto” è l'ultima visita *non diretta* prima della conversione (chi arriva prima tramite Google e in seguito digita l'indirizzo resta attribuito a Google).

### Report

*Attribuzione → Report*: periodo (con 7/30/90 giorni e “Anno”), raggruppato per **fonte**, **fonte / mezzo**, **campagna** o **funnel**, attribuito in base al **primo** o all'**ultimo contatto**. Per ogni riga: nuovi lead (contatti creati nel periodo), opportunità vinte con il loro valore (in base al giorno in cui sono state vinte), clienti paganti e fatturato (fatture pagate incl. Stripe, in base alla data di pagamento). **CSV** scarica la tabella (con BOM, si apre in Excel con le lettere accentate intatte).

I contatti senza dati (importazione, inserimento manuale, senza consenso) compaiono come `(sconosciuto)`.

<a id="filtering-contacts--smart-lists"></a>
### Filtrare contatti e smart list

In **Contatti** ci sono (non appena esistono dei dati) i filtri per fonte e campagna, solo sul primo o solo sull'ultimo contatto; `(senza origine)` mostra i contatti senza dati. “Salva filtro” crea una smart list: le campagne inviate a quella smart list usano lo stesso filtro. Tramite l'API: `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Parametri UTM negli annunci

- **Meta Ads** (annuncio → *URL parameters*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (account → *Tracking template*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – l'auto-tagging (`gclid`) può restare attivo in aggiunta.

Per i report degli annunci, `utm_campaign` deve corrispondere al **nome della campagna** o all'**ID della campagna** (maiuscole e minuscole non contano).

<a id="embedding-other-websites"></a>
### Integrare altri siti web

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

Lo script (pronto da copiare in *Tracking e account pubblicitari*) segnala la visita a `/api/public/attribution/<locationId>/touch`, memorizza il token solo con il consenso in un cookie proprio su **questo** sito web e lo aggiunge a link e iframe verso moduli (`/f/`), prenotazioni di appuntamenti (`/book/`) e link di acquisto (`/buy/`); anche la chat dal vivo lo legge.

Consenso dal tuo banner cookie:

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Consenso nelle pagine dei funnel

Per motivi di sicurezza le pagine dei funnel vengono eseguite in una sandbox: lì gli script della pagina non possono impostare cookie. Per questo:

- Spunta **“Mostra il piccolo avviso integrato con “Accetto / No” sulle pagine dei funnel (solo con “Solo con consenso”)”**: un avviso essenziale con *Accetto / No, grazie* in fondo a ogni pagina dei funnel (solo nella modalità “Solo con consenso” e finché non è stata fatta una scelta).
- oppure un tuo banner rimanda a `<website>/pghl-consent?v=1` (sì) o `?v=0` (no), facoltativamente con `&r=/page` come percorso di ritorno (solo percorsi dello stesso sito web). Sul dominio dell'app il percorso è `/p/<funnel>/pghl-consent`, per i link di acquisto `/a/consent?v=1&r=/buy/…`.
- **Il banner cookie di HyperLevel** (*Impostazioni → Consenso e aspetti legali → Banner cookie*, [docs/consent.md](consent.md#cookie-banner-cmp)) sostituisce il piccolo avviso: se è attivo, compare **un solo** banner. Il cookie del visitatore `pghl_vid` viene impostato quando è consentita la categoria *Statistiche* o *Marketing*; la scelta viene salvata nel cookie `pghl_cmp` (con `pghl_consent` come forma breve) e registrata.

<a id="settings"></a>
### Impostazioni

*Attribuzione → Tracking e account pubblicitari → Tracciamento*:

| Impostazione | Effetto |
| --- | --- |
| Rileva l'origine | disattivato = non viene rilevato nulla |
| Cookie del visitatore | **Solo con consenso** (predefinito), **Sempre** (solo con una tua base giuridica), **Mai** |
| Durata del cookie | 1–730 giorni, predefinito 90 |
| Banner di avviso | vedi sopra |

## Privacy (GDPR, TDDDG)

- **Nessun tracciamento di terze parti.** Non viene caricato nessuno script di terze parti; tutti i dati sono nel tuo database.
- **Cookie `pghl_vid`:** un ID casuale (nessun nome, nessuna email), di prima parte, `HttpOnly`, `SameSite=Lax`, durata regolabile. **Non** è tecnicamente necessario: ai sensi del § 25 TDDDG (in precedenza TTDSG) richiede il consenso. Per questo “Solo con consenso” è l'impostazione predefinita. Scegli “Sempre” solo se puoi motivare adeguatamente un'altra base giuridica.
- **Cookie `pghl_consent`:** memorizza solo la scelta (sì/no), ed è tecnicamente necessario a questo scopo.
- **Senza consenso** non viene salvato nulla sul dispositivo: il token esiste solo nella pagina aperta. Se qualcuno vi invia un modulo, l'origine di *questa* visita viene attribuita al nuovo contatto (il visitatore invia i dati insieme al modulo). Le visite dirette senza cookie non lasciano alcun record.
- **No significa no:** con `pghl_consent=0` o con Global Privacy Control attivo (`Sec-GPC: 1`, senza un sì esplicito) la visita non viene rilevata affatto.
- **Minimizzazione dei dati:** la pagina di ingresso e il referrer vengono salvati senza la query string (a volte contiene email o token). Le visite che non sono diventate un contatto vengono eliminate dall'app allo scadere della durata del cookie. Le anteprime dei link e i crawler vengono ignorati.
- **Cancellazione:** quando un contatto viene eliminato, scompare con lui tutta la cronologia della sua origine (diritto alla cancellazione).
- **Informativa sulla privacy**, testo suggerito: *“Memorizziamo sul nostro server quale annuncio o sito web ti ha portato da noi (parametri della campagna, pagina di provenienza, pagina di ingresso). Con il tuo consenso (art. 6, par. 1, lett. a GDPR, § 25 comma 1 TDDDG) impostiamo a questo scopo un nostro cookie con un identificativo casuale (durata 90 giorni). I dati non vengono comunicati a terzi.”* – più i paragrafi su Meta Conversions API e programma di affiliazione, se utilizzati.
- **Conversions API (Meta):** trasmette a Meta email, telefono e nome come hash SHA-256, oltre all'ID di clic. Si tratta di un trasferimento di dati personali a Meta (USA, contitolarità del trattamento) e richiede il **consenso** e una nota nell'informativa sulla privacy. Disattivata per impostazione predefinita; se è attiva, vengono inviati solo i contatti arrivati tramite annunci Meta **e** il cui consenso “Tracking e cookie → Marketing” è confermato (banner cookie o registrato a mano), come per le conversioni offline di Google Ads. Senza consenso, la conversione compare nella lista come *bloccato*.
- **Conversioni offline (Google Ads):** trasmette a Google l'ID di clic (gclid/gbraid/wbraid), il valore e – con le conversioni avanzate per i lead – email e telefono come hash SHA-256. HyperLevel carica solo i contatti il cui consenso “Tracking e cookie → Marketing” è confermato (verificato al momento dell'evento e subito prima del caricamento) e li segnala con `consent.adUserData: GRANTED`. Non dimenticare la nota nell'informativa sulla privacy. Configurazione: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **I report degli annunci** leggono solo numeri aggregati delle campagne, nessun dato personale.
- **Programma di affiliazione:** nome, email e coordinate bancarie dei partner vengono memorizzati per la liquidazione (art. 6, par. 1, lett. b GDPR). I partner non vedono mai nomi o email dei clienti che hanno portato, solo data, tipo e importo della provvigione.

<a id="affiliate-manager"></a>
## Gestione affiliati

<a id="setup"></a>
### Configurazione

1. **Affiliati → Programmi → + Programma**:
   - **Provvigione** in percentuale sul fatturato netto o come importo fisso per vendita,
   - **Conta:** l'ultimo o il primo clic,
   - **Durata del cookie** (quanto può essere vecchio al massimo il clic quando arriva il lead; il cookie del visitatore segue l'attribuzione, quindi imposta lì una durata almeno altrettanto lunga),
   - **Rinnovi degli abbonamenti** (provvigione ricorrente sì/no),
   - **Versamento da** (importo minimo), **periodo di blocco** (0 = approvazione a mano, altrimenti automatica dopo N giorni, ad es. 14 per il diritto di recesso),
   - **Link di destinazione** dei link partner (vuoto = il tuo primo funnel), iscrizione pubblica, attivazione immediata, condizioni.
2. Condividi il **link di iscrizione** (`https://<domain>/affiliate/<program>/join`) o crea i partner a mano in *Affiliati → + Affiliato*. Ogni partner viene creato anche come contatto con il tag `affiliate`.
3. I partner accedono all'**area partner** `https://<domain>/affiliate/<program>` con la loro email (link di accesso, valido per 30 minuti, monouso, con un cookie proprio, separato dagli accessi di admin e membri). Per questo l'invio SMTP deve essere configurato in **Impostazioni → Email e SMS**; *Invia link di accesso* sull'affiliato lo invia a mano.

Nell'area partner: link e codice personali, clic, lead, vendite, provvigioni in sospeso/approvate/versate, elenco di provvigioni e versamenti, i propri dati per il versamento (IBAN o PayPal).

<a id="how-counting-works"></a>
### Come funziona il conteggio

- **Clic:** una richiesta a una pagina di funnel o sito web, a un link di acquisto o a una pagina con lo script di tracciamento con `?ref=<code>` di un partner attivo. Lo stesso visitatore o la stessa connessione conta al massimo una volta in 24 ore; i clic dalla connessione con cui il partner ha effettuato l'ultimo accesso non contano. L'ID visitatore e l'hash della connessione di un clic vengono eliminati dopo due giorni; il clic in sé (pagina, referrer, se è stato conteggiato) resta per le statistiche.
- **Lead:** il visitatore diventa un contatto (modulo, appuntamento, chat, acquisto) e ha un clic di un partner entro la durata del cookie. Una volta portato da un partner, lo resta.
- **L'autosegnalazione** (stesso contatto o stessa email del partner) non viene conteggiata e compare nelle attività.
- **Provvigione:** ogni fattura pagata di un cliente portato da un partner (impostata come pagata a mano, pagata tramite Stripe o acquistata con un link di acquisto) genera una provvigione (stato *in sospeso*). I rinnovi degli abbonamenti (abbonamento Stripe, fatture ricorrenti) solo se il programma lo consente. Ogni fattura conta una sola volta.
- **Storno, rimborso, nota di credito:** un rimborso Stripe (`charge.refunded`, da aggiungere agli eventi del webhook di Stripe), una fattura stornata o una **nota di credito / rettifica di fattura** relativa alla fattura → la provvigione in sospeso o approvata viene stornata, e in caso di rimborso parziale o nota di credito parziale viene ridotta in proporzione (per le note di credito in rapporto all'importo netto accreditato; una nota di credito già emessa prima del pagamento viene considerata subito alla creazione della provvigione). Se la provvigione è già stata versata o si trova in un versamento ancora aperto, resta com'era e viene creato uno **storno** negativo che viene compensato con il versamento successivo, mai più di quanto è stato versato. Un rimborso e una nota di credito per lo stesso denaro non contano due volte (si applica la riduzione maggiore). La disdetta di un abbonamento termina solo le provvigioni future.

<a id="approving-and-paying-out"></a>
### Approvare e versare

1. *Provvigioni* (filtro “In sospeso”) → spunta → **approva** (o automaticamente tramite il periodo di blocco).
2. *Versamenti* → **Crea versamenti**: raggruppa per partner tutte le provvigioni approvate non appena il totale raggiunge la soglia di versamento.
3. Scarica il **CSV** (tutti i versamenti aperti con IBAN/PayPal) o il **file SEPA** (`pain.001.001.03`, esecuzione il giorno successivo) e caricalo nell'online banking. Il file SEPA usa il tuo IBAN/BIC da **Impostazioni → Fatture**; i partner PayPal sono solo nel CSV.
4. Dopo il bonifico clicca su **Versato**: le provvigioni risultano quindi *versate*.

Inoltre: *Accredito / correzione* per le registrazioni manuali (anche negative), *Storna* per singole provvigioni.

<a id="workflows"></a>
### Workflow

Trigger **“Nuovo affiliato”** (`affiliate.created`) e **“Provvigione creata”** (`affiliate.commission_created`); `contactId` è in entrambi i casi il contatto del partner (ad es. email di benvenuto, “Hai guadagnato una provvigione”). Dati: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` o `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Report degli annunci (Meta Ads e Google Ads)

*Attribuzione → Tracciamento e account pubblicitari*. Tutte le chiavi vengono salvate cifrate e non vengono mai rimandate al browser. L'app recupera ogni giorno gli ultimi 7 giorni (30 la prima volta), perché le piattaforme correggono i numeri a posteriori; “Recupera 30 giorni” e “Recupera ora” sono disponibili in qualsiasi momento.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Users → System users* → crea un utente di sistema (basta il ruolo Employee), assegnagli l'**account pubblicitario** (permesso *View ad account*).
2. *Generate token* per la tua app Meta con il permesso **`ads_read`**, scadenza “Never”.
3. Inserisci nell'app: **ID account pubblicitario** (`act_1234567890` o solo le cifre) e il **token**. “Testa connessione” recupera gli ultimi 7 giorni.

Viene letto `GET /v23.0/act_<id>/insights` (livello campagna, per giorno): spesa, impressioni, clic e lead (azione `lead`). Se necessario, la versione dell'API si può cambiare con `api_version` in `PUT /api/ads/accounts/meta`.

**Conversions API (facoltativa):** inserisci l'ID del pixel o del dataset dall'Events Manager e spunta la casella; il token di cui sopra deve allora avere accesso anche al dataset (oppure inserisci un token CAPI separato, Events Manager → Settings → *Generate access token*). Vengono inviati `Lead` (primo contatto da modulo, appuntamento o chat) e `Purchase` (ogni fattura pagata, con importo) come `action_source: system_generated` con email/telefono/nome sottoposti ad hash, `external_id` e – se presente – `fbc` ricavato dal `fbclid`. Ogni conversione viene inviata esattamente una volta (`event_id` `lead_<contact>` / `purchase_<invoice>`); con il **codice di test** compaiono in *Test events*. La lista “Conversioni inviate” mostra stato ed errori. Privacy: vedi sopra.

### Google Ads

La Google Ads API richiede quattro cose: configurale una volta e poi funziona.

1. **Token sviluppatore:** Google Ads (manager account/MCC) → *Tools → API Center*. Per i tuoi account basta l'accesso “Explorer”/“Basic”; un token di prova legge solo gli account di prova.
2. **Client OAuth:** [Google Cloud Console](https://console.cloud.google.com) → crea un progetto → abilita la *Google Ads API* → *APIs & Services → Credentials → OAuth client ID* (tipo “Web application”, URI di reindirizzamento autorizzato `https://developers.google.com/oauthplayground`). Annota il client ID e il client secret.
3. **Refresh token** (senza un modulo di accesso proprio, a mano): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → icona dell'ingranaggio → *Use your own OAuth credentials* → inserisci client ID/secret → a sinistra inserisci lo scope `https://www.googleapis.com/auth/adwords` → *Authorize APIs* con l'account Google che ha accesso all'account pubblicitario → *Exchange authorization code for tokens* → copia il **refresh token**. (Se la schermata di consenso OAuth è impostata su “Testing”, il token scade dopo 7 giorni: impostala su “In production”.)
4. **ID cliente** dell'account pubblicitario (`123-456-7890`, in alto a destra in Google Ads); se l'accesso passa per un account amministratore, inserisci anche il suo ID come **ID account amministratore**.

Viene letto `googleAds:searchStream` (API `v21`, modificabile con `api_version`): costi, impressioni, clic e conversioni per campagna e giorno.

<a id="cpl-and-roas"></a>
### CPL e ROAS

*Attribuzione → Pubblicità: CPL e ROAS*: per ogni campagna spesa, clic, CTR, lead secondo la piattaforma, **lead nel CRM** (contatti il cui `utm_campaign` corrisponde al nome o all'ID della campagna; per le campagne Meta con fonte facebook/instagram, per Google con fonte google), **costo per lead** (spesa ÷ lead nel CRM), **fatturato** (fatture pagate di questi lead nel periodo) e **ROAS** (fatturato ÷ spesa). Sopra, la spesa giornaliera. I lead si contano in base all'ultimo (predefinito) o al primo contatto, a tua scelta.

## API

| Area | Endpoint |
| --- | --- |
| Attribuzione | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (stessi parametri), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; filtro `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Affiliati | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Annunci | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Pubblico | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, area partner `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Strumenti MCP: `ghl_attribution_report` (lead, opportunità, fatturato per fonte/campagna/funnel) e `ghl_list_affiliates` (partner con i numeri, senza coordinate bancarie).
