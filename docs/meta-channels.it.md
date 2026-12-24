[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · **Italiano** · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

# WhatsApp, Messenger & Instagram

WhatsApp Business (Cloud API), Facebook Messenger e Instagram Direct arrivano direttamente in **Conversazioni**, accanto a email, SMS e live chat. Ogni sub-account connette il proprio numero e una o [più pagine con i relativi account Instagram](#multiple-pages-and-instagram-accounts).

- **Posta in arrivo:** un'icona del canale su ogni conversazione e messaggio, un filtro per canale, immagini/messaggi vocali/video/documenti direttamente nel messaggio, le posizioni come link alla mappa, lo stato *inviato → consegnato → letto* (o *non riuscito* con il motivo).
- **Risposte:** il campo di inserimento mostra le schede *WhatsApp*, *Messenger* o *Instagram*. Il campo indica se la finestra di 24 ore è aperta. Fuori dalla finestra, WhatsApp propone i **modelli** approvati (anteprima, compilazione dei segnaposto).
- **Contatti:** i mittenti WhatsApp vengono abbinati tramite il numero di telefono (E.164, come nel modulo contatti): i contatti esistenti vengono riutilizzati e non rinominati. I mittenti Messenger/Instagram ricevono un contatto con il nome del profilo Meta (per quanto Meta lo renda disponibile) e il tag `messenger` o `instagram`; l'app memorizza la corrispondenza PSID/IGSID → contatto.
- **Automazioni:** trigger “Messaggio ricevuto” con canale *WhatsApp/Messenger/Instagram*; azione **“Invia WhatsApp”** (testo entro la finestra di 24 ore, altrimenti un modello, oppure sempre uno dei due; funzionano i segnaposto come `{{contact.first_name}}`). “STOP” imposta “Non disturbare”.
- **API e MCP:** `POST /api/messages` con `channel: whatsapp|messenger|instagram`, modelli tramite `POST /api/messages/meta`; strumenti MCP `ghl_send_message` (tutti i canali), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Prerequisito: HyperLevel è raggiungibile a un indirizzo **https** pubblico (`PGHL_BASE_URL`), altrimenti Meta non può consegnare i messaggi.

<a id="1-create-the-meta-app"></a>
## 1. Crea l'app Meta

1. Devi avere un business portfolio su [business.facebook.com](https://business.facebook.com) (verificalo in seguito per avere limiti più alti).
2. Su [developers.facebook.com](https://developers.facebook.com/apps) → **Create app** → caso d'uso *Other* → tipo **Business** → collegala al business portfolio.
3. **App settings → Basic:** copia l'**app secret**. Va inserito in HyperLevel in **Impostazioni → Canali → App Secret**. Senza, HyperLevel non accetta messaggi: ogni consegna viene verificata con la firma `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. Nell'app, **Add product → WhatsApp**. In **WhatsApp → API Setup**, aggiungi un tuo numero (oppure usa il numero di prova per fare dei test). Il numero non deve essere in uso contemporaneamente nella normale app WhatsApp.
2. Lì, copia l'**ID numero di telefono** (*Phone number ID*, non il numero stesso) e l'**ID account WhatsApp Business** (*WhatsApp Business Account ID*).
3. Crea un **token permanente** (il token nella pagina API scade dopo 24 ore):
   - Business settings → **Users → System users** → *Add* (ruolo Admin).
   - *Assign assets*: l'app e l'account WhatsApp (controllo completo).
   - *Generate new token*: scegli l'app, scadenza **Never**, permessi `whatsapp_business_messaging` e `whatsapp_business_management`.
4. In HyperLevel, **Impostazioni → Canali**: inserisci l'ID numero di telefono, l'ID account e il token → **Salva** → **Testa connessione** (mostra il nome visualizzato, il numero e la valutazione di qualità).
5. **Webhook:** nell'app, in **WhatsApp → Configuration → Edit webhook**, inserisci l'**URL di callback (Callback URL)** (`https://<domain>/hooks/meta/<locationId>`) e il **Token di verifica** di HyperLevel → *Verify and save*. Poi sottoscrivi il campo webhook **`messages`**.
   In alternativa, **“Sottoscrivi i webhook su Meta”** in HyperLevel imposta l'URL di callback solo per questo account WhatsApp (webhook override) e sottoscrive l'app all'account; il campo `messages` va comunque sottoscritto nell'app.
6. Passa l'app in modalità **Live**. In modalità di sviluppo i messaggi arrivano solo ai numeri di prova registrati (errore “not allowed to send to this number”).
7. Nel **WhatsApp Manager**, aggiungi un metodo di pagamento e crea i **modelli** (categoria Marketing, Utility o Authentication). I modelli approvati compaiono in HyperLevel dopo pochi minuti (l'elenco resta in cache per 5 minuti). Sono supportate intestazioni di testo, intestazioni immagine/video/documento (tramite link https), segnaposto `{{1}}` o con nome `{{vorname}}` e pulsanti di risposta, telefono e link.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger e Instagram Direct

1. La pagina Facebook appartiene al business portfolio; l'account Instagram professionale è collegato alla pagina. Nell'app Instagram: **Settings → Messages and story replies → Connected tools → Allow access to messages**.
2. Nell'app, **Add product → Messenger** (per Instagram anche **Instagram** con *Facebook Login*).
3. **Token della pagina:** assegna la pagina come asset all'utente di sistema e genera un token (scadenza *Never*) con `pages_messaging`, `pages_manage_metadata`, `pages_show_list` e, per Instagram, `instagram_basic` e `instagram_manage_messages`.
4. Inserisci in HyperLevel l'**ID pagina** (pagina → About → Page transparency) e l'**ID account Instagram** (nel Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`), più il token → Salva → Testa connessione.
5. **Webhook:** in **Messenger → Settings → Webhooks** (oggetto *Page*) e per l'oggetto **Instagram**, inserisci lo stesso URL di callback e lo stesso token di verifica. Campi: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (facoltativamente `message_reactions`).
6. La pagina deve sottoscrivere l'app: lo fa **“Sottoscrivi i webhook su Meta”** in HyperLevel (`POST /<page-id>/subscribed_apps`); in alternativa usa “Add page” nelle impostazioni di Messenger dell'app.
7. Per i messaggi di persone qualsiasi, l'app ha bisogno dell'**app review** (Advanced Access) per `pages_messaging` e `instagram_manage_messages`. Fino ad allora funziona solo con le persone che hanno un ruolo nell'app.

I nomi arrivano dal profilo Meta (`first_name/last_name` o `name/username`). Se manca il permesso, il contatto si chiama “Messenger-Kontakt” o “Instagram-Kontakt” e può essere rinominato.

<a id="multiple-pages-and-instagram-accounts"></a>
## Più pagine e account Instagram

Un sub-account può connettere **più pagine Facebook** (ognuna con un account Instagram collegato), ad es. una pagina per sede o brand. In **Impostazioni → Canali → Pagine e account Instagram** → *+ Altra pagina*: inserisci l'ID pagina, facoltativamente l'ID account Instagram e il token di **questa** pagina; *Testa connessione* legge i nomi e i nomi utente di tutte le pagine, mentre *Sottoscrivi i webhook su Meta* sottoscrive ogni pagina.

- **In entrata:** ogni messaggio viene assegnato alla pagina giusta tramite l'ID pagina o l'ID account Instagram (`entry.id` del webhook), anche tra sub-account con lo stesso app secret.
- **Posta in arrivo:** con più di una pagina, la pagina compare come sottocanale sul messaggio (“Messenger · Sede Nord”, “Instagram · @brand”) e il campo di inserimento mostra da quale pagina parte la risposta.
- **Risposte:** Facebook assegna ID persona distinti (PSID/IGSID) per ogni pagina. HyperLevel ricorda a quale pagina ha scritto una persona e risponde con il **token di quella pagina**. Se una pagina viene rimossa, ai suoi contatti non si può più rispondere (errore “… non è più connessa”).
- **Migrazione:** con l'aggiornamento, la precedente pagina singola è diventata automaticamente la prima pagina dell'elenco (migrazione `002-pages`) e i suoi contatti restano assegnati a essa. I campi `page_id`, `page_token`, `ig_account_id` di `PUT /api/settings/meta` modificano ancora questa prima pagina.
- Le [recensioni di Facebook](reputation.md) scelgono una delle pagine, i [commenti nella posta in arrivo](social-comments.md) rispondono con il token della pagina il cui post è stato commentato. [Da commento a DM](comment-to-dm.md) funziona con la prima pagina.

<a id="comments-under-posts-comment-to-dm"></a>
## Commenti sotto i post (da commento a DM)

La stessa connessione è usata anche da [Da commento a DM](comment-to-dm.md): quando una parola chiave compare in un commento sotto un post Instagram, un Reel o un post Facebook, HyperLevel risponde pubblicamente e invia in privato un messaggio con un link. Per questo, nel webhook sottoscrivi inoltre: Instagram `comments`, pagina `feed` (il pulsante *Sottoscrivi commenti* nella pagina *Da commento a DM* lo fa via API) e i permessi `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; per gli account di altre persone l'app ha bisogno di Advanced Access (app review): i dettagli sono nella guida.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Un'app Meta per più sub-account

Un'app Meta ha **un solo** URL di callback per prodotto. Ci sono due strade:

- **Un'app separata per cliente**: ognuno inserisce il proprio `…/hooks/meta/<locationId>`.
- **Un'unica app dell'agenzia**: inserisci **lo stesso app secret** in tutti i sub-account e usa nell'app l'URL di callback di uno qualsiasi di questi sub-account. HyperLevel assegna ogni messaggio al sub-account giusto tramite l'ID numero di telefono, l'ID pagina o l'ID Instagram (solo tra sub-account con lo stesso app secret). Per WhatsApp, “Sottoscrivi i webhook su Meta” imposta comunque un indirizzo proprio per ogni account WhatsApp.

I messaggi destinati a ID che non appartengono a nessun sub-account vengono ignorati; la nota è visibile in **Impostazioni → Canali**.

<a id="24-hour-window-and-costs"></a>
## Finestra di 24 ore e costi

- **Finestra:** puoi inviare testo libero solo entro 24 ore dall'ultimo messaggio del contatto. Su WhatsApp, fuori dalla finestra (e per il primissimo messaggio) funziona solo un **modello approvato**; Messenger e Instagram non consentono nulla fuori dalla finestra (i message tag qui non sono supportati). HyperLevel lo verifica prima dell'invio e mostra lo stato nel campo di inserimento.
- **WhatsApp è a pagamento:** Meta addebita i modelli in base alla categoria (Marketing, Utility, Authentication) e al paese del destinatario: in passato per conversazione di 24 ore, ora per messaggio modello. Le risposte entro la finestra al momento sono gratis. Prezzi aggiornati: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger e Instagram sono gratis.

<a id="what-the-app-stores"></a>
## Cosa memorizza l'app

- ID in chiaro, **token e app secret cifrati** (AES-256-GCM con la chiave del server dalla cartella dei dati); non vengono mai restituiti al browser. Se la chiave del server cambia, i token vanno inseriti di nuovo.
- I messaggi nella normale tabella dei messaggi (`channel` = `whatsapp`/`messenger`/`instagram`), ogni messaggio Meta una sola volta (in caso di errori Meta consegna più volte).
- I file multimediali solo come riferimento: HyperLevel scarica i file di WhatsApp solo quando li visualizzi, tramite la Graph API (Meta li conserva per 30 giorni), e gli allegati Messenger/Instagram tramite il link CDN di Meta. In questo processo il token va solo ai server di Meta.
- I messaggi scritti direttamente nell'app WhatsApp Business, in Meta Business Suite o in Instagram non compaiono (Meta non li invia, oppure solo come “echo”, che viene ignorato).

<a id="troubleshooting"></a>
## Risoluzione dei problemi

| Messaggio | Causa |
| --- | --- |
| Meta: “Callback URL could not be verified” | Token di verifica copiato male, indirizzo non raggiungibile via https oppure un proxy blocca `/hooks/` |
| Nessun messaggio in entrata, “Ancora nulla di ricevuto” | Campo `messages` non sottoscritto, pagina non sottoscritta, app in modalità di sviluppo |
| 401 “Firma non valida” nel log del server | L'app secret in HyperLevel non corrisponde all'app |
| “Token di accesso non valido o scaduto” | È stato usato un token a breve durata: inserisci un token permanente di un utente di sistema |
| “Fuori dalla finestra di 24 ore” | Invia un modello o aspetta che il contatto scriva |
| “Il destinatario non è autorizzato come numero di prova” | App ancora in modalità di sviluppo |
| “…a ID sconosciuto … ignorato” | Controlla l'ID numero di telefono, l'ID pagina e l'ID Instagram nelle impostazioni |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Altri endpoint: `GET /api/messages/meta/status?contact_id=` (canali, destinatari, stato della finestra, `via` = pagina della risposta), `GET /api/messages/meta/media/:messageId` (file di un messaggio in entrata), `GET/PUT/DELETE /api/settings/meta` (con `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Pubblico: `GET/POST /hooks/meta/:locationId` (webhook di Meta).
