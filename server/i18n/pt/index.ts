import type { LangPack } from '../packs.js';
import { CALC_PRESET_TEXTS, CALC_TEXTS } from './calc.js';
import { DATA } from './data.js';
import { ERRORS } from './errors.js';
import { WORKFLOW_CATALOG } from './workflow-catalog.js';

/** Brazilian Portuguese: everything the server writes for the web app's screens. */
const pack: LangPack = { errors: ERRORS, catalog: WORKFLOW_CATALOG, data: { ...DATA, CALC_TEXTS, CALC_PRESET_TEXTS } };
export default pack;
