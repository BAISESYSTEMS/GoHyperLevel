[English](canvas.md) · **Español** · [Français](canvas.fr.md) · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas – tableros infinitos para dibujar, planificar y diseñar

El Canvas es la pizarra y la superficie de diseño de HyperLevel: un tablero infinito por subcuenta donde las personas
**y los agentes de IA** dibujan juntos (mapas mentales, diagramas de flujo, recorridos del cliente, wireframes, diseños
de publicaciones sociales) junto a **tarjetas en vivo del CRM** (contactos, oportunidades, tickets, informes, pipelines enteros).
Piensa en Excalidraw o Miro, pero conectado con el resto de HyperLevel: una nota adhesiva se convierte en tarea, un workflow
se convierte en diagrama, un marco se convierte en una página de funnel, y Claude, ChatGPT o el HyperLevel Agent pueden dibujar
en el mismo tablero mientras tú miras.

Menú: **Canvas** (`/app/canvas`, área `canvas` en los derechos de miembro). Sin servicio adicional ni paquete npm:
el editor es React + SVG, la escena es JSON simple y las exportaciones las renderiza el propio HyperLevel.

<a id="using-the-editor"></a>
## Usar el editor

| Qué hacer | Cómo |
| --- | --- |
| Moverte | La rueda del ratón / dos dedos desplazan, `Ctrl` + rueda o pellizcar hace zoom, `Space` + arrastrar (o la herramienta mano) agarra el tablero, el minimapa salta, `⇧1` encuadra todo, `⇧2` la selección |
| Dibujar | Rectángulo `R`, elipse `O`, rombo `D`, línea `L`, flecha `A`, lápiz `P` (suavizado, sensible a la presión), texto `T` (o doble clic), nota adhesiva `S`, marco `F`, borrador `X` |
| Flechas | Inicia o termina una flecha en una forma y se **pega**: la sigue cuando la forma se mueve. Rectas, en codo o curvas, con puntas y una etiqueta (doble clic) |
| Marcos / mesas de trabajo | Preajustes Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. Lo que se suelta dentro pertenece al marco y se mueve con él |
| Insertar | Imágenes (subir, arrastrar y soltar, pegar con `Ctrl V`, biblioteca multimedia, **Estudio de IA**), iconos del conjunto de iconos de la app, tablas (pegar desde Excel), gráficos (barras, líneas, áreas, circular, anillo), plantillas, texto Mermaid, **tarjetas del CRM en vivo** |
| Estilo | Colores, relleno, trazo, opacidad, esquinas, fuente, tamaño, y **A mano alzada**: las mismas formas con un aspecto de boceto dibujado a mano |
| Seleccionar | Clic, `⇧` clic, marquesina, lazo (`Q` o `Ctrl` + arrastrar), `Ctrl A`; los grupos se seleccionan como uno |
| Organizar | Guías inteligentes y ajuste a la cuadrícula, alinear y distribuir, orden z (`[` `]`), agrupar `Ctrl G`, bloquear `Ctrl L`, ocultar, panel de capas |
| Editar | Deshacer/rehacer `Ctrl Z` / `Ctrl ⇧ Z`, copiar/pegar (también entre tableros), duplicar `Ctrl D` o `Alt` + arrastrar, las teclas de flecha desplazan |
| Comentar | `C` fija un comentario a un elemento o a un punto; `@Nombre` menciona a un compañero (notificación push + en la app); resolver hilos |
| Ayuda | `?` muestra todos los atajos. Los modos oscuro y claro siguen a la app; el editor funciona con táctil y lápiz (teléfonos, tablets, la app de Android) |

<a id="templates"></a>
### Plantillas

Mapa mental, diagrama de flujo, recorrido del cliente, plan de funnel, proceso de ventas, organigrama, DAFO, kanban, kit
de wireframes y diseños de publicaciones sociales; disponibles al crear un tablero, desde la barra de herramientas y como `template` en la
API / MCP. Son elementos normales: edítalos como cualquier cosa que dibujes.

<a id="boards-access-and-sharing"></a>
### Tableros, acceso y compartición

* Un tablero pertenece a una subcuenta. Quien lo crea es el **responsable**; los administradores de la agencia cuentan como responsables en todas partes.
* El **acceso del equipo** decide qué puede hacer todo el que tenga el derecho `canvas` en esa subcuenta:
  `edit`, `view` (mirar y comentar) o `none` (privado). El responsable puede dar a personas concretas un rol distinto
  (*Compartir → Equipo*).
