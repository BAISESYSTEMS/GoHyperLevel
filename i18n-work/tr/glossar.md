# Glossar Türkisch (`tr`)

Verbindlich für alle Texte unter `i18n-work/tr/`. Erst ganz lesen, dann übersetzen.

## 1. Anrede und Ton

- Anrede immer **siz**, nie „sen“. Sachlich, freundlich, kurz. Kein Amtsdeutsch, keine Ausrufe, wo im Deutschen keine stehen.
- Knöpfe, Menüpunkte und Kurzbefehle: Imperativ ohne „-in/-iniz“: Kaydet, Sil, Ekle, Düzenle, Oluştur, Gönder.
- Anweisungen in ganzen Sätzen: höfliche Form: „Soldan bir kişi seçin.“, „Şifrenizi girin.“ „Lütfen“ nur, wo es natürlich klingt.
- Rückfragen vor dem Löschen usw. im Passiv: „Not silinsin mi?“, „“{name}” silinsin mi?“, „Değişiklikler kaydedilsin mi?“
- Erfolgsmeldungen: „Kaydedildi“, „Kişi oluşturuldu“. Fehler: „Dosya okunamadı“, „Pano bulunamadı“, „Geçersiz tarih“.
- Beschriftungen in Satzschreibung: nur das erste Wort und Eigennamen groß („Yeni görev“, „Gelen kutusu“), kein Title Case, keine Versalien.
- „&“ in Beschriftungen wird „ve“ („Faturalar ve teklifler“).
- Beschreibungen von Workflow-Schritten: „Kişiye e-posta gönderir.“ Auslöser: „Yeni bir firma oluşturulduğunda tetiklenir.“

## 2. Schreibregeln

- **Endungen nie direkt an Platzhalter hängen** (`{name}'i`, `{v0}'da` sind verboten, die Vokalharmonie stimmt sonst nicht). Umbauen: Passiv („{name} silindi“), Doppelpunkt („Sil: {name}“, „Aç: {name}“) oder ein Wort dahinter („{name} hesabına bağlan“, „{v0} alanı eksik“, „{date} tarihinde“, „{n} kişiden {m} tanesi“).
- Nach Zahlen steht der Singular: „{n} gün“, „{n} kişi“. `one` und `other` sind deshalb meist gleich, trotzdem beide Zeilen schreiben.
- Prozentzeichen **vor** die Zahl: `{n} %` und `{n}%` werden `%{n}`, „50 %“ wird „%50“. Ausnahme: CSS, Code, Eingabe-Einheiten wie „Breite (%)“.
- Anführungszeichen “ … ” (nie „ … “). Apostroph gerade `'`: Stripe'ı, WhatsApp'ta.
- Gedankenstrich „ – “ sparsam; oft ist im Türkischen ein Komma, Doppelpunkt oder ein neuer Satz natürlicher. Auslassungspunkte so wie im Deutschen („…“, mit oder ohne Leerzeichen davor).
- Punkt am Ende nur, wenn der deutsche Text einen hat. Leerzeichen am Anfang und Ende eines Textes übernehmen.
- Zahlen: 1.000 und 1,5 wie im Deutschen. Datumsmuster TT.MM.JJJJ → GG.AA.YYYY, JJJJ-MM-TT → YYYY-AA-GG. „14 Uhr“ → „saat 14:00“.
- Abkürzungen: z. B. → örn. · usw. → vb. · d. h. → yani · bzw. → veya · ca. → yakl. · inkl. → dahil · max. → en fazla · mind. → en az · Min. → dk. · Std. → sa. · Sek. → sn. · T. → gün · Nr. → No · Mio. → Mn · Tsd. → B · St. → adet.
- Tasten: Strg → Ctrl, Umschalt → Shift, Entf → Delete, Leertaste → Boşluk, Pfeiltasten → ok tuşları. Enter, Esc, Alt bleiben.
- Schreibweisen: e-posta, web sitesi, yapay zeka (ohne â), kâr / kârlılık (mit â, sonst heißt es Schnee), hâlâ, webhook, pipeline'ı, ID.
- Pfade wie „Einstellungen → Kanäle“ mit genau den Beschriftungen aus diesem Glossar: „Ayarlar → Kanallar“.
- Beschriftungen fremder Programme (Google, Meta, Stripe-Dashboard …) so lassen, wie sie im Deutschen/Englischen dastehen, wenn sie englisch sind; deutsche Beschriftungen fremder Programme nach dem Englischen.
- Satzteile, die im Code um ein Eingabefeld oder einen Link herum stehen: Nachbarzeilen ansehen, notfalls mit `grep -rn "Text" web/src` die Stelle suchen, und so übersetzen, dass der zusammengesetzte türkische Satz stimmt.
- `{{contact.first_name|du}}` und ähnliche Merge-Tags bleiben Zeichen für Zeichen gleich, auch das „du“ darin.

Endungen an Eigennamen: HyperLevel'e/'i/'in/'de/'den · Stripe'a/'ı/'ın/'ta/'tan · WhatsApp'a/'ı/'ın/'ta/'tan · Google'a/'ı/'ın/'da/'dan · Gmail'e/'i/'in/'de/'den · Outlook'a/'u/'un/'ta/'tan · Microsoft'a/'u/'un/'ta/'tan · Facebook'a/'u/'un/'ta/'tan · Instagram'a/'ı/'ın/'da/'dan · Meta'ya/'yı/'nın/'da/'dan · YouTube'a/'u/'un/'da/'dan · Claude'a/'u/'un/'da/'dan · OpenAI'a/'ı/'ın/'da/'dan · Anthropic'e/'i/'in/'te/'ten · Twilio'ya/'yu/'nun/'da/'dan · DATEV'e/'i/'in/'de/'den · Zapier'e/'i/'in/'de/'den · GoHighLevel'e/'i/'in/'de/'den · HubSpot'a/'u/'un/'ta/'tan · Slack'e/'i/'in/'te/'ten · Notion'a/'ı/'ın/'da/'dan · GitHub'a/'ı/'ın/'da/'dan · PayPal'a/'ı/'ın/'da/'dan · Shopify'a/'ı/'ın/'da/'dan · API'ye/'yi/'nin/'de/'den · CSV'ye/'yi · PDF'e/'i · SMS'e/'i · IBAN'ı · URL'yi · CRM'e/'i.

## 3. Begriffe

