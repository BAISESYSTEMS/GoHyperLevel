[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · **Español** · [Français](helpdesk.fr.md) · [Português](helpdesk.pt.md) · [Italiano](helpdesk.it.md) · [Türkçe](helpdesk.tr.md) · [Bahasa Indonesia](helpdesk.id.md) · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Servicio: tickets, SLA, base de conocimiento, encuestas y health score

La mesa de ayuda de HyperLevel, comparable a HubSpot Service Hub. El menú **Servicio** tiene *Tickets*, *Base de conocimiento* y *Encuestas*; los ajustes están en **Configuración → Servicio**. Permisos: área **Servicio** (los accesos de cliente necesitan la casilla “Servicio”); los ajustes del servicio pertenecen al área *Configuración* y los health scores a *Contactos*. En modo SaaS, el plan debe incluir el área “Servicio” (los planes existentes no la reciben automáticamente: márcala en Agencia → SaaS → Plan).

No hacen falta credenciales: las respuestas salen por el método de envío que esté configurado (Configuración → Correo y SMS, canales para WhatsApp); el correo → ticket funciona mediante un reenvío a una URL de webhook.

## Tickets

Un ticket tiene asunto, descripción, **estado** (una etapa de un pipeline de tickets), **prioridad** (baja, normal, alta, urgente), categoría, etiquetas, **asignado** (usuario) y **equipo/cola**, contacto (y un campo vacío `company_id` para un futuro objeto de empresa), **origen** (correo electrónico, chat, WhatsApp, SMS, formulario, portal, teléfono, manual, API, workflow), fecha límite, notas internas y un **historial** con mensajes del cliente, respuestas, notas, cambios de estado, prioridad y asignación, avisos de SLA y valoraciones.

**Pipelines:** el predeterminado es *Nuevo → En curso → Esperando al cliente → Resuelto → Cerrado*. En *Configuración → Servicio → Pipelines* puedes crear cuantos pipelines quieras con sus propias etapas; cada etapa tiene un significado (*Nuevo*, *Abierto*, *En espera*, *Resuelto*, *Cerrado*) y, opcionalmente, “Pausar SLA”.

**Vistas:** lista o kanban (arrastrar y soltar entre etapas), filtros por estado, prioridad, asignado (“Asignados a mí”, “Sin asignar”), equipo, categoría, origen, SLA (“vence pronto”, “incumplido”) y búsqueda (asunto, texto, contacto, `#number`). Los filtros se pueden guardar como **vista**, solo para ti o para el equipo. **Acciones masivas:** estado, prioridad, asignación, equipo, etiqueta, fusionar, eliminar.

**Fusionar:** los duplicados (p. ej. alguien escribió dos veces) en un solo ticket: el historial, las etiquetas y el contacto pasan al ticket de destino, y los demás se cierran y apuntan a él.

<a id="where-tickets-come-from"></a>
### De dónde vienen los tickets

| Vía | Cómo funciona |
| --- | --- |
| Conversaciones | Botón **Crear ticket** en la conversación: vincula la conversación y toma el último mensaje del cliente. Si ya existe un ticket, el botón te lleva a él. |
| Buzón de soporte | *Configuración → Servicio → Correo → ticket*: introduce la URL mostrada (`/hooks/<sub-account>/support-email?key=…`) como destino de un reenvío de correo (Cloudflare Email Workers, ImprovMX, Mailgun Routes …; JSON o formulario con `from`, `to`, `subject`, `text`/`html`). Cada correo se convierte en un ticket o acaba en el ticket abierto del remitente; si el servicio vuelve a enviar el mismo correo (mismo `Message-Id`), solo se acepta una vez. |
| Correos entrantes normales | misma página: “Ticket si coincide una regla” (a la dirección de soporte, el asunto contiene, dominio del remitente) o “cualquier correo”. Opcionalmente también los correos de la sincronización del buzón (IMAP), desde el momento en que la activas, sin correos antiguos. |
| Formularios | Formulario → Ajustes → **Crear un ticket por cada envío** (prioridad, categoría, equipo). Un campo “Asunto”/“Motivo” se convierte en el asunto y todas las respuestas en la descripción. |
| Portal de clientes | “Mis solicitudes” en el portal de miembros (ver más abajo). |
| Llamadas | Botón de ticket en la lista de llamadas, con la transcripción del buzón de voz y la llamada vinculada. |
| API / MCP / workflow | `POST /api/tickets`, `ghl_create_ticket`, acción de workflow **Crear ticket**. |

**Las respuestas en el ticket** salen por el envío normal (correo electrónico, SMS, chat en vivo, WhatsApp) al contacto, aparecen también en Conversaciones y llevan `[Ticket #123]` en el asunto en el caso del correo. Si el cliente responde (con este número, o por cualquier canal mientras haya un ticket abierto), el mensaje llega al ticket; *Esperando al cliente* y *Resuelto* vuelven entonces a *En curso*. Opcionalmente, HyperLevel envía un **acuse de recibo** (Configuración → Servicio → Respuestas).

**Respuestas predefinidas** con marcadores: `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (valor alternativo: `{{contact.first_name|du}}`). Mientras escribes, HyperLevel sugiere **artículos de ayuda** que encajen (un clic inserta el título y el enlace).

<a id="assignment"></a>
### Asignación

*Configuración → Servicio → Equipos y asignación*: **Manual**, **Round robin en el equipo predeterminado** o **por categoría** (regla categoría → equipo o persona; si no, round robin). Los equipos tienen miembros y reparten los tickets por turnos; en un ticket, “↻ Siguiente del equipo” elige a mano. **Carga de trabajo** (pestaña en Tickets): tickets abiertos, en espera, urgentes y vencidos por persona, los resueltos en los últimos 7 días y los que no tienen asignado.

<a id="slas"></a>
## SLA

Un objetivo por prioridad para la **primera respuesta** y la **resolución** (horas, 8 h = una jornada laboral). “Horario comercial” cuenta solo el horario de apertura de la subcuenta (en su zona horaria, sin festivos ni días de cierre), “las 24 horas” cuenta cada minuto. Predeterminado: urgente 1 h/1 día, alta 4 h/3 días, normal 1 día/5 días, baja 2/10 días. En una etapa con “Pausar SLA” (*Esperando al cliente*), el tiempo de resolución se detiene y después continúa con el tiempo restante. Si cambia la prioridad, se aplican los nuevos objetivos; si se reabre un ticket resuelto, el tiempo de resolución empieza de nuevo.

Los temporizadores aparecen en la lista, el kanban y el ticket (“Respuesta en 3 h”, amarillo “vence pronto” a partir del 75 % del tiempo, ajustable, rojo “vencido”). El reloj de fondo escribe el aviso y el incumplimiento en el historial, los notifica por push y activa los workflows **El SLA está a punto de vencer** y **SLA superado**. Escalado integrado (se puede desactivar): notificar al asignado por correo electrónico + push, subir la prioridad un nivel, pasar a un equipo. Más opciones mediante un workflow (plantilla “SLA superado: prioridad alta + avisar al equipo”): acción **Modificar / escalar ticket** (estado, prioridad “un nivel más alta”, equipo, asignado incl. round robin, nota, notificación) y **Notificar al equipo**.

**Disparadores de workflow:** ticket creado, estado del ticket modificado, ticket asignado, SLA a punto de vencer, SLA superado, la puntuación de salud ha bajado, con filtros (prioridad, categoría, pipeline, etapa, asignado, primera respuesta/resolución, color). Para que cada ticket inicie el workflow, marca “El contacto puede entrar varias veces” en el workflow. En el workflow, los datos del ticket están disponibles como `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}`, etc.

## Dashboard

*Tickets → Resumen*: tickets abiertos por estado, prioridad y asignado, los que no tienen asignado, SLA incumplido / a punto de vencer, **tasa de SLA** (primera respuesta y resolución, cumplidos frente a incumplidos), primera respuesta media y tiempo medio de resolución, tendencia (tickets abiertos por día, nuevos frente a resueltos), CSAT y NPS, para 7, 30 o 90 días.

<a id="knowledge-base--help-center"></a>
## Base de conocimiento y centro de ayuda

Categorías y artículos en Markdown (títulos, listas, enlaces, imágenes, avisos, código, enlaces de vídeo) con vista previa, borrador/publicado, etiquetas como términos de búsqueda, título/descripción SEO, `noindex`. Los borradores se pueden ver mediante un enlace de vista previa secreto.

Activas el **centro de ayuda** en *Configuración → Servicio → Portal y centro de ayuda* (dirección, título, saludo, color, SEO, aviso “¿No encuentras nada?”). Está en `https://<your-domain>/help/<address>`, en cada dominio de sitio web conectado de la subcuenta bajo `/help` (también en su `sitemap.xml`) y, opcionalmente, en un dominio propio (p. ej. `help.company.com`, registro CNAME/A que apunte al servidor). Los visitantes buscan (título, etiquetas, texto), navegan por categorías, valoran los artículos con “¿Te ha resultado útil?” (una vez por visitante y día) y llegan al portal de clientes con “Enviar una solicitud”. Cada página tiene título, descripción, canonical, etiquetas Open Graph y JSON-LD; `/help/<address>/sitemap.xml` lista todos los artículos. Las vistas y valoraciones aparecen en la lista de artículos.

