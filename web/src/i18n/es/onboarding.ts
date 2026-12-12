import type { Catalog } from '../registry';

/** Spanish – Ersteinstieg: the welcome wizard, the "Erste Schritte" card, the academy hint and the practice-company banner (web/src/onboarding, web/src/tour/welcome.tsx). */
export default {
  // welcome wizard (onboarding/FirstRun.tsx)
  'Willkommen! Was machst du?': '¡Te damos la bienvenida! ¿Qué quieres hacer?',
  'Woher kommen deine Daten?': '¿De dónde vienen tus datos?',
  'Dein erster Erfolg': 'Tu primer logro',
  'Überspringen': 'Omitir',
  'Zurück': 'Atrás',
  'Weiter': 'Siguiente',
  'Übungs-Firma wird angelegt …': 'Creando la empresa de prueba …',
  'Los geht’s': '¡Vamos!',
  'Schritt {n} von {total}': 'Paso {n} de {total}',
  'Wir zeigen dir nur die Bereiche, die du dafür brauchst. Alles andere liegt unter „Mehr“ – nichts wird gelöscht oder gesperrt.':
    'Solo te mostramos las áreas que necesitas para ello. Todo lo demás está en «Más»: no se elimina ni se bloquea nada.',
  'Mit echten Daten macht HyperLevel sofort Sinn. Du kannst das jederzeit später nachholen.': 'Con datos reales, HyperLevel te resulta útil desde el primer momento. Puedes hacerlo más tarde cuando quieras.',
  'Such dir eine Sache aus, die heute live geht. Die Seite öffnet sich direkt mit dem passenden Dialog.': 'Elige algo que quieras publicar hoy. La página se abre directamente con el cuadro de diálogo adecuado.',
  'Danach zeigt dir die Karte „Erste Schritte“ auf dem Dashboard, was noch fehlt.': 'Después, la tarjeta «Primeros pasos» del Dashboard te mostrará lo que falta.',
  // choices and steps (onboarding/first-run-model.ts)
  'Kontakte importieren': 'Importar contactos',
  'Eine CSV-Datei aus Excel, Google Sheets oder deinem alten Programm hochladen.': 'Sube un archivo CSV de Excel, Google Sheets o de tu herramienta anterior.',
  'Umzug aus einem anderen Tool': 'Migrar desde otra herramienta',
  'Kontakte, Deals und Termine aus GoHighLevel, HubSpot, Pipedrive & Co. übernehmen.': 'Trae tus contactos, oportunidades y citas de GoHighLevel, HubSpot, Pipedrive y similares.',
  'Erst mal üben': 'Practicar primero',
  'Eine Übungs-Firma mit erfundenen Kontakten, Terminen und Deals – nichts wird verschickt.': 'Una empresa de prueba con contactos, citas y oportunidades inventados: no se envía nada.',
  'Leer starten': 'Empezar desde cero',
  'Ich lege selbst los – Daten kann ich jederzeit später holen.': 'Empiezo por mi cuenta: puedo traer los datos más tarde cuando quiera.',
  'Buchungsseite live schalten': 'Publicar una página de reservas',
  'Kunden buchen selbst einen Termin bei dir – ein Link für Website, E-Mail und Social Media.': 'Tus clientes reservan una cita por sí mismos: un solo enlace para tu sitio web, correo y redes sociales.',
  'Kontaktformular veröffentlichen': 'Publicar un formulario de contacto',
  'Aus einer fertigen Vorlage – jede Anfrage landet als Kontakt in deinem CRM.': 'A partir de una plantilla lista: cada consulta llega a tu CRM como contacto.',
  'Landingpage bauen': 'Crear una landing page',
  'Eine Seite für dein Angebot – mit Vorlage oder von der KI entworfen.': 'Una página para tu oferta, con una plantilla o diseñada por la IA.',
  'Ersten Kurs anlegen': 'Crear tu primer curso',
  'Lektionen hochladen, Zugang verkaufen oder verschenken.': 'Sube lecciones, vende el acceso o regálalo.',
  'Tour in 10 Minuten': 'Tour de 10 minutos',
  'Menü, Suche, Hilfe und die wichtigsten Bereiche – direkt in der echten Oberfläche.': 'Menú, búsqueda, ayuda y las áreas más importantes, directamente en la interfaz real.',
  // "Erste Schritte" card (onboarding/FirstSteps.tsx)
  'Geschafft – du bist startklar!': '¡Listo! Ya puedes empezar.',
  'Erste Schritte': 'Primeros pasos',
  '{done} von {total} erledigt': '{done} de {total} completados',
  'Ausblenden': 'Ocultar',
  'Live:': 'En vivo:',
  'Tour starten': 'Iniciar el tour',
  'Jetzt erledigen': 'Hacerlo ahora',
  // academy hint (tour/welcome.tsx)
  'Academy': 'Academia',
  'In 10 Minuten startklar – Academy starten': 'Listo en 10 minutos: abre la Academia',
  'Die geführte Tour zeigt dir Menü, Suche, Hilfe und die wichtigsten Bereiche – direkt in der echten Oberfläche, Schritt für Schritt. Danach findest du für jeden Bereich eine eigene Tour.':
    'El tour guiado te muestra el menú, la búsqueda, la ayuda y las áreas más importantes, directamente en la interfaz real y paso a paso. Después encontrarás un tour para cada área.',
  'Academy starten': 'Abrir la Academia',
  'Alle Touren ansehen': 'Ver todos los tours',
  'Schließen': 'Cerrar',
  // practice company banner (tour/help.tsx#SandboxBanner)
  'Übungs-Firma:': 'Empresa de prueba:',
  'Hier ist alles erfunden – probier ruhig alles aus.': 'Aquí todo es inventado: prueba lo que quieras.',
  'E-Mails und SMS werden nur gespeichert, nie verschickt.': 'Los correos y SMS solo se guardan, nunca se envían.',
  'Zur Akademie': 'Ir a la Academia',
} satisfies Catalog;
