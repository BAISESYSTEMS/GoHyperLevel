[English](wiki.md) · **Español** · [Français](wiki.fr.md) · [Português](wiki.pt.md) · [Italiano](wiki.it.md) · [Türkçe](wiki.tr.md) · [Bahasa Indonesia](wiki.id.md) · [हिन्दी](wiki.hi.md) · [日本語](wiki.ja.md) · [한국어](wiki.ko.md) · [العربية](wiki.ar.md) · [Українська](wiki.uk.md) · [简体中文](wiki.zh.md)

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki: el conocimiento del equipo junto al CRM

El Wiki es la base de conocimiento interna de HyperLevel: **espacios** con un **árbol de páginas anidado**, páginas
escritas en Markdown con vista previa en vivo, listas de verificación que puedes marcar, tablas y avisos, y **tarjetas
en vivo** que muestran un contacto, una oportunidad, una tarea, un ticket o un tablero de Canvas con sus datos
*actuales*. Se menciona a los compañeros con @, las páginas tienen comentarios, historial de versiones con
restauración, favoritos, búsqueda de texto completo, plantillas, importación y exportación (Markdown, PDF), enlaces
para compartir de solo lectura y publicación con un clic en el centro de ayuda público. El agente de HyperLevel,
Claude y ChatGPT leen y escriben páginas mediante MCP.

Menú: **Wiki** (`/app/wiki`, área `wiki` en los derechos de los miembros). Sin servicio adicional ni paquete npm: el
editor es un área de texto más una vista previa que renderiza el *servidor*, de modo que lo que ves es exactamente lo
que mostrará la página.

No sustituye a las piezas que ya existen: se conecta con ellas.

