[English](stripe.md) · [Deutsch](stripe.de.md) · **Español** · [Français](stripe.fr.md) · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Pagos con Stripe

Cada subcuenta conecta **su propia cuenta de Stripe**. Después:

- **Facturas:** el enlace del cliente (`/i/…`) de cada factura abierta muestra **“Pagar ahora (tarjeta, SEPA, Apple Pay …)”**. El botón abre Stripe Checkout por el **importe pendiente** con la dirección de correo electrónico del cliente: una factura sin tocar con todas sus líneas (bruto, IVA incluido); si ya se ha pagado una parte, se ha abonado con una nota de crédito o, en una factura final, se ha descontado mediante facturas parciales, una única línea **“Factura de saldo restante RE-…”** que indica lo que se descontó (con la nota del IVA, como en las líneas). Si ya no queda nada pendiente, no hay botón. Tras el pago, la factura pasa a **pagada** (con la fecha y la referencia de Stripe), se dispara el disparador de automatización **“Factura pagada”** y los webhooks salientes reciben `invoice.paid` (con `via: "Stripe"`).
- **Productos:** cada producto tiene un **enlace de compra** público `https://<domain>/buy/<product-id>` o, con un nombre corto, `…/buy/online-kurs`. Tras una compra: el contacto se crea o se identifica por la dirección de correo, se crea una **factura pagada** (y se envía automáticamente por correo si quieres), el contacto recibe la etiqueta **`kauf:<short-name>`** (p. ej. para desbloquear cursos) y se dispara el disparador de automatización **“Producto comprado”** (`product.purchased` con `contactId`, `productId`, `invoiceId`).
- Los **productos de suscripción** (intervalo mensual/anual) funcionan como suscripciones de Stripe: cada renovación crea aquí una factura pagada y, cuando el cliente cancela, la etiqueta de compra se elimina de nuevo.
- En **Facturas y presupuestos**, “Stripe conectado” muestra el estado y “vía Stripe” marca las facturas pagadas online; la factura indica cuándo se pagó y con qué referencia (enlace al dashboard de Stripe).

