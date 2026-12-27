[English](email-builder.md) · [Deutsch](email-builder.de.md) · **Español** · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# Diseñador de correos (arrastrar y soltar)

> Hay 60 plantillas alemanas listas para usar en la **Galería de plantillas**; las pruebas A/B, los segmentos y la entregabilidad se describen en [Marketing por correo](email-marketing.md).

Diseña correos como lo haces en GoHighLevel: arrastra bloques al lienzo de la izquierda, ajústalos a la derecha y listo. El diseñador está disponible en

- **Campañas** → abre una campaña → *Contenido* → **Diseñar con el diseñador de correos**,
- **Campañas → Plantillas** → plantilla (correo) → **Diseñar con el diseñador de correos**,
- **Automatizaciones** → paso **Enviar correo** → **Diseñar con el diseñador de correos**.

En el [modo sencillo](theming.md#einfach-modus), la alineación, el espaciado, los colores y el tamaño de letra de un bloque (en un botón también los colores, las esquinas y el ancho completo; en una imagen, el ancho), el fondo y el espaciado de una sección, y el aspecto de todo el correo están en **Aspecto**, abierto en cuanto algo difiere del valor por defecto.

Los correos de texto plano o HTML siguen funcionando como antes; *Escribir como texto* vuelve a desactivar un diseño. No se necesitan credenciales: los correos salen por el método de envío configurado en **Configuración → Correo y SMS** (sin SMTP, los correos solo se guardan).

<a id="using-the-designer"></a>
## Usar el diseñador

| Zona | Qué obtienes |
| --- | --- |
| Izquierda: bloques | **Diseño** (una sección con 1, 2 o 3 columnas), **Contenido**: título, texto, imagen, botón, separador, espaciador, redes sociales, vídeo, HTML, pie de página. Arrástralos (o toca = insertar después de la selección). **Mis secciones**: secciones guardadas y reutilizables. **Plantillas**: 6 plantillas de inicio (Boletín, Oferta, Invitación a evento, Solicitud de reseña, Bienvenida, Carta sencilla). |
| Centro: lienzo | Mueve bloques (también entre columnas y secciones), arrastra las secciones por su asa; barra de herramientas en un bloque/sección: subir, bajar, duplicar, eliminar. |
| Derecha: ajustes | Para cada bloque su contenido y aspecto (espaciado, alineación, colores, tamaño de letra), para cada sección la división en columnas (50/50, 33/67, 67/33, 33/33/33), el fondo y el relleno interior. Sin nada seleccionado: ancho (por defecto 600 px), fondo, color del contenido, fuente, color del texto y de los enlaces, texto de vista previa (preheader) y la comprobación (errores/avisos). **Insertar marcador** coloca `{{contact.first_name}}` y similares en el cursor. |
| Arriba | Asunto, deshacer/rehacer (Ctrl+Z / Ctrl+Y), escritorio/móvil, **Vista previa** (con datos de ejemplo “Max Mustermann”), **Texto** (la versión de texto), **Prueba** (correo de prueba a una dirección, asunto con `[TEST]`), Guardar, ✕ o Esc lo cierra. Supr elimina el bloque seleccionado. |

Los bloques de texto admiten **negrita** (`**bold**`), *cursiva* (`*italic*`), enlaces (`[text](https://…)`) y listas (líneas que empiezan por `- ` o `1. `): la barra de herramientas los inserta. Las imágenes proceden de las subidas (o de una dirección); los bloques de vídeo muestran una miniatura (automática para YouTube) que enlaza con el vídeo.

**Pie de página:** nombre de la empresa, dirección (por defecto `{{location.address}}` de *Configuración → Empresa*), texto de aviso, enlace para darse de baja y un **enlace de preferencias** opcional (el texto lo decides tú; sin una entrada propia, el envío añade “Einstellungen” (configuración) junto a “Abmelden” (darse de baja) mientras el [centro de preferencias](consent.md) esté enlazado). En las **campañas el pie de página es obligatorio**: sin pie de página o sin dirección, el envío no se inicia. Si falta en plantillas o en correos de automatizaciones, se añade automáticamente un pequeño pie con la empresa, la dirección y el enlace para darse de baja.

<a id="what-happens-when-you-save"></a>
## Qué ocurre al guardar

El diseño se guarda como JSON (`design`) junto al texto. El **servidor** lo convierte en

- el HTML terminado (`body`, `is_html = 1`): diseño con tablas y estilos en línea, botones para Outlook (VML), columnas apiladas en el móvil, indicaciones para el modo oscuro, textos alternativos, texto escapado, solo enlaces `http(s)`, `mailto:` y `tel:`, bloques HTML sin scripts/formularios/iframes,
- la versión de texto (`body_text`), construida a partir del diseño (enlaces como “texto (dirección)”, botones como “etiqueta: dirección”).

Los marcadores se quedan en el HTML y solo se sustituyen por destinatario al enviar (los valores son seguros para HTML). El enlace personal para darse de baja se guarda en el HTML guardado como `%%unsubscribe_url%%` y se rellena al enviar; en el texto puedes enlazarlo tú mismo con `{{unsubscribe_url}}`. El seguimiento de aperturas/clics y los enlaces de disparador funcionan como con todos los demás correos.

Como renderiza el servidor, la API, MCP y las automatizaciones siempre envían el HTML terminado: no necesitan saber nada sobre diseños.

## API

Campos en `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` y en los pasos de automatización `send_email` (en `steps`):

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- Tipos de bloque: `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, redes: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` por bloque: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Los valores que faltan reciben valores por defecto, los colores deben ser `#rgb`/`#rrggbb`, los números se acotan; tipos de bloque desconocidos → 400.
- La respuesta contiene `design` (depurado), `body` (HTML) y `body_text`. `design: null` vuelve a un correo normal; un `body` nuevo sin `design` también descarta el diseño.
- `GET /api/templates/:id` devuelve una plantilla incluido su diseño.

Alrededor del diseñador:

| Endpoint | Finalidad |
| --- | --- |
| `GET /api/email-builder/starters` | Plantillas de inicio `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, texto y la comprobación `issues: [{level: error\|warning, text}]`, sin guardar |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | Correo de prueba (marcadores rellenados con datos de ejemplo o del contacto, como máximo 20 cada 10 minutos) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Secciones guardadas `{name, section}` |

MCP: `ghl_list_email_templates` (plantillas + plantillas de inicio) y `ghl_save_email_template` (`name`, `subject`, `body` o `design` o `starter`).

Permisos: todo bajo *Campañas y plantillas*; las plantillas de inicio y las secciones las pueden leer todos los accesos de la subcuenta (incluido el editor de automatizaciones).
