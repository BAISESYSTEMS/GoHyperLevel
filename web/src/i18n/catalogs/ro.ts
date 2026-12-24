/** The Romanian catalogs, a chunk per namespace (web/src/i18n/ro/<namespace>.ts). */
export default (ns: string) => import(`../ro/${ns}.ts`);
