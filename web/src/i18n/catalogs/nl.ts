/** The Dutch catalogs, a chunk per namespace (web/src/i18n/nl/<namespace>.ts). */
export default (ns: string) => import(`../nl/${ns}.ts`);
