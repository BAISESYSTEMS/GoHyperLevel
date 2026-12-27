/** The Norwegian Bokmål catalogs, a chunk per namespace (web/src/i18n/nb/<namespace>.ts). */
export default (ns: string) => import(`../nb/${ns}.ts`);
