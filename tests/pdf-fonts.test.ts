import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { UI_LANGS } from '../server/i18n/lang.js';
import { latin, pdfOf, Page } from '../server/services/creator-pdf.js';
import { blankFile } from '../server/services/office-blank.js';
import { invoicePdf } from '../server/services/invoice-pdf.js';
import { hanFont, isRtl, needsFont, orderWords, pdfBreaks, pdfChars, pdfLayout, pdfTextWidth, printable } from '../server/services/pdf-fonts.js';
import { indexPdf, makeHybridPdf, objectText, readEmbeddedFiles } from '../server/services/zugferd-pdf.js';
import { BUYER, SELLER, doc } from './invoice-fixtures.js';

const s = (b: Uint8Array) => Buffer.from(b).toString('latin1');
const fonts = (b: Uint8Array) => [...new Set([...s(b).matchAll(/\/BaseFont \/[A-Z]{6}\+([A-Za-z-]+)/g)].map((m) => m[1]))].sort();
/** Characters the PDF gives back when somebody copies its text (ToUnicode maps and the texts next to the glyphs). */
function copied(b: Uint8Array): string {
  const pdf = Buffer.from(b);
  const raw = s(b);
  let out = '';
  const utf16 = (h: string) => Buffer.from(h, 'hex').swap16().toString('utf16le');
  for (const m of raw.matchAll(/\/ActualText <FEFF([0-9A-F]*)>/g)) out += utf16(m[1]);
  for (const m of raw.matchAll(/\/ToUnicode (\d+) 0 R/g)) {
    const at = raw.indexOf(`\n${m[1]} 0 obj\n`);
    const len = Number(/\/Length (\d+)/.exec(raw.slice(at, at + 200))![1]);
    const start = raw.indexOf('stream\n', at) + 7;
    const cmap = inflateSync(pdf.subarray(start, start + len)).toString('latin1');
    for (const c of cmap.matchAll(/^<[0-9A-F]{4}> <([0-9A-F]+)>$/gm)) out += utf16(c[1]);
  }
  return out;
}

const SCRIPTS: [string, string, string][] = [
  ['Cyrillic', 'Київський сад Щербакова', 'NotoSans-Regular'],
  ['Greek', 'Γιώργος Παπαδόπουλος', 'NotoSans-Regular'],
  ['Latin with marks', 'Nguyễn Łódź Işığı', 'NotoSans-Regular'],
  ['Arabic', 'مؤسسة النور للتجارة', 'NotoSansArabic-Regular'],
  ['Persian', 'گروه پژوهش می‌خواهد', 'NotoSansArabic-Regular'],
  ['Hebrew', 'חברת האור (ישראל)', 'NotoSansHebrew-Regular'],
  ['Hindi', 'श्रीमती लक्ष्मी शर्मा', 'NotoSansDevanagari-Regular'],
  ['Bengali', 'শ্রীমতী লক্ষ্মী দাস', 'NotoSansBengali-Regular'],
  ['Thai', 'ห้างหุ้นส่วนแสงทอง', 'NotoSansThai-Regular'],
  ['Chinese (simplified)', '光明贸易（中国）有限公司', 'NotoSansSC-Regular'],
  ['Chinese (traditional)', '光明貿易股份有限公司', 'NotoSansTC-Regular'],
  ['Japanese', 'ひかり商事株式会社', 'NotoSansJP-Regular'],
  ['Korean', '빛나무역 주식회사', 'NotoSansKR-Regular'],
];

describe('PDF text in every script', () => {
  it.each(SCRIPTS)('%s: an invoice embeds the right font, keeps every character and stays a readable PDF', (_n, name, font) => {
    const d = doc({ buyer: { ...BUYER, company: '', name }, items: [{ name, description: name, qty: 1, price_cents: 1000, tax_rate: 19 }], notes: name });
    const pdf = invoicePdf(d);
    expect(fonts(pdf)).toContain(font);
    // the item name is bold: a real bold where the font has one, an outline for the regular-only ones
    if (/(SC|TC|JP|KR)-/.test(font)) expect(s(pdf)).toContain('2 Tr');
    else expect(fonts(pdf)).toContain(font.replace('Regular', 'Bold'));
    const back = new Set(copied(pdf));
    for (const ch of name.replace(/[\s\u200c]/g, '')) expect(back.has(ch), ch).toBe(true);
    expect(pdf.length).toBeLessThan(120_000);
    // classic cross-reference table with every object where it says
    const idx = indexPdf(pdf);
    expect(objectText(pdf, idx, idx.root)).toContain('/Type /Catalog');
    expect(invoicePdf(d).equals(pdf)).toBe(true);
  });

  it('leaves texts of the base fonts alone', () => {
    const pdf = invoicePdf(doc());
    expect(s(pdf)).not.toContain('FontFile');
    for (const t of ['Grüße – „Zitat“ … 5 €', 'Übersicht\nzwei', 'nur 😀 Emoji', 'Zeichen\u200b ohne Breite', '1\u202f234\u202f€']) expect(needsFont(t), t).toBe(false);
    for (const t of ['Łódź', 'œuvre', 'Київ', '日本', 'שלום']) expect(needsFont(t), t).toBe(true);
    expect(pdfTextWidth('Hello', 10)).toBe(pdfTextWidth('Hello', 10, false, 'sans', false));
  });

  it('works inside a ZUGFeRD invoice', () => {
    const pdf = invoicePdf(doc({ seller: { ...SELLER, name: 'شركة الحديقة' }, buyer: { ...BUYER, name: '김민수' } }));
    const hybrid = makeHybridPdf(pdf, { xml: '<x/>', profile: 'en16931', meta: { title: 'T', author: 'شركة', subject: '', creator: '', producer: '', date: '2026-10-05T10:00:00Z' } });
    expect(readEmbeddedFiles(hybrid)[0].data.toString()).toBe('<x/>');
    expect(fonts(hybrid)).toEqual(fonts(pdf));
  });

  it('prints every letter of every interface language', () => {
    const root = join(import.meta.dirname, '..');
    const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
    for (const lang of UI_LANGS.filter((l) => !['de', 'en'].includes(l))) {
      const chars = new Set<string>();
      for (const f of walk(join(root, 'web/src/i18n', lang))) for (const ch of readFileSync(f, 'utf8').match(/[\p{L}\p{M}\p{N}]/gu) ?? []) chars.add(ch);
      expect(chars.size, lang).toBeGreaterThan(40);
      expect([...chars].filter((c) => !printable(c)), lang).toEqual([]);
    }
  });

  it('puts the title of the document into UTF-16 when it needs to', () => {
    expect(s(pdfOf([new Page()], { title: 'Rechnung' }))).toContain('/Title (Rechnung)');
    expect(s(pdfOf([new Page()], { title: 'Дім' }))).toContain('/Title <FEFF04140456043C>');
  });

  it('fills a blank office PDF with any script', () => {
    const pdf = blankFile('pdf', { text: 'Привіт\n你好' }) as Buffer;
    expect(fonts(pdf)).toEqual(['NotoSans-Regular', 'NotoSansSC-Regular']);
  });
});

