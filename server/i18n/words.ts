import type { UiLang } from './lang.js';

/**
 * Words people type that the server reads: the due day in a chat command, the shapes of a flowchart that becomes a
 * workflow, the column names of a contact list. The hints in the app are translated, so what they suggest has to work in
 * every interface language. The entries are parts of regular expressions.
 */
interface Shapes {
  /** A waiting step and its unit (days when neither fits), an email, a tag, a note, a message to the team, the end, a "yes" at an arrow. */
  wait: string;
  hours: string;
  minutes: string;
  email: string;
  tag: string;
  note: string;
  notify: string;
  end: string;
  yes: string;
  /** What starts the workflow. */
  form: string;
  appointment: string;
  deal: string;
  message: string;
  purchase: string;
}
type Field = 'first_name' | 'last_name' | 'name' | 'email' | 'phone' | 'company' | 'address' | 'city' | 'postal_code' | 'country' | 'website' | 'source' | 'tags' | 'date_of_birth';
/** Today, tomorrow, the day after tomorrow. */
type Days = readonly [string, string, string];

/** German and English: found inside longer words, too ("Kontaktformular", "Willkommensmail"). Their column names are in server/core/csv.ts. */
const GERMAN_ENGLISH: Shapes = {
  wait: '\\b(?:warte|warten|wait|pause)\\b', hours: 'stunde|hour', minutes: 'minute', email: 'e-?mail|newsletter|mail\\b', tag: '\\btag\\b|taggen|markier', note: 'notiz|note', notify: 'benachrichtig|informier|notify', end: 'ende|end|fertig|abschluss', yes: 'ja|yes|true|wahr|ok',
  form: 'form', appointment: 'termin|buchung|gebucht|appointment|booking', deal: 'deal|opportunit', message: 'nachricht|anfrage|message|chat', purchase: 'kauf|bezahlt|purchase|bestellung',
};
const DAYS_DE: Days = ['heute', 'morgen', 'übermorgen|uebermorgen'];
const DAYS_EN: Days = ['today', 'tomorrow', '(?:the )?day after tomorrow'];

