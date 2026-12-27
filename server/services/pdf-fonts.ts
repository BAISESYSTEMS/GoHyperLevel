import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import bidiFactory, { type Bidi } from 'bidi-js';
import * as hb from 'harfbuzzjs';
import type { FontKey } from './canvas-model.js';
import { layoutText, textWidth, type TextLayout } from './canvas-text.js';

/**
 * Text outside Western European in our PDFs. The PDF base fonts only know WinAnsi, so a text with any other character is
 * drawn with an embedded Noto font: shaped by HarfBuzz (joined Arabic letters, Indic conjuncts, Thai marks), put into
 * reading order with the Unicode Bidirectional Algorithm, and embedded as a subset that holds only the glyphs in use.
 * A text the base fonts can print never comes here – those PDFs stay exactly as small as they were.
 *
 * Fonts: server/assets/fonts (SIL OFL 1.1, see NOTICE), read on first use. The variable fonts bring a real bold; the
 * Chinese, Japanese and Korean ones are regular only and get their bold from a thin outline. Characters no font has
 * (emoji, scripts that are not covered) print as "?".
 */

type FontId = 'sans' | 'arabic' | 'hebrew' | 'deva' | 'beng' | 'thai' | 'sc' | 'tc' | 'jp' | 'kr';

const FILES: Record<FontId, string> = {
  sans: 'NotoSans.ttf',
  arabic: 'NotoSansArabic.ttf',
  hebrew: 'NotoSansHebrew.ttf',
  deva: 'NotoSansDevanagari.ttf',
  beng: 'NotoSansBengali.ttf',
  thai: 'NotoSansThai.ttf',
  sc: 'NotoSansSC-Regular.otf',
  tc: 'NotoSansTC-Regular.otf',
  jp: 'NotoSansJP-Regular.otf',
  kr: 'NotoSansKR-Regular.otf',
};
const CJK: FontId[] = ['sc', 'jp', 'tc', 'kr'];
const isCjk = (f: FontId) => CJK.includes(f);

// Next to the sources in development, copied next to the compiled server by scripts/copy-fonts.mjs.
const FONT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'fonts');

interface Loaded {
  id: FontId;
  data: Buffer;
  face: hb.Face;
  regular: hb.Font;
  bold: hb.Font;
  /** CID-keyed CFF: glyph → CID. TrueType fonts use the glyph number itself. */
  cids: Uint16Array | null;
}

const loaded = new Map<FontId, Loaded>();
function load(id: FontId): Loaded {
  let f = loaded.get(id);
  if (f) return f;
  const data = readFileSync(join(FONT_DIR, FILES[id]));
  const face = new hb.Face(new hb.Blob(data));
  const regular = new hb.Font(face);
  let bold = regular;
  if (!isCjk(id)) {
    regular.setVariations([new hb.Variation('wght', 400), new hb.Variation('wdth', 100)]);
    bold = new hb.Font(face);
    bold.setVariations([new hb.Variation('wght', 700), new hb.Variation('wdth', 100)]);
  }
  f = { id, data, face, regular, bold, cids: isCjk(id) ? cffCids(sfntTable(data, 'CFF ')) : null };
  loaded.set(id, f);
  return f;
}

// --- which font for which character ------------------------------------------------------------------------------------------

const within = (c: number, ...r: number[]) => {
  for (let i = 0; i < r.length; i += 2) if (c >= r[i] && c <= r[i + 1]) return true;
  return false;
};

function preferred(c: number, han: FontId): FontId {
  if (c < 0x590) return 'sans';
  if (within(c, 0x590, 0x5ff, 0xfb1d, 0xfb4f)) return 'hebrew';
  if (within(c, 0x600, 0x6ff, 0x750, 0x77f, 0x870, 0x8ff, 0xfb50, 0xfdff, 0xfe70, 0xfefe)) return 'arabic';
  if (within(c, 0x900, 0x97f, 0xa8e0, 0xa8ff, 0x1cd0, 0x1cff)) return 'deva';
  if (within(c, 0x980, 0x9ff)) return 'beng';
  if (within(c, 0xe00, 0xe7f)) return 'thai';
  if (within(c, 0x1100, 0x11ff, 0x3130, 0x318f, 0xa960, 0xa97f, 0xac00, 0xd7ff)) return 'kr';
  if (within(c, 0x3040, 0x30ff, 0x31f0, 0x31ff, 0xff66, 0xff9f)) return 'jp';
  if (within(c, 0x2e80, 0xa4cf, 0xf900, 0xfaff, 0xfe30, 0xfe4f, 0xff00, 0xffef, 0x20000, 0x3ffff)) return han;
  return 'sans';
}