| Deutsch | Türkisch | Hinweis |
| --- | --- | --- |
| Dashboard | Gösterge paneli | |
| Board, Boards | Pano, Panolar | „Zwischenablage“ heißt auch pano: „Panoya kopyalandı“ |
| Arbeitsfläche | Çalışma alanı | |
| Bericht, Berichte | Rapor, Raporlar | |
| Projekt | Proje | |
| Konversation(en) | Konuşma(lar) | |
| Anruf(e) | Çağrı(lar) | nicht „arama“, das ist die Suche. Verb „anrufen“ → ara |
| Kalender | Takvim | |
| Kontakt(e) | Kişi(ler) | „Kontaktformular“ → iletişim formu, „kontaktieren“ → iletişime geçmek |
| Firma, Firmen | Firma, Firmalar | |
| Objekt(e), Datensatz | Nesne(ler), Kayıt | eigenes Objekt → özel nesne |
| Opportunity, Deal | Fırsat | beide gleich; gewonnene Deals → kazanılan fırsatlar |
| Vertrieb, Verkauf | Satış | Vertriebler → satış temsilcisi |
| Aufgabe(n) | Görev(ler) | Unteraufgabe → alt görev |
| Zeiterfassung | Zaman takibi | |
| Umfrage(n) | Anket(ler) | |
| Kampagne(n) | Kampanya(lar) | |
| Automation(en) | Otomasyon(lar) | |
| Workflow(s) | İş akışı, İş akışları | |
| Auslöser / Aktion / Bedingung | Tetikleyici / İşlem / Koşul | |
| Formular(e) | Form(lar) | Einsendung → form gönderimi |
| Kurs(e) / Modul / Lektion | Kurs(lar) / Modül / Ders | Teilnehmer → katılımcı, Lernpfad → öğrenme yolu, Cohort → kohort |
| Rechnung(en) | Fatura(lar) | |
| Angebot(e) | Teklif(ler) | |
| Vertrag, Verträge | Sözleşme(ler) | |
| Produkt(e) | Ürün(ler) | |
| Bewertung(en) | Değerlendirme(ler) | Bewertung als Punktzahl → puan; Google-Rezension(en) → Google yorumu, yorumlar (so heißen sie bei Google) |
| Buchhaltung | Muhasebe | |
| Personal | Personel | Mitarbeiter → çalışan, als CRM-Nutzer: ekip üyesi |
| KI allein im Satz oder als Label | yapay zeka | „Die KI schreibt …“ → „Yapay zeka … yazar“ |
| KI- als Wortteil, „mit KI …“ | AI … | KI-Assistent → AI asistanı, KI-Agent → AI ajanı, KI-Anbieter → AI sağlayıcısı, KI-Modell → AI modeli, KI-Telefonagent → AI telefon ajanı, Mit KI erstellen → AI ile oluştur. Ausnahme: KI-Studio → Yapay zeka stüdyosu (AI Studio ist ein anderer Bereich und bleibt AI Studio) |
| Agent (KI) | Ajan | Support-Mensch → temsilci |
| Werkstatt | Atölye | |
| Marktplatz | Pazaryeri | |
| Umzug (Daten aus anderem CRM) | Veri taşıma | umziehen → taşımak |
| Akademie | Akademi | Handbuch → El kitabı, Tour → Tur, Kapitel → Bölüm, Übungs-Firma → Alıştırma firması |
| Papierkorb | Çöp kutusu | |
| Einstellungen | Ayarlar | |
| Integration(en) | Entegrasyon(lar) | |
| Einrichtung / einrichten | Kurulum / Kur | „Kalender einrichten“ auch: Takvimi ayarla |
| Posteingang / Postfach | Gelen kutusu / Posta kutusu | |
| Nachricht(en) | Mesaj(lar) | |
| Termin(e) | Randevu(lar) | Kalender-Ereignis → etkinlik, Kurs-Sitzung → oturum; buchen → randevu almak; Buchungsseite → randevu sayfası |
| Agentur | Ajans | |
| Sub-Account(s) | Alt hesap(lar) | |
| Mitglied(er) | Üye(ler) | |
| Vorlage(n) | Şablon(lar) | |
| Entwurf, Entwürfe | Taslak, Taslaklar | |
| Speichern | Kaydet | |
| Abbrechen (Dialog) | Vazgeç | laufenden Vorgang abbrechen, Termin/Abo absagen, stornieren → İptal et |
| Löschen | Sil | Entfernen → Kaldır |
| Bearbeiten | Düzenle | |
| Hinzufügen | Ekle | |
| Erstellen, Anlegen | Oluştur | |
| Suchen | Ara | Suche → Arama |
| Filter | Filtre, Filtreler | filtern → filtrele |
| Sprache | Dil | |
| Aktiv / Inaktiv | Aktif / Pasif | aktivieren → etkinleştir, deaktivieren → devre dışı bırak, einschalten → aç, ausschalten → kapat, an/aus → açık/kapalı |
| Offen | Açık | |
| Erledigt | Tamamlandı | Ticket: çözüldü |
| Überfällig | Gecikmiş | |
| Gewonnen / Verloren / Aufgegeben | Kazanıldı / Kaybedildi / Vazgeçildi | |
| Lead(s) | Müşteri adayı, Müşteri adayları | in Zusammensetzungen „aday“: Lead-Scoring → Aday puanlama, Lead-Score → aday puanı, Lead-Quelle → aday kaynağı |
| Kunde(n) | Müşteri(ler) | |
| Pipeline(s) | Pipeline, Pipeline'lar | bleibt; pipeline'ı/'a/'da |
| Stufe, Phase | Aşama | Tarif-/Preisstufe → kademe, Level → seviye |
| Tag(s) (Schlagwort) | Etiket(ler) | Tag(e) als Zeit → gün |
| Notiz(en) | Not(lar) | |
| Anhang, Anhänge | Ek, Ekler | |
| Zahlung(en) | Ödeme(ler) | |
| Lastschrift | Doğrudan borçlandırma | SEPA-Mandat → SEPA talimatı, Einzug → tahsilat, Rücklastschrift → iade edilen borçlandırma, Gläubiger-ID → alacaklı kimliği (Gläubiger-ID), Vorabankündigung → ön bildirim |
| Mahnung / Mahnwesen | İhtar / İhtar takibi | Zahlungserinnerung → ödeme hatırlatması, Mahnstufe → ihtar seviyesi, Mahngebühr → ihtar ücreti |
| Steuer | Vergi | Umsatzsteuer, Mehrwertsteuer, MwSt. → KDV; Vorsteuer → indirilecek KDV; das Kürzel USt bleibt (USt-IdNr., USt), ebenso § 19 UStG, GoBD, EÜR, DATEV, SKR03 |
| Umsatz | Ciro | Einnahmen → gelir, Ausgaben → gider, Gewinn → kâr, Verlust → zarar, Kosten → maliyet |
| Gutschein | Hediye kartı | Gutscheincode, Coupon → kupon kodu; Rabatt → indirim |
| Schlüssel (API) | Anahtar | API-Schlüssel → API anahtarı |
| Verbindung | Bağlantı | verbinden → bağla, trennen → bağlantıyı kes, verbunden → bağlı |
| Link | Link | nicht „bağlantı“, das ist die Verbindung: linki kopyala, ödeme linki |
| Benachrichtigung | Bildirim | |
| Berechtigung, Rechte | Yetki, Yetkiler | Browser-/Handy-Erlaubnis → izin |
| Rolle | Rol | |
| Team | Ekip | |
| Standort | Konum | |
| Einwilligung | Rıza | Marketing-Einwilligung → pazarlama izni, Double-Opt-in → çift onay (double opt-in) |
| Auftragsverarbeitung | Veri işleme | AVV / AV-Vertrag → veri işleme sözleşmesi (AVV), Verantwortlicher → veri sorumlusu, Auftragsverarbeiter → veri işleyen; DSGVO → GDPR |

## 4. Weitere Begriffe

