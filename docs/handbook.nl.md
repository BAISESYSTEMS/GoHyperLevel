[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · **Nederlands** · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Handboek: Het bedrijf overnemen met HyperLevel

Dit handboek is de gedrukte versie van de volledige gids **„Het bedrijf overnemen”** uit de **Academie** (menu-item *Academie* in HyperLevel). Het leidt een opvolger in 14 hoofdstukken door alles wat nodig is om het bedrijf te leiden – van veilige toegang via de dagelijkse routine tot het beheer van de server. Bij elkaar duurt dat ongeveer 5 uur; elk hoofdstuk kun je afzonderlijk doen en later hervatten.

> Je doet de hoofdstukken het best direct in de app: de rondleiding markeert daar elk veld en elke knop, legt die uit en wacht tot je hem hebt uitgeprobeerd. Om te oefenen maakt de Academie desgewenst een **oefenbedrijf** met verzonnen klanten aan – daar kan niets kapotgaan en er wordt niets verzonden.

**Inhoud**

1. [Toegang & beveiliging](#hoofdstuk-1-toegang--beveiliging) – Wachtwoord, tweefactorlogin, apparaten, wie toegang heeft – en waar inloggegevens staan (nooit in leesbare tekst).
2. [Bureauoverzicht](#hoofdstuk-2-bureauoverzicht) – Projecten en klanten, de projectwisselaar, Ctrl+K en de Claude-sessies van elk project.
3. [Dagelijkse routine](#hoofdstuk-3-dagelijkse-routine) – De ronde van 15 minuten elke ochtend: inbox (incl. WhatsApp en oproepen), taken, afspraken, pipeline, tickets – en je eigen dashboard.
4. [Klanten & projecten](#hoofdstuk-4-klanten--projecten) – Contact- en bedrijfsprofielen, eigen objecten en eigenschappen, projectprofiel, websitemonitoring, documenten en Claude-artefacten.
5. [Marketing](#hoofdstuk-5-marketing) – Campagnes met de e-maildesigner, Socialmediaplanner, workflows, attributie, affiliates, advertenties, leadscoring en marketingrapporten.
6. [Websites & funnels](#hoofdstuk-6-websites--funnels) – Paginabouwer, blog, A/B-tests, formulieren, boeken via de agenda en eigen domeinen.
7. [Cursussen & community](#hoofdstuk-7-cursussen--community) – Online cursussen, ledenomgeving en communitygroepen – toegang, moderatie, leden.
8. [Omzet](#hoofdstuk-8-omzet) – Facturen & offertes, Stripe, producten & kooplinks, boekhouding met Norman, contracten.
9. [Reputatie](#hoofdstuk-9-reputatie) – Reviews verzamelen, het Google-profiel verbinden, op recensies reageren.
10. [Service & support](#hoofdstuk-10-service--support) – Tickets en SLA’s, toewijzing, supportmailbox, kennisbank, tevredenheid (CSAT/NPS) en risicoklanten in de health score.
11. [AI](#hoofdstuk-11-ai) – AI-assistent in inbox en chat, AI-telefoonagent en de Claude-tools (MCP).
12. [Instellingen & integraties](#hoofdstuk-12-instellingen--integraties) – Kanalen, telefonie, Stripe, integratiecatalogus, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white-label, domeinen, snapshots.
13. [Beheer](#hoofdstuk-13-beheer) – Back-ups, logboek, de wekelijkse routine voor serverbronnen en wat je doet als een website down is.
14. [Afsluitende checklist](#hoofdstuk-14-afsluitende-checklist) – Alles afvinken: toegang, verzending, betalingen, back-ups, websites, automatiseringen – dan is het bedrijf overgenomen.

---

## Hoofdstuk 1: Toegang & beveiliging

Wachtwoord, tweefactorlogin, apparaten, wie toegang heeft – en waar inloggegevens staan (nooit in leesbare tekst). *(ca. 20 minuten)*

1. **Welkom bij de overname** – Deze gids loodst je in 14 hoofdstukken door alles wat je nodig hebt om het bedrijf met HyperLevel te runnen. Elk hoofdstuk duurt 10–35 minuten. Pauzeer op elk moment met ✕ – in de Academie ga je precies hier verder.
2. **Basisregel voor inloggegevens** – Wachtwoorden, API-sleutels en tokens horen in een **wachtwoordmanager** (bijv. 1Password of Bitwarden) – nooit in notities, e-mails, chats of het projectprofiel. HyperLevel toont opgeslagen geheimen nooit meer, alleen “opgeslagen”.
3. **Jouw wachtwoord** *(Instellingen → Mijn account)* – Heb je je wachtwoord van iemand anders gekregen? Wijzig het dan nu – lang, uniek, uit de wachtwoordmanager.
4. **Tweefactorlogin inschakelen** – Met 2FA is een gestolen wachtwoord niet meer genoeg. Bij het inloggen vraagt HyperLevel ook een 6-cijferige code uit je authenticator-app. – *Zo werkt het:* Klik op **2FA instellen**, scan de QR-code met de app en voer de code in.
5. **Back-upcodes bewaren** – Na het inschakelen verschijnen er back-upcodes. Bewaar ze in de wachtwoordmanager of print ze uit – ze helpen als je je telefoon kwijtraakt.
6. **Ingelogde apparaten** – Bij een overdracht: log alle andere apparaten uit. Daarna ben alleen jij nog ingelogd.
7. **Wie heeft toegang?** *(Instellingen → Team)* – Verwijder de toegang van oud-medewerkers en controleer wie **admin** is. Elke admin hoort het groene 2FA-teken te hebben – zo niet, kies “2FA resetten” en laat het opnieuw instellen.
8. **Overdrachtsstatus** *(Academie)* – Hier zie je in één oogopslag wie nog geen 2FA heeft, wat is ingesteld en wat ontbreekt. We komen er aan het einde op terug.
9. **Sleutels voor Claude & co.** *(Bureau → API & MCP)* – Bureausleutels geven Claude (MCP) en andere programma’s toegang. Verwijder onbekende of oude sleutels; nieuwe worden maar één keer getoond – meteen in de wachtwoordmanager.
10. **API-sleutels van het subaccount** *(Instellingen → API & webhooks)* – Hetzelfde per subaccount: verwijder wat je niet kent. “Laatst gebruikt” laat zien wat nog nodig is.
11. **Accounts buiten HyperLevel** – Maak een lijst van alle accounts die bij het bedrijf horen: domeinprovider, server (bijv. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-mailbox. Voor elk geldt: toegang in de wachtwoordmanager, 2FA aan, factuur- en contact-e-mail actueel.

**Dit heb je geleerd:**

- Waar inloggegevens horen: in de wachtwoordmanager, nooit in notities of mails
- Je eigen toegang beveiligen met 2FA en back-upcodes
- Onbekende apparaten uitloggen
- Toegang, admins en sleutels controleren

Meer hierover: [Functies: beveiliging](../README.md#features)

---

## Hoofdstuk 2: Bureauoverzicht

Projecten en klanten, de projectwisselaar, Ctrl+K en de Claude-sessies van elk project. *(ca. 15 minuten)*

1. **Alle projecten** *(Bureau → Projecten)* – Elke kaart is een project of klant (subaccount) – met status, bereikbaarheid van de website, open deals, taken en berichten. Met één klik ga je erin.
2. **Jouw project** *(Project)* – Elk project heeft een profiel: wat is het, hoe loopt het, waar staat wat.
3. **Projectwisselaar** – Linksboven wissel je tussen de projecten – met zoekfunctie. Recent gebruikte staan bovenaan.
4. **Ctrl+K** – De opdrachtbalk vindt projecten, pagina’s, documenten en Claude-sessies. – *Zo werkt het:* Klik op **Springen** of druk op Ctrl+K.
5. **Probeer het** – Typ de naam van een project en druk op Enter. Esc sluit de balk.
6. **Claude-sessies** – Voor veel projecten is er een Claude-sessie (claude.ai/code) waarin aan het project wordt gewerkt. De link staat hier en bij de Claude-knop – zo neem je ook de lopende ontwikkeling over.
7. **Documenten & artefacten** – Rapporten, concepten en Claude-artefacten bij het project. Lees ze bij de overname een keer door.
8. **Klanten** *(Bureau → Klanten)* – Alle klanten met contacten, websites en logins. Hier maak je ook nieuwe klanten aan.
9. **Over alle projecten** *(Bureau → Projecten)* – Contacten, deals, taken en documenten zijn er ook over alle projecten heen – handig voor het overzicht in de ochtend.
10. **Hulp is altijd dichtbij** – Kom je op een pagina niet verder, klik dan rechtsboven op de **?** – daar start de bijbehorende rondleiding.

**Dit heb je geleerd:**

- Alle projecten en klanten vinden
- Snel springen met de projectwisselaar en Ctrl+K
- Waar de Claude-sessies en documenten van een project staan
- Projectoverstijgende lijsten gebruiken

Meer hierover: [Als bureau](../README.md#features)

---

## Hoofdstuk 3: Dagelijkse routine

De ronde van 15 minuten elke ochtend: inbox (incl. WhatsApp en oproepen), taken, afspraken, pipeline, tickets – en je eigen dashboard. *(ca. 20 minuten)*

1. **De ochtendronde** – Elke ochtend dezelfde ronde, ca. 15 minuten: 1. dashboard, 2. inbox, 3. gemiste oproepen, 4. taken, 5. afspraken, 6. pipeline – en als jullie klantenservice doen: 7. tickets. Bij meerdere projecten: eerst het bureauoverzicht.
2. **1. Dashboard** *(Dashboard)* – Eén blik is genoeg: nieuwe contacten, berichten, afspraken, omzet. Ongewone cijfers? Navragen.
3. **2. Inbox: alleen nieuw** *(Gesprekken)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat en oproepen komen allemaal hier binnen. – *Zo werkt het:* Klik op **Nieuw**.
4. **Afwerken** – Van boven naar beneden: openen, beantwoorden of als taak onthouden. Onder “Concepten” wachten antwoorden van de AI-assistent en geïmporteerde mailconcepten op je goedkeuring.
5. **Antwoorden** – Kies onderaan in het gesprek het kanaal en schrijf. Bij WhatsApp geldt het 24-uursvenster – daarna alleen met een sjabloon.
6. **3. Gemiste oproepen** *(Oproepen)* – Wie heeft gebeld en niemand bereikt – met voicemail om te beluisteren. – *Zo werkt het:* Klik op **Gemist**.
7. **Terugbellen** – “Terugbellen” gaat eerst bij jou over (telefoon of browser) en verbindt dan door.
8. **4. Taken** *(Taken)* – Wat vervalt vandaag, wat is te laat (rood)? Vink af wat klaar is, maak nieuwe taken aan met een datum.
9. **5. Afspraken** *(Agenda)* – De komende afspraken. Zet na een afspraak de status (verschenen / niet verschenen) – dat telt mee voor het dashboard en kan workflows starten.
10. **6. Pipeline** *(Deals)* – Deals doorschuiven, waarden bijwerken, gewonnen en verloren markeren. Een goed bijgehouden pipeline is je omzetprognose.
11. **7. Tickets** *(Tickets)* – Doen jullie support: sorteer op “SLA eerst” en filter op “Niet toegewezen” – wat in gevaar is, komt eerst. Meer in het hoofdstuk “Service & support”.
12. **Je ochtenddashboard** *(Rapporten)* – Onder **Rapporten** maak je met één klik een dashboard uit een sjabloon (bijv. “Sales” of “Activiteit”) – en met “Per e-mail” laat je het je elke ochtend sturen.
13. **Alle projecten in één keer** *(Bureau → Taken)* – Met meerdere projecten: Bureau → Taken toont alle openstaande taken van alle projecten, te late eerst.
14. **Tip: push op je telefoon** *(Instellingen → Mijn account)* – Schakel pushmeldingen in, dan hoef je niet steeds te kijken: nieuwe berichten, taken die vervallen, betalingen.

**Dit heb je geleerd:**

- De vaste volgorde van de ochtendronde
- Ongelezen berichten en gemiste oproepen afwerken
- Taken en afspraken in de gaten houden
- De pipeline bijhouden
- Een eigen dashboard onder Rapporten gebruiken

Meer hierover: [Functies in een oogopslag](../README.md#features)

---

## Hoofdstuk 4: Klanten & projecten

Contact- en bedrijfsprofielen, eigen objecten en eigenschappen, projectprofiel, websitemonitoring, documenten en Claude-artefacten. *(ca. 25 minuten)*

1. **Een klant vinden** *(Contacten)* – Naam, e-mail, telefoon of bedrijf – de zoekfunctie vindt alles. – *Zo werkt het:* Zoek een klant, bijv. “Anna”.
2. **Openen** – Een klik op de regel opent het contactprofiel met alle gegevens en de geschiedenis. – *Zo werkt het:* Klik op een contact.
3. **Het profiel** – Alle gegevens, aangepaste velden, tags, “Niet storen” en acties: bellen, een review vragen, een factuur maken.
4. **De geschiedenis** – Alles wat er met de klant is gebeurd: berichten, afspraken, formulieren, aankopen, notities, taken. Lees bij belangrijke klanten alles een keer door.
5. **Tags** – Tags sturen nieuwsbrieven, workflows en cursustoegang aan. Wijzig ze bewust – een verwijderde tag kan bijvoorbeeld de toegang tot een cursus intrekken.
6. **Bedrijven** *(Bedrijven)* – Contacten horen bij bedrijven – automatisch via het veld “Bedrijf” of het e-maildomein. De bedrijfspagina toont alle contacten, deals, tickets en taken van een bedrijf.
7. **Dubbele bedrijven** – Na een overname staan bedrijven er vaak dubbel in (“Muster GmbH” en “Muster”). Zoek op de naam en voeg ze op de bedrijfspagina samen met “Samenvoegen”.
8. **Aangepaste objecten** *(Objecten)* – Zijn er eigen objecten zoals projecten, contracten of voertuigen? Die staan hier en in de zijbalk – met records en koppelingen naar contacten en bedrijven.
9. **Het projectprofiel** *(Project)* – Wat is het project, welke doelen, welke links, welke servers? Houd het actueel – het is het geheugen van het bedrijf.
10. **Websitemonitoring** – Groen = de website reageert. Er wordt elke 10 minuten gecontroleerd; bij uitval krijg je een melding.
11. **Website invoeren** – Ontbreekt het adres, dan staat ook de monitoring uit.
12. **Documenten & artefacten** – Concepten, rapporten en Claude-artefacten. Claude zet rapporten via de MCP-tools direct hier neer.
13. **Alle documenten** *(Bureau → Documenten)* – Alle documenten van alle projecten op één plek – ook te vinden via Ctrl+K.
14. **Eigenschappen** *(Eigenschappen)* – Mis je informatie (bijv. “Einde contract”)? Onder Eigenschappen maak je eigen velden voor contacten, bedrijven, deals en eigen objecten – in groepen en met hulptekst.

**Dit heb je geleerd:**

- Een klant vinden en alles over die klant zien
- Tags en notities slim gebruiken
- Bedrijven, eigen objecten en eigenschappen
- Het projectprofiel actueel houden
- Websitemonitoring, documenten en Claude-artefacten

Meer hierover: [Functies: contacten & projecten](../README.md#features)

---

## Hoofdstuk 5: Marketing

Campagnes met de e-maildesigner, Socialmediaplanner, workflows, attributie, affiliates, advertenties, leadscoring en marketingrapporten. *(ca. 30 minuten)*

1. **Wat loopt er nu?** – Kijk bij een overname eerst wat er automatisch gebeurt: actieve workflows, geplande campagnes, geplande socialposts. Eerst begrijpen, dan wijzigen.
2. **Campagnes** *(Campagnes)* – Nieuwsbrieven per e-mail of SMS. Geplande campagnes gaan vanzelf de deur uit – controleer of ze nog kloppen.
3. **Sjablonen & designer** – De inbox en elke workflow gebruiken sjablonen. Je ontwerpt ze met de e-maildesigner (eigen rondleiding).
4. **Automatiseringen** *(Automatiseringen)* – Workflows draaien op de achtergrond – bijv. welkomstmails, herinneringen, “Gemiste oproep → SMS”. Status “actief” betekent: draait echt.
5. **De lijst controleren** – Open elke actieve workflow een keer: trigger, stappen, geschiedenis. Wat niemand meer nodig heeft, pauzeer je in plaats van te verwijderen.
6. **Socialmediaplanner** *(Socialmediaplanner)* – Geplande posts voor Instagram, Facebook, LinkedIn & co. in de maandkalender.
7. **Waar komen de klanten vandaan?** *(Attributie → Rapport)* – Attributie toont leads, deals en omzet per bron, campagne of funnel – helemaal zonder tracking door derden.
8. **Reclame** – Zijn Meta- of Google-advertenties verbonden: kosten per lead en omzet per advertentie-euro per campagne. Zo zie je welke advertentie loont.
9. **Affiliates** *(Affiliates)* – Partners die je aanbevelen, krijgen commissie. Eén keer per maand: commissies goedkeuren en uitbetalen.
10. **Leadscoring** *(Leadscoring)* – Punten voor passende eigenschappen en activiteit laten zien wie klaar is om te kopen. Vanaf een drempel zoals MQL of SQL kan een workflow sales informeren – controleer of regels en drempels nog kloppen.
11. **Marketingdashboard** *(Rapporten → Sjablonen)* – Het sjabloon “Marketing” toont nieuwe leads, lead → deal, leads per bron en campagneprestaties – met één klik als eigen dashboard.
12. **Dieper duiken** – Voor elk onderdeel is er een modulerondleiding met oefeningen: Campagnes, E-maildesigner, Workflows, “Webhook ontvangen”, Socialmediaplanner, Attributie, Affiliates, Leadscoring en Rapporten.

**Dit heb je geleerd:**

- Wat er nu loopt aan campagnes en workflows
- Waar nieuwsbrieven en sjablonen worden ontworpen
- Socialposts plannen
- Waar klanten vandaan komen en wat adverteren kost
- Welke leads klaar zijn om te kopen (leadscoring)

Meer hierover: [Attributie, affiliates & advertenties](growth.md)

---

## Hoofdstuk 6: Websites & funnels

Paginabouwer, blog, A/B-tests, formulieren, boeken via de agenda en eigen domeinen. *(ca. 30 minuten)*

1. **Alle pagina’s** *(Funnels & websites)* – Funnels (reeksen zoals aanmelding → bedankpagina) en complete websites. Elke kaart toont weergaven en domein.
2. **De lijst** – Open elke website een keer en klik op “Live ↗”: ziet alles er goed uit, kloppen het colofon en de privacyverklaring?
3. **Bewerken** – Pagina’s bestaan uit blokken (hero, tekst, afbeelding, formulier, agenda, FAQ, prijzen …) met live voorbeeld. De rondleiding “Funnels & websites” laat het stap voor stap zien.
4. **Blog** – Elke website heeft een blog (tabblad “Blog” in de editor). Berichten kunnen worden gepland; Claude kan concepten schrijven.
5. **A/B-tests** – Per pagina kun je twee versies tegen elkaar testen (tabblad “A/B-test”) en de winnaar met één klik live zetten.
6. **Formulieren** *(Formulieren & enquêtes)* – Formulieren en enquêtes maken contacten aan en starten workflows. Onder “Inzendingen” zie je alles wat is binnengekomen.
7. **Formulierenlijst** – Let op de inzendingen: komt er niets meer binnen, dan is misschien een formulier kapot of van de website verdwenen.
8. **Online boeken** *(Agenda)* – Agenda’s hebben een openbare boekingspagina. – *Zo werkt het:* Klik op **Agenda**.
9. **Boekingslink** – Deze link vind je op websites, in e-mails en bij de AI-telefoonagent. Wijzig hem niet zomaar.
10. **Domeinen** *(Bureau → Domeinen)* – Eigen domeinen: een A-record bij de domeinprovider naar de server, HTTPS komt vanzelf. Belangrijk: verleng domeinen op tijd!

**Dit heb je geleerd:**

- Welke websites en funnels er zijn en hoe je ze bewerkt
- Waar de blog en A/B-tests zitten
- Formulieren en boekingspagina’s
- Hoe domeinen werken

Meer hierover: [Blog & cursussen](courses.md)

---

## Hoofdstuk 7: Cursussen & community

Online cursussen, ledenomgeving en communitygroepen – toegang, moderatie, leden. *(ca. 15 minuten)*

1. **Cursussen** *(Cursussen)* – Cursussen met modules en lessen. Leden leren in de ledenomgeving, zonder wachtwoord – ze krijgen een inloglink per e-mail.
2. **Cursuslijst** – Status, lessen, deelnemers. Open een cursus om inhoud, deelnemers en toegang te zien.
3. **Ledenomgeving** – Adres en uiterlijk van de ledenomgeving. Zonder werkende e-mailverzending komen er geen inloglinks aan!
4. **Hoe je toegang krijgt** – Via een tag (bijv. kauf:kurs), bij aankoop van een product, via een workflow of handmatig. Wordt de tag verwijderd, dan is de toegang weg.
5. **Community** *(Community)* – Groepen met kanalen, berichten, evenementen en ranglijst in de ledenomgeving.
6. **Moderatie** – Kijk regelmatig naar meldingen: verberg of verwijder berichten, of blokkeer leden. Berichten als team schrijf je in de groep.

**Dit heb je geleerd:**

- Hoe cursussen zijn opgebouwd en hoe leden toegang krijgen
- De ledenomgeving (inloggen via e-maillink)
- Communitygroepen en moderatie

Meer hierover: [Community](community.md)

---

## Hoofdstuk 8: Omzet

Facturen & offertes, Stripe, producten & kooplinks, boekhouding met Norman, contracten. *(ca. 30 minuten)*

1. **Facturen** *(Facturen & offertes)* – Bovenaan: hoeveel er openstaat en hoeveel er is betaald. Eén keer per week: achterstallige posten opvolgen.
2. **De lijst** – Status per factuur. Een blauwe **Norman**-badge betekent: de factuur staat al in de boekhouding.
3. **Offertes & abonnementen** – Offertes kan de klant online accepteren. Abonnementen zijn facturen die automatisch herhalen – controleer of ze allemaal nog moeten doorlopen.
4. **Factuurgegevens** *(Instellingen → Facturen)* – Nummerreeks, USt, betaaltermijn – en heel belangrijk: bankgegevens en belastingnummer. Verandert de rekening, pas het dan hier aan.
5. **Stripe** *(Instellingen → Stripe)* – Met Stripe betalen klanten met kaart, SEPA of Apple/Google Pay. “Live” betekent echt geld, “Testmodus” niet.
6. **Webhook controleren** – Staat hier “ontbreekt”, dan worden betalingen niet automatisch geboekt. De uitleg staat er direct onder.
7. **Producten & kooplinks** *(Producten)* – Diensten met prijzen. Met Stripe heeft elk product een kooplink (/buy/…), optioneel met order bump, upsell en kortingscodes.
8. **Boekhouding met Norman** – Betaalde facturen zet Claude via de MCP-tools in Norman (boekhouding) – inclusief bewijsstuk. Dit doet de Claude-sessie of je belastingadviseur; controleer maandelijks of alle facturen de Norman-badge hebben.
9. **Contracten** *(Contracten)* – Contracten uit sjablonen, online ondertekend, met controlegetal en logboek. Ondertekende contracten kun je altijd als PDF afdrukken.

**Dit heb je geleerd:**

- Open en betaalde facturen in beeld houden
- Factuurgegevens en Stripe controleren
- Producten, kooplinks en abonnementen
- Hoe facturen in de boekhouding (Norman) komen
- Contracten online laten ondertekenen

Meer hierover: [Stripe & betalingen](stripe.md)

---

## Hoofdstuk 9: Reputatie

Reviews verzamelen, het Google-profiel verbinden, op recensies reageren. *(ca. 10 minuten)*

1. **Reviews** *(Reviews)* – Gemiddelde en verdeling. Doel: regelmatig nieuwe reviews – ze zijn het sterkste verkoopargument.
2. **Verzoeken** – Stuur na elke afgeronde opdracht een verzoek – het liefst automatisch via een workflow na de afspraak.
3. **Google** – Nieuwe Google-recensies verschijnen hier. Reageer op elke recensie – ook op de slechte, vriendelijk en zakelijk.
4. **Widget** – De reviewwidget toont goede reviews op de website. Is hij ingebouwd? Zo niet, kopieer de code en plak die in de website.
5. **Google-profiel verbinden** *(Instellingen → Reviews)* – Met een verbonden bedrijfsprofiel reageer je direct vanuit HyperLevel en publiceer je Google-berichten.

**Dit heb je geleerd:**

- Reviewverzoeken verzenden
- Google-recensies lezen en beantwoorden
- De reviewwidget

Meer hierover: [Google-reviews](self-hosting.md#google-reviews)

---

## Hoofdstuk 10: Service & support

Tickets en SLA’s, toewijzing, supportmailbox, kennisbank, tevredenheid (CSAT/NPS) en risicoklanten in de health score. *(ca. 20 minuten)*

1. **Service in een oogopslag** – Doet het bedrijf klantenservice, dan loopt die via tickets: elke aanvraag met nummer, verantwoordelijke en termijn. Zoek bij een overname eerst uit: wie behandelt de tickets – en welke termijnen zijn klanten beloofd?
2. **Open tickets** *(Tickets)* – Filter op “Niet toegewezen” en “SLA: Overschreden”. Wat daar staat, is het dringendst – verdeel dat eerst.
3. **De lijst** – Een klik opent het ticket met geschiedenis, antwoorden, interne notities, SLA en tevredenheid. De rondleiding “Tickets” laat alles stap voor stap zien.
4. **Overzicht** *(Tickets → Overzicht)* – SLA-percentages, reactie- en oplostijden, CSAT en NPS van de afgelopen weken – zo zie je hoe goed de service nu loopt.
5. **Werkdruk** *(Tickets → Werkdruk)* – Wie heeft hoeveel open, urgente en te late tickets? Is iemand overbelast of vertrekt iemand, dan herverdeel je hier.
6. **SLA’s & toewijzing** *(Instellingen → Service)* – Welke termijnen gelden per prioriteit, en tellen alleen kantooruren? Onder “Teams & toewijzing” staat wie nieuwe tickets krijgt – controleer of oud-medewerkers nog in teams zitten.
7. **Supportmailbox** – Onder “E-mail → ticket” staat welke mails tickets worden. Het doorsturen bij de mailprovider (bijv. support@…) hoort ook op de lijst met accounts.
8. **Kennisbank** *(Kennisbank)* – Hulpartikelen voor het openbare helpcentrum – ze helpen ook bij het antwoorden en de AI-assistent. Werk verouderde artikelen (prijzen, processen) eerst bij.
9. **Tevredenheid** *(Enquêtes → Tevredenheid (CSAT))* – Na elk opgelost ticket beoordeelt de klant met 1–5 smileys. Lees de slechte beoordelingen van de afgelopen weken – en bel zo nodig terug.
10. **Risicoklanten** *(Contacten)* – De health score vat tickets, reviews, activiteit, open facturen en deals samen in een stoplicht. Filter op “kritiek” – die klanten bel je na de overname als eerste.

**Dit heb je geleerd:**

- Waar klantvragen binnenkomen en wie ze behandelt
- SLA-termijnen, teams en toewijzing controleren
- Kennisbank en helpcentrum actueel houden
- Tevredenheid meten en risicoklanten herkennen

Meer hierover: [Service: tickets, SLA’s & meer](helpdesk.md)

---

## Hoofdstuk 11: AI

AI-assistent in inbox en chat, AI-telefoonagent en de Claude-tools (MCP). *(ca. 20 minuten)*

1. **AI-assistent** *(Instellingen → AI-assistent)* – Claude stelt in de inbox antwoorden voor, vat samen en kan in de websitechat antwoorden. Bovenaan: aan/uit, model, verbruik.
2. **Sleutel & kosten** – De Anthropic-sleutel loopt via een Anthropic-account van het bedrijf – controleer van wie het is en waar de factuur heen gaat.
3. **Kennis bijhouden** – Veranderen prijzen, diensten of openingstijden, werk dat dan hier bij – anders vertelt de assistent verouderde dingen.
4. **In de inbox** *(Gesprekken)* – Suggesties verschijnen naast het gesprek. Er wordt nooit automatisch verzonden.
5. **AI-telefoonagent** *(Instellingen → Telefonie)* – Neemt oproepen aan, boekt afspraken en neemt berichten op. Na elke oproep staat er een samenvatting bij het contact.
6. **Claude-tools (MCP)** *(Bureau → API & MCP)* – Via MCP werkt Claude direct met HyperLevel: contacten, deals, inbox, blogconcepten, rapporten, boekhouding. Elke wijziging staat in het logboek.
7. **Claude-sessies** – Ontwikkeling en grotere taken lopen in Claude-sessies per project (Project → Claude-sessies). Daar staat ook waaraan het laatst is gewerkt.

**Dit heb je geleerd:**

- Wat de AI-assistent wel en niet mag
- Kennis en limiet bijhouden
- Hoe de AI-telefoonagent werkt
- Hoe Claude via MCP met het bedrijf werkt

Meer hierover: [AI-assistent](ai-assistant.md)

---

## Hoofdstuk 12: Instellingen & integraties

Kanalen, telefonie, Stripe, integratiecatalogus, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white-label, domeinen, snapshots. *(ca. 45 minuten, alleen voor het bureau)*

1. **Een woord over geheimen** – Voor alle instellingen geldt: opgeslagen wachtwoorden, tokens en sleutels worden nooit meer getoond. Moet je er een wijzigen, voer dan gewoon de nieuwe in – de oude heb je niet nodig.
2. **Bedrijfsgegevens** *(Instellingen → Bedrijf)* – Naam, adres, telefoon, e-mail voor teammeldingen – bij een overname meestal het eerste wat verandert.
3. **E-mailverzending** *(Instellingen → E-mail & SMS)* – “Alleen opslaan” betekent: er gaat geen e-mail uit. Controleer of SMTP is ingesteld en stuur jezelf een testbericht.
4. **Kanalen** *(Instellingen → Kanalen)* – WhatsApp, Messenger en Instagram via de Meta-app. De tokens horen bij een systeemgebruiker in de Meta Business Manager van het bedrijf.
5. **Telefonie** *(Instellingen → Telefonie)* – Twilio-toegang en nummer, doorschakelen, voicemail, browsertelefoon en AI-telefoonagent.
6. **Stripe** *(Instellingen → Stripe)* – Het Stripe-account van het subaccount. De toegang tot het Stripe-dashboard hoort in de wachtwoordmanager.
7. **Integratiecatalogus** *(Apps)* – De catalogus toont per subaccount welke integraties zijn ingesteld, onvolledig of nog open – met een directe weg naar de instelling. Ideaal als checklist bij de overname.
8. **Zapier, Make & n8n** *(Instellingen → API & webhooks)* – Welke automatiseringstools hangen aan het systeem? Elk abonnement toont bron en laatste reactie. Pauzeer onbekende – en zoek uit van wie het Zapier-, Make- of n8n-account is.
9. **Migratie vanuit HubSpot** *(Instellingen → Importeren)* – Komt het bedrijf van HubSpot (of GoHighLevel)? Hier haal je de gegevens over – met proefrun en meerdere keren uitvoerbaar. Ontkoppel daarna het HubSpot-token weer.
10. **Google & Microsoft** *(Bureau → Integraties)* – De OAuth-apps van het bureau voor agendasynchronisatie en het Google-profiel. Ze horen bij een Google Cloud- of Microsoft-account van het bedrijf.
11. **Mailboxen** – IMAP-synchronisatie van de mailboxen, met regels voor welke mail in welk project komt.
12. **Todoist** – Synchronisatie van de taken met Todoist – loopt via het Todoist-account waarvan het token hier is opgeslagen. Bij een wissel: voer het nieuwe token in.
13. **Supabase-spiegel** – Spiegelt gegevens naar een Supabase-database voor andere projecten. Niet in gebruik? Laat het gewoon uit.
14. **App voor je telefoon** *(Instellingen → Mijn account)* – De Android-app brengt inbox, taken, cijfers en widgets naar je telefoon (QR-code onder “Naar de app”, gekoppelde telefoons onder “Apparaten (app)” – log onbekende uit). Op iPhone en iPad draait HyperLevel als webapp vanaf het beginscherm, met meldingen en een getal op het pictogram.
15. **SaaS-modus** *(Bureau → SaaS)* – Verkoopt HyperLevel als abonnement aan klanten – met eigen Stripe van het bureau. Controleer de lopende klantabonnementen.
16. **White-label** *(Bureau → White-label)* – Naam, logo, kleur, inlogteksten en **support-e-mail** – die zet je bij de overname het beste op jezelf.
17. **Domeinen** *(Bureau → Domeinen)* – Alle domeinen met status. De domeinen zelf staan bij de domeinprovider – zet de vervaldata in je agenda!
18. **Snapshots** *(Bureau → Snapshots)* – Startpakketten voor nieuwe klanten. Exporteer je belangrijkste snapshots een keer als bestand – dat is meteen een back-up van je sjablonen.

**Dit heb je geleerd:**

- Welke integraties er zijn en waar je ze instelt
- Dat geheimen nooit meer worden getoond – alleen vervangen
- Automatiseringstools, imports en gekoppelde telefoons controleren
- Bureaubrede instellingen: white-label, domeinen, SaaS, snapshots

Meer hierover: [Beheer & integraties](self-hosting.md)

---

## Hoofdstuk 13: Beheer

Back-ups, logboek, de wekelijkse routine voor serverbronnen en wat je doet als een website down is. *(ca. 20 minuten, alleen voor het bureau)*

1. **Back-ups** *(Instellingen → Subaccounts)* – Dagelijks automatisch, de laatste 14 blijven op de server. Download er nu een en bewaar hem op een tweede plek – herhaal dit maandelijks. – *Zo werkt het:* Klik op **Nu downloaden**.
2. **Wat er in de back-up zit** – De volledige database (alle subaccounts, contacten, facturen …). Afbeeldingen en uploads staan daarnaast in de datamap van de server – die back-upt de serverprovider mee.
3. **Het logboek** *(Bureau → Log)* – Elke wijziging met tijd, persoon en weg (interface, API, MCP). Is iets “vanzelf” anders, dan vind je hier de oorzaak.
4. **Wekelijkse serverroutine** – Eén keer per week (10 minuten): 1) Is de laatste back-up van vandaag? 2) Staan alle websites op groen? 3) Bekijk in het serverpaneel (bijv. Hostinger → VPS) CPU, werkgeheugen en schijfruimte – meer dan 80 % schijf betekent: oude back-ups/logs opruimen of het pakket vergroten. 4) Zijn er waarschuwingen van de domein- of serverprovider?
5. **Website down – stap 1** *(Bureau → Projecten)* – Een rode stip betekent: de website reageert niet. Open hem zelf in de browser (ook op je telefoon zonder wifi) – misschien was het maar even.
6. **Website down – stap 2** – Houdt het aan: controleer bij de domeinprovider of het domein betaald is en het A-record naar de server wijst. Controleer dan in het serverpaneel of de server draait – herstart zo nodig.
7. **Website down – stap 3** – Helpt dat niet: open de Claude-sessie van het project (Ctrl+K → “Claude: …”) en beschrijf wat je ziet. Informeer klanten kort – eerlijk en met een tijdsindicatie.
8. **Meldingen op je telefoon** *(Instellingen → Mijn account)* – Met push hoor je meteen wanneer een website uitvalt – en wanneer die weer draait.
9. **Updates** – Nieuwe versies van HyperLevel worden door een ontwikkelaar of Claude geïnstalleerd (zie de Claude-sessie). Maak altijd eerst een back-up; databasewijzigingen worden bij het opstarten automatisch uitgevoerd.

**Dit heb je geleerd:**

- Back-ups downloaden en veilig bewaren
- In het logboek nagaan wie wat heeft gewijzigd
- De wekelijkse serverroutine
- Het noodplan bij een uitgevallen website

Meer hierover: [Back-up](backups.md)

---

## Hoofdstuk 14: Afsluitende checklist

Alles afvinken: toegang, verzending, betalingen, back-ups, websites, automatiseringen – dan is het bedrijf overgenomen. *(ca. 15 minuten, alleen voor het bureau)*

1. **De overdrachtsstatus** *(Academie)* – Loop de open punten van boven naar beneden door. Elk punt heeft een link naar de plek waar je het afhandelt.
2. **☐ Toegang** – Alle wachtwoorden in de wachtwoordmanager, 2FA bij alle admins, oude accounts, sleutels en onbekende telefoons (apparaten van de app) verwijderd, accounts bij domein-, server-, betaal- en AI-aanbieders op jouw naam gezet.
3. **☐ Verzending** – E-mailverzending ingesteld en met een testbericht gecontroleerd; SMS/WhatsApp ook, als je die gebruikt.
4. **☐ Geld** – Bankgegevens en belastingnummer op facturen kloppen, Stripe-webhook ingesteld, abonnementen gecontroleerd, boekhouding (Norman) is bij.
5. **☐ Bedrijfszekerheid** – Er staat een back-up buiten de deur, alle websites zijn groen, domeinen verlengd, de wekelijkse serverroutine staat in de agenda.
6. **☐ Automatiek** – Je kent alle actieve workflows, geplande campagnes/posts, rapporten per e-mail en de abonnementen van Zapier, Make of n8n. Wat niet meer past, staat op pauze.
7. **☐ Service** – Open tickets zijn verdeeld, SLA-doelen en teams kloppen, de supportmailbox stuurt door naar HyperLevel en de hulpartikelen zijn actueel.
8. **☐ Klanten & team** – Support-e-mail en afzender op jou gezet, team geïnformeerd, belangrijkste klanten persoonlijk benaderd.
9. **Het handboek** *(Academie → Handboek)* – Print het handboek of sla het op als PDF – voor de map op kantoor.
10. **Gelukt!** *(Academie)* – Je hebt het bedrijf overgenomen. 🎉 De modulerondleidingen blijven beschikbaar als naslag – en de **?** rechtsboven helpt op elke pagina.

**Dit heb je geleerd:**

- Alle toegang is van jou en beveiligd
- Verzending, betalingen en back-ups werken
- Je weet wat automatisch gebeurt en waar je moet kijken
- Het handboek ligt uitgeprint klaar

Meer hierover: [Handboek](handbook.md)

---

## Bijlage: alle modulerondleidingen

Naast de volledige gids is er voor elk onderdeel een korte rondleiding (5–15 stappen). Je vindt ze in de Academie of via het **?** rechtsboven op elke pagina.

### Eerste stappen

- **Zo vind je je weg** (10 stappen, ca. 5 min.) – Menu, projectwisselaar, zoeken, Ctrl+K en de “?” – de interface in vijf minuten.
- **De Academie & het oefenbedrijf** (7 stappen, ca. 4 min.) – Complete gids, modulerondleidingen, badges, overdrachtsstatus en het handboek.
- **Ongedaan maken, geschiedenis en prullenbak** (8 stappen, ca. 3 min.) – Elke wijziging kun je terugdraaien: de melding na de wijziging, Ctrl+Z, geschiedenis en prullenbak.
- **Fouten melden & wensenlijst** (15 stappen, ca. 4 min.) – Meld een fout met screenshot, lees antwoorden onder “Mijn meldingen” en stem op nieuwe functies.

### Cursus: je bedrijf runnen

- **Bedrijfsconfiguratie: branding, team, rechten, belastinggegevens** (6 stappen, ca. 15 min.) – Bedrijfsgegevens, logo en kleuren, belasting- en factuurgegevens, je team met de juiste rechten – het fundament voor al het andere.
- **Sales: pipeline, leadscoring, reeksen, offertes** (6 stappen, ca. 15 min.) – Van prospect tot klant: een pipeline die bij je verkoopproces past, leadscoring, persoonlijke reeksen en offertes met handtekening.
- **Marketing: funnels, formulieren, e-mail, social, attributie** (6 stappen, ca. 15 min.) – Landingspagina en wachtlijst, formulieren met double opt-in, nieuwsbrief, Socialmediaplanner en de vraag welk kanaal echt klanten oplevert.
- **Klantenservice: inbox, helpdesk, SLA’s, kennisbank** (6 stappen, ca. 15 min.) – Alle kanalen in één inbox, tickets met SLA, een kennisbank die vragen beantwoordt voordat ze gesteld worden.
- **Financiën: facturen, SEPA, aanmaningsbeheer, DATEV, winstcalculator** (6 stappen, ca. 20 min.) – Facturen met XRechnung/ZUGFeRD, automatische incasso via SEPA, automatisch aanmaningsbeheer, DATEV-export, lichte boekhouding en de winstcalculator voor je prijzen.
- **Projecten & tijd** (6 stappen, ca. 10 min.) – Taken, projecten, terugkerende routines en urenregistratie – zodat je roadmap en je week niet in je hoofd hoeven te zitten.
- **AI-medewerkers & automatisering** (6 stappen, ca. 15 min.) – Workflows die je routinewerk uit handen nemen en AI-agents met duidelijke grenzen: concepten, goedkeuringen, logboek – niets gaat ongecontroleerd naar klanten.
- **Kengetallen & weekroutine** (6 stappen, ca. 15 min.) – De CEO-cockpit met MRR, ARR, proefperiodes, conversie, opzeggingen, bronnen en SLA – en een weekreview in 30 minuten.
- **Privacy & compliance: AVG, verwerkersovereenkomst, bewaren, GoBD** (6 stappen, ca. 15 min.) – Toestemmingen met bewijs, gegevensverwerking, verwijdertermijnen en onwijzigbare bewijsstukken – wat de app regelt en wat je zelf moet regelen.
- **Opschalen: team, rollen, snapshots, bureaumodus** (6 stappen, ca. 15 min., bureau) – Als het groter wordt: rollen in plaats van losse rechten, sjablonen in plaats van handwerk, bureaumodus voor partners – en wanneer je iemand aanneemt in plaats van automatiseert.

### Klanten & dagelijkse gang van zaken

- **Het dashboard lezen** (7 stappen, ca. 3 min.) – Kengetallen, nieuwe contacten, afspraken, pipeline en leadbronnen in een oogopslag.
- **Projectprofiel & websitemonitoring** (11 stappen, ca. 5 min.) – Status, websitecontrole elke 10 minuten, doelen, documenten, Claude-sessies en servernotities per project.
- **Inbox: alle berichten op één plek** (7 stappen, ca. 5 min.) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram en oproepen – lezen, filteren, antwoorden.
- **Oproepen & browsertelefoon** (7 stappen, ca. 4 min.) – Oproepenlijst, gemiste oproepen, voicemails, terugbellen en direct in de browser bellen.
- **Agenda’s & online boeken** (9 stappen, ca. 6 min.) – Afspraken bekijken, agenda’s met boekingspagina aanmaken, beschikbaarheid en herinneringen instellen.
- **Agendasynchronisatie met Google & Outlook** (7 stappen, ca. 4 min.) – Verbind je eigen Google- of Outlook-agenda, zodat niets dubbel wordt geboekt.
- **Contacten beheren** (13 stappen, ca. 7 min.) – Zoeken, filteren, aanmaken, tags toekennen, geschiedenis lezen, importeren en exporteren.
- **Pipeline & deals** (10 stappen, ca. 5 min.) – Sleep deals als kaarten door de fases, houd waarden bij, markeer gewonnen/verloren.
- **Taken** (7 stappen, ca. 3 min.) – Maak to-do’s aan, geef ze een vervaldatum en vink ze af – ook bij het contact.
- **Powerdialer: bellijsten afwerken** (7 stappen, ca. 6 min.) – Maak van slimme lijsten of tags een bellijst, bel contact voor contact, leg het resultaat vast, spreek terugbelafspraken af – en houd daarbij automatisch rekening met toestemming, “Niet storen” en beltijden.
- **Teaminbox: toewijzen, uitstellen, notities** (13 stappen, ca. 7 min.) – Wie doet wat: weergaven, verantwoordelijken, status, uitstellen, interne notities, antwoordtermijnen en de regels voor nieuwe gesprekken.
- **Teamagenda’s: round robin, vragen, betaling, video** (13 stappen, ca. 8 min.) – Verdeel boekingen over het team, stel vragen, laat bij het boeken betalen, maak videolinks en gebruik routeringsformulieren.
- **Projectplanning: projecten, bord & Gantt** (15 stappen, ca. 8 min.) – Plan projecten met taken, subtaken en afhankelijkheden – als lijst, bord, agenda of Gantt-diagram.
- **Urenregistratie: timer, weekstaten, facturatie** (14 stappen, ca. 6 min.) – Leg tijd vast met een timer of achteraf, keur weken goed, bekijk rapporten en maak er facturen van.
- **Rapporten & dashboards** (11 stappen, ca. 7 min.) – Dashboard uit een sjabloon, periode en filters, delen, per e-mail versturen – en eigen rapporten bouwen.
- **Bedrijven** (12 stappen, ca. 6 min.) – Bedrijvenlijst met weergaven, automatische koppeling via e-maildomein, de bedrijfspagina met koppelingen – en dubbele samenvoegen.
- **Eigen objecten & koppelingen** (14 stappen, ca. 7 min.) – Eigen recordtypen zoals voertuigen of contracten: objectbouwer, records en koppelingen met labels.
- **Eigenschappen & groepen** (12 stappen, ca. 5 min.) – Eigen velden voor contacten, bedrijven, deals en eigen objecten – in groepen, met type en hulptekst – en de labels voor koppelingen.
- **Wiki: kennis in het team vastleggen** (12 stappen, ca. 7 min.) – Pagina’s in ruimtes en niveaus, met live kaarten uit het CRM, checklists, reacties, geschiedenis en deellink.
- **Teamchat: snel afstemmen** (9 stappen, ca. 6 min.) – Kanalen, directe berichten en threads – met kaarten uit het CRM, opdrachten zoals /aufgabe en de AI-agent.
- **Living Boards: je werkplek zoals jij die wilt** (12 stappen, ca. 7 min.) – Stel uit bouwstenen je eigen startpagina samen – door te slepen of door tegen het bord te zeggen wat je wilt zien – met geschiedenis en ongedaan maken.
- **Reeksen: nieuwe klanten in meerdere stappen benaderen** (11 stappen, ca. 7 min.) – Vanuit je eigen mailbox: e-mails, taken en oproepen met wachttijden – en het stopt zodra iemand antwoordt.
- **Targets, dubbele records en toegang** (10 stappen, ca. 8 min.) – Doelen en ranglijst voor het team, dubbele contacten netjes samenvoegen en bepalen wie welke records ziet.

### Marketing

- **Campagnes & nieuwsbrieven** (11 stappen, ca. 7 min.) – E-mail- of SMS-nieuwsbrieven aan tags of slimme lijsten – met testverzending en planning.
- **E-mailmarketing: segmenten, tests & afleverbaarheid** (13 stappen, ca. 8 min.) – Kant-en-klare sjablonen, doelgroepen op gedrag, A/B-tests, verzenden op het beste moment en afleverbaarheid – voor meer opens en minder spammappen.
- **E-maildesigner** (10 stappen, ca. 6 min.) – Mooie e-mails met drag-and-drop: secties, blokken, voorbeeld op de telefoon, testmail.
- **Automatiseringen (workflows)** (11 stappen, ca. 8 min.) – Trigger → acties: automatisch e-mails verzenden, tags zetten, taken aanmaken, wachten, vertakken.
- **Socialmediaplanner** (5 stappen, ca. 4 min.) – Plan posts voor Instagram, Facebook, LinkedIn & co. – in de maandkalender.
- **Videostudio** (8 stappen, ca. 5 min.) – Door AI gekozen shorts met ondertitels uit lange video’s – controleren, aanpassen en inplannen in de Socialmediaplanner.
- **Attributie & advertenties** (9 stappen, ca. 6 min.) – Waar leads en omzet vandaan komen – UTM, campagnes, funnels – plus kosten per lead en ROAS uit Meta/Google Ads.
- **Affiliates (partnerprogramma)** (8 stappen, ca. 5 min.) – Partners bevelen je aan met hun eigen link – commissies goedkeuren en uitbetalen.
- **Workflows: stappen vinden en instellen** (12 stappen, ca. 6 min.) – Meer dan 130 acties en meer dan 140 triggers: keuze met zoeken en hulp, formulieren per stap, triggers op thema en filters voor elke trigger.
- **Workflows: testen, versies en uitwisseling** (9 stappen, ca. 5 min.) – Test met voorbeeldgegevens, lees het logboek per stap, publiceer concepten, haal versies terug en wissel workflows uit als JSON.
- **Leadscoring: MQL & SQL** (12 stappen, ca. 7 min.) – Punten voor passende eigenschappen en activiteit, drempels zoals MQL en SQL, verval – en de score bij het contact en in de contactenlijst.
- **Canvas: tekenen, plannen, vormgeven** (15 stappen, ca. 8 min.) – Oneindige borden met vormen, pijlen, notities en ontwerpen – met live kaarten uit het CRM, tekenen met AI en samenwerken.
- **Advertenties: Meta & Google** (15 stappen, ca. 8 min.) – Maak, controleer en beheer campagnes op Facebook, Instagram en Google direct in HyperLevel – alles start gepauzeerd, er wordt pas geld uitgegeven na jouw bevestiging.
- **Webinars: geautomatiseerd aanmelden en verkopen** (15 stappen, ca. 8 min.) – Speel een video af op het geplande tijdstip, verzamel aanmeldingen, stuur herinneringen, toon vragen en een aanbod – en zie wie hoe lang meedeed.
- **Reactie-naar-DM op Instagram en Facebook** (9 stappen, ca. 6 min.) – Reageer openbaar op een trefwoord in een reactie, stuur de link privé en maak het contact aan.
- **“Webhook ontvangen” in workflows** (10 stappen, ca. 6 min.) – Ontvang gegevens uit webshops, Typeform & co. via een webhook: geheime URL, testgegevens, veldtoewijzing en handtekening.

### Websites, cursussen & community

- **Funnels & websites bouwen** (13 stappen, ca. 8 min.) – Landingspagina’s en complete websites uit blokken – met live voorbeeld, SEO en eigen domein.
- **Websitebouwer: sjablonen, secties & design** (9 stappen, ca. 9 min.) – Start met een van 23 sjablonen, sleep secties met kolommen, verfijn voor telefoon en tablet, stel kleuren en koptekst één keer in voor de hele website.
- **Verzamelingen, omleidingen, toegankelijkheid & statistieken** (9 stappen, ca. 8 min.) – Beheer team, projecten of producten als verzameling, leid oude adressen om, controleer de pagina op toegankelijkheid en zie per stap waar bezoekers afhaken.
- **De blog schrijven** (6 stappen, ca. 5 min.) – Berichten in Markdown met omslagfoto – concept, gepland of gepubliceerd, met RSS en sitemap.
- **A/B-tests** (5 stappen, ca. 5 min.) – Test twee versies van een pagina tegen elkaar – met doel, verdeling en winnaar in één klik.
- **Formulieren & enquêtes** (14 stappen, ca. 8 min.) – Velden bouwen, leads naar het CRM sturen, workflows starten, insluiten – ook vraag voor vraag, met punten en kant-en-klare sjablonen.
- **Cursussen & ledenomgeving** (14 stappen, ca. 9 min.) – Online cursussen met eigen video, modules en lessen – toegang via tag, aankoop, workflow of handmatig; leerpaden, cohorten, discussie en analyse.
- **Community** (15 stappen, ca. 10 min.) – Groepen met kanalen, berichten, evenementen, punten en ranglijst – met openbare aanmeldpagina, betaalde niveaus, cijfers, challenges, live calls en berichten.
- **Quizzen, opdrachten en certificaten** (10 stappen, ca. 8 min.) – Kennis toetsen, opdrachten beoordelen en certificaten met PDF en controlepagina uitreiken.

### Omzet

- **Facturen & offertes** (15 stappen, ca. 7 min.) – Maak een factuur, leg hem vast, verzend als PDF/XRechnung, registreer betalingen, annuleer – GoBD-conform, met offertes en abonnementen.
- **Producten & kooplinks** (7 stappen, ca. 5 min.) – Maak diensten met prijzen aan – en verkoop ze met Stripe als kooppagina /buy/…, incl. order bump en upsell.
- **Stripe verbinden & order bumps** (5 stappen, ca. 5 min.) – Online betalen met kaart, SEPA, Apple/Google Pay – sleutels, webhook, testmodus, order bump en upsell.
- **Contracten online ondertekenen** (5 stappen, ca. 4 min.) – Sjablonen met plaatshouders, link om te ondertekenen, controlegetal en logboek.
- **Lichte boekhouding: bewijsstukken, boekingen, DATEV** (14 stappen, ca. 8 min.) – Verzamel bewijsstukken, bereid journaalposten voor, stem de bank af en draag alles over aan de belastingadviseur – zonder gecertificeerde software te vervangen.
- **Voorraad & inkoop** (11 stappen, ca. 6 min.) – Artikelen, voorraden en opslaglocaties, minimumvoorraad met waarschuwing, bestellingen bij de leverancier, inventarisatie en voorraadwaardering.
- **Winstcalculator: wat blijft er over?** (15 stappen, ca. 8 min.) – Voer prijzen, klantaantal, kosten en belastingen in en zie meteen wat er na alles overblijft – met tabel, break-even, prognose en scenario’s.
- **Gespreid betalen: klanten betalen in termijnen** (8 stappen, ca. 5 min.) – Koppel een termijnplan aan een product, bied het aan op de kooppagina en zie wie hoeveel heeft betaald.
- **Aanmaningsbeheer: mislukte betalingen en achterstallige facturen** (14 stappen, ca. 8 min.) – Vang mislukte abonnementsbetalingen op, volg achterstallige facturen op en laat klanten hun abonnement zelf beheren.
- **SEPA: automatische incasso zonder betaalprovider** (12 stappen, ca. 7 min.) – Machtigingen inwinnen, open facturen incasseren, stornering registreren en overschrijvingsbestanden voor leveranciers maken.
- **Offertes: van deal tot handtekening** (11 stappen, ca. 8 min.) – Regels bij de deal, een offerte met opties en aanbetaling, online handtekening en factuur.
- **Boekhouding: Lexware Office & sevDesk** (6 stappen, ca. 4 min.) – Vastgelegde facturen gaan vanzelf naar Lexware Office of sevDesk, binnengekomen betalingen komen terug – en gewonnen deals desgewenst naar Google Ads.

### Reputatie

- **Reviews verzamelen** (7 stappen, ca. 4 min.) – Reviewverzoeken versturen: 4–5★ gaan naar Google, kritiek blijft intern – plus widget voor de website.
- **Google-bedrijfsprofiel** (5 stappen, ca. 4 min.) – Profiel verbinden: alle recensies, direct reageren, Google-berichten publiceren.

### Service & support

- **Tickets: klantvragen behandelen** (14 stappen, ca. 8 min.) – Filteren, weergaven, een ticket aanmaken, antwoorden of notitie maken, SLA in de gaten – plus overzicht en bezetting van het team.
- **Kennisbank & helpcentrum** (11 stappen, ca. 6 min.) – Schrijf hulpartikelen in categorieën, publiceer ze en toon ze in het openbare helpcentrum – ook als suggestie bij het antwoorden.
- **Enquêtes (CSAT & NPS) en health score** (9 stappen, ca. 6 min.) – Tevredenheid na opgeloste tickets, aanbeveling via NPS-enquête en het klantenstoplicht uit alle signalen.
- **Service instellen: SLA’s, teams & toewijzing** (12 stappen, ca. 10 min.) – SLA-doelen en kantooruren, ticketpipelines, teams en toewijzingsregels, e-mail → ticket, antwoorden, CSAT, portaal en health score.

### AI

- **Gesprekken analyseren: samenvatting, taken, scorecards** (9 stappen, ca. 6 min.) – Opgenomen oproepen en meetingopnames transcriberen en analyseren: samenvatting, taken, sentiment, spreekaandeel, stopwoorden – en beoordelen met scorecards.
- **AI-assistent instellen** (10 stappen, ca. 6 min.) – Claude stelt antwoorden voor, vat samen en verzorgt de websitechat – met eigen sleutel en maandlimiet.
- **AI-telefoonagent** (6 stappen, ca. 5 min.) – Claude neemt oproepen aan, boekt afspraken, neemt berichten op en verbindt door.
- **AI-tools verbinden (Codex, ChatGPT, Claude)** (10 stappen, ca. 5 min.) – Codex, Claude Code, Cursor, ChatGPT en Claude.ai werken direct met HyperLevel – via een eigen sleutel of door in te loggen (OAuth).
- **Claude-tools (MCP)** (5 stappen, ca. 4 min., bureau) – Claude & co. werken direct met HyperLevel: contacten, deals, inbox, blogconcepten, rapporten.
- **De AI-agent** (10 stappen, ca. 5 min.) – Een AI-medewerker op elke pagina: zoekt, vat samen, maakt aan en voert taken uit – met bevestiging vóór elke wijziging.
- **AI-aanbieders (BYOK)** (8 stappen, ca. 4 min.) – Elk model met je eigen sleutel: OpenAI, Anthropic, Gemini, OpenRouter, Groq, lokale modellen, fal.ai, kie.ai en meer.
- **AI Studio: apps bouwen in de chat (bèta)** (5 stappen, ca. 3 min.) – Bouw met je eigen Claude-, OpenAI- of OpenRouter-key kleine apps en websites in de chat, controleer ze in het voorbeeld en publiceer ze op een eigen adres.
- **AI-studio: afbeeldingen, video’s & spraak** (12 stappen, ca. 5 min.) – Maak met je eigen AI-aanbieder (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) afbeeldingen, video’s, muziek en spraak – met elk model.
- **Werkplaats: wensen laten bouwen** (15 stappen, ca. 6 min.) – Een wens wordt een plan en na jouw bevestiging een configuratie of een eigen plug-in – eerst alleen voor jou.
- **Marketplace: plug-ins ontdekken en installeren** (8 stappen, ca. 4 min.) – Plug-ins met categorieën, zoeken, live voorbeeld en beoordelingen – installeren met een duidelijke lijst met rechten.
- **Stem & spraakherkenning** (10 stappen, ca. 6 min.) – Eigen stem voor telefoonagent en AI-agent, microfoonknop, voicemail als tekst – met jouw aanbieder (ElevenLabs, OpenAI, Deepgram, lokaal …).
- **Workflows bouwen met AI** (8 stappen, ca. 5 min.) – Beschrijf een proces in gewone taal, controleer het voorstel en sla het op als concept.

### Instellingen & kanalen

- **Telefoonmenu, schema’s en wachtrijen** (9 stappen, ca. 7 min.) – Begroet bellers met een bericht, verdeel ze via toetskeuze, houd rekening met openingstijden en feestdagen, laat groepen en wachtrijen overgaan – en test het verloop vooraf.
- **Nummers kopen, toewijzen en oproepen per bron** (5 stappen, ca. 6 min.) – Koop en geef telefoonnummers vrij bij Twilio, geef elk nummer een bestemming, trackingnummers per campagne en poolnummers voor de website – met analyse van oproepen per bron.
- **Mailbox verbinden: Gmail & Outlook** (12 stappen, ca. 5 min.) – Gmail of Outlook direct verbinden: mails in de inbox, vanuit HyperLevel in dezelfde thread antwoorden, archiveren, labels, concepten en gepland verzenden.
- **Ruimtemodus en XR: werken met blik, pinch en bril** (9 stappen, ca. 5 min.) – Grote doelen voor Vision Pro, Quest en Android XR, vier pagina’s naast elkaar op het reuzenscherm van de bril – en borden als zwevende panelen in de ruimte.
- **Je account beveiligen** (6 stappen, ca. 4 min.) – Wachtwoord, tweefactorlogin, ingelogde apparaten en licht/donker.
- **Weergave aanpassen** (11 stappen, ca. 5 min.) – Thema, accentkleur, onderdeelkleuren, smalle zijbalk, iconenpakket en welke onderdelen in het menu staan.
- **App & pushmeldingen** (5 stappen, ca. 3 min.) – Installeer HyperLevel als app en krijg push voor berichten, website-uitval, taken en betalingen.
- **Instellingen: de basis** (11 stappen, ca. 7 min.) – Bedrijfsgegevens, e-mail- en SMS-verzending, factuurgegevens, eigen velden & tags, API.
- **Toestemming & recht** (11 stappen, ca. 8 min.) – Toestemmingen aantoonbaar inwinnen, cookiebanner, juridische teksten en bestelpagina volgens Duits recht – als concept, niet als juridisch advies.
- **Kanalen: WhatsApp, Messenger, Instagram** (5 stappen, ca. 5 min.) – Verbind de Meta-app, zodat berichten van WhatsApp, Messenger en Instagram in de inbox binnenkomen.
- **Meer kanalen: Telegram, Discord, Slack, push** (7 stappen, ca. 6 min.) – Verbind een Telegram-bot, Discord-community, Slack voor het team en browserpush naar contacten.
- **Telefonie & browsertelefoon** (5 stappen, ca. 6 min.) – Twilio verbinden, doorschakelen, kantooruren, voicemail – en bellen in de browser.
- **Websitechat** (5 stappen, ca. 3 min.) – Een chatballon voor elke website – berichten komen in de inbox, en desgewenst antwoordt de AI-assistent.
- **Team & toegang** (6 stappen, ca. 4 min., bureau) – Maak logins voor medewerkers en klanten aan, ken rechten per onderdeel toe, reset 2FA.
- **Je cloudaccount** (11 stappen, ca. 5 min.) – Alleen voor gehoste accounts: abonnement en facturen, team, verbruik, data-export en account verwijderen.
- **Migratie: van je vorige tool hierheen** (14 stappen, ca. 7 min.) – Neem contacten, deals, tickets, projecten, wikipagina’s, tabellen, formulieren, afspraken en meer uit 24 tools over – van Mailchimp tot sevDesk – met voorbeeld, proefrun en ongedaan maken.
- **E-mailaflevering controleren** (9 stappen, ca. 5 min.) – Controleer SPF, DKIM, DMARC en MX van je afzenderdomein en kopieer de ontbrekende DNS-records met uitleg in het Duits – zodat campagnes niet in de spam belanden.
- **Kennisgeheugen (Cognee)** (9 stappen, ca. 5 min.) – Bevraag een kennisgraaf uit wiki, notities, tickets & co. – alleen met wat je subaccount uitdrukkelijk vrijgeeft, met zwartlakken en verwijderen.
- **Integratiecatalogus & apps** (7 stappen, ca. 4 min.) – Wat verbonden is en wat nog kan: alle integraties met status, uitleg en directe weg naar de configuratie.
- **Composio: 250+ apps verbinden** (9 stappen, ca. 6 min.) – Verbind Slack, HubSpot, Shopify, Google Sheets & co. via Composio, gebruik ze in workflows, ontvang app-gebeurtenissen en stel ze beschikbaar voor AI & MCP.
- **Nango: apps met eigen OAuth-apps** (7 stappen, ca. 5 min.) – Verbind honderden API’s via Nango – het bureau stelt per aanbieder eenmalig een OAuth-app in, subaccounts klikken alleen op “Verbinden”.
- **Externe MCP-servers als tools** (8 stappen, ca. 6 min.) – Koppel GitHub, Notion, Linear, Zapier & co. via MCP: keur tools goed, gebruik ze in workflows en in de AI-agent, geef ze door aan Claude en Codex.
- **Zapier, Make & n8n (REST-hooks)** (7 stappen, ca. 5 min.) – API-sleutel per tool, directe triggers via REST-hook, afleverlog en de API-referentie.
- **Migratie vanuit HubSpot** (8 stappen, ca. 5 min.) – Haal contacten, bedrijven, deals, notities, taken, activiteiten en tickets uit HubSpot – met proefrun en voortgang.
- **App voor je telefoon & widgets** (7 stappen, ca. 4 min.) – Installeer en koppel de Android-app, beheer gekoppelde apparaten, widgets en meldingen.
- **iPhone & iPad: HyperLevel als app** (9 stappen, ca. 4 min.) – Voeg toe aan het beginscherm, zet meldingen en het getal op het pictogram aan, iPad-weergave en sneltoetsen.

### Bureau & beheer

- **Personeel: verlof, afwezigheid, medewerkers** (13 stappen, ca. 7 min.) – Verlof aanvragen en goedkeuren, teamagenda, personeelsgegevens met beschermde salarisvelden en checklists voor in- en uitdiensttreding.
- **Bureauoverzicht** (7 stappen, ca. 5 min., bureau) – Alle projecten met kengetallen en websitestatus, projectoverstijgende contacten, deals, taken en documenten.
- **Klanten & snapshots** (5 stappen, ca. 4 min., bureau) – Nieuwe klanten in seconden: subaccount uit een startpakket, klantlogin, eigen branding.
- **SaaS-modus** (5 stappen, ca. 5 min., bureau) – Subaccounts als abonnement verkopen: tarieven, aanmeldpagina, limieten, betalingen via de Stripe van het bureau.
- **Cloudbeheer** (12 stappen, ca. 7 min., bureau) – De gehoste versie beheren: kengetallen, klanten, prijzen, fair use, mislukte betalingen, Stripe en juridische teksten.
- **White-label & domeinen** (7 stappen, ca. 5 min., bureau) – Eigen naam, logo, kleur en app-domein – en domeinen voor klantwebsites.
- **Inloggen: SSO, passkeys & regels** (7 stappen, ca. 6 min., bureau) – Hoe team en klanten inloggen: Google, Microsoft, GitHub, Apple, eigen SSO-aanbieder, passkeys, e-maillink – met regels voor nieuwe accounts en 2FA.
- **Integraties: OAuth, mailboxen, Postiz** (5 stappen, ca. 5 min., bureau) – Google-/Microsoft-apps voor agenda’s & Google-profiel, IMAP-mailboxsynchronisatie en de Socialmediaplanner.
- **Todoist-synchronisatie** (5 stappen, ca. 3 min., bureau) – Taken van alle projecten in beide richtingen synchroniseren met je Todoist.
- **Supabase-spiegel** (5 stappen, ca. 3 min., bureau) – Projecten, contacten, deals, taken, facturen en documenten doorlopend naar je Supabase.
- **Beheer: back-ups, logboek, storingen** (6 stappen, ca. 6 min., bureau) – Back-ups maken, het logboek lezen, serverbronnen controleren – en wat je doet als een website down is.
- **Partnerlinks** (5 stappen, ca. 2 min., bureau) – “Account aanmaken”-links naar aanbieders: partnerlinks vervangen, afzonderlijk of helemaal uitschakelen en klikken bekijken.
