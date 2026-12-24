#!/usr/bin/env node
/**
 * Translation checks (docs/translating.md) – `npm run i18n:check`; tests/i18n.test.ts runs the same functions.
 *
 *   npm run i18n:check                # every rule, exit code 1 when something is found; then the gaps of every language
 *   npm run i18n:check -- --json      # { findings, gaps }
 *   npm run i18n:check -- --release 1.2.0   # the gaps of the languages that release brings up to date (without it: the version in package.json)
 *   npm run i18n:check -- --todo it   # what is left to translate into a language (en: also in namespaces not declared complete)
 *
 * German is the source language: the texts in the code are the message ids, the catalogs in web/src/i18n/<lang>/<namespace>.ts
 * map them (web/src/i18n/registry.ts lists languages and namespaces). Rules:
 *  - missing:      a t('…') text of a namespace declared `complete` has no English translation (in its own catalog or in core).
 *                  What another language does not have shows in English: the check lists how many texts that are, it is no error
 *  - untranslated: a German UI text in a file of a complete namespace that is neither wrapped in t() nor in a catalog –
 *                  JSX text, titles, labels, placeholders, toasts, texts with German words or umlauts. Brand names and
 *                  examples are allowed below; a line may opt out with the comment `i18n-ignore`
 *  - raw:          a text the catalog does translate, shown without t() all the same: JSX text, a title or label, a toast,
 *                  a tab or an option written out in the JSX
 *  - placeholders: a translation uses other {placeholders} than the German text
 *  - empty:        a translation without any text
 *  - unused:       a catalog entry whose German text appears nowhere in its namespace's files any more, nor as a text the
 *                  server sends (error messages, document titles, units)
 *  - registry:     every namespace file exists, every language has its loader and every catalog file belongs to a namespace
 * A namespace may hold part of a file: `pages/Feedback.tsx#FeedbackButton` checks only that component (the top-bar button of
 * a page that is otherwise not translated yet).
 * The TypeScript compiler (a dev dependency) parses the sources, so JSX, comments and types are told apart reliably.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const WEB = 'web/src';
const I18N = 'web/src/i18n';

/** Words and names that are the same in every language (brands, protocols, units) – never reported as untranslated. */
export const ALLOW = new Set([
  'HyperLevel', 'GoHighLevel', 'GHL', 'HubSpot', 'Claude', 'Codex', 'ChatGPT', 'OpenAI', 'Anthropic', 'Stripe', 'Twilio', 'Google', 'Gmail', 'Outlook',
  'Microsoft', 'Apple', 'GitHub', 'WhatsApp', 'Instagram', 'Messenger', 'Facebook', 'Telegram', 'Discord', 'Slack', 'Zapier', 'Make', 'Postiz',
  'Zoom', 'Google Meet', 'Teams', 'Jitsi', 'Norman', 'Authy', 'Lexware', 'sevDesk', 'DATEV', 'SEPA', 'IBAN', 'BIC', 'ZUGFeRD', 'XRechnung', 'Factur-X', 'GiroCode', 'Brevo', 'Mailgun',
  'Postmark', 'Resend', 'Hostinger', 'Cloudflare', 'ImprovMX', 'Android', 'iPhone', 'iPad', 'iPhone & iPad', 'iOS', 'Mac', 'Windows', 'Linux', 'Chrome', 'Edge', 'Firefox', 'Safari',
  'SMTP', 'IMAP', 'SMS', 'API', 'URL', 'CSV', 'PDF', 'JSON', 'HTML', 'MCP', 'OK', 'ID', 'UTC', 'iCal', 'ICS', 'UTM', 'SSO', 'OIDC', '2FA', 'BYOK', 'KI', 'AI',
  'DND', 'MB', 'KB', 'GB', 'EUR', 'E-Mail', 'Account SID', 'Auth Token', 'Secret', 'Webhook', 'Webhooks', 'Port', 'Admin', 'Dashboard', 'Opportunities', 'Pipeline', 'Pipelines', 'Tags',
  'Tag', 'Name', 'Status', 'Team', 'Canvas', 'Wiki', 'Boards', 'Tickets', 'Funnels', 'Community', 'Affiliates', 'Attribution', 'Lead-Scoring', 'Social Planner',
]);