- **Technik:** Schnittstelle → API (nicht arayüz, das ist die Oberfläche)
- **Oberfläche:** Bereich → bölüm · Feld → alan · Reiter → sekme · Kachel → kutucuk · Karte → kart (Landkarte: harita) · Spalte → sütun · Zeile → satır · Seitenleiste → kenar çubuğu · Kopfzeile/Fußzeile → üst bilgi/alt bilgi · Button → buton · Haken → onay kutusu · Symbol → simge · Ansicht, Darstellung → görünüm · Auswahl → seçim · Eigenschaft → özellik · Verknüpfung (Datensätze) → ilişki · Platzhalter → yer tutucu · Protokoll → işlem günlüğü · Verlauf → geçmiş · Übersicht → genel bakış · Zusammenfassung → özet · Auswertung → analiz · Kennzahl → metrik · Diagramm → grafik · Trichter, Funnel → huni · Bild → görsel · Datei → dosya · Mediathek → medya kütüphanesi · Ordner → klasör · hochladen → yükle · herunterladen → indir · klicken → tıklamak · tippen (Handy) → dokunmak · ziehen → sürüklemek.
- **Konto:** Konto → hesap · Login, Anmeldung → giriş · anmelden → giriş yap · abmelden → çıkış yap · registrieren → kaydol · Passwort → şifre · Zwei-Faktor-Login → iki faktörlü giriş · Passkey → geçiş anahtarı · Authenticator-App → kimlik doğrulama uygulaması · Backup-Code → yedek kod · Backup → yedek · Benutzer, Nutzer → kullanıcı · Admin → yönetici · Einladung → davet · Gerät → cihaz · Handy → cep telefonu, telefon · hinterlegt → kayıtlı, kaydedildi · freischalten → erişime açmak.
- **Menschen:** Zuständig, Verantwortlich → sorumlu · zuweisen → ata · Erwähnung → bahsetme · Freigabe, Genehmigung → onay (Teilen: paylaşım) · Wunsch → istek · Wunschliste → istek listesi · Meldung (Feedback) → geri bildirim · Fehler melden → hata bildir · Frist → son tarih.
- **Service:** Ticket → destek talebi (eng: talep) · Thread → ileti dizisi · Wissensdatenbank → bilgi bankası · Hilfe-Center → yardım merkezi · Textbaustein → hazır yanıt · SLA → SLA · Service, Support → destek.
- **Marketing:** Newsletter → bülten · Zielgruppe → hedef kitle · Betreff → konu · Absender/Empfänger → gönderen/alıcı · Zustellung → teslimat · Öffnungsrate/Klickrate → açılma oranı/tıklama oranı · abmelden (Newsletter) → abonelikten çık · Nicht stören → rahatsız etmeyin · Zählpixel → izleme pikseli · Landingpage → açılış sayfası · Beitrag, Post → gönderi · Blog-Beitrag → blog yazısı · Anzeigen → reklamlar · Attribution → ilişkilendirme · Sequenz → dizi · Snapshot → snapshot · Social Planner, Canvas, Wiki, Office bleiben.
- **Telefon:** Telefonie → telefon sistemi · Browser-Telefon → tarayıcı telefonu · Voicemail → sesli mesaj · Aufzeichnung → kayıt · verpasster Anruf → cevapsız çağrı · weiterleiten → yönlendir · Rückruf → geri arama · Leitfaden → görüşme senaryosu · Rufnummer → telefon numarası.
- **Handel und Geld:** Bestellung → sipariş · Warenkorb → sepet · Kasse → ödeme sayfası · Versand (Ware) → kargo · Lieferant → tedarikçi · Lager → stok, depo · Einkauf → satın alma · Abo → abonelik · Tarif → paket · Testphase → deneme süresi · Rate → taksit · Anzahlung → ön ödeme · Provision → komisyon · Affiliate → satış ortağı · Position (Rechnung) → kalem · Gutschrift → alacak dekontu · Stornorechnung → iptal faturası · festschreiben → kesinleştir · Zahlungsziel → ödeme vadesi · fällig → vadesi gelen, Fälligkeit → vade · Überweisung → havale · Kontoauszug → hesap ekstresi · Beleg → belge · Buchung (Buchhaltung) → muhasebe kaydı · Kontenrahmen → hesap planı · Abschreibung → amortisman · Bilanz → bilanço · GuV → kâr-zarar tablosu · Finanzamt → vergi dairesi · Kleinunternehmer → küçük işletme · brutto/netto → brüt/net.
- **Personal:** Abwesenheit → izin · Urlaub → yıllık izin · abwesend → izinli · Krankmeldung → hastalık bildirimi · Gehalt → maaş · Lohnabrechnung → bordro · Schicht → vardiya · Bewerber → başvuran · Stelle → pozisyon · Arbeitszeit → çalışma süresi · Spesen → masraf.
- **Technik:** Server → sunucu · Browser → tarayıcı · Datenbank → veritabanı · Domain → alan adı · abgleichen, synchronisieren → senkronize et · importieren/exportieren → içe aktar/dışa aktar · Regel → kural · Zeitplan → zamanlama · Probelauf → deneme · MCP-Server → MCP sunucusu · Aufruf (Seite) → görüntülenme, (API) → çağrı · Betreiber → işletici.
- **KI und Handy:** Prompt → prompt · Seed → seed · Companion → Companion (Name) · Check-in → check-in · iPhone-Menüs heißen wie bei Apple auf Türkisch: Teilen → Paylaş, „Zum Home-Bildschirm“ → “Ana Ekrana Ekle”, „Als Web-App öffnen“ → “Web Uygulaması Olarak Aç”, „Hinzufügen“ → “Ekle”, Einstellungen → Mitteilungen = Ayarlar → Bildirimler.
- **Kurse und Community:** Aufgabe (im Kurs) → ödev · Einreichung → teslim · Teilnehmer → katılımcı · Stufe → kademe · Abzeichen → rozet · Challenge → meydan okuma · Live-Call → canlı görüşme.
- **Aufgaben:** Fällig/Fälligkeit einer Aufgabe → son tarih (bei Rechnungen: vade).
- **Lager:** Artikel → stok kalemi · Artikelnummer → stok kodu · Hauptartikel → ana kalem · Mindestbestand → asgari stok · Lagerort → depo · Wareneingang/Warenausgang → stok girişi/stok çıkışı.
- **Rechnung und Steuer:** Abschlagsrechnung → ara fatura · Schlussrechnung → nihai fatura · Anzahlungsrechnung → ön ödeme faturası · steuerfrei → KDV'den istisna · innergemeinschaftliche Lieferung → AB içi teslim · USt-Voranmeldung → KDV ön beyannamesi (UStVA) · Beraternummer/Mandantennummer → danışman numarası/müşteri numarası · Rückruf (Lastschrift) → geri çağırma · Ratenzahlung ausgefallen → taksitli ödeme aksadı.
- **Recht:** AGB → genel şartlar (AGB) · Rechtstexte → yasal metinler · Cookie-Banner → çerez bandı · Einwilligung widerrufen → rızayı geri çekmek, Widerrufsrecht → cayma hakkı, Schlüssel oder Link widerrufen → iptal et · Altbestand → eski kayıtlar.
- **Werkstatt:** Auftrag → talep · Berechtigung → yetki · Sicherheitsprüfung → güvenlik incelemesi (Captcha: güvenlik kontrolü) · Bau → yapım · Stufe → seviye · Spezifikation → tanım · Mindest-Modell → en düşük model.
- **Menschen, Ergänzung:** Personalbüro → insan kaynakları · Kursleitung → eğitmen · Gastgeber → görüşme sahibi (Zoom: toplantı sahibi) · Bearbeiter → sorumlu.

## 5. Feste Kurztexte

Links der deutsche Text (Groß- und Kleinschreibung zählt), rechts die feste Übersetzung. Mehrere Möglichkeiten sind mit ` / ` getrennt, der Sinn steht in eckigen Klammern.

