[English](growth.md) · [Deutsch](growth.de.md) · **Español** · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Growth: atribución, afiliados e informes de anuncios

Tres módulos que trabajan juntos:

- **Atribución** – de dónde vienen los leads, los clientes y los ingresos (UTM, gclid/fbclid, referrer, página de entrada), primer y último punto de contacto en el contacto, informe por fuente/campaña/funnel. Sin Google Analytics, sin Meta Pixel: todo pasa por tu propio servidor.
- **Gestor de afiliados** – los socios promocionan con su propio enlace (`?ref=<code>`), ganan comisión por las ventas y ven sus cifras en una pequeña área de socios.
- **Informes de anuncios** – gasto, clics y leads de Meta Ads y Google Ads (solo lectura, a diario), vinculados con la atribución para calcular el coste por lead (CPL) y el ROAS. Opcionalmente, la Conversions API devuelve a Meta los leads y las compras.
- **Gestor de anuncios** – crea campañas de Meta y Google Ads directamente en HyperLevel (en pausa, con comprobación y confirmación), gestiónalas y recupera como contactos los leads de los anuncios de leads. El gestor añade los parámetros UTM automáticamente y las cifras aparecen en el mismo informe de anuncios; consulta [docs/ads-manager.md](ads-manager.md).

Menú: **Atribución** (en *Marketing*) y **Afiliados** (en *Ingresos*). Permisos: el informe pertenece al área *Dashboard*, los ajustes de seguimiento y de cuentas publicitarias a *Configuración*, y los afiliados a *Facturas y productos*.

<a id="attribution"></a>
## Atribución

<a id="what-is-captured"></a>
### Qué se registra

| Dónde | Cómo |
| --- | --- |
| Páginas de funnel y de sitio web | En cada petición, el servidor lee los parámetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), los ID de clic (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), el código de afiliado (`ref`) y el referrer. La página recibe un token de visitante firmado que acompañan los formularios, las reservas de citas incrustadas, los enlaces de compra y el chat en vivo. |
| Enlaces de compra `/buy/…` | como las páginas de funnel; el token recorre Stripe Checkout hasta la compra |
| Formularios `/f/…` | los parámetros UTM de la página en la que está el formulario |
| Reserva de citas, chat en vivo | token o la dirección de la página en la que funciona la reserva o el chat |
| otros sitios web (WordPress y similares) | con el script de *Atribución → Seguimiento y cuentas publicitarias* (ver más abajo) |

Sin UTM: ID de clic → fuente de la plataforma publicitaria (`google / cpc`, `facebook / social` …), motor de búsqueda conocido → `organic`, red social → `social`, otro sitio web → `referral`, nada en absoluto → `(directo)`. Un enlace de afiliado sin UTM aparece como `affiliate / affiliate`.

En el **contacto** (tarjeta *Origen*) encuentras el primer y el último punto de contacto con campaña, funnel y hora, y debajo todo el historial. El “último contacto” es la última visita *no directa* antes de la conversión (quien llega primero por Google y más tarde escribe la dirección sigue atribuido a Google).

<a id="report"></a>
### Informe

*Atribución → Informe*: periodo (con 7/30/90 días y “Año”), agrupado por **fuente**, **fuente / medio**, **campaña** o **funnel**, atribuido por **primer** o **último contacto**. Por fila: leads nuevos (contactos creados en el periodo), oportunidades ganadas con su valor (según el día en que se ganaron), clientes de pago e ingresos (facturas pagadas, incluido Stripe, según la fecha de pago). **CSV** descarga la tabla (con BOM, se abre en Excel con las tildes intactas).

Los contactos sin datos (importación, manual, sin consentimiento) aparecen como `(desconocido)`.

<a id="filtering-contacts--smart-lists"></a>
### Filtrar contactos y listas inteligentes

