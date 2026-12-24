/** The Hebrew catalogs, a chunk per namespace (web/src/i18n/he/<namespace>.ts). */
export default (ns: string) => import(`../he/${ns}.ts`);