Los artículos publicados pasan automáticamente al conocimiento del **asistente de IA** (sugerencias de respuesta, bot de chat); MCP busca con `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portal de clientes “Mis solicitudes”

En el portal de miembros (`/portal/<sub-account>/tickets`, enlace arriba y una tarjeta en la página de inicio): los clientes ven sus tickets con su estado (“Esperando tu respuesta”), leen las respuestas del equipo, responden y envían solicitudes nuevas (asunto, tema, mensaje). Nunca ven notas internas, asignaciones ni detalles de SLA. Pueden iniciar sesión los contactos con un ticket (o con un curso/comunidad); con “Cualquier contacto con correo puede iniciar sesión”, cualquier contacto conocido. Los formularios del portal están protegidos frente a páginas ajenas (origen + token).

<a id="satisfaction-csat--nps"></a>
## Satisfacción (CSAT) y NPS

**CSAT:** cuando un ticket se resuelve o se cierra, el contacto (opcionalmente con retraso) recibe un enlace firmado: por correo electrónico con cinco botones de caritas, si no por SMS. La página pide una puntuación de 1 a 5 y un comentario; solo cuenta enviarla (los escáneres de correo que abren enlaces no votan). El resultado se muestra en el ticket, en el contacto, en el dashboard y en *Encuestas → Satisfacción* (media, porcentaje de satisfechos, tasa de respuesta, distribución, comentarios). Evento `csat.received`. La encuesta sale una vez por ticket: se anota en el ticket antes de enviarla; si el ticket se reabre y se vuelve a resolver, no se envía una segunda (ni siquiera mientras la primera todavía está en camino). *Enviar encuesta* en el ticket la envía deliberadamente una vez más; un doble clic en ella se rechaza mientras está en camino. Una encuesta de satisfacción cuenta legalmente como publicidad: los contactos con “No molestar”, con un consentimiento retirado o sin consentimiento según el [filtro de envío](consent.md#the-send-gate) no la reciben (ni siquiera a mano), y el correo lleva el enlace de baja.

**NPS:** *Encuestas → Recomendación* → encuesta con una pregunta, canal (correo electrónico/SMS), audiencia (etiquetas o lista inteligente) y texto con `{{nps_link}}`. “Enviar” escribe en segundo plano a todos los contactos que coinciden (sin “No molestar”); “Enviar a contactos nuevos” escribe más adelante solo a los nuevos. Cada destinatario se reserva antes del envío, así que dos ejecuciones a la vez no lo contactan dos veces; un mensaje que estaba en curso durante un reinicio no se vuelve a enviar, sino que se cuenta como fallido (“Envío interrumpido”) pasados 30 minutos. Cada enlace es personal y está firmado; las respuestas (0–10 + motivo) se pueden cambiar. NPS = % de promotores (9–10) − % de detractores (0–6). Evento `nps.received`.

<a id="customer-health-score"></a>
## Health score del cliente

De 0 a 100 por contacto con un semáforo (verde desde 70, amarillo desde 40, ajustable) a partir de señales ponderadas: tickets abiertos, tickets vencidos (SLA), última valoración CSAT, último NPS, días desde la última actividad, facturas vencidas, estado de las oportunidades (ganadas/abiertas/perdidas en el último año) y participación en el correo electrónico (aperturas/clics en los últimos 90 días). Cada señal aporta de 0 a 100 puntos; las señales sin datos no cuentan. Los pesos, los umbrales y “ha bajado desde” están en *Configuración → Servicio → Health score*.

La puntuación se recalcula en cuanto ocurre algo relevante (ticket, valoración, pago, oportunidad, mensaje, apertura de correo) y, por lo demás, cada 12 horas en segundo plano. Aparece como **columna y filtro** en *Contactos* (también se puede guardar en listas inteligentes) y en la tarjeta **Servicio** de la página del contacto (con desglose, tickets y encuestas). Si el color cambia a peor o el valor baja al menos 15 puntos, se inicia el disparador **La puntuación de salud ha bajado** (`health_score.dropped` con `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Informes e importación

