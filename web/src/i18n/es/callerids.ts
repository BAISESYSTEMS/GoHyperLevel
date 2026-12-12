import type { Catalog } from '../registry';

/** Spanish – own numbers as caller ID under Settings → Telephony (pages/CallerIds.tsx). */
export default {
  'Bestätigungsanruf starten': 'Iniciar llamada de verificación',
  'Bezeichnung (optional)': 'Etiqueta (opcional)',
  'Danach ist die Nummer als Absender wählbar. Kam kein Anruf, schließe das Fenster und starte es neu.': 'Después podrás elegir el número como identificador de llamada. Si no llegó ninguna llamada, cierra la ventana y empieza de nuevo.',
  'Eigene Nummer als Absender': 'Tu propio número como identificador de llamada',
  'Eigene Nummer bestätigen': 'Verificar tu propio número',
  'Erste Twilio-Nummer ({n})': 'Primer número de Twilio ({n})',
  Gespeichert: 'Guardado',
  'Ich habe den Code eingegeben': 'He introducido el código',
  'Im Format +49…; die Nummer muss gerade erreichbar sein.': 'En el formato +49…; el número debe estar disponible ahora mismo.',
  'Nummer bestätigen': 'Verificar número',
  Nummer: 'Número',
  Prüfen: 'Comprobar',
  'Ruf mit deiner bestehenden Festnetz- oder Handynummer an, statt mit der Twilio-Nummer: Twilio ruft die Nummer einmal an, du tippst den angezeigten Code ein. Gilt für Browser-Telefon, Power-Dialer, Klick-Anruf und KI-Anrufe. Eingehende Anrufe auf diese Nummer laufen weiter wie bisher.':
    'Llama con tu número fijo o móvil actual en lugar del número de Twilio: Twilio llama una vez al número y tú introduces el código que aparece. Vale para el teléfono del navegador, el power dialer, la llamada con un clic y las llamadas de IA. Las llamadas entrantes a ese número siguen funcionando como hasta ahora.',
  'Standard-Absender': 'Identificador de llamada predeterminado',
  Status: 'Estado',
  'Twilio ruft jetzt {n} an. Nimm ab und tippe diesen Code ein:': 'Twilio está llamando ahora al {n}. Contesta e introduce este código:',
  bestätigt: 'verificado',
  fehlgeschlagen: 'fallido',
  'wartet auf Code {code}': 'esperando el código {code}',
  'z. B. Büro': 'p. ej. Oficina',
  '{n} als Absender entfernen?': '¿Quitar {n} como identificador de llamada?',
  '{n} entfernen': 'Quitar {n}',
} satisfies Catalog;
