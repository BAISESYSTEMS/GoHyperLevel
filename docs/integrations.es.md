[English](integrations.md) · [Deutsch](integrations.de.md) · **Español** · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Integraciones: Zapier, Make, n8n, REST hooks, webhooks entrantes, migración desde HubSpot, Lexware Office/sevDesk

Todo lo que los usuarios de HubSpot conocen de «Apps & integrations», autoalojado y sin marketplace. Resumen con estado en vivo:

- **Agencia → Integraciones → Catálogo**: todas las integraciones incluidas (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, perfil de Google, Todoist, Postiz, OpenShorts (estudio de vídeo), Norman, Supabase, Anthropic, cuentas publicitarias, SMTP/IMAP, MCP) más Zapier, Make, n8n, REST hooks, webhooks entrantes y las migraciones desde HubSpot/GHL (Migración), con búsqueda, categorías, estado (configurada / incompleta / abierta / lista para usar) e instrucciones. Las integraciones por subcuenta muestran «x de y subcuentas configuradas». Las tarjetas de ajustes anteriores están en **Configuración**. Los módulos añaden sus propias entradas, incluida una sonda de estado, mediante `app.services.catalogExtra` (p. ej. el estudio de vídeo).
- **Subcuenta → Apps**: el mismo catálogo para la subcuenta actual. Los accesos de clientes ven los ajustes de la agencia solo como «Configurado por la agencia». Debajo de las integraciones incluidas aparecen las apps coincidentes de **Composio** (más de 250 apps con inicio de sesión gestionado); además de las pestañas *Apps de Composio*, *Eventos de apps*, *IA y MCP* y *Conexiones directas* (Slack/Discord, Notion, Google Sheets); consulta [docs/connectors.md](connectors.md).

El estado procede de los endpoints de estado existentes (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …); no se llama a ninguna API externa. API: `GET /api/integrations/catalog` (subcuenta), `GET /api/agency/integrations/catalog` (solo administradores).

## REST hooks

Disparadores instantáneos para herramientas de automatización que siguen el patrón REST hook (como es habitual en Zapier): la herramienta registra una URL de destino para un disparador y HyperLevel envía allí cada evento coincidente con un `POST`.

| Endpoint | Finalidad |
| --- | --- |
| `GET /api/hooks/me` | Probar la conexión (nombre/ID de la subcuenta) |
| `GET /api/hooks/triggers` | Disparadores con filtros |
| `GET /api/hooks/triggers/:key/sample` | Datos de ejemplo: los tres últimos eventos reales de los últimos 30 días; si no, una plantilla (el borrado RGPD de un contacto elimina sus ejemplos y entregas) |
| `POST /api/hooks` | Suscribirse: `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` también sirven) → suscripción con `id` y `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Listar, pausar/reanudar (`{status: active\|paused}`), cambiar filtros, darse de baja |
| `POST /api/hooks/:id/test` | Entregar un ejemplo de inmediato |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Registro de entregas (30 días), detalles con carga útil/respuesta, reenvío |

**Disparadores** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (filtro `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (propias, de Google y de [otras plataformas](reputation.md); campo `source`), `any` (todos los eventos, opcionalmente `events: [...]`).

**Carga útil**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}`; `id` es el mismo para cada evento (para deduplicar), `contact` es el contacto completo, `data` los datos en bruto (p. ej. `data.opportunity`, `data.appointment`, `data.invoice`).

**Entrega**: cabecera `x-pghl-signature = sha256(secret + body)` (como en los webhooks salientes), más `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = entregado. Los errores de red, los tiempos de espera agotados (10 s), 408, 429 y 5xx se reintentan: tras 1 min, 5 min, 30 min, 2 h y 6 h (máx. 6 intentos). Los demás 4xx son definitivos. **410 Gone** tres veces seguidas → la suscripción se desactiva (reactívala en la lista). Los destinos en redes internas están bloqueados.

**Acciones** (`POST /api/hooks/actions/<action>`, se ejecutan internamente a través de la API REST normal con los mismos permisos, comprobaciones y registro): `create_contact`, `update_contact` (por `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/etapa por ID **o nombre**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` en euros netos o `price_cents`). Si un contacto no se conoce por correo/teléfono, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` y `create_invoice_draft` lo crean. **Búsquedas**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (máx. 10 cada una).

Inicio de sesión: clave de subcuenta (`pghl_…`, Configuración → API y webhooks) o clave de agencia (`pghla_…`) más `x-location-id`. En la interfaz, **Configuración → API y webhooks** muestra las suscripciones (origen Zapier/Make/n8n/API, estado, última respuesta) y el registro de entregas.

## Zapier

En el repositorio hay una app privada lista para usar: `integrations/zapier/` (Zapier Platform CLI). Tú decides si la subes:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Conexión en Zapier: dirección (p. ej. `https://crm.example.com`), clave de API y, para las claves de agencia, el ID de la subcuenta. Incluido: los 17 disparadores como disparadores instantáneos, las 10 acciones, «Find contact (or create)», «Find opportunity» y listas desplegables de pipelines, etapas, etiquetas, formularios, calendarios y productos. Detalles: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Una app personalizada como JSON en `integrations/make/` (base, conexión, webhook dedicado con attach/detach, disparador instantáneo, acciones, búsquedas, RPC). Créala en Make en **Custom Apps** y pega las secciones: [integrations/make/README.md](../integrations/make/README.md).

