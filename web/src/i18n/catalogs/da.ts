/** The Danish catalogs, a chunk per namespace (web/src/i18n/da/<namespace>.ts). */
export default (ns: string) => import(`../da/${ns}.ts`);
