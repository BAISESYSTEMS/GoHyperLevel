import { readFileSync } from 'node:fs';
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

/** A text as it could arrive: a value in each gap of the key. */
export const filled = (key: string, value = '3,21'): string => key.replace(/\{v\d\}/g, value);
