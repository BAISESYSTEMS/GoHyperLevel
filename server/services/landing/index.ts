import ar from './ar.js';
import es from './es.js';
import fr from './fr.js';
import hi from './hi.js';
import id from './id.js';
import it from './it.js';
import ja from './ja.js';
import ko from './ko.js';
import pt from './pt.js';
import tr from './tr.js';
import type { Lang, PackLang } from './langs.js';
import type { LandingPack } from './pack.js';

export const PACKS: Record<PackLang, LandingPack> = { es, fr, pt, it, tr, id, hi, ja, ko, ar };

/** One block of every language file, by language. */
export const fromPacks = <T>(f: (p: LandingPack) => T) => Object.fromEntries(Object.entries(PACKS as Record<string, LandingPack>).map(([l, p]) => [l, f(p)])) as Record<PackLang, T>;
export const packOf = (l: Lang): LandingPack | undefined => (PACKS as Record<string, LandingPack>)[l];
