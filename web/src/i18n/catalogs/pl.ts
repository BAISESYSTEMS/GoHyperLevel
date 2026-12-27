/** The Polish catalogs, a chunk per namespace (web/src/i18n/pl/<namespace>.ts). */
export default (ns: string) => import(`../pl/${ns}.ts`);
