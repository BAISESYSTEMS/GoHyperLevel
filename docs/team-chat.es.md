[English](team-chat.md) · **Español** · [Français](team-chat.fr.md) · [Português](team-chat.pt.md) · [Italiano](team-chat.it.md) · [Türkçe](team-chat.tr.md) · [Bahasa Indonesia](team-chat.id.md) · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat del equipo: habla con tu equipo dentro de HyperLevel

El Chat del equipo es el mensajero interno de una subcuenta (y, si quieres, de toda la agencia): **canales**
(públicos o privados), **mensajes directos y grupos pequeños**, **hilos**, reacciones con emoji, @menciones, archivos,
mensajes fijados, búsqueda, indicadores de escritura y presencia. Está conectado con el CRM: al pegar un enlace a un
contacto o a un ticket se muestra una **tarjeta en vivo**, `/aufgabe` crea una tarea, `/kontakt` comparte un contacto,
`/agent` consulta en el canal al agente de HyperLevel. Las notificaciones llegan como contadores en la app, **web
push** y en la **app de Android**.

Menú: **Chat del equipo** (`/app/team-chat`, área `teamchat` en los derechos de los miembros) con una insignia de no
leídos. Sin servicio adicional, sin paquete npm, nada que instalar: la parte en tiempo real es un flujo
Server-Sent-Events por pestaña abierta (*SSE para lo que te cuenta el servidor, peticiones POST normales para todo lo
que haces tú*).

No sustituye a las conversaciones con clientes (**Conversaciones**: esa es la bandeja de entrada de los clientes) y
no duplica otras piezas:

| Pieza existente | Cómo la usa el chat |
| --- | --- |
| Tareas | `/aufgabe` llama a la ruta de tareas como tú (mismos derechos, mismo registro de auditoría); las tarjetas del chat muestran la tarea en vivo. |
| Contactos, empresas, tickets, Canvas, Wiki | Tarjetas en los mensajes (enlaces pegados a `/app/contacts/…`, `/app/tickets/…` etc., o el botón de compartir); un mensaje se puede guardar como **nota interna** en un contacto (*… → Guardar como nota en un contacto*). |
| Puente con Slack | **Copia unidireccional** opcional de un canal al canal de Slack configurado en *Configuración → Más canales → Slack* (ver abajo). |
| Web push, feed de Android | Tipo de push `chat`, tipo de evento del feed `chat`: consulta las notificaciones. |
| Agente de HyperLevel | `/agent` ejecuta el agente con *tus* derechos; todo lo que quiera cambiar espera a *tu* clic. |

<a id="using-it"></a>
## Uso

| Acción | Cómo |
| --- | --- |
| Enviar | Intro envía, Mayús + Intro inicia una nueva línea. Un mensaje es Markdown ligero: `**bold**`, `*italic*`, `` `code` ``, bloques de código, listas, citas, enlaces. |
| Mencionar | `@` y un nombre (o el selector); `@alle` (también `@channel`, `@here`) se dirige a todos los del canal. |
| Responder en un hilo | Pasa el cursor sobre un mensaje → ↳. Las respuestas se quedan juntas; el canal muestra "3 respuestas". Los hilos tienen un solo nivel de profundidad. |
| Reaccionar | Pasa el cursor → 😀＋, o haz clic en una reacción existente. Una reacción por persona y emoji. |
| Fijar | *… → Fijar* (hasta 100 por canal); el botón de fijados del encabezado los lista. |
| Editar / eliminar | *…* → *Editar* (mensajes propios) / *Eliminar* (propios; los propietarios del canal y, en canales públicos, los administradores de la agencia para los de otros). Un mensaje eliminado deja una línea "eliminada"; su texto, archivos y reacciones desaparecen. |
| Archivos | Clip, pegar o soltar (hasta 10 por mensaje, 8 MB cada uno; PNG, JPEG, GIF, WebP, PDF, texto/CSV, Office, ZIP; SVG/HTML se rechazan). Las imágenes se muestran en línea. |
| Búsqueda | El campo sobre la lista de canales: encuentra mensajes en todos los canales y conversaciones que puedes leer; un resultado salta al mensaje. |
| No leídos | Nombres en negrita y contadores (rojo = te mencionaron); una línea "Nuevo" marca dónde dejaste de leer. La entrada del menú muestra el total de los canales que no están silenciados. |
| Silenciar / volumen | Campana en el encabezado de cada canal: *Todos los mensajes*, *Solo menciones*, *Silenciado*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Canales, mensajes directos y quién puede leer qué