```
Dashboard = Gösterge paneli
Boards = Panolar
Board = Pano
Arbeitsfläche = Çalışma alanı
Berichte = Raporlar
Bericht = Rapor
Projekt = Proje
Projekte = Projeler
Konversationen = Konuşmalar
Anrufe = Çağrılar
Anruf = Çağrı
Kalender = Takvim / Takvimler [mehrere]
Kontakte = Kişiler
Kontakt = Kişi
Firmen = Firmalar
Firma = Firma
Objekte = Nesneler
Opportunities = Fırsatlar
Opportunity = Fırsat
Deals = Fırsatlar
Deal = Fırsat
Vertrieb = Satış
Aufgaben = Görevler
Aufgabe = Görev
Projektplanung = Proje planlama
Zeiterfassung = Zaman takibi
Canvas = Canvas
Wiki = Wiki
Office = Office
Team-Chat = Ekip sohbeti
Tickets = Destek talepleri
Ticket = Destek talebi
Wissensdatenbank = Bilgi bankası
Umfragen = Anketler
Kampagnen = Kampanyalar
Kampagne = Kampanya
Automationen = Otomasyonlar
Automation = Otomasyon
Workflow = İş akışı
Workflows = İş akışları
Social Planner = Social Planner
Video-Studio = Video stüdyosu
KI-Studio = Yapay zeka stüdyosu
AI Studio = AI Studio
Attribution = İlişkilendirme
Anzeigen = Reklamlar [Ads] / Göster [Show]
Lead-Scoring = Aday puanlama
Webinare = Webinarlar
Webinar = Webinar
Kommentar-zu-DM = Yorumdan DM'e
Funnels & Websites = Huniler ve siteler
Websites & Funnels = Siteler ve huniler
Funnel = Huni
Formulare & Umfragen = Formlar ve anketler
Formulare = Formlar
Formular = Form
Kurse = Kurslar
Kurs = Kurs
Quiz & Zertifikate = Quiz ve sertifikalar
Community = Topluluk
Rechnungen & Angebote = Faturalar ve teklifler
Rechnungen = Faturalar
Rechnung = Fatura
Angebote = Teklifler
Angebot = Teklif
Verträge = Sözleşmeler
Produkte = Ürünler
Produkt = Ürün
Ratenzahlung = Taksitli ödeme
Mahnwesen = İhtar takibi
SEPA-Lastschrift = SEPA doğrudan borçlandırma
Online-Shop = Online mağaza
Gutscheine = Hediye kartları
Gutschein = Hediye kartı
Affiliates = Satış ortakları
Gewinnrechner = Kâr hesaplayıcı
Rentabilität = Kârlılık
Bewertungen = Değerlendirmeler
Bewertung = Değerlendirme / Puan [Punktzahl] / Değerleme [Firmenwert]
Buchhaltung = Muhasebe
Lager & Einkauf = Stok ve satın alma
Personal = Personel
KI-Agenten = AI ajanları
KI-Agent = AI ajanı
Werkstatt = Atölye
Marktplatz = Pazaryeri
Apps = Uygulamalar
App = Uygulama
Umzug = Veri taşıma
Akademie = Akademi
Papierkorb = Çöp kutusu
Einstellungen = Ayarlar
Service = Destek
Support = Destek
Marketing = Pazarlama
Seiten = Sayfalar
Seite = Sayfa
Umsatz = Ciro
Back-Office = Back office
E-Mail & SMS = E-posta ve SMS
E-Mail-Zustellung = E-posta teslimatı
Kanäle = Kanallar
Kanal = Kanal
Alle Kanäle = Tüm kanallar
Weitere Kanäle = Diğer kanallar
Telefonie = Telefon sistemi
Stripe & Zahlungen = Stripe ve ödemeler
Live-Chat = Canlı sohbet
Website-Chat = Site sohbeti
KI-Assistent = AI asistanı
KI-Assistent einrichten = AI asistanını kur
KI-Werkzeuge = AI araçları
KI-Anbieter (BYOK) = AI sağlayıcıları (BYOK)
KI-Anbieter = AI sağlayıcıları / AI sağlayıcısı [einer]
KI-Telefonagent = AI telefon ajanı
KI-Bild = AI görseli
KI-Bild generieren = AI görseli oluştur
Mit KI erstellen = AI ile oluştur
KI = Yapay zeka
Team-Posteingang = Ekip gelen kutusu
Felder & Tags = Alanlar ve etiketler
Custom Values = Özel değerler
Einwilligung & Recht = Rıza ve hukuk
Einwilligung = Rıza
API & Webhooks = API ve webhook'lar
API & MCP = API ve MCP
Webhooks = Webhook'lar
Stimme = Ses / Oy [Abstimmung]
Stimmen = Oylar / Sesler [Stimme eines Menschen]
Gedächtnis = Bellek
Import = İçe aktarma
Export = Dışa aktarma
Team = Ekip
Sub-Accounts = Alt hesaplar
Sub-Account = Alt hesap
Dieser Sub-Account = Bu alt hesap
Ziel-Sub-Account = Hedef alt hesap
Cloud-Konto = Bulut hesabı
Abo & Rechnung = Abonelik ve fatura
Darstellung = Görünüm / Gösterim [Diagrammart]
Mein Konto = Hesabım
Konto = Hesap
Konto: = Hesap:
Agentur = Ajans
Agentur → Integrationen = Ajans → Entegrasyonlar
Integrationen = Entegrasyonlar
Integration = Entegrasyon
Direkt-Verbindungen = Doğrudan bağlantılar
Verbindungen = Bağlantılar
Verbindung = Bağlantı
Entwickler = Geliştirici
Kunden = Müşteriler
Kunde = Müşteri
Neuer Kunde = Yeni müşteri
Standard = Varsayılan [Default] / Standart [Standard]
E-Mail = E-posta
E-Mails = E-postalar
E-Mail/SMS = E-posta/SMS
E-Mail-Versand = E-posta gönderimi
SMS-Versand = SMS gönderimi
Support-E-Mail = Destek e-postası
Fehler = Hata / Hatalar [mehrere]
Fehler {status} = Hata {status}
Art = Tür
Typ = Tür
Name = Ad / Ad soyad [Person, ganzer Name]
Name (optional) = Ad (isteğe bağlı)
Name oder E-Mail = Ad veya e-posta
Text = Metin
Text (optional) = Metin (isteğe bağlı)
Aktiv = Aktif
aktiv = aktif
inaktiv = pasif
Vorname = Ad
Nachname = Soyad
Firmenname = Firma adı
Vorschau = Önizleme
Wert = Değer
Werte = Değerler
Offen = Açık
offen = açık
Offen: = Açık:
Betreff = Konu
Antworten = Yanıtla [Reply] / Yanıtlar [Replies, Answers]
Antwort = Yanıt
Adresse = Adres
Vorlagen = Şablonlar
Vorlage = Şablon
Ort = Şehir [City] / Yer [Venue]
Stadt = Şehir
PLZ = Posta kodu
Land = Ülke
Bundesland = Eyalet
Straße = Cadde/sokak
Straße und Hausnummer = Cadde/sokak ve numara
API-Schlüssel = API anahtarı / API anahtarları [API keys]
Schlüssel = Anahtar / Anahtarlar [Keys]
Agentur-Schlüssel = Ajans anahtarı / Ajans anahtarları [mehrere]
Tag = Etiket [Tag] / Gün [Day]
Tags = Etiketler
Gespeichert = Kaydedildi
Gespeichert ✓ = Kaydedildi ✓
Verwerfen = Sil [Entwurf, Änderungen] / Geçersiz kıl [Rechnungsentwurf, Angebot] / Reddet [Vorschlag] / Yok say [Hinweis, Beleg]
Hinzufügen = Ekle
Verlauf = Geçmiş / Renk geçişi [Farbe] / Yönlendirme [Routing]
Ablehnen = Reddet
Abgelehnt = Reddedildi
abgelehnt = reddedildi
Übernehmen = Uygula
Übernommen = Uygulandı
verbunden = bağlı
nicht verbunden = bağlı değil
Verbunden = Bağlı / Bağlandı [gerade passiert]
Nicht verbunden = Bağlı değil
Verbinden = Bağla
Neu verbinden = Yeniden bağla
neu verbinden = yeniden bağla
Verbinden fehlgeschlagen = Bağlanamadı
Verbindung testen = Bağlantıyı test et
Trennen = Bağlantıyı kes
Getrennt = Bağlantı kesildi
Mit Google verbinden = Google ile bağlan
Termine = Randevular / Etkinlikler [Events] / Oturumlar [Sessions]
Termin = Randevu / Oturum [Session]
Termin gebucht = Randevu alındı
Termin abgesagt = Randevu iptal edildi
Termin verschoben = Randevu yeniden planlandı
Keine Termine. = Randevu yok.
Telefon = Telefon
Handy = Cep telefonu
Speichern = Kaydet
Speichern & testen = Kaydet ve test et
Einstellungen speichern = Ayarları kaydet
Einstellungen gespeichert = Ayarlar kaydedildi
Änderungen speichern = Değişiklikleri kaydet
Ungespeicherte Änderungen = Kaydedilmemiş değişiklikler
Ungespeicherte Änderungen verwerfen? = Kaydedilmemiş değişiklikler silinsin mi?
Entwurf speichern = Taslağı kaydet
Als Entwurf speichern = Taslak olarak kaydet
Als Entwurf anlegen = Taslak olarak oluştur
Entwurf gespeichert = Taslak kaydedildi
Entwurf erstellen = Taslak oluştur
Entwurf löschen? = Taslak silinsin mi?
Vorlage gespeichert = Şablon kaydedildi
Notiz speichern = Notu kaydet
Notiz gespeichert = Not kaydedildi
Speichert … = Kaydediliyor …
Status = Durum
Neuer Status = Yeni durum
Alle Status = Tüm durumlar
Ansehen = Görüntüle / İzle [Video]
Ansicht = Görünüm
Entwurf = Taslak
Entwürfe = Taslaklar
Jahr = Yıl
Monat = Ay
Monate = Ay
Woche = Hafta
Tage = Gün
Stunden = Saat
Std. = sa.
Min. = dk.
{n} Min. = {n} dk.
Quartal = Çeyrek
7 Tage = 7 gün
30 Tage = 30 gün
90 Tage = 90 gün
1 Stunde = 1 saat
1 Jahr = 1 yıl
Heute = Bugün
Gestern = Dün
Morgen = Yarın
Diese Woche = Bu hafta
Dieser Monat = Bu ay
Letzter Monat = Geçen ay
Letztes Jahr = Geçen yıl
Letzte 7 Tage = Son 7 gün
Letzte 30 Tage = Son 30 gün
Letzte 90 Tage = Son 90 gün
Gesamter Zeitraum = Tüm zamanlar
Zeitraum = Dönem
Zeitpunkt = Zaman
Uhrzeit = Saat
Zeit = Zaman / Süre [Dauer]
Zeitzone = Saat dilimi
Datum = Tarih
Dauer = Süre
Beginn = Başlangıç
Ende = Bitiş
Start = Başlangıç / Ana sayfa [Home]
Mo = Pzt
Di = Sal
Mi = Çar
Do = Per
Fr = Cum
Sa = Cmt
So = Paz
Montag = Pazartesi
Dienstag = Salı
Mittwoch = Çarşamba
Donnerstag = Perşembe
Freitag = Cuma
Samstag = Cumartesi
Sonntag = Pazar
Wochentage = Haftanın günleri
täglich = günlük
wöchentlich = haftalık
monatlich = aylık
jährlich = yıllık
Täglich = Günlük
Wöchentlich = Haftalık
Monatlich = Aylık
Jährlich = Yıllık
einmalig = tek seferlik
Wiederkehrend = Yinelenen
Ergebnis = Sonuç
läuft = çalışıyor / sürüyor [in progress]
Läuft = Çalışıyor / Sürüyor [in progress]
Läuft … = Çalışıyor …
Stufe = Aşama / Kademe [Tier] / Seviye [Level]
Stufen = Aşamalar / Kademeler [Tiers] / Seviyeler [Levels]
Neue Stufe = Yeni aşama / Yeni kademe [Tier]
Phase = Aşama
Veröffentlichen = Yayınla
Veröffentlicht = Yayınlandı
Jetzt veröffentlichen = Şimdi yayınla
Sofort veröffentlichen = Hemen yayınla
Sonstiges = Diğer
Löschen = Sil
Löschen? = Silinsin mi?
Endgültig löschen = Kalıcı olarak sil
Gelöscht = Silindi
„{name}“ löschen? = “{name}” silinsin mi?
{name} löschen = Sil: {name}
{name} entfernen = Kaldır: {name}
{label} entfernen = Kaldır: {label}
{name} öffnen = Aç: {name}
Vorlage „{name}“ löschen? = “{name}” şablonu silinsin mi?
Notiz löschen = Notu sil
Notiz löschen? = Not silinsin mi?
Kommentar löschen? = Yorum silinsin mi?
Ziel = Hedef
Live = Canlı / Yayında [Projekt, Seite]
Erledigt = Tamamlandı / Çözüldü [Ticket] / Çöz [Resolve]
erledigt = tamamlandı / çözüldü [Ticket]
Fertig = Bitti / Tamamlandı [Zustand]
fertig = bitti / tamamlandı [Zustand]
Titel = Başlık
Titel (optional) = Başlık (isteğe bağlı)
Überschrift = Başlık
Überschrift (optional) = Başlık (isteğe bağlı)
Feld = Alan
Felder = Alanlar
Kontaktfeld = Kişi alanı
Eigene Felder = Özel alanlar
Pflichtfeld = Zorunlu alan
Feld: {label} = Alan: {label}
Eigenes Feld: {label} = Özel alan: {label}
Kategorie = Kategori
Kategorien = Kategoriler
Ohne Kategorie = Kategorisiz
Geändert = Değiştirildi
geändert = değiştirildi
Ändern = Değiştir
ändern = değiştir
Änderung = Değişiklik
Aktualisieren = Yenile [Refresh] / Güncelle [Update]
Aktualisiert = Güncellendi
aktuell = güncel
Gesendet = Gönderildi
gesendet = gönderildi
Senden = Gönder
Jetzt senden = Şimdi gönder
Erneut senden = Yeniden gönder
Per E-Mail senden = E-postayla gönder
Nicht gesendet: {error} = Gönderilmedi: {error}
Punkte = Puan [Points] / Noktalar [Dots] / Maddeler [items]
Prüfen = Kontrol et / İncele [Review]
Jetzt prüfen = Şimdi kontrol et
Erneut prüfen = Yeniden kontrol et
Prüfe … = Kontrol ediliyor …
Geprüft = Kontrol edildi
Anbieter = Sağlayıcı
Pausiert = Duraklatıldı
pausiert = duraklatıldı
Pausieren = Duraklat
Fortsetzen = Devam et
Anzahl = Sayı / Adet [Quantity]
Menge = Miktar
Zahl = Sayı
Zahlen = Sayılar
Nummer = Numara
Nr. = No
Wann = Ne zaman
Wer = Kim
Wie = Nasıl
Zuständig = Sorumlu
Verantwortlich = Sorumlu
Zuweisen = Ata
Zugewiesen = Atandı
Zugewiesen an = Atanan kişi
Nicht zugewiesen = Atanmadı
Niemand = Kimse
Automatisch = Otomatik
automatisch = otomatik
Manuell = Elle
Von Hand = Elle
von Hand = elle
Hinweis = Not
Hinweis (optional) = Not (isteğe bağlı)
Warnung = Uyarı
Info = Bilgi
Datei = Dosya
Datei wählen = Dosya seç
Datei hochladen = Dosya yükle
Datei anhängen = Dosya ekle
Datei konnte nicht gelesen werden = Dosya okunamadı
Datei größer als 8 MB = Dosya 8 MB'tan büyük
Ordner = Klasör
Dokumente = Belgeler
Dokument = Belge
Bild = Görsel
Bilder = Görseller
Bild hochladen = Görsel yükle
Bild entfernen = Görseli kaldır
Titelbild = Kapak görseli
Fällig am = Son tarih [Aufgabe] / Vade tarihi [Rechnung]
Fällig = Son tarih [Aufgabe] / Vade [Rechnung]
Fälligkeit = Vade
Überfällig = Gecikmiş
überfällig = gecikmiş
Überfällige Rechnungen = Gecikmiş faturalar
Zahlung = Ödeme
Zahlungen = Ödemeler
Zahlung offen = Ödeme bekliyor
Zahlung fehlgeschlagen = Ödeme başarısız
Zahlung erfassen = Ödeme kaydet
Bezahlt = Ödendi
bezahlt = ödendi
Bezahlt am = Ödeme tarihi
Erstattet = İade edildi
Betrag = Tutar
Betrag (€) = Tutar (€)
Preis = Fiyat
Preise = Fiyatlar
Preis netto (€) = Net fiyat (€)
Netto = Net
Rabatt = İndirim
Währung = Para birimi
Budget = Bütçe
Kosten = Maliyet
Umsatzsteuer = KDV
Überweisung = Havale
Rechnungsdatum = Fatura tarihi
Umsatz netto = Net ciro
Abrechnung = Faturalandırma / Bordro [Payslip]
Tarif = Paket
Dein Tarif = Paketiniz
Testphase = Deneme süresi
Abo = Abonelik
Kauf = Satın alma
Käufe = Satın almalar
Bestellung = Sipariş
Lieferant = Tedarikçi
Einheit = Birim
Position = Kalem [Rechnung] / Konum [Platz]
Positionen = Kalemler
Gutschrift = Alacak dekontu
Provision = Komisyon
Provisionen = Komisyonlar
kostenlos = ücretsiz
Gültig bis = Geçerlilik sonu
Neu = Yeni
neu = yeni
{n} neu = {n} yeni
Alle = Tümü
Alle wählen = Tümünü seç
Auswahl = Seçim
Auswahl aufheben = Seçimi kaldır
Wählen = Seç / Ara [Dial]
– wählen – = – seçin –
wählen… = seçin…
– keine – = – yok –
– keins – = – yok –
Keine = Yok
keine = yok
Entfernt = Kaldırıldı
entfernt = kaldırıldı
Entfernen = Kaldır
Zeile = Satır
Zeile entfernen = Satırı kaldır
+ Zeile = + Satır
Regel entfernen = Kuralı kaldır
Antwort entfernen = Yanıtı kaldır
Aus = Kapalı
aus = kapalı
an = açık
Einschalten = Aç
Ausschalten = Kapat
Ausgeschaltet = Kapatıldı
Aktivieren = Etkinleştir
Deaktivieren = Devre dışı bırak
Widerrufen = İptal et [Revoke] / İptal edildi [Revoked] / Geri çekildi [Einwilligung]
Sprache = Dil / Konuşma [Speech] / Ses [Voice]
Deutsch = Almanca
Englisch = İngilizce
Spanisch = İspanyolca
Französisch = Fransızca
Italienisch = İtalyanca
Niederländisch = Felemenkçe
Polnisch = Lehçe
Türkisch = Türkçe
Quelle = Kaynak
Herkunft = Kaynak
Kommentare = Yorumlar
Kommentar = Yorum
Kommentieren = Yorum yap
Liste = Liste
Zurück zur Liste = Listeye dön
Smart List = Akıllı liste
Smart Lists = Akıllı listeler
Checkliste = Kontrol listesi
Tabelle = Tablo / E-tablo [Spreadsheet]
Bezeichnung = Ad / Açıklama [Rechnungsposition]
Beschreibung = Açıklama
Beschreibung (optional) = Açıklama (isteğe bağlı)
Kurzbeschreibung = Kısa açıklama
Beschriftung = Yazı
Protokoll = İşlem günlüğü
Lädt … = Yükleniyor …
Lädt… = Yükleniyor…
Lädt hoch… = Yükleniyor…
Lädt hoch … = Yükleniyor …
Rolle = Rol
Rechte = Yetkiler
Zugriff = Erişim
Zugriff auf = Erişim
Zugang = Erişim
Person = Kişi
Personen = Kişiler
Teilnehmer = Katılımcılar / Katılımcı [einer]
Mitglied = Üye
Mitglieder = Üyeler
Mitarbeiter = Çalışanlar / Çalışan [einer] / Ekip üyesi [CRM-Nutzer]
Nutzer = Kullanıcılar / Kullanıcı [einer]
Nachricht = Mesaj
Nachrichten = Mesajlar
Ungelesene Nachrichten = Okunmamış mesajlar
Posteingang = Gelen kutusu
Notizen = Notlar
Notiz = Not
Notiz (optional) = Not (isteğe bağlı)
Interne Notiz = Dahili not
Pipeline = Pipeline
Pipelines = Pipeline'lar
Importieren = İçe aktar
Importiert = İçe aktarıldı
Exportieren = Dışa aktar
CSV exportieren = CSV dışa aktar
Website = Web sitesi
Webseite = Web sitesi
Landingpage = Açılış sayfası
Startseite = Ana sayfa
Seite öffnen = Sayfayı aç
fehlgeschlagen = başarısız
Fehlgeschlagen = Başarısız
Nach oben = Yukarı taşı
Nach unten = Aşağı taşı
Hoch = Yüksek [High] / Yukarı [Up]
hoch = yüksek [high] / yukarı [up]
Mittel = Orta
mittel = orta
Niedrig = Düşük
niedrig = düşük
Normal = Normal
Dringend = Acil
Kritisch = Kritik
Priorität = Öncelik
Link = Link
Links = Linkler [Links] / Sol [Left]
Rechts = Sağ
Mitte = Orta
Link kopieren = Linki kopyala
Link erstellen = Link oluştur
Link erstellt = Link oluşturuldu
Video-Link = Video linki
Frage = Soru
Fragen = Sorular [Questions] / Sor [Ask]
Frage stellen = Soru sor
Filter = Filtre / Filtreler [Filters]
Video = Video
Zurücksetzen = Sıfırla
Gruppe = Grup
Gruppen = Gruplar
Neue Gruppe = Yeni grup
Gruppieren nach = Gruplama
Übersicht = Genel bakış
Auswertung = Analiz
Statistik = İstatistikler
Kennzahl = Metrik
Kennzahlen = Metrikler
Verteilung = Dağılım
Durchschnitt = Ortalama
Summe = Toplam
Gesamt = Toplam
Prozent = Yüzde
Fortschritt = İlerleme
Ja = Evet
Nein = Hayır
ja = evet
nein = hayır
und = ve
oder = veya
Wenn = Eğer
Geburtstag = Doğum günü / Doğum tarihi [Datum]
Zusammenfassung = Özet
Duplizieren = Çoğalt
Kopieren = Kopyala
Einfügen = Ekle [Insert] / Yapıştır [Paste]
Umbenennen = Yeniden adlandır
Umbenannt = Yeniden adlandırıldı
Code = Kod
Gewonnen = Kazanıldı
Verloren = Kaybedildi
Aufgegeben = Vazgeçildi
Verlustgrund = Kayıp nedeni
Gewonnene Deals = Kazanılan fırsatlar
Gewonnener Umsatz = Kazanılan ciro
Offene Deals = Açık fırsatlar
Alle Deals = Tüm fırsatlar
Alle Kontakte = Tüm kişiler
Alle Projekte = Tüm projeler
Alle Aufgaben = Tüm görevler
Alle Bereiche = Tüm bölümler
Erwarteter Abschluss = Beklenen kapanış
Lead = Müşteri adayı
Leads = Müşteri adayları
Neue Leads = Yeni müşteri adayları
Modell = Model
Modell (optional) = Model (isteğe bağlı)
Spalten = Sütunlar
Freigeben = Onayla / Serbest bırak [Release]
Freigegeben = Onaylandı
freigegeben = onaylandı
Freigabe = Onay / Paylaşım [Sharing]
Freigaben = Onaylar / Paylaşım ayarları [Sharing]
Wartet auf Freigabe = Onay bekliyor
wartet auf Freigabe = onay bekliyor
Wartet = Bekliyor
wartet = bekliyor / sırada [queued]
Warten = Bekle / Bekleniyor [Zustand]
Bestätigen = Onayla
Bestätigt = Onaylandı
bestätigt = onaylandı / doğrulandı [verified]
Bestätigung = Onay
Aufgabe anlegen = Görev oluştur
Aufgabe angelegt = Görev oluşturuldu
Aufgabe erledigt = Görev tamamlandı
Aufgabe überfällig = Görev gecikti
Neue Aufgabe = Yeni görev
Offene Aufgaben = Açık görevler
Offene Tickets = Açık destek talepleri
Ticket anlegen = Destek talebi oluştur
Ticket angelegt = Destek talebi oluşturuldu
Kontakt anlegen = Kişi oluştur
Kontakt angelegt = Kişi oluşturuldu
Firma angelegt = Firma oluşturuldu
Opportunity anlegen = Fırsat oluştur
Opportunity angelegt = Fırsat oluşturuldu
Kontakt suchen = Kişi ara
Kontakt suchen… = Kişi ara…
Kein Kontakt = Kişi yok
Neue Kampagne = Yeni kampanya
Neues Projekt = Yeni proje
Neues Board = Yeni pano
Neue Vorlage = Yeni şablon
Neue Regel = Yeni kural
Neue Seite = Yeni sayfa
Bearbeiten = Düzenle
Anlegen = Oluştur
Angelegt = Oluşturuldu
angelegt = oluşturuldu
Wird angelegt … = Oluşturuluyor …
Starten = Başlat
Jetzt starten = Şimdi başla
Gestartet = Başlatıldı
Stoppen = Durdur
Beenden = Bitir / Çık [Exit]
Beendet = Sona erdi
beendet = sona erdi
Abgeschlossen = Tamamlandı
abgeschlossen = tamamlandı
Kurs abgeschlossen = Kurs tamamlandı
Abbrechen = Vazgeç / İptal et [laufender Vorgang]
Abgebrochen = İptal edildi
abgebrochen = iptal edildi
Storniert = İptal edildi
storniert = iptal edildi
Stornieren = İptal et
abgesagt = iptal edildi
nicht erschienen = gelmedi
erschienen = geldi
Suche = Arama
Suchen = Ara
Suchen … = Ara …
Suchen… = Ara…
Einrichten = Kur
Jetzt einrichten = Şimdi kur
Einrichtung = Kurulum
Eingerichtet = Kuruldu
eingerichtet = kuruldu
nicht eingerichtet = kurulmadı
Nicht eingerichtet = Kurulmadı
Die KI ist nicht eingerichtet. = Yapay zeka kurulmadı.
Verworfen = Silindi [Entwurf] / Reddedildi [Vorschlag] / Yok sayıldı [Hinweis]
verworfen = silindi [Entwurf] / geçersiz kılındı [Rechnungsentwurf, Angebot] / reddedildi [Vorschlag] / yok sayıldı [Hinweis, Beleg]
Grund = Neden
Begründung = Gerekçe
Testen = Test et
Testmodus = Test modu
Testlauf = Test çalıştırması
Probelauf = Deneme
Wiederherstellen = Geri yükle
Wiederhergestellt = Geri yüklendi
Nur lesen = Salt okunur
nur lesen = salt okunur
Lesen & schreiben = Okuma ve yazma
Schritte = Adımlar
Schritt = Adım
Archiviert = Arşivlendi
Archivieren = Arşivle
Archiv = Arşiv
Inhalt = İçerik
Anmeldung = Giriş [Sign-in] / Kayıt [Registrierung] / Kimlik doğrulama [Authentication]
Passwort = Şifre
System = Sistem
Rückgängig = Geri al
Rückgängig machen = Geri al
Rückgängig (Strg+Z) = Geri al (Ctrl+Z)
Rückgängig gemacht = Geri alındı
Wiederholen = Tekrarla [Repeat] / Yinele [Redo]
Empfänger = Alıcı / Alıcılar [mehrere]
Absender = Gönderen
Absendername = Gönderen adı
Aufrufe = Görüntülenme [Seite] / Çağrılar [API]
Klicks = Tıklamalar
Bereich = Bölüm / Kapsam [Scope]
Bereiche = Bölümler
Abschnitt = Bölüm
Farbe = Renk
Farben = Renkler
Akzentfarbe = Vurgu rengi
Eigene Farbe = Özel renk
Textfarbe = Metin rengi
Hintergrund = Arka plan
Hell = Açık
Dunkel = Koyu
Schrift = Yazı tipi
Schriftart = Yazı tipi
Schriftgröße = Yazı boyutu
Schatten = Gölge
Ecken = Köşeler
Rahmen = Kenarlık [Border] / Çerçeve [Frame]
Ausrichtung = Hizalama
Größe = Boyut
Stil = Stil
Design = Tasarım
Layout = Düzen
Symbol = Simge
Button = Buton
Button-Text = Buton metni
Button-Link = Buton linki
Zitat = Alıntı
Trennlinie = Ayırıcı
Nummerierte Liste = Numaralı liste
Begrüßung = Karşılama
Willkommen = Hoş geldiniz
Danke = Teşekkürler
Nicht stören = Rahatsız etmeyin
Ausblenden = Gizle
Einblenden = Göster
Ausgeblendet = Gizlendi
ausgeblendet = gizlendi
Newsletter = Bülten
Zielgruppe = Hedef kitle
Segmente = Segmentler
Werbung = Reklam
Beitrag = Gönderi
Tonfall = Üslup
Zusammenführen = Birleştir
Zusammengeführt = Birleştirildi
Richtung = Yön
Buchen = Randevu al / Muhasebeleştir [Buchhaltung]
Aktion = İşlem
Aktionen = İşlemler
Weitere Aktionen = Diğer işlemler
Auslöser = Tetikleyici
Bedingung = Koşul
Bedingungen = Koşullar
Bedingung entfernen = Koşulu kaldır
Regel = Kural
Regeln = Kurallar
+ Regel = + Kural
Gilt für = Kapsam
Ablauf = Akış
Ereignis = Olay
Letzte Ereignisse = Son olaylar
Werkzeuge = Araçlar
Werkzeug = Araç
Zeitplan = Zamanlama
Zeitpläne = Zamanlamalar
Planen = Planla
Geplant = Planlandı
Eingeplant = Planlandı
Einplanen = Planla
Ausführen = Çalıştır
Läufe = Çalıştırmalar
Versuche = Denemeler
Erneut versuchen = Yeniden dene
übersprungen = atlandı
Überspringen = Atla
Plattform = Platform
unbegrenzt = sınırsız
ist = eşittir
ist nicht = eşit değildir
enthält = içerir
enthält nicht = içermez
beginnt mit = ile başlar
ist leer = boş
ist nicht leer = boş değil
größer als = büyüktür
kleiner als = küçüktür
mindestens = en az
höchstens = en fazla
Anweisungen = Talimatlar
Anleitung = Kılavuz / Talimatlar [Instructions]
Versionen = Sürümler
Version = Sürüm
Gesperrt = Engellendi / Kilitli [locked] / Askıya alındı [suspended]
gesperrt = engellendi / kilitli [locked]
Blockiert = Engellendi / Engelliyor [Blocking]
blockiert = engellendi
Sperren = Engelle [Block] / Kilitle [Lock]
Entsperren = Engeli kaldır [Unblock] / Kilidi aç [Unlock]
Zurückziehen = Geri çek / Yayından kaldır [Unpublish]
Zurückgezogen = Geri çekildi
Weiter = İleri
Zurück = Geri
Geöffnet = Açıldı
Öffnen = Aç
Öffnen ↗ = Aç ↗
Wieder öffnen = Yeniden aç
Schließen = Kapat
Schließen (Esc) = Kapat (Esc)
geschlossen = kapalı
Details = Ayrıntılar
Eigenschaften = Özellikler
Eigene Objekte = Özel nesneler
Verknüpfungen = İlişkiler [Associations] / Linkler [Links]
bereit = hazır
Bereit = Hazır
Karte = Kart / Harita [Map]
Benachrichtigungen = Bildirimler
Wird verschlüsselt gespeichert und nie wieder angezeigt. = Şifrelenmiş olarak saklanır ve bir daha gösterilmez.
Herunterladen = İndir
Hochladen = Yükle
Installieren = Yükle
Verwalten = Yönet
Anpassen = Özelleştir
Methode = Yöntem
Domain = Alan adı
Domains = Alan adları
Chat = Sohbet
Abgelaufen = Süresi doldu
Angenommen = Kabul edildi / Yanıtlandı [Anruf]
angenommen = kabul edildi / yanıtlandı [Anruf]
Erfolg = Başarılı
Erreicht = Ulaşıldı
Letzte Aktivität = Son aktivite
Aktivität = Aktivite
Unbekannt = Bilinmiyor
unbekannt = bilinmiyor
Nicht gefunden = Bulunamadı
Nicht verfügbar = Kullanılamıyor
Ungültig = Geçersiz
ungültig = geçersiz
fehlt = eksik
Leer = Boş
optional = isteğe bağlı
Pfad = Yol
Antwort veröffentlicht = Yanıt yayınlandı
Öffentlich antworten = Herkese açık yanıtla
Optionen = Seçenekler
Strg = Ctrl
Allgemein = Genel
Sicherheit = Güvenlik
Datenschutz = Gizlilik / Veri koruma [Data protection]
Impressum = Künye
Wissen = Bilgi
Einträge = Kayıtlar
Noch keine Einträge. = Henüz kayıt yok.
Jetzt abgleichen = Şimdi senkronize et
Jetzt abrufen = Şimdi al
Vorschlag = Öneri
Vorschläge = Öneriler
Geschäftszeiten = Çalışma saatleri
Verfügbarkeit = Müsaitlik
Meine Verfügbarkeit = Müsaitliğim
Später = Sonra
sofort = hemen
Verschieben = Taşı / Yeniden planla [Termin] / Kaydır [Pan]
Gespräche = Görüşmeler
Gerät = Cihaz
Tastenkürzel = Klavye kısayolları
Tastaturkürzel = Klavye kısayolları
In Ordnung = Tamam
Verstanden = Anladım
Mehr = Daha fazla
Teilen = Paylaş
Vorlage wählen = Şablon seç
Aus Vorlage = Şablondan
Los geht’s = Başlayalım
widerrufen = iptal edildi [revoked] / geri çekildi [Einwilligung]
Thema = Konu
Anheften = Sabitle
Lösen = Sabitlemeyi kaldır [Unpin] / Bağı kaldır [Unlink] / Çöz [Resolve]
Bewertung anfragen = Değerlendirme iste
Tag hinzufügen = Etiket ekle
Tag hinzugefügt = Etiket eklendi
Tag entfernt = Etiket kaldırıldı
Hilfe-Artikel = Yardım makaleleri
Programm = Program
Idee = Fikir
Wunsch = İstek
Fehler melden = Hata bildir
Meine Meldungen = Geri bildirimlerim
Formular ausgefüllt = Form dolduruldu
Formular-Einsendungen = Form gönderimleri
E-Mail geöffnet = E-posta açıldı
Platzhalter = Yer tutucu
Datenbank = Veritabanı
Daten = Veriler
Zuordnung = Eşleştirme
Reihenfolge = Sıra
online = çevrimiçi
offline = çevrimdışı
Voicemail = Sesli mesaj
Aufzeichnung = Kayıt
Browser-Telefon = Tarayıcı telefonu
Lektionen = Dersler
Mitgliederbereich = Üye alanı
Abzeichen = Rozetler
Rangliste = Sıralama
Aufklappen = Genişlet
Einklappen = Daralt
Nie = Hiçbir zaman
Nur ich = Yalnızca ben
In Arbeit = Devam ediyor
Zurückstellen = Ertele
Trichter = Huni
Diagramm = Grafik / Diyagram [Canvas]
Balken = Çubuklar
Linie = Çizgi
Formel = Formül
Zweck = Amaç
Das ist kein gültiges JSON. = Bu geçerli bir JSON değil.
Ich habe nichts verstanden – bitte noch einmal sprechen. = Anlayamadım, lütfen tekrar söyleyin.
```