## n8n

Plantillas importables en `integrations/n8n/` (solo nodos webhook, HTTP request y disparador manual): crear una suscripción, recibir eventos, formulario → oportunidad, oportunidad ganada → borrador de factura, lead desde fuera, llamada perdida → devolver la llamada. Acceso en n8n: autenticación por cabecera «HyperLevel API» con `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhooks entrantes

Disparador de workflow **«Webhook recibido (con asignación de campos)»** (`webhook.received`), para herramientas que solo pueden «enviar un webhook a una URL» (tiendas, Typeform, Calendly, tus propios sitios web):

- Cada workflow con este disparador recibe una URL secreta `https://<domain>/hooks/in/<token>` (cópiala en el disparador; «URL nueva» invalida la anterior).
- Las últimas cinco solicitudes se guardan como **datos de prueba** (30 días como máximo); «Esperar datos de prueba» muestra enseguida los nuevos. En **modo de prueba** la solicitud solo se guarda, el workflow no se inicia. Si el workflow no está activo, la URL responde con 409 (los datos de prueba se siguen guardando). El borrado RGPD de un contacto elimina los datos de prueba que contienen su dirección de correo o teléfono.
- **Asignación de campos**: ruta en el JSON (`customer.email`, `items.0.sku`, `order[0].id`) → campo del contacto, campo personalizado (`custom.<key>`), etiquetas o «No molestar»; «Asignar automáticamente» sugiere campos por nombre, «Vista previa» muestra el resultado sin guardar. Sin asignación, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … y `tags` se leen directamente (o de `contact`). Además, etiquetas fijas por workflow.
- El contacto se crea o se fusiona por correo/teléfono y después se inicia el workflow; en el workflow, todo el JSON está disponible como `{{webhook.…}}`.
- **Firma opcional**: «Exigir firma» genera un secreto (visible una vez, guardado cifrado). Entonces cada solicitud debe llevar `X-Signature-256: sha256=<HMAC-SHA256 del cuerpo en bruto, hex>` (también `X-Hub-Signature-256`, `X-Pghl-Hmac`; Base64 también sirve); de lo contrario, 401.
- **Límite** por URL: por defecto 60 solicitudes por minuto (1–600); por encima, 429.
- **Reintentos**: si el remitente incluye un ID de entrega (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), la misma entrega inicia el workflow una sola vez (durante 7 días); el reintento recibe `{ok: true, duplicate: true}`. Sin ID, cada solicitud cuenta.

