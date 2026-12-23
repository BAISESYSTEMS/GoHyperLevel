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

/** The other languages: Latin and Arabic words stand alone, the other scripts write words together. Column names are separated by commas (upper case, spaces, hyphens and accents do not matter). */
const WORDS: Record<Exclude<UiLang, 'de' | 'en'>, Shapes & { days: Days; columns: Partial<Record<Field, string>> }> = {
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
};

const LANGS = Object.keys(WORDS) as (keyof typeof WORDS)[];
const alone = (words: string) => `(?<![\\p{L}\\p{M}\\p{N}])(?:${words})(?![\\p{L}\\p{M}\\p{N}])`;
const JOINED = /[\p{Script=Devanagari}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Arabic}]/u;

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
    const other = LANGS.map((l) => WORDS[l][key].normalize('NFKC')).map((w) => (JOINED.test(w) ? w : alone(w)));
    const all = [GERMAN_ENGLISH[key], ...other].join('|');
    cache.set(`${key}:${where}`, (re = new RegExp(where === 'whole' ? `^(?:${all})$` : where === 'start' ? `^(?:${all})` : all, 'iu')));
  }
  return re.test(plain(text));
}

/** The words for today, tomorrow and the day after in German, English and `lang`: one alternation and the days a match stands for. */
export function dayWords(lang?: UiLang | null): { source: string; offset: (word: string) => number } {
  const lists = [DAYS_DE, DAYS_EN, ...(lang && lang !== 'de' && lang !== 'en' ? [WORDS[lang].days] : [])];
  const group = (i: number) => lists.map((d) => d[i]).join('|').normalize('NFC');
  const is = [0, 1, 2].map((i) => new RegExp(`^(?:${group(i)})$`, 'iu'));
  return { source: [group(2), group(0), group(1)].join('|'), offset: (w) => [2, 0, 1].find((i) => is[i].test(w)) ?? 0 };
}

const fold = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').normalize('NFKC').replace(/[\s_-]+/g, '');
let columns: Map<string, string> | undefined;
/** The contact field a column name of a contact list means, in the languages of WORDS. */
export function contactColumn(header: string): string | undefined {
  columns ??= new Map(LANGS.flatMap((l) => Object.entries(WORDS[l].columns).flatMap(([field, names]) => names.split(',').map((n): [string, string] => [fold(n), field]))));
  return columns.get(fold(header));
}
