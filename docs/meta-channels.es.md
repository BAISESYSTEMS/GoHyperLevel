[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · **Español** · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger e Instagram

WhatsApp Business (Cloud API), Facebook Messenger e Instagram Direct llegan directamente a **Conversaciones**, junto con el correo electrónico, el SMS y el chat en vivo. Cada subcuenta conecta su propio número y una o [varias páginas con sus cuentas de Instagram](#multiple-pages-and-instagram-accounts).

- **Bandeja de entrada:** un icono de canal en cada conversación y mensaje, un filtro por canal, imágenes, mensajes de voz, vídeos y documentos directamente en el mensaje, ubicaciones como enlace a un mapa, y el estado *enviado → entregado → leído* (o *fallido* con el motivo).
- **Responder:** el campo de entrada muestra las pestañas *WhatsApp*, *Messenger* o *Instagram*. El campo indica si la ventana de 24 horas está abierta. Fuera de la ventana, WhatsApp ofrece las **plantillas** aprobadas (vista previa, rellenar marcadores).
- **Contactos:** los remitentes de WhatsApp se identifican por su número de teléfono (E.164, como en el módulo de contactos): los contactos existentes se reutilizan y no se renombran. Los remitentes de Messenger/Instagram obtienen un contacto con el nombre del perfil de Meta (en la medida en que Meta lo facilite) y la etiqueta `messenger` o `instagram`; la app recuerda la asignación PSID/IGSID → contacto.
- **Automatizaciones:** disparador “Mensaje recibido” con el canal *WhatsApp/Messenger/Instagram*; acción **“Enviar WhatsApp”** (texto dentro de la ventana de 24 horas, si no una plantilla, o siempre una de las dos; los marcadores como `{{contact.first_name}}` funcionan). “STOP” activa “No molestar”.
- **API y MCP:** `POST /api/messages` con `channel: whatsapp|messenger|instagram`, plantillas mediante `POST /api/messages/meta`; herramientas MCP `ghl_send_message` (todos los canales), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Requisito previo: HyperLevel debe ser accesible en una dirección **https** pública (`PGHL_BASE_URL`); de lo contrario, Meta no puede entregar los mensajes.

<a id="1-create-the-meta-app"></a>
## 1. Crear la app de Meta

1. Ten un portfolio comercial en [business.facebook.com](https://business.facebook.com) (verifícalo más adelante para obtener límites más altos).
2. En [developers.facebook.com](https://developers.facebook.com/apps) → **Crear app** → caso de uso *Otro* → tipo **Empresa** → conéctala al portfolio comercial.
3. **Configuración de la app → Básica:** copia el **secreto de la app**. Va en HyperLevel, en **Configuración → Canales → App secret**. Sin él, HyperLevel no acepta ningún mensaje: cada entrega se verifica con la firma `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. En la app, **Añadir producto → WhatsApp**. En **WhatsApp → Configuración de la API**, añade un número propio (o usa el número de prueba para probar). El número no puede estar funcionando a la vez en la app normal de WhatsApp.
2. Ahí, copia el **ID del número de teléfono** (*Phone number ID*, no el número en sí) y el **ID de la cuenta de WhatsApp Business** (*WhatsApp Business Account ID*).
3. Crea un **token permanente** (el token de la página de la API caduca a las 24 horas):
   - Configuración del negocio → **Usuarios → Usuarios del sistema** → *Añadir* (rol Administrador).
   - *Asignar activos*: la app y la cuenta de WhatsApp (control total).
   - *Generar nuevo token*: elige la app, caducidad **Nunca**, permisos `whatsapp_business_messaging` y `whatsapp_business_management`.
4. En HyperLevel, **Configuración → Canales**: introduce el ID del número de teléfono, el ID de la cuenta y el token → **Guardar** → **Probar conexión** (muestra el nombre visible, el número y la valoración de calidad).
5. **Webhook:** en la app, en **WhatsApp → Configuración → Editar webhook**, introduce la **URL de devolución de llamada** (`https://<domain>/hooks/meta/<locationId>`) y el **token de verificación** de HyperLevel → *Verificar y guardar*. Después suscríbete al campo de webhook **`messages`**.
   Como alternativa, **“Suscribirse a los webhooks en Meta”** en HyperLevel establece la URL de devolución de llamada solo para esta cuenta de WhatsApp (webhook override) y suscribe la app a la cuenta; el campo `messages` sigue teniendo que estar suscrito en la app.
6. Pon la app en modo **Activo**. En modo de desarrollo, los mensajes solo llegan a números de prueba registrados (error “not allowed to send to this number”).
7. En el **WhatsApp Manager**, añade un método de pago y crea **plantillas** (categoría Marketing, Utilidad o Autenticación). Las plantillas aprobadas aparecen en HyperLevel pasados unos minutos (la lista se guarda en caché durante 5 minutos). Se admiten encabezados de texto, encabezados de imagen/vídeo/documento (mediante enlace https), marcadores `{{1}}` o con nombre `{{vorname}}`, y botones de respuesta, de teléfono y de enlace.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger e Instagram Direct

1. La página de Facebook pertenece al portfolio comercial; la cuenta profesional de Instagram está vinculada a la página. En la app de Instagram: **Configuración → Mensajes y respuestas a historias → Herramientas conectadas → Permitir el acceso a los mensajes**.
2. En la app, **Añadir producto → Messenger** (para Instagram, también **Instagram** con *Inicio de sesión con Facebook*).
3. **Token de página:** asigna la página como activo al usuario del sistema y genera un token (caducidad *Nunca*) con `pages_messaging`, `pages_manage_metadata`, `pages_show_list` y, para Instagram, `instagram_basic` e `instagram_manage_messages`.
4. Introduce en HyperLevel el **ID de la página** (página → Información → Transparencia de la página) y el **ID de la cuenta de Instagram** (en el Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`), además del token → Guardar → Probar conexión.
5. **Webhooks:** en **Messenger → Configuración → Webhooks** (objeto *Page*) y para el objeto **Instagram**, introduce la misma URL de devolución de llamada y el mismo token de verificación. Campos: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (opcionalmente `message_reactions`).
6. La página tiene que suscribir la app: **“Suscribirse a los webhooks en Meta”** en HyperLevel lo hace (`POST /<page-id>/subscribed_apps`); como alternativa, usa “Añadir página” en la configuración de Messenger de la app.
7. Para recibir mensajes de cualquier persona, la app necesita la **revisión de la app** (Acceso avanzado) para `pages_messaging` e `instagram_manage_messages`. Hasta entonces, solo funciona con personas que tengan un rol en la app.

Los nombres proceden del perfil de Meta (`first_name/last_name` o `name/username`). Si falta el permiso, el contacto se llama “Contacto de Messenger” o “Contacto de Instagram” y se puede renombrar.

<a id="multiple-pages-and-instagram-accounts"></a>
## Varias páginas y cuentas de Instagram

Una subcuenta puede conectar **varias páginas de Facebook** (cada una con una cuenta de Instagram vinculada), por ejemplo una página por sucursal o marca. En **Configuración → Canales → Páginas y cuentas de Instagram** → *+ Otra página*: introduce el ID de la página, opcionalmente el ID de la cuenta de Instagram y el token de **esa** página; *Probar conexión* lee los nombres y nombres de usuario de todas las páginas, y *Suscribirse a los webhooks en Meta* suscribe todas las páginas.

- **Entrantes:** cada mensaje se asigna a la página correcta mediante el ID de la página o el ID de la cuenta de Instagram (`entry.id` del webhook), también entre subcuentas con el mismo app secret.
- **Bandeja de entrada:** con más de una página, la página aparece como subcanal en el mensaje (“Messenger · Sucursal Norte”, “Instagram · @marca”), y el campo de entrada muestra por qué página saldrá la respuesta.
- **Responder:** Facebook asigna ID de persona distintos (PSID/IGSID) por página. HyperLevel recuerda a qué página escribió cada persona y responde con el **token de esa página**. Si se elimina una página, ya no se puede responder a sus contactos (error “… is no longer connected”).
- **Migración:** la antigua página única pasó automáticamente a ser la primera página de la lista durante la actualización (migración `002-pages`), y sus contactos siguen asignados a ella. Los campos `page_id`, `page_token`, `ig_account_id` de `PUT /api/settings/meta` siguen editando esta primera página.
- [Las reseñas de Facebook](reputation.md) eligen una de las páginas; [los comentarios en la bandeja de entrada](social-comments.md) responden con el token de la página cuya publicación recibió el comentario. [Comentario a DM](comment-to-dm.md) funciona con la primera página.

<a id="comments-under-posts-comment-to-dm"></a>
## Comentarios en publicaciones (comentario a DM)

La misma conexión también sirve para [Comentario a DM](comment-to-dm.md): cuando aparece una palabra clave en un comentario de una publicación de Instagram, un Reel o una publicación de Facebook, HyperLevel responde públicamente y envía en privado un mensaje con un enlace. Para ello, suscríbete además en el webhook: Instagram `comments`, página `feed` (el botón *Suscribirse a los comentarios* de la página *Comentario a DM* lo hace por API) y los permisos `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; para cuentas de otras personas, la app necesita Acceso avanzado (revisión de la app); los detalles están en la guía.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Una app de Meta para varias subcuentas

Una app de Meta tiene solo **una** URL de devolución de llamada por producto. Hay dos opciones:

- **Una app distinta por cliente:** cada uno introduce su propia `…/hooks/meta/<locationId>`.
- **Una app de agencia:** introduce **el mismo app secret** en todas las subcuentas y usa en la app la URL de devolución de llamada de cualquiera de ellas. HyperLevel asigna cada mensaje a la subcuenta correcta mediante el ID del número de teléfono, el ID de la página o el ID de Instagram (solo entre subcuentas con el mismo app secret). En WhatsApp, “Suscribirse a los webhooks en Meta” establece de todos modos una dirección propia por cada cuenta de WhatsApp.

Los mensajes dirigidos a ID que no pertenecen a ninguna subcuenta se ignoran; el aviso se muestra en **Configuración → Canales**.

<a id="24-hour-window-and-costs"></a>
## Ventana de 24 horas y costes

- **Ventana:** solo puedes enviar texto libre dentro de las 24 horas posteriores al último mensaje del contacto. En WhatsApp, fuera de la ventana (y para el primer mensaje) solo funciona una **plantilla aprobada**; Messenger e Instagram no permiten nada fuera de la ventana (aquí no se admiten las etiquetas de mensaje). HyperLevel lo comprueba antes de enviar y muestra el estado en el campo de entrada.
- **WhatsApp cuesta dinero:** Meta cobra las plantillas por categoría (Marketing, Utilidad, Autenticación) y por el país del destinatario; antes por conversación de 24 horas, ahora por mensaje de plantilla. Las respuestas dentro de la ventana son gratuitas por ahora. Precios actuales: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger e Instagram son gratuitos.

<a id="what-the-app-stores"></a>
## Qué guarda la app

- Los ID en texto plano, **los tokens y el app secret cifrados** (AES-256-GCM con la clave del servidor de la carpeta de datos); nunca se devuelven al navegador. Si se cambia la clave del servidor, hay que volver a introducir los tokens.
- Los mensajes en la tabla de mensajes habitual (`channel` = `whatsapp`/`messenger`/`instagram`), cada mensaje de Meta una sola vez (Meta entrega varias veces en caso de errores).
- Los archivos multimedia solo como referencia: HyperLevel obtiene los archivos de WhatsApp solo cuando los ves, a través de la Graph API (Meta los conserva 30 días), y los adjuntos de Messenger/Instagram mediante el enlace de la CDN de Meta. El token solo se envía a los servidores propios de Meta en el proceso.
- Los mensajes escritos directamente en la app WhatsApp Business, en Meta Business Suite o en Instagram no aparecen (Meta no los envía, o solo como un “eco”, que se ignora).

<a id="troubleshooting"></a>
## Solución de problemas

| Mensaje | Causa |
| --- | --- |
| Meta: “Callback URL could not be verified” | Token de verificación copiado mal, dirección no accesible por https, o un proxy bloquea `/hooks/` |
| No llegan mensajes, “Nothing received yet” | Campo `messages` sin suscribir, página sin suscribir, app en modo de desarrollo |
| 401 “Invalid signature” en el registro del servidor | El app secret de HyperLevel no coincide con la app |
| “Access token invalid or expired” | Se usó un token de corta duración: introduce un token permanente de usuario del sistema |
| “Outside the 24-hour window” | Envía una plantilla o espera a que el contacto escriba |
| “Recipient is not allowed as a test number” | La app sigue en modo de desarrollo |
| “…to unknown ID … ignored” | Revisa el ID del número de teléfono, el ID de la página o el ID de Instagram en la configuración |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Más endpoints: `GET /api/messages/meta/status?contact_id=` (canales, destinatarios, estado de la ventana, `via` = página de la respuesta), `GET /api/messages/meta/media/:messageId` (archivo de un mensaje entrante), `GET/PUT/DELETE /api/settings/meta` (con `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Público: `GET/POST /hooks/meta/:locationId` (webhook de Meta).
