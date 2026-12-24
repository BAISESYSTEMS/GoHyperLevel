import { describe, expect, it } from 'vitest';
import { areas, englishTexts, textsOf } from '../scripts/i18n-gaps';
import { UI_LANGS } from '../server/i18n/lang';
import { commandOf } from '../server/modules/teamchat-commands';

/**
 * What is not language stays as it is in every translation, in the web app, the tours and the server's texts: chat commands the
 * server knows (/aufgabe, /task …), {placeholders}, {{merge tags}} and code words (snake_case, PGHL_VARIABLES, /api/ paths, HTML tags).
 * A translation may follow the German or the English text. Everything else needs its line in one of the lists below.
 */

/** The word a mail shows when the first name is missing: one per language, or none. Never the German one by accident. */
const STAND_IN: Record<string, string> = {
  en: 'there', es: '', fr: 'à vous', pt: 'você', it: 'a te', tr: 'değerli müşterimiz', id: 'Kakak', hi: 'जी', ja: 'お客様', ko: '고객', ar: 'بك',
  nl: 'daar', uk: 'друже', pl: '', sv: 'du', th: 'คุณ',
  zh: '客户',
  'zh-Hant': '您',
  ru: 'друг',
  da: 'du',
  vi: 'bạn',
  ro: '',
  hu: 'Ügyfelünk',
  cs: '',
  el: '',
  nb: 'du',
  he: 'לכם',
  fa: 'دوست عزیز',
  bn: 'বন্ধু',
};
/** Further stand-ins of single languages. */
const ALSO: Record<string, string[]> = { es: ['cliente'] };

/** Invented names in the German texts; a translation may invent its own. */
const SAMPLES = ['telefon_hotline', 'p_projekte', 'onboarding_fertig', 'bestellung_versendet', 'kundennummer', '{{var.datum}}', '{geschweiften Klammern}'];

type Kind = 'command' | 'placeholder' | 'merge tag' | 'code';
const SLASH = /(?<![A-Za-z0-9/.:_-])\/([A-Za-z]+|\p{L}[\p{L}\p{M}]*)/gu;
const HTML = /<\/?(?:a|b|br|button|code|div|em|form|h[1-6]|i|iframe|img|input|li|link|meta|ol|p|script|small|span|strong|style|table|td|tr|u|ul)(?=[\s>/])/gi;
const CODE = [/(?<![\w<>])[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+(?![\w<])/g, /(?<![\w.<>/{-])[a-z][a-z0-9]*(?:_[a-z0-9]+)+(?![\w<])/g, /(?<![\w<])\/api\/[\w/:-]*\w/g, HTML];

const all = (s: string, re: RegExp) => s.match(re) ?? [];
const commands = (s: string) => [...s.matchAll(SLASH)].map((m) => commandOf(`/${m[1]}`)?.name ?? `unknown: /${m[1]}`).sort().join(' ');
/** Without the stand-in word and with <names> of any language: {{var.typeform.<referenz>}}. */
const tags = (s: string) => all(s, /\{\{[^{}]*\}\}/g).map((x) => x.replace(/\|.*\}\}$/, '|}}').replace(/<[^>]*>/g, '<>')).sort().join(' ');
const code = (s: string) => CODE.flatMap((re) => all(s, re)).map((x) => x.toLowerCase()).sort().join(' ');
const slots = (s: string) => new Set(all(s, /(?<!\{)\{[\w.]+\}(?!\})/g));

/** What a translation changed that has to stay. `form`: the plural form, `''` for a plain text. */
function changed(de: string, en: string[], text: string, form = ''): Kind[] {
  const refs = [de, ...en];
  const out: Kind[] = [];
  if ([...de.matchAll(SLASH)].some((m) => commandOf(`/${m[1]}`)) && !refs.some((r) => commands(r) === commands(text))) out.push('command');
  const own = slots(text);
  // a plural form may add the number; those that stand for one number (“no days”, “two days”) may leave it out
  const few = ['zero', 'one', 'two'].includes(form);
  const fits = (r: Set<string>) => [...own].every((x) => r.has(x) || (form && x === '{n}')) && (few || [...r].every((x) => own.has(x)));
  const sample = SAMPLES.some((x) => de.includes(x));
  if (!sample && !refs.some((r) => fits(slots(r)))) out.push('placeholder');
  if (!sample && !refs.some((r) => tags(r) === tags(text))) out.push('merge tag');
  if (!sample && !refs.some((r) => code(r) === code(text))) out.push('code');
  return out;
}
const forms = (v: unknown): [string, string][] => (typeof v === 'string' ? [['', v]] : Object.entries(v as object).filter((x): x is [string, string] => typeof x[1] === 'string'));

describe('the rule', () => {
  it('sees a translated command, placeholder, merge tag and code word', () => {
    const de = 'Mit /aufgabe und {name}: {{contact.first_name|du}}, siehe PGHL_BASE_URL';
    expect(changed(de, [], 'With /task and {name}: {{contact.first_name|there}}, see PGHL_BASE_URL')).toEqual([]);
    expect(changed(de, [], 'Con /tarea y {nombre}: {{contacto.nombre|}}, véase PGHL_URL_BASE')).toEqual(['command', 'placeholder', 'merge tag', 'code']);
    expect(changed('Mit /agent', [], 'com /agente')).toEqual(['command']);
    expect(changed('Mit /aufgabe', [], 'з /завдання')).toEqual(['command']);
    expect(changed('Mit /kontakt und /agent', [], '/kontaktと/agentで')).toEqual([]);
    expect(changed('Alle {n} Tage', ['Every day', 'Every {n} days'], 'Var {n}:e dag', 'other')).toEqual([]);
    expect(changed('{n} Tage', ['{n} days'], 'jours', 'other')).toEqual(['placeholder']);
  });
});

describe.each(UI_LANGS.filter((l) => l !== 'de'))('%s', (lang) => {
  it('keeps commands, placeholders, merge tags and code words, and has its own stand-in for a first name', async () => {
    const en = await englishTexts();
    const english = new Map(areas(en));
    const wrong: string[] = [];
    for (const [area, texts] of areas(lang === 'en' ? en : await textsOf(lang)))
      for (const [de, value] of Object.entries(texts)) {
        const other = lang === 'en' ? undefined : english.get(area)?.[de];
        const refs = other === undefined ? [] : forms(other).map((x) => x[1]);
        for (const [form, text] of forms(value)) {
          // English names what is only a code word in German: not_empty → is not empty
          const kinds = changed(de, refs, text, form).filter((k) => !(k === 'code' && lang === 'en' && /^\w+$/.test(de)));
          for (const m of text.matchAll(/\{\{contact\.first_name\|([^{}]*)\}\}/g)) if (![STAND_IN[lang], '', ...(ALSO[lang] ?? [])].includes(m[1])) wrong.push(`${area}: stand-in “${m[1]}” in ${text}`);
          if (kinds.length) wrong.push(`${area}: ${kinds.join(', ')} – ${de} → ${text}`);
        }
      }
    expect(STAND_IN, `${lang} needs its line`).toHaveProperty(lang);
    expect(wrong).toEqual([]);
  }, 60_000);
});
