/** The Hindi catalogs, a chunk per namespace (web/src/i18n/hi/<namespace>.ts). */
export default (ns: string) => import(`../hi/${ns}.ts`);
