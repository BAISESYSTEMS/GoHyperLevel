[English](objects.md) · [Deutsch](objects.de.md) · **Español** · [Français](objects.fr.md) · [Português](objects.pt.md) · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Empresas, objetos personalizados, asociaciones y lead scoring

El CRM relacional como en HubSpot: además de contactos y oportunidades hay **empresas**, **objetos personalizados** (p. ej. vehículos, contratos, inmuebles), **asociaciones** con etiquetas entre cualquier registro, una página de **Propiedades** para todos los campos y **lead scoring**. No hay nada que configurar ni credenciales: todo funciona en tu propio servidor.

<a id="companies"></a>
## Empresas

Menú **Empresas** (en Contactos).

- **Campos:** nombre, dominio, sector, tamaño (1-10 … 1000+, un número se clasifica en un tramo), teléfono, sitio web, dirección/código postal/ciudad/país, responsable, etapa del ciclo de vida (suscriptor, lead, MQL, SQL, oportunidad, cliente, evangelista, otro), descripción, más propiedades personalizadas (ver más abajo).
- **Sin duplicados:** cada dominio existe una sola vez. Crear una empresa con un dominio existente actualiza la empresa existente (API, importación, workflows). Las empresas duplicadas (mismo nombre) se combinan con **Fusionar** en la página de la empresa: los contactos, las oportunidades, las notas y los campos vacíos pasan con ella.
- **Contactos ↔ empresas:** muchos a muchos, con exactamente una **empresa principal** por contacto. El campo “Empresa” del contacto muestra siempre su nombre y así sigue siendo compatible con las funciones anteriores (marcador `{{contact.company}}`, exportaciones, Supabase):
  - Si escribes un nombre de empresa en el contacto (formulario, API, importación), la empresa con ese nombre pasa a ser la principal; si no existe, se crea (se puede desactivar).
  - Si vacías el campo, la asociación se mantiene y solo se quita “principal”. Si se quita la asociación principal o se elimina la empresa, la siguiente empresa sube de puesto (si no, el campo queda vacío).
  - Renombrar una empresa cambia el campo en todos los contactos que tienen esa empresa como principal.
  - Los cambios sin evento (importación CSV, workflow “Definir campo”) los recoge la tarea en segundo plano en pocos minutos.
- **Automáticamente por dominio de correo electrónico:** los contactos con `…@firma.de` se vinculan a la empresa `firma.de` (cuando se crea el contacto y cuando una empresa recibe su dominio); nunca para direcciones de correo gratuitas (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). Opcionalmente, HyperLevel crea él mismo una empresa para los dominios de empresa desconocidos. Los ajustes están detrás del icono de engranaje de la lista de empresas (“Conciliar todos los contactos ahora” comprueba entonces todos los contactos).
- **Oportunidades:** las oportunidades nuevas se vinculan a la empresa principal de su contacto; en el diálogo de la oportunidad se pueden vincular más empresas.
- **Página de la empresa:** propiedades (por grupo), métricas (contactos, valor de las oportunidades sin las perdidas, tareas abiertas), **actividad** de los cambios de la empresa *y* de todos los contactos vinculados, notas, tareas (también aparecen en *Tareas*), todas las asociaciones con etiquetas.
- **Lista:** búsqueda, filtros por cada campo (incluidas las propiedades personalizadas, número de contactos/oportunidades, valor de las oportunidades), elegir y ordenar columnas, **vistas guardadas** por usuario (opcionalmente visibles para el equipo), importación CSV (se detectan las columnas, mismo dominio —si no, mismo nombre— actualiza; archivos en UTF-8 o, como desde Excel “CSV (delimitado por comas)”, Windows-1252) y exportación CSV.
- **Listas de contactos y listas inteligentes** filtran por propiedades de las empresas vinculadas (Contactos → “Empresa: …”), p. ej. todos los contactos de empresas del sector “Software”; el filtro pasa a formar parte de la lista inteligente y, por tanto, también de las campañas.

<a id="custom-objects"></a>
## Objetos personalizados

El menú **Objetos** muestra todos los objetos; los objetos personalizados también aparecen directamente debajo en la barra lateral.

