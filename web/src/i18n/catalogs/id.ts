/** The Indonesian catalogs, a chunk per namespace (web/src/i18n/id/<namespace>.ts). */
export default (ns: string) => import(`../id/${ns}.ts`);