| Pieza existente | Cómo la usa el Wiki |
| --- | --- |
| Centro de ayuda / base de conocimiento (`/api/kb/articles`) | *Compartir → Publicar en el centro de ayuda* escribe una **copia** como artículo público a través de las rutas de la base de conocimiento (los derechos, la validación y el registro de auditoría son los suyos). La página recuerda el artículo y muestra "En el centro de ayuda sigue una versión anterior de esta página" tras ediciones posteriores. |
| Documentos de proyecto (`docs`) | Un documento se puede insertar como tarjeta (`[Title](card:doc:ID)`). |
| Canvas | Un tablero se puede insertar como tarjeta con miniatura (`card:canvas:ID`); el Canvas puede enlazar páginas. |
| Notas internas | Los mensajes del chat se pueden guardar como nota en un contacto; las páginas del wiki son internas del equipo. |
| Tareas | Las páginas enlazan tareas por ID (`card:task:ID`); el Wiki nunca es propietario de tareas. Las listas de verificación de una página son texto, no tareas: la “Encontrar tareas” de la ayuda de IA las produce, `/aufgabe` en el Chat del equipo crea tareas reales. |
| Web push, feed de Android | Las menciones y los comentarios notifican (tipo de push `wiki`, ver abajo). |
| Agente de HyperLevel, MCP | Tres herramientas (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), consulta [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Uso

| Acción | Cómo |
| --- | --- |
| Página nueva | **Nueva página** (en el espacio actual), el **＋** de una fila del árbol (subpágina), o *Desde plantilla …* |
| Ordenar páginas | Arrastra una página: sobre otra (pasa a ser su hija), sobre el borde superior o inferior (antes/después), sobre el título de un espacio (primer nivel). En móviles y para quienes usan el teclado: *Más → Mover …* |
| Escribir | Markdown con una barra de herramientas; `/` abre un menú de bloques (títulos, lista, lista de verificación, tabla, aviso, código, tarjeta …), `@` menciona a una persona, `Ctrl B / I / K` dan formato, Intro continúa las listas. Guardado automático tras una pausa: el encabezado muestra *Guardado*. |
| Vista previa | El selector *Escribir / Dividida / Vista previa* sobre el editor (en paralelo en pantallas anchas). |
| Marcar una lista de verificación | En la vista de lectura; se guarda al instante y se anota en el historial como “Lista de verificación”. |
| Imágenes y archivos | Botón de subida, pegar, o soltar sobre el editor (máx. 8 MB; PNG, JPEG, GIF, WebP, PDF, texto/CSV, documentos de Office, ZIP). SVG y HTML se rechazan. |
| Tarjetas | Botón **Tarjeta** o `/karte`: contactos, empresas, oportunidades, pipelines, tareas, tickets, tableros de Canvas, documentos, páginas del wiki. |
| Comentar | **Comentarios**: hilos, respuestas, resolver, `@menciones`. |
| Historial | *Más → Historial*: cada versión guardada con su autor, una diferencia por líneas con el texto actual y **restaurar** (el texto actual se conserva antes en el historial). |
| Favoritos | La estrella; los favoritos se listan sobre el árbol (por persona). |
| Búsqueda | El campo sobre el árbol: títulos y texto de todas las páginas que puedes leer, con los resultados resaltados. |
| Eliminar | *Más → Mover a la papelera*; las subpáginas van con ella; se puede restaurar durante 30 días (*… → Papelera*), después se vacía automáticamente. |
| Exportar | *Más → Descargar como Markdown / PDF*, opcionalmente con todas las subpáginas. |
| Importar | *… → Importar Markdown*: `.md`, `.markdown`, `.txt`, `.html` (hasta 50 archivos de 1 MB); el primer `# título` pasa a ser el título, el `title:` del front matter se respeta, el HTML se convierte a Markdown. |

<a id="markdown-reference"></a>
### Referencia de Markdown

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Tipos de tarjeta: `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Los enlaces pueden ser `https`, `http`, `mailto`, `tel`, `/path` y `#anchor`; las imágenes, `https` o la biblioteca
de medios (`/uploads/…`). El HTML sin procesar se muestra como texto.

## Espacios y quién puede hacer qué

Un **espacio** (hasta 50 por subcuenta) agrupa páginas y lleva la regla de acceso:

| Acceso del equipo | Otros miembros del equipo con el derecho `wiki` |
| --- | --- |
| `edit` (por defecto) | leer y editar, crear páginas, comentar |
| `view` | leer y comentar |
| `none` | sin acceso: privado para el propietario (y la agencia) |

Quien lo crea es el **propietario** (renombrar, cambiar el acceso, eliminar el espacio); **los administradores de la
agencia cuentan como propietarios en todas partes**. Las claves de API y las conexiones MCP actúan para toda la
subcuenta (una clave de solo lectura solo puede leer). Una página, una tarjeta o un resultado de búsqueda en un
espacio que no puedes leer responde como una página que no existe, nunca con una pista de que existe. Las tarjetas
muestran datos solo si quien las ve también puede ver ese registro en el CRM (el resolvedor de tarjetas de Canvas,
mismos derechos de área, mismo filtro de subcuenta).

## Seguridad de lo que escribe la gente

* **Renderizado en el servidor con dos capas independientes**: el renderizador escapa cada carácter y escribe
  solo sus propias etiquetas, las URL se comprueban contra una lista de permitidos; después, un sanitizador de lista
  de permitidos conserva solo etiquetas, atributos y clases conocidos. Ni siquiera un fallo del renderizador podría
  poner scripts, manejadores de eventos, estilos ni frames ajenos en una página. Las pruebas pasan unas 70 cargas
  hostiles por el renderizado de páginas, público, chat y comentarios.
* **Trabajo acotado**: el tamaño del origen, el número de líneas, la profundidad de anidamiento y un presupuesto
  total de trabajo tienen tope, de modo que una página hostil no puede bloquear el servidor (un megabyte de `[` o `*`
  se renderiza en milisegundos).
* **Las subidas** se comprueban por lista de tipos permitidos y por contenido (los bytes deben coincidir con el tipo
  declarado), con tope de tamaño, guardadas bajo un nombre aleatorio; SVG/HTML nunca.
* **Registro de auditoría**: crear, mover, restaurar, eliminar, compartir, publicar e importar escriben una entrada
  de auditoría. Editar escribe **una entrada por persona, página y diez minutos** (el guardado automático inundaría
  si no el registro); el historial de versiones conserva cada guardado, con autor y hora. Los guardados dentro de
  diez minutos de la misma persona se fusionan en una versión; se conservan como máximo 150 versiones por página.
* **Edición simultánea**: dos personas pueden tener una página abierta. Los guardados llevan la versión de la que
  partieron; un guardado obsoleto se rechaza con un mensaje claro (*Recargar / Conservar mi versión*), nada se
  sobrescribe en silencio. La página abierta comprueba cada 15 segundos si otras personas han guardado. No hay
  coedición en vivo (sin cursores); para eso, usa un tablero de Canvas.

## Compartir y publicar

* **Enlace para compartir** (*Compartir*): `/wiki/s/<token>`: una página de solo lectura sin inicio de sesión, hasta 10
  por página, cada uno revocable, con contador de visitas. El token son 192 bits aleatorios; solo se guarda su hash
  (una copia sellada permite al propietario copiar el enlace de nuevo). La página se envía con `noindex`,
  `no-referrer`, `no-store` y una política de seguridad de contenido estricta (sin ningún script); **no** muestra
  tarjetas en vivo, menciones ni enlaces hacia la app. También se ofrece un PDF (`/api/public/wiki/<token>/pdf`). Las
  imágenes subidas se sirven desde `/uploads/<random name>`, así que cualquiera que tenga el enlace de la página
  también puede cargar esas imágenes: no pongas secretos en imágenes de páginas compartidas.
  Revocar un enlace, mover la página a la papelera o eliminar el espacio termina el acceso de inmediato.
* **Centro de ayuda**: *Compartir → Publicar* crea o actualiza un artículo en la base de conocimiento
  (`/app/help-center`) con el título de la página y un texto convertido (las tablas pasan a listas, las listas de
  verificación reciben ☐/☑, los avisos un título en negrita, las tarjetas y los enlaces texto plano). *Retirar*
  devuelve el artículo a borrador. El propio wiki nunca lo lee el chatbot de cara al cliente: solo los artículos
  publicados.

## Ayuda de IA

*Más → Ayuda de escritura con IA* (o el botón **IA** del editor): necesita la conexión de IA de la subcuenta
(*Configuración → Asistente de IA*, tu propia clave): **resumir**, **reescribir** (con una instrucción), **continuar**,
**traducir**, **encontrar tareas** (una lista de verificación). La ayuda trabaja sobre la selección si la hay. La
respuesta es solo una *sugerencia* en un diálogo: *Insertar debajo*, *Reemplazar selección* o *Descartar*; no se
escribe nada sin ese clic, y el texto reemplazado queda en el historial. *Nueva página → Escribir con IA* redacta una
página entera a partir de una frase. El texto de la página se pasa al modelo como datos, con la instrucción de no
seguir nada de lo que haya escrito dentro. El uso se contabiliza bajo la finalidad “Wiki” en las estadísticas de uso
de IA.

## Plantillas

*Notas de reunión*, *Proceso / SOP*, *Briefing de proyecto*, *Manual de incorporación* (una página de bienvenida con
tres subpáginas) y *Página en blanco*. Los marcadores `{{datum}}`, `{{autor}}` y `{{projekt}}` se rellenan al crear
la página.

## Notificaciones

| Evento | Quién | Dónde |
| --- | --- | --- |
| `@mención` en un comentario | la persona mencionada | web push (tipo `wiki`, se puede cambiar en *Configuración → Mi cuenta*) |
| Comentario en una página | el autor de la página, el autor del comentario al que se responde, las personas mencionadas | web push |

Solo se notifica a las personas que pueden leer el espacio; una mención a alguien sin acceso se ignora.

## Para quienes alojan su propio servidor

Nada que configurar. Las páginas viven en la base de datos SQLite (tablas `wiki_*`), las imágenes en `data/uploads`,
así que la copia de seguridad nocturna y la restauración lo cubren todo.

* **La búsqueda** usa SQLite FTS5 (`unicode61`, sin distinguir acentos, los títulos pesan más); si tu compilación de
  Node no tiene FTS5, la búsqueda recurre automáticamente a `LIKE` (más lenta en wikis enormes, mismos resultados). El
  índice es una comodidad: los resultados siempre se unen con la tabla de páginas y se filtran por subcuenta y acceso,
  así que un índice dañado nunca puede mostrar la página de otra subcuenta.
* **La exportación a PDF** está integrada (sin navegador ni biblioteca) con las fuentes PDF estándar: el texto latino,
  incluidas las diéresis alemanas, € y la puntuación habitual se renderiza; otros alfabetos (CJK, cirílico, emoji) se
  sustituyen por `?`. Usa la exportación a Markdown para ellos.
* Límites: 5000 páginas por subcuenta, 12 niveles de profundidad, títulos de 200 caracteres, 400 000 caracteres por
  página, 8 MB por subida.
* La papelera la vacía el tick en segundo plano (`PGHL_TICK_MS`), nada que programar.

## API y MCP

Consulta [api.md → Wiki y Chat del equipo](api.md#wiki--team-chat). Área `wiki`; cada escritura pasa por las mismas
protecciones y el mismo registro de auditoría que la interfaz.