const has = (id: FontId, c: number) => load(id).regular.nominalGlyph(c) !== undefined;

/** The font that has the character, or null. */
function fontFor(c: number, han: FontId): FontId | null {
  const p = preferred(c, han);
  if (has(p, c)) return p;
  if (p !== 'sans' && has('sans', c)) return 'sans';
  // Symbols, circled numbers and rare ideographs: only then look through the big fonts.
  if (within(c, 0x2100, 0x2bff, 0x2e80, 0xa4cf, 0xf900, 0xfaff, 0xfe30, 0xfe4f, 0xff00, 0xffef, 0x20000, 0x3ffff)) for (const f of CJK) if (f !== p && has(f, c)) return f;
  return null;
}

/** Characters that take no space and are only instructions for shaping (joiners, marks of direction, variation selectors). */
const IGNORABLE = /[\u00ad\u034f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufe00-\ufe0f\ufeff]|\udb40[\udd00-\uddef]/g;
const JOINER = /[\u200c\u200d]/;

/** Everything the base fonts print (see WIN in canvas-pdf.ts), control characters and spaces the caller turns into plain ones. */
const BASE = /^[\u0000-\u00ff€‚„…‘’“”•–—™‹›]*$/;

/** Spaces of other widths and the non-breaking hyphen → the plain characters every font has. */
export const plainSpaces = (s: string) => (/[\u2000-\u200a\u2010\u2011\u202f\u205f]/.test(s) ? s.replace(/[\u2000-\u200a\u202f\u205f]/g, ' ').replace(/[\u2010\u2011]/g, '-') : s);

/** Can the PDFs print this character (in the base fonts or an embedded one)? */
export const printable = (ch: string) => BASE.test(ch) || plainSpaces(ch) !== ch || ch.replace(IGNORABLE, '') === '' || fontFor(ch.codePointAt(0)!, 'sc') !== null;

/** True when the text has a character that the base fonts lack and one of the embedded fonts can draw. */
export function needsFont(s: string): boolean {
  if (BASE.test(s)) return false;
  const t = plainSpaces(s).replace(IGNORABLE, '');
  if (BASE.test(t)) return false;
  for (const ch of t) if (!BASE.test(ch) && fontFor(ch.codePointAt(0)!, 'sc')) return true;
  return false;
}

// --- Chinese, Japanese or Korean: the same code points look different, so the whole document decides -------------------------------

let gb2312: Set<string> | null = null;
/** The 6 763 characters of GB 2312: an ideograph outside it is, in everyday text, a traditional one. */
function simplifiedSet(): Set<string> {
  if (gb2312) return gb2312;
  const bytes: number[] = [];
  for (let hi = 0xb0; hi <= 0xf7; hi++) for (let lo = 0xa1; lo <= 0xfe; lo++) bytes.push(hi, lo);
  return (gb2312 = new Set(new TextDecoder('gbk').decode(new Uint8Array(bytes))));
}

export function hanFont(text: string): 'sc' | 'tc' | 'jp' | 'kr' {
  if (/[\u3040-\u30ff\uff66-\uff9f]/.test(text)) return 'jp';
  if (/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7ff]/.test(text)) return 'kr';
  if (/[\u3100-\u312f\u31a0-\u31bf]/.test(text)) return 'tc';
  let trad = 0;
  let simp = 0;
  for (const ch of new Set(text.match(/\p{Script=Han}/gu) ?? [])) {
    if (!simplifiedSet().has(ch)) trad++;
    else if (!has('tc', ch.codePointAt(0)!)) simp++;
  }
  return trad > simp ? 'tc' : 'sc';
}

