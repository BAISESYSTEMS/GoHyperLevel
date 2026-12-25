import type { DataDict } from '../data.js';

/**
 * The dry run of an import into a community (community → import; server/services/community-import.ts): what the check of the
 * members' CSV and of the Markdown posts says about a line or a file. Dates, channels and names from the file stay as they are.
 * Keys: the German texts in that file; see server/i18n/data.ts.
 */
export const COMMUNITY_IMPORT_TEXTS: DataDict = {
  name: 'COMMUNITY_IMPORT_TEXTS',
  values: 'data',
  en: {
    // members, line by line
    'E-Mail fehlt': 'Email is missing',
    'Keine gültige E-Mail-Adresse': 'Not a valid email address',
    'Steht schon weiter oben in der Datei': 'Already further up in the file',
    'Datum „{v0}“ nicht erkannt – es gilt heute': 'Date “{v0}” not recognised; today is used',
    'Ist schon Mitglied': 'Is already a member',
    'Ist in dieser Gruppe gesperrt': 'Is banned from this group',
    'Ist schon in der Gruppe': 'Is already in the group',
    // hints for the whole file
    'Diese Gruppe lässt Mitglieder über Kurse oder alle Portal-Mitglieder herein. Importierte Personen bekämen keinen Zugang. Stelle den Zugang zuerst auf „Beitritt über die Community-Seite“ um (Community → Beitritt).':
      'This group lets members in through courses, or everyone with a portal account. Imported people would not get access. First switch the access to “Join via the community page” (Community → Join).',
    'Die Gruppe lässt Mitglieder über Tags herein: Die importierten Personen bekommen den ersten Zugangs-Tag.': 'The group lets members in by tag: the imported people get the first access tag.',
    'Es gibt noch keine Stufe – die Personen werden ohne Stufe aufgenommen. Lege unter Beitritt eine Stufe an, wenn du sie zuordnen willst.': 'There is no tier yet; the people are added without a tier. Create a tier under “Join” if you want to assign them to one.',
    'Punkte aus der Datei werden als Startguthaben gutgeschrieben und können Level auslösen.': 'Points from the file are credited as a starting balance and can unlock levels.',
    // posts
    'Die Datei ist größer als 120 KB': 'The file is larger than 120 KB',
    'Es gibt keinen Titel': 'There is no title',
    'Der Beitrag hat keinen Text': 'The post has no text',
    'Der Text wurde auf 20.000 Zeichen gekürzt': 'The text was cut to 20,000 characters',
    'Kanal „{v0}“ gibt es nicht – der Beitrag kommt nach „{v1}“': 'There is no channel “{v0}”; the post goes to “{v1}”',
    'Bilder mit lokalem Pfad werden nicht übernommen': 'Images with a local path are not imported',
  },
  es: {
    // members, line by line
    'E-Mail fehlt': 'Falta el correo electrónico',
    'Keine gültige E-Mail-Adresse': 'No es una dirección de correo válida',
    'Steht schon weiter oben in der Datei': 'Ya aparece más arriba en el archivo',
    'Datum „{v0}“ nicht erkannt – es gilt heute': 'Fecha «{v0}» no reconocida; se usa la de hoy',
    'Ist schon Mitglied': 'Ya es miembro',
    'Ist in dieser Gruppe gesperrt': 'Tiene bloqueado el acceso a este grupo',
    'Ist schon in der Gruppe': 'Ya está en el grupo',
    // hints for the whole file
    'Diese Gruppe lässt Mitglieder über Kurse oder alle Portal-Mitglieder herein. Importierte Personen bekämen keinen Zugang. Stelle den Zugang zuerst auf „Beitritt über die Community-Seite“ um (Community → Beitritt).':
      'En este grupo se entra a través de cursos, o pueden entrar todos los miembros del portal. Las personas importadas no tendrían acceso. Cambia primero el acceso a «Unirse desde la página de la comunidad» (Comunidad → Unirse).',
    'Die Gruppe lässt Mitglieder über Tags herein: Die importierten Personen bekommen den ersten Zugangs-Tag.': 'En este grupo se entra por etiquetas: las personas importadas reciben la primera etiqueta de acceso.',
    'Es gibt noch keine Stufe – die Personen werden ohne Stufe aufgenommen. Lege unter Beitritt eine Stufe an, wenn du sie zuordnen willst.': 'Aún no hay ningún plan: las personas se incorporan sin plan. Crea un plan en «Unirse» si quieres asignárselo.',
    'Punkte aus der Datei werden als Startguthaben gutgeschrieben und können Level auslösen.': 'Los puntos del archivo se abonan como saldo inicial y pueden desbloquear niveles.',
    // posts
    'Die Datei ist größer als 120 KB': 'El archivo ocupa más de 120 KB',
    'Es gibt keinen Titel': 'No hay título',
    'Der Beitrag hat keinen Text': 'La publicación no tiene texto',
    'Der Text wurde auf 20.000 Zeichen gekürzt': 'El texto se ha recortado a 20.000 caracteres',
    'Kanal „{v0}“ gibt es nicht – der Beitrag kommt nach „{v1}“': 'No existe el canal «{v0}»; la publicación va a «{v1}»',
    'Bilder mit lokalem Pfad werden nicht übernommen': 'Las imágenes con ruta local no se importan',
  },
};
