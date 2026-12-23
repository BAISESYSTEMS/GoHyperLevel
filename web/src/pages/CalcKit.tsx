import { createContext, use, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { SPEC } from '../../../server/services/calc-spec';
import type { CalcInput } from '../../../server/services/calc-engine';
import { makeTranslator } from '../../../server/i18n/translate';
import { Modal } from '../ui';
import { useLocale, useT, type Locale } from '../i18n';

/**
 * Shared pieces of the Gewinnrechner page: the editable input (path-based setters, so one tiny component edits any
 * field of the engine's JSON input), number fields that take German decimal commas and are clamped to the limits the
 * engine's spec documents, and a modal that gives focus back.
 */

// --- path helpers ------------------------------------------------------------------------------------------------------

export const getAt = (root: unknown, path: string): any => path.split('.').reduce<any>((o, k) => (o == null ? o : o[k]), root);

export function setAt<T>(root: T, path: string, value: unknown): T {
  const copy: any = JSON.parse(JSON.stringify(root));
  const parts = path.split('.');
  let cur = copy;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
  cur[parts[parts.length - 1]] = value;
  return copy;
}

/** The spec node (limits, unit, description) of an input path like `pricing.plans.0.cap` or `matrix.customers.2`. */
export function leafOf(path: string): { kind: string; desc: string; unit?: string; min?: number; max?: number; values?: string[]; maxLen?: number } | undefined {
  let n: any = SPEC;
  for (const part of path.split('.')) {
    if (n.kind === 'array') {
      n = n.item;
      if (/^\d+$/.test(part)) continue;
    }
    if (n?.kind !== 'object') return undefined;
    n = n.props[part];
    if (!n) return undefined;
  }
  return n.kind === 'array' ? undefined : n;
}

// --- numbers (German decimal comma) ------------------------------------------------------------------------------------

export const fmtNum = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? String(Math.round(v * 1e6) / 1e6).replace('.', ',') : '');