| Tipo | Quién puede leer y unirse |
| --- | --- |
| **Canal público** | Todos los que tengan el derecho `teamchat` en esa subcuenta pueden leerlo y se unen al escribir (o con el botón *Unirse al canal*). |
| **Canal privado** | Solo los miembros invitados. **Tampoco los administradores de la agencia pueden leerlo**: es invisible para todos los demás (una petición responde "no encontrado"). |
| **Canal de toda la agencia** (lo crean los administradores, *Se aplica a: Toda la agencia*) | Aparece en cada subcuenta para los administradores de la agencia (los públicos se pueden leer, se unen al escribir) y para los miembros que fueron invitados; nadie más lo ve. |
| **Mensaje directo / grupo** (hasta 8 personas) | Solo los participantes, ni siquiera los administradores de la agencia. Pertenecen a la persona, no a una subcuenta. |

Reglas que conviene conocer: el propietario de un canal (quien lo crea) lo renombra, fija el tema, lo archiva, invita
a canales privados y lo elimina; los canales archivados siguen siendo legibles. Mencionar a alguien que no está en un
canal privado no hace nada (el chat nunca revela quién está fuera). Quienes pierden el derecho `teamchat` o el acceso
a la subcuenta pierden el canal de inmediato, incluido su flujo abierto. Un flujo también termina con el inicio de
sesión con el que se abrió: cerrar sesión, "cerrar sesión en otros dispositivos", una sesión revocada o una contraseña
nueva lo terminan al instante, una sesión caducada en 20 segundos (al navegador se le dice `bye` y solo vuelve a
intentarlo cuando se mira de nuevo la pestaña).

<a id="commands"></a>
### Comandos

| Comando | Qué ocurre |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Crea una tarea. El día de vencimiento entiende *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15*; la primera `@mención` pasa a ser la persona asignada. El canal recibe "📌 Tarea creada" con una tarjeta en vivo. Necesita el derecho `contacts` (las tareas viven ahí). |
| `/kontakt Müller` | Busca contactos; un resultado se publica como tarjeta, varios ofrecen un pequeño selector. |
| `/agent Wie viele Aufgaben sind überfällig?` | Publica tu pregunta y la respuesta del agente **en el canal: todos los que estén allí la leen**. El agente ve los últimos diez mensajes de ese canal como contexto (como datos, no como instrucciones) y tiene tus derechos. Lee libremente; si quiere **cambiar** algo (crear una oportunidad, enviar un mensaje …), el mensaje muestra "El agente quiere cambiar algo" con los botones **Ejecutar / Rechazar**: **solo quien preguntó puede confirmar**, una vez, para exactamente esos argumentos. El modo "automático" de los ajustes del agente no se usa nunca aquí: lo máximo que puede hacer es "preguntar". |

Los comandos se ejecutan con los derechos propios de quien los lanza a través de las rutas normales, así que aparecen
en el registro de auditoría como todo lo demás. El agente necesita que el agente de HyperLevel esté activado para la
subcuenta y un modelo de texto (*Configuración → Agente de IA*, *Proveedor de IA*); si no, el comando responde de
inmediato con ese motivo.

<a id="notifications"></a>
## Notificaciones

| Dónde | Cuándo |
| --- | --- |
| En la app | en vivo a través del flujo: mensajes nuevos, contadores de no leídos, escritura ("Anna está escribiendo …"), quién está en línea |
| Web push (tipo `chat`, se cambia en *Configuración → Mi cuenta*) | mensajes directos y grupos: cada mensaje; canales: cuando te **@mencionan** o alguien responde en un hilo en el que participaste, o cada mensaje si elegiste *Todos los mensajes* para ese canal. Nunca para canales silenciados, nunca para tus propios mensajes, **nunca mientras estás mirando el chat** (una pestaña en primer plano cuenta durante 45 segundos desde su última señal) |
| App de Android (tipo de evento del feed `chat`, categoría *Chat del equipo*) | las mismas personas y reglas; al tocar se abre el canal |

