[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · [Português](stripe.pt.md) · **Italiano** · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Pagamenti con Stripe

Ogni sub-account collega **il proprio account Stripe**. Dopodiché:

- **Fatture:** il link cliente (`/i/…`) di ogni fattura in sospeso mostra **“Paga ora (carta, SEPA, Apple Pay…)”**. Il pulsante apre Stripe Checkout per l'**importo in sospeso** con l'indirizzo email del cliente: una fattura non ancora toccata con tutte le sue voci (lordo, IVA incl.); se una parte è già pagata, accreditata con una nota di credito o (in una fattura finale) detratta tramite fatture parziali, un'unica riga **“Saldo residuo fattura RE-…”** che indica cosa è stato detratto (con la nota sull'IVA, come nelle voci). Se non c'è più nulla in sospeso, il pulsante non compare. Dopo il pagamento la fattura passa a **Pagata** (con data e riferimento Stripe), parte il trigger del workflow **“Fattura pagata”** e i webhook in uscita ricevono `invoice.paid` (con `via: "Stripe"`).
- **Prodotti:** ogni prodotto ha un **link di acquisto** pubblico `https://<domain>/buy/<product-id>` oppure, con un nome breve, `…/buy/online-kurs`. Dopo un acquisto: il contatto viene creato o riconosciuto in base all'indirizzo email, viene creata una **fattura pagata** (e, se vuoi, inviata automaticamente per email), il contatto riceve il tag **`kauf:<short-name>`** (ad es. per sbloccare i corsi) e parte il trigger del workflow **“Prodotto acquistato”** (`product.purchased` con `contactId`, `productId`, `invoiceId`).
- I **prodotti in abbonamento** (intervallo mensile/annuale) funzionano come abbonamenti Stripe: ogni rinnovo crea qui una fattura pagata e, quando il cliente disdice, il tag di acquisto viene rimosso.
- In **Fatture e preventivi**, “Stripe connesso” mostra lo stato e “tramite Stripe” contrassegna le fatture pagate online; la fattura indica quando è stata pagata e con quale riferimento (link alla dashboard di Stripe).

