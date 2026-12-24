import ar from './ar.js';
import da from './da.js';
import es from './es.js';
import fr from './fr.js';
import hi from './hi.js';
import id from './id.js';
import it from './it.js';
import ja from './ja.js';
import ko from './ko.js';
import nl from './nl.js';
import pl from './pl.js';
import pt from './pt.js';
import ro from './ro.js';
import ru from './ru.js';
import sv from './sv.js';
import th from './th.js';
import tr from './tr.js';
import uk from './uk.js';
import vi from './vi.js';
import hu from './hu.js';
import cs from './cs.js';
import el from './el.js';
import nb from './nb.js';
import he from './he.js';
import bn from './bn.js';
import fa from './fa.js';
import zhHant from './zh-Hant.js';
import zh from './zh.js';
import type { Lang, PackLang } from './langs.js';
import type { LandingPack } from './pack.js';

export const PACKS: Record<PackLang, LandingPack> = { es, fr, pt, it, tr, id, hi, ja, ko, ar, nl, uk, pl, sv, th, da, ru, vi, zh, ro, 'zh-Hant': zhHant, fa, bn, he, nb, el, cs, hu };

/** One block of every language file, by language. */
export const fromPacks = <T>(f: (p: LandingPack) => T) => Object.fromEntries(Object.entries(PACKS as Record<string, LandingPack>).map(([l, p]) => [l, f(p)])) as Record<PackLang, T>;
export const packOf = (l: Lang): LandingPack | undefined => (PACKS as Record<string, LandingPack>)[l];