const read = (rel, root) => readFileSync(join(root, rel), 'utf8');
const exists = (rel, root) => existsSync(join(root, rel));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const kindOf = (file) => (file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const parse = (file, src) => ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, kindOf(file));
const lineOf = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
const textOf = (n) => (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) ? n.text : undefined);
const propName = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) || ts.isNumericLiteral(p.name)) ? p.name.text : undefined);

/** An object literal of plain values → JS value (strings, booleans, arrays and nested objects; anything else → undefined). */
function literalValue(n) {
  if (!n) return undefined;
  if (ts.isAsExpression(n) || ts.isSatisfiesExpression(n) || ts.isParenthesizedExpression(n)) return literalValue(n.expression);
  const s = textOf(n);
  if (s !== undefined) return s;
  if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(n)) return n.elements.map(literalValue);
  if (ts.isObjectLiteralExpression(n)) {
    const o = {};
    for (const p of n.properties) if (ts.isPropertyAssignment(p) && propName(p) !== undefined) o[propName(p)] = literalValue(p.initializer);
    return o;
  }
  return undefined;
}

/** The top-level constants of a source file: name → initializer. */
function constsOf(sf) {
  const consts = {};
  sf.forEachChild((s) => {
    if (!ts.isVariableStatement(s)) return;
    for (const d of s.declarationList.declarations) if (ts.isIdentifier(d.name)) consts[d.name.text] = d.initializer;
  });
  return consts;
}

/**
 * Languages, the source language and the namespaces (with their files) from web/src/i18n/registry.ts; the catalogs are the
 * files web/src/i18n/<lang>/<namespace>.ts – the app loads them through web/src/i18n/catalogs/<lang>.ts.
 */
export function readRegistry(root = repoRoot) {
  const consts = constsOf(parse('registry.ts', read(`${I18N}/registry.ts`, root)));
  const locales = Object.keys(literalValue(consts.LOCALES) ?? {});
  const source = literalValue(consts.SOURCE_LOCALE);
  const namespaces = literalValue(consts.NAMESPACES) ?? {};
  /** { en: { core: 'web/src/i18n/en/core.ts' } } */
  const catalogs = {};
  for (const l of locales.filter((x) => x !== source)) {
    catalogs[l] = {};
    for (const ns of Object.keys(namespaces)) if (exists(`${I18N}/${l}/${ns}.ts`, root)) catalogs[l][ns] = `${I18N}/${l}/${ns}.ts`;
  }
  return { locales, source, namespaces, catalogs };
}

/** `export default { 'Speichern': 'Save', '{n} Kontakte': { one: '…', other: '…' } }` → entries with their line. */
export function readCatalog(rel, root = repoRoot) {
  const sf = parse(rel, read(rel, root));
  const out = new Map();
  sf.forEachChild((s) => {
    if (!ts.isExportAssignment(s)) return;
    let e = s.expression;
    while (ts.isAsExpression(e) || ts.isSatisfiesExpression(e) || ts.isParenthesizedExpression(e)) e = e.expression;
    if (!ts.isObjectLiteralExpression(e)) return;
    for (const p of e.properties) if (ts.isPropertyAssignment(p) && propName(p) !== undefined) out.set(propName(p), { value: literalValue(p.initializer), line: lineOf(sf, p) });
  });
  return out;
}

