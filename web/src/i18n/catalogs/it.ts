/** The Italian catalogs, a chunk per namespace (web/src/i18n/it/<namespace>.ts). */
export default (ns: string) => import(`../it/${ns}.ts`);
