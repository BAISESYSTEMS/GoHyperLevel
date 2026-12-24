/** The English catalogs, a chunk per namespace (web/src/i18n/en/<namespace>.ts). */
export default (ns: string) => import(`../en/${ns}.ts`);
