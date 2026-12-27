/** The Simplified Chinese catalogs, a chunk per namespace (web/src/i18n/zh/<namespace>.ts). */
export default (ns: string) => import(`../zh/${ns}.ts`);
