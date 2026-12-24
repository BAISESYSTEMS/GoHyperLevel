[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · **Italiano** · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Officina, plugin e Marketplace

Le richieste inviate dalle persone vengono realizzate da agenti IA: all'inizio solo per la persona (o il sub-account) che le ha fatte,
poi, se si dimostrano valide, per tutti.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- L'**Officina** (`/app/werkstatt`) è il luogo in cui si realizza una richiesta: con *Fai creare* su una richiesta (o nella schermata finale di
  “Invia una richiesta”) l'IA propone un piano, chi ha fatto la richiesta lo conferma e la creazione viene eseguita con un registro, il controllo dei costi e
  un budget mensile per sub-account.
- Il **Marketplace** (`/app/marktplatz`) è il luogo in cui si scoprono e si installano i plugin, con categorie, ricerca,
  screenshot, valutazioni, numero di installazioni, schermate di consenso, aggiornamenti e disinstallazione.
- I **plugin** sono piccole app che funzionano in una sandbox: una pagina nel menu, un pannello nella pagina del contatto o dell'opportunità, un widget della dashboard,
  un'azione del workflow o un job programmato.

Entrambi i nomi si trovano in un'unica costante, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts): se li cambi
lì, i messaggi del server e l'app web si adeguano. L'interfaccia originale è in tedesco; questa pagina è in italiano.

