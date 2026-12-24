/** The Thai catalogs, a chunk per namespace (web/src/i18n/th/<namespace>.ts). */
export default (ns: string) => import(`../th/${ns}.ts`);