- **Crear un objeto:** nombre en singular y plural, icono, descripción y la **propiedad de visualización** (el nombre de un registro en listas y asociaciones, p. ej. “Matrícula”, opcionalmente única). Más propiedades en el mismo diálogo o más adelante. El nombre interno siempre empieza por `p_` (p. ej. `p_fahrzeuge`) y así nunca colisiona con tipos de otros módulos.
- Las **propiedades** tienen un tipo: texto, texto de varias líneas, número, moneda (€), fecha, fecha y hora, selección, selección múltiple, casilla, URL, correo electrónico, teléfono, usuario, archivo (subida), y opcionalmente **obligatoria** y **única**. Los valores se comprueban y normalizan según el tipo al guardar (p. ej. “1.234,50” → 1234.5, “03.10.2026” → 2026-10-03, “24.12.2026 18:00” → 18:00 en la zona horaria de la subcuenta, opciones sin distinguir mayúsculas; un día como el 31 de febrero no existe).
- **Registros:** lista con búsqueda, filtros (comparaciones adecuadas a cada tipo), columnas, ordenación y vistas guardadas por usuario; página del registro con propiedades, actividad (cada cambio con antiguo → nuevo), notas y asociaciones; importación CSV (cabeceras de columna = nombres de las propiedades, las propiedades únicas actualizan en lugar de crear duplicados, errores con número de línea) y exportación.
- Eliminar un objeto elimina también sus registros, propiedades, vistas y asociaciones (la interfaz pregunta antes).

<a id="associations"></a>
## Asociaciones

Cada registro se puede asociar con cualquier otro: contactos, empresas, oportunidades, tareas, registros de objetos personalizados, **tickets** de la mesa de ayuda y los tipos que registren otros módulos. El campo **Asociaciones** aparece en las páginas de contacto, empresa y registro y en el diálogo de la oportunidad: buscar, asociar, fijar etiquetas, marcar como principal, quitar.

- Las **etiquetas** describen la relación, p. ej. contacto ↔ empresa “Decisor”, “Contacto de facturación”, contacto ↔ vehículo “Conductor”. Creas las etiquetas en *Propiedades* para el objeto correspondiente; una etiqueta eliminada desaparece de todas las asociaciones.
- Si se elimina un registro (contacto, oportunidad, tarea, empresa, registro, también mediante una subcuenta o un pipeline eliminados), sus asociaciones desaparecen automáticamente.
- Los eventos `association.created` / `association.removed` van a los webhooks.

<a id="properties"></a>
## Propiedades

Menú **Objetos → Propiedades** (o *Configuración → Campos y etiquetas → Todas las propiedades*): una página para los campos personalizados de **contactos** (los campos personalizados existentes, utilizables sin cambios, ahora con grupo y descripción), **empresas**, **oportunidades** y cada **objeto personalizado**.

- Organiza las propiedades en **grupos** (los grupos estructuran las propiedades en las páginas de empresa y de registro), etiqueta, tipo, opciones, descripción (texto de ayuda bajo el campo), obligatoria, única. Las propiedades estándar se muestran como referencia.
- Las propiedades de contacto ofrecen los tipos que admite la página del contacto (texto, varias líneas, número, fecha, selección, casilla, correo electrónico, teléfono, URL); allí no hay obligatoria/única.
- Las **propiedades de las oportunidades** se editan en el diálogo de la oportunidad del pipeline.
- Cuando eliminas una propiedad de empresas, oportunidades u objetos, se eliminan sus valores; los campos de contacto conservan sus valores (como antes). “Única” solo se puede activar si no hay valores duplicados.

## Workflows

- **Disparadores:** “Empresa creada”, “Empresa modificada”, “Propiedad de la empresa modificada” (propiedad y, opcionalmente, un valor nuevo, p. ej. etapa = `customer`), “Registro (objeto personalizado) creado/modificado”, “Propiedad de un registro modificada” (por objeto). Los workflows se ejecutan por contacto: se inician los **contactos asociados al registro**, opcionalmente solo con una etiqueta determinada (p. ej. solo “Decisor”) o solo aquellos cuya empresa principal es esa. Marcadores: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Acciones:** “Crear empresa/registro” (valores con marcadores, empresa por dominio sin duplicado, asociar de inmediato con el contacto, con una etiqueta y como empresa principal), “Modificar empresa/registro” (el registro del disparador, todos los registros asociados con el contacto o la empresa principal), “Asociar registros” (encontrar mediante una propiedad, p. ej. empresa con dominio = `{{contact.email}}` —las direcciones de correo se convierten en el dominio—, opcionalmente crear si no coincide ninguna; o el registro del disparador).

## Lead scoring

Menú **Lead scoring** (Marketing). Uno o más **modelos** por subcuenta; uno es la **puntuación principal** (columna, filtro y ordenación en la lista de contactos).

