[English](ios-web-app.md) · **Español** · [Français](ios-web-app.fr.md) · [Português](ios-web-app.pt.md) · [Italiano](ios-web-app.it.md) · [Türkçe](ios-web-app.tr.md) · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad y plegables: la app web instalable

No hay una app nativa para iOS, y es a propósito: HyperLevel funciona en iPhone y iPad como una **app web desde la pantalla de inicio**: su propia ventana sin barras del navegador, un icono con el nombre y el logotipo de tu agencia, notificaciones push, un número en el icono y diseños pensados para el teléfono, el iPad (vertical, horizontal, Split View, Stage Manager) y dispositivos plegables como el iPhone Duo. Sin App Store, sin revisión, sin paso de compilación: una actualización es un despliegue.

| Parte | Qué es | Dónde |
| --- | --- | --- |
| **Instalación** | Metadatos de pantalla de inicio, iconos táctiles en todos los tamaños, imágenes de lanzamiento para cada pantalla actual de iPhone/iPad/plegable en claro y oscuro, un manifiesto con `display: standalone`; todo con el color, el nombre y el logotipo de tu agencia | `web/index.html` (las líneas del head se escriben en tiempo de compilación), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Guía de instalación** | Una hoja amigable «Añadir a pantalla de inicio» con el icono de Compartir dibujado, que se muestra unos segundos después de iniciar sesión en iOS (nunca en la app instalada) y se recuerda por persona | `web/src/ios/InstallSheet.tsx`, también *Configuración → Mi cuenta → iPhone & iPad* |
| **Push** | Web Push desde la app instalada (iOS/iPadOS 16.4+), un botón explícito **Activar notificaciones**, un toque en una notificación abre la página correcta | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Insignia** | El número de mensajes sin leer en el icono de la app (API Badging), establecido por la app y por cada mensaje push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Diseño de teléfono** | Por debajo de 600 px: una barra inferior (Inicio, Mensajes, Contactos, Tareas, Más), un panel a la vez, atento al teclado | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Diseño de iPad / desplegado** | Desde 600 px: la barra lateral como raíl; desde 720 px: lista y registro lado a lado (bandeja de entrada, contactos, tareas; contactos solo mientras hay un contacto abierto; si no, la tabla completa), las oportunidades se abren como panel lateral | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Teclado, lápiz, puntero** | ⌘K, ⌘N, ⌘/ (mantén ⌘ para ver el resumen), Esc; Apple Pencil escribe en cada campo (Scribble); estados de hover con puntero, sin hover persistente tras un toque | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Todo está construido con las piezas existentes (service worker, Web Push, manifiesto, marca blanca); no necesita ningún servicio nuevo, ningún ajuste por parte de quien se autoaloja ni ningún paquete npm. Web Push y la instalación necesitan **HTTPS** (un certificado real, o `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Qué se probó y qué no

Sé claro con esto cuando prometas algo a los clientes.

- **Probado en este repositorio:** la lógica pura (detección, aviso de instalación con descarte, pasos de push, insignia, compartir, teclado, clases de ancho, lectura del pliegue), el servidor (manifiesto, iconos de marca blanca e imágenes de lanzamiento dibujadas por marca, el recuento de la insignia, cargas útiles push), el service worker contra cachés simuladas (insignia en el push, clics en notificaciones que nunca salen de la app, cambio de suscripción, página sin conexión, tamaño de caché), las protecciones de CSS (dvh, campos de 16 px, llaves equilibradas) y los **diseños en Chromium sin interfaz con user agents de iOS y los viewports de iPhone 15, iPhone SE, iPad Pro 12,9" (horizontal y vertical), iPad mini, Split View (507 y 678 px) y el iPhone Duo (plegado y desplegado), en claro y oscuro**: `npm run ios:shots`. La misma ejecución **cambia la ventana de 466×678 → 890×626 → 466×678 en una sola sesión y comprueba que la ruta, la página, la posición de desplazamiento, el diálogo abierto, el menú abierto, el texto escrito, la selección y el foco sobreviven sin recargar.**
- **No probado en hardware:** un iPhone, iPad o iPhone Duo reales. Chromium no es WebKit: las propias barras de herramientas de Safari, el teclado en pantalla (se simula reduciendo el viewport visual), la instalación en la pantalla de inicio, el servicio push de Apple y la API Badging se comportan como documenta Apple, pero no se ejecutaron aquí. Informa de cualquier diferencia indicando el dispositivo y la versión de iOS.

<a id="install"></a>
## Instalación

1. Abre HyperLevel en **Safari** e inicia sesión (cualquier otro navegador en iOS/iPadOS 16.4+ también puede añadir apps web; un navegador integrado en una app, como el de Instagram o Gmail, no puede: abre el enlace en Safari).
2. Toca **Compartir** (iPhone: la barra inferior; iPad: arriba a la derecha; en iOS más recientes puede estar bajo **⋯**), desplázate, toca **Añadir a pantalla de inicio**, deja activada la opción **Abrir como app web** y toca **Añadir**.
3. A partir de ahora abre HyperLevel desde ese icono. Tienes que **iniciar sesión una vez más** dentro de la app: Safari y la app de la pantalla de inicio no comparten cookies. Después, la sesión dura tanto como tu inicio de sesión (la cookie tiene una vida útil, así que sobrevive al cierre de la app).

La hoja aparece por sí sola unos segundos después de iniciar sesión en un iPhone o iPad en un navegador. *Entendido* la oculta durante dos semanas, la segunda vez durante dos meses, la tercera vez (o *No volver a mostrar*) para siempre; se recuerda por persona en ese dispositivo. Nunca se muestra dentro de la app instalada, dentro de la app de Android ni en otros sistemas. La misma guía está siempre en *Configuración → Mi cuenta → iPhone & iPad*.

<a id="white-label"></a>
### Marca blanca

El **nombre, el color y el logotipo** de la agencia (*Agencia → Branding*, o la marca propia de un cliente en su propio dominio) se usan para

- el manifiesto (`name`, `short_name`, `theme_color`) y el `apple-mobile-web-app-title`,
- los **iconos táctiles** (120, 152, 167, 180 y 1024 px: opacos y a sangre completa, iOS redondea las esquinas por sí mismo) y los iconos de Android (192, 512 y un 512 maskable), dibujados en el servidor con el color de la marca y el logotipo (un PNG/JPEG subido o enlazado; un SVG o la falta de logotipo dan la primera letra del nombre),
- las **imágenes de lanzamiento**: el icono de la app y el nombre sobre el color de fondo propio de la app, en claro y oscuro, para cada pantalla enumerada en `server/services/pwa-devices.ts`.

Sin ningún cambio de marca se usan los iconos de HyperLevel incluidos (escalados desde `icon-1024.png`). Las imágenes se generan bajo demanda (unos pocos milisegundos; la imagen de iPad más grande, unos 150 ms), se mantienen en memoria y el navegador las guarda en caché durante una hora.

> **iOS lee el nombre, el icono y la imagen de lanzamiento cuando se añade la app.** Después de cambiar la marca, quita la app de la pantalla de inicio y vuelve a añadirla para ver el nuevo aspecto.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notificaciones push en iPhone y iPad

Qué exige Apple y cómo lo cumple HyperLevel:

| Requisito | En HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 o posterior** | La página de ajustes lo indica cuando la versión es anterior (`push-flow.ts`). |
| La app debe estar **en la pantalla de inicio** (una pestaña de Safari no tiene `PushManager`) | `display: standalone` en el manifiesto; la página de ajustes explica «Primero añádela a la pantalla de inicio» con un botón para la guía. |
| El permiso solo se puede pedir **desde un toque** | *Configuración → Mi cuenta → Notificaciones → **Activar notificaciones***: el primer `await` del manejador de clic es `Notification.requestPermission()`. |
| **Cada** push debe mostrar una notificación (los push silenciosos hacen que se elimine la suscripción) | El service worker siempre muestra una, una genérica cuando la carga útil es ilegible. |
| Un contacto **VAPID** válido | La dirección de correo del administrador, o `PGHL_PUSH_CONTACT` (una dirección `mailto:` o `https:`). Se acepta el endpoint de Apple `web.push.apple.com`. |

La página de ajustes recorre los pasos: *Primero instalar* → *Activar notificaciones* → *activadas* (con la opción de elegir de qué recibir notificaciones y un botón de prueba); *bloqueadas* explica dónde está el interruptor (en iOS **Ajustes → Notificaciones → HyperLevel**); *Volver a conectar el dispositivo* aparece cuando iOS tiene permiso pero este dispositivo ya no está registrado (sustituyó la suscripción, o alguien más inició sesión). El service worker también vuelve a suscribirse por sí mismo cuando el servicio push sustituye una suscripción (`pushsubscriptionchange`).

**Enlaces profundos desde las notificaciones.** Un toque en una notificación abre o enfoca la app instalada y muestra la página a la que se refiere (`/app/conversations/<id>`, `/app/tasks`, …) en la subcuenta correcta (`?loc=`). Solo se abren rutas dentro de `/app`; cualquier otra cosa lleva a la página de inicio.

<a id="the-number-on-the-app-icon"></a>
### El número en el icono de la app

El icono muestra cuántos mensajes hay sin leer (todas las subcuentas que puedes ver, solo si puedes usar la bandeja de entrada; el número de la barra inferior cuenta solo la subcuenta en pantalla). Lo establece

- la app cada vez que pasa al primer plano, después de navegar y cada 90 segundos mientras está visible (`GET /api/app-badge`), y
- el **service worker** a partir del número `badge` dentro de cada mensaje push, así que es correcto aunque la app esté cerrada.

Desaparece en 0. iOS solo permite una insignia después de haber permitido las notificaciones. Los navegadores sin la API Badging simplemente no muestran nada.

<a id="layouts"></a>
## Diseños

El diseño depende del **ancho de la ventana, nunca del user agent**, así que el mismo código sirve a un teléfono, a un iPad en Split View, a una ventana de Stage Manager y a un plegable que se abre.

| Ancho | Clase | Qué obtienes | Dispositivos |
| --- | --- | --- | --- |
| menos de 600 px | compact | barra inferior, menú como panel tras **Más**, lista **o** registro (con *‹ Lista* / *‹ Tareas*) | iPhone (320–440 px), iPhone Duo plegado (466), iPad Slide Over y Split View de 1/3 (320–507) |
| 600 – 1023 px | medium | la barra lateral como raíl de iconos, siempre; desde **720 px**, lista y registro lado a lado | iPad vertical (744–834), Split View de 1/2 y 2/3, iPhone Duo desplegado (626 en vertical, 890 en ancho), iPhone horizontal |
| 1024 px y más | expanded | la barra lateral completa (o el raíl que elegiste), tres columnas en la bandeja de entrada | iPad horizontal, ventanas de Stage Manager, escritorio |

Donde caben dos paneles, la elección es una consulta de contenedor CSS sobre la propia caja (`MasterDetail.tsx`): **bandeja de entrada** (vistas | lista | conversación, que se contraen paso a paso), **contactos** (lista | contacto), **tareas** (lista | tarea con título, descripción, fecha de vencimiento y hecha). Una **oportunidad** se abre como panel lateral a la derecha para que el pipeline siga visible. Más estrecho, las mismas páginas muestran un panel a la vez.

**Teclado.** En iOS, el teclado en pantalla reduce el viewport visual pero no el viewport de diseño. `viewport.ts` mide la diferencia (`visualViewport`), establece `--vv-h`/`--kb-h` y `data-keyboard="open"`; el shell sigue entonces la parte visible, la barra inferior se aparta, los editores de mensajes quedan sobre las teclas y un campo con el foco se desplaza hasta quedar a la vista.

**Sensación nativa.**

| Tema | Qué se hace |
| --- | --- |
| Notch, Dynamic Island, indicador de inicio | `viewport-fit=cover` y `env(safe-area-inset-*)` en el shell, la barra superior, la barra inferior, el panel lateral, los diálogos, los avisos y los botones flotantes. El estilo de la barra de estado es `default`: sigue siendo legible en claro y oscuro (`black-translucent` siempre dibuja texto blanco, que desaparece en una cabecera clara, y no puede seguir el tema). |
| `100vh` | Cada tamaño `vh` tiene un gemelo `dvh` justo después (protegido por una prueba): la barra de direcciones y el indicador de inicio se mueven. |
| Zoom | Los campos son de 16 px en pantallas táctiles (iOS hace zoom en los más pequeños); **el zoom con pellizco no se bloquea** (accesibilidad). `touch-action: manipulation` elimina el retardo del doble toque. |
| Rebote | La página de detrás nunca rebota (`overscroll-behavior`); las áreas de desplazamiento rebotan por su cuenta. |
| Tirar para actualizar | En la app instalada, tirar de una página hacia abajo desde arriba la vuelve a cargar (no en páginas con gestos propios: canvas, boards, wiki, editores; no mientras el teclado está abierto). |
| Táctil | Objetivos de al menos 44 px; sin destello gris al tocar sino un estado pulsado; sin `:hover` persistente tras un toque; los botones de acción que aparecían al pasar el cursor siguen visibles. |
| Archivos soltados | Un archivo soltado fuera de un área de subida ya no sustituye la app por ese archivo. |

## iPad

- **Split View, Slide Over, Stage Manager:** funciona cualquier ancho desde 320 px, no hay comprobaciones de dispositivo. Las clases anteriores cambian mientras arrastras el divisor o redimensionas la ventana; nada se recarga y no se pierde nada.
- **Teclado físico:** ⌘K saltar, ⌘N la acción principal de la página («+ Contacto», «+ Oportunidad» …), ⌘B barra lateral, ⌘Z deshacer, ⌘⏎ enviar/guardar, Esc cierra un diálogo, un menú o el resumen; **⌘/** los muestra todos y **mantener ⌘ durante un segundo** muestra la lista corta (la superposición propia del sistema para «mantener ⌘» no está disponible para las apps web). La bandeja de entrada tiene sus propias teclas (`?` las lista). El orden de tabulación sigue la página.
- **Trackpad y ratón:** estados de hover y tooltips del raíl, menús de clic derecho donde existen en el escritorio (el canvas), arrastrar y soltar tarjetas del pipeline y de tickets y archivos en las áreas de subida (canvas, wiki, estudio de vídeo, biblioteca de medios).
- **Apple Pencil:** campos estándar, así que **Scribble** convierte la escritura a mano en texto en cada campo; el canvas dibuja con Pointer Events y **presión del lápiz** (`pointerType: 'pen'`).
- **Hoja de compartir:** las facturas (*Compartir* junto a *Ver / PDF*) y las exportaciones (informes como CSV, la calculadora de beneficios) pasan por la hoja de compartir del sistema en la app instalada: Mail, Mensajes, AirDrop, *Guardar en Archivos*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo y otros plegables

El iPhone Duo es un iPhone plegable (2026). Los viewports CSS siguientes proceden de **terceros** (webmobilefirst.com, screensize.io), que dicen que Apple aún no había publicado valores del navegador; trátalos como estimaciones; **nada del diseño depende de ellos**:

| Estado | Viewport (px CSS, 3×) | Clase | Diseño |
| --- | --- | --- | --- |
| plegado (5,4") | 466 × 678 | compact | teléfono: barra inferior, un panel |
| desplegado (7,6"), en ancho | 890 × 626 | medium | raíl, lista + conversación lado a lado |
| desplegado, en vertical | 626 × 890 | medium | raíl, un panel a la vez (por debajo de 720 px) |

**Plegar y desplegar conservan tu sitio.** La clase de ancho se cambia en `<html>` en el mismo fotograma que el redimensionado; las páginas no se vuelven a montar: la ruta, la posición de desplazamiento, el diálogo abierto, el panel de menú abierto, el texto escrito, la selección y el foco se mantienen. Dos detalles lo hacen posible para los paneles que existen solo en un diseño: la lista y el registro permanecen montados se muestre cual se muestre (`MasterDetail`), y la posición de lectura de una conversación (desplazada por todo el hilo cuando está plegado y por la lista de mensajes cuando está desplegado) se traslada como proporción de la altura de desplazamiento (`viewport.ts`). `npm run ios:shots` comprueba todo esto en un recorrido de ida y vuelta 466×678 → 890×626 → 466×678.

**La bisagra.** Si un navegador la notifica (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`), `html` recibe `data-segments="2"` y `--hinge-gap`, la bandeja de entrada alinea su lista con el primer segmento y los diálogos se mantienen fuera del hueco. Hoy Safari no publica nada de esto; el diseño no lo necesita.