// --- reading order --------------------------------------------------------------------------------------------------------------

// The package exports the factory itself (CommonJS); its types describe a default export.
const bidi = (bidiFactory as unknown as () => Bidi)();
const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/;

/** Does a paragraph read from right to left? Its first letter decides. */
export const isRtl = (s: string) => RTL.test(s) && (bidi.getEmbeddingLevels(s, 'auto').paragraphs[0]?.level ?? 0) % 2 === 1;

/** Puts the pieces of a line (each with its bidi level) into the order they stand on paper, left to right. */
function visual<T extends { level: number }>(runs: T[]): T[] {
  const out = [...runs];
  const top = Math.max(0, ...out.map((r) => r.level));
  for (let l = top; l > 0; l--) {
    for (let i = 0; i < out.length; i++) {
      if (out[i].level < l) continue;
      let j = i;
      while (j < out.length && out[j].level >= l) j++;
      out.splice(i, j - i, ...out.slice(i, j).reverse());
      i = j;
    }
  }
  return out;
}

/**
 * The words of one line and the spaces between them, from left to right as they stand on paper: `index` is the word, `space`
 * says that this piece is the space in front of it. A word whose parts run in different directions ("Hello)," at the end of a
 * Hebrew sentence) comes in several pieces: `text` is the part, `rtl` its direction.
 */
export function orderWords(words: { text: string; lead: boolean }[], rtl: boolean): { index: number; space: boolean; text: string; rtl: boolean }[] {
  const { levels } = bidi.getEmbeddingLevels(words.map((w) => (w.lead ? ' ' : '') + w.text).join(''), rtl ? 'rtl' : 'ltr');
  let pos = 0;
  const pieces = words.flatMap((w, index) => {
    const out = w.lead ? [{ index, space: true, text: ' ', level: levels[pos++] ?? 0 }] : [];
    for (let from = 0; from < w.text.length; ) {
      const level = levels[pos + from] ?? 0;
      let to = from + 1;
      while (to < w.text.length && (levels[pos + to] ?? 0) === level) to++;
      out.push({ index, space: false, text: w.text.slice(from, to), level });
      from = to;
    }
    pos += w.text.length;
    return out;
  });
  return visual(pieces).map(({ level, ...p }) => ({ ...p, rtl: level % 2 === 1 }));
}

// --- shaping -------------------------------------------------------------------------------------------------------------------------

interface Glyph {
  gid: number;
  /** Advance and offset in 1/1000 em. */
  adv: number;
  dx: number;
  dy: number;
  /** The characters this glyph stands for ('' for the second and later glyphs of a group). */
  text: string;
  /** How many glyphs draw this group of characters, on its first glyph on paper (0 on the others). */
  group: number;
}
interface Run {
  font: FontId;
  rtl: boolean;
  glyphs: Glyph[];
  text: string;
  /** Left to right, and the glyphs do not map one to one to characters: the PDF gets the text of the run next to it. */
  complex: boolean;
}

const mirrored = (f: Loaded, ch: string, gid: number) => {
  const m = bidi.getMirroredCharacter(ch);
  return m && f.regular.nominalGlyph(m.codePointAt(0)!) === gid ? m : ch;
};

const buffer = new hb.Buffer();

function shapeRun(font: FontId, text: string, rtl: boolean, bold: boolean): Run {
  const f = load(font);
  buffer.reset();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  buffer.setDirection(rtl ? hb.Direction.RTL : hb.Direction.LTR);
  hb.shape(bold ? f.bold : f.regular, buffer);
  const infos = buffer.getGlyphInfos();
  const pos = buffer.getGlyphPositions();
  const starts = [...new Set(infos.map((i) => i.cluster))].sort((a, b) => a - b);
  const end = new Map(starts.map((s, i) => [s, starts[i + 1] ?? text.length]));
  const size = new Map<number, number>();
  for (const g of infos) size.set(g.cluster, (size.get(g.cluster) ?? 0) + 1);
  const seen = new Set<number>();
  let complex = false;
  const glyphs = infos.map((g, i) => {
    const first = !seen.has(g.cluster);
    seen.add(g.cluster);
    let t = first ? text.slice(g.cluster, end.get(g.cluster)) : '';
    // Readers put right-to-left text back into order themselves; they expect the bracket as it looks on paper.
    if (rtl) t = [...t].length === 1 ? mirrored(f, t, g.codepoint) : t;
    else if ([...t].length !== 1) complex = true;
    return { gid: g.codepoint, adv: pos[i].xAdvance, dx: pos[i].xOffset, dy: pos[i].yOffset, text: t, group: first ? size.get(g.cluster)! : 0 };
  });
  return { font, rtl, glyphs, text, complex };
}

