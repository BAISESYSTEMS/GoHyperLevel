[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · **Dansk** · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Håndbog: Overtag virksomheden med HyperLevel

Denne håndbog er den trykte udgave af den samlede guide **„Overtag virksomheden“** fra **Akademiet** (menupunktet *Akademi* i HyperLevel). Den fører en efterfølger gennem alt, hvad der skal til for at lede virksomheden, i 14 kapitler – fra sikker adgang over den daglige rutine til driften af serveren. I alt tager det omkring 5 timer; hvert kapitel kan tages for sig og fortsættes senere.

> Det er bedst at tage kapitlerne direkte i appen: Dér fremhæver rundvisningen hvert felt og hver knap, forklarer den og venter, til du har prøvet den. Til øvelse kan Akademiet oprette en **øvevirksomhed** med opdigtede kunder – dér kan intet gå i stykker, og intet bliver sendt.

**Indhold**

1. [Adgang og sikkerhed](#kapitel-1-adgang-og-sikkerhed) – Adgangskode, tofaktorlogin, enheder, hvem der har adgang – og hvor loginoplysninger opbevares (aldrig i klartekst).
2. [Bureauoverblik](#kapitel-2-bureauoverblik) – Projekter og kunder, projektskifteren, Ctrl+K og hvert projekts Claude-sessioner.
3. [Daglig rutine](#kapitel-3-daglig-rutine) – Den daglige 15-minutters runde hver morgen: indbakke (inkl. WhatsApp og opkald), opgaver, aftaler, pipeline, sager – og dit eget dashboard.
4. [Kunder og projekter](#kapitel-4-kunder-og-projekter) – Kontakt- og virksomhedsprofiler, egne objekter og egenskaber, projektprofil, hjemmesideovervågning, dokumenter og Claude-artefakter.
5. [Marketing](#kapitel-5-marketing) – Kampagner med e-maildesigneren, Social planner, workflows, attribution, affiliates, annoncering, leadscoring og marketingrapporter.
6. [Websites og funnels](#kapitel-6-websites-og-funnels) – Sidebygger, blog, A/B-tests, formularer, kalenderbooking og egne domæner.
7. [Kurser og community](#kapitel-7-kurser-og-community) – Onlinekurser, medlemsområde og communitygrupper – adgang, moderering, medlemmer.
8. [Omsætning](#kapitel-8-omsætning) – Fakturaer og tilbud, Stripe, produkter og købslinks, bogføring med Norman, kontrakter.
9. [Omdømme](#kapitel-9-omdømme) – Indsaml anmeldelser, forbind Google-profilen, svar på anmeldelser.
10. [Service og support](#kapitel-10-service-og-support) – Sager og SLA'er, tildeling, supportpostkasse, vidensbase, tilfredshed (CSAT/NPS) og truede kunder i health scoren.
11. [AI](#kapitel-11-ai) – AI-assistent i indbakke og chat, AI-telefonagent og Claude-værktøjerne (MCP).
12. [Indstillinger og integrationer](#kapitel-12-indstillinger-og-integrationer) – Kanaler, telefoni, Stripe, integrationskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domæner, snapshots.
13. [Drift](#kapitel-13-drift) – Backups, log, den ugentlige rutine for serverressourcer, og hvad du gør, når en hjemmeside er nede.
14. [Afsluttende tjekliste](#kapitel-14-afsluttende-tjekliste) – Sæt flueben ved alt: adgange, afsendelse, betalinger, backups, hjemmesider, automatiseringer – så er virksomheden overtaget.

---

## Kapitel 1: Adgang og sikkerhed

Adgangskode, tofaktorlogin, enheder, hvem der har adgang – og hvor loginoplysninger opbevares (aldrig i klartekst). *(ca. 20 minutter)*

1. **Velkommen til overtagelsen** – Denne guide fører dig i 14 kapitler gennem alt, du skal bruge for at drive virksomheden med HyperLevel. Hvert kapitel tager 10–35 minutter. Sæt på pause når som helst med ✕ – i Akademi fortsætter du præcis her.
2. **Grundreglen for loginoplysninger** – Adgangskoder, API-nøgler og tokens hører hjemme i en **adgangskodemanager** (f.eks. 1Password eller Bitwarden) – aldrig i noter, e-mails, chats eller projektprofilen. HyperLevel viser aldrig gemte hemmeligheder igen, kun “gemt”.
3. **Din adgangskode** *(Indstillinger → Min konto)* – Har du fået din adgangskode af en anden? Så skift den nu – lang, unik, fra adgangskodemanageren.
4. **Slå tofaktorlogin til** – Med 2FA er en stjålet adgangskode ikke længere nok. Når du logger ind, beder HyperLevel også om en 6-cifret kode fra din authenticator-app. – *Sådan gør du:* Klik på **Opsæt 2FA**, scan QR-koden med appen, og indtast koden.
5. **Gem backupkoderne** – Når 2FA er slået til, vises der backupkoder. Gem dem i adgangskodemanageren, eller print dem ud – de hjælper, hvis du mister telefonen.
6. **Enheder, der er logget ind** – Ved en overdragelse: Log ud på alle andre enheder. Derefter er kun du logget ind.
7. **Hvem har adgang?** *(Indstillinger → Team)* – Slet tidligere medarbejderes adgange, og tjek, hvem der er **admin**. Alle admins bør have det grønne 2FA-mærke – ellers “Nulstil 2FA” og få dem til at opsætte det igen.
8. **Overdragelsesstatus** *(Akademi)* – Her ser du med et blik, hvem der stadig mangler 2FA, hvad der er sat op, og hvad der mangler. Vi vender tilbage til det til sidst.
9. **Nøgler til Claude & co.** *(Bureau → API & MCP)* – Bureaunøgler giver Claude (MCP) og andre programmer adgang. Slet ukendte eller gamle nøgler; nye vises kun én gang – gem dem straks i adgangskodemanageren.
10. **Underkontoens API-nøgler** *(Indstillinger → API og webhooks)* – Det samme for hver underkonto: Slet det, du ikke kender. “Sidst brugt” viser, hvad der stadig bruges.
11. **Konti uden for HyperLevel** – Lav en liste over alle konti, der hører til virksomheden: domæneudbyder, server (f.eks. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-mailpostkasse. For hver gælder: loginoplysninger i adgangskodemanageren, 2FA slået til, faktura- og kontakt-e-mail opdateret.

**Det har du lært:**

- Hvor loginoplysninger hører hjemme: i adgangskodemanageren, aldrig i noter eller mails
- Sikre din egen adgang med 2FA og backupkoder
- Logge ukendte enheder ud
- Tjekke adgange, admins og nøgler

Læs mere: [Funktioner: sikkerhed](../README.md#features)

---

## Kapitel 2: Bureauoverblik

Projekter og kunder, projektskifteren, Ctrl+K og hvert projekts Claude-sessioner. *(ca. 15 minutter)*

1. **Alle projekter** *(Bureau → Projekter)* – Hvert kort er et projekt eller en kunde (underkonto) – med status, hjemmesidens tilgængelighed, åbne deals, opgaver og beskeder. Et klik fører dig ind.
2. **Dit projekt** *(Projekt)* – Hvert projekt har en profil: hvad det er, hvordan det går, og hvor alting ligger.
3. **Projektskifter** – Øverst til venstre skifter du mellem projekterne – med søgning. De senest brugte står øverst.
4. **Ctrl+K** – Kommandolinjen finder projekter, sider, dokumenter og Claude-sessioner. – *Sådan gør du:* Klik på **Spring til**, eller tryk på Ctrl+K.
5. **Prøv det** – Skriv navnet på et projekt, og tryk på Enter. Esc lukker linjen.
6. **Claude-sessioner** – Mange projekter har en Claude-session (claude.ai/code), hvor der arbejdes på projektet. Linket står her og i Claude-knappen – på den måde overtager du også den igangværende udvikling.
7. **Dokumenter og artefakter** – Rapporter, koncepter og Claude-artefakter til projektet. Læs dem igennem én gang, når du overtager.
8. **Kunder** *(Bureau → Kunder)* – Alle kunder med kontakter, hjemmesider og logins. Her opretter du også nye kunder.
9. **På tværs af alle projekter** *(Bureau → Projekter)* – Kontakter, deals, opgaver og dokumenter findes også på tværs af projekter – praktisk til morgenoverblikket.
10. **Hjælpen er altid her** – Er du i tvivl på en side, så klik på **?** øverst til højre – dér starter den passende rundvisning.

**Det har du lært:**

- Finde alle projekter og kunder
- Springe hurtigt med projektskifteren og Ctrl+K
- Hvor et projekts Claude-sessioner og dokumenter ligger
- Bruge lister på tværs af projekter

Læs mere: [Som bureau](../README.md#features)

---

## Kapitel 3: Daglig rutine

Den daglige 15-minutters runde hver morgen: indbakke (inkl. WhatsApp og opkald), opgaver, aftaler, pipeline, sager – og dit eget dashboard. *(ca. 20 minutter)*

1. **Morgenrunden** – Hver morgen den samme runde, ca. 15 minutter: 1. Dashboard, 2. Indbakke, 3. ubesvarede opkald, 4. Opgaver, 5. Aftaler, 6. Pipeline – og hvis I har kundeservice: 7. Sager. Ved flere projekter: først bureauoverblikket.
2. **1. Dashboard** *(Dashboard)* – Et blik er nok: nye kontakter, beskeder, aftaler, omsætning. Usædvanlige tal? Undersøg dem.
3. **2. Indbakke: kun nyt** *(Samtaler)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat og opkald lander alle her. – *Sådan gør du:* Klik på **Ny**.
4. **Arbejd dem igennem** – Oppefra og ned: åbn, svar, eller gem som opgave. Under “Kladder” venter svar fra AI-assistenten og importerede mailkladder på din godkendelse.
5. **Svar** – Vælg kanalen nederst i tråden, og skriv. WhatsApp har et 24-timers vindue – derefter kun med en skabelon.
6. **3. Ubesvarede opkald** *(Opkald)* – Hvem der har ringet uden at få fat i nogen – med talebesked, du kan aflytte. – *Sådan gør du:* Klik på **Ubesvaret**.
7. **Ring tilbage** – “Ring tilbage” ringer først til dig (telefon eller browser) og forbinder derefter.
8. **4. Opgaver** *(Opgaver)* – Hvad forfalder i dag, hvad er forfaldent (rødt)? Sæt flueben ved det fuldførte, og opret nyt med dato.
9. **5. Aftaler** *(Kalender)* – De kommende aftaler. Angiv status efter en aftale (mødt / udeblevet) – det tæller med i dashboardet og kan starte workflows.
10. **6. Pipeline** *(Deals)* – Flyt deals videre, Opdatér værdier, og markér vundne og tabte. En velholdt pipeline er din omsætningsprognose.
11. **7. Sager** *(Sager)* – Yder I support: Sortér efter “SLA først”, og filtrér på “Ikke tildelt” – det, der er i fare, kommer først. Mere i kapitlet “Service og support”.
12. **Dit morgendashboard** *(Rapporter)* – Under **Rapporter** opretter du med et klik et dashboard ud fra en skabelon (f.eks. “Salg” eller “Aktivitet”) – og får det sendt hver morgen med “Via e-mail”.
13. **Alle projekter på én gang** *(Bureau → Opgaver)* – Med flere projekter: Bureau → Opgaver viser alle åbne opgaver i alle projekter, forfaldne først.
14. **Tip: push til telefonen** *(Indstillinger → Min konto)* – Slå pushnotifikationer til, så du ikke hele tiden skal tjekke: nye beskeder, forfaldne opgaver, betalinger.

**Det har du lært:**

- Morgenrundens faste rækkefølge
- Arbejde ulæste beskeder og ubesvarede opkald igennem
- Holde øje med opgaver og aftaler
- Holde pipelinen ajour
- Bruge dit eget dashboard under Rapporter

Læs mere: [Funktioner i overblik](../README.md#features)

---

## Kapitel 4: Kunder og projekter

Kontakt- og virksomhedsprofiler, egne objekter og egenskaber, projektprofil, hjemmesideovervågning, dokumenter og Claude-artefakter. *(ca. 25 minutter)*

1. **Find en kunde** *(Kontakter)* – Navn, e-mail, telefon eller virksomhed – søgningen finder det hele. – *Sådan gør du:* Søg efter en kunde, f.eks. “Anna”.
2. **Åbn** – Et klik på rækken åbner kontaktprofilen med alle oplysninger og historikken. – *Sådan gør du:* Klik på en kontakt.
3. **Profilen** – Alle oplysninger, egne felter, tags, “Forstyr ikke” og handlinger: ring, bed om en anmeldelse, skriv en faktura.
4. **Historikken** – Alt, der er sket med kunden: beskeder, aftaler, formularer, køb, noter, opgaver. Læs det hele igennem én gang for vigtige kunder.
5. **Tags** – Tags styrer nyhedsbreve, workflows og kursusadgange. Ændr dem bevidst – fjerner du et tag, kan det f.eks. fratage adgangen til et kursus.
6. **Virksomheder** *(Virksomheder)* – Kontakter hører til virksomheder – automatisk via feltet “Virksomhed” eller e-maildomænet. Virksomhedssiden viser alle en virksomheds kontakter, deals, sager og opgaver.
7. **Dobbelte virksomheder** – Efter en overtagelse findes virksomheder ofte dobbelt (“Muster GmbH” og “Muster”). Søg på navnet, og flet dem på virksomhedssiden med “Flet”.
8. **Egne objekter** *(Objekter)* – Findes der egne objekter som projekter, kontrakter eller køretøjer? De står her og i sidepanelet – med poster og sammenkædninger til kontakter og virksomheder.
9. **Projektprofilen** *(Projekt)* – Hvad er projektet, hvilke mål, hvilke links, hvilke servere? Hold den opdateret – den er virksomhedens hukommelse.
10. **Hjemmesideovervågning** – Grøn = hjemmesiden svarer. Der tjekkes hvert 10. minut; ved nedbrud får du besked.
11. **Tilføj hjemmesiden** – Mangler adressen, er overvågningen også slået fra.
12. **Dokumenter og artefakter** – Koncepter, rapporter og Claude-artefakter. Claude lægger rapporter direkte her via MCP-værktøjerne.
13. **Alle dokumenter** *(Bureau → Dokumenter)* – Alle dokumenter fra alle projekter samlet ét sted – kan også findes med Ctrl+K.
14. **Egenskaber** *(Egenskaber)* – Mangler du en oplysning (f.eks. “Kontraktudløb”)? Under Egenskaber opretter du egne felter til kontakter, virksomheder, deals og egne objekter – i grupper og med hjælpetekst.

**Det har du lært:**

- Finde en kunde og se alt om vedkommende
- Bruge tags og noter fornuftigt
- Virksomheder, egne objekter og egenskaber
- Holde projektprofilen opdateret
- Hjemmesideovervågning, dokumenter og Claude-artefakter

Læs mere: [Funktioner: kontakter og projekter](../README.md#features)

---

## Kapitel 5: Marketing

Kampagner med e-maildesigneren, Social planner, workflows, attribution, affiliates, annoncering, leadscoring og marketingrapporter. *(ca. 30 minutter)*

1. **Hvad kører lige nu?** – Ved en overtagelse skal du først se, hvad der sker automatisk: aktive workflows, planlagte kampagner, planlagte opslag på sociale medier. Forstå først, ændr derefter.
2. **Kampagner** *(Kampagner)* – Nyhedsbreve via e-mail eller SMS. Planlagte kampagner sendes af sig selv – tjek, at de stadig passer.
3. **Skabeloner og designer** – Indbakken og alle workflows bruger skabeloner. De designes med e-maildesigneren (egen rundvisning).
4. **Automatiseringer** *(Automatiseringer)* – Workflows kører i baggrunden – f.eks. velkomstmails, påmindelser, “Ubesvaret opkald → SMS”. Status “aktiv” betyder: den kører virkelig.
5. **Tjek listen** – Åbn hver aktiv workflow én gang: trigger, trin, historik. Sæt det, ingen længere har brug for, på pause i stedet for at slette det.
6. **Social planner** *(Social planner)* – Planlagte opslag til Instagram, Facebook, LinkedIn & co. i en månedskalender.
7. **Hvor kommer kunderne fra?** *(Attribution → Rapport)* – Attribution viser leads, deals og omsætning pr. kilde, kampagne eller funnel – helt uden tredjepartssporing.
8. **Markedsføring** – Er Meta- eller Google-annoncer forbundet: omkostning pr. lead og omsætning pr. annonceeuro for hver kampagne. Så ser du, hvilken annonce der betaler sig.
9. **Affiliates** *(Affiliates)* – Partnere, der anbefaler dig, får provision. En gang om måneden: Godkend og udbetal provisioner.
10. **Leadscoring** *(Leadscoring)* – Point for passende egenskaber og aktivitet viser, hvem der er klar til at købe. Fra en tærskel som MQL eller SQL kan en workflow give salg besked – tjek, at reglerne og tærsklerne stadig passer.
11. **Marketingdashboard** *(Rapporter → Skabeloner)* – Skabelonen “Marketing” viser nye leads, lead → deal, leads pr. kilde og kampagneresultater – som dit eget dashboard med et klik.
12. **Gå i dybden** – Hvert område har en modulrundvisning med øvelser: Kampagner, E-maildesigner, Workflows, “Modtag webhook”, Social planner, Attribution, Affiliates, Leadscoring og Rapporter.

**Det har du lært:**

- Hvad der lige nu kører af kampagner og workflows
- Hvor nyhedsbreve og skabeloner designes
- Planlægge opslag på sociale medier
- Hvor kunderne kommer fra, og hvad annoncering koster
- Hvilke leads der er klar til at købe (leadscoring)

Læs mere: [Attribution, affiliates og annoncering](growth.md)

---

## Kapitel 6: Websites og funnels

Sidebygger, blog, A/B-tests, formularer, kalenderbooking og egne domæner. *(ca. 30 minutter)*

1. **Alle sider** *(Funnels og websites)* – Funnels (forløb som tilmelding → tak) og hele hjemmesider. Hvert kort viser visninger og domæne.
2. **Listen** – Åbn hver hjemmeside én gang, og klik på “Live ↗”: Ser alt rigtigt ud, og er virksomhedsoplysningerne og privatlivspolitikken korrekte?
3. **Redigering** – Sider består af blokke (hero, tekst, billede, formular, kalender, FAQ, priser …) med live forhåndsvisning. Rundvisningen “Funnels og websites” viser det trin for trin.
4. **Blog** – Hver hjemmeside har en blog (fanen “Blog” i editoren). Indlæg kan planlægges; Claude kan skrive kladder.
5. **A/B-tests** – For hver side kan du teste to versioner mod hinanden (fanen “A/B-test”) og sætte vinderen live med et klik.
6. **Formularer** *(Formularer og spørgeskemaer)* – Formularer og spørgeskemaer opretter kontakter og starter workflows. Under “Indsendelser” ser du alt, der er kommet ind.
7. **Formularliste** – Hold øje med indsendelserne: Kommer der ikke længere noget ind, er en formular måske i stykker eller forsvundet fra hjemmesiden.
8. **Onlinebooking** *(Kalender)* – Kalendere har en offentlig bookingside. – *Sådan gør du:* Klik på **Kalender**.
9. **Bookinglink** – Dette link finder du på hjemmesider, i e-mails og hos AI-telefonagenten. Skift det ikke uden videre.
10. **Domæner** *(Bureau → Domæner)* – Egne domæner: en A-record hos domæneudbyderen, der peger på serveren, HTTPS kommer af sig selv. Vigtigt: Forny domæner i god tid!

**Det har du lært:**

- Hvilke hjemmesider og funnels der findes, og hvordan man redigerer dem
- Hvor blog og A/B-tests ligger
- Formularer og bookingsider
- Hvordan domæner fungerer

Læs mere: [Blog og kurser](courses.md)

---

## Kapitel 7: Kurser og community

Onlinekurser, medlemsområde og communitygrupper – adgang, moderering, medlemmer. *(ca. 15 minutter)*

1. **Kurser** *(Kurser)* – Kurser med moduler og lektioner. Medlemmer lærer i medlemsområdet uden adgangskode – de får et loginlink via e-mail.
2. **Kursusliste** – Status, lektioner, deltagere. Åbn et kursus for at se indhold, deltagere og adgang.
3. **Medlemsområde** – Medlemsområdets adresse og udseende. Uden fungerende e-mailafsendelse kommer der ingen loginlinks frem!
4. **Sådan får man adgang** – Via tag (f.eks. kauf:kurs), ved køb af et produkt, via workflow eller manuelt. Fjernes tagget, er adgangen væk.
5. **Community** *(Community)* – Grupper med kanaler, opslag, aftaler og rangliste i medlemsområdet.
6. **Moderering** – Tjek jævnligt for anmeldte indlæg: Skjul eller slet opslag, eller Blokér medlemmer. Opslag som team skriver du i gruppen.

**Det har du lært:**

- Hvordan kurser er bygget op, og hvordan medlemmer får adgang
- Medlemsområdet (login via e-maillink)
- Communitygrupper og moderering

Læs mere: [Community](community.md)

---

## Kapitel 8: Omsætning

Fakturaer og tilbud, Stripe, produkter og købslinks, bogføring med Norman, kontrakter. *(ca. 30 minutter)*

1. **Fakturaer** *(Fakturaer og tilbud)* – Øverst: hvor meget der mangler at blive betalt, og hvor meget der er betalt. En gang om ugen: Følg op på det forfaldne.
2. **Listen** – Status for hver faktura. Et blåt **Norman**-mærke betyder, at fakturaen allerede er i bogføringen.
3. **Tilbud og abonnementer** – Kunden kan acceptere tilbud online. Abonnementer er fakturaer, der gentages automatisk – tjek, om de alle stadig skal køre.
4. **Fakturaoplysninger** *(Indstillinger → Fakturaer)* – Nummerserie, moms, betalingsfrist – og meget vigtigt: bankoplysninger og skattenummer. Skifter kontoen, så ret det her.
5. **Stripe** *(Indstillinger → Stripe)* – Med Stripe betaler kunder med kort, SEPA eller Apple/Google Pay. “Live” betyder rigtige penge, “Testtilstand” gør ikke.
6. **Tjek webhooken** – Står der “mangler” her, bogføres betalinger ikke automatisk. Vejledningen står lige nedenunder.
7. **Produkter og købslinks** *(Produkter)* – Ydelser med priser. Med Stripe har hvert produkt et købslink (/buy/…), eventuelt med order bump, upsell og rabatkoder.
8. **Bogføring med Norman** – Claude overfører betalte fakturaer til Norman (bogføring) via MCP-værktøjerne – inklusive bilag. Det håndteres af Claude-sessionen eller din revisor; tjek hver måned, at alle fakturaer har Norman-mærket.
9. **Kontrakter** *(Kontrakter)* – Kontrakter fra skabeloner, underskrevet online, med kontrolsum og log. Underskrevne kontrakter kan du altid printe som PDF.

**Det har du lært:**

- Holde øje med ubetalte og betalte fakturaer
- Tjekke fakturaoplysninger og Stripe
- Produkter, købslinks og abonnementer
- Hvordan fakturaer kommer ind i bogføringen (Norman)
- Få kontrakter underskrevet online

Læs mere: [Stripe og betalinger](stripe.md)

---

## Kapitel 9: Omdømme

Indsaml anmeldelser, forbind Google-profilen, svar på anmeldelser. *(ca. 10 minutter)*

1. **Anmeldelser** *(Anmeldelser)* – Gennemsnit og fordeling. Målet: jævnligt nye anmeldelser – de er det stærkeste salgsargument.
2. **Forespørgsler** – Send en forespørgsel efter hver afsluttet opgave – helst automatisk via workflow efter aftalen.
3. **Google** – Nye Google-anmeldelser vises her. Svar på dem alle – også de dårlige, venligt og sagligt.
4. **Widget** – Anmeldelseswidgetten viser gode anmeldelser på hjemmesiden. Er den indbygget? Ellers kopiér koden, og indsæt den på hjemmesiden.
5. **Forbind Google-profilen** *(Indstillinger → Anmeldelser)* – Med en forbundet virksomhedsprofil svarer du direkte fra HyperLevel og udgiver Google-opslag.

**Det har du lært:**

- Sende anmeldelsesforespørgsler
- Læse og besvare Google-anmeldelser
- Anmeldelseswidgetten

Læs mere: [Google-anmeldelser](self-hosting.md#google-reviews)

---

## Kapitel 10: Service og support

Sager og SLA'er, tildeling, supportpostkasse, vidensbase, tilfredshed (CSAT/NPS) og truede kunder i health scoren. *(ca. 20 minutter)*

1. **Service i overblik** – Har virksomheden kundeservice, kører den via sager: hver henvendelse med nummer, ansvarlig og frist. Ved en overtagelse skal du først afklare: Hvem behandler sagerne – og hvilke frister er kunderne blevet lovet?
2. **Åbne sager** *(Sager)* – Filtrér på “Ikke tildelt” og “SLA: Overskredet”. Det, der står dér, er det mest presserende – fordel det først.
3. **Listen** – Et klik åbner sagen med historik, svar, interne noter, SLA og tilfredshed. Rundvisningen “Sager” viser det hele trin for trin.
4. **Oversigt** *(Sager → Oversigt)* – SLA-andele, svar- og løsningstider, CSAT og NPS for de seneste uger – så du ser, hvor godt servicen kører lige nu.
5. **Belastning** *(Sager → Belastning)* – Hvem har hvor mange åbne, hastende og forfaldne sager? Er nogen overbelastet eller på vej væk, omfordeler du her.
6. **SLA'er og tildeling** *(Indstillinger → Service)* – Hvilke frister gælder for hver prioritet, og tæller kun åbningstiden? Under “Teams og tildeling” står der, hvem der får nye sager – tjek, om tidligere medarbejdere stadig er i teams.
7. **Supportpostkasse** – Under “E-mail → sag” står der, hvilke mails der bliver til sager. Videresendelsen hos mailudbyderen (f.eks. support@…) hører også med på listen over konti.
8. **Vidensbase** *(Vidensbase)* – Hjælpeartikler til det offentlige hjælpecenter – de hjælper også, når du svarer, og AI-assistenten. Revider forældede artikler (priser, procedurer) først.
9. **Tilfredshed** *(Spørgeskemaer → Tilfredshed (CSAT))* – Efter hver løst sag bedømmer kunden med 1–5 smileys. Læs de dårlige bedømmelser fra de seneste uger – og ring tilbage ved behov.
10. **Truede kunder** *(Kontakter)* – Health scoren samler sager, anmeldelser, aktivitet, ubetalte fakturaer og deals i et trafiklys. Filtrér på “kritisk” – de kunder ringer du først til efter overtagelsen.

**Det har du lært:**

- Hvor kundehenvendelser lander, og hvem der behandler dem
- Tjekke SLA-frister, teams og tildeling
- Holde vidensbasen og hjælpecenteret opdateret
- Måle tilfredshed og opdage truede kunder

Læs mere: [Service: sager, SLA'er og mere](helpdesk.md)

---

## Kapitel 11: AI

AI-assistent i indbakke og chat, AI-telefonagent og Claude-værktøjerne (MCP). *(ca. 20 minutter)*

1. **AI-assistent** *(Indstillinger → AI-assistent)* – Claude foreslår svar i indbakken, opsummerer og kan svare i hjemmesidechatten. Øverst: til/fra, model, forbrug.
2. **Nøgle og omkostninger** – Anthropic-nøglen kører via virksomhedens Anthropic-konto – tjek, hvem der ejer den, og hvor regningen sendes hen.
3. **Hold viden ajour** – Ændres priser, ydelser eller åbningstider, så opdatér dem her – ellers fortæller assistenten forældede ting.
4. **I indbakken** *(Samtaler)* – Forslag vises ved siden af tråden. Intet sendes nogensinde automatisk.
5. **AI-telefonagent** *(Indstillinger → Telefoni)* – Tager imod opkald, booker aftaler og tager imod beskeder. Efter hvert opkald ligger der et resumé på kontakten.
6. **Claude-værktøjer (MCP)** *(Bureau → API & MCP)* – Via MCP arbejder Claude direkte med HyperLevel: kontakter, deals, indbakke, blogkladder, rapporter, bogføring. Hver ændring står i loggen.
7. **Claude-sessioner** – Udvikling og større opgaver kører i Claude-sessioner for hvert projekt (Projekt → Claude-sessioner). Dér står også, hvad der senest er arbejdet på.

**Det har du lært:**

- Hvad AI-assistenten må og ikke må
- Holde viden og grænsen ajour
- Hvordan AI-telefonagenten arbejder
- Hvordan Claude arbejder med virksomheden via MCP

Læs mere: [AI-assistent](ai-assistant.md)

---

## Kapitel 12: Indstillinger og integrationer

Kanaler, telefoni, Stripe, integrationskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domæner, snapshots. *(ca. 45 minutter, kun for bureauet)*

1. **Et ord om hemmeligheder** – For alle indstillinger gælder: Gemte adgangskoder, tokens og nøgler vises aldrig igen. Skal du ændre en, indtaster du bare den nye – du behøver ikke den gamle.
2. **Virksomhedsoplysninger** *(Indstillinger → Virksomhed)* – Navn, adresse, telefon, e-mail til teamnotifikationer – ved en overtagelse som regel det første, der ændrer sig.
3. **E-mailafsendelse** *(Indstillinger → E-mail og SMS)* – “Kun gem” betyder: Der sendes ingen e-mail. Tjek, at SMTP er sat op, og send dig selv en testbesked.
4. **Kanaler** *(Indstillinger → Kanaler)* – WhatsApp, Messenger og Instagram via Meta-appen. Tokens hører til en systembruger i virksomhedens Meta Business Manager.
5. **Telefoni** *(Indstillinger → Telefoni)* – Twilio-adgang og -nummer, viderestilling, telefonsvarer, browsertelefon og AI-telefonagent.
6. **Stripe** *(Indstillinger → Stripe)* – Underkontoens Stripe-konto. Adgangen til Stripe-dashboardet hører hjemme i adgangskodemanageren.
7. **Integrationskatalog** *(Apps)* – Kataloget viser for hver underkonto, hvilke integrationer der er sat op, ufuldstændige eller mangler – med direkte vej til indstillingen. Ideelt som tjekliste ved en overtagelse.
8. **Zapier, Make & n8n** *(Indstillinger → API og webhooks)* – Hvilke automatiseringsværktøjer er koblet på systemet? Hvert abonnement viser kilde og seneste svar. Sæt ukendte på pause – og afklar, hvem der ejer Zapier-, Make- eller n8n-kontoen.
9. **Flytning fra HubSpot** *(Indstillinger → Import)* – Kommer virksomheden fra HubSpot (eller GoHighLevel)? Her henter du dataene over – med prøvekørsel, og det kan køres flere gange. Afbryd derefter HubSpot-tokenet igen.
10. **Google & Microsoft** *(Bureau → Integrationer)* – Bureauets OAuth-apps til kalendersynkronisering og Google-profil. De hører til virksomhedens Google Cloud- eller Microsoft-konto.
11. **Postkasser** – IMAP-synkronisering af postkasserne med regler for, hvilken mail der kommer i hvilket projekt.
12. **Todoist** – Synkronisering af opgaver med Todoist – kører med den Todoist-konto, hvis token er gemt her. Ved skift: Indtast det nye token.
13. **Supabase-spejl** – Spejler data til en Supabase-database til andre projekter. Bruges den ikke? Så lad den bare være slået fra.
14. **App til mobilen** *(Indstillinger → Min konto)* – Android-appen bringer indbakke, opgaver, tal og widgets til telefonen (QR-kode under “Til appen”, parrede telefoner under “Enheder (app)” – log ukendte ud). På iPhone og iPad kører HyperLevel som webapp fra hjemmeskærmen, med notifikationer og tal på ikonet.
15. **SaaS-tilstand** *(Bureau → SaaS)* – Sælger HyperLevel som abonnement til kunder – med bureauets egen Stripe. Tjek de løbende kundeabonnementer.
16. **White label** *(Bureau → White label)* – Navn, logo, farve, logintekster og **Support-e-mail** – dem bør du ændre til dine egne ved overtagelsen.
17. **Domæner** *(Bureau → Domæner)* – Alle domæner med status. Selve domænerne ligger hos domæneudbyderen – skriv udløbsdatoerne i kalenderen!
18. **Snapshots** *(Bureau → Snapshots)* – Startpakker til nye kunder. Eksportér dine vigtigste snapshots som fil én gang – det er samtidig en sikkerhedskopi af dine skabeloner.

**Det har du lært:**

- Hvilke integrationer der findes, og hvor de sættes op
- At hemmeligheder aldrig vises igen – kun kan erstattes
- Tjekke automatiseringsværktøjer, importer og parrede telefoner
- Indstillinger for hele bureauet: white label, domæner, SaaS, snapshots

Læs mere: [Drift og integrationer](self-hosting.md)

---

## Kapitel 13: Drift

Backups, log, den ugentlige rutine for serverressourcer, og hvad du gør, når en hjemmeside er nede. *(ca. 20 minutter, kun for bureauet)*

1. **Backups** *(Indstillinger → Underkonti)* – Automatisk hver dag; de seneste 14 bliver på serveren. Download en nu, og opbevar den et andet sted – gentag hver måned. – *Sådan gør du:* Klik på **Download nu**.
2. **Hvad der er i backuppen** – Hele databasen (alle underkonti, kontakter, fakturaer …). Billeder og uploads ligger desuden i serverens datamappe – dem tager serverudbyderen også backup af.
3. **Loggen** *(Bureau → Log)* – Hver ændring med tidspunkt, person og vej (brugerflade, API, MCP). Er noget ændret “af sig selv”, finder du årsagen her.
4. **Ugentlig serverrutine** – En gang om ugen (10 minutter): 1) Er den seneste backup fra i dag? 2) Er alle hjemmesider grønne? 3) Se CPU, hukommelse og diskplads i serverpanelet (f.eks. Hostinger → VPS) – over 80 % disk betyder: Ryd gamle backups/logs op, eller opgrader pakken. 4) Er der advarsler fra domæne- eller serverudbyderen?
5. **Hjemmeside nede – trin 1** *(Bureau → Projekter)* – En rød prik betyder: Hjemmesiden svarer ikke. Åbn den selv i browseren (også på telefonen uden wi-fi) – måske var det kun kortvarigt.
6. **Hjemmeside nede – trin 2** – Fortsætter det: Tjek hos domæneudbyderen, at domænet er betalt, og at A-recorden peger på serveren. Tjek derefter i serverpanelet, at serveren kører – genstart den om nødvendigt.
7. **Hjemmeside nede – trin 3** – Hjælper det ikke: Åbn projektets Claude-session (Ctrl+K → “Claude: …”), og beskriv, hvad du ser. Giv kunderne kort besked – ærligt og med et tidsestimat.
8. **Beskeder på telefonen** *(Indstillinger → Min konto)* – Med push får du straks besked, når en hjemmeside går ned – og når den kører igen.
9. **Opdateringer** – Nye versioner af HyperLevel lægges ind af en udvikler eller af Claude (se Claude-sessionen). Tag altid en backup først; databaseændringer kører automatisk ved opstart.

**Det har du lært:**

- Downloade backups og opbevare dem sikkert
- Se i loggen, hvem der har ændret hvad
- Den ugentlige serverrutine
- Nødplanen, når en hjemmeside er nede

Læs mere: [Backup](backups.md)

---

## Kapitel 14: Afsluttende tjekliste

Sæt flueben ved alt: adgange, afsendelse, betalinger, backups, hjemmesider, automatiseringer – så er virksomheden overtaget. *(ca. 15 minutter, kun for bureauet)*

1. **Status for overdragelsen** *(Akademi)* – Gå de åbne punkter igennem oppefra og ned. Hvert punkt har et link derhen, hvor det løses.
2. **☐ Adgange** – Alle adgangskoder i adgangskodemanageren, 2FA hos alle admins, gamle adgange, nøgler og ukendte telefoner (appens enheder) fjernet, konti hos domæne-, server-, betalings- og AI-udbydere flyttet over til dig.
3. **☐ Afsendelse** – E-mailafsendelse sat op og tjekket med en testbesked; SMS/WhatsApp også, hvis de bruges.
4. **☐ Penge** – Bankoplysninger og skattenummer på fakturaer er korrekte, Stripe-webhook sat op, abonnementer tjekket, bogføringen (Norman) ajour.
5. **☐ Driftssikkerhed** – En backup ligger et andet sted, alle hjemmesider er grønne, domæner er fornyet, den ugentlige serverrutine står i kalenderen.
6. **☐ Automatik** – Du kender alle aktive workflows, planlagte kampagner/opslag, rapporter via e-mail og abonnementerne hos Zapier, Make eller n8n. Det, der ikke længere skal gælde, er sat på pause.
7. **☐ Service** – Åbne sager er fordelt, SLA-mål og teams passer, supportpostkassen videresender til HyperLevel, og hjælpeartiklerne er opdaterede.
8. **☐ Kunder og team** – Support-e-mail og afsender ændret til dig, teamet informeret, de vigtigste kunder kontaktet personligt.
9. **Håndbogen** *(Akademi → Håndbog)* – Print håndbogen, eller gem den som PDF – til mappen på kontoret.
10. **Klaret!** *(Akademi)* – Du har overtaget virksomheden. 🎉 Modulrundvisningerne er der stadig til opslag – og **?** øverst til højre hjælper på alle sider.

**Det har du lært:**

- Alle adgange tilhører dig og er sikret
- Afsendelse, betalinger og backups virker
- Du ved, hvad der sker automatisk, og hvor du skal kigge
- Håndbogen ligger printet klar

Læs mere: [Håndbog](handbook.md)

---

## Bilag: Alle modulrundvisninger

Ud over den samlede guide har hvert område en kort rundvisning (5–15 trin). Du finder dem i Akademiet eller via **?** øverst til højre på hver side.

### Kom godt i gang

- **Sådan finder du rundt** (10 trin, ca. 5 min.) – Menu, projektskifter, søgning, Ctrl+K og “?” – brugerfladen på fem minutter.
- **Akademi og øvevirksomheden** (7 trin, ca. 4 min.) – Samlet guide, modulrundvisninger, mærker, overdragelsesstatus og håndbogen.
- **Fortryd, historik og papirkurv** (8 trin, ca. 3 min.) – Hver ændring kan fortrydes: beskeden efter ændringen, Ctrl+Z, historik og papirkurv.
- **Fejlmeldinger og ønskeliste** (15 trin, ca. 4 min.) – Meld en fejl med screenshot, læs svar under “Mine meldinger”, og stem på nye funktioner.

### Kursus: Driv din virksomhed

- **Virksomhedsopsætning: branding, team, tilladelser, skatteoplysninger** (6 trin, ca. 15 min.) – Virksomhedsoplysninger, logo og farver, skatte- og fakturaoplysninger, teamet med de rigtige tilladelser – fundamentet for alt det andet.
- **Salg: pipeline, leadscoring, sekvenser, tilbud** (6 trin, ca. 15 min.) – Fra interesseret til kunde: en pipeline, der passer til din salgsproces, leadscoring, personlige sekvenser og tilbud med underskrift.
- **Marketing: funnels, formularer, e-mail, social, attribution** (6 trin, ca. 15 min.) – Landingpage og venteliste, formularer med double opt-in, nyhedsbrev, Social planner og spørgsmålet om, hvilken kanal der virkelig giver kunder.
- **Kundeservice: indbakke, helpdesk, SLA'er, vidensbase** (6 trin, ca. 15 min.) – Alle kanaler i én indbakke, sager med SLA, en vidensbase, der svarer på spørgsmål, før de bliver stillet.
- **Økonomi: fakturaer, SEPA, rykkerprocedure, DATEV, avanceberegner** (6 trin, ca. 20 min.) – Fakturaer med XRechnung/ZUGFeRD, direkte debitering via SEPA, automatisk rykkerprocedure, DATEV-eksport, let bogføring og avanceberegneren til dine priser.
- **Projekter og tid** (6 trin, ca. 10 min.) – Opgaver, projekter, tilbagevendende rutiner og tidsregistrering – så roadmappet og din uge ikke kun lever i hovedet.
- **AI-medarbejdere og automatisering** (6 trin, ca. 15 min.) – Workflows, der tager rutinen fra dig, og AI-agenter med klare grænser: kladder, godkendelser, log – intet går ukontrolleret til kunder.
- **Nøgletal og ugerutine** (6 trin, ca. 15 min.) – CEO-cockpittet med MRR, ARR, prøveperioder, konvertering, opsigelser, kilder og SLA – og en ugegennemgang på 30 minutter.
- **Databeskyttelse og compliance: GDPR, databehandleraftale, opbevaring, GoBD** (6 trin, ca. 15 min.) – Samtykker med dokumentation, databehandling, slettefrister og uforanderlige bilag – hvad appen klarer, og hvad du selv skal sørge for.
- **Skalering: team, roller, snapshots, bureautilstand** (6 trin, ca. 15 min., bureau) – Når det vokser: roller i stedet for enkelttilladelser, skabeloner i stedet for håndarbejde, bureautilstand til partnere – og hvornår du skal ansætte frem for at automatisere.

### Kunder og daglig drift

- **Læs dashboardet** (7 trin, ca. 3 min.) – Nøgletal, nye kontakter, aftaler, pipeline og leadkilder med et blik.
- **Projektprofil og hjemmesideovervågning** (11 trin, ca. 5 min.) – Status, hjemmesidetjek hvert 10. minut, mål, dokumenter, Claude-sessioner og servernoter for hvert projekt.
- **Indbakke: alle beskeder ét sted** (7 trin, ca. 5 min.) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram og opkald – læs, filtrér, svar.
- **Opkald og browsertelefon** (7 trin, ca. 4 min.) – Opkaldsliste, ubesvarede opkald, talebeskeder, ring tilbage og telefonér direkte i browseren.
- **Kalendere og onlinebooking** (9 trin, ca. 6 min.) – Se aftaler, opret kalendere med bookingside, og indstil ledige tider og påmindelser.
- **Kalendersynkronisering med Google og Outlook** (7 trin, ca. 4 min.) – Forbind din egen Google- eller Outlook-kalender, så intet bliver dobbeltbooket.
- **Administrér kontakter** (13 trin, ca. 7 min.) – Søg, filtrér, opret, tildel tags, læs historikken, importér og eksportér.
- **Pipeline og deals** (10 trin, ca. 5 min.) – Træk deals som kort gennem faserne, hold værdier ajour, markér vundet/tabt.
- **Opgaver** (7 trin, ca. 3 min.) – Opret to-do'er, giv dem en forfaldsdato, sæt flueben – også på kontakten.
- **Power-dialer: Arbejd opkaldslister igennem** (7 trin, ca. 6 min.) – Lav en opkaldsliste ud fra smartlister eller tags, ring til kontakt efter kontakt, notér resultatet, aftal tilbagekald – mens samtykke, “Forstyr ikke” og opkaldstider automatisk overholdes.
- **Teamindbakke: tildel, udsæt, notér** (13 trin, ca. 7 min.) – Hvem gør hvad: visninger, ansvarlige, status, udsættelse, interne noter, svarfrister og reglerne for nye samtaler.
- **Teamkalendere: round robin, spørgsmål, betaling, video** (13 trin, ca. 8 min.) – Fordel bookinger i teamet, stil spørgsmål, tag betaling ved booking, opret videolinks, og brug routingformularer.
- **Projektplanlægning: projekter, board og Gantt** (15 trin, ca. 8 min.) – Planlæg projekter med opgaver, underopgaver og afhængigheder – som liste, board, kalender eller Gantt-diagram.
- **Tidsregistrering: timer, ugesedler, afregning** (14 trin, ca. 6 min.) – Registrér tid med timer eller bagefter, godkend uger, analysér rapporter, og lav fakturaer ud fra dem.
- **Rapporter og dashboards** (11 trin, ca. 7 min.) – Dashboard fra skabelon, periode og filtre, deling, afsendelse via e-mail – og byg dine egne rapporter.
- **Virksomheder** (12 trin, ca. 6 min.) – Virksomhedsliste med visninger, automatisk tilknytning via e-maildomæne, virksomhedssiden med sammenkædninger – og fletning af dubletter.
- **Egne objekter og sammenkædninger** (14 trin, ca. 7 min.) – Egne posttyper som køretøjer eller kontrakter: objektbygger, poster og sammenkædninger med labels.
- **Egenskaber og grupper** (12 trin, ca. 5 min.) – Egne felter til kontakter, virksomheder, deals og egne objekter – i grupper, med type og hjælpetekst – og labels til sammenkædninger.
- **Wiki: Fasthold viden i teamet** (12 trin, ca. 7 min.) – Sider i områder og niveauer med live-kort fra CRM, tjeklister, kommentarer, historik og delingslink.
- **Teamchat: hurtig afstemning** (9 trin, ca. 6 min.) – Kanaler, direkte beskeder og tråde – med kort fra CRM, kommandoer som /aufgabe og AI-agenten.
- **Living Boards: din arbejdsplads, som du vil have den** (12 trin, ca. 7 min.) – Sammensæt din egen startside af byggeklodser – ved at trække eller ved at fortælle boardet, hvad du vil se – med historik og fortryd.
- **Sekvenser: Kontakt nye kunder i flere trin** (11 trin, ca. 7 min.) – Fra din egen postkasse: e-mails, opgaver og opkald med ventetider – og det stopper, så snart nogen svarer.
- **Salgsmål, dubletter og adgang** (10 trin, ca. 8 min.) – Mål og rangliste til teamet, ren fletning af dobbelte kontakter og fastlæggelse af, hvem der ser hvilke poster.

### Marketing

- **Kampagner og nyhedsbreve** (11 trin, ca. 7 min.) – Nyhedsbreve via e-mail eller SMS til tags eller smartlister – med testafsendelse og planlægning.
- **E-mailmarketing: segmenter, tests og leveringsevne** (13 trin, ca. 8 min.) – Færdige skabeloner, målgrupper efter adfærd, A/B-tests, afsendelse på det bedste tidspunkt og leveringsevne – for flere åbninger og færre i spammappen.
- **E-maildesigner** (10 trin, ca. 6 min.) – Flotte e-mails med drag & drop: sektioner, blokke, forhåndsvisning på telefon, testmail.
- **Automatiseringer (workflows)** (11 trin, ca. 8 min.) – Trigger → handlinger: send e-mails automatisk, sæt tags, opret opgaver, vent, forgren.
- **Social planner** (5 trin, ca. 4 min.) – Planlæg opslag til Instagram, Facebook, LinkedIn & co. – i en månedskalender.
- **Videostudie** (8 trin, ca. 5 min.) – AI-udvalgte shorts med undertekster fra lange videoer – tjek, tilpas, og planlæg dem i Social planner.
- **Attribution og annoncering** (9 trin, ca. 6 min.) – Hvor leads og omsætning kommer fra – UTM, kampagner, funnels – plus omkostning pr. lead og ROAS fra Meta/Google Ads.
- **Affiliates (partnerprogram)** (8 trin, ca. 5 min.) – Partnere anbefaler dig med deres eget link – godkend og udbetal provisioner.
- **Workflows: find og indstil trin** (12 trin, ca. 6 min.) – Over 130 handlinger og over 140 triggere: udvælger med søgning og hjælp, formularer for hvert trin, triggere efter emne og filtre til hver trigger.
- **Workflows: test, versioner og udveksling** (9 trin, ca. 5 min.) – Test med eksempeldata, læs loggen for hvert trin, udgiv kladder, gendan versioner, og udveksl workflows som JSON.
- **Leadscoring: MQL og SQL** (12 trin, ca. 7 min.) – Point for passende egenskaber og aktivitet, tærskler som MQL og SQL, henfald – og scoren på kontakten og i kontaktlisten.
- **Lærred: tegn, planlæg, design** (15 trin, ca. 8 min.) – Uendelige boards med former, pile, noter og designs – med live-kort fra CRM, AI-tegning og fælles arbejde.
- **Annoncer: Meta og Google** (15 trin, ca. 8 min.) – Opret, tjek og styr kampagner på Facebook, Instagram og Google direkte i HyperLevel – alt starter sat på pause, og der bruges først penge efter din bekræftelse.
- **Webinarer: automatisk tilmelding og salg** (15 trin, ca. 8 min.) – Afspil en video på det aftalte tidspunkt, indsaml tilmeldinger, send påmindelser, vis spørgsmål og tilbud – og se, hvem der var med og hvor længe.
- **Kommentar til DM på Instagram og Facebook** (9 trin, ca. 6 min.) – Svar offentligt på et stikord i en kommentar, send linket privat, og opret kontakten.
- **“Modtag webhook” i workflows** (10 trin, ca. 6 min.) – Modtag data fra webshops, Typeform & co. via webhook: hemmelig URL, testdata, felttilknytning og signatur.

### Hjemmesider, kurser og community

- **Byg funnels og websites** (13 trin, ca. 8 min.) – Landingpages og hele hjemmesider af blokke – med live forhåndsvisning, SEO og eget domæne.
- **Hjemmesidebygger: skabeloner, sektioner og design** (9 trin, ca. 9 min.) – Start med en af 23 skabeloner, træk sektioner med kolonner ind, finpuds til telefon og tablet, og fastlæg farver og sidehoved én gang for hele hjemmesiden.
- **Samlinger, omdirigeringer, tilgængelighed og statistik** (9 trin, ca. 8 min.) – Vedligehold team, projekter eller produkter som samling, omdirigér gamle adresser, tjek sidens tilgængelighed, og se for hvert trin, hvor besøgende falder fra.
- **Skriv blog** (6 trin, ca. 5 min.) – Indlæg i Markdown med coverbillede – kladde, planlagt eller udgivet, med RSS og sitemap.
- **A/B-tests** (5 trin, ca. 5 min.) – Test to versioner af en side mod hinanden – med mål, fordeling og vinder med et klik.
- **Formularer og spørgeskemaer** (14 trin, ca. 8 min.) – Byg felter, send leads til CRM, start workflows, indlejr – også spørgsmål for spørgsmål, med point og færdige skabeloner.
- **Kurser og medlemsområde** (14 trin, ca. 9 min.) – Onlinekurser med egen video, moduler og lektioner – adgang via tag, køb, workflow eller manuelt; læringsforløb, hold, diskussion og analyse.
- **Community** (15 trin, ca. 10 min.) – Grupper med kanaler, opslag, aftaler, point og rangliste – med offentlig tilmeldingsside, betalte niveauer, tal, challenges, live-opkald og beskeder.
- **Quiz, opgaver og certifikater** (10 trin, ca. 8 min.) – Test viden, godkend opgaver, og udsted certifikater med PDF og verificeringsside.

### Omsætning

- **Fakturaer og tilbud** (15 trin, ca. 7 min.) – Skriv en faktura, lås den, send den som PDF/XRechnung, registrér betalinger, annuller – i overensstemmelse med GoBD, med tilbud og abonnementer.
- **Produkter og købslinks** (7 trin, ca. 5 min.) – Opret ydelser med priser – og sælg dem med Stripe som købsside /buy/…, inkl. order bump og upsell.
- **Forbind Stripe og order bumps** (5 trin, ca. 5 min.) – Onlinebetaling med kort, SEPA, Apple/Google Pay – nøgler, webhook, testtilstand, order bump og upsell.
- **Underskriv kontrakter online** (5 trin, ca. 4 min.) – Skabeloner med pladsholdere, link til underskrift, kontrolsum og log.
- **Let bogføring: bilag, posteringer, DATEV** (14 trin, ca. 8 min.) – Saml bilag, forbered posteringer, afstem banken, og overdrag alt til revisoren – uden at erstatte certificeret software.
- **Lager og indkøb** (11 trin, ca. 6 min.) – Varer, beholdninger og lagersteder, minimumsbeholdning med advarsel, bestillinger hos leverandøren, lageroptælling og lagerværdiansættelse.
- **Avanceberegner: Hvad bliver der tilbage?** (15 trin, ca. 8 min.) – Indtast priser, antal kunder, omkostninger og skatter, og se straks, hvad der er tilbage efter alt – med tabel, break-even, prognose og scenarier.
- **Ratebetaling: Kunder betaler i rater** (8 trin, ca. 5 min.) – Knyt en rateplan til et produkt, tilbyd den på købssiden, og se, hvor langt hver enkelt har betalt.
- **Rykkerprocedure: mislykkede betalinger og forfaldne fakturaer** (14 trin, ca. 8 min.) – Fang mislykkede abonnementsbetalinger, følg op på forfaldne fakturaer, og lad kunderne selv administrere deres abonnement.
- **SEPA: direkte debitering uden betalingsudbyder** (12 trin, ca. 7 min.) – Indhent fuldmagter, opkræv ubetalte fakturaer via direkte debitering, registrér tilbageførsler, og lav overførselsfiler til leverandører.
- **Tilbud: fra deal til underskrift** (11 trin, ca. 8 min.) – Varelinjer på dealen, et tilbud med valgmuligheder og forudbetaling, onlineunderskrift og faktura.
- **Bogføring: Lexware Office og sevDesk** (6 trin, ca. 4 min.) – Låste fakturaer går af sig selv til Lexware Office eller sevDesk, indbetalinger kommer tilbage – og vundne deals til Google Ads, hvis du ønsker det.

### Omdømme

- **Indsaml anmeldelser** (7 trin, ca. 4 min.) – Send anmeldelsesforespørgsler: 4–5★ går til Google, kritik bliver internt – plus widget til hjemmesiden.
- **Google-virksomhedsprofil** (5 trin, ca. 4 min.) – Forbind profilen: alle anmeldelser, svar direkte, udgiv Google-opslag.

### Service og support

- **Sager: behandl kundehenvendelser** (14 trin, ca. 8 min.) – Filtrér, visninger, opret en sag, svar eller notér, hold øje med SLA – og teamets overblik og belastning.
- **Vidensbase og hjælpecenter** (11 trin, ca. 6 min.) – Skriv hjælpeartikler i kategorier, udgiv dem, og vis dem i det offentlige hjælpecenter – også som forslag, når du svarer.
- **Spørgeskemaer (CSAT og NPS) og health score** (9 trin, ca. 6 min.) – Tilfredshed efter løste sager, anbefaling via NPS-undersøgelse og kundernes trafiklys ud fra alle signaler.
- **Opsæt service: SLA'er, teams og tildeling** (12 trin, ca. 10 min.) – SLA-mål og åbningstider, sagspipelines, teams og tildelingsregler, e-mail → sag, svar, CSAT, portal og health score.

### AI

- **Analysér samtaler: resumé, opgaver, scorecards** (9 trin, ca. 6 min.) – Transskribér og analysér optagede opkald og mødeoptagelser: resumé, opgaver, stemning, taleandel, fyldord – og bedøm dem med scorecards.
- **Opsæt AI-assistenten** (10 trin, ca. 6 min.) – Claude foreslår svar, opsummerer og passer hjemmesidechatten – med egen nøgle og månedsgrænse.
- **AI-telefonagent** (6 trin, ca. 5 min.) – Claude tager imod opkald, booker aftaler, tager imod beskeder og viderestiller.
- **Forbind AI-værktøjer (Codex, ChatGPT, Claude)** (10 trin, ca. 5 min.) – Codex, Claude Code, Cursor, ChatGPT og Claude.ai arbejder direkte med HyperLevel – med egen nøgle eller via login (OAuth).
- **Claude-værktøjer (MCP)** (5 trin, ca. 4 min., bureau) – Claude & co. arbejder direkte med HyperLevel: kontakter, deals, indbakke, blogkladder, rapporter.
- **AI-agenten** (10 trin, ca. 5 min.) – En AI-medarbejder på alle sider: søger, opsummerer, opretter og løser opgaver – med bekræftelse før ændringer.
- **AI-udbydere (BYOK)** (8 trin, ca. 4 min.) – Enhver model med din egen nøgle: OpenAI, Anthropic, Gemini, OpenRouter, Groq, lokale modeller, fal.ai, kie.ai og flere.
- **AI Studio: Byg apps i chatten (beta)** (5 trin, ca. 3 min.) – Byg små apps og hjemmesider i chatten med din egen Claude-, OpenAI- eller OpenRouter-nøgle, tjek dem i forhåndsvisningen, og udgiv dem på deres egen adresse.
- **AI-studie: billeder, videoer og tale** (12 trin, ca. 5 min.) – Generér billeder, videoer, musik og tale med din egen AI-udbyder (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) – med enhver model.
- **Værksted: Få dine ønsker bygget** (15 trin, ca. 6 min.) – Et ønske bliver til en plan og efter din bekræftelse til en opsætning eller et eget plugin – i første omgang kun til dig.
- **Markedsplads: Find og Installér plugins** (8 trin, ca. 4 min.) – Plugins med kategorier, søgning, live forhåndsvisning og bedømmelser – installeres med en klar liste over tilladelser.
- **Stemme og talegenkendelse** (10 trin, ca. 6 min.) – Egen stemme til telefonagent og AI-agent, mikrofonknap, talebesked som tekst – med din udbyder (ElevenLabs, OpenAI, Deepgram, lokalt …).
- **Byg workflows med AI** (8 trin, ca. 5 min.) – Beskriv et forløb i hverdagssprog, tjek forslaget, og gem det som kladde.

### Indstillinger og kanaler

- **Telefonmenu, tidsplaner og køer** (9 trin, ca. 7 min.) – Byd opkaldere velkommen med en besked, fordel dem via tastevalg, tag hensyn til åbningstider og helligdage, lad det ringe i grupper og køer – og test forløbet på forhånd.
- **Køb og tildel numre, og opkald efter kilde** (5 trin, ca. 6 min.) – Køb og frigiv telefonnumre hos Twilio, giv hvert nummer et mål, sporingsnumre pr. kampagne og poolnumre til hjemmesiden – med analyse af opkald efter kilde.
- **Forbind postkasse: Gmail og Outlook** (12 trin, ca. 5 min.) – Forbind Gmail eller Outlook direkte: mails i indbakken, svar fra HyperLevel i samme tråd, arkivér, labels, kladder og planlagt afsendelse.
- **Rumtilstand og XR: arbejd med blik, pinch og headset** (9 trin, ca. 5 min.) – Store trykflader til Vision Pro, Quest og Android XR, fire sider ved siden af hinanden på headsettets kæmpeskærm – og boards som svævende paneler i rummet.
- **Beskyt din konto** (6 trin, ca. 4 min.) – Adgangskode, tofaktorlogin, enheder, der er logget ind, og lys/mørk.
- **Tilpas udseendet** (11 trin, ca. 5 min.) – Tema, accentfarve, områdefarver, smalt sidepanel, ikonpakke og hvilke områder der står i menuen.
- **App og pushnotifikationer** (5 trin, ca. 3 min.) – Installér HyperLevel som app, og få push ved beskeder, nedbrud på hjemmesider, opgaver og betalinger.
- **Indstillinger: det grundlæggende** (11 trin, ca. 7 min.) – Virksomhedsoplysninger, afsendelse af e-mail og SMS, fakturaoplysninger, egne felter og tags, API.
- **Samtykke og jura** (11 trin, ca. 8 min.) – Indhent samtykker med dokumentation, cookiebanner, juridiske tekster og bestillingsside efter tysk ret – som udkast, ikke som juridisk rådgivning.
- **Kanaler: WhatsApp, Messenger, Instagram** (5 trin, ca. 5 min.) – Forbind Meta-appen, så beskeder fra WhatsApp, Messenger og Instagram lander i indbakken.
- **Flere kanaler: Telegram, Discord, Slack, push** (7 trin, ca. 6 min.) – Forbind Telegram-bot, Discord-community, Slack til teamet og browserpush til kontakter.
- **Telefoni og browsertelefon** (5 trin, ca. 6 min.) – Forbind Twilio, viderestilling, åbningstider, telefonsvarer – og telefonér i browseren.
- **Website-chat** (5 trin, ca. 3 min.) – Chatboble til enhver hjemmeside – beskederne lander i indbakken, og AI-assistenten kan svare, hvis du vil.
- **Team og adgange** (6 trin, ca. 4 min., bureau) – Opret medarbejder- og kundelogins, tildel rettigheder pr. område, nulstil 2FA.
- **Din cloudkonto** (11 trin, ca. 5 min.) – Kun for hostede konti: abonnementsplan og fakturaer, team, forbrug, dataeksport og sletning af konto.
- **Flytning: fra dit hidtidige værktøj og hertil** (14 trin, ca. 7 min.) – Overfør kontakter, deals, sager, projekter, wikisider, tabeller, formularer, aftaler og mere fra 24 værktøjer – fra Mailchimp til sevDesk – med forhåndsvisning, prøvekørsel og fortryd.
- **Tjek e-maillevering** (9 trin, ca. 5 min.) – Tjek SPF, DKIM, DMARC og MX for dit afsenderdomæne, og kopiér de manglende DNS-poster med vejledning på tysk – så kampagner ikke havner i spam.
- **Vidensbaseret hukommelse (Cognee)** (9 trin, ca. 5 min.) – Spørg en vidensgraf bygget af wiki, noter, sager & co. – kun med det, din underkonto udtrykkeligt frigiver, med sløring og sletning.
- **Integrationskatalog og apps** (7 trin, ca. 4 min.) – Hvad der er forbundet, og hvad der ellers er muligt: alle integrationer med status, vejledning og direkte vej til opsætningen.
- **Composio: Forbind 250+ apps** (9 trin, ca. 6 min.) – Forbind Slack, HubSpot, Shopify, Google Sheets & co. via Composio, brug dem i workflows, modtag app-hændelser, og frigiv dem til AI og MCP.
- **Nango: apps med egne OAuth-apps** (7 trin, ca. 5 min.) – Forbind hundredvis af API'er via Nango – bureauet opsætter én OAuth-app pr. udbyder én gang, underkonti klikker bare på “Forbind”.
- **Eksterne MCP-servere som værktøjer** (8 trin, ca. 6 min.) – Tilslut GitHub, Notion, Linear, Zapier & co. via MCP: Godkend værktøjer, brug dem i workflows og i AI-agenten, og giv dem videre til Claude og Codex.
- **Zapier, Make & n8n (REST-hooks)** (7 trin, ca. 5 min.) – API-nøgle pr. værktøj, øjeblikkelige triggere via REST-hook, leveringslog og API-referencen.
- **Flytning fra HubSpot** (8 trin, ca. 5 min.) – Hent kontakter, virksomheder, deals, noter, opgaver, aktiviteter og sager fra HubSpot – med prøvekørsel og fremskridt.
- **App til telefonen og widgets** (7 trin, ca. 4 min.) – Installér og par Android-appen, Administrér parrede enheder, widgets og notifikationer.
- **iPhone og iPad: HyperLevel som app** (9 trin, ca. 4 min.) – Føj til hjemmeskærmen, slå notifikationer og tal på ikonet til, iPad-visning og tastaturgenveje.

### Bureau og drift

- **Personale: ferie, fravær, medarbejdere** (13 trin, ca. 7 min.) – Ansøg om og godkend ferie, teamkalender, medarbejderdata med beskyttede lønfelter og tjeklister til ansættelse og fratrædelse.
- **Bureauoverblik** (7 trin, ca. 5 min., bureau) – Alle projekter med nøgletal og hjemmesidestatus, kontakter, deals, opgaver og dokumenter på tværs af projekter.
- **Kunder og snapshots** (5 trin, ca. 4 min., bureau) – Nye kunder på få sekunder: underkonto fra en startpakke, kundelogin, eget branding.
- **SaaS-tilstand** (5 trin, ca. 5 min., bureau) – Sælg underkonti som abonnement: abonnementsplaner, tilmeldingsside, grænser, betalinger via bureauets Stripe.
- **Clouddrift** (12 trin, ca. 7 min., bureau) – Drift af den hostede version: nøgletal, kunder, priser, fair use, mislykkede betalinger, Stripe og juridiske tekster.
- **White label og domæner** (7 trin, ca. 5 min., bureau) – Eget navn, logo, farve og app-domæne – og domæner til kunders hjemmesider.
- **Login: SSO, passkeys og regler** (7 trin, ca. 6 min., bureau) – Sådan logger team og kunder ind: Google, Microsoft, GitHub, Apple, egen SSO-udbyder, passkeys, e-maillink – med regler for nye konti og 2FA.
- **Integrationer: OAuth, postkasser, Postiz** (5 trin, ca. 5 min., bureau) – Google-/Microsoft-apps til kalendere og Google-profil, IMAP-synkronisering af postkasser og Social planner.
- **Todoist-synkronisering** (5 trin, ca. 3 min., bureau) – Synkronisér opgaver fra alle projekter med din Todoist i begge retninger.
- **Supabase-spejl** (5 trin, ca. 3 min., bureau) – Projekter, kontakter, deals, opgaver, fakturaer og dokumenter løbende til din Supabase.
- **Drift: backups, log, driftsforstyrrelser** (6 trin, ca. 6 min., bureau) – Tag backups, læs loggen, tjek serverressourcer – og hvad du gør, når en hjemmeside er nede.
- **Partnerlinks** (5 trin, ca. 2 min., bureau) – “Opret konto”-links til udbydere: Udskift partnerlinks, slå dem fra enkeltvis eller helt, og se klik.
