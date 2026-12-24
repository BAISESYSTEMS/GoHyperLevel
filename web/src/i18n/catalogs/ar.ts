/** The Arabic catalogs, a chunk per namespace (web/src/i18n/ar/<namespace>.ts). */
export default (ns: string) => import(`../ar/${ns}.ts`);
