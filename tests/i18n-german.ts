import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

/** Shared by the tests that check translated answers (not a test file): the German left in a text, the texts of a source file. */

const WORDS = [
  'der|die|das|des|dem|den|ein|eine|einen|einem|einer|eines|kein|keine|keinen|und|oder|aber|nicht|nur|noch|schon|ist|sind|war|wird|werden|wurde|hat|haben|kann|muss|soll|darf',
  'für|von|vom|mit|ohne|auf|aus|bei|beim|zum|zur|zu|im|am|bis|nach|über|unter|vor|je|pro|als|wie|wenn|dass|weil|falls|statt|hier|dieser?|diese[snm]?|jede[rsnm]?|alle[rsnm]?',
  'bitte|fehlt|fehlen|erwartet|ungültig|gefunden|leer|heute|neu|neue[rsnm]?|Wert|Zahl|Datum|Seite|Seiten|Zeile|Zeichen|Fehler|Hinweis|Betrag|Rechnung|Position|Käufer|Verkäufer|Steuer|Nummer|Bild|Bilder|Schritt|Kontakt|Kontakte|Kunde',
].join('|');
const GERMAN = new RegExp(`[äöüÄÖÜß]\\w*|(?<![\\wáéíóúñ-])(?:${WORDS})(?![\\wáéíóúñ-])`, 'g');
/** Words that are German and also English or Spanish. */
const SHARED = new Set(['am', 'den', 'des', 'die', 'pro', 'war']);

/**
 * The German words in a translated text (none = translated). Texts in quotes are left out: they show what somebody typed.
 * `ignore` names what stays German on purpose (e.g. "Leitweg-ID").
 */
export function germanWords(text: string, ignore: readonly string[] = []): string[] {
  let s = String(text).replace(/“[^”]*”|«[^»]*»|„[^“]*“/g, ' ');
  for (const x of ignore) s = s.split(x).join(' ');
  return (s.match(GERMAN) ?? []).filter((w) => !SHARED.has(w));
}

/**
 * The texts a source file hands to the named calls and classes (`add('rule', 'error', 'Ein Bild …')`, `new FormatError('…')`) and
 * puts into the named properties (`message: …`, `out.message = …`), written like dictionary keys: `{v0}`, `{v1}` … for the values
 * of a template. Ids such as 'alt_missing' are left out.
 */
export function sourceTexts(file: string, from: { calls?: readonly string[]; props?: readonly string[] }): string[] {
  const path = fileURLToPath(new URL(`../${file}`, import.meta.url));
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
  const out = new Set<string>();
  const visit = (n: ts.Node, inside: boolean): void => {
    const text = ts.isStringLiteralLike(n) ? n.text : ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map((s, i) => `{v${i}}${s.literal.text}`).join('') : undefined;
    if (text !== undefined && inside && /\p{L}{2}/u.test(text.replace(/\{v\d\}/g, '')) && !/^[a-z0-9_.-]+$/.test(text)) out.add(text);
    if (ts.isCallExpression(n) || ts.isNewExpression(n)) {
      const named = !!from.calls?.includes(n.expression.getText(source));
      visit(n.expression, false);
      for (const a of n.arguments ?? []) visit(a, named || inside);
      return;
    }
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(n.left)) return visit(n.right, inside || !!from.props?.includes(n.left.name.text));
    if (ts.isPropertyAssignment(n)) return visit(n.initializer, inside || !!from.props?.includes(n.name.getText(source)));
    ts.forEachChild(n, (c) => visit(c, inside));
  };
  visit(source, false);
  return [...out];
}

/** A sentence as written in the source: its dictionary key, what is in its gaps, and where it stands. */
export interface Sentence {
  key: string;
  gaps: ts.Expression[];
  at: string;
}

const isEither = (n: ts.Expression): n is ts.BinaryExpression => ts.isBinaryExpression(n) && [ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken].includes(n.operatorToken.kind);
const returned = (f: ts.SignatureDeclaration): ts.Expression[] => {
  const body = 'body' in f ? (f.body as ts.ConciseBody | undefined) : undefined;
  if (!body || !ts.isBlock(body)) return body ? [body] : [];
  const out: ts.Expression[] = [];
  const visit = (n: ts.Node): void => {
    if (ts.isReturnStatement(n) && n.expression) out.push(n.expression);
    else if (!ts.isFunctionLike(n)) ts.forEachChild(n, visit);
  };
  visit(body);
  return out;
};

/** The variable, parameter or function a name stands for, looked up from the inside out in its own file. */
function declared(name: ts.Identifier): ts.VariableDeclaration | ts.ParameterDeclaration | ts.FunctionDeclaration | undefined {
  for (let n: ts.Node = name.parent; n; n = n.parent) {
    if (ts.isFunctionLike(n)) {
      const p = n.parameters.find((x) => x.name.getText() === name.text);
      if (p) return p;
    }
    if (!ts.isBlock(n) && !ts.isSourceFile(n) && !ts.isCaseClause(n)) continue;
    for (const s of n.statements) {
      if (ts.isFunctionDeclaration(s) && s.name?.text === name.text) return s;
      const v = ts.isVariableStatement(s) && s.declarationList.declarations.find((d) => ts.isIdentifier(d.name) && d.name.text === name.text);
      if (v) return v;
    }
  }
  return undefined;
}

/**
 * Follows an expression to the texts written for it in its file: both sides of a condition, a variable, the values of a table, the
 * parts of a list, what a function returns, and for a parameter what the callers in the file pass. `open` is where the trail ends:
 * data, or another file.
 */
