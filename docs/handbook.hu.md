[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · **Magyar** · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Kézikönyv: A cég átvétele a HyperLevel segítségével

Ez a kézikönyv az **Akadémia** (a HyperLevel *Akadémia* menüpontja) teljes, **„A cég átvétele”** című útmutatójának nyomtatott változata. 14 fejezetben vezeti végig az utódot mindazon, ami a cég vezetéséhez szükséges – a biztonságos hozzáféréstől a napi rutinon át a szerver üzemeltetéséig. Az egész körülbelül 5 órát vesz igénybe; minden fejezet külön is elvégezhető, és később folytatható.

> A fejezeteket a legjobb közvetlenül az alkalmazásban elvégezni: ott a bemutató kijelöl minden mezőt és gombot, elmagyarázza, és megvárja, amíg kipróbálja. Gyakorláshoz az Akadémia kérésre létrehoz egy **gyakorlócéget** kitalált ügyfelekkel – ott semmi nem romolhat el, és semmi nem kerül kiküldésre.

**Tartalom**

1. [Hozzáférés és biztonság](#1-fejezet-hozzáférés-és-biztonság) – Jelszó, kétlépcsős belépés, eszközök, kinek van hozzáférése – és hol vannak a belépési adatok (soha nem olvasható szövegként).
2. [Ügynökségi áttekintés](#2-fejezet-ügynökségi-áttekintés) – Projektek és ügyfelek, projektváltó, Ctrl+K és az egyes projektek Claude-munkamenetei.
3. [Napi rutin](#3-fejezet-napi-rutin) – A 15 perces reggeli kör: postaláda (WhatsApp és hívások is), feladatok, időpontok, pipeline, hibajegyek – és a saját irányítópultja.
4. [Ügyfelek és projektek](#4-fejezet-ügyfelek-és-projektek) – Kontakt- és cégadatlapok, egyéni objektumok és tulajdonságok, projektadatlap, weboldal-figyelés, dokumentumok és Claude-artefaktumok.
5. [Marketing](#5-fejezet-marketing) – Kampányok az e-mail-tervezővel, közösségimédia-tervező, munkafolyamatok, attribúció, affiliate, hirdetés, leadpontozás és marketingriportok.
6. [Weboldalak és funnelek](#6-fejezet-weboldalak-és-funnelek) – Oldalszerkesztő, blog, A/B-tesztek, űrlapok, naptárfoglalás és saját domainek.
7. [Kurzusok és közösség](#7-fejezet-kurzusok-és-közösség) – Online kurzusok, tagoknak szóló terület és közösségi csoportok – hozzáférés, moderálás, tagok.
8. [Bevétel](#8-fejezet-bevétel) – Számlák és árajánlatok, Stripe, termékek és vásárlási linkek, könyvelés Normannal, szerződések.
9. [Hírnév](#9-fejezet-hírnév) – Értékelések gyűjtése, Google-profil csatlakoztatása, válaszadás a véleményekre.
10. [Szerviz és támogatás](#10-fejezet-szerviz-és-támogatás) – Hibajegyek és SLA-k, hozzárendelés, támogatási postafiók, tudásbázis, elégedettség (CSAT/NPS) és veszélyeztetett ügyfelek a health score-ban.
11. [AI](#11-fejezet-ai) – AI-asszisztens a postaládában és a csevegésben, AI telefonos ügynök és a Claude-eszközök (MCP).
12. [Beállítások és integrációk](#12-fejezet-beállítások-és-integrációk) – Csatornák, telefónia, Stripe, integrációs katalógus, Zapier/Make/n8n, HubSpot-importálás, OAuth, Todoist, Supabase, Android-alkalmazás, SaaS, white-label, domainek, snapshotok.
13. [Üzemeltetés](#13-fejezet-üzemeltetés) – Biztonsági mentések, napló, a heti szerver-erőforrás rutin és teendők, ha leáll egy weboldal.
14. [Záró ellenőrzőlista](#14-fejezet-záró-ellenőrzőlista) – Pipáljon ki mindent: hozzáférések, küldés, fizetések, biztonsági mentések, weboldalak, automatizálások – és a céget átvette.

---

## 1. fejezet: Hozzáférés és biztonság

Jelszó, kétlépcsős belépés, eszközök, kinek van hozzáférése – és hol vannak a belépési adatok (soha nem olvasható szövegként). *(kb. 20 perc)*

1. **Üdvözöljük az átvételnél** – Ez az útmutató 14 fejezetben végigvezeti Önt mindazon, amire a cég vezetéséhez szüksége van a következő rendszerrel: HyperLevel. Egy fejezet 10–35 percig tart. A ✕ jellel bármikor szünetet tarthat – az Akadémiában pontosan itt folytatódik.
2. **A belépési adatok alapszabálya** – A jelszavak, API-kulcsok és tokenek **jelszókezelőbe** valók (pl. 1Password vagy Bitwarden) – soha nem jegyzetbe, e-mailbe, csevegésbe vagy a projektadatlapra. A mentett titkos adatokat HyperLevel soha többé nem mutatja meg, csak annyit: „megadva”.
3. **Az Ön jelszava** *(Beállítások → Saját fiók)* – Mástól kapta a jelszavát? Akkor változtassa meg most – legyen hosszú, egyedi, a jelszókezelőből.
4. **Kétlépcsős belépés bekapcsolása** – 2FA mellett egy ellopott jelszó már nem elég. Belépéskor HyperLevel egy 6 jegyű kódot is kér a hitelesítő alkalmazásból. – *Így működik:* Kattintson a **2FA beállítása** gombra, olvassa be a QR-kódot az alkalmazással, és írja be a kódot.
5. **Tartalék kódok mentése** – A bekapcsolás után megjelennek a tartalék kódok. Mentse őket a jelszókezelőbe, vagy nyomtassa ki – ezek segítenek, ha elveszik a telefon.
6. **Bejelentkezett eszközök** – Átadáskor: jelentkeztessen ki minden más eszközt. Utána már csak Ön marad belépve.
7. **Kinek van hozzáférése?** *(Beállítások → Csapat)* – Törölje a volt munkatársak hozzáféréseit, és ellenőrizze, ki **adminisztrátor**. Minden adminisztrátornál legyen zöld 2FA-jel – ha nincs, „2FA visszaállítása”, majd állítassa be újra.
8. **Átadás állapota** *(Akadémia)* – Itt egy pillantással látja, kinek nincs még 2FA-ja, mi van beállítva és mi hiányzik. A végén visszatérünk rá.
9. **Kulcsok Claude és társai számára** *(Ügynökség → API és MCP)* – Az ügynökségi kulcsok hozzáférést adnak Claude (MCP) és más programok számára. Törölje az ismeretlen vagy régi kulcsokat; az újak csak egyszer jelennek meg – azonnal tegye őket a jelszókezelőbe.
10. **Az alfiók API-kulcsai** *(Beállítások → API és webhookok)* – Ugyanez alfiókonként: amit nem ismer, törölje. Az „Utoljára használva” mutatja, mire van még szükség.
11. **Fiókok a következő rendszeren kívül: HyperLevel** – Írja össze a céghez tartozó összes fiókot: domainszolgáltató, szerver (pl. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-mail-postafiók. Mindegyikre igaz: a belépési adat a jelszókezelőben, 2FA bekapcsolva, a számlázási és kapcsolattartó e-mail naprakész.

**Ezt tanulta meg:**

- Hová valók a belépési adatok: jelszókezelőbe, soha nem jegyzetbe vagy levélbe
- Saját hozzáférés védelme 2FA-val és tartalék kódokkal
- Idegen eszközök kijelentkeztetése
- Hozzáférések, adminisztrátorok és kulcsok ellenőrzése

Bővebben: [Funkciók: biztonság](../README.md#features)

---

## 2. fejezet: Ügynökségi áttekintés

Projektek és ügyfelek, projektváltó, Ctrl+K és az egyes projektek Claude-munkamenetei. *(kb. 15 perc)*

1. **Minden projekt** *(Ügynökség → Projektek)* – Minden kártya egy projekt vagy ügyfél (alfiók) – állapottal, a weboldal elérhetőségével, nyitott üzletekkel, feladatokkal és levelekkel. Egy kattintással beléphet.
2. **Az Ön projektje** *(Projekt)* – Minden projektnek van adatlapja: mi ez, hogyan halad, mi hol található.
3. **Projektváltó** – Bal felül válthat a projektek között – kereséssel. A legutóbb használtak vannak felül.
4. **Ctrl+K** – A parancssáv megtalálja a projekteket, oldalakat, dokumentumokat és Claude-munkameneteket. – *Így működik:* Kattintson az **Ugrás** gombra, vagy nyomja meg a Ctrl+K billentyűket.
5. **Próbálja ki** – Írja be egy projekt nevét, és nyomjon Entert. Az Esc bezárja a sávot.
6. **Claude-munkamenetek** – Sok projekthez tartozik egy Claude-munkamenet (claude.ai/code), ahol a projekten dolgoznak. A link itt és a Claude gombon található – így a folyamatban lévő fejlesztést is átveheti.
7. **Dokumentumok és artefaktumok** – A projekt riportjai, koncepciói és Claude-artefaktumai. Átvételkor olvassa végig őket egyszer.
8. **Ügyfelek** *(Ügynökség → Ügyfelek)* – Minden ügyfél kontaktokkal, weboldalakkal és belépésekkel. Itt vehet fel új ügyfelet is.
9. **Minden projektre** *(Ügynökség → Projektek)* – A kontaktok, üzletek, feladatok és dokumentumok projekteken átívelően is elérhetők – hasznos a reggeli áttekintéshez.
10. **Segítség mindig van** – Ha egy oldalon elakad, kattintson jobb felül a **?** jelre – ott indul a megfelelő bemutató.

**Ezt tanulta meg:**

- Minden projekt és ügyfél megtalálása
- Gyors ugrás projektváltóval és Ctrl+K-val
- Hol találhatók egy projekt Claude-munkamenetei és dokumentumai
- Projekteken átívelő listák használata

Bővebben: [Ügynökségként](../README.md#features)

---

## 3. fejezet: Napi rutin

A 15 perces reggeli kör: postaláda (WhatsApp és hívások is), feladatok, időpontok, pipeline, hibajegyek – és a saját irányítópultja. *(kb. 20 perc)*

1. **A reggeli kör** – Minden reggel ugyanaz a kör, kb. 15 perc: 1. irányítópult, 2. postaláda, 3. nem fogadott hívások, 4. feladatok, 5. időpontok, 6. pipeline – és ha ügyfélszolgálatot is végeznek: 7. hibajegyek. Több projektnél először az ügynökségi áttekintés.
2. **1. Irányítópult** *(Irányítópult)* – Elég egy pillantás: új kontaktok, üzenetek, időpontok, bevétel. Szokatlan számok? Járjon utána.
3. **2. Postaláda: csak az újak** *(Beszélgetések)* – E-mail, SMS, WhatsApp, Messenger, Instagram, csevegés és hívások mind ide érkeznek. – *Így működik:* Kattintson az **Új** gombra.
4. **Feldolgozás** – Fentről lefelé: megnyitni, válaszolni vagy feladatként feljegyezni. A „Piszkozatok” alatt az AI-asszisztens válaszai és az importált levélpiszkozatok várnak jóváhagyásra.
5. **Válaszadás** – Az előzmények alján válassza ki a csatornát, és írjon. WhatsAppnál 24 órás ablak érvényes – utána csak sablonnal.
6. **3. Nem fogadott hívások** *(Hívások)* – Akik hívtak, de senkit nem értek el – meghallgatható hangpostával. – *Így működik:* Kattintson a **Nem fogadott** gombra.
7. **Visszahívás** – A „Visszahívás” először Önt csörgeti (telefonon vagy böngészőben), majd összekapcsolja a hívást.
8. **4. Feladatok** *(Feladatok)* – Mi esedékes ma, mi lejárt (piros)? Pipálja ki az elvégzetteket, az újakat dátummal hozza létre.
9. **5. Időpontok** *(Naptár)* – A közelgő időpontok. Egy időpont után állítsa be az állapotot (megjelent / nem jelent meg) – ez számít az irányítópulton, és munkafolyamatokat indíthat.
10. **6. Pipeline** *(Üzletek)* – Léptesse tovább az üzleteket, frissítse az értékeket, jelölje a megnyerteket és elveszítetteket. A gondozott pipeline az Ön bevétel-előrejelzése.
11. **7. Hibajegyek** *(Hibajegyek)* – Ha végeznek ügyféltámogatást: rendezzen „SLA szerint először” módon, és szűrjön a „Nincs hozzárendelve” értékre – a veszélyeztetettek kerülnek sorra először. Bővebben a „Szerviz és támogatás” fejezetben.
12. **Reggeli irányítópultja** *(Riportok)* – A **Riportok** alatt egy kattintással sablonból hozhat létre irányítópultot (pl. „Értékesítés” vagy „Aktivitás”) – és az „E-mailben” lehetőséggel minden reggel elküldetheti magának.
13. **Minden projekt egyszerre** *(Ügynökség → Feladatok)* – Több projektnél: az Ügynökség → Feladatok az összes projekt nyitott feladatát mutatja, a lejártakat elöl.
14. **Tipp: push értesítés a telefonra** *(Beállítások → Saját fiók)* – Kapcsolja be a push értesítéseket, így nem kell folyton ellenőriznie: új üzenetek, esedékes feladatok, fizetések.

**Ezt tanulta meg:**

- A reggeli kör állandó sorrendje
- Olvasatlan üzenetek és nem fogadott hívások feldolgozása
- Feladatok és időpontok szemmel tartása
- A pipeline gondozása
- Saját irányítópult használata a Riportok alatt

Bővebben: [Funkciók áttekintése](../README.md#features)

---

## 4. fejezet: Ügyfelek és projektek

Kontakt- és cégadatlapok, egyéni objektumok és tulajdonságok, projektadatlap, weboldal-figyelés, dokumentumok és Claude-artefaktumok. *(kb. 25 perc)*

1. **Ügyfél megkeresése** *(Kontaktok)* – Név, e-mail, telefon vagy cég – a keresés mindent megtalál. – *Így működik:* Keressen egy ügyfelet, pl. „Anna”.
2. **Megnyitás** – A sorra kattintva megnyílik a kontakt adatlapja minden adattal és az előzményekkel. – *Így működik:* Kattintson egy kontaktra.
3. **Az adatlap** – Minden adat, egyéni mezők, címkék, „Ne zavarjanak” és műveletek: hívás, értékelés kérése, számla írása.
4. **Az előzmények** – Minden, ami az ügyféllel történt: üzenetek, időpontok, űrlapok, vásárlások, jegyzetek, feladatok. A fontos ügyfeleknél olvasson végig mindent egyszer.
5. **Címkék** – A címkék vezérlik a hírleveleket, munkafolyamatokat és kurzus-hozzáféréseket. Megfontoltan módosítsa őket – egy eltávolított címke például megszüntetheti egy kurzus elérését.
6. **Cégek** *(Cégek)* – A kontaktok cégekhez tartoznak – automatikusan a „Cég” mező vagy az e-mail-domain alapján. A cég oldala mutatja a cég összes kontaktját, üzletét, hibajegyét és feladatát.
7. **Duplikált cégek** – Átvétel után gyakran duplán szerepelnek a cégek („Muster GmbH” és „Muster”). Keressen rá a névre, és a cég oldalán az „Egyesítés” gombbal vonja össze őket.
8. **Egyéni objektumok** *(Objektumok)* – Vannak egyéni objektumok, például projektek, szerződések vagy járművek? Itt és az oldalsávban találhatók – rekordokkal és a kontaktokhoz, cégekhez fűződő kapcsolatokkal.
9. **A projektadatlap** *(Projekt)* – Mi a projekt, milyen célok, milyen linkek, milyen szerverek? Tartsa naprakészen – ez a cég emlékezete.
10. **Weboldal-figyelés** – Zöld = a weboldal válaszol. 10 percenként ellenőrizzük; leállás esetén értesítés érkezik.
11. **Weboldal megadása** – Ha hiányzik a cím, a figyelés is ki van kapcsolva.
12. **Dokumentumok és artefaktumok** – Koncepciók, riportok és Claude-artefaktumok. Claude az MCP-eszközökön át közvetlenül ide helyezi a riportokat.
13. **Minden dokumentum** *(Ügynökség → Dokumentumok)* – Az összes projekt minden dokumentuma egy helyen – Ctrl+K-val is megtalálható.
14. **Tulajdonságok** *(Tulajdonságok)* – Hiányzik egy információ (pl. „Szerződés vége”)? A Tulajdonságok alatt egyéni mezőket hozhat létre kontaktokhoz, cégekhez, üzletekhez és egyéni objektumokhoz – csoportokban, súgószöveggel.

**Ezt tanulta meg:**

- Ügyfél megkeresése és minden adatának megtekintése
- Címkék és jegyzetek értelmes használata
- Cégek, egyéni objektumok és tulajdonságok
- A projektadatlap naprakészen tartása
- Weboldal-figyelés, dokumentumok és Claude-artefaktumok

Bővebben: [Funkciók: kontaktok és projektek](../README.md#features)

---

## 5. fejezet: Marketing

Kampányok az e-mail-tervezővel, közösségimédia-tervező, munkafolyamatok, attribúció, affiliate, hirdetés, leadpontozás és marketingriportok. *(kb. 30 perc)*

1. **Mi fut éppen?** – Átvételkor először nézze meg, mi történik automatikusan: aktív munkafolyamatok, ütemezett kampányok, ütemezett közösségimédia-bejegyzések. Előbb értse meg, aztán módosítson.
2. **Kampányok** *(Kampányok)* – Hírlevél e-mailben vagy SMS-ben. Az ütemezett kampányok maguktól elindulnak – ellenőrizze, még aktuálisak-e.
3. **Sablonok és tervező** – A sablonokat a postaláda és minden munkafolyamat használja. Az e-mail-tervezővel alakíthatók (külön bemutatója van).
4. **Automatizálások** *(Automatizálások)* – A munkafolyamatok a háttérben futnak – pl. üdvözlő e-mailek, emlékeztetők, „Nem fogadott hívás → SMS”. Az „aktív” állapot azt jelenti: valóban fut.
5. **A lista ellenőrzése** – Nyisson meg minden aktív munkafolyamatot egyszer: trigger, lépések, előzmények. Amire már senkinek nincs szüksége, azt törlés helyett szüneteltesse.
6. **Közösségimédia-tervező** *(Közösségimédia-tervező)* – Ütemezett bejegyzések Instagramra, Facebookra, LinkedInre és társaira havi naptárban.
7. **Honnan jönnek az ügyfelek?** *(Attribúció → Riport)* – Az attribúció forrás, kampány vagy funnel szerint mutatja a leadeket, üzleteket és bevételt – külső követés nélkül.
8. **Reklám** – Ha a Meta vagy Google Ads csatlakoztatva van: leadenkénti költség és hirdetési euróra jutó bevétel kampányonként. Így látja, melyik hirdetés éri meg.
9. **Affiliate-ek** *(Affiliate-ek)* – Az Önt ajánló partnerek jutalékot kapnak. Havonta egyszer: a jutalékok jóváhagyása és kifizetése.
10. **Leadpontozás** *(Leadpontozás)* – A megfelelő tulajdonságokért és aktivitásért járó pontok mutatják, ki áll készen a vásárlásra. Egy küszöbtől (például MQL vagy SQL) munkafolyamat értesítheti az értékesítést – ellenőrizze, hogy a szabályok és küszöbök még helyesek-e.
11. **Marketing-irányítópult** *(Riportok → Sablonok)* – A „Marketing” sablon mutatja az új leadeket, a lead → üzlet arányt, a forrásonkénti leadeket és a kampányok teljesítményét – egy kattintással saját irányítópultként.
12. **Mélyebben** – Minden területhez tartozik gyakorlatokkal ellátott modulbemutató: Kampányok, E-mail-tervező, Munkafolyamatok, „Webhook fogadása”, Közösségimédia-tervező, Attribúció, Affiliate, Leadpontozás és Riportok.

**Ezt tanulta meg:**

- Mi fut éppen a kampányok és munkafolyamatok terén
- Hol alakíthatók a hírlevelek és sablonok
- Közösségimédia-bejegyzések ütemezése
- Honnan jönnek az ügyfelek és mennyibe kerül a hirdetés
- Mely leadek állnak készen a vásárlásra (leadpontozás)

Bővebben: [Attribúció, affiliate és hirdetés](growth.md)

---

## 6. fejezet: Weboldalak és funnelek

Oldalszerkesztő, blog, A/B-tesztek, űrlapok, naptárfoglalás és saját domainek. *(kb. 30 perc)*

1. **Minden oldal** *(Funnelek és weboldalak)* – Funnelek (sorozatok, például regisztráció → köszönőoldal) és teljes weboldalak. Minden kártya mutatja a megtekintéseket és a domaint.
2. **A lista** – Nyisson meg minden weboldalt egyszer, és kattintson a „Live ↗” gombra: minden rendben látszik, helyes az impresszum és az adatvédelem?
3. **Szerkesztés** – Az oldalak blokkokból állnak (hero, szöveg, kép, űrlap, naptár, GYIK, árak …) élő előnézettel. A „Funnelek és weboldalak” bemutató lépésről lépésre megmutatja.
4. **Blog** – Minden weboldalnak van blogja („Blog” fül a szerkesztőben). A bejegyzések ütemezhetők; Claude piszkozatokat tud írni.
5. **A/B-tesztek** – Oldalanként két változatot tesztelhet egymás ellen („A/B-teszt” fül), és a győztest egy kattintással élesítheti.
6. **Űrlapok** *(Űrlapok és felmérések)* – Az űrlapok és felmérések kontaktokat hoznak létre és munkafolyamatokat indítanak. A „Beküldések” alatt látja mindazt, ami beérkezett.
7. **Űrlaplista** – Figyelje a beküldéseket: ha semmi nem érkezik, lehet, hogy egy űrlap elromlott vagy eltűnt a weboldalról.
8. **Online foglalás** *(Naptár)* – A naptáraknak nyilvános foglalási oldaluk van. – *Így működik:* Kattintson a **Naptár** gombra.
9. **Foglalási link** – Ez a link weboldalakon, e-mailekben és az AI telefonos ügynöknél is szerepel. Ne módosítsa könnyelműen.
10. **Domainek** *(Ügynökség → Domainek)* – Saját domainek: A rekord a domainszolgáltatónál a szerverre, a HTTPS magától létrejön. Fontos: időben hosszabbítsa meg a domaineket!

**Ezt tanulta meg:**

- Milyen weboldalak és funnelek vannak, és hogyan szerkeszthetők
- Hol található a blog és az A/B-tesztek
- Űrlapok és foglalási oldalak
- Hogyan működnek a domainek

Bővebben: [Blog és kurzusok](courses.md)

---

## 7. fejezet: Kurzusok és közösség

Online kurzusok, tagoknak szóló terület és közösségi csoportok – hozzáférés, moderálás, tagok. *(kb. 15 perc)*

1. **Kurzusok** *(Kurzusok)* – Kurzusok modulokkal és leckékkel. A tagok a tagoknak szóló területen tanulnak, jelszó nélkül – e-mailben kapnak belépési linket.
2. **Kurzuslista** – Állapot, leckék, résztvevők. Nyisson meg egy kurzust a tartalom, a résztvevők és a hozzáférés megtekintéséhez.
3. **Tagoknak szóló terület** – A tagoknak szóló terület címe és megjelenése. Működő e-mail-küldés nélkül nem érkeznek meg a belépési linkek!
4. **Hogyan lehet hozzáférést kapni** – Címkével (pl. kauf:kurs), termék vásárlásakor, munkafolyamattal vagy kézzel. Ha a címkét eltávolítják, a hozzáférés megszűnik.
5. **Közösség** *(Közösség)* – Csoportok csatornákkal, bejegyzésekkel, eseményekkel és ranglistával a tagoknak szóló területen.
6. **Moderálás** – Rendszeresen nézze meg a jelentéseket: bejegyzések elrejtése, törlése vagy tagok letiltása. Csapatként a csoportban írhat bejegyzést.

**Ezt tanulta meg:**

- Hogyan épülnek fel a kurzusok, és hogyan kapnak hozzáférést a tagok
- A tagoknak szóló terület (belépés e-mail-linkkel)
- Közösségi csoportok és moderálás

Bővebben: [Közösség](community.md)

---

## 8. fejezet: Bevétel

Számlák és árajánlatok, Stripe, termékek és vásárlási linkek, könyvelés Normannal, szerződések. *(kb. 30 perc)*

1. **Számlák** *(Számlák és árajánlatok)* – Felül: mennyi van még nyitva és mennyit fizettek ki. Hetente egyszer: a lejártak utánkövetése.
2. **A lista** – Állapot számlánként. A kék **Norman** jelvény azt jelenti: a számla már benne van a könyvelésben.
3. **Árajánlatok és előfizetések** – Az árajánlatokat az ügyfél online elfogadhatja. Az előfizetések automatikusan ismétlődő számlák – ellenőrizze, mindegyiknek futnia kell-e még.
4. **Számlázási adatok** *(Beállítások → Számlák)* – Számlaszám-tartomány, USt, fizetési határidő – és nagyon fontos: bankadatok és adószám. Ha megváltozik a bankszámla, itt módosítsa.
5. **Stripe** *(Beállítások → Stripe)* – Stripe-pal az ügyfelek kártyával, SEPA-val vagy Apple/Google Pay-jel fizetnek. Az „Éles” valódi pénzt jelent, a „Teszt mód” nem.
6. **Webhook ellenőrzése** – Ha itt „hiányzik” áll, a fizetések nem könyvelődnek automatikusan. Az útmutató közvetlenül alatta található.
7. **Termékek és vásárlási linkek** *(Termékek)* – Szolgáltatások árakkal. Stripe-pal minden terméknek van vásárlási linkje (/buy/…), opcionálisan order bumppal, upsellel és kedvezménykódokkal.
8. **Könyvelés Normannal** – A kifizetett számlákat Claude az MCP-eszközökön át viszi át a Norman könyvelőprogramba – bizonylattal együtt. Ezért a Claude-munkamenet, illetve az Ön adótanácsadója felel; havonta ellenőrizze, hogy minden számlán ott van-e a Norman jelvény.
9. **Szerződések** *(Szerződések)* – Szerződések sablonokból, online aláírva, ellenőrzőösszeggel és naplóval. Az aláírt szerződéseket bármikor kinyomtathatja PDF-ként.

**Ezt tanulta meg:**

- Nyitott és kifizetett számlák szemmel tartása
- Számlázási adatok és Stripe ellenőrzése
- Termékek, vásárlási linkek és előfizetések
- Hogyan kerülnek a számlák a könyvelésbe (Norman)
- Szerződések online aláíratása

Bővebben: [Stripe és fizetések](stripe.md)

---

## 9. fejezet: Hírnév

Értékelések gyűjtése, Google-profil csatlakoztatása, válaszadás a véleményekre. *(kb. 10 perc)*

1. **Értékelések** *(Értékelések)* – Átlag és megoszlás. A cél: rendszeresen új értékelések – ezek a legerősebb értékesítési érv.
2. **Kérések** – Minden lezárt munka után küldjön kérést – legjobb automatikusan, munkafolyamattal az időpont után.
3. **Google** – Itt jelennek meg az új Google-vélemények. Mindegyikre válaszoljon – a rosszakra is, barátságosan és tárgyszerűen.
4. **Widget** – Az értékelő widget a jó értékeléseket mutatja a weboldalon. Be van építve? Ha nem, másolja ki a kódot, és illessze be a weboldalba.
5. **Google-profil csatlakoztatása** *(Beállítások → Értékelések)* – Csatlakoztatott cégprofillal közvetlenül innen válaszolhat: HyperLevel, és Google-bejegyzéseket is közzétehet.

**Ezt tanulta meg:**

- Értékeléskérések küldése
- Google-vélemények olvasása és megválaszolása
- Az értékelő widget

Bővebben: [Google-értékelések](self-hosting.md#google-reviews)

---

## 10. fejezet: Szerviz és támogatás

Hibajegyek és SLA-k, hozzárendelés, támogatási postafiók, tudásbázis, elégedettség (CSAT/NPS) és veszélyeztetett ügyfelek a health score-ban. *(kb. 20 perc)*

1. **A szerviz áttekintése** – Ha a cég ügyfélszolgálatot végez, az hibajegyeken fut: minden megkeresésnek száma, felelőse és határideje van. Átvételkor először tisztázza: ki kezeli a hibajegyeket – és milyen határidőket ígértek az ügyfeleknek?
2. **Nyitott hibajegyek** *(Hibajegyek)* – Szűrjön a „Nincs hozzárendelve” és az „SLA: túllépve” értékre. Ami ott van, az a legsürgősebb teendő – először ezeket ossza ki.
3. **A lista** – Egy kattintással megnyílik a hibajegy az előzményekkel, válaszokkal, belső jegyzetekkel, SLA-val és elégedettséggel. A „Hibajegyek” bemutató lépésről lépésre mindent megmutat.
4. **Áttekintés** *(Hibajegyek → Áttekintés)* – SLA-arányok, válasz- és megoldási idők, CSAT és NPS az elmúlt hetekből – így látja, mennyire működik jól most a szerviz.
5. **Leterheltség** *(Hibajegyek → Leterheltség)* – Kinek hány nyitott, sürgős és lejárt hibajegye van? Ha valaki túlterhelt vagy elmegy, itt oszthatja át.
6. **SLA-k és hozzárendelés** *(Beállítások → Szerviz)* – Milyen határidők érvényesek prioritásonként, és csak a munkaidő számít? A „Csapatok és hozzárendelés” alatt látható, ki kapja az új hibajegyeket – ellenőrizze, nincsenek-e még volt munkatársak a csapatokban.
7. **Ügyfélszolgálati postafiók** – Az „E-mail → hibajegy” alatt látható, mely levelekből lesz hibajegy. A levelezési szolgáltatónál beállított továbbítás (pl. support@…) is felkerül a fiókok listájára.
8. **Tudásbázis** *(Tudásbázis)* – Súgócikkek a nyilvános súgóközpontba – a válaszadásban és az AI-asszisztensnek is segítenek. Először az elavult cikkeket (árak, folyamatok) dolgozza át.
9. **Elégedettség** *(Felmérések → Elégedettség (CSAT))* – Minden megoldott hibajegy után az ügyfél 1–5 hangulatjellel értékel. Olvassa el az elmúlt hetek rossz értékeléseit – és szükség esetén hívja vissza az ügyfelet.
10. **Veszélyeztetett ügyfelek** *(Kontaktok)* – A health score a hibajegyeket, értékeléseket, aktivitást, nyitott számlákat és üzleteket jelzőlámpává vonja össze. Szűrjön a „kritikus” értékre – átvétel után ezeket az ügyfeleket hívja fel először.

**Ezt tanulta meg:**

- Hová érkeznek az ügyfélmegkeresések, és ki kezeli őket
- SLA-határidők, csapatok és hozzárendelés ellenőrzése
- Tudásbázis és súgóközpont naprakészen tartása
- Elégedettség mérése és veszélyeztetett ügyfelek felismerése

Bővebben: [Szerviz: hibajegyek, SLA-k és több](helpdesk.md)

---

## 11. fejezet: AI

AI-asszisztens a postaládában és a csevegésben, AI telefonos ügynök és a Claude-eszközök (MCP). *(kb. 20 perc)*

1. **AI-asszisztens** *(Beállítások → AI-asszisztens)* – Claude válaszokat javasol a postaládában, összefoglal, és a weboldal csevegésében is tud válaszolni. Felül: be/ki, modell, felhasználás.
2. **Kulcs és költségek** – Az Anthropic-kulcs a cég egyik Anthropic-fiókján fut – ellenőrizze, kié, és hová megy a számla.
3. **Tudás karbantartása** – Ha változnak az árak, szolgáltatások vagy a nyitvatartás, itt frissítse – különben az asszisztens régi információt ad.
4. **A postaládában** *(Beszélgetések)* – A javaslatok az előzmények mellett jelennek meg. Semmi nem megy el automatikusan.
5. **AI-telefonügynök** *(Beállítások → Telefónia)* – Fogadja a hívásokat, időpontot foglal és üzenetet vesz fel. Minden hívás után összefoglaló kerül a kontakthoz.
6. **Claude-eszközök (MCP)** *(Ügynökség → API és MCP)* – Az MCP-n keresztül Claude közvetlenül dolgozik a következő rendszerrel: HyperLevel – kontaktok, üzletek, postaláda, blogpiszkozatok, riportok, könyvelés. Minden módosítás bekerül a naplóba.
7. **Claude-munkamenetek** – A fejlesztés és a nagyobb feladatok projektenkénti Claude-munkamenetekben futnak (Projekt → Claude-munkamenetek). Ott látható az is, min dolgoztak utoljára.

**Ezt tanulta meg:**

- Mit tehet az AI-asszisztens és mit nem
- Tudás és keret karbantartása
- Hogyan működik az AI telefonos ügynök
- Hogyan dolgozik Claude az MCP-n át a céggel

Bővebben: [AI-asszisztens](ai-assistant.md)

---

## 12. fejezet: Beállítások és integrációk

Csatornák, telefónia, Stripe, integrációs katalógus, Zapier/Make/n8n, HubSpot-importálás, OAuth, Todoist, Supabase, Android-alkalmazás, SaaS, white-label, domainek, snapshotok. *(kb. 45 perc, csak az ügynökségnek)*

1. **Néhány szó a titkos adatokról** – Minden beállításra igaz: a mentett jelszavak, tokenek és kulcsok soha többé nem jelennek meg. Ha módosítania kell egyet, egyszerűen írja be az újat – a régire nincs szükség.
2. **Cégadatok** *(Beállítások → Cég)* – Név, cím, telefon, e-mail a csapatértesítésekhez – átvételkor többnyire ez változik meg először.
3. **E-mail-küldés** *(Beállítások → E-mail és SMS)* – A „Csak mentés” azt jelenti: nem megy ki e-mail. Ellenőrizze, hogy az SMTP be van állítva, és küldjön magának tesztüzenetet.
4. **Csatornák** *(Beállítások → Csatornák)* – WhatsApp, Messenger és Instagram a Meta alkalmazáson át. A tokenek a cég Meta Business Managerében lévő rendszerfelhasználóhoz tartoznak.
5. **Telefónia** *(Beállítások → Telefónia)* – Twilio-fiók és telefonszám, átirányítás, hangposta, böngészős telefon és AI telefonos ügynök.
6. **Stripe** *(Beállítások → Stripe)* – Az alfiók Stripe-fiókja. A Stripe irányítópultjának hozzáférése a jelszókezelőbe való.
7. **Integrációs katalógus** *(Alkalmazások)* – A katalógus alfiókonként mutatja, mely integrációk vannak beállítva, hiányosak vagy nyitottak – közvetlen úttal a beállításhoz. Ideális ellenőrzőlista átvételkor.
8. **Zapier, Make és n8n** *(Beállítások → API és webhookok)* – Milyen automatizáló eszközök kapcsolódnak a rendszerhez? Minden feliratkozás mutatja a forrást és az utolsó választ. Az ismeretlent szüneteltesse – és tisztázza, kié a Zapier-, Make- vagy n8n-fiók.
9. **Átköltöztetés HubSpotból** *(Beállítások → Importálás)* – A cég HubSpotból (vagy GoHighLevelből) érkezik? Itt hozhatja át az adatokat – próbafuttatással, többször is futtatható módon. Utána válassza le újra a HubSpot-tokent.
10. **Google és Microsoft** *(Ügynökség → Integrációk)* – Az ügynökség OAuth-alkalmazásai a naptár-szinkronizáláshoz és a Google-profilhoz. A cég Google Cloud-, illetve Microsoft-fiókjához tartoznak.
11. **Postafiókok** – A postafiókok IMAP-szinkronizálása szabályokkal arra, melyik levél melyik projekthez kerüljön.
12. **Todoist** – Feladatok szinkronizálása a Todoisttal – azzal a Todoist-fiókkal fut, amelynek tokenje itt van megadva. Váltáskor: írja be az új tokent.
13. **Supabase-tükör** – Adatokat tükröz egy Supabase adatbázisba más projektek számára. Nem használják? Hagyja egyszerűen kikapcsolva.
14. **Alkalmazás telefonra** *(Beállítások → Saját fiók)* – Az Android-alkalmazás a postaládát, feladatokat, számokat és widgeteket a telefonra hozza (QR-kód az „Alkalmazás letöltése” alatt, párosított telefonok az „Eszközök (alkalmazás)” alatt – az idegeneket jelentkeztesse ki). iPhone-on és iPaden HyperLevel webalkalmazásként fut a kezdőképernyőről, értesítésekkel és számjelvénnyel az ikonon.
15. **SaaS mód** *(Ügynökség → SaaS)* – Előfizetésként értékesíti az ügyfeleknek a következőt: HyperLevel – az ügynökség saját Stripe-fiókjával. Ellenőrizze a futó ügyfél-előfizetéseket.
16. **White-label** *(Ügynökség → White-label)* – Név, logó, szín, belépési szövegek és **támogatási e-mail** – ezeket átvételkor állítsa át a sajátjára.
17. **Domainek** *(Ügynökség → Domainek)* – Minden domain állapottal. Maguk a domainek a domainszolgáltatónál vannak – a lejárati dátumokat írja be a naptárba!
18. **Snapshotok** *(Ügynökség → Snapshotok)* – Kezdőcsomagok új ügyfeleknek. A legfontosabb snapshotokat exportálja egyszer fájlba – ez egyben a sablonok biztonsági mentése is.

**Ezt tanulta meg:**

- Milyen integrációk vannak, és hol állíthatók be
- A titkos adatok soha többé nem jelennek meg – csak lecserélhetők
- Automatizáló eszközök, importálások és párosított telefonok ellenőrzése
- Ügynökségi szintű beállítások: white-label, domainek, SaaS, snapshotok

Bővebben: [Üzemeltetés és integrációk](self-hosting.md)

---

## 13. fejezet: Üzemeltetés

Biztonsági mentések, napló, a heti szerver-erőforrás rutin és teendők, ha leáll egy weboldal. *(kb. 20 perc, csak az ügynökségnek)*

1. **Biztonsági mentések** *(Beállítások → Alfiókok)* – Naponta automatikusan, az utolsó 14 a szerveren marad. Töltsön le most egyet, és tegye egy második helyre – havonta ismételje. – *Így működik:* Kattintson a **Letöltés most** gombra.
2. **Mi van a biztonsági mentésben** – A teljes adatbázis (minden alfiók, kontakt, számla …). A képek és feltöltések a szerver adatmappájában is megvannak – ezeket a szerverszolgáltató is menti.
3. **A napló** *(Ügynökség → Napló)* – Minden módosítás időponttal, személlyel és útvonallal (felület, API, MCP). Ha valami „magától” megváltozott, itt találja az okát.
4. **Heti szerverrutin** – Hetente egyszer (10 perc): 1) Mai az utolsó biztonsági mentés? 2) Minden weboldal zöld? 3) A szerverpanelen (pl. Hostinger → VPS) nézze meg a CPU-t, a memóriát és a tárhelyet – 80 % feletti tárhelynél: régi mentések/naplók törlése vagy nagyobb csomag. 4) Van figyelmeztetés a domain- vagy szerverszolgáltatónál?
5. **Leállt weboldal – 1. lépés** *(Ügynökség → Projektek)* – A piros pont azt jelenti: a weboldal nem válaszol. Nyissa meg saját maga a böngészőben (telefonon Wi-Fi nélkül is) – talán csak rövid ideig tartott.
6. **Leállt weboldal – 2. lépés** – Ha tovább tart: a domainszolgáltatónál ellenőrizze, hogy a domain ki van-e fizetve, és az A rekord a szerverre mutat-e. Utána a szerverpanelen nézze meg, fut-e a szerver – szükség esetén indítsa újra.
7. **Leállt weboldal – 3. lépés** – Ha ez sem segít: nyissa meg a projekt Claude-munkamenetét (Ctrl+K → „Claude: …”), és írja le, mit lát. Röviden tájékoztassa az ügyfeleket – őszintén, időpont megadásával.
8. **Értesítések a telefonra** *(Beállítások → Saját fiók)* – Push értesítéssel azonnal megtudja, ha leáll egy weboldal – és azt is, ha újra működik.
9. **Frissítések** – A következő rendszer új verzióit fejlesztő, illetve Claude telepíti (lásd Claude-munkamenet): HyperLevel. Előtte mindig készítsen biztonsági mentést; az adatbázis-módosítások indításkor automatikusan lefutnak.

**Ezt tanulta meg:**

- Biztonsági mentések letöltése és biztonságos tárolása
- A naplóban visszakövetni, ki mit módosított
- A heti szerverrutin
- Vészhelyzeti terv leállt weboldal esetére

Bővebben: [Biztonsági mentés](backups.md)

---

## 14. fejezet: Záró ellenőrzőlista

Pipáljon ki mindent: hozzáférések, küldés, fizetések, biztonsági mentések, weboldalak, automatizálások – és a céget átvette. *(kb. 15 perc, csak az ügynökségnek)*

1. **Az átadás állapota** *(Akadémia)* – Menjen végig a nyitott pontokon fentről lefelé. Minden pontnál link vezet oda, ahol elintézhető.
2. **☐ Hozzáférések** – Minden jelszó a jelszókezelőben, 2FA minden adminisztrátornál, régi hozzáférések, kulcsok és idegen telefonok (az alkalmazás eszközei) eltávolítva, a domain-, szerver-, fizetési és AI-szolgáltatók fiókjai az Ön nevére átállítva.
3. **☐ Küldés** – Az e-mail-küldés beállítva és tesztüzenettel ellenőrizve; SMS/WhatsApp is, ha használják.
4. **☐ Pénz** – A számlákon helyes a bankszámla és az adószám, a Stripe-webhook beállítva, az előfizetések ellenőrizve, a könyvelés (Norman) naprakész.
5. **☐ Üzembiztonság** – Egy biztonsági mentés házon kívül van, minden weboldal zöld, a domainek meghosszabbítva, a heti szerverrutin bent van a naptárban.
6. **☐ Automatizmusok** – Ismeri az összes aktív munkafolyamatot, ütemezett kampányt és bejegyzést, az e-mailes riportokat és a Zapier-, Make- vagy n8n-feliratkozásokat. Ami már nem aktuális, az szüneteltetve van.
7. **☐ Szerviz** – A nyitott hibajegyek ki vannak osztva, az SLA-célok és csapatok rendben, a támogatási postafiók ide továbbít: HyperLevel, és a súgócikkek naprakészek.
8. **☐ Ügyfelek és csapat** – A támogatási e-mail és a feladó az Ön nevére módosítva, a csapat tájékoztatva, a legfontosabb ügyfelek személyesen megkeresve.
9. **A kézikönyv** *(Akadémia → Kézikönyv)* – Nyomtassa ki a kézikönyvet, vagy mentse PDF-ként – az irodai mappába.
10. **Sikerült!** *(Akadémia)* – Átvette a céget. 🎉 A modulbemutatók megmaradnak utánanézéshez – és a jobb felső **?** minden oldalon segít.

**Ezt tanulta meg:**

- Minden hozzáférés az Öné és biztosítva van
- A küldés, a fizetések és a mentések működnek
- Tudja, mi történik automatikusan és hol nézhet utána
- A kézikönyv kinyomtatva rendelkezésre áll

Bővebben: [Kézikönyv](handbook.md)

---

## Függelék: Az összes modulbemutató

A teljes útmutató mellett minden területhez tartozik egy rövid bemutató (5–15 lépés). Az Akadémiában vagy minden oldal jobb felső sarkában a **?** jelre kattintva találja őket.

### Első lépések

- **Eligazodás a felületen** (10 lépés, kb. 5 perc) – Menü, projektváltó, keresés, Ctrl+K és a „?” – a felület öt percben.
- **Az Akadémia és a gyakorlócég** (7 lépés, kb. 4 perc) – Teljes útmutató, modulbemutatók, jelvények, átadási állapot és a kézikönyv.
- **Visszavonás, előzmények és Kuka** (8 lépés, kb. 3 perc) – Minden módosítás visszavonható: értesítés a módosítás után, Ctrl+Z, előzmények és Kuka.
- **Hibabejelentés és kívánságlista** (15 lépés, kb. 4 perc) – Jelentsen be hibát képernyőképpel, olvassa a válaszokat a „Bejelentéseim” alatt, és szavazzon új funkciókra.

### Kurzus: Vezesse a cégét

- **Cégbeállítás: arculat, csapat, jogok, adóadatok** (6 lépés, kb. 15 perc) – Cégadatok, logó és színek, adó- és számlázási adatok, a csapat a megfelelő jogokkal – minden további alapja.
- **Értékesítés: pipeline, leadpontozás, szekvenciák, árajánlatok** (6 lépés, kb. 15 perc) – Érdeklődőből ügyfél: az értékesítési folyamatához illő pipeline, leadpontozás, személyes szekvenciák és aláírható árajánlatok.
- **Marketing: funnelek, űrlapok, e-mail, közösségi média, attribúció** (6 lépés, kb. 15 perc) – Céloldal és várólista, űrlapok kettős megerősítéssel (double opt-in), hírlevél, közösségimédia-tervező és a kérdés, melyik csatorna hoz valóban ügyfeleket.
- **Ügyfélszolgálat: postaláda, helpdesk, SLA-k, tudásbázis** (6 lépés, kb. 15 perc) – Minden csatorna egy postaládában, hibajegyek SLA-val, tudásbázis, amely még a kérdés előtt válaszol.
- **Pénzügyek: számlák, SEPA, felszólításkezelés, DATEV, nyereségkalkulátor** (6 lépés, kb. 20 perc) – Számlák XRechnung/ZUGFeRD formátumban, SEPA-beszedés, automatikus fizetési felszólítások, DATEV-export, egyszerű könyvelés és az árazáshoz a nyereségkalkulátor.
- **Projektek és idő** (6 lépés, kb. 10 perc) – Feladatok, projektek, ismétlődő rutinok és időmérés – hogy az ütemterv és a hete ne csak a fejében éljen.
- **AI-munkatársak és automatizálás** (6 lépés, kb. 15 perc) – Munkafolyamatok, amelyek átveszik a rutint, és AI-ügynökök világos korlátokkal: piszkozatok, jóváhagyások, napló – ellenőrizetlenül semmi nem jut el az ügyfélhez.
- **Mutatószámok és heti rutin** (6 lépés, kb. 15 perc) – A CEO-pilótafülke MRR, ARR, próbaidőszakok, konverzió, lemondások, források és SLA adataival – és heti áttekintés 30 percben.
- **Adatvédelem és megfelelés: GDPR, adatfeldolgozás, megőrzés, GoBD** (6 lépés, kb. 15 perc) – Igazolható hozzájárulások, adatfeldolgozás, törlési határidők és módosíthatatlan bizonylatok – mit vállal az alkalmazás, és mit kell Önnek intéznie.
- **Skálázás: csapat, szerepkörök, snapshotok, ügynökségi mód** (6 lépés, kb. 15 perc, ügynökség) – Ha nő a cég: szerepkörök egyéni jogok helyett, sablonok kézi munka helyett, ügynökségi mód partnereknek – és mikor vegyen fel embert az automatizálás helyett.

### Ügyfelek és napi ügymenet

- **Az irányítópult olvasása** (7 lépés, kb. 3 perc) – Mutatószámok, új kontaktok, időpontok, pipeline és leadforrások egy pillantásra.
- **Projektadatlap és weboldal-figyelés** (11 lépés, kb. 5 perc) – Állapot, weboldal-ellenőrzés 10 percenként, célok, dokumentumok, Claude-munkamenetek és szervermegjegyzések projektenként.
- **Postaláda: minden üzenet egy helyen** (7 lépés, kb. 5 perc) – E-mail, SMS, csevegés, WhatsApp, Messenger, Instagram és hívások – olvasás, szűrés, válaszadás.
- **Hívások és böngészős telefon** (7 lépés, kb. 4 perc) – Híváslista, nem fogadott hívások, hangposta, visszahívás és telefonálás közvetlenül a böngészőben.
- **Naptár és online foglalás** (9 lépés, kb. 6 perc) – Időpontok megtekintése, naptár létrehozása foglalási oldallal, elérhetőség és emlékeztetők beállítása.
- **Naptár-szinkronizálás Google-lel és Outlookkal** (7 lépés, kb. 4 perc) – Csatlakoztassa saját Google- vagy Outlook-naptárát, hogy ne legyen dupla foglalás.
- **Kontaktok kezelése** (13 lépés, kb. 7 perc) – Keresés, szűrés, létrehozás, címkézés, előzmények olvasása, importálás és exportálás.
- **Pipeline és üzletek** (10 lépés, kb. 5 perc) – Húzza az üzleteket kártyaként a szakaszokon át, gondozza az értékeket, jelölje megnyertnek vagy elveszítettnek.
- **Feladatok** (7 lépés, kb. 3 perc) – Teendők létrehozása határidővel és kipipálása – a kontaktnál is.
- **Power dialer: híváslisták feldolgozása** (7 lépés, kb. 6 perc) – Intelligens listákból vagy címkékből híváslista, kontaktok hívása egymás után, az eredmény rögzítése, visszahívás egyeztetése – a hozzájárulás, a „Ne zavarjanak” és a hívási időszakok automatikus betartásával.
- **Csapat-postaláda: hozzárendelés, elhalasztás, jegyzetelés** (13 lépés, kb. 7 perc) – Ki mit csinál: nézetek, felelősök, állapot, elhalasztás, belső jegyzetek, válaszhatáridők és az új beszélgetések szabályai.
- **Csapatnaptárak: round robin, kérdések, fizetés, videó** (13 lépés, kb. 8 perc) – Foglalások elosztása a csapatban, kérdések feltevése, fizetés foglaláskor, videólinkek készítése és útválasztó űrlapok.
- **Projekttervezés: projektek, tábla és Gantt** (15 lépés, kb. 8 perc) – Projektek tervezése feladatokkal, alfeladatokkal és függőségekkel – listaként, táblán, naptárban vagy Gantt-diagramon.
- **Időmérés: időzítő, heti lapok, elszámolás** (14 lépés, kb. 6 perc) – Idő rögzítése időzítővel vagy utólag, hetek jóváhagyása, riportok elemzése és számla készítése belőlük.
- **Riportok és irányítópultok** (11 lépés, kb. 7 perc) – Irányítópult sablonból, időszak és szűrők, megosztás, küldés e-mailben – és saját riportok építése.
- **Cégek** (12 lépés, kb. 6 perc) – Céglista nézetekkel, automatikus hozzárendelés e-mail-domain alapján, a cégoldal kapcsolatokkal – és a duplikátumok egyesítése.
- **Egyéni objektumok és kapcsolatok** (14 lépés, kb. 7 perc) – Saját rekordtípusok, például járművek vagy szerződések: objektumszerkesztő, rekordok és címkézett kapcsolatok.
- **Tulajdonságok és csoportok** (12 lépés, kb. 5 perc) – Egyéni mezők kontaktokhoz, cégekhez, üzletekhez és egyéni objektumokhoz – csoportokban, típussal és súgószöveggel – valamint a kapcsolatok címkéi.
- **Wiki: a csapat tudásának rögzítése** (12 lépés, kb. 7 perc) – Oldalak területekben és szinteken, élő CRM-kártyákkal, ellenőrzőlistákkal, megjegyzésekkel, előzményekkel és megosztási linkkel.
- **Csapatchat: gyors egyeztetés** (9 lépés, kb. 6 perc) – Csatornák, közvetlen üzenetek és szálak – CRM-kártyákkal, olyan parancsokkal, mint a /aufgabe, és AI-ügynökkel.
- **Living Boards: a munkaterülete úgy, ahogy szeretné** (12 lépés, kb. 7 perc) – Rakjon össze saját kezdőoldalt építőelemekből – húzással, vagy úgy, hogy megmondja a táblának, mit szeretne látni – előzményekkel és visszavonással.
- **Szekvenciák: új ügyfelek megszólítása több lépésben** (11 lépés, kb. 7 perc) – Saját postafiókból: e-mailek, feladatok és hívások várakozási időkkel – és leáll, amint valaki válaszol.
- **Kvóták, duplikátumok és hozzáférés** (10 lépés, kb. 8 perc) – Célok és ranglista a csapatnak, duplikált kontaktok szabályos egyesítése, és annak meghatározása, ki mely rekordokat látja.

### Marketing

- **Kampányok és hírlevelek** (11 lépés, kb. 7 perc) – E-mail- vagy SMS-hírlevél címkéknek vagy intelligens listáknak – tesztküldéssel és ütemezéssel.
- **E-mail-marketing: szegmensek, tesztek és kézbesíthetőség** (13 lépés, kb. 8 perc) – Kész sablonok, viselkedés szerinti célcsoportok, A/B-tesztek, küldés a legjobb időben és kézbesíthetőség – több megnyitás, kevesebb spam mappa.
- **E-mail-tervező** (10 lépés, kb. 6 perc) – Szép e-mailek fogd és vidd módszerrel: szakaszok, blokkok, mobilos előnézet, teszt e-mail.
- **Automatizálások (munkafolyamatok)** (11 lépés, kb. 8 perc) – Trigger → műveletek: e-mailek automatikus küldése, címkék beállítása, feladatok létrehozása, várakozás, elágazás.
- **Közösségimédia-tervező** (5 lépés, kb. 4 perc) – Bejegyzések ütemezése Instagramra, Facebookra, LinkedInre és társaira – havi naptárban.
- **Videóstúdió** (8 lépés, kb. 5 perc) – Hosszú videókból AI által kiválasztott rövid videók feliratokkal – ellenőrizze, igazítsa és ütemezze őket a közösségimédia-tervezőben.
- **Attribúció és hirdetés** (9 lépés, kb. 6 perc) – Honnan jönnek a leadek és a bevétel – UTM, kampányok, funnelek – plusz leadenkénti költség és ROAS a Meta/Google Ads adataiból.
- **Affiliate (partnerprogram)** (8 lépés, kb. 5 perc) – A partnerek saját linkkel ajánlják Önt – jutalékok jóváhagyása és kifizetése.
- **Munkafolyamatok: lépések keresése és beállítása** (12 lépés, kb. 6 perc) – Több mint 130 művelet és több mint 140 trigger: választó kereséssel és súgóval, űrlap lépésenként, triggerek téma szerint és szűrők minden triggerhez.
- **Munkafolyamatok: tesztelés, verziók és csere** (9 lépés, kb. 5 perc) – Tesztelés mintaadatokkal, a napló olvasása lépésenként, piszkozatok közzététele, verziók visszahozása és munkafolyamatok cseréje JSON formátumban.
- **Leadpontozás: MQL és SQL** (12 lépés, kb. 7 perc) – Pontok a megfelelő tulajdonságokért és aktivitásért, küszöbök, például MQL és SQL, pontcsökkenés – és a pontszám a kontaktnál és a kontaktlistában.
- **Canvas: rajzolás, tervezés, alakítás** (15 lépés, kb. 8 perc) – Végtelen táblák alakzatokkal, nyilakkal, jegyzetekkel és dizájnokkal – élő CRM-kártyákkal, AI-rajzolással és közös munkával.
- **Hirdetések: Meta és Google** (15 lépés, kb. 8 perc) – Facebook-, Instagram- és Google-kampányok létrehozása, ellenőrzése és irányítása közvetlenül a HyperLevelben – minden szüneteltetve indul, pénz csak az Ön megerősítése után mozog.
- **Webináriumok: automatizált jelentkezés és értékesítés** (15 lépés, kb. 8 perc) – Videó lejátszása az időpontban, jelentkezések gyűjtése, emlékeztetők, kérdés és ajánlat megjelenítése – és látható, ki mennyi ideig volt jelen.
- **Hozzászólásból DM Instagramon és Facebookon** (9 lépés, kb. 6 perc) – Hozzászólásban szereplő kulcsszóra nyilvános válasz, a link privát elküldése és a kontakt létrehozása.
- **„Webhook fogadása” a munkafolyamatokban** (10 lépés, kb. 6 perc) – Adatok fogadása webshopokból, Typeformból és társaiból webhookkal: titkos URL, tesztadatok, mezőhozzárendelés és aláírás.

### Weboldalak, kurzusok és közösség

- **Funnelek és weboldalak építése** (13 lépés, kb. 8 perc) – Céloldalak és teljes weboldalak blokkokból – élő előnézettel, SEO-val és saját domainnel.
- **Weboldal-építő: sablonok, szakaszok és dizájn** (9 lépés, kb. 9 perc) – Induljon a 23 sablon egyikéből, húzzon be oszlopos szakaszokat, finomítsa telefonra és táblagépre, a színeket és a fejlécet pedig egyszer állítsa be az egész weboldalra.
- **Gyűjtemények, átirányítások, akadálymentesség és statisztika** (9 lépés, kb. 8 perc) – Csapat, projektek vagy termékek gyűjteményként kezelése, régi címek átirányítása, az oldal akadálymentességi ellenőrzése, és lépésenként látható, hol hagyják el a látogatók.
- **Blogírás** (6 lépés, kb. 5 perc) – Bejegyzések Markdownban borítóképpel – piszkozat, ütemezett vagy közzétett, RSS-sel és oldaltérképpel.
- **A/B-tesztek** (5 lépés, kb. 5 perc) – Egy oldal két változatának tesztelése egymás ellen – céllal, forgalommegosztással és győztessel egy kattintásra.
- **Űrlapok és felmérések** (14 lépés, kb. 8 perc) – Mezők építése, leadek küldése a CRM-be, munkafolyamatok indítása, beágyazás – akár kérdésenként, pontozással és kész sablonokkal.
- **Kurzusok és tagoknak szóló terület** (14 lépés, kb. 9 perc) – Online kurzusok saját videóval, modulokkal és leckékkel – hozzáférés címkével, vásárlással, munkafolyamattal vagy kézzel; tanulási útvonalak, csoportos évfolyamok, beszélgetés és elemzés.
- **Közösség** (15 lépés, kb. 10 perc) – Csoportok csatornákkal, bejegyzésekkel, eseményekkel, pontokkal és ranglistával – nyilvános csatlakozási oldallal, fizetős szintekkel, számokkal, kihívásokkal, élő hívásokkal és üzenetekkel.
- **Kvíz, feladatok és tanúsítványok** (10 lépés, kb. 8 perc) – Tudás ellenőrzése, feladatok elbírálása és tanúsítványok kiállítása PDF-fel és ellenőrző oldallal.

### Bevétel

- **Számlák és árajánlatok** (15 lépés, kb. 7 perc) – Számla írása, véglegesítése, küldése PDF/XRechnung formátumban, fizetések rögzítése, sztornózás – GoBD-kompatibilisen, árajánlatokkal és előfizetésekkel.
- **Termékek és vásárlási linkek** (7 lépés, kb. 5 perc) – Szolgáltatások létrehozása árakkal – és értékesítés Stripe-pal /buy/… vásárlási oldalon, order bumppal és upsellel.
- **Stripe csatlakoztatása és order bumpok** (5 lépés, kb. 5 perc) – Online fizetés kártyával, SEPA-val, Apple/Google Pay-jel – kulcsok, webhook, teszt mód, order bump és upsell.
- **Szerződések online aláírása** (5 lépés, kb. 4 perc) – Sablonok helyőrzőkkel, aláírási link, ellenőrzőösszeg és napló.
- **Egyszerű könyvelés: bizonylatok, könyvelési tételek, DATEV** (14 lépés, kb. 8 perc) – Bizonylatok gyűjtése, könyvelési tételek előkészítése, bankegyeztetés és mindennek átadása a könyvelőnek – a tanúsított szoftver kiváltása nélkül.
- **Raktár és beszerzés** (11 lépés, kb. 6 perc) – Cikkek, készletek és raktárhelyek, minimumkészlet figyelmeztetéssel, rendelések a beszállítóknál, leltár és készletértékelés.
- **Nyereségkalkulátor: mi marad?** (15 lépés, kb. 8 perc) – Adja meg az árakat, ügyfélszámot, költségeket és adókat, és azonnal látja, mi marad mindezek után – táblázattal, fedezeti ponttal, előrejelzéssel és forgatókönyvekkel.
- **Részletfizetés: az ügyfelek részletekben fizetnek** (8 lépés, kb. 5 perc) – Részletfizetési terv kapcsolása termékhez, felkínálása a vásárlási oldalon, és látható, ki meddig fizetett.
- **Felszólításkezelés: sikertelen fizetések és lejárt számlák** (14 lépés, kb. 8 perc) – Sikertelen előfizetési díjak kezelése, lejárt számlák utánkövetése, és az ügyfelek maguk kezelhetik előfizetésüket.
- **SEPA: beszedés fizetési szolgáltató nélkül** (12 lépés, kb. 7 perc) – Megbízások bekérése, nyitott számlák beszedése, visszautasított beszedések rögzítése és átutalási fájlok készítése a beszállítóknak.
- **Árajánlatok: az üzlettől az aláírásig** (11 lépés, kb. 8 perc) – Tételek az üzletnél, árajánlat opciókkal és előleggel, online aláírás és számla.
- **Könyvelés: Lexware Office és sevDesk** (6 lépés, kb. 4 perc) – A véglegesített számlák maguktól átkerülnek a Lexware Office-ba vagy a sevDeskbe, a beérkező fizetések visszajönnek – a megnyert üzletek pedig kérésre a Google Adsbe jutnak.

### Hírnév

- **Értékelések gyűjtése** (7 lépés, kb. 4 perc) – Értékeléskérések küldése: a 4–5★ a Google-re megy, a kritika belső marad – plusz widget a weboldalra.
- **Google Cégprofil** (5 lépés, kb. 4 perc) – Profil csatlakoztatása: minden vélemény, közvetlen válasz, Google-bejegyzések közzététele.

### Szerviz és támogatás

- **Hibajegyek: ügyfélmegkeresések kezelése** (14 lépés, kb. 8 perc) – Szűrés, nézetek, hibajegy létrehozása, válasz vagy jegyzet, SLA szemmel tartása – valamint a csapat áttekintése és terhelése.
- **Tudásbázis és súgóközpont** (11 lépés, kb. 6 perc) – Súgócikkek írása kategóriákban, közzétételük és megjelenítésük a nyilvános súgóközpontban – válaszadáskor javaslatként is.
- **Felmérések (CSAT és NPS) és health score** (9 lépés, kb. 6 perc) – Elégedettség a megoldott hibajegyek után, ajánlási hajlandóság NPS-felméréssel és az összes jelzésből álló ügyfél-jelzőlámpa.
- **Szerviz beállítása: SLA-k, csapatok és hozzárendelés** (12 lépés, kb. 10 perc) – SLA-célok és munkaidő, hibajegy-pipeline-ok, csapatok és hozzárendelési szabályok, e-mail → hibajegy, válaszok, CSAT, portál és health score.

### AI

- **Beszélgetések elemzése: összefoglaló, feladatok, scorecardok** (9 lépés, kb. 6 perc) – Rögzített hívások és értekezlet-felvételek átírása és elemzése: összefoglaló, feladatok, hangulat, beszédarány, töltelékszavak – és értékelés scorecardokkal.
- **AI-asszisztens beállítása** (10 lépés, kb. 6 perc) – Claude válaszokat javasol, összefoglal, kezeli a weboldal csevegését – saját kulccsal és havi kerettel.
- **AI-telefonügynök** (6 lépés, kb. 5 perc) – Claude fogadja a hívásokat, időpontot foglal, üzenetet vesz fel és átkapcsol.
- **AI-eszközök csatlakoztatása (Codex, ChatGPT, Claude)** (10 lépés, kb. 5 perc) – Codex, Claude Code, Cursor, ChatGPT és Claude.ai közvetlenül dolgozik a következő rendszerrel: HyperLevel – saját kulccsal vagy bejelentkezéssel (OAuth).
- **Claude-eszközök (MCP)** (5 lépés, kb. 4 perc, ügynökség) – Claude és társai közvetlenül dolgoznak a következő rendszerrel: HyperLevel – kontaktok, üzletek, postaláda, blogpiszkozatok, riportok.
- **Az AI-ügynök** (10 lépés, kb. 5 perc) – AI-munkatárs minden oldalon: keres, összefoglal, létrehoz és feladatokat végez el – módosítás előtt megerősítést kér.
- **AI-szolgáltatók (BYOK)** (8 lépés, kb. 4 perc) – Bármely modell saját kulccsal: OpenAI, Anthropic, Gemini, OpenRouter, Groq, helyi modellek, fal.ai, kie.ai és továbbiak.
- **AI Studio: alkalmazások építése csevegésben (béta)** (5 lépés, kb. 3 perc) – Saját Claude-, OpenAI- vagy OpenRouter-kulccsal kis alkalmazásokat és weboldalakat építhet csevegésben, ellenőrizheti az előnézetben, és saját címen közzéteheti.
- **AI Studio: képek, videók és hang** (12 lépés, kb. 5 perc) – Saját AI-szolgáltatóval (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) képek, videók, zene és beszéd készítése – bármely modellel.
- **Műhely: kívánságok megépíttetése** (15 lépés, kb. 6 perc) – A kívánságból terv lesz, majd az Ön megerősítése után beállítás vagy saját bővítmény – először csak Önnek.
- **Piactér: bővítmények felfedezése és telepítése** (8 lépés, kb. 4 perc) – Bővítmények kategóriákkal, kereséssel, élő előnézettel és értékelésekkel – telepítés egyértelmű jogosultságlistával.
- **Hang és beszédfelismerés** (10 lépés, kb. 6 perc) – Saját hang a telefonos ügynöknek és az AI-ügynöknek, mikrofongomb, hangposta szövegként – saját szolgáltatóval (ElevenLabs, OpenAI, Deepgram, helyi …).
- **Munkafolyamatok építése AI-jal** (8 lépés, kb. 5 perc) – Írjon le egy folyamatot hétköznapi nyelven, ellenőrizze a javaslatot, és mentse piszkozatként.

### Beállítások és csatornák

- **Telefonos menü, időbeosztások és várólisták** (9 lépés, kb. 7 perc) – Hívók üdvözlése bemondással, elosztás billentyűnyomással, nyitvatartás és ünnepnapok figyelembevétele, csengetés csoportokban és várólistákban – és a folyamat előzetes tesztelése.
- **Számok vásárlása, hozzárendelése és hívások forrás szerint** (5 lépés, kb. 6 perc) – Telefonszámok vásárlása és felszabadítása a Twilión, célállomás minden számhoz, követőszámok kampányonként és poolszámok a weboldalhoz – a hívások forrás szerinti elemzésével.
- **Postafiók csatlakoztatása: Gmail és Outlook** (12 lépés, kb. 5 perc) – Csatlakoztassa közvetlenül a Gmailt vagy az Outlookot: levelek a postaládában, válasz a HyperLevelből ugyanabban a szálban, archiválás, mappacímkék, piszkozatok és ütemezett küldés.
- **Tér mód és XR: munka tekintettel, csippentéssel és headsettel** (9 lépés, kb. 5 perc) – Nagy célfelületek Vision Pro, Quest és Android XR eszközökre, négy oldal egymás mellett a headset óriásképernyőjén – és táblák lebegő panelként a térben.
- **A fiók védelme** (6 lépés, kb. 4 perc) – Jelszó, kétlépcsős belépés, bejelentkezett eszközök és világos/sötét mód.
- **Megjelenés testreszabása** (11 lépés, kb. 5 perc) – Téma, kiemelőszín, területszínek, keskeny oldalsáv, ikoncsomag és a menüben szereplő területek.
- **Alkalmazás és push értesítések** (5 lépés, kb. 3 perc) – Telepítse alkalmazásként (HyperLevel), és kérjen push értesítést üzenetekről, weboldal-leállásokról, feladatokról és fizetésekről.
- **Beállítások: az alapok** (11 lépés, kb. 7 perc) – Cégadatok, e-mail- és SMS-küldés, számlázási adatok, egyéni mezők és címkék, API.
- **Hozzájárulás és jog** (11 lépés, kb. 8 perc) – Igazolható hozzájárulások gyűjtése, süti-sáv, jogi szövegek és a német jog szerinti rendelési oldal – tervezetként, nem jogi tanácsadásként.
- **Csatornák: WhatsApp, Messenger, Instagram** (5 lépés, kb. 5 perc) – Csatlakoztassa a Meta alkalmazást, hogy a WhatsApp-, Messenger- és Instagram-üzenetek a postaládába érkezzenek.
- **További csatornák: Telegram, Discord, Slack, push** (7 lépés, kb. 6 perc) – Telegram-bot, Discord-közösség, Slack a csapatnak és böngészős push a kontaktoknak.
- **Telefónia és böngészős telefon** (5 lépés, kb. 6 perc) – Twilio csatlakoztatása, átirányítás, munkaidő, hangposta – és telefonálás a böngészőben.
- **Webhely-csevegés** (5 lépés, kb. 3 perc) – Csevegőbuborék bármely weboldalra – az üzenetek a postaládába érkeznek, és igény szerint az AI-asszisztens válaszol.
- **Csapat és hozzáférés** (6 lépés, kb. 4 perc, ügynökség) – Munkatársi és ügyfélbelépések létrehozása, jogok megadása területenként, 2FA visszaállítása.
- **Az Ön felhőfiókja** (11 lépés, kb. 5 perc) – Csak tárhelyezett fiókoknál: csomag és számlák, csapat, felhasználás, adatexportálás és fiók törlése.
- **Átköltöztetés: a korábbi eszközből ide** (14 lépés, kb. 7 perc) – Hozza át a kontaktokat, üzleteket, hibajegyeket, projekteket, wikioldalakat, táblázatokat, űrlapokat, időpontokat és egyebeket 24 eszközből – a Mailchimptől a sevDeskig – előnézettel, próbafuttatással és visszavonással.
- **E-mail-kézbesítés ellenőrzése** (9 lépés, kb. 5 perc) – Ellenőrizze a feladó domain SPF-, DKIM-, DMARC- és MX-beállításait, és másolja ki a hiányzó DNS-rekordokat német nyelvű útmutatóval – hogy a kampányok ne a spambe kerüljenek.
- **Tudásmemória (Cognee)** (9 lépés, kb. 5 perc) – Kérdezzen le egy wikiből, jegyzetekből, hibajegyekből és társaikból épített tudásgráfot – csak azzal, amit az alfiók kifejezetten megoszt, kitakarással és törléssel.
- **Integrációs katalógus és alkalmazások** (7 lépés, kb. 4 perc) – Mi van csatlakoztatva és mi lehetséges még: minden integráció állapottal, útmutatóval és közvetlen úttal a beállításhoz.
- **Composio: 250+ alkalmazás csatlakoztatása** (9 lépés, kb. 6 perc) – Slack, HubSpot, Shopify, Google Sheets és társai csatlakoztatása Composión át, használat munkafolyamatokban, alkalmazásesemények fogadása és megosztás az AI és az MCP számára.
- **Nango: alkalmazások saját OAuth-appokkal** (7 lépés, kb. 5 perc) – Több száz API csatlakoztatása Nangón át – az ügynökség szolgáltatónként egyszer beállít egy OAuth-appot, az alfiókoknak csak a „Csatlakoztatás” gombra kell kattintaniuk.
- **Külső MCP-szerverek eszközként** (8 lépés, kb. 6 perc) – GitHub, Notion, Linear, Zapier és társai bekötése MCP-n át: eszközök jóváhagyása, használat munkafolyamatokban és az AI-ügynökben, továbbadás Claude-nak és a Codexnek.
- **Zapier, Make és n8n (REST hookok)** (7 lépés, kb. 5 perc) – API-kulcs eszközönként, azonnali triggerek REST hookkal, kézbesítési napló és az API-referencia.
- **Átköltöztetés HubSpotból** (8 lépés, kb. 5 perc) – Kontaktok, cégek, üzletek, jegyzetek, feladatok, aktivitások és hibajegyek áthozása HubSpotból – próbafuttatással és folyamatjelzővel.
- **Telefonos alkalmazás és widgetek** (7 lépés, kb. 4 perc) – Az Android-alkalmazás telepítése és párosítása, párosított eszközök kezelése, widgetek és értesítések.
- **iPhone és iPad: HyperLevel alkalmazásként** (9 lépés, kb. 4 perc) – Hozzáadás a kezdőképernyőhöz, értesítések és az ikonon lévő számjelvény bekapcsolása, iPad-nézet és billentyűparancsok.

### Ügynökség és üzemeltetés

- **Személyzet: szabadság, távollétek, munkatársak** (13 lépés, kb. 7 perc) – Szabadság igénylése és jóváhagyása, csapatnaptár, munkatársi adatok védett bérmezőkkel és be- és kilépési ellenőrzőlisták.
- **Ügynökségi áttekintés** (7 lépés, kb. 5 perc, ügynökség) – Minden projekt mutatószámokkal és weboldal-állapottal, projekteken átívelő kontaktok, üzletek, feladatok és dokumentumok.
- **Ügyfelek és snapshotok** (5 lépés, kb. 4 perc, ügynökség) – Új ügyfelek másodpercek alatt: alfiók kezdőcsomagból, ügyfélbelépés, saját arculat.
- **SaaS mód** (5 lépés, kb. 5 perc, ügynökség) – Alfiókok értékesítése előfizetésként: csomagok, regisztrációs oldal, korlátok, fizetések az ügynökség Stripe-fiókján.
- **Felhőüzemeltetés** (12 lépés, kb. 7 perc, ügynökség) – A tárhelyezett verzió üzemeltetése: mutatószámok, ügyfelek, árak, méltányos használat, fizetési elmaradás, Stripe és jogi szövegek.
- **White-label és domainek** (7 lépés, kb. 5 perc, ügynökség) – Saját név, logó, szín és alkalmazásdomain – és domainek az ügyfelek weboldalaihoz.
- **Belépés: SSO, passkey-k és szabályok** (7 lépés, kb. 6 perc, ügynökség) – Hogyan lép be a csapat és az ügyfél: Google, Microsoft, GitHub, Apple, saját SSO-szolgáltató, passkey, e-mail-link – szabályokkal az új fiókokra és a 2FA-ra.
- **Integrációk: OAuth, postafiókok, Postiz** (5 lépés, kb. 5 perc, ügynökség) – Google-/Microsoft-alkalmazások a naptárhoz és a Google-profilhoz, IMAP-postafiók-szinkronizálás és a közösségimédia-tervező.
- **Todoist-szinkronizálás** (5 lépés, kb. 3 perc, ügynökség) – Minden projekt feladatainak kétirányú szinkronizálása saját Todoisttal.
- **Supabase-tükör** (5 lépés, kb. 3 perc, ügynökség) – Projektek, kontaktok, üzletek, feladatok, számlák és dokumentumok folyamatosan a saját Supabase-be.
- **Üzemeltetés: biztonsági mentés, napló, zavarok** (6 lépés, kb. 6 perc, ügynökség) – Mentések készítése, a napló olvasása, szerver-erőforrások ellenőrzése – és teendők, ha leáll egy weboldal.
- **Partnerlinkek** (5 lépés, kb. 2 perc, ügynökség) – „Fiók létrehozása” linkek szolgáltatókhoz: partnerlinkek lecserélése, egyenkénti vagy teljes kikapcsolása, és a kattintások megtekintése.