- **Propiedades (encaje):** puntos cuando un contacto encaja: campos del contacto (fuente, correo electrónico, ciudad …), campos personalizados, etiquetas, origen según la atribución (primera/última fuente, medio, campaña, número de visitas) y **propiedades de las empresas vinculadas** (sector, tamaño, etapa, propiedades personalizadas de la empresa). Comparaciones: es, no es, contiene, está vacío/no está vacío, mayor/menor que.
- **Actividad (engagement):** puntos por evento: correo abierto, enlace pulsado, formulario enviado, visita a una página (atribución), cita reservada, mensaje recibido (cualquier canal o solo chat, WhatsApp, SMS, respuesta de correo), llamada realizada, oportunidad creada; por criterio, opcionalmente un **máximo de puntos** y un **periodo** (p. ej. solo los clics de los últimos 90 días). La actividad anterior también cuenta (se lee de los datos existentes).
- Los **puntos negativos** restan (correo gratuito, dominio de la competencia …); la puntuación nunca baja de 0 y hay un **tope** opcional (p. ej. 100).
- **Decaimiento:** p. ej. −10 % cada 30 días sin actividad (última apertura, clic, envío, reserva, mensaje …).
- **Umbrales** con nombre, p. ej. MQL desde 50, SQL desde 80; aparecen como etiqueta en el contacto y en la lista.
- **Recalculada** de inmediato con los eventos correspondientes (etiquetas nuevas, formularios, clics, citas, mensajes, cambios de empresa …) y cada noche (decaimiento, periodos); “Recalcular” funciona en cualquier momento. Tras cambiar las reglas, se recalcula de inmediato.
- **En el contacto:** puntuación con umbral, desglose por criterio e **historial** (cuándo, por qué, ▲/▼).
- **Lista de contactos:** columna “Puntuación” (ordenable), filtro “Puntuación: desde MQL/SQL”, también en listas inteligentes y, por tanto, en campañas. API: `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL o superior), `?sort=score`.
- **Disparadores de workflow:** “La puntuación del lead alcanza el umbral” (modelo, umbral; solo cuando sube por encima del umbral) y “Puntuación del lead modificada” (subió/bajó, puntuación mínima); marcadores `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshots, Supabase, informes, importación

- Los **snapshots** incluyen las **definiciones**: objetos personalizados, todas las propiedades con grupos, grupos/descripciones de los campos del contacto, etiquetas de asociación y modelos de lead scoring; nunca empresas, registros ni puntuaciones.
- **Espejo de Supabase:** tablas adicionales `ghl_companies` (con `custom` como JSON), `ghl_object_records` (`object_type` = clave como `p_fahrzeuge`, `object_label`, `display`, `properties` como JSON) y `ghl_associations` (con los nombres de las etiquetas). El SQL está, como siempre, en *Agencia → Integraciones → Espejo de Supabase* (ejecútalo una vez más).
- **Informes:** fuentes de datos “Empresas” (sector, tamaño, etapa, responsable, ciudad, creada el, valor de las oportunidades total/ganadas/abiertas, número de contactos/oportunidades, propiedades personalizadas de la empresa), para cada objeto personalizado una fuente “<plural> (objeto)” con sus propiedades como agrupaciones y métricas, y “Puntuaciones de leads” (modelo, umbral, puntuación, puntuación media, porcentaje por encima de un umbral, campos del contacto).
- **Importación de HubSpot** (*Apps → HubSpot*): las empresas acaban en este módulo (sin duplicados ni siquiera en una importación repetida, mediante el ID de HubSpot y, si no, el dominio), sus contactos se asocian (la primera empresa = principal).

<a id="permissions"></a>
## Permisos

Las empresas, los registros, las asociaciones, las vistas y las puntuaciones pertenecen al área **Contactos y tareas**; crear/cambiar objetos, propiedades, etiquetas y modelos de puntuación requiere los **ajustes de la subcuenta** (las listas las puede leer cualquiera). Las claves de agencia de “solo lectura” no pueden cambiar nada.

<a id="api--mcp"></a>
## API y MCP

Todos los endpoints en [api.md](api.md#companies-objects--associations). Herramientas MCP: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Para desarrolladores: conectar otros módulos

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` registra un tipo de registro propio (con `table`, las asociaciones se eliminan automáticamente al borrar), además de `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Ejemplo de la mesa de ayuda: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – propiedades por objeto (`defs`, `validate`, `createProperty`), actividad y notas por registro.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}` (idempotente para importaciones con `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`; `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`.
- Nuevos hooks en el núcleo: `app.services.supabaseTables` (tus propias tablas espejo con SQL), `app.services.workflowTriggerFilters` (filtros para tus propios disparadores), `app.services.contactSorts` (tus propios órdenes de clasificación para la lista de contactos).
