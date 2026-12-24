/** The Spanish catalogs, a chunk per namespace (web/src/i18n/es/<namespace>.ts). */
export default (ns: string) => import(`../es/${ns}.ts`);
