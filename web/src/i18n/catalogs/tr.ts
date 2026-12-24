/** The Turkish catalogs, a chunk per namespace (web/src/i18n/tr/<namespace>.ts). */
export default (ns: string) => import(`../tr/${ns}.ts`);
