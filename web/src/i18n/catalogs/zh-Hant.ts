/** The Traditional Chinese catalogs, a chunk per namespace (web/src/i18n/zh-Hant/<namespace>.ts). */
export default (ns: string) => import(`../zh-Hant/${ns}.ts`);
