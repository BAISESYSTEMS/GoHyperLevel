/** The Japanese catalogs, a chunk per namespace (web/src/i18n/ja/<namespace>.ts). */
export default (ns: string) => import(`../ja/${ns}.ts`);