**Informes** (menú *Informes*): fuentes *Tickets* (estado/etapa, tipo de estado, prioridad, categoría, origen, asignado, equipo, pipeline, etiquetas, creado/primera respuesta/resuelto/cerrado el, tiempo de primera respuesta y de resolución en minutos, SLA incumplido —en conjunto, primera respuesta, resolución—, CSAT; métricas tasa de SLA, tasa de resolución, primera respuesta media, tiempo medio de resolución), *Satisfacción (CSAT)* (valoración, satisfecho sí/no, comentario, asignado; valoración media, porcentaje de satisfechos), *Recomendación (NPS)* (valoración, promotor/pasivo/detractor, encuesta; NPS) y *Puntuación de salud del cliente* (puntuación, semáforo, cambio), cada una con campos del contacto. Permisos: área *Servicio* (health score: *Contactos*).

**Importación de HubSpot** (*Configuración → Importación*, apartado “Tickets”): los tickets de HubSpot se convierten en tickets de HyperLevel: pipeline por nombre (si no, el primero), etapa por nombre o significado (“New” → Nuevo, “Waiting on contact” → Esperando al cliente, “Waiting on us” → En curso, “Closed” → Cerrado), prioridad LOW/MEDIUM/HIGH/URGENT → baja/normal/alta/urgente, responsable y contacto como en el resto de la importación, fecha de creación original. Una segunda ejecución actualiza en lugar de duplicar (ID de HubSpot en el ticket). Los tickets importados no reciben plazos de SLA y no activan workflows.