**Otros proveedores de pago:** además de Stripe puedes conectar **PayPal** (incluido “Pay later”) y **Mollie** (iDEAL, transferencia SEPA, tarjetas, Klarna), en *Configuración → Stripe y pagos*. La página de compra pregunta entonces “Pagar con”, las facturas tienen un segundo botón junto a “Pagar ahora” que lleva a la página de pago (donde también se pueden canjear tarjetas regalo), y la [tienda online](store.md) ofrece todos los proveedores conectados. Las suscripciones y los planes de pago se quedan en Stripe. Configuración y flujo: [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Configuración (5 minutos)

1. **Clave secreta:** dashboard de Stripe → *Developers* → *API keys* → “Secret key” (`sk_live_…`; para probar, usa primero `sk_test_…` en modo de prueba). Introdúcela en la app en **Configuración → Stripe** y guarda: la app comprueba la clave al instante (“Probar conexión” funciona en cualquier momento).
2. **Webhook:** dashboard de Stripe → *Developers* → *Webhooks* → **“Add endpoint”**
   - URL del endpoint: `https://<your-domain>/hooks/stripe/<locationId>`; la dirección ya completa se muestra en Configuración → Stripe, lista para copiar.
   - Eventos: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; para productos de suscripción, también `invoice.paid` y `customer.subscription.deleted`. Opcionalmente `charge.refunded` (disparador de automatización “Pago reembolsado”), `invoice.payment_failed` y `checkout.session.async_payment_failed` (disparador “Pago fallido”, [docs/workflow-actions.md](workflow-actions.md#triggers)) y `customer.subscription.deleted` (disparador “Suscripción cancelada / finalizada”). `charge.refunded`: los reembolsos notifican `payment.refunded` (webhooks/automatizaciones) y revierten las comisiones de afiliados ([docs/growth.md](growth.md#affiliate-manager)).
   - Para el disparador **Pago abandonado (carrito abandonado)**, añade también `checkout.session.expired` ([Marketing por correo](email-marketing.md#abandoned-cart)): con él, Stripe notifica una página de pago sin pagar tras 24 horas.
   - Para los [planes de pago](payment-plans.md) y la [gestión de impagos](dunning.md), añade además: `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (y `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` como antes). Para planes de pago y suscripciones, configura **Smart Retries** en Stripe en *Settings → Subscriptions and emails → Failed payments*.
   - Tras crearlo, muestra el **signing secret** del endpoint (`whsec_…`) e introdúcelo en Configuración → Stripe.
3. **Métodos de pago:** dashboard de Stripe → *Settings* → *Payment methods*. Checkout muestra automáticamente todo lo que esté activo allí (tarjeta, adeudo directo SEPA, Apple Pay, Google Pay, Klarna …). Apple Pay no necesita una verificación de dominio propia con Stripe Checkout.

La clave y el signing secret se guardan cifrados y nunca se devuelven al navegador (solo `sk_test_…abcd` como pista). “Desconectar” elimina ambos; “Pagar ahora” y los enlaces de compra dejan de funcionar.

<a id="buy-links"></a>
## Enlaces de compra

Productos → copia el **“Enlace de compra”** del producto y ajústalo con el icono de engranaje:

| Ajuste | Efecto |
| --- | --- |
| Nombre corto | `/buy/<short-name>` en lugar del ID del producto (único en todas las subcuentas) |
| Etiqueta para compradores | Por defecto `kauf:<short-name>` (sin nombre corto: se toma del nombre del producto) |
| Redirección tras la compra | p. ej. la página del curso o una página de agradecimiento (`https://…`); si no, la app muestra una página de agradecimiento |
| Enlace de compra activo | Desactivado = la página no es accesible |

El enlace abre una pequeña página de producto con el precio (bruto) y “Comprar ahora”, con un order bump y un campo de código de descuento si están configurados (ver abajo). Si añades `?email=kunde@example.com` al enlace, la dirección de correo se rellena de antemano en Stripe (práctico desde embudos o correos).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell y códigos de descuento

También en el diálogo del engranaje del enlace de compra, se guarda con *Guardar*. **No necesita más claves ni más eventos de webhook**.

| Ajuste | Efecto |
| --- | --- |
| Order bump | Un segundo producto (compra única, misma moneda) como casilla en la página de compra, con su propio texto. Al marcarla → segunda línea en Stripe Checkout; la factura pagada contiene ambas líneas (cada una con su propio tipo de impuesto). El contacto recibe ambas etiquetas de compra, “Producto comprado” se dispara para ambos productos (el evento del bump lleva `via: "order_bump"`). También funciona con productos de suscripción (el bump se cobra una vez con el primer pago). |
| Upsell en un clic | Un producto (compra única) ofrecido justo después del pago. Para ello, Checkout crea un cliente de Stripe y guarda el método de pago (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “Sí, añadirlo” cobra sin volver a introducir nada (PaymentIntent `off_session`, `confirm`); crea su propia factura pagada, con etiqueta y “Producto comprado” como en cualquier compra. Si el banco pide una confirmación (3-D Secure, `authentication_required`) o se rechaza la tarjeta, el cliente continúa en una página de pago normal de Stripe para el producto del upsell (cliente y correo ya rellenados). “No, gracias” lleva a la página de agradecimiento o a la redirección del producto principal. La oferta es válida durante una hora y solo se puede aceptar una vez. Solo después de compras únicas (no tras suscripciones). El diálogo muestra cuántas veces se ofreció y se aceptó. |
| Códigos de descuento | Tus propios códigos por producto: porcentaje o importe fijo (bruto), opcionalmente con fecha de caducidad y un número máximo de canjes, y se pueden desactivar. Los compradores introducen el código en la página de compra (se comprueba al instante y el total se actualiza); Checkout cobra el precio reducido y la factura muestra el descuento como una línea propia. Se aplica al producto principal, solo en compras únicas. Con un máximo, se reserva un canje mientras el comprador está en la página de pago de Stripe: la página caduca a los 31 minutos y, si la compra no se completa, el código vuelve a quedar libre (un pago SEPA lo retiene hasta que el banco responda), de modo que un código “para los 10 primeros” se entrega solo diez veces aunque haya muchos compradores simultáneos. |
| Permitir códigos de cupón de Stripe | Muestra el campo de códigos promocionales en la página de pago de Stripe (`allow_promotion_codes`). Los códigos los creas en el dashboard de Stripe (*Product catalog → Coupons*). El descuento que concede Stripe aparece en la factura como una línea “Cupón (Stripe)”. Si se canjea uno de tus propios códigos de descuento, el campo de Stripe se desactiva. |

**Para el upsell en el dashboard de Stripe:** nada adicional: tarjetas, Apple Pay, Google Pay y SEPA se pueden guardar para pagos posteriores. Con SEPA, el pago del upsell está al principio “en proceso”; la app consulta a Stripe cada 10 minutos y emite la factura en cuanto se confirma el dinero.

**Pruebas A/B:** los enlaces de compra en páginas de embudo con una prueba A/B en curso reciben automáticamente el ID del visitante (`?ab=…`); viaja a través de la página de compra hasta los metadatos de Checkout para que la compra se atribuya a la variante correcta.

<a id="what-happens-when-someone-pays"></a>
## Qué ocurre cuando alguien paga

- Stripe notifica el pago a `/hooks/stripe/<locationId>`. Se verifica la firma (`Stripe-Signature`, HMAC-SHA256 sobre marca de tiempo + cuerpo); si tiene más de 5 minutos o es incorrecta → se rechaza.
- Cada evento se procesa una sola vez (Stripe repite los webhooks en caso de errores). Una factura nunca se marca como “pagada” dos veces, y una compra nunca crea dos facturas.
- Cuando el cliente vuelve de Stripe, la app consulta directamente a Stripe, así que la factura aparece como pagada de inmediato aunque el webhook todavía esté de camino.
- El **adeudo directo SEPA** tarda unos días: hasta que Stripe confirma el dinero (`checkout.session.async_payment_succeeded`), el pago está “en proceso”. Mientras tanto la factura muestra un aviso de que se está procesando un pago en lugar de “Pagar ahora”, y no abre una segunda página de pago (el cliente pagaría dos veces); tras tres semanas sin respuesta vuelve el botón. Si falla, aparece en la actividad del contacto y la factura se puede volver a pagar online.
- Un doble clic en “Pagar ahora” abre una página de pago, no dos; quien vuelva en menos de 30 minutos obtiene la misma (mientras el importe pendiente sea el mismo).
- Lo que llega es lo que se contabiliza, nunca más de lo pendiente: el importe pendiente deja la factura pagada y cualquier cantidad menor se contabiliza como **pago parcial** (la factura sigue abierta con el resto). Si llega más, por ejemplo porque entró una transferencia o una nota de crédito entre que se abrió la página de pago y se pagó, solo se contabiliza el importe pendiente. Cada desviación (demasiado, demasiado poco, otra moneda, dinero para una factura sin nada pendiente) aparece en el registro de la factura (`payment.mismatch`) y en la actividad del contacto, para que no se olvide un reembolso. El mismo pago (reintento del webhook, evento PaymentIntent, vuelta desde Stripe) se contabiliza una sola vez.
- Los enlaces de compra y los pagos de Stripe crean facturas **finalizadas** con el siguiente número del rango de numeración de facturas (GoBD, consulta [invoicing.md](invoicing.md)); un borrador se finaliza cuando se paga. Un reembolso en Stripe no anula la factura por sí solo: eso lo haces con “Anular factura” en la factura (solo en las reservas de citas con pago ocurre automáticamente).

<a id="testing"></a>
## Pruebas

En modo de prueba (`sk_test_…`), paga con la tarjeta de prueba `4242 4242 4242 4242`, cualquier fecha de caducidad futura y cualquier código de seguridad. En local, sin dirección pública, la [Stripe CLI](https://docs.stripe.com/stripe-cli) reenvía los webhooks:

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
