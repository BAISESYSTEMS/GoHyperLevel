import type { DataDict } from '../data.js';

// The history of a company and of a record of a custom object (table record_activities). It is stored in German and translated when it is
// read (server/i18n/activity-log.ts, localizeRecordActivities). The gaps hold names and values, which stay as they are.

/** What happened to a company or a record. */
export const RECORD_TEXTS: DataDict = {
  name: 'RECORD_TEXTS',
  values: 'data',
  en: {
    'Firma angelegt ({v0})': 'Company created ({v0})',
    '„{v0}“ zusammengeführt': '“{v0}” merged',
    'Aufgabe „{v0}“ angelegt': 'Task “{v0}” created',
    'Notiz hinzugefügt': 'Note added',
    '{v0}: {v1} → {v2}': '{v0}: {v1} → {v2}',
    'Zuständig geändert': 'Owner changed',
    'Aus {v0} ergänzt: {v1}': 'Added from {v0}: {v1}',
    'Kontakt „{v0}“ verknüpft': 'Contact “{v0}” associated',
    'Kontakt „{v0}“ entfernt': 'Contact “{v0}” removed',
    'Firma „{v0}“ verknüpft': 'Company “{v0}” associated',
    'Firma „{v0}“ entfernt': 'Company “{v0}” removed',
    'Deal „{v0}“ verknüpft': 'Deal “{v0}” associated',
    'Deal „{v0}“ entfernt': 'Deal “{v0}” removed',
    'Aufgabe „{v0}“ verknüpft': 'Task “{v0}” associated',
    'Aufgabe „{v0}“ entfernt': 'Task “{v0}” removed',
    'Projekt (Planung) „{v0}“ verknüpft': 'Project (planning) “{v0}” associated',
    'Projekt (Planung) „{v0}“ entfernt': 'Project (planning) “{v0}” removed',
    'Ticket „{v0}“ verknüpft': 'Ticket “{v0}” associated',
    'Ticket „{v0}“ entfernt': 'Ticket “{v0}” removed',
  },
  es: {
    'Firma angelegt ({v0})': 'Empresa creada ({v0})',
    '„{v0}“ zusammengeführt': '«{v0}» fusionada',
    'Aufgabe „{v0}“ angelegt': 'Tarea «{v0}» creada',
    'Notiz hinzugefügt': 'Nota añadida',
    '{v0}: {v1} → {v2}': '{v0}: {v1} → {v2}',
    'Zuständig geändert': 'Responsable modificado',
    'Aus {v0} ergänzt: {v1}': 'Añadido desde {v0}: {v1}',
    'Kontakt „{v0}“ verknüpft': 'Contacto «{v0}» asociado',
    'Kontakt „{v0}“ entfernt': 'Contacto «{v0}» quitado',
    'Firma „{v0}“ verknüpft': 'Empresa «{v0}» asociada',
    'Firma „{v0}“ entfernt': 'Empresa «{v0}» quitada',
    'Deal „{v0}“ verknüpft': 'Oportunidad «{v0}» asociada',
    'Deal „{v0}“ entfernt': 'Oportunidad «{v0}» quitada',
    'Aufgabe „{v0}“ verknüpft': 'Tarea «{v0}» asociada',
    'Aufgabe „{v0}“ entfernt': 'Tarea «{v0}» quitada',
    'Projekt (Planung) „{v0}“ verknüpft': 'Proyecto (planificación) «{v0}» asociado',
    'Projekt (Planung) „{v0}“ entfernt': 'Proyecto (planificación) «{v0}» quitado',
    'Ticket „{v0}“ verknüpft': 'Ticket «{v0}» asociado',
    'Ticket „{v0}“ entfernt': 'Ticket «{v0}» quitado',
  },
};

/** The sentences around the name people gave a custom object ("Fahrzeug angelegt"), which stays as it is. */
export const OWN_OBJECT_TEXTS: DataDict = {
  name: 'OWN_OBJECT_TEXTS',
  values: 'data',
  en: {
    '{v0} angelegt': '{v0} created',
    '{v0} „{v1}“ verknüpft': '{v0} “{v1}” associated',
    '{v0} „{v1}“ entfernt': '{v0} “{v1}” removed',
    '{v0} ohne Namen': '{v0} without a name',
  },
  es: {
    '{v0} angelegt': 'Se ha creado: {v0}',
    '{v0} „{v1}“ verknüpft': 'Se ha asociado: {v0} «{v1}»',
    '{v0} „{v1}“ entfernt': 'Se ha quitado: {v0} «{v1}»',
    '{v0} ohne Namen': '{v0} sin nombre',
  },
};