<a id="api-mcp--events"></a>
## API, MCP y eventos

Endpoints: [docs/api.md](api.md#service-helpdesk). Herramientas MCP: `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Eventos (webhooks y workflows, todos con `ticketId` y `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, `contactId` si hay un contacto adjunto): `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Además `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Para desarrolladores

Módulos: `server/modules/tickets.ts` (tablas, tickets, pipelines, equipos, vistas, respuestas predefinidas, ajustes, correo → ticket, formularios, acciones de workflow, MCP), `helpdesk-sla.ts` (reloj de SLA, escalado, dashboard, carga de trabajo), `knowledge-base.ts` (artículos, centro de ayuda, búsqueda, conocimiento de IA), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (mediante `app.services.portalKit`). Lógica compartida: `server/services/tickets.ts` (crear/cambiar/responder/fusionar, enrutamiento de entrada), bloques puros en `services/helpdesk.ts`, `services/helpdesk-sla.ts` (cálculo del horario comercial) y `services/health-score.ts`. Otros módulos pueden crear tickets mediante `app.services.helpdesk.createTicket/updateTicket`, las importaciones pasan por `app.services.ticketsImport` (idempotente por `external_source` + `external_id`); `helpdesk-reports.ts` registra las fuentes de informes; el nuevo conocimiento para el asistente de IA entra mediante `app.services.aiKnowledge`.
