/** The Russian catalogs, a chunk per namespace (web/src/i18n/ru/<namespace>.ts). */
export default (ns: string) => import(`../ru/${ns}.ts`);
