/**
 * Texts of the customer pages (booking, reviews, contracts) in English and Hungarian, keyed by the German text in the code
 * (server/i18n/guest.ts). `{name}` stays as it is and is filled in by the page; `{{…}}` are message merge tags.
 * Hungarian addresses the customer formally (Ön), as businesses there usually do.
 */
export const GUEST_TEXTS: Record<string, [en: string, hu: string]> = {
  // --- shared --------------------------------------------------------------------------------------------------------
  "Nicht gefunden": ["Not found", "Nem található"],
  Fehler: ["Error", "Hiba"],
  " Uhr": ["", ""],
  "Bitte JavaScript einschalten, um einen Termin zu buchen.": [
    "Please turn on JavaScript to book an appointment.",
    "Az időpontfoglaláshoz kapcsolja be a JavaScriptet.",
  ],
  "Bitte JavaScript einschalten, um den Termin abzusagen.": [
    "Please turn on JavaScript to cancel the appointment.",
    "Az időpont lemondásához kapcsolja be a JavaScriptet.",
  ],
  "Bitte JavaScript einschalten, um den Termin zu verschieben oder abzusagen.":
    [
      "Please turn on JavaScript to reschedule or cancel the appointment.",
      "Az időpont áthelyezéséhez vagy lemondásához kapcsolja be a JavaScriptet.",
    ],
  "Bitte JavaScript einschalten, um weiterzugehen.": [
    "Please turn on JavaScript to continue.",
    "A folytatáshoz kapcsolja be a JavaScriptet.",
  ],
  "Bitte JavaScript einschalten, um den Platz zu buchen.": [
    "Please turn on JavaScript to book the place.",
    "A hely lefoglalásához kapcsolja be a JavaScriptet.",
  ],
  "Bitte JavaScript einschalten, um eine Bewertung abzugeben.": [
    "Please turn on JavaScript to leave a review.",
    "Az értékeléshez kapcsolja be a JavaScriptet.",
  ],

  // --- booking page ----------------------------------------------------------------------------------------------------
  "{n} Minuten": ["{n} minutes", "{n} perc"],
  "Lade freie Termine…": [
    "Loading available times…",
    "Szabad időpontok betöltése…",
  ],
  "Lade freie Zeiten …": [
    "Loading available times …",
    "Szabad időpontok betöltése …",
  ],
  "← Früher": ["← Earlier", "← Korábban"],
  "Später →": ["Later →", "Később →"],
  "Zeiten in deiner Zeitzone:": [
    "Times in your time zone:",
    "Az időpontok az Ön időzónájában:",
  ],
  ändern: ["change", "módosítás"],
  Vorname: ["First name", "Keresztnév"],
  Nachname: ["Last name", "Vezetéknév"],
  "E-Mail": ["Email", "E-mail"],
  Telefon: ["Phone", "Telefon"],
  "Worum geht es?": ["What is it about?", "Miről szeretne beszélni?"],
  "Ich bin einverstanden, dass meine Angaben zur Terminvereinbarung gespeichert werden.":
    [
      "I agree that my details are stored to arrange the appointment.",
      "Hozzájárulok, hogy az adataimat az időpont egyeztetése céljából tárolják.",
    ],
  "Termin buchen": ["Book appointment", "Időpont foglalása"],
  " – keine freien Zeiten": [
    " – no available times",
    " – nincs szabad időpont",
  ],
  "Keine freien Zeiten an diesem Tag.": [
    "No available times on this day.",
    "Ezen a napon nincs szabad időpont.",
  ],
  "Keine freien Zeiten an diesem Tag": [
    "No available times on this day",
    "Ezen a napon nincs szabad időpont",
  ],
  "freie Zeiten": ["available times", "szabad időpont"],
  "keine freien Zeiten": ["no available times", "nincs szabad időpont"],
  "freie Zeiten am": ["available times on", "szabad időpont:"],
  "Die freien Zeiten konnten nicht geladen werden.": [
    "The available times could not be loaded.",
    "A szabad időpontokat nem sikerült betölteni.",
  ],
  "ausgebucht – Warteliste": [
    "fully booked – waiting list",
    "betelt – várólista",
  ],
  "ausgebucht, Warteliste": ["fully booked, waiting list", "betelt, várólista"],
  "{n} Platz frei": ["{n} place left", "{n} szabad hely"],
  "{n} Plätze frei": ["{n} places left", "{n} szabad hely"],
  "Termin gebucht! ✅": ["Appointment booked! ✅", "Az időpont lefoglalva! ✅"],
  "Eine Bestätigung kommt per E-Mail.": [
    "A confirmation is on its way by email.",
    "A visszaigazolást e-mailben küldjük.",
  ],
  "In Kalender eintragen": ["Add to calendar", "Hozzáadás a naptárhoz"],
  "Gruppe · bis {n} Plätze": [
    "Group · up to {n} places",
    "Csoport · legfeljebb {n} hely",
  ],
  "Gespräch mit dem ganzen Team": [
    "Meeting with the whole team",
    "Megbeszélés a teljes csapattal",
  ],
  "Kein Video-Link": ["No video link", "Nincs videolink"],
  "Fester Ort oder Link": ["Fixed place or link", "Állandó helyszín vagy link"],
  "Anzahlung {v}": ["Deposit {v}", "Előleg: {v}"],
  "Preis {v}": ["Price {v}", "Ár: {v}"],
  "du bezahlst direkt bei der Buchung (Karte, SEPA, Apple Pay …) und der Termin gilt nach der Zahlung.":
    [
      "you pay right when you book (card, SEPA, Apple Pay …) and the appointment is confirmed once paid.",
      "a fizetés a foglaláskor történik (kártya, SEPA, Apple Pay …), és az időpont a fizetés után érvényes.",
    ],
  "Der Gesamtpreis beträgt {v}, den Rest bezahlst du vor Ort.": [
    "The total price is {v}; you pay the rest on site.",
    "A teljes ár {v}, a fennmaradó részt a helyszínen kell kifizetni.",
  ],
  "Wir reservieren deine Zeit {n} Minuten.": [
    "We hold your time for {n} minutes.",
    "Az időpontot {n} percig fenntartjuk Önnek.",
  ],
  "Absage- und Erstattungsregeln": [
    "Cancellation and refund policy",
    "Lemondási és visszatérítési szabályok",
  ],
  "Online absagen oder verschieben geht bis {n} Stunden vor dem Termin.": [
    "You can cancel or reschedule online up to {n} hours before the appointment.",
    "Online lemondani vagy áthelyezni legkésőbb {n} órával az időpont előtt lehet.",
  ],
  "Dieser Termin kann online nicht abgesagt werden.": [
    "This appointment cannot be cancelled online.",
    "Ezt az időpontot online nem lehet lemondani.",
  ],
  "Weiter zur Zahlung ({v})": [
    "Continue to payment ({v})",
    "Tovább a fizetéshez ({v})",
  ],
  Details: ["Details", "Részletek"],
  "Termin wählen": ["Choose a time", "Időpont kiválasztása"],
  Dauer: ["Duration", "Időtartam"],
  Tage: ["Days", "Napok"],
  "Freie Zeiten": ["Available times", "Szabad időpontok"],
  "Deine Angaben": ["Your details", "Az Ön adatai"],
  "Zeit ändern": ["Change time", "Időpont módosítása"],
  "Weitere Zeit hinzufügen": ["Add another time", "Újabb időpont hozzáadása"],
  "Gäste (optional)": ["Guests (optional)", "Vendégek (nem kötelező)"],
  "E-Mail-Adressen, eine pro Zeile": [
    "Email addresses, one per line",
    "E-mail-címek, soronként egy",
  ],
  "Bis zu 1 Person bekommt eine Einladung mit dem Termin.": [
    "Up to 1 person gets an invitation with the appointment.",
    "Legfeljebb 1 személy kap meghívót az időponttal.",
  ],
  "Bis zu {n} Personen bekommen eine Einladung mit dem Termin.": [
    "Up to {n} people get an invitation with the appointment.",
    "Legfeljebb {n} személy kap meghívót az időponttal.",
  ],
  "Weitere Anmerkungen (optional)": [
    "Other notes (optional)",
    "Egyéb megjegyzés (nem kötelező)",
  ],
  Webseite: ["Website", "Weboldal"],
  Warteliste: ["waiting list", "várólista"],
  "Auf die Warteliste setzen": [
    "Join the waiting list",
    "Feliratkozás a várólistára",
  ],
  "Das hat nicht geklappt.": ["That did not work.", "Ez nem sikerült."],
  "Bitte den Vornamen angeben.": [
    "Please enter your first name.",
    "Kérjük, adja meg a keresztnevét.",
  ],
  "Bitte eine gültige E-Mail-Adresse angeben.": [
    "Please enter a valid email address.",
    "Kérjük, adjon meg egy érvényes e-mail-címet.",
  ],
  "Bitte beantworten:": ["Please answer:", "Kérjük, válaszoljon:"],
  "Bitte stimme der Speicherung deiner Angaben zu.": [
    "Please agree to your details being stored.",
    "Kérjük, járuljon hozzá az adatai tárolásához.",
  ],
  "Weiter zu Stripe …": ["On to Stripe …", "Tovább a Stripe-ra …"],
  "Du stehst auf der Warteliste.": [
    "You are on the waiting list.",
    "Felkerült a várólistára.",
  ],
  "Wird ein Platz frei, bekommst du eine E-Mail mit einem Link, der ihn 24 Stunden für dich reserviert.":
    [
      "If a place opens up, you get an email with a link that holds it for you for 24 hours.",
      "Ha felszabadul egy hely, e-mailt küldünk egy linkkel, amely 24 órára lefoglalja Önnek.",
    ],
  Mit: ["With", "Kivel:"],
  und: ["and", "és"],
  "Zum Video-Gespräch": ["Join the video call", "Belépés a videóhívásba"],
  "Keine Verbindung – bitte noch einmal versuchen.": [
    "No connection – please try again.",
    "Nincs kapcsolat – kérjük, próbálja újra.",
  ],
  "Diesen Kalender gibt es nicht (mehr).": [
    "This calendar does not exist (any more).",
    "Ez a naptár nem létezik (már).",
  ],
  "Diesen Kalender gibt es nicht mehr.": [
    "This calendar no longer exists.",
    "Ez a naptár már nem létezik.",
  ],
  "Diese Buchung gibt es nicht (mehr).": [
    "This booking does not exist (any more).",
    "Ez a foglalás nem létezik (már).",
  ],
  "Dieses Formular gibt es nicht (mehr).": [
    "This form does not exist (any more).",
    "Ez az űrlap nem létezik (már).",
  ],
  "Dieses Angebot gibt es nicht.": [
    "This offer does not exist.",
    "Ez az ajánlat nem létezik.",
  ],
  Weiter: ["Continue", "Tovább"],
  "Bitte eine Antwort wählen.": [
    "Please choose an answer.",
    "Kérjük, válasszon egy lehetőséget.",
  ],

  // --- the page of a booked appointment --------------------------------------------------------------------------------
  "Diesen Termin gibt es nicht.": [
    "This appointment does not exist.",
    "Ez az időpont nem létezik.",
  ],
  "Termin verwalten": ["Manage appointment", "Időpont kezelése"],
  "Status:": ["Status:", "Állapot:"],
  abgesagt: ["cancelled", "lemondva"],
  bestätigt: ["confirmed", "visszaigazolva"],
  "Neuen Termin buchen": ["Book a new appointment", "Új időpont foglalása"],
  "Termin absagen": ["Cancel appointment", "Időpont lemondása"],
  "Termin wirklich absagen?": [
    "Really cancel the appointment?",
    "Biztosan lemondja az időpontot?",
  ],
  "Absagen ging nicht.": [
    "Cancelling did not work.",
    "A lemondás nem sikerült.",
  ],
  "Bezahlt: {v}": ["Paid: {v}", "Kifizetve: {v}"],
  "(Anzahlung, Rest {v} vor Ort)": [
    "(deposit, the remaining {v} on site)",
    "(előleg, a fennmaradó {v} a helyszínen fizetendő)",
  ],
  "Die Zahlung wurde erstattet.": [
    "The payment was refunded.",
    "A befizetett összeget visszatérítettük.",
  ],
  "Die Erstattung wird geprüft – wir melden uns.": [
    "The refund is being reviewed – we will get back to you.",
    "A visszatérítést ellenőrizzük – jelentkezni fogunk.",
  ],
  "Ticket (QR-Code)": ["Ticket (QR code)", "Jegy (QR-kód)"],
  "Termin verschieben": ["Reschedule", "Időpont áthelyezése"],
  "Online verschieben geht bis {n} Stunden vor dem Termin.": [
    "You can reschedule online up to {n} hours before the appointment.",
    "Online áthelyezni legkésőbb {n} órával az időpont előtt lehet.",
  ],
  "Dieser Termin kann online nicht verschoben werden.": [
    "This appointment cannot be rescheduled online.",
    "Ezt az időpontot online nem lehet áthelyezni.",
  ],
  "Bitte melde dich direkt, wenn etwas dazwischenkommt.": [
    "Please contact us directly if something comes up.",
    "Ha közbejön valami, kérjük, jelezze nekünk közvetlenül.",
  ],
  "Online absagen geht bis {n} Stunden vor dem Termin.": [
    "You can cancel online up to {n} hours before the appointment.",
    "Online lemondani legkésőbb {n} órával az időpont előtt lehet.",
  ],
  "Deine Zahlung wird erstattet.": [
    "Your payment will be refunded.",
    "A befizetett összeget visszatérítjük.",
  ],
  "Über eine Erstattung entscheiden wir nach den oben genannten Regeln.": [
    "We decide on a refund according to the policy above.",
    "A visszatérítésről a fenti szabályok szerint döntünk.",
  ],
  "Grund (optional)": ["Reason (optional)", "Indok (nem kötelező)"],
  "Ja, absagen": ["Yes, cancel", "Igen, lemondom"],
  "Doch nicht": ["Keep it", "Mégsem"],
  "Neue Zeit wählen": ["Choose a new time", "Új időpont kiválasztása"],
  Abbrechen: ["Cancel", "Mégse"],
  "Verschieben ging nicht.": [
    "Rescheduling did not work.",
    "Az áthelyezés nem sikerült.",
  ],

  // --- after paying ----------------------------------------------------------------------------------------------------
  Zahlung: ["Payment", "Fizetés"],
  "Die Zahlung wurde abgebrochen.": [
    "The payment was cancelled.",
    "A fizetés megszakadt.",
  ],
  "Wir bestätigen deine Zahlung …": [
    "We are confirming your payment …",
    "A fizetés visszaigazolása folyamatban …",
  ],
  "Zahlung erhalten – dein Termin ist bestätigt! ✅ Die Bestätigung kommt per E-Mail.":
    [
      "Payment received – your appointment is confirmed! ✅ The confirmation is on its way by email.",
      "A fizetés megérkezett – az időpontja visszaigazolva! ✅ A visszaigazolást e-mailben küldjük.",
    ],
  "Die Reservierung ist abgelaufen. Bitte wähle eine neue Zeit.": [
    "The reservation has expired. Please choose a new time.",
    "A foglalás lejárt. Kérjük, válasszon új időpontot.",
  ],
  "Neuen Termin wählen": ["Choose a new time", "Új időpont kiválasztása"],
  "Der Termin war inzwischen vergeben – deine Zahlung wird erstattet.": [
    "The time was taken in the meantime – your payment will be refunded.",
    "Az időpontot időközben lefoglalták – a befizetett összeget visszatérítjük.",
  ],
  "Die Zahlung wurde abgebrochen. Deine Zeit ist noch bis {t} Uhr reserviert.":
    [
      "The payment was cancelled. Your time is held until {t}.",
      "A fizetés megszakadt. Az időpontot {t}-ig még fenntartjuk Önnek.",
    ],
  "Jetzt bezahlen": ["Pay now", "Fizetés most"],
  "Andere Zeit wählen": ["Choose another time", "Másik időpont választása"],
  "Die Bestätigung dauert länger als gewöhnlich. Du bekommst eine E-Mail, sobald die Zahlung angekommen ist.":
    [
      "The confirmation is taking longer than usual. You will get an email as soon as the payment has arrived.",
      "A visszaigazolás a szokásosnál tovább tart. E-mailt küldünk, amint a fizetés megérkezett.",
    ],

  // --- waiting list ----------------------------------------------------------------------------------------------------
  "Platz frei": ["Place available", "Felszabadult egy hely"],
  "Ein Platz ist frei geworden. Wer zuerst bucht, bekommt ihn.": [
    "A place has opened up. Whoever books first gets it.",
    "Felszabadult egy hely. Aki előbb foglal, azé lesz.",
  ],
  "Platz jetzt buchen": ["Book the place now", "Hely lefoglalása most"],
  "Du hast den Platz gebucht – die Bestätigung kommt per E-Mail.": [
    "You have booked the place – the confirmation is on its way by email.",
    "Lefoglalta a helyet – a visszaigazolást e-mailben küldjük.",
  ],
  "Das Angebot ist abgelaufen oder wurde schon benutzt.": [
    "The offer has expired or has already been used.",
    "Az ajánlat lejárt, vagy már felhasználták.",
  ],
  "Weiter zur Zahlung …": ["On to payment …", "Tovább a fizetéshez …"],
  "Gebucht! Die Bestätigung kommt per E-Mail.": [
    "Booked! The confirmation is on its way by email.",
    "Lefoglalva! A visszaigazolást e-mailben küldjük.",
  ],
  "Der Platz ist leider nicht mehr frei.": [
    "Sorry, the place is no longer available.",
    "Sajnos a hely már nem szabad.",
  ],

  // --- reviews ---------------------------------------------------------------------------------------------------------
  "Dieser Link ist nicht gültig.": [
    "This link is not valid.",
    "Ez a link nem érvényes.",
  ],
  "Danke!": ["Thank you!", "Köszönjük!"],
  "Deine Bewertung ist schon bei uns angekommen.": [
    "We have already received your review.",
    "Az értékelését már megkaptuk.",
  ],
  "Wie war es bei {name}?": [
    "How was your visit to {name}?",
    "Milyen volt az élmény itt: {name}?",
  ],
  "Tippe auf die Sterne.": ["Tap the stars.", "Koppintson a csillagokra."],
  "{n} von 5 Sternen": ["{n} out of 5 stars", "5-ből {n} csillag"],
  "Was können wir besser machen? (optional)": [
    "What could we do better? (optional)",
    "Min javíthatnánk? (nem kötelező)",
  ],
  "Meine Bewertung darf auf der Webseite gezeigt werden": [
    "My review may be shown on the website",
    "Az értékelésem megjelenhet a weboldalon",
  ],
  Absenden: ["Send", "Küldés"],
  "Das hat nicht geklappt – bitte versuch es noch einmal.": [
    "That did not work – please try again.",
    "Ez nem sikerült – kérjük, próbálja újra.",
  ],
  "Vielen Dank für dein Feedback!": [
    "Thank you for your feedback!",
    "Köszönjük a visszajelzését!",
  ],
  Bewertung: ["Review", "Értékelés"],
  Bewertungen: ["Reviews", "Értékelések"],

  // --- contracts -------------------------------------------------------------------------------------------------------
  "Diesen Vertrag gibt es nicht.": [
    "This contract does not exist.",
    "Ez a szerződés nem létezik.",
  ],
  "Diesen Link gibt es nicht.": [
    "This link does not exist.",
    "Ez a link nem létezik.",
  ],
  Gesendet: ["Sent", "Elküldve"],
  Geöffnet: ["Opened", "Megnyitva"],
  Abgelehnt: ["Declined", "Elutasítva"],
  Unterschrieben: ["Signed", "Aláírva"],
  "Unterschrieben am {when}": ["Signed on {when}", "Aláírva: {when}"],
  Unterzeichner: ["Signers", "Aláírók"],
  "IP-Adresse": ["IP address", "IP-cím"],
  "Dokument-Prüfsumme (SHA-256)": [
    "Document checksum (SHA-256)",
    "Dokumentum-ellenőrzőösszeg (SHA-256)",
  ],
  Unterschrift: ["Signature", "Aláírás"],
  "Als PDF speichern / drucken": [
    "Save as PDF / print",
    "Mentés PDF-be / nyomtatás",
  ],
  "Dieser Vertrag wurde abgelehnt.": [
    "This contract was declined.",
    "Ezt a szerződést elutasították.",
  ],
  "Dieser Vertrag ist nicht mehr gültig.": [
    "This contract is no longer valid.",
    "Ez a szerződés már nem érvényes.",
  ],
  "Vollständiger Name": ["Full name", "Teljes név"],
  "(mit Maus oder Finger zeichnen)": [
    "(draw with your mouse or finger)",
    "(rajzolja egérrel vagy ujjal)",
  ],
  Löschen: ["Clear", "Törlés"],
  "Ich habe den Vertrag gelesen und stimme ihm mit meiner elektronischen Unterschrift zu.":
    [
      "I have read the contract and agree to it with my electronic signature.",
      "A szerződést elolvastam, és elektronikus aláírásommal elfogadom.",
    ],
  "Ich habe den Vertrag gelesen und stimme ihm als {role} mit meiner elektronischen Unterschrift zu.":
    [
      "I have read the contract and agree to it as {role} with my electronic signature.",
      "A szerződést elolvastam, és {role} minőségben elektronikus aláírásommal elfogadom.",
    ],
  "Verbindlich unterschreiben": [
    "Sign (legally binding)",
    "Kötelező érvényű aláírás",
  ],
  Ablehnen: ["Decline", "Elutasítás"],
  "Bitte unterschreiben.": ["Please sign.", "Kérjük, írja alá."],
  "Ablehnen – möchtest du uns einen Grund nennen? (optional)": [
    "Decline – would you like to tell us why? (optional)",
    "Elutasítás – megírja nekünk az okát? (nem kötelező)",
  ],
  "Ist dran": ["Their turn", "Most következik"],
  Offen: ["Open", "Nyitott"],
  Wartet: ["Waiting", "Várakozik"],
  "(du)": ["(you)", "(Ön)"],
  "Du bist noch nicht an der Reihe. Sobald die Personen vor dir unterschrieben haben, bekommst du eine E-Mail.":
    [
      "It is not your turn yet. You will get an email as soon as the people before you have signed.",
      "Még nem Ön következik. Amint az Ön előtt állók aláírtak, e-mailt küldünk.",
    ],
  "Danke, deine Unterschrift ist gespeichert. Wenn alle unterschrieben haben, bekommst du eine Kopie per E-Mail.":
    [
      "Thank you, your signature has been saved. Once everyone has signed, you will get a copy by email.",
      "Köszönjük, az aláírását rögzítettük. Ha mindenki aláírta, e-mailben elküldjük a másolatot.",
    ],
  "(in beliebiger Reihenfolge)": ["(in any order)", "(tetszőleges sorrendben)"],
  "(in dieser Reihenfolge)": ["(in this order)", "(ebben a sorrendben)"],
  "Bitte unterschreiben: {{contract.title}}": [
    "Please sign: {{contract.title}}",
    "Kérjük, írja alá: {{contract.title}}",
  ],
  "Hallo {{contact.first_name|}},\n\nhier ist der Vertrag „{{contract.title}}“ zum Lesen und Unterschreiben:\n{{contract.url}}\n\nViele Grüße\n{{location.name}}":
    [
      'Hello {{contact.first_name|}},\n\nhere is the contract "{{contract.title}}" to read and sign:\n{{contract.url}}\n\nBest regards\n{{location.name}}',
      "Kedves {{contact.first_name|}}!\n\nItt találja a(z) „{{contract.title}}” szerződést elolvasásra és aláírásra:\n{{contract.url}}\n\nÜdvözlettel:\n{{location.name}}",
    ],
  "Hallo {{signer.first_name}},\n\nbitte lies und unterschreibe „{{contract.title}}“ als {{signer.role|Unterzeichner}}:\n{{contract.url}}\n\nViele Grüße\n{{location.name}}":
    [
      'Hello {{signer.first_name}},\n\nplease read and sign "{{contract.title}}" as {{signer.role|signer}}:\n{{contract.url}}\n\nBest regards\n{{location.name}}',
      "Kedves {{signer.first_name}}!\n\nKérjük, olvassa el és írja alá a(z) „{{contract.title}}” dokumentumot ({{signer.role|aláíró}} minőségben):\n{{contract.url}}\n\nÜdvözlettel:\n{{location.name}}",
    ],
  "Deine Kopie: {title}": ["Your copy: {title}", "Az Ön példánya: {title}"],
  "Hallo {name},\n\ndanke für deine Unterschrift. Hier kannst du den unterschriebenen Vertrag jederzeit ansehen und als PDF speichern:\n{url}":
    [
      "Hello {name},\n\nthank you for signing. You can view the signed contract and save it as a PDF here at any time:\n{url}",
      "Kedves {name}!\n\nKöszönjük az aláírását. Az aláírt szerződést itt bármikor megtekintheti és PDF-be mentheti:\n{url}",
    ],
  "Hallo {name},\n\n„{title}“ ist jetzt von allen unterschrieben. Hier kannst du den Vertrag mit allen Unterschriften ansehen und als PDF speichern:\n{url}\n\nViele Grüße\n{location}":
    [
      'Hello {name},\n\n"{title}" has now been signed by everyone. You can view the contract with all signatures and save it as a PDF here:\n{url}\n\nBest regards\n{location}',
      "Kedves {name}!\n\nA(z) „{title}” dokumentumot mindenki aláírta. Itt megtekintheti az összes aláírással, és PDF-be is mentheti:\n{url}\n\nÜdvözlettel:\n{location}",
    ],
  // Booking messages to the customer: the default texts of a calendar (an untouched one is translated) and the team calendar mails.
  "Termin bestätigt: {{calendar.name}}": [
    "Appointment confirmed: {{calendar.name}}",
    "Időpont visszaigazolva: {{calendar.name}}",
  ],
  "Hallo {{contact.first_name|du}},\n\ndein Termin „{{calendar.name}}“ am {{appointment.start_text}} ist bestätigt.\n{{calendar.meeting_location}}\n\nTermin verwalten oder absagen: {{appointment.manage_url}}\n\nBis bald!\n{{location.name}}": [
    "Hello {{contact.first_name|there}},\n\nyour appointment \"{{calendar.name}}\" on {{appointment.start_text}} is confirmed.\n{{calendar.meeting_location}}\n\nManage or cancel your appointment: {{appointment.manage_url}}\n\nSee you soon!\n{{location.name}}",
    "Kedves {{contact.first_name|Ügyfelünk}}!\n\nA(z) „{{calendar.name}}” időpontját ({{appointment.start_text}}) visszaigazoljuk.\n{{calendar.meeting_location}}\n\nAz időpont kezelése vagy lemondása: {{appointment.manage_url}}\n\nHamarosan találkozunk!\n{{location.name}}",
  ],
  "Erinnerung: {{calendar.name}} am {{appointment.start_text}}": [
    "Reminder: {{calendar.name}} on {{appointment.start_text}}",
    "Emlékeztető: {{calendar.name}}, {{appointment.start_text}}",
  ],
  "Hallo {{contact.first_name|du}},\n\nkurze Erinnerung an deinen Termin am {{appointment.start_text}}.\n{{calendar.meeting_location}}\n\nAbsagen oder verschieben: {{appointment.manage_url}}": [
    "Hello {{contact.first_name|there}},\n\na quick reminder of your appointment on {{appointment.start_text}}.\n{{calendar.meeting_location}}\n\nCancel or reschedule: {{appointment.manage_url}}",
    "Kedves {{contact.first_name|Ügyfelünk}}!\n\nEmlékeztetjük az időpontjára: {{appointment.start_text}}.\n{{calendar.meeting_location}}\n\nLemondás vagy áthelyezés: {{appointment.manage_url}}",
  ],
  "Erinnerung: {{calendar.name}} am {{appointment.start_text}}. Absagen/verschieben: {{appointment.manage_url}} – {{location.name}}": [
    "Reminder: {{calendar.name}} on {{appointment.start_text}}. Cancel/reschedule: {{appointment.manage_url}} – {{location.name}}",
    "Emlékeztető: {{calendar.name}}, {{appointment.start_text}}. Lemondás/áthelyezés: {{appointment.manage_url}} – {{location.name}}",
  ],
  "Danke für den Termin: {{calendar.name}}": [
    "Thank you for your appointment: {{calendar.name}}",
    "Köszönjük a részvételt: {{calendar.name}}",
  ],
  "Hallo {{contact.first_name|du}},\n\nvielen Dank für unseren Termin „{{calendar.name}}“ am {{appointment.start_text}}. Wenn du Fragen hast, antworte einfach auf diese Nachricht.\n\n{{location.name}}": [
    "Hello {{contact.first_name|there}},\n\nthank you for our appointment \"{{calendar.name}}\" on {{appointment.start_text}}. If you have any questions, just reply to this message.\n\n{{location.name}}",
    "Kedves {{contact.first_name|Ügyfelünk}}!\n\nKöszönjük, hogy részt vett a(z) „{{calendar.name}}” időponton ({{appointment.start_text}}). Ha kérdése van, egyszerűen válaszoljon erre az üzenetre.\n\n{{location.name}}",
  ],
  "Danke für den Termin „{{calendar.name}}“ am {{appointment.start_text}}. Bei Fragen melde dich gern. {{location.name}}": [
    "Thank you for the appointment \"{{calendar.name}}\" on {{appointment.start_text}}. Any questions? Just get in touch. {{location.name}}",
    "Köszönjük a(z) „{{calendar.name}}” időpontot ({{appointment.start_text}}). Kérdés esetén keressen minket bátran. {{location.name}}",
  ],
  "Schade, wir haben dich vermisst": [
    "Sorry we missed you",
    "Sajnáljuk, hogy nem találkoztunk",
  ],
  "Hallo {{contact.first_name|du}},\n\nbei deinem Termin „{{calendar.name}}“ am {{appointment.start_text}} haben wir dich leider nicht erreicht. Hier kannst du einen neuen Termin buchen: {{appointment.booking_url}}\n\n{{location.name}}": [
    "Hello {{contact.first_name|there}},\n\nunfortunately we missed you at your appointment \"{{calendar.name}}\" on {{appointment.start_text}}. You can book a new appointment here: {{appointment.booking_url}}\n\n{{location.name}}",
    "Kedves {{contact.first_name|Ügyfelünk}}!\n\nSajnos a(z) „{{calendar.name}}” időponton ({{appointment.start_text}}) nem találkoztunk. Itt foglalhat új időpontot: {{appointment.booking_url}}\n\n{{location.name}}",
  ],
  "Wir haben dich beim Termin am {{appointment.start_text}} vermisst. Neuen Termin buchen: {{appointment.booking_url}} – {{location.name}}": [
    "We missed you at your appointment on {{appointment.start_text}}. Book a new one: {{appointment.booking_url}} – {{location.name}}",
    "Sajnos nem találkoztunk a(z) {{appointment.start_text}} időpontban. Új időpont foglalása: {{appointment.booking_url}} – {{location.name}}",
  ],
  "Hallo,": [
    "Hello,",
    "Jó napot!",
  ],
  "Hallo {name},": [
    "Hello {name},",
    "Kedves {name}!",
  ],
  "Termin": [
    "Appointment",
    "Időpont",
  ],
  "Dein Video-Link: {name}": [
    "Your video link: {name}",
    "Videós link az időpontjához: {name}",
  ],
  "hier ist der Link zu deinem Termin am {date}:": [
    "here is the link to your appointment on {date}:",
    "itt találja az időpontjához tartozó linket ({date}):",
  ],
  "Termin verwalten: {url}": [
    "Manage your appointment: {url}",
    "Az időpont kezelése: {url}",
  ],
  "Termin abgesagt: {name}": [
    "Appointment cancelled: {name}",
    "Időpont lemondva: {name}",
  ],
  "leider müssen wir deinen Termin am {date} absagen.": [
    "unfortunately we have to cancel your appointment on {date}.",
    "sajnos le kell mondanunk az Ön időpontját ({date}).",
  ],
  "Einen neuen Termin findest du hier: {url}": [
    "You can find a new appointment here: {url}",
    "Új időpontot itt talál: {url}",
  ],
  "dein Termin am {date} ist abgesagt.": [
    "your appointment on {date} has been cancelled.",
    "az Ön időpontját ({date}) lemondtuk.",
  ],
  "Deine Zahlung wird erstattet (das dauert bei der Bank ein paar Tage).": [
    "Your payment will be refunded (this takes a few days at the bank).",
    "A befizetett összeget visszatérítjük (a banknál ez néhány napig tart).",
  ],
  "Über eine mögliche Erstattung melden wir uns.": [
    "We will get in touch about a possible refund.",
    "Az esetleges visszatérítésről jelentkezni fogunk.",
  ],
  "Neuen Termin buchen: {url}": [
    "Book a new appointment: {url}",
    "Új időpont foglalása: {url}",
  ],
  "Termin verschoben: {name}": [
    "Appointment rescheduled: {name}",
    "Időpont áthelyezve: {name}",
  ],
  "dein Termin findet jetzt am {date} statt.": [
    "your appointment now takes place on {date}.",
    "az Ön időpontja áthelyezésre került, az új időpont: {date}.",
  ],
  "Platz frei: {name}": [
    "Place available: {name}",
    "Felszabadult egy hely: {name}",
  ],
  "bei {name} am {date} ist ein Platz frei geworden. Du kannst ihn 24 Stunden lang buchen:": [
    "a place has become available for {name} on {date}. You can book it for the next 24 hours:",
    "felszabadult egy hely: {name}, {date}. A következő 24 órában foglalhatja le:",
  ],
  "Wer zuerst bucht, bekommt den Platz.": [
    "First come, first served.",
    "Aki előbb foglal, azé a hely.",
  ],
};