## 6. Satzmuster

| Deutsch | Türkisch |
| --- | --- |
| X nicht gefunden | X bulunamadı |
| X fehlt / fehlen | X eksik |
| X ungültig, X ist ungültig, Ungültige X | X geçersiz, Geçersiz X |
| Noch keine X. / Keine X. | Henüz X yok. / X yok. |
| Bitte X angeben / wählen / eintragen | Lütfen X belirtin / seçin / girin |
| Höchstens {v0} X / Mindestens ein X | En fazla {v0} X / En az bir X |
| X ist zu lang (max. {v0} Zeichen) | X çok uzun (en fazla {v0} karakter) |
| Zu viele X – bitte kurz warten | Çok fazla X, lütfen biraz bekleyin |
| X erwartet: Liste / Objekt / Zahl | X bekleniyor: liste / nesne / sayı |
| Kein Zugriff auf X | X için erişim yok |
| X gibt es schon / ist schon vergeben | X zaten var / zaten kullanılıyor |
| X ist nicht eingerichtet / nicht verbunden | X kurulmadı / bağlı değil |
| Nur X können … | Yalnızca X … |
| je Sub-Account, pro Monat | alt hesap başına, ayda / aylık |
| Leer = Standard | Boş = varsayılan |
| Bitte noch einmal versuchen | Lütfen tekrar deneyin |
| Einstellungen → Kanäle | Ayarlar → Kanallar |
| Legt eine Aufgabe an. (Schritt) | Görev oluşturur. |
| Startet, wenn … / Ein Kontakt … (Auslöser) | … tetiklenir: „Bir kişi formu doldurduğunda tetiklenir.“ |
| Feldnamen, Kennungen, Code (contact_id, tags, items) | unverändert |

