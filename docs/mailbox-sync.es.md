[English](mailbox-sync.md) · **Español** · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Sincronización de buzón: Gmail y Outlook / Microsoft 365

HyperLevel puede trabajar con un buzón de correo **de forma nativa a través de las API oficiales** de Google (Gmail API) y
Microsoft (Graph), sin IMAP y sin contraseñas SMTP. (La [sincronización IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail)
anterior se mantiene para cualquier otro proveedor.)

- **Bandeja de entrada, enviados y borradores** se convierten en conversaciones y mensajes: el contacto se identifica por su
  dirección de correo, y se traen también los hilos, los adjuntos, las etiquetas y carpetas, y el estado de leído, destacado
  y archivado.
- **En ambos sentidos:** archiva, etiqueta, marca como leído/no leído y destaca en HyperLevel, y ocurre en Gmail/Outlook, y al
  revés. Con los borradores igual: crea, edita, envía y elimina en cualquiera de los dos sitios.
- **Responde desde HyperLevel con tu propio buzón**, en el mismo hilo (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), con firma, adjuntos, un borrador o **envío programado**.
- **Push** cuando es posible (Gmail → Cloud Pub/Sub, notificaciones de cambios de Graph); si no, una consulta cada 3 minutos.
- **Los correos de las automatizaciones** pueden salir opcionalmente por un buzón conectado (proveedor *Buzón conectado*).
- **Herramientas MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` para el agente de HyperLevel, Claude y Codex.

Contenido: [Configuración](#setup-for-the-agency-once) · [Conexión](#connecting-a-mailbox) · [Cómo funciona la sincronización](#how-the-sync-works) ·
[Envío](#sending-and-drafts) · [Push](#push-notifications) · [Política y revisión](#google-restricted-scopes-and-what-to-do-about-them) ·
[Consentimiento de Microsoft](#microsoft-permissions-and-admin-consent) · [Seguridad](#security-and-privacy) · [API y MCP](#api-and-mcp) ·
[Solución de problemas](#troubleshooting) · [Para desarrolladores](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Configuración para la agencia (una sola vez)

La conexión del buzón reutiliza las apps OAuth de Google y Microsoft de la agencia (**Agencia → Integraciones → Configuración →
Google y Microsoft (OAuth)**, o `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Si la sincronización del
calendario ya funciona, **las URI de redirección ya están registradas**: el correo usa las mismas. Lo que añades:

<a id="redirect-uris-to-register"></a>
### URI de redirección que debes registrar

