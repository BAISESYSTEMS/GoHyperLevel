/** The Persian catalogs, a chunk per namespace (web/src/i18n/fa/<namespace>.ts). */
export default (ns: string) => import(`../fa/${ns}.ts`);
