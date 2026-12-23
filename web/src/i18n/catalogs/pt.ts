/** The Brazilian Portuguese catalogs, a chunk per namespace (web/src/i18n/pt/<namespace>.ts). */
export default (ns: string) => import(`../pt/${ns}.ts`);