En **Contactos** hay (en cuanto existen datos) filtros por fuente y campaña, a elegir solo primer o solo último contacto; `(sin origen)` muestra los contactos sin datos. “Guardar filtro” crea una lista inteligente: las campañas dirigidas a esa lista inteligente usan el mismo filtro. Por la API: `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Parámetros UTM en los anuncios

- **Meta Ads** (anuncio → *Parámetros de URL*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (cuenta → *Plantilla de seguimiento*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – el etiquetado automático (`gclid`) puede seguir activado además.

Para los informes de anuncios, `utm_campaign` debe coincidir con el **nombre de la campaña** o con el **ID de la campaña** (da igual mayúsculas o minúsculas).

<a id="embedding-other-websites"></a>
### Incrustar otros sitios web

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

El script (listo para copiar en *Seguimiento y cuentas publicitarias*) notifica la visita a `/api/public/attribution/<locationId>/touch`, guarda el token solo con consentimiento en una cookie propia de **este** sitio web, y lo añade a los enlaces y a los iframes de formularios (`/f/`), reservas de citas (`/book/`) y enlaces de compra (`/buy/`); el chat en vivo también lo lee.

Consentimiento desde tu banner de cookies:

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Consentimiento en las páginas de funnel

Por motivos de seguridad, las páginas de funnel se ejecutan en un sandbox: los scripts de la página no pueden establecer cookies allí. Por eso:

- Marca **“Mostrar en las páginas de funnel un aviso propio con ‘De acuerdo / No’ (solo con ‘Solo con consentimiento’)”**: un aviso sencillo con *De acuerdo / No, gracias* al pie de cada página de funnel (solo en el modo “Solo con consentimiento” y mientras no se haya elegido nada).
- o tu propio banner enlaza a `<website>/pghl-consent?v=1` (sí) o `?v=0` (no), opcionalmente con `&r=/page` como ruta de retorno (solo rutas del mismo sitio web). En el dominio de la app, la ruta es `/p/<funnel>/pghl-consent`, y para los enlaces de compra `/a/consent?v=1&r=/buy/…`.
- **El banner de cookies de HyperLevel** (*Configuración → Consentimiento y legal → Banner de cookies*, [docs/consent.md](consent.md#cookie-banner-cmp)) sustituye al aviso sencillo: si está activado, aparece **un solo** banner. La cookie de visitante `pghl_vid` se establece cuando se permiten las *Estadísticas* o el *Marketing*; la elección se guarda en la cookie `pghl_cmp` (con `pghl_consent` como forma abreviada) y se registra.

<a id="settings"></a>
### Ajustes

*Atribución → Seguimiento y cuentas publicitarias → Seguimiento*:

| Ajuste | Efecto |
| --- | --- |
| Registrar el origen | desactivado = no se registra nada |
| Cookie del visitante | **Solo con consentimiento** (predeterminado), **Siempre** (solo con una base legal propia), **Nunca** |
| Duración de la cookie | 1–730 días, 90 por defecto |
| Banner de aviso | ver más arriba |

<a id="privacy-gdpr-tdddg"></a>
## Privacidad (RGPD, TDDDG)

- **Sin seguimiento de terceros.** No se carga ningún script de terceros; todos los datos están en tu base de datos.
- **Cookie `pghl_vid`:** un ID aleatorio (sin nombre ni correo electrónico), propia (first-party), `HttpOnly`, `SameSite=Lax`, con duración ajustable. **No** es técnicamente necesaria: según el § 25 TDDDG (antes TTDSG) requiere consentimiento. Por eso “Solo con consentimiento” es el valor predeterminado. Elige “Siempre” solo si puedes justificar debidamente otra base legal.
- **Cookie `pghl_consent`:** guarda solo la elección (sí/no) y para eso es técnicamente necesaria.
- **Sin consentimiento** no se guarda nada en el dispositivo: el token existe solo en la página que se abrió. Si alguien envía un formulario en ella, el origen de *esta* visita se atribuye al nuevo contacto (el visitante envía los datos junto con el formulario). Las visitas directas sin cookie no dejan registro.
- **No significa no:** con `pghl_consent=0` o con Global Privacy Control activado (`Sec-GPC: 1`, sin un sí explícito), la visita no se registra en absoluto.
- **Minimización de datos:** la página de entrada y el referrer se guardan sin la query string (a veces contiene correos electrónicos o tokens). Las visitas que no se convirtieron en contacto las elimina la app cuando vence la duración de la cookie. Las vistas previas de enlaces y los crawlers se ignoran.
- **Eliminación:** cuando se elimina un contacto, desaparece con él todo su historial de origen (derecho de supresión).
- **Política de privacidad**, texto sugerido: *“Guardamos en nuestro propio servidor a través de qué anuncio o sitio web llegaste hasta nosotros (parámetros de campaña, página de referencia, página de entrada). Con tu consentimiento (art. 6.1.a RGPD, § 25.1 TDDDG) establecemos para ello una cookie propia con un identificador aleatorio (duración 90 días). Los datos no se ceden a terceros.”* – más los párrafos sobre la Conversions API de Meta y el programa de afiliados, si se usan.
- **Conversions API (Meta):** transmite a Meta el correo electrónico, el teléfono y el nombre como hash SHA-256, además del ID de clic. Es una transferencia de datos personales a Meta (EE. UU., corresponsabilidad) y necesita **consentimiento** y una mención en la política de privacidad. Desactivada por defecto; cuando está activada, solo se envían los contactos que llegaron a través de anuncios de Meta **y** cuyo consentimiento “Seguimiento y cookies → Marketing” está confirmado (banner de cookies o registrado a mano), igual que con las conversiones offline de Google Ads. Sin consentimiento, la conversión aparece en la lista como *bloqueada*.
- **Conversiones offline (Google Ads):** transmite a Google el ID de clic (gclid/gbraid/wbraid), el valor y, con conversiones mejoradas para leads, el correo electrónico y el teléfono como hash SHA-256. HyperLevel solo sube los contactos cuyo consentimiento “Seguimiento y cookies → Marketing” está confirmado (se comprueba en el evento y justo antes de la subida) y los notifica con `consent.adUserData: GRANTED`. No olvides la mención en la política de privacidad. Configuración: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Los informes de anuncios** leen solo cifras agregadas de campañas, sin datos personales.
- **Programa de afiliados:** el nombre, el correo electrónico y los datos bancarios de los socios se guardan para la liquidación (art. 6.1.b RGPD). Los socios nunca ven los nombres ni los correos de los clientes que han recomendado, solo la fecha, el tipo y el importe de la comisión.

<a id="affiliate-manager"></a>
## Gestor de afiliados

<a id="setup"></a>
### Configuración

1. **Afiliados → Programas → + Programa**:
   - **Comisión** como porcentaje del importe neto o como importe fijo por venta,
   - **Cuenta:** último o primer clic,
   - **Duración de la cookie** (antigüedad máxima del clic cuando llega el lead; la propia cookie del visitante sigue a la atribución, así que fija allí una duración al menos igual de larga),
   - **Renovaciones de suscripción** (comisión recurrente sí/no),
   - **Pago desde** (importe mínimo), **periodo de retención** (0 = aprobar a mano; si no, automáticamente tras N días, p. ej. 14 por el derecho de desistimiento),
   - **Enlace de destino** de los enlaces de socios (vacío = tu primer funnel), registro público, activar de inmediato, condiciones.
2. Comparte el **enlace de registro** (`https://<domain>/affiliate/<program>/join`) o crea socios a mano en *Afiliados → + Afiliado*. Cada socio se crea además como contacto con la etiqueta `affiliate`.
3. Los socios inician sesión en el **área de socios** `https://<domain>/affiliate/<program>` con su correo electrónico (enlace de acceso válido 30 minutos, de un solo uso, con su propia cookie, separada de los accesos de administrador y de miembro). Para ello hay que configurar el envío por SMTP en **Configuración → Correo y SMS**; *Enviar enlace de acceso*, en el afiliado, lo envía a mano.

