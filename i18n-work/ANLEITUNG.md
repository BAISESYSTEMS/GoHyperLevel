# HyperLevel übersetzen: eine Sprache je Sitzung

Ergebnis sind nur Textdateien unter `i18n-work/<lang>/`. Am übrigen Repository ändert sich nichts, der Einbau in den Code passiert später an anderer Stelle. Du leitest: Du übersetzt nicht selbst, sondern verteilst Pakete an Unteragenten (Agent-Werkzeug), prüfst und lieferst ab.

## 1. Einrichten
1. `npm ci --ignore-scripts --no-audit --no-fund`
2. `node i18n-work/kit.mjs extract` erzeugt 200 Pakete in `i18n-work/pkg/`, Zeilen `id|Deutsch => Englisch`. Diesen Ordner nie committen.
3. Sofort einmal committen und auf den eigenen Branch pushen. Geht der Push nicht, gleich melden und aufhören.

## 2. Glossar
`i18n-work/<lang>/glossar.md` mit einer festen Übersetzung für: Dashboard, Boards, Arbeitsfläche, Berichte, Projekt, Konversationen, Anrufe, Kalender, Kontakte, Firmen, Objekte, Opportunities/Deals, Vertrieb, Aufgaben, Zeiterfassung, Umfragen, Kampagnen, Automationen/Workflows, Formulare, Kurse, Lektion, Rechnungen, Angebote, Verträge, Produkte, Bewertungen, Buchhaltung, Personal, KI, KI-Assistent, Werkstatt, Marktplatz, Umzug (Datenübernahme aus anderen CRMs), Akademie, Papierkorb, Einstellungen, Integrationen, Einrichtung, Posteingang, Nachrichten, Termin, Agentur, Sub-Account, Mitglied, Vorlage, Entwurf, Speichern, Abbrechen, Löschen, Bearbeiten, Hinzufügen, Erstellen, Suchen, Filter, Sprache, Aktiv/Inaktiv, Offen, Erledigt, Überfällig, Gewonnen/Verloren, Lead, Kunde, Pipeline, Tags, Notiz, Anhang, Zahlung, Lastschrift, Mahnung, Steuer, Umsatz, Gutschein, Schlüssel (API), Verbindung, Benachrichtigung, Berechtigung, Rolle, Team, Standort, Einwilligung, Auftragsverarbeitung. Dazu Anrede und Ton. Nimm die Wörter, die Nutzer dieser Sprache aus bekannten CRMs kennen.

## 3. Übersetzen
- Unteragenten mit `model: "sonnet"`, je 6 bis 8 Pakete, höchstens 8 gleichzeitig.
- Die rechtsnahen Pakete `accounting`, `billing`, `consent`, `cloud` und `sales` an einen Unteragenten mit `model: "opus"`.
- Jeder Unteragent liest das Glossar und seine Pakete ganz, schreibt je Paket `i18n-work/<lang>/tsv/<Paketname>.tsv` (Zeilen `id<TAB>Übersetzung`, UTF-8) und meldet nur „fertig“ und Zweifelsfälle, nie die Texte selbst.

Regeln für jeden Unteragenten:
- Maßgeblich ist der deutsche Text, das Englische hilft beim Sinn. Natürlich und kurz formulieren, nicht Wort für Wort.
- Menü, Reiter und Knöpfe: ein bis zwei kurze Wörter, möglichst nicht länger als das Deutsche. Kein Punkt am Ende kurzer Beschriftungen.
- Unverändert bleiben `{platzhalter}`, `{{merge_tags}}`, HTML-Tags, Backticks, Links, Code, `\n` (als zwei Zeichen), Produktnamen (HyperLevel, Stripe, WhatsApp, DATEV …) sowie deutsche Paragrafen und Steuerkürzel (USt, § 19 UStG, GoBD).
- `{v0}`, `{v1}` stehen für eingesetzte Werte. Die Reihenfolge darf wechseln, jeder kommt genau so oft vor wie im Deutschen.
- `[plural]`: eine Zeile je Form, zum Beispiel `a757.one` und `a757.other`. Welche Formen die Sprache braucht, zeigt `check`.
- Listen kleingeschriebener Suchwörter als Suchwörter übersetzen, die Leute wirklich tippen.
- Beispielnamen, Beispielorte und Beispielpreise dürfen bleiben.

## 4. Prüfen
- `node i18n-work/kit.mjs check <lang>`, bis `missing: 0` und `marks: 0`. `german` listet Texte, die noch deutsch sind.
- Danach liest ein Unteragent (`sonnet`) `shell`, `core`, `login`, `dashboard`, `settings` und `deals` quer: gleiche Begriffe, Längen, Ton. Funde beheben.
- `node i18n-work/kit.mjs build <lang>` schreibt `i18n-work/<lang>/texts.json`.

## 5. Anleitungen
Alle Seiten in `docs/`, die es als `<name>.es.md` gibt, außer `handbook`: aus dem englischen `docs/<name>.md` nach `i18n-work/<lang>/docs/<name>.<lang>.md` übersetzen. Gleiche Überschriften in gleicher Zahl und Reihenfolge, Code und Links unverändert, Bezeichnungen der Oberfläche so wie in `texts.json`. `backoffice` und `werkstatt` mit `model: "opus"`, der Rest mit `sonnet`.

## 6. Abliefern
- Nach jedem größeren Block committen und auf den eigenen Branch pushen, nur Dateien unter `i18n-work/<lang>/` und die beiden gemeinsamen Dateien `kit.mjs` und `ANLEITUNG.md`. Betreff auf Englisch, zum Beispiel `i18n: Turkish texts, app part 2`.
- Kein Pull Request, kein Issue, kein Kommentar, kein Merge, nichts veröffentlichen. Keine Konnektoren benutzen (Mail, CRM, Kalender …).
- Nicht übersetzen: `server/services/legal-texts.ts`, `server/services/cloud-legal.ts`, die öffentlichen Webseiten.
- Schlussmeldung auf Deutsch, höchstens zehn Zeilen: Branch, Zahlen aus `check`, Zweifelsfälle, was fehlt.
