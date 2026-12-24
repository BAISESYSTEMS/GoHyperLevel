/** The Greek catalogs, a chunk per namespace (web/src/i18n/el/<namespace>.ts). */
export default (ns: string) => import(`../el/${ns}.ts`);