## 7. Zweifelsfälle und Hinweise für den Einbau

Stand der Übersetzung, nichts davon blockiert den Einbau.

**Deutsch bleibt, weil `check` Klammern, Tags und Links wörtlich zählt.** Besser wäre beim Einbau:

| ID | steht jetzt | besser |
| --- | --- | --- |
| a11396, a12928, a18557, a19302 | `{{contact.first_name\|du}}` | `{{contact.first_name\|değerli müşterimiz}}` |
| a7196 | `{Passt?}` | `{Uygun mu?}` |
| a11974, s668, s1953, s3649, s3944, s3985, s4076, s4086 | `https://-Adresse(n)` | `https:// adresi` |
| d2288 | `<Zahl>` | `<sayı>` |
| a20459 | `<kurzname>` | `<kisa-ad>` |
| a4922 | `https://…/danke` | `https://…/tesekkurler` |
| a3346, a7542, d12, d830, s2756, s2758 | `<Typ>`, `<projekt>`, `<ressource>`, `<kampagne>` | `<tür>`, `<proje>`, `<kaynak>`, `<kampanya>` |
| s1013, s1878, s1885, s2915, s3866, s4291 | deutsche Wörter in `{ … }` | türkische Wörter |

**Der Server setzt deutsche Wortteile ein** (Mehrzahl-Endung oder halbes Wort), die Sätze sind deshalb umschrieben: s432 (`server/services/wfx-http.ts`), s3024 (`server/modules/pm-costing.ts`), s3212 (`server/modules/saas.ts`), s3470 (`server/modules/telephony-numbers.ts`), s3689 und s3690 (`server/modules/werkstatt.ts`), s3790 (`server/services/ads-ops.ts`), s4013 (`server/services/contact-merge.ts`), dazu d2527, d2626, d2634, d2693.