const UI_ATTRS = new Set(['title', 'placeholder', 'aria-label', 'alt', 'label', 'hint', 'sub', 'empty', 'text', 'message', 'tooltip', 'heading', 'description', 'caption', 'aria-description', 'aria-valuetext', 'confirm', 'aria']);
const CODE_ATTRS = /^(className|class|key|tour|href|to|src|type|id|name|role|rel|target|autoComplete|inputMode|htmlFor|method|icon|tone|kind|size|variant|mode|align|value|defaultValue|lang|dept|accept|pattern|d|viewBox|fill|stroke|xmlns|loading|style|width|height|min|max|step|form|data-.*|aria-(hidden|current|live|expanded|haspopup|controls|selected|pressed|busy|modal|checked|orientation))$/;
/** Components of ui.tsx that show the labels of their list as they are (others, like the canvas' button rows, translate them). */
const LIST_TAGS = new Set(['Tabs', 'Select']);
/** Calls that show their text as it is (`act` its second argument). */
const MESSAGE_CALLS = new Set(['toast', 'act', 'confirmAsk', 'confirm', 'alert', 'prompt']);
const UI_CALLS = new Set(['toast', 'confirmAsk', 'confirm', 'alert', 'prompt', 'setErr', 'setError', 'setMsg', 'setWaiting', 'Error']);
const CODE_CALLS = /^(console\.\w+|api\.\w+|navigate|fetch|addEventListener|removeEventListener|dispatchEvent|Event|CustomEvent|querySelector(All)?|getElementById|matchMedia|setItem|getItem|removeItem|setAttribute|getAttribute|Intl\.\w+|RegExp|require|import|preload|whenIdle|lazyPages|useT|tr|setLocation|history\.\w+|split|join|replace|includes|startsWith|endsWith|indexOf|test|match|toLocaleString|toLocaleDateString|toLocaleTimeString|announce|report|add)$/;
const GERMAN = /[äöüÄÖÜß]|\b(und|oder|nicht|kein|keine|keinen|keiner|mit|für|von|vom|zum|zur|der|die|das|den|dem|des|ein|eine|einen|einem|einer|ist|sind|wird|werden|wurde|auf|aus|bei|nach|noch|schon|alle|alles|jetzt|bitte|hier|dein|deine|deinen|deiner|dich|dir|du|ich|wir|ihr|im|bis|ohne|gibt|kann|soll|muss|neu|neue|neuer|neues|neuen|wählen|speichern|anlegen|bearbeiten|zurück|weiter|abbrechen|senden|suchen|wenn|dann|aber|auch|nur|wie|mehr|als|seit|heute|gestern|morgen|Woche|Monat|Jahr)\b/i;
const NOUN = /^[A-ZÄÖÜ][\p{L}-]*[a-zäöüß][\p{L}-]*( [\p{L}-]+){0,3}[.:!?…]?$/u;

function calleeName(e) {
  if (ts.isIdentifier(e)) return e.text;
  if (ts.isPropertyAccessExpression(e)) {
    const left = ts.isIdentifier(e.expression) ? e.expression.text : '';
    return left === 'console' || left === 'api' || left === 'Intl' || left === 'history' ? `${left}.${e.name.text}` : e.name.text;
  }
  return '';
}

/**
 * What a source file holds: t() texts (static first argument of a translator: `t`, or a name bound to useT()/tr()), every string
 * literal (for dynamic keys such as menu labels), and – if `scan` – the German UI texts it shows without translation:
 * `untranslated` those no catalog knows, `raw` those a catalog translates (`translatedKeys`) but that never pass t().
 */
