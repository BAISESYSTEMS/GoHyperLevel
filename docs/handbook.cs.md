[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · **Čeština** · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Příručka: Převzetí firmy s HyperLevel

Tato příručka je tištěná verze komplexního průvodce **„Převzetí firmy“** z **Akademie** (položka menu *Akademie* v HyperLevel). Nástupkyni nebo nástupce provede v 14 kapitolách vším, co je potřeba k vedení firmy – od bezpečného přístupu přes denní rutinu až po provoz serveru. Celkem to zabere přibližně 5 h; každou kapitolu lze projít samostatně a pokračovat později.

> Nejlepší je procházet kapitoly přímo v aplikaci: prohlídka tam zvýrazní každé pole a tlačítko, vysvětlí ho a počká, až si ho vyzkoušíte. Na procvičení Akademie na přání vytvoří **cvičnou firmu** s vymyšlenými zákazníky – tam se nic nemůže pokazit a nic se neodesílá.

**Obsah**

1. [Přístup a zabezpečení](#kapitola-1-přístup-a-zabezpečení) – Heslo, dvoufaktorové přihlášení, zařízení, kdo má přístup – a kde jsou přístupové údaje (nikdy v čitelné podobě).
2. [Přehled agentury](#kapitola-2-přehled-agentury) – Projekty a zákazníci, přepínač projektů, Ctrl+K a relace Claude u každého projektu.
3. [Denní rutina](#kapitola-3-denní-rutina) – Patnáctiminutové kolečko každé ráno: schránka (včetně WhatsApp a hovorů), úkoly, schůzky, pipeline, tikety – a váš vlastní dashboard.
4. [Zákazníci a projekty](#kapitola-4-zákazníci-a-projekty) – Profily kontaktů a firem, vlastní objekty a vlastnosti, profil projektu, sledování webů, dokumenty a artefakty Claude.
5. [Marketing](#kapitola-5-marketing) – Kampaně s e-mailovým designérem, Plánovač sociálních sítí, workflow, atribuce, affiliate, reklama, lead scoring a marketingové reporty.
6. [Weby a funnely](#kapitola-6-weby-a-funnely) – Editor stránek, blog, A/B testy, formuláře, rezervace v kalendáři a vlastní domény.
7. [Kurzy a komunita](#kapitola-7-kurzy-a-komunita) – Online kurzy, členská sekce a komunitní skupiny – přístup, moderování, členové.
8. [Tržby](#kapitola-8-tržby) – Faktury a cenové nabídky, Stripe, produkty a nákupní odkazy, účetnictví s Norman, smlouvy.
9. [Reputace](#kapitola-9-reputace) – Sbírání recenzí, připojení profilu Google, odpovídání na recenze.
10. [Servis a podpora](#kapitola-10-servis-a-podpora) – Tikety a SLA, přiřazování, schránka podpory, znalostní báze, spokojenost (CSAT/NPS) a ohrožení zákazníci v health score.
11. [AI](#kapitola-11-ai) – AI asistent ve schránce a chatu, telefonní AI agent a nástroje Claude (MCP).
12. [Nastavení a integrace](#kapitola-12-nastavení-a-integrace) – Kanály, telefonie, Stripe, katalog integrací, Zapier/Make/n8n, import z HubSpot, OAuth, Todoist, Supabase, aplikace pro Android, SaaS, white-label, domény, snapshoty.
13. [Provoz](#kapitola-13-provoz) – Zálohy, protokol, týdenní kontrola serverových prostředků a co dělat, když web nefunguje.
14. [Závěrečný kontrolní seznam](#kapitola-14-závěrečný-kontrolní-seznam) – Vše odškrtněte: přístupy, odesílání, platby, zálohy, weby, automatizace – pak je firma převzatá.

---

## Kapitola 1: Přístup a zabezpečení

Heslo, dvoufaktorové přihlášení, zařízení, kdo má přístup – a kde jsou přístupové údaje (nikdy v čitelné podobě). *(přibližně 20 min)*

1. **Vítejte u převzetí** – Tato příručka vás ve 14 kapitolách provede vším, co potřebujete k vedení firmy s HyperLevel. Každá kapitola trvá 10–35 minut. Kdykoli ji můžete pozastavit pomocí ✕ – v Akademii budete pokračovat přesně tam, kde jste skončili.
2. **Základní pravidlo pro přístupové údaje** – Hesla, API klíče a tokeny patří do **správce hesel** (např. 1Password nebo Bitwarden) – nikdy do poznámek, e-mailů, chatů ani do profilu projektu. HyperLevel uložené tajné údaje už nikdy nezobrazí, jen „uloženo“.
3. **Vaše heslo** *(Nastavení → Můj účet)* – Dostali jste heslo od někoho jiného? Pak ho hned změňte – dlouhé, jedinečné, ze správce hesel.
4. **Zapnout dvoufaktorové přihlášení** – S 2FA už ukradené heslo nestačí. Při přihlášení si HyperLevel navíc vyžádá šestimístný kód z vaší ověřovací aplikace. – *Jak na to:* Klikněte na **Nastavit 2FA**, naskenujte QR kód aplikací a zadejte kód.
5. **Uložit záložní kódy** – Po zapnutí se zobrazí záložní kódy. Uložte je do správce hesel nebo je vytiskněte – pomohou, když ztratíte telefon.
6. **Přihlášená zařízení** – Při předání: odhlaste všechna ostatní zařízení. Potom budete přihlášeni jen vy.
7. **Kdo má přístup?** *(Nastavení → Tým)* – Smažte účty bývalých zaměstnanců a zkontrolujte, kdo je **admin**. Každý admin by měl mít zelenou značku 2FA – jinak použijte „Resetovat 2FA“ a nechte ji nastavit znovu.
8. **Stav předání** *(Akademie)* – Tady na první pohled vidíte, kdo ještě nemá 2FA, co je nastavené a co chybí. Na konci se k tomu vrátíme.
9. **Klíče pro Claude a spol.** *(Agentura → API a MCP)* – Klíče agentury umožňují přístup Claude (MCP) a dalším programům. Neznámé nebo staré klíče smažte; nové se zobrazí jen jednou – hned je uložte do správce hesel.
10. **API klíče podúčtu** *(Nastavení → API a webhooky)* – Totéž u každého podúčtu: co neznáte, smažte. „Naposledy použito“ ukazuje, co je ještě potřeba.
11. **Účty mimo HyperLevel** – Sepište všechny účty, které patří firmě: registrátor domény, server (např. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, e-mailová schránka. U každého platí: přístup ve správci hesel, zapnuté 2FA, aktuální fakturační a kontaktní e-mail.

**Co jste se naučili:**

- Kam patří přístupové údaje: do správce hesel, nikdy do poznámek nebo e-mailů
- Zabezpečení vlastního účtu pomocí 2FA a záložních kódů
- Odhlášení cizích zařízení
- Kontrola účtů, adminů a klíčů

Více k tématu: [Funkce: zabezpečení](../README.md#features)

---

## Kapitola 2: Přehled agentury

Projekty a zákazníci, přepínač projektů, Ctrl+K a relace Claude u každého projektu. *(přibližně 15 min)*

1. **Všechny projekty** *(Agentura → Projekty)* – Každá karta je projekt nebo zákazník (podúčet) – se stavem, dostupností webu, otevřenými obchodními případy, úkoly a poštou. Jedním kliknutím se do něj přepnete.
2. **Váš projekt** *(Projekt)* – Každý projekt má profil: co to je, jak běží a kde co je.
3. **Přepínač projektů** – Vlevo nahoře přepínáte mezi projekty – s vyhledáváním. Naposledy použité jsou nahoře.
4. **Ctrl+K** – Příkazový řádek najde projekty, stránky, dokumenty a relace Claude. – *Jak na to:* Klikněte na **Přejít** nebo stiskněte Ctrl+K.
5. **Vyzkoušejte si to** – Napište název projektu a stiskněte Enter. Klávesou Esc řádek zavřete.
6. **Relace Claude** – Řada projektů má relaci Claude (claude.ai/code), ve které se na projektu pracuje. Odkaz je tady i v tlačítku Claude – tak převezmete i probíhající vývoj.
7. **Dokumenty a artefakty** – Reporty, koncepty a artefakty Claude k projektu. Při převzetí si je jednou přečtěte.
8. **Zákazníci** *(Agentura → Zákazníci)* – Všichni zákazníci s kontakty, weby a přihlášeními. Tady také zakládáte nové zákazníky.
9. **Napříč všemi projekty** *(Agentura → Projekty)* – Kontakty, obchodní případy, úkoly a dokumenty najdete i napříč projekty – praktické pro ranní přehled.
10. **Pomoc je vždy po ruce** – Když si na nějaké stránce nevíte rady, klikněte vpravo nahoře na **?** – tam se spustí příslušná prohlídka.

**Co jste se naučili:**

- Vyhledání všech projektů a zákazníků
- Rychlé přeskakování pomocí přepínače projektů a Ctrl+K
- Kde jsou relace Claude a dokumenty projektu
- Používání seznamů napříč projekty

Více k tématu: [Jako agentura](../README.md#features)

---

## Kapitola 3: Denní rutina

Patnáctiminutové kolečko každé ráno: schránka (včetně WhatsApp a hovorů), úkoly, schůzky, pipeline, tikety – a váš vlastní dashboard. *(přibližně 20 min)*

1. **Ranní kolečko** – Každé ráno stejné kolečko, asi 15 minut: 1. Dashboard, 2. Schránka, 3. zmeškané hovory, 4. úkoly, 5. schůzky, 6. pipeline – a pokud děláte zákaznický servis: 7. tikety. U více projektů nejdřív přehled agentury.
2. **1. Dashboard** *(Dashboard)* – Stačí jeden pohled: nové kontakty, zprávy, schůzky, tržby. Neobvyklá čísla? Zjistěte proč.
3. **2. Schránka: jen novinky** *(Konverzace)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat i hovory, všechno končí tady. – *Jak na to:* Klikněte na **Nové**.
4. **Vyřídit** – Odshora dolů: otevřít, odpovědět nebo si uložit jako úkol. V části „Koncepty“ čekají na vaše schválení odpovědi AI asistenta a importované koncepty e-mailů.
5. **Odpovídání** – Dole v historii vyberte kanál a pište. U WhatsApp platí 24hodinové okno – potom už jen se šablonou.
6. **3. Zmeškané hovory** *(Hovory)* – Kdo volal a nikoho nezastihl – s hlasovou zprávou k poslechu. – *Jak na to:* Klikněte na **Zmeškané**.
7. **Zpětné volání** – „Zavolat zpět“ nejdřív zazvoní vám (telefon nebo prohlížeč) a pak vás spojí.
8. **4. Úkoly** *(Úkoly)* – Co má splatnost dnes a co je po termínu (červeně)? Hotové odškrtněte, nové založte s datem.
9. **5. Schůzky** *(Kalendář)* – Nadcházející schůzky. Po schůzce nastavte stav (dostavil se / nedostavení se) – započítává se do dashboardu a může spustit workflow.
10. **6. Pipeline** *(Obchodní případy)* – Posouvejte obchodní případy, aktualizujte hodnoty, označujte vyhrané a prohrané. Udržovaná pipeline je vaše prognóza tržeb.
11. **7. Tikety** *(Tikety)* – Pokud děláte podporu: seřaďte podle „Nejdřív SLA“ a filtrujte „Nepřiřazené“ – ohrožené přijde na řadu první. Více v kapitole „Servis a podpora“.
12. **Váš ranní dashboard** *(Reporty)* – V části **Reporty** si jedním kliknutím vytvoříte dashboard ze šablony (např. „Prodej“ nebo „Aktivita“) – a pomocí „E-mailem“ si ho necháte každé ráno posílat.
13. **Všechny projekty najednou** *(Agentura → Úkoly)* – Máte více projektů: Agentura → Úkoly zobrazí všechny nedokončené úkoly všech projektů, ty po termínu první.
14. **Tip: push oznámení do telefonu** *(Nastavení → Můj účet)* – Zapněte si push oznámení a nebudete muset pořád kontrolovat: nové zprávy, úkoly se splatností, platby.

**Co jste se naučili:**

- Pevné pořadí ranního kolečka
- Vyřízení nepřečtených zpráv a zmeškaných hovorů
- Přehled o úkolech a schůzkách
- Udržování pipeline
- Používání vlastního dashboardu v části Reporty

Více k tématu: [Přehled funkcí](../README.md#features)

---

## Kapitola 4: Zákazníci a projekty

Profily kontaktů a firem, vlastní objekty a vlastnosti, profil projektu, sledování webů, dokumenty a artefakty Claude. *(přibližně 25 min)*

1. **Vyhledání zákazníka** *(Kontakty)* – Jméno, e-mail, telefon nebo firma – vyhledávání najde všechno. – *Jak na to:* Vyhledejte zákazníka, např. „Anna“.
2. **Otevřít** – Kliknutím na řádek otevřete profil kontaktu se všemi údaji a historií. – *Jak na to:* Klikněte na některý kontakt.
3. **Profil** – Všechny údaje, vlastní pole, štítky, „Nerušit“ a akce: zavolat, požádat o recenzi, vystavit fakturu.
4. **Historie** – Všechno, co se se zákazníkem dělo: zprávy, schůzky, formuláře, nákupy, poznámky, úkoly. U důležitých zákazníků si vše jednou přečtěte.
5. **Štítky** – Štítky řídí newslettery, workflow a přístupy do kurzů. Měňte je uvážlivě – odebraný štítek může např. zrušit přístup do kurzu.
6. **Firmy** *(Firmy)* – Kontakty patří k firmám – automaticky podle pole „Firma“ nebo domény e-mailu. Stránka firmy ukazuje všechny její kontakty, obchodní případy, tikety a úkoly.
7. **Duplicitní firmy** – Po převzetí bývají firmy často dvakrát („Muster GmbH“ a „Muster“). Vyhledejte je podle názvu a na stránce firmy je spojte pomocí „Sloučit“.
8. **Vlastní objekty** *(Objekty)* – Jsou tu vlastní objekty, například projekty, smlouvy nebo vozidla? Najdete je tady a v postranním panelu – se záznamy a propojeními na kontakty a firmy.
9. **Profil projektu** *(Projekt)* – Co je to za projekt, jaké má cíle, jaké odkazy a servery? Udržujte profil aktuální – je to paměť firmy.
10. **Sledování webů** – Zelená = web odpovídá. Kontrola probíhá každých 10 minut; při výpadku přijde upozornění.
11. **Zadat web** – Pokud chybí adresa, je vypnuté i sledování.
12. **Dokumenty a artefakty** – Koncepty, reporty a artefakty Claude. Claude sem ukládá reporty přímo přes nástroje MCP.
13. **Všechny dokumenty** *(Agentura → Dokumenty)* – Všechny dokumenty všech projektů na jednom místě – najdete je i přes Ctrl+K.
14. **Vlastnosti** *(Vlastnosti)* – Chybí vám nějaká informace (např. „Konec smlouvy“)? V části Vlastnosti vytvoříte vlastní pole pro kontakty, firmy, obchodní případy a vlastní objekty – ve skupinách a s nápovědou.

**Co jste se naučili:**

- Vyhledání zákazníka a zobrazení všeho o něm
- Rozumné používání štítků a poznámek
- Firmy, vlastní objekty a vlastnosti
- Udržování aktuálního profilu projektu
- Sledování webů, dokumenty a artefakty Claude

Více k tématu: [Funkce: kontakty a projekty](../README.md#features)

---

## Kapitola 5: Marketing

Kampaně s e-mailovým designérem, Plánovač sociálních sítí, workflow, atribuce, affiliate, reklama, lead scoring a marketingové reporty. *(přibližně 30 min)*

1. **Co právě běží?** – Při převzetí se nejdřív podívejte, co probíhá automaticky: aktivní workflow, naplánované kampaně, naplánované příspěvky na sítích. Nejprve pochopit, potom měnit.
2. **Kampaně** *(Kampaně)* – Newslettery e-mailem nebo SMS. Naplánované kampaně se odesílají samy – zkontrolujte, jestli jsou stále aktuální.
3. **Šablony a designér** – Šablony používá schránka i každé workflow. Navrhují se v e-mailovém designéru (má vlastní prohlídku).
4. **Automatizace** *(Automatizace)* – Workflow běží na pozadí – např. uvítací e-maily, připomínky, „Zmeškaný hovor → SMS“. Stav „aktivní“ znamená, že opravdu běží.
5. **Zkontrolovat seznam** – Každé aktivní workflow si jednou otevřete: spouštěč, kroky, historie. Co už nikdo nepotřebuje, raději pozastavte, než smažte.
6. **Plánovač sociálních sítí** *(Plánovač sociálních sítí)* – Naplánované příspěvky pro Instagram, Facebook, LinkedIn a spol. v měsíčním kalendáři.
7. **Odkud přicházejí zákazníci?** *(Atribuce → Report)* – Atribuce ukazuje leady, obchodní případy a tržby podle zdroje, kampaně nebo funnelu – zcela bez sledování třetími stranami.
8. **Reklama** – Pokud jsou připojené Meta Ads nebo Google Ads: cena za lead a tržby na každé euro do reklamy u každé kampaně. Tak uvidíte, která reklama se vyplatí.
9. **Affiliate partneři** *(Affiliate partneři)* – Partneři, kteří vás doporučují, dostávají provizi. Jednou měsíčně: provize schválit a vyplatit.
10. **Lead scoring** *(Lead scoring)* – Body za odpovídající vlastnosti a aktivitu ukazují, kdo je připraven nakoupit. Od určité hranice, například MQL nebo SQL, může workflow informovat prodej – zkontrolujte, zda pravidla a hranice stále platí.
11. **Marketingový dashboard** *(Reporty → Šablony)* – Šablona „Marketing“ ukazuje nové leady, lead → obchodní případ, leady podle zdroje a výkon kampaní – jedním kliknutím jako vlastní dashboard.
12. **Jít do hloubky** – Ke každé oblasti je prohlídka modulu s cvičeními: Kampaně, E-mailový designér, Workflow, „Přijmout webhook“, Plánovač sociálních sítí, Atribuce, Affiliate, Lead scoring a Reporty.

**Co jste se naučili:**

- Co právě běží v kampaních a workflow
- Kde se navrhují newslettery a šablony
- Plánování příspěvků na sítích
- Odkud přicházejí zákazníci a kolik stojí reklama
- Které leady jsou připravené nakoupit (lead scoring)

Více k tématu: [Atribuce, affiliate a reklama](growth.md)

---

## Kapitola 6: Weby a funnely

Editor stránek, blog, A/B testy, formuláře, rezervace v kalendáři a vlastní domény. *(přibližně 30 min)*

1. **Všechny stránky** *(Funnely a weby)* – Funnely (posloupnosti jako registrace → poděkování) a celé weby. Každá karta ukazuje zobrazení a doménu.
2. **Seznam** – Každý web si jednou otevřete a klikněte na „Live ↗“: vypadá všechno správně, sedí právní údaje a ochrana osobních údajů?
3. **Úpravy** – Stránky se skládají z bloků (hero, text, obrázek, formulář, kalendář, FAQ, ceny …) s živým náhledem. Krok za krokem to ukazuje prohlídka „Funnely a weby“.
4. **Blog** – Každý web má blog (karta „Blog“ v editoru). Příspěvky lze naplánovat; Claude umí psát koncepty.
5. **A/B testy** – U každé stránky můžete proti sobě otestovat dvě verze (karta „A/B test“) a vítěze jedním kliknutím publikovat.
6. **Formuláře** *(Formuláře a průzkumy)* – Formuláře a průzkumy vytvářejí kontakty a spouštějí workflow. V části „Odpovědi“ vidíte všechno, co přišlo.
7. **Seznam formulářů** – Sledujte odpovědi: pokud už nic nechodí, možná je některý formulář rozbitý nebo zmizel z webu.
8. **Online rezervace** *(Kalendář)* – Kalendáře mají veřejnou rezervační stránku. – *Jak na to:* Klikněte na **Kalendář**.
9. **Rezervační odkaz** – Tento odkaz najdete na webech, v e-mailech a u telefonního AI agenta. Neměňte ho bez rozmyslu.
10. **Domény** *(Agentura → Domény)* – Vlastní domény: A záznam u registrátora domény směřující na server, HTTPS se zařídí samo. Důležité: domény včas prodlužujte!

**Co jste se naučili:**

- Jaké weby a funnely existují a jak se upravují
- Kde najdete blog a A/B testy
- Formuláře a rezervační stránky
- Jak fungují domény

Více k tématu: [Blog a kurzy](courses.md)

---

## Kapitola 7: Kurzy a komunita

Online kurzy, členská sekce a komunitní skupiny – přístup, moderování, členové. *(přibližně 15 min)*

1. **Kurzy** *(Kurzy)* – Kurzy s moduly a lekcemi. Členové se učí v členské sekci bez hesla – přihlašovací odkaz dostanou e-mailem.
2. **Seznam kurzů** – Stav, lekce, účastníci. Otevřete kurz a uvidíte obsah, účastníky a přístup.
3. **Členská sekce** – Adresa a vzhled členské sekce. Bez funkčního odesílání e-mailů nepřijdou žádné přihlašovací odkazy!
4. **Jak se získá přístup** – Přes štítek (např. kauf:kurs), při nákupu produktu, přes workflow nebo ručně. Když se štítek odebere, přístup zanikne.
5. **Komunita** *(Komunita)* – Skupiny s kanály, příspěvky, událostmi a žebříčkem v členské sekci.
6. **Moderování** – Pravidelně kontrolujte nahlášení: příspěvky skryjte nebo smažte, případně zablokujte členy. Příspěvky za tým píšete přímo ve skupině.

**Co jste se naučili:**

- Jak jsou postavené kurzy a jak členové získávají přístup
- Členská sekce (přihlášení odkazem z e-mailu)
- Komunitní skupiny a moderování

Více k tématu: [Komunita](community.md)

---

## Kapitola 8: Tržby

Faktury a cenové nabídky, Stripe, produkty a nákupní odkazy, účetnictví s Norman, smlouvy. *(přibližně 30 min)*

1. **Faktury** *(Faktury a nabídky)* – Nahoře: kolik zbývá zaplatit a kolik je zaplaceno. Jednou týdně: připomeňte, co je po termínu.
2. **Seznam** – Stav každé faktury. Modrý štítek **Norman** znamená, že faktura už je v účetnictví.
3. **Cenové nabídky a předplatná** – Cenové nabídky může zákazník přijmout online. Předplatná jsou faktury, které se automaticky opakují – zkontrolujte, zda mají všechna stále běžet.
4. **Fakturační údaje** *(Nastavení → Faktury)* – Číselná řada, USt, splatnost – a hlavně bankovní spojení a daňové číslo. Když se změní účet, upravte ho tady.
5. **Stripe** *(Nastavení → Stripe)* – Se Stripe platí zákazníci kartou, přes SEPA nebo Apple/Google Pay. „Live“ znamená skutečné peníze, „Testovací režim“ ne.
6. **Zkontrolovat webhook** – Pokud tu stojí „chybí“, platby se neúčtují automaticky. Návod je hned pod tím.
7. **Produkty a nákupní odkazy** *(Produkty)* – Služby s cenami. Se Stripe má každý produkt nákupní odkaz (/buy/…), volitelně s order bumpem, upsellem a slevovými kódy.
8. **Účetnictví s Norman** – Zaplacené faktury přenáší Claude přes nástroje MCP do Norman (účetnictví) – včetně dokladu. Má to na starosti relace Claude, případně váš daňový poradce; každý měsíc zkontrolujte, že všechny faktury mají štítek Norman.
9. **Smlouvy** *(Smlouvy)* – Smlouvy ze šablon, podepsané online, s kontrolním součtem a protokolem. Podepsané smlouvy můžete kdykoli vytisknout jako PDF.

**Co jste se naučili:**

- Přehled o nezaplacených a zaplacených fakturách
- Kontrola fakturačních údajů a Stripe
- Produkty, nákupní odkazy a předplatná
- Jak se faktury dostávají do účetnictví (Norman)
- Online podepisování smluv

Více k tématu: [Stripe a platby](stripe.md)

---

## Kapitola 9: Reputace

Sbírání recenzí, připojení profilu Google, odpovídání na recenze. *(přibližně 10 min)*

1. **Recenze** *(Recenze)* – Průměr a rozložení. Cíl: pravidelně nové recenze – jsou nejsilnějším prodejním argumentem.
2. **Požadavky** – Po každé dokončené zakázce pošlete žádost – nejlépe automaticky přes workflow po schůzce.
3. **Google** – Nové recenze z Google se objevují tady. Odpovězte na každou – i na špatné, přátelsky a věcně.
4. **Widget** – Widget recenzí zobrazuje dobrá hodnocení na webu. Je tam vložený? Pokud ne, zkopírujte kód a vložte ho do webu.
5. **Připojit profil Google** *(Nastavení → Recenze)* – S připojeným firemním profilem odpovídáte přímo z HyperLevel a publikujete příspěvky na Google.

**Co jste se naučili:**

- Odesílání žádostí o recenzi
- Čtení recenzí z Google a odpovídání na ně
- Widget recenzí

Více k tématu: [Recenze Google](self-hosting.md#google-reviews)

---

## Kapitola 10: Servis a podpora

Tikety a SLA, přiřazování, schránka podpory, znalostní báze, spokojenost (CSAT/NPS) a ohrožení zákazníci v health score. *(přibližně 20 min)*

1. **Přehled servisu** – Pokud firma dělá zákaznický servis, běží přes tikety: každý požadavek má číslo, odpovědnou osobu a lhůtu. Při převzetí si nejdřív ujasněte: kdo tikety vyřizuje – a jaké lhůty byly zákazníkům slíbeny?
2. **Otevřené tikety** *(Tikety)* – Filtrujte „Nepřiřazené“ a „SLA: Překročeno“. Co tam je, je nejnaléhavější – to rozdělte nejdřív.
3. **Seznam** – Jedním kliknutím otevřete tiket s historií, odpověďmi, interními poznámkami, SLA a spokojeností. Vše krok za krokem ukazuje prohlídka „Tikety“.
4. **Přehled** *(Tikety → Přehled)* – Plnění SLA, doby odpovědi a vyřešení, CSAT a NPS za poslední týdny – tak uvidíte, jak dobře servis právě funguje.
5. **Vytížení** *(Tikety → Vytížení)* – Kdo má kolik otevřených, naléhavých a prošlých tiketů? Když je někdo přetížený nebo odchází, tady tikety přerozdělíte.
6. **SLA a přiřazování** *(Nastavení → Servis)* – Jaké lhůty platí pro jednotlivé priority a počítá se jen pracovní doba? V části „Týmy a přiřazování“ je uvedeno, kdo dostává nové tikety – zkontrolujte, zda v týmech nejsou bývalí zaměstnanci.
7. **E-mailová schránka podpory** – V části „E-mail → tiket“ je uvedeno, ze kterých e-mailů se stávají tikety. Přeposílání u poskytovatele e-mailu (např. support@…) patří také na seznam účtů.
8. **Znalostní báze** *(Znalostní báze)* – Články nápovědy pro veřejné centrum nápovědy – pomáhají i při odpovídání a AI asistentovi. Zastaralé články (ceny, postupy) přepracujte jako první.
9. **Spokojenost** *(Průzkumy → Spokojenost (CSAT))* – Po každém vyřešeném tiketu ho zákazník ohodnotí 1–5 smajlíky. Přečtěte si špatná hodnocení z posledních týdnů – a v případě potřeby zavolejte zpět.
10. **Ohrožení zákazníci** *(Kontakty)* – Health score shrnuje tikety, recenze, aktivitu, nezaplacené faktury a obchodní případy do semaforu. Filtrujte „kritické“ – těmto zákazníkům zavolejte po převzetí nejdřív.

**Co jste se naučili:**

- Kam chodí požadavky zákazníků a kdo je vyřizuje
- Kontrola lhůt SLA, týmů a přiřazování
- Udržování aktuální znalostní báze a centra nápovědy
- Měření spokojenosti a rozpoznání ohrožených zákazníků

Více k tématu: [Servis: tikety, SLA a další](helpdesk.md)

---

## Kapitola 11: AI

AI asistent ve schránce a chatu, telefonní AI agent a nástroje Claude (MCP). *(přibližně 20 min)*

1. **AI asistent** *(Nastavení → AI asistent)* – Claude ve schránce navrhuje odpovědi, shrnuje a může odpovídat v chatu na webu. Nahoře: zapnuto/vypnuto, model, spotřeba.
2. **Klíč a náklady** – Klíč Anthropic běží přes firemní účet Anthropic – zkontrolujte, komu patří a kam chodí faktura.
3. **Udržování znalostí** – Když se změní ceny, služby nebo otevírací doba, doplňte je tady – jinak asistent sděluje zastaralé informace.
4. **Ve schránce** *(Konverzace)* – Návrhy se zobrazují vedle historie. Nic se nikdy neodesílá automaticky.
5. **AI telefonní agent** *(Nastavení → Telefonie)* – Přijímá hovory, rezervuje schůzky a zaznamenává vzkazy. Po každém hovoru se u kontaktu objeví shrnutí.
6. **Nástroje Claude (MCP)** *(Agentura → API a MCP)* – Přes MCP pracuje Claude přímo s HyperLevel: kontakty, obchodní případy, schránka, koncepty blogu, reporty, účetnictví. Každá změna je v protokolu.
7. **Relace Claude** – Vývoj a větší úkoly běží v relacích Claude u jednotlivých projektů (Projekt → Relace Claude). Tam také vidíte, na čem se naposledy pracovalo.

**Co jste se naučili:**

- Co AI asistent smí a co ne
- Udržování znalostí a limitu
- Jak pracuje telefonní AI agent
- Jak Claude pracuje s firmou přes MCP

Více k tématu: [AI asistent](ai-assistant.md)

---

## Kapitola 12: Nastavení a integrace

Kanály, telefonie, Stripe, katalog integrací, Zapier/Make/n8n, import z HubSpot, OAuth, Todoist, Supabase, aplikace pro Android, SaaS, white-label, domény, snapshoty. *(přibližně 45 min, jen pro agenturu)*

1. **Slovo k tajným údajům** – Pro všechna nastavení platí: uložená hesla, tokeny a klíče se už nikdy nezobrazí. Pokud některý potřebujete změnit, prostě zadejte nový – starý nepotřebujete.
2. **Údaje o firmě** *(Nastavení → Firma)* – Název, adresa, telefon, e-mail pro týmová oznámení – při převzetí se většinou mění jako první.
3. **Odesílání e-mailů** *(Nastavení → E-mail a SMS)* – „Jen uložit“ znamená, že žádný e-mail neodejde. Zkontrolujte, že je nastavené SMTP, a pošlete si testovací zprávu.
4. **Kanály** *(Nastavení → Kanály)* – WhatsApp, Messenger a Instagram přes aplikaci Meta. Tokeny patří systémovému uživateli v Meta Business Manageru firmy.
5. **Telefonie** *(Nastavení → Telefonie)* – Přístup k Twilio a číslo, přesměrování, hlasová schránka, telefon v prohlížeči a telefonní AI agent.
6. **Stripe** *(Nastavení → Stripe)* – Účet Stripe daného podúčtu. Přístup do dashboardu Stripe patří do správce hesel.
7. **Katalog integrací** *(Aplikace)* – Katalog u každého podúčtu ukazuje, které integrace jsou nastavené, neúplné nebo chybí – s přímou cestou k nastavení. Ideální jako kontrolní seznam při převzetí.
8. **Zapier, Make a n8n** *(Nastavení → API a webhooky)* – Které automatizační nástroje jsou k systému připojené? Každý odběr ukazuje zdroj a poslední odpověď. Neznámé pozastavte – a zjistěte, komu patří účet Zapier, Make nebo n8n.
9. **Přechod z HubSpot** *(Nastavení → Import)* – Přichází firma z HubSpot (nebo GoHighLevel)? Tady si přenesete data – se zkušebním během a lze spustit i opakovaně. Potom token HubSpot zase odpojte.
10. **Google a Microsoft** *(Agentura → Integrace)* – OAuth aplikace agentury pro synchronizaci kalendáře a profil Google. Patří k firemnímu účtu Google Cloud, respektive Microsoft.
11. **E-mailové schránky** – Synchronizace schránek přes IMAP s pravidly, který e-mail patří do kterého projektu.
12. **Todoist** – Synchronizace úkolů s Todoist – běží s účtem Todoist, jehož token je tu uložený. Při změně zadejte nový token.
13. **Zrcadlo v Supabase** – Zrcadlí data do databáze Supabase pro jiné projekty. Nevyužíváte? Nechte prostě vypnuté.
14. **Aplikace pro mobil** *(Nastavení → Můj účet)* – Aplikace pro Android přináší schránku, úkoly, čísla a widgety do telefonu (QR kód v části „Získat aplikaci“, spárované telefony v části „Zařízení (aplikace)“ – cizí odhlaste). Na iPhonu a iPadu běží HyperLevel jako webová aplikace z plochy, s oznámeními a číslem na ikoně.
15. **Režim SaaS** *(Agentura → SaaS)* – Prodává HyperLevel zákazníkům jako předplatné – s vlastním účtem Stripe agentury. Zkontrolujte běžící zákaznická předplatná.
16. **White-label** *(Agentura → White-label)* – Název, logo, barva, texty přihlášení a **e-mail podpory** – ten byste při převzetí měli změnit na svůj.
17. **Domény** *(Agentura → Domény)* – Všechny domény se stavem. Samotné domény jsou u registrátora – data vypršení si zapište do kalendáře!
18. **Snapshoty** *(Agentura → Snapshoty)* – Startovací balíčky pro nové zákazníky. Nejdůležitější snapshoty si jednou exportujte do souboru – zároveň tím zálohujete své šablony.

**Co jste se naučili:**

- Jaké integrace existují a kde se nastavují
- Že se tajné údaje už nikdy nezobrazí – jen se nahrazují
- Kontrola automatizačních nástrojů, importů a spárovaných telefonů
- Nastavení pro celou agenturu: white-label, domény, SaaS, snapshoty

Více k tématu: [Provoz a integrace](self-hosting.md)

---

## Kapitola 13: Provoz

Zálohy, protokol, týdenní kontrola serverových prostředků a co dělat, když web nefunguje. *(přibližně 20 min, jen pro agenturu)*

1. **Zálohy** *(Nastavení → Podúčty)* – Automaticky každý den, na serveru zůstává posledních 14. Jednu si teď stáhněte a uložte na druhé místo – opakujte každý měsíc. – *Jak na to:* Klikněte na **Stáhnout hned**.
2. **Co záloha obsahuje** – Kompletní databázi (všechny podúčty, kontakty, faktury …). Obrázky a nahrané soubory jsou navíc v datové složce serveru – tu zálohuje i poskytovatel serveru.
3. **Protokol** *(Agentura → Protokol)* – Každá změna s časem, osobou a cestou (rozhraní, API, MCP). Když je něco „samo od sebe“ jinak, tady najdete příčinu.
4. **Týdenní serverová rutina** – Jednou týdně (10 minut): 1) Je poslední záloha z dneška? 2) Svítí všechny weby zeleně? 3) V panelu serveru (např. Hostinger → VPS) zkontrolujte CPU, operační paměť a místo na disku – nad 80 % zaplnění znamená: uklidit staré zálohy a logy nebo zvýšit tarif. 4) Jsou nějaká upozornění od poskytovatele domény nebo serveru?
5. **Web nefunguje – krok 1** *(Agentura → Projekty)* – Červená tečka znamená, že web neodpovídá. Otevřete ho sami v prohlížeči (i na telefonu bez Wi-Fi) – možná šlo jen o krátký výpadek.
6. **Web nefunguje – krok 2** – Pokud potíže trvají: u registrátora zkontrolujte, že je doména zaplacená a A záznam směřuje na server. Potom v panelu serveru ověřte, že server běží – v nouzi ho restartujte.
7. **Web nefunguje – krok 3** – Pokud to nepomůže: otevřete relaci Claude daného projektu (Ctrl+K → „Claude: …“) a popište, co vidíte. Zákazníky krátce informujte – upřímně a s časovým odhadem.
8. **Upozornění do telefonu** *(Nastavení → Můj účet)* – S push oznámeními se hned dozvíte, když web vypadne – i když znovu běží.
9. **Aktualizace** – Nové verze HyperLevel nasazuje vývojář, případně Claude (viz relace Claude). Předtím vždy vytvořte zálohu; změny databáze proběhnou automaticky při spuštění.

**Co jste se naučili:**

- Stažení záloh a jejich bezpečné uložení
- Dohledání v protokolu, kdo co změnil
- Týdenní serverová rutina
- Nouzový plán při výpadku webu

Více k tématu: [Záloha](backups.md)

---

## Kapitola 14: Závěrečný kontrolní seznam

Vše odškrtněte: přístupy, odesílání, platby, zálohy, weby, automatizace – pak je firma převzatá. *(přibližně 15 min, jen pro agenturu)*

1. **Stav předání** *(Akademie)* – Projděte nedokončené body odshora dolů. U každého je odkaz tam, kde se vyřídí.
2. **☐ Přístupy** – Všechna hesla ve správci hesel, 2FA u všech adminů, staré účty, klíče a cizí telefony (zařízení aplikace) odstraněny, účty u poskytovatelů domény, serveru, plateb a AI převedeny na vás.
3. **☐ Odesílání** – Odesílání e-mailů nastaveno a ověřeno testovací zprávou; SMS/WhatsApp také, pokud se používají.
4. **☐ Peníze** – Bankovní spojení a daňové číslo na fakturách jsou správně, webhook Stripe nastaven, předplatná zkontrolována, účetnictví (Norman) aktuální.
5. **☐ Bezpečnost provozu** – Jedna záloha je uložena mimo firmu, všechny weby svítí zeleně, domény jsou prodloužené, týdenní serverová rutina je v kalendáři.
6. **☐ Automatika** – Znáte všechna aktivní workflow, naplánované kampaně a příspěvky, reporty zasílané e-mailem i odběry Zapier, Make nebo n8n. Co už nemá platit, je pozastavené.
7. **☐ Servis** – Otevřené tikety jsou rozdělené, cíle SLA a týmy sedí, schránka podpory přeposílá do HyperLevel a články nápovědy jsou aktuální.
8. **☐ Zákazníci a tým** – E-mail podpory a odesílatel změněny na vás, tým informován, nejdůležitější zákazníci osobně kontaktováni.
9. **Příručka** *(Akademie → Příručka)* – Vytiskněte si příručku nebo ji uložte jako PDF – do šanonu v kanceláři.
10. **Zvládnuto!** *(Akademie)* – Firmu máte převzatou. 🎉 Prohlídky modulů zůstávají k dispozici k nahlédnutí – a **?** vpravo nahoře pomůže na každé stránce.

**Co jste se naučili:**

- Všechny přístupy patří vám a jsou zabezpečené
- Odesílání, platby a zálohy fungují
- Víte, co se děje automaticky a kde se podívat
- Příručka je vytištěná a po ruce

Více k tématu: [Příručka](handbook.md)

---

## Příloha: Všechny prohlídky modulů

Kromě komplexního průvodce existuje ke každé oblasti krátká prohlídka (5–15 kroků). Najdete je v Akademii nebo přes **?** vpravo nahoře na každé stránce.

### První kroky

- **Jak se zorientovat** (Počet kroků: 10, přibližně 5 min) – Menu, přepínač projektů, vyhledávání, Ctrl+K a „?“ – rozhraní za pět minut.
- **Akademie a cvičná firma** (Počet kroků: 7, přibližně 4 min) – Kompletní příručka, prohlídky modulů, odznaky, stav předání a Příručka.
- **Vrácení změn, historie a Koš** (Počet kroků: 8, přibližně 3 min) – Každou změnu lze vrátit: upozornění po změně, Ctrl+Z, historie a Koš.
- **Hlášení chyb a seznam přání** (Počet kroků: 15, přibližně 4 min) – Nahlaste chybu se snímkem obrazovky, čtěte odpovědi v části „Moje hlášení“ a hlasujte pro nové funkce.

### Kurz: Jak řídit firmu

- **Nastavení firmy: branding, tým, oprávnění, daňové údaje** (Počet kroků: 6, přibližně 15 min) – Firemní údaje, logo a barvy, daňové a fakturační údaje, tým se správnými oprávněními – základ pro všechno ostatní.
- **Prodej: pipeline, lead scoring, sekvence, cenové nabídky** (Počet kroků: 6, přibližně 15 min) – Od zájemce k zákazníkovi: pipeline, která odpovídá vašemu prodejnímu procesu, lead scoring, osobní sekvence a cenové nabídky s podpisem.
- **Marketing: funnely, formuláře, e-mail, sociální sítě, atribuce** (Počet kroků: 6, přibližně 15 min) – Landing page a čekací listina, formuláře s double opt-in, newsletter, Plánovač sociálních sítí a otázka, který kanál opravdu přivádí zákazníky.
- **Zákaznický servis: schránka, helpdesk, SLA, znalostní báze** (Počet kroků: 6, přibližně 15 min) – Všechny kanály v jedné schránce, tikety se SLA a znalostní báze, která odpoví na otázky dřív, než padnou.
- **Finance: faktury, SEPA, správa upomínek, DATEV, Kalkulačka zisku** (Počet kroků: 6, přibližně 20 min) – Faktury s XRechnung/ZUGFeRD, inkaso přes SEPA, automatické upomínky, export do DATEV, jednoduché účetnictví a Kalkulačka zisku pro vaše ceny.
- **Projekty a čas** (Počet kroků: 6, přibližně 10 min) – Úkoly, projekty, opakující se rutiny a měření času – aby plán vývoje a váš týden nežily jen v hlavě.
- **AI zaměstnanci a automatizace** (Počet kroků: 6, přibližně 15 min) – Workflow, která vás zbaví rutiny, a AI agenti s jasnými mezemi: koncepty, schvalování, protokol – k zákazníkům nejde nic bez kontroly.
- **Ukazatele a týdenní rutina** (Počet kroků: 6, přibližně 15 min) – Kokpit CEO s MRR, ARR, zkušebními obdobími, konverzí, zrušeními, zdroji a SLA – a týdenní vyhodnocení za 30 minut.
- **Ochrana údajů a compliance: GDPR, AVV, uchovávání, GoBD** (Počet kroků: 6, přibližně 15 min) – Prokazatelné souhlasy, zpracování osobních údajů, lhůty pro výmaz a neměnné doklady – co zajistí aplikace a co si musíte vyřešit sami.
- **Škálování: tým, role, snapshoty, režim agentury** (Počet kroků: 6, přibližně 15 min, agentura) – Když práce přibývá: role místo jednotlivých oprávnění, šablony místo ruční práce, režim agentury pro partnery – a kdy raději někoho přijmout než automatizovat.

### Zákazníci a každodenní provoz

- **Jak číst dashboard** (Počet kroků: 7, přibližně 3 min) – Ukazatele, nové kontakty, schůzky, pipeline a zdroje leadů na jeden pohled.
- **Profil projektu a sledování webů** (Počet kroků: 11, přibližně 5 min) – Stav, kontrola webu každých 10 minut, cíle, dokumenty, relace Claude a poznámky k serveru u každého projektu.
- **Schránka: všechny zprávy na jednom místě** (Počet kroků: 7, přibližně 5 min) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram a hovory – číst, filtrovat, odpovídat.
- **Hovory a telefon v prohlížeči** (Počet kroků: 7, přibližně 4 min) – Seznam hovorů, zmeškané hovory, hlasové zprávy, zpětné volání a telefonování přímo v prohlížeči.
- **Kalendáře a online rezervace** (Počet kroků: 9, přibližně 6 min) – Zobrazte schůzky, vytvořte kalendář s rezervační stránkou, nastavte dostupnost a připomínky.
- **Synchronizace kalendáře s Google a Outlook** (Počet kroků: 7, přibližně 4 min) – Připojte vlastní kalendář Google nebo Outlook, aby nedocházelo k dvojím rezervacím.
- **Správa kontaktů** (Počet kroků: 13, přibližně 7 min) – Hledat, filtrovat, vytvářet, přidávat štítky, číst historii, importovat a exportovat.
- **Pipeline a obchodní případy** (Počet kroků: 10, přibližně 5 min) – Přetahujte obchodní případy jako karty mezi fázemi, udržujte hodnoty a označujte vyhrané a prohrané.
- **Úkoly** (Počet kroků: 7, přibližně 3 min) – Vytvářejte úkoly, nastavujte jim splatnost a odškrtávejte je – i přímo u kontaktu.
- **Power dialer: procházení seznamů hovorů** (Počet kroků: 7, přibližně 6 min) – Z chytrých seznamů nebo štítků udělejte seznam hovorů, volejte kontakt za kontaktem, zaznamenejte výsledek a domluvte zpětné volání – souhlas, „Nerušit“ a doby volání se přitom dodržují automaticky.
- **Týmová schránka: přiřadit, odložit, poznamenat** (Počet kroků: 13, přibližně 7 min) – Kdo dělá co: zobrazení, odpovědné osoby, stav, odložení, interní poznámky, lhůty pro odpověď a pravidla pro nové konverzace.
- **Týmové kalendáře: round robin, otázky, platba, video** (Počet kroků: 13, přibližně 8 min) – Rozdělujte rezervace v týmu, pokládejte otázky, vybírejte platbu při rezervaci, vytvářejte video odkazy a využijte směrovací formuláře.
- **Plánování projektů: projekty, nástěnka a Gantt** (Počet kroků: 15, přibližně 8 min) – Plánujte projekty s úkoly, dílčími úkoly a závislostmi – jako seznam, nástěnku, kalendář nebo Ganttův diagram.
- **Měření času: časovač, výkazy, vyúčtování** (Počet kroků: 14, přibližně 6 min) – Zaznamenávejte čas časovačem nebo dodatečně, schvalujte týdny, vyhodnocujte reporty a udělejte z nich faktury.
- **Reporty a dashboardy** (Počet kroků: 11, přibližně 7 min) – Dashboard ze šablony, období a filtry, sdílení, zasílání e-mailem – a tvorba vlastních reportů.
- **Firmy** (Počet kroků: 12, přibližně 6 min) – Seznam firem se zobrazeními, automatické přiřazení podle domény e-mailu, stránka firmy s propojeními – a slučování duplicit.
- **Vlastní objekty a propojení** (Počet kroků: 14, přibližně 7 min) – Vlastní typy záznamů, například vozidla nebo smlouvy: tvůrce objektů, záznamy a propojení s popisky.
- **Vlastnosti a skupiny** (Počet kroků: 12, přibližně 5 min) – Vlastní pole pro kontakty, firmy, obchodní případy a vlastní objekty – ve skupinách, s typem a nápovědou – a popisky pro propojení.
- **Wiki: jak uchovat znalosti v týmu** (Počet kroků: 12, přibližně 7 min) – Stránky v prostorech a úrovních s živými kartami z CRM, kontrolními seznamy, komentáři, historií a odkazem ke sdílení.
- **Týmový chat: rychlá domluva** (Počet kroků: 9, přibližně 6 min) – Kanály, přímé zprávy a vlákna – s kartami z CRM, příkazy jako /aufgabe a AI agentem.
- **Living Boards: pracovní místo podle vašich představ** (Počet kroků: 12, přibližně 7 min) – Poskládejte si z bloků vlastní úvodní stránku – přetahováním, nebo tak, že nástěnce řeknete, co chcete vidět – s historií a možností vrátit změny.
- **Sekvence: oslovení nových zákazníků v několika krocích** (Počet kroků: 11, přibližně 7 min) – Z vlastní e-mailové schránky: e-maily, úkoly a hovory s čekacími dobami – a konec, jakmile někdo odpoví.
- **Kvóty, duplicity a přístup** (Počet kroků: 10, přibližně 8 min) – Cíle a žebříček pro tým, čisté slučování duplicitních kontaktů a určení, kdo vidí které záznamy.

### Marketing

- **Kampaně a newslettery** (Počet kroků: 11, přibližně 7 min) – E-mailové nebo SMS newslettery pro štítky či chytré seznamy – s testovacím odesláním a plánováním.
- **E-mail marketing: segmenty, testy a doručitelnost** (Počet kroků: 13, přibližně 8 min) – Hotové šablony, cílové skupiny podle chování, A/B testy, odesílání v nejlepší čas a doručitelnost – pro víc otevření a méně zpráv ve spamu.
- **E-mailový designér** (Počet kroků: 10, přibližně 6 min) – Pěkné e-maily metodou drag & drop: sekce, bloky, náhled na telefonu, testovací e-mail.
- **Automatizace (workflow)** (Počet kroků: 11, přibližně 8 min) – Spouštěč → akce: automaticky odesílat e-maily, přidávat štítky, vytvářet úkoly, čekat, větvit.
- **Plánovač sociálních sítí** (Počet kroků: 5, přibližně 4 min) – Plánujte příspěvky pro Instagram, Facebook, LinkedIn a spol. – v měsíčním kalendáři.
- **Video studio** (Počet kroků: 8, přibližně 5 min) – Z dlouhých videí krátká videa s titulky vybraná pomocí AI – zkontrolovat, upravit a naplánovat v Plánovači sociálních sítí.
- **Atribuce a reklama** (Počet kroků: 9, přibližně 6 min) – Odkud přicházejí leady a tržby – UTM, kampaně, funnely – plus cena za lead a ROAS z Meta/Google Ads.
- **Affiliate (partnerský program)** (Počet kroků: 8, přibližně 5 min) – Partneři vás doporučují vlastním odkazem – schvalujte a vyplácejte provize.
- **Workflow: jak najít a nastavit kroky** (Počet kroků: 12, přibližně 6 min) – Více než 130 akcí a více než 140 spouštěčů: výběr s vyhledáváním a nápovědou, formuláře pro každý krok, spouštěče podle tématu a filtry u každého spouštěče.
- **Workflow: testování, verze a výměna** (Počet kroků: 9, přibližně 5 min) – Testujte s ukázkovými daty, čtěte protokol každého kroku, publikujte koncepty, vracejte se k verzím a vyměňujte workflow jako JSON.
- **Lead scoring: MQL a SQL** (Počet kroků: 12, přibližně 7 min) – Body za odpovídající vlastnosti a aktivitu, hranice jako MQL a SQL, pokles v čase – a skóre u kontaktu i v seznamu kontaktů.
- **Plátno: kreslit, plánovat, navrhovat** (Počet kroků: 15, přibližně 8 min) – Nekonečné nástěnky s tvary, šipkami, poznámkami a designy – s živými kartami z CRM, kreslením pomocí AI a spoluprací.
- **Reklamy: Meta a Google** (Počet kroků: 15, přibližně 8 min) – Vytvářejte, kontrolujte a řiďte kampaně na Facebooku, Instagramu a Google přímo v HyperLevel – vše začíná pozastavené a peníze se utrácejí až po vašem potvrzení.
- **Webináře: automatická registrace a prodej** (Počet kroků: 15, přibližně 8 min) – Přehrajte video v daný termín, sbírejte registrace, posílejte připomínky, zobrazte otázky a nabídku – a sledujte, kdo byl přítomen a jak dlouho.
- **Z komentáře do DM na Instagramu a Facebooku** (Počet kroků: 9, přibližně 6 min) – Na klíčové slovo v komentáři veřejně odpovězte, soukromě pošlete odkaz a vytvořte kontakt.
- **„Přijmout webhook“ ve workflow** (Počet kroků: 10, přibližně 6 min) – Přijímejte data z e-shopů, Typeform a spol. přes webhook: tajná URL, testovací data, mapování polí a podpis.

### Weby, kurzy a komunita

- **Tvorba funnelů a webů** (Počet kroků: 13, přibližně 8 min) – Landing page a celé weby z bloků – s živým náhledem, SEO a vlastní doménou.
- **Stavebnice webu: šablony, sekce a design** (Počet kroků: 9, přibližně 9 min) – Začněte z jedné z 23 šablon, přetahujte sekce se sloupci, dolaďte vzhled pro telefon a tablet a barvy i záhlaví nastavte jednou pro celý web.
- **Kolekce, přesměrování, přístupnost a statistiky** (Počet kroků: 9, přibližně 8 min) – Spravujte tým, projekty nebo produkty jako kolekci, přesměrujte staré adresy, zkontrolujte přístupnost stránky a sledujte u každého kroku, kde návštěvníci odcházejí.
- **Psaní blogu** (Počet kroků: 6, přibližně 5 min) – Příspěvky v Markdown s titulním obrázkem – koncept, naplánováno nebo publikováno, s RSS a sitemapou.
- **A/B testy** (Počet kroků: 5, přibližně 5 min) – Otestujte proti sobě dvě verze stránky – s cílem, rozdělením návštěvnosti a vítězem na jedno kliknutí.
- **Formuláře a průzkumy** (Počet kroků: 14, přibližně 8 min) – Sestavte pole, posílejte leady do CRM, spouštějte workflow a vkládejte formuláře – i po jednotlivých otázkách, s body a hotovými šablonami.
- **Kurzy a členská sekce** (Počet kroků: 14, přibližně 9 min) – Online kurzy s vlastním videem, moduly a lekcemi – přístup přes štítek, nákup, workflow nebo ručně; studijní cesty, kohorty, diskuse a vyhodnocení.
- **Komunita** (Počet kroků: 15, přibližně 10 min) – Skupiny s kanály, příspěvky, událostmi, body a žebříčkem – s veřejnou stránkou pro vstup, placenými úrovněmi, statistikami, výzvami, živými hovory a zprávami.
- **Kvízy, úkoly a certifikáty** (Počet kroků: 10, přibližně 8 min) – Ověřujte znalosti, hodnoťte úkoly a vydávejte certifikáty s PDF a ověřovací stránkou.

### Tržby

- **Faktury a nabídky** (Počet kroků: 15, přibližně 7 min) – Vystavte fakturu, uzavřete ji, pošlete jako PDF/XRechnung, evidujte platby, stornujte – v souladu s GoBD, s cenovými nabídkami a předplatnými.
- **Produkty a nákupní odkazy** (Počet kroků: 7, přibližně 5 min) – Vytvořte služby s cenami – a prodávejte je se Stripe přes nákupní stránku /buy/…, včetně order bumpu a upsellu.
- **Připojení Stripe a order bumpy** (Počet kroků: 5, přibližně 5 min) – Online platby kartou, přes SEPA, Apple/Google Pay – klíče, webhook, testovací režim, order bump a upsell.
- **Online podepisování smluv** (Počet kroků: 5, přibližně 4 min) – Šablony se zástupnými symboly, odkaz k podpisu, kontrolní součet a protokol.
- **Jednoduché účetnictví: doklady, účetní zápisy, DATEV** (Počet kroků: 14, přibližně 8 min) – Sbírejte doklady, připravujte účetní zápisy, párujte bankovní pohyby a vše předejte daňovému poradci – bez nahrazování certifikovaného softwaru.
- **Sklad a nákup** (Počet kroků: 11, přibližně 6 min) – Položky, skladové zásoby a umístění, minimální stav s upozorněním, objednávky u dodavatelů, inventura a ocenění skladu.
- **Kalkulačka zisku: co zbude?** (Počet kroků: 15, přibližně 8 min) – Zadejte ceny, počet zákazníků, náklady a daně a hned uvidíte, co po všem zbude – s tabulkou, bodem zvratu, prognózou a scénáři.
- **Splátky: zákazníci platí po částech** (Počet kroků: 8, přibližně 5 min) – Připojte k produktu splátkový plán, nabídněte ho na nákupní stránce a sledujte, kdo kolik už zaplatil.
- **Správa upomínek: neúspěšné platby a faktury po termínu** (Počet kroků: 14, přibližně 8 min) – Zachyťte neúspěšné platby předplatného, připomínejte faktury po termínu a nechte zákazníky spravovat vlastní předplatné.
- **SEPA: inkaso bez platebního poskytovatele** (Počet kroků: 12, přibližně 7 min) – Získávejte mandáty, inkasujte nezaplacené faktury, evidujte vrácená inkasa a vytvářejte soubory s příkazy k úhradě pro dodavatele.
- **Cenové nabídky: od obchodního případu k podpisu** (Počet kroků: 11, přibližně 8 min) – Položky u obchodního případu, cenová nabídka s volitelnými možnostmi a zálohou, online podpis a faktura.
- **Účetnictví: Lexware Office a sevDesk** (Počet kroků: 6, přibližně 4 min) – Uzavřené faktury odcházejí samy do Lexware Office nebo sevDesk, přijaté platby se vracejí zpět – a vyhrané obchodní případy na přání do Google Ads.

### Reputace

- **Sbírání recenzí** (Počet kroků: 7, přibližně 4 min) – Posílejte žádosti o recenzi: 4–5★ jdou na Google, kritika zůstává interní – plus widget pro web.
- **Firemní profil na Googlu** (Počet kroků: 5, přibližně 4 min) – Připojte profil: všechny recenze, přímé odpovědi, publikování příspěvků na Google.

### Servis a podpora

- **Tikety: vyřizování požadavků zákazníků** (Počet kroků: 14, přibližně 8 min) – Filtrování, zobrazení, vytvoření tiketu, odpověď nebo poznámka, hlídání SLA – a přehled i vytížení týmu.
- **Znalostní báze a centrum nápovědy** (Počet kroků: 11, přibližně 6 min) – Pište články nápovědy v kategoriích, publikujte je a zobrazujte ve veřejném centru nápovědy – i jako návrh při odpovídání.
- **Průzkumy (CSAT a NPS) a health score** (Počet kroků: 9, přibližně 6 min) – Spokojenost po vyřešených tiketech, doporučení přes průzkum NPS a zákaznický semafor ze všech signálů.
- **Nastavení servisu: SLA, týmy a přiřazování** (Počet kroků: 12, přibližně 10 min) – Cíle SLA a pracovní doba, pipeline tiketů, týmy a pravidla přiřazování, E-mail → tiket, odpovědi, CSAT, portál a health score.

### AI

- **Vyhodnocování rozhovorů: shrnutí, úkoly, scorecardy** (Počet kroků: 9, přibližně 6 min) – Přepisujte a vyhodnocujte nahrané hovory a záznamy schůzek: shrnutí, úkoly, nálada, podíl mluvení, vycpávková slova – a hodnocení pomocí scorecard.
- **Nastavení AI asistenta** (Počet kroků: 10, přibližně 6 min) – Claude navrhuje odpovědi, shrnuje a stará se o chat na webu – s vlastním klíčem a měsíčním limitem.
- **AI telefonní agent** (Počet kroků: 6, přibližně 5 min) – Claude přijímá hovory, rezervuje schůzky, zaznamenává vzkazy a přepojuje.
- **Připojení AI nástrojů (Codex, ChatGPT, Claude)** (Počet kroků: 10, přibližně 5 min) – Codex, Claude Code, Cursor, ChatGPT a Claude.ai pracují přímo s HyperLevel – s vlastním klíčem nebo přes přihlášení (OAuth).
- **Nástroje Claude (MCP)** (Počet kroků: 5, přibližně 4 min, agentura) – Claude a spol. pracují přímo s HyperLevel: kontakty, obchodní případy, schránka, koncepty blogu, reporty.
- **AI agent** (Počet kroků: 10, přibližně 5 min) – AI zaměstnanec na každé stránce: hledá, shrnuje, vytváří záznamy a plní úkoly – před každou změnou si vyžádá potvrzení.
- **Poskytovatelé AI (BYOK)** (Počet kroků: 8, přibližně 4 min) – Libovolný model s vaším vlastním klíčem: OpenAI, Anthropic, Gemini, OpenRouter, Groq, lokální modely, fal.ai, kie.ai a další.
- **AI Studio: tvorba aplikací v chatu (beta)** (Počet kroků: 5, přibližně 3 min) – S vlastním klíčem Claude, OpenAI nebo OpenRouter vytvářejte v chatu malé aplikace a weby, zkontrolujte je v náhledu a publikujte na vlastní adrese.
- **AI studio: obrázky, videa a hlas** (Počet kroků: 12, přibližně 5 min) – S vlastním poskytovatelem AI (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) vytvářejte obrázky, videa, hudbu a řeč – s libovolným modelem.
- **Dílna: nechte si splnit přání** (Počet kroků: 15, přibližně 6 min) – Z přání vznikne plán a po vašem potvrzení nastavení nebo vlastní plugin – nejdřív jen pro vás.
- **Marketplace: objevování a instalace pluginů** (Počet kroků: 8, přibližně 4 min) – Pluginy s kategoriemi, vyhledáváním, živým náhledem a hodnocením – instalace s přehledným seznamem oprávnění.
- **Hlas a rozpoznávání řeči** (Počet kroků: 10, přibližně 6 min) – Vlastní hlas pro telefonního agenta a AI agenta, tlačítko mikrofonu, hlasová zpráva jako text – s vaším poskytovatelem (ElevenLabs, OpenAI, Deepgram, lokálně …).
- **Tvorba workflow pomocí AI** (Počet kroků: 8, přibližně 5 min) – Popište postup běžnou řečí, zkontrolujte návrh a uložte ho jako koncept.

### Nastavení a kanály

- **Telefonní menu, rozvrhy a fronty** (Počet kroků: 9, přibližně 7 min) – Přivítejte volající hláškou, rozdělujte je podle volby tlačítkem, respektujte otevírací dobu a svátky, nechte zvonit ve skupinách a frontách – a průběh předem otestujte.
- **Nákup a přiřazení čísel, hovory podle zdroje** (Počet kroků: 5, přibližně 6 min) – Kupujte a uvolňujte telefonní čísla u Twilio, každému číslu dejte cíl, používejte sledovací čísla pro kampaně a sdílená čísla pro web – s vyhodnocením hovorů podle zdroje.
- **Připojení schránky: Gmail a Outlook** (Počet kroků: 12, přibližně 5 min) – Připojte Gmail nebo Outlook přímo: e-maily ve schránce, odpovědi z HyperLevel ve stejném vlákně, archivace, štítky, koncepty a naplánované odeslání.
- **Prostorový režim a XR: práce pohledem, gestem a s headsetem** (Počet kroků: 9, přibližně 5 min) – Velké cíle pro Vision Pro, Quest a Android XR, čtyři stránky vedle sebe na obří obrazovce headsetu – a nástěnky jako vznášející se panely v prostoru.
- **Zabezpečení vašeho účtu** (Počet kroků: 6, přibližně 4 min) – Heslo, dvoufaktorové přihlášení, přihlášená zařízení a světlý/tmavý režim.
- **Přizpůsobení vzhledu** (Počet kroků: 11, přibližně 5 min) – Motiv, barva zvýraznění, barvy oblastí, úzký postranní panel, sada ikon a které oblasti jsou v menu.
- **Aplikace a push oznámení** (Počet kroků: 5, přibližně 3 min) – Nainstalujte HyperLevel jako aplikaci a zapněte push oznámení na zprávy, výpadky webů, úkoly a platby.
- **Nastavení: základy** (Počet kroků: 11, přibližně 7 min) – Firemní údaje, odesílání e-mailů a SMS, fakturační údaje, vlastní pole a štítky, API.
- **Souhlas a právo** (Počet kroků: 11, přibližně 8 min) – Prokazatelně získávejte souhlasy, cookie lišta, právní texty a objednávková stránka podle německého práva – jako koncept, nikoli právní poradenství.
- **Kanály: WhatsApp, Messenger, Instagram** (Počet kroků: 5, přibližně 5 min) – Připojte aplikaci Meta, aby zprávy z WhatsApp, Messenger a Instagram chodily do schránky.
- **Další kanály: Telegram, Discord, Slack, push** (Počet kroků: 7, přibližně 6 min) – Připojte bota na Telegramu, komunitu na Discordu, Slack pro tým a push oznámení v prohlížeči pro kontakty.
- **Telefonie a telefon v prohlížeči** (Počet kroků: 5, přibližně 6 min) – Připojení Twilio, přesměrování, pracovní doba, hlasová schránka – a telefonování v prohlížeči.
- **Chat na webu** (Počet kroků: 5, přibližně 3 min) – Chatovací bublina pro jakýkoli web – zprávy chodí do schránky, volitelně odpovídá AI asistent.
- **Tým a přístupy** (Počet kroků: 6, přibližně 4 min, agentura) – Vytvářejte přihlášení pro zaměstnance a zákazníky, přidělujte oprávnění pro jednotlivé oblasti, resetujte 2FA.
- **Váš cloudový účet** (Počet kroků: 11, přibližně 5 min) – Jen pro hostované účty: tarif a faktury, tým, spotřeba, export dat a smazání účtu.
- **Přechod: z dosavadního nástroje sem** (Počet kroků: 14, přibližně 7 min) – Přeneste kontakty, obchodní případy, tikety, projekty, stránky wiki, tabulky, formuláře, schůzky a další z 24 nástrojů – od Mailchimp po sevDesk – s náhledem, zkušebním během a možností vrácení.
- **Kontrola doručování e-mailů** (Počet kroků: 9, přibližně 5 min) – Zkontrolujte SPF, DKIM, DMARC a MX své odesílací domény a zkopírujte chybějící DNS záznamy s návodem v němčině – aby kampaně nekončily ve spamu.
- **Znalostní paměť (Cognee)** (Počet kroků: 9, přibližně 5 min) – Dotazujte se znalostního grafu z wiki, poznámek, tiketů a spol. – pouze nad tím, co váš podúčet výslovně zpřístupní, se začerňováním a mazáním.
- **Katalog integrací a aplikace** (Počet kroků: 7, přibližně 4 min) – Co je připojeno a co ještě jde: všechny integrace se stavem, návodem a přímou cestou k nastavení.
- **Composio: připojení 250+ aplikací** (Počet kroků: 9, přibližně 6 min) – Připojte přes Composio Slack, HubSpot, Shopify, Google Sheets a spol., využívejte je ve workflow, přijímejte události z aplikací a zpřístupněte je AI a MCP.
- **Nango: aplikace s vlastními OAuth aplikacemi** (Počet kroků: 7, přibližně 5 min) – Připojte stovky API přes Nango – agentura jednou pro každého poskytovatele nastaví OAuth aplikaci a podúčty už jen kliknou na „Připojit“.
- **Externí MCP servery jako nástroje** (Počet kroků: 8, přibližně 6 min) – Napojte GitHub, Notion, Linear, Zapier a spol. přes MCP: povolte nástroje, využívejte je ve workflow a v AI agentovi a předávejte je Claude a Codex.
- **Zapier, Make a n8n (REST hooky)** (Počet kroků: 7, přibližně 5 min) – API klíč pro každý nástroj, okamžité spouštěče přes REST hook, protokol doručení a dokumentace API.
- **Přechod z HubSpot** (Počet kroků: 8, přibližně 5 min) – Přeneste z HubSpot kontakty, firmy, obchodní případy, poznámky, úkoly, aktivity a tikety – se zkušebním během a ukazatelem průběhu.
- **Aplikace do telefonu a widgety** (Počet kroků: 7, přibližně 4 min) – Instalace a spárování aplikace pro Android, správa spárovaných zařízení, widgety a oznámení.
- **iPhone a iPad: HyperLevel jako aplikace** (Počet kroků: 9, přibližně 4 min) – Přidání na plochu, zapnutí oznámení a čísla na ikoně, zobrazení pro iPad a klávesové zkratky.

### Agentura a provoz

- **Personalistika: dovolené, absence, zaměstnanci** (Počet kroků: 13, přibližně 7 min) – Žádosti o dovolenou a jejich schvalování, týmový kalendář, údaje zaměstnanců s chráněnými mzdovými poli a kontrolní seznamy pro nástup a odchod.
- **Přehled agentury** (Počet kroků: 7, přibližně 5 min, agentura) – Všechny projekty s ukazateli a stavem webů, kontakty, obchodní případy, úkoly a dokumenty napříč projekty.
- **Zákazníci a snapshoty** (Počet kroků: 5, přibližně 4 min, agentura) – Noví zákazníci během několika sekund: podúčet ze startovacího balíčku, přihlášení pro zákazníka, vlastní branding.
- **Režim SaaS** (Počet kroků: 5, přibližně 5 min, agentura) – Prodávejte podúčty jako předplatné: tarify, registrační stránka, limity, platby přes Stripe agentury.
- **Cloudový provoz** (Počet kroků: 12, přibližně 7 min, agentura) – Provoz hostované verze: ukazatele, zákazníci, ceny, fair use, neúspěšné platby, Stripe a právní texty.
- **White-label a domény** (Počet kroků: 7, přibližně 5 min, agentura) – Vlastní název, logo, barva a doména aplikace – a domény pro weby zákazníků.
- **Přihlášení: SSO, passkeys a pravidla** (Počet kroků: 7, přibližně 6 min, agentura) – Jak se přihlašuje tým a zákazníci: Google, Microsoft, GitHub, Apple, vlastní poskytovatel SSO, passkeys, odkaz e-mailem – s pravidly pro nové účty a 2FA.
- **Integrace: OAuth, e-mailové schránky, Postiz** (Počet kroků: 5, přibližně 5 min, agentura) – Aplikace Google/Microsoft pro kalendáře a profil Google, synchronizace schránek přes IMAP a Plánovač sociálních sítí.
- **Synchronizace s Todoist** (Počet kroků: 5, přibližně 3 min, agentura) – Synchronizujte úkoly všech projektů s vaším Todoist oběma směry.
- **Zrcadlo v Supabase** (Počet kroků: 5, přibližně 3 min, agentura) – Projekty, kontakty, obchodní případy, úkoly, faktury a dokumenty průběžně do vaší Supabase.
- **Provoz: zálohy, protokol, poruchy** (Počet kroků: 6, přibližně 6 min, agentura) – Stahujte zálohy, čtěte protokol, kontrolujte prostředky serveru – a vězte, co dělat, když web nefunguje.
- **Partnerské odkazy** (Počet kroků: 5, přibližně 2 min, agentura) – Odkazy „Vytvořit účet“ u poskytovatelů: nahraďte partnerské odkazy, vypněte je jednotlivě nebo úplně a sledujte kliknutí.
