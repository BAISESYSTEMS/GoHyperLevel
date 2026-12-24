[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · **Polski** · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Podręcznik: Przejęcie firmy z HyperLevel

Ten podręcznik to drukowana wersja pełnego przewodnika **„Przejęcie firmy”** z **Akademii** (pozycja menu *Akademia* w HyperLevel). W rozdziałach (liczba: 14) prowadzi następczynię lub następcę przez wszystko, czego potrzeba do prowadzenia firmy – od bezpiecznego dostępu, przez codzienną rutynę, po utrzymanie serwera. Całość zajmuje ok. 5 godz.; każdy rozdział można przejść osobno i dokończyć później.

> Najlepiej przechodzić rozdziały bezpośrednio w aplikacji: przewodnik zaznacza tam każde pole i każdy przycisk, objaśnia je i czeka, aż je wypróbujesz. Do ćwiczeń Akademia może utworzyć **firmę ćwiczebną** z wymyślonymi klientami – nie da się tam niczego zepsuć i nic nie jest wysyłane.

**Spis treści**

1. [Dostęp i bezpieczeństwo](#rozdział-1-dostęp-i-bezpieczeństwo) – Hasło, logowanie dwuskładnikowe, urządzenia, kto ma dostęp – i gdzie są dane dostępowe (nigdy jawnym tekstem).
2. [Przegląd agencji](#rozdział-2-przegląd-agencji) – Projekty i klienci, przełącznik projektów, Ctrl+K oraz sesje Claude każdego projektu.
3. [Codzienna rutyna](#rozdział-3-codzienna-rutyna) – 15-minutowy obchód każdego ranka: skrzynka odbiorcza (w tym WhatsApp i połączenia), zadania, spotkania, proces sprzedaży, zgłoszenia – i Twój własny pulpit.
4. [Klienci i projekty](#rozdział-4-klienci-i-projekty) – Profile kontaktów i firm, własne obiekty i właściwości, profil projektu, monitoring stron, dokumenty i artefakty Claude.
5. [Marketing](#rozdział-5-marketing) – Kampanie z kreatorem e-maili, Planer social media, przepływy pracy, atrybucja, program partnerski, reklamy, scoring leadów i raporty marketingowe.
6. [Strony i lejki](#rozdział-6-strony-i-lejki) – Kreator stron, blog, testy A/B, formularze, rezerwacje w kalendarzu i własne domeny.
7. [Kursy i społeczność](#rozdział-7-kursy-i-społeczność) – Kursy online, strefa członkowska i grupy społeczności – dostęp, moderacja, członkowie.
8. [Przychód](#rozdział-8-przychód) – Faktury i oferty, Stripe, produkty i linki zakupu, księgowość z Norman, umowy.
9. [Reputacja](#rozdział-9-reputacja) – Zbieranie opinii, łączenie profilu Google, odpowiadanie na recenzje.
10. [Obsługa i wsparcie](#rozdział-10-obsługa-i-wsparcie) – Zgłoszenia i SLA, przydzielanie, skrzynka wsparcia, baza wiedzy, zadowolenie (CSAT/NPS) i zagrożeni klienci w Health Score.
11. [AI](#rozdział-11-ai) – Asystent AI w skrzynce odbiorczej i czacie, telefoniczny agent AI i narzędzia Claude (MCP).
12. [Ustawienia i integracje](#rozdział-12-ustawienia-i-integracje) – Kanały, telefonia, Stripe, katalog integracji, Zapier/Make/n8n, import z HubSpot, OAuth, Todoist, Supabase, aplikacja na Androida, SaaS, White label, domeny, Snapshoty.
13. [Eksploatacja](#rozdział-13-eksploatacja) – Kopie zapasowe, protokół, cotygodniowa kontrola zasobów serwera i co robić, gdy strona nie działa.
14. [Końcowa lista kontrolna](#rozdział-14-końcowa-lista-kontrolna) – Odhacz wszystko: dostępy, wysyłkę, płatności, kopie zapasowe, strony, automatyzacje – i firma jest przejęta.

---

## Rozdział 1: Dostęp i bezpieczeństwo

Hasło, logowanie dwuskładnikowe, urządzenia, kto ma dostęp – i gdzie są dane dostępowe (nigdy jawnym tekstem). *(ok. 20 min)*

1. **Witaj w przejęciu firmy** – Ten przewodnik w 14 rozdziałach przeprowadzi Cię przez wszystko, czego potrzeba, aby prowadzić firmę z HyperLevel. Każdy rozdział trwa 10–35 minut. Możesz w każdej chwili przerwać przyciskiem ✕ – w Akademii wrócisz dokładnie w to miejsce.
2. **Podstawowa zasada dotycząca danych dostępowych** – Hasła, klucze API i tokeny trzymaj w **menedżerze haseł** (np. 1Password lub Bitwarden) – nigdy w notatkach, e-mailach, czatach ani w profilu projektu. HyperLevel nigdy więcej nie pokazuje zapisanych sekretów, tylko „zapisane”.
3. **Twoje hasło** *(Ustawienia → Moje konto)* – Hasło pochodzi od kogoś innego? Zmień je teraz – długie, unikalne, z menedżera haseł.
4. **Włącz logowanie dwuskładnikowe** – Z 2FA skradzione hasło już nie wystarczy. Przy logowaniu HyperLevel prosi dodatkowo o 6-cyfrowy kod z aplikacji uwierzytelniającej. – *Jak to zrobić:* Kliknij **Skonfiguruj 2FA**, zeskanuj kod QR aplikacją i wpisz kod.
5. **Zabezpiecz kody zapasowe** – Po włączeniu pojawią się kody zapasowe. Zapisz je w menedżerze haseł lub wydrukuj – przydadzą się w razie utraty telefonu.
6. **Zalogowane urządzenia** – Przy przekazaniu firmy: wyloguj wszystkie inne urządzenia. Potem zalogowane będzie tylko Twoje.
7. **Kto ma dostęp?** *(Ustawienia → Zespół)* – Usuń konta byłych pracowników i sprawdź, kto ma rolę **admina**. Każdy admin powinien mieć zielony znak 2FA – w przeciwnym razie użyj „Zresetuj 2FA” i poproś o ponowną konfigurację.
8. **Status przekazania** *(Akademia)* – Tutaj od razu widać, kto nie ma jeszcze 2FA, co jest skonfigurowane i czego brakuje. Wrócimy do tego na końcu.
9. **Klucze dla Claude i innych** *(Agencja → API i MCP)* – Klucze agencji dają dostęp Claude (MCP) i innym programom. Usuń nieznane i stare klucze; nowe są pokazywane tylko raz – od razu zapisz je w menedżerze haseł.
10. **Klucze API subkonta** *(Ustawienia → API i webhooki)* – To samo dla każdego subkonta: usuń to, czego nie znasz. „Ostatnio użyty” pokazuje, co jest jeszcze potrzebne.
11. **Konta poza HyperLevel** – Spisz wszystkie konta należące do firmy: dostawca domen, serwer (np. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, skrzynka e-mail. Dla każdego: dane dostępowe w menedżerze haseł, włączone 2FA, aktualny e-mail do rozliczeń i kontaktu.

**Teraz już umiesz:**

- Gdzie trzymać dane dostępowe: w menedżerze haseł, nigdy w notatkach ani e-mailach
- Zabezpieczenie własnego konta 2FA i kodami zapasowymi
- Wylogowanie obcych urządzeń
- Sprawdzenie kont, adminów i kluczy

Więcej na ten temat: [Funkcje: bezpieczeństwo](../README.md#features)

---

## Rozdział 2: Przegląd agencji

Projekty i klienci, przełącznik projektów, Ctrl+K oraz sesje Claude każdego projektu. *(ok. 15 min)*

1. **Wszystkie projekty** *(Agencja → Projekty)* – Każda karta to projekt lub klient (subkonto) – ze statusem, dostępnością strony, otwartymi szansami sprzedaży, zadaniami i wiadomościami. Jedno kliknięcie przenosi do środka.
2. **Twój projekt** *(Projekt)* – Każdy projekt ma profil: co to jest, jak idzie, gdzie co się znajduje.
3. **Przełącznik projektów** – W lewym górnym rogu przełączasz się między projektami – z wyszukiwarką. Ostatnio używane są na górze.
4. **Ctrl+K** – Pasek poleceń znajduje projekty, strony, dokumenty i sesje Claude. – *Jak to zrobić:* Kliknij **Przejdź** lub naciśnij Ctrl+K.
5. **Wypróbuj** – Wpisz nazwę projektu i naciśnij Enter. Esc zamyka pasek.
6. **Sesje Claude** – Wiele projektów ma sesję Claude (claude.ai/code), w której toczą się prace nad projektem. Link jest tutaj i w przycisku Claude – w ten sposób przejmiesz też bieżący rozwój.
7. **Dokumenty i artefakty** – Raporty, koncepcje i artefakty Claude do projektu. Przy przejęciu przeczytaj je raz w całości.
8. **Klienci** *(Agencja → Klienci)* – Wszyscy klienci z kontaktami, stronami i loginami. Tutaj dodasz też nowych klientów.
9. **Wszystkie projekty** *(Agencja → Projekty)* – Kontakty, szanse sprzedaży, zadania i dokumenty są dostępne także dla wszystkich projektów naraz – wygodne do porannego przeglądu.
10. **Pomoc jest zawsze pod ręką** – Nie wiesz, co dalej na stronie? Kliknij **?** w prawym górnym rogu – tam uruchomi się odpowiedni przewodnik.

**Teraz już umiesz:**

- Znajdowanie wszystkich projektów i klientów
- Szybkie przechodzenie przełącznikiem projektów i Ctrl+K
- Gdzie znaleźć sesje Claude i dokumenty projektu
- Korzystanie z list obejmujących wszystkie projekty

Więcej na ten temat: [Jako agencja](../README.md#features)

---

## Rozdział 3: Codzienna rutyna

15-minutowy obchód każdego ranka: skrzynka odbiorcza (w tym WhatsApp i połączenia), zadania, spotkania, proces sprzedaży, zgłoszenia – i Twój własny pulpit. *(ok. 20 min)*

1. **Poranny obchód** – Każdego ranka ten sam obchód, ok. 15 minut: 1. pulpit, 2. skrzynka odbiorcza, 3. nieodebrane połączenia, 4. zadania, 5. spotkania, 6. proces sprzedaży – a jeśli prowadzisz obsługę klienta: 7. zgłoszenia. Przy kilku projektach: najpierw przegląd agencji.
2. **1. Pulpit** *(Pulpit)* – Wystarczy jedno spojrzenie: nowe kontakty, wiadomości, spotkania, przychód. Nietypowe liczby? Sprawdź.
3. **2. Skrzynka odbiorcza: tylko nowe** *(Konwersacje)* – E-mail, SMS, WhatsApp, Messenger, Instagram, czat i połączenia trafiają tutaj. – *Jak to zrobić:* Kliknij **Nowe**.
4. **Załatw po kolei** – Od góry do dołu: otwórz, odpowiedz lub zapisz jako zadanie. W „Wersjach roboczych” czekają na Twoją akceptację odpowiedzi Asystenta AI i zaimportowane szkice e-maili.
5. **Odpowiadanie** – W historii na dole wybierz kanał i pisz. W WhatsApp obowiązuje okno 24 godzin – potem tylko z szablonem.
6. **3. Nieodebrane połączenia** *(Połączenia)* – Kto dzwonił i nikogo nie zastał – z pocztą głosową do odsłuchania. – *Jak to zrobić:* Kliknij **Nieodebrane**.
7. **Oddzwanianie** – „Oddzwoń” dzwoni najpierw do Ciebie (telefon lub przeglądarka), a potem łączy.
8. **4. Zadania** *(Zadania)* – Co przypada na dziś, co jest zaległe (czerwone)? Odhacz ukończone, nowe dodaj z datą.
9. **5. Spotkania** *(Kalendarz)* – Nadchodzące spotkania. Po spotkaniu ustaw status (obecność / nieobecność) – liczy się to na pulpicie i może uruchamiać przepływy pracy.
10. **6. Proces sprzedaży** *(Szanse sprzedaży)* – Przesuwaj szanse sprzedaży dalej, aktualizuj wartości, oznaczaj wygrane i przegrane. Zadbany proces sprzedaży to Twoja prognoza przychodu.
11. **7. Zgłoszenia** *(Zgłoszenia)* – Jeśli prowadzisz wsparcie: posortuj „Najpierw SLA” i filtruj po „Nieprzypisane” – zagrożone idą na pierwszy ogień. Więcej w rozdziale „Obsługa i wsparcie”.
12. **Twój poranny pulpit** *(Raporty)* – W sekcji **Raporty** jednym kliknięciem utworzysz pulpit z szablonu (np. „Sprzedaż” lub „Aktywność”) – a opcja „E-mailem” wyśle Ci go każdego ranka.
13. **Wszystkie projekty naraz** *(Agencja → Zadania)* – Przy kilku projektach: Agencja → Zadania pokazuje wszystkie niewykonane zadania ze wszystkich projektów, zaległe na początku.
14. **Wskazówka: powiadomienia push na telefon** *(Ustawienia → Moje konto)* – Włącz powiadomienia push, a nie będzie trzeba ciągle sprawdzać: nowe wiadomości, terminy zadań, płatności.

**Teraz już umiesz:**

- Stała kolejność porannego obchodu
- Załatwianie nieprzeczytanych wiadomości i nieodebranych połączeń
- Pilnowanie zadań i spotkań
- Dbanie o proces sprzedaży
- Korzystanie z własnego pulpitu w Raportach

Więcej na ten temat: [Przegląd funkcji](../README.md#features)

---

## Rozdział 4: Klienci i projekty

Profile kontaktów i firm, własne obiekty i właściwości, profil projektu, monitoring stron, dokumenty i artefakty Claude. *(ok. 25 min)*

1. **Znajdowanie klienta** *(Kontakty)* – Imię i nazwisko, e-mail, telefon lub firma – wyszukiwarka znajdzie wszystko. – *Jak to zrobić:* Wyszukaj klienta, np. „Anna”.
2. **Otwórz** – Kliknięcie wiersza otwiera profil kontaktu ze wszystkimi danymi i historią. – *Jak to zrobić:* Kliknij kontakt.
3. **Profil** – Wszystkie dane, pola niestandardowe, tagi, „Nie przeszkadzać” i akcje: zadzwoń, poproś o opinię, wystaw fakturę.
4. **Historia** – Wszystko, co wydarzyło się z klientem: wiadomości, spotkania, formularze, zakupy, notatki, zadania. U ważnych klientów przeczytaj raz całość.
5. **Tagi** – Tagi sterują newsletterami, przepływami pracy i dostępem do kursów. Zmieniaj je świadomie – usunięcie tagu może np. odebrać dostęp do kursu.
6. **Firmy** *(Firmy)* – Kontakty należą do firm – automatycznie przez pole „Firma” lub domenę e-mail. Strona firmy pokazuje wszystkie jej kontakty, szanse sprzedaży, zgłoszenia i zadania.
7. **Zduplikowane firmy** – Po przejęciu firmy często występują podwójnie („Muster GmbH” i „Muster”). Wyszukaj po nazwie i połącz je na stronie firmy przyciskiem „Scal”.
8. **Własne obiekty** *(Obiekty)* – Czy są własne obiekty, np. projekty, umowy lub pojazdy? Znajdziesz je tutaj i na pasku bocznym – z rekordami i powiązaniami z kontaktami i firmami.
9. **Profil projektu** *(Projekt)* – Czym jest projekt, jakie ma cele, linki i serwery? Dbaj o aktualność profilu – to pamięć firmy.
10. **Monitoring stron** – Zielony = strona odpowiada. Sprawdzana jest co 10 minut; przy awarii przychodzi powiadomienie.
11. **Wpisz stronę** – Bez adresu monitoring też jest wyłączony.
12. **Dokumenty i artefakty** – Koncepcje, raporty i artefakty Claude. Claude zapisuje raporty bezpośrednio tutaj przez narzędzia MCP.
13. **Wszystkie dokumenty** *(Agencja → Dokumenty)* – Wszystkie dokumenty ze wszystkich projektów w jednym miejscu – znajdziesz je też przez Ctrl+K.
14. **Właściwości** *(Właściwości)* – Brakuje jakiejś informacji (np. „Koniec umowy”)? We Właściwościach utworzysz pola niestandardowe dla kontaktów, firm, szans sprzedaży i własnych obiektów – w grupach i z tekstem pomocy.

**Teraz już umiesz:**

- Znajdowanie klienta i przegląd wszystkich informacji o nim
- Rozsądne korzystanie z tagów i notatek
- Firmy, własne obiekty i właściwości
- Aktualizowanie profilu projektu
- Monitoring stron, dokumenty i artefakty Claude

Więcej na ten temat: [Funkcje: kontakty i projekty](../README.md#features)

---

## Rozdział 5: Marketing

Kampanie z kreatorem e-maili, Planer social media, przepływy pracy, atrybucja, program partnerski, reklamy, scoring leadów i raporty marketingowe. *(ok. 30 min)*

1. **Co teraz działa?** – Przy przejęciu najpierw sprawdź, co dzieje się automatycznie: aktywne przepływy pracy, zaplanowane kampanie i posty. Najpierw zrozum, potem zmieniaj.
2. **Kampanie** *(Kampanie)* – Newslettery e-mailem lub SMS. Zaplanowane kampanie wychodzą same – sprawdź, czy są jeszcze aktualne.
3. **Szablony i kreator** – Z szablonów korzystają skrzynka odbiorcza i każdy przepływ pracy. Projektuje się je w kreatorze e-maili (osobny przewodnik).
4. **Automatyzacje** *(Automatyzacje)* – Przepływy pracy działają w tle – np. e-maile powitalne, przypomnienia, „Nieodebrane połączenie → SMS”. Status „aktywne” oznacza: naprawdę działa.
5. **Sprawdź listę** – Otwórz raz każdy aktywny przepływ pracy: wyzwalacz, kroki, historię. To, czego nikt już nie potrzebuje, wstrzymaj zamiast usuwać.
6. **Planer social media** *(Planer social media)* – Zaplanowane posty na Instagram, Facebook, LinkedIn i inne w kalendarzu miesięcznym.
7. **Skąd przychodzą klienci?** *(Atrybucja → Raport)* – Atrybucja pokazuje leady, szanse sprzedaży i przychód według źródła, kampanii lub lejka – całkowicie bez zewnętrznego śledzenia.
8. **Reklama** – Po połączeniu reklam Meta lub Google: koszt leada i przychód z każdego euro wydanego na reklamy, dla każdej kampanii. Widać, która reklama się opłaca.
9. **Afilianci** *(Afilianci)* – Partnerzy, którzy Cię polecają, dostają prowizję. Raz w miesiącu: zatwierdź i wypłać prowizje.
10. **Scoring leadów** *(Scoring leadów)* – Punkty za pasujące właściwości i aktywność pokazują, kto jest gotów do zakupu. Od progu takiego jak MQL lub SQL przepływ pracy może powiadomić sprzedaż – sprawdź, czy reguły i progi są nadal właściwe.
11. **Pulpit marketingowy** *(Raporty → Szablony)* – Szablon „Marketing” pokazuje nowe leady, lead → szansa sprzedaży, leady według źródła i wyniki kampanii – jednym kliknięciem jako własny pulpit.
12. **Wejdź głębiej** – Każdy obszar ma przewodnik modułowy z ćwiczeniami: Kampanie, Kreator e-maili, Przepływy pracy, „Odbierz webhook”, Planer social media, Atrybucja, Program partnerski, Scoring leadów i Raporty.

**Teraz już umiesz:**

- Jakie kampanie i przepływy pracy teraz działają
- Gdzie projektuje się newslettery i szablony
- Planowanie postów w social media
- Skąd przychodzą klienci i ile kosztuje reklama
- Które leady są gotowe do zakupu (scoring leadów)

Więcej na ten temat: [Atrybucja, program partnerski i reklamy](growth.md)

---

## Rozdział 6: Strony i lejki

Kreator stron, blog, testy A/B, formularze, rezerwacje w kalendarzu i własne domeny. *(ok. 30 min)*

1. **Wszystkie strony** *(Lejki i strony WWW)* – Lejki (sekwencje, np. zapis → podziękowanie) i całe strony WWW. Każda karta pokazuje odsłony i domenę.
2. **Lista** – Otwórz raz każdą stronę WWW i kliknij „Live ↗”: czy wszystko wygląda dobrze, czy dane wydawcy i polityka prywatności są poprawne?
3. **Edytowanie** – Strony składają się z bloków (hero, tekst, obraz, formularz, kalendarz, FAQ, cennik …) z podglądem na żywo. Przewodnik „Lejki i strony WWW” pokazuje to krok po kroku.
4. **Blog** – Każda strona WWW ma blog (zakładka „Blog” w edytorze). Wpisy można planować; Claude może pisać wersje robocze.
5. **Testy A/B** – Na każdej stronie możesz przetestować dwie wersje przeciwko sobie (zakładka „Test A/B”) i jednym kliknięciem opublikować zwycięzcę.
6. **Formularze** *(Formularze i ankiety)* – Formularze i ankiety tworzą kontakty i uruchamiają przepływy pracy. W „Zgłoszeniach z formularzy” widać wszystko, co wpłynęło.
7. **Lista formularzy** – Zwracaj uwagę na przesłane formularze: jeśli nic już nie wpływa, któryś mógł się zepsuć lub zniknąć ze strony.
8. **Rezerwacja online** *(Kalendarz)* – Kalendarze mają publiczną stronę rezerwacji. – *Jak to zrobić:* Kliknij **Kalendarz**.
9. **Link do rezerwacji** – Ten link znajdziesz na stronach WWW, w e-mailach i u telefonicznego agenta AI. Nie zmieniaj go pochopnie.
10. **Domeny** *(Agencja → Domeny)* – Własne domeny: rekord A u dostawcy domen wskazujący na serwer, HTTPS włącza się sam. Ważne: przedłużaj domeny na czas!

**Teraz już umiesz:**

- Jakie strony WWW i lejki istnieją i jak je edytować
- Gdzie znaleźć blog i testy A/B
- Formularze i strony rezerwacji
- Jak działają domeny

Więcej na ten temat: [Blog i kursy](courses.md)

---

## Rozdział 7: Kursy i społeczność

Kursy online, strefa członkowska i grupy społeczności – dostęp, moderacja, członkowie. *(ok. 15 min)*

1. **Kursy** *(Kursy)* – Kursy z modułami i lekcjami. Członkowie uczą się w strefie członkowskiej bez hasła – dostają e-mailem link do logowania.
2. **Lista kursów** – Status, lekcje, uczestnicy. Otwórz kurs, aby zobaczyć treść, uczestników i dostęp.
3. **Strefa członkowska** – Adres i wygląd strefy członkowskiej. Bez działającej wysyłki e-maili linki do logowania nie dochodzą!
4. **Jak uzyskuje się dostęp** – Przez tag (np. kauf:kurs), przy zakupie produktu, przepływem pracy lub ręcznie. Po usunięciu tagu dostęp znika.
5. **Społeczność** *(Społeczność)* – Grupy z kanałami, wpisami, spotkaniami i rankingiem w strefie członkowskiej.
6. **Moderacja** – Regularnie sprawdzaj naruszenia: ukrywaj lub usuwaj wpisy albo blokuj członków. Wpisy jako zespół dodajesz w grupie.

**Teraz już umiesz:**

- Jak zbudowane są kursy i jak członkowie dostają dostęp
- Strefa członkowska (logowanie linkiem e-mail)
- Grupy społeczności i moderacja

Więcej na ten temat: [Społeczność](community.md)

---

## Rozdział 8: Przychód

Faktury i oferty, Stripe, produkty i linki zakupu, księgowość z Norman, umowy. *(ok. 30 min)*

1. **Faktury** *(Faktury i oferty)* – Na górze: ile jest do zapłaty, a ile opłacono. Raz w tygodniu: przypomnij o zaległościach.
2. **Lista** – Status każdej faktury. Niebieska etykieta **Norman** oznacza, że faktura jest już w księgowości.
3. **Oferty i subskrypcje** – Klient może przyjąć ofertę online. Subskrypcje to faktury powtarzające się automatycznie – sprawdź, czy wszystkie mają nadal trwać.
4. **Dane do faktur** *(Ustawienia → Faktury)* – Numeracja, USt, termin płatności – i bardzo ważne: dane bankowe i numer podatkowy. Jeśli konto się zmieni, popraw je tutaj.
5. **Stripe** *(Ustawienia → Stripe)* – Przez Stripe klienci płacą kartą, SEPA lub Apple/Google Pay. „Live” to prawdziwe pieniądze, „Tryb testowy” – nie.
6. **Sprawdź webhook** – Jeśli widnieje tu „brak”, płatności nie są księgowane automatycznie. Instrukcja jest bezpośrednio poniżej.
7. **Produkty i linki zakupu** *(Produkty)* – Usługi z cenami. Ze Stripe każdy produkt ma link zakupu (/buy/…), opcjonalnie z order bumpem, upsellem i kodami rabatowymi.
8. **Księgowość z Norman** – Opłacone faktury Claude przenosi do Norman (księgowość) przez narzędzia MCP – razem z dokumentem. Odpowiada za to sesja Claude lub Twój doradca podatkowy; co miesiąc sprawdzaj, czy wszystkie faktury mają etykietę Norman.
9. **Umowy** *(Umowy)* – Umowy z szablonów, podpisywane online, z sumą kontrolną i protokołem. Podpisane umowy możesz w każdej chwili wydrukować jako PDF.

**Teraz już umiesz:**

- Kontrola nieopłaconych i opłaconych faktur
- Sprawdzenie danych do faktur i Stripe
- Produkty, linki zakupu i subskrypcje
- Jak faktury trafiają do księgowości (Norman)
- Podpisywanie umów online

Więcej na ten temat: [Stripe i płatności](stripe.md)

---

## Rozdział 9: Reputacja

Zbieranie opinii, łączenie profilu Google, odpowiadanie na recenzje. *(ok. 10 min)*

1. **Opinie** *(Opinie)* – Średnia i rozkład ocen. Cel: regularnie nowe opinie – to najmocniejszy argument sprzedażowy.
2. **Zapytania** – Po każdym zakończonym zleceniu wyślij prośbę – najlepiej automatycznie, przepływem pracy po spotkaniu.
3. **Google** – Nowe recenzje Google pojawiają się tutaj. Odpowiadaj na każdą – także na złe, uprzejmie i rzeczowo.
4. **Widżet** – Widżet opinii pokazuje dobre oceny na stronie. Czy jest osadzony? Jeśli nie, skopiuj kod i wklej go na stronę.
5. **Połącz profil Google** *(Ustawienia → Opinie)* – Z połączonym profilem firmy odpowiadasz bezpośrednio z HyperLevel i publikujesz posty Google.

**Teraz już umiesz:**

- Wysyłanie próśb o opinię
- Czytanie recenzji Google i odpowiadanie na nie
- Widżet opinii

Więcej na ten temat: [Opinie Google](self-hosting.md#google-reviews)

---

## Rozdział 10: Obsługa i wsparcie

Zgłoszenia i SLA, przydzielanie, skrzynka wsparcia, baza wiedzy, zadowolenie (CSAT/NPS) i zagrożeni klienci w Health Score. *(ok. 20 min)*

1. **Przegląd obsługi** – Jeśli firma prowadzi obsługę klienta, odbywa się ona przez zgłoszenia: każda sprawa ma numer, osobę odpowiedzialną i termin. Przy przejęciu najpierw ustal: kto obsługuje zgłoszenia – i jakie terminy obiecano klientom?
2. **Otwarte zgłoszenia** *(Zgłoszenia)* – Filtruj po „Nieprzypisane” i „SLA: Przekroczone”. To, co tam widnieje, jest najpilniejsze – rozdziel to najpierw.
3. **Lista** – Jedno kliknięcie otwiera zgłoszenie z historią, odpowiedziami, notatkami wewnętrznymi, SLA i zadowoleniem. Przewodnik „Zgłoszenia” pokazuje wszystko krok po kroku.
4. **Przegląd** *(Zgłoszenia → Przegląd)* – Wskaźniki SLA, czasy odpowiedzi i rozwiązania, CSAT i NPS z ostatnich tygodni – widać, jak teraz działa obsługa.
5. **Obciążenie** *(Zgłoszenia → Obciążenie)* – Kto ma ile otwartych, pilnych i zaległych zgłoszeń? Gdy ktoś jest przeciążony lub odchodzi, tutaj rozdzielisz je na nowo.
6. **SLA i przydzielanie** *(Ustawienia → Obsługa)* – Jakie terminy obowiązują dla każdego priorytetu i czy liczą się tylko godziny pracy? W „Zespoły i przydzielanie” widać, kto dostaje nowe zgłoszenia – sprawdź, czy byli pracownicy nie są nadal w zespołach.
7. **Skrzynka pomocy** – W „E-mail → Zgłoszenie” widać, które e-maile stają się zgłoszeniami. Przekierowanie u dostawcy poczty (np. support@…) też należy do listy kont.
8. **Baza wiedzy** *(Baza wiedzy)* – Artykuły pomocy dla publicznego centrum pomocy – pomagają też w odpowiadaniu i Asystentowi AI. Najpierw popraw nieaktualne artykuły (ceny, procedury).
9. **Zadowolenie** *(Ankiety → Zadowolenie (CSAT))* – Po każdym rozwiązanym zgłoszeniu klient ocenia je 1–5 buźkami. Przeczytaj złe oceny z ostatnich tygodni – i w razie potrzeby oddzwoń.
10. **Zagrożeni klienci** *(Kontakty)* – Health Score łączy zgłoszenia, opinie, aktywność, nieopłacone faktury i szanse sprzedaży w sygnalizację świetlną. Filtruj po „krytyczny” – do tych klientów zadzwoń po przejęciu w pierwszej kolejności.

**Teraz już umiesz:**

- Gdzie trafiają zapytania klientów i kto je obsługuje
- Sprawdzenie terminów SLA, zespołów i przydzielania
- Aktualizowanie bazy wiedzy i centrum pomocy
- Mierzenie zadowolenia i wykrywanie zagrożonych klientów

Więcej na ten temat: [Obsługa: zgłoszenia, SLA i więcej](helpdesk.md)

---

## Rozdział 11: AI

Asystent AI w skrzynce odbiorczej i czacie, telefoniczny agent AI i narzędzia Claude (MCP). *(ok. 20 min)*

1. **Asystent AI** *(Ustawienia → Asystent AI)* – Claude proponuje w skrzynce odbiorczej odpowiedzi, streszcza i może odpowiadać w czacie na stronie. Na górze: wł./wył., model, zużycie.
2. **Klucz i koszty** – Klucz Anthropic działa na firmowym koncie Anthropic – sprawdź, do kogo ono należy i dokąd trafia faktura.
3. **Aktualizowanie wiedzy** – Gdy zmieniają się ceny, usługi lub godziny otwarcia, uzupełnij je tutaj – inaczej asystent będzie podawał nieaktualne informacje.
4. **W skrzynce odbiorczej** *(Konwersacje)* – Propozycje pojawiają się obok historii. Nic nie jest nigdy wysyłane automatycznie.
5. **Agent telefoniczny AI** *(Ustawienia → Telefonia)* – Odbiera połączenia, rezerwuje spotkania i przyjmuje wiadomości. Po każdym połączeniu przy kontakcie pojawia się streszczenie.
6. **Narzędzia Claude (MCP)** *(Agencja → API i MCP)* – Przez MCP Claude pracuje bezpośrednio z HyperLevel: kontakty, szanse sprzedaży, skrzynka odbiorcza, wersje robocze wpisów na blog, raporty, księgowość. Każda zmiana jest w protokole.
7. **Sesje Claude** – Rozwój i większe zadania odbywają się w sesjach Claude dla każdego projektu (Projekt → Sesje Claude). Tam też widać, nad czym ostatnio pracowano.

**Teraz już umiesz:**

- Co Asystent AI może, a czego nie
- Aktualizowanie wiedzy i limitu
- Jak działa telefoniczny agent AI
- Jak Claude pracuje z firmą przez MCP

Więcej na ten temat: [Asystent AI](ai-assistant.md)

---

## Rozdział 12: Ustawienia i integracje

Kanały, telefonia, Stripe, katalog integracji, Zapier/Make/n8n, import z HubSpot, OAuth, Todoist, Supabase, aplikacja na Androida, SaaS, White label, domeny, Snapshoty. *(ok. 45 min, tylko dla agencji)*

1. **Słowo o sekretach** – We wszystkich ustawieniach: zapisane hasła, tokeny i klucze nie są nigdy więcej pokazywane. Aby któryś zmienić, po prostu wpisz nowy – stary nie jest potrzebny.
2. **Dane firmy** *(Ustawienia → Firma)* – Nazwa, adres, telefon, e-mail do powiadomień zespołu – przy przejęciu zwykle zmienia się to jako pierwsze.
3. **Wysyłka e-maili** *(Ustawienia → E-mail i SMS)* – „Tylko zapisuj” oznacza: żaden e-mail nie wychodzi. Sprawdź, czy SMTP jest skonfigurowany, i wyślij do siebie wiadomość testową.
4. **Kanały** *(Ustawienia → Kanały)* – WhatsApp, Messenger i Instagram przez aplikację Meta. Tokeny należą do użytkownika systemowego w firmowym Meta Business Managerze.
5. **Telefonia** *(Ustawienia → Telefonia)* – Konto i numer Twilio, przekierowanie, poczta głosowa, telefon w przeglądarce i telefoniczny agent AI.
6. **Stripe** *(Ustawienia → Stripe)* – Konto Stripe tego subkonta. Dostęp do panelu Stripe przechowuj w menedżerze haseł.
7. **Katalog integracji** *(Aplikacje)* – Katalog pokazuje dla każdego subkonta, które integracje są skonfigurowane, niepełne lub jeszcze nieskonfigurowane – z bezpośrednim przejściem do ustawienia. Idealna lista kontrolna przy przejęciu.
8. **Zapier, Make i n8n** *(Ustawienia → API i webhooki)* – Jakie narzędzia automatyzacji są podłączone do systemu? Każda subskrypcja pokazuje źródło i ostatnią odpowiedź. Nieznane wstrzymaj – i ustal, do kogo należy konto Zapier, Make lub n8n.
9. **Migracja z HubSpot** *(Ustawienia → Import)* – Firma korzystała z HubSpot (lub GoHighLevel)? Tutaj przeniesiesz dane – z przebiegiem próbnym i z możliwością wielokrotnego uruchomienia. Potem rozłącz token HubSpot.
10. **Google i Microsoft** *(Agencja → Integracje)* – Aplikacje OAuth agencji do synchronizacji kalendarzy i profilu Google. Należą do firmowego konta Google Cloud lub Microsoft.
11. **Skrzynki e-mail** – Synchronizacja IMAP skrzynek z regułami określającymi, który e-mail trafia do którego projektu.
12. **Todoist** – Synchronizacja zadań z Todoist – działa na koncie Todoist, którego token jest tu zapisany. Przy zmianie: wpisz nowy token.
13. **Lustro Supabase** – Kopiuje dane do bazy Supabase dla innych projektów. Nieużywane? Po prostu zostaw wyłączone.
14. **Aplikacja na telefon** *(Ustawienia → Moje konto)* – Aplikacja na Androida przenosi skrzynkę odbiorczą, zadania, liczby i widżety na telefon (kod QR w „Pobierz aplikację”, sparowane telefony w „Urządzenia (aplikacja)” – wyloguj obce). Na iPhonie i iPadzie HyperLevel działa jako aplikacja webowa z ekranu głównego, z powiadomieniami i liczbą na ikonie.
15. **Tryb SaaS** *(Agencja → SaaS)* – Sprzedaje HyperLevel klientom w subskrypcji – przez własne konto Stripe agencji. Sprawdź trwające subskrypcje klientów.
16. **White label** *(Agencja → White label)* – Nazwa, logo, kolor, teksty logowania i **E-mail wsparcia** – ten przy przejęciu zmień na swój.
17. **Domeny** *(Agencja → Domeny)* – Wszystkie domeny ze statusem. Same domeny są u dostawcy domen – wpisz daty wygaśnięcia do kalendarza!
18. **Snapshoty** *(Agencja → Snapshoty)* – Pakiety startowe dla nowych klientów. Wyeksportuj raz najważniejsze Snapshoty do pliku – to jednocześnie kopia zapasowa szablonów.

**Teraz już umiesz:**

- Jakie integracje istnieją i gdzie się je ustawia
- Sekrety nie są nigdy więcej pokazywane – można je tylko zastąpić
- Sprawdzenie narzędzi automatyzacji, importów i sparowanych telefonów
- Ustawienia dla całej agencji: White label, domeny, SaaS, Snapshoty

Więcej na ten temat: [Eksploatacja i integracje](self-hosting.md)

---

## Rozdział 13: Eksploatacja

Kopie zapasowe, protokół, cotygodniowa kontrola zasobów serwera i co robić, gdy strona nie działa. *(ok. 20 min, tylko dla agencji)*

1. **Kopie zapasowe** *(Ustawienia → Subkonta)* – Automatycznie codziennie, ostatnie 14 zostaje na serwerze. Pobierz teraz jedną i zapisz w drugim miejscu – powtarzaj co miesiąc. – *Jak to zrobić:* Kliknij **Pobierz teraz**.
2. **Co zawiera kopia zapasowa** – Cała baza danych (wszystkie subkonta, kontakty, faktury …). Obrazy i przesłane pliki są dodatkowo w folderze danych serwera – zabezpiecza je też dostawca serwera.
3. **Protokół** *(Agencja → Dziennik)* – Każda zmiana z czasem, osobą i drogą (interfejs, API, MCP). Jeśli coś zmieniło się „samo”, tutaj znajdziesz przyczynę.
4. **Cotygodniowa rutyna serwerowa** – Raz w tygodniu (10 minut): 1) Czy ostatnia kopia zapasowa jest z dzisiaj? 2) Czy wszystkie strony są zielone? 3) W panelu serwera (np. Hostinger → VPS) sprawdź CPU, pamięć RAM i miejsce na dysku – ponad 80 % zajętego dysku oznacza: usuń stare kopie i logi lub powiększ pakiet. 4) Czy są ostrzeżenia od dostawcy domeny lub serwera?
5. **Strona nie działa – krok 1** *(Agencja → Projekty)* – Czerwona kropka oznacza: strona nie odpowiada. Otwórz ją samodzielnie w przeglądarce (także na telefonie bez Wi-Fi) – może to była tylko chwila.
6. **Strona nie działa – krok 2** – Jeśli to trwa: u dostawcy domen sprawdź, czy domena jest opłacona i czy rekord A wskazuje na serwer. Potem w panelu serwera sprawdź, czy serwer działa – w razie potrzeby uruchom go ponownie.
7. **Strona nie działa – krok 3** – Jeśli to nie pomaga: otwórz sesję Claude projektu (Ctrl+K → „Claude: …”) i opisz, co widzisz. Krótko poinformuj klientów – uczciwie i z podaniem czasu.
8. **Powiadomienia na telefon** *(Ustawienia → Moje konto)* – Dzięki push od razu dowiesz się, że strona przestała działać – i że znów działa.
9. **Aktualizacje** – Nowe wersje HyperLevel instaluje programista lub Claude (zobacz sesję Claude). Zawsze najpierw zrób kopię zapasową; zmiany w bazie danych wykonują się automatycznie przy starcie.

**Teraz już umiesz:**

- Pobieranie i bezpieczne przechowywanie kopii zapasowych
- Sprawdzanie w protokole, kto co zmienił
- Cotygodniowa rutyna serwerowa
- Plan awaryjny, gdy strona nie działa

Więcej na ten temat: [Kopia zapasowa](backups.md)

---

## Rozdział 14: Końcowa lista kontrolna

Odhacz wszystko: dostępy, wysyłkę, płatności, kopie zapasowe, strony, automatyzacje – i firma jest przejęta. *(ok. 15 min, tylko dla agencji)*

1. **Status przejęcia** *(Akademia)* – Przejdź otwarte punkty od góry do dołu. Każdy ma link do miejsca, w którym można go załatwić.
2. **☐ Dostępy** – Wszystkie hasła w menedżerze haseł, 2FA u wszystkich adminów, stare konta, klucze i obce telefony (urządzenia aplikacji) usunięte, konta u dostawców domen, serwerów, płatności i AI przepisane na Ciebie.
3. **☐ Wysyłka** – Wysyłka e-maili skonfigurowana i sprawdzona wiadomością testową; SMS/WhatsApp również, jeśli są używane.
4. **☐ Pieniądze** – Dane bankowe i numer podatkowy na fakturach są poprawne, webhook Stripe skonfigurowany, subskrypcje sprawdzone, księgowość (Norman) aktualna.
5. **☐ Bezpieczeństwo działania** – Kopia zapasowa leży poza firmą, wszystkie strony są zielone, domeny przedłużone, cotygodniowa rutyna serwerowa jest w kalendarzu.
6. **☐ Automatyka** – Znasz wszystkie aktywne przepływy pracy, zaplanowane kampanie i posty, raporty e-mailem oraz subskrypcje Zapier, Make lub n8n. To, co nie powinno już działać, jest wstrzymane.
7. **☐ Obsługa** – Otwarte zgłoszenia są rozdzielone, cele SLA i zespoły się zgadzają, skrzynka wsparcia przekierowuje do HyperLevel, a artykuły pomocy są aktualne.
8. **☐ Klienci i zespół** – E-mail wsparcia i nadawca zmienione na Twoje, zespół poinformowany, z najważniejszymi klientami kontakt osobisty nawiązany.
9. **Podręcznik** *(Akademia → Podręcznik)* – Wydrukuj podręcznik lub zapisz go jako PDF – do segregatora w biurze.
10. **Udało się!** *(Akademia)* – Firma przejęta. 🎉 Przewodniki modułowe zostają do wglądu – a **?** w prawym górnym rogu pomaga na każdej stronie.

**Teraz już umiesz:**

- Wszystkie dostępy należą do Ciebie i są zabezpieczone
- Wysyłka, płatności i kopie zapasowe działają
- Wiesz, co dzieje się automatycznie i gdzie to sprawdzić
- Wydrukowany podręcznik czeka pod ręką

Więcej na ten temat: [Podręcznik](handbook.md)

---

## Dodatek: wszystkie przewodniki po modułach

Oprócz pełnego przewodnika każdy obszar ma krótki przewodnik (5–15 kroków). Znajdziesz je w Akademii lub pod **?** w prawym górnym rogu każdej strony.

### Pierwsze kroki

- **Jak się odnaleźć** (Kroki: 10, ok. 5 min) – Menu, przełącznik projektów, wyszukiwarka, Ctrl+K i „?” – interfejs w pięć minut.
- **Akademia i firma ćwiczebna** (Kroki: 7, ok. 4 min) – Pełny przewodnik, przewodniki modułowe, odznaki, status przejęcia i podręcznik.
- **Cofanie, historia i Kosz** (Kroki: 8, ok. 3 min) – Każdą zmianę można cofnąć: komunikat po zmianie, Ctrl+Z, historia i Kosz.
- **Zgłoszenia błędów i lista życzeń** (Kroki: 15, ok. 4 min) – Zgłoś błąd ze zrzutem ekranu, czytaj odpowiedzi w „Moich zgłoszeniach” i głosuj na nowe funkcje.

### Kurs: Prowadź swoją firmę

- **Konfiguracja firmy: branding, zespół, uprawnienia, dane podatkowe** (Kroki: 6, ok. 15 min) – Dane firmy, logo i kolory, dane podatkowe i do faktur, zespół z właściwymi uprawnieniami – fundament wszystkiego dalej.
- **Sprzedaż: proces sprzedaży, scoring leadów, sekwencje, oferty** (Kroki: 6, ok. 15 min) – Od zainteresowanego do klienta: proces sprzedaży dopasowany do Twojego sposobu sprzedawania, scoring leadów, osobiste sekwencje i oferty z podpisem.
- **Marketing: lejki, formularze, e-mail, social media, atrybucja** (Kroki: 6, ok. 15 min) – Landing page i lista oczekujących, formularze z double opt-in, newsletter, Planer social media i pytanie, który kanał naprawdę przynosi klientów.
- **Obsługa klienta: skrzynka odbiorcza, helpdesk, SLA, baza wiedzy** (Kroki: 6, ok. 15 min) – Wszystkie kanały w jednej skrzynce, zgłoszenia z SLA i baza wiedzy, która odpowiada na pytania, zanim padną.
- **Finanse: faktury, SEPA, windykacja, DATEV, kalkulator zysku** (Kroki: 6, ok. 20 min) – Faktury z XRechnung/ZUGFeRD, polecenie zapłaty SEPA, automatyczna windykacja, eksport DATEV, uproszczona księgowość i kalkulator zysku do ustalania cen.
- **Projekty i czas** (Kroki: 6, ok. 10 min) – Zadania, projekty, powtarzalne rutyny i czas pracy – aby plan rozwoju i Twój tydzień nie siedziały tylko w głowie.
- **Pracownicy AI i automatyzacja** (Kroki: 6, ok. 15 min) – Przepływy pracy, które przejmują rutynę, i agenci AI z jasnymi granicami: wersje robocze, akceptacje, protokół – nic nie trafia do klientów bez sprawdzenia.
- **Wskaźniki i tygodniowa rutyna** (Kroki: 6, ok. 15 min) – Kokpit CEO z MRR, ARR, okresami próbnymi, konwersją, rezygnacjami, źródłami i SLA – oraz przegląd tygodnia w 30 minut.
- **Ochrona danych i zgodność: RODO, AVV, przechowywanie, GoBD** (Kroki: 6, ok. 15 min) – Zgody z dowodem, powierzenie przetwarzania danych, terminy usuwania i niezmienialne dokumenty – co załatwia aplikacja, a co musisz uregulować samodzielnie.
- **Skalowanie: zespół, role, Snapshoty, tryb agencji** (Kroki: 6, ok. 15 min, agencja) – Gdy firma rośnie: role zamiast pojedynczych uprawnień, szablony zamiast pracy ręcznej, tryb agencji dla partnerów – i kiedy zatrudnić zamiast automatyzować.

### Klienci i codzienna praca

- **Czytanie pulpitu** (Kroki: 7, ok. 3 min) – Wskaźniki, nowe kontakty, spotkania, proces sprzedaży i źródła leadów na jeden rzut oka.
- **Profil projektu i monitoring stron** (Kroki: 11, ok. 5 min) – Status, sprawdzanie strony co 10 minut, cele, dokumenty, sesje Claude i uwagi o serwerze dla każdego projektu.
- **Skrzynka odbiorcza: wszystkie wiadomości w jednym miejscu** (Kroki: 7, ok. 5 min) – E-mail, SMS, czat, WhatsApp, Messenger, Instagram i połączenia – czytaj, filtruj, odpowiadaj.
- **Połączenia i telefon w przeglądarce** (Kroki: 7, ok. 4 min) – Lista połączeń, nieodebrane, poczta głosowa, oddzwanianie i telefonowanie prosto w przeglądarce.
- **Kalendarze i rezerwacje online** (Kroki: 9, ok. 6 min) – Przeglądaj spotkania, twórz kalendarze ze stroną rezerwacji, ustawiaj dostępność i przypomnienia.
- **Synchronizacja kalendarzy z Google i Outlook** (Kroki: 7, ok. 4 min) – Połącz własny kalendarz Google lub Outlook, aby nic nie rezerwowało się podwójnie.
- **Zarządzanie kontaktami** (Kroki: 13, ok. 7 min) – Szukaj, filtruj, twórz, przypisuj tagi, czytaj historię, importuj i eksportuj.
- **Proces sprzedaży i szanse sprzedaży** (Kroki: 10, ok. 5 min) – Przeciągaj karty szans sprzedaży przez etapy, aktualizuj wartości, oznaczaj wygrane i przegrane.
- **Zadania** (Kroki: 7, ok. 3 min) – Twórz zadania, ustawiaj terminy i odhaczaj je – także przy kontakcie.
- **Power dialer: obsługa list połączeń** (Kroki: 7, ok. 6 min) – Z inteligentnych list lub tagów utwórz listę połączeń, dzwoń po kolei, zapisuj wynik, umawiaj oddzwonienia – z automatycznym przestrzeganiem zgód, „Nie przeszkadzać” i godzin dzwonienia.
- **Skrzynka zespołu: przydzielaj, odkładaj, notuj** (Kroki: 13, ok. 7 min) – Kto co robi: widoki, osoby odpowiedzialne, status, odkładanie, notatki wewnętrzne, terminy odpowiedzi i reguły dla nowych konwersacji.
- **Kalendarze zespołowe: round robin, pytania, płatność, wideo** (Kroki: 13, ok. 8 min) – Rozdzielaj rezerwacje w zespole, zadawaj pytania, pobieraj płatność przy rezerwacji, twórz linki wideo i korzystaj z formularzy routingu.
- **Planowanie projektów: projekty, tablica i Gantt** (Kroki: 15, ok. 8 min) – Planuj projekty z zadaniami, podzadaniami i zależnościami – jako listę, tablicę, kalendarz lub wykres Gantta.
- **Czas pracy: stoper, karty tygodniowe, rozliczenia** (Kroki: 14, ok. 6 min) – Rejestruj czas stoperem lub później, zatwierdzaj tygodnie, analizuj raporty i twórz z nich faktury.
- **Raporty i pulpity** (Kroki: 11, ok. 7 min) – Pulpit z szablonu, okres i filtry, udostępnianie, wysyłka e-mailem – i tworzenie własnych raportów.
- **Firmy** (Kroki: 12, ok. 6 min) – Lista firm z widokami, automatyczne przypisywanie po domenie e-mail, strona firmy z powiązaniami – i scalanie duplikatów.
- **Własne obiekty i powiązania** (Kroki: 14, ok. 7 min) – Własne typy rekordów, np. pojazdy lub umowy: kreator obiektów, rekordy i powiązania z etykietami.
- **Właściwości i grupy** (Kroki: 12, ok. 5 min) – Pola niestandardowe dla kontaktów, firm, szans sprzedaży i własnych obiektów – w grupach, z typem i tekstem pomocy – oraz etykiety powiązań.
- **Wiki: gromadzenie wiedzy w zespole** (Kroki: 12, ok. 7 min) – Strony w przestrzeniach i poziomach, z kartami na żywo z CRM, listami kontrolnymi, komentarzami, historią i linkiem udostępniania.
- **Czat zespołu: szybkie ustalenia** (Kroki: 9, ok. 6 min) – Kanały, wiadomości bezpośrednie i wątki – z kartami z CRM, poleceniami takimi jak /aufgabe i agentem AI.
- **Living Boards: obszar roboczy po Twojemu** (Kroki: 12, ok. 7 min) – Złóż własną stronę startową z bloków – przeciągając albo mówiąc tablicy, co chcesz widzieć – z historią i cofaniem.
- **Sekwencje: docieranie do nowych klientów w kilku krokach** (Kroki: 11, ok. 7 min) – Z własnej skrzynki: e-maile, zadania i połączenia z czasem oczekiwania – koniec, gdy tylko ktoś odpowie.
- **Cele sprzedażowe, duplikaty i dostęp** (Kroki: 10, ok. 8 min) – Cele i ranking zespołu, czyste scalanie zduplikowanych kontaktów i ustalanie, kto widzi które rekordy.

### Marketing

- **Kampanie i newslettery** (Kroki: 11, ok. 7 min) – Newslettery e-mail lub SMS do tagów albo inteligentnych list – z wysyłką testową i planowaniem.
- **E-mail marketing: segmenty, testy i dostarczalność** (Kroki: 13, ok. 8 min) – Gotowe szablony, grupy odbiorców według zachowań, testy A/B, wysyłka o najlepszej porze i dostarczalność – więcej otwarć i mniej trafień do spamu.
- **Kreator e-maili** (Kroki: 10, ok. 6 min) – Ładne e-maile metodą przeciągnij i upuść: sekcje, bloki, podgląd na telefonie, e-mail testowy.
- **Automatyzacje (przepływy pracy)** (Kroki: 11, ok. 8 min) – Wyzwalacz → akcje: automatycznie wysyłaj e-maile, nadawaj tagi, twórz zadania, czekaj, rozgałęziaj.
- **Planer social media** (Kroki: 5, ok. 4 min) – Planuj posty na Instagram, Facebook, LinkedIn i inne – w kalendarzu miesięcznym.
- **Studio wideo** (Kroki: 8, ok. 5 min) – Z długich filmów krótkie klipy z napisami wybrane przez AI – sprawdź, popraw i zaplanuj w Planerze social media.
- **Atrybucja i reklamy** (Kroki: 9, ok. 6 min) – Skąd biorą się leady i przychód – UTM, kampanie, lejki – plus koszt leada i ROAS z Meta/Google Ads.
- **Program partnerski** (Kroki: 8, ok. 5 min) – Partnerzy polecają Cię własnym linkiem – zatwierdzaj i wypłacaj prowizje.
- **Przepływy pracy: znajdowanie i ustawianie kroków** (Kroki: 12, ok. 6 min) – Ponad 130 akcji i ponad 140 wyzwalaczy: wybór z wyszukiwarką i pomocą, formularze dla każdego kroku, wyzwalacze według tematów i filtry dla każdego z nich.
- **Przepływy pracy: testy, wersje i wymiana** (Kroki: 9, ok. 5 min) – Testuj na danych przykładowych, czytaj protokół każdego kroku, publikuj wersje robocze, przywracaj wersje i wymieniaj przepływy pracy jako JSON.
- **Scoring leadów: MQL i SQL** (Kroki: 12, ok. 7 min) – Punkty za pasujące właściwości i aktywność, progi takie jak MQL i SQL, wygasanie – oraz wynik przy kontakcie i na liście kontaktów.
- **Kanwa: rysuj, planuj, projektuj** (Kroki: 15, ok. 8 min) – Nieskończone tablice z kształtami, strzałkami, notatkami i projektami – z kartami na żywo z CRM, rysowaniem AI i wspólną pracą.
- **Reklamy: Meta i Google** (Kroki: 15, ok. 8 min) – Twórz, sprawdzaj i prowadź kampanie na Facebooku, Instagramie i w Google bezpośrednio w HyperLevel – wszystko startuje jako wstrzymane, pieniądze płyną dopiero po Twoim potwierdzeniu.
- **Webinary: automatyczne zapisy i sprzedaż** (Kroki: 15, ok. 8 min) – Odtwarzaj film o wyznaczonej godzinie, zbieraj zapisy, przypominaj, wyświetlaj pytania i ofertę – i sprawdzaj, kto i jak długo uczestniczył.
- **Komentarz do DM na Instagramie i Facebooku** (Kroki: 9, ok. 6 min) – Na słowo kluczowe w komentarzu odpowiedz publicznie, wyślij link prywatnie i utwórz kontakt.
- **„Odbierz webhook” w przepływach pracy** (Kroki: 10, ok. 6 min) – Przyjmuj dane ze sklepów, Typeform i innych przez webhook: tajny URL, dane testowe, mapowanie pól i podpis.

### Strony WWW, kursy i społeczność

- **Budowanie lejków i stron WWW** (Kroki: 13, ok. 8 min) – Landing page’e i całe strony WWW z bloków – z podglądem na żywo, SEO i własną domeną.
- **Kreator stron WWW: szablony, sekcje i wygląd** (Kroki: 9, ok. 9 min) – Zacznij od jednego z 23 szablonów, przeciągaj sekcje z kolumnami, dopracuj widok na telefonie i tablecie, ustaw kolory i nagłówek raz dla całej strony WWW.
- **Kolekcje, przekierowania, dostępność i statystyki** (Kroki: 9, ok. 8 min) – Prowadź zespół, projekty lub produkty jako kolekcje, przekierowuj stare adresy, sprawdzaj dostępność strony i zobacz, na którym kroku odpadają odwiedzający.
- **Pisanie bloga** (Kroki: 6, ok. 5 min) – Wpisy w Markdown z obrazem tytułowym – wersja robocza, zaplanowane lub opublikowane, z RSS i mapą witryny.
- **Testy A/B** (Kroki: 5, ok. 5 min) – Testuj dwie wersje strony przeciwko sobie – z celem, podziałem ruchu i zwycięzcą jednym kliknięciem.
- **Formularze i ankiety** (Kroki: 14, ok. 8 min) – Buduj pola, wysyłaj leady do CRM, uruchamiaj przepływy pracy, osadzaj – także pytanie po pytaniu, z punktacją i gotowymi szablonami.
- **Kursy i strefa członkowska** (Kroki: 14, ok. 9 min) – Kursy online z własnym wideo, modułami i lekcjami – dostęp przez tag, zakup, przepływ pracy lub ręcznie; ścieżki nauki, kohorty, dyskusje i analiza.
- **Społeczność** (Kroki: 15, ok. 10 min) – Grupy z kanałami, wpisami, spotkaniami, punktami i rankingiem – z publiczną stroną dołączania, płatnymi poziomami, statystykami, wyzwaniami, rozmowami na żywo i wiadomościami.
- **Quizy, zadania i certyfikaty** (Kroki: 10, ok. 8 min) – Sprawdzaj wiedzę, odbieraj zadania i wystawiaj certyfikaty z PDF i stroną weryfikacji.

### Przychód

- **Faktury i oferty** (Kroki: 15, ok. 7 min) – Wystaw fakturę, zatwierdź ją, wyślij jako PDF/XRechnung, rejestruj płatności, anuluj – zgodnie z GoBD, z ofertami i subskrypcjami.
- **Produkty i linki zakupu** (Kroki: 7, ok. 5 min) – Twórz usługi z cenami – i sprzedawaj je przez Stripe jako stronę zakupu /buy/…, z order bumpem i upsellem.
- **Połączenie Stripe i order bumpy** (Kroki: 5, ok. 5 min) – Płatność online kartą, SEPA, Apple/Google Pay – klucze, webhook, tryb testowy, order bump i upsell.
- **Podpisywanie umów online** (Kroki: 5, ok. 4 min) – Szablony z symbolami zastępczymi, link do podpisu, suma kontrolna i protokół.
- **Uproszczona księgowość: dokumenty, księgowania, DATEV** (Kroki: 14, ok. 8 min) – Zbieraj dokumenty, przygotowuj księgowania, uzgadniaj bank i przekazuj wszystko doradcy podatkowemu – bez zastępowania certyfikowanego oprogramowania.
- **Magazyn i zakupy** (Kroki: 11, ok. 6 min) – Artykuły, stany i miejsca składowania, stan minimalny z ostrzeżeniem, zamówienia u dostawców, inwentaryzacja i wycena magazynu.
- **Kalkulator zysku: ile zostaje?** (Kroki: 15, ok. 8 min) – Wpisz ceny, liczbę klientów, koszty i podatki i od razu zobacz, ile zostaje po wszystkim – z tabelą, progiem rentowności, prognozą i scenariuszami.
- **Raty: klienci płacą w ratach** (Kroki: 8, ok. 5 min) – Dołącz plan ratalny do produktu, zaoferuj go na stronie zakupu i sprawdzaj, kto ile już zapłacił.
- **Windykacja: nieudane płatności i zaległe faktury** (Kroki: 14, ok. 8 min) – Wychwytuj nieudane płatności subskrypcji, przypominaj o zaległych fakturach i pozwól klientom samodzielnie zarządzać subskrypcją.
- **SEPA: polecenie zapłaty bez operatora płatności** (Kroki: 12, ok. 7 min) – Zbieraj mandaty, pobieraj nieopłacone faktury poleceniem zapłaty, rejestruj zwroty i twórz pliki przelewów dla dostawców.
- **Oferty: od szansy sprzedaży do podpisu** (Kroki: 11, ok. 8 min) – Pozycje przy szansie sprzedaży, oferta z opcjami i zaliczką, podpis online i faktura.
- **Księgowość: Lexware Office i sevDesk** (Kroki: 6, ok. 4 min) – Zatwierdzone faktury same trafiają do Lexware Office lub sevDesk, wpływy wracają – a wygrane szanse sprzedaży na życzenie do Google Ads.

### Reputacja

- **Zbieranie opinii** (Kroki: 7, ok. 4 min) – Wysyłaj prośby o opinię: 4–5★ trafiają do Google, krytyka zostaje wewnątrz – plus widżet na stronę.
- **Profil Firmy w Google** (Kroki: 5, ok. 4 min) – Połącz profil: wszystkie recenzje, bezpośrednie odpowiedzi, publikowanie postów Google.

### Obsługa i wsparcie

- **Zgłoszenia: obsługa zapytań klientów** (Kroki: 14, ok. 8 min) – Filtry, widoki, tworzenie zgłoszenia, odpowiedzi i notatki, SLA na oku – oraz przegląd i obciążenie zespołu.
- **Baza wiedzy i centrum pomocy** (Kroki: 11, ok. 6 min) – Pisz artykuły pomocy w kategoriach, publikuj je i pokazuj w publicznym centrum pomocy – także jako podpowiedzi przy odpowiadaniu.
- **Ankiety (CSAT i NPS) i Health Score** (Kroki: 9, ok. 6 min) – Zadowolenie po rozwiązanych zgłoszeniach, polecenia z ankiety NPS i sygnalizacja stanu klienta ze wszystkich sygnałów.
- **Konfiguracja obsługi: SLA, zespoły i przydzielanie** (Kroki: 12, ok. 10 min) – Cele SLA i godziny pracy, procesy zgłoszeń, zespoły i reguły przydzielania, E-mail → Zgłoszenie, odpowiedzi, CSAT, portal i Health Score.

### AI

- **Analiza rozmów: streszczenie, zadania, karty oceny** (Kroki: 9, ok. 6 min) – Transkrybuj i analizuj nagrane połączenia i spotkania: streszczenie, zadania, nastrój, udział w rozmowie, słowa wypełniające – i oceniaj je kartami oceny.
- **Konfiguracja Asystenta AI** (Kroki: 10, ok. 6 min) – Claude proponuje odpowiedzi, streszcza i obsługuje czat na stronie – z własnym kluczem i limitem miesięcznym.
- **Agent telefoniczny AI** (Kroki: 6, ok. 5 min) – Claude odbiera połączenia, rezerwuje spotkania, przyjmuje wiadomości i przełącza rozmowy.
- **Łączenie narzędzi AI (Codex, ChatGPT, Claude)** (Kroki: 10, ok. 5 min) – Codex, Claude Code, Cursor, ChatGPT i Claude.ai pracują bezpośrednio z HyperLevel – z własnym kluczem lub przez logowanie (OAuth).
- **Narzędzia Claude (MCP)** (Kroki: 5, ok. 4 min, agencja) – Claude i inne narzędzia pracują bezpośrednio z HyperLevel: kontakty, szanse sprzedaży, skrzynka odbiorcza, wersje robocze wpisów na blog, raporty.
- **Agent AI** (Kroki: 10, ok. 5 min) – Pracownik AI na każdej stronie: szuka, streszcza, tworzy wpisy i wykonuje zadania – z potwierdzeniem przed zmianami.
- **Dostawcy AI (BYOK)** (Kroki: 8, ok. 4 min) – Dowolny model z własnym kluczem: OpenAI, Anthropic, Gemini, OpenRouter, Groq, modele lokalne, fal.ai, kie.ai i inne.
- **AI Studio: twórz aplikacje w czacie (beta)** (Kroki: 5, ok. 3 min) – Z własnym kluczem Claude, OpenAI lub OpenRouter twórz w czacie małe aplikacje i strony WWW, sprawdzaj je w podglądzie i publikuj pod własnym adresem.
- **Studio AI: obrazy, wideo i mowa** (Kroki: 12, ok. 5 min) – Z własnym dostawcą AI (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …) generuj obrazy, filmy, muzykę i mowę – dowolnym modelem.
- **Warsztat: buduj to, czego potrzebujesz** (Kroki: 15, ok. 6 min) – Z życzenia powstaje plan, a po Twoim potwierdzeniu konfiguracja lub własna wtyczka – na początku tylko dla Ciebie.
- **Marketplace: odkrywanie i instalowanie wtyczek** (Kroki: 8, ok. 4 min) – Wtyczki z kategoriami, wyszukiwarką, podglądem na żywo i ocenami – instalacja z jasną listą uprawnień.
- **Głos i rozpoznawanie mowy** (Kroki: 10, ok. 6 min) – Własny głos dla agenta telefonicznego i agenta AI, przycisk mikrofonu, poczta głosowa jako tekst – z Twoim dostawcą (ElevenLabs, OpenAI, Deepgram, lokalnie …).
- **Tworzenie przepływów pracy z AI** (Kroki: 8, ok. 5 min) – Opisz proces zwykłym językiem, sprawdź propozycję i zapisz ją jako wersję roboczą.

### Ustawienia i kanały

- **Menu telefoniczne, harmonogramy i kolejki** (Kroki: 9, ok. 7 min) – Witaj dzwoniących komunikatem, kieruj ich klawiszami, uwzględniaj godziny otwarcia i święta, dzwoń w grupach i kolejkach – i przetestuj przebieg zawczasu.
- **Kupowanie i przypisywanie numerów, połączenia według źródła** (Kroki: 5, ok. 6 min) – Kupuj i zwalniaj numery telefonu w Twilio, ustaw cel dla każdego numeru, numery śledzące dla kampanii i pulę numerów dla strony – z analizą połączeń według źródła.
- **Łączenie skrzynki: Gmail i Outlook** (Kroki: 12, ok. 5 min) – Połącz bezpośrednio Gmail lub Outlook: e-maile w skrzynce odbiorczej, odpowiadanie z HyperLevel w tym samym wątku, archiwizacja, etykiety, wersje robocze i zaplanowana wysyłka.
- **Tryb przestrzenny i XR: praca wzrokiem, gestem pinch i w goglach** (Kroki: 9, ok. 5 min) – Duże cele dla Vision Pro, Quest i Android XR, cztery strony obok siebie na ogromnym ekranie gogli – oraz tablice jako panele unoszące się w przestrzeni.
- **Zabezpiecz swoje konto** (Kroki: 6, ok. 4 min) – Hasło, logowanie dwuskładnikowe, zalogowane urządzenia i tryb jasny/ciemny.
- **Dostosowanie wyglądu** (Kroki: 11, ok. 5 min) – Motyw, kolor akcentu, kolory obszarów, wąski pasek boczny, pakiet ikon i to, które obszary są w menu.
- **Aplikacja i powiadomienia push** (Kroki: 5, ok. 3 min) – Zainstaluj HyperLevel jako aplikację i włącz push dla wiadomości, awarii stron, zadań i płatności.
- **Ustawienia: podstawy** (Kroki: 11, ok. 7 min) – Dane firmy, wysyłka e-maili i SMS, dane do faktur, pola niestandardowe i tagi, API.
- **Zgody i prawo** (Kroki: 11, ok. 8 min) – Zbieraj zgody z dowodem, baner cookie, teksty prawne i strona zamówienia zgodna z prawem niemieckim – jako wersja robocza, nie porada prawna.
- **Kanały: WhatsApp, Messenger, Instagram** (Kroki: 5, ok. 5 min) – Połącz aplikację Meta, aby wiadomości z WhatsApp, Messengera i Instagrama trafiały do skrzynki odbiorczej.
- **Inne kanały: Telegram, Discord, Slack, push** (Kroki: 7, ok. 6 min) – Połącz bota Telegram, społeczność Discord, Slack dla zespołu i powiadomienia push w przeglądarce dla kontaktów.
- **Telefonia i telefon w przeglądarce** (Kroki: 5, ok. 6 min) – Połącz Twilio, przekierowanie, godziny pracy, pocztę głosową – i telefonuj w przeglądarce.
- **Czat na stronie** (Kroki: 5, ok. 3 min) – Dymek czatu na każdą stronę – wiadomości trafiają do skrzynki odbiorczej, opcjonalnie odpowiada Asystent AI.
- **Zespół i dostępy** (Kroki: 6, ok. 4 min, agencja) – Twórz loginy dla pracowników i klientów, nadawaj uprawnienia według obszarów, resetuj 2FA.
- **Twoje konto w chmurze** (Kroki: 11, ok. 5 min) – Tylko dla kont hostowanych: plan i faktury, zespół, zużycie, eksport danych i usunięcie konta.
- **Migracja: z dotychczasowego narzędzia tutaj** (Kroki: 14, ok. 7 min) – Przenieś kontakty, szanse sprzedaży, zgłoszenia, projekty, strony wiki, tabele, formularze, spotkania i więcej z 24 narzędzi – od Mailchimp po sevDesk – z podglądem, przebiegiem próbnym i cofaniem.
- **Sprawdzanie dostarczalności e-maili** (Kroki: 9, ok. 5 min) – Sprawdź SPF, DKIM, DMARC i MX domeny nadawcy i skopiuj brakujące wpisy DNS z instrukcją po niemiecku – aby kampanie nie trafiały do spamu.
- **Pamięć wiedzy (Cognee)** (Kroki: 9, ok. 5 min) – Odpytuj graf wiedzy z wiki, notatek, zgłoszeń i innych – tylko z tym, co Twoje subkonto wyraźnie udostępni, z anonimizacją i usuwaniem.
- **Katalog integracji i aplikacje** (Kroki: 7, ok. 4 min) – Co jest połączone i co jeszcze można: wszystkie integracje ze statusem, instrukcją i bezpośrednim przejściem do konfiguracji.
- **Composio: łączenie ponad 250 aplikacji** (Kroki: 9, ok. 6 min) – Połącz przez Composio Slack, HubSpot, Shopify, Google Sheets i inne, używaj w przepływach pracy, odbieraj zdarzenia z aplikacji i udostępniaj dla AI i MCP.
- **Nango: aplikacje z własnymi aplikacjami OAuth** (Kroki: 7, ok. 5 min) – Łącz setki API przez Nango – agencja raz konfiguruje aplikację OAuth dla dostawcy, a subkonta klikają tylko „Połącz”.
- **Zewnętrzne serwery MCP jako narzędzia** (Kroki: 8, ok. 6 min) – Podłącz GitHub, Notion, Linear, Zapier i inne przez MCP: udostępniaj narzędzia, używaj ich w przepływach pracy i Agencie AI, przekazuj do Claude i Codex.
- **Zapier, Make i n8n (REST Hooks)** (Kroki: 7, ok. 5 min) – Klucz API dla każdego narzędzia, natychmiastowe wyzwalacze przez REST Hook, protokół dostarczania i dokumentacja API.
- **Migracja z HubSpot** (Kroki: 8, ok. 5 min) – Pobierz z HubSpot kontakty, firmy, szanse sprzedaży, notatki, zadania, aktywności i zgłoszenia – z przebiegiem próbnym i postępem.
- **Aplikacja na telefon i widżety** (Kroki: 7, ok. 4 min) – Zainstaluj i sparuj aplikację na Androida, zarządzaj sparowanymi urządzeniami, widżetami i powiadomieniami.
- **iPhone i iPad: HyperLevel jako aplikacja** (Kroki: 9, ok. 4 min) – Dodaj do ekranu początkowego, włącz powiadomienia i liczbę na ikonie, widok iPada i skróty klawiszowe.

### Agencja i eksploatacja

- **Kadry: urlopy, nieobecności, pracownicy** (Kroki: 13, ok. 7 min) – Składaj i zatwierdzaj wnioski urlopowe, kalendarz zespołu, dane pracowników z chronionymi polami płacowymi i listy kontrolne przy przyjęciu i odejściu.
- **Przegląd agencji** (Kroki: 7, ok. 5 min, agencja) – Wszystkie projekty ze wskaźnikami i statusem stron, kontakty, szanse sprzedaży, zadania i dokumenty ze wszystkich projektów.
- **Klienci i Snapshoty** (Kroki: 5, ok. 4 min, agencja) – Nowi klienci w kilka sekund: subkonto z pakietu startowego, login klienta, własny branding.
- **Tryb SaaS** (Kroki: 5, ok. 5 min, agencja) – Sprzedawaj subkonta w subskrypcji: plany, strona rejestracji, limity, płatności przez Stripe agencji.
- **Działanie w chmurze** (Kroki: 12, ok. 7 min, agencja) – Prowadzenie wersji hostowanej: wskaźniki, klienci, ceny, fair use, nieudane płatności, Stripe i teksty prawne.
- **White label i domeny** (Kroki: 7, ok. 5 min, agencja) – Własna nazwa, logo, kolor i domena aplikacji – oraz domeny dla stron klientów.
- **Logowanie: SSO, passkeys i reguły** (Kroki: 7, ok. 6 min, agencja) – Jak logują się zespół i klienci: Google, Microsoft, GitHub, Apple, własny dostawca SSO, passkeys, link e-mail – z regułami dla nowych kont i 2FA.
- **Integracje: OAuth, skrzynki e-mail, Postiz** (Kroki: 5, ok. 5 min, agencja) – Aplikacje Google/Microsoft do kalendarzy i profilu Google, synchronizacja skrzynek IMAP i Planer social media.
- **Synchronizacja z Todoist** (Kroki: 5, ok. 3 min, agencja) – Synchronizuj zadania ze wszystkich projektów ze swoim Todoist w obu kierunkach.
- **Lustro Supabase** (Kroki: 5, ok. 3 min, agencja) – Projekty, kontakty, szanse sprzedaży, zadania, faktury i dokumenty na bieżąco w Twoim Supabase.
- **Eksploatacja: kopie zapasowe, protokół, awarie** (Kroki: 6, ok. 6 min, agencja) – Pobieraj kopie zapasowe, czytaj protokół, sprawdzaj zasoby serwera – i co robić, gdy strona nie działa.
- **Linki partnerskie** (Kroki: 5, ok. 2 min, agencja) – Linki „Utwórz konto” do dostawców: podmieniaj linki partnerskie, wyłączaj pojedynczo lub wszystkie i sprawdzaj kliknięcia.
