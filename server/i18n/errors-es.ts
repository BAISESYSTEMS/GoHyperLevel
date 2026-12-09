import { makeTranslator } from './translate.js';

/**
 * Spanish for the messages the server sends when it refuses something (`{ error: … }`) – the same keys as
 * errors-en.ts (the German texts in the code; `{v0}`, `{v1}` … stand for the values of a template literal).
 * core/app.ts translates every error answer for requests from the web app in Spanish (header x-pghl-lang: es).
 */
export const ERRORS_ES: Record<string, string> = {};

/** The Spanish text of a German error message; unknown messages stay as they are. */
export const errorTextEs = makeTranslator(ERRORS_ES);