/** One line → its runs from left to right as they stand on paper. */
function shapeLine(raw: string, o: { bold: boolean; rtl: boolean; han: FontId }): Run[] {
  const text = plainSpaces(raw).replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ');
  // brackets and commas on their own follow the paragraph; a line with only a phone number is left as it is
  const levels = RTL.test(text) || (o.rtl && !/[\p{L}\p{N}]/u.test(text)) ? bidi.getEmbeddingLevels(text, o.rtl ? 'rtl' : 'ltr').levels : null;
  const runs: { font: FontId; level: number; text: string }[] = [];
  let i = 0;
  for (const ch of text) {
    const level = levels ? levels[i] : 0;
    i += ch.length;
    const cur = runs[runs.length - 1];
    if (ch.replace(IGNORABLE, '') === '') {
      // joiners matter inside a word of the same font, everything else is not drawn
      if (JOINER.test(ch) && cur && cur.font !== 'sans') cur.text += ch;
      continue;
    }
    const c = ch.codePointAt(0)!;
    let font = ch === ' ' && cur && has(cur.font, c) ? cur.font : fontFor(c, o.han);
    // a combining mark stays with its letter
    if (cur && /\p{M}/u.test(ch) && has(cur.font, c)) font = cur.font;
    const out = font ? ch : '?';
    font ??= 'sans';
    if (cur && cur.font === font && cur.level === level) cur.text += out;
    else runs.push({ font, level, text: out });
  }
  return visual(runs).map((r) => shapeRun(r.font, r.text, r.level % 2 === 1, o.bold));
}

const widthOf = (runs: Run[]) => runs.reduce((s, r) => s + r.glyphs.reduce((a, g) => a + g.adv, 0), 0);

// --- measuring and wrapping (the layout code asks here instead of canvas-text) -----------------------------------------------------------

const widths = new Map<string, number>();
/** Width in px as the PDF writer will draw it. `embedded`: the text belongs to a paragraph with an embedded font. */
export function pdfTextWidth(s: string, size: number, bold = false, font: FontKey = 'sans', embedded = needsFont(s)): number {
  if (!embedded) return textWidth(s, size, bold, font);
  const key = `${bold ? 1 : 0}${s}`;
  let w = widths.get(key);
  if (w === undefined) {
    if (widths.size > 5000) widths.clear();
    w = widthOf(shapeLine(s, { bold, rtl: false, han: hanFont(s) }));
    widths.set(key, w);
  }
  return (w / 1000) * size;
}

const graphemes = new Intl.Segmenter('und', { granularity: 'grapheme' });
const thaiWords = new Intl.Segmenter('th', { granularity: 'word' });
/** User-visible characters: a letter never loses its marks at the end of a line. */
export const pdfChars = (s: string) => Array.from(graphemes.segment(s), (x) => x.segment);

