/** The Bengali catalogs, a chunk per namespace (web/src/i18n/bn/<namespace>.ts). */
export default (ns: string) => import(`../bn/${ns}.ts`);
