import { describe, expect, it } from 'vitest';
import { guessContactField } from '../server/core/csv';
import { UI_LANGS } from '../server/i18n/lang';
import { says } from '../server/i18n/words';
import { flowchartToWorkflow } from '../server/modules/canvas-integrations';

/** The hints in the app are translated: what they tell people to type has to be understood (server/i18n/words.ts). */
const texts = async (lang: string, ns: string): Promise<Record<string, unknown>> => (await import(`../web/src/i18n/${lang}/${ns}.ts`)).default;

describe('words people type', () => {
  it('reads the example columns of the contact import in every language', async () => {
    for (const lang of UI_LANGS) {
      const sample = lang === 'de' ? 'Vorname,Nachname,E-Mail' : String((await texts(lang, 'contacts'))['Vorname,Nachname,E-Mail']);
      expect(sample.split(',').map(guessContactField), `${lang}: ${sample}`).toEqual(['first_name', 'last_name', 'email']);
    }
    const cases: [string, string][] = [['Téléphone portable', ''], ['Nom complet', 'name'], ['Código postal', 'postal_code'], ['CEP', 'postal_code'], ['Città', 'city'], ['Cep Telefonu', 'phone'], ['ŞEHİR', 'city'], ['Nama Lengkap', 'name'], ['फ़ोन नंबर', 'phone'], ['メールアドレス', 'email'], ['전화번호', 'phone'], ['البريد الإلكتروني', 'email']];
    for (const [h, f] of cases) expect(guessContactField(h) ?? '', h).toBe(f);
  });

  it('turns flowcharts in every language into the same workflow', () => {
    const chart = (labels: string[]) => {
      const node = (id: string, text: string, y: number) => ({ id, type: 'rect', x: 0, y, w: 160, h: 60, text });
      const arrow = (a: string, b: string) => ({ id: `${a}${b}`, type: 'arrow', x: 0, y: 0, w: 1, h: 1, start: { id: a }, end: { id: b } });
      return [...labels.map((t, i) => node(`n${i}`, t, i * 100)), ...labels.slice(1).map((_, i) => arrow(`n${i}`, `n${i + 1}`))] as unknown as Parameters<typeof flowchartToWorkflow>[0];
    };
    const samples: Record<string, string[]> = {
      de: ['Kontaktformular', 'Willkommensmail', 'Warte 2 Tage', 'SMS senden', 'Tag: VIP', 'Anrufen'],
      en: ['Contact form', 'Email: welcome', 'Wait 2 days', 'SMS', 'Tag: VIP', 'Call'],
      es: ['Formulario', 'Correo de bienvenida', 'Esperar 2 días', 'SMS', 'Etiqueta: VIP', 'Llamar'],
      fr: ['Formulaire', 'E-mail de bienvenue', 'Attendre 2 jours', 'SMS', 'Tag : VIP', 'Appeler'],
      pt: ['Formulário', 'E-mail de boas-vindas', 'Aguardar 2 dias', 'SMS', 'Tag: VIP', 'Ligar'],
      it: ['Modulo', 'Email di benvenuto', 'Attendi 2 giorni', 'SMS', 'Tag: VIP', 'Chiamare'],
      tr: ['Form', 'E-posta gönder', '2 gün bekle', 'SMS', 'Etiket: VIP', 'Ara'],
      id: ['Formulir', 'Email sambutan', 'Tunggu 2 hari', 'SMS', 'Tag: VIP', 'Telepon'],
      hi: ['फ़ॉर्म', 'ईमेल भेजें', '2 दिन इंतज़ार', 'SMS', 'टैग: VIP', 'कॉल करें'],
      ja: ['フォーム', 'メールを送る', '2日待機', 'SMS', 'タグ：VIP', '電話する'],
      ko: ['양식', '이메일 보내기', '2일 대기', 'SMS', '태그: VIP', '전화하기'],
      ar: ['نموذج', 'بريد إلكتروني ترحيبي', 'انتظر يومين', 'SMS', 'علامة: VIP', 'اتصال'],
    };
    for (const lang of UI_LANGS) {
      const wf = flowchartToWorkflow(chart(samples[lang]));
      expect(wf.trigger.type, lang).toBe('form.submitted');
      expect(wf.steps.map((s) => s.type), lang).toEqual(['send_email', 'wait', 'send_sms', 'add_tag', 'create_task']);
      expect(wf.steps[1], lang).toMatchObject({ amount: 2, unit: 'days' });
      expect(wf.steps[3].tags, lang).toEqual(['VIP']);
    }
    expect(flowchartToWorkflow(chart(['Start', '3時間待つ'])).steps[0]).toMatchObject({ type: 'wait', amount: 3, unit: 'hours' });
    expect(['Ja', 'yes', 'Sí', 'Oui', 'Sim', 'Evet', 'हाँ', 'はい', '예', 'نعم'].every((t) => says(t, 'yes', 'start'))).toBe(true);
    expect(['Nein', 'no', 'Non', 'Não', 'Hayır', 'いいえ', '아니요', 'لا'].some((t) => says(t, 'yes', 'start'))).toBe(false);
  });
});
