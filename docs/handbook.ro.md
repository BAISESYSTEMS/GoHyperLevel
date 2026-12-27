[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · **Română** · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Manual: Preluarea firmei cu HyperLevel

Acest manual este versiunea tipărită a ghidului complet **„Preluarea firmei”** din **Academie** (elementul de meniu *Academie* din HyperLevel). În 14 capitole, el îl conduce pe cel care preia firma prin tot ce trebuie ca să o conducă – de la accesul securizat și rutina zilnică până la operarea serverului. În total durează aproximativ 5 ore; fiecare capitol poate fi parcurs separat și reluat mai târziu.

> Cel mai bine e să parcurgi capitolele direct în aplicație: acolo turul marchează fiecare câmp și buton, îl explică și așteaptă să îl încerci. Pentru exersare, Academia poate crea o **firmă de exercițiu** cu clienți inventați – acolo nu se poate strica nimic și nu se trimite nimic.

**Cuprins**

1. [Acces și securitate](#capitolul-1-acces-și-securitate) – Parolă, autentificare în doi pași, dispozitive, cine are acces – și unde sunt datele de acces (niciodată în text simplu).
2. [Prezentarea agenției](#capitolul-2-prezentarea-agenției) – Proiecte și clienți, comutatorul de proiecte, Ctrl+K și sesiunile Claude ale fiecărui proiect.
3. [Rutina zilnică](#capitolul-3-rutina-zilnică) – Runda de 15 minute în fiecare dimineață: inbox (inclusiv WhatsApp și apeluri), sarcini, programări, pipeline, tichete – și propriul tău dashboard.
4. [Clienți și proiecte](#capitolul-4-clienți-și-proiecte) – Fișe de contacte și firme, obiecte și proprietăți proprii, fișa proiectului, monitorizarea site-ului, documente și artefacte Claude.
5. [Marketing](#capitolul-5-marketing) – Campanii cu designerul de email, Planificator social media, fluxuri de lucru, atribuire, afiliați, publicitate, Lead scoring și rapoarte de marketing.
6. [Site-uri și funneluri](#capitolul-6-site-uri-și-funneluri) – Constructor de pagini, blog, teste A/B, formulare, rezervare în calendar și domenii proprii.
7. [Cursuri și comunitate](#capitolul-7-cursuri-și-comunitate) – Cursuri online, zonă pentru membri și grupuri de comunitate – acces, moderare, membri.
8. [Venituri](#capitolul-8-venituri) – Facturi și oferte, Stripe, produse și linkuri de cumpărare, contabilitate cu Norman, contracte.
9. [Reputație](#capitolul-9-reputație) – Colectează recenzii, conectează profilul Google, răspunde la recenzii.
10. [Service și suport](#capitolul-10-service-și-suport) – Tichete și SLA-uri, atribuire, căsuța de suport, bază de cunoștințe, satisfacție (CSAT/NPS) și clienți în risc în Health Score.
11. [AI](#capitolul-11-ai) – Asistent AI în inbox și chat, agent telefonic AI și instrumentele Claude (MCP).
12. [Setări și integrări](#capitolul-12-setări-și-integrări) – Canale, telefonie, Stripe, catalog de integrări, Zapier/Make/n8n, import din HubSpot, OAuth, Todoist, Supabase, aplicația Android, SaaS, White-label, domenii, snapshoturi.
13. [Operațiuni](#capitolul-13-operațiuni) – Copii de siguranță, jurnal, rutina săptămânală pentru resursele serverului și ce faci când un site e picat.
14. [Lista de verificare finală](#capitolul-14-lista-de-verificare-finală) – Bifează tot: accesuri, trimitere, plăți, copii de siguranță, site-uri, automatizări – atunci firma este preluată.

---

## Capitolul 1: Acces și securitate

Parolă, autentificare în doi pași, dispozitive, cine are acces – și unde sunt datele de acces (niciodată în text simplu). *(aprox. 20 minute)*

1. **Bun venit la preluare** – Acest ghid te duce în 14 capitole prin tot ce ai nevoie ca să conduci firma cu HyperLevel. Fiecare capitol durează 10–35 de minute. Pune pauză oricând cu ✕ – în Academie continui exact de unde ai rămas.
2. **Regula de bază pentru datele de acces** – Parolele, cheile API și tokenurile se țin într-un **manager de parole** (de ex. 1Password sau Bitwarden) – niciodată în notițe, emailuri, chaturi sau în fișa proiectului. HyperLevel nu mai afișează niciodată secretele salvate, ci doar „salvat”.
3. **Parola ta** *(Setări → Contul meu)* – Ai primit parola de la altcineva? Atunci schimb-o acum – lungă, unică, din managerul de parole.
4. **Activează autentificarea în doi pași** – Cu 2FA, o parolă furată nu mai este de ajuns. La conectare, HyperLevel cere în plus un cod de 6 cifre din aplicația ta de autentificare. – *Cum faci:* Apasă pe **Configurează 2FA**, scanează codul QR cu aplicația și introdu codul.
5. **Păstrează codurile de rezervă** – După activare apar codurile de rezervă. Salvează-le în managerul de parole sau tipărește-le – te ajută dacă pierzi telefonul.
6. **Dispozitive conectate** – La o predare: deconectează toate celelalte dispozitive. După aceea rămâi conectat doar tu.
7. **Cine are acces?** *(Setări → Echipă)* – Șterge conturile foștilor angajați și verifică cine este **Admin**. Fiecare admin ar trebui să aibă semnul verde 2FA – altfel „Resetează 2FA” și cere-i să o configureze din nou.
8. **Starea predării** *(Academie)* – Aici vezi dintr-o privire cine nu are încă 2FA, ce este configurat și ce lipsește. Revenim la asta la final.
9. **Chei pentru Claude & co.** *(Agenție → API & MCP)* – Cheile de agenție îi permit lui Claude (MCP) și altor programe accesul. Șterge cheile necunoscute sau vechi; cele noi se afișează o singură dată – pune-le imediat în managerul de parole.
10. **Cheile API ale subcontului** *(Setări → API și webhooks)* – La fel pentru fiecare subcont: ce nu recunoști, ștergi. „Ultima utilizare” arată ce mai este necesar.
11. **Conturi din afara HyperLevel** – Fă o listă cu toate conturile firmei: furnizorul de domenii, serverul (de ex. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, căsuța de email. Pentru fiecare: datele de acces în managerul de parole, 2FA pornit, emailul de facturare și de contact actualizat.

**Ce ai învățat:**

- Unde se țin datele de acces: în managerul de parole, niciodată în notițe sau emailuri
- Securizarea propriului acces cu 2FA și coduri de rezervă
- Deconectarea dispozitivelor străine
- Verificarea accesurilor, adminilor și cheilor

Mai multe: [Funcții: securitate](../README.md#features)

---

## Capitolul 2: Prezentarea agenției

Proiecte și clienți, comutatorul de proiecte, Ctrl+K și sesiunile Claude ale fiecărui proiect. *(aprox. 15 minute)*

1. **Toate proiectele** *(Agenție → Proiecte)* – Fiecare card este un proiect sau un client (subcont) – cu stare, disponibilitatea site-ului, oportunități deschise, sarcini și mesaje. Un clic te duce în el.
2. **Proiectul tău** *(Proiect)* – Fiecare proiect are o fișă: ce este, cum merge, unde se află fiecare lucru.
3. **Comutator de proiecte** – În stânga sus treci de la un proiect la altul – cu căutare. Cele folosite recent sunt sus.
4. **Ctrl+K** – Bara de comenzi găsește proiecte, pagini, documente și sesiuni Claude. – *Cum faci:* Apasă pe **Sari** sau apasă Ctrl+K.
5. **Încearcă** – Scrie numele unui proiect și apasă Enter. Esc închide bara.
6. **Sesiuni Claude** – Multe proiecte au o sesiune Claude (claude.ai/code) în care se lucrează la proiect. Linkul este aici și pe butonul Claude – așa preiei și dezvoltarea în curs.
7. **Documente și artefacte** – Rapoarte, concepte și artefacte Claude pentru proiect. Citește-le o dată la preluare.
8. **Clienți** *(Agenție → Clienți)* – Toți clienții cu contacte, site-uri și date de conectare. Tot aici adaugi clienți noi.
9. **În toate proiectele** *(Agenție → Proiecte)* – Contactele, oportunitățile, sarcinile și documentele sunt disponibile și pentru toate proiectele la un loc – util pentru privirea de dimineață.
10. **Ajutorul e mereu aproape** – Nu știi cum să continui pe o pagină? Apasă pe **?** în dreapta sus – acolo pornește turul potrivit.

**Ce ai învățat:**

- Găsirea tuturor proiectelor și clienților
- Salt rapid cu comutatorul de proiecte și Ctrl+K
- Unde sunt sesiunile Claude și documentele unui proiect
- Folosirea listelor pentru toate proiectele

Mai multe: [Ca agenție](../README.md#features)

---

## Capitolul 3: Rutina zilnică

Runda de 15 minute în fiecare dimineață: inbox (inclusiv WhatsApp și apeluri), sarcini, programări, pipeline, tichete – și propriul tău dashboard. *(aprox. 20 minute)*

1. **Runda de dimineață** – În fiecare dimineață aceeași rundă, cam 15 minute: 1. Dashboard, 2. Inbox, 3. apeluri ratate, 4. sarcini, 5. programări, 6. pipeline – iar dacă faci suport pentru clienți: 7. tichete. Cu mai multe proiecte: mai întâi prezentarea agenției.
2. **1. Dashboard** *(Dashboard)* – O privire e de ajuns: contacte noi, mesaje, programări, venituri. Cifre neobișnuite? Investighează.
3. **2. Inbox: doar ce e nou** *(Conversații)* – Emailul, SMS, WhatsApp, Messenger, Instagram, chatul și apelurile ajung toate aici. – *Cum faci:* Apasă pe **Nou**.
4. **Parcurge-le** – De sus în jos: deschide, răspunde sau reține ca sarcină. La „Ciorne” te așteaptă spre aprobare răspunsurile Asistentului AI și ciornele de email importate.
5. **Cum răspunzi** – În istoric, jos, alege canalul și scrie. La WhatsApp e valabilă fereastra de 24 de ore – după aceea doar cu șablon.
6. **3. Apeluri ratate** *(Apeluri)* – Cine a sunat și nu a găsit pe nimeni – cu mesagerie vocală de ascultat. – *Cum faci:* Apasă pe **Ratate**.
7. **Sună înapoi** – „Sună înapoi” te apelează mai întâi pe tine (telefon sau browser), apoi face legătura.
8. **4. Sarcini** *(Sarcini)* – Ce este scadent azi, ce este restant (roșu)? Bifează ce e finalizat, adaugă sarcini noi cu dată.
9. **5. Programări** *(Calendar)* – Programările care urmează. După o programare setează starea (prezent / neprezentat) – se numără în dashboard și poate porni fluxuri de lucru.
10. **6. Pipeline** *(Oportunități)* – Mută oportunitățile mai departe, actualizează valorile, marchează ce e câștigat și pierdut. Un pipeline îngrijit este prognoza ta de venituri.
11. **7. Tichete** *(Tichete)* – Faci suport? Sortează după „SLA întâi” și filtrează după „Neatribuite” – ce este în pericol are prioritate. Mai multe în capitolul „Service și suport”.
12. **Dashboardul tău de dimineață** *(Rapoarte)* – La **Rapoarte** creezi cu un clic un dashboard din șablon (de ex. „Vânzări” sau „Activitate”) – și îl primești în fiecare dimineață cu „Pe email”.
13. **Toate proiectele deodată** *(Agenție → Sarcini)* – Cu mai multe proiecte: Agenție → Sarcini arată toate sarcinile deschise din toate proiectele, cele restante primele.
14. **Sfat: notificări push pe telefon** *(Setări → Contul meu)* – Activează notificările push, ca să nu trebuiască să verifici mereu: mesaje noi, sarcini scadente, plăți.

**Ce ai învățat:**

- Ordinea fixă a rundei de dimineață
- Parcurgerea mesajelor necitite și a apelurilor ratate
- Sarcinile și programările sub control
- Îngrijirea pipeline-ului
- Folosirea unui dashboard propriu în Rapoarte

Mai multe: [Funcțiile pe scurt](../README.md#features)

---

## Capitolul 4: Clienți și proiecte

Fișe de contacte și firme, obiecte și proprietăți proprii, fișa proiectului, monitorizarea site-ului, documente și artefacte Claude. *(aprox. 25 minute)*

1. **Găsirea unui client** *(Contacte)* – Nume, email, telefon sau firmă – căutarea găsește totul. – *Cum faci:* Caută un client, de ex. „Anna”.
2. **Deschide** – Un clic pe rând deschide fișa contactului cu toate datele și istoricul. – *Cum faci:* Apasă pe un contact.
3. **Fișa** – Toate datele, câmpurile personalizate, etichetele, „Nu deranja” și acțiunile: apelează, cere o recenzie, emite o factură.
4. **Istoricul** – Tot ce s-a întâmplat cu clientul: mesaje, programări, formulare, cumpărături, notițe, sarcini. La clienții importanți, citește totul o dată.
5. **Etichete** – Etichetele controlează newsletterele, fluxurile de lucru și accesul la cursuri. Modifică-le cu grijă – o etichetă eliminată poate retrage, de exemplu, accesul la un curs.
6. **Firme** *(Firme)* – Contactele aparțin firmelor – automat prin câmpul „Firmă” sau domeniul de email. Pagina firmei arată toate contactele, oportunitățile, tichetele și sarcinile ei.
7. **Firme duplicate** – După o preluare, firmele apar adesea de două ori („Muster GmbH” și „Muster”). Caută după nume și unește-le pe pagina firmei cu „Îmbină”.
8. **Obiecte personalizate** *(Obiecte)* – Există obiecte personalizate, cum ar fi proiecte, contracte sau vehicule? Le găsești aici și în bara laterală – cu înregistrări și asocieri cu contacte și firme.
9. **Fișa proiectului** *(Proiect)* – Ce este proiectul, ce obiective are, ce linkuri, ce servere? Ține fișa la zi – este memoria firmei.
10. **Monitorizarea site-ului** – Verde = site-ul răspunde. Se verifică la fiecare 10 minute; dacă pică, primești o notificare.
11. **Adaugă site-ul** – Dacă lipsește adresa, și monitorizarea este oprită.
12. **Documente și artefacte** – Concepte, rapoarte și artefacte Claude. Claude pune rapoartele direct aici, prin instrumentele MCP.
13. **Toate documentele** *(Agenție → Documente)* – Toate documentele tuturor proiectelor într-un singur loc – le găsești și cu Ctrl+K.
14. **Proprietăți** *(Proprietăți)* – Îți lipsește o informație (de ex. „Sfârșitul contractului”)? La Proprietăți creezi câmpuri proprii pentru contacte, firme, oportunități și obiecte personalizate – în grupuri și cu text de ajutor.

**Ce ai învățat:**

- Găsirea unui client și vizualizarea tuturor datelor lui
- Folosirea utilă a etichetelor și notițelor
- Firme, obiecte personalizate și proprietăți
- Menținerea la zi a fișei proiectului
- Monitorizarea site-ului, documente și artefacte Claude

Mai multe: [Funcții: contacte și proiecte](../README.md#features)

---

## Capitolul 5: Marketing

Campanii cu designerul de email, Planificator social media, fluxuri de lucru, atribuire, afiliați, publicitate, Lead scoring și rapoarte de marketing. *(aprox. 30 minute)*

1. **Ce rulează acum?** – La o preluare, verifică mai întâi ce se întâmplă automat: fluxuri de lucru active, campanii planificate, postări sociale planificate. Întâi înțelege, apoi modifică.
2. **Campanii** *(Campanii)* – Newslettere prin email sau SMS. Campaniile planificate pleacă singure – verifică dacă mai sunt potrivite.
3. **Șabloane și designer** – Șabloanele sunt folosite de inbox și de orice flux de lucru. Se creează cu designerul de email (are propriul tur).
4. **Automatizări** *(Automatizări)* – Fluxurile de lucru rulează în fundal – de ex. emailuri de bun venit, mementouri, „Apel ratat → SMS”. Starea „activ” înseamnă că rulează cu adevărat.
5. **Verifică lista** – Deschide o dată fiecare flux de lucru activ: declanșator, pași, istoric. Ce nu mai e necesar pui în pauză, nu ștergi.
6. **Planificator social media** *(Planificator social media)* – Postări planificate pentru Instagram, Facebook, LinkedIn & co. într-un calendar lunar.
7. **De unde vin clienții?** *(Atribuire → Raport)* – Atribuirea arată leadurile, oportunitățile și veniturile pe sursă, campanie sau funnel – fără niciun tracking extern.
8. **Publicitate** – Dacă Meta Ads sau Google Ads sunt conectate: cost pe lead și venit pe euro de publicitate pentru fiecare campanie. Așa vezi ce reclamă merită.
9. **Afiliați** *(Afiliați)* – Partenerii care te recomandă primesc comision. O dată pe lună: aprobă și plătește comisioanele.
10. **Lead scoring** *(Lead scoring)* – Punctele pentru proprietăți potrivite și activitate arată cine este gata să cumpere. De la un prag precum MQL sau SQL, un flux de lucru poate anunța vânzările – verifică dacă regulile și pragurile mai sunt corecte.
11. **Dashboard de marketing** *(Rapoarte → Șabloane)* – Șablonul „Marketing” arată leaduri noi, lead → oportunitate, leaduri pe sursă și performanța campaniilor – cu un clic, ca dashboard propriu.
12. **Aprofundează** – Pentru fiecare zonă există un tur de modul cu exerciții: Campanii, Designer de email, Fluxuri de lucru, „Primește webhook”, Planificator social media, Atribuire, Afiliați, Lead scoring și Rapoarte.

**Ce ai învățat:**

- Ce campanii și fluxuri de lucru rulează acum
- Unde se creează newsletterele și șabloanele
- Planificarea postărilor sociale
- De unde vin clienții și cât costă publicitatea
- Ce leaduri sunt gata să cumpere (Lead scoring)

Mai multe: [Atribuire, afiliați și publicitate](growth.md)

---

## Capitolul 6: Site-uri și funneluri

Constructor de pagini, blog, teste A/B, formulare, rezervare în calendar și domenii proprii. *(aprox. 30 minute)*

1. **Toate paginile** *(Funneluri și site-uri)* – Funneluri (succesiuni precum Înscriere → Mulțumire) și site-uri complete. Fiecare card arată vizualizările și domeniul.
2. **Lista** – Deschide o dată fiecare site și apasă pe „Live ↗”: totul arată bine, informațiile legale și politica de confidențialitate sunt corecte?
3. **Editare** – Paginile sunt formate din blocuri (hero, text, imagine, formular, calendar, FAQ, prețuri …) cu previzualizare live. Turul „Funneluri și site-uri” îți arată pas cu pas.
4. **Blog** – Fiecare site are un blog (fila „Blog” din editor). Articolele pot fi planificate; Claude poate scrie ciorne.
5. **Teste A/B** – Pentru fiecare pagină poți testa două versiuni una împotriva celeilalte (fila „Test A/B”) și publici câștigătoarea cu un clic.
6. **Formulare** *(Formulare și sondaje)* – Formularele și sondajele creează contacte și pornesc fluxuri de lucru. La „Trimiteri” vezi tot ce a venit.
7. **Lista formularelor** – Urmărește trimiterile: dacă nu mai vine nimic, poate un formular e stricat sau a dispărut de pe site.
8. **Rezervare online** *(Calendar)* – Calendarele au o pagină de programare publică. – *Cum faci:* Apasă pe **Calendar**.
9. **Link de rezervare** – Acest link apare pe site-uri, în emailuri și la agentul telefonic AI. Nu-l modifica fără un motiv serios.
10. **Domenii** *(Agenție → Domenii)* – Domenii proprii: o înregistrare A la furnizorul de domenii către server, HTTPS vine de la sine. Important: prelungește domeniile la timp!

**Ce ai învățat:**

- Ce site-uri și funneluri există și cum se editează
- Unde sunt blogul și testele A/B
- Formulare și pagini de programare
- Cum funcționează domeniile

Mai multe: [Blog și cursuri](courses.md)

---

## Capitolul 7: Cursuri și comunitate

Cursuri online, zonă pentru membri și grupuri de comunitate – acces, moderare, membri. *(aprox. 15 minute)*

1. **Cursuri** *(Cursuri)* – Cursuri cu module și lecții. Membrii învață în zona pentru membri, fără parolă – primesc un link de conectare pe email.
2. **Lista cursurilor** – Stare, lecții, participanți. Deschide un curs ca să vezi conținutul, participanții și accesul.
3. **Zonă pentru membri** – Adresa și aspectul zonei pentru membri. Fără trimitere funcțională de emailuri, linkurile de conectare nu ajung!
4. **Cum se obține accesul** – Prin etichetă (de ex. kauf:kurs), la cumpărarea unui produs, prin flux de lucru sau manual. Dacă eticheta este eliminată, accesul dispare.
5. **Comunitate** *(Comunitate)* – Grupuri cu canale, postări, evenimente și clasament în zona pentru membri.
6. **Moderare** – Verifică regulat sesizările: ascunde sau șterge postări ori blochează membri. Postările din partea echipei le scrii în grup.

**Ce ai învățat:**

- Cum sunt construite cursurile și cum primesc membrii acces
- Zona pentru membri (conectare prin link pe email)
- Grupuri de comunitate și moderare

Mai multe: [Comunitate](community.md)

---

## Capitolul 8: Venituri

Facturi și oferte, Stripe, produse și linkuri de cumpărare, contabilitate cu Norman, contracte. *(aprox. 30 minute)*

1. **Facturi** *(Facturi și oferte)* – Sus: cât este de încasat și cât s-a plătit. O dată pe săptămână: revino asupra sumelor restante.
2. **Lista** – Starea fiecărei facturi. Un badge albastru **Norman** înseamnă că factura este deja în contabilitate.
3. **Oferte și abonamente** – Clientul poate accepta ofertele online. Abonamentele sunt facturi care se repetă automat – verifică dacă toate mai trebuie să ruleze.
4. **Date de facturare** *(Setări → Facturi)* – Serie de numerotare, USt, termen de plată – și foarte important: datele bancare și codul fiscal. Dacă se schimbă contul, actualizează aici.
5. **Stripe** *(Setări → Stripe)* – Cu Stripe, clienții plătesc cu cardul, SEPA sau Apple/Google Pay. „Live” înseamnă bani reali, „Mod test” nu.
6. **Verifică webhookul** – Dacă aici scrie „lipsește”, plățile nu se înregistrează automat. Instrucțiunile sunt chiar dedesubt.
7. **Produse și linkuri de cumpărare** *(Produse)* – Servicii cu prețuri. Cu Stripe, fiecare produs are un link de cumpărare (/buy/…), opțional cu order bump, upsell și coduri de reducere.
8. **Contabilitate cu Norman** – Claude transferă facturile plătite în Norman (contabilitate) prin instrumentele MCP – inclusiv documentul justificativ. De asta se ocupă sesiunea Claude, respectiv consultantul tău fiscal; verifică lunar dacă toate facturile au badge-ul Norman.
9. **Contracte** *(Contracte)* – Contracte din șabloane, semnate online, cu sumă de control și jurnal. Contractele semnate le poți tipări oricând ca PDF.

**Ce ai învățat:**

- Facturile de încasat și cele plătite sub control
- Verificarea datelor de facturare și a Stripe
- Produse, linkuri de cumpărare și abonamente
- Cum ajung facturile în contabilitate (Norman)
- Semnarea online a contractelor

Mai multe: [Stripe și plăți](stripe.md)

---

## Capitolul 9: Reputație

Colectează recenzii, conectează profilul Google, răspunde la recenzii. *(aprox. 10 minute)*

1. **Recenzii** *(Recenzii)* – Medie și distribuție. Obiectiv: recenzii noi în mod regulat – sunt cel mai puternic argument de vânzare.
2. **Cereri** – Trimite o solicitare după fiecare lucrare încheiată – ideal automat, printr-un flux de lucru după programare.
3. **Google** – Recenziile Google noi apar aici. Răspunde la fiecare – și la cele negative, politicos și la obiect.
4. **Widget** – Widgetul de recenzii arată recenziile bune pe site. Este integrat? Dacă nu, copiază codul și lipește-l în site.
5. **Conectează profilul Google** *(Setări → Recenzii)* – Cu profilul de firmă conectat, răspunzi direct din HyperLevel și publici postări Google.

**Ce ai învățat:**

- Trimiterea solicitărilor de recenzie
- Citirea recenziilor Google și răspunsul la ele
- Widgetul de recenzii

Mai multe: [Recenzii Google](self-hosting.md#google-reviews)

---

## Capitolul 10: Service și suport

Tichete și SLA-uri, atribuire, căsuța de suport, bază de cunoștințe, satisfacție (CSAT/NPS) și clienți în risc în Health Score. *(aprox. 20 minute)*

1. **Service pe scurt** – Dacă firma face suport pentru clienți, acesta merge prin tichete: fiecare solicitare are număr, responsabil și termen limită. La o preluare lămurește mai întâi: cine se ocupă de tichete – și ce termene li s-au promis clienților?
2. **Tichete deschise** *(Tichete)* – Filtrează după „Neatribuite” și „SLA: Depășit”. Ce apare acolo este cel mai urgent – atribuie mai întâi acele tichete.
3. **Lista** – Un clic deschide tichetul cu istoric, răspunsuri, notițe interne, SLA și satisfacție. Turul „Tichete” arată totul pas cu pas.
4. **Prezentare generală** *(Tichete → Prezentare generală)* – Rate SLA, timpi de răspuns și de rezolvare, CSAT și NPS din ultimele săptămâni – așa vezi cât de bine merge acum serviciul.
5. **Încărcare** *(Tichete → Încărcare)* – Cine are câte tichete deschise, urgente și restante? Dacă cineva e supraîncărcat sau pleacă, redistribui de aici.
6. **SLA-uri și atribuire** *(Setări → Suport)* – Ce termene se aplică pe fiecare prioritate și se numără doar orele de program? La „Echipe și atribuire” vezi cine primește tichetele noi – verifică dacă foștii angajați mai sunt în echipe.
7. **Căsuța de suport** – La „Email → Tichet” vezi ce emailuri devin tichete. Redirecționarea de la furnizorul de email (de ex. support@…) intră și ea pe lista conturilor.
8. **Bază de cunoștințe** *(Bază de cunoștințe)* – Articole pentru centrul de ajutor public – ajută și la răspunsuri și pe Asistentul AI. Revizuiește mai întâi articolele învechite (prețuri, proceduri).
9. **Satisfacție** *(Sondaje → Satisfacție (CSAT))* – După fiecare tichet rezolvat, clientul dă o notă cu 1–5 smiley-uri. Citește notele slabe din ultimele săptămâni – și sună înapoi dacă e nevoie.
10. **Clienți în risc** *(Contacte)* – Scorul de sănătate adună tichetele, recenziile, activitatea, facturile neplătite și oportunitățile într-un semafor. Filtrează după „critic” – pe acești clienți îi suni primii după preluare.

**Ce ai învățat:**

- Unde ajung solicitările clienților și cine se ocupă de ele
- Verificarea termenelor SLA, a echipelor și a atribuirii
- Menținerea la zi a bazei de cunoștințe și a centrului de ajutor
- Măsurarea satisfacției și identificarea clienților în risc

Mai multe: [Service: tichete, SLA-uri și altele](helpdesk.md)

---

## Capitolul 11: AI

Asistent AI în inbox și chat, agent telefonic AI și instrumentele Claude (MCP). *(aprox. 20 minute)*

1. **Asistent AI** *(Setări → Asistent AI)* – Claude propune răspunsuri în inbox, rezumă și poate răspunde în chatul de pe site. Sus: pornit/oprit, model, consum.
2. **Cheie și costuri** – Cheia Anthropic funcționează printr-un cont Anthropic al firmei – verifică al cui este și unde ajunge factura.
3. **Actualizează cunoștințele** – Dacă se schimbă prețurile, serviciile sau programul, actualizează aici – altfel asistentul spune lucruri depășite.
4. **În inbox** *(Conversații)* – Sugestiile apar lângă istoric. Nimic nu se trimite automat.
5. **Agent telefonic AI** *(Setări → Telefonie)* – Preia apeluri, face programări și notează mesaje. După fiecare apel apare un rezumat la contact.
6. **Instrumentele Claude (MCP)** *(Agenție → API & MCP)* – Prin MCP, Claude lucrează direct cu HyperLevel: contacte, oportunități, inbox, ciorne de blog, rapoarte, contabilitate. Fiecare modificare apare în jurnal.
7. **Sesiuni Claude** – Dezvoltarea și sarcinile mai mari rulează în sesiuni Claude pe fiecare proiect (Proiect → Sesiuni Claude). Acolo vezi și la ce s-a lucrat ultima dată.

**Ce ai învățat:**

- Ce are voie și ce nu are voie Asistentul AI
- Actualizarea cunoștințelor și a limitei
- Cum lucrează agentul telefonic AI
- Cum lucrează Claude cu firma prin MCP

Mai multe: [Asistent AI](ai-assistant.md)

---

## Capitolul 12: Setări și integrări

Canale, telefonie, Stripe, catalog de integrări, Zapier/Make/n8n, import din HubSpot, OAuth, Todoist, Supabase, aplicația Android, SaaS, White-label, domenii, snapshoturi. *(aprox. 45 minute, doar pentru agenție)*

1. **O vorbă despre secrete** – În toate setările e valabil: parolele, tokenurile și cheile salvate nu se mai afișează niciodată. Dacă trebuie să schimbi una, o introduci pe cea nouă – de cea veche nu ai nevoie.
2. **Datele firmei** *(Setări → Firmă)* – Nume, adresă, telefon, email pentru notificările echipei – la o preluare sunt de obicei primele care se schimbă.
3. **Trimiterea emailurilor** *(Setări → Email și SMS)* – „Doar salvare” înseamnă că nu pleacă niciun email. Verifică dacă SMTP este configurat și trimite-ți un mesaj de test.
4. **Canale** *(Setări → Canale)* – WhatsApp, Messenger și Instagram prin aplicația Meta. Tokenurile aparțin unui utilizator de sistem din Meta Business Manager al firmei.
5. **Telefonie** *(Setări → Telefonie)* – Contul și numărul Twilio, redirecționare, mesagerie vocală, telefon în browser și agent telefonic AI.
6. **Stripe** *(Setări → Stripe)* – Contul Stripe al subcontului. Accesul la dashboardul Stripe se ține în managerul de parole.
7. **Catalog de integrări** *(Aplicații)* – Catalogul arată pentru fiecare subcont ce integrări sunt configurate, incomplete sau deschise – cu drum direct la setare. Ideal ca listă de verificare la preluare.
8. **Zapier, Make & n8n** *(Setări → API și webhooks)* – Ce instrumente de automatizare sunt legate de sistem? Fiecare abonare arată sursa și ultimul răspuns. Pune în pauză ce nu recunoști – și lămurește al cui este contul Zapier, Make sau n8n.
9. **Migrare din HubSpot** *(Setări → Import)* – Firma vine din HubSpot (sau GoHighLevel)? De aici aduci datele – cu rulare de probă și cu posibilitate de repetare. După aceea deconectează tokenul HubSpot.
10. **Google & Microsoft** *(Agenție → Integrări)* – Aplicațiile OAuth ale agenției pentru sincronizarea calendarului și profilul Google. Aparțin unui cont Google Cloud, respectiv Microsoft, al firmei.
11. **Căsuțe de email** – Sincronizare IMAP a căsuțelor de email, cu reguli pentru ce email ajunge în ce proiect.
12. **Todoist** – Sincronizarea sarcinilor cu Todoist – rulează cu contul Todoist al cărui token este salvat aici. La o schimbare: introdu tokenul nou.
13. **Oglindă Supabase** – Oglindește datele într-o bază de date Supabase pentru alte proiecte. Nu o folosești? Las-o oprită.
14. **Aplicație pentru telefon** *(Setări → Contul meu)* – Aplicația Android aduce pe telefon inboxul, sarcinile, cifrele și widgeturile (cod QR la „Obține aplicația”, telefoanele asociate la „Dispozitive (aplicație)” – deconectează-le pe cele străine). Pe iPhone și iPad, HyperLevel rulează ca aplicație web de pe ecranul principal, cu notificări și număr pe pictogramă.
15. **Modul SaaS** *(Agenție → SaaS)* – Vinde HyperLevel clienților ca abonament – cu propriul Stripe al agenției. Verifică abonamentele active ale clienților.
16. **White-label** *(Agenție → White-label)* – Nume, logo, culoare, texte de conectare și **emailul de suport** – pe acesta ar trebui să-l treci pe al tău la preluare.
17. **Domenii** *(Agenție → Domenii)* – Toate domeniile cu starea lor. Domeniile în sine sunt la furnizorul de domenii – trece datele de expirare în calendar!
18. **Snapshoturi** *(Agenție → Snapshoturi)* – Pachete de start pentru clienți noi. Exportă o dată cele mai importante snapshoturi ca fișier – e totodată o copie de siguranță a șabloanelor.

**Ce ai învățat:**

- Ce integrări există și unde se configurează
- Secretele nu se mai afișează niciodată – se pot doar înlocui
- Verificarea instrumentelor de automatizare, a importurilor și a telefoanelor asociate
- Setări pentru toată agenția: White-label, domenii, SaaS, snapshoturi

Mai multe: [Operare și integrări](self-hosting.md)

---

## Capitolul 13: Operațiuni

Copii de siguranță, jurnal, rutina săptămânală pentru resursele serverului și ce faci când un site e picat. *(aprox. 20 minute, doar pentru agenție)*

1. **Backupuri** *(Setări → Subconturi)* – Zilnic, automat; ultimele 14 rămân pe server. Descarcă una acum și pune-o într-un al doilea loc – repetă lunar. – *Cum faci:* Apasă pe **Descarcă acum**.
2. **Ce conține copia de siguranță** – Întreaga bază de date (toate subconturile, contactele, facturile …). Imaginile și fișierele încărcate sunt în plus în dosarul de date al serverului – furnizorul serverului le salvează și pe acestea.
3. **Jurnalul** *(Agenție → Jurnal)* – Fiecare modificare cu oră, persoană și cale (interfață, API, MCP). Dacă ceva s-a schimbat „de la sine”, aici găsești cauza.
4. **Rutina săptămânală a serverului** – O dată pe săptămână (10 minute): 1) Ultima copie de siguranță e de azi? 2) Toate site-urile sunt verzi? 3) În panoul serverului (de ex. Hostinger → VPS) verifică CPU, memoria și spațiul pe disc – peste 80 % spațiu ocupat înseamnă: șterge copii de siguranță și jurnale vechi sau mărește pachetul. 4) Există avertismente de la furnizorul de domeniu sau de server?
5. **Site picat – pasul 1** *(Agenție → Proiecte)* – Un punct roșu înseamnă că site-ul nu răspunde. Deschide-l tu în browser (și pe telefon, fără Wi-Fi) – poate a fost doar ceva scurt.
6. **Site picat – pasul 2** – Dacă persistă: verifică la furnizorul de domenii dacă domeniul e plătit și dacă înregistrarea A indică spre server. Apoi verifică în panoul serverului dacă serverul rulează – la nevoie, repornește-l.
7. **Site picat – pasul 3** – Nu ajută: deschide sesiunea Claude a proiectului (Ctrl+K → „Claude: …”) și descrie ce vezi. Informează pe scurt clienții – sincer și cu o estimare de timp.
8. **Alerte pe telefon** *(Setări → Contul meu)* – Cu push afli imediat când un site pică – și când funcționează din nou.
9. **Actualizări** – Versiunile noi de HyperLevel sunt instalate de un dezvoltator, respectiv de Claude (vezi sesiunea Claude). Fă mai întâi o copie de siguranță; modificările bazei de date rulează automat la pornire.

**Ce ai învățat:**

- Descărcarea și păstrarea în siguranță a copiilor de siguranță
- Cum vezi în jurnal cine ce a modificat
- Rutina săptămânală a serverului
- Planul de urgență pentru un site picat

Mai multe: [Backup](backups.md)

---

## Capitolul 14: Lista de verificare finală

Bifează tot: accesuri, trimitere, plăți, copii de siguranță, site-uri, automatizări – atunci firma este preluată. *(aprox. 15 minute, doar pentru agenție)*

1. **Starea predării** *(Academie)* – Parcurge punctele deschise de sus în jos. Fiecare punct are un link către locul unde se rezolvă.
2. **☐ Accesuri** – Toate parolele în managerul de parole, 2FA la toți adminii, conturile vechi, cheile și telefoanele străine (dispozitivele aplicației) eliminate, conturile la furnizorii de domenii, server, plăți și AI trecute pe numele tău.
3. **☐ Trimitere** – Trimiterea emailurilor configurată și verificată cu un mesaj de test; SMS/WhatsApp, dacă se folosesc, la fel.
4. **☐ Bani** – Datele bancare și codul fiscal de pe facturi sunt corecte, webhookul Stripe configurat, abonamentele verificate, contabilitatea (Norman) la zi.
5. **☐ Siguranța operării** – O copie de siguranță se află în afara sediului, toate site-urile sunt verzi, domeniile prelungite, rutina săptămânală a serverului e în calendar.
6. **☐ Automatizări** – Cunoști toate fluxurile de lucru active, campaniile și postările planificate, rapoartele pe email și abonările Zapier, Make sau n8n. Ce nu mai trebuie să ruleze este în pauză.
7. **☐ Service** – Tichetele deschise sunt atribuite, țintele SLA și echipele sunt corecte, căsuța de suport redirecționează către HyperLevel, iar articolele de ajutor sunt actuale.
8. **☐ Clienți și echipă** – Emailul de suport și expeditorul trecute pe tine, echipa informată, cei mai importanți clienți contactați personal.
9. **Manualul** *(Academie → Manual)* – Tipărește manualul sau salvează-l ca PDF – pentru dosarul din birou.
10. **Ai reușit!** *(Academie)* – Ai preluat firma. 🎉 Tururile de modul rămân pentru consultare – iar **?** din dreapta sus te ajută pe orice pagină.

**Ce ai învățat:**

- Toate accesurile îți aparțin și sunt securizate
- Trimiterea, plățile și copiile de siguranță funcționează
- Știi ce se întâmplă automat și unde să te uiți
- Manualul este tipărit și la îndemână

Mai multe: [Manual](handbook.md)

---

## Anexă: toate tururile modulelor

Pe lângă ghidul complet, fiecare zonă are un tur scurt (5–15 pași). Le găsești în Academie sau prin **?** din dreapta sus, pe fiecare pagină.

### Primii pași

- **Cum te descurci** (10 pași, aprox. 5 min) – Meniu, comutator de proiecte, căutare, Ctrl+K și „?” – interfața în cinci minute.
- **Academia și firma de exercițiu** (7 pași, aprox. 4 min) – Ghid complet, tururi de modul, insigne, starea predării și manualul.
- **Anulare, istoric și coș de gunoi** (8 pași, aprox. 3 min) – Orice modificare poate fi anulată: notificarea de după modificare, Ctrl+Z, istoric și coș de gunoi.
- **Raportare erori și listă de dorințe** (15 pași, aprox. 4 min) – Raportează o eroare cu captură de ecran, citește răspunsurile la „Sesizările mele” și votează funcții noi.

### Curs: condu-ți firma

- **Configurarea firmei: branding, echipă, drepturi, date fiscale** (6 pași, aprox. 15 min) – Datele firmei, logo și culori, date fiscale și de facturare, echipa cu drepturile potrivite – temelia pentru tot ce urmează.
- **Vânzări: pipeline, Lead scoring, secvențe, oferte** (6 pași, aprox. 15 min) – De la prospect la client: un pipeline potrivit procesului tău de vânzare, Lead scoring, secvențe personale și oferte cu semnătură.
- **Marketing: funneluri, formulare, email, social, atribuire** (6 pași, aprox. 15 min) – Pagină de destinație și listă de așteptare, formulare cu double opt-in, newsletter, Planificator social media și întrebarea ce canal aduce cu adevărat clienți.
- **Servicii pentru clienți: inbox, helpdesk, SLA-uri, bază de cunoștințe** (6 pași, aprox. 15 min) – Toate canalele într-un singur inbox, tichete cu SLA, o bază de cunoștințe care răspunde la întrebări înainte să fie puse.
- **Finanțe: facturi, SEPA, somații, DATEV, calculator de profit** (6 pași, aprox. 20 min) – Facturi cu XRechnung/ZUGFeRD, debitare directă SEPA, somații automate, export DATEV, contabilitate ușoară și calculatorul de profit pentru prețurile tale.
- **Proiecte și timp** (6 pași, aprox. 10 min) – Sarcini, proiecte, rutine recurente și pontaj – ca planul și săptămâna ta să nu trăiască doar în capul tău.
- **Angajați AI și automatizare** (6 pași, aprox. 15 min) – Fluxuri de lucru care îți iau din rutină și agenți AI cu limite clare: ciorne, aprobări, jurnal – nimic nu ajunge neverificat la clienți.
- **Indicatori și rutină săptămânală** (6 pași, aprox. 15 min) – Cockpitul CEO cu MRR, ARR, perioade de probă, conversie, rezilieri, surse și SLA – și un bilanț săptămânal în 30 de minute.
- **Protecția datelor și conformitate: GDPR, AVV, păstrare, GoBD** (6 pași, aprox. 15 min) – Consimțăminte cu dovadă, prelucrarea datelor, termene de ștergere și documente nemodificabile – ce preia aplicația și ce trebuie să rezolvi tu.
- **Scalare: echipă, roluri, snapshoturi, modul agenție** (6 pași, aprox. 15 min, agenție) – Când crește volumul: roluri în loc de drepturi individuale, șabloane în loc de muncă manuală, modul agenție pentru parteneri – și când angajezi în loc să automatizezi.

### Clienți și activitatea zilnică

- **Citirea dashboardului** (7 pași, aprox. 3 min) – Indicatori, contacte noi, programări, pipeline și surse de leaduri dintr-o privire.
- **Fișa proiectului și monitorizarea site-ului** (11 pași, aprox. 5 min) – Stare, verificarea site-ului la fiecare 10 minute, obiective, documente, sesiuni Claude și note despre server pe fiecare proiect.
- **Inbox: toate mesajele într-un singur loc** (7 pași, aprox. 5 min) – Email, SMS, chat, WhatsApp, Messenger, Instagram și apeluri – citește, filtrează, răspunde.
- **Apeluri și telefon în browser** (7 pași, aprox. 4 min) – Lista apelurilor, apeluri ratate, mesagerie vocală, sunat înapoi și telefonie direct în browser.
- **Calendare și rezervare online** (9 pași, aprox. 6 min) – Vezi programările, creează calendare cu pagină de programare, setează disponibilitatea și mementourile.
- **Sincronizarea calendarului cu Google și Outlook** (7 pași, aprox. 4 min) – Conectează propriul calendar Google sau Outlook, ca să nu existe rezervări duble.
- **Gestionarea contactelor** (13 pași, aprox. 7 min) – Caută, filtrează, creează, adaugă etichete, citește istoricul, importă și exportă.
- **Pipeline și oportunități** (10 pași, aprox. 5 min) – Trage oportunitățile ca niște carduri prin etape, ține valorile la zi, marchează-le câștigate/pierdute.
- **Sarcini** (7 pași, aprox. 3 min) – Creează sarcini, pune-le termen, bifează-le – și la contact.
- **Power Dialer: parcurgerea listelor de apeluri** (7 pași, aprox. 6 min) – Transformă liste inteligente sau etichete într-o listă de apeluri, sună contact după contact, notează rezultatul, stabilește reveniri – respectând automat consimțământul, „Nu deranja” și orele de apel.
- **Inbox de echipă: atribuie, amână, notează** (13 pași, aprox. 7 min) – Cine ce face: vizualizări, responsabili, stare, amânare, notițe interne, termene de răspuns și regulile pentru conversații noi.
- **Calendare de echipă: round robin, întrebări, plată, video** (13 pași, aprox. 8 min) – Distribuie rezervările în echipă, pune întrebări, încasează la rezervare, generează linkuri video și folosește formulare de rutare.
- **Planificarea proiectelor: proiecte, board și Gantt** (15 pași, aprox. 8 min) – Planifică proiecte cu sarcini, subsarcini și dependențe – ca listă, board, calendar sau diagramă Gantt.
- **Pontaj: cronometru, foi săptămânale, facturare** (14 pași, aprox. 6 min) – Înregistrează timpul cu cronometrul sau ulterior, aprobă săptămâni, analizează rapoarte și transformă-le în facturi.
- **Rapoarte și dashboarduri** (11 pași, aprox. 7 min) – Dashboard din șablon, perioadă și filtru, partajare, trimitere pe email – și rapoarte proprii.
- **Firme** (12 pași, aprox. 6 min) – Lista firmelor cu vizualizări, asociere automată după domeniul de email, pagina firmei cu asocieri – și unirea duplicatelor.
- **Obiecte personalizate și asocieri** (14 pași, aprox. 7 min) – Tipuri proprii de înregistrări, cum ar fi vehicule sau contracte: constructor de obiecte, înregistrări și asocieri cu etichete.
- **Proprietăți și grupuri** (12 pași, aprox. 5 min) – Câmpuri personalizate pentru contacte, firme, oportunități și obiecte personalizate – în grupuri, cu tip și text de ajutor – plus etichetele pentru asocieri.
- **Wiki: păstrarea cunoștințelor în echipă** (12 pași, aprox. 7 min) – Pagini în spații și niveluri, cu carduri live din CRM, liste de verificare, comentarii, istoric și link de partajare.
- **Chat de echipă: coordonare rapidă** (9 pași, aprox. 6 min) – Canale, mesaje directe și fire de discuție – cu carduri din CRM, comenzi precum /aufgabe și agentul AI.
- **Living Boards: spațiul tău de lucru, cum îl vrei** (12 pași, aprox. 7 min) – Compune-ți propria pagină de start din blocuri – trăgându-le sau spunând boardului ce vrei să vezi – cu istoric și anulare.
- **Secvențe: abordarea clienților noi în mai mulți pași** (11 pași, aprox. 7 min) – Din propria căsuță de email: emailuri, sarcini și apeluri cu timpi de așteptare – și se oprește imediat ce cineva răspunde.
- **Cote, duplicate și acces** (10 pași, aprox. 8 min) – Ținte și clasament pentru echipă, unirea curată a contactelor duplicate și stabilirea cine vede ce înregistrări.

### Marketing

- **Campanii și newslettere** (11 pași, aprox. 7 min) – Newslettere prin email sau SMS către etichete sau liste inteligente – cu trimitere de test și programare.
- **Email marketing: segmente, teste și livrabilitate** (13 pași, aprox. 8 min) – Șabloane gata făcute, grupuri țintă după comportament, teste A/B, trimitere la momentul optim și livrabilitate – pentru mai multe deschideri și mai puține mesaje în spam.
- **Designer de email** (10 pași, aprox. 6 min) – Emailuri frumoase prin drag & drop: secțiuni, blocuri, previzualizare pe telefon, email de test.
- **Automatizări (fluxuri de lucru)** (11 pași, aprox. 8 min) – Declanșator → acțiuni: trimite automat emailuri, pune etichete, creează sarcini, așteaptă, ramifică.
- **Planificator social media** (5 pași, aprox. 4 min) – Planifică postări pentru Instagram, Facebook, LinkedIn & co. – într-un calendar lunar.
- **Studio video** (8 pași, aprox. 5 min) – Din videoclipuri lungi, shorts alese de AI, cu subtitrări – verifică, ajustează și programează-le în Planificatorul social media.
- **Atribuire și publicitate** (9 pași, aprox. 6 min) – De unde vin leadurile și veniturile – UTM, campanii, funneluri – plus cost pe lead și ROAS din Meta/Google Ads.
- **Afiliați (program de parteneriat)** (8 pași, aprox. 5 min) – Partenerii te recomandă cu propriul link – aprobă și plătește comisioanele.
- **Fluxuri de lucru: găsirea și setarea pașilor** (12 pași, aprox. 6 min) – Peste 130 de acțiuni și peste 140 de declanșatoare: selecție cu căutare și ajutor, formulare pentru fiecare pas, declanșatoare pe teme și filtre pentru fiecare declanșator.
- **Fluxuri de lucru: testare, versiuni și schimb** (9 pași, aprox. 5 min) – Testează cu date de exemplu, citește jurnalul pentru fiecare pas, publică ciorne, restaurează versiuni și schimbă fluxuri de lucru ca JSON.
- **Lead scoring: MQL și SQL** (12 pași, aprox. 7 min) – Puncte pentru proprietăți potrivite și activitate, praguri precum MQL și SQL, diminuare în timp – și scorul la contact și în lista de contacte.
- **Canvas: desenează, planifică, creează** (15 pași, aprox. 8 min) – Boarduri infinite cu forme, săgeți, notițe și designuri – cu carduri live din CRM, desen cu AI și lucru în comun.
- **Reclame: Meta și Google** (15 pași, aprox. 8 min) – Creează, verifică și gestionează campanii pe Facebook, Instagram și Google direct în HyperLevel – totul pornește în pauză, iar banii se cheltuie doar după confirmarea ta.
- **Webinarii: înscrieri și vânzări automate** (15 pași, aprox. 8 min) – Redă un video la ora programată, strânge înscrieri, trimite mementouri, afișează întrebări și oferta – și vezi cine a participat și cât timp.
- **Comentariu-în-DM pe Instagram și Facebook** (9 pași, aprox. 6 min) – Răspunde public la un cuvânt-cheie din comentariu, trimite linkul în privat și creează contactul.
- **„Primește webhook” în fluxurile de lucru** (10 pași, aprox. 6 min) – Primește prin webhook date din magazine, Typeform & co.: URL secret, date de test, asocierea câmpurilor și semnătură.

### Site-uri, cursuri și comunitate

- **Construirea de funneluri și site-uri** (13 pași, aprox. 8 min) – Pagini de destinație și site-uri complete din blocuri – cu previzualizare live, SEO și domeniu propriu.
- **Constructor de site-uri: șabloane, secțiuni și design** (9 pași, aprox. 9 min) – Pornește de la unul din 23 de șabloane, trage secțiuni cu coloane, finisează pentru telefon și tabletă, stabilește o dată culorile și antetul pentru tot site-ul.
- **Colecții, redirecționări, accesibilitate și statistici** (9 pași, aprox. 8 min) – Întreține echipa, proiectele sau produsele ca o colecție, redirecționează adrese vechi, verifică accesibilitatea paginii și vezi la fiecare pas unde renunță vizitatorii.
- **Scrierea blogului** (6 pași, aprox. 5 min) – Articole în Markdown cu imagine de copertă – ciornă, programate sau publicate, cu RSS și sitemap.
- **Teste A/B** (5 pași, aprox. 5 min) – Testează două versiuni ale unei pagini una împotriva celeilalte – cu obiectiv, împărțire și câștigător dintr-un clic.
- **Formulare și sondaje** (14 pași, aprox. 8 min) – Construiește câmpuri, trimite leaduri în CRM, pornește fluxuri de lucru, încorporează – și întrebare cu întrebare, cu puncte și șabloane gata făcute.
- **Cursuri și zonă pentru membri** (14 pași, aprox. 9 min) – Cursuri online cu propriul video, module și lecții – acces prin etichetă, cumpărare, flux de lucru sau manual; trasee de învățare, cohorte, discuții și analiză.
- **Comunitate** (15 pași, aprox. 10 min) – Grupuri cu canale, postări, evenimente, puncte și clasament – cu pagină publică de aderare, niveluri plătite, statistici, provocări, apeluri live și mesaje.
- **Chestionare, teme și certificate** (10 pași, aprox. 8 min) – Verifică cunoștințele, evaluează temele și emite certificate cu PDF și pagină de verificare.

### Venituri

- **Facturi și oferte** (15 pași, aprox. 7 min) – Emite o factură, finalizeaz-o, trimite-o ca PDF/XRechnung, înregistrează plăți, stornează – conform GoBD, cu oferte și abonamente.
- **Produse și linkuri de cumpărare** (7 pași, aprox. 5 min) – Creează servicii cu prețuri – și vinde-le cu Stripe ca pagină de cumpărare /buy/…, inclusiv order bump și upsell.
- **Conectarea Stripe și order bumps** (5 pași, aprox. 5 min) – Plată online cu cardul, SEPA, Apple/Google Pay – chei, webhook, mod de test, order bump și upsell.
- **Semnarea online a contractelor** (5 pași, aprox. 4 min) – Șabloane cu substituenți, link pentru semnare, sumă de control și jurnal.
- **Contabilitate ușoară: documente, înregistrări, DATEV** (14 pași, aprox. 8 min) – Strânge documente, pregătește înregistrările, reconciliază banca și predă totul consultantului fiscal – fără a înlocui un software certificat.
- **Stoc și achiziții** (11 pași, aprox. 6 min) – Articole, stocuri și locații de depozitare, stoc minim cu avertizare, comenzi la furnizori, inventar și evaluarea stocului.
- **Calculator de profit: ce rămâne?** (15 pași, aprox. 8 min) – Introdu prețuri, număr de clienți, costuri și taxe și vezi imediat ce rămâne după toate – cu tabel, prag de rentabilitate, prognoză și scenarii.
- **Plata în rate: clienții plătesc eșalonat** (8 pași, aprox. 5 min) – Atașează un plan de rate la un produs, oferă-l pe pagina de cumpărare și vezi cât a plătit fiecare.
- **Somații: plăți eșuate și facturi restante** (14 pași, aprox. 8 min) – Prinde plățile de abonament eșuate, revino asupra facturilor restante și lasă clienții să-și gestioneze singuri abonamentul.
- **SEPA: debitare directă fără procesator de plăți** (12 pași, aprox. 7 min) – Obține mandate, încasează facturile neplătite prin debitare directă, înregistrează debitele returnate și generează fișiere de transfer pentru furnizori.
- **Oferte: de la oportunitate la semnătură** (11 pași, aprox. 8 min) – Poziții la oportunitate, o ofertă cu opțiuni și avans, semnătură online și factură.
- **Contabilitate: Lexware Office și sevDesk** (6 pași, aprox. 4 min) – Facturile finalizate ajung automat în Lexware Office sau sevDesk, încasările se întorc – iar oportunitățile câștigate, dacă vrei, în Google Ads.

### Reputație

- **Colectarea recenziilor** (7 pași, aprox. 4 min) – Trimite solicitări de recenzie: 4–5★ merg la Google, criticile rămân intern – plus widget pentru site.
- **Profil de companie Google** (5 pași, aprox. 4 min) – Conectează profilul: toate recenziile, răspunsuri directe, publicare de postări Google.

### Service și suport

- **Tichete: gestionarea solicitărilor clienților** (14 pași, aprox. 8 min) – Filtrare, vizualizări, crearea unui tichet, răspuns sau notiță, SLA sub control – plus privirea de ansamblu și încărcarea echipei.
- **Bază de cunoștințe și centru de ajutor** (11 pași, aprox. 6 min) – Scrie articole de ajutor pe categorii, publică-le și afișează-le în centrul de ajutor public – și ca sugestii atunci când răspunzi.
- **Sondaje (CSAT și NPS) și Health Score** (9 pași, aprox. 6 min) – Satisfacția după tichetele rezolvate, recomandarea prin sondaj NPS și semaforul clientului din toate semnalele.
- **Configurarea suportului: SLA-uri, echipe și atribuire** (12 pași, aprox. 10 min) – Ținte SLA și ore de program, pipeline-uri de tichete, echipe și reguli de atribuire, Email → Tichet, răspunsuri, CSAT, portal și Health Score.

### AI

- **Analiza discuțiilor: rezumat, sarcini, scorecarduri** (9 pași, aprox. 6 min) – Transcrie și analizează apelurile înregistrate și înregistrările ședințelor: rezumat, sarcini, ton, timp de vorbire, cuvinte de umplutură – și evaluează-le cu scorecarduri.
- **Configurarea Asistentului AI** (10 pași, aprox. 6 min) – Claude propune răspunsuri, rezumă, se ocupă de chatul de pe site – cu propria cheie și limită lunară.
- **Agent telefonic AI** (6 pași, aprox. 5 min) – Claude preia apeluri, face programări, notează mesaje și transferă apeluri.
- **Conectarea instrumentelor AI (Codex, ChatGPT, Claude)** (10 pași, aprox. 5 min) – Codex, Claude Code, Cursor, ChatGPT și Claude.ai lucrează direct cu HyperLevel – cu propria cheie sau prin conectare (OAuth).
- **Instrumentele Claude (MCP)** (5 pași, aprox. 4 min, agenție) – Claude & co. lucrează direct cu HyperLevel: contacte, oportunități, inbox, ciorne de blog, rapoarte.
- **Agentul AI** (10 pași, aprox. 5 min) – Un angajat AI pe fiecare pagină: caută, rezumă, creează și rezolvă sarcini – cu confirmare înainte de orice modificare.
- **Furnizori AI (BYOK)** (8 pași, aprox. 4 min) – Orice model cu propria ta cheie: OpenAI, Anthropic, Gemini, OpenRouter, Groq, modele locale, fal.ai, kie.ai și altele.
- **AI Studio: construiește aplicații în chat (beta)** (5 pași, aprox. 3 min) – Cu propria cheie Claude, OpenAI sau OpenRouter, construiește în chat mici aplicații și site-uri, verifică-le în previzualizare și publică-le la o adresă proprie.
- **AI Studio: imagini, videoclipuri și voce** (12 pași, aprox. 5 min) – Cu propriul furnizor AI (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) generează imagini, videoclipuri, muzică și voce – cu orice model.
- **Atelier: dorințele tale, construite** (15 pași, aprox. 6 min) – O dorință devine plan, iar după confirmarea ta, o configurare sau un plugin propriu – la început doar pentru tine.
- **Marketplace: descoperirea și instalarea pluginurilor** (8 pași, aprox. 4 min) – Pluginuri cu categorii, căutare, previzualizare live și evaluări – instalare cu o listă clară de permisiuni.
- **Voce și recunoaștere vocală** (10 pași, aprox. 6 min) – Voce proprie pentru agentul telefonic și agentul AI, buton de microfon, mesagerie vocală ca text – cu furnizorul tău (ElevenLabs, OpenAI, Deepgram, local …).
- **Construirea fluxurilor de lucru cu AI** (8 pași, aprox. 5 min) – Descrie un proces în limbaj obișnuit, verifică propunerea și salveaz-o ca ciornă.

### Setări și canale

- **Meniu telefonic, programe orare și cozi de așteptare** (9 pași, aprox. 7 min) – Întâmpină apelanții cu un mesaj, distribuie-i pe taste, ține cont de program și sărbători, fă să sune în grupuri și cozi – și testează fluxul în prealabil.
- **Cumpărarea și alocarea numerelor, apeluri pe sursă** (5 pași, aprox. 6 min) – Cumpără și eliberează numere de telefon la Twilio, dă fiecărui număr o destinație, numere de urmărire pe campanie și numere din pool pentru site – cu analiza apelurilor pe sursă.
- **Conectarea căsuței de email: Gmail și Outlook** (12 pași, aprox. 5 min) – Conectează direct Gmail sau Outlook: emailuri în inbox, răspunsuri din HyperLevel în același fir, arhivare, etichete, ciorne și trimitere programată.
- **Modul spațial și XR: lucru cu privirea, gestul de ciupire și ochelari** (9 pași, aprox. 5 min) – Ținte mari pentru Vision Pro, Quest și Android XR, patru pagini alăturate pe ecranul uriaș al ochelarilor – și boarduri ca panouri plutitoare în cameră.
- **Securizarea contului tău** (6 pași, aprox. 4 min) – Parolă, autentificare în doi pași, dispozitive conectate și mod luminos/întunecat.
- **Personalizarea aspectului** (11 pași, aprox. 5 min) – Temă, culoare de accent, culorile zonelor, bară laterală îngustă, pachet de pictograme și ce zone apar în meniu.
- **Aplicație și notificări push** (5 pași, aprox. 3 min) – Instalează HyperLevel ca aplicație și activează push pentru mesaje, căderi de site, sarcini și plăți.
- **Setări: elementele de bază** (11 pași, aprox. 7 min) – Datele firmei, trimitere email și SMS, date de facturare, câmpuri personalizate și etichete, API.
- **Consimțământ și legal** (11 pași, aprox. 8 min) – Obține consimțăminte cu dovadă, banner de cookie-uri, texte juridice și pagină de comandă conform dreptului german – ca ciornă, nu ca consultanță juridică.
- **Canale: WhatsApp, Messenger, Instagram** (5 pași, aprox. 5 min) – Conectează aplicația Meta, ca mesajele de WhatsApp, Messenger și Instagram să ajungă în inbox.
- **Alte canale: Telegram, Discord, Slack, push** (7 pași, aprox. 6 min) – Conectează un bot Telegram, o comunitate Discord, Slack pentru echipă și push în browser către contacte.
- **Telefonie și telefon în browser** (5 pași, aprox. 6 min) – Conectează Twilio, redirecționare, ore de program, mesagerie vocală – și telefonie în browser.
- **Chat pe site** (5 pași, aprox. 3 min) – Bulă de chat pentru orice site – mesajele ajung în inbox, iar Asistentul AI poate răspunde opțional.
- **Echipă și accesuri** (6 pași, aprox. 4 min, agenție) – Creează conturi pentru angajați și clienți, acordă drepturi pe zone, resetează 2FA.
- **Contul tău cloud** (11 pași, aprox. 5 min) – Doar pentru conturile găzduite: plan și facturi, echipă, consum, export de date și ștergerea contului.
- **Migrare: de la instrumentul actual aici** (14 pași, aprox. 7 min) – Preia contacte, oportunități, tichete, proiecte, pagini wiki, tabele, formulare, programări și altele din 24 de instrumente – de la Mailchimp la sevDesk – cu previzualizare, rulare de probă și anulare.
- **Verificarea livrării emailurilor** (9 pași, aprox. 5 min) – Verifică SPF, DKIM, DMARC și MX ale domeniului expeditor și copiază înregistrările DNS lipsă, cu instrucțiuni în germană – ca să nu ajungă campaniile în spam.
- **Memorie de cunoștințe (Cognee)** (9 pași, aprox. 5 min) – Interoghează un graf de cunoștințe din wiki, notițe, tichete & co. – doar cu ce permite explicit subcontul tău, cu anonimizare și ștergere.
- **Catalog de integrări și aplicații** (7 pași, aprox. 4 min) – Ce este conectat și ce mai e posibil: toate integrările cu stare, instrucțiuni și drum direct la configurare.
- **Composio: conectează peste 250 de aplicații** (9 pași, aprox. 6 min) – Conectează Slack, HubSpot, Shopify, Google Sheets & co. prin Composio, folosește-le în fluxuri de lucru, primește evenimente din aplicații și pune-le la dispoziția AI și MCP.
- **Nango: aplicații cu propriile aplicații OAuth** (7 pași, aprox. 5 min) – Conectează sute de API-uri prin Nango – agenția configurează o singură dată o aplicație OAuth pentru fiecare furnizor, subconturile apasă doar „Conectează”.
- **Servere MCP externe ca instrumente** (8 pași, aprox. 6 min) – Leagă GitHub, Notion, Linear, Zapier & co. prin MCP: aprobă instrumente, folosește-le în fluxuri de lucru și în agentul AI, transmite-le lui Claude și Codex.
- **Zapier, Make & n8n (REST hooks)** (7 pași, aprox. 5 min) – Cheie API pe instrument, declanșatoare instant prin REST hook, jurnal de livrare și referința API.
- **Migrare din HubSpot** (8 pași, aprox. 5 min) – Preia contacte, firme, oportunități, notițe, sarcini, activități și tichete din HubSpot – cu rulare de probă și progres.
- **Aplicație pentru telefon și widgeturi** (7 pași, aprox. 4 min) – Instalează și asociază aplicația Android, gestionează dispozitivele asociate, widgeturile și notificările.
- **iPhone și iPad: HyperLevel ca aplicație** (9 pași, aprox. 4 min) – Adaugă pe ecranul principal, activează notificările și numărul pe pictogramă, vizualizarea pentru iPad și scurtăturile de tastatură.

### Agenție și operare

- **Personal: concedii, absențe, angajați** (13 pași, aprox. 7 min) – Cereri și aprobări de concediu, calendar de echipă, date despre angajați cu câmpuri salariale protejate și liste de verificare pentru angajare și plecare.
- **Prezentarea agenției** (7 pași, aprox. 5 min, agenție) – Toate proiectele cu indicatori și starea site-urilor, contacte, oportunități, sarcini și documente din toate proiectele.
- **Clienți și snapshoturi** (5 pași, aprox. 4 min, agenție) – Clienți noi în câteva secunde: subcont dintr-un pachet de start, cont de client, branding propriu.
- **Modul SaaS** (5 pași, aprox. 5 min, agenție) – Vinde subconturi ca abonament: planuri, pagină de înscriere, limite, plăți prin Stripe-ul agenției.
- **Operare în cloud** (12 pași, aprox. 7 min, agenție) – Operarea versiunii găzduite: indicatori, clienți, prețuri, fair use, plăți eșuate, Stripe și texte juridice.
- **White-label și domenii** (7 pași, aprox. 5 min, agenție) – Nume, logo, culoare și domeniu de aplicație proprii – plus domenii pentru site-urile clienților.
- **Conectare: SSO, passkeys și reguli** (7 pași, aprox. 6 min, agenție) – Cum se conectează echipa și clienții: Google, Microsoft, GitHub, Apple, furnizor SSO propriu, passkeys, link pe email – cu reguli pentru conturi noi și 2FA.
- **Integrări: OAuth, căsuțe de email, Postiz** (5 pași, aprox. 5 min, agenție) – Aplicații Google/Microsoft pentru calendare și profilul Google, sincronizare IMAP a căsuțelor de email și Planificatorul social media.
- **Sincronizare Todoist** (5 pași, aprox. 3 min, agenție) – Sincronizează în ambele direcții sarcinile tuturor proiectelor cu Todoist-ul tău.
- **Oglindă Supabase** (5 pași, aprox. 3 min, agenție) – Proiecte, contacte, oportunități, sarcini, facturi și documente, continuu în Supabase-ul tău.
- **Operare: copii de siguranță, jurnal, incidente** (6 pași, aprox. 6 min, agenție) – Fă copii de siguranță, citește jurnalul, verifică resursele serverului – și află ce faci când un site e picat.
- **Linkuri de partener** (5 pași, aprox. 2 min, agenție) – Linkurile „Creează cont” către furnizori: înlocuiește linkurile de partener, dezactivează-le individual sau complet și vezi clicurile.
