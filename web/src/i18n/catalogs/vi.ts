/** The Vietnamese catalogs, a chunk per namespace (web/src/i18n/vi/<namespace>.ts). */
export default (ns: string) => import(`../vi/${ns}.ts`);