API (inicio de sesión o clave): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` lo desactiva), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. El disparador clásico «Webhook entrante» (`/hooks/workflow/:id?key=`) reconoce los reintentos por los mismos ID de entrega y rechaza con 400 las solicitudes sin correo, teléfono ni nombre (antes se creaban contactos vacíos).

<a id="hubspot-import"></a>
## Importación desde HubSpot

**Configuración → Importar → Migrar desde HubSpot** trae una cuenta de HubSpot a la subcuenta actual.

1. En HubSpot: Settings → Integrations → **Private Apps** → «Create a private app». Ámbitos (lectura): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Introduce el token (`pat-…`): se comprueba (`/account-info/v3/details`), se guarda **cifrado** y no se vuelve a mostrar; «Desconectar» lo elimina.
3. Elige las partes y ejecuta una **simulación**: recuento por área en HubSpot, ya importados, nuevos.
4. **Iniciar importación**: se ejecuta en segundo plano con progreso por paso y un registro; «Pausar» y «Reanudar» (también tras errores o un reinicio del servidor: continúa en la posición guardada).

| HubSpot | HyperLevel |
| --- | --- |
| Owner (propietario) | Usuario con el mismo correo (para «asignado a» en contactos, oportunidades y tareas); sin coincidencia: una nota en el registro |
| Propiedades de contacto | campos personalizados (todos los que creaste tú, más cargo, etapa del ciclo de vida, estado del lead, sector, estado/provincia, teléfono móvil); los valores de selección como texto sin formato |
| Contactos | contactos (nombre, correo, teléfono/móvil, empresa, dirección, sitio web, cumpleaños, fecha de creación, origen «HubSpot»); los contactos existentes con el mismo correo se fusionan |
| Empresas | módulo de empresas, si está instalado (`app.services.companies`); si no, el nombre de la empresa en el campo «Empresa» del contacto |
| Pipelines de oportunidades + etapas | pipelines con las mismas etapas (las etapas propias que añadas después se conservan) |
| Oportunidades | oportunidades (valor, etapa, ganada/perdida según la etapa, responsable); las oportunidades sin contacto se cuentan y se omiten |
| Notas | notas en el contacto (HTML → texto, fecha original) |
| Tareas | tareas (hecha/abierta, fecha de vencimiento, responsable) |
| Llamadas, correos, reuniones | actividades en la cronología del contacto (`hubspot.call` etc., fecha original) |
| Tickets | módulo de mesa de ayuda, si está instalado (`app.services.ticketsImport`); si no, se omiten con una nota |
| Listas de contactos | etiquetas con el nombre de la lista |

Se puede ejecutar varias veces: cada ID de HubSpot se recuerda (`hubspot_ids`), una segunda ejecución actualiza en lugar de duplicar. Los contactos importados no disparan workflows ni webhooks. Límites de HubSpot: una breve pausa entre llamadas; ante un 429 se espera `Retry-After` (si no, 1 s, 2 s, 4 s … hasta 30 s, máx. 6 intentos), igual con 5xx; después la ejecución se interrumpe y se puede reanudar. Si falta el ámbito de una parte (403), esa parte se omite con una nota.

API (solo con sesión iniciada en la interfaz): `GET /api/import/hubspot` (conexión sin token, partes, última simulación e importación), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (partes: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Para módulos de empresas/mesa de ayuda** (un hook para que la importación los use): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (como alternativa, `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) y `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office y sevDesk: sincronización en vivo

HyperLevel emite la factura (número sin huecos, documento finalizado, PDF y XRechnung) y tu software de contabilidad recibe automáticamente una copia. Antes solo existía la importación puntual de [Migración](umzug.md) y el vínculo manual (`ghl_link_invoice`).

**Dónde:** subcuenta → **Apps → Contabilidad** (también en el catálogo de integraciones como *Lexware Office (sincronización en vivo)* / *sevDesk (sincronización en vivo)*). Un programa por subcuenta.

**Conectar:**

| Programa | Qué introduces | Dónde lo obtienes |
| --- | --- | --- |
| Lexware Office (antes lexoffice) | Clave de API de la Public API | Lexware Office → *Settings → Extensions → Public API* (en alemán: Einstellungen → Erweiterungen → Public API) → crear una clave (se requiere un plan con acceso a la API) |
| sevDesk | Token de API | sevDesk → *Settings → Users* (en alemán: Einstellungen → Benutzer) → tu usuario → *API token* |

La clave se guarda cifrada (AES-256-GCM con la clave del servidor) y nunca se devuelve al navegador: la página solo muestra `…abcd`. **Probar conexión** llama a `GET /v1/profile` (Lexware) o `GET /SevUser` (sevDesk; el primer usuario pasa a ser la persona de contacto en las facturas de sevDesk si no estableces otra).

**Qué ocurre:**

1. Una factura o nota de crédito se **finaliza** (a mano, al pagar, con una factura de anulación, mediante Stripe, desde un presupuesto): el evento `invoice.finalised` la pone en la cola. Un trabajo por documento y programa: un evento repetido, una transferencia manual o un cambio posterior nunca crean un segundo trabajo.
2. El **cliente** se busca o se crea en el programa: primero mediante el vínculo guardado, luego mediante el número de cliente de un campo personalizado del contacto (clave por defecto `customer_number`; la importación de Migración lo rellena), después mediante la dirección de correo y, si no, como cliente nuevo (empresa con persona de contacto, o persona; dirección de facturación, correo, teléfono, NIF-IVA). En Lexware se puede usar en su lugar el *cliente colectivo*.
3. El **documento**:
   - **Lexware Office:** un justificante emitido (`POST /v1/vouchers`, tipo `salesinvoice` / `salescreditnote`) con el número de HyperLevel como número de justificante, fecha de factura, de servicio y de vencimiento, una partida por tipo de impuesto (neto, impuesto, tipo, categoría de contabilización; por defecto *Ingresos* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), tras lo cual se adjunta el PDF de HyperLevel (`POST /v1/vouchers/{id}/files`). Lexware contabiliza el justificante pero no emite una segunda factura. Una factura final se contabiliza sin las facturas de anticipo deducidas, que ya se contabilizaron individualmente.
   - **sevDesk:** una factura (`POST /Invoice/Factory/saveInvoice`) con el número de HyperLevel, todas las partidas (precios netos, tipo de impuesto, unidad), la regla fiscal según el tratamiento fiscal de HyperLevel (tributación estándar → 1, exportación → 2, entrega intracomunitaria → 3, exento § 4 → 4, inversión del sujeto pasivo → 5, pequeña empresa § 19 → 11; también se envía el antiguo `taxType`), tipo de factura `RE`/`TR`/`ER`, y después *marcada como enviada* (`PUT /Invoice/{id}/sendBy` con `VPDF`; no se envía ningún correo). Las notas de crédito y las facturas de anulación pasan a ser notas de crédito de sevDesk (`POST /CreditNote/Factory/saveCreditNote`) con el número de HyperLevel.
4. El ID en el programa se guarda en **`invoice_links`** (proveedor `lexware` / `sevdesk`): la lista de facturas muestra la insignia y `ghl_list_invoices` lo devuelve.
5. Cada dos horas (y con **Sincronizar pagos**), HyperLevel pide al programa las **facturas vinculadas abiertas** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Todo lo que haya entrado allí por encima de lo que HyperLevel conoce se registra por la vía normal de pagos (`recordPayment`, origen `lexware` / `sevdesk`, fecha del programa): la factura pasa a *pagada* o *pagada parcialmente*, `invoice.paid` inicia workflows, la contabilidad y, si está activada, la conversión offline de Google Ads.

**Nunca dos veces:** además del único trabajo por documento, el ID en el programa se guarda en cuanto existe (y el trabajo recuerda hasta dónde llegó: creado, PDF adjuntado, marcado como enviado); un nuevo intento continúa desde ahí en lugar de empezar de nuevo. Antes de crear nada, HyperLevel busca en el programa un documento con el mismo número (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) y lo vincula en su lugar; eso cubre también una ejecución interrumpida entre «creado» y «guardado». Una factura que ya está vinculada a otro proveedor (p. ej. Norman) se omite.

**Límites y errores:** Lexware permite dos solicitudes por segundo y clave; HyperLevel marca el ritmo de cada llamada de una clave en consecuencia (sevDesk: cuatro por segundo). Ante un `429` se espera `Retry-After`; los `5xx` y las conexiones caídas se reintentan tres veces con una espera dentro de una misma ejecución; después sigue un nuevo intento a 1 min, 5 min, 15 min, 1 h, 3 h, 6 h y 12 h, y luego el trabajo se detiene. Una clave rechazada (`401/403`) o un documento rechazado por el programa (`400/406/422`) lo detiene de inmediato. Todo queda en el **registro** de la página; los trabajos detenidos tienen **Reintentar**, y la entrada del catálogo se pone amarilla mientras un trabajo esté fallando.

**Facturas anteriores:** **Transferir facturas anteriores** pone en cola las facturas finalizadas a partir de una fecha que todavía no están vinculadas a ningún sitio (200 por clic).

**Opciones (asignación):** coincidencia de clientes (buscar o crear / cliente colectivo de Lexware), campo personalizado con el número de cliente, notas de crédito activadas/desactivadas, conciliación de pagos activada/desactivada; Lexware: adjuntar PDF, categoría de contabilización; sevDesk: marcar como enviada, persona de contacto (ID de SevUser), ID de unidad. Desactivar *Transferir automáticamente* pausa la sincronización sin olvidar la clave.

**No incluido (todavía):** los pagos registrados en HyperLevel no van al programa (contabilízalos allí o deja que lo haga la importación bancaria); un descuento por pronto pago deducido en el programa deja el resto abierto en HyperLevel; los cambios o eliminaciones en el programa no vuelven; un programa por subcuenta. La integración sigue la documentación pública de la API de ambos programas y se prueba contra simulaciones; comprueba primero una factura, una nota de crédito y un pago con una cuenta real (especialmente la búsqueda de correo de sevDesk `GET /CommunicationWay`, los campos de la nota de crédito y las categorías de contabilización de Lexware para ventas con inversión del sujeto pasivo / exentas).

API (subcuenta, área *Configuración*): `GET /api/books-sync` (proveedor, opciones, estado, contadores; sin clave), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Código: `server/modules/books-sync.ts` (cola, hooks, rutas), `server/services/books-sync-model.ts` (cargas útiles, ritmo, esperas), `server/services/books-sync-http.ts` (clientes; hooks de prueba `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI y referencia de la API

- `GET /api/openapi.json`: OpenAPI 3.1 de la API REST pública y de los REST hooks (incluida una sección `webhooks` para las entregas), p. ej. para Postman, Insomnia, n8n o generadores de código.
- `GET /api/docs.html`: referencia como página web, renderizada por nosotros (sin CDN, sin script). `/api/docs` en sí ya es la API de documentos de los proyectos, de ahí el `.html`.

Ambos se generan a partir de un catálogo de rutas escrito a mano (`server/services/openapi.ts`); una prueba comprueba que cada ruta documentada existe en el enrutador.