En el área de socios: enlace y código personales, clics, leads, ventas, comisión pendiente/aprobada/pagada, lista de comisiones y pagos, datos de pago propios (IBAN o PayPal).

<a id="how-counting-works"></a>
### Cómo funciona el recuento

- **Clic:** una petición a una página de funnel/sitio web, a un enlace de compra o a una página con el script de seguimiento con `?ref=<code>` de un socio activo. El mismo visitante o la misma conexión cuenta como máximo una vez en 24 horas; los clics desde la conexión con la que el socio inició sesión por última vez no cuentan. El ID de visitante y el hash de la conexión de un clic se eliminan a los dos días; el clic en sí (página, referrer, contado) se conserva para las cifras.
- **Lead:** el visitante se convierte en contacto (formulario, cita, chat, compra) y tiene un clic de socio dentro de la duración de la cookie. Quien una vez fue recomendado sigue siéndolo.
- **Autorreferencia** (mismo contacto o mismo correo electrónico que el socio): no se cuenta y aparece en la actividad.
- **Comisión:** cada factura pagada de un cliente recomendado (marcada como pagada a mano, pagada a través de Stripe o comprada mediante un enlace de compra) genera una comisión (estado *pendiente*). Las renovaciones de suscripción (suscripción de Stripe, facturas recurrentes) solo si el programa lo permite. Cada factura cuenta una sola vez.
- **Cancelación, reembolso, nota de crédito:** un reembolso de Stripe (`charge.refunded`, suscríbete además a él en el webhook de Stripe), una factura anulada o una **nota de crédito / corrección de factura** de la factura → se cancela una comisión pendiente/aprobada, y en caso de reembolso parcial o nota de crédito parcial se reduce proporcionalmente (en las notas de crédito, en proporción al importe neto abonado; una nota de crédito que ya se emitió antes del pago cuenta justo al crearse la comisión). Si la comisión ya estaba pagada o figura en un pago pendiente, se queda como estaba y se crea una **devolución (chargeback)** negativa que se compensa con el siguiente pago, nunca por más de lo que se pagó. Un reembolso y una nota de crédito por el mismo dinero no cuentan dos veces (se aplica la mayor reducción). La cancelación de una suscripción solo pone fin a las comisiones futuras.