/** The other languages: Latin and Arabic words stand alone (Swedish joins them: Välkomstmejl), the other scripts write words together. Column names are separated by commas (upper case, spaces, hyphens and accents do not matter). */
type Words = Shapes & { days: Days; columns: Partial<Record<Field, string>> };
/** A language without an entry understands the German and English words. */
const WORDS: Partial<Record<Exclude<UiLang, 'de' | 'en'>, Words>> = {
  es: {
    days: ['hoy', '(?<!la )mañana', 'pasado mañana'],
    wait: 'espera|esperar', hours: 'horas?', minutes: 'minutos?', email: 'correos?', tag: 'etiquetas?|etiquetar', note: 'notas?', notify: 'avisar|avisa|notificar|notifica', end: 'fin|final', yes: 'sí|si',
    form: 'formulario', appointment: 'cita|reserva', deal: 'oportunidad', message: 'mensaje', purchase: 'compra|pago|pedido',
    columns: { first_name: 'nombre', last_name: 'apellido,apellidos', name: 'nombre completo', email: 'correo,correo electrónico', phone: 'teléfono,móvil,celular', company: 'empresa', address: 'dirección', city: 'ciudad', postal_code: 'código postal', country: 'país', website: 'sitio web,web', source: 'origen,fuente', tags: 'etiqueta,etiquetas', date_of_birth: 'fecha de nacimiento' },
  },
  fr: {
    days: ["aujourd['’]hui", 'demain', 'après-demain|après demain'],
    wait: 'attendre|attends|attendez|attente', hours: 'heures?', minutes: 'minutes?', email: 'courriels?|e-?mails?', tag: 'étiquettes?|tag', note: 'notes?', notify: 'notifier|notifiez|prévenir|prévenez', end: 'fin', yes: 'oui',
    form: 'formulaire', appointment: 'rendez-vous|réservation', deal: 'opportunité', message: 'message', purchase: 'achat|paiement|commande',
    columns: { first_name: 'prénom', last_name: 'nom,nom de famille', name: 'nom complet', email: 'courriel,adresse e-mail', phone: 'téléphone,portable', company: 'entreprise,société', city: 'ville', postal_code: 'code postal', country: 'pays', website: 'site web,site', source: 'origine', tags: 'étiquette,étiquettes', date_of_birth: 'date de naissance' },
  },
  pt: {
    days: ['hoje', 'amanhã', 'depois de amanhã'],
    wait: 'aguardar|aguarde|esperar|espere', hours: 'horas?', minutes: 'minutos?', email: 'e-?mails?', tag: 'tag|etiquetas?', note: 'notas?|anotação', notify: 'notificar|notifique|avisar|avise', end: 'fim|final', yes: 'sim',
    form: 'formulário', appointment: 'agendamento|compromisso|reserva', deal: 'oportunidade|negócio', message: 'mensagem', purchase: 'compra|pagamento|pedido',
    columns: { first_name: 'nome,primeiro nome', last_name: 'sobrenome', name: 'nome completo', phone: 'telefone,celular', company: 'empresa', address: 'endereço', city: 'cidade', postal_code: 'cep,código postal', country: 'país', website: 'site', source: 'origem', tags: 'etiquetas', date_of_birth: 'data de nascimento' },
  },
  it: {
    days: ['oggi', 'domani', 'dopodomani'],
    wait: 'attendi|attendere|aspetta|aspettare|attesa', hours: 'ora|ore', minutes: 'minut[oi]', email: 'e-?mail', tag: 'tag|etichetta', note: 'nota|note', notify: 'avvisa|avvisare|notifica|notificare', end: 'fine', yes: 'sì|si',
    form: 'modulo', appointment: 'appuntamento|prenotazione', deal: 'trattativa|opportunità', message: 'messaggio', purchase: 'acquisto|pagamento|ordine',
    columns: { first_name: 'nome', last_name: 'cognome', name: 'nome completo', phone: 'telefono,cellulare', company: 'azienda', address: 'indirizzo', city: 'città', postal_code: 'cap', country: 'paese', website: 'sito web,sito', source: 'origine', tags: 'etichette', date_of_birth: 'data di nascita' },
  },
  tr: {
    days: ['bugün', 'yarın', 'öbür gün'],
    wait: 'bekle|bekleyin|bekleme', hours: 'saat', minutes: 'dakika', email: 'e-?postas?ı?|e-?mail', tag: 'etiket|etiketle', note: 'not', notify: 'bildir|bildirim|bilgilendir', end: 'son|bitiş', yes: 'evet',
    form: 'form', appointment: 'randevu', deal: 'fırsat|anlaşma', message: 'mesaj', purchase: 'satın alma|ödeme|sipariş',
    columns: { first_name: 'ad,adı,isim', last_name: 'soyad,soyadı,soyisim', name: 'ad soyad,adı soyadı', email: 'e-posta,e-posta adresi', phone: 'telefon numarası,cep telefonu', company: 'şirket', address: 'adres', city: 'şehir', postal_code: 'posta kodu', country: 'ülke', website: 'web sitesi', source: 'kaynak', tags: 'etiket,etiketler', date_of_birth: 'doğum tarihi' },
  },
  id: {
    days: ['hari ini', 'besok', 'lusa'],
    wait: 'tunggu|jeda', hours: 'jam', minutes: 'menit', email: 'e-?mail|surel', tag: 'tag|label', note: 'catatan', notify: 'beri tahu|beritahu|notifikasi', end: 'selesai|akhir', yes: 'ya',
    form: 'formulir', appointment: 'janji temu|booking', deal: 'peluang|deal', message: 'pesan', purchase: 'pembelian|pembayaran|pesanan',
    columns: { first_name: 'nama depan', last_name: 'nama belakang', name: 'nama,nama lengkap', email: 'surel,alamat email', phone: 'telepon,nomor telepon,ponsel,no hp', company: 'perusahaan', address: 'alamat', city: 'kota', postal_code: 'kode pos', country: 'negara', website: 'situs web', source: 'sumber', date_of_birth: 'tanggal lahir' },
  },
  hi: {
    days: ['आज', 'कल', 'परसों'],
    wait: 'इंतज़ार|इंतजार|प्रतीक्षा|रुकें', hours: 'घंट', minutes: 'मिनट', email: 'ईमेल', tag: 'टैग', note: 'नोट', notify: 'सूचित|सूचना', end: 'अंत|समाप्त', yes: 'हाँ|हां',
    form: 'फ़ॉर्म|फॉर्म', appointment: 'अपॉइंटमेंट|बुकिंग', deal: 'डील', message: 'संदेश|मैसेज', purchase: 'खरीद|ख़रीद|भुगतान|ऑर्डर',
    columns: { first_name: 'पहला नाम,प्रथम नाम', last_name: 'अंतिम नाम,उपनाम,सरनेम', name: 'नाम,पूरा नाम', email: 'ईमेल,ईमेल पता', phone: 'फ़ोन,फोन,फ़ोन नंबर,मोबाइल', company: 'कंपनी', address: 'पता', city: 'शहर', postal_code: 'पिन कोड,पिनकोड', country: 'देश', website: 'वेबसाइट', source: 'स्रोत', tags: 'टैग', date_of_birth: 'जन्म तिथि,जन्मतिथि' },
  },
  ja: {
    days: ['今日|本日', '明日', '明後日|あさって'],
    wait: '待機|待つ|待ち', hours: '時間', minutes: '分', email: 'メール', tag: 'タグ', note: 'メモ', notify: '通知|知らせ', end: '終了|完了|終わり', yes: 'はい',
    form: 'フォーム', appointment: '予約', deal: '商談|案件', message: 'メッセージ', purchase: '購入|支払|注文',
    columns: { first_name: '名', last_name: '姓,名字', name: '名前,氏名,お名前', email: 'メール,メールアドレス', phone: '電話,電話番号,携帯,携帯電話', company: '会社,会社名', address: '住所', city: '市区町村', postal_code: '郵便番号', country: '国', website: 'ウェブサイト,ホームページ', source: '流入元', tags: 'タグ', date_of_birth: '生年月日,誕生日' },
  },
  ko: {
    days: ['오늘', '내일', '모레'],
    wait: '대기|기다', hours: '시간', minutes: '분', email: '이메일|메일', tag: '태그', note: '메모', notify: '알림|알리', end: '끝|종료|완료', yes: '예|네',
    form: '양식|폼', appointment: '예약', deal: '거래|딜', message: '메시지', purchase: '구매|결제|주문',
    columns: { first_name: '이름', last_name: '성', name: '성명,성함', email: '이메일,이메일 주소,메일', phone: '전화,전화번호,휴대폰,휴대전화,연락처', company: '회사,회사명', address: '주소', city: '도시', postal_code: '우편번호', country: '국가', website: '웹사이트,홈페이지', source: '유입 경로,출처', tags: '태그', date_of_birth: '생년월일,생일' },
  },
  ar: {
    days: ['اليوم', 'غد(?:ًا|اً|ا)?', 'بعد (?:غد(?:ٍ|ًا|اً|ا)?|الغد)'],
    wait: 'انتظر|انتظار', hours: 'ساع', minutes: 'دقيق|دقائق', email: 'بريد|إيميل', tag: 'علامة|وسم', note: 'ملاحظة', notify: 'إشعار|أبلغ|أخبر', end: 'النهاية|نهاية|انتهى', yes: 'نعم',
    form: 'نموذج', appointment: 'موعد|حجز', deal: 'صفقة|فرصة', message: 'رسالة', purchase: 'شراء|دفع|طلب',
    columns: { first_name: 'الاسم الأول', last_name: 'اسم العائلة,الاسم الأخير,الكنية', name: 'الاسم,الاسم الكامل', email: 'البريد الإلكتروني,البريد', phone: 'الهاتف,رقم الهاتف,الجوال,رقم الجوال', company: 'الشركة', address: 'العنوان', city: 'المدينة', postal_code: 'الرمز البريدي', country: 'البلد,الدولة', website: 'الموقع الإلكتروني,الموقع', source: 'المصدر', tags: 'الوسوم,العلامات', date_of_birth: 'تاريخ الميلاد' },
  },
  nl: {
    days: ['vandaag', 'morgen', 'overmorgen'],
    wait: 'wacht even|wachtten|pauzeren|wachten|wachtte|gewacht|pauzeer|wacht', hours: 'uurtjes|uurtje|uren|uur', minutes: 'minuutjes|minuutje|minuten|minuut|min', email: 'nieuwsbrieven|nieuwsbrief|e-mails|e-mail|emails|email|mails|mail', tag: 'trefwoorden|trefwoord|labels|label|tags|tag', note: 'aantekeningen|aantekening|notities|notitie', notify: 'geïnformeerd|verwittigen|informeren|informeert|informeer|verwittig|meldingen|melding|melden|gemeld|meldt|meld', end: 'beëindigen|beëindig|stoppen|einde|stopt|eind|stop', yes: 'ja', form: 'formulieren|formulier', appointment: 'afspraken|boekingen|afspraak|boeking', deal: 'verkoopkansen|verkoopkans|deals|deal', message: 'berichten|aanvragen|aanvraag|bericht|chats|chat', purchase: 'bestellingen|bestelling|betalingen|aankopen|betaling|aankoop|gekocht|besteld|betaald|koop',
    columns: { first_name: 'voornaam', last_name: 'achternaam,familienaam', name: 'naam,volledige naam', email: 'e-mail,email,e-mailadres,emailadres', phone: 'telefoon,telefoonnummer,mobiel,mobiel nummer,gsm', company: 'bedrijf,bedrijfsnaam,firma', address: 'adres,straat', city: 'plaats,stad,woonplaats', postal_code: 'postcode', country: 'land', website: 'website', source: 'bron,herkomst', tags: 'tags,labels', date_of_birth: 'geboortedatum' },
  },
  uk: {
    days: ['сьогодні', 'завтра', 'післязавтра'],
    wait: 'чекати|чекаємо|зачекати|зачекайте|почекати|почекайте|очікувати|очікування|пауза', hours: 'годин\\p{L}*', minutes: 'хвилин\\p{L}*|хв', email: 'імейл|лист|листа|листи|пошт\\p{L}*|розсилк\\p{L}*', tag: 'тег\\p{L}*|мітк\\p{L}*', note: 'нотатк\\p{L}*', notify: 'сповістити|сповістіть|сповіщення|повідомити', end: 'кінець|завершити|завершення', yes: 'так',
    form: 'форм\\p{L}*', appointment: 'зустріч\\p{L}*|бронюванн\\p{L}*', deal: 'угод\\p{L}*', message: 'повідомленн\\p{L}*|чат\\p{L}*|запит\\p{L}*', purchase: 'купівл\\p{L}*|покупк\\p{L}*|оплат\\p{L}*|замовленн\\p{L}*',
    columns: { first_name: 'ім’я,ім\'я', last_name: 'прізвище', name: 'піб,повне ім’я,повне ім\'я', email: 'електронна пошта,пошта,ел. пошта', phone: 'телефон,номер телефону,мобільний', company: 'компанія,назва компанії', address: 'адреса', city: 'місто', postal_code: 'поштовий індекс,індекс', country: 'країна', website: 'сайт,вебсайт', source: 'джерело', tags: 'теги,мітки', date_of_birth: 'дата народження' },
  },
  pl: {
    days: ['dzi(?:siaj|ś)', 'jutro', 'pojutrze'],
    wait: 'poczekaj|poczekać|zaczekaj|zaczekać|odczekaj|odczekać|czekaj|czekać', hours: 'godzinach|godzinie|godzina|godziny|godzinę|godzin|godz', minutes: 'minutach|minucie|minuta|minuty|minutę|minut|min', email: 'newslettera|newslettery|newsletter|e-mailem|e-maila|e-maile|e-maili|e-mail|email|maila|maile|maili|mail', tag: 'etykieta|etykietę|etykiety|tagiem|tagów|tagu|tagi|tag', note: 'notatka|notatkę|notatki|notatek|notatce|notatką', notify: 'powiadomienie|poinformować|powiadamiaj|powiadamiać|powiadomić|poinformuj|powiadom|informuj', end: 'zakończenie|zakończyć|zatrzymaj|zatrzymać|zakończ|koniec|końca|stop', yes: 'tak', form: 'formularzem|formularza|formularzu|formularze|formularzy|formularz', appointment: 'rezerwacja|rezerwacji|rezerwację|rezerwacje|spotkanie|spotkania|spotkaniu|spotkań|terminu|terminy|termin', deal: 'szansa sprzedaży|szansy sprzedaży|szansę sprzedaży|szanse sprzedaży|deale|dealu|deal', message: 'wiadomości|wiadomość|zapytanie|zapytania|zapytań|czatu|czaty|czat', purchase: 'zamówienie|zamówienia|płatności|zapłacone|zapłacono|zamówień|płatność|opłacone|zakupu|zakupy|zakup',
    columns: { first_name: 'imię', last_name: 'nazwisko', name: 'nazwa,imię i nazwisko', email: 'e-mail,email,adres e-mail', phone: 'telefon,komórka,numer telefonu', company: 'firma', address: 'adres,ulica', city: 'miejscowość,miasto', postal_code: 'kod pocztowy', country: 'kraj', website: 'strona www,strona internetowa', source: 'źródło', tags: 'tagi', date_of_birth: 'data urodzenia' },
  },
  sv: {
    days: ['i ?dag', 'i ?morgon', 'i ?övermorgon'],
    wait: 'väntade|pausade|väntar|väntat|pausar|pausat|vänta|pausa', hours: 'timmarna|timmen|timmar|timme|tim', minutes: 'minuterna|minuten|minuter|minut|min', email: 'e-postmeddelande|nyhetsbrevet|nyhetsbrev|e-post|\\p{L}*mejl(?:et|en)?|\\p{L}*mail(?:et)?', tag: 'etiketten|etiketter|taggarna|etikett|taggen|taggar|tagg', note: 'anteckningarna|anteckningen|anteckningar|anteckning|noteringen|noteringar|notering', notify: 'informerade|informerar|meddelade|aviserade|informera|avisering|meddelar|aviserar|meddela|avisera', end: 'avslutar|avsluta|stoppar|slutet|stoppa|stopp|slut', yes: 'jajamän|japp|ja', form: 'formuläret|formulären|formulär', appointment: 'bokningen|bokningar|bokning|mötena|mötet|möten|möte|tid', deal: 'affärsmöjligheten|affärsmöjlighet|affärerna|affären|affärer|dealen|affär|deal', message: 'förfrågningar|meddelandet|meddelanden|meddelande|förfrågan|chatten|chatt', purchase: 'beställningen|beställningar|beställning|betalning|betalat|betald|köpet|köper|köpte|köp',
    columns: { first_name: 'förnamn', last_name: 'efternamn', name: 'namn,fullständigt namn', email: 'e-post,e-postadress,mejl,mejladress', phone: 'telefon,mobil,telefonnummer,mobilnummer', company: 'företag', address: 'adress,gatuadress,gata', city: 'ort,stad,postort', postal_code: 'postnummer', country: 'land', website: 'webbplats,hemsida', source: 'källa', tags: 'taggar', date_of_birth: 'födelsedatum' },
  },
  th: {
    days: ['วันนี้', 'พรุ่งนี้', 'มะรืนนี้'],
    wait: 'รอก่อน|รอคอย|คอย|รอ', hours: 'ชั่วโมง|ชม\\.', minutes: 'นาที', email: 'จดหมายข่าว|อีเมล|เมล', tag: 'ป้ายกำกับ|แท็ก', note: 'บันทึกย่อ|บันทึก|โน้ต', notify: 'การแจ้งเตือน|แจ้งให้ทราบ|แจ้งเตือน|แจ้ง', end: 'สิ้นสุด|หยุด|จบ', yes: 'ใช่', form: 'แบบฟอร์ม|ฟอร์ม', appointment: 'นัดหมาย|การจอง|นัด|จอง', deal: 'โอกาสการขาย|ดีล', message: 'ข้อความ|สอบถาม|คำถาม|แชต', purchase: 'ชำระเงินแล้ว|คำสั่งซื้อ|สั่งซื้อ|จ่ายแล้ว|การซื้อ|ซื้อ',
    columns: { first_name: 'ชื่อ,ชื่อจริง', last_name: 'นามสกุล', name: 'ชื่อ-นามสกุล,ชื่อเต็ม,ชื่อและนามสกุล', email: 'อีเมล,ที่อยู่อีเมล', phone: 'โทรศัพท์,เบอร์โทร,เบอร์โทรศัพท์,มือถือ', company: 'บริษัท', address: 'ที่อยู่,ถนน', city: 'เมือง,จังหวัด', postal_code: 'รหัสไปรษณีย์', country: 'ประเทศ', website: 'เว็บไซต์', source: 'แหล่งที่มา', tags: 'แท็ก', date_of_birth: 'วันเกิด,วันเดือนปีเกิด' },
  },
  zh: {
    days: ['今天', '明天', '后天'],
    wait: '等待|等候|等一等|暂停', hours: '小时', minutes: '分钟', email: '电子邮件|邮件|电邮', tag: '标签', note: '备注|笔记', notify: '通知|提醒', end: '结束|停止|完成', yes: '是|对|好',
    form: '表单', appointment: '预约|预订', deal: '商机|交易', message: '消息|留言|咨询', purchase: '购买|付款|支付|订单|下单',
    columns: { first_name: '名,名字', last_name: '姓,姓氏', name: '姓名,全名', email: '邮箱,电子邮箱,电子邮件,邮箱地址', phone: '电话,电话号码,手机,手机号', company: '公司,公司名称', address: '地址', city: '城市', postal_code: '邮编,邮政编码', country: '国家', website: '网站,网址', source: '来源', tags: '标签', date_of_birth: '生日,出生日期' },
  },
  'zh-Hant': {
    days: ['今天', '明天', '後天'],
    wait: '等待|等候|暫停', hours: '個小時|小時|鐘頭', minutes: '分鐘|分', email: 'email|電子郵件|電子報|郵件|信件', tag: '關鍵字|標籤', note: '備註|筆記', notify: '通知|告知', end: '結束|停止|終止', yes: '是|對|好', form: '表單', appointment: '預約|約會|訂位', deal: 'deal|商機|交易', message: '訊息|詢問|聊天', purchase: '已付款|購買|訂單|下單|付款',
    columns: { first_name: '名,名字', last_name: '姓,姓氏', name: '姓名,全名,名稱', email: '電子郵件,電子郵件地址,email,信箱', phone: '電話,手機,電話號碼', company: '公司,公司名稱', address: '地址,街道', city: '城市,縣市', postal_code: '郵遞區號', country: '國家,國家/地區', website: '網站,網址', source: '來源', tags: '標籤', date_of_birth: '出生日期,生日' },
  },
  ru: {
    days: ['сегодня', 'завтра', 'послезавтра'],
    wait: 'подождать|подождите|ожидание|подожди|ожидать|ждать|ждите|пауза|жди', hours: 'часами|часом|часов|часам|часах|часа|часу|часе|часы|час', minutes: 'минутами|минутой|минутам|минутах|минута|минуты|минуте|минуту|минут', email: 'рассылкой|письмами|рассылка|рассылки|рассылку|рассылок|письмом|письмам|письмах|e-mail|письмо|письма|письму|письме|email|имейл|емейл|писем', tag: 'тегами|меткой|тегом|тегов|тегам|тегах|метка|метки|метку|ярлык|тега|тегу|теге|теги|тег', note: 'заметками|заметкой|заметкам|заметках|заметка|заметки|заметке|заметку|заметок', notify: 'информировать|уведомление|уведомления|уведомлений|уведомлять|оповестить|оповещение|уведомить|уведомите|сообщить|сообщите|уведоми|сообщи', end: 'остановить|завершение|остановка|завершить|останови|заверши|концом|конец|конца|концу|конце|стоп', yes: 'да', form: 'формами|формой|формам|формах|анкета|анкеты|анкету|форма|формы|форме|форму|форм', appointment: 'бронирование|бронирования|встречами|встречей|встречам|встречах|встреча|встречи|встрече|встречу|записей|встреч|запись|записи|бронь|брони', deal: 'возможность продажи|сделками|сделкой|сделкам|сделках|сделка|сделки|сделке|сделку|сделок', message: 'сообщениями|сообщением|сообщениям|сообщениях|сообщение|сообщения|сообщению|сообщении|сообщений|обращение|обращения|запроса|запросы|запрос|чата|чате|чат', purchase: 'оплатили|оплачено|покупка|покупки|покупку|заказов|оплатил|купили|заказа|заказы|оплата|оплаты|купил|заказ',
    columns: { first_name: 'имя', last_name: 'фамилия', name: 'полное имя,фио', email: 'email,e-mail,электронная почта,эл. почта,почта', phone: 'телефон,мобильный,сотовый', company: 'компания,фирма,организация', address: 'адрес,улица', city: 'город,населенный пункт', postal_code: 'индекс,почтовый индекс', country: 'страна', website: 'сайт,веб-сайт', source: 'источник', tags: 'теги,метки', date_of_birth: 'дата рождения' },
  },
  da: {
    days: ['i dag', 'i morgen', 'i overmorgen'],
    wait: 'ventede|venter|ventet|vente|pause|vent', hours: 'timerne|timen|timer|time', minutes: 'minutterne|minuttet|minutter|minut', email: 'nyhedsbrevet|nyhedsbreve|nyhedsbrev|e-mailen|e-mails|e-mail|mailen|mails|mail', tag: 'etiketten|etiketter|mærkater|tagget|etiket|mærkat|tags|tag', note: 'noterne|notater|noten|noter|notat|note', notify: 'notifikationer|notifikation|underretter|underrettet|underrette|giv besked|informere|underret|informér', end: 'slutningen|slutning|afslutte|stopper|stoppe|afslut|slut|stop', yes: 'ja', form: 'formularerne|formularen|formularer|formular', appointment: 'aftalerne|bookingen|bookinger|aftalen|aftaler|booking|aftale|tid', deal: 'salgsmuligheden|salgsmuligheder|salgsmulighed|dealen|deals|deal', message: 'forespørgsler|henvendelsen|henvendelser|forespørgsel|henvendelse|beskeden|beskeder|chatten|besked|chats|chat', purchase: 'bestillingen|bestillinger|bestilling|betaling|ordren|ordrer|betalt|købet|ordre|købt|køb',
    columns: { first_name: 'fornavn', last_name: 'efternavn', name: 'navn,fulde navn,fuldt navn', email: 'e-mail,email,mail,e-mailadresse', phone: 'telefon,mobil,telefonnummer,mobilnummer', company: 'virksomhed,firma', address: 'adresse,gade,vejnavn', city: 'by,bynavn', postal_code: 'postnummer,postnr', country: 'land', website: 'website,hjemmeside', source: 'kilde', tags: 'tags', date_of_birth: 'fødselsdato' },
  },
  vi: {
    days: ['hôm nay', 'ngày mai', 'ngày kia'],
    wait: 'chờ đợi|tạm chờ|chờ|đợi', hours: 'tiếng đồng hồ|tiếng|giờ', minutes: 'phút', email: 'thư điện tử|newsletter|bản tin|e-mail|email|mail', tag: 'gắn thẻ|gắn tag|nhãn|tag|thẻ', note: 'chú thích|ghi chú', notify: 'thông tin cho|thông báo|báo cho|báo', end: 'kết thúc|ngừng|dừng|stop|hết', yes: 'vâng|đúng|có|dạ|ừ', form: 'biểu mẫu|mẫu đơn|form', appointment: 'lượt đặt lịch|lịch hẹn|cuộc hẹn|đặt lịch|booking|hẹn', deal: 'cơ hội bán hàng|cơ hội|deal', message: 'trò chuyện|tin nhắn|nhắn tin|yêu cầu|chat', purchase: 'đã thanh toán|đã trả tiền|thanh toán|mua hàng|đơn hàng|đặt hàng|mua',
    columns: { first_name: 'tên,tên gọi,first name', last_name: 'họ,họ đệm,họ và tên đệm,last name', name: 'họ tên,họ và tên,tên đầy đủ,name', email: 'email,e-mail,địa chỉ email,thư điện tử', phone: 'điện thoại,số điện thoại,di động,sđt,số di động', company: 'công ty,doanh nghiệp,tên công ty', address: 'địa chỉ,đường,số nhà', city: 'thành phố,tỉnh,tỉnh thành,địa phương', postal_code: 'mã bưu chính,mã bưu điện,zip', country: 'quốc gia,nước', website: 'website,trang web', source: 'nguồn', tags: 'tag,tags,thẻ,nhãn', date_of_birth: 'ngày sinh,ngày tháng năm sinh' },
  },
  ro: {
    days: ['azi', 'mâine', 'poimâine'],
    wait: 'așteptare|așteptați|așteaptă|așteptăm|aștepta|pauză', hours: 'orelor|orele|orei|oră|ora|ore', minutes: 'minutului|minutelor|minutele|minutul|minute|minut', email: 'newsletterul|newslettere|emailurile|newsletter|emailuri|emailul|e-mail|email|mail', tag: 'cuvânt cheie|etichetele|etichetă|eticheta|etichete|taguri|tag', note: 'notițele|notiță|notița|notițe|notă|nota|note', notify: 'notificarea|notificare|notificări|informează|notifică|notifica|informa|anunță|anunța', end: 'sfârșitul|sfârșit|finalul|oprește|termină|încheie|oprire|final|stop|opri', yes: 'da', form: 'formularului|formularele|formularul|formulare|formular', appointment: 'programările|programarea|programare|programări|rezervarea|rezervare|rezervări|întâlnire', deal: 'oportunitățile|oportunitatea|oportunitate|oportunități|tranzacție|dealuri|vânzare|dealul|deal', message: 'solicitare|mesajele|mesajul|cererea|mesaje|cerere|chatul|mesaj|chat', purchase: 'cumpărături|cumpărarea|cumpărare|achiziție|comandă|comanda|comenzi|plătită|plătit|plată',
    columns: { first_name: 'prenume', last_name: 'nume de familie,nume', name: 'nume complet,nume și prenume', email: 'email,e-mail,adresă de email,mail', phone: 'telefon,mobil,număr de telefon', company: 'firmă,companie,societate', address: 'adresă,stradă', city: 'oraș,localitate', postal_code: 'cod poștal', country: 'țară', website: 'website,site,site web', source: 'sursă', tags: 'etichete,tags,taguri', date_of_birth: 'data nașterii' },
  },
  hu: {
    days: ['ma', 'holnap', 'holnapután'],
    wait: 'szüneteltetés|várakozzon|várakozás|várakozz|várjunk|várjon|szünet|várni|várj|vár', hours: 'órákat|órával|órányi|órára|óráig|órát|órák|óra', minutes: 'perceket|perccel|percnyi|percet|percek|percre|percig|perc', email: 'hírlevelet|hírlevelek|e-mailek|hírlevél|e-mailt|levelet|e-mail|emailt|email|levél', tag: 'kulcsszót|címkéket|címkével|kulcsszó|címkét|címkék|címke|tag', note: 'jegyzeteket|megjegyzést|jegyzettel|megjegyzés|jegyzetet|jegyzetek|jegyzet', notify: 'tájékoztasson|tájékoztatás|tájékoztasd|értesítést|értesítsen|értesíteni|értesítés|értesítsd|értesíts|szólj', end: 'állítsd le|állítsa le|befejezés|fejezd be|leállítás|befejez|véget|vége|stop|állj', yes: 'igen', form: 'űrlapról|űrlapot|űrlapok|űrlapon|űrlapja|űrlap', appointment: 'foglalások|időpontot|időpontok|időpontra|foglalást|találkozó|foglalás|lefoglal|időpont', deal: 'értékesítési lehetőség|lehetőséget|lehetőség|üzlettel|üzletet|üzletek|üzlet|deal', message: 'megkeresést|megkeresés|érdeklődés|üzenetet|üzenetek|csevegés|üzenet|chat', purchase: 'megrendelés|vásárlást|rendelést|kifizette|vásárlás|rendelés|fizetett|vásárol|fizetve|fizetés',
    columns: { first_name: 'keresztnév,utónév', last_name: 'vezetéknév,családnév', name: 'név,teljes név', email: 'e-mail,email,e-mail-cím,email cím', phone: 'telefon,telefonszám,mobil,mobilszám', company: 'cég,cégnév,vállalat', address: 'cím,lakcím,utca', city: 'város,település,helység', postal_code: 'irányítószám,irsz', country: 'ország', website: 'weboldal,honlap,website', source: 'forrás', tags: 'címkék,tagek', date_of_birth: 'születési dátum,születési idő,születésnap' },
  },
  cs: {
    days: ['dnes', 'zítra', 'pozítří'],
    wait: 'počkejte|čekejte|počkat|počkej|vyčkat|vyčkej|čekat|čekej|počká|čeká', hours: 'hodinách|hodinami|hodinou|hodinám|hodina|hodiny|hodinu|hodině|hodin|hod', minutes: 'minutách|minutami|minutou|minutám|minuta|minuty|minutu|minutě|minut|min', email: 'newsletteru|newslettery|newsletterů|newsletter|e-mailem|e-mailu|emailem|e-maily|e-mailů|e-mail|emailu|emaily|emailů|email|mail', tag: 'klíčové slovo|štítkem|štítek|štítku|štítky|štítků|tagu|tagy|tag', note: 'poznámkou|poznámka|poznámky|poznámku|poznámce|poznámek', notify: 'upozorněte|upozornění|informovat|informujte|upozornit|upozorni|informuj|oznámení|oznámit|oznamte|oznam', end: 'ukončete|zastavit|zastavte|ukončit|koncem|ukonči|zastav|konec|konce|konci|stop', yes: 'ano|jo', form: 'formulářem|formuláře|formuláři|formulářů|formulář', appointment: 'rezervace|rezervaci|rezervací|schůzkou|schůzka|schůzky|schůzku|schůzce|schůzek|termínu|termíny|termín', deal: 'obchodního případu|obchodním případem|obchodních případů|obchodní případy|obchodní případ|příležitosti|příležitost|obchod|dealu|dealy|deal', message: 'poptávka|poptávky|poptávku|zprávou|zpráva|zprávy|zprávu|zprávě|dotazu|zpráv|dotaz|chatu|chat', purchase: 'objednávka|objednávky|objednávku|objednávek|zaplaceno|zaplatila|zaplatil|zaplatí|nákupu|platba|nákup|koupě',
    columns: { first_name: 'jméno,křestní jméno', last_name: 'příjmení', name: 'celé jméno,jméno a příjmení', email: 'e-mail,email,e-mailová adresa', phone: 'telefon,mobil,telefonní číslo', company: 'firma,společnost', address: 'adresa,ulice', city: 'město,obec', postal_code: 'psč', country: 'země,stát', website: 'web,webové stránky,website', source: 'zdroj', tags: 'štítky,tagy', date_of_birth: 'datum narození' },
  },
  el: {
    days: ['σήμερα', 'αύριο', 'μεθαύριο'],
    wait: 'περιμένετε|περιμένει|αναμονής|περίμενε|περιμένω|περίμενα|αναμονή', hours: 'ώρας|ώρες|ωρών|ώρα', minutes: 'λεπτού|λεπτών|λεπτό|λεπτά', email: 'ηλεκτρονικό ταχυδρομείο|ενημερωτικό δελτίο|ενημερωτικά δελτία|newsletter|emails|email|email', tag: 'ετικέτας|ετικέτες|ετικετών|ετικέτα|tag', note: 'σημειώσεις|σημειώσεων|σημείωσης|σημείωση', notify: 'ειδοποιήσεις|ειδοποιήσεων|ειδοποίησης|ειδοποιήστε|ειδοποίηση|ειδοποίησε|ενημερώστε|ενημέρωσε|ενημέρωση', end: 'σταματήστε|διακοπή|σταμάτα|τέλους|τέλος|λήξη|στοπ', yes: 'ναι', form: 'φόρμας|φόρμες|φορμών|φόρμα', appointment: 'κρατήσεις|κρατήσεων|ραντεβού|κράτησης|κράτηση', deal: 'ευκαιρίες πώλησης|ευκαιρία πώλησης|συμφωνίες|συμφωνία|deals|deal', message: 'μηνύματος|μηνυμάτων|μηνύματα|αιτήματα|ερώτημα|μήνυμα|αίτημα|chat', purchase: 'παραγγελίας|παραγγελίες|παραγγελία|πληρωμένο|πληρωμή|πλήρωσε|αγοράς|αγορές|αγορά',
    columns: { first_name: 'όνομα,μικρό όνομα', last_name: 'επώνυμο,επίθετο', name: 'ονοματεπώνυμο,πλήρες όνομα', email: 'email,email,διεύθυνση email', phone: 'τηλέφωνο,κινητό', company: 'εταιρεία,επιχείρηση', address: 'διεύθυνση,οδός', city: 'πόλη,περιοχή', postal_code: 'τκ,ταχυδρομικός κώδικας', country: 'χώρα', website: 'ιστότοπος,ιστοσελίδα,website', source: 'πηγή', tags: 'ετικέτες,tags', date_of_birth: 'ημερομηνία γέννησης' },
  },
  nb: {
    days: ['i dag', 'i morgen', 'i overmorgen'],
    wait: 'venter|ventet|pauser|vente|pause|vent', hours: 'timene|timer|timen|time', minutes: 'minuttene|minutter|minuttet|minutt', email: 'nyhetsbrevene|nyhetsbrevet|nyhetsbrev|e-postene|e-posten|e-poster|e-post|epost', tag: 'merkelapper|stikkordet|merkelapp|stikkord|taggene|taggen|tagger|tagg', note: 'notatene|notatet|notater|notat', notify: 'informerer|gi beskjed|informere|informer|varsler|varslet|varsle|varsel', end: 'avslutte|slutten|avslutt|stoppe|slutt|stopp', yes: 'ja', form: '\\p{L}*skjema(?:et|er|ene)?', appointment: 'bookingen|bookinger|avtalene|avtalen|avtaler|booking|avtale|timen|time', deal: 'salgsmulighetene|salgsmuligheten|salgsmuligheter|salgsmulighet|deals|deal|salg', message: 'henvendelser|forespørsler|henvendelse|forespørsel|meldingene|meldingen|meldinger|melding|chat', purchase: 'bestillingen|bestillinger|bestilling|betaling|kjøpet|kjøpte|betalt|kjøp',
    columns: { first_name: 'fornavn', last_name: 'etternavn', name: 'navn,fullt navn', email: 'e-post,epost,e-postadresse', phone: 'telefon,telefonnummer,mobil,mobilnummer', company: 'firma,selskap,bedrift', address: 'adresse,gate,gateadresse', city: 'sted,poststed,by', postal_code: 'postnummer,postnr', country: 'land', website: 'nettsted,nettside,hjemmeside', source: 'kilde', tags: 'tagger', date_of_birth: 'fødselsdato' },
  },
  he: {
    days: ['היום', 'מחר', 'מחרתיים'],
    wait: 'ממתינים|להמתין|המתינו|המתנה|לחכות|מחכים|המתן|חכה|חכו', hours: 'שעתיים|שעות|שעה', minutes: 'דקות|דקה|דק׳', email: 'ניוזלטרים|אימיילים|ניוזלטר|אימייל|מיילים|דוא״ל|מייל', tag: 'תגיות|לתייג|תגית|תגים|תיוג|תג', note: 'הערות|פתקים|הערה|פתק', notify: 'להודיע|תודיעו|התראות|להתריע|הודעה|התראה|לעדכן|עדכנו', end: 'לסיים|סיימו|עצירה|לעצור|הפסקה|סיום|עצרו|סוף', yes: 'כן', form: 'טפסים|טופס', appointment: 'פגישות|הזמנות|פגישה|הזמנה|תורים|תור', deal: 'הזדמנויות מכירה|הזדמנות מכירה|עסקאות|דילים|עסקה|דיל', message: 'הודעות|צ׳אטים|הודעה|פנייה|פניות|צ׳אט', purchase: 'רכישות|הזמנות|רכישה|קנייה|קניות|הזמנה|שילמה|תשלום|שולם|שילם',
    columns: { first_name: 'שם פרטי', last_name: 'שם משפחה', name: 'שם,שם מלא', email: 'אימייל,מייל,דוא״ל,כתובת אימייל', phone: 'טלפון,נייד,מספר טלפון', company: 'חברה,שם החברה', address: 'כתובת,רחוב', city: 'עיר,יישוב', postal_code: 'מיקוד', country: 'מדינה,ארץ', website: 'אתר,אתר אינטרנט', source: 'מקור', tags: 'תגיות', date_of_birth: 'תאריך לידה' },
  },
  fa: {
    days: ['امروز', 'فردا', 'پس‌فردا'],
    wait: 'منتظر بمانید|منتظر بمان|صبر کنید|صبر کن|انتظار|صبر|مکث', hours: 'ساعت‌ها|ساعته|ساعات|ساعت', minutes: 'دقیقه‌ای|دقیقه‌ها|دقیقه|دقایق', email: 'خبرنامه‌ها|ایمیل‌ها|رایانامه|خبرنامه|ایمیل', tag: 'برچسب‌ها|کلیدواژه|برچسب|تگ‌ها|تگ', note: 'یادداشت‌ها|یادداشت|نوت', notify: 'اطلاع‌رسانی|اطلاع دهید|اطلاع بده|خبر دهید|خبر بده|اعلان', end: 'متوقف کنید|متوقف کن|پایان|تمام|توقف', yes: 'بله|آره', form: 'فرم‌ها|فرم', appointment: 'قرار ملاقات|قرارها|رزروها|قرار|رزرو|نوبت', deal: 'فرصت‌های فروش|معامله‌ها|فرصت فروش|معاملات|معامله', message: 'درخواست‌ها|پیام‌ها|درخواست|گفت‌وگو|پیام|چت', purchase: 'پرداخت‌شده|سفارش‌ها|خریدها|پرداخت|سفارش|خرید',
    columns: { first_name: 'نام,نام کوچک', last_name: 'نام خانوادگی,فامیلی', name: 'نام و نام خانوادگی,نام کامل', email: 'ایمیل,نشانی ایمیل,آدرس ایمیل', phone: 'تلفن,موبایل,شماره تلفن,شماره موبایل', company: 'شرکت,نام شرکت', address: 'آدرس,نشانی,خیابان', city: 'شهر', postal_code: 'کد پستی', country: 'کشور', website: 'وب‌سایت,سایت', source: 'منبع', tags: 'برچسب‌ها,برچسب,تگ‌ها', date_of_birth: 'تاریخ تولد' },
  },
  bn: {
    days: ['আজ', 'আগামীকাল', 'পরশু'],
    wait: 'অপেক্ষা করুন|অপেক্ষা করবে|অপেক্ষা করো|অপেক্ষা করা|অপেক্ষা', hours: 'ঘণ্টায়|ঘণ্টার|ঘন্টার|ঘণ্টা|ঘন্টা', minutes: 'মিনিটের|মিনিটে|মিনিট', email: 'নিউজলেটার|ইমেইল|ইমেইল|ইমেইল|মেইল', tag: 'ট্যাগটি|ট্যাগে|ট্যাগ|লেবেল', note: 'নোটটি|নোটে|নোট', notify: 'নোটিফিকেশন|নোটিফাই|জানানো|জানান|জানাও|অবহিত', end: 'সমাপ্ত|থামুন|বন্ধ|স্টপ|শেষ', yes: 'হ্যাঁ', form: 'ফর্মটি|ফর্ম|ফরম', appointment: 'অ্যাপয়েন্টমেন্ট|অ্যাপয়েনমেন্ট|বুকিং', deal: 'বিক্রয়ের সুযোগ|ডিলটি|ডিল', message: 'জিজ্ঞাসা|বার্তা|অনুরোধ|মেসেজ|চ্যাট', purchase: 'পেমেন্ট|অর্ডার|পরিশোধ|ক্রয়|কেনা',
    columns: { first_name: 'প্রথম নাম,নামের প্রথম অংশ', last_name: 'শেষ নাম,পদবি', name: 'নাম,পুরো নাম', email: 'ইমেইল,ইমেইল,ইমেইল ঠিকানা', phone: 'ফোন,মোবাইল,ফোন নম্বর', company: 'কোম্পানি,প্রতিষ্ঠান', address: 'ঠিকানা,রাস্তা', city: 'শহর,স্থান', postal_code: 'পোস্ট কোড,পোস্টাল কোড,জিপ', country: 'দেশ', website: 'ওয়েবসাইট', source: 'উৎস', tags: 'ট্যাগ', date_of_birth: 'জন্ম তারিখ' },
  },
};

