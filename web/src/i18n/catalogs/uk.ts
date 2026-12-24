/** The Ukrainian catalogs, a chunk per namespace (web/src/i18n/uk/<namespace>.ts). */
export default (ns: string) => import(`../uk/${ns}.ts`);