<a id="approving-and-paying-out"></a>
### Aprobar y pagar

1. *Comisiones* (filtro “Pendientes”) → marcar → **aprobar** (o automáticamente mediante el periodo de retención).
2. *Pagos* → **Crear pagos**: agrupa por socio todas las comisiones aprobadas en cuanto el total alcanza el umbral de pago.
3. Descarga el **CSV** (todos los pagos pendientes con IBAN/PayPal) o el **archivo SEPA** (`pain.001.001.03`, ejecución al día siguiente) y súbelo en la banca online. El archivo SEPA usa tu IBAN/BIC de **Configuración → Facturas**; los socios de PayPal solo figuran en el CSV.
4. Tras la transferencia, haz clic en **Pagadas**: las comisiones pasan entonces a *pagadas*.

Además: *Abono / corrección* para asientos manuales (también negativos), *Anular* para comisiones individuales.

### Workflows

Disparadores **“Nuevo afiliado”** (`affiliate.created`) y **“Comisión creada”** (`affiliate.commission_created`); `contactId` es en cada caso el contacto del socio (p. ej. correo de bienvenida, “Has ganado comisión”). Datos: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` o `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Informes de anuncios (Meta Ads y Google Ads)

*Atribución → Seguimiento y cuentas publicitarias*. Todas las claves se guardan cifradas y nunca se vuelven a enviar al navegador. La app obtiene a diario los últimos 7 días (30 la primera vez), porque las plataformas corrigen las cifras con carácter retroactivo; “Obtener 30 días” y “Obtener ahora” están disponibles en cualquier momento.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Usuarios → Usuarios del sistema* → crea un usuario del sistema (basta el rol de empleado) y asígnale la **cuenta publicitaria** (permiso *Ver cuenta publicitaria*).
2. *Generar token* para tu app de Meta con el permiso **`ads_read`**, caducidad “Nunca”.
3. Introduce en la app: el **ID de la cuenta publicitaria** (`act_1234567890` o solo los dígitos) y el **token**. “Probar conexión” obtiene los últimos 7 días.

