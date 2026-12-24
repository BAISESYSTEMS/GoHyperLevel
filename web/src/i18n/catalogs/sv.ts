/** The Swedish catalogs, a chunk per namespace (web/src/i18n/sv/<namespace>.ts). */
export default (ns: string) => import(`../sv/${ns}.ts`);
