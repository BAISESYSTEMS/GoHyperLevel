/** The Czech catalogs, a chunk per namespace (web/src/i18n/cs/<namespace>.ts). */
export default (ns: string) => import(`../cs/${ns}.ts`);