- [Screenshot](#screenshots)
- [Architettura](#architecture)
- [Regole, approvazione e budget](#policy-approval-and-budget)
- [Controllo del modello e livello di ragionamento](#model-gate-and-denkstufe)
- [Rete di sicurezza](#sicherheitsnetz)
- [Nella chat con l'agente](#in-the-agent-chat)
- [Licenza: core AGPL e Pro](#license-agpl-core-and-pro)
- [Modello di sicurezza](#security-model)
- [Scrivere un plugin a mano](#writing-a-plugin-by-hand)
- [Marketplace](#marktplatz)
- [Livello 3: funzioni core e feature flag](#stage-3-core-features-and-feature-flags)
- [Strumenti MCP e agente](#mcp-tools-and-the-agent)
- [Configurazione](#configuration)
- [Smoke test dal vivo](#live-smoke-test)
- [Come provare l'Officina](#so-testest-du-die-werkstatt) (guida per i tester)

<a id="screenshots"></a>
## Screenshot

| | Chiaro | Scuro | Telefono |
| --- | --- | --- | --- |
| Il piano di creazione (cosa viene creato, permessi, costi) | [![Piano](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Piano, scuro](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Piano, telefono](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Un plugin in funzione (Semaforo opportunità, iframe in sandbox) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, scuro](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, telefono](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| Il Marketplace | [![Marketplace](assets/marktplatz.png)](assets/marktplatz.png) | [![Marketplace, scuro](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marketplace, telefono](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

La rete di sicurezza e la chat con l'agente (screenshot realizzati con `scripts/werkstatt-safety-screenshots.ts`, IA con risposte predefinite, dati dimostrativi fittizi):

| | Chiaro | Scuro | Telefono |
| --- | --- | --- | --- |
| Chat con l'agente: il piano come card, confermato dalla persona stessa con un pulsante | [![Piano in chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Piano in chat, scuro](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Piano in chat, telefono](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat con l'agente: finito, con l'anteprima in sandbox, Apri / Fai modificare / Scarta | [![Finito in chat](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Finito in chat, scuro](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Finito in chat, telefono](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat con l'agente: “rendi le card più marcate” → versione 2 con il riepilogo delle differenze | [![Modifica in chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Modifica in chat, scuro](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Modifica in chat, telefono](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Finestra di pubblicazione: verifica e secondo parere affiancati | [![Pubblicazione](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Pubblicazione, scuro](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Pubblicazione, telefono](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Le versioni con i loro sigilli e le differenze | [![Versioni](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versioni, scuro](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versioni, telefono](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| Il controllo del modello dice di no (è connesso un modello di uso quotidiano) | [![Controllo del modello](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Controllo del modello, scuro](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Controllo del modello, telefono](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Regole: modello minimo | [![Regole sul modello](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Regole sul modello, scuro](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Regole sul modello, telefono](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Provider IA → Livello di ragionamento | [![Livello di ragionamento](assets/ai-effort.png)](assets/ai-effort.png) | [![Livello di ragionamento, scuro](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Livello di ragionamento, telefono](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

La pagina di dettaglio di un plugin con l'anteprima dal vivo ([immagine](assets/marktplatz-detail.png)), una richiesta completata con il suo registro
([immagine](assets/werkstatt-build-done.png)) e la schermata delle regole ([immagine](assets/werkstatt-policy.png)). Sono realizzate
a partire da un'istanza dimostrativa fittizia con `scripts/werkstatt-screenshots.ts` (IA con risposte predefinite, nessuna chiave; vedi
[Configurazione](#configuration)).

<a id="architecture"></a>
## Architettura

Tutto è composto da moduli propri; ai moduli delle funzioni esistenti non è stato aggiunto nulla, a parte piccoli hook
(`app.services`, un elenco di guard, il registro delle azioni dei workflow).

| Modulo | Cosa fa |
| --- | --- |
| `modules/werkstatt.ts` | Creazioni: analisi → piano → consenso → (approvazione) → creazione, registro, avanzamento, costi, avvisi nell'app, regole, simulazione |
| `modules/plugins.ts` | Archivio dei plugin (versioni, installazioni, ambiti di rollout), la route del ponte, le route isolate dell'interfaccia, l'azione del workflow `plugin_action`, lo scheduler dei job, esportazione/importazione |
| `modules/marktplatz.ts` | Catalogo, installazione con consenso, aggiornamenti, valutazioni, screenshot, verifica di sicurezza IA e pubblicazione |
| `modules/werkstatt-core.ts` | Livello 3: specifica + issue GitHub per un coding agent, monitoraggio dello stato, “presente nel core” |
| `modules/werkstatt-tools.ts` | Strumenti MCP e indicazione per l'agente |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` e la schermata per gli admin |
| `modules/ai-effort.ts` | Impostazioni del livello di ragionamento (predefinito dell'agenzia, per funzione, per sub-account) per `aiRun` e per la chat con l'agente |
| `modules/license.ts` | `app.services.license.has('pro')`: uno stub che risponde sì finché non esiste un sistema di licenze |
| `services/werkstatt/*` | Logica pura: manifest, controlli statici, ponte, esecuzione in sandbox, passaggi dichiarativi, prompt di generazione, regole, stato di salute, controllo del modello (`modelgate.ts`, `models.ts`), firma (`signing.ts`, `trust.ts`), secondo parere, differenze tra versioni e badge |
| `services/ai-effort.ts` | Quale livello di ragionamento accetta un modello e cosa riceve ciascun provider |
| `web/src/werkstatt/ChatCards.tsx` | Le card della chat con l'agente (piano, avanzamento dal vivo, anteprima, differenze), un chunk caricato solo quando serve |

**Due livelli di creazione.** L'IA (tramite `app.services.aiRun`, quindi funziona con Anthropic, OpenAI e qualsiasi
connessione compatibile con OpenAI, come OpenRouter; output strutturato) decide per ogni richiesta:

1. **Livello 1 “Configurazione”**: senza codice. Un piano fatto di elementi già esistenti, creati tramite la normale API a nome
   dell'utente che ha fatto la richiesta e solo nel suo sub-account: workflow (come bozze), campi personalizzati, oggetti personalizzati, proprietà,
   report, dashboard, agenti IA personalizzati (privati), modelli, moduli, pipeline, tag. Tutto si può annullare.
2. **Livello 2 “Mini app”**: un plugin, cioè manifest + interfaccia + logica server facoltativa. L'IA è trattata come un autore non attendibile:
   il suo output viene letto, validato, controllato in modo statico e sottoposto ad autotest nella sandbox; i problemi tornano al modello
   (fino al numero di *Cicli di correzione dell'IA* previsto dalle regole, 2 per impostazione predefinita) prima che la creazione si interrompa con un messaggio leggibile. Il registro resta.

**Il ciclo di vita di una richiesta nell'Officina:** `planning` → `planned` (il piano: cosa viene creato, permessi, costi stimati) →
`awaiting_approval` (solo se le regole lo prevedono) → `building` → `done` | `failed`; `cancelled`, `rejected` e `undone`
sono gli altri esiti. Durante il lavoro la creazione mostra una riga di avanzamento con i nomi dei passaggi (“Passaggio 2 di 3: …”,
“Rielaborazione del plugin (tentativo 2 di 3)”): la pagina si aggiorna ogni 1,5 s.

**Notifiche.** Piano pronto, approvazione necessaria, approvata/rifiutata, completata/non riuscita: una voce nell'app (striscia nella
pagina dell'Officina, badge sulla voce di menu), una notifica push e, per le decisioni che qualcuno sta aspettando, un'email.
La richiesta di approvazione arriva a tutti gli admin con due pulsanti push *Approva* / *Rifiuta* e due link nell'email
(`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). I link si limitano ad **aprire** la richiesta con il suo piano e
una finestra di conferma: nulla viene mai deciso da un link o da un pulsante premuto direttamente sulla notifica.
Il tipo di push `werkstatt` si può disattivare per ogni utente come gli altri tipi; le email rispettano l'interruttore “Email quando il team risponde o lo stato cambia”
di *Errori e richieste*. Le richieste e gli allarmi che appartengono a un sub-account arrivano anche nel feed delle notifiche dell'app per telefono
(`/api/mobile/feed`, tipo di evento `werkstatt`); le versioni dell'app che non conoscono questo tipo lo ignorano.

**Ciclo di vita del plugin.** Un plugin ha versioni (`1.0.0`, `1.0.1`, …) con un elenco delle modifiche; la prima nasce **privata**
(solo per l'autore). *Fai modificare* scrive una nuova versione a partire dal feedback in chat (prima viene mostrata la stima); le versioni precedenti restano
e si possono ripristinare. Una versione che chiede più permessi di quella attiva richiede un nuovo consenso prima di
diventare attiva. Ambiti di rollout: `private` → `location` (il sub-account) → `agency` (tutti i sub-account, solo admin) →
`marketplace` (solo admin, dopo la verifica di sicurezza).

<a id="policy-approval-and-budget"></a>
## Regole, approvazione e budget

*Officina → Regole* (admin; valgono per tutta l'agenzia, salvate in `agency_settings`). I valori predefiniti sono prudenti:

| Impostazione | Predefinito | Significato |
| --- | --- | --- |
| Chi può far creare plugin (`who`) | `admins` | `admins`, `team` (persone con il permesso “Impostazioni”) o `everyone` di un sub-account |
| Altre persone autorizzate / altri sub-account autorizzati (`allow_users`, `allow_locations`) | vuoto | Solo concessioni: queste persone (o tutti gli utenti di questi sub-account) possono far creare plugin anche quando `who` è `admins`. Non limita mai un `who` più ampio. |
| Approvazione (`approval`) | attiva | Le creazioni di chi non è admin aspettano l'approvazione di un admin |
| Budget (`budget_usd`, `budgets`) | 5 $ al mese per sub-account | Contano tutti i costi IA dell'Officina (piani, creazioni, modifiche, verifiche, specifiche); quando è esaurito non parte nulla di nuovo. È possibile un importo proprio per ogni sub-account. |
| Cicli di correzione dell'IA (`repair_rounds`) | 2 | Quante volte il modello può correggere una risposta inutilizzabile o un controllo non superato (0–4) |
| Logica server (`server_logic`) | `script` | `script` (sandbox), `declarative` (solo passaggi) oppure `off` |
| Host esterni (`allowed_hosts`) | nessuno | Host che un plugin può dichiarare per immagini/font/script/connessioni |
| Arresto di emergenza (`kill`) | 10 errori in 10 min e ≥ 50%, oppure una media di 8000 ms su ≥ 10 chiamate | Vedi [Arresto di emergenza](#kill-switch) |
| Modello minimo (`model_gate`) | attivo, tutte e quattro le famiglie, versioni più recenti, livello 1 con il modello normale | Vedi [Controllo del modello](#model-gate-mindest-modell) |
| Secondo parere (`second_opinion`) | attivo | Pro; la pubblicazione aspetta un secondo parere quando è connesso un secondo modello |
| Plugin firmati (`trusted_keys`) | nessuno | Chiavi pubbliche Ed25519 i cui pacchetti firmati sono considerati “firmati” (le chiavi di HyperLevel sono integrate) |
| Funzioni core (`core`) | – | Repository GitHub, agente (`@codex` / `@claude`), sub-account che contiene il token GitHub |

Costi: il piano mostra il modello e una stima (caso tipico e caso peggiore con i cicli di correzione) prima che chi ha fatto la richiesta
confermi; il costo reale della creazione (in base all'utilizzo indicato dal provider) si aggiunge alla richiesta e al totale del mese. La connessione
IA usata è quella che `aiRun` determina per il sub-account: l'assegnazione BYOK per “Testo” (del sub-account o
dell'agenzia), altrimenti la chiave Anthropic/OpenAI propria dell'assistente. **L'assistente IA deve essere attivo nel
sub-account** (Impostazioni → Assistente IA): se non lo è, l'Officina lo segnala con un avviso preciso.

<a id="model-gate-and-denkstufe"></a>
## Controllo del modello e livello di ragionamento

<a id="model-gate-mindest-modell"></a>
### Controllo del modello (modello minimo)

Quando si tratta di scrivere e valutare codice, il risultato vale quanto il modello che c'è dietro. Per questo l'Officina lavora solo con un **modello di
punta**: *Officina → Regole → Modello minimo per l'Officina*. Quattro famiglie sono integrate e vengono riconosciute senza distinzione tra maiuscole e minuscole, anche quando sono precedute
dal prefisso del vendor di OpenRouter (`anthropic/claude-opus-5.5`):

| Famiglia | Schemi |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- Valgono anche le **versioni più recenti di queste famiglie**, come GPT-7 Sol, Claude Opus 5.6, Fable 6… (interruttore, attivo per impostazione predefinita). Le versioni
  vengono confrontate, non indovinate: `claude-opus-4-20250514` non è più recente.
- Gli admin possono disattivare le famiglie una per una e aggiungere **schemi personalizzati** (`*my-model*`; glob con almeno tre caratteri
  fissi, quindi nessun `*` generico).
- **Il livello 1 può usare il modello normale** (interruttore, attivo per impostazione predefinita): pianificare e creare una configurazione con elementi già esistenti
  (senza codice) funziona con qualsiasi modello connesso. Il piano di una mini app fatto con un modello più debole viene mostrato con il rifiuto; *Ricrea
  piano* lo rifà quando è connesso un modello di punta.
- Cosa è soggetto al controllo: la scrittura dei plugin (`werkstatt_build`, anche “Fai modificare”), la verifica di sicurezza e il secondo parere,
  le specifiche delle funzioni core e, se il livello 1 con il modello normale è disattivato, anche il piano. Il controllo avviene prima di consumare un solo
  token e di nuovo quando parte la creazione.
- Il rifiuto è scritto in parole semplici, con un link: “Per l'Officina serve un modello di punta (ad es. GPT-6 Sol, Astra,
  Claude Opus 5.5 o Fable 5.5): al momento è impostato “…”. Scegli in Impostazioni → Provider IA un modello adatto per “Officina”
  (`/app/settings/ai-providers`).” (ai membri viene detto di chiedere a un admin).

**Quale modello lavora per l'Officina** è una funzione di assegnazione a sé in *Impostazioni → Provider IA → Quale modello per
cosa?*: **Officina** (creazioni, modifiche, piani, specifiche; in mancanza vale **Testo**) e **Officina: secondo parere** (il
secondo revisore, vedi [Rete di sicurezza](#sicherheitsnetz)). Per entrambe puoi digitare un ID modello.

<a id="denkstufe-reasoning-effort"></a>
### Livello di ragionamento (reasoning effort)

*Impostazioni → Provider IA → Livello di ragionamento*: quanto a fondo ragionano i modelli. Un **Livello di ragionamento (predefinito)**, già impostato su
**massimo (`xhigh`)**, e un livello facoltativo per ogni funzione: agente IA, Officina (creazione, modifiche, specifiche), Officina
(verifica, secondo parere), testi IA rapidi, riepiloghi, agente telefonico. Si può impostare per tutta l'agenzia e, facoltativamente,
per ogni sub-account (prevale il valore del sub-account). Un livello più alto consuma più token e richiede più tempo; per l'agente telefonico e
i testi rapidi di solito ne basta uno più basso. **L'Officina non scende mai sotto “alto”**: un'impostazione più bassa viene alzata.

Cosa riceve un provider:

| Protocollo | Parametro |
| --- | --- |
| Anthropic Messages | `output_config.effort` (famiglia Claude 5; Haiku non ne ha) |
| OpenAI Responses | `reasoning.effort` (gpt-5, serie o, gpt-6) |
| Chat Completions compatibili con OpenAI (OpenAI, Azure, il livello di compatibilità di Gemini, Groq…) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Un modello che non accetta il livello riceve **il più alto che supporta** e il registro della creazione lo segnala: *“IA: claude-sonnet-5-5
· livello di ragionamento alto (xhigh → high, non supportato dal modello)”*. A un modello senza alcun controllo del ragionamento non viene inviato nulla
nelle chiamate quotidiane. Se un provider rifiuta il livello, una chiamata quotidiana viene ripetuta una volta senza; l'Officina (che
non deve ragionare di meno senza dirlo) si ferma invece con un messaggio chiaro. Modello e livello di ragionamento sono mostrati in ogni creazione, in ogni
versione del plugin (riga dei badge) e nella simulazione. Per la tabella dei modelli vedi `services/ai-effort.ts`.

<a id="sicherheitsnetz"></a>
## Rete di sicurezza

La rete di sicurezza intorno a ciò che gli agenti IA creano, dalla prima riga fino al Marketplace:

- **Prima dell'esecuzione:** controlli statici, l'autotest nella sandbox con **uno smoke test per ogni punto di ingresso** (pagina, ogni pannello con
  il contesto del suo contatto o della sua opportunità, ogni widget, ogni azione e ogni job): un pannello che va in errore fa fallire la versione anche se
  la pagina funziona.
- **Riga dei badge su ogni versione** (pagina del plugin → *Versioni*): statico ✓ · test ✓ (con “3/3 punti di ingresso”) ·
  verifica di sicurezza superata · secondo parere · firmato / “non verificato” · modello e livello di ragionamento. Sotto l'elenco delle modifiche un
  riepilogo delle differenze dice cosa è cambiato (nuovi permessi, punti di ingresso, righe di interfaccia e di codice server).
- **Prima del Marketplace:** la verifica di sicurezza IA (checklist, solo con un modello di punta), poi, con **Pro**, un **secondo parere**
  di un *altro* modello di punta consentito. Deve essere diverso dal modello che ha scritto la versione e da quello che ha fatto la
  prima verifica; compila la stessa checklist in modo indipendente e la finestra di pubblicazione mostra i due giudizi affiancati
  con le differenze. Un secondo parere negativo blocca la pubblicazione; le note richiedono la stessa conferma esplicita di lettura. Quando è connesso un secondo
  modello (assegnazione *Officina: secondo parere*) e le regole lo richiedono (impostazione predefinita), la pubblicazione lo aspetta.
- **Durante l'esecuzione:** stato di salute per plugin (errori, **tempo di risposta medio**, utilizzo), l'[arresto di emergenza](#kill-switch) con
  notifica e il ripristino della versione precedente con un clic.
- **Le proposte per il core non vengono mai rilasciate in automatico.** *Proponi come funzione core* scrive solo una specifica e apre una issue; la pull
  request richiede una CI verde (typecheck, test, build) e la revisione di una persona, e la funzione parte dietro un feature flag
  (`core.<slug>`, disattivato). La issue lo dice chiaramente.

<a id="in-the-agent-chat"></a>
## Nella chat con l'agente

L'agente HyperLevel gestisce l'intero ciclo di vita nella conversazione (*Realtime Feature Lifecycle*):

1. **Una richiesta** (“Vorrei un semaforo che mostri quali opportunità sono ferme da tempo”): l'agente controlla prima il Marketplace
   (`ghl_list_plugins`), poi chiama `ghl_build_from_wish` (solo pianificazione: pochi centesimi, non crea nulla).
2. **Il piano come card** in chat: cosa viene creato, permessi con il rischio, costi stimati, modello e livello di ragionamento, più il
   messaggio del controllo del modello se quello connesso è troppo debole. La persona conferma con il **pulsante della card** (stessa
   route dell'Officina, stesso consenso: la conferma deve elencare esattamente i permessi del piano). L'agente da solo non
   conferma mai un piano, a meno che la persona non scriva “sì, crea” in chat; e anche allora l'agente chiede prima un'ulteriore conferma (classe
   *sensitive*, anche in “Autonomo”).
3. **Avanzamento dal vivo:** la stessa card mostra i nomi dei passaggi mentre la creazione è in corso (polling) e “In attesa di approvazione” quando le
   regole richiedono l'approvazione di un admin.
4. **Una card di anteprima:** il plugin finito appare direttamente in chat in un frame in sandbox (`sandbox="allow-scripts"`, senza
   `allow-same-origin`; pannelli in modalità dati di esempio) con i suoi sigilli e i pulsanti **Apri**, **Fai modificare** (un campo
   di testo con la stima dei costi), **Versione precedente** e **Scarta**.
5. **Modifiche conversando:** “Rendi le card più scure” → `ghl_change_plugin` → versione 2 con il riepilogo delle differenze nella
   card e nella risposta dell'agente; la versione precedente resta e per ripristinarla basta un clic.
6. **Gli admin** gestiscono il ciclo di vita dalla chat: `ghl_plugin_overview` (approvazioni in sospeso, plugin con stato di salute, verifica e
   stato nel Marketplace) e `ghl_plugin_admin` (approvare o rifiutare una richiesta, verifica, secondo parere, pubblicare, ritirare,
   ripristinare, disattivare, attivare, ambito di rollout, proposta per il core). Ogni azione chiede conferma; per pubblicare servono l'ID della verifica
   e l'approvazione esplicita dell'admin, esattamente come nella finestra di pubblicazione.

Solo la card più recente di una richiesta è interattiva; le precedenti si riducono a una riga. Le card sono un unico chunk che viene caricato
solo quando sullo schermo c'è un risultato di questi strumenti.

<a id="license-agpl-core-and-pro"></a>
## Licenza: core AGPL e Pro

L'esecuzione dei plugin e le **creazioni locali con la tua chiave IA** restano nel core AGPL e non chiedono mai una licenza: creazione,
sandbox, rollout privato / per sub-account / per tutta l'agenzia, esportazione/importazione di pacchetti non firmati, la singola verifica di sicurezza IA,
l'arresto di emergenza, il ripristino e la chat con l'agente. Alcune funzioni collegate sono **Pro** e sono soggette a un controllo della licenza
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`):

| Funzione Pro | Dove |
| --- | --- |
| Pubblicare nel **Marketplace** e installare da lì (per sub-account, con schermate di consenso) | route di pubblicazione, installazione e aggiornamento |
| Installare **plugin firmati da HyperLevel** (Ed25519) | importazione di un pacchetto con una firma valida di una chiave attendibile |
| Il **secondo parere** di un altro modello di punta | finestra di pubblicazione |
| Il **rollout avanzato**: una percentuale dei sub-account | fase “Percentuale” del feature flag |

Sfogliare il Marketplace, eseguire i plugin installati e tutto quanto descritto sopra resta disponibile senza licenza; se manca
la licenza compare un messaggio semplice (“…: funzione Pro, per cui serve una licenza HyperLevel Pro. Creare e
usare plugin continua a funzionare senza licenza.”) e le schermate segnalano questi punti con un piccolo **Pro**.

**Non esiste ancora un sistema di licenze.** `modules/license.ts` registra uno stub in cui `has()` è sempre `true`, quindi oggi nulla è
bloccato e chi ospita HyperLevel sul proprio server non deve cambiare niente. Un futuro modulo per le licenze dovrà solo assegnare il proprio
`app.services.license = { has(feature) }`; `hasPro()` considera un servizio mancante come licenza presente.

**Plugin firmati.** Un pacchetto (`*.gohigh-plugin.json`) può contenere una firma Ed25519 del suo contenuto (JSON canonico di
`format, bundle_version, plugin, version, integrity`). All'importazione l'app la confronta con le chiavi di cui si fida:

| Risultato | Significato | Installazione |
| --- | --- | --- |
| **firmato** | firma valida di una chiave attendibile (“firmato da HyperLevel” per le chiavi integrate) | Pro |
| **non verificato** (nessuna firma, o una chiave che questa installazione non conosce) | avviso con il motivo | solo dopo che chi importa ha spuntato “So che questo pacchetto non è verificato” (`accept_unverified`) |
| **non valido** | la firma non corrisponde al contenuto: modificato dopo la firma o contraffatto | rifiutata, senza possibilità di aggirarlo |

Chiavi attendibili: le chiavi HyperLevel integrate (`services/werkstatt/trusted-keys.ts`, solo chiavi pubbliche; l'ID integrato
vince sempre, nessuno può appropriarsene dalle impostazioni), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON) e *Officina → Regole →
Plugin firmati*. Un'installazione che imposta `PGHL_PLUGIN_SIGNING_KEY` firma le proprie esportazioni. `scripts/werkstatt-sign.mjs`
crea le chiavi e firma/verifica i pacchetti per gli editori:

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Per i maintainer:** la coppia di chiavi dell'editore HyperLevel deve essere generata da HyperLevel (non fare mai il commit della parte privata); la parte
> pubblica va in `GOHIGH_PUBLIC_KEYS`. Finché lì non è elencata una chiave, nessun pacchetto è considerato firmato da HyperLevel.

<a id="security-model"></a>
## Modello di sicurezza

Un plugin è codice scritto da un'IA (o da uno sconosciuto, se importato). Il progetto parte dal presupposto che sia ostile e sovrappone più
difese; nessuna fa affidamento sul buon comportamento del plugin.

**Isolamento dell'interfaccia (browser).** L'interfaccia del plugin è un documento servito da una route dedicata (`/plugin-frame/<version>`) e
incorporato come `<iframe sandbox="allow-scripts">`, **senza** `allow-same-origin`, quindi con un'origine opaca: niente
cookie, niente localStorage, nessun accesso all'app. La sua CSP (header della risposta *e* direttiva `sandbox` dell'iframe):
`default-src 'none'`; script/stili solo inline (più gli host dichiarati e consentiti dall'admin); `connect-src 'none'`;
niente frame, worker, oggetti. Comunica con l'app solo tramite `postMessage` con una **pagina host**
(`/plugin-host/<id>`, CSP con nonce, `frame-ancestors 'self'`). La pagina host confronta ogni richiesta con un catalogo
fisso di operazioni e con il manifest e la inoltra a `POST /api/plugins/<id>/call`. Il cookie di sessione e
l'header CSRF appartengono al frame dell'app, mai al plugin. La navigazione del frame viene rilevata e il plugin viene
fermato.

**Il ponte** (`services/werkstatt/bridge.ts`) è l'unico punto in cui le richieste del plugin diventano chiamate API. Per ogni
chiamata verifica che: (1) l'operazione sia nel catalogo; (2) lo **scope del manifest** del plugin la consenta (uno scope non
dichiarato viene negato e conteggiato come evento); (3) ci sia **l'area di permessi dell'utente** (`contacts`, `conversations`, …): un
membro senza accesso alle conversazioni non può leggerle tramite un plugin; (4) la chiamata venga fatta **a nome di quell'utente e
vincolata al sub-account attuale** tramite il chiamante interno delle route (mai una location dal corpo della richiesta);
i guard rifiutano per `via=plugin` tutto ciò che non è in un elenco di route consentite; (5) siano rispettati i limiti: 600 chiamate al minuto per
plugin e utente, IA 30 chiamate all'ora per plugin e sub-account, archivio 100 chiavi / 64 KB per valore / 512 KB per
plugin e sub-account. I record creati da un plugin vengono tracciati, così *Disinstalla → Fai anche pulizia* può rimuoverli. Di
proposito **non esiste uno scope per inviare messaggi, eliminare record o effettuare pagamenti**.

**Logica server in un processo figlio** (job, azioni del workflow con `server_mode: "script"`): il modello di permessi
di Node 22 (`node --permission` senza alcun `--allow-*`: niente file system, processi figli, worker, addon o WASI),
`--max-old-space-size=96`, `--disallow-code-generation-from-strings`, un timeout rigido con `SIGKILL`, un limite di chiamate
(200 per esecuzione) e l'IPC verso il ponte come unica via d'uscita. Dentro il processo figlio il codice gira in un contesto `vm` senza
privilegi impliciti (niente `process`, `require`, timer, typed array; generazione di codice da stringhe disattivata) e solo stringhe JSON
attraversano il confine, mai oggetti dell'host.

**Controlli statici prima che una versione possa essere attiva** (`services/werkstatt/checks.ts`): limiti di dimensione (interfaccia 200 KB, server
100 KB, passaggi 40 KB, totale 320 KB), API vietate (rete, archiviazione, eval/Function, `window.open`, navigazione,
worker, import dinamico, indizi di offuscamento…), tag/attributi vietati (`iframe`, `object`, `embed`, `base`, `meta`,
`link`, gestori di eventi inline con URL, `javascript:`), URL e host esterni solo se dichiarati nel manifest
**e** presenti nell'elenco consentito dall'admin, operazioni usate rispetto agli scope dichiarati, punti di ingresso rispetto al codice. Poi l'**autotest**
esegue ogni handler e gli script dell'interfaccia nella sandbox con dati di esempio (non viene letto né scritto nulla di reale).

**Limiti, detti con onestà.**

- Il modello di permessi di Node **non** limita la rete. Il runner modifica ogni funzione che apre una
  connessione (net/tls/http/https/http2/dgram/dns) e la prova della sandbox lo verifica, ma la garanzia più forte è
  un namespace di rete proprio: dove `unshare -rn` funziona (Linux con user namespace) il processo figlio gira al suo interno e non ha
  alcun dispositivo di rete. La schermata di stato (*Regole → Sandbox per script*) mostra quale delle due protezioni è attiva su questo server.
  Imposta `PGHL_PLUGIN_NETNS=off` per disattivare il namespace.
- `vm` da solo non è un confine di sicurezza; è uno strato sotto il modello di permessi, il limite di memoria, il
  timeout e il namespace.
- I controlli statici si basano su espressioni regolari; il codice offuscato può sfuggire. La vera protezione è l'isolamento durante l'esecuzione:
  per questo ci sono entrambi e per questo un plugin pubblicato riceve anche una verifica IA.
- Un bug del motore del browser potrebbe permettere di uscire dalla sandbox di un iframe; tieni aggiornato il browser. WebRTC viene neutralizzato
  all'avvio del frame e vietato dai controlli statici; il prefetch DNS è disattivato tramite header.
- L'IA che scrive un plugin può subire una prompt injection attraverso il testo della richiesta. La richiesta è trattata come dato, l'output viene
  letto in modo rigoroso e nulla di ciò che dice il modello viene eseguito prima dei controlli, dell'autotest e, per la condivisione, della
  verifica e di un admin.

<a id="why-two-kinds-of-server-logic"></a>
### Perché due tipi di logica server

Alcuni server non possono eseguire il processo figlio con permessi limitati (un Node vecchio, una sandbox che lo vieta, un container
senza `unshare`). Per questo l'Officina conosce i **passaggi dichiarativi**: un elenco di chiamate alle stesse operazioni con
`{{templates}}`, `foreach` e `if`, interpretato dal server stesso. Non viene eseguito codice, quindi non c'è nulla da cui
evadere. Le regole possono imporli (`server_logic: declarative`) e l'Officina li usa in automatico quando la
prova della sandbox fallisce, avvisando l'utente nel piano. I plugin con script sono l'opzione flessibile; quelli dichiarativi sono
quelli su cui puoi sempre contare, ovunque.

<a id="kill-switch"></a>
### Arresto di emergenza

Ogni errore di un plugin (segnalazioni di errore dell'interfaccia, esecuzioni non riuscite, chiamate negate) è un evento. Quando un plugin ha `errors` eventi in
`window_min` minuti e questi sono almeno la quota `ratio` dei suoi eventi, viene disattivato in tutti i sub-account, gli admin vengono
avvisati e in *Errori e richieste* viene registrato un errore automatico (con il rilevamento degli errori già esistente). Un admin può
riattivarlo (*Plugin → Riattiva*) o disattivarlo a mano.

**Conta anche la lentezza.** Quando il tempo di risposta medio di chiamate, job e azioni di un plugin nella finestra di tempo raggiunge
`latency_ms` (predefinito 8000 ms, 0 = disattivato) e ce ne sono state almeno `min_calls`, il plugin viene disattivato allo
stesso modo (“Troppo lento: in media 900 ms in 10 minuti…”). La pagina dell'Officina e la card sullo stato di salute del plugin mostrano la
media delle ultime 24 ore e il tasso di errore.

**Chi viene avvisato.** Gli admin e l'autore del plugin ricevono un avviso nell'app (tipo `alarm`), una notifica push con il
pulsante *Ripristina* e un'email con lo stesso link. Il link (`/app/werkstatt/plugins/<id>?action=rollback`) si limita ad
**aprire** la conferma del ripristino: nulla viene ripristinato da un link o da un pulsante sulla notifica stessa.

**Ripristino con un clic** (`POST /api/plugins/:id/rollback {version_id?}`): torna in funzione la versione precedente a quella attiva (o quella
indicata), per l'autore, per ogni installazione fissata sulla versione difettosa e, se il Marketplace la
offriva, per la pubblicazione nel catalogo (se la versione più vecchia non è mai stata verificata, il plugin viene invece ritirato). Un plugin fermato
viene riattivato da zero; la versione difettosa resta nell'elenco. Un ripristino non chiede mai nuovi permessi: la
versione più vecchia era già stata in funzione, quindi ciò di cui ha bisogno era già stato accettato.

<a id="writing-a-plugin-by-hand"></a>
## Scrivere un plugin a mano

L'IA non è indispensabile. Un plugin è un unico pacchetto JSON (`*.gohigh-plugin.json`); *Officina → I miei plugin → Importa
plugin* lo accetta, mostra l'elenco dei permessi ed esegue gli stessi controlli e lo stesso autotest di un plugin scritto dall'IA. *Esporta*
ne crea uno da qualsiasi plugin che puoi vedere: è anche il modo in cui chi ospita HyperLevel sul proprio server condivide i plugin.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

L'importazione valida di nuovo tutto, non si fida mai di ID o flag e avvia il plugin come **privato e non verificato**.

<a id="manifest-reference"></a>
### Riferimento del manifest

| Campo | Tipo | Note |
| --- | --- | --- |
| `name` | stringa, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Reso univoco per ogni installazione (suffisso) |
| `icon` | Nome in stile Lucide, ad es. `gift`, `sparkles`, `traffic-cone`, `star` | I nomi sconosciuti mostrano un pezzo di puzzle |
| `version` | `x.y.z` | Per le nuove versioni la imposta il server |
| `description` | stringa, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | elenco di chiavi di scope (max 20) | Solo quelli usati dal codice: la verifica segnala quelli inutilizzati |
| `entries.page` | `{ title, icon? }` | Una pagina nel menu sotto *Marketplace* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (max 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (max 3) | Dashboard |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (max 5) | Passaggio del workflow *Azione plugin*; i campi accettano segnaposto |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (max 3) | `at` è l'ora locale del sub-account |
| `server` | `{ mode: "script"\|"declarative" }` | Obbligatorio per azioni e job |
| `externalHosts` | elenco di nomi host (max 5) | Ha effetto solo se un admin li ha consentiti; predefinito: nessuno |
| `author` | stringa | facoltativo |

Serve almeno un punto di ingresso. Le chiavi sconosciute vengono rifiutate. Gli `id` sono composti da `a-z0-9_` e iniziano con una lettera.

**Scope** (`services/werkstatt/manifest.ts`; la schermata di consenso mostra etichetta, nota e rischio):

| Scope | Consente | Rischio |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | leggere contatti, note, attività / creare, aggiornare, assegnare tag | medio / alto |
| `notes:write` | aggiungere note ai contatti | medio |
| `tasks:read` / `tasks:write` | le tue attività / creare, aggiornare, completare | basso / medio |
| `conversations:read` | messaggi con i contatti | alto |
| `opportunities:read` / `opportunities:write` | opportunità e pipeline / spostare, cambiare stato e valore | basso / alto |
| `calendars:read` | appuntamenti | basso |
| `companies:read` / `companies:write` | aziende | basso / medio |
| `tickets:read`, `invoices:read` | ticket, fatture e preventivi | medio |
| `objects:read` / `objects:write` | record di oggetti personalizzati | basso / medio |
| `reports:read` | eseguire le query dei report | medio |
| `ai:run` | testo con il provider IA del sub-account (consuma token, 30 all'ora) | medio |

Per ogni operazione serve anche l'area di permessi dell'utente. `storage.*` (archivio del plugin) è sempre consentito.

**API dell'interfaccia** (dentro `ui_html`, un frammento del body con `<style>`/`<script>` inline; niente `<html>`, `<head>`, `<iframe>`…):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

Le operazioni sono `gohigh.<area>.<name>(args)` e restituiscono promise: `contacts.list/get/create/update/tag`, `notes.add`,
`tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Argomenti e risultati esatti: il blocco *Funktionen* della
guida per gli autori in [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) e
[`ops.ts`](../server/services/werkstatt/ops.ts). Con il frame arrivano variabili CSS già pronte (`--bg --panel --text --muted --line --brand …`,
chiaro/scuro) e classi (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge`…). Non disponibili:
`fetch`, `XMLHttpRequest`, archiviazione del browser, cookie, `eval`, `window.open`, `parent`, `postMessage`.

**Script server** (`server_js`, `server.mode: "script"`): JavaScript puro, senza `import`/`require`/`process`/timer.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

Job e azioni vengono eseguiti a nome dell'utente che ha installato il plugin (installazione privata: quella persona; sub-account o tutta l'agenzia:
l'admin che lo ha reso disponibile), con al massimo 200 chiamate e 10 secondi per esecuzione.

**Passaggi dichiarativi** (`steps`, `server.mode: "declarative"`):

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Passaggi: `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. Al massimo 50 passaggi, 3 livelli, 200 iterazioni. Segnaposto: `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Esempi** da cui partire (e da installare in *Officina → I miei plugin → Esempi da provare*): `geburtstags-erinnerungen`
(job giornaliero che crea attività, più una pagina), `deal-ampel` (widget della dashboard e pagina che mostra le opportunità come un semaforo),
`notizen-zusammenfassung` (pannello del contatto, riepilogo IA), `followup-aufgabe` (azione del workflow dichiarativa). Codice sorgente:
[`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## Marketplace

- **Installazione.** Per sub-account (permesso del team “Impostazioni”) o solo per te. La schermata di consenso elenca esattamente
  i permessi del manifest con il loro rischio; il server accetta l'installazione solo se il consenso corrisponde a quell'elenco.
  I plugin con logica server o host esterni non consentiti dalle regole non si possono installare.
- Gli **aggiornamenti** mostrano l'elenco delle modifiche dalla versione installata; i nuovi permessi richiedono un nuovo consenso, se restano uguali
  l'aggiornamento avviene senza chiedere.
- La **disinstallazione** rimuove il plugin dal sub-account; facoltativamente anche i dati che ha salvato e i record che vi ha
  creato.
- **Valutazioni e recensioni.** Chiunque abbia il plugin (anche finché è ancora privato: la valutazione aiuta l'admin
  a decidere) può dare da 1 a 5 stelle e scrivere una nota; il Marketplace mostra media, numero e installazioni.
- **Screenshot**: autori e admin ne caricano fino a quattro; gli admin possono acquisirne uno in automatico (da abilitare, vedi
  [Configurazione](#configuration)). La pagina di dettaglio ha anche un'**anteprima dal vivo con dati di esempio** che funziona nella stessa
  sandbox, senza dati reali.
- **Selezione.** Pubblicano solo gli admin, in due passaggi: una **verifica di sicurezza IA** (una checklist: scope ridotti al minimo, nessuna
  fuga di dati, nessuna risorsa esterna, nessuna API pericolosa, trattamento dei dati, scritture giustificate, injection verso l'IA, corrispondenza con la
  descrizione, robustezza) unita ai rilievi del programma stesso (che possono solo peggiorare il giudizio), poi
  l'approvazione dell'admin. `fail` blocca, `warn` richiede un “Ho letto le note e le accetto” esplicito. Una verifica vale
  per quella precisa versione. Verifica solo un modello di punta ([Controllo del modello](#model-gate-mindest-modell)); con **Pro** si aggiunge nel mezzo un **secondo parere**
  di un altro modello di punta ([Rete di sicurezza](#sicherheitsnetz)). Pubblicare, installare e aggiornare
  tramite il Marketplace sono funzioni Pro ([Licenza](#license-agpl-core-and-pro)); sfogliarlo è gratis.
- **Stato di salute** per plugin: installazioni, utilizzo, errori (24 h / 7 g), voti della richiesta, valutazione e l'arresto di emergenza.
- **Esportazione / importazione** come pacchetto JSON (vedi sopra).

<a id="stage-3-core-features-and-feature-flags"></a>
## Livello 3: funzioni core e feature flag

Per un plugin molto apprezzato gli admin scelgono *Proponi come funzione core*: l'IA scrive una specifica a partire dalla richiesta, dal codice
del plugin e dai suoi dati di utilizzo; il modulo **github-codex** apre una issue nel repository configurato con
un'istruzione `@codex` o `@claude` (il token GitHub è quello cifrato di *Impostazioni → Strumenti IA → GitHub per
Codex*; repository e agente si trovano nelle regole o si digitano nella finestra). Senza token o repository la finestra lo
segnala e la specifica viene conservata: la issue si può aprire più tardi in *Officina → Funzioni core*. La proposta viene seguita:
issue → pull request → merge. Quando la versione core esce (inserita a mano, o in automatico quando l'app raggiunge la
versione prevista di una proposta già unita) il plugin viene contrassegnato come **“presente nel core”** e le sue installazioni vengono **migrate**
(disattivate, dati conservati) o **ritirate** (rimosse); tutti quelli che lo avevano ricevono una notifica.

I **feature flag** permettono di introdurre le funzioni core per gradi: `Aus → Privat (chosen users) → Sub-Accounts (chosen) → Prozent
(a stable share of sub-accounts) → Alle` (disattivato → privato, per utenti scelti → sub-account scelti → percentuale, una quota stabile dei sub-account → tutti); ogni fase include le precedenti. La fase in percentuale è il rollout
avanzato ed è una funzione **Pro** (le altre fasi sono gratuite).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

L'app web può chiedere a `GET /api/flags/me` quali flag sono attivi per l'utente che ha effettuato l'accesso. Schermata per gli admin:
*Officina → Funzioni*.

<a id="mcp-tools-and-the-agent"></a>
## Strumenti MCP e agente

| Strumento | Cosa fa |
| --- | --- |
| `ghl_list_plugins` | Plugin visibili nel sub-account (e il Marketplace), con stato e stato di salute |
| `ghl_install_plugin` | Installa un plugin del Marketplace. La prima chiamata mostra solo i permessi; con `accept_permissions: true` (dopo che l'utente li ha visti) lo installa (Pro) |
| `ghl_build_from_wish` | Avvia una creazione da una richiesta o da un testo: stesse regole, controllo del modello, approvazione e budget dell'app; **pianifica soltanto** (la chat mostra il piano come card); con `build_id`, `confirm` e `accept_permissions` conferma il piano. `wait: false` risponde subito |
| `ghl_plugin_status` | Versione, stato, stato di salute, sigilli per versione, creazioni di un plugin; lo stato dal vivo e le differenze di una creazione |
| `ghl_change_plugin` | “Fai modificare”: una nuova versione a partire da una conversazione, restituisce il riepilogo delle differenze |
| `ghl_discard_plugin` | Elimina un plugin dell'utente (distruttivo: chiede sempre) |
| `ghl_plugin_overview` | Admin: richieste in attesa di approvazione, plugin con stato di salute, verifica e stato nel Marketplace |
| `ghl_plugin_admin` | Admin: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Hanno bisogno dell'identità di un utente (una chiave agenzia o una sessione), perché installare e creare avviene sempre *a nome di qualcuno*. La classe
di una chiamata dell'agente segue il rischio: pianificare è una normale scrittura (pochi centesimi); confermare una creazione, modificare, scartare e
lo strumento per gli admin sono *sensitive* (una card di conferma anche in “Autonomo”). L'agente HyperLevel riceve queste indicazioni nel suo prompt
(`app.services.agentPromptExtras`), vedi [Nella chat con l'agente](#in-the-agent-chat).

<a id="configuration"></a>
## Configurazione

| Impostazione | Dove | Note |
| --- | --- | --- |
| Regole | Officina → Regole | vedi sopra |
| Connessione IA | Impostazioni → Provider IA / Agenzia → Strumenti IA | Anthropic, OpenAI o qualsiasi preset compatibile con OpenAI; l'assegnazione “Testo” decide chi risponde ad `aiRun` |
| Assistente IA attivo | Impostazioni → Assistente IA | per sub-account |
| Livello di ragionamento | Impostazioni → Provider IA → Livello di ragionamento | predefinito `xhigh`; per funzione; l'Officina mai sotto `high` |
| Assegnazione “Officina”, “Officina: secondo parere” | Impostazioni → Provider IA → Quale modello per cosa? | quale modello crea / dà il secondo parere |
| Modello minimo, plugin firmati, secondo parere | Officina → Regole | vedi [Controllo del modello](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | ambiente | JSON `[{"id","label","public_key"}]`: altri editori i cui pacchetti firmati sono considerati “firmati” |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | ambiente | PEM PKCS#8 (`\n` consentito) + ID: questa installazione firma con questa chiave le sue esportazioni e la considera attendibile |
| `PGHL_PLUGIN_NETNS=off` | ambiente | Non usare `unshare -rn` per il processo figlio |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | ambiente | Acquisisce in automatico gli screenshot del Marketplace con un Chromium headless sul server (disattivato per impostazione predefinita: esegue un browser sul codice dei plugin) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | ambiente | Necessario nei container senza user namespace; toglie la sandbox propria di Chromium: solo in un container usa e getta |

Gli screenshot della documentazione e del README si creano con `npm run build && node --import tsx scripts/werkstatt-screenshots.ts`
(un'IA con risposte predefinite, nessuna chiave).

<a id="live-smoke-test"></a>
## Smoke test dal vivo

`scripts/werkstatt-smoke.mjs` controlla un'istanza in funzione **senza creare né spendere nulla**: elenca le regole
(chi può far creare plugin, approvazione, budget), le connessioni IA e le assegnazioni, esegue una *simulazione* per una richiesta di esempio (regole, disponibilità
dell'IA, budget, stima dei costi, dimensione del prompt: nessuna chiamata al modello, nulla viene salvato) e controlla la configurazione di GitHub per le proposte
di funzioni core.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Basta una chiave agenzia di sola lettura. Il codice di uscita 0 significa che tutto il necessario è a posto, 1 che qualcosa impedisce la creazione
(le righe contrassegnate con `FAIL`). `--live-plan` (da abilitare, costa pochi centesimi) chiede davvero un piano all'IA e poi annulla
la richiesta; `--json` stampa il risultato in un formato leggibile dalle macchine.

<a id="so-testest-du-die-werkstatt"></a>
## Come provare l'Officina

Per chi prova l'Officina per la prima volta, come membro di un proprio sub-account (ad es. Mia) e
come admin dell'agenzia.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Preparazione (admin, una sola volta, circa 5 minuti)

1. **Collega l'IA.** *Agenzia → Strumenti IA* (o *Impostazioni → Provider IA*): crea una connessione
   (Anthropic, OpenAI o un servizio compatibile con OpenAI come **OpenRouter**: inserisci la chiave, scegli il modello) e
   selezionala in *Quale modello per cosa?* per **Testo**. Consiglio: usa un modello potente, perché le mini app sono lunghe risposte JSON.
   **Importante:** le mini app vengono scritte e verificate solo da un **modello di punta** (GPT-6 Sol, Astra, Claude Opus 5.5 o
   Fable 5.5; tramite OpenRouter ad es. `anthropic/claude-opus-5.5`). Scegli questo modello nella stessa sezione per
   **Officina**: altrimenti l'Officina pianifica sì le configurazioni, ma rifiuta le mini app con un messaggio chiaro e
   un link a queste impostazioni. *Officina → Regole → Modello minimo per l'Officina* mostra e cambia la regola.
   *Facoltativo:* per **Officina: secondo parere** scegli un **altro** modello di punta (Pro): così, prima della
   pubblicazione, un secondo modello verifica in modo indipendente dal primo.
2. **Attiva l'assistente IA** in ogni sub-account in cui si creano plugin (*Impostazioni → Assistente IA*, interruttore attivo).
   Anche nel sub-account in cui, da admin, esegui la verifica di sicurezza.
3. **Abilita l'Officina.** *Officina → Regole*: “Chi può far creare plugin?” resta su *Solo admin (predefinito)*; in **Altre
   persone autorizzate** spunta il tester (ad es. Mia) o il suo sub-account. Lascia attiva l'**approvazione di un admin**
   e controlla il **budget** (predefinito: 5 $ al mese per sub-account). Salva.
4. *Facoltativo per il passaggio 10:* in *Impostazioni → Strumenti IA → GitHub per Codex* inserisci un token GitHub e
   imposta il repository (`besitzer/name`) nelle regole, in *Funzioni core*.
5. **Guarda il livello di ragionamento:** *Impostazioni → Provider IA → Livello di ragionamento*. Il valore predefinito è “massimo (xhigh)”; l'Officina non scende
   mai sotto “alto”. Per l'agente telefonico e i testi rapidi puoi impostarlo più basso (risparmi costi e tempo).
6. **Verifica:** `node scripts/werkstatt-smoke.mjs` (vedi [Smoke test dal vivo](#live-smoke-test)) segnala se è tutto
   pronto, senza costi, e mostra modello, livello di ragionamento, modello minimo e stato Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### Il flusso, passo per passo (come membro)

1. **Invia una richiesta.** In alto a destra *Feedback → Invia una richiesta*, ad es. “Vorrei vedere a colpo d'occhio quali
   opportunità non vengono toccate da tempo: verde, giallo, rosso.”
2. **Falla creare.** Nella finestra “Grazie!” (o più tardi nella pagina della richiesta) clicca su **Fai creare**, poi su *Crea
   piano*. Vedi dal vivo cosa sta facendo l'IA (“L'IA sta analizzando la richiesta…”). Di solito ci vuole mezzo
   minuto; puoi chiudere la finestra: poi trovi la richiesta in *Officina → Richieste*.
3. **Controlla il piano.** Il piano mostra il livello (*Configurazione* o *Mini app*), **cosa viene creato**, **quali
   permessi** servono (lettura/modifica, rischio) e i **costi IA stimati**. Metti la spunta, poi *Invia per
   approvazione* (o *Crea ora*, se non serve un'approvazione). Sotto è indicato **con quale modello e con quale
   livello di ragionamento** avviene la creazione. Se il modello è troppo debole, compare il messaggio “Per l'Officina serve un
   modello di punta…” con il pulsante *Vai ai provider IA*: dopo la correzione, *Ricrea piano* rifà il piano
   da capo.
4. **Approvazione (admin).** L'admin riceve un avviso nell'app (menu *Officina*, striscia “Novità per te”), una
   notifica push con **Approva / Rifiuta** e un'email con gli stessi link. I link aprono la richiesta con
   piano e costi; si decide solo nella finestra di conferma. Fino ad allora il membro vede **“In attesa di approvazione”** e riceve
   una notifica sulla decisione.
5. **Creazione.** Dopo l'approvazione parte la creazione; l'avanzamento si segue dal vivo nel registro (“L'IA sta scrivendo il plugin”,
   “Verifica di sicurezza e autotest in corso”, per le configurazioni “Passaggio 2 di 3…”). Se la risposta dell'IA
   è inutilizzabile, le vengono concessi altri tentativi fino al limite dei *Cicli di correzione dell'IA*; poi nella richiesta compare un messaggio di errore
   leggibile e il registro viene conservato.
6. **Il plugin privato.** Il plugin finito è attivo **solo per il membro** (appare sotto la voce di menu
   *Marketplace* oppure come pannello/widget). Gli altri, anche nello stesso sub-account, non lo vedono. In *Officina → I miei
   plugin* si vedono permessi, stato di salute e versioni.
7. **Prova e valuta.** Prova il plugin e, nella pagina del plugin, usa *Prova e valuta* (1–5 stelle + nota).
   Se qualcosa non ti piace: **Fai modificare** (mostra i costi stimati) → nuova versione dopo l'approvazione (se serve); quella
   precedente resta e si può riattivare in *Versioni*. Ogni versione porta i suoi **sigilli** (statico ✓, test ✓,
   verifica, secondo parere, firma, modello · livello di ragionamento) e un riepilogo di cosa è cambiato. **Ripristina**
   (in *Stato di salute*) rende di nuovo attuale la versione precedente con un clic.
8. **Pubblica (admin).** Nel plugin *Pubblica nel Marketplace*: prima la **verifica di sicurezza IA** (checklist
   con risultato), poi, con Pro e un secondo modello, il **secondo parere** (i due giudizi sono affiancati e, in caso di
   divergenze, è indicato il punto in cui differiscono), poi la tua conferma. Dopo, il plugin appare nel
   *Marketplace* per tutti i sub-account.
9. **Installa in un altro sub-account.** Un membro del team di un altro sub-account apre il
   *Marketplace*, guarda l'**anteprima dal vivo con dati di esempio**, legge i permessi e installa.
10. **Funzione core (admin).** Nel plugin *Proponi come funzione core*: l'IA scrive una specifica e crea una
    issue GitHub (`@codex` o `@claude`). Se manca il token GitHub, la finestra spiega esattamente cosa fare e la
    specifica resta salvata. Lo stato (issue → PR → merge) è in *Officina → Funzioni core*. Niente
    di tutto questo viene rilasciato in automatico: prima ci sono la CI, la revisione di una persona e un feature flag.
11. **Arresto di emergenza e ripristino (admin, facoltativo).** In *Regole → Arresto di emergenza* puoi impostare una
    soglia bassa (ad es. tempo di risposta 300 ms) e aprire il plugin più volte: si disattiva, admin e
    autore ricevono avviso, push ed email con **Ripristina**; un clic, e la versione precedente torna in funzione.

<a id="im-agent-chat-testen"></a>
### Provare nella chat con l'agente

1. *Impostazioni → Provider IA*: una connessione per l'agente (assegnazione **Agente IA**). L'agente ha bisogno di un modello che
   supporti gli strumenti; l'Officina stessa usa l'assegnazione “Officina”.
2. In chat (Ctrl/⌘ + J) scrivi una richiesta: “Vorrei un semaforo che mostri quali opportunità sono ferme da tempo.” L'agente
   pianifica e mostra il **piano come card**. Sei *tu* a cliccare su *Crea ora*: l'agente non conferma mai da solo.
3. La card mostra **dal vivo** i passaggi e poi un'**anteprima** nella sandbox con *Apri*, *Fai modificare*,
   *Versione precedente* e *Scarta*.
4. “Dai alle card un bordo più marcato”: l'agente chiede una breve conferma, crea la **versione 2** e riassume la modifica; la
   card mostra le differenze.
5. Da admin: “Ci sono approvazioni?”: l'agente mostra le richieste in attesa; “Approva la richiesta”, “Verifica il plugin”,
   “Pubblicalo”, “Ripristina la versione precedente”: ogni azione chiede prima conferma.

<a id="wenn-etwas-nicht-klappt"></a>
### Se qualcosa non funziona

| Messaggio | Significato / soluzione |
| --- | --- |
| “In Officina possono creare solo gli admin…” | Il tester non è autorizzato: Regole → *Altre persone autorizzate* |
| “L'assistente IA è disattivato.” | Vai in Impostazioni → Attiva assistente IA (nel sub-account del tester) |
| “Nessuna chiave API … salvata” | La connessione manca o è disattivata: controlla i provider IA e imposta l'assegnazione per *Testo* |
| “Il budget mensile di Officina è esaurito” | Regole → aumenta il budget (possibile per ogni sub-account) |
| “L'IA non ha fornito un piano/plugin utilizzabile neanche dopo … tentativi” | Il modello non sa fornire risposte strutturate (JSON): scegli un modello più potente, descrivi la richiesta con più precisione o aumenta i cicli di correzione |
| “Il plugin non ha superato la verifica automatica…” | Le verifiche (accessi vietati, autotest) sono elencate nel registro; di solito basta un nuovo tentativo o *Fai modificare* |
| “La sandbox per script non è disponibile su questo server” | Funzionano solo i plugin dichiarativi (vedi [Perché due tipi di logica server](#why-two-kinds-of-server-logic)) |
| “Non è ancora stato salvato nessun token GitHub” | Impostazioni → Strumenti IA → GitHub per Codex; repository nelle regole |
| “Per l'Officina serve un modello di punta (ad es. GPT-6 Sol, Astra, Claude Opus 5.5 o Fable 5.5)…” | Impostazioni → Provider IA → per **Officina** scegli un modello di punta; oppure aggiungi schemi personalizzati in *Regole → Modello minimo per l'Officina*. Le configurazioni (livello 1) funzionano anche senza |
| “… non accetta il livello di ragionamento “xhigh”” | Il modello del provider rifiuta il parametro: scegli un altro modello o, solo per le chiamate quotidiane, abbassa il livello di ragionamento (l'Officina non scende mai sotto “alto”) |
| “…: funzione Pro” | La pubblicazione nel Marketplace, i plugin firmati, il secondo parere e il rollout in percentuale richiedono la licenza Pro; creare e usare plugin no |
| “Non verificato: questo pacchetto non è firmato…” | Un pacchetto senza firma valida: installalo solo dopo aver messo la spunta esplicita e controlla da dove proviene |
| “Il secondo parere deve venire da un modello diverso…” | Per *Officina: secondo parere* scegli un modello di punta diverso da quello che ha creato e verificato per primo |

Tutto ciò che nasce durante le prove si può annullare: le configurazioni con *Annulla tutte le modifiche* nella richiesta,
i plugin con *Disinstalla* (facoltativamente con la pulizia) o *Elimina*.
