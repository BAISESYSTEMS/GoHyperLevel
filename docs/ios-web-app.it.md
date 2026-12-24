[English](ios-web-app.md) · [Español](ios-web-app.es.md) · [Français](ios-web-app.fr.md) · [Português](ios-web-app.pt.md) · **Italiano** · [Türkçe](ios-web-app.tr.md) · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad e pieghevoli: la web app installabile

Non c'è un'app iOS nativa, ed è una scelta: su iPhone e iPad HyperLevel funziona come **web app dalla schermata Home**, con una finestra propria
senza barre del browser, un'icona con il nome e il logo della tua agenzia, notifiche push, un numero sull'icona e layout pensati per
il telefono, l'iPad (verticale, orizzontale, Split View, Stage Manager) e i pieghevoli come l'iPhone Duo. Niente App Store, niente revisione,
nessuna fase di build: un aggiornamento è un deploy.

| Parte | Che cos'è | Dove |
| --- | --- | --- |
| **Installazione** | Meta per la schermata Home, icone touch in tutte le dimensioni, immagini di avvio per ogni schermo attuale di iPhone, iPad e pieghevoli in chiaro e scuro, un manifest con `display: standalone`; tutto con il colore, il nome e il logo della tua agenzia | `web/index.html` (le righe dell'head vengono scritte in fase di build), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Guida all'installazione** | Un pannello amichevole “Aggiungi alla schermata Home” con l'icona Condividi disegnata, mostrato pochi secondi dopo l'accesso su iOS (mai nell'app installata) e ricordato per ogni persona | `web/src/ios/InstallSheet.tsx`, anche in *Impostazioni → Il mio account → iPhone & iPad* |
| **Push** | Web Push dall'app installata (iOS/iPadOS 16.4+), un pulsante esplicito **Attiva notifiche**, un tocco su una notifica apre la pagina giusta | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Badge** | Il numero di messaggi non letti sull'icona dell'app (Badging API), impostato dall'app e da ogni messaggio push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Layout per telefono** | Sotto i 600 px: una barra in basso (Home, Messaggi, Contatti, Attività, Altro), un riquadro alla volta, con gestione della tastiera | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Layout per iPad / dispositivo aperto** | Da 600 px: la barra laterale ridotta a icone; da 720 px: lista e record affiancati (posta in arrivo, contatti, attività; i contatti solo mentre un contatto è aperto, altrimenti la tabella completa), le opportunità si aprono in un pannello laterale | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Tastiera, penna, puntatore** | ⌘K, ⌘N, ⌘/ (tieni premuto ⌘ per la panoramica), Esc; Apple Pencil scrive in ogni campo (Scribble); stati hover con un puntatore, nessun hover che resta dopo un tocco | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Tutto è costruito con parti già esistenti (service worker, Web Push, manifest, branding white label): non servono nuovi servizi, nessuna
impostazione da parte di chi fa self-hosting e nessun pacchetto npm. Web Push e installazione richiedono **HTTPS** (un certificato vero, oppure `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Che cosa è stato testato e che cosa no

Sii chiaro su questo punto quando prometti qualcosa ai clienti.

- **Testato in questo repository:** la logica pura (rilevamento, suggerimento di installazione con chiusura, passaggi per le notifiche push, badge, condivisione, tastiera,
  classi di larghezza, lettura della piega), il server (manifest, icone e immagini di avvio white label disegnate per ogni brand, il conteggio del badge, i payload
  push), il service worker con cache simulate (badge nelle notifiche push, clic sulle notifiche che non escono mai dall'app, cambio di
  sottoscrizione, pagina offline, dimensione della cache), i controlli sul CSS (dvh, campi da 16 px, parentesi bilanciate) e i **layout in Chromium headless
  con user agent iOS e le viewport di iPhone 15, iPhone SE, iPad Pro 12.9" (orizzontale e verticale), iPad mini, Split View
  (507 e 678 px) e iPhone Duo (chiuso e aperto), in chiaro e scuro**: `npm run ios:shots`. La stessa esecuzione **cambia la
  finestra 466×678 → 890×626 → 466×678 in un'unica sessione e controlla che route, pagina, posizione di scorrimento, finestra di dialogo aperta, menu aperto, testo
  digitato, selezione e focus si conservino senza ricaricare la pagina.**
- **Non testato su hardware:** un iPhone, iPad o iPhone Duo reale. Chromium non è WebKit: le barre degli strumenti di Safari, la tastiera
  sullo schermo (simulata restringendo la viewport visiva), l'installazione dalla schermata Home, il servizio push di Apple e la Badging
  API si comportano come documentato da Apple, ma qui non sono stati provati. Segnala qualsiasi differenza indicando dispositivo e versione di iOS.

<a id="install"></a>
## Installazione

1. Apri HyperLevel in **Safari** e accedi (su iOS/iPadOS 16.4+ anche qualsiasi altro browser può aggiungere web app; un browser integrato in un'app, come
   quello di Instagram o di Gmail, non può farlo: apri il link in Safari).
2. Tocca **Condividi** (iPhone: la barra in basso, iPad: in alto a destra; nelle versioni di iOS più recenti può trovarsi sotto **⋯**), scorri, tocca
   **Aggiungi alla schermata Home**, lascia attivo **Apri come app web**, tocca **Aggiungi**.
3. Da ora in poi apri HyperLevel da quell'icona. Dentro l'app devi **accedere ancora una volta**: Safari e l'app sulla schermata Home non
   condividono i cookie. La sessione dura poi quanto il tuo accesso (il cookie ha una durata, quindi resta anche dopo la chiusura dell'app).

Il pannello compare da solo pochi secondi dopo l'accesso su un iPhone o iPad in un browser. *Ho capito* lo nasconde
per due settimane, la seconda volta per due mesi, la terza (o *Non mostrare più*) per sempre; la scelta viene ricordata per ogni persona su quel
dispositivo. Non compare mai nell'app installata, nell'app Android o su altri sistemi. La stessa guida è sempre disponibile in
*Impostazioni → Il mio account → iPhone & iPad*.

### White label

Il **nome, il colore e il logo** dell'agenzia (*Agenzia → Branding*, oppure il branding di un cliente sul proprio dominio) vengono usati per

- il manifest (`name`, `short_name`, `theme_color`) e l'`apple-mobile-web-app-title`,
- le **icone touch** (120, 152, 167, 180 e 1024 px: opache e a tutto campo, gli angoli li arrotonda iOS) e le icone Android
  (192, 512 e una maskable da 512), disegnate sul server nel colore del brand con il logo (un PNG/JPEG caricato o collegato; con un SVG o senza
  logo compare la prima lettera del nome),
- le **immagini di avvio**: l'icona dell'app e il nome sul colore di sfondo dell'app, in chiaro e scuro, per ogni schermo elencato in
  `server/services/pwa-devices.ts`.

Senza modifiche al branding vengono usate le icone HyperLevel fornite (ridimensionate da `icon-1024.png`). Le immagini vengono generate su richiesta (pochi
millisecondi; l'immagine iPad più grande circa 150 ms), tenute in memoria e memorizzate nella cache del browser per un'ora.

> **iOS legge nome, icona e immagine di avvio quando l'app viene aggiunta.** Dopo aver cambiato il branding, rimuovi l'app dalla
> schermata Home e aggiungila di nuovo per vedere il nuovo aspetto.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notifiche push su iPhone e iPad

Che cosa richiede Apple e come HyperLevel soddisfa i requisiti:

| Requisito | In HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 o più recente** | La pagina delle impostazioni lo segnala quando la versione è più vecchia (`push-flow.ts`). |
| L'app deve essere **sulla schermata Home** (una scheda di Safari non ha il `PushManager`) | `display: standalone` nel manifest; la pagina delle impostazioni spiega “Prima aggiungi alla schermata Home” con un pulsante per la guida. |
| Il permesso può essere chiesto solo **in seguito a un tocco** | *Impostazioni → Il mio account → Notifiche → **Attiva notifiche***: il primo `await` del gestore del clic è `Notification.requestPermission()`. |
| **Ogni** push deve mostrare una notifica (con le push silenziose la sottoscrizione viene rimossa) | Il service worker ne mostra sempre una: una generica quando il payload non è leggibile. |
| Un contatto **VAPID** valido | L'indirizzo email dell'admin, oppure `PGHL_PUSH_CONTACT` (un indirizzo `mailto:` o `https:`). L'endpoint di Apple `web.push.apple.com` è accettato. |

La pagina delle impostazioni ti guida passo dopo passo: *Prima installa* → *Attiva notifiche* → *attive* (con la scelta di che cosa ricevere
e un pulsante di prova); *bloccate* spiega dove si trova l'interruttore (iOS **Impostazioni → Notifiche → HyperLevel**); *Riconnetti
dispositivo* compare quando iOS ha il permesso ma questo dispositivo non è più registrato (ha sostituito la sottoscrizione, oppure ha
effettuato l'accesso un'altra persona). Il service worker rinnova inoltre la sottoscrizione da solo quando il servizio push ne sostituisce una (`pushsubscriptionchange`).

**Deep link dalle notifiche.** Un tocco su una notifica apre o porta in primo piano l'app installata e mostra la pagina a cui si riferisce
(`/app/conversations/<id>`, `/app/tasks`, …) nel sub-account giusto (`?loc=`). Vengono aperti solo percorsi all'interno di `/app`; tutto il
resto porta alla pagina iniziale.

<a id="the-number-on-the-app-icon"></a>
### Il numero sull'icona dell'app

L'icona mostra quanti messaggi non sono stati letti (tutti i sub-account che puoi vedere, solo se puoi usare la posta in arrivo; il numero nella barra in basso conta solo il sub-account sullo schermo). Il numero viene impostato

- dall'app ogni volta che torna in primo piano, dopo una navigazione e ogni 90 secondi mentre è visibile (`GET /api/app-badge`), e
- dal **service worker** in base al numero `badge` contenuto in ogni messaggio push, quindi è corretto anche ad app chiusa.

Scompare a 0. iOS consente un badge solo dopo che le notifiche sono state permesse. I browser senza Badging API semplicemente non mostrano nulla.

<a id="layouts"></a>
## Layout

Il layout dipende dalla **larghezza della finestra, mai dallo user agent**: lo stesso codice serve quindi un telefono, un iPad in Split View, una
finestra di Stage Manager e un pieghevole che si apre.

| Larghezza | Classe | Che cosa ottieni | Dispositivi |
| --- | --- | --- | --- |
| sotto i 600 px | compact | barra in basso, menu in un pannello laterale dietro **Altro**, lista **oppure** record (con *‹ Lista* / *‹ Attività*) | iPhone (320–440 px), iPhone Duo chiuso (466), iPad Slide Over e Split View a 1/3 (320–507) |
| 600 – 1023 px | medium | la barra laterale sempre ridotta a icone; da **720 px** lista e record affiancati | iPad in verticale (744–834), Split View a 1/2 e 2/3, iPhone Duo aperto (626 in verticale, 890 in orizzontale), iPhone in orizzontale |
| 1024 px e oltre | expanded | la barra laterale completa (o quella a icone, se l'hai scelta), tre colonne nella posta in arrivo | iPad in orizzontale, finestre di Stage Manager, desktop |

Dove ci stanno due riquadri, la scelta è una container query CSS sul riquadro stesso (`MasterDetail.tsx`): **posta in arrivo** (viste | lista | conversazione,
che si comprimono passo dopo passo), **contatti** (lista | contatto), **attività** (lista | attività con titolo, descrizione, scadenza e completamento).
Un'**opportunità** si apre in un pannello a destra, così la pipeline resta visibile. Quando lo spazio è più stretto, le stesse pagine mostrano un riquadro alla volta.

**Tastiera.** Su iOS la tastiera sullo schermo restringe la viewport visiva ma non quella di layout. `viewport.ts` misura la
differenza (`visualViewport`), imposta `--vv-h`/`--kb-h` e `data-keyboard="open"`; l'interfaccia segue quindi la parte visibile, la barra in basso
si fa da parte, i campi di composizione restano sopra i tasti e il campo attivo viene portato in vista.

**Come un'app nativa.**

| Tema | Che cosa viene fatto |
| --- | --- |
| Notch, Dynamic Island, indicatore Home | `viewport-fit=cover` e `env(safe-area-inset-*)` su interfaccia, barra superiore, barra in basso, pannello laterale, finestre di dialogo, notifiche toast e pulsanti fluttuanti. Lo stile della barra di stato è `default`: resta leggibile in chiaro e scuro (`black-translucent` disegna sempre testo bianco, che scompare su un'intestazione chiara, e non può seguire il tema). |
| `100vh` | Ogni dimensione in `vh` ha subito dopo una gemella in `dvh` (verificata da un test): la barra degli indirizzi e l'indicatore Home si spostano. |
| Zoom | Sugli schermi touch i campi sono di 16 px (iOS ingrandisce quelli più piccoli); **lo zoom con due dita non è bloccato** (accessibilità). `touch-action: manipulation` elimina il ritardo del doppio tocco. |
| Rimbalzo | La pagina sullo sfondo non rimbalza mai (`overscroll-behavior`); le aree di scorrimento rimbalzano per conto loro. |
| Trascina per aggiornare | Nell'app installata, trascinando verso il basso una pagina in cima la si ricarica (non nelle pagine con gesti propri: canvas, board, wiki, editor; non mentre la tastiera è aperta). |
| Tocco | Aree di tocco di almeno 44 px; nessun lampo grigio al tocco ma uno stato premuto; nessun `:hover` che resta dopo un tocco; i pulsanti di azione che compaiono al passaggio del mouse restano sempre visibili. |
| File trascinati | Un file rilasciato fuori da un'area di caricamento non sostituisce più l'app con quel file. |

## iPad

- **Split View, Slide Over, Stage Manager:** funziona qualsiasi larghezza da 320 px in su, non ci sono controlli sul dispositivo. Le classi qui sopra cambiano
  mentre trascini il divisore o ridimensioni la finestra; nulla si ricarica e nulla va perso.
- **Tastiera fisica:** ⌘K per il salto rapido, ⌘N per l'azione principale della pagina (“+ Contatto”, “+ Opportunità” …), ⌘B per la barra laterale, ⌘Z per annullare, ⌘⏎ per inviare o salvare, Esc chiude una
  finestra di dialogo, un menu o la panoramica; **⌘/** le mostra tutte, e **tenendo premuto ⌘ per un secondo** compare l'elenco breve (la sovrimpressione di sistema “tieni premuto ⌘”
  non è disponibile per le web app). La posta in arrivo ha tasti propri (`?` li elenca). L'ordine di tabulazione segue la pagina.
- **Trackpad e mouse:** stati hover e tooltip della barra a icone, menu del tasto destro dove esistono su desktop (il canvas),
  trascinamento di card della pipeline e dei ticket e di file nelle aree di caricamento (canvas, wiki, Video Studio, libreria media).
- **Apple Pencil:** campi standard, quindi **Scribble** trasforma la scrittura a mano in testo in ogni campo; il canvas disegna con i
  Pointer Events e la **pressione della penna** (`pointerType: 'pen'`).
- **Pannello di condivisione:** le fatture (*Condividi* accanto a *Visualizza / PDF*) e le esportazioni (report in CSV, il calcolatore utili) passano dal pannello
  di condivisione del sistema nell'app installata: Mail, Messaggi, AirDrop, *Salva su File*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo e altri pieghevoli

L'iPhone Duo è un iPhone pieghevole (2026). Le viewport CSS qui sotto provengono da **terze parti** (webmobilefirst.com, screensize.io),
secondo le quali Apple non aveva ancora pubblicato i valori per il browser: considerale stime; **nel layout nulla dipende da questi valori**:

| Stato | Viewport (px CSS, 3×) | Classe | Layout |
| --- | --- | --- | --- |
| chiuso (5.4") | 466 × 678 | compact | telefono: barra in basso, un riquadro |
| aperto (7.6"), in orizzontale | 890 × 626 | medium | barra a icone, lista e conversazione affiancate |
| aperto, in verticale | 626 × 890 | medium | barra a icone, un riquadro alla volta (sotto i 720 px) |

**Aprendo e chiudendo non perdi il punto.** La classe di larghezza viene cambiata su `<html>` nello stesso fotogramma del ridimensionamento; le pagine non vengono
montate di nuovo: route, posizione di scorrimento, finestra di dialogo aperta, menu laterale aperto, testo digitato, selezione e focus restano. Due accorgimenti fanno sì
che funzioni per i riquadri che esistono in un solo layout: lista e record restano montati qualunque sia quello mostrato (`MasterDetail`), e la posizione di lettura di
una conversazione (dove da chiuso scorre l'intero thread e da aperto la lista dei messaggi) viene trasferita come quota dell'altezza
di scorrimento (`viewport.ts`). `npm run ios:shots` controlla tutto questo con un giro 466×678 → 890×626 → 466×678.

**La cerniera.** Se un browser la segnala (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`),
`html` riceve `data-segments="2"` e `--hinge-gap`, la posta in arrivo allinea la sua lista al primo segmento e le finestre di dialogo restano fuori dallo spazio della cerniera.
Oggi Safari non pubblica nulla di tutto questo; il layout non ne ha bisogno.

Per entrambi gli schermi esistono immagini di avvio e icone (`iphone-duo-folded`, `iphone-duo-open` in `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Offline e robustezza

- **Service worker** (`web/public/sw.js`): l'interfaccia dell'app viene servita dalla cache solo quando sono in cache tutti i file che nomina (un'interfaccia memorizzata a metà
  aprirebbe una pagina vuota); i file con hash vengono messi in cache solo quando sono ciò che il loro nome indica; le risposte di `/api` fanno da ripiego
  offline, **limitate a 80 voci per dispositivo** e cancellate all'uscita; quando non c'è ancora nulla in cache compare una pagina dedicata (“Sei offline”, modalità scura, aree sicure,
  *Riprova*).
- **Archiviazione su iOS:** Safari elimina i dati scritti dagli script di un sito dopo 7 giorni senza visite; **le app aggiunte alla schermata Home sono esenti
  da questo limite** (Intelligent Tracking Prevention di WebKit), ma iOS può comunque eliminare questi dati quando il disco è pieno. L'app chiede l'archiviazione
  persistente (`navigator.storage.persist()`, iOS 17+), mantiene piccole le cache e non ne dipende mai: una cache mancante significa un primo avvio più
  lento, non una perdita di dati (tutto risiede sul tuo server).
- **Protezione all'avvio** (`web/public/boot-guard.js`): se l'app non si avvia entro 10 secondi, sostituisce la pagina vuota con una pagina semplice
  (che cosa è andato storto, *Ricarica*, *Cancella i dati offline*), all'interno delle aree sicure, e lo segnala per gli utenti che hanno consentito le segnalazioni di errore.
- **Fotocamera e file:** i campi di caricamento elencano i tipi di file (`accept="image/png,image/jpeg,…"`), così iOS propone *Libreria foto*, *Scatta
  foto* e *File*; l'attributo `capture` è volutamente non impostato: forzerebbe la fotocamera e nasconderebbe la libreria.
- **Destinazione di condivisione:** la Web Share Target API (ricevere contenuti condivisi da altre app) **non è disponibile in Safari**, quindi il manifest non ha
  `share_target`. La condivisione da HyperLevel verso l'esterno funziona (vedi sopra).

<a id="deep-links-what-ios-allows"></a>
## Deep link: che cosa consente iOS

- Le **notifiche** aprono l'app installata (vedi sopra).
- **I link in email, messaggi e altre app si aprono in Safari, non nell'app installata.** iOS non offre Universal Links per le web app
  sulla schermata Home, né l'intercettazione dei link. Un link a `/app/…` mostra la pagina in Safari; accedi lì, oppure apri l'app dalla schermata Home
  e raggiungi la pagina. (L'app Android invece apre questi link.)
- **Dentro l'app**, i link a pagine fuori dallo scope `/app` (una fattura pubblica (`/i/…`), una pagina di prenotazione, la schermata di consenso OAuth di
  un altro provider) si aprono in un piccolo browser integrato con un pulsante *Fine*. È il modo in cui iOS tratta i link fuori scope; collegando
  Google o Microsoft dall'app installata si può finire in quella finestra: tocca *Fine* e riapri la pagina.

<a id="limits-compared-with-a-native-app"></a>
## Limiti rispetto a un'app nativa

| | Web app su iPhone/iPad | App nativa |
| --- | --- | --- |
| Installazione | Safari → Aggiungi alla schermata Home (guidata) | App Store |
| Push | iOS 16.4+, app installata, un tocco per consentire; niente rich media, niente azioni sulla schermata di blocco oltre a due pulsanti | tutto ciò che offre APNs, avvisi critici |
| Widget, Siri/Comandi rapidi, attività in tempo reale, estensione di condivisione, Spotlight | **no** | sì |
| Attività in background | nessuna mentre l'app è chiusa (le push risvegliano brevemente il service worker) | aggiornamento in background, posizione, chiamate VoIP |
| Link da altre app | si aprono in Safari | gli Universal Links aprono l'app |
| Offline | l'interfaccia e le ultime risposte | tutto ciò che l'app memorizza |
| Telefonate | telefono nel browser mentre l'app è aperta; niente CallKit | CallKit |
| Feedback aptico | non disponibile | sì (volutamente tralasciato) |
| Biometria | le passkey (Face ID/Touch ID) per l'accesso funzionano | sì |
| Aggiornamenti | immediati al prossimo avvio | tramite lo store |

<a id="troubleshooting"></a>
## Risoluzione dei problemi

| Sintomo | Causa e soluzione |
| --- | --- |
| Manca “Aggiungi alla schermata Home” nel pannello di condivisione | Browser integrato in un'app (Instagram, Gmail …): apri la pagina in Safari. Nemmeno le schede di navigazione privata delle vecchie versioni di iOS possono aggiungerla. |
| Dopo l'installazione l'app chiede di nuovo l'accesso | Safari e l'app sulla schermata Home tengono cookie separati: accedi una volta dentro l'app. |
| Manca “Attiva notifiche” | Sei ancora in Safari: apri HyperLevel dall'icona sulla schermata Home. Serve iOS 16.4 o più recente. |
| La finestra di iOS non è mai comparsa / “bloccate” | Il permesso è stato negato una volta. iOS **Impostazioni → Notifiche → HyperLevel** (o il nome dell'app) → consenti. |
| La notifica di prova arriva ma quelle vere no | Le full immersion e *Notifiche → Consegna* le nascondono; controlla anche la scelta di che cosa ricevere (*Il mio account*). |
| “Riconnetti dispositivo” | iOS ha sostituito la sottoscrizione. Tocca il pulsante; chiede il permesso una sola volta. |
| Nessun numero sull'icona | Le notifiche devono essere consentite; con 0 non letti non compare nulla. Controlla *Il mio account → iPhone & iPad*. |
| Il nome o l'icona sono quelli vecchi | iOS li legge quando l'app viene aggiunta: rimuovi l'app e aggiungila di nuovo. |
| Schermo vuoto dopo un aggiornamento | La protezione all'avvio mostra una pagina dopo 10 s; *Ricarica*, poi *Cancella i dati offline* se il problema persiste. Inoltre: chiudi completamente l'app e riaprila. |
| La tastiera copre un campo | Segnalalo indicando la versione di iOS: il layout segue `visualViewport`; le tastiere di terze parti a volte comunicano la loro altezza in ritardo. |
| Su un iPad il layout sembra quello di un telefono | La finestra è più stretta di 600 px (Slide Over, Split View stretta): è il layout per telefono, per scelta. |

<a id="for-developers"></a>
## Per sviluppatori

| Componente | File |
| --- | --- |
| Tabella dei dispositivi (dimensione CSS × pixel ratio, una riga per schermo), righe dell'head, media query delle immagini di avvio | `server/services/pwa-devices.ts` (nessun import; la usa la build) |
| Manifest, brand white label, disegno di icone e immagini di avvio | `server/services/pwa-ios.ts` |
| Route `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Righe dell'head in `index.html` in fase di build (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Rilevamento, classi di larghezza, tastiera, cerniera | `web/src/ios/platform.ts`, `viewport.ts` |
| Suggerimento di installazione, passaggi per le push, badge, condivisione, scorciatoie, schede | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Barra in basso, pannello di installazione, card delle impostazioni, pannello delle scorciatoie, trascina per aggiornare, lista e record | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Stili | `web/src/ios/ios.css` (interfaccia, caricato con l'entry), `ios-sheet.css` (lazy) |
| Test | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts`; esecuzione nel browser: `npm run ios:shots` |

Un nuovo dispositivo è una riga in `IOS_DEVICES`: le righe dell'head, le dimensioni di immagine consentite e i test si adeguano. Una nuova pagina con lista e record è
`<MasterDetail open={!!id} list={…} detail={…} />`; le righe della lista possono avere `.md-sub` per una seconda riga nella lista stretta.
Le dimensioni delle immagini di avvio sono in una whitelist (`SPLASH_SIZES`): alla route non si possono chiedere immagini arbitrarie.

Ambiente: `PGHL_PUSH_CONTACT` (contatto per le push, `mailto:` o `https:`). Nient'altro.