| Dónde | URI |
| --- | --- |
| Google Cloud Console → Credentials → tu cliente OAuth (tipo *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → plataforma *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Con un dominio de agencia propio (marca blanca), su dirección aparece como segunda URI en la misma tarjeta: registra las dos.
La dirección con la que has iniciado sesión es a la que vuelve el flujo. El navegador no llama a nada más.

Solo para el **push** (opcional, véase más abajo) hay direcciones de servidor a servidor; estas *no* son URI de redirección:

| Finalidad | URL |
| --- | --- |
| Endpoint push de Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (la tarjeta de configuración lo muestra con la clave secreta añadida) |
| Notificaciones de cambios de Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` y `…/graph/lifecycle` (se crean automáticamente por buzón) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: activar la API y añadir los scopes

1. En el proyecto de Google Cloud de tu app OAuth: **APIs & Services → Library → Gmail API → Enable.** (Para el push, también
   *Cloud Pub/Sub API*.)
2. **OAuth consent screen → Data access (scopes):** añade
   - `…/auth/gmail.modify` (leer, etiquetar, archivar, crear borradores, enviar: todo salvo el borrado permanente),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (solo hace falta para el nivel de acceso de *solo lectura*),
   - además de `openid` y `email` (ya están por el calendario/SSO).
3. Decide cómo se publica la app; es importante, véase [más abajo](#google-restricted-scopes-and-what-to-do-about-them).

HyperLevel pide exactamente los scopes del **nivel de acceso** elegido cuando alguien se conecta:

| Nivel de acceso | Scopes de Gmail | Scopes de Microsoft Graph (delegados) |
| --- | --- | --- |
| **Completo**: leer, enviar, gestionar | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Solo lectura**: sincroniza, nunca cambia ni envía | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Solo envío**: sin sincronización (para correos de automatizaciones) | `gmail.send` | `Mail.Send`, `offline_access` |
| Buzón compartido (Microsoft) | – | las variantes `.Shared`: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (o `Mail.Read.Shared`) |

Google permite desmarcar permisos sueltos en la pantalla de consentimiento; si falta alguno de los necesarios, HyperLevel
revoca la autorización y pide volver a conectar con todos ellos.

<a id="microsoft-app-registration"></a>
### Microsoft: registro de la app

En el mismo registro de app de Entra que usas para el calendario: **API permissions → Microsoft Graph → Delegated permissions**
→ añade `Mail.ReadWrite`, `Mail.Send` (y, para buzones compartidos, `Mail.ReadWrite.Shared`, `Mail.Send.Shared`;
para acceso de solo lectura, `Mail.Read`). `offline_access`, `openid` y `email` ya están. Véase
[Permisos de Microsoft y consentimiento del administrador](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Conectar un buzón

**Configuración → Correo y SMS → Conectar un buzón (Gmail / Outlook).** Elige

- el **proveedor** (Gmail / Google Workspace, Outlook / Microsoft 365; en Outlook, opcionalmente la dirección de un
  **buzón compartido** que tu cuenta pueda abrir),
- **para quién:** *Esta subcuenta* (todo el equipo de esa subcuenta trabaja con él; requiere el área de configuración) o
  *Solo para mí (personal)* (un buzón **personal** que solo tú puedes usar),
- el **nivel de acceso** (completo, solo lectura, solo envío).

Se te redirige a Google/Microsoft, das tu consentimiento y vuelves; la primera importación se ejecuta en segundo plano
(“importando”). Puedes tener varios buzones por subcuenta, también varios personales. Si vuelves a conectar la misma cuenta,
se conservan el buzón y todos sus ajustes (solo se sustituyen los tokens).

| | Buzón de la subcuenta | Buzón personal |
| --- | --- | --- |
| El correo se archiva en | siempre esa subcuenta | las subcuentas a las que apuntan tus **reglas** (gana la primera regla que coincida; subcuenta predeterminada opcional; todo lo demás **no se importa**) |
| Quién puede usarlo | cualquiera con *Conversaciones* en la subcuenta (leer, responder, archivar, etiquetar); *Configuración* para gestionarlo | solo el propietario, solo en el navegador o en la app: **nunca con una clave de API, clave de agencia o MCP** |
| Las reglas pueden apuntar a | – | solo a subcuentas que el propietario puede usar (se comprueba al guardar *y* en cada sincronización) |

Un buzón personal **no importa nada** hasta que añades una regla o una subcuenta predeterminada, de modo que el correo
privado nunca llega al CRM por accidente. El correo que entró por un buzón personal es visible para la subcuenta en la que
se archivó (son datos del CRM de esa subcuenta), pero solo el propietario puede cambiarlo en el proveedor.

<a id="settings-per-mailbox"></a>
### Ajustes de cada buzón

*Configuración* en la tarjeta del buzón: nombre, firma, **periodo de sincronización** (de 30 días a un año, 90 por defecto), el
**selector de carpetas / etiquetas**, filtro de remitentes (todos los remitentes, o solo contactos que ya existen), omitir las
categorías Promociones y Social de Gmail, si el correo entrante nuevo puede iniciar automatizaciones, **Seguir aperturas y clics**
(desactivado por defecto; véase más abajo), las reglas de enrutamiento, el estado del push y *Reimportar todo*.
Cambiar las carpetas o ampliar el periodo provoca una nueva lectura (el correo conocido se reconoce; no se duplica nada).

- Gmail: las etiquetas del sistema *Bandeja de entrada, Enviados, Borradores*, tus propias etiquetas y *Todos los correos*
  (todo salvo Spam y Papelera). Por defecto: Bandeja de entrada, Enviados, Borradores.
- Outlook: las carpetas conocidas (Bandeja de entrada, Elementos enviados, Borradores, Archivo) y tus carpetas directamente
  bajo la Bandeja de entrada. Por defecto: Bandeja de entrada, Elementos enviados, Borradores, Archivo. Las categorías son las etiquetas.

El correo no deseado / Junk y la Papelera / Elementos eliminados nunca se importan.

<a id="how-the-sync-works"></a>
## Cómo funciona la sincronización

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Primera importación | `users.messages.list` por cada etiqueta elegida dentro del periodo; el `historyId` se toma **antes** de listar para no perder nada que llegue mientras tanto | una consulta `messages/delta` por cada carpeta elegida, filtrada por `receivedDateTime` |
| Después | `users.history.list` desde el `historyId` guardado (mensajes añadidos/eliminados, etiquetas añadidas/quitadas) | el `deltaLink` guardado de cada carpeta |
| Cursor demasiado antiguo | HTTP 404 → se vuelve a leer el periodo | HTTP 410 → se vuelve a leer esa carpeta |
| Ids | id del mensaje | ids inmutables (`Prefer: IdType="ImmutableId"`), así que un mensaje conserva su id al moverlo |
| Cuerpos | `format=full`, según el juego de caracteres, con preferencia por texto sin formato | `Prefer: outlook.body-content-type="text"` |

- Una primera importación larga se reparte en varias ejecuciones (unos 150 mensajes cada una) y continúa donde se quedó.
- **Correspondencia:** una conversación por contacto (como en todo HyperLevel); cada mensaje remoto es un mensaje en ella. Una
  fila `mailbox_messages` guarda el id del hilo, la carpeta, las etiquetas, los indicadores de leído/destacado, los adjuntos
  y el `Message-ID` RFC.
- **El mismo correo dos veces** (una copia en un segundo buzón, un correo enviado desde HyperLevel, un correo de una
  automatización que vuelve desde *Enviados*) se reconoce por `Message-ID` / id del proveedor y se enlaza, sin duplicarse.
- **Indicadores, en ambos sentidos.** Lo que cambies en HyperLevel (leído, destacado, archivado y etiquetas) se aplica de inmediato a nuestra
  copia y se pone en cola para el proveedor (una bandeja de salida con reintentos y espera progresiva; un cambio pendiente nunca
  se sobrescribe con un estado más antiguo del proveedor). Los cambios en el proveedor llegan con la siguiente
  sincronización/push. Abrir una conversación marca también su correo como leído en el proveedor.
  Archivar = Gmail: quitar `INBOX`; Outlook: mover a la carpeta *Archivo*. Destacar = Gmail `STARRED`; Outlook: indicador.
- **Eliminado o enviado a la papelera en el proveedor:** el mensaje **permanece en la conversación** (el historial es valioso) y solo
  se marca; los **borradores sin enviar** desaparecen también aquí.
- **Automatizaciones:** el correo entrante nuevo posterior a la primera importación emite `message.inbound` (como el correo por
  webhook). La importación en sí nunca lo hace, ni tampoco el correo de más de 48 horas.
- **Mesa de ayuda:** con *Correo → Ticket → incluir correo importado*, los correos también se convierten en tickets (desde que
  se activa, sin inundación).
- Límites que se mantienen a propósito: 100 000 caracteres de texto por correo, 8 MB de adjuntos por correo que enviamos, 50
  destinatarios.

Fallos: los problemas de red y del proveedor aplican espera progresiva (3 minutos, duplicándose, hasta una hora; se respeta
`Retry-After`). Una autorización revocada o caducada detiene el buzón y muestra **reconectar**; la tarea en segundo plano lo
deja en paz hasta que se vuelva a conectar.

<a id="sending-and-drafts"></a>
## Envío y borradores

Desde una conversación: **Responder por el buzón** (selector de buzón, Para/Cc/Cco, asunto, texto, adjuntos, firma, *Enviar
más tarde*, *Guardar como borrador*). La respuesta

- se mantiene en el hilo: Gmail recibe `threadId`, `In-Reply-To` y `References` del correo al que respondes (y un asunto con `Re:`);
  Outlook usa `createReply` sobre el mensaje (así Outlook conserva su conversación);
- queda registrada en la conversación del contacto como enviada con el nombre del buzón, y la copia que aparece después en
  *Enviados* se reconoce;
- lleva la **firma** del buzón (se puede desactivar por correo).

También hay: correo nuevo desde cualquier buzón (`POST /api/mail/send`), **envío programado** (hasta 90 días por adelantado; una
tarea en segundo plano lo envía; cuando Gmail/Outlook lo rechaza (ocupado, límite de frecuencia) se reintenta hasta tres veces y luego se
muestra; pero cuando el envío no obtuvo ninguna respuesta (un tiempo de espera agotado, una conexión perdida mientras se esperaba) no se repite, porque
el correo puede haber salido ya: se marca como fallido con una nota para mirar en *Enviados*; lo mismo ocurre con un correo que el servidor estaba enviando
cuando se cayó o se reinició: tras 30 minutos en *enviando* se marca como fallido con esa nota y nunca se vuelve a enviar automáticamente), y
**borradores que viven en el buzón**: crear, cambiar, enviar y eliminar funcionan en HyperLevel y aparecen en Gmail/Outlook, y los
borradores escritos allí aparecen aquí (una edición en Gmail da al borrador un nuevo id de mensaje; la correspondencia lo sigue).

**Seguimiento de aperturas y clics (opcional).** Con *Seguir aperturas y clics* activado para el buzón, el correo enviado desde HyperLevel
a través de él (correo nuevo, respuestas, envíos programados) lleva el mismo píxel y los mismos enlaces con seguimiento que el correo de
campañas; el editor de respuestas tiene un interruptor para enviar un correo suelto sin seguimiento. Desactivado por defecto, porque hacer
seguimiento del correo 1:1 puede requerir el consentimiento del destinatario. Solo cuentan las personas: Apple Mail, los proxies de imágenes y los
escáneres de enlaces se reconocen y se muestran como «+N automáticas». Sin seguimiento: borradores, la parte de texto, el
correo enviado fuera de HyperLevel. Detalles y privacidad: [docs/email-tracking.md](email-tracking.md).

Adjuntos: hasta 10 archivos, 8 MB en total por correo. Los archivos de Outlook de más de 3 MB pasan por una sesión de subida. Las descargas de
los adjuntos recibidos se transmiten en streaming desde el proveedor bajo demanda y siempre se sirven como descarga simple (`octet-stream`,
`Content-Disposition: attachment`, en sandbox).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### Correos de la subcuenta a través de un buzón

*Configuración → Correo y SMS → Proveedor → Buzón conectado*; elige uno de los buzones de la subcuenta. Las automatizaciones,
las campañas y los mensajes sueltos de la bandeja de entrada salen entonces por él (así aparecen en su carpeta *Enviados*). El pie de baja
y el seguimiento se mantienen como están. Gmail y Microsoft tienen sus propios límites de envío (Gmail unos 500 destinatarios al día en
cuentas gratuitas, 2 000 en Workspace; Exchange Online 10 000 destinatarios al día, 30 por minuto): un buzón no es un emisor masivo;
usa un proveedor de API de correo para campañas dirigidas a mucha gente.

<a id="push-notifications"></a>
## Notificaciones push

Sin push, el buzón se consulta cada 3 minutos (cada 15 minutos como red de seguridad cuando el push está activo). Con push, el correo
aparece en segundos.

### Gmail → Cloud Pub/Sub

1. En el proyecto de Google Cloud: crea un **tema de Pub/Sub**, p. ej. `projects/my-project/topics/gmail-push`, y da a la
   cuenta de Google **`gmail-api-push@system.gserviceaccount.com`** el rol *Pub/Sub Publisher* sobre él.
2. Crea una **suscripción push** en ese tema con el endpoint de *Agencia → Integraciones → Configuración → Sincronización de buzones: push (Gmail y Outlook)*
   (`https://…/hooks/mailbox/gmail?key=…`).
3. Recomendado: activa la **autenticación** en la suscripción con una cuenta de servicio (da al agente de servicio de Pub/Sub el rol
   *Service Account Token Creator* sobre ella) y una audiencia (por defecto: la URL del endpoint sin la clave). Introduce la
   **cuenta de servicio** (y una audiencia personalizada, si la has definido) en la tarjeta. HyperLevel verifica entonces el token OpenID
   firmado por Google en cada llamada: firma (claves publicadas por Google), emisor, caducidad, **audiencia**, correo verificado =
   la **cuenta de servicio** fijada. Sin cuenta de servicio solo se comprueba el secreto compartido de la URL (comparación en tiempo
   constante; renuévalo con *Renovar clave*).
4. Introduce el **tema** en la tarjeta y guarda. Cada buzón de Gmail inicia entonces un `users.watch` (también con *Configuración → Configurar push
   (de nuevo)*); HyperLevel lo renueva antes de que pasen los siete días.

Un push es solo un aviso (“algo ha cambiado”, el id del historial); la sincronización en sí lee a través de la API. Las direcciones desconocidas,
las entregas duplicadas y los cuerpos ilegibles se confirman y se ignoran.

<a id="microsoft-graph-change-notifications"></a>
### Notificaciones de cambios de Microsoft Graph

Requiere una **dirección https pública** (`PGHL_BASE_URL`). HyperLevel crea una suscripción por buzón sobre `me/messages` (o
`users/<shared>/messages`) con un **`clientState`** aleatorio (cifrado), responde al **handshake de validación** de Microsoft (el
`validationToken` se devuelve como texto sin formato) y acepta notificaciones solo con el `clientState` correspondiente (si no, `401`).
Las suscripciones duran menos de 3 días; se renuevan en segundo plano, y el endpoint de **ciclo de vida** gestiona
`reauthorizationRequired` (renovar), `subscriptionRemoved` (suscribirse de nuevo) y `missed` (leer ahora). Si la suscripción
no se puede crear (sin dirección pública, cortafuegos), el buzón se consulta periódicamente y la tarjeta indica el motivo.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Scopes restringidos de Google y qué hacer con ellos

Google clasifica los scopes de Gmail: **`gmail.modify` y `gmail.readonly` son “restringidos”**, `gmail.send` es “sensible”.
Para una **app pública en producción** que guarda en un servidor datos de scopes restringidos (como hace HyperLevel), Google exige
**verificación de la app OAuth más una evaluación de seguridad anual (CASA, por un evaluador aprobado)**: un esfuerzo y un coste reales, y
las normas cambian, así que consulta los requisitos actuales de Google antes de planificar nada.

Qué significa para ti:

| Opción | Cuándo encaja | ¿Revisión? | Pega |
| --- | --- | --- | --- |
| **Tu propia app de agencia en “Testing” con usuarios de prueba** | tú y tu equipo/clientes (hasta 100 usuarios de prueba que tú enumeras) | ninguna | **Los refresh tokens caducan a los 7 días** en modo de prueba: vuelve a conectar cada semana (la tarjeta muestra *reconectar*) |
| **App interna (Google Workspace)** | todos están en una misma organización de Workspace; pon el tipo de usuario de la pantalla de consentimiento en *Internal* | ninguna | solo cuentas de esa organización; los tokens no caducan |
| **Producción, verificada** | muchos clientes externos conectan su Gmail | verificación **y** CASA | coste, tiempo, reevaluación anual |
| **Solo envío** (`gmail.send`, nivel de acceso *Solo envío*) | solo necesitas enviar por Gmail (correos de automatizaciones) | verificación de scope sensible, sin CASA | sin sincronización, sin lectura |
| **IMAP con contraseña de aplicación** (la [sincronización IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) anterior) | configuraciones pequeñas, sin querer una app OAuth | ninguna | sin push, sin etiquetas/indicadores en ambos sentidos, sin respuestas en hilo |

Para una agencia que se autoaloja, lo habitual es *Testing* (volver a conectar cada semana) o *Internal*. Una app de producción sin verificar está
limitada a 100 usuarios y muestra una pantalla de advertencia. La pantalla de consentimiento necesita un nombre de app, un correo de soporte y un dominio autorizado;
nada de esto es una limitación de HyperLevel: es la política de Google para los datos de Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Permisos de Microsoft y consentimiento del administrador

Los **permisos de correo delegados de Microsoft Graph no requieren ninguna revisión especial** de Microsoft: `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` y las variantes `.Shared` puede solicitarlos cualquier app registrada. Aun así, dos cosas pueden interponerse:

- **Ajustes de consentimiento del tenant.** Muchas organizaciones solo dejan que los usuarios den su consentimiento a una lista corta de permisos de bajo riesgo (o solo
  a apps de *publicadores verificados*). Entonces **un administrador del tenant debe conceder el consentimiento** una vez: Entra admin center →
  Enterprise applications → tu app → Permissions → *Grant admin consent*, o envía al administrador
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. A partir de ahí el flujo de conexión funciona para todos los
  usuarios de ese tenant.
- **Los buzones compartidos** necesitan los scopes `.Shared` *y* que la persona que ha iniciado sesión tenga **Full Access** (leer/gestionar) o
  **Send As / Send on Behalf** (enviar) sobre el buzón en el Exchange admin center. HyperLevel comprueba el acceso al conectar.

Ajuste del tenant: `common` acepta cuentas de trabajo y personales, `organizations` solo cuentas de trabajo, o introduce un id de tenant.
El secreto de cliente de la app caduca (como máximo a los 24 meses): crea uno nuevo antes.

<a id="security-and-privacy"></a>
## Seguridad y privacidad

- Los tokens (de acceso y de actualización) se cifran con AES-256-GCM como cualquier credencial almacenada y nunca salen del servidor; nada
  en las respuestas de la API los contiene (la prueba de fuga de secretos cubre las rutas nuevas).
- El flujo OAuth usa PKCE (S256) y un `state` firmado que caduca a los 10 minutos, está ligado a la sesión del navegador y
  solo puede usarse una vez. Conectar requiere iniciar sesión en el navegador; las claves y MCP no pueden conectar ni desconectar buzones.
- Aislamiento de subcuentas: cada ruta filtra por subcuenta; el buzón de una subcuenta es invisible para las demás
  (también en la prueba de aislamiento de tenants). Áreas: gestionar = *Configuración*, trabajar en la bandeja de entrada = *Conversaciones*.
- Los buzones personales solo los puede usar su propietario en una sesión o en la app.
- Las comprobaciones del token de Pub/Sub y del `clientState` de Graph se describen más arriba; los webhooks no revelan nada y confirman
  los cuerpos inutilizables.
- Toda escritura queda en el registro de auditoría (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Desconectar** revoca la autorización en Google (Microsoft no permite revocar un token suelto: quita también la app en
  *myaccount.microsoft.com → Privacy → Apps*), detiene el push y elimina los tokens y la correspondencia de la sincronización. El correo que ya está en las
  conversaciones **se queda** (elimina el contacto, o usa el borrado RGPD, para quitarlo).
- RGPD: borrar un contacto elimina también las filas de correspondencia de su correo; el correo del propio buzón pertenece al propietario del buzón.
- Seguridad del agente: el agente de HyperLevel trata el correo como contenido no fiable; `ghl_mail_send` es una herramienta *sensible* (pregunta antes de
  enviar, salvo que un administrador lo haya desactivado), `ghl_mail_draft` solo crea un borrador.

<a id="api-and-mcp"></a>
## API y MCP

Rutas (con ámbito de subcuenta, `x-location-id`; el *área* decide quién puede llamarlas):

| Área | Ruta |
| --- | --- |
| Configuración | `GET /api/mailboxes` (buzones, proveedores, disponibilidad del push), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agencia | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Conversaciones | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Público | `GET /oauth/<google\|microsoft>/callback` (compartido con el calendario y Business Profile), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` y `/hooks/mailbox/graph/lifecycle` |
| Hooks de la bandeja de entrada | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` filtra por buzón; las filas llevan `mail: {folder, labels, label_names, mailboxes}`; `GET /api/conversations/:id/messages` añade `mail` (carpeta, etiquetas, indicadores, adjuntos con URL de descarga) a cada mensaje |
| App móvil | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Cuerpo del envío: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Herramientas MCP (cada herramienta es un relé hacia estas rutas, así que se aplican los permisos y el registro de auditoría):

- `ghl_mailbox_list` – los buzones de la subcuenta (nunca los personales), estado, capacidades.
- `ghl_mail_search` – busca en el correo sincronizado (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`); `remote=true` busca en Gmail/Outlook.
- `ghl_mail_draft` – crea (o, con `draft_id`, cambia) un borrador en el buzón; no se envía nada.
- `ghl_mail_send` – envía, responde en un hilo (`reply_to_message_id`), envía un borrador (`draft_id`) o programa (`send_at`).

<a id="troubleshooting"></a>
## Solución de problemas

| Síntoma | Causa / solución |
| --- | --- |
| “La agencia aún no ha registrado ninguna app de Google” | introduce la app OAuth en *Agencia → Integraciones* |
| Google: *Access blocked* / “app not verified” | la cuenta no es **usuario de prueba** de la app (Testing), o la app es *Internal* y la cuenta no está en la organización |
| Google: hay que reconectar cada semana | la app está en *Testing*: los refresh tokens caducan a los 7 días; usa *Internal*, o publica y verifica |
| Google: `Gmail API has not been used in project … or it is disabled` | activa la **Gmail API** en el proyecto de Cloud |
| Microsoft: “Need admin approval” | un administrador del tenant tiene que dar su consentimiento, véase más arriba |
| Buzón compartido de Outlook: “Sin acceso al buzón compartido” | la cuenta necesita Full Access / Send As sobre él |
| El buzón muestra **reconectar** | la autorización se revocó o caducó (cambio de contraseña, administrador, límite de 7 días en modo de prueba): *Volver a conectar* en la tarjeta |
| El correo no llega en segundos | sin push configurado → se consulta cada 3 minutos; consulta la tarjeta del push |
| No se importa nada de un buzón personal | añade una regla de enrutamiento o una subcuenta predeterminada |
| “No hay nada que archivar” | el correo está en un buzón que no puedes cambiar (buzón personal de otra persona, acceso de solo lectura) |
| Falta correo | está fuera del periodo de sincronización, en una carpeta/etiqueta que no está seleccionada, en Spam/Papelera, o en Promociones/Social de Gmail (desactívalo en la configuración) |

<a id="for-developers"></a>
## Para desarrolladores

- Archivos: `server/modules/mailboxes.ts` (tablas, conexión OAuth, ajustes, tarea de sincronización, hooks de la bandeja de entrada, entrada del catálogo),
  `mailbox-mail.ts` (`/api/mail/*`, transporte de automatizaciones, herramientas MCP, móvil), `mailbox-push.ts` (endpoints push, registro,
  renovación); `server/services/mailbox-sync.ts` (motor, bandeja de salida), `mailbox-gmail.ts` y `mailbox-graph.ts` (clientes tras
  una única `MailApi`), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (comprobaciones de tokens),
  `mailbox-kit.ts` (tipos, scopes, MIME); la interfaz en `web/src/pages/Mailboxes.tsx`.
- OAuth: finalidad `mail` de `oauth_connections`; `modules/oauth-connect.ts` entrega el callback compartido a
  `app.services.oauthPurposes.mail`. Los tokens vienen de `app.services.oauth.token(connectionId)`.
- Hooks de la bandeja de entrada añadidos a `modules/conversations.ts`: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  El proveedor `mailbox` se conecta a `deliverEmail` mediante `app.services.emailTransports`.
- Las pruebas usan endpoints falsos de Gmail/Graph/OAuth (`tests/mailbox-fakes.ts`) a través de `app.services.oauthFetch`:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Nada habla con
  los servicios reales.
