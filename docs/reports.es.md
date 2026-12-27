[English](reports.md) · [Deutsch](reports.de.md) · **Español** · [Français](reports.fr.md) · [Português](reports.pt.md) · [Italiano](reports.it.md) · [Türkçe](reports.tr.md) · [Bahasa Indonesia](reports.id.md) · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Informes y dashboards

Tus propios análisis de todas las áreas, como los informes de HubSpot: informes montados libremente, varios dashboards con una cuadrícula que puedes arrastrar y redimensionar, plantillas, uso compartido, modo TV y correos periódicos. Menú **Informes** (justo debajo de *Dashboard*; desde el dashboard también mediante **Dashboards propios**). No necesita credenciales ni ningún paquete adicional: la app dibuja todos los gráficos por sí misma.

<a id="creating-a-report"></a>
## Crear un informe

**Informes → Crear informe** (o **+ Informe**). Configuras todo a la izquierda y la vista previa de la derecha muestra el resultado al instante.

1. Elige la **fuente de datos** (consulta la tabla de abajo).
2. **Tipo de gráfico**: Número (con comparación con el periodo anterior), Línea, Área, Columnas, Apilado, Barras, Circular, Anillo, Embudo (p. ej. etapas del pipeline), Mapa de calor (p. ej. día de la semana × hora del día), Tabla (ordenable al hacer clic en la columna). Al cambiar, el constructor establece las agrupaciones adecuadas (Línea → por fecha, Mapa de calor → día de la semana y hora, Embudo → etapa).
3. **Medidas** (hasta 6): Cantidad, medidas calculadas de la fuente (tasa de éxito, previsión de ingresos ponderada, MRR, tasa de ausencias …), suma/media/mín./máx. de campos numéricos, “Contar únicos”. Los gráficos muestran la primera medida (o todas las que tengan la misma unidad); la tabla muestra todas.
4. **Agrupar por** (hasta 2): cualquier campo; los campos de fecha por día, semana, mes, trimestre, año, día de la semana u hora del día, siempre en la zona horaria de la subcuenta. Los días/semanas vacíos aparecen como 0. Con dos agrupaciones, la segunda se convierte en la serie (apilada); más de 8 series se combinan en “Otros”.
5. **Filtros** (hasta 20): es / no es / es uno de / contiene / empieza por / está vacío; para números, mayor/menor/entre; para fechas, en el periodo (p. ej. “Últimos 30 días”) / antes / después; sí/no; “tiene etiqueta”.
6. **Periodo**: qué campo de fecha (p. ej. *Creado el*, *Ganada el*, *Pagada el*) y qué periodo: Hoy, Ayer, Esta/Última semana, Últimos 7/30/90/365 días, Este/Último mes, Este/Último trimestre, Este/Último año, Últimos 12 meses, Todo el tiempo, o de–hasta. **Comparar con el periodo anterior** contrapone el periodo precedente a cada valor; “Este mes” (hasta hoy) se compara con los mismos días del mes anterior, “Últimos 30 días” con los 30 días anteriores. **Mantener este periodo en el dashboard** hace que el informe sea independiente del periodo del dashboard (p. ej. “Valor del pipeline abierto” sobre todos los datos).
7. **Subcuentas**: “Solo esta subcuenta” o “Todas mis subcuentas (agencia)” (vista de agencia; todas las fuentes tienen para ello el grupo *Subcuenta*).
8. **Como máximo (Top N)**: solo los N grupos más grandes.

Arriba: cambia entre **Tabla/Gráfico**, **CSV** (para Excel: punto y coma, coma decimal), **Ir al dashboard** (existente o nuevo), **Guardar en la biblioteca** (nombre, descripción, visible solo para mí / equipo de esta subcuenta / todos los administradores). Los informes guardados están en **Biblioteca**; los informes de otras personas se pueden guardar como copia.

<a id="data-sources"></a>
### Fuentes de datos

