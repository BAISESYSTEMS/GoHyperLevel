/** Why the card scanner could not read a photo (server/modules/bizcards.ts): shown above the form, not an error. */

import type { DataDict } from '../data.js';

export const BIZCARDS_TEXTS: DataDict = {
  name: 'BIZCARDS_TEXTS',
  en: {
    'Es ist keine KI eingerichtet, die Bilder lesen kann (Einstellungen → KI-Anbieter). Du kannst die Daten unten selbst eintippen.': 'No AI that can read pictures is set up (Settings → AI providers). You can type the details in below.',
    '„{v0}“ kann keine Bilder lesen. Du kannst die Daten unten selbst eintippen.': '“{v0}” cannot read pictures. You can type the details in below.',
    'Die Antwort der KI ließ sich nicht lesen. Versuch ein schärferes Foto oder tipp die Daten unten selbst ein.': 'The AI answer could not be read. Try a sharper photo or type the details in below.',
    'Auf diesem Foto sind keine Daten zu erkennen. Versuch es näher und mit mehr Licht oder tipp die Daten unten selbst ein.': 'No details found on this photo. Try again closer and with more light, or type them in below.',
    '„{v0}“ konnte das Foto gerade nicht lesen. Du kannst die Daten unten selbst eintippen.': '“{v0}” could not read the photo right now. You can type the details in below.',
  },
  es: {
    'Es ist keine KI eingerichtet, die Bilder lesen kann (Einstellungen → KI-Anbieter). Du kannst die Daten unten selbst eintippen.': 'No hay ninguna IA configurada que pueda leer imágenes (Configuración → Proveedores de IA). Puedes escribir los datos abajo.',
    '„{v0}“ kann keine Bilder lesen. Du kannst die Daten unten selbst eintippen.': '«{v0}» no puede leer imágenes. Puedes escribir los datos abajo.',
    'Die Antwort der KI ließ sich nicht lesen. Versuch ein schärferes Foto oder tipp die Daten unten selbst ein.': 'No se ha podido leer la respuesta de la IA. Prueba con una foto más nítida o escribe los datos abajo.',
    'Auf diesem Foto sind keine Daten zu erkennen. Versuch es näher und mit mehr Licht oder tipp die Daten unten selbst ein.': 'No se reconocen datos en esta foto. Inténtalo más cerca y con más luz, o escríbelos abajo.',
    '„{v0}“ konnte das Foto gerade nicht lesen. Du kannst die Daten unten selbst eintippen.': '«{v0}» no ha podido leer la foto en este momento. Puedes escribir los datos abajo.',
  },
};
