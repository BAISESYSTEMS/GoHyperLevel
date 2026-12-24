import type { DataDict } from '../data.js';

/**
 * Einstellungen → Darstellung: the refusal when a person changes something their agency locked, with the names of
 * the locked groups (LOCK_LABELS in server/services/appearance-model.ts; server/modules/appearance.ts). The other
 * texts of the page (starter profiles, menu sections, area colours) never leave the browser: the web app imports
 * the model directly and translates them with its own catalogs (web/src/i18n/*\/admin.ts and shell.ts).
 */
export const APPEARANCE_TEXTS: DataDict = {
  name: 'APPEARANCE_TEXTS',
  en: {
    'Von deiner Agentur festgelegt: {v0}': 'Set by your agency: {v0}',
    'Theme und Hell/Dunkel': 'Theme and light/dark',
    Akzentfarbe: 'Accent colour',
    Bereichsfarben: 'Area colours',
    'Seitenleiste (voll/schmal)': 'Sidebar (full/narrow)',
    'Icon-Pack': 'Icon pack',
    'Dichte und Schriftgröße': 'Density and font size',
    'Stil & Fenster (Formen, Schrift, Hintergrund)': 'Style & windows (shapes, typeface, background)',
    'Sichtbare Bereiche': 'Visible areas',
  },
  es: {
    'Von deiner Agentur festgelegt: {v0}': 'Definido por tu agencia: {v0}',
    'Theme und Hell/Dunkel': 'Tema y claro/oscuro',
    Akzentfarbe: 'Color de acento',
    Bereichsfarben: 'Colores de las áreas',
    'Seitenleiste (voll/schmal)': 'Barra lateral (completa/estrecha)',
    'Icon-Pack': 'Paquete de iconos',
    'Dichte und Schriftgröße': 'Densidad y tamaño de fuente',
    'Stil & Fenster (Formen, Schrift, Hintergrund)': 'Estilo y ventanas (formas, tipo de letra, fondo)',
    'Sichtbare Bereiche': 'Áreas visibles',
  },
};