Existen imágenes de lanzamiento e iconos para ambas pantallas (`iphone-duo-folded`, `iphone-duo-open` en `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Sin conexión y robustez

- **Service worker** (`web/public/sw.js`): el shell de la app se sirve desde la caché solo cuando están en caché todos los archivos que nombra (un shell a medio guardar iniciaría una página en blanco); los archivos con hash se guardan en caché solo cuando son lo que dice su nombre; las respuestas de `/api` son el recurso sin conexión, **limitado a 80 entradas por dispositivo** y borrado al cerrar sesión; aparece una página propia («Estás sin conexión», en el idioma de la app, modo oscuro, áreas seguras, *Reintentar*) cuando todavía no hay nada en caché.
- **Almacenamiento en iOS:** Safari elimina el almacenamiento escrito por scripts de un sitio tras 7 días sin visitarlo; **las apps añadidas a la pantalla de inicio están exentas de ese límite** (Intelligent Tracking Prevention de WebKit), pero iOS aún puede expulsar almacenamiento cuando el disco está lleno. La app pide almacenamiento persistente (`navigator.storage.persist()`, iOS 17+), mantiene las cachés pequeñas y nunca depende de ellas: una caché ausente significa un primer arranque más lento, no pérdida de datos (todo vive en tu servidor).
- **Protección de arranque** (`web/public/boot-guard.js`): si la app no arranca en 10 segundos, sustituye la página en blanco por una página sencilla (qué salió mal, *Recargar*, *Borrar datos sin conexión*), dentro de las áreas seguras, y lo notifica para los usuarios que permitieron informes de errores.
- **Cámara y archivos:** los campos de subida enumeran sus tipos de archivo (`accept="image/png,image/jpeg,…"`), así que iOS ofrece *Fototeca*, *Hacer foto* y *Archivos*; deliberadamente no se establece un atributo `capture`: forzaría la cámara y ocultaría la biblioteca.
- **Destino de compartir:** la API Web Share Target (recibir contenido compartido desde otras apps) **no está disponible en Safari**, así que el manifiesto no tiene `share_target`. Compartir desde HyperLevel hacia fuera funciona (arriba).

<a id="deep-links-what-ios-allows"></a>
## Enlaces profundos: qué permite iOS

- Las **notificaciones** abren la app instalada (arriba).
- **Los enlaces en correos, mensajes y otras apps se abren en Safari, no en la app instalada.** iOS no tiene Universal Links para las apps web de la pantalla de inicio ni captura de enlaces. Un enlace a `/app/…` muestra la página en Safari; inicia sesión allí, o abre la app desde la pantalla de inicio y navega. (La app de Android sí abre esos enlaces.)
- **Dentro de la app**, los enlaces a páginas fuera del ámbito `/app` (una factura pública `/i/…`, una página de reservas, una pantalla de consentimiento OAuth de otro proveedor) se abren en un pequeño navegador integrado con un botón *Terminado*. Así trata iOS los enlaces fuera de ámbito; conectar Google o Microsoft desde la app instalada puede acabar en esa ventana: toca *Terminado* y vuelve a abrir la página.

<a id="limits-compared-with-a-native-app"></a>
## Límites en comparación con una app nativa

| | App web en iPhone/iPad | App nativa |
| --- | --- | --- |
| Instalación | Safari → Añadir a pantalla de inicio (guiada) | App Store |
| Push | iOS 16.4+, app instalada, un toque para permitir; sin contenido multimedia enriquecido, sin acciones en la pantalla de bloqueo más allá de dos botones | todo lo que ofrece APNs, alertas críticas |
| Widgets, Siri/Atajos, Live Activities, extensión de compartir, Spotlight | **no** | sí |
| Trabajo en segundo plano | ninguno mientras la app está cerrada (los push despiertan brevemente al service worker) | background fetch, ubicación, llamadas VoIP |
| Enlaces desde otras apps | se abren en Safari | los Universal Links abren la app |
| Sin conexión | el shell y las últimas respuestas | lo que guarde la app |
| Llamadas telefónicas | teléfono del navegador mientras la app está abierta; sin CallKit | CallKit |
| Háptica | no disponible | sí (omitida deliberadamente) |
| Biometría | funcionan las llaves de acceso (Face ID/Touch ID) para iniciar sesión | sí |
| Actualizaciones | inmediatas en el siguiente arranque | a través de la tienda |

<a id="troubleshooting"></a>
## Solución de problemas

| Síntoma | Causa y solución |
| --- | --- |
| No aparece «Añadir a pantalla de inicio» en la hoja de Compartir | Navegador integrado en una app (Instagram, Gmail …): abre la página en Safari. Las pestañas de navegación privada en versiones antiguas de iOS tampoco pueden añadirla. |
| Tras instalar, la app vuelve a pedir el inicio de sesión | Safari y la app de la pantalla de inicio guardan cookies separadas: inicia sesión una vez dentro de la app. |
| No está «Activar notificaciones» | Sigues en Safari: abre HyperLevel desde el icono de la pantalla de inicio. iOS debe ser 16.4 o posterior. |
| El diálogo de iOS nunca apareció / «bloqueadas» | El permiso se denegó una vez. En iOS, **Ajustes → Notificaciones → HyperLevel** (o el nombre de la app) → permitir. |
| Llega la notificación de prueba pero las reales no | Los modos de concentración y *Notificaciones → Entrega* las ocultan; comprueba también la elección de qué notificar (*Mi cuenta*). |
| «Volver a conectar el dispositivo» | iOS sustituyó la suscripción. Toca el botón; solo necesita permiso una vez. |
| No hay número en el icono | Las notificaciones deben estar permitidas; 0 sin leer no muestra nada. Comprueba *Mi cuenta → iPhone & iPad*. |
| El nombre o el icono son los antiguos | iOS lo lee cuando se añade la app: quita la app y vuelve a añadirla. |
| Pantalla en blanco tras una actualización | La protección de arranque muestra una página tras 10 s; *Recargar* y luego *Borrar datos sin conexión* si persiste. Además: cierra la app por completo y vuelve a abrirla. |
| El teclado tapa un campo | Informa de ello con la versión de iOS: el diseño sigue a `visualViewport`; los teclados de terceros a veces notifican su altura con retraso. |
| El diseño parece de teléfono en un iPad | La ventana es más estrecha que 600 px (Slide Over, Split View estrecho): es el diseño de teléfono por diseño. |

<a id="for-developers"></a>
## Para desarrolladores

| Pieza | Archivo |
| --- | --- |
| Tabla de dispositivos (tamaño CSS × relación de píxeles, una línea por pantalla), líneas del head, media queries de las imágenes de lanzamiento | `server/services/pwa-devices.ts` (sin importaciones; la compilación lo usa) |
| Manifiesto, marca blanca, dibujo de iconos e imágenes de lanzamiento | `server/services/pwa-ios.ts` |
| Rutas `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Líneas del head en `index.html` en tiempo de compilación (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Detección, clases de ancho, teclado, bisagra | `web/src/ios/platform.ts`, `viewport.ts` |
| Aviso de instalación, pasos de push, insignia, compartir, atajos, pestañas | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Barra inferior, hoja de instalación, tarjeta de ajustes, hoja de atajos, tirar para actualizar, lista + registro | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Estilos | `web/src/ios/ios.css` (shell, se carga con la entrada), `ios-sheet.css` (diferido) |
| Pruebas | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts`; ejecución en navegador: `npm run ios:shots` |

Un dispositivo nuevo es una línea en `IOS_DEVICES`: las líneas del head, los tamaños de imagen permitidos y las pruebas se adaptan solos. Una página nueva de lista + registro es `<MasterDetail open={!!id} list={…} detail={…} />`; las filas de la lista pueden llevar `.md-sub` para una segunda línea en la lista estrecha. Los tamaños de las imágenes de lanzamiento están en una lista blanca (`SPLASH_SIZES`): no se le pueden pedir imágenes arbitrarias a la ruta.

Entorno: `PGHL_PUSH_CONTACT` (contacto push, `mailto:` o `https:`). Nada más.
