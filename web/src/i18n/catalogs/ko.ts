/** The Korean catalogs, a chunk per namespace (web/src/i18n/ko/<namespace>.ts). */
export default (ns: string) => import(`../ko/${ns}.ts`);
