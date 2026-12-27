[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · **Svenska** · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Handbok: Ta över företaget med HyperLevel

Den här handboken är den tryckta versionen av den kompletta guiden **”Ta över företaget”** från **Akademi** (menyalternativet *Akademi* i HyperLevel). I 14 kapitel leder den en efterträdare genom allt som behövs för att driva företaget – från säker åtkomst och de dagliga rutinerna till driften av servern. Sammanlagt tar det cirka 5 timmar; varje kapitel kan göras för sig och fortsättas senare.

> Gör helst kapitlen direkt i appen: där markerar rundturen varje fält och knapp, förklarar den och väntar tills du har provat. För övning kan Akademi vid behov skapa ett **övningsföretag** med påhittade kunder – där kan inget gå sönder och inget skickas.

**Innehåll**

1. [Åtkomst och säkerhet](#kapitel-1-åtkomst-och-säkerhet) – Lösenord, tvåfaktorsinloggning, enheter, vem som har åtkomst – och var inloggningsuppgifterna finns (aldrig i klartext).
2. [Byråöversikt](#kapitel-2-byråöversikt) – Projekt och kunder, projektväxlaren, Ctrl+K och varje projekts Claude-sessioner.
3. [Dagliga rutiner](#kapitel-3-dagliga-rutiner) – 15-minutersrundan varje morgon: inkorg (inklusive WhatsApp och samtal), uppgifter, möten, pipeline, ärenden – och din egen översikt.
4. [Kunder och projekt](#kapitel-4-kunder-och-projekt) – Kontakt- och företagsprofiler, egna objekt och egenskaper, projektprofil, webbplatsövervakning, dokument och Claude-artefakter.
5. [Marknadsföring](#kapitel-5-marknadsföring) – Kampanjer med e-postdesignern, Social planerare, arbetsflöden, attribution, affiliates, annonsering, leadpoängsättning och marknadsrapporter.
6. [Webbplatser och trattar](#kapitel-6-webbplatser-och-trattar) – Sidbyggare, blogg, A/B-tester, formulär, kalenderbokning och egna domäner.
7. [Kurser och community](#kapitel-7-kurser-och-community) – Onlinekurser, medlemsområde och community-grupper – åtkomst, moderering, medlemmar.
8. [Omsättning](#kapitel-8-omsättning) – Fakturor och offerter, Stripe, produkter och köplänkar, bokföring med Norman, avtal.
9. [Rykte](#kapitel-9-rykte) – Samla omdömen, anslut Google-profilen, svara på recensioner.
10. [Service och support](#kapitel-10-service-och-support) – Ärenden och SLA, tilldelning, supportbrevlåda, kunskapsbas, nöjdhet (CSAT/NPS) och riskkunder i hälsopoängen.
11. [AI](#kapitel-11-ai) – AI-assistent i inkorgen och chatten, AI-telefonagent och Claude-verktygen (MCP).
12. [Inställningar och integrationer](#kapitel-12-inställningar-och-integrationer) – Kanaler, telefoni, Stripe, integrationskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domäner, ögonblicksbilder.
13. [Drift](#kapitel-13-drift) – Säkerhetskopior, logg, den veckovisa rutinen för serverresurser och vad du gör när en webbplats ligger nere.
14. [Slutlig checklista](#kapitel-14-slutlig-checklista) – Bocka av allt: åtkomster, utskick, betalningar, säkerhetskopior, webbplatser, automatiseringar – sedan är företaget övertaget.

---

## Kapitel 1: Åtkomst och säkerhet

Lösenord, tvåfaktorsinloggning, enheter, vem som har åtkomst – och var inloggningsuppgifterna finns (aldrig i klartext). *(cirka 20 minuter)*

1. **Välkommen till överlämningen** – Den här guiden tar dig i 14 kapitel genom allt du behöver för att driva företaget med HyperLevel. Varje kapitel tar 10–35 minuter. Pausa när du vill med ✕ – i Akademin fortsätter du precis där du slutade.
2. **Grundregeln för inloggningsuppgifter** – Lösenord, API-nycklar och tokens hör hemma i en **lösenordshanterare** (t.ex. 1Password eller Bitwarden) – aldrig i anteckningar, mejl, chattar eller projektprofilen. HyperLevel visar aldrig sparade hemligheter igen, bara ”sparad”.
3. **Ditt lösenord** *(Inställningar → Mitt konto)* – Har du fått ditt lösenord av någon annan? Byt det då nu – långt, unikt, från lösenordshanteraren.
4. **Aktivera tvåfaktorsinloggning** – Med 2FA räcker inte längre ett stulet lösenord. Vid inloggning frågar HyperLevel även efter en sexsiffrig kod från din autentiseringsapp. – *Så här gör du:* Klicka på **Konfigurera 2FA**, skanna QR-koden med appen och ange koden.
5. **Spara reservkoderna** – När 2FA är aktiverat visas reservkoder. Spara dem i lösenordshanteraren eller skriv ut dem – de hjälper om du tappar bort mobilen.
6. **Inloggade enheter** – Vid en överlämning: logga ut alla andra enheter. Därefter är bara du inloggad.
7. **Vem har åtkomst?** *(Inställningar → Team)* – Radera konton för tidigare medarbetare och kontrollera vem som är **admin**. Varje admin bör ha den gröna 2FA-markeringen – annars ”Återställ 2FA” och låt dem konfigurera den på nytt.
8. **Överlämningsstatus** *(Akademi)* – Här ser du direkt vem som fortfarande saknar 2FA, vad som är konfigurerat och vad som saknas. Vi återkommer till det i slutet.
9. **Nycklar för Claude med flera** *(Byrå → API & MCP)* – Byrånycklar ger Claude (MCP) och andra program åtkomst. Radera okända eller gamla nycklar. Nya visas bara en gång – lägg dem direkt i lösenordshanteraren.
10. **Underkontots API-nycklar** *(Inställningar → API och webhooks)* – Samma sak för varje underkonto: radera det du inte känner igen. ”Senast använd” visar vad som fortfarande behövs.
11. **Konton utanför HyperLevel** – Lista alla konton som hör till företaget: domänleverantör, server (t.ex. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-postlåda. För varje konto gäller: inloggningen i lösenordshanteraren, 2FA på, aktuell faktura- och kontaktadress.

**Det här har du lärt dig:**

- Var inloggningsuppgifter hör hemma: i lösenordshanteraren, aldrig i anteckningar eller mejl
- Säkra ditt eget konto med 2FA och reservkoder
- Logga ut okända enheter
- Kontrollera konton, admins och nycklar

Mer om detta: [Funktioner: Säkerhet](../README.md#features)

---

## Kapitel 2: Byråöversikt

Projekt och kunder, projektväxlaren, Ctrl+K och varje projekts Claude-sessioner. *(cirka 15 minuter)*

1. **Alla projekt** *(Byrå → Projekt)* – Varje kort är ett projekt eller en kund (underkonto) – med status, webbplatsens tillgänglighet, öppna affärer, uppgifter och post. Ett klick tar dig in.
2. **Ditt projekt** *(Projekt)* – Varje projekt har en profil: vad det är, hur det går och var allt finns.
3. **Projektväxlare** – Uppe till vänster växlar du mellan projekten – med sökning. De senast använda ligger överst.
4. **Ctrl+K** – Kommandofältet hittar projekt, sidor, dokument och Claude-sessioner. – *Så här gör du:* Klicka på **Hoppa** eller tryck Ctrl+K.
5. **Prova** – Skriv namnet på ett projekt och tryck Enter. Esc stänger fältet.
6. **Claude-sessioner** – Många projekt har en Claude-session (claude.ai/code) där arbetet med projektet sker. Länken finns här och i Claude-knappen – så tar du även över den pågående utvecklingen.
7. **Dokument och artefakter** – Rapporter, koncept och Claude-artefakter för projektet. Läs igenom dem en gång när du tar över.
8. **Kunder** *(Byrå → Kunder)* – Alla kunder med kontakter, webbplatser och inloggningar. Här lägger du också till nya kunder.
9. **Över alla projekt** *(Byrå → Projekt)* – Kontakter, affärer, uppgifter och dokument finns även över alla projekt – praktiskt för överblicken på morgonen.
10. **Hjälpen finns alltid nära** – Har du kört fast på en sida? Klicka på **?** uppe till höger – där startar rätt rundtur.

**Det här har du lärt dig:**

- Hitta alla projekt och kunder
- Hoppa snabbt med projektväxlaren och Ctrl+K
- Var ett projekts Claude-sessioner och dokument finns
- Använda listor över alla projekt

Mer om detta: [Som byrå](../README.md#features)

---

## Kapitel 3: Dagliga rutiner

15-minutersrundan varje morgon: inkorg (inklusive WhatsApp och samtal), uppgifter, möten, pipeline, ärenden – och din egen översikt. *(cirka 20 minuter)*

1. **Morgonrundan** – Samma runda varje morgon, cirka 15 minuter: 1. översikt, 2. inkorg, 3. missade samtal, 4. uppgifter, 5. möten, 6. pipeline – och om ni har kundservice: 7. ärenden. Vid flera projekt: börja med byråöversikten.
2. **1. Översikt** *(Översikt)* – En blick räcker: nya kontakter, meddelanden, möten, omsättning. Ovanliga siffror? Kolla upp dem.
3. **2. Inkorgen: bara nytt** *(Konversationer)* – E-post, SMS, WhatsApp, Messenger, Instagram, chatt och samtal hamnar alla här. – *Så här gör du:* Klicka på **Ny**.
4. **Beta av** – Uppifrån och ner: öppna, svara eller spara som uppgift. Under ”Utkast” väntar svar från AI-assistenten och importerade mejlutkast på ditt godkännande.
5. **Svara** – Välj kanal längst ner i konversationen och skriv. För WhatsApp gäller 24-timmarsfönstret – därefter bara med mall.
6. **3. Missade samtal** *(Samtal)* – De som har ringt utan att nå någon – med röstmeddelande att lyssna på. – *Så här gör du:* Klicka på **Missade**.
7. **Ring tillbaka** – ”Ring tillbaka” ringer först upp dig (mobil eller webbläsare) och kopplar sedan samtalet.
8. **4. Uppgifter** *(Uppgifter)* – Vad förfaller i dag, vad är försenat (rött)? Bocka av det som är klart och skapa nya uppgifter med datum.
9. **5. Möten** *(Kalender)* – Kommande möten. Ange status efter ett möte (kom / uteblev) – det räknas i översikten och kan starta arbetsflöden.
10. **6. Pipeline** *(Affärer)* – Flytta affärer framåt, uppdatera värden och markera vunna och förlorade. En välskött pipeline är din omsättningsprognos.
11. **7. Ärenden** *(Ärenden)* – Har ni support: sortera på ”SLA först” och filtrera på ”Ej tilldelade” – det som är i farozonen kommer först. Mer i kapitlet ”Service och support”.
12. **Din morgonöversikt** *(Rapporter)* – Under **Rapporter** skapar du en översikt från en mall med ett klick (t.ex. ”Försäljning” eller ”Aktivitet”) – och får den skickad varje morgon med ”Via e-post”.
13. **Alla projekt på en gång** *(Byrå → Uppgifter)* – Vid flera projekt: Byrå → Uppgifter visar alla öppna uppgifter i alla projekt, försenade först.
14. **Tips: pushnotiser i mobilen** *(Inställningar → Mitt konto)* – Slå på pushaviseringar så slipper du titta hela tiden: nya meddelanden, uppgifter som förfaller, betalningar.

**Det här har du lärt dig:**

- Morgonrundans fasta ordning
- Beta av olästa meddelanden och missade samtal
- Ha koll på uppgifter och möten
- Sköta pipelinen
- Använda en egen översikt under Rapporter

Mer om detta: [Funktionerna i korthet](../README.md#features)

---

## Kapitel 4: Kunder och projekt

Kontakt- och företagsprofiler, egna objekt och egenskaper, projektprofil, webbplatsövervakning, dokument och Claude-artefakter. *(cirka 25 minuter)*

1. **Hitta en kund** *(Kontakter)* – Namn, e-post, telefon eller företag – sökningen hittar allt. – *Så här gör du:* Sök efter en kund, t.ex. ”Anna”.
2. **Öppna** – Ett klick på raden öppnar kontaktprofilen med alla uppgifter och historiken. – *Så här gör du:* Klicka på en kontakt.
3. **Profilen** – Alla uppgifter, anpassade fält, taggar, ”Stör ej” och åtgärder: ring, be om omdöme, skriv faktura.
4. **Historiken** – Allt som har hänt med kunden: meddelanden, möten, formulär, köp, anteckningar, uppgifter. Läs igenom allt en gång för viktiga kunder.
5. **Taggar** – Taggar styr nyhetsbrev, arbetsflöden och kursåtkomst. Ändra dem medvetet – en borttagen tagg kan till exempel ta bort åtkomsten till en kurs.
6. **Företag** *(Företag)* – Kontakter hör till företag – automatiskt via fältet ”Företag” eller e-postdomänen. Företagssidan visar alla kontakter, affärer, ärenden och uppgifter för ett företag.
7. **Dubbla företag** – Efter ett övertagande finns företag ofta dubbelt (”Muster GmbH” och ”Muster”). Sök på namnet och slå ihop dem på företagssidan med ”Slå ihop”.
8. **Egna objekt** *(Objekt)* – Finns det egna objekt som projekt, avtal eller fordon? De finns här och i sidofältet – med poster och länkar till kontakter och företag.
9. **Projektprofilen** *(Projekt)* – Vad är projektet, vilka mål, länkar och servrar har det? Håll profilen aktuell – den är företagets minne.
10. **Webbplatsövervakning** – Grönt = webbplatsen svarar. Den kontrolleras var 10:e minut. Ligger den nere får du en avisering.
11. **Lägg till webbplatsen** – Saknas adressen är även övervakningen av.
12. **Dokument och artefakter** – Koncept, rapporter och Claude-artefakter. Claude lägger rapporter direkt här via MCP-verktygen.
13. **Alla dokument** *(Byrå → Dokument)* – Alla dokument från alla projekt på ett ställe – går även att hitta med Ctrl+K.
14. **Egenskaper** *(Egenskaper)* – Saknar du en uppgift (t.ex. ”Avtalets slut”)? Under Egenskaper skapar du egna fält för kontakter, företag, affärer och egna objekt – i grupper och med hjälptext.

**Det här har du lärt dig:**

- Hitta en kund och se allt om den
- Använda taggar och anteckningar smart
- Företag, egna objekt och egenskaper
- Hålla projektprofilen aktuell
- Webbplatsövervakning, dokument och Claude-artefakter

Mer om detta: [Funktioner: Kontakter och projekt](../README.md#features)

---

## Kapitel 5: Marknadsföring

Kampanjer med e-postdesignern, Social planerare, arbetsflöden, attribution, affiliates, annonsering, leadpoängsättning och marknadsrapporter. *(cirka 30 minuter)*

1. **Vad är igång just nu?** – Titta först på vad som sker automatiskt när du tar över: aktiva arbetsflöden, schemalagda kampanjer och schemalagda inlägg i sociala medier. Förstå först, ändra sedan.
2. **Kampanjer** *(Kampanjer)* – Nyhetsbrev via e-post eller SMS. Schemalagda kampanjer skickas av sig själva – kontrollera att de fortfarande stämmer.
3. **Mallar och designer** – Inkorgen och alla arbetsflöden använder mallar. De utformas med e-postdesignern (egen rundtur).
4. **Automatiseringar** *(Automatiseringar)* – Arbetsflöden körs i bakgrunden – t.ex. välkomstmejl, påminnelser, ”Missat samtal → SMS”. Status ”aktiv” betyder att det verkligen körs.
5. **Kontrollera listan** – Öppna varje aktivt arbetsflöde en gång: utlösare, steg, historik. Pausa det ingen längre behöver i stället för att radera det.
6. **Social planerare** *(Social planerare)* – Schemalagda inlägg för Instagram, Facebook, LinkedIn med flera i en månadskalender.
7. **Varifrån kommer kunderna?** *(Attribution → Rapport)* – Attributionen visar leads, affärer och omsättning per källa, kampanj eller tratt – helt utan tredjepartsspårning.
8. **Reklam** – Är Meta- eller Google Ads anslutna: kostnad per lead och omsättning per annonskrona för varje kampanj. Då ser du vilken annons som lönar sig.
9. **Affiliates** *(Affiliates)* – Partner som rekommenderar dig får provision. En gång i månaden: godkänn och betala ut provisionerna.
10. **Leadpoängsättning** *(Leadpoängsättning)* – Poäng för passande egenskaper och aktivitet visar vem som är köpredo. Från en tröskel som MQL eller SQL kan ett arbetsflöde meddela försäljningen – kontrollera att regler och trösklar fortfarande stämmer.
11. **Marknadsöversikt** *(Rapporter → Mallar)* – Mallen ”Marknadsföring” visar nya leads, lead → affär, leads per källa och kampanjresultat – som egen översikt med ett klick.
12. **Fördjupa dig** – Varje område har en modulrundtur med övningar: Kampanjer, E-postdesigner, Arbetsflöden, ”Ta emot webhook”, Social planerare, Attribution, Affiliates, Leadpoängsättning och Rapporter.

**Det här har du lärt dig:**

- Vilka kampanjer och arbetsflöden som är igång
- Var nyhetsbrev och mallar utformas
- Schemalägga inlägg i sociala medier
- Varifrån kunderna kommer och vad annonseringen kostar
- Vilka leads som är köpredo (leadpoängsättning)

Mer om detta: [Attribution, affiliates och annonsering](growth.md)

---

## Kapitel 6: Webbplatser och trattar

Sidbyggare, blogg, A/B-tester, formulär, kalenderbokning och egna domäner. *(cirka 30 minuter)*

1. **Alla sidor** *(Trattar och webbplatser)* – Trattar (flöden som anmälan → tack) och hela webbplatser. Varje kort visar visningar och domän.
2. **Listan** – Öppna varje webbplats en gång och klicka på ”Live ↗”: ser allt rätt ut, stämmer den juridiska informationen och integritetspolicyn?
3. **Redigera** – Sidor består av block (hero, text, bild, formulär, kalender, FAQ, priser …) med liveförhandsvisning. Rundturen ”Trattar och webbplatser” visar det steg för steg.
4. **Blogg** – Varje webbplats har en blogg (fliken ”Blogg” i redigeraren). Inlägg kan schemaläggas och Claude kan skriva utkast.
5. **A/B-tester** – För varje sida kan du testa två versioner mot varandra (fliken ”A/B-test”) och publicera vinnaren med ett klick.
6. **Formulär** *(Formulär och enkäter)* – Formulär och enkäter skapar kontakter och startar arbetsflöden. Under ”Inskickat” ser du allt som har kommit in.
7. **Formulärlista** – Håll koll på det som skickas in: kommer inget längre kan ett formulär vara trasigt eller ha försvunnit från webbplatsen.
8. **Onlinebokning** *(Kalender)* – Kalendrar har en offentlig bokningssida. – *Så här gör du:* Klicka på **Kalender**.
9. **Bokningslänk** – Den här länken finns på webbplatser, i mejl och hos AI-telefonagenten. Ändra den inte lättvindigt.
10. **Domäner** *(Byrå → Domäner)* – Egna domäner: en A-post hos domänleverantören som pekar på servern, HTTPS kommer av sig själv. Viktigt: förnya domänerna i tid!

**Det här har du lärt dig:**

- Vilka webbplatser och trattar som finns och hur du redigerar dem
- Var bloggen och A/B-testerna finns
- Formulär och bokningssidor
- Så fungerar domäner

Mer om detta: [Blogg och kurser](courses.md)

---

## Kapitel 7: Kurser och community

Onlinekurser, medlemsområde och community-grupper – åtkomst, moderering, medlemmar. *(cirka 15 minuter)*

1. **Kurser** *(Kurser)* – Kurser med moduler och lektioner. Medlemmar lär sig i medlemsområdet utan lösenord – de får en inloggningslänk via e-post.
2. **Kurslista** – Status, lektioner, deltagare. Öppna en kurs för att se innehåll, deltagare och åtkomst.
3. **Medlemsområde** – Medlemsområdets adress och utseende. Utan fungerande e-postutskick kommer inga inloggningslänkar fram!
4. **Så får man åtkomst** – Via tagg (t.ex. kauf:kurs), vid köp av en produkt, via arbetsflöde eller manuellt. Tas taggen bort försvinner åtkomsten.
5. **Community** *(Community)* – Grupper med kanaler, inlägg, evenemang och topplista i medlemsområdet.
6. **Moderering** – Titta regelbundet efter anmälningar: dölj eller radera inlägg, eller blockera medlemmar. Inlägg som team skriver du i gruppen.

**Det här har du lärt dig:**

- Hur kurser är uppbyggda och hur medlemmar får åtkomst
- Medlemsområdet (inloggning via e-postlänk)
- Community-grupper och moderering

Mer om detta: [Community](community.md)

---

## Kapitel 8: Omsättning

Fakturor och offerter, Stripe, produkter och köplänkar, bokföring med Norman, avtal. *(cirka 30 minuter)*

1. **Fakturor** *(Fakturor och offerter)* – Överst: hur mycket som är obetalt och hur mycket som är betalt. En gång i veckan: följ upp det försenade.
2. **Listan** – Status per faktura. En blå **Norman**-märkning betyder att fakturan redan finns i bokföringen.
3. **Offerter och prenumerationer** – Kunden kan godkänna offerter online. Prenumerationer är fakturor som upprepas automatiskt – kontrollera om alla fortfarande ska löpa.
4. **Fakturauppgifter** *(Inställningar → Fakturor)* – Nummerserie, USt, betalningsvillkor – och mycket viktigt: bankuppgifter och skattenummer. Byts kontot, ändra det här.
5. **Stripe** *(Inställningar → Stripe)* – Med Stripe betalar kunder med kort, SEPA eller Apple/Google Pay. ”Live” betyder riktiga pengar, ”Testläge” gör det inte.
6. **Kontrollera webhooken** – Står det ”saknas” här bokförs betalningar inte automatiskt. Anvisningen finns direkt nedanför.
7. **Produkter och köplänkar** *(Produkter)* – Tjänster med priser. Med Stripe har varje produkt en köplänk (/buy/…), valfritt med order bump, merförsäljning och rabattkoder.
8. **Bokföring med Norman** – Claude överför betalda fakturor till Norman (bokföringen) via MCP-verktygen – inklusive underlag. Det sköts av Claude-sessionen eller din skatterådgivare. Kontrollera varje månad att alla fakturor har Norman-märkningen.
9. **Avtal** *(Avtal)* – Avtal från mallar, signerade online, med kontrollsumma och logg. Signerade avtal kan du när som helst skriva ut som PDF.

**Det här har du lärt dig:**

- Ha koll på obetalda och betalda fakturor
- Kontrollera fakturauppgifter och Stripe
- Produkter, köplänkar och prenumerationer
- Hur fakturor hamnar i bokföringen (Norman)
- Få avtal signerade online

Mer om detta: [Stripe och betalningar](stripe.md)

---

## Kapitel 9: Rykte

Samla omdömen, anslut Google-profilen, svara på recensioner. *(cirka 10 minuter)*

1. **Omdömen** *(Omdömen)* – Genomsnitt och fördelning. Målet: nya omdömen regelbundet – de är det starkaste säljargumentet.
2. **Förfrågningar** – Skicka en förfrågan efter varje avslutat uppdrag – helst automatiskt via arbetsflöde efter mötet.
3. **Google** – Nya Google-recensioner visas här. Svara på varje – även de dåliga, vänligt och sakligt.
4. **Widget** – Omdömeswidgeten visar bra omdömen på webbplatsen. Är den inbäddad? Kopiera annars koden och klistra in den på webbplatsen.
5. **Anslut Google-profilen** *(Inställningar → Omdömen)* – Med företagsprofilen ansluten svarar du direkt från HyperLevel och publicerar Google-inlägg.

**Det här har du lärt dig:**

- Skicka förfrågningar om omdömen
- Läsa och svara på Google-recensioner
- Omdömeswidgeten

Mer om detta: [Google-omdömen](self-hosting.md#google-reviews)

---

## Kapitel 10: Service och support

Ärenden och SLA, tilldelning, supportbrevlåda, kunskapsbas, nöjdhet (CSAT/NPS) och riskkunder i hälsopoängen. *(cirka 20 minuter)*

1. **Service i korthet** – Har företaget kundservice sker den via ärenden: varje förfrågan har ett nummer, en ansvarig och en tidsfrist. Ta först reda på följande vid ett övertagande: Vem hanterar ärendena – och vilka tidsfrister har kunderna lovats?
2. **Öppna ärenden** *(Ärenden)* – Filtrera på ”Ej tilldelade” och ”SLA: Överskriden”. Det som finns där är mest brådskande – fördela det först.
3. **Listan** – Ett klick öppnar ärendet med historik, svar, interna anteckningar, SLA och nöjdhet. Rundturen ”Ärenden” visar allt steg för steg.
4. **Översikt** *(Ärenden → Översikt)* – SLA-andelar, svars- och lösningstider, CSAT och NPS för de senaste veckorna – så ser du hur bra servicen går just nu.
5. **Beläggning** *(Ärenden → Beläggning)* – Vem har hur många öppna, brådskande och försenade ärenden? Är någon överbelastad eller slutar, omfördelar du här.
6. **SLA och tilldelning** *(Inställningar → Service)* – Vilka tidsfrister gäller per prioritet, och räknas bara kontorstid? Under ”Team och tilldelning” står det vem som får nya ärenden – kontrollera om tidigare medarbetare fortfarande finns i teamen.
7. **Supportbrevlåda** – Under ”E-post → ärende” står det vilka mejl som blir ärenden. Vidarebefordran hos e-postleverantören (t.ex. support@…) hör också hemma på listan över konton.
8. **Kunskapsbas** *(Kunskapsbas)* – Hjälpartiklar för det offentliga hjälpcentret – de hjälper även vid svar och AI-assistenten. Uppdatera inaktuella artiklar (priser, rutiner) först.
9. **Nöjdhet** *(Enkäter → Nöjdhet (CSAT))* – Efter varje löst ärende betygsätter kunden med 1–5 smileys. Läs de dåliga betygen från de senaste veckorna – och ring upp vid behov.
10. **Riskkunder** *(Kontakter)* – Hälsopoängen väger samman ärenden, omdömen, aktivitet, obetalda fakturor och affärer till ett trafikljus. Filtrera på ”kritisk” – de kunderna ringer du först efter överlämningen.

**Det här har du lärt dig:**

- Var kundförfrågningar hamnar och vem som hanterar dem
- Kontrollera SLA-frister, team och tilldelning
- Hålla kunskapsbasen och hjälpcentret aktuella
- Mäta nöjdhet och upptäcka riskkunder

Mer om detta: [Service: ärenden, SLA och mer](helpdesk.md)

---

## Kapitel 11: AI

AI-assistent i inkorgen och chatten, AI-telefonagent och Claude-verktygen (MCP). *(cirka 20 minuter)*

1. **AI-assistent** *(Inställningar → AI-assistent)* – Claude föreslår svar i inkorgen, sammanfattar och kan svara i webbplatsens chatt. Överst: på/av, modell, förbrukning.
2. **Nyckel och kostnader** – Anthropic-nyckeln går via företagets Anthropic-konto – kontrollera vem det tillhör och vart fakturan går.
3. **Hålla kunskapen aktuell** – Ändras priser, tjänster eller öppettider, uppdatera dem här – annars berättar assistenten inaktuella saker.
4. **I inkorgen** *(Konversationer)* – Förslagen visas bredvid konversationen. Inget skickas någonsin automatiskt.
5. **AI-telefonagent** *(Inställningar → Telefoni)* – Tar emot samtal, bokar möten och tar meddelanden. Efter varje samtal finns en sammanfattning på kontakten.
6. **Claude-verktyg (MCP)** *(Byrå → API & MCP)* – Via MCP arbetar Claude direkt med HyperLevel: kontakter, affärer, inkorg, bloggutkast, rapporter, bokföring. Varje ändring finns i loggen.
7. **Claude-sessioner** – Utveckling och större uppgifter sker i Claude-sessioner för varje projekt (Projekt → Claude-sessioner). Där ser du också vad som senast gjordes.

**Det här har du lärt dig:**

- Vad AI-assistenten får och inte får göra
- Hålla kunskap och gräns aktuella
- Så arbetar AI-telefonagenten
- Så arbetar Claude med företaget via MCP

Mer om detta: [AI-assistent](ai-assistant.md)

---

## Kapitel 12: Inställningar och integrationer

Kanaler, telefoni, Stripe, integrationskatalog, Zapier/Make/n8n, HubSpot-import, OAuth, Todoist, Supabase, Android-app, SaaS, white label, domäner, ögonblicksbilder. *(cirka 45 minuter, endast för byrån)*

1. **Ett ord om hemligheter** – För alla inställningar gäller: sparade lösenord, tokens och nycklar visas aldrig igen. Behöver du byta något anger du bara det nya – det gamla behövs inte.
2. **Företagsuppgifter** *(Inställningar → Företag)* – Namn, adress, telefon, e-post för teamaviseringar – oftast det första som ändras vid ett övertagande.
3. **E-postutskick** *(Inställningar → E-post och SMS)* – ”Spara bara” betyder att ingen e-post skickas. Kontrollera att SMTP är konfigurerat och skicka ett testmeddelande till dig själv.
4. **Kanaler** *(Inställningar → Kanaler)* – WhatsApp, Messenger och Instagram via Meta-appen. Tokens tillhör en systemanvändare i företagets Meta Business Manager.
5. **Telefoni** *(Inställningar → Telefoni)* – Twilio-konto och nummer, vidarekoppling, röstbrevlåda, webbläsartelefon och AI-telefonagent.
6. **Stripe** *(Inställningar → Stripe)* – Underkontots Stripe-konto. Åtkomsten till Stripes instrumentpanel hör hemma i lösenordshanteraren.
7. **Integrationskatalog** *(Appar)* – Katalogen visar för varje underkonto vilka integrationer som är konfigurerade, ofullständiga eller öppna – med direkt väg till inställningen. Perfekt som checklista vid övertagandet.
8. **Zapier, Make och n8n** *(Inställningar → API och webhooks)* – Vilka automationsverktyg är kopplade till systemet? Varje prenumeration visar källa och senaste svar. Pausa det okända – och ta reda på vem som äger Zapier-, Make- eller n8n-kontot.
9. **Flytt från HubSpot** *(Inställningar → Import)* – Kommer företaget från HubSpot (eller GoHighLevel)? Här hämtar du över datan – med testkörning och möjlighet att köra flera gånger. Koppla sedan från HubSpot-token igen.
10. **Google och Microsoft** *(Byrå → Integrationer)* – Byråns OAuth-appar för kalendersynkronisering och Google-profil. De tillhör företagets Google Cloud- respektive Microsoft-konto.
11. **E-postlådor** – IMAP-synkronisering av e-postlådorna med regler för vilket mejl som hamnar i vilket projekt.
12. **Todoist** – Synkronisering av uppgifter med Todoist – körs med det Todoist-konto vars token är sparad här. Vid byte: ange den nya token.
13. **Supabase-spegel** – Speglar data till en Supabase-databas för andra projekt. Används den inte? Låt den bara vara av.
14. **App för mobilen** *(Inställningar → Mitt konto)* – Android-appen ger dig inkorg, uppgifter, siffror och widgetar i mobilen (QR-kod under ”Hämta appen”, parkopplade mobiler under ”Enheter (app)” – logga ut okända). På iPhone och iPad körs HyperLevel som webbapp från hemskärmen, med aviseringar och siffra på ikonen.
15. **SaaS-läge** *(Byrå → SaaS)* – Säljer HyperLevel till kunder som prenumeration – med byråns egen Stripe. Kontrollera de löpande kundprenumerationerna.
16. **White label** *(Byrå → White label)* – Namn, logotyp, färg, inloggningstexter och **support-e-post** – den bör du ändra till din egen när du tar över.
17. **Domäner** *(Byrå → Domäner)* – Alla domäner med status. Själva domänerna finns hos domänleverantören – lägg in utgångsdatumen i kalendern!
18. **Ögonblicksbilder** *(Byrå → Ögonblicksbilder)* – Startpaket för nya kunder. Exportera dina viktigaste ögonblicksbilder en gång som fil – det säkerhetskopierar även dina mallar.

**Det här har du lärt dig:**

- Vilka integrationer som finns och var de konfigureras
- Att hemligheter aldrig visas igen – bara ersätts
- Kontrollera automationsverktyg, importer och parkopplade mobiler
- Byråövergripande inställningar: white label, domäner, SaaS, ögonblicksbilder

Mer om detta: [Drift och integrationer](self-hosting.md)

---

## Kapitel 13: Drift

Säkerhetskopior, logg, den veckovisa rutinen för serverresurser och vad du gör när en webbplats ligger nere. *(cirka 20 minuter, endast för byrån)*

1. **Säkerhetskopior** *(Inställningar → Underkonton)* – Automatiskt varje dag, de 14 senaste sparas på servern. Ladda ner en nu och förvara den på ett andra ställe – upprepa varje månad. – *Så här gör du:* Klicka på **Ladda ner nu**.
2. **Vad säkerhetskopian innehåller** – Hela databasen (alla underkonton, kontakter, fakturor …). Bilder och uppladdningar finns dessutom i serverns datamapp – dem säkerhetskopierar serverleverantören också.
3. **Loggen** *(Byrå → Logg)* – Varje ändring med tid, person och väg (gränssnitt, API, MCP). Om något har ändrats ”av sig självt” hittar du orsaken här.
4. **Veckorutin för servern** – En gång i veckan (10 minuter): 1) Är den senaste säkerhetskopian från i dag? 2) Är alla webbplatser gröna? 3) Titta på CPU, arbetsminne och lagringsutrymme i serverpanelen (t.ex. Hostinger → VPS) – över 80 % lagring betyder: rensa gamla säkerhetskopior/loggar eller uppgradera abonnemanget. 4) Finns det varningar från domän- eller serverleverantören?
5. **Webbplatsen nere – steg 1** *(Byrå → Projekt)* – En röd punkt betyder att webbplatsen inte svarar. Öppna den själv i webbläsaren (även på mobilen utan wifi) – kanske var det bara tillfälligt.
6. **Webbplatsen nere – steg 2** – Fortsätter det: kontrollera hos domänleverantören att domänen är betald och att A-posten pekar på servern. Kontrollera sedan i serverpanelen att servern körs – starta om den vid behov.
7. **Webbplatsen nere – steg 3** – Hjälper inte det: öppna projektets Claude-session (Ctrl+K → ”Claude: …”) och beskriv vad du ser. Informera kunderna kort – ärligt och med en tidsuppskattning.
8. **Larm till mobilen** *(Inställningar → Mitt konto)* – Med push får du genast veta när en webbplats ligger nere – och när den fungerar igen.
9. **Uppdateringar** – Nya versioner av HyperLevel installeras av en utvecklare eller av Claude (se Claude-sessionen). Skapa alltid en säkerhetskopia först. Databasändringar körs automatiskt vid start.

**Det här har du lärt dig:**

- Ladda ner säkerhetskopior och förvara dem säkert
- Se i loggen vem som har ändrat vad
- Veckorutinen för servern
- Krisplanen när en webbplats ligger nere

Mer om detta: [Säkerhetskopia](backups.md)

---

## Kapitel 14: Slutlig checklista

Bocka av allt: åtkomster, utskick, betalningar, säkerhetskopior, webbplatser, automatiseringar – sedan är företaget övertaget. *(cirka 15 minuter, endast för byrån)*

1. **Överlämningens status** *(Akademi)* – Gå igenom de öppna punkterna uppifrån och ner. Varje punkt har en länk dit där den åtgärdas.
2. **☐ Åtkomster** – Alla lösenord i lösenordshanteraren, 2FA för alla admins, gamla konton, nycklar och okända mobiler (appens enheter) borttagna, konton hos domän-, server-, betalnings- och AI-leverantörer överflyttade till dig.
3. **☐ Utskick** – E-postutskick konfigurerat och kontrollerat med ett testmeddelande, liksom SMS/WhatsApp om de används.
4. **☐ Pengar** – Bankuppgifter och skattenummer på fakturorna stämmer, Stripe-webhooken är konfigurerad, prenumerationerna kontrollerade och bokföringen (Norman) uppdaterad.
5. **☐ Säker drift** – En säkerhetskopia finns på annan plats, alla webbplatser är gröna, domänerna förnyade och veckorutinen för servern finns i kalendern.
6. **☐ Automatik** – Du känner till alla aktiva arbetsflöden, schemalagda kampanjer/inlägg, rapporter via e-post och prenumerationerna för Zapier, Make eller n8n. Det som inte längre ska gälla är pausat.
7. **☐ Service** – Öppna ärenden är fördelade, SLA-mål och team stämmer, supportbrevlådan vidarebefordrar till HyperLevel och hjälpartiklarna är aktuella.
8. **☐ Kunder och team** – Support-e-post och avsändare ändrade till dig, teamet informerat, de viktigaste kunderna kontaktade personligen.
9. **Handboken** *(Akademi → Handbok)* – Skriv ut handboken eller spara den som PDF – till pärmen på kontoret.
10. **Klart!** *(Akademi)* – Du har tagit över företaget. 🎉 Modulrundturerna finns kvar att slå upp i – och **?** uppe till höger hjälper dig på varje sida.

**Det här har du lärt dig:**

- Alla åtkomster är dina och säkrade
- Utskick, betalningar och säkerhetskopior fungerar
- Du vet vad som sker automatiskt och var du tittar
- Handboken ligger utskriven och klar

Mer om detta: [Handbok](handbook.md)

---

## Bilaga: Alla modulrundturer

Utöver den kompletta guiden finns en kort rundtur (5–15 steg) för varje område. Du hittar dem i Akademi eller via **?** uppe till höger på varje sida.

### Kom igång

- **Så hittar du rätt** (10 steg, cirka 5 min) – Meny, projektväxlare, sökning, Ctrl+K och ”?” – gränssnittet på fem minuter.
- **Akademin och övningsföretaget** (7 steg, cirka 4 min) – Komplett guide, modulrundturer, märken, överlämningens status och handboken.
- **Ångra, historik och papperskorg** (8 steg, cirka 3 min) – Varje ändring går att ångra: meddelandet efter ändringen, Ctrl+Z, historik och papperskorg.
- **Felanmälan och önskelista** (15 steg, cirka 4 min) – Anmäl ett fel med skärmbild, läs svaren under ”Mina anmälningar” och rösta på nya funktioner.

### Kurs: Driv ditt företag

- **Företagsstart: varumärke, team, behörigheter, skatteuppgifter** (6 steg, cirka 15 min) – Företagsuppgifter, logotyp och färger, skatte- och fakturauppgifter, teamet med rätt behörigheter – grunden för allt annat.
- **Försäljning: pipeline, leadpoängsättning, sekvenser, offerter** (6 steg, cirka 15 min) – Från intressent till kund: en pipeline som passar din säljprocess, leadpoängsättning, personliga sekvenser och offerter med underskrift.
- **Marknadsföring: trattar, formulär, e-post, sociala medier, attribution** (6 steg, cirka 15 min) – Landningssida och väntelista, formulär med dubbel opt-in, nyhetsbrev, Social planerare och frågan om vilken kanal som faktiskt ger kunder.
- **Kundservice: inkorg, helpdesk, SLA, kunskapsbas** (6 steg, cirka 15 min) – Alla kanaler i en inkorg, ärenden med SLA och en kunskapsbas som besvarar frågor innan de ställs.
- **Ekonomi: fakturor, SEPA, kravhantering, DATEV, vinstkalkylator** (6 steg, cirka 20 min) – Fakturor med XRechnung/ZUGFeRD, autogiro via SEPA, automatisk kravhantering, DATEV-export, enkel bokföring och vinstkalkylatorn för dina priser.
- **Projekt och tid** (6 steg, cirka 10 min) – Uppgifter, projekt, återkommande rutiner och tidrapportering – så att färdplanen och din vecka inte bara finns i huvudet.
- **AI-medarbetare och automatisering** (6 steg, cirka 15 min) – Arbetsflöden som tar hand om rutinerna och AI-agenter med tydliga gränser: utkast, godkännanden, logg – inget når kunden oprövat.
- **Nyckeltal och veckorutin** (6 steg, cirka 15 min) – VD-cockpiten med MRR, ARR, provperioder, konvertering, uppsägningar, källor och SLA – och en veckoavstämning på 30 minuter.
- **Dataskydd och regelefterlevnad: GDPR, personuppgiftsbiträdesavtal, lagring, GoBD** (6 steg, cirka 15 min) – Samtycken med bevis, personuppgiftsbehandling, gallringsfrister och oföränderliga underlag – vad appen sköter och vad du själv måste ordna.
- **Skala upp: team, roller, ögonblicksbilder, byråläge** (6 steg, cirka 15 min, byrå) – När det växer: roller i stället för enskilda rättigheter, mallar i stället för handarbete, byråläge för partner – och när du ska anställa i stället för att automatisera.

### Kunder och daglig verksamhet

- **Läsa av översikten** (7 steg, cirka 3 min) – Nyckeltal, nya kontakter, möten, pipeline och leadkällor i en blick.
- **Projektprofil och webbplatsövervakning** (11 steg, cirka 5 min) – Status, webbplatskontroll var 10:e minut, mål, dokument, Claude-sessioner och serveranteckningar per projekt.
- **Inkorg: alla meddelanden på ett ställe** (7 steg, cirka 5 min) – E-post, SMS, chatt, WhatsApp, Messenger, Instagram och samtal – läs, filtrera, svara.
- **Samtal och webbläsartelefon** (7 steg, cirka 4 min) – Samtalslista, missade samtal, röstmeddelanden, ringa tillbaka och ringa direkt i webbläsaren.
- **Kalender och onlinebokning** (9 steg, cirka 6 min) – Se möten, skapa kalendrar med bokningssida, ställa in tillgänglighet och påminnelser.
- **Kalendersynkronisering med Google och Outlook** (7 steg, cirka 4 min) – Anslut din egen Google- eller Outlook-kalender så att inget dubbelbokas.
- **Hantera kontakter** (13 steg, cirka 7 min) – Sök, filtrera, skapa, sätt taggar, läs historiken, importera och exportera.
- **Pipeline och affärer** (10 steg, cirka 5 min) – Dra affärer som kort genom faserna, håll värdena aktuella, markera vunna/förlorade.
- **Uppgifter** (7 steg, cirka 3 min) – Skapa att göra-punkter, ge dem ett förfallodatum och bocka av dem – även på kontakten.
- **Power dialer: beta av samtalslistor** (7 steg, cirka 6 min) – Gör en samtalslista av smarta listor eller taggar, ring kontakt efter kontakt, notera resultatet och boka återuppringningar – medan samtycke, ”Stör ej” och ringtider följs automatiskt.
- **Teaminkorg: tilldela, snooza, anteckna** (13 steg, cirka 7 min) – Vem gör vad: vyer, ansvariga, status, snoozning, interna anteckningar, svarsfrister och reglerna för nya konversationer.
- **Teamkalender: round robin, frågor, betalning, video** (13 steg, cirka 8 min) – Fördela bokningar i teamet, ställ frågor, ta betalt vid bokningen, skapa videolänkar och använd routingformulär.
- **Projektplanering: projekt, tavla och Gantt** (15 steg, cirka 8 min) – Planera projekt med uppgifter, deluppgifter och beroenden – som lista, tavla, kalender eller Gantt-schema.
- **Tidrapportering: timer, veckorapport, fakturering** (14 steg, cirka 6 min) – Registrera tid med timer eller i efterhand, godkänn veckor, analysera rapporter och gör fakturor av dem.
- **Rapporter och översikter** (11 steg, cirka 7 min) – Översikt från mall, period och filter, delning, utskick via e-post – och egna rapporter.
- **Företag** (12 steg, cirka 6 min) – Företagslista med vyer, automatisk koppling via e-postdomän, företagssidan med länkar – och sammanslagning av dubbletter.
- **Egna objekt och kopplingar** (14 steg, cirka 7 min) – Egna posttyper som fordon eller avtal: objektbyggare, poster och kopplingar med etiketter.
- **Egenskaper och grupper** (12 steg, cirka 5 min) – Anpassade fält för kontakter, företag, affärer och egna objekt – i grupper, med typ och hjälptext – och etiketterna för kopplingar.
- **Wiki: samla kunskapen i teamet** (12 steg, cirka 7 min) – Sidor i områden och nivåer, med livekort från CRM, checklistor, kommentarer, historik och delningslänk.
- **Teamchatt: snabb avstämning** (9 steg, cirka 6 min) – Kanaler, direktmeddelanden och trådar – med kort från CRM, kommandon som /aufgabe och AI-agenten.
- **Living Boards: din arbetsplats så som du vill ha den** (12 steg, cirka 7 min) – Bygg ihop en egen startsida av byggblock – genom att dra eller genom att säga till tavlan vad du vill se – med historik och ångra.
- **Sekvenser: nå nya kunder i flera steg** (11 steg, cirka 7 min) – Från din egen e-postlåda: mejl, uppgifter och samtal med väntetider – och det tar slut så fort någon svarar.
- **Mål, dubbletter och åtkomst** (10 steg, cirka 8 min) – Mål och topplista för teamet, slå ihop dubbla kontakter snyggt och bestäm vem som ser vilka poster.

### Marknadsföring

- **Kampanjer och nyhetsbrev** (11 steg, cirka 7 min) – Nyhetsbrev via e-post eller SMS till taggar eller smarta listor – med testutskick och schemaläggning.
- **E-postmarknadsföring: segment, tester och leveransförmåga** (13 steg, cirka 8 min) – Färdiga mallar, målgrupper efter beteende, A/B-tester, utskick vid bästa tidpunkt och leveransförmåga – för fler öppningar och mindre skräppost.
- **E-postdesigner** (10 steg, cirka 6 min) – Snygga mejl med dra och släpp: avsnitt, block, förhandsvisning i mobilen, testmejl.
- **Automatiseringar (arbetsflöden)** (11 steg, cirka 8 min) – Utlösare → åtgärder: skicka mejl automatiskt, sätt taggar, skapa uppgifter, vänta, förgrena.
- **Social planerare** (5 steg, cirka 4 min) – Schemalägg inlägg för Instagram, Facebook, LinkedIn med flera – i en månadskalender.
- **Videostudio** (8 steg, cirka 5 min) – AI-valda shorts med undertexter ur långa videor – granska, justera och schemalägg i Social planerare.
- **Attribution och annonsering** (9 steg, cirka 6 min) – Varifrån leads och omsättning kommer – UTM, kampanjer, trattar – plus kostnad per lead och ROAS från Meta/Google Ads.
- **Affiliates (partnerprogram)** (8 steg, cirka 5 min) – Partner rekommenderar dig med en egen länk – godkänn och betala ut provisioner.
- **Arbetsflöden: hitta och ställa in steg** (12 steg, cirka 6 min) – Över 130 åtgärder och över 140 utlösare: väljare med sökning och hjälp, formulär för varje steg, utlösare efter ämne och filter för varje utlösare.
- **Arbetsflöden: testning, versioner och delning** (9 steg, cirka 5 min) – Testa med exempeldata, läs loggen för varje steg, publicera utkast, återställ versioner och utbyt arbetsflöden som JSON.
- **Leadpoängsättning: MQL och SQL** (12 steg, cirka 7 min) – Poäng för passande egenskaper och aktivitet, trösklar som MQL och SQL, avtagande – och poängen på kontakten och i kontaktlistan.
- **Canvas: rita, planera, designa** (15 steg, cirka 8 min) – Oändliga tavlor med former, pilar, anteckningar och designer – med livekort från CRM, AI-ritning och samarbete.
- **Annonser: Meta och Google** (15 steg, cirka 8 min) – Skapa, granska och styr kampanjer på Facebook, Instagram och Google direkt i HyperLevel – allt startar pausat och pengar går först efter din bekräftelse.
- **Webbinarier: automatisk anmälan och försäljning** (15 steg, cirka 8 min) – Spela upp en video vid en tidpunkt, samla in anmälningar, påminn, visa frågor och erbjudande – och se vem som var med och hur länge.
- **Kommentar-till-DM på Instagram och Facebook** (9 steg, cirka 6 min) – Svara offentligt på ett nyckelord i en kommentar, skicka länken privat och skapa kontakten.
- **”Ta emot webhook” i arbetsflöden** (10 steg, cirka 6 min) – Ta emot data från butiker, Typeform med flera via webhook: hemlig URL, testdata, fältmappning och signatur.

### Webbplatser, kurser och community

- **Bygga trattar och webbplatser** (13 steg, cirka 8 min) – Landningssidor och hela webbplatser av block – med liveförhandsvisning, SEO och egen domän.
- **Webbplatsbyggaren: mallar, avsnitt och design** (9 steg, cirka 9 min) – Utgå från en av 23 mallar, dra in avsnitt med kolumner, finjustera för mobil och surfplatta, ställ in färger och sidhuvud en gång för hela webbplatsen.
- **Samlingar, omdirigeringar, tillgänglighet och statistik** (9 steg, cirka 8 min) – Sköt team, projekt eller produkter som samling, omdirigera gamla adresser, kontrollera sidans tillgänglighet och se för varje steg var besökare hoppar av.
- **Skriva bloggen** (6 steg, cirka 5 min) – Inlägg i Markdown med omslagsbild – utkast, schemalagd eller publicerad, med RSS och sitemap.
- **A/B-tester** (5 steg, cirka 5 min) – Testa två versioner av en sida mot varandra – med mål, fördelning och vinnare med ett klick.
- **Formulär och enkäter** (14 steg, cirka 8 min) – Bygg fält, skicka leads till CRM, starta arbetsflöden, bädda in – även fråga för fråga, med poäng och färdiga mallar.
- **Kurser och medlemsområde** (14 steg, cirka 9 min) – Onlinekurser med egen video, moduler och lektioner – åtkomst via tagg, köp, arbetsflöde eller manuellt; lärstigar, kohorter, diskussion och analys.
- **Community** (15 steg, cirka 10 min) – Grupper med kanaler, inlägg, evenemang, poäng och topplista – med offentlig anslutningssida, betalnivåer, statistik, utmaningar, livesamtal och meddelanden.
- **Quiz, uppgifter och certifikat** (10 steg, cirka 8 min) – Testa kunskaper, bedöm uppgifter och utfärda certifikat med PDF och verifieringssida.

### Omsättning

- **Fakturor och offerter** (15 steg, cirka 7 min) – Skriv faktura, lås den, skicka som PDF/XRechnung, registrera betalningar, makulera – enligt GoBD, med offerter och prenumerationer.
- **Produkter och köplänkar** (7 steg, cirka 5 min) – Skapa tjänster med priser – och sälj dem med Stripe som köpsida /buy/…, inklusive order bump och merförsäljning.
- **Ansluta Stripe och order bumps** (5 steg, cirka 5 min) – Onlinebetalning med kort, SEPA, Apple/Google Pay – nycklar, webhook, testläge, order bump och merförsäljning.
- **Signera avtal online** (5 steg, cirka 4 min) – Mallar med platshållare, länk för signering, kontrollsumma och logg.
- **Enkel bokföring: underlag, bokningsposter, DATEV** (14 steg, cirka 8 min) – Samla underlag, förbered bokningsposter, stäm av banken och lämna allt till skatterådgivaren – utan att ersätta certifierad programvara.
- **Lager och inköp** (11 steg, cirka 6 min) – Artiklar, lagersaldon och lagerplatser, minimilager med varning, beställningar hos leverantör, inventering och lagervärdering.
- **Vinstkalkylator: vad blir över?** (15 steg, cirka 8 min) – Fyll i priser, antal kunder, kostnader och skatter och se direkt vad som blir över efter allt – med tabell, break-even, prognos och scenarier.
- **Delbetalning: kunder betalar i omgångar** (8 steg, cirka 5 min) – Koppla en delbetalningsplan till en produkt, erbjud den på köpsidan och se hur långt var och en har betalat.
- **Kravhantering: uteblivna betalningar och försenade fakturor** (14 steg, cirka 8 min) – Fånga upp misslyckade prenumerationsbetalningar, följ upp försenade fakturor och låt kunderna sköta sin prenumeration själva.
- **SEPA: autogiro utan betalleverantör** (12 steg, cirka 7 min) – Inhämta medgivanden, dra obetalda fakturor via autogiro, registrera returnerade dragningar och skapa betalfiler till leverantörer.
- **Offerter: från affär till underskrift** (11 steg, cirka 8 min) – Rader på affären, en offert med alternativ och handpenning, underskrift online och faktura.
- **Bokföring: Lexware Office och sevDesk** (6 steg, cirka 4 min) – Låsta fakturor går av sig själva till Lexware Office eller sevDesk, inbetalningar kommer tillbaka – och vunna affärer går till Google Ads om du vill.

### Rykte

- **Samla omdömen** (7 steg, cirka 4 min) – Skicka förfrågningar om omdömen: 4–5★ går till Google, kritik stannar internt – plus en widget för webbplatsen.
- **Google Företagsprofil** (5 steg, cirka 4 min) – Anslut profilen: alla recensioner, svara direkt, publicera Google-inlägg.

### Service och support

- **Ärenden: hantera kundförfrågningar** (14 steg, cirka 8 min) – Filtrera, vyer, skapa ett ärende, svara eller anteckna, ha koll på SLA – samt teamets översikt och arbetsbelastning.
- **Kunskapsbas och hjälpcenter** (11 steg, cirka 6 min) – Skriv hjälpartiklar i kategorier, publicera dem och visa dem i det offentliga hjälpcentret – även som förslag när du svarar.
- **Enkäter (CSAT och NPS) och hälsopoäng** (9 steg, cirka 6 min) – Nöjdhet efter lösta ärenden, rekommendationsvilja via NPS-enkät och kundtrafikljuset byggt på alla signaler.
- **Konfigurera service: SLA, team och tilldelning** (12 steg, cirka 10 min) – SLA-mål och kontorstider, ärendepipelines, team och tilldelningsregler, e-post → ärende, svar, CSAT, portal och hälsopoäng.

### AI

- **Analysera samtal: sammanfattning, uppgifter, scorecards** (9 steg, cirka 6 min) – Transkribera och analysera inspelade samtal och mötesinspelningar: sammanfattning, uppgifter, stämning, talandel, utfyllnadsord – och bedöm med scorecards.
- **Konfigurera AI-assistenten** (10 steg, cirka 6 min) – Claude föreslår svar, sammanfattar och sköter webbplatsens chatt – med egen nyckel och månadsgräns.
- **AI-telefonagent** (6 steg, cirka 5 min) – Claude tar emot samtal, bokar möten, tar meddelanden och kopplar vidare.
- **Ansluta AI-verktyg (Codex, ChatGPT, Claude)** (10 steg, cirka 5 min) – Codex, Claude Code, Cursor, ChatGPT och Claude.ai arbetar direkt med HyperLevel – med egen nyckel eller via inloggning (OAuth).
- **Claude-verktyg (MCP)** (5 steg, cirka 4 min, byrå) – Claude med flera arbetar direkt med HyperLevel: kontakter, affärer, inkorg, bloggutkast, rapporter.
- **AI-agenten** (10 steg, cirka 5 min) – En AI-medarbetare på varje sida: söker, sammanfattar, skapar och utför uppgifter – med bekräftelse före ändringar.
- **AI-leverantörer (BYOK)** (8 steg, cirka 4 min) – Valfri modell med din egen nyckel: OpenAI, Anthropic, Gemini, OpenRouter, Groq, lokala modeller, fal.ai, kie.ai med mera.
- **AI Studio: bygg appar i chatten (beta)** (5 steg, cirka 3 min) – Bygg små appar och webbplatser i chatten med din egen Claude-, OpenAI- eller OpenRouter-nyckel, kontrollera dem i förhandsvisningen och publicera på en egen adress.
- **AI-studio: bilder, videor och röst** (12 steg, cirka 5 min) – Skapa bilder, videor, musik och tal med din egen AI-leverantör (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) – med valfri modell.
- **Verkstad: få önskemål byggda** (15 steg, cirka 6 min) – Ett önskemål blir en plan och efter din bekräftelse en konfiguration eller ett eget plugin – först bara för dig.
- **Marknadsplats: upptäcka och installera plugins** (8 steg, cirka 4 min) – Plugins med kategorier, sökning, liveförhandsvisning och betyg – installeras med en tydlig lista över behörigheter.
- **Röst och taligenkänning** (10 steg, cirka 6 min) – Egen röst för telefonagenten och AI-agenten, mikrofonknapp, röstmeddelanden som text – med din leverantör (ElevenLabs, OpenAI, Deepgram, lokalt …).
- **Bygga arbetsflöden med AI** (8 steg, cirka 5 min) – Beskriv ett förlopp med vardagliga ord, granska förslaget och spara det som utkast.

### Inställningar och kanaler

- **Telefonmeny, scheman och köer** (9 steg, cirka 7 min) – Hälsa uppringare med ett meddelande, fördela med knappval, följ öppettider och helgdagar, låt det ringa i grupper och köer – och testa flödet i förväg.
- **Köpa och tilldela nummer och samtal per källa** (5 steg, cirka 6 min) – Köp och släpp telefonnummer hos Twilio, ge varje nummer ett mål, spårningsnummer per kampanj och poolnummer för webbplatsen – med samtalsanalys per källa.
- **Ansluta e-postlåda: Gmail och Outlook** (12 steg, cirka 5 min) – Anslut Gmail eller Outlook direkt: mejl i inkorgen, svara i samma tråd från HyperLevel, arkivera, etiketter, utkast och schemalagd sändning.
- **Rumsläge och XR: arbeta med blick, nyp och headset** (9 steg, cirka 5 min) – Stora tryckytor för Vision Pro, Quest och Android XR, fyra sidor bredvid varandra på headsetets jätteskärm – och tavlor som svävande paneler i rummet.
- **Säkra ditt konto** (6 steg, cirka 4 min) – Lösenord, tvåfaktorsinloggning, inloggade enheter och ljust/mörkt.
- **Anpassa utseendet** (11 steg, cirka 5 min) – Tema, accentfärg, områdesfärger, smal sidofält, ikonpaket och vilka områden som visas i menyn.
- **App och pushaviseringar** (5 steg, cirka 3 min) – Installera HyperLevel som app och få push för meddelanden, webbplatsavbrott, uppgifter och betalningar.
- **Inställningar: grunderna** (11 steg, cirka 7 min) – Företagsuppgifter, e-post- och SMS-utskick, fakturauppgifter, anpassade fält och taggar, API.
- **Samtycke och juridik** (11 steg, cirka 8 min) – Inhämta samtycken med bevis, cookiebanner, juridiska texter och beställningssida enligt tysk lag – som utkast, inte som juridisk rådgivning.
- **Kanaler: WhatsApp, Messenger, Instagram** (5 steg, cirka 5 min) – Anslut Meta-appen så att meddelanden från WhatsApp, Messenger och Instagram hamnar i inkorgen.
- **Fler kanaler: Telegram, Discord, Slack, push** (7 steg, cirka 6 min) – Anslut en Telegram-bot, en Discord-community, Slack för teamet och webbläsarpush till kontakter.
- **Telefoni och webbläsartelefon** (5 steg, cirka 6 min) – Anslut Twilio, vidarekoppling, kontorstid, röstbrevlåda – och ring i webbläsaren.
- **Webbplatschatt** (5 steg, cirka 3 min) – Chattbubbla för alla webbplatser – meddelanden hamnar i inkorgen, och AI-assistenten kan svara om du vill.
- **Team och åtkomst** (6 steg, cirka 4 min, byrå) – Skapa inloggningar för medarbetare och kunder, ge rättigheter per område, återställ 2FA.
- **Ditt molnkonto** (11 steg, cirka 5 min) – Endast för hostade konton: abonnemang och fakturor, team, förbrukning, dataexport och radering av kontot.
- **Flytt: från ditt gamla verktyg hit** (14 steg, cirka 7 min) – Ta med kontakter, affärer, ärenden, projekt, wikisidor, tabeller, formulär, möten med mera från 24 verktyg – från Mailchimp till sevDesk – med förhandsvisning, testkörning och ångra.
- **Kontrollera e-postleveransen** (9 steg, cirka 5 min) – Kontrollera SPF, DKIM, DMARC och MX för din avsändardomän och kopiera de DNS-poster som saknas med tysk anvisning – så att kampanjerna inte hamnar i skräpposten.
- **Kunskapsminne (Cognee)** (9 steg, cirka 5 min) – Fråga en kunskapsgraf byggd på wiki, anteckningar, ärenden med mera – bara med det som ditt underkonto uttryckligen släpper in, med maskering och radering.
- **Integrationskatalog och appar** (7 steg, cirka 4 min) – Vad som är anslutet och vad mer som går: alla integrationer med status, anvisning och direkt väg till konfigurationen.
- **Composio: anslut 250+ appar** (9 steg, cirka 6 min) – Anslut Slack, HubSpot, Shopify, Google Sheets med flera via Composio, använd dem i arbetsflöden, ta emot apphändelser och gör dem tillgängliga för AI och MCP.
- **Nango: appar med egna OAuth-appar** (7 steg, cirka 5 min) – Anslut hundratals API via Nango – byrån konfigurerar en OAuth-app per leverantör en gång, underkonton klickar bara på ”Anslut”.
- **Externa MCP-servrar som verktyg** (8 steg, cirka 6 min) – Anslut GitHub, Notion, Linear, Zapier med flera via MCP: godkänn verktyg, använd dem i arbetsflöden och i AI-agenten och för dem vidare till Claude och Codex.
- **Zapier, Make och n8n (REST-hooks)** (7 steg, cirka 5 min) – API-nyckel per verktyg, direkta utlösare via REST-hook, leveranslogg och API-referensen.
- **Flytt från HubSpot** (8 steg, cirka 5 min) – Hämta kontakter, företag, affärer, anteckningar, uppgifter, aktiviteter och ärenden från HubSpot – med testkörning och förlopp.
- **Mobilapp och widgetar** (7 steg, cirka 4 min) – Installera och parkoppla Android-appen, hantera parkopplade enheter, widgetar och aviseringar.
- **iPhone och iPad: HyperLevel som app** (9 steg, cirka 4 min) – Lägg till på hemskärmen, slå på aviseringar och siffran på ikonen, iPad-vy och kortkommandon.

### Byrå och drift

- **Personal: semester, frånvaro, medarbetare** (13 steg, cirka 7 min) – Ansök om och godkänn semester, teamkalender, personaluppgifter med skyddade lönefält och checklistor för anställning och avslut.
- **Byråöversikt** (7 steg, cirka 5 min, byrå) – Alla projekt med nyckeltal och webbplatsstatus, kontakter, affärer, uppgifter och dokument över alla projekt.
- **Kunder och ögonblicksbilder** (5 steg, cirka 4 min, byrå) – Nya kunder på sekunder: underkonto från ett startpaket, kundinloggning, eget varumärke.
- **SaaS-läge** (5 steg, cirka 5 min, byrå) – Sälj underkonton som prenumeration: abonnemang, registreringssida, gränser, betalningar via byråns Stripe.
- **Molndrift** (12 steg, cirka 7 min, byrå) – Drifta den hostade versionen: nyckeltal, kunder, priser, fair use, utebliven betalning, Stripe och juridiska texter.
- **White label och domäner** (7 steg, cirka 5 min, byrå) – Eget namn, logotyp, färg och appdomän – och domäner för kundernas webbplatser.
- **Inloggning: SSO, passkeys och regler** (7 steg, cirka 6 min, byrå) – Hur team och kunder loggar in: Google, Microsoft, GitHub, Apple, egen SSO-leverantör, passkeys, e-postlänk – med regler för nya konton och 2FA.
- **Integrationer: OAuth, e-postlådor, Postiz** (5 steg, cirka 5 min, byrå) – Google-/Microsoft-appar för kalendrar och Google-profil, IMAP-synkronisering av e-postlådor och Social planerare.
- **Todoist-synkronisering** (5 steg, cirka 3 min, byrå) – Synkronisera uppgifterna i alla projekt med din Todoist i båda riktningarna.
- **Supabase-spegel** (5 steg, cirka 3 min, byrå) – Projekt, kontakter, affärer, uppgifter, fakturor och dokument löpande till din Supabase.
- **Drift: säkerhetskopior, logg, störningar** (6 steg, cirka 6 min, byrå) – Ta säkerhetskopior, läs loggen, kontrollera serverresurserna – och vad du gör när en webbplats ligger nere.
- **Partnerlänkar** (5 steg, cirka 2 min, byrå) – ”Skapa konto”-länkar till leverantörer: byt ut partnerlänkar, stäng av dem en och en eller helt och se klicken.