const IDEO = '\\u2e80-\\u312f\\u31a0-\\ua4cf\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff01-\\uff9f\\u{20000}-\\u{3ffff}';
const IDEO_PARTS = new RegExp(`[${IDEO}]|[^${IDEO}]+`, 'gu');
const HAS_IDEO = new RegExp(`[${IDEO}]`, 'u');
const NOT_FIRST = /^[、。，．・：；？！）］｝〕〉》」』】ー々ぁぃぅぇぉっゃゅょァィゥェォッャュョ,.!?;:)\]}%]/;
const NOT_LAST = /[（［｛〔〈《「『【([{]$/;

/** Chinese, Japanese and Thai have no spaces between words: the places inside a "word" where a line may break. */
export function pdfBreaks(word: string): string[] {
  let parts: string[];
  if (/[\u0e00-\u0e7f]/.test(word)) parts = Array.from(thaiWords.segment(word), (x) => x.segment);
  else if (HAS_IDEO.test(word)) parts = word.match(IDEO_PARTS) ?? [word];
  else return [word];
  const out: string[] = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last !== undefined && (NOT_FIRST.test(p) || NOT_LAST.test(last) || /^\p{M}/u.test(p))) out[out.length - 1] = last + p;
    else out.push(p);
  }
  return out;
}

/** `layoutText` with the real widths of the embedded font where the text needs one. */
export function pdfLayout(text: string, size: number, o: { maxWidth?: number; bold?: boolean; font?: FontKey; lineHeight?: number; maxLines?: number } = {}): TextLayout & { embedded: boolean; rtl: boolean[] } {
  if (!needsFont(text)) return { ...layoutText(text, size, o), embedded: false, rtl: [] };
  const opts = { ...o, measure: (s: string) => pdfTextWidth(s, size, o.bold, o.font, true), breaks: pdfBreaks, chars: pdfChars };
  const lay = layoutText(text, size, opts);
  // every paragraph has its own direction; one without letters (a number) follows the whole text
  const all = isRtl(text);
  const parts = text.split(/\r?\n/);
  const rtl = !RTL.test(text) || parts.length === 1 ? lay.lines.map(() => all) : parts.flatMap((p) => layoutText(p, size, { ...opts, maxLines: undefined }).lines.map(() => (/\p{L}/u.test(p) ? isRtl(p) : all)));
  return { ...lay, embedded: true, rtl };
}

// --- the embedded fonts of one document ----------------------------------------------------------------------------------------------------

const n = (v: number) => {
  const r = Math.round(v * 1000) / 1000;
  return Object.is(r, -0) ? '0' : String(r);
};
const hex4 = (v: number) => v.toString(16).toUpperCase().padStart(4, '0');
/** A PDF text string in UTF-16BE with byte-order mark (titles, the text behind a run). */
export const utf16 = (s: string) => `<FEFF${Buffer.from(s, 'utf16le').swap16().toString('hex').toUpperCase()}>`;

interface Used {
  name: string;
  font: Loaded;
  bold: boolean;
  /** glyph → the text it stands for */
  glyphs: Map<number, string>;
}

export class PdfFonts {
  private used = new Map<string, Used>();
  /** `text`: everything the document prints, to tell Chinese, Japanese and Korean apart. */
  constructor(text: string) {
    this.han = /\p{Script=Han}/u.test(text) ? hanFont(text) : 'sc';
  }
  private han: FontId;

  private use(id: FontId, bold: boolean): Used {
    const real = bold && !isCjk(id);
    const key = `${id}${real ? '-bold' : ''}`;
    let u = this.used.get(key);
    if (!u) this.used.set(key, (u = { name: `U${this.used.size + 1}`, font: load(id), bold: real, glyphs: new Map() }));
    return u;
  }

  /** Shapes a line: its width in px and the operators that draw it with the baseline starting at (x, y) of a flipped page. */
  line(text: string, size: number, o: { bold?: boolean; italic?: boolean; rtl?: boolean; color: string }): { width: number; ops: (x: number, y: number, squeeze?: number) => string } {
    const runs = shapeLine(text, { bold: !!o.bold, rtl: !!o.rtl, han: this.han });
    return {
      width: (widthOf(runs) / 1000) * size,
      ops: (x, y, squeeze = 1) => {
        let s = '';
        let pen = x;
        const k = (size / 1000) * squeeze;
        for (const r of runs) {
          const u = this.use(r.font, !!o.bold);
          const font = o.bold && !isCjk(r.font) ? u.font.bold : u.font.regular;
          const thick = !!o.bold && isCjk(r.font);
          const slant = o.italic && r.font === 'sans' ? 0.2 : 0;
          // What a reader copies out: the glyph's character (ToUnicode), or the text next to it where that does not work – for a
          // whole run from left to right, but letter by letter from right to left, where readers turn the order around themselves.
          const odd = (g: Glyph) => [...g.text].length !== 1 || (u.glyphs.get(g.gid) ?? g.text) !== g.text;
          const span = !r.rtl && (r.complex || r.glyphs.some(odd));
          const mark = (t: string) => `/Span << /ActualText ${utf16(t)} >> BDC\n`;
          if (span) s += mark(r.text);
          s += `/${u.name} ${n(size)} Tf\n`;
          if (thick) s += `${o.color} RG\n${n(size * 0.035)} w\n2 Tr\n`;
          let row = '';
          let hex = '';
          const flush = () => {
            if (hex) row += `<${hex}>`;
            if (row) s += `[${row}] TJ\n`;
            row = '';
            hex = '';
          };
          const move = (gx: number, gy: number) => (s += `${n(squeeze)} 0 ${n(slant)} -1 ${n(gx)} ${n(gy)} Tm\n`);
          let placed = false;
          let open = 0;
          for (const g of r.glyphs) {
            if (r.rtl && g.group && (g.group > 1 || odd(g))) {
              flush();
              s += mark(g.text);
              open = g.group;
            }
            const known = u.glyphs.get(g.gid);
            if (!known) u.glyphs.set(g.gid, g.text);
            const off = g.dx !== 0 || g.dy !== 0;
            if (off || !placed) {
              flush();
              move(pen + g.dx * k, y - (g.dy * size) / 1000);
              placed = !off;
            }
            hex += hex4(u.font.cids ? u.font.cids[g.gid] : g.gid);
            if (off) flush();
            else {
              const extra = font.glyphHAdvance(g.gid) - g.adv;
              if (extra) {
                row += `<${hex}>${n(extra)} `;
                hex = '';
              }
            }
            pen += g.adv * k;
            if (open && --open === 0) {
              flush();
              s += 'EMC\n';
            }
          }
          flush();
          if (thick) s += '0 Tr\n';
          if (span) s += 'EMC\n';
        }
        return s;
      },
    };
  }

  /** Writes the font objects through `add` (returns the object number) and lists them for /Resources. */
  write(add: (o: string | Uint8Array[]) => number): string[] {
    return [...this.used.values()].map((u) => `/${u.name} ${writeFont(u, add)} 0 R`);
  }
}

const ascii = (s: string) => Buffer.from(s, 'latin1');
const stream = (dict: string, data: Uint8Array): Uint8Array[] => {
  const z = deflateSync(data);
  return [ascii(`<< ${dict} /Filter /FlateDecode /Length ${z.length} >>\nstream\n`), z, ascii('\nendstream')];
};

function writeFont(u: Used, add: (o: string | Uint8Array[]) => number): number {
  const { font, bold, glyphs } = u;
  const shaper = bold ? font.bold : font.regular;
  const gids = [...glyphs.keys()].sort((a, b) => a - b);
  const cid = (g: number) => (font.cids ? font.cids[g] : g);
  const cff = font.cids !== null;
  const program = subset(font, gids, bold);
  // The name of a subset starts with six letters of its own; the same glyphs give the same name.
  const h = createHash('sha256').update(`${font.id}${bold}${gids.join()}`).digest();
  const base = `${Array.from(h.subarray(0, 6), (b) => String.fromCharCode(65 + (b % 26))).join('')}+${FILES[font.id].replace(/(-Regular)?\.[a-z]+$/, '')}-${bold ? 'Bold' : 'Regular'}`;
  const file = add(cff ? stream('/Subtype /CIDFontType0C', sfntTable(program, 'CFF ')) : stream(`/Length1 ${program.length}`, program));
  const head = sfntTable(font.data, 'head');
  const box = [36, 38, 40, 42].map((o) => head.readInt16BE(o)).join(' ');
  const ext = font.regular.hExtents();
  const desc = add(`<< /Type /FontDescriptor /FontName /${base} /Flags 4 /FontBBox [${box}] /ItalicAngle 0 /Ascent ${ext.ascender} /Descent ${ext.descender} /CapHeight 714 /StemV ${bold ? 140 : 80} /${cff ? 'FontFile3' : 'FontFile2'} ${file} 0 R >>`);
  const w = gids.map((g) => `${cid(g)} [${n(shaper.glyphHAdvance(g))}]`).join(' ');
  const child = add(
    `<< /Type /Font /Subtype /${cff ? 'CIDFontType0' : 'CIDFontType2'} /BaseFont /${base} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${desc} 0 R /DW 1000 /W [${w}]${cff ? '' : ' /CIDToGIDMap /Identity'} >>`,
  );
  const map = gids.filter((g) => glyphs.get(g)).map((g) => `<${hex4(cid(g))}> <${Buffer.from(glyphs.get(g)!, 'utf16le').swap16().toString('hex').toUpperCase()}>`);
  let cmap = '/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n';
  for (let i = 0; i < map.length; i += 100) {
    const part = map.slice(i, i + 100);
    cmap += `${part.length} beginbfchar\n${part.join('\n')}\nendbfchar\n`;
  }
  cmap += 'endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n';
  const uni = add(stream('', ascii(cmap)));
  return add(`<< /Type /Font /Subtype /Type0 /BaseFont /${base} /Encoding /Identity-H /DescendantFonts [${child} 0 R] /ToUnicode ${uni} 0 R >>`);
}

// --- subsetting (harfbuzz-subset.wasm of the same package; it has no JavaScript interface, so this talks to it directly) -----------------------

interface SubsetApi {
  memory: WebAssembly.Memory;
  _initialize(): void;
  malloc(size: number): number;
  free(ptr: number): void;
  hb_blob_create(data: number, length: number, mode: number, user: number, destroy: number): number;
  hb_blob_destroy(b: number): void;
  hb_blob_get_data(b: number, length: number): number;
  hb_blob_get_length(b: number): number;
  hb_face_create(blob: number, index: number): number;
  hb_face_destroy(f: number): void;
  hb_face_reference_blob(f: number): number;
  hb_set_add(set: number, v: number): void;
  hb_subset_input_create_or_fail(): number;
  hb_subset_input_destroy(i: number): void;
  hb_subset_input_glyph_set(i: number): number;
  hb_subset_input_set(i: number, which: number): number;
  hb_subset_input_set_flags(i: number, flags: number): void;
  hb_subset_input_pin_axis_location(i: number, face: number, tag: number, value: number): number;
  hb_subset_or_fail(face: number, i: number): number;
}

let api: SubsetApi | null = null;
function subsetApi(): SubsetApi {
  if (api) return api;
  const wasm = readFileSync(createRequire(import.meta.url).resolve('harfbuzzjs/dist/harfbuzz-subset.wasm'));
  api = new WebAssembly.Instance(new WebAssembly.Module(wasm), {}).exports as unknown as SubsetApi;
  api._initialize();
  return api;
}

const tag = (s: string) => ((s.charCodeAt(0) << 24) | (s.charCodeAt(1) << 16) | (s.charCodeAt(2) << 8) | s.charCodeAt(3)) >>> 0;
const NO_HINTING = 0x1;
const RETAIN_GIDS = 0x2;
const NOTDEF_OUTLINE = 0x40;
const NO_LAYOUT_CLOSURE = 0x200;
const DROP_TABLES = 3;
/** Tables a PDF viewer does not read: the text is already shaped. */
const UNUSED = ['GSUB', 'GPOS', 'GDEF', 'BASE', 'name', 'OS/2', 'post', 'cmap', 'STAT', 'meta', 'gasp', 'DSIG', 'vhea', 'vmtx', 'VORG'];

/** The font with these glyphs only. TrueType keeps its glyph numbers (they are the codes in the page), CFF keeps its CIDs. */
function subset(font: Loaded, gids: number[], bold: boolean): Buffer {
  const a = subsetApi();
  const ptr = a.malloc(font.data.length);
  new Uint8Array(a.memory.buffer).set(font.data, ptr);
  const blob = a.hb_blob_create(ptr, font.data.length, 1, 0, 0);
  const face = a.hb_face_create(blob, 0);
  const input = a.hb_subset_input_create_or_fail();
  let out = 0;
  try {
    const set = a.hb_subset_input_glyph_set(input);
    for (const g of gids) a.hb_set_add(set, g);
    const drop = a.hb_subset_input_set(input, DROP_TABLES);
    for (const t of UNUSED) a.hb_set_add(drop, tag(t));
    a.hb_subset_input_set_flags(input, NO_HINTING | NO_LAYOUT_CLOSURE | NOTDEF_OUTLINE | (font.cids ? 0 : RETAIN_GIDS));
    if (!font.cids) {
      a.hb_subset_input_pin_axis_location(input, face, tag('wght'), bold ? 700 : 400);
      a.hb_subset_input_pin_axis_location(input, face, tag('wdth'), 100);
    }
    out = a.hb_subset_or_fail(face, input);
    if (!out) throw new Error(`PDF-Schrift ${font.id} ließ sich nicht verkleinern`);
    const res = a.hb_face_reference_blob(out);
    const at = a.hb_blob_get_data(res, 0);
    const copy = Buffer.from(new Uint8Array(a.memory.buffer, at, a.hb_blob_get_length(res)));
    a.hb_blob_destroy(res);
    return copy;
  } finally {
    if (out) a.hb_face_destroy(out);
    a.hb_subset_input_destroy(input);
    a.hb_face_destroy(face);
    a.hb_blob_destroy(blob);
    a.free(ptr);
  }
}

// --- reading font files ---------------------------------------------------------------------------------------------------------------------------

function sfntTable(b: Buffer, name: string): Buffer {
  for (let i = 0, k = b.readUInt16BE(4); i < k; i++) {
    const p = 12 + 16 * i;
    if (b.toString('latin1', p, p + 4) === name) return b.subarray(b.readUInt32BE(p + 8), b.readUInt32BE(p + 8) + b.readUInt32BE(p + 12));
  }
  throw new Error(`Schrift ohne Tabelle ${name}`);
}

/** The CID of every glyph from the charset of a CID-keyed CFF table (Adobe Technical Note 5176). */
function cffCids(b: Buffer): Uint16Array {
  const index = (p: number) => {
    const count = b.readUInt16BE(p);
    if (!count) return { count, end: p + 2, at: () => [0, 0] };
    const sz = b[p + 2];
    const off = (i: number) => b.readUIntBE(p + 3 + i * sz, sz);
    const data = p + 2 + (count + 1) * sz;
    return { count, end: data + off(count), at: (i: number) => [data + off(i), data + off(i + 1)] };
  };
  const top = index(index(b[2]).end);
  let [p, end] = top.at(0);
  let args: number[] = [];
  let charset = 0;
  let chars = 0;
  while (p < end) {
    const v = b[p++];
    if (v <= 21) {
      const op = v === 12 ? 1200 + b[p++] : v;
      if (op === 15) charset = args[0];
      if (op === 17) chars = args[0];
      args = [];
    } else if (v === 28) (args.push(b.readInt16BE(p)), (p += 2));
    else if (v === 29) (args.push(b.readInt32BE(p)), (p += 4));
    else if (v === 30) {
      while ((b[p] & 15) !== 15 && b[p] >> 4 !== 15) p++;
      p++;
      args.push(0);
    } else if (v <= 246) args.push(v - 139);
    else if (v <= 250) args.push((v - 247) * 256 + b[p++] + 108);
    else args.push(-(v - 251) * 256 - b[p++] - 108);
  }
  if (!charset || !chars) throw new Error('CFF-Schrift ohne eigenen Zeichensatz');
  const count = index(chars).count;
  const out = new Uint16Array(count);
  const format = b[charset];
  p = charset + 1;
  for (let g = 1; g < count; ) {
    let first = b.readUInt16BE(p);
    p += 2;
    let left = 0;
    if (format === 1) left = b[p++];
    if (format === 2) (left = b.readUInt16BE(p)), (p += 2);
    for (; left >= 0 && g < count; left--) out[g++] = first++;
  }
  return out;
}
