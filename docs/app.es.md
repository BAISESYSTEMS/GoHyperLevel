[English](app.md) · [Deutsch](app.de.md) · **Español** · [Français](app.fr.md) · [Português](app.pt.md) · [Italiano](app.it.md) · [Türkçe](app.tr.md) · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Instalar la app y notificaciones push

Dos formas de tenerlo en el móvil: la app web instalable (más abajo) o la [app nativa de Android](#android-app).

La interfaz es una app web instalable (PWA): con su propio icono en la pantalla de inicio o en el menú de inicio, su propia ventana sin barra del navegador, arranca también sin conexión (con los últimos datos cargados) y avisa de las novedades a tu dispositivo mediante push.

<a id="installing"></a>
## Instalación

- **Chrome / Edge (Windows, Mac, Linux, Android):** abajo aparece “Instalar app”, o usa el icono de instalación a la derecha de la barra de direcciones. También hay un botón en **Configuración → Mi cuenta** mientras el navegador lo ofrezca.
- **iPhone / iPad:** en Safari, toca *Compartir* → **“Añadir a pantalla de inicio”**. En iOS, el push funciona desde la 16.4 y solo en la app instalada de esta manera.

El nombre, el color y el icono proceden de la marca (Agencia → marca blanca; en un dominio de acceso de cliente, la marca del cliente). El icono (cuadrado azul con dos flechas) se ofrece como `icon.svg` y como PNG en 192/512 px, además de una variante “maskable”.

<a id="turning-on-notifications"></a>
## Activar las notificaciones

**Configuración → Mi cuenta → Notificaciones:** marca “Notificaciones en este dispositivo”, permite el aviso del navegador, “Enviar una notificación de prueba”. Esto se aplica por dispositivo; todos los dispositivos con notificaciones se listan debajo y se pueden quitar uno a uno.

Qué te notifica (se puede desactivar, se aplica a todos tus dispositivos):

| Tipo | Cuándo | A quién |
| --- | --- | --- |
| Mensajes nuevos | correo entrante, SMS, chat en vivo (como máximo una vez cada 30 segundos por conversación) | la persona asignada al contacto; si no, todos los que tengan acceso a las conversaciones de la subcuenta |
| Sitio web caído / de nuevo en línea | monitorización del sitio web en el perfil del proyecto | todos los que tengan acceso a la subcuenta |
| Tareas | asignadas a ti (por otra persona, por una automatización, la API o MCP); cada mañana a partir de las 8: lo que vence hoy | la persona asignada |
| Pagos y compras | factura pagada mediante Stripe, producto comprado | todos los que tengan acceso a las facturas |

Un clic en la notificación abre la página correspondiente (y cambia a la subcuenta correcta).

<a id="technical-details--operations"></a>
## Detalles técnicos y operación

- El push necesita **HTTPS** (o `localhost`). No intervienen servicios de terceros: la app habla Web Push (VAPID + mensajes cifrados según RFC 8291) directamente con los servicios push de los navegadores (Google, Mozilla, Apple, Microsoft).
- Las claves VAPID se crean en el primer arranque y se guardan en la base de datos (la parte privada cifrada). Una copia de seguridad las contiene: tras una mudanza, las suscripciones existentes siguen funcionando.
- Opcionalmente, define `PGHL_PUSH_CONTACT=mailto:du@example.com`: los servicios push reciben esta dirección de contacto (por defecto: la dirección de correo del primer administrador).
- El service worker (`/sw.js`, ámbito `/app`) guarda en caché solo la propia app y, para el arranque sin conexión, las últimas respuestas de la API de tu propia cuenta; al cerrar sesión, esa caché se elimina. Las páginas públicas (reservas, formularios, facturas, embudos) se dejan en paz. Solo conserva archivos que realmente son lo que dice su nombre (nunca una página HTML con nombre de script, nunca una respuesta de error), y sirve la página de arranque sin conexión solo si todos los archivos que necesita están en la caché. Si la interfaz no arranca, `/boot-guard.js` sustituye la página en blanco a los 10 segundos por “La aplicación no pudo iniciarse” (Recargar, Borrar datos sin conexión); consulta [App de Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- Otros módulos envían sus propias notificaciones mediante `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## App de Android

Además de la app web hay una app nativa de Android (paquete `org.gohigh.android`, tu propio ID de paquete si la compilas tú mismo; nombre y colores de la marca, p. ej. “HyperLevel”). Muestra la bandeja de entrada, las tareas, las citas, las oportunidades, las llamadas, las cifras y los proyectos de **todas** las subcuentas a las que tienes acceso, aporta widgets de pantalla de inicio y avisa de las novedades como notificaciones. Todo lo demás lo abre como una vista web de esta interfaz.

<a id="installing"></a>
### Instalación

- En el móvil, abre **`https://<your-domain>/android`** (o escanea con la cámara el código QR de esa página) → **Descargar app** → abre `hyperlevel.apk` → para el navegador, “Permitir apps de esta fuente” → **Instalar**. Si Google Play Protect avisa: “Más detalles” → “Instalar de todos modos” (la app no procede de Play Store).
- Inicia sesión en la app con tus credenciales habituales (también con un código de dos factores). La app avisa de las actualizaciones por sí misma.
- En **Configuración → Mi cuenta**, la tarjeta **“App para el móvil”** de la parte superior enlaza a `/android`.

<a id="pairing--devices"></a>
### Vinculación y dispositivos

Tras iniciar sesión en la app, esta intercambia su sesión una vez por una **clave de dispositivo** (`ghm_…`). Se queda solo en el móvil; el servidor la guarda como hash SHA-256 y nunca vuelve a mostrarla. La clave solo es válida para la interfaz de la app (`/api/mobile/*`) y actúa como el usuario que inició sesión: los administradores de la agencia ven todas las subcuentas, los accesos de cliente solo las suyas y solo las áreas compartidas con ellos; el plan SaaS (áreas ocultas, cuenta en pausa = solo lectura) se aplica exactamente igual que en el navegador.

**Configuración → Mi cuenta → Dispositivos (app)** lista todos los móviles vinculados (nombre, versión de la app, último uso, IP) con **Cerrar sesión**. Los dispositivos también cierran sesión al *Cambiar contraseña*, con *Cerrar sesión en todos los demás* y cuando un administrador restablece la contraseña del acceso (*Equipo*) o lo desconecta en todas partes (`POST /api/users/:id/sessions/revoke`). Un dispositivo desconectado recibe `401` y pide un nuevo inicio de sesión. Cada cambio hecho desde la app aparece en el registro de cambios con el canal **“App”**; cada dispositivo está limitado a 300 peticiones por minuto.

<a id="widgets--notifications"></a>
### Widgets y notificaciones

- Los **widgets** leen `GET /api/mobile/summary` (leads nuevos hoy/7 días, oportunidades abiertas y valor, ganadas este mes, ingresos hoy/mes con una curva de 30 días, facturas abiertas, conversaciones sin leer, tareas hoy/vencidas, citas hoy, llamadas perdidas hoy, estrellas, sitios web en línea/caídos, leads de los últimos 14 días), además de bandeja de entrada, tareas, citas, oportunidades, llamadas, reseñas, pagos y publicaciones sociales, cada uno para todas las subcuentas o solo una. “Hoy” es el día en la zona horaria de la subcuenta correspondiente.
- Las **notificaciones** las obtiene la propia app mediante `GET /api/mobile/feed?since=<cursor>` (no hace falta servicio push): mensajes entrantes nuevos (como máximo una vez cada 30 segundos por conversación), llamadas perdidas, leads/contactos nuevos, facturas pagadas, sitio web caído/de nuevo en línea, tareas que vencen (a la hora de vencimiento, o a las 8 del día de vencimiento, solo para la persona asignada) y reseñas nuevas. La primera consulta devuelve solo el cursor: sin notificaciones antiguas. Esto solo se guarda si hay al menos un móvil vinculado, y durante 14 días.
- Un toque en una notificación abre la página correspondiente en la app, p. ej. `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** cambia primero a la subcuenta (si puedes verla); `?c=` abre directamente una conversación.

<a id="publishing-a-new-app-version-agency"></a>
### Publicar una nueva versión de la app (agencia)

**Configuración → Mi cuenta → Dispositivos (app) → Subir una nueva versión de la app (agencia):** elige el APK de lanzamiento firmado, introduce el código de versión (`versionCode`, debe ser al menos tan alto como el actual; el mismo código sustituye la compilación), el nombre de la versión y “¿Qué hay de nuevo?”. Por script funciona con el inicio de sesión de un administrador o con una clave de agencia (escritura):

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

El archivo (hasta 200 MB) se guarda en `<PGHL_DATA_DIR>/mobile-app/` (las tres últimas versiones), y el servidor calcula la suma de verificación SHA-256. Justo después está disponible en `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) y `GET /api/mobile/app` (la comprobación de actualizaciones de la app, con `min_supported_code`: las apps más antiguas exigen entonces una actualización; opcionalmente la cabecera `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` confirma a Android que los enlaces a este dominio pueden abrirse en la app. Por defecto es el certificado de lanzamiento de la app (`51:33:42:92:…:05:DF`): para eso no hay nada que hacer. Para una clave de firma distinta: introduce la huella SHA-256 en *Subir una nueva versión de la app* (varias, separadas por comas), mediante `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}`, o mediante la variable de entorno `PGHL_ANDROID_CERT_SHA256` (se aplica mientras no haya nada introducido en la agencia). El archivo debe ser accesible en cada dominio cuyos enlaces deba abrir la app (dirección principal y dominio de la app de la agencia).