/** "1.234,5" · "12,5" · "12.5" · "-3" → number; anything else → null. */
export function parseNum(s: string): number | null {
  let t = s.replace(/\s|€|%/g, '');
  if (t === '' || t === '-' || t === ',' || t === '.') return null;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if ((t.match(/\./g) ?? []).length > 1) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

// --- the engine's texts in the UI language -------------------------------------------------------------------------------

/**
 * The engine runs here in the browser and builds its texts in German (labels, units, the headline, warnings, preset
 * names). They come in the UI language from the same dictionary the API uses (server/i18n/data/calc.ts for English and
 * Spanish, server/i18n/<lang>/calc.ts for the others), loaded with the page.
 */
export interface CalcText {
  /** A text of the engine or the spec in the UI language; unknown texts (names people typed) stay as they are. */
  t: (de: string) => string;
  /** A copy of an input with the presets' example data (plan names and notes, add-ons, payment methods) in the UI language. */
  input: (input: CalcInput) => CalcInput;
}
type LoadedText = Promise<CalcText> & { status?: 'fulfilled'; value?: CalcText };
const GERMAN: CalcText = { t: (s) => s, input: (i) => i };
const AS_IS: LoadedText = Object.assign(Promise.resolve(GERMAN), { status: 'fulfilled' as const, value: GERMAN });
const calcTexts = new Map<Locale, LoadedText>();

/** Only exact example texts change, so a preset loaded in English starts with English plan names. */
function localInput(i: CalcInput, t: (s: string) => string): CalcInput {
  const v = i.costs.variable;
  return {
    ...i,
    pricing: { ...i.pricing, plans: i.pricing.plans.map((p) => ({ ...p, name: t(p.name), note: t(p.note) })), addons: i.pricing.addons.map((a) => ({ ...a, name: t(a.name) })) },
    costs: { ...i.costs, variable: { ...v, payment: { ...v.payment, methods: v.payment.methods.map((m) => ({ ...m, label: t(m.label) })) } } },
  };
}

type Dict = Readonly<Record<string, string>>;
/** The calculator's texts and the presets' example data in a language. */
const loadTexts = (l: Exclude<Locale, 'de'>): Promise<[Dict, Dict]> =>
  l === 'en' || l === 'es'
    ? import('../../../server/i18n/data/calc').then((m) => [m.CALC_TEXTS[l], m.CALC_PRESET_TEXTS[l]])
    : (import(`../../../server/i18n/${l}/calc.ts`) as Promise<{ CALC_TEXTS: Dict; CALC_PRESET_TEXTS: Dict }>).then((m) => [m.CALC_TEXTS, m.CALC_PRESET_TEXTS]);

/** Typed as a plain promise for use(); React still reads the `status`/`value` set on it. */
function calcTextOf(l: Locale): Promise<CalcText> {
  if (l === 'de') return AS_IS;
  let p = calcTexts.get(l);
  if (!p) {
    // use() reads `status`/`value` synchronously once the dictionary is there (the same pattern as useT's catalogs).
    const done = (v: CalcText) => (Object.assign(p!, { status: 'fulfilled', value: v }), v);
    p = loadTexts(l).then(
      ([texts, presets]) => {
        const t = makeTranslator({ ...texts });
        const data = makeTranslator({ ...presets });
        return done({ t, input: (i) => localInput(i, data) });
      },
      // the dictionary did not load: the texts stay German
      () => done(GERMAN),
    ) as LoadedText;
    calcTexts.set(l, p);
  }
  return p;
}

/** In a component: the engine's texts in the UI language (waits for the dictionary inside the page's Suspense boundary). */
export const useCalcText = (): CalcText => use(calcTextOf(useLocale()));

// --- the input as context ----------------------------------------------------------------------------------------------

export interface CalcCtx {
  input: CalcInput;
  set: (path: string, value: unknown) => void;
  update: (fn: (draft: CalcInput) => void) => void;
}
export const CalcContext = createContext<CalcCtx | null>(null);
export const useCalc = () => {
  const tx = useT('calc');
  const c = useContext(CalcContext);
  if (!c) throw new Error(tx('CalcContext fehlt'));
  return c;
};

// --- fields ---------------------------------------------------------------------------------------------------------------

/** A field's tooltip: the hint, else the spec's description in the UI language. */
function useTip(path: string, hint?: string): string | undefined {
  const cx = useCalcText();
  const desc = leafOf(path)?.desc;
  return hint ?? (desc ? cx.t(desc) : desc);
}

/** A number field bound to an input path. Typing keeps your text; valid numbers apply at once, clamped to the spec's limits. */
export function N({ p, label, unit, hint, compact }: { p: string; label: string; unit?: string; hint?: string; compact?: boolean }) {
  const tx = useT('calc');
  const cx = useCalcText();
  const { input, set } = useCalc();
  const leaf = leafOf(p);
  const tip = useTip(p, hint);
  const shownUnit = unit ?? (leaf?.unit ? cx.t(leaf.unit) : undefined);
  const value = getAt(input, p) as number;
  const [text, setText] = useState(fmtNum(value));
  const focused = useRef(false);
  useEffect(() => {
    if (!focused.current) setText(fmtNum(value));
  }, [value]);
  const clamp = (v: number) => {
    let x = v;
    if (leaf?.max !== undefined) x = Math.min(leaf.max, x);
    if (leaf?.min !== undefined) x = Math.max(leaf.min, x);
    return leaf?.kind === 'integer' ? Math.round(x) : x;
  };
  return (
    <label className={`calc-f${compact ? ' compact' : ''}`} title={tip}>
      <span>{label}</span>
      <span className="calc-in">
        <input
          inputMode="decimal"
          value={text}
          aria-label={label}
          onFocus={() => (focused.current = true)}
          onChange={(e) => {
            setText(e.target.value);
            const v = parseNum(e.target.value);
            if (v !== null) set(p, clamp(v));
          }}
          onBlur={() => {
            focused.current = false;
            setText(fmtNum(getAt(input, p)));
          }}
        />
        {shownUnit && <i>{tx(shownUnit)}</i>}
      </span>
    </label>
  );
}

export function T({ p, label, hint, wide }: { p: string; label: string; hint?: string; wide?: boolean }) {
  const { input, set } = useCalc();
  const leaf = leafOf(p);
  const tip = useTip(p, hint);
  return (
    <label className={`calc-f${wide ? ' wide' : ''}`} title={tip}>
      <span>{label}</span>
      <span className="calc-in">
        <input value={getAt(input, p) ?? ''} maxLength={leaf?.maxLen ?? 80} aria-label={label} onChange={(e) => set(p, e.target.value)} />
      </span>
    </label>
  );
}

export function Sel({ p, label, options, hint }: { p: string; label: string; options: [string, string][]; hint?: string }) {
  const { input, set } = useCalc();
  const tip = useTip(p, hint);
  return (
    <label className="calc-f" title={tip}>
      <span>{label}</span>
      <span className="calc-in">
        <select value={String(getAt(input, p))} aria-label={label} onChange={(e) => set(p, typeof getAt(input, p) === 'number' ? Number(e.target.value) : e.target.value)}>
          {options.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}

export function Chk({ p, label, hint }: { p: string; label: string; hint?: string }) {
  const { input, set } = useCalc();
  const tip = useTip(p, hint);
  return (
    <label className="check calc-check" title={tip}>
      <input type="checkbox" checked={!!getAt(input, p)} onChange={(e) => set(p, e.target.checked)} /> {label}
    </label>
  );
}

/** A list of numbers in one text field ("10, 25, 50"); applies when it parses, sorted, within the spec's list limits. */
export function NumList({ p, label, hint, max = 16 }: { p: string; label: string; hint?: string; max?: number }) {
  const { input, set } = useCalc();
  const tip = useTip(p, hint);
  const value = (getAt(input, p) as number[]) ?? [];
  const show = (v: number[]) => v.map(fmtNum).join('; ');
  const [text, setText] = useState(show(value));
  const focused = useRef(false);
  const key = JSON.stringify(value);
  useEffect(() => {
    if (!focused.current) setText(show(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const item = leafOf(`${p}.0`);
  const parse = (s: string) => {
    const parts = s.split(/[;\s]+/).filter(Boolean);
    const nums = parts.map(parseNum);
    if (!nums.length || nums.some((n) => n === null) || nums.length > max) return null;
    return (nums as number[]).map((n) => Math.min(item?.max ?? n, Math.max(item?.min ?? n, n)));
  };
  return (
    <label className="calc-f wide" title={tip}>
      <span>{label}</span>
      <span className="calc-in">
        <input
          value={text}
          aria-label={label}
          onFocus={() => (focused.current = true)}
          onChange={(e) => {
            setText(e.target.value);
            const v = parse(e.target.value);
            if (v) set(p, [...v].sort((a, b) => a - b));
          }}
          onBlur={() => {
            focused.current = false;
            setText(show(getAt(input, p)));
          }}
        />
      </span>
    </label>
  );
}

/** A collapsible group of fields. */
export function Sec({ title, tour, children, open = false, hint }: { title: string; tour?: string; children: ReactNode; open?: boolean; hint?: string }) {
  return (
    <details className="calc-sec" open={open} data-tour={tour}>
      <summary>
        <span>{title}</span>
        {hint && <small className="muted">{hint}</small>}
      </summary>
      <div className="calc-sec-body">{children}</div>
    </details>
  );
}

// --- modal ------------------------------------------------------------------------------------------------------------------

/**
 * A modal that gives focus back to what opened it when it closes (✕, Esc or after the action). The ✕ in the top right
 * corner and Esc come from the shared Modal.
 */
export function CalcModal({ title, onClose, children, wide, footer }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean; footer?: ReactNode }) {
  const opener = useRef<HTMLElement | null>(null);
  if (opener.current === null && typeof document !== 'undefined') opener.current = document.activeElement as HTMLElement | null;
  useEffect(() => {
    const el = opener.current;
    return () => {
      setTimeout(() => (el && document.contains(el) ? el.focus?.() : undefined), 0);
    };
  }, []);
  return (
    <Modal title={title} onClose={onClose} wide={wide} footer={footer}>
      {children}
    </Modal>
  );
}