export function scanSource(rel, src, { catalogKeys = new Set(), translatedKeys = new Set(), scan = true, only } = {}) {
  const sf = parse(rel, src);
  const lines = src.split('\n');
  const translators = new Set(['t']);
  const calls = [];
  const literals = new Set();
  const untranslated = [];
  const raw = [];
  // Names bound to a translator (const t = useT('x'); const tc = tr('core')).
  const findTranslators = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer && ts.isCallExpression(n.initializer) && ['useT', 'tr'].includes(calleeName(n.initializer.expression))) translators.add(n.name.text);
    n.forEachChild(findTranslators);
  };
  findTranslators(sf);
  const isTranslatorCall = (n) => ts.isCallExpression(n) && ((ts.isIdentifier(n.expression) && translators.has(n.expression.text)) || (ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'plural' && ts.isIdentifier(n.expression.expression) && translators.has(n.expression.expression.text)));
  const keyNodes = new Set();
  const ignored = (node) => /i18n-ignore/.test(lines[lineOf(sf, node) - 1] ?? '') || /i18n-ignore/.test(lines[lineOf(sf, node) - 2] ?? '');

  /** The top-level declaration a node belongs to (function, const, class) – for files translated only in part (`file.tsx#A,B`). */
  const topName = (node) => {
    let n = node;
    while (n.parent && n.parent !== sf) n = n.parent;
    if ((ts.isFunctionDeclaration(n) || ts.isClassDeclaration(n)) && n.name) return n.name.text;
    if (ts.isVariableStatement(n)) return n.declarationList.declarations.map((d) => (ts.isIdentifier(d.name) ? d.name.text : '')).join(',');
    return '';
  };
  const report = (node, text, why, shown = false) => {
    if (!inScope(node)) return;
    const s = text.replace(/\s+/g, ' ').trim();
    // merge tags ({{contact.first_name}}) and placeholders are code, not words
    const words = s.replace(/\{\{[^}]*\}\}|\{\w+\}/g, ' ');
    if (!/\p{L}.*\p{L}/u.test(words) || ALLOW.has(s) || ignored(node)) return;
    if (shown && translatedKeys.has(s)) raw.push({ line: lineOf(sf, node), text: s, why });
    if (catalogKeys.has(s) || translatedKeys.has(s)) return;
    // examples and code-like values: import-2026, smtp.example.com, +49…, https://…
    if (/^[a-z0-9._@:/+#=?&%~…-]+$/.test(s) || /^<[a-z][\s\S]*>$/i.test(s) || /^[{[]["{[]/.test(s)) return;
    untranslated.push({ line: lineOf(sf, node), text: s, why });
  };

  /** Local helpers that pass a parameter on as a message: `const save = (body, ok) => act(() => …, ok)` → { save: 1 }. */
  const messageParams = new Map();
  const findMessageParams = (n) => {
    const fn = ts.isVariableDeclaration(n) && n.initializer && (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer)) ? n.initializer : ts.isFunctionDeclaration(n) ? n : undefined;
    if (fn && n.name && ts.isIdentifier(n.name)) {
      const params = fn.parameters.map((p) => (ts.isIdentifier(p.name) ? p.name.text : ''));
      const look = (x) => {
        if (ts.isCallExpression(x)) {
          const arg = x.arguments[calleeName(x.expression) === 'act' ? 1 : 0];
          if (MESSAGE_CALLS.has(calleeName(x.expression)) && arg && ts.isIdentifier(arg) && params.includes(arg.text)) messageParams.set(n.name.text, params.indexOf(arg.text));
        }
        x.forEachChild(look);
      };
      if (fn.body) look(fn.body);
    }
    n.forEachChild(findMessageParams);
  };
  if (scan) findMessageParams(sf);
  /** A label in a list written out for one of LIST_TAGS: `<Tabs tabs={[['a', 'Überblick']]} />` (a list that is mapped first is data). */
  const isListLabel = (n) => {
    const row = n.parent;
    if (!row || !ts.isArrayLiteralExpression(row) || row.elements.indexOf(n) < 1 || !ts.isArrayLiteralExpression(row.parent)) return false;
    let list = row.parent;
    while (ts.isAsExpression(list.parent) || ts.isParenthesizedExpression(list.parent)) list = list.parent;
    return ts.isJsxExpression(list.parent) && ts.isJsxAttribute(list.parent.parent) && LIST_TAGS.has(list.parent.parent.parent.parent.tagName.getText(sf));
  };

  /** Where a literal sits: in an attribute, a call argument, rendered directly, or as a plain value. */
  const context = (node) => {
    let n = node;
    while (n.parent && (ts.isConditionalExpression(n.parent) || ts.isParenthesizedExpression(n.parent) || (ts.isBinaryExpression(n.parent) && [ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.PlusToken].includes(n.parent.operatorToken.kind)) || ts.isTemplateSpan(n.parent) || ts.isTemplateExpression(n.parent))) {
      if (ts.isConditionalExpression(n.parent) && n.parent.condition === n) return { kind: 'code' };
      n = n.parent;
    }
    const p = n.parent;
    if (!p) return { kind: 'value' };
    if (ts.isJsxExpression(p)) {
      const holder = p.parent;
      if (ts.isJsxAttribute(holder)) return { kind: 'attr', name: holder.name.getText(sf) };
      return { kind: 'jsx' };
    }
    if (ts.isJsxAttribute(p)) return { kind: 'attr', name: p.name.getText(sf) };
    if (ts.isCallExpression(p) || ts.isNewExpression(p)) {
      const name = calleeName(p.expression);
      if (name === 'act' && p.arguments?.[1] === n) return { kind: 'ui', shown: true };
      if (messageParams.has(name) && p.arguments?.[messageParams.get(name)] === n) return { kind: 'ui', shown: true };
      return { kind: CODE_CALLS.test(name) ? 'code' : UI_CALLS.has(name) ? 'ui' : 'arg', shown: MESSAGE_CALLS.has(name) };
    }
    if (ts.isBinaryExpression(p) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken].includes(p.operatorToken.kind)) return { kind: 'code' };
    if (ts.isCaseClause(p) || ts.isElementAccessExpression(p) || ts.isLiteralTypeNode(p) || ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isExternalModuleReference(p) || ts.isImportTypeNode(p)) return { kind: 'code' };
    if (ts.isPropertyAssignment(p) && p.name === n) return { kind: 'code' };
    if (ts.isArrayLiteralExpression(p) || ts.isPropertyAssignment(p)) return { kind: 'data' };
    return { kind: 'value' };
  };

  const inScope = (node) => !only || topName(node).split(',').some((x) => only.has(x));
  const visit = (n) => {
    if (isTranslatorCall(n) && inScope(n)) {
      const plural = ts.isPropertyAccessExpression(n.expression);
      if (plural) {
        const forms = n.arguments[1] && ts.isObjectLiteralExpression(n.arguments[1]) ? literalValue(n.arguments[1]) : undefined;
        if (forms?.other) calls.push({ key: forms.other, forms, line: lineOf(sf, n) });
        if (n.arguments[1]) keyNodes.add(n.arguments[1]);
      } else {
        const key = n.arguments[0] && textOf(n.arguments[0]);
        if (key !== undefined) calls.push({ key, line: lineOf(sf, n) });
        if (n.arguments[0]) keyNodes.add(n.arguments[0]);
      }
    }
    if (keyNodes.has(n)) {
      // the message id itself (and plural forms) are what the catalogs translate
      n.forEachChild((c) => void keyNodes.add(c));
    } else if (scan) {
      if (ts.isJsxText(n)) report(n, n.text, 'JSX text', true);
      const s = textOf(n);
      if (s !== undefined || ts.isTemplateExpression(n)) {
        const text = s ?? [n.head.text, ...n.templateSpans.map((x) => x.literal.text)].join('…');
        if (!(ts.isTemplateExpression(n.parent) || ts.isTemplateSpan(n.parent))) {
          const c = context(n);
          if (c.kind === 'attr') {
            if (UI_ATTRS.has(c.name)) report(n, text, `attribute ${c.name}`, true);
            else if (!CODE_ATTRS.test(c.name) && GERMAN.test(text)) report(n, text, `attribute ${c.name}`);
          } else if (c.kind === 'jsx' || c.kind === 'ui') report(n, text, c.kind === 'jsx' ? 'rendered text' : 'message', c.kind === 'jsx' || c.shown);
          else if (c.kind !== 'code' && (GERMAN.test(text) || (c.kind === 'data' && NOUN.test(text.trim())))) report(n, text, 'German text', isListLabel(n));
        }
      }
    }
    const s = textOf(n);
    if (s !== undefined) literals.add(s);
    n.forEachChild(visit);
  };
  visit(sf);
  return { calls, literals, untranslated, raw };
}

