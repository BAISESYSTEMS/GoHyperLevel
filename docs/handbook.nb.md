[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · **Norsk bokmål** · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Håndbok: Overta selskapet med HyperLevel

Denne håndboken er den trykte utgaven av den samlede guiden **«Overta selskapet»** fra **Akademi** (menypunktet *Akademi* i HyperLevel). I 14 kapitler tar den en etterfølger gjennom alt som trengs for å drive selskapet – fra sikker tilgang og den daglige rutinen til drift av serveren. Til sammen tar det omtrent 5 timer; hvert kapittel kan tas for seg og fortsettes senere.

> Det beste er å ta kapitlene rett i appen: der markerer omvisningen hvert felt og hver knapp, forklarer det og venter til du har prøvd. For å øve kan Akademi opprette et **øvingsselskap** med oppdiktede kunder – der kan ingenting gå i stykker, og ingenting sendes.

**Innhold**

1. [Tilgang og sikkerhet](#kapittel-1-tilgang-og-sikkerhet) – Passord, tofaktorinnlogging, enheter, hvem som har tilgang – og hvor innloggingsdata ligger (aldri i klartekst).
2. [Byråoversikt](#kapittel-2-byråoversikt) – Prosjekter og kunder, prosjektvelgeren, Ctrl+K og Claude-øktene for hvert prosjekt.
3. [Daglig rutine](#kapittel-3-daglig-rutine) – 15-minuttersrunden hver morgen: innboksen (med WhatsApp og anrop), oppgaver, avtaler, pipeline, saker – og ditt eget dashbord.
4. [Kunder og prosjekter](#kapittel-4-kunder-og-prosjekter) – Kontakt- og selskapsprofiler, egne objekter og egenskaper, prosjektprofil, nettstedsovervåking, dokumenter og Claude-artefakter.
5. [Markedsføring](#kapittel-5-markedsføring) – Kampanjer med e-postdesigneren, Planlegger for sosiale medier, arbeidsflyter, attribusjon, affiliates, annonsering, leadscoring og markedsføringsrapporter.
6. [Nettsteder og salgstrakter](#kapittel-6-nettsteder-og-salgstrakter) – Sidebygger, blogg, A/B-tester, skjemaer, kalenderbooking og egne domener.
7. [Kurs og community](#kapittel-7-kurs-og-community) – Nettkurs, medlemsområde og community-grupper – tilgang, moderering, medlemmer.
8. [Omsetning](#kapittel-8-omsetning) – Fakturaer og tilbud, Stripe, produkter og kjøpslenker, bokføring med Norman, kontrakter.
9. [Omdømme](#kapittel-9-omdømme) – Samle anmeldelser, koble til Google-profilen, svare på omtaler.
10. [Service og support](#kapittel-10-service-og-support) – Saker og SLA-er, tildeling, supportpostkasse, kunnskapsbase, tilfredshet (CSAT/NPS) og utsatte kunder i helsescoren.
11. [KI](#kapittel-11-ki) – KI-assistent i innboksen og chatten, KI-telefonagent og Claude-verktøyene (MCP).
12. [Innstillinger og integrasjoner](#kapittel-12-innstillinger-og-integrasjoner) – Kanaler, telefoni, Stripe, integrasjonskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domener, snapshots.
13. [Drift](#kapittel-13-drift) – Sikkerhetskopier, loggen, den ukentlige rutinen for serverressurser og hva du gjør når et nettsted er nede.
14. [Avsluttende sjekkliste](#kapittel-14-avsluttende-sjekkliste) – Kryss av alt: tilganger, utsending, betalinger, sikkerhetskopier, nettsteder, automatiseringer – så er selskapet overtatt.

---

## Kapittel 1: Tilgang og sikkerhet

Passord, tofaktorinnlogging, enheter, hvem som har tilgang – og hvor innloggingsdata ligger (aldri i klartekst). *(ca. 20 minutter)*

1. **Velkommen til overtakelsen** – Denne veiledningen tar deg i 14 kapitler gjennom alt du trenger for å drive selskapet med HyperLevel. Hvert kapittel tar 10–35 minutter. Ta pause når som helst med ✕ – i Akademi fortsetter du akkurat her.
2. **Grunnregel for innloggingsdata** – Passord, API-nøkler og tokener hører hjemme i en **passordbehandler** (f.eks. 1Password eller Bitwarden) – aldri i notater, e-poster, chatter eller prosjektprofilen. HyperLevel viser aldri lagrede hemmeligheter igjen, bare «lagret».
3. **Passordet ditt** *(Innstillinger → Min konto)* – Har du fått passordet ditt av noen andre? Endre det nå – langt, unikt og fra passordbehandleren.
4. **Slå på tofaktorinnlogging** – Med 2FA er ikke et stjålet passord nok. Ved innlogging ber HyperLevel også om en 6-sifret kode fra autentiseringsappen din. – *Slik gjør du:* Klikk på **Sett opp 2FA**, skann QR-koden med appen og skriv inn koden.
5. **Sikre reservekodene** – Når 2FA er på, vises reservekodene. Lagre dem i passordbehandleren eller skriv dem ut – de hjelper hvis du mister mobilen.
6. **Innloggede enheter** – Ved en overlevering: logg ut alle andre enheter. Etterpå er bare du innlogget.
7. **Hvem har tilgang?** *(Innstillinger → Team)* – Slett kontoene til tidligere ansatte og sjekk hvem som er **admin**. Alle admins bør ha det grønne 2FA-tegnet – hvis ikke, velg «Tilbakestill 2FA» og la dem sette det opp på nytt.
8. **Status for overlevering** *(Akademi)* – Her ser du med ett blikk hvem som fortsatt mangler 2FA, hva som er satt opp og hva som mangler. Vi kommer tilbake til det til slutt.
9. **Nøkler for Claude og co.** *(Byrå → API og MCP)* – Byrånøkler gir Claude (MCP) og andre programmer tilgang. Slett ukjente eller gamle nøkler. Nye vises bare én gang – legg dem rett i passordbehandleren.
10. **API-nøkler for underkontoen** *(Innstillinger → API og webhooks)* – Det samme for hver underkonto: Slett det du ikke kjenner til. «Sist brukt» viser hva som fortsatt trengs.
11. **Kontoer utenfor HyperLevel** – List opp alle kontoer som hører til selskapet: domeneleverandør, server (f.eks. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-postkasse. For hver av dem gjelder: innloggingsdata i passordbehandleren, 2FA på, faktura- og kontakt-e-post oppdatert.

**Dette har du lært:**

- Hvor innloggingsdata hører hjemme: i passordbehandleren, aldri i notater eller e-poster
- Sikre din egen tilgang med 2FA og reservekoder
- Logge ut ukjente enheter
- Sjekke tilganger, admins og nøkler

Mer om dette: [Funksjoner: Sikkerhet](../README.md#features)

---

## Kapittel 2: Byråoversikt

Prosjekter og kunder, prosjektvelgeren, Ctrl+K og Claude-øktene for hvert prosjekt. *(ca. 15 minutter)*

1. **Alle prosjekter** *(Byrå → Prosjekter)* – Hvert kort er et prosjekt eller en kunde (underkonto) – med status, om nettstedet er oppe, åpne salgsmuligheter, oppgaver og meldinger. Ett klikk tar deg inn.
2. **Prosjektet ditt** *(Prosjekt)* – Hvert prosjekt har en profil: hva det er, hvordan det går og hvor alt ligger.
3. **Prosjektvelger** – Oppe til venstre bytter du mellom prosjektene – med søk. De sist brukte står øverst.
4. **Ctrl+K** – Kommandolinjen finner prosjekter, sider, dokumenter og Claude-økter. – *Slik gjør du:* Klikk på **Hopp** eller trykk Ctrl+K.
5. **Prøv selv** – Skriv inn navnet på et prosjekt og trykk Enter. Esc lukker linjen.
6. **Claude-økter** – Mange prosjekter har en Claude-økt (claude.ai/code) der arbeidet med prosjektet skjer. Lenken står her og på Claude-knappen – slik overtar du også den løpende utviklingen.
7. **Dokumenter og artefakter** – Rapporter, konsepter og Claude-artefakter for prosjektet. Les gjennom dem én gang når du overtar.
8. **Kunder** *(Byrå → Kunder)* – Alle kunder med kontakter, nettsteder og innlogginger. Her oppretter du også nye kunder.
9. **På tvers av alle prosjekter** *(Byrå → Prosjekter)* – Kontakter, salgsmuligheter, oppgaver og dokumenter finnes også på tvers av prosjekter – praktisk for oversikten om morgenen.
10. **Hjelpen er alltid der** – Står du fast på en side, klikk på **?** oppe til høyre – der starter den passende omvisningen.

**Dette har du lært:**

- Finne alle prosjekter og kunder
- Hoppe raskt med prosjektvelgeren og Ctrl+K
- Hvor Claude-øktene og dokumentene til et prosjekt ligger
- Bruke lister på tvers av prosjekter

Mer om dette: [Som byrå](../README.md#features)

---

## Kapittel 3: Daglig rutine

15-minuttersrunden hver morgen: innboksen (med WhatsApp og anrop), oppgaver, avtaler, pipeline, saker – og ditt eget dashbord. *(ca. 20 minutter)*

1. **Morgenrunden** – Samme runde hver morgen, ca. 15 minutter: 1. dashbord, 2. innboks, 3. tapte anrop, 4. oppgaver, 5. avtaler, 6. pipeline – og hvis dere driver kundeservice: 7. saker. Med flere prosjekter: byråoversikten først.
2. **1. Dashbord** *(Dashbord)* – Ett blikk er nok: nye kontakter, meldinger, avtaler, omsetning. Uvanlige tall? Følg opp.
3. **2. Innboks: bare det nye** *(Samtaler)* – E-post, SMS, WhatsApp, Messenger, Instagram, chat og anrop havner alle her. – *Slik gjør du:* Klikk på **Nye**.
4. **Jobb deg gjennom** – Ovenfra og ned: åpne, svar eller lagre som oppgave. Under «Utkast» venter svar fra KI-assistenten og importerte e-postutkast på godkjenningen din.
5. **Svare** – Velg kanal nederst i samtalen og skriv. På WhatsApp gjelder et vindu på 24 timer – deretter bare med mal.
6. **3. Tapte anrop** *(Anrop)* – Hvem som har ringt uten å få tak i noen – med talepost du kan lytte til. – *Slik gjør du:* Klikk på **Tapte**.
7. **Ringe tilbake** – «Ring tilbake» ringer først deg (mobil eller nettleser) og kobler deretter sammen.
8. **4. Oppgaver** *(Oppgaver)* – Hva forfaller i dag, og hva er forfalt (rødt)? Kryss av det som er gjort, og opprett nye med dato.
9. **5. Avtaler** *(Kalender)* – De kommende avtalene. Sett status etter en avtale (møtt / ikke møtt) – det teller i dashbordet og kan starte arbeidsflyter.
10. **6. Pipeline** *(Salgsmuligheter)* – Flytt salgsmuligheter videre, oppdater verdier, marker vunnet og tapt. En velholdt pipeline er omsetningsprognosen din.
11. **7. Saker** *(Saker)* – Driver dere support: sorter på «SLA først» og filtrer på «Ikke tildelt» – det som står i fare, tas først. Mer i kapittelet «Service og support».
12. **Morgendashbordet ditt** *(Rapporter)* – Under **Rapporter** oppretter du et dashbord fra en mal med ett klikk (f.eks. «Salg» eller «Aktivitet») – og får det tilsendt hver morgen med «På e-post».
13. **Alle prosjekter på én gang** *(Byrå → Oppgaver)* – Med flere prosjekter: Byrå → Oppgaver viser alle uferdige oppgaver i alle prosjekter, forfalte først.
14. **Tips: push til mobilen** *(Innstillinger → Min konto)* – Slå på push-varsler, så slipper du å sjekke hele tiden: nye meldinger, oppgaver som forfaller, betalinger.

**Dette har du lært:**

- Den faste rekkefølgen i morgenrunden
- Behandle uleste meldinger og tapte anrop
- Holde øye med oppgaver og avtaler
- Holde pipelinen ved like
- Bruke et eget dashbord under Rapporter

Mer om dette: [Funksjonene i korte trekk](../README.md#features)

---

## Kapittel 4: Kunder og prosjekter

Kontakt- og selskapsprofiler, egne objekter og egenskaper, prosjektprofil, nettstedsovervåking, dokumenter og Claude-artefakter. *(ca. 25 minutter)*

1. **Finne en kunde** *(Kontakter)* – Navn, e-post, telefon eller selskap – søket finner alt. – *Slik gjør du:* Søk etter en kunde, f.eks. «Anna».
2. **Åpne** – Et klikk på raden åpner kontaktprofilen med alle data og historikken. – *Slik gjør du:* Klikk på en kontakt.
3. **Profilen** – Alle data, egne felt, tagger, «Ikke forstyrr» og handlinger: ring, be om anmeldelse, skriv faktura.
4. **Historikken** – Alt som har skjedd med kunden: meldinger, avtaler, skjemaer, kjøp, notater, oppgaver. Les gjennom alt én gang for viktige kunder.
5. **Tagger** – Tagger styrer nyhetsbrev, arbeidsflyter og kurstilganger. Endre dem med omhu – fjerner du en tagg, kan for eksempel en kurstilgang forsvinne.
6. **Selskaper** *(Selskaper)* – Kontakter hører til selskaper – automatisk via feltet «Selskap» eller e-postdomenet. Selskapssiden viser alle kontakter, salgsmuligheter, saker og oppgaver for selskapet.
7. **Doble selskaper** – Etter en overtakelse finnes selskaper ofte to ganger («Muster GmbH» og «Muster»). Søk etter navnet og slå dem sammen på selskapssiden med «Slå sammen».
8. **Egne objekter** *(Objekter)* – Finnes det egne objekter som prosjekter, kontrakter eller kjøretøy? De står her og i sidemenyen – med poster og koblinger til kontakter og selskaper.
9. **Prosjektprofilen** *(Prosjekt)* – Hva er prosjektet, hvilke mål, lenker og servere? Hold den oppdatert – den er selskapets hukommelse.
10. **Nettstedsovervåking** – Grønt = nettstedet svarer. Det sjekkes hvert 10. minutt. Går det ned, får du et varsel.
11. **Legg inn nettstedet** – Mangler adressen, er også overvåkingen av.
12. **Dokumenter og artefakter** – Konsepter, rapporter og Claude-artefakter. Claude legger rapporter rett inn her via MCP-verktøyene.
13. **Alle dokumenter** *(Byrå → Dokumenter)* – Alle dokumenter fra alle prosjekter på ett sted – kan også finnes med Ctrl+K.
14. **Egenskaper** *(Egenskaper)* – Mangler du en opplysning (f.eks. «Kontraktslutt»)? Under Egenskaper oppretter du egne felt for kontakter, selskaper, salgsmuligheter og egne objekter – i grupper og med hjelpetekst.

**Dette har du lært:**

- Finne en kunde og se alt om den
- Bruke tagger og notater fornuftig
- Selskaper, egne objekter og egenskaper
- Holde prosjektprofilen oppdatert
- Nettstedsovervåking, dokumenter og Claude-artefakter

Mer om dette: [Funksjoner: Kontakter og prosjekter](../README.md#features)

---

## Kapittel 5: Markedsføring

Kampanjer med e-postdesigneren, Planlegger for sosiale medier, arbeidsflyter, attribusjon, affiliates, annonsering, leadscoring og markedsføringsrapporter. *(ca. 30 minutter)*

1. **Hva kjører akkurat nå?** – Ved en overtakelse bør du først se hva som skjer automatisk: aktive arbeidsflyter, planlagte kampanjer, planlagte innlegg i sosiale medier. Forstå først, endre etterpå.
2. **Kampanjer** *(Kampanjer)* – Nyhetsbrev på e-post eller SMS. Planlagte kampanjer sendes av seg selv – sjekk at de fortsatt passer.
3. **Maler og designer** – Innboksen og alle arbeidsflyter bruker maler. De utformes med e-postdesigneren (egen omvisning).
4. **Automatiseringer** *(Automatiseringer)* – Arbeidsflyter kjører i bakgrunnen – f.eks. velkomst-e-poster, påminnelser, «Tapt anrop → SMS». Status «aktiv» betyr at den faktisk kjører.
5. **Sjekk listen** – Åpne hver aktive arbeidsflyt én gang: utløser, trinn, historikk. Det ingen trenger lenger, setter du på pause i stedet for å slette.
6. **Planlegger for sosiale medier** *(Planlegger for sosiale medier)* – Planlagte innlegg for Instagram, Facebook, LinkedIn og co. i en månedskalender.
7. **Hvor kommer kundene fra?** *(Attribusjon → Rapport)* – Attribusjonen viser leads, salgsmuligheter og omsetning per kilde, kampanje eller salgstrakt – helt uten sporing fra tredjeparter.
8. **Reklame** – Er Meta- eller Google-annonser koblet til: kostnad per lead og omsetning per annonsekrone for hver kampanje. Slik ser du hvilken annonse som lønner seg.
9. **Affiliates** *(Affiliates)* – Partnere som anbefaler deg, får provisjon. Én gang i måneden: godkjenn og utbetal provisjonene.
10. **Leadscoring** *(Leadscoring)* – Poeng for passende egenskaper og aktivitet viser hvem som er kjøpsklar. Fra en terskel som MQL eller SQL kan en arbeidsflyt varsle salg – sjekk at reglene og tersklene fortsatt stemmer.
11. **Markedsføringsdashbord** *(Rapporter → Maler)* – Malen «Markedsføring» viser nye leads, lead → salgsmulighet, leads per kilde og kampanjeresultater – som eget dashbord med ett klikk.
12. **Gå dypere** – Hvert område har en modulomvisning med øvelser: Kampanjer, E-postdesigner, Arbeidsflyter, «Motta webhook», Planlegger for sosiale medier, Attribusjon, Affiliates, Leadscoring og Rapporter.

**Dette har du lært:**

- Hva som kjører av kampanjer og arbeidsflyter akkurat nå
- Hvor nyhetsbrev og maler utformes
- Planlegge innlegg i sosiale medier
- Hvor kundene kommer fra og hva annonsering koster
- Hvilke leads som er kjøpsklare (leadscoring)

Mer om dette: [Attribusjon, affiliates og annonsering](growth.md)

---

## Kapittel 6: Nettsteder og salgstrakter

Sidebygger, blogg, A/B-tester, skjemaer, kalenderbooking og egne domener. *(ca. 30 minutter)*

1. **Alle sider** *(Salgstrakter og nettsteder)* – Salgstrakter (forløp som påmelding → takk) og hele nettsteder. Hvert kort viser visninger og domene.
2. **Listen** – Åpne hvert nettsted én gang og klikk på «Live ↗»: Ser alt riktig ut, og stemmer utgiverinformasjonen og personvernerklæringen?
3. **Redigere** – Sider består av blokker (hero, tekst, bilde, skjema, kalender, FAQ, priser …) med direkte forhåndsvisning. Omvisningen «Salgstrakter og nettsteder» viser det trinn for trinn.
4. **Blogg** – Hvert nettsted har en blogg (fanen «Blogg» i editoren). Innlegg kan planlegges, og Claude kan skrive utkast.
5. **A/B-tester** – For hver side kan du teste to versjoner mot hverandre (fanen «A/B-test») og publisere vinneren med ett klikk.
6. **Skjemaer** *(Skjemaer og undersøkelser)* – Skjemaer og undersøkelser oppretter kontakter og starter arbeidsflyter. Under «Innsendinger» ser du alt som har kommet inn.
7. **Skjemaliste** – Følg med på innsendingene: Kommer det ikke noe mer inn, kan et skjema være ødelagt eller ha forsvunnet fra nettstedet.
8. **Booking på nett** *(Kalender)* – Kalendere har en offentlig bookingside. – *Slik gjør du:* Klikk på **Kalender**.
9. **Bookinglenke** – Denne lenken finner du på nettsteder, i e-poster og hos KI-telefonagenten. Ikke endre den uten videre.
10. **Domener** *(Byrå → Domener)* – Egne domener: en A-record hos domeneleverandøren som peker til serveren, HTTPS kommer av seg selv. Viktig: Forny domenene i tide!

**Dette har du lært:**

- Hvilke nettsteder og salgstrakter som finnes, og hvordan du redigerer dem
- Hvor bloggen og A/B-testene ligger
- Skjemaer og bookingsider
- Hvordan domener virker

Mer om dette: [Blogg og kurs](courses.md)

---

## Kapittel 7: Kurs og community

Nettkurs, medlemsområde og community-grupper – tilgang, moderering, medlemmer. *(ca. 15 minutter)*

1. **Kurs** *(Kurs)* – Kurs med moduler og leksjoner. Medlemmene lærer i medlemsområdet uten passord – de får en innloggingslenke på e-post.
2. **Kursliste** – Status, leksjoner, deltakere. Åpne et kurs for å se innhold, deltakere og tilgang.
3. **Medlemsområde** – Adressen og utseendet til medlemsområdet. Uten fungerende e-postutsending kommer ingen innloggingslenker fram!
4. **Slik får man tilgang** – Via tagg (f.eks. kauf:kurs), ved kjøp av et produkt, via arbeidsflyt eller manuelt. Fjernes taggen, forsvinner tilgangen.
5. **Community** *(Community)* – Grupper med kanaler, innlegg, arrangementer og toppliste i medlemsområdet.
6. **Moderering** – Se jevnlig etter rapporteringer: skjul eller slett innlegg, eller blokker medlemmer. Innlegg som team skriver du i gruppen.

**Dette har du lært:**

- Hvordan kurs er bygget opp, og hvordan medlemmene får tilgang
- Medlemsområdet (innlogging med e-postlenke)
- Community-grupper og moderering

Mer om dette: [Community](community.md)

---

## Kapittel 8: Omsetning

Fakturaer og tilbud, Stripe, produkter og kjøpslenker, bokføring med Norman, kontrakter. *(ca. 30 minutter)*

1. **Fakturaer** *(Fakturaer og tilbud)* – Øverst: hvor mye som er utestående, og hvor mye som er betalt. Én gang i uken: følg opp det som er forfalt.
2. **Listen** – Status per faktura. Et blått **Norman**-merke betyr at fakturaen allerede er i bokføringen.
3. **Tilbud og abonnementer** – Kunden kan godta tilbud på nett. Abonnementer er fakturaer som gjentas automatisk – sjekk om alle fortsatt skal løpe.
4. **Fakturaopplysninger** *(Innstillinger → Fakturaer)* – Nummerserie, USt, betalingsfrist – og veldig viktig: bankopplysninger og skattenummer. Endres kontoen, må du oppdatere det her.
5. **Stripe** *(Innstillinger → Stripe)* – Med Stripe betaler kundene med kort, SEPA eller Apple/Google Pay. «Live» betyr ekte penger, «Testmodus» ikke.
6. **Sjekk webhooken** – Står det «mangler» her, bokføres ikke betalinger automatisk. Veiledningen står rett under.
7. **Produkter og kjøpslenker** *(Produkter)* – Tjenester med priser. Med Stripe har hvert produkt en kjøpslenke (/buy/…), valgfritt med order bump, upsell og rabattkoder.
8. **Bokføring med Norman** – Betalte fakturaer overfører Claude til Norman (bokføring) via MCP-verktøyene – med kvittering. Ansvaret ligger hos Claude-økten eller regnskapsføreren din. Sjekk hver måned at alle fakturaer har Norman-merket.
9. **Kontrakter** *(Kontrakter)* – Kontrakter fra maler, signert på nett, med kontrollsum og logg. Signerte kontrakter kan du når som helst skrive ut som PDF.

**Dette har du lært:**

- Holde oversikt over utestående og betalte fakturaer
- Sjekke fakturaopplysninger og Stripe
- Produkter, kjøpslenker og abonnementer
- Hvordan fakturaer havner i bokføringen (Norman)
- Få kontrakter signert på nett

Mer om dette: [Stripe og betalinger](stripe.md)

---

## Kapittel 9: Omdømme

Samle anmeldelser, koble til Google-profilen, svare på omtaler. *(ca. 10 minutter)*

1. **Anmeldelser** *(Anmeldelser)* – Gjennomsnitt og fordeling. Målet er jevnlig nye anmeldelser – de er det sterkeste salgsargumentet.
2. **Forespørsler** – Send en forespørsel etter hvert fullførte oppdrag – helst automatisk via arbeidsflyt etter avtalen.
3. **Google** – Nye Google-anmeldelser vises her. Svar på alle – også de dårlige, vennlig og saklig.
4. **Widget** – Anmeldelseswidgeten viser gode anmeldelser på nettstedet. Er den bygget inn? Hvis ikke, kopier koden og lim den inn på nettstedet.
5. **Koble til Google-profilen** *(Innstillinger → Anmeldelser)* – Med bedriftsprofilen tilkoblet svarer du direkte fra HyperLevel og publiserer Google-innlegg.

**Dette har du lært:**

- Sende forespørsler om anmeldelser
- Lese og svare på Google-anmeldelser
- Anmeldelseswidgeten

Mer om dette: [Google-anmeldelser](self-hosting.md#google-reviews)

---

## Kapittel 10: Service og support

Saker og SLA-er, tildeling, supportpostkasse, kunnskapsbase, tilfredshet (CSAT/NPS) og utsatte kunder i helsescoren. *(ca. 20 minutter)*

1. **Service i korte trekk** – Driver selskapet kundeservice, går den via saker: hver henvendelse har nummer, ansvarlig og frist. Ved en overtakelse må du først avklare: Hvem behandler sakene – og hvilke frister er lovet kundene?
2. **Åpne saker** *(Saker)* – Filtrer på «Ikke tildelt» og «SLA: Brutt». Det som står der, haster mest – fordel det først.
3. **Listen** – Ett klikk åpner saken med historikk, svar, interne notater, SLA og tilfredshet. Omvisningen «Saker» viser alt trinn for trinn.
4. **Oversikt** *(Saker → Oversikt)* – SLA-andeler, svar- og løsningstider, CSAT og NPS for de siste ukene – slik ser du hvor godt servicen går akkurat nå.
5. **Arbeidsbelastning** *(Saker → Arbeidsbelastning)* – Hvem har hvor mange åpne, hastende og forfalte saker? Er noen overbelastet eller slutter, omfordeler du her.
6. **SLA-er og tildeling** *(Innstillinger → Service)* – Hvilke frister gjelder per prioritet, og teller bare arbeidstiden? Under «Team og tildeling» står det hvem som får nye saker – sjekk om tidligere ansatte fortsatt er med i team.
7. **Support-postkasse** – Under «E-post → Sak» står det hvilke e-poster som blir til saker. Videresendingen hos e-postleverandøren (f.eks. support@…) hører også med på listen over kontoer.
8. **Kunnskapsbase** *(Kunnskapsbase)* – Hjelpeartikler for det offentlige hjelpesenteret – de hjelper også når du svarer, og de hjelper KI-assistenten. Oppdater utdaterte artikler (priser, rutiner) først.
9. **Tilfredshet** *(Undersøkelser → Tilfredshet (CSAT))* – Etter hver løste sak vurderer kunden med 1–5 smilefjes. Les de dårlige vurderingene fra de siste ukene – og ring tilbake ved behov.
10. **Utsatte kunder** *(Kontakter)* – Helsescoren samler saker, anmeldelser, aktivitet, ubetalte fakturaer og salgsmuligheter i et trafikklys. Filtrer på «kritisk» – disse kundene ringer du først etter overtakelsen.

**Dette har du lært:**

- Hvor kundehenvendelser havner, og hvem som behandler dem
- Sjekke SLA-frister, team og tildeling
- Holde kunnskapsbasen og hjelpesenteret oppdatert
- Måle tilfredshet og oppdage utsatte kunder

Mer om dette: [Service: saker, SLA-er og mer](helpdesk.md)

---

## Kapittel 11: KI

KI-assistent i innboksen og chatten, KI-telefonagent og Claude-verktøyene (MCP). *(ca. 20 minutter)*

1. **KI-assistent** *(Innstillinger → KI-assistent)* – Claude foreslår svar i innboksen, oppsummerer og kan svare i chatten på nettstedet. Øverst: på/av, modell, forbruk.
2. **Nøkkel og kostnader** – Anthropic-nøkkelen går via selskapets Anthropic-konto – sjekk hvem den tilhører, og hvor fakturaen sendes.
3. **Holde kunnskapen ved like** – Endres priser, tjenester eller åpningstider, må du oppdatere dem her – ellers forteller assistenten utdaterte ting.
4. **I innboksen** *(Samtaler)* – Forslagene vises ved siden av samtalen. Ingenting sendes automatisk.
5. **KI-telefonagent** *(Innstillinger → Telefoni)* – Tar imot anrop, booker avtaler og tar imot beskjeder. Etter hvert anrop legges et sammendrag på kontakten.
6. **Claude-verktøy (MCP)** *(Byrå → API og MCP)* – Via MCP jobber Claude direkte med HyperLevel: kontakter, salgsmuligheter, innboks, bloggutkast, rapporter, bokføring. Alle endringer står i loggen.
7. **Claude-økter** – Utvikling og større oppgaver kjøres i Claude-økter per prosjekt (Prosjekt → Claude-økter). Der ser du også hva det sist ble jobbet med.

**Dette har du lært:**

- Hva KI-assistenten har lov til, og ikke
- Holde kunnskapen og grensen ved like
- Hvordan KI-telefonagenten jobber
- Hvordan Claude jobber med selskapet via MCP

Mer om dette: [KI-assistent](ai-assistant.md)

---

## Kapittel 12: Innstillinger og integrasjoner

Kanaler, telefoni, Stripe, integrasjonskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domener, snapshots. *(ca. 45 minutter, bare for byrået)*

1. **Et ord om hemmeligheter** – Dette gjelder alle innstillinger: Lagrede passord, tokener og nøkler vises aldri igjen. Må du endre en, skriver du bare inn den nye – du trenger ikke den gamle.
2. **Firmaopplysninger** *(Innstillinger → Selskap)* – Navn, adresse, telefon, e-post for teamvarsler – vanligvis det første som endres ved en overtakelse.
3. **E-postutsending** *(Innstillinger → E-post og SMS)* – «Bare lagre» betyr at ingen e-post sendes ut. Sjekk at SMTP er satt opp, og send deg selv en testmelding.
4. **Kanaler** *(Innstillinger → Kanaler)* – WhatsApp, Messenger og Instagram via Meta-appen. Tokenene tilhører en systembruker i selskapets Meta Business Manager.
5. **Telefoni** *(Innstillinger → Telefoni)* – Twilio-konto og telefonnummer, viderekobling, talepost, nettlesertelefon og KI-telefonagent.
6. **Stripe** *(Innstillinger → Stripe)* – Stripe-kontoen til underkontoen. Tilgangen til Stripe-dashbordet hører hjemme i passordbehandleren.
7. **Integrasjonskatalog** *(Apper)* – Katalogen viser for hver underkonto hvilke integrasjoner som er satt opp, ufullstendige eller gjenstår – med direkte vei til innstillingen. Ideell som sjekkliste ved overtakelsen.
8. **Zapier, Make og n8n** *(Innstillinger → API og webhooks)* – Hvilke automatiseringsverktøy er koblet til systemet? Hvert abonnement viser kilde og siste svar. Sett ukjente på pause – og avklar hvem som eier Zapier-, Make- eller n8n-kontoen.
9. **Flytting fra HubSpot** *(Innstillinger → Importer)* – Kommer selskapet fra HubSpot (eller GoHighLevel)? Her henter du over dataene – med prøvekjøring, og det kan kjøres flere ganger. Koble deretter fra HubSpot-tokenet igjen.
10. **Google og Microsoft** *(Byrå → Integrasjoner)* – Byråets OAuth-apper for kalendersynkronisering og Google-profilen. De tilhører en Google Cloud- eller Microsoft-konto for selskapet.
11. **Postkasser** – IMAP-synkronisering av postkassene, med regler for hvilke e-poster som havner i hvilket prosjekt.
12. **Todoist** – Synkroniserer oppgaver med Todoist – bruker Todoist-kontoen med tokenet som er lagret her. Ved bytte: skriv inn det nye tokenet.
13. **Supabase-speil** – Speiler data til en Supabase-database for andre prosjekter. Ikke i bruk? Bare la det være av.
14. **App til mobilen** *(Innstillinger → Min konto)* – Android-appen gir deg innboks, oppgaver, tall og widgeter på mobilen (QR-kode under «Til appen», paret mobiler under «Enheter (app)» – logg ut ukjente). På iPhone og iPad kjører HyperLevel som nettapp fra Hjem-skjermen, med varsler og tall på ikonet.
15. **SaaS-modus** *(Byrå → SaaS)* – Selger HyperLevel som abonnement til kunder – med byråets egen Stripe. Sjekk de løpende kundeabonnementene.
16. **White label** *(Byrå → White label)* – Navn, logo, farge, innloggingstekster og **Support-e-post** – den bør du endre til din egen ved overtakelsen.
17. **Domener** *(Byrå → Domener)* – Alle domener med status. Selve domenene ligger hos domeneleverandøren – legg utløpsdatoene inn i kalenderen!
18. **Snapshots** *(Byrå → Snapshots)* – Startpakker for nye kunder. Eksporter de viktigste snapshotene dine som fil én gang – det er samtidig en sikkerhetskopi av malene dine.

**Dette har du lært:**

- Hvilke integrasjoner som finnes, og hvor de settes opp
- At hemmeligheter aldri vises igjen – bare erstattes
- Sjekke automatiseringsverktøy, importer og parede mobiler
- Innstillinger for hele byrået: white label, domener, SaaS, snapshots

Mer om dette: [Drift og integrasjoner](self-hosting.md)

---

## Kapittel 13: Drift

Sikkerhetskopier, loggen, den ukentlige rutinen for serverressurser og hva du gjør når et nettsted er nede. *(ca. 20 minutter, bare for byrået)*

1. **Sikkerhetskopier** *(Innstillinger → Underkontoer)* – Automatisk hver dag, de siste 14 blir liggende på serveren. Last ned én nå og oppbevar den et annet sted – gjenta hver måned. – *Slik gjør du:* Klikk på **Last ned nå**.
2. **Hva sikkerhetskopien inneholder** – Hele databasen (alle underkontoer, kontakter, fakturaer …). Bilder og opplastinger ligger i tillegg i datamappen på serveren – dem sikkerhetskopierer serverleverandøren også.
3. **Loggen** *(Byrå → Logg)* – Hver endring med tidspunkt, person og vei (grensesnitt, API, MCP). Er noe annerledes «av seg selv», finner du årsaken her.
4. **Ukentlig serverrutine** – Én gang i uken (10 minutter): 1) Er siste sikkerhetskopi fra i dag? 2) Er alle nettsteder grønne? 3) Se på CPU, minne og lagringsplass i serverpanelet (f.eks. Hostinger → VPS) – over 80 % lagring betyr: rydd bort gamle sikkerhetskopier/logger eller oppgrader planen. 4) Er det varsler fra domene- eller serverleverandøren?
5. **Nettstedet nede – trinn 1** *(Byrå → Prosjekter)* – En rød prikk betyr at nettstedet ikke svarer. Åpne det selv i nettleseren (også på mobilen uten Wi-Fi) – kanskje var det bare kortvarig.
6. **Nettstedet nede – trinn 2** – Varer det: Sjekk hos domeneleverandøren at domenet er betalt, og at A-recorden peker til serveren. Sjekk deretter i serverpanelet at serveren kjører – start den om nødvendig på nytt.
7. **Nettstedet nede – trinn 3** – Hjelper ikke det: Åpne Claude-økten for prosjektet (Ctrl+K → «Claude: …») og beskriv hva du ser. Gi kundene en kort beskjed – ærlig og med et tidsanslag.
8. **Varsler til mobilen** *(Innstillinger → Min konto)* – Med push får du vite med én gang når et nettsted går ned – og når det er oppe igjen.
9. **Oppdateringer** – Nye versjoner av HyperLevel legges inn av en utvikler eller av Claude (se Claude-økten). Ta alltid en sikkerhetskopi først. Databaseendringer kjøres automatisk ved oppstart.

**Dette har du lært:**

- Laste ned sikkerhetskopier og oppbevare dem trygt
- Bruke loggen til å se hvem som har endret hva
- Den ukentlige serverrutinen
- Beredskapsplanen når et nettsted er nede

Mer om dette: [Sikkerhetskopi](backups.md)

---

## Kapittel 14: Avsluttende sjekkliste

Kryss av alt: tilganger, utsending, betalinger, sikkerhetskopier, nettsteder, automatiseringer – så er selskapet overtatt. *(ca. 15 minutter, bare for byrået)*

1. **Status for overleveringen** *(Akademi)* – Gå gjennom de gjenstående punktene ovenfra og ned. Hvert punkt har en lenke dit det løses.
2. **☐ Tilganger** – Alle passord i passordbehandleren, 2FA for alle admins, gamle tilganger, nøkler og ukjente mobiler (enheter i appen) fjernet, kontoer hos domene-, server-, betalings- og KI-leverandører flyttet over til deg.
3. **☐ Utsending** – E-postutsending satt opp og sjekket med en testmelding. SMS/WhatsApp også, hvis det brukes.
4. **☐ Penger** – Bankopplysninger og skattenummer på fakturaene stemmer, Stripe-webhooken er satt opp, abonnementene er sjekket, og bokføringen (Norman) er à jour.
5. **☐ Driftssikkerhet** – En sikkerhetskopi ligger et annet sted, alle nettsteder er grønne, domenene fornyet, og den ukentlige serverrutinen står i kalenderen.
6. **☐ Automatikk** – Du kjenner alle aktive arbeidsflyter, planlagte kampanjer/innlegg, rapporter på e-post og abonnementene fra Zapier, Make eller n8n. Det som ikke lenger skal gjelde, er satt på pause.
7. **☐ Service** – Åpne saker er fordelt, SLA-mål og team stemmer, supportpostkassen videresender til HyperLevel, og hjelpeartiklene er oppdaterte.
8. **☐ Kunder og team** – Support-e-post og avsender endret til deg, teamet informert og de viktigste kundene kontaktet personlig.
9. **Håndboken** *(Akademi → Håndbok)* – Skriv ut håndboken eller lagre den som PDF – til permen på kontoret.
10. **Klart!** *(Akademi)* – Du har overtatt selskapet. 🎉 Modulomvisningene blir liggende til oppslag – og **?** oppe til høyre hjelper på alle sider.

**Dette har du lært:**

- Alle tilganger tilhører deg og er sikret
- Utsending, betalinger og sikkerhetskopier virker
- Du vet hva som skjer automatisk, og hvor du skal se
- Håndboken ligger utskrevet og klar

Mer om dette: [Håndbok](handbook.md)

---

## Vedlegg: Alle modulomvisninger

I tillegg til den samlede guiden har hvert område en kort omvisning (5–15 steg). Du finner dem i Akademi eller via **?** øverst til høyre på hver side.

### Kom i gang

- **Slik finner du fram** (10 steg, ca. 5 min) – Meny, prosjektvelger, søk, Ctrl+K og «?» – grensesnittet på fem minutter.
- **Akademiet og øvingsselskapet** (7 steg, ca. 4 min) – Totalveiledning, modulomvisninger, merker, overleveringsstatus og håndboken.
- **Angre, historikk og papirkurv** (8 steg, ca. 3 min) – Alle endringer kan angres: varselet etter endringen, Ctrl+Z, historikken og papirkurven.
- **Feilmeldinger og ønskeliste** (15 steg, ca. 4 min) – Meld en feil med skjermbilde, les svar under «Mine meldinger» og stem på nye funksjoner.

### Kurs: Driv selskapet ditt

- **Selskapsoppsett: merkevare, team, tillatelser, skatteopplysninger** (6 steg, ca. 15 min) – Selskapsdata, logo og farger, skatte- og fakturaopplysninger, teamet med riktige tillatelser – grunnmuren for alt annet.
- **Salg: pipeline, leadscoring, sekvenser, tilbud** (6 steg, ca. 15 min) – Fra interessent til kunde: en pipeline som passer salgsprosessen din, leadscoring, personlige sekvenser og tilbud med signatur.
- **Markedsføring: salgstrakter, skjemaer, e-post, sosiale medier, attribusjon** (6 steg, ca. 15 min) – Landingsside og venteliste, skjemaer med dobbel opt-in, nyhetsbrev, Planlegger for sosiale medier og spørsmålet om hvilken kanal som faktisk gir kunder.
- **Kundeservice: innboks, helpdesk, SLA-er, kunnskapsbase** (6 steg, ca. 15 min) – Alle kanaler i én innboks, saker med SLA og en kunnskapsbase som svarer på spørsmål før de blir stilt.
- **Økonomi: fakturaer, SEPA, purrerutiner, DATEV, gevinstkalkulator** (6 steg, ca. 20 min) – Fakturaer med XRechnung/ZUGFeRD, direkte belastning via SEPA, automatiske purrerutiner, DATEV-eksport, enkel bokføring og gevinstkalkulatoren for prisene dine.
- **Prosjekter og tid** (6 steg, ca. 10 min) – Oppgaver, prosjekter, gjentakende rutiner og timeføring – så veikartet og uken din ikke bare finnes i hodet.
- **KI-medarbeidere og automatisering** (6 steg, ca. 15 min) – Arbeidsflyter som tar rutinene fra deg, og KI-agenter med klare grenser: utkast, godkjenninger, logg – ingenting går usjekket til kunder.
- **Nøkkeltall og ukerutine** (6 steg, ca. 15 min) – CEO-cockpiten med MRR, ARR, prøveperioder, konvertering, oppsigelser, kilder og SLA – og en ukesgjennomgang på 30 minutter.
- **Personvern og etterlevelse: GDPR, databehandleravtale, oppbevaring, GoBD** (6 steg, ca. 15 min) – Samtykker med dokumentasjon, databehandling, slettefrister og uforanderlige bilag – hva appen tar seg av, og hva du må ordne selv.
- **Skalering: team, roller, snapshots, byråmodus** (6 steg, ca. 15 min, byrå) – Når det blir mer: roller i stedet for enkelttillatelser, maler i stedet for håndarbeid, byråmodus for partnere – og når du bør ansette i stedet for å automatisere.

### Kunder og daglig drift

- **Lese dashbordet** (7 steg, ca. 3 min) – Nøkkeltall, nye kontakter, avtaler, pipeline og leadkilder på et øyeblikk.
- **Prosjektprofil og nettstedsovervåking** (11 steg, ca. 5 min) – Status, nettstedssjekk hvert 10. minutt, mål, dokumenter, Claude-økter og servermerknader per prosjekt.
- **Innboks: alle meldinger på ett sted** (7 steg, ca. 5 min) – E-post, SMS, chat, WhatsApp, Messenger, Instagram og anrop – les, filtrer, svar.
- **Anrop og nettlesertelefon** (7 steg, ca. 4 min) – Anropsliste, tapte anrop, talemeldinger, ringe tilbake og ringe rett fra nettleseren.
- **Kalender og booking på nett** (9 steg, ca. 6 min) – Se avtaler, opprett kalendere med bookingside, still inn tilgjengelighet og påminnelser.
- **Kalendersynkronisering med Google og Outlook** (7 steg, ca. 4 min) – Koble til din egen Google- eller Outlook-kalender, så ingenting blir dobbeltbooket.
- **Administrere kontakter** (13 steg, ca. 7 min) – Søk, filtrer, opprett, legg til tagger, les historikken, importer og eksporter.
- **Pipeline og salgsmuligheter** (10 steg, ca. 5 min) – Dra salgsmuligheter som kort gjennom fasene, hold verdiene oppdatert og marker vunnet/tapt.
- **Oppgaver** (7 steg, ca. 3 min) – Opprett gjøremål, gi dem forfallsdato og kryss dem av – også på kontakten.
- **Power-dialer: jobbe gjennom ringelister** (7 steg, ca. 6 min) – Lag en ringeliste av smarte lister eller tagger, ring kontakt for kontakt, noter resultatet, avtal tilbakeringinger – mens samtykke, «Ikke forstyrr» og ringetider overholdes automatisk.
- **Teaminnboks: tildel, utsett, noter** (13 steg, ca. 7 min) – Hvem gjør hva: visninger, ansvarlige, status, utsettelse, interne notater, svarfrister og reglene for nye samtaler.
- **Teamkalender: round robin, spørsmål, betaling, video** (13 steg, ca. 8 min) – Fordel bookinger i teamet, still spørsmål, ta betalt ved booking, lag videolenker og bruk rutingskjemaer.
- **Prosjektplanlegging: prosjekter, tavle og Gantt** (15 steg, ca. 8 min) – Planlegg prosjekter med oppgaver, underoppgaver og avhengigheter – som liste, tavle, kalender eller Gantt-diagram.
- **Timeføring: tidtaker, timelister, fakturering** (14 steg, ca. 6 min) – Registrer tid med tidtaker eller i etterkant, godkjenn uker, analyser rapporter og lag fakturaer av dem.
- **Rapporter og dashbord** (11 steg, ca. 7 min) – Dashbord fra mal, periode og filtre, deling, utsending på e-post – og bygg egne rapporter.
- **Selskaper** (12 steg, ca. 6 min) – Selskapsliste med visninger, automatisk kobling via e-postdomene, selskapssiden med tilknytninger – og slå sammen duplikater.
- **Egne objekter og koblinger** (14 steg, ca. 7 min) – Egne posttyper som kjøretøy eller kontrakter: objektbygger, poster og koblinger med etiketter.
- **Egenskaper og grupper** (12 steg, ca. 5 min) – Egne felt for kontakter, selskaper, salgsmuligheter og egne objekter – i grupper, med type og hjelpetekst – og etikettene for koblinger.
- **Wiki: samle kunnskapen i teamet** (12 steg, ca. 7 min) – Sider i områder og nivåer, med live-kort fra CRM, sjekklister, kommentarer, historikk og delingslenke.
- **Teamchat: rask avklaring** (9 steg, ca. 6 min) – Kanaler, direktemeldinger og tråder – med kort fra CRM, kommandoer som /aufgabe og KI-agenten.
- **Living Boards: arbeidsplassen slik du vil ha den** (12 steg, ca. 7 min) – Sett sammen din egen startside av byggeklosser – ved å dra, eller ved å si til tavlen hva du vil se – med historikk og angre.
- **Sekvenser: kontakte nye kunder i flere trinn** (11 steg, ca. 7 min) – Fra din egen postkasse: e-poster, oppgaver og anrop med ventetider – og det stopper så snart noen svarer.
- **Salgsmål, duplikater og tilgang** (10 steg, ca. 8 min) – Mål og toppliste for teamet, ryddig sammenslåing av doble kontakter og hvem som ser hvilke poster.

### Markedsføring

- **Kampanjer og nyhetsbrev** (11 steg, ca. 7 min) – Nyhetsbrev på e-post eller SMS til tagger eller smarte lister – med testutsending og planlegging.
- **E-postmarkedsføring: segmenter, tester og leveringsdyktighet** (13 steg, ca. 8 min) – Ferdige maler, målgrupper etter atferd, A/B-tester, utsending på beste tidspunkt og leveringsdyktighet – for flere åpninger og mindre havning i søppelpost.
- **E-postdesigner** (10 steg, ca. 6 min) – Flotte e-poster med dra og slipp: seksjoner, blokker, forhåndsvisning på mobil, test-e-post.
- **Automatiseringer (arbeidsflyter)** (11 steg, ca. 8 min) – Utløser → handlinger: send e-poster automatisk, sett tagger, opprett oppgaver, vent, forgren.
- **Planlegger for sosiale medier** (5 steg, ca. 4 min) – Planlegg innlegg for Instagram, Facebook, LinkedIn og co. – i en månedskalender.
- **Videostudio** (8 steg, ca. 5 min) – KI-utvalgte shorts med undertekster fra lange videoer – sjekk, juster og legg dem inn i Planlegger for sosiale medier.
- **Attribusjon og annonsering** (9 steg, ca. 6 min) – Hvor leads og omsetning kommer fra – UTM, kampanjer, salgstrakter – pluss kostnad per lead og ROAS fra Meta/Google Ads.
- **Affiliates (partnerprogram)** (8 steg, ca. 5 min) – Partnere anbefaler deg med egen lenke – godkjenn og utbetal provisjonene.
- **Arbeidsflyter: finne og stille inn trinn** (12 steg, ca. 6 min) – Over 130 handlinger og over 140 utløsere: utvalg med søk og hjelp, skjemaer for hvert trinn, utløsere etter tema og filtre for hver utløser.
- **Arbeidsflyter: testing, versjoner og deling** (9 steg, ca. 5 min) – Test med eksempeldata, les loggen for hvert trinn, publiser utkast, hent tilbake versjoner og utveksle arbeidsflyter som JSON.
- **Leadscoring: MQL og SQL** (12 steg, ca. 7 min) – Poeng for passende egenskaper og aktivitet, terskler som MQL og SQL, poengforfall – og scoren på kontakten og i kontaktlisten.
- **Canvas: tegne, planlegge, utforme** (15 steg, ca. 8 min) – Uendelige tavler med former, piler, notater og design – med live-kort fra CRM, KI-tegning og samarbeid.
- **Annonser: Meta og Google** (15 steg, ca. 8 min) – Opprett, sjekk og styr kampanjer på Facebook, Instagram og Google direkte i HyperLevel – alt starter satt på pause, og penger brukes først etter at du har bekreftet.
- **Webinarer: automatisert påmelding og salg** (15 steg, ca. 8 min) – Spill av en video til fastsatt tid, samle påmeldinger, send påminnelser, vis spørsmål og tilbud – og se hvem som var med og hvor lenge.
- **Kommentar til DM på Instagram og Facebook** (9 steg, ca. 6 min) – Svar offentlig på et stikkord i en kommentar, send lenken privat og opprett kontakten.
- **«Motta webhook» i arbeidsflyter** (10 steg, ca. 6 min) – Ta imot data fra nettbutikker, Typeform og co. via webhook: hemmelig URL, testdata, feltkobling og signatur.

### Nettsteder, kurs og community

- **Bygge salgstrakter og nettsteder** (13 steg, ca. 8 min) – Landingssider og hele nettsteder av blokker – med direkte forhåndsvisning, SEO og eget domene.
- **Nettstedsbygger: maler, seksjoner og design** (9 steg, ca. 9 min) – Start fra en av 23 maler, dra inn seksjoner med kolonner, finpuss for mobil og nettbrett, og velg farger og topptekst én gang for hele nettstedet.
- **Samlinger, omdirigeringer, tilgjengelighet og statistikk** (9 steg, ca. 8 min) – Vedlikehold team, prosjekter eller produkter som samling, omdiriger gamle adresser, sjekk siden for universell utforming og se for hvert trinn hvor besøkende faller fra.
- **Skrive blogg** (6 steg, ca. 5 min) – Innlegg i Markdown med forsidebilde – utkast, planlagt eller publisert, med RSS og sitemap.
- **A/B-tester** (5 steg, ca. 5 min) – Test to versjoner av en side mot hverandre – med mål, fordeling og vinner med ett klikk.
- **Skjemaer og undersøkelser** (14 steg, ca. 8 min) – Bygg felt, send leads til CRM, start arbeidsflyter, bygg inn – også spørsmål for spørsmål, med poeng og ferdige maler.
- **Kurs og medlemsområde** (14 steg, ca. 9 min) – Nettkurs med egen video, moduler og leksjoner – tilgang via tagg, kjøp, arbeidsflyt eller manuelt. Læringsløp, kull, diskusjon og analyse.
- **Community** (15 steg, ca. 10 min) – Grupper med kanaler, innlegg, arrangementer, poeng og toppliste – med offentlig innmeldingsside, betalte nivåer, statistikk, utfordringer, live-samtaler og meldinger.
- **Quiz, oppgaver og sertifikater** (10 steg, ca. 8 min) – Test kunnskap, godkjenn oppgaver og utsted sertifikater med PDF og verifiseringsside.

### Omsetning

- **Fakturaer og tilbud** (15 steg, ca. 7 min) – Skriv en faktura, lås den, send den som PDF/XRechnung, registrer betalinger, krediter – i tråd med GoBD, med tilbud og abonnementer.
- **Produkter og kjøpslenker** (7 steg, ca. 5 min) – Opprett tjenester med priser – og selg dem med Stripe som kjøpsside /buy/…, med order bump og upsell.
- **Koble til Stripe og order bumps** (5 steg, ca. 5 min) – Nettbetaling med kort, SEPA, Apple/Google Pay – nøkler, webhook, testmodus, order bump og upsell.
- **Signere kontrakter på nett** (5 steg, ca. 4 min) – Maler med plassholdere, lenke for signering, kontrollsum og logg.
- **Enkel bokføring: bilag, posteringer, DATEV** (14 steg, ca. 8 min) – Samle bilag, klargjør posteringer, avstem banken og overlever alt til regnskapsføreren – uten å erstatte sertifisert programvare.
- **Lager og innkjøp** (11 steg, ca. 6 min) – Varer, beholdninger og lagersteder, minimumsbeholdning med varsel, bestillinger hos leverandører, varetelling og lagerverdi.
- **Gevinstkalkulator: Hva sitter du igjen med?** (15 steg, ca. 8 min) – Legg inn priser, antall kunder, kostnader og skatt og se med én gang hva som blir igjen etter alt – med tabell, nullpunkt, prognose og scenarioer.
- **Avdragsbetaling: kunder betaler i rater** (8 steg, ca. 5 min) – Knytt en avdragsplan til et produkt, tilby den på kjøpssiden og se hvor langt hver kunde har betalt.
- **Purrerutiner: mislykkede betalinger og forfalte fakturaer** (14 steg, ca. 8 min) – Fang opp mislykkede abonnementsbetalinger, følg opp forfalte fakturaer og la kundene administrere abonnementet selv.
- **SEPA: direkte belastning uten betalingsleverandør** (12 steg, ca. 7 min) – Hent inn fullmakter, krev inn ubetalte fakturaer med direkte belastning, registrer returnerte trekk og lag betalingsfiler for leverandører.
- **Tilbud: fra salgsmulighet til signatur** (11 steg, ca. 8 min) – Linjer på salgsmuligheten, et tilbud med valg og forskudd, signatur på nett og faktura.
- **Bokføring: Lexware Office og sevDesk** (6 steg, ca. 4 min) – Låste fakturaer går av seg selv til Lexware Office eller sevDesk, innbetalinger kommer tilbake – og vunne salgsmuligheter til Google Ads hvis du vil.

### Omdømme

- **Samle anmeldelser** (7 steg, ca. 4 min) – Send forespørsler om anmeldelser: 4–5★ går til Google, kritikk blir internt – pluss widget for nettstedet.
- **Google-bedriftsprofil** (5 steg, ca. 4 min) – Koble til profilen: alle anmeldelser, svar direkte, publiser Google-innlegg.

### Service og support

- **Saker: behandle kundehenvendelser** (14 steg, ca. 8 min) – Filtrer, bruk visninger, opprett en sak, svar eller noter, hold øye med SLA – og se teamets oversikt og arbeidsmengde.
- **Kunnskapsbase og hjelpesenter** (11 steg, ca. 6 min) – Skriv hjelpeartikler i kategorier, publiser dem og vis dem i det offentlige hjelpesenteret – også som forslag når du svarer.
- **Undersøkelser (CSAT og NPS) og helsescore** (9 steg, ca. 6 min) – Tilfredshet etter løste saker, anbefalingsvilje via NPS-undersøkelse og kundetrafikklyset fra alle signaler.
- **Sette opp service: SLA-er, team og tildeling** (12 steg, ca. 10 min) – SLA-mål og arbeidstid, sakspipelines, team og tildelingsregler, e-post → sak, svar, CSAT, portal og helsescore.

### KI

- **Analysere samtaler: sammendrag, oppgaver, scorecards** (9 steg, ca. 6 min) – Transkriber og analyser innspilte anrop og møteopptak: sammendrag, oppgaver, stemning, taleandel, fyllord – og vurder dem med scorecards.
- **Sette opp KI-assistenten** (10 steg, ca. 6 min) – Claude foreslår svar, oppsummerer og tar seg av chatten på nettstedet – med egen nøkkel og månedsgrense.
- **KI-telefonagent** (6 steg, ca. 5 min) – Claude tar imot anrop, booker avtaler, tar imot beskjeder og setter over.
- **Koble til KI-verktøy (Codex, ChatGPT, Claude)** (10 steg, ca. 5 min) – Codex, Claude Code, Cursor, ChatGPT og Claude.ai jobber direkte med HyperLevel – med egen nøkkel eller via innlogging (OAuth).
- **Claude-verktøy (MCP)** (5 steg, ca. 4 min, byrå) – Claude og co. jobber direkte med HyperLevel: kontakter, salgsmuligheter, innboks, bloggutkast, rapporter.
- **KI-agenten** (10 steg, ca. 5 min) – En KI-medarbeider på alle sider: søker, oppsummerer, oppretter og utfører oppgaver – med bekreftelse før endringer.
- **KI-leverandører (BYOK)** (8 steg, ca. 4 min) – Alle modeller med din egen nøkkel: OpenAI, Anthropic, Gemini, OpenRouter, Groq, lokale modeller, fal.ai, kie.ai og flere.
- **AI Studio: bygg apper i chatten (beta)** (5 steg, ca. 3 min) – Med din egen Claude-, OpenAI- eller OpenRouter-nøkkel kan du bygge små apper og nettsteder i chatten, sjekke dem i forhåndsvisningen og publisere dem på en egen adresse.
- **KI-studio: bilder, videoer og tale** (12 steg, ca. 5 min) – Lag bilder, videoer, musikk og tale med din egen KI-leverandør (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) – med hvilken som helst modell.
- **Verksted: få ønskene bygget** (15 steg, ca. 6 min) – Et ønske blir til en plan, og etter bekreftelsen din til et oppsett eller en egen plugin – først bare for deg.
- **Markedsplass: oppdage og installere plugins** (8 steg, ca. 4 min) – Plugins med kategorier, søk, direkte forhåndsvisning og vurderinger – installeres med en tydelig liste over tillatelser.
- **Stemme og talegjenkjenning** (10 steg, ca. 6 min) – Egen stemme for telefonagenten og KI-agenten, mikrofonknapp, talepost som tekst – med din leverandør (ElevenLabs, OpenAI, Deepgram, lokalt …).
- **Bygge arbeidsflyter med KI** (8 steg, ca. 5 min) – Beskriv et forløp med vanlige ord, sjekk forslaget og lagre det som utkast.

### Innstillinger og kanaler

- **Telefonmeny, tidsplaner og køer** (9 steg, ca. 7 min) – Møt innringere med en velkomstmelding, fordel dem med tastevalg, ta hensyn til åpningstider og helligdager, la det ringe i grupper og køer – og test forløpet på forhånd.
- **Kjøpe og tildele numre, og anrop etter kilde** (5 steg, ca. 6 min) – Kjøp og frigi telefonnumre hos Twilio, gi hvert nummer et mål, sporingsnumre per kampanje og poolnumre for nettstedet – med analyse av anropene etter kilde.
- **Koble til postkasse: Gmail og Outlook** (12 steg, ca. 5 min) – Koble til Gmail eller Outlook direkte: e-post i innboksen, svar fra HyperLevel i samme tråd, arkivering, etiketter, utkast og planlagt sending.
- **Rom-modus og XR: jobbe med blikk, klyp og briller** (9 steg, ca. 5 min) – Store trykkflater for Vision Pro, Quest og Android XR, fire sider ved siden av hverandre på brillenes kjempeskjerm – og tavler som svevende paneler i rommet.
- **Sikre kontoen din** (6 steg, ca. 4 min) – Passord, tofaktorinnlogging, innloggede enheter og lyst/mørkt.
- **Tilpasse utseendet** (11 steg, ca. 5 min) – Tema, aksentfarge, områdefarger, smal sidemeny, ikonpakke og hvilke områder som vises i menyen.
- **App og push-varsler** (5 steg, ca. 3 min) – Installer HyperLevel som app og få push om meldinger, nedetid på nettsteder, oppgaver og betalinger.
- **Innstillinger: det grunnleggende** (11 steg, ca. 7 min) – Selskapsdata, utsending av e-post og SMS, fakturaopplysninger, egne felt og tagger, API.
- **Samtykke og juss** (11 steg, ca. 8 min) – Innhent samtykke med dokumentasjon, cookie-banner, juridiske tekster og bestillingsside etter tysk rett – som utkast, ikke som juridisk rådgivning.
- **Kanaler: WhatsApp, Messenger, Instagram** (5 steg, ca. 5 min) – Koble til Meta-appen, så meldinger fra WhatsApp, Messenger og Instagram havner i innboksen.
- **Flere kanaler: Telegram, Discord, Slack, push** (7 steg, ca. 6 min) – Koble til Telegram-bot, Discord-community, Slack for teamet og nettleser-push til kontakter.
- **Telefoni og nettlesertelefon** (5 steg, ca. 6 min) – Koble til Twilio, viderekobling, arbeidstid, talepost – og ring fra nettleseren.
- **Nettstedschat** (5 steg, ca. 3 min) – Chatboble for alle nettsteder – meldinger havner i innboksen, og KI-assistenten kan svare hvis du vil.
- **Team og tilganger** (6 steg, ca. 4 min, byrå) – Opprett innlogginger for ansatte og kunder, gi tillatelser per område, tilbakestill 2FA.
- **Skykontoen din** (11 steg, ca. 5 min) – Bare for hostede kontoer: plan og fakturaer, team, forbruk, dataeksport og sletting av konto.
- **Flytting: fra det gamle verktøyet hit** (14 steg, ca. 7 min) – Ta med deg kontakter, salgsmuligheter, saker, prosjekter, wikisider, tabeller, skjemaer, avtaler og mer fra 24 verktøy – fra Mailchimp til sevDesk – med forhåndsvisning, prøvekjøring og angre.
- **Sjekke e-postlevering** (9 steg, ca. 5 min) – Sjekk SPF, DKIM, DMARC og MX for avsenderdomenet ditt og kopier de manglende DNS-oppføringene med veiledning på tysk – så kampanjene ikke havner i søppelposten.
- **Kunnskapshukommelse (Cognee)** (9 steg, ca. 5 min) – Still spørsmål til en kunnskapsgraf av wiki, notater, saker og co. – bare med det underkontoen din uttrykkelig deler, med sladding og sletting.
- **Integrasjonskatalog og apper** (7 steg, ca. 4 min) – Hva som er koblet til, og hva som ellers er mulig: alle integrasjoner med status, veiledning og direkte vei til oppsettet.
- **Composio: koble til 250+ apper** (9 steg, ca. 6 min) – Koble til Slack, HubSpot, Shopify, Google Sheets og co. via Composio, bruk dem i arbeidsflyter, motta app-hendelser og gi KI og MCP tilgang.
- **Nango: apper med egne OAuth-apper** (7 steg, ca. 5 min) – Koble til hundrevis av API-er via Nango – byrået setter opp én OAuth-app per leverandør én gang, underkontoene klikker bare «Koble til».
- **Eksterne MCP-servere som verktøy** (8 steg, ca. 6 min) – Koble til GitHub, Notion, Linear, Zapier og co. via MCP: godkjenn verktøy, bruk dem i arbeidsflyter og i KI-agenten, og gi dem videre til Claude og Codex.
- **Zapier, Make og n8n (REST-hooks)** (7 steg, ca. 5 min) – API-nøkkel per verktøy, umiddelbare utløsere via REST-hook, leveringslogg og API-referansen.
- **Flytting fra HubSpot** (8 steg, ca. 5 min) – Hent kontakter, selskaper, salgsmuligheter, notater, oppgaver, aktiviteter og saker fra HubSpot – med prøvekjøring og fremdrift.
- **App til mobilen og widgeter** (7 steg, ca. 4 min) – Installer og par Android-appen, administrer parede enheter, widgeter og varsler.
- **iPhone og iPad: HyperLevel som app** (9 steg, ca. 4 min) – Legg til på Hjem-skjermen, slå på varsler og tall på ikonet, iPad-visning og tastatursnarveier.

### Byrå og drift

- **Personale: ferie, fravær, ansatte** (13 steg, ca. 7 min) – Søk om og godkjenn ferie, teamkalender, ansattdata med beskyttede lønnsfelt og sjekklister for oppstart og avslutning.
- **Byråoversikt** (7 steg, ca. 5 min, byrå) – Alle prosjekter med nøkkeltall og nettstedsstatus, kontakter, salgsmuligheter, oppgaver og dokumenter på tvers av prosjekter.
- **Kunder og snapshots** (5 steg, ca. 4 min, byrå) – Nye kunder på sekunder: underkonto fra en startpakke, kundeinnlogging, egen merkevare.
- **SaaS-modus** (5 steg, ca. 5 min, byrå) – Selg underkontoer som abonnement: planer, påmeldingsside, grenser, betalinger via byråets Stripe.
- **Skydrift** (12 steg, ca. 7 min, byrå) – Drifte den hostede versjonen: nøkkeltall, kunder, priser, fair use, mislykkede betalinger, Stripe og juridiske tekster.
- **White label og domener** (7 steg, ca. 5 min, byrå) – Eget navn, logo, farge og app-domene – og domener for kundenes nettsteder.
- **Innlogging: SSO, passnøkler og regler** (7 steg, ca. 6 min, byrå) – Slik logger team og kunder inn: Google, Microsoft, GitHub, Apple, egen SSO-leverandør, passnøkler, e-postlenke – med regler for nye kontoer og 2FA.
- **Integrasjoner: OAuth, postkasser, Postiz** (5 steg, ca. 5 min, byrå) – Google-/Microsoft-apper for kalender og Google-profil, IMAP-synkronisering av postkasser og Planlegger for sosiale medier.
- **Todoist-synkronisering** (5 steg, ca. 3 min, byrå) – Synkroniser oppgavene i alle prosjekter med Todoist-kontoen din i begge retninger.
- **Supabase-speil** (5 steg, ca. 3 min, byrå) – Prosjekter, kontakter, salgsmuligheter, oppgaver, fakturaer og dokumenter løpende inn i din Supabase.
- **Drift: sikkerhetskopier, logg, driftsforstyrrelser** (6 steg, ca. 6 min, byrå) – Ta sikkerhetskopier, les loggen, sjekk serverressursene – og vit hva du gjør når et nettsted er nede.
- **Partnerlenker** (5 steg, ca. 2 min, byrå) – «Opprett konto»-lenker til leverandører: erstatt partnerlenker, slå dem av enkeltvis eller helt, og se klikk.