**Fest deutsch im Code, in jeder Sprache sichtbar:** einzelne Wörter (oder, von, aus, bis, seit, einschalten, anlegen …) in rund 30 Dateien unter `web/src`, die Endung „en“ in `Quizzes.tsx`; elf Namen von Push-Arten (`PUSH_KINDS` außerhalb von `push.ts`), einer davon wird in a9681 deutsch zitiert; die Meta-Fehlertexte in `server/services/meta.ts`; die Auswahlwerte der Workflow-Schritte (rund 110, zum Beispiel „Selbst schreiben“, „Werktage“, „Stichpunkte“), weil `web/src/pages/WorkflowTools.tsx` sie ohne `t()` zeigt und `server/i18n/workflow-catalog.ts` sie nicht übersetzt. Dazu die Stufen der Feature-Flags (`server/services/flags.ts`), der Hinweis auf den fehlenden GitHub-Token (`server/modules/werkstatt-core.ts`), die Meldung zur abgelehnten Denkstufe (`server/services/openai.ts`, `anthropic.ts`, `agent-llm.ts`), das erste Lager „Hauptlager“ (`server/services/inv-stock.ts`) und die öffentlichen Kundenseiten für Rechnung, Kauf und Bestellung (`/i/…`, `/buy/…`, `server/modules/stripe.ts`, `store-public.ts`). Einzelne Wörter mitten im Satz auch in `SepaRuns.tsx:334` (angelegt), `SalesSequences.tsx:303` (aufgenommen), `QuoteApproval.tsx:97` (am), `InvoiceLegal.tsx:96` (festschreiben) und `Accounting.tsx:515` (von).

