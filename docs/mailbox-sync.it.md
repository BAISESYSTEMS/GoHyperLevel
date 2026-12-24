[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · **Italiano** · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Sincronizzazione delle caselle: Gmail e Outlook / Microsoft 365

HyperLevel può lavorare con una casella email **in modo nativo tramite le API ufficiali** di Google (Gmail API) e Microsoft (Graph):
niente IMAP, niente password SMTP. (La precedente [sincronizzazione IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) resta disponibile per qualsiasi altro
provider.)

- **Posta in arrivo, posta inviata e bozze** diventano conversazioni e messaggi: il contatto viene riconosciuto in base all'indirizzo email, e
  arrivano anche thread, allegati, etichette/cartelle e lo stato di lettura, la stella e l'archiviazione.
- **In entrambe le direzioni:** archivi, etichetti, segni come letto/non letto e metti la stella in HyperLevel, e succede anche in Gmail/Outlook, e
  viceversa. Lo stesso vale per le bozze: le puoi creare, modificare, inviare ed eliminare da entrambe le parti.
- **Rispondi da HyperLevel tramite la tua casella**, nello stesso thread (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), con firma, allegati, una bozza o l'**invio programmato**.
- **Push** dove possibile (Gmail → Cloud Pub/Sub, notifiche di modifica di Graph), altrimenti un controllo ogni 3 minuti.
- Le **email dei workflow** possono facoltativamente partire da una casella connessa (provider *Casella connessa*).
- **Strumenti MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` per HyperLevel Agent, Claude e Codex.

Indice: [Configurazione](#setup-for-the-agency-once) · [Connessione](#connecting-a-mailbox) · [Come funziona la sincronizzazione](#how-the-sync-works) ·
[Invio](#sending-and-drafts) · [Push](#push-notifications) · [Policy e verifica](#google-restricted-scopes-and-what-to-do-about-them) ·
[Consenso Microsoft](#microsoft-permissions-and-admin-consent) · [Sicurezza](#security-and-privacy) · [API e MCP](#api-and-mcp) ·
[Risoluzione dei problemi](#troubleshooting) · [Per sviluppatori](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Configurazione per l'agenzia (una sola volta)

La connessione delle caselle riutilizza le app OAuth di Google e Microsoft dell'agenzia (**Agenzia → Integrazioni → Configurazione →
Google e Microsoft (OAuth)**, oppure `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Se la sincronizzazione del calendario
funziona già, **gli URI di reindirizzamento sono già registrati**: la posta usa gli stessi. Ecco cosa devi aggiungere:

<a id="redirect-uris-to-register"></a>
### URI di reindirizzamento da registrare

| Dove | URI |
| --- | --- |
| Google Cloud Console → Credentials → il tuo client OAuth (tipo *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → piattaforma *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Se c'è un dominio dell'agenzia attivo (white label), il suo indirizzo compare come secondo URI nella stessa card: registrali entrambi. Il
flusso torna all'indirizzo con cui hai effettuato l'accesso. Il browser non chiama nient'altro.

Solo per il **push** (facoltativo, vedi sotto) esistono indirizzi da server a server; questi *non* sono URI di reindirizzamento:

| Scopo | URL |
| --- | --- |
| Endpoint push di Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (la card delle impostazioni lo mostra con la chiave segreta in coda) |
| Notifiche di modifica di Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` e `…/graph/lifecycle` (creati automaticamente per ogni casella) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: abilita l'API e aggiungi gli ambiti

1. Nel progetto Google Cloud della tua app OAuth: **APIs & Services → Library → Gmail API → Enable.** (Per il push anche
   *Cloud Pub/Sub API*.)
2. **OAuth consent screen → Data access (scopes):** aggiungi
   - `…/auth/gmail.modify` (leggere, etichettare, archiviare, creare bozze, inviare: tutto tranne l'eliminazione definitiva),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (serve solo per il livello di accesso *Sola lettura*),
   - più `openid` e `email` (già presenti per calendario/SSO).
3. Decidi come pubblicare l'app: è importante, vedi [sotto](#google-restricted-scopes-and-what-to-do-about-them).

Quando qualcuno si connette, HyperLevel richiede esattamente gli ambiti del **livello di accesso** scelto:

| Livello di accesso | Ambiti Gmail | Ambiti Microsoft Graph (delegati) |
| --- | --- | --- |
| **Accesso completo**: leggere, inviare, gestire | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Sola lettura**: sincronizza, non modifica né invia mai | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Solo invio**: nessuna sincronizzazione (per le email dei workflow) | `gmail.send` | `Mail.Send`, `offline_access` |
| Casella condivisa (Microsoft) | – | le varianti `.Shared`: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (o `Mail.Read.Shared`) |

Google permette di deselezionare singoli permessi nella schermata di consenso; se ne manca uno necessario, HyperLevel revoca
l'autorizzazione e chiede di riconnettersi concedendoli tutti.

<a id="microsoft-app-registration"></a>
### Microsoft: registrazione dell'app

Nella stessa registrazione dell'app Entra usata per il calendario: **API permissions → Microsoft Graph → Delegated permissions**
→ aggiungi `Mail.ReadWrite`, `Mail.Send` (e, per le caselle condivise, `Mail.ReadWrite.Shared`, `Mail.Send.Shared`;
per l'accesso in sola lettura `Mail.Read`). `offline_access`, `openid`, `email` sono già presenti. Vedi
[Permessi Microsoft e consenso dell'amministratore](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Connettere una casella

**Impostazioni → Email e SMS → Connetti casella email (Gmail / Outlook).** Scegli

- il **provider** (Gmail / Google Workspace, Outlook / Microsoft 365; per Outlook, facoltativamente, l'indirizzo di una
  **casella condivisa** che il tuo account può aprire),
- **per chi:** *Questo sub-account* (ci lavora tutto il team di quel sub-account; serve l'area delle impostazioni) oppure
  *Solo per me* (una casella **personale** che puoi usare solo tu),
- il **livello di accesso** (accesso completo, sola lettura, solo invio).

Vieni mandato su Google/Microsoft, dai il consenso e torni indietro; la prima importazione viene eseguita in background (“importazione in corso”).
Puoi avere più caselle per sub-account, anche più caselle personali. Se connetti di nuovo lo stesso account, la
casella e tutte le sue impostazioni restano (vengono sostituiti solo i token).

| | Casella del sub-account | Casella personale |
| --- | --- | --- |
| Le email vengono archiviate in | sempre quel sub-account | i sub-account indicati dalle tue **regole** (vale la prima regola che corrisponde; sub-account predefinito facoltativo; tutto il resto **non viene importato**) |
| Chi può usarla | tutti quelli che hanno *Conversazioni* nel sub-account (leggere, rispondere, archiviare, etichettare); *Impostazioni* per gestirla | solo il proprietario, solo nel browser o nell'app, **mai tramite una chiave API, la chiave dell'agenzia o MCP** |
| Le regole possono puntare a | – | solo i sub-account che il proprietario può usare (controllato al salvataggio *e* a ogni sincronizzazione) |

Una casella personale non importa **nulla** finché non aggiungi una regola o un sub-account predefinito: così la posta privata non finisce mai nel
CRM per sbaglio. Le email arrivate tramite una casella personale sono visibili al sub-account in cui sono state archiviate (sono dati CRM
di quel sub-account), ma solo il proprietario può modificarle presso il provider.

<a id="settings-per-mailbox"></a>
### Impostazioni per casella

*Impostazioni* sulla card della casella: nome, firma, **periodo di sincronizzazione** (da 30 giorni a un anno, predefinito 90), la **selezione di cartelle /
etichette**, il filtro mittente (tutti i mittenti, o solo i contatti già esistenti), l'esclusione delle categorie Promozioni e Social
di Gmail, se le nuove email in arrivo possono avviare i workflow, **Traccia aperture e clic** (disattivato per impostazione predefinita, vedi sotto), le
regole di instradamento, lo stato del push e *Reimporta tutto*.
Modificando le cartelle o ampliando il periodo parte una nuova lettura (le email già note vengono riconosciute; nulla viene duplicato).

- Gmail: le etichette di sistema *Posta in arrivo, Inviati, Bozze*, le tue etichette e *Tutte le email* (tutto tranne Spam e
  Cestino). Predefinito: Posta in arrivo, Inviati, Bozze.
- Outlook: le cartelle standard (Inbox, Sent Items, Drafts, Archive) e le tue cartelle direttamente sotto Inbox. Predefinito:
  Inbox, Sent Items, Drafts, Archive. Le categorie fanno da etichette.

Spam / Junk e Trash / Deleted Items non vengono mai importati.

<a id="how-the-sync-works"></a>
## Come funziona la sincronizzazione

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Prima importazione | `users.messages.list` per ogni etichetta scelta all'interno del periodo; l'`historyId` viene preso **prima** dell'elenco, così non si perde nulla di ciò che arriva nel frattempo | una query `messages/delta` per ogni cartella scelta, filtrata per `receivedDateTime` |
| In seguito | `users.history.list` a partire dall'`historyId` salvato (messaggi aggiunti/eliminati, etichette aggiunte/rimosse) | il `deltaLink` salvato di ogni cartella |
| Cursore troppo vecchio | HTTP 404 → il periodo viene riletto | HTTP 410 → quella cartella viene riletta |
| ID | ID del messaggio | ID immutabili (`Prefer: IdType="ImmutableId"`), così un messaggio mantiene il suo ID quando viene spostato |
| Corpi dei messaggi | `format=full`, con gestione del set di caratteri, preferendo il testo semplice | `Prefer: outlook.body-content-type="text"` |

- Una prima importazione lunga viene distribuita su più esecuzioni (circa 150 messaggi ciascuna) e riprende da dove si era fermata.
- **Corrispondenza:** una conversazione per contatto (come ovunque in HyperLevel); ogni messaggio remoto è un messaggio al suo interno. Una
  riga `mailbox_messages` conserva id del thread, cartella, etichette, indicatori letto/stella, allegati e il `Message-ID` RFC.
- **La stessa email due volte** (una copia in una seconda casella, un'email inviata da HyperLevel, un'email di un workflow che ritorna da *Inviati*) viene
  riconosciuta tramite `Message-ID` / id del provider e collegata, non duplicata.
- **Indicatori, in entrambe le direzioni.** Lo stato letto, la stella, l'archiviazione e le etichette che modifichi in HyperLevel vengono applicati subito alla nostra copia e messi in coda per il
  provider (una outbox con nuovi tentativi a intervalli crescenti; una modifica in sospeso non viene mai sovrascritta da uno stato più vecchio del provider). Le modifiche
  fatte presso il provider arrivano con la sincronizzazione o il push successivo. Aprendo una conversazione, le sue email vengono segnate come lette anche presso il provider.
  Archiviare = Gmail: rimuove `INBOX`; Outlook: sposta nella cartella *Archive*. Mettere la stella = Gmail: `STARRED`; Outlook: contrassegno (flag).
- **Eliminata o cestinata presso il provider:** il messaggio **resta nella conversazione** (la cronologia è preziosa) e viene solo
  contrassegnato; le **bozze non inviate** spariscono anche qui.
- **Workflow:** le nuove email in arrivo dopo la prima importazione emettono `message.inbound` (come le email via webhook). L'importazione stessa
  non lo fa mai, e nemmeno le email più vecchie di 48 ore.
- **Helpdesk:** con *Email → ticket → includi le email importate* anche le email diventano ticket (dal momento dell'attivazione, senza valanghe).
- Limiti mantenuti di proposito: 100.000 caratteri di testo per email, 8 MB di allegati per ogni email che inviamo, 50
  destinatari.

Errori: in caso di problemi di rete o del provider i tentativi vengono diradati (3 minuti, poi il doppio, fino a un'ora; `Retry-After` viene rispettato). Un'autorizzazione revocata
o scaduta ferma la casella e mostra **riconnetti**; il processo in background la lascia stare finché non viene riconnessa.

<a id="sending-and-drafts"></a>
## Invio e bozze

Da una conversazione: **Rispondi dalla casella** (selezione della casella, A/Cc/Ccn, oggetto, testo, allegati, firma, *Invia più tardi*,
*Salva come bozza*). La risposta

- resta nel thread: Gmail riceve `threadId`, `In-Reply-To` e `References` dell'email a cui rispondi (e un oggetto `Re:`);
  Outlook usa `createReply` sul messaggio (così Outlook mantiene la sua conversazione);
- viene registrata nella conversazione del contatto come inviata a nome della casella, e la copia che compare poi in *Inviati* viene
  riconosciuta;
- riceve la **firma** della casella (attivabile per ogni email).

Sono disponibili anche: una nuova email da qualsiasi casella (`POST /api/mail/send`), l'**invio programmato** (fino a 90 giorni di anticipo; un processo in background
la invia; quando Gmail/Outlook la rifiuta (occupato, limite di frequenza) viene ritentata fino a tre volte e poi mostrata; ma quando
l'invio non ha ricevuto alcuna risposta (un timeout, una connessione persa durante l'attesa) non viene ripetuto, perché l'email potrebbe essere
già partita: viene segnata come non riuscita con una nota che invita a controllare in *Inviati*; lo stesso succede a un'email che il server stava inviando quando è andato in crash
o è stato riavviato: dopo 30 minuti nello stato *invio in corso* viene segnata come non riuscita con quella nota, mai inviata di nuovo automaticamente), e
**bozze salvate direttamente nella casella**: creazione, modifica, invio
ed eliminazione funzionano in HyperLevel e compaiono in Gmail/Outlook, e le bozze scritte lì compaiono qui (una modifica in Gmail assegna alla
bozza un nuovo id del messaggio, e la corrispondenza si adegua).

**Tracciamento di aperture e clic (opt-in).** Con *Traccia aperture e clic* attivo per la casella, le email inviate da HyperLevel
tramite questa casella (nuove email, risposte, invii programmati) contengono lo stesso pixel e gli stessi link tracciati delle email delle campagne; l'editor di risposta
ha un interruttore per inviare una singola email senza tracciamento. È disattivato per impostazione predefinita, perché tracciare le email 1:1 può richiedere il consenso del destinatario. Contano
solo le persone: Apple Mail, i proxy delle immagini e gli scanner dei link vengono riconosciuti e mostrati come “+N automatici”. Non vengono tracciati: le bozze,
la parte di solo testo, le email inviate al di fuori di HyperLevel. Dettagli e privacy: [docs/email-tracking.md](email-tracking.md).

Allegati: fino a 10 file, 8 MB in totale per email. In Outlook i file oltre 3 MB passano da una sessione di caricamento (upload session). I download degli
allegati ricevuti vengono trasmessi in streaming dal provider su richiesta e serviti sempre come semplice download (`octet-stream`,
`Content-Disposition: attachment`, in sandbox).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### Email del sub-account tramite una casella

*Impostazioni → Email e SMS → Provider → Casella connessa*, scegli una delle caselle del sub-account. Workflow,
campagne e semplici messaggi dalla posta in arrivo partono quindi da lì (e compaiono nella sua cartella *Inviati*). Il piè di pagina di disiscrizione
e il tracciamento restano invariati. Gmail e Microsoft hanno i propri limiti di invio (Gmail circa 500 destinatari al giorno per
gli account gratuiti, 2.000 per Workspace; Exchange Online 10.000 destinatari al giorno, 30 al minuto): una casella non è uno strumento per l'invio massivo;
per le campagne verso molte persone usa un provider di API email.

<a id="push-notifications"></a>
## Notifiche push

Senza push la casella viene controllata ogni 3 minuti (ogni 15 minuti come rete di sicurezza quando il push è attivo). Con il push le email
compaiono in pochi secondi.

### Gmail → Cloud Pub/Sub

1. Nel progetto Google Cloud: crea un **topic Pub/Sub**, ad es. `projects/my-project/topics/gmail-push`, e assegna su di esso
   all'account Google **`gmail-api-push@system.gserviceaccount.com`** il ruolo *Pub/Sub Publisher*.
2. Crea una **push subscription** su quel topic con l'endpoint preso da *Agenzia → Integrazioni → Configurazione → Sincronizzazione caselle:
   push* (`https://…/hooks/mailbox/gmail?key=…`).
3. Consigliato: abilita l'**autenticazione** sulla subscription con un account di servizio (assegna al service agent di Pub/Sub il ruolo
   *Service Account Token Creator* su di esso) e un pubblico (audience; predefinito: l'URL dell'endpoint senza la chiave). Inserisci nella card
   l'**account di servizio** (e un pubblico personalizzato, se ne hai impostato uno). HyperLevel verifica quindi a ogni chiamata il token OpenID firmato da Google:
   firma (chiavi pubblicate da Google), emittente, scadenza, **pubblico**, email verificata =
   l'**account di servizio** fissato. Senza un account di servizio viene controllato solo il segreto condiviso nell'URL (confronto
   a tempo costante; ruotalo con *Rinnova chiave*).
4. Inserisci il **topic** nella card e salva. Ogni casella Gmail avvia quindi un `users.watch` (anche tramite *Impostazioni → Configura push
   (di nuovo)*); HyperLevel lo rinnova prima che scadano i sette giorni.

Un push è solo un segnale (“qualcosa è cambiato”, l'history id); la sincronizzazione vera e propria legge tramite l'API. Indirizzi sconosciuti,
consegne duplicate e richieste con un corpo illeggibile vengono confermati e ignorati.

<a id="microsoft-graph-change-notifications"></a>
### Notifiche di modifica di Microsoft Graph

Serve un **indirizzo https pubblico** (`PGHL_BASE_URL`). HyperLevel crea una sottoscrizione per casella su `me/messages` (o
`users/<shared>/messages`) con un **`clientState`** casuale (sigillato), risponde al **validation handshake** di Microsoft (il
`validationToken` viene restituito come testo semplice) e accetta le notifiche solo con il `clientState` corrispondente (altrimenti `401`).
Le sottoscrizioni durano meno di 3 giorni; vengono rinnovate in background, e l'endpoint **lifecycle** gestisce
`reauthorizationRequired` (rinnovo), `subscriptionRemoved` (nuova sottoscrizione) e `missed` (lettura immediata). Se non è possibile creare
la sottoscrizione (nessun indirizzo pubblico, firewall), la casella viene controllata periodicamente e la card ne spiega il motivo.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Gli ambiti con restrizioni di Google e cosa fare

Google classifica gli ambiti Gmail: **`gmail.modify` e `gmail.readonly` sono “restricted”** (con restrizioni), `gmail.send` è “sensitive” (sensibile).
Per un'**app pubblica in produzione** che conserva su un server dati ottenuti con ambiti con restrizioni (come fa HyperLevel), Google richiede
la **verifica dell'app OAuth più una valutazione di sicurezza annuale (CASA, da parte di un valutatore approvato)**: un impegno e un costo reali, e
le regole cambiano, quindi controlla i requisiti attuali di Google prima di farci affidamento.

Cosa significa per te:

| Opzione | Quando è adatta | Verifica? | Svantaggi |
| --- | --- | --- | --- |
| **App propria dell'agenzia in “Testing” con utenti di test** | tu e il tuo team/clienti (fino a 100 utenti di test che elenchi) | nessuna | in modalità test i **refresh token scadono dopo 7 giorni**: bisogna riconnettersi ogni settimana (la card mostra *riconnetti*) |
| **App interna (Google Workspace)** | tutti sono in un'unica organizzazione Workspace; imposta il tipo di utente della schermata di consenso su *Internal* | nessuna | solo account di quell'organizzazione; i token non scadono |
| **Produzione, verificata** | molti clienti esterni connettono il loro Gmail | verifica **e** CASA | costi, tempo, rivalutazione annuale |
| **Solo invio** (`gmail.send`, livello di accesso *Solo invio*) | ti serve soltanto inviare tramite Gmail (email dei workflow) | verifica per ambito sensibile, niente CASA | nessuna sincronizzazione, nessuna lettura |
| **IMAP con una password per le app** (la precedente [sincronizzazione IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail)) | piccole installazioni, senza voler creare un'app OAuth | nessuna | niente push, niente etichette/indicatori in entrambe le direzioni, niente risposte nel thread |

Per un'agenzia che usa il self-hosting la risposta abituale è *Testing* (riconnessione settimanale) o *Internal*. Un'app in produzione non verificata è
limitata a 100 utenti, con una schermata di avviso. La schermata di consenso richiede un nome dell'app, un'email di assistenza e un dominio autorizzato;
niente di tutto questo è un limite di HyperLevel: è la policy di Google per i dati di Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Permessi Microsoft e consenso dell'amministratore

I **permessi di posta delegati di Microsoft Graph non richiedono alcuna verifica particolare** da parte di Microsoft: `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` e le varianti `.Shared` possono essere richiesti da qualsiasi app registrata. Due cose possono comunque essere d'intralcio:

- **Impostazioni di consenso del tenant.** Molte organizzazioni permettono agli utenti di dare il consenso solo a un breve elenco di permessi a basso rischio (o solo
  ad app di *verified publishers*). In tal caso un **amministratore del tenant deve concedere il consenso** una volta: Entra admin center →
  Enterprise applications → la tua app → Permissions → *Grant admin consent*, oppure invia all'amministratore
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. Da quel momento il flusso di connessione funziona per tutti
  gli utenti di quel tenant.
- Le **caselle condivise** richiedono gli ambiti `.Shared` *e* che la persona che ha effettuato l'accesso abbia **Full Access** (lettura/gestione) o
  **Send As / Send on Behalf** (invio) sulla casella nell'Exchange admin center. HyperLevel controlla l'accesso durante la connessione.

Impostazione del tenant: `common` accetta account aziendali e personali, `organizations` solo account aziendali, oppure inserisci l'id di un tenant.
Il client secret dell'app scade (dopo al massimo 24 mesi): creane uno nuovo prima della scadenza.

<a id="security-and-privacy"></a>
## Sicurezza e privacy

- I token (di accesso e di refresh) sono sigillati con AES-256-GCM come ogni credenziale salvata e non lasciano mai il server; nulla
  nelle risposte dell'API li contiene (il test sulla fuga di segreti copre le nuove route).
- Il flusso OAuth usa PKCE (S256) e uno `state` firmato che scade dopo 10 minuti, è legato alla sessione del browser e
  può essere usato una sola volta. Per connettersi serve un accesso dal browser; chiavi e MCP non possono connettere né disconnettere le caselle.
- Isolamento dei sub-account: ogni route filtra per sub-account; la casella di un sub-account è invisibile agli altri
  (verificato anche nel test di isolamento dei tenant). Aree: gestione = *Impostazioni*, lavoro nella posta in arrivo = *Conversazioni*.
- Le caselle personali possono essere usate solo dal proprietario, in una sessione o nell'app.
- I controlli del token Pub/Sub e del `clientState` di Graph sono descritti sopra; i webhook non rivelano nulla e confermano la ricezione
  anche dei corpi inutilizzabili.
- Ogni scrittura è nel registro di audit (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **La disconnessione** revoca l'autorizzazione presso Google (Microsoft non permette di revocare un singolo token: rimuovi l'app anche in
  *myaccount.microsoft.com → Privacy → Apps*), ferma il push ed elimina i token e la corrispondenza di sincronizzazione. Le email già presenti nelle
  conversazioni **restano** (per rimuoverle elimina il contatto, oppure usa la cancellazione GDPR).
- GDPR: la cancellazione di un contatto rimuove anche le righe di corrispondenza delle sue email; le email nella casella appartengono al proprietario della casella.
- Sicurezza degli agenti: HyperLevel Agent tratta le email come contenuto non attendibile; `ghl_mail_send` è uno strumento *sensibile* (chiede conferma prima di
  inviare, a meno che un admin non abbia disattivato questa richiesta), `ghl_mail_draft` crea soltanto una bozza.

<a id="api-and-mcp"></a>
## API e MCP

Route (limitate al sub-account, `x-location-id`; l'*area* decide chi può chiamarle):

| Area | Route |
| --- | --- |
| Impostazioni | `GET /api/mailboxes` (mailboxes, providers, push readiness), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agenzia | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Conversazioni | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Pubblica | `GET /oauth/<google\|microsoft>/callback` (condivisa con calendario e Business Profile), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` e `/hooks/mailbox/graph/lifecycle` |
| Hook della posta in arrivo | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` filtra per casella; le righe contengono `mail: {folder, labels, label_names, mailboxes}`; `GET /api/conversations/:id/messages` aggiunge `mail` (folder, labels, flags, attachments con URL di download) a ogni messaggio |
| App mobile | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Corpo per l'invio: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Strumenti MCP (ogni strumento inoltra a queste route, quindi valgono i permessi e il registro di audit):

- `ghl_mailbox_list`: le caselle del sub-account (mai quelle personali), stato, funzionalità.
- `ghl_mail_search`: cerca nelle email sincronizzate (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`), `remote=true` cerca in Gmail/Outlook.
- `ghl_mail_draft`: crea (o, con `draft_id`, modifica) una bozza nella casella; non viene inviato nulla.
- `ghl_mail_send`: invia, rispondi in un thread (`reply_to_message_id`), invia una bozza (`draft_id`) o programma (`send_at`).

<a id="troubleshooting"></a>
## Risoluzione dei problemi

| Sintomo | Causa / soluzione |
| --- | --- |
| “L'agenzia non ha ancora inserito un'app Google” | inserisci l'app OAuth in *Agenzia → Integrazioni* |
| Google: *Access blocked* / "app not verified" | l'account non è un **utente di test** dell'app (Testing), oppure l'app è *Internal* e l'account non fa parte dell'organizzazione |
| Google: bisogna riconnettersi ogni settimana | l'app è in *Testing*: i refresh token scadono dopo 7 giorni; usa *Internal*, oppure pubblica l'app e falla verificare |
| Google: `Gmail API has not been used in project … or it is disabled` | abilita la **Gmail API** nel progetto Cloud |
| Microsoft: "Need admin approval" | un amministratore del tenant deve dare il consenso, vedi sopra |
| Casella condivisa di Outlook: “Nessun accesso alla casella condivisa” | l'account ha bisogno di Full Access / Send As su di essa |
| La casella mostra **riconnetti** | l'autorizzazione è stata revocata o è scaduta (cambio password, amministratore, limite di 7 giorni in test): *Riconnetti* sulla card |
| Le email non arrivano in pochi secondi | nessun push configurato → controllo ogni 3 minuti; vedi la card del push |
| Da una casella personale non viene importato nulla | aggiungi una regola di instradamento o un sub-account predefinito |
| “Non c'è nulla da archiviare” | l'email è in una casella che non puoi modificare (casella personale di un'altra persona, accesso in sola lettura) |
| Manca un'email | fuori dal periodo di sincronizzazione, in una cartella/etichetta non selezionata, in Spam/Cestino, o in Promozioni/Social di Gmail (disattiva l'esclusione nelle impostazioni) |

<a id="for-developers"></a>
## Per sviluppatori

- File: `server/modules/mailboxes.ts` (tabelle, connessione OAuth, impostazioni, processo di sincronizzazione, hook della posta in arrivo, voce di catalogo),
  `mailbox-mail.ts` (`/api/mail/*`, trasporto per i workflow, strumenti MCP, mobile), `mailbox-push.ts` (endpoint push, registrazione,
  rinnovo); `server/services/mailbox-sync.ts` (motore, outbox), `mailbox-gmail.ts` e `mailbox-graph.ts` (client dietro
  un'unica `MailApi`), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (controlli dei token),
  `mailbox-kit.ts` (tipi, ambiti, MIME); interfaccia in `web/src/pages/Mailboxes.tsx`.
- OAuth: scopo `mail` di `oauth_connections`; `modules/oauth-connect.ts` passa il callback condiviso a
  `app.services.oauthPurposes.mail`. I token arrivano da `app.services.oauth.token(connectionId)`.
- Hook della posta in arrivo aggiunti a `modules/conversations.ts`: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  Il provider `mailbox` si inserisce in `deliverEmail` tramite `app.services.emailTransports`.
- I test usano endpoint Gmail/Graph/OAuth fittizi (`tests/mailbox-fakes.ts`) tramite `app.services.oauthFetch`:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Nulla comunica con
  i servizi reali.
