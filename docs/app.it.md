[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · [Français](app.fr.md) · [Português](app.pt.md) · **Italiano** · [Türkçe](app.tr.md) · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Installazione dell'app e notifiche push

Hai due modi per averla sul telefono: l'app web installabile (qui sotto) o l'[app Android](#android-app) nativa.

L'interfaccia è un'app web installabile (PWA): ha la sua icona nella schermata Home o nel menu Start, una finestra propria senza barra del browser, si avvia anche offline (con gli ultimi dati caricati) e segnala le novità al tuo dispositivo tramite push.

<a id="installing"></a>
## Installazione

- **Chrome / Edge (Windows, Mac, Linux, Android):** in basso compare “Installa app”, oppure usa l'icona di installazione a destra nella barra degli indirizzi. C'è anche un pulsante in **Impostazioni → Il mio account**, finché il browser offre l'installazione.
- **iPhone / iPad:** in Safari tocca *Condividi* → **“Aggiungi alla schermata Home”**. Su iOS le push funzionano dalla versione 16.4 e solo nell'app installata in questo modo.

Nome, colore e icona derivano dal branding (Agenzia → White label; su un dominio di accesso clienti, il branding del cliente). L'icona (quadrato blu con due frecce) è fornita come `icon.svg` e come PNG da 192/512 px, più una variante “maskable”.

<a id="turning-on-notifications"></a>
## Attivare le notifiche

**Impostazioni → Il mio account → Notifiche:** spunta “Notifiche su questo dispositivo”, consenti la richiesta del browser, poi “Invia notifica di prova”. L'impostazione vale per singolo dispositivo; tutti i dispositivi con notifiche sono elencati più in basso e si possono rimuovere uno per uno.

Cosa ti viene notificato (disattivabile, vale per tutti i tuoi dispositivi):

| Tipo | Quando | A chi |
| --- | --- | --- |
| Nuovi messaggi | email, SMS, live chat in arrivo (al massimo una volta ogni 30 secondi per conversazione) | la persona assegnata al contatto, altrimenti tutti quelli che hanno accesso alle conversazioni del sub-account |
| Sito web non raggiungibile / di nuovo online | monitoraggio del sito web nel profilo del progetto | tutti quelli che hanno accesso al sub-account |
| Attività | assegnate a te (da un'altra persona, da un workflow, dall'API o da MCP); ogni mattina dalle 8: cosa scade oggi | la persona assegnata |
| Pagamenti e acquisti | fattura pagata tramite Stripe, prodotto acquistato | tutti quelli che hanno accesso alle fatture |

Un clic sulla notifica apre la pagina corrispondente (e passa al sub-account giusto).

<a id="technical-details--operations"></a>
## Dettagli tecnici e gestione

- Le push richiedono **HTTPS** (o `localhost`). Non sono coinvolti servizi di terze parti: l'app usa Web Push (VAPID + messaggi cifrati secondo la RFC 8291) per comunicare direttamente con i servizi push dei browser (Google, Mozilla, Apple, Microsoft).
- Le chiavi VAPID vengono create al primo avvio e salvate nel database (la parte privata cifrata). Un backup le contiene: dopo una migrazione le sottoscrizioni esistenti continuano a funzionare.
- Se vuoi, imposta `PGHL_PUSH_CONTACT=mailto:du@example.com`: i servizi push ricevono questo indirizzo di contatto (predefinito: l'indirizzo email del primo admin).
- Il service worker (`/sw.js`, ambito `/app`) mette in cache solo l'app stessa e, per l'avvio offline, le ultime risposte API del tuo account; quando esci, questa cache viene eliminata. Le pagine pubbliche (prenotazioni, moduli, fatture, funnel) non vengono toccate. Conserva solo i file che sono davvero ciò che il loro nome indica (mai una pagina HTML con il nome di uno script, mai una risposta di errore) e mostra la pagina di avvio offline solo se tutti i file necessari sono in cache. Se l'interfaccia non si avvia, `/boot-guard.js` dopo 10 secondi sostituisce la pagina bianca con “Impossibile avviare l'app” (Ricarica, Cancella i dati offline): vedi [App Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- Gli altri moduli inviano le proprie notifiche tramite `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## App Android

Oltre all'app web c'è un'app Android nativa (package `org.gohigh.android`, o il tuo ID package se la compili da te; nome e colori dal branding, ad es. “HyperLevel”). Mostra posta in arrivo, attività, appuntamenti, opportunità, chiamate, numeri e progetti di **tutti** i sub-account a cui hai accesso, offre widget per la schermata Home e segnala le novità con notifiche. Tutto il resto lo apre come vista web di questa interfaccia.

<a id="installing"></a>
### Installazione

- Sul telefono apri **`https://<your-domain>/android`** (o inquadra con la fotocamera il codice QR su quella pagina) → **Scarica l'app** → apri `hyperlevel.apk` → per il browser, “Consenti da questa origine” → **Installa**. Se Google Play Protect mostra un avviso: “Altri dettagli” → “Installa comunque” (l'app non proviene dal Play Store).
- Accedi all'app con le tue solite credenziali (anche con il codice a due fattori). L'app segnala da sola gli aggiornamenti.
- In **Impostazioni → Il mio account**, la card **“App per cellulare”** in alto porta a `/android`.

<a id="pairing--devices"></a>
### Associazione e dispositivi

Dopo l'accesso, l'app scambia una sola volta la sessione con una **chiave dispositivo** (`ghm_…`). La chiave resta solo sul telefono; il server la salva come hash SHA-256 e non la mostra mai più. È valida solo per l'interfaccia dell'app (`/api/mobile/*`) e agisce come l'utente che ha effettuato l'accesso: gli admin dell'agenzia vedono tutti i sub-account, gli accessi clienti solo i propri e solo le aree condivise con loro; il piano SaaS (aree nascoste, account in pausa = sola lettura) si applica esattamente come nel browser.

**Impostazioni → Il mio account → Dispositivi (app)** elenca tutti i telefoni associati (nome, versione dell'app, ultimo utilizzo, IP) con **Esci**. I dispositivi vengono disconnessi anche con *Cambia password*, con *Disconnetti tutti gli altri* e quando un admin reimposta la password dell'accesso (*Team*) o lo disconnette ovunque (`POST /api/users/:id/sessions/revoke`). Un dispositivo disconnesso riceve `401` e chiede un nuovo accesso. Ogni modifica fatta dall'app compare nel registro modifiche con il canale **“App”**; ogni dispositivo è limitato a 300 richieste al minuto.

<a id="widgets--notifications"></a>
### Widget e notifiche

- I **widget** leggono `GET /api/mobile/summary` (nuovi lead di oggi/7 giorni, opportunità aperte e valore, vinte questo mese, fatturato di oggi/del mese con una curva su 30 giorni, fatture in sospeso, conversazioni non lette, attività di oggi/scadute, appuntamenti di oggi, chiamate perse di oggi, stelle, siti web online/offline, lead degli ultimi 14 giorni), più posta in arrivo, attività, appuntamenti, opportunità, chiamate, recensioni, pagamenti e post social: ciascuno per tutti i sub-account o per uno solo. “Oggi” è il giorno nel fuso orario del rispettivo sub-account.
- Le **notifiche** vengono recuperate dall'app stessa tramite `GET /api/mobile/feed?since=<cursor>` (non serve alcun servizio push): nuovi messaggi in arrivo (al massimo una volta ogni 30 secondi per conversazione), chiamate perse, nuovi lead/contatti, fatture pagate, sito web non raggiungibile / di nuovo online, attività in scadenza (all'ora di scadenza, oppure alle 8 del giorno di scadenza, solo per la persona assegnata) e nuove recensioni. Il primo recupero restituisce solo il cursore: nessuna notifica vecchia. Questi dati vengono salvati solo se è associato almeno un telefono, e per 14 giorni.
- Un tocco su una notifica apre la pagina corrispondente nell'app, ad es. `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** passa prima al sub-account (se puoi vederlo); `?c=` apre direttamente una conversazione.

<a id="publishing-a-new-app-version-agency"></a>
### Pubblicare una nuova versione dell'app (agenzia)

**Impostazioni → Il mio account → Dispositivi (app) → Carica una nuova versione dell'app:** scegli l'APK di release firmato, inserisci il codice versione (`versionCode`, deve essere almeno pari a quello attuale; lo stesso codice sostituisce la build), il nome versione e “Novità”. Da script funziona con un accesso admin o con una chiave agenzia (scrittura):

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

Il file (fino a 200 MB) viene salvato in `<PGHL_DATA_DIR>/mobile-app/` (le ultime tre versioni) e il server calcola il checksum SHA-256. Subito dopo è disponibile su `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) e `GET /api/mobile/app` (il controllo aggiornamenti dell'app, con `min_supported_code`: le app più vecchie richiedono allora un aggiornamento; facoltativamente l'header `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` conferma ad Android che i link a questo dominio possono aprirsi nell'app. Il valore predefinito è il certificato di release dell'app (`51:33:42:92:…:05:DF`): in questo caso non devi fare nulla. Per una chiave di firma diversa: inserisci l'impronta SHA-256 in *Carica una nuova versione dell'app* (più impronte separate da virgole), tramite `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}` oppure con la variabile d'ambiente `PGHL_ANDROID_CERT_SHA256` (vale finché nell'agenzia non è inserito nulla). Il file deve essere raggiungibile su ogni dominio i cui link l'app deve aprire (indirizzo principale e dominio dell'app dell'agenzia).