Lo que se lee es `GET /v23.0/act_<id>/insights` (nivel de campaña, por día): gasto, impresiones, clics y leads (acción `lead`). Si hace falta, la versión de la API se puede cambiar mediante `api_version` en `PUT /api/ads/accounts/meta`.

**Conversions API (opcional):** introduce el ID del píxel/dataset del Events Manager y marca la casilla; el token anterior necesita entonces también acceso al dataset (o introduces un token CAPI aparte, Events Manager → Configuración → *Generar token de acceso*). Se envían `Lead` (primer contacto desde un formulario, una cita o un chat) y `Purchase` (cada factura pagada, con su importe) como `action_source: system_generated` con correo/teléfono/nombre en hash, `external_id` y, si existe, `fbc` a partir del `fbclid`. Cada conversión se envía exactamente una vez (`event_id` `lead_<contact>` / `purchase_<invoice>`); con el **código de prueba** aparecen en *Eventos de prueba*. La lista “Conversiones enviadas” muestra el estado y los errores. Privacidad: ver más arriba.

### Google Ads

La API de Google Ads necesita cuatro cosas: se configuran una vez y después funciona sola:

1. **Developer token:** Google Ads (cuenta de administrador/MCC) → *Herramientas → Centro de API*. Para tus propias cuentas basta el acceso “Explorer”/“Basic”; un token de prueba solo lee cuentas de prueba.
2. **Cliente OAuth:** [Google Cloud Console](https://console.cloud.google.com) → crea un proyecto → activa la *Google Ads API* → *APIs y servicios → Credenciales → ID de cliente de OAuth* (tipo “Aplicación web”, URI de redirección autorizado `https://developers.google.com/oauthplayground`). Anota el ID de cliente y el secreto de cliente.
3. **Refresh token** (sin un formulario de inicio de sesión propio, a mano): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → icono de engranaje → *Use your own OAuth credentials* → introduce el ID/secreto de cliente → a la izquierda introduce el scope `https://www.googleapis.com/auth/adwords` → *Authorize APIs* con la cuenta de Google que tiene acceso a la cuenta publicitaria → *Exchange authorization code for tokens* → copia el **refresh token**. (Si la pantalla de consentimiento de OAuth está en “Pruebas”, el token caduca a los 7 días: ponla en “En producción”.)
4. **ID de cliente (Customer ID)** de la cuenta publicitaria (`123-456-7890`, arriba a la derecha en Google Ads); si el acceso se hace a través de una cuenta de administrador, también el ID de esta como **ID de la cuenta de administrador**.

Lo que se lee es `googleAds:searchStream` (API `v21`, modificable mediante `api_version`): coste, impresiones, clics y conversiones por campaña y día.

<a id="cpl-and-roas"></a>
### CPL y ROAS

*Atribución → Anuncios: CPL y ROAS*: por campaña, gasto, clics, CTR, leads según la plataforma, **leads en el CRM** (contactos cuyo `utm_campaign` coincide con el nombre o el ID de la campaña; en las campañas de Meta con fuente facebook/instagram, en las de Google con fuente google), **coste por lead** (gasto ÷ leads del CRM), **ingresos** (facturas pagadas de esos leads en el periodo) y **ROAS** (ingresos ÷ gasto). Encima, el gasto por día. Los leads cuentan por último (predeterminado) o primer contacto, como elijas.

## API

| Área | Endpoints |
| --- | --- |
| Atribución | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (mismos parámetros), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; filtro `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Afiliados | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Anuncios | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Público | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, área de socios `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Herramientas MCP: `ghl_attribution_report` (leads, oportunidades, ingresos por fuente/campaña/funnel) y `ghl_list_affiliates` (socios con sus cifras, sin datos bancarios).