| Fuente | Contenido | Ejemplos |
| --- | --- | --- |
| Contactos | Origen, Responsable, Ciudad, Etiquetas, “Tiene oportunidad”, “Es cliente”, primer/último origen (atribución) | Leads por origen, Lead → oportunidad |
| Oportunidades | Pipeline, Etapa, Estado, Valor, Moneda, Valor ponderado, Probabilidad, Motivo de pérdida, Cierre previsto (también “vencido”), Creada/Ganada/Perdida/Cerrada el, Días hasta el cierre, campos del contacto | Valor del pipeline por etapa, tasa de éxito, previsión de ingresos (también por mes de cierre), motivos de pérdida, velocidad de las oportunidades |
| Tareas | Responsable, abierta/hecha, vencida, vence/se hizo el | Tareas por usuario, tasa de finalización |
| Citas | Calendario, Estado, Origen, Duración, Antelación | Tasa de ausencias, tasa de asistencia, tasa de cancelación |
| Mensajes | Canal, Dirección, Estado, Enviado por, abierto/clicado (solo personas), abierto por máquinas | Mensajes por canal, tasa de apertura |
| Conversaciones | sin leer, destacadas, iniciada el | nuevas conversaciones por semana |
| Llamadas | Dirección, Estado, contestada, Miembro del equipo, Duración | Llamadas por usuario, tasa de respuesta, minutos de llamada |
| Facturas y pagos | Tipo, Estado, vencida (a partir del día siguiente al vencimiento, en la zona horaria de la subcuenta), Factura de suscripción, bruto/neto/impuestos, cliente | ingresos cobrados, importes abiertos/vencidos |
| Ingresos por producto | Líneas de factura con cantidad e ingresos netos | Ingresos por producto |
| Suscripciones (MRR) | facturas recurrentes convertidas a un mes | MRR, ARR, MRR por intervalo |
| Campañas | Destinatarios por campaña | enviados, tasa de apertura/clics (solo personas; Apple Mail, proxies y escáneres se listan aparte como “Abierto/Clicado por máquinas” – [docs/email-tracking.md](email-tracking.md)) |
| Envíos de formularios | Formulario, campos del contacto | Envíos, conversión a oportunidad/cliente |
| Atribución (puntos de contacto) | Puntos de contacto por tipo, canal, origen, medio, campaña, embudo | visitantes únicos por canal |
| Comisiones de afiliados | Socio, programa, estado, importe | Comisión por socio |
| Inscripciones a cursos | Curso, estado, iniciado/completado | Tasa de finalización |