describe('wrapping and order', () => {
  const WIDTH = 200;
  it('measures with the embedded font and never leaves the column', () => {
    for (const [n, text] of SCRIPTS) {
      const lay = pdfLayout(Array(12).fill(text).join(' '), 13, { maxWidth: WIDTH, lineHeight: 1.4 });
      expect(lay.embedded, n).toBe(true);
      expect(lay.lines.length, n).toBeGreaterThan(3);
      for (const l of lay.lines) expect(pdfTextWidth(l, 13, false, 'sans', true), `${n}: ${l}`).toBeLessThanOrEqual(WIDTH + 1);
    }
  });

  it('breaks Chinese and Japanese between characters, but no line starts with a full stop or ends with an opening bracket', () => {
    expect(pdfBreaks('你好。（再见）2026年')).toEqual(['你', '好。', '（再', '见）', '2026', '年']);
    const lay = pdfLayout('感谢您的订购。请在十四天内支付账单，谢谢。'.repeat(6), 13, { maxWidth: 171 });
    for (const l of lay.lines) expect(l).not.toMatch(/^[。，]/);
  });

  it('breaks Thai between words and keeps marks with their letter', () => {
    expect(pdfBreaks('ขอบคุณสำหรับคำสั่งซื้อ').length).toBeGreaterThan(2);
    expect(pdfBreaks('ขอบคุณสำหรับคำสั่งซื้อ').join('')).toBe('ขอบคุณสำหรับคำสั่งซื้อ');
    for (const c of pdfChars('ที่นี่')) expect(c).not.toMatch(/^\p{M}/u);
  });

  it('knows Chinese, Japanese and Korean apart', () => {
    expect(hanFont('上海市 绿色花园')).toBe('sc');
    expect(hanFont('臺北市 綠色花園')).toBe('tc');
    expect(hanFont('東京都 みどり')).toBe('jp');
    expect(hanFont('韓國 한국')).toBe('kr');
  });

  it('right-to-left paragraphs start on the right, their words run leftwards, numbers and Latin words do not', () => {
    expect(isRtl('שלום 25')).toBe(true);
    expect(isRtl('10115 תל אביב')).toBe(true);
    expect(isRtl('Rechnung שלום')).toBe(false);
    const p = new Page();
    p.para(10, 0, 'שלום לכולם', 300, 12);
    expect(p.prims[0]).toMatchObject({ anchor: 'end', x: 310, rtl: true });
    // each paragraph on its own: an English one below stays on the left, a line with only a number follows the text
    const q = new Page();
    q.para(10, 0, `${'שלום לכולם '.repeat(8)}\nHello world.\n22`, 150, 12);
    const side = q.prims.map((x) => (x as { anchor?: string }).anchor);
    expect(side.slice(-3)).toEqual(['end', 'start', 'end']);
    expect(side.slice(0, -2).every((x) => x === 'end')).toBe(true);
    const words = ['אבג', 'Hello', 'World', '12', 'דהו'].map((text, i) => ({ text, lead: i > 0 }));
    expect(orderWords(words, true).map((x) => (x.space ? '_' : words[x.index].text)).join('')).toBe(['דהו', 'Hello', 'World', '12', 'אבג'].join('_'));
    // a formatted word between brackets: "),": the comma ends up on the left, both run from right to left
    const mixed = orderWords([{ text: 'אבג', lead: false }, { text: '(', lead: true }, { text: 'דהו', lead: false }, { text: '),', lead: false }, { text: 'Hello.', lead: true }], true);
    expect(mixed.map((x) => x.text)).toEqual(['.', 'Hello', ' ', '),', 'דהו', '(', ' ', 'אבג']);
    expect(mixed.map((x) => x.rtl)).toEqual([true, false, true, true, true, true, true, true]);
  });

  it('keeps the joiners Persian and Bengali spelling needs and drops the stray ones', () => {
    expect(latin('می‌خواهد')).toBe('می‌خواهد');
    expect(latin('Mül\u200cler\u200b')).toBe('Müller');
  });
});