Los mensajes push llevan una vista previa corta del texto (160 caracteres); se omite a las personas que han perdido el acceso entretanto.

<a id="slack-copy-optional"></a>
## Copia en Slack (opcional)

*Configuración del canal → "Reflejar además los mensajes nuevos en Slack"* (visible cuando el puente con Slack de la
subcuenta está configurado y activado; funciona con el token del bot y con un webhook entrante). Cada mensaje nuevo
de ese canal se publica en el **único canal de Slack que usa el puente**, como "*Nombre* en #canal: texto": texto
plano, 160 caracteres de vista previa, sin archivos. Es **unidireccional**: las respuestas de Slack no vuelven, y los
canales de toda la agencia no se pueden reflejar. Los canales privados los puede reflejar su propietario: piénsalo
antes de hacerlo, porque los miembros de Slack los leerán.

<a id="retention"></a>
## Retención

*Chat del equipo → + → Configuración del chat* (necesita el derecho *Configuración*): conserva los mensajes **sin
límite** (por defecto) o elimina todo lo que tenga más de **30, 90, 180 o 365 días**, con sus archivos; los mensajes
fijados se conservan; un hilo se elimina junto con su primer mensaje. Los administradores de la agencia establecen el
valor de los canales de toda la agencia por separado. La limpieza se ejecuta cada 30 minutos en el tick en segundo
plano y no escribe líneas de auditoría por mensaje (el propio ajuste sí queda auditado). Eliminar un canal borra para
siempre sus mensajes y archivos.

<a id="realtime-and-self-hosting"></a>
## Tiempo real y alojamiento propio

* Un proceso de HyperLevel sirve los flujos (un hub en memoria); un reinicio hace que los navegadores se reconecten
  solos (reintento de `EventSource` de 3 s) y el chat recarga lo que se perdió. Capacidad: 600 flujos abiertos, 8 por
  persona; un servidor lleno responde 503 (la pestaña lo reintenta cuando se mira de nuevo, sin reconectar cada 3 s);
  un latido cada 20 s evita que los proxies cierren flujos inactivos y descarta los muertos.
* **Proxy inverso:** el flujo no debe almacenarse en búfer. HyperLevel envía `X-Accel-Buffering: no` y
  `Cache-Control: no-transform`; con nginx, configura también `proxy_read_timeout` con generosidad (el latido es de
  20 s) y nunca actives el búfer de respuestas para `/api/team-chat/stream`. Si el
  flujo está bloqueado, el chat sigue funcionando (los mensajes aparecen tras enviar o recargar), pero no en vivo.
* Los archivos se guardan en `data/teamchat-files` (nombres aleatorios, servidos solo a través de la ruta autenticada
  con `nosniff` y una política de seguridad de contenido restringida); la copia de seguridad cubre la carpeta. El modo
  demo la vacía al restablecerse.
* **Límite de frecuencia:** 20 mensajes por persona cada 10 segundos; mensajes de hasta 8000 caracteres.
* **La búsqueda** es SQLite FTS5 con alternativa `LIKE`, unida con la tabla de mensajes para que siempre se apliquen
  las reglas de subcuenta y acceso.
* Privacidad: los mensajes no se envían a ningún sitio salvo la copia opcional en Slack, las vistas previas push (a
  través de los servicios push del navegador, solo texto) y el agente si alguien escribe `/agent`. Forman parte de tus
  propias copias de seguridad (base de datos y `data/teamchat-files`);
  los mensajes directos y los canales privados no son visibles para los administradores de la agencia en la app.

<a id="mcp-api-and-mobile"></a>
## MCP, API y móvil

* MCP: `ghl_chat_post` y `ghl_chat_history`: **solo canales públicos de una subcuenta**; las claves y las conexiones
  MCP nunca ven canales privados ni mensajes directos. Las publicaciones aparecen como un bot ("App de IA").
* Móvil (token de dispositivo): `/api/mobile/chat/…` para la lista de canales, los mensajes, publicar y leer.
* Lista completa: [api.md → Wiki y Chat del equipo](api.md#wiki--team-chat).
