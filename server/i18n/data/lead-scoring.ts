import { dataText, type DataDict, type DataLang } from '../data.js';
import { STATUS_TEXTS } from './status.js';

/**
 * A contact's lead score (server/services/lead-scoring.ts, server/modules/lead-scoring.ts): why it was calculated again, and what a
 * rule without a name of its own says ({v0} is the field, {v1} the value). The activities that give points are in status.ts; names
 * of rules, fields and tags that people typed stay as they are. Keys: the German texts there; see server/i18n/data.ts.
 */
export const SCORE_TEXTS: DataDict = {
  name: 'SCORE_TEXTS',
  values: 'data',
  en: {
    // why the score was calculated again
    'Kontakt angelegt': 'Contact created',
    'Kontakt geändert': 'Contact updated',
    'Tag hinzugefügt': 'Tag added',
    'Tag entfernt': 'Tag removed',
    'Verknüpfung geändert': 'Association changed',
    'Firma geändert': 'Company updated',
    'Regeln geändert': 'Rules changed',
    'Nächtliche Neuberechnung': 'Nightly recalculation',
    'Manuell neu berechnet': 'Recalculated by hand',
    // what a rule says
    '{v0} ist {v1}': '{v0} is {v1}',
    '{v0} ist nicht {v1}': '{v0} is not {v1}',
    '{v0} enthält {v1}': '{v0} contains {v1}',
    '{v0} enthält nicht {v1}': '{v0} does not contain {v1}',
    '{v0} ist leer': '{v0} is empty',
    '{v0} ist nicht leer': '{v0} is not empty',
    '{v0} größer als {v1}': '{v0} greater than {v1}',
    '{v0} kleiner als {v1}': '{v0} less than {v1}',
    'Tag „{v0}“': 'Tag “{v0}”',
    'ohne Tag „{v0}“': 'without the tag “{v0}”',
    'Inaktivität (−{v0} % je {v1} Tage)': 'Inactivity (−{v0}% per {v1} days)',
    'Höchstwert {v0}': 'Maximum {v0}',
    // fields
    Quelle: 'Source',
    'E-Mail': 'Email',
    Telefon: 'Phone',
    Firma: 'Company',
    Webseite: 'Website',
    Ort: 'City',
    PLZ: 'Postcode',
    Land: 'Country',
    Vorname: 'First name',
    Nachname: 'Last name',
    'Firma: {v0}': 'Company: {v0}',
    'Firma: Branche': 'Company: industry',
    'Firma: Größe': 'Company: size',
    'Firma: Phase': 'Company: stage',
    'Firma: Ort': 'Company: city',
    'Firma: Land': 'Company: country',
    'Firma: Domain': 'Company: domain',
    'Erste Quelle': 'First source',
    'Letzte Quelle': 'Last source',
    'Erstes Medium': 'First medium',
    'Letztes Medium': 'Last medium',
    'Erste Kampagne': 'First campaign',
    'Letzte Kampagne': 'Last campaign',
    Besuche: 'Visits',
  },
  es: {
    // why the score was calculated again
    'Kontakt angelegt': 'Contacto creado',
    'Kontakt geändert': 'Contacto modificado',
    'Tag hinzugefügt': 'Etiqueta añadida',
    'Tag entfernt': 'Etiqueta quitada',
    'Verknüpfung geändert': 'Vínculo modificado',
    'Firma geändert': 'Empresa modificada',
    'Regeln geändert': 'Reglas modificadas',
    'Nächtliche Neuberechnung': 'Recálculo nocturno',
    'Manuell neu berechnet': 'Recalculado a mano',
    // what a rule says
    '{v0} ist {v1}': '{v0} es {v1}',
    '{v0} ist nicht {v1}': '{v0} no es {v1}',
    '{v0} enthält {v1}': '{v0} contiene {v1}',
    '{v0} enthält nicht {v1}': '{v0} no contiene {v1}',
    '{v0} ist leer': '{v0} está vacío',
    '{v0} ist nicht leer': '{v0} no está vacío',
    '{v0} größer als {v1}': '{v0} mayor que {v1}',
    '{v0} kleiner als {v1}': '{v0} menor que {v1}',
    'Tag „{v0}“': 'Etiqueta «{v0}»',
    'ohne Tag „{v0}“': 'sin la etiqueta «{v0}»',
    'Inaktivität (−{v0} % je {v1} Tage)': 'Inactividad (−{v0} % cada {v1} días)',
    'Höchstwert {v0}': 'Valor máximo {v0}',
    // fields
    Quelle: 'Origen',
    'E-Mail': 'Correo electrónico',
    Telefon: 'Teléfono',
    Firma: 'Empresa',
    Webseite: 'Sitio web',
    Ort: 'Ciudad',
    PLZ: 'Código postal',
    Land: 'País',
    Vorname: 'Nombre',
    Nachname: 'Apellido',
    'Firma: {v0}': 'Empresa: {v0}',
    'Firma: Branche': 'Empresa: sector',
    'Firma: Größe': 'Empresa: tamaño',
    'Firma: Phase': 'Empresa: fase',
    'Firma: Ort': 'Empresa: ciudad',
    'Firma: Land': 'Empresa: país',
    'Firma: Domain': 'Empresa: dominio',
    'Erste Quelle': 'Primera fuente',
    'Letzte Quelle': 'Última fuente',
    'Erstes Medium': 'Primer medio',
    'Letztes Medium': 'Último medio',
    'Erste Kampagne': 'Primera campaña',
    'Letzte Kampagne': 'Última campaña',
    Besuche: 'Visitas',
  },
};

/** A text of the lead score in the requested language (German without one): a finished one, or a sentence whose gaps `values` fill. */
export function scoreText(de: string, lang: DataLang | null, ...values: unknown[]): string {
  const own = dataText(de, lang, SCORE_TEXTS);
  const text = own === de ? dataText(de, lang, STATUS_TEXTS) : own;
  return values.length ? text.replace(/\{v(\d)\}/g, (_, i: string) => String(values[Number(i)] ?? '')) : text;
}