const walk = (dir, root) =>
  readdirSync(join(root, dir)).flatMap((f) => {
    const rel = `${dir}/${f}`;
    return statSync(join(root, rel)).isDirectory() ? walk(rel, root) : /\.tsx?$/.test(f) && !/\.d\.ts$/.test(f) ? [rel] : [];
  });

/** Runs every rule. Returns findings `{ rule, file, line, text, locale? }`. `todo` adds the gaps of namespaces not declared complete. */
export function checkTranslations(root = repoRoot, { todo = false } = {}) {
  /** The language every text has to have; all others fall back to it. */
  const must = 'en';
  const reg = readRegistry(root);
  const findings = [];
  const add = (rule, file, line, text, extra = {}) => findings.push({ rule, file, line, text, ...extra });
  const targets = reg.locales.filter((l) => l !== reg.source);

  // catalogs
  const catalogs = {};
  for (const l of targets) {
    catalogs[l] = Object.fromEntries(Object.entries(reg.catalogs[l]).map(([ns, rel]) => [ns, readCatalog(rel, root)]));
    if (!exists(`${I18N}/catalogs/${l}.ts`, root)) add('registry', `${I18N}/registry.ts`, 0, `language ${l} has no ${I18N}/catalogs/${l}.ts, the app cannot load its catalogs`);
    const dir = `${I18N}/${l}`;
    if (exists(dir, root)) for (const f of readdirSync(join(root, dir))) if (!has(reg.namespaces, f.replace(/\.ts$/, ''))) add('registry', `${dir}/${f}`, 0, 'catalog file belongs to no namespace of registry.ts');
  }

  // sources
  const perNs = {};
  for (const [ns, meta] of Object.entries(reg.namespaces)) {
    perNs[ns] = { calls: [], literals: new Set(), files: [] };
    const keys = new Set(targets.flatMap((l) => [...(catalogs[l][ns]?.keys() ?? []), ...(catalogs[l].core?.keys() ?? [])]));
    const translatedKeys = new Set(targets.flatMap((l) => [catalogs[l][ns], catalogs[l].core].flatMap((c) => [...(c ?? [])].filter(([k, { value }]) => value !== k).map(([k]) => k))));
    for (const entry of meta.files ?? []) {
      // `pages/Feedback.tsx#FeedbackButton`: only these top-level components of the file are translated (and checked)
      const [f, part] = entry.split('#');
      const only = part ? new Set(part.split(',')) : undefined;
      const rel = `${WEB}/${f}`;
      if (!exists(rel, root)) {
        add('registry', `${I18N}/registry.ts`, 0, `namespace ${ns}: file ${rel} does not exist`);
        continue;
      }
      const r = scanSource(rel, read(rel, root), { catalogKeys: keys, translatedKeys, scan: !!meta.complete, only });
      perNs[ns].files.push(rel);
      for (const c of r.calls) perNs[ns].calls.push({ ...c, file: rel });
      for (const s of r.literals) perNs[ns].literals.add(s);
      for (const u of r.untranslated) add('untranslated', rel, u.line, u.text, { why: u.why });
      for (const u of r.raw) add('raw', rel, u.line, u.text, { why: u.why });
    }
  }

  // missing + placeholders
  const tokens = (s) => new Set([...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
  for (const [ns, meta] of Object.entries(reg.namespaces)) {
    if (!meta.complete && !todo) continue;
    for (const l of targets.filter((x) => x === must)) {
      const own = catalogs[l][ns];
      const core = catalogs[l].core;
      const seen = new Set();
      for (const c of perNs[ns].calls) {
        if (seen.has(c.key)) continue;
        seen.add(c.key);
        if (!own?.has(c.key) && !core?.has(c.key)) add(meta.complete ? 'missing' : 'todo', c.file, c.line, c.key, { locale: l, namespace: ns });
      }
    }
  }
  for (const l of targets)
    for (const [ns, cat] of Object.entries(catalogs[l])) {
      const rel = reg.catalogs[l][ns];
      for (const [key, { value, line }] of cat) {
        const want = tokens(key);
        const values = typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value) : [];
        if (!values.length || values.some((v) => typeof v !== 'string')) add('placeholders', rel, line, `${key}: the translation must be a string or plural forms`);
        if (value && typeof value === 'object' && typeof value.other !== 'string') add('placeholders', rel, line, `${key}: plural forms need "other"`);
        if (key.trim() && values.some((v) => typeof v === 'string' && !v.trim())) add('empty', rel, line, `${key}: the translation has no text`, { locale: l });
        for (const v of values) for (const tok of tokens(v)) if (!want.has(tok) && !(tok === 'n' && typeof value === 'object')) add('placeholders', rel, line, `${key} → ${v}: {${tok}} is not in the German text`);
      }
    }

  // unused
  for (const x of Object.values(perNs)) x.called = new Set(x.calls.map((c) => c.key));
  const allCalls = new Set(Object.values(perNs).flatMap((x) => x.calls.map((c) => c.key)));
  let serverLiterals;
  const serverText = () => {
    if (serverLiterals) return serverLiterals;
    serverLiterals = new Set();
    // the languages' own folders only repeat the keys of the English files
    const packs = targets.map((l) => `server/i18n/${l}/`);
    for (const f of walk('server', root).filter((x) => !packs.some((d) => x.startsWith(d)))) for (const s of scanSource(f, read(f, root), { scan: false }).literals) serverLiterals.add(s);
    for (const s of scanSource(`${I18N}/index.ts`, read(`${I18N}/index.ts`, root), { scan: false }).literals) serverLiterals.add(s);
    return serverLiterals;
  };
  for (const l of targets)
    for (const [ns, cat] of Object.entries(catalogs[l])) {
      const meta = reg.namespaces[ns];
      const rel = reg.catalogs[l][ns];
      for (const [key, { line }] of cat) {
        // A key is in use when its namespace calls t() with it, shows it as a value (menu labels, states), or – for texts that
        // arrive as data, like the server's document titles and units – when the server sends it.
        const used = meta?.server ? serverText().has(key) : perNs[ns]?.called.has(key) || perNs[ns]?.literals.has(key) || (ns === 'core' ? allCalls.has(key) : serverText().has(key));
        if (!used) add('unused', rel, line, key, { locale: l });
      }
    }
  return findings;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const args = process.argv.slice(2);
  const todoAt = args.indexOf('--todo');
  const lang = todoAt >= 0 ? args[todoAt + 1] : undefined;
  const all = checkTranslations(repoRoot, { todo: todoAt >= 0 });
  const findings = todoAt >= 0 ? all.filter((f) => f.rule === 'todo' || f.rule === 'missing') : all;
  // needs tsx: reads the texts of the web app and the server as modules
  const { gaps } = await import('./i18n-gaps.ts');
  const open = await gaps(lang ? (lang === 'en' ? [] : [lang]) : undefined);
  if (args.includes('--json')) console.log(JSON.stringify({ findings, gaps: open }, null, 2));
  else {
    if (!lang || lang === 'en') for (const f of findings) console.log(`${f.rule.padEnd(12)} ${relative(repoRoot, join(repoRoot, f.file))}${f.line ? `:${f.line}` : ''}  ${f.locale ? `[${f.locale}] ` : ''}${f.text}${f.why ? `  (${f.why})` : ''}`);
    if (lang) for (const g of open[lang] ?? []) console.log(`${g.area.padEnd(28)} ${g.de.replace(/\n/g, '\\n')}`);
    // which languages this release brings up to date: server/i18n/lang.ts
    const { dueWith } = await import('../server/i18n/lang.ts');
    const at = args.indexOf('--release');
    const version = at >= 0 ? args[at + 1] : JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')).version;
    const count = (l) => `${l} ${open[l].filter((g) => !g.changed).length}${open[l].some((g) => g.changed) ? ` + ${open[l].filter((g) => g.changed).length} changed` : ''}`;
    const due = dueWith(version, Object.keys(open));
    const later = Object.keys(open).filter((l) => !due.includes(l) && open[l].length);
    if (due.length) console.log(`\nTexts left to translate, languages due with ${version}: ${due.map(count).join(' · ')}`);
    if (later.length) console.log(`Not before the next larger release: ${later.map(count).join(' · ')}`);
    if (todoAt < 0) console.log(findings.length ? `${findings.length} finding(s) – see docs/translating.md` : 'i18n: every declared namespace is complete in English, nothing untranslated, empty or unused.');
  }
  process.exit(findings.length && todoAt < 0 ? 1 : 0);
}
