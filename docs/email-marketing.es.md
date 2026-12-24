[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · **Español** · [Français](email-marketing.fr.md) · [Português](email-marketing.pt.md) · [Italiano](email-marketing.it.md) · [Türkçe](email-marketing.tr.md) · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# Marketing por correo: pruebas, segmentos, plantillas y entregabilidad

Campañas con la profundidad de Klaviyo, ActiveCampaign o Brevo, sin servicios adicionales. Todo está en **Campañas**: la pestaña *Campañas* (con prueba A/B, recordatorio y hora de envío en el borrador), *Segmentos*, *Galería de plantillas*, *Plantillas*, *Entregabilidad* y *Enlaces disparadores*. Las páginas se cargan por separado, de modo que el resto de la app no crece.

- [Modo sencillo](#simple-mode)
- [Pruebas A/B](#ab-tests)
- [Recordatorio a quienes no abrieron](#reminder-to-non-openers)
- [Enviar a la mejor hora](#send-at-the-best-time)
- [Segmentos por comportamiento](#segments-by-behavior)
- [Campañas de WhatsApp con plantillas](#whatsapp-campaigns-with-templates)
- [Carrito abandonado](#abandoned-cart)
- [Galería de plantillas](#template-gallery)
- [Entregabilidad](#deliverability)
- [Centro de preferencias en el pie](#preference-center-in-the-footer)
- [API REST y MCP](#rest-api-and-mcp)
- [Para desarrolladores](#for-developers)

<a id="simple-mode"></a>
## Modo sencillo

En el [modo sencillo](theming.md#einfach-modus), el borrador de la campaña muestra solo nombre, canal, asunto, contenido, lista inteligente, etiquetas, prueba y envío. Tras **Más campos** encuentras: nombre del remitente y *El texto es HTML*, segmento, así como «Con alguna de estas etiquetas»/«Sin etiquetas», **Prueba A/B y recordatorio a quienes no abrieron** y **Hora de envío por contacto y velocidad**. Cada área se abre sola en cuanto se ajusta algo en ella. En el diseñador de correos, los colores, el espaciado, la alineación y el aspecto de los botones de un bloque, una sección y de todo el correo están en **Apariencia** (abierta en cuanto algo difiere del valor predeterminado). El modo profesional lo muestra todo como antes.

<a id="ab-tests"></a>
## Pruebas A/B

En el borrador de una **campaña de correo** → tarjeta **Prueba A/B** → *Probar asunto o contenido*.

| Ajuste | Significado |
| --- | --- |
| Variantes | A (original) y de 1 a 3 más. Cada variante tiene un **asunto**, opcionalmente un **nombre de remitente** (la dirección sigue siendo la misma) y opcionalmente **su propio contenido** (en el diseñador de correos; *Diseñar contenido propio* parte de una copia del original). Una variante tiene que diferir del original en algo. |
| Grupo de prueba | Del 5 al 50 % de los destinatarios (por defecto 20 %), repartido a partes iguales entre las variantes. Los grupos son aleatorios pero repetibles (el mismo borrador da el mismo reparto). Cada variante necesita al menos 2 destinatarios; de lo contrario, la campaña se envía a todos sin prueba (el motivo se muestra en el resultado). |
| Ganador por | **Aperturas** (personas), **clics** o **ingresos** (facturas pagadas del contacto en los 14 días posteriores al correo). La comparación es por destinatario, no el recuento bruto. Las aperturas automáticas (Apple Mail, el proxy de imágenes de Gmail, escáneres) nunca cuentan. |
| Tiempo de espera | De 1 hora a 14 días (por defecto 24 horas). |

**Flujo:** al enviar, los correos de prueba van al grupo de prueba y todos los demás destinatarios esperan (estado *esperando al ganador*, la campaña muestra *Prueba A/B en curso*). Pasado el tiempo de espera, el servidor determina el ganador y lo envía a todos los que esperaban. En caso de empate decide la siguiente medida (clics y, después, aperturas), luego la letra menor; sin ni un solo evento, se envía el original.

**Resultado:** en la campaña, la tarjeta *Prueba A/B: resultado* muestra, por cada variante, enviados, abiertos, clics, compradores, ingresos y una valoración frente al original («claramente mejor», «sin diferencia clara», «demasiado pronto», probabilidad de ser mejor). Mientras la prueba espera, puedes **determinar el ganador de inmediato** (automáticamente, o fijar una variante con «Enviar B»). Después, la decisión es definitiva. En el borrador, *Probar* envía una variante concreta a un contacto de prueba si quieres.

<a id="reminder-to-non-openers"></a>
## Recordatorio a quienes no abrieron

Tarjeta **Recordatorio a quienes no abrieron** en el borrador (o más tarde, en una campaña en curso o enviada): nuevo **asunto**, tiempo (de 1 hora a 30 días, por defecto 72 horas tras terminar el envío), opcionalmente un nombre de remitente distinto.

- Se recuerda a quienes recibieron el correo y **no lo abrieron ni hicieron clic como persona**. Un programa de correo que carga imágenes en segundo plano no cuenta como apertura, de modo que a estos lectores no se les omite por error.
- El recordatorio se convierte en una campaña propia (marcada como *Recordatorio* en la lista). Se envía una sola vez y no vuelve a recordar. A quien se haya dado de baja entretanto, haya activado «No molestar» o haya retirado el consentimiento se le omite, como en cualquier campaña.
- En una campaña que ha terminado de enviarse también hay **Enviar ahora a quienes no abrieron**. Sin personas que no abrieron, no se crea ningún recordatorio (el motivo se muestra en la tarjeta).

<a id="send-at-the-best-time"></a>
## Enviar a la mejor hora

En *Envío* → **Hora de envío** → *A la mejor hora para cada contacto*. Dentro de las 24 horas, cada contacto recibe el correo en la hora en que suele abrir correos.

- La base son las **aperturas de personas** (tabla `email_events`, sin aperturas automáticas) de los últimos meses: por contacto, una distribución horaria en la zona horaria del proyecto, suavizada con las horas vecinas (una sola apertura a las 3 de la madrugada no crea una mejor hora).
- **Alternativa:** los contactos sin datos propios reciben la hora más popular de todo el proyecto y, si no hay ningún dato, la *hora de envío predeterminada* (*Entregabilidad → Configuración*, por defecto las 10:00).
- El envío se reparte con un desfase fijo de minutos que difiere por contacto (sin avalancha a la hora en punto). Quien ya está en su hora recibe el correo de inmediato; todos los demás, en la siguiente hora que corresponda, como máximo a las 24 horas. La hora se calcula una vez al inicio (en las pruebas A/B, cuando se envía el ganador).
- *Mostrar distribución* muestra de antemano cuántos destinatarios caen en cada hora y cuántos datos hay. Los cambios de horario de verano se tienen en cuenta por mes; a mitad de mes una hora puede desajustarse.
- Se puede combinar con la programación (*Programado para*) y con el plan de calentamiento.

<a id="segments-by-behavior"></a>
## Segmentos por comportamiento

**Campañas → Segmentos** (REST: `/api/segments`). Un segmento es una audiencia guardada formada por **condiciones**, combinadas con *todas* (AND) o *al menos una* (OR); los grupos se pueden anidar hasta 4 niveles (como máximo 60 condiciones), y cada condición y cada grupo se puede invertir con *no*. En la parte inferior, el segmento muestra **en vivo** cuántos contactos coinciden, con ejemplos.

| Condición | Ejemplo |
| --- | --- |
| Comportamiento con el correo | ha abierto / ha hecho clic / no ha abierto / ha recibido: cualquier campaña o una concreta, en los últimos N días |
| Compra | ha comprado (un producto concreto) / no ha comprado, en los últimos N días |
| Página visitada | la página de entrada de una visita contiene `/preise`, en los últimos N días (del seguimiento de visitantes de la [atribución](growth.md): funnels, sitios web, enlaces con UTM) |
| Formulario | ha enviado / no ha enviado un formulario concreto |
| Etiqueta, campo del contacto | etiqueta presente; el campo es / contiene / empieza por / está vacío / es mayor que / es anterior a una fecha …, también campos personalizados |
| Consentimiento | existe / falta consentimiento para correo, SMS o WhatsApp (el veredicto de la puerta de envío) |
| Última actividad, creación | dentro de los últimos / hace más de N días; nunca activo |
| Interés en los correos | activo en los últimos N días / nunca abre aunque hayan llegado al menos X correos |
| Comprobación de dirección, No molestar | la dirección es válida / de riesgo / no válida / sin comprobar; tiene «No molestar» |
| Otro segmento | es miembro de otro segmento guardado |

**Inicios rápidos** en el cuadro de diálogo: *Hizo clic pero no compró*, *Sin abrir desde hace tiempo*, *Nuevos en la lista*, *Visitó la página de precios, no compró*, *Lectores activos*.

**Cómo usarlos:**
- **En campañas:** tarjeta *Destinatarios* → *Segmento (comportamiento)*. El segmento se combina con etiquetas y lista inteligente (tiene que cumplirse todo). La puerta de envío se aplica como siempre: el consentimiento, «No molestar» y la comprobación de dirección siguen yendo primero.
- **En workflows:** disparadores **El contacto entra en un segmento** y **… lo abandona** (`segment.entered`, `segment.left`). Para ello, activa *Observar entradas y salidas* en el segmento; la pertenencia se recalcula cada 5 minutos. Al activarlo (y tras cambiar la definición), los miembros de hoy solo se anotan y no disparan nada.
- *Iniciar campaña* crea de inmediato un borrador a partir del segmento; *Ver contactos* lista los miembros.

Un segmento no se puede eliminar mientras lo use un borrador, una campaña programada o en curso, un workflow activo u otro segmento. Si aun así se elimina, una campaña que lo use no llega a nadie (nunca a todos).

<a id="whatsapp-campaigns-with-templates"></a>
## Campañas de WhatsApp con plantillas

Canal **WhatsApp** en la campaña. Lo que se envía es una **plantilla aprobada** por Meta (la conexión y las plantillas vienen de *Configuración → Canales*, consulta [meta-channels.md](meta-channels.md)). Los valores de los marcadores de posición de la plantilla pueden contener campos de combinación (`{{contact.first_name|du}}`).

- El servidor lee la **categoría** de Meta; nunca viene del navegador. Las plantillas de **marketing** son publicidad: solo los contactos con **consentimiento de WhatsApp** válido reciben el mensaje (la [puerta de envío](consent.md)). Las **plantillas de servicio (Utility)** no necesitan consentimiento publicitario; no obstante, «No molestar» y los números que faltan siguen excluidos. Las **plantillas de código de un solo uso (Authentication)** no se pueden enviar como campaña.
- Las plantillas ausentes o no aprobadas, los marcadores de posición sin rellenar y la falta de conexión se rechazan antes del envío con un mensaje claro. El recuento de destinatarios muestra cuántos se omiten por falta de consentimiento.
- La velocidad, la programación y los segmentos se aplican como en el correo; la prueba A/B, el recordatorio y la hora de envío existen solo para el correo.

<a id="abandoned-cart"></a>
## Carrito abandonado

Disparador **Pago abandonado (carrito abandonado)** (`checkout.abandoned`) y la plantilla de workflow **Serie de carrito abandonado** (*Automatizaciones → Nuevo workflow*).

- Stripe notifica `checkout.session.expired` cuando una página de pago sin pagar caduca tras 24 horas. **Activa este evento en el webhook de Stripe** (consulta [stripe.md](stripe.md)). Solo se consideran las compras de productos de este proyecto, no los enlaces de factura.
- El contacto se reconoce por su dirección de correo (del pago o del enlace de compra). Las direcciones desconocidas crean un contacto solo si *Entregabilidad → Configuración → Carrito abandonado* lo permite; por defecto: no. A quien haya comprado el producto entretanto no se le envía nada.
- La **tienda online** ([store.md](store.md#abandoned-carts)) también notifica `checkout.abandoned`: un carrito con una dirección de correo y sin pedido pagado tras el tiempo establecido (por defecto 60 minutos). `{{event.recovery_url}}` lleva entonces al pago con el carrito, `{{event.source}}` es `store`.
- El contacto recibe la etiqueta `warenkorbabbruch` (la compra la vuelve a quitar). El evento contiene `{{event.product_name}}`, `{{event.recovery_url}}` (enlace a la página de compra), `{{event.amount_cents}}` y `{{event.currency}}`.
- La plantilla envía tres correos de la galería de plantillas (E-commerce: *Warenkorb: du hast etwas vergessen* («Carrito: has olvidado algo»), *noch unsicher?* («¿aún no lo tienes claro?»), *letzte Erinnerung* («último recordatorio»)) a los 0, 2 y 5 días. Tras cada espera, un objetivo comprueba si la etiqueta sigue ahí; quien haya comprado entretanto sale de la serie. Los correos publicitarios necesitan también aquí un consentimiento válido.

<a id="template-gallery"></a>
## Galería de plantillas

**Campañas → Galería de plantillas**: 60 plantillas alemanas listas para usar y responsivas en 13 categorías: Newsletter, Oferta y descuento, Bienvenida, Evento e invitación, Webinar, Curso y formación, Factura y pago, Festivos y temporadas, B2B y ventas, Coach y consultoría, Oficios y servicios, E-commerce, Opiniones y reactivación.

- **Búsqueda** por nombre, descripción y palabras clave (tolerante con las diéresis: «gruesse» encuentra «Grüße»); los números de las categorías pertenecen a la búsqueda.
- Un clic abre la **vista previa** (ordenador y smartphone, con datos de ejemplo). *Crear una campaña nueva con ella* o *Guardar como plantilla propia* (aparece en *Plantillas*). En el borrador de la campaña, *Elegir de la galería* lleva la plantilla a la campaña actual (opcionalmente con el asunto de la plantilla).
- Las plantillas son diseños totalmente normales del [diseñador de correos](email-builder.md): puedes cambiarlo todo después. Tienen texto de vista previa, un pie con dirección y enlace de baja, contraste suficiente y áreas táctiles grandes. En la plantilla se indica *Sie* / *du* (trato formal/informal) y *Service* (factura, pedido: no es publicidad).

<a id="deliverability"></a>
## Entregabilidad

**Campañas → Entregabilidad** (la comprobación de SPF, DKIM y DMARC del dominio remitente está en [deliverability.md](deliverability.md)).

**Reputación.** Tasa de rebotes, quejas y bajas de los correos de campaña: en conjunto, **por campaña, por dominio de destinatario y por semana** (de 30 días a 1 año):

| Valor | Aviso desde | Crítico desde |
| --- | --- | --- |
| Rebotes | 2 % | 5 % |
| Quejas de spam | 0,1 % | 0,3 % |
| Bajas | 0,5 % | 1 % |

Por debajo de 100 correos enviados, las tasas apenas son significativas («pocos datos»); solo varias quejas avisan pronto. Cada aviso dice qué hacer. Las bajas se atribuyen al último correo de campaña que recibió el contacto en los 7 días anteriores. El aviso aparece también en la campaña y en la ventana de envío.

**Plan de calentamiento.** Los dominios remitentes nuevos necesitan tiempo. El plan (*Suave*, unas 6 semanas desde 20 correos/día; *Estándar*, unas 4 semanas desde 50; *Rápido*, unas 2,5 semanas desde 100) limita los **correos de campaña por día** y sube el límite a diario hasta la operación normal. Las campañas se atienen a él al enviar; lo que ya no cabe sale al día siguiente, y los contactos que abrieron correos más recientemente van primero. Si los valores se vuelven críticos, **el límite se reduce a la mitad**. *Pausar* levanta el límite hasta que lo reanudes.

**Higiene de la lista.**
- **Rebotes blandos repetidos:** a partir de 3 (ajustable de 2 a 10) fallos de entrega seguidos (90 días), la dirección pasa a «No molestar»: automáticamente cada hora o con un clic (*Excluir todas*).
- **Segmento sunset:** contactos que llevan N meses (por defecto 6) recibiendo correos pero nunca abren ni hacen clic, en un segmento creado automáticamente *Sunset: sin abrir desde hace tiempo*; opcionalmente también con la etiqueta `inaktiv`. Envía primero un correo de reactivación y limpia después.

**Comprobación de direcciones.** Comprueba la ortografía, si el dominio puede recibir correo (**MX**, con un registro A como alternativa; «null MX» = no válida), los **dominios desechables**, las **direcciones de rol** (`info@`, `support@` …) y sugiere una corrección para los errores tipográficos en dominios conocidos (`gmial.com`). Resultado: *Válida*, *de riesgo* (llega, pero es una mala apuesta) o *no válida* (rebota). Los contactos nuevos se comprueban en segundo plano; las campañas omiten las direcciones no válidas (ajustable también para las desechables y de rol). Una caída de DNS nunca hace que una dirección sea no válida. *Etiquetar las no válidas* les pone la etiqueta *E-Mail prüfen* («comprobar correo»); *Comprobar direcciones a mano* prueba hasta 200 direcciones de inmediato. Las consultas DNS solo se ejecutan en el servidor en marcha (las pruebas y las ejecuciones sin conexión comprueban la ortografía y las listas de palabras).

**Configuración:** límite de rebotes blandos, exclusión automática, meses hasta «inactivo», reglas de la comprobación de direcciones, hora de envío predeterminada, carrito abandonado para direcciones desconocidas.

<a id="preference-center-in-the-footer"></a>
## Centro de preferencias en el pie

El [centro de preferencias](consent.md) (elegir temas y canales en lugar de darse de baja por completo) se enlaza automáticamente en los correos de campaña **junto a «Darse de baja»** siempre que *Configuración → Consentimiento → Los correos publicitarios enlazan la página de preferencias* esté activado. En el diseñador, el texto del enlace se puede cambiar en el bloque del pie (*Enlace de preferencias*); si pones tu propio enlace con `{{preferences_url}}`, no recibes un segundo. El enlace de baja se mantiene en cualquier caso; el seguimiento tampoco redirige ninguno de los dos enlaces.

<a id="conditional-content"></a>
## Contenido condicional

En cada correo, SMS, mensaje de workflow y documento con marcadores de posición, puedes vincular secciones a condiciones; en el diseñador de correos, basta con escribirlo en un bloque de texto:

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Operadores:** `==`, `!=`, `contains`/`enthält` (el texto contiene), `has`/`hat` (la lista contiene, p. ej. etiquetas), `>`, `>=`, `<`, `<=` (números); sin operador, el campo solo tiene que estar relleno, `not`/`!` delante lo invierte. No distingue mayúsculas de minúsculas. Un operador en forma de palabra va precedido de un espacio (`contact.tags has "VIP"`, no `contact.tagshas "VIP"`).
- Los bloques pueden anidarse y tener `{{else}}`; un bloque incompleto se queda tal cual (el mensaje nunca se rompe). Las plantillas de más de 2 millones de caracteres no se evalúan y salen sin cambios.
- En los sitios web existe lo mismo con los parámetros del enlace: `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Técnicamente: `services/template-conditions.ts` (analizador, puro, lineal: un escáner de etiquetas escrito a mano en lugar de una expresión regular con retroceso, de modo que una plantilla manipulada no pueda bloquear el servidor), conectado mediante `templatePass` en `core/template.ts` por `modules/template-conditions.ts`; pruebas en `tests/gaps-sites-marketing.test.ts` y `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## API REST y MCP

| Endpoint | Finalidad |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Resultados de la prueba A/B (variantes, tasas, valoración, estado) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Determinar el ganador ahora (automáticamente sin `key`), mientras la prueba espera |
| `POST/DELETE /api/campaigns/:id/resend` | Configurar el recordatorio a quienes no abrieron (`{subject, after_hours, sender_name?, now?}`) o quitarlo |
| `GET /api/campaigns/:id/sto` | Distribución de las horas de envío para la selección actual de destinatarios |
| `PATCH /api/campaigns/:id` | además `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}`; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segmentos; `count` cuenta una definición sin guardar `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galería de plantillas |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Plan de calentamiento (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Tasas por campaña, dominio y semana con umbrales y avisos |
| `GET/PUT /api/deliverability/settings` | Configuración de higiene, comprobación de direcciones, hora de envío, carrito abandonado |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Rebotes blandos y sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Comprobación de direcciones |

Herramientas MCP: `ghl_campaign_ab_results` (resultado A/B y recordatorio), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (listar, buscar, adoptar una plantilla), `ghl_deliverability_report`. Permisos: área *Campañas*; los segmentos y la galería los puede ver cualquiera con acceso de lectura.

<a id="for-developers"></a>
## Para desarrolladores

La lógica y la base de datos están separadas, cada función tiene su propio módulo: ninguna función vive en `server.ts` ni en el estado.

| Archivo | Contenido |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Configuración, reparto, ganador (puro) y las cifras de la base de datos |
| `server/services/mk-sto.ts` | Distribución horaria, suavizado, mejor hora, hora de envío por contacto |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Validar la definición, traducirla a **una** condición SQL, contar, observación |
| `server/services/campaign-run.ts` | Bucle de envío: audiencia, reparto, límite de calentamiento, hora de envío, WhatsApp, ganador, recordatorio |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Entregabilidad |
| `server/services/mk-whatsapp.ts` | Comprobación de la plantilla de WhatsApp de una campaña |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Plantillas (bloques de construcción, temas, 60 diseños), búsqueda, vista previa |
| `server/modules/mk-abandoned.ts` | Disparador `checkout.abandoned` mediante `app.services.stripeTaps` y la plantilla de workflow |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Interfaz (los segmentos, la galería y la entregabilidad solo se cargan al abrir la pestaña) |

**Cada destinatario exactamente una vez:** antes de enviar, el destinatario se reserva (estado *enviando*); una segunda ejecución de envío al mismo tiempo («Enviar» y el planificador) lo omite. Una campaña solo termina cuando no queda nada esperando ni en vuelo. Un mensaje que estaba en vuelo durante un reinicio del servidor no se repite (el proveedor puede haberlo aceptado ya): pasados 30 minutos aparece en la lista como *Error* con «Versand unterbrochen» («envío interrumpido»).

Pruebas: `tests/mk-*.test.ts` (ganador A/B, recordatorio, hora de envío, segmentos y recuento, carrito abandonado, límites de calentamiento, umbrales, comprobación de direcciones, WhatsApp, galería, enlace de preferencias) y aislamiento de inquilinos en `tests/tenant-isolation.test.ts` (semillas en `tests/security-fixtures.ts`).
