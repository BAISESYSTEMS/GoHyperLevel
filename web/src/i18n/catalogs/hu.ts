/** The Hungarian catalogs, a chunk per namespace (web/src/i18n/hu/<namespace>.ts). */
export default (ns: string) => import(`../hu/${ns}.ts`);