**Altri provider di pagamento:** oltre a Stripe puoi collegare **PayPal** (incluso “Paga dopo”) e **Mollie** (iDEAL, bonifico SEPA, carte, Klarna) in *Impostazioni → Stripe e pagamenti*. La pagina di acquisto chiede allora “Paga con”, le fatture ricevono accanto a “Paga ora” un secondo pulsante che porta alla pagina di pagamento (dove si possono anche riscattare i buoni regalo) e il [negozio online](store.md) propone tutti i provider collegati. Abbonamenti e pagamenti a rate restano su Stripe. Configurazione e flusso: [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Configurazione (5 minuti)

1. **Secret Key:** dashboard di Stripe → *Developers* → *API keys* → “Secret key” (`sk_live_…`; per fare delle prove, usa prima `sk_test_…` in modalità test). Inseriscila nell'app in **Impostazioni → Stripe** e salva: l'app controlla subito la chiave (“Testa connessione” funziona in qualsiasi momento).
2. **Webhook:** dashboard di Stripe → *Developers* → *Webhooks* → **“Add endpoint”**
   - Endpoint URL: `https://<your-domain>/hooks/stripe/<locationId>`. L'indirizzo completo è indicato in Impostazioni → Stripe, pronto da copiare.
   - Eventi: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; per i prodotti in abbonamento anche `invoice.paid` e `customer.subscription.deleted`. Facoltativamente `charge.refunded` (trigger del workflow “Pagamento rimborsato”), `invoice.payment_failed` e `checkout.session.async_payment_failed` (trigger “Pagamento non riuscito”, [docs/workflow-actions.md](workflow-actions.md#triggers)) e `customer.subscription.deleted` (trigger “Abbonamento disdetto / terminato”). `charge.refunded`: i rimborsi segnalano `payment.refunded` (webhook/workflow) e stornano le provvigioni degli affiliati ([docs/growth.md](growth.md#affiliate-manager)).
   - Per il trigger **Checkout abbandonato (carrello abbandonato)**, aggiungi anche `checkout.session.expired` ([Email marketing](email-marketing.md#abandoned-cart)): con questo evento Stripe segnala dopo 24 ore una pagina di pagamento non pagata.
   - Per i [pagamenti a rate](payment-plans.md) e i [solleciti](dunning.md), aggiungi anche: `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (e `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` come sopra). Per i pagamenti a rate e gli abbonamenti, configura gli **Smart Retries** in Stripe in *Settings → Subscriptions and emails → Failed payments*.
   - Dopo averlo creato, visualizza il **signing secret** dell'endpoint (`whsec_…`) e inseriscilo in Impostazioni → Stripe.
3. **Metodi di pagamento:** dashboard di Stripe → *Settings* → *Payment methods*. Checkout mostra automaticamente tutto ciò che è attivo lì (carta, addebito diretto SEPA, Apple Pay, Google Pay, Klarna…). Con Stripe Checkout, Apple Pay non richiede una verifica del dominio a parte.

La chiave e il signing secret sono memorizzati in forma cifrata e non vengono mai rimandati al browser (solo `sk_test_…abcd` come indicazione). “Disconnetti” elimina entrambi; “Paga ora” e i link di acquisto a quel punto non sono più attivi.

<a id="buy-links"></a>
## Link di acquisto

Prodotti → copia il **“Link di acquisto”** sul prodotto e configuralo con l'icona dell'ingranaggio:

| Impostazione | Effetto |
| --- | --- |
| Nome breve | `/buy/<short-name>` al posto dell'ID del prodotto (univoco tra tutti i sub-account) |
| Tag per gli acquirenti | Predefinito `kauf:<short-name>` (senza nome breve: ricavato dal nome del prodotto) |
| Reindirizzamento dopo l'acquisto | ad es. la pagina del corso o una pagina di ringraziamento (`https://…`); altrimenti l'app mostra una pagina di ringraziamento |
| Link di acquisto attivo | Disattivato = pagina non raggiungibile |

Il link apre una piccola pagina prodotto con il prezzo (lordo) e “Acquista ora”, con un order bump e un campo per il codice sconto se configurati (vedi sotto). Se aggiungi `?email=kunde@example.com` al link, l'indirizzo email viene precompilato in Stripe (comodo quando si arriva da un funnel o da un'email).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell e codici sconto

Anche questi si trovano nella finestra dell'ingranaggio del link di acquisto e si salvano con *Salva*. **Non servono altre chiavi né altri eventi webhook**.

| Impostazione | Effetto |
| --- | --- |
| Order bump | Un secondo prodotto (acquisto una tantum, stessa valuta) come casella di spunta nella pagina di acquisto, con un proprio testo. Se spuntata → seconda voce in Stripe Checkout; la fattura pagata contiene entrambe le voci (ciascuna con la propria aliquota). Il contatto riceve entrambi i tag di acquisto, “Prodotto acquistato” parte per entrambi i prodotti (l'evento del bump riporta `via: "order_bump"`). Funziona anche con i prodotti in abbonamento (il bump viene addebitato una sola volta con il primo pagamento). |
| One-click upsell | Un prodotto (acquisto una tantum) proposto subito dopo il pagamento. A questo scopo Checkout crea un cliente Stripe e salva il metodo di pagamento (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “Sì, aggiungi” addebita senza dover reinserire nulla (PaymentIntent `off_session`, `confirm`); crea una propria fattura pagata, con tag e “Prodotto acquistato” come per qualsiasi acquisto. Se la banca chiede una conferma (3-D Secure, `authentication_required`) o la carta viene rifiutata, il cliente prosegue su una normale pagina di pagamento Stripe per il prodotto dell'upsell (cliente ed email precompilati). “No, grazie” porta alla pagina di ringraziamento o al reindirizzamento del prodotto principale. L'offerta vale un'ora e può essere accettata una sola volta. Solo dopo acquisti una tantum (non dopo gli abbonamenti). La finestra mostra quante volte è stata proposta e accettata. |
| Codici sconto | Codici tuoi per ogni prodotto: percentuale o importo fisso (lordo), facoltativamente con una data di scadenza e un numero massimo di utilizzi, e disattivabili. Gli acquirenti inseriscono il codice nella pagina di acquisto (controllato all'istante, il totale si aggiorna); Checkout addebita il prezzo ridotto e la fattura mostra lo sconto in una riga a parte. Vale per il prodotto principale, solo per acquisti una tantum. Con un numero massimo, un utilizzo resta riservato finché un acquirente si trova sulla pagina di pagamento Stripe: la pagina scade dopo 31 minuti e, se l'acquisto non viene completato, il codice torna disponibile (un pagamento SEPA lo trattiene fino alla risposta della banca). Così un codice “per i primi 10” viene usato solo dieci volte anche con molti acquirenti contemporanei. |
| Consenti i codici sconto di Stripe | Mostra il campo per i codici promozionali nella pagina di pagamento Stripe (`allow_promotion_codes`). I codici li crei nella dashboard di Stripe (*Product catalog → Coupons*). Lo sconto concesso da Stripe compare sulla fattura come riga “Coupon (Stripe)”. Se viene riscattato uno dei tuoi codici sconto, il campo di Stripe è disattivato. |

**Per l'upsell nella dashboard di Stripe:** nulla di più. Carte, Apple Pay, Google Pay e SEPA possono essere salvati per pagamenti successivi. Con SEPA, all'inizio il pagamento dell'upsell è “in elaborazione”; l'app interroga Stripe ogni 10 minuti ed emette la fattura non appena il denaro è confermato.

**Test A/B:** i link di acquisto nelle pagine di un funnel con un test A/B in corso ricevono automaticamente l'ID del visitatore (`?ab=…`), che passa attraverso la pagina di acquisto nei metadati di Checkout, così l'acquisto viene attribuito alla variante giusta.

<a id="what-happens-when-someone-pays"></a>
## Cosa succede quando qualcuno paga

- Stripe segnala il pagamento a `/hooks/stripe/<locationId>`. La firma (`Stripe-Signature`, HMAC-SHA256 su timestamp + corpo) viene verificata; se è più vecchia di 5 minuti o errata → rifiutata.
- Ogni evento viene elaborato una sola volta (Stripe ripete i webhook in caso di errori). Una fattura non viene mai contrassegnata due volte come “Pagata” e un acquisto non crea mai due fatture.
- Quando il cliente torna da Stripe, l'app interroga direttamente Stripe: la fattura risulta quindi subito pagata anche se il webhook è ancora in viaggio.
- L'**addebito diretto SEPA** richiede qualche giorno: finché Stripe non conferma il denaro (`checkout.session.async_payment_succeeded`), il pagamento è “in elaborazione”. Nel frattempo la fattura mostra, al posto di “Paga ora”, un avviso di pagamento in elaborazione e non apre una seconda pagina di pagamento (il cliente pagherebbe due volte); dopo tre settimane senza risposta il pulsante ricompare. Se il pagamento non va a buon fine, questo compare nelle attività del contatto e la fattura può essere di nuovo pagata online.
- Un doppio clic su “Paga ora” apre una sola pagina di pagamento, non due; chi torna entro 30 minuti ritrova la stessa (finché l'importo in sospeso è lo stesso).
- Si registra ciò che arriva, mai più di quanto è in sospeso: l'importo in sospeso rende la fattura pagata, un importo inferiore viene registrato come **pagamento parziale** (la fattura resta in sospeso per il resto). Se arriva di più (ad esempio perché tra l'apertura della pagina di pagamento e il pagamento è arrivato un bonifico o una nota di credito), viene registrato solo l'importo in sospeso. Ogni differenza (troppo, troppo poco, un'altra valuta, denaro per una fattura senza nulla in sospeso) compare nel registro della fattura (`payment.mismatch`) e nelle attività del contatto, così un rimborso non viene dimenticato. Lo stesso pagamento (nuovo tentativo del webhook, evento PaymentIntent, ritorno da Stripe) viene registrato una sola volta.
- I link di acquisto e i pagamenti Stripe creano fatture **finalizzate** con il numero successivo della numerazione delle fatture (GoBD, vedi [invoicing.md](invoicing.md)); una bozza viene finalizzata quando è pagata. Un rimborso in Stripe non storna da solo la fattura: lo fai tu con “Storna” sulla fattura (avviene automaticamente solo per le prenotazioni di appuntamenti con pagamento).

<a id="testing"></a>
## Test

In modalità test (`sk_test_…`), paga con la carta di test `4242 4242 4242 4242`, una qualsiasi data di scadenza futura e un qualsiasi codice di sicurezza. In locale, senza un indirizzo pubblico, la [Stripe CLI](https://docs.stripe.com/stripe-cli) inoltra i webhook:

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