/**
 * Error texts of the public endpoints behind these pages in Hungarian (English comes from errors-en.ts). Keys are the
 * German texts; `{v0}` … stand for the values of a template literal (server/i18n/translate.ts).
 */
export const GUEST_ERRORS_HU: Record<string, string> = {
  "Nicht gefunden": "Nem található",
  "E-Mail fehlt": "Hiányzik az e-mail-cím",
  "Bitte den Vornamen angeben": "Kérjük, adja meg a keresztnevét",
  "Bitte eine gültige E-Mail-Adresse angeben":
    "Kérjük, adjon meg egy érvényes e-mail-címet",
  "Bitte der Speicherung deiner Angaben zustimmen":
    "Kérjük, járuljon hozzá az adatai tárolásához",
  "Bitte beantworten: {v0}": "Kérjük, válaszoljon: {v0}",
  "Bitte bestätigen: {v0}": "Kérjük, erősítse meg: {v0}",
  "Die Antwort bei „{v0}“ ist zu lang":
    "A(z) „{v0}” kérdésre adott válasz túl hosszú",
  "Ungültige Auswahl bei „{v0}“": "Érvénytelen választás: „{v0}”",
  "Ungültige E-Mail-Adresse bei den Gästen: {v0}":
    "Érvénytelen e-mail-cím a vendégek között: {v0}",
  "Ungültige Startzeit": "Érvénytelen kezdési időpont",
  "Ungültige Zeit": "Érvénytelen időpont",
  "Dieser Termin ist leider nicht mehr frei":
    "Sajnos ez az időpont már nem szabad",
  "Diese Person ist zu der Zeit nicht frei": "Ez a személy ekkor nem ér rá",
  "Diese Dauer gibt es bei diesem Termin nicht":
    "Ennél az időpontnál nincs ilyen időtartam",
  "Bei diesem Termin geht nur eine Zeit pro Buchung":
    "Ennél az időpontnál foglalásonként csak egy időpont választható",
  "Bei diesem Termin sind keine Gäste vorgesehen":
    "Ennél az időpontnál nem lehet vendégeket meghívni",
  "Bitte mindestens zwei verschiedene Zeiten wählen":
    "Kérjük, válasszon legalább két különböző időpontot",
  "Die gewählten Zeiten überschneiden sich":
    "A kiválasztott időpontok átfedik egymást",
  "Diese Zeiten lassen sich nicht zusammen buchen":
    "Ezeket az időpontokat nem lehet együtt lefoglalni",
  "Höchstens {v0} Termine auf einmal":
    "Egyszerre legfeljebb {v0} időpont foglalható",
  "{v0} ({v1}. Zeit) – bitte die Zeiten neu wählen":
    "{v0} ({v1}. időpont) – kérjük, válassza ki újra az időpontokat",
  "Dieser Termin kann nicht mehr verschoben werden":
    "Ezt az időpontot már nem lehet áthelyezni",
  "Du stehst für diesen Termin schon auf der Warteliste":
    "Erre az időpontra már a várólistán van",
  "Für diesen Termin gibt es keine Warteliste":
    "Ehhez az időponthoz nincs várólista",
  "Für diesen Termin sind noch Plätze frei – bitte direkt buchen":
    "Erre az időpontra még van szabad hely – kérjük, foglaljon közvetlenül",
  "Das Angebot ist abgelaufen.": "Az ajánlat lejárt.",
  "Das Angebot wurde schon benutzt.": "Az ajánlatot már felhasználták.",
  "Dieses Angebot gibt es nicht.": "Ez az ajánlat nem létezik.",
  "Diesen Kalender gibt es nicht mehr.": "Ez a naptár már nem létezik.",
  "Der Betrag für die Online-Zahlung ist zu klein":
    "Az összeg túl kicsi az online fizetéshez",
  "Die Online-Zahlung ist für diesen Kalender noch nicht eingerichtet (Einstellungen → Stripe)":
    "Ennél a naptárnál az online fizetés még nincs beállítva",
  "Zu viele Buchungsversuche – bitte in ein paar Minuten noch einmal":
    "Túl sok foglalási kísérlet – kérjük, próbálja újra néhány perc múlva",
  "Zu viele Gäste-Einladungen – bitte später noch einmal oder ohne Gäste buchen":
    "Túl sok vendégmeghívó – kérjük, próbálja később, vagy foglaljon vendégek nélkül",
  "Zu viele Versuche – bitte in ein paar Minuten noch einmal":
    "Túl sok próbálkozás – kérjük, próbálja újra néhány perc múlva",
  "Das hat nicht geklappt – bitte noch einmal versuchen":
    "Ez nem sikerült – kérjük, próbálja újra",
  "1 bis 5 Sterne": "1–5 csillag",
  "Schon bewertet": "Már értékelt",
  "{v0} ist zu lang": "{v0} túl hosszú",
  Kommentar: "Megjegyzés",
  Name: "Név",
  Grund: "Indok",
  "Bitte der Unterschrift zustimmen": "Kérjük, fogadja el az aláírást",
  "Unterschrift fehlt": "Hiányzik az aláírás",
  "Dieser Vertrag ist schon abgeschlossen": "Ez a szerződés már le van zárva",
  "Dieser Vertrag wird über die persönlichen Links der Unterzeichner unterschrieben":
    "Ezt a szerződést az aláírók személyes linkjein keresztül kell aláírni",
  "Du bist noch nicht an der Reihe – wir schicken dir eine E-Mail, sobald du unterschreiben kannst":
    "Még nem Ön következik – e-mailt küldünk, amint aláírhatja",
  "Du hast schon geantwortet": "Ön már válaszolt",
  "{v0} fehlt": "Hiányzik: {v0}",
};