export function textsOf(from: ts.Expression): { sentences: Sentence[]; open: ts.Expression[] } {
  const source = from.getSourceFile();
  const sentences: Sentence[] = [];
  const open: ts.Expression[] = [];
  const seen = new Set<ts.Node>();
  const add = (n: ts.Expression, key: string, gaps: ts.Expression[]) => sentences.push({ key, gaps, at: `${source.fileName}:${source.getLineAndCharacterOfPosition(n.getStart()).line + 1}` });
  const follow = (n: ts.Expression): void => {
    if (seen.has(n)) return;
    seen.add(n);
    if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isNonNullExpression(n)) return follow(n.expression);
    if (ts.isStringLiteralLike(n)) return void add(n, n.text, []);
    if (ts.isTemplateExpression(n)) return void add(n, n.head.text + n.templateSpans.map((s, i) => `{v${i}}${s.literal.text}`).join(''), n.templateSpans.map((s) => s.expression));
    if (ts.isConditionalExpression(n)) return [n.whenTrue, n.whenFalse].forEach(follow);
    if (isEither(n)) return [n.left, n.right].forEach(follow);
    if (ts.isObjectLiteralExpression(n)) return n.properties.forEach((p) => ts.isPropertyAssignment(p) && follow(p.initializer));
    if (ts.isElementAccessExpression(n)) return follow(n.expression);
    if (ts.isCallExpression(n)) {
      const f = n.expression;
      if (ts.isPropertyAccessExpression(f) && ['slice', 'trim', 'join'].includes(f.name.text)) return follow(f.expression);
      if (ts.isPropertyAccessExpression(f) && f.name.text === 'map' && n.arguments[0] && ts.isArrowFunction(n.arguments[0])) return returned(n.arguments[0]).forEach(follow);
      const d = ts.isIdentifier(f) ? declared(f) : undefined;
      const body = d && (ts.isFunctionDeclaration(d) ? d : ts.isVariableDeclaration(d) && d.initializer && ts.isArrowFunction(d.initializer) ? d.initializer : undefined);
      return body ? returned(body).forEach(follow) : void open.push(n);
    }
    const d = ts.isIdentifier(n) ? declared(n) : undefined;
    if (d && ts.isVariableDeclaration(d) && d.initializer) {
      follow(d.initializer);
      if (!(d.parent.flags & ts.NodeFlags.Const)) assigned(source, d.name.getText()).forEach(follow);
      return callsOf(source, `${d.name.getText()}.push`).forEach((c) => c.arguments.forEach(follow));
    }
    if (d && ts.isParameter(d)) {
      const f = d.parent;
      const name = ts.isFunctionDeclaration(f) ? f.name?.text : ts.isVariableDeclaration(f.parent) ? f.parent.name.getText() : undefined;
      const passed = name ? callsOf(source, name).map((c) => c.arguments[f.parameters.indexOf(d)] as ts.Expression | undefined) : [];
      if (passed.length) return passed.forEach((x) => x && follow(x));
    }
    open.push(n);
  };
  follow(from);
  return { sentences, open };
}

function nodesOf<T extends ts.Node>(source: ts.SourceFile, wanted: (n: ts.Node) => n is T): T[] {
  const out: T[] = [];
  const visit = (n: ts.Node): void => {
    if (wanted(n)) out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(source);
  return out;
}
/** The calls of a function in a source file, or of a method whatever it is called on (`.log`). */
export const callsOf = (source: ts.SourceFile, name: string): ts.CallExpression[] =>
  nodesOf(source, (n): n is ts.CallExpression => ts.isCallExpression(n) && (name.startsWith('.') ? ts.isPropertyAccessExpression(n.expression) && `.${n.expression.name.text}` === name : n.expression.getText(source) === name));
const assigned = (source: ts.SourceFile, name: string): ts.Expression[] =>
  nodesOf(source, (n): n is ts.BinaryExpression => ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && n.left.getText(source) === name).map((n) => n.right);

export const parsed = (file: string): ts.SourceFile => ts.createSourceFile(file, readFileSync(fileURLToPath(new URL(`../${file}`, import.meta.url)), 'utf8'), ts.ScriptTarget.Latest, true);

/** The modules and services with a call of a function, or of a method (`.log`). */
export const filesWith = (call: string): string[] =>
  ['server/modules', 'server/services']
    .flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`))
    .filter((f) => readFileSync(f, 'utf8').includes(`${call}(`));

/** The texts they hand to a function: its parameter, or an option in it. */
export function passed(name: string, arg: number, option?: string): string[] {
  const found = filesWith(name).flatMap((f) => callsOf(parsed(f), name)).flatMap((call) => {
    let from: ts.Expression | undefined = call.arguments[arg];
    if (option) {
      const p = from && ts.isObjectLiteralExpression(from) ? from.properties.find((x) => x.name?.getText() === option) : undefined;
      from = p && ts.isPropertyAssignment(p) ? p.initializer : p && ts.isShorthandPropertyAssignment(p) ? p.name : undefined;
    }
    return from ? textsOf(from).sentences.map((s) => s.key).filter(Boolean) : [];
  });
  return [...new Set(found)];
}

/** The texts of a table in a source file that does not export it: `const LABELS = { a: 'Anna', … }`. */
export function tableOf(file: string, name: string): string[] {
  const table = nodesOf(parsed(file), ts.isVariableDeclaration).find((d) => d.name.getText() === name)?.initializer;
  if (!table) throw new Error(`${file} has no ${name}`);
  return textsOf(table).sentences.map((s) => s.key);
}

/** A text as it could arrive: a value in each gap of the key. */
export const filled = (key: string, value = '3,21'): string => key.replace(/\{v\d\}/g, value);