* **Enlace público** (*Compartir → Enlace público*): página de solo lectura con zoom y desplazamiento, sin inicio de sesión, que se actualiza
  sola. Las tarjetas del CRM no muestran datos en vivo allí. Hasta 10 enlaces por tablero, cada uno revocable, con un contador de vistas.
* **Las claves de API y las conexiones MCP** actúan para toda la subcuenta (como cualquier otra API). Una clave de solo lectura
  no puede dibujar.
* **Versiones:** el tablero se guarda solo cada 30 minutos mientras se edita (se conservan las últimas 30); puedes
  guardar versiones con nombre y restaurar una: primero se guarda el estado actual, no se pierde nada.

<a id="crm-on-the-board"></a>
## El CRM en el tablero

* **Tarjetas en vivo:** `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (un informe guardado como gráfico o cifras) y `pipeline` (el tablero entero con etapas y oportunidades). Muestran
  el registro **actual**, se actualizan cada minuto y lo abren con doble clic. Cada tarjeta se lee con los
  derechos propios de quien la ve: un miembro sin el área `helpdesk` ve una tarjeta de error en lugar de un ticket, y los registros
  de otras subcuentas nunca se muestran. Los enlaces públicos y las exportaciones de páginas compartidas nunca contienen datos en vivo.
* **Al canvas:** las páginas de contacto, empresa, ticket, pipeline y workflow tienen un botón *Al canvas* que coloca el
  registro como tarjeta en vivo (un workflow, como diagrama) en un tablero existente o nuevo y abre el tablero allí mismo.
* **Nota adhesiva → tarea u oportunidad:** selecciona notas (o cualquier forma con texto) → *Como tarea* / *Como oportunidad*. La
  primera línea se convierte en el título y un importe como «5.000 €» en el valor de la oportunidad. La nota se sustituye por una tarjeta en vivo
  del nuevo registro. Cada escritura sigue la vía habitual (mismos derechos, validación y registro de auditoría).
* **Workflow → diagrama:** *⋯ → Workflow como diagrama* dibuja el disparador, los pasos y las ramas de una automatización
  como diagrama de flujo; el marco enlaza de vuelta con el workflow.
* **Diagrama de flujo → borrador de workflow:** *⋯ → Diagrama de flujo → borrador de workflow* convierte un diagrama de flujo en un **borrador** de
  workflow (inicio → disparador, formas → pasos como correo electrónico, SMS, espera, etiqueta, tarea, rombos → si/si no). No se
  ejecuta nada hasta que lo revises y lo actives.
* **Marcos → páginas de funnel:** *⋯ → Marcos → páginas de embudo* (o *Como páginas de embudo* en el inspector) crea
  una página por marco, de izquierda a derecha: el texto grande o en negrita se convierte en títulos, el resto del texto en párrafos, las formas
  de color con texto en botones, y las imágenes siguen siendo imágenes.

<a id="output"></a>
## Salida

*Exportar* renderiza todo el tablero, la selección o un marco como **PNG** (1–4×, opcionalmente transparente o
oscuro), **SVG** (el texto sigue siendo texto) o **PDF** (vectorial; una página por marco si quieres). A partir de ahí:

* *A la biblioteca / usar …* guarda la imagen en la biblioteca multimedia y la ofrece como **borrador de publicación social**
  (Social Planner), **borrador de campaña de correo electrónico**, imagen de **página de funnel** o simplemente un enlace.
* Las mismas exportaciones están disponibles para los agentes (`ghl_canvas_export`) y como enlaces
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## IA

* **Que la IA dibuje** (`K` en el tablero, o en la vista general de tableros): describe en una frase un diagrama de flujo, mapa mental, organigrama,
  diagrama o wireframe. El resultado es un dibujo normal y editable (nodos, flechas vinculadas,
  grupos como marcos) colocado en un hueco libre. Con una selección, el texto se usa como contexto.
* **Explicar la selección:** escribe un breve resumen de la selección como una nota a su lado.
* **Convertir en tareas:** deriva tareas de la selección y las dispone como tarjetas de tarea en vivo.
* **Ordenar el diseño:** organiza las formas conectadas (árbol, flujo o cuadrícula) sin ninguna llamada a la IA.

Usa la conexión de IA de la subcuenta (*Configuración → IA*, propósito «Canvas») y cuenta para el
límite mensual de IA. Sin una conexión, los botones responden con un error claro; todo lo demás funciona.

<a id="agents-and-mcp"></a>
## Agentes y MCP

Cada tablero es una API, así que los agentes trabajan sobre los mismos objetos que ven las personas. Las ediciones aparecen **en vivo** para
todos los que miran, con un **cursor de agente etiquetado** (el nombre de la clave o «Agente de IA (por encargo de …)»).
Un clic en una persona (o agente) en la cabecera la **sigue**: tu vista se mantiene centrada en su cursor hasta que te desplazas,
haces zoom o pulsas ✕. *El equipo está aquí → Mostrar los cursores de los demás: Desactivado* oculta los cursores de los demás y deja de enviar el tuyo
([Colaboración en vivo](collaboration.md)).

| Herramienta | Qué hace |
| --- | --- |
| `ghl_canvas_list` | Tableros de una subcuenta, con número de elementos, último cambio y quién está mirando |
| `ghl_canvas_create` | Tablero nuevo: vacío, desde una plantilla, desde Mermaid o con elementos |
| `ghl_canvas_get` | Elementos como JSON, un **esquema de texto** (marcos, contenidos, flechas de → a) y/o una imagen SVG |
| `ghl_canvas_add_elements` | Muchos elementos a la vez; las flechas conectan con `from`/`to`; `ref` da nombres, `at` coloca junto a algo, `in` mete en un marco, `layout` organiza |
| `ghl_canvas_update_elements` | Cambia campos; `base_version` informa de conflictos, `strict` rechaza escrituras obsoletas |
| `ghl_canvas_delete_elements` | Elimina (los marcos se llevan su contenido) |
| `ghl_canvas_layout` | Disposición automática: árbol, flujo, mapa mental, radial, cuadrícula; para elementos existentes o un grafo nuevo |
| `ghl_canvas_from_mermaid` | Diagrama de flujo, mapa mental o diagrama de secuencia de Mermaid como elementos editables |
| `ghl_canvas_export` | PNG / SVG / PDF a la biblioteca multimedia, devuelve la URL |
| `ghl_canvas_comment` | Comenta un elemento o un punto; `@Nombre` notifica |

El **HyperLevel Agent** (Ctrl/⌘ + J) ofrece estas herramientas automáticamente (grupo «Canvas»); mientras hay un tablero abierto
sabe cuál es. Prueba: *«Dibuja en este tablero el recorrido del cliente de nuestro curso online»*, *«Crea una tarea por cada
nota de aquí»*, *«Exporta el marco ‘Móvil’ como PNG y crea con él un borrador de publicación social»*.
Claude, ChatGPT y Codex usan las mismas herramientas a través de `/mcp`. Los resultados de las herramientas incluyen un `link` al tablero
(`/app/canvas/<id>?focus=<ids>` lo abre con zoom en lo que se acaba de dibujar).

<a id="the-scene-model"></a>
## El modelo de escena

Un tablero es una lista plana de elementos con ids estables; las coordenadas son unidades del tablero (1 unidad = 1 px al 100 %),
`x`/`y` es la esquina superior izquierda, `y` crece hacia abajo. JSON puro: es lo que guarda la API y lo que leen los agentes.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Tipos: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (lápiz), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Campos comunes: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, texto (`text fontSize font bold italic align valign
color`), estructura (`groupIds frameId locked hidden name link meta`). Campos por tipo: `points`, `start`/`end`
(vínculos), `route`, `startHead`/`endHead` (líneas), `preset` (marcos), `src` (imágenes: solo archivos de la biblioteca multimedia), `icon`, `cells`/`header` (tablas), `chart`, `card {kind,id}`. Cada campo se valida y se limita al
escribir; los campos desconocidos se descartan y `null` elimina uno opcional. El servidor asigna `version` y `seed`.

Límites: 5.000 elementos por tablero, 1.000 operaciones por petición, 10.000 caracteres de texto, 4.000 puntos por
trazo, 400 celdas de tabla, 200 valores de gráfico, 8 MB por imagen.

## API

Todas las rutas están bajo el área `canvas`; `X-Location-Id` (o `?locationId=`) selecciona la subcuenta como
en todo lo demás. Detalles del acceso: responsable > edición > vista; ver más arriba.

| Método | Ruta | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Listar tableros (+ @menciones sin leer) / crear (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Lista de plantillas · comentarios abiertos que me mencionan · imágenes de la biblioteca multimedia |
| GET / PATCH / DELETE | `/api/canvas/:id` | Leer (`?outline=1&svg=1`) / renombrar, ajustes, `team_access` / eliminar |
| POST | `/api/canvas/:id/duplicate` | Copiar un tablero |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` – versiones de elemento, fusión por campo, resultados por operación (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Creación pensada para agentes: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Ponerse al día tras una reconexión |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (el stream de una persona termina con su sesión —cerrada, revocada, caducada— o con su acceso al tablero; el stream de una clave o conexión MCP termina cuando se elimina la clave o se desconecta la conexión). Tablero lleno (200 espectadores): 503 en lugar de un stream |
| POST | `/api/canvas/:id/presence` | Cursor/selección (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Insertar una plantilla / texto Mermaid / disposición automática |
| POST | `/api/canvas/:id/cards` | Resolver tarjetas en vivo (`refs: [{kind,id}]`) con los derechos de quien llama |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Renderizar (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Lo mismo, guardado en la biblioteca multimedia (devuelve `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Subir una imagen (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 MB, contenido comprobado) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Quién puede ver el tablero / fijar el rol de una persona (responsable) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Enlaces públicos (responsable) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versiones |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Comentarios con `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Notas → tareas/oportunidades (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Workflow → diagrama, diagrama de flujo → borrador de workflow, marcos → páginas de funnel |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Página pública de solo lectura y su JSON (sin inicio de sesión) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Para la app de Android: tableros de todas las subcuentas visibles, renderizados como SVG |

**Concurrencia:** cada elemento tiene una `version`. Los cambios se fusionan por campo (gana el último en escribir en cada campo),
`baseVersion` convierte una carrera perdida en un resultado `conflict` con el elemento fusionado, y `strict: true` hace que el
servidor rechace las escrituras obsoletas. Los elementos eliminados dejan una lápida, de modo que una actualización tardía no los resucita;
solo lo hace un `add` (deshacer).

<a id="security"></a>
## Seguridad

* El texto **nunca** se emite como marcado: el SVG y el PDF se construyen solo a partir de valores escapados; los enlaces se limitan
  a `http(s)://` y `/app/…`; las imágenes, solo de la biblioteca multimedia (`/uploads/<file>`), y los endpoints SVG
  envían una `Content-Security-Policy` estricta.
* Cada ruta filtra por subcuenta; los tableros, comentarios, enlaces y versiones de otras subcuentas son
  invisibles (parte de las pruebas de aislamiento de inquilinos). Las tarjetas en vivo usan los derechos de área de quien llama.
* Los enlaces públicos son tokens imposibles de adivinar (solo se guarda el SHA-256), revocables, de solo lectura, y ocultan los datos
  del CRM en vivo; la página no carga recursos de terceros y lleva una `Content-Security-Policy` estricta.
* Los agentes están ligados a la subcuenta y a los derechos de la clave o del usuario; los cambios aparecen en el registro de auditoría
  (`canvas.edit`, como máximo una línea por persona y tablero cada 10 minutos mientras se edita).

<a id="phones-tablets-and-the-android-app"></a>
## Teléfonos, tablets y la app de Android

El editor está pensado para táctil y lápiz: un dedo dibuja (con una herramienta) o desplaza (con la herramienta de selección), dos
dedos desplazan y hacen zoom, una pulsación larga abre el menú contextual, los paneles se convierten en hojas inferiores y la barra de herramientas en una
barra desplazable. Dentro de la app de Android se ejecuta en el WebView de la app como el resto de la aplicación web (`/app/canvas`
se abre allí). Para listas y vistas previas nativas, la API de la app ofrece `GET /api/mobile/canvases` (todos los tableros de las
subcuentas visibles, con `access`, `web_url`, `svg_url`) y `GET /api/mobile/canvases/:id/svg` (una imagen
renderizada del tablero, `?theme=dark`, `?max=<px>`), usando el token del dispositivo y los derechos del usuario.
