/** The French catalogs, a chunk per namespace (web/src/i18n/fr/<namespace>.ts). */
export default (ns: string) => import(`../fr/${ns}.ts`);