Además hay “Empresas”, una fuente por cada objeto personalizado con sus propiedades, y “Puntuaciones de lead” ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). Otros módulos (p. ej. tickets) pueden registrar sus propias fuentes, consulta [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Campos de contacto personalizados

Los campos personalizados de los contactos (*Configuración → Campos personalizados*) están disponibles en la fuente **Contactos** en **Campos personalizados**: los **campos numéricos** como medida (suma, media, mín., máx., p. ej. “Suma del presupuesto por paquete”, también como bloque del dashboard), y los campos de **elección**, **sí/no**, **fecha** y texto para agrupar y filtrar. Cada campo solo se aplica en las subcuentas donde se creó; los campos nuevos o modificados están disponibles de inmediato. Detalles técnicos: `server/modules/report-custom-fields.ts` (amplía la fuente `contacts` en `app.services.reportSources`, clave de campo `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilidad por etapa (previsión ponderada)

**Oportunidades → Editar pipeline**: a la derecha de cada etapa, la probabilidad en % de que una oportunidad se gane ahí. Vacío = automática según la posición (con 4 etapas 20/40/60/80 %). Las oportunidades ganadas cuentan como 100 % y las perdidas como 0 %. La **previsión de ingresos (ponderada)** es la suma de valor × probabilidad de todas las oportunidades abiertas. A partir de ahora la app registra la fecha de ganada y de perdida cuando cambia el estado; las oportunidades más antiguas usan su último cambio.

<a id="expected-close-loss-reason-and-currency"></a>
### Cierre previsto, motivo de pérdida y moneda

Cada oportunidad tiene una **fecha de cierre prevista** opcional, una **moneda** (por defecto EUR) y, cuando se marca como “Perdida”, un **motivo de pérdida**. La fecha alimenta la previsión por mes (dashboard de Ventas: *Previsión por mes de cierre previsto*, plantilla de Living Boards `forecast_by_close_month`); el filtro *Cierre vencido* muestra las oportunidades abiertas cuya fecha ya pasó. Eliges los motivos de la lista del pipeline (**Oportunidades → Editar pipeline → Motivos de pérdida**, un motivo por línea; vacío = lista por defecto) o escribes uno propio. *Oportunidades perdidas por motivo* (dashboard de Ventas, plantilla de tablero `lost_reasons`) agrupa por `lost_reason` con el recuento y `calc:lost_value`. Los importes en distintas monedas **no se convierten**: los totales del kanban aparecen uno junto a otro por moneda, y en los informes la agrupación `currency` los separa.

El motivo de pérdida es **obligatorio** al cambiar a “Perdida”: en la interfaz, mediante la API (`lost_reason`), MCP (`ghl_update_opportunity`), el hook REST `move_stage` y la app móvil. Los pasos de automatización tienen un campo “Motivo de pérdida”; si se deja vacío, se introduce “Per Automation” (app móvil sin entrada: “Per App”). Al volver a Abierta se borra el motivo; las oportunidades perdidas antes de esta actualización se pueden seguir editando sin motivo.

## Dashboards

**Informes → Dashboards** muestra tu dashboard predeterminado (o el primero); arriba a la izquierda cambias entre todos los dashboards que puedes ver.

- **Fila de filtros**: periodo (se aplica a todos los widgets sin periodo fijo), subcuenta o todas, Actualización automática (1/5/15/60 minutos), *Con periodo anterior*, recargar.
- **Edición**: arrastra los widgets por el asa, redimensiónalos en la esquina inferior derecha (cuadrícula de 12 columnas, los demás se desplazan), cambia el título directamente, ✕ lo elimina. Con el teclado: enfoca el asa, muévete con las teclas de flecha, redimensiona con Mayús. **+ Widget** trae un informe guardado o abre el constructor; el lápiz de un widget lo edita en el constructor (**Actualizar widget**).
- **Compartir**: solo yo, equipo de esta subcuenta o todos los administradores. Los dashboards compartidos son de solo lectura para los demás, y cada persona ve **solo las cifras de las subcuentas y áreas a las que tiene acceso ella misma**. Aquí también está **Como mi dashboard predeterminado**.
- **Modo TV**: pantalla completa para la pantalla de la oficina, se actualiza al menos cada minuto; Esc o ✕ lo termina.
- En el móvil, los widgets se apilan.

<a id="templates"></a>
### Plantillas

**Informes → Plantillas → Dashboard desde plantilla** crea con un clic:

- **Ventas**: valor del pipeline abierto, previsión de ingresos ponderada, tasa de éxito, velocidad de las oportunidades, valor del pipeline por etapa (embudo), previsión por etapa, ingresos ganados por mes, oportunidades por responsable.
- **Marketing**: nuevos leads, lead → oportunidad, envíos de formularios, tasa de apertura, leads por origen, leads por semana, rendimiento de las campañas, conversión de formularios.
- **Ingresos**: MRR, ingresos cobrados, facturas abiertas y vencidas, ingresos por mes y producto, facturas abiertas por cliente, MRR por intervalo.
- **Actividad**: llamadas, mensajes salientes, tareas completadas, tasa de respuesta, llamadas/mensajes/tareas por usuario, mapa de calor de los mensajes entrantes.
- **Citas**: citas, tasa de ausencias, de asistencia y de cancelación, citas por calendario y por semana, tasa de ausencias por calendario, mapa de calor.

<a id="schedules-report-by-e-mail"></a>
## Programaciones (informe por correo)

En un dashboard, **Por correo**: a diario, semanalmente (día de la semana) o mensualmente (día 1–28) a la hora elegida, hasta 20 direcciones. El correo contiene las medidas con el cambio respecto al periodo anterior y cada gráfico como una tabla con barras (sin imágenes, legible en cualquier programa de correo), además de un enlace al dashboard. Periodo por defecto: ayer / la semana pasada / el mes pasado. Se envía a través del envío de correo de la subcuenta (**Configuración → Correo y SMS**, SMTP); sin SMTP solo se registra. Las cifras se calculan con los permisos de la persona que creó la programación. **Informes → Programaciones**: vista previa, enviar ahora, editar, pausar, eliminar; allí también se muestra el resultado del último envío.

<a id="security--limits"></a>
## Seguridad y límites

- Cada consulta está restringida a las subcuentas del usuario (administradores: todas; accesos de cliente: las suyas; claves de API de una subcuenta: solo esa); los accesos de cliente necesitan el permiso *Dashboard* y el permiso del área correspondiente (p. ej. *Facturas y productos* para las fuentes de ingresos).
- Planes SaaS: las áreas que el plan de una subcuenta no incluye tampoco aparecen en sus informes.
- Todos los valores se pasan a la base de datos como parámetros, y los nombres de campo solo de la lista fija de la fuente. Como máximo 1000 grupos por informe, y una consulta se cancela a los 8 segundos (“Acota el periodo o el filtro”).

<a id="api--mcp"></a>
## API y MCP

REST bajo `/api/reports/*` (consulta [api.md](api.md)), herramientas MCP `ghl_run_report` (informe libre: fuente, medidas, agrupaciones, filtros, periodo, comparación, vista de agencia), `ghl_list_dashboards` y `ghl_get_dashboard` (todos los widgets con cifras, opcionalmente otro periodo).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