const LISTS = Object.values(WORDS) as Words[];
const alone = (words: string) => `(?<![\\p{L}\\p{M}\\p{N}])(?:${words})(?![\\p{L}\\p{M}\\p{N}])`;
const JOINED = /[\p{Script=Devanagari}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Arabic}\p{Script=Thai}\p{Script=Bengali}\p{Script=Gujarati}\p{Script=Tamil}\p{Script=Telugu}]/u;

/** Text as the lists are written: one form per letter, western digits, single spaces. */
export const plain = (s: string): string =>
  s
    .normalize('NFKC')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
    .replace(/\s+/g, ' ')
    .trim();

const cache = new Map<string, RegExp>();
/** Does a shape of a flowchart say `key`, in any language? `whole`: and nothing else; `start`: it begins with it. */
export function says(text: string, key: keyof Shapes, where: 'anywhere' | 'whole' | 'start' = 'anywhere'): boolean {
  let re = cache.get(`${key}:${where}`);
  if (!re) {
    const other = LISTS.map((l) => l[key].normalize('NFKC')).map((w) => (JOINED.test(w) ? w : alone(w)));
    const all = [GERMAN_ENGLISH[key], ...other].join('|');
    cache.set(`${key}:${where}`, (re = new RegExp(where === 'whole' ? `^(?:${all})$` : where === 'start' ? `^(?:${all})` : all, 'iu')));
  }
  return re.test(plain(text));
}

/** The words for today, tomorrow and the day after in German, English and `lang`: one alternation and the days a match stands for. */
export function dayWords(lang?: UiLang | null): { source: string; offset: (word: string) => number } {
  const lists = [DAYS_DE, DAYS_EN, ...(lang && lang !== 'de' && lang !== 'en' && WORDS[lang] ? [WORDS[lang].days] : [])];
  const group = (i: number) => lists.map((d) => d[i]).join('|').normalize('NFC');
  const is = [0, 1, 2].map((i) => new RegExp(`^(?:${group(i)})$`, 'iu'));
  return { source: [group(2), group(0), group(1)].join('|'), offset: (w) => [2, 0, 1].find((i) => is[i].test(w)) ?? 0 };
}

const fold = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFKC').replace(/[\s_-]+/g, '');
let columns: Map<string, string> | undefined;
/** The contact field a column name of a contact list means, in the languages of WORDS. */
export function contactColumn(header: string): string | undefined {
  columns ??= new Map(LISTS.flatMap((l) => Object.entries(l.columns).flatMap(([field, names]) => names.split(',').map((n): [string, string] => [fold(n), field]))));
  return columns.get(fold(header));
}