**31 Kurztexte kopiert `kit.mjs` auf Deutsch**, weil neben Platzhaltern keine zwei Buchstaben am Stück stehen. In `texts.json` sind sie nach dem `build` von Hand türkisch eingetragen; ein neuer `build` setzt sie wieder auf Deutsch. Das betrifft jede Sprache, Englisch und Spanisch haben hier eigene Texte.

| ID | Deutsch | Türkisch |
| --- | --- | --- |
| a270, a1770, a2085, a3986, a5394, a6476, a7813, a7816, a7826, a7831, a7862, a8053, a9013, a12540, a15955, a16572, a16575, a18277, a18280, a21043, a21797, a22644 | `z. B. …` | `örn. …` |
| a9692, a11780, a12828, a22698 | `„{…}“` | `“{…}”` |
| a12612 | `(7 T.)` | `(7 gün)` |
| a13366 | `{n} T.` | `{n} gün` |
| a13690 | `Neuer Lead: {{contact.name}}` | `Yeni müşteri adayı: {{contact.name}}` |
| a17271 | `Ø {label}` | `Ort. {label}` |
| d526 | `{v0} % ({v1})` | `%{v0} ({v1})` |

**Fehler im Code, der den Titel „Angebot … senden“ trifft:** `web/src/pages/SalesQuotes.tsx:70` ersetzt mit `/s+/g` jedes „s“ statt der Leerzeichen (gemeint ist `/\s+/g`), auf Deutsch steht dort „Angebot 2026-001 enden“. Der türkische Text a18149 enthält deshalb kein „s“.

**Fehler in den Original-Anleitungen:** `docs/werkstatt.md` und `docs/werkstatt.es.md` verweisen beim Kernfeature auf Schritt 9, richtig ist Schritt 10 (so steht es im Türkischen). `docs/backoffice.md` nennt im Bereich Personal einen Reiter „Vacation accounts“, den `web/src/pages/Hr.tsx` nicht hat (im Türkischen wie im Original).

**Deutsch gespeicherte Werte und Vorlagen** stehen mit türkischer Erklärung in Klammern: „Per Automation“, „Per App“, die Namen der HQ-Vorlage, die Vorlagen der E-Mail-Galerie, die Befehle `/aufgabe` und `/kontakt`.

**Wörter, die der Code nur auf Deutsch oder Englisch versteht.** Die Texte nennen deshalb die Wörter, die wirklich wirken:

- Gesprochenes Ende im Companion (`web/src/companion/vad.ts`): „thanks“, „stop“, „bye“ (a9715). Für Türkisch ergänzen: teşekkürler, dur, bu kadar.
- Text des Bestell-Buttons (`server/modules/checkout-law.ts`): nur mit „zahlungspflichtig“ oder „kostenpflichtig“ (a10044, s2145, h3150).
- Platzhalter in den Rechtstexten (`server/services/legal-texts.ts`): „[bitte ergänzen: …]“ (a9815, a9829, h3148).
- Abmelden per SMS (`server/services/messaging.ts`): STOP, STOPP, ABMELDEN.

**Entscheidungen, die man anders treffen kann:** Pipeline bleibt Lehnwort. USt bleibt als Kürzel, „Umsatzsteuer“ und „MwSt.“ heißen KDV. Plugin heißt eklenti, Erweiterung (Menü) uzantı. Menüs fremder Programme stehen englisch, iPhone-Menüs türkisch.
