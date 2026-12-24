[English](backoffice.md) · **Español** · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back office: contabilidad (ligera), inventario y RR. HH.

Tres áreas en el mismo sistema que el CRM, pensadas para pequeñas empresas alemanas: **Contabilidad** (contabilidad ligera, preparación para el asesor fiscal), **Inventario y compras** (existencias y compras) y **Recursos humanos** (conceptos básicos de RR. HH.). Grupo de menú **Back office**; cada área tiene su propio permiso (`accounting`, `inventory`, `personal`) y, en modo SaaS, tiene que formar parte del plan.

> **Aviso legal: léelo con atención.**
> La contabilidad es **«Buchhaltung light, Vorbereitung für den Steuerberater»** (contabilidad ligera, preparación para el asesor fiscal). **No es un software de contabilidad certificado**, **no tiene certificación GoBD**, **no es asesoramiento fiscal** y **no transmite nada a la Hacienda alemana** (no hay ELSTER). Sigue los principios GoBD donde resulta práctico (consulta la tabla siguiente), pero que un proceso contable cumpla la GoBD lo decide el modo en que lo usa una empresa, su documentación del procedimiento y su asesor fiscal, no este software. Todos los informes y todas las exportaciones están pensados para revisarse y cerrarse con el asesor fiscal. Los importes están en EUR (el campo de moneda se conserva en los datos). El mismo aviso aparece en la parte superior de la pantalla de contabilidad, en los informes y en la respuesta de estado (`disclaimer`).

Contenido: [Permisos](#permissions-and-who-sees-what) · [Contabilidad](#1-bookkeeping-light) · [Inventario](#2-stock-and-purchasing) · [RR. HH.](#3-hr-basics) · [Agentes, workflows, API](#agents-workflows-and-api) · [Hooks para otros módulos](#hooks-for-other-modules) · [Autoalojamiento](#self-hosting-checklist) · [No incluido](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Permisos y quién ve qué

| Área | Abre | Notas |
| --- | --- | --- |
| `accounting`: Contabilidad (justificantes, asientos, informes) | `/api/accounting/*` | Los miembros necesitan la marca; los administradores de la agencia siempre la tienen. |
| `inventory`: Inventario y compras | `/api/inventory/*` | |
| `personal`: Recursos humanos (empleados, ausencias) | `/api/hr/*` | **Hay que concederlo de forma explícita.** Un acceso con «todas las áreas» (el valor predeterminado de los accesos de clientes) *no* obtiene RR. HH.: los datos de RR. HH. son demasiado sensibles para un valor predeterminado. Los administradores de la agencia siempre lo tienen. |

RR. HH. tiene una segunda barrera para los **campos sensibles** (salario, IBAN, identificación fiscal, número de la seguridad social, clase fiscal, aseguradora médica, fecha de nacimiento) y para los documentos marcados como «sensibles»: solo los administradores de la agencia y las personas que RR. HH. enumera en *Recursos humanos → Configuración → Acceso a datos sensibles*, solo en una sesión de navegador (nunca con claves de API, MCP ni tokens móviles), y cada lectura y cada cambio se escribe en el registro de auditoría (quién, qué persona; nunca los valores). Todos los demás, incluido el personal de RR. HH. que no esté en esa lista, ven los datos del contrato pero no esos campos.

Cada acceso ve **solo su propio registro** en *Recursos humanos → Mi área* (`/api/me/hr/*`): datos del contrato (sin notas internas), saldo de vacaciones, ausencias propias, documentos que RR. HH. ha compartido con la persona, sus listas de comprobación y, si gestiona personas, las solicitudes de su equipo. El calendario del equipo necesita un registro de empleado (o derechos de RR. HH./responsable), porque muestra los nombres de los compañeros.

<a id="1-bookkeeping-light"></a>
## 1. Contabilidad ligera

<a id="what-is-implemented-against-the-gobd-principles"></a>
### Qué está implementado respecto a los principios GoBD

| Principio | En el sistema | No cubierto |
| --- | --- | --- |
| Los asientos no se pueden modificar ni eliminar (Unveränderbarkeit) | Los asientos contabilizados y sus líneas son inmutables a nivel de base de datos (los triggers de SQLite rechazan `UPDATE`/`DELETE`). Una corrección es un **asiento de anulación (storno)** que intercambia debe y haber y hace referencia al original; el original se conserva. Los asientos llevan un hash SHA-256 encadenado con el asiento anterior (`GET /api/accounting/verify` recalcula la cadena e informa de la primera ruptura). | Cualquiera con acceso directo al archivo de la base de datos puede seguir sustituyendo el archivo completo; es una cuestión de alojamiento (copias de seguridad, control de acceso), no algo que pueda resolver el software dentro del archivo. |
| Trazabilidad (Nachvollziehbarkeit) | Cada apunte tiene un número correlativo, fecha, texto, origen (factura, pago, justificante, banco, Stripe, manual), el usuario y un enlace al documento. La **pista de auditoría** de contabilidad (`acc_audit`, solo de adición, nunca se depura) registra quién hizo qué y cuándo. | La documentación del procedimiento (Verfahrensdokumentation) corresponde a la propia empresa. |
| Integridad y orden | Números correlativos sin huecos; el diario se puede exportar como CSV. | |
| Archivo de justificantes (Belegarchiv) | Los justificantes se archivan en el momento en que llegan (subida, foto del móvil, correo reenviado) con su **hash SHA-256**, se escriben una sola vez y nunca se sobrescriben ni se eliminan. `GET /api/accounting/documents/:id/verify` vuelve a calcular el hash del archivo en disco. Los duplicados exactos (mismo hash) se reconocen. | Los plazos de conservación y la eliminación posterior no están automatizados. El borrado por privacidad de un *contacto* solo elimina el vínculo con el contacto; los asientos permanecen (obligación de conservación). |
| Cierre de un periodo (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` bloquea todos los meses hasta ese mes inclusive. Un bloqueo **no se puede deshacer**; no se acepta ningún apunte (ni siquiera una anulación) en un mes bloqueado: las correcciones van al periodo actual. | |
| Puntualidad | La fecha de contabilización de los asientos automáticos sigue al documento (fecha de factura, fecha de pago, fecha del banco); el sistema registra cuándo se hicieron. | |

<a id="set-up"></a>
### Configuración

*Contabilidad → Configuración* (o `POST /api/accounting/setup {standard: "skr03"|"skr04"}`): el plan de cuentas (SKR03 o SKR04, una selección práctica de unas 150 cuentas, ampliable), la **asignación** de los roles que necesitan los asientos automáticos (banco, cuentas a cobrar, cuentas a pagar, ingresos 19/7/0 %, cuentas de IVA, cuenta puente de Stripe, comisiones de Stripe, …), si la empresa usa el IVA normal o el régimen de pequeña empresa (§ 19 UStG), la **tributación por Soll o Ist** (IVA según la fecha de factura o según el pago), el primer mes del ejercicio fiscal y los números de DATEV (número de asesor y de cliente, longitud de cuenta). No se contabiliza nada antes de que el área esté configurada para la subcuenta.

<a id="receipts-inbox-belege"></a>
### Bandeja de justificantes (Justificantes)

1. **Hacer llegar un justificante:** subida (PDF, PNG/JPEG/WebP/HEIC, facturas XML; 8 MB), foto del móvil mediante la API móvil, o **reenvío por correo**: un servicio de reenvío de correo (Cloudflare Email Workers, Make, Zapier, n8n …) publica los adjuntos como JSON en `POST /hooks/<sub-account>/receipts?key=…`. La clave se muestra en *Configuración → Buzón de justificantes* y se puede rotar; se guarda cifrada. Una lista de remitentes permitidos puede restringir quién puede publicar.
2. **Leerlo:**
   - **XRechnung / ZUGFeRD (CII) / UBL** se leen *exactamente* del XML (también del XML incrustado en un PDF ZUGFeRD): proveedor, número, fecha, neto/IVA/bruto por tipo, fecha de vencimiento, IBAN, con un pequeño analizador XML seguro (sin entidades, sin referencias externas).
   - En los demás casos, la **IA** lee PDF y fotos si la subcuenta tiene una conexión de IA cuyo modelo admita visión (*Configuración → IA*, Anthropic u OpenAI). El resultado se trata como **datos no fiables**: cada campo se valida (fechas, importes, tipos 0/7/19, neto + IVA = bruto), los valores inverosímiles se descartan y el justificante siempre espera en *Revisión* a que lo vea una persona.
   - Sin una conexión con capacidad de visión, los campos se introducen **a mano**; nada más cambia.
   - El sistema sugiere la **cuenta de gasto** a partir del proveedor (aprendida de justificantes anteriores del mismo proveedor) o de palabras clave (combustible, software, teléfono, viajes …).
3. **Comprobar y contabilizar:** proveedor, fecha, importes por tipo de IVA, cuenta, pagado o pendiente (cuenta a pagar). Al contabilizar se crea el asiento (gasto, IVA soportado, banco o cuenta a pagar) vinculado al documento archivado. Las compras con inversión del sujeto pasivo (§ 13b) usan el código de marca `rc19` (el importe es neto; el sistema contabiliza el impuesto autorrepercutido y el IVA soportado correspondiente).

<a id="tax-codes"></a>
### Códigos de impuesto

| Código | Significado | Declaración de IVA (Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Ingresos con IVA del 19 % / 7 % | 81 / 86 (base) | 3 / 2 |
| `ust0` | Ingresos exentos de impuestos | – | – |
| `ust_ig` | Entrega intracomunitaria (exenta) | 41 | – |
| `ust_export` | Exportación (exenta) | 43 | – |
| `ust_rc` | Inversión del sujeto pasivo, el destinatario debe el impuesto | 21 | – |
| `kl` | Pequeña empresa (§ 19), sin IVA | – | – |
| `vst19` / `vst7` | IVA soportado 19 % / 7 % | 66 | 9 / 8 |
| `vst0` | Gasto sin IVA soportado | – | – |
| `rc19` | Compra § 13b, 19 % autorrepercutido | 46 / 47 (base / impuesto), IVA soportado 67 | 94 |

Un apunte tiene una cuenta de debe, una cuenta de haber, un importe (bruto; para `rc19`, el neto), un código de impuesto y se desglosa en **líneas equilibradas** (la suma del debe es igual a la suma del haber, siempre, por asiento; se comprueba en el código y otra vez antes de confirmar). El redondeo es al céntimo entero, con la mitad alejándose de cero.

<a id="auto-posting"></a>
### Contabilización automática

Con *Configuración → Contabilización automática* activada (cada parte por separado), HyperLevel contabiliza por sí mismo:

- **Facturas** cuando se emiten (enviadas / abiertas): cuenta a cobrar contra ingresos e IVA repercutido por tipo (19/7/0 %); las facturas de pequeña empresa sin IVA; las facturas con inversión del sujeto pasivo, intracomunitarias, de exportación y exentas, en sus propias cuentas de ingresos (según el tratamiento fiscal de la factura). Solo facturas finalizadas: los borradores nunca se contabilizan. Una factura anulada se revierte con su **Stornorechnung** (factura de anulación), y una **Gutschrift** (nota de crédito) se contabiliza invertida con el número original como referencia; en una factura final se restan las facturas parciales deducidas ([invoicing.md](invoicing.md)).
- **Pagos** (marcados como pagados, pagos parciales, checkout de Stripe) en la fecha del pago: banco (o cuenta puente de Stripe) contra la cuenta a cobrar. El asiento es idempotente: cada origen tiene una clave (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …), de modo que un reintento o un segundo arranque nunca contabiliza dos veces, y el saldo se comprueba contra el libro mayor.
- **Stripe:** los pagos con tarjeta van a una **cuenta puente** (1360 / 1460); un payout contabiliza puente → banco y las comisiones (leídas de las transacciones de saldo) en la cuenta de comisiones; los reembolsos se contabilizan en sentido contrario. Esto requiere el webhook de Stripe del módulo de Stripe (`payout.paid`, `charge.refunded` …), sin credenciales adicionales.
- Una tarea en segundo plano es la red de seguridad para todo lo que se pierda mientras el servidor estaba apagado.
- **Coexistencia con Norman:** las facturas vinculadas a Norman (la insignia en la lista de facturas) las contabiliza Norman si usas ambos. Activa *Omitir las facturas vinculadas a Norman* (`autopost.skip_linked`) para que no se contabilicen dos veces aquí.

`POST /api/accounting/autopost/run` ejecuta a mano la puesta al día.

<a id="bank-import-and-matching"></a>
### Importación bancaria y conciliación

*Banco → Importar*: **CSV** (las exportaciones bancarias alemanas habituales: detección de cabecera, separadores `;` o `,`, formatos de fecha e importe con coma decimal, columnas de debe/haber o importes con signo, UTF-8 y Windows-1252) y **CAMT.053** (XML, extracto de banco a cliente). Cada línea recibe una clave de deduplicación (fecha, importe, texto, contraparte), de modo que importar de nuevo el mismo archivo no añade nada.

*Banco → Conectar cuenta bancaria* (sincronización bancaria): las transacciones contabilizadas de una cuenta empresarial llegan solas a través de **Enable Banking**, un proveedor de acceso PSD2 con licencia que llega a casi todos los bancos y cajas de ahorros alemanes. Solo lectura: saldos y transacciones contabilizadas, sin pagos. La agencia registra una vez una aplicación de Enable Banking (*Acceso de agencia*: ID de la aplicación + clave privada RSA, guardadas cifradas; la URL de redirección `…/oauth/bank/enablebanking/callback` se introduce en Enable Banking). Una persona con el derecho «Configuración» elige entonces el banco, inicia sesión en el propio banco (HyperLevel nunca ve la contraseña del banco) y el consentimiento dura hasta 180 días; la tarjeta avisa 14 días antes de que termine y ofrece «Volver a conectar». La primera sincronización empieza el día siguiente a la última línea ya importada de un archivo de extracto de esa cuenta (si no, 90 días atrás), de modo que las importaciones de archivos y la sincronización no se duplican; las líneas que llevan la referencia propia del banco se identifican por IBAN + referencia. Después, una tarea en segundo plano lee cada conexión aproximadamente cada 8 horas (los bancos permiten cuatro lecturas desatendidas al día según PSD2); «Obtener ahora» envía la IP y el navegador de la persona, lo que lo convierte en una lectura con el titular de la cuenta presente. Las líneas nuevas se concilian de inmediato con facturas y justificantes abiertos; las transacciones pendientes (aún no contabilizadas) se omiten. «Desconectar» pone fin al consentimiento en el banco; las líneas ya obtenidas permanecen. Servidor: `server/services/bank-sync.ts` (cliente, asignación), `server/modules/accounting-bank-sync.ts` (rutas, tarea).

La conciliación propone, para cada línea, facturas abiertas (dinero entrante) o justificantes abiertos (dinero saliente) con una puntuación basada en el número de factura en el concepto (60), el importe (35) y el nombre de la contraparte (15); a partir de 50 puntos es candidato, y un único candidato claro se preselecciona. **No se contabiliza nada sin un clic** (*Confirmar*): confirmar contabiliza el pago en la **fecha del banco** (se permiten pagos parciales), `book` asienta una línea en una cuenta de tu elección (comisiones, intereses, privado), `ignore` la oculta. Todo se puede restablecer hasta que el periodo esté bloqueado.

<a id="reports"></a>
### Informes

Todos los informes se calculan a partir del libro mayor y son vistas previas para el asesor fiscal.

- **EÜR** (criterio de caja, por cobros y pagos): ingresos y gastos empresariales por grupo, IVA repercutido y soportado, IVA abonado a Hacienda, amortización de activos mostrada como compras de activos, beneficio. Los apuntes a crédito cuentan cuando se contabiliza la liquidación (proporcional en los pagos parciales); el impuesto de la inversión del sujeto pasivo se compensa.
- **SuSa** (Summen- und Saldenliste, balance de sumas y saldos) y **BWA** por grupos; las cuentas de balance se arrastran de un año a otro, las cuentas de pérdidas y ganancias se reinician con el ejercicio fiscal.
- **USt-Voranmeldung** (declaración previa del IVA): las cifras clave **81, 86, 41, 43, 21, 46/47, 66, 67** y el importe a pagar, para un mes, trimestre o año, según la fecha de factura (Soll) o el pago (Ist). *Solo preparación: sin ELSTER.*
- **Partidas abiertas** (cuentas a cobrar y a pagar) con antigüedad y días de retraso, a una fecha determinada.
- **Diario** como CSV (punto y coma, UTF-8 con BOM, fórmulas neutralizadas).

<a id="datev-export-buchungsstapel-extf"></a>
### Exportación DATEV (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` muestra lo que se exportaría; `GET /api/accounting/datev/export?from=&to=` descarga el archivo. Formato, para que tu asesor sepa qué esperar:

- **EXTF**, versión de cabecera **700**, categoría de datos **21** (Buchungsstapel), versión de formato **13**; la fila de cabecera tiene 31 campos (nombre del formato, número de asesor y de cliente, inicio del ejercicio fiscal, longitud de cuenta, intervalo de fechas, nombre, moneda EUR …), la segunda fila contiene los **125 encabezados de columna** de esa versión, y después una fila por apunte.
- **Codificación: Windows-1252** («ANSI» de DATEV), sin marca de orden de bytes, finales de línea **CR LF**, `;` como separador, texto entre comillas dobles (comillas duplicadas), importes con coma decimal y sin separador de miles. Los caracteres que no existen en Windows-1252 se sustituyen por `?`.
- Columnas usadas: *Umsatz* (bruto), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (número de documento, restringido a los caracteres que permite DATEV), *Buchungstext* (60 caracteres), *Beleglink* (`BEDI "<GUID>"`, consulta los documentos más abajo), *Festschreibung* (0), *Fälligkeit*. Todas las demás columnas están presentes y vacías.
- **Impuestos:** el importe se exporta **bruto** y el impuesto lo transporta la **BU-Schlüssel** (o la cuenta, si es una cuenta automática; la exportación comprueba que una cuenta con función automática no reciba además una clave BU). DATEV desglosa el impuesto por sí mismo, así que no se exportan filas de IVA separadas.
- **Documentos:** `GET /api/accounting/datev/documents?from=&to=` es un ZIP (almacenado, sin compresión) para **DATEV Belegtransfer / DATEV Unternehmen online** con
  - `document.xml` en el formato de DATEV *Document v06.0* (espacio de nombres `http://xml.datev.de/bedi/tps/document/v06.0`): cabecera con fecha, número de asesor y de cliente (cuando encajan en el esquema) y el nombre de la empresa; un `document` por archivo con un **GUID**, `type="1"` (**Rechnungseingang**: justificantes contabilizados) o `type="2"` (**Rechnungsausgang**: facturas y notas de crédito contabilizadas desde la facturación), `processID="1"` (*buchungsrelevant*; `&process=archive` da `2`, solo archivo), una breve descripción y palabras clave, y el archivo como `extension xsi:type="File"`;
  - los archivos: el justificante original y, para una factura, su **primer PDF archivado** (el que se envió: ZUGFeRD o simple) o, si no se archivó ninguno, un PDF generado en el momento;
  - `index.csv` (asiento, fechas, número de documento, interlocutor, importe, archivo, SHA-256 con comprobación, Rechnungseingang/-ausgang, GUID); `&index=0` lo omite si Belegtransfer solo debe ver `document.xml` y los archivos.
- **Beleglink:** las filas EXTF de un asiento con documento llevan `BEDI "<GUID>"` en la columna *Beleglink*, con el mismo GUID que ese documento en `document.xml`. El GUID se deriva de la subcuenta y del documento, de modo que el Buchungsstapel y el ZIP de documentos coinciden sin importar cuándo ni en qué orden se exporten. Los pagos no llevan enlace (su documento es la factura). `&beleglink=0` en la exportación deja la columna vacía (si los documentos no van a DATEV). Importa primero los documentos y después el Buchungsstapel, para que DATEV pueda resolver los enlaces.
- **Límites de la exportación de documentos:** no se valida contra el XSD de DATEV en el conjunto de pruebas (el formato sigue el esquema publicado por DATEV), como máximo 4.999 documentos por ZIP (elige un periodo más corto), sin archivos de datos del libro mayor (`accountsReceivableLedger`/`accountsPayableLedger`) y sin carpetas de repositorio; los documentos de asientos manuales sin justificante no se incluyen.
- No cubierto: centros de coste, Skonto (descuento por pronto pago), anticipos, casos especiales de DATEV Rechnungswesen, los formatos XML de libro mayor de la interfaz XML de DATEV.
- **Prueba una importación con tu asesor antes de fiarte de ella.** El formato sigue la descripción publicada por DATEV; la exportación no está certificada por DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Inventario y compras

*Inventario y compras*: pestañas Existencias · Movimientos · Ubicaciones · Recuento de inventario · Pedidos de compra · Valoración · Configuración.

- Los **artículos** tienen un SKU (único por subcuenta), nombre, unidad, **EAN** (validado: dígito de control EAN-8/13, UPC-A, GTIN-14), **variantes** opcionales (un artículo puede tener un artículo padre), un vínculo con un **producto** del módulo de Productos, stock mínimo, cantidad de reposición y un proveedor (un contacto del CRM más el número de artículo del proveedor). Los artículos con historial solo se pueden desactivar.
- **Ubicaciones** (lugares de almacenamiento); una ubicación predeterminada («Hauptlager»). Una ubicación con existencias no se puede desactivar.
- **Movimientos:** entrada de mercancías (con coste unitario), salida de mercancías, traspaso entre ubicaciones, corrección (también negativa). El registro de movimientos es solo de adición y conserva el coste medio ponderado tras cada movimiento (de modo que la valoración se puede calcular **a cualquier fecha**). Las existencias negativas se rechazan salvo que *Permitir existencias negativas* esté activado.
- **Salida automática de mercancías:** cuando una factura se **paga** (valor predeterminado), se **envía** o nunca (*Configuración → Salida automática de mercancías*), se da salida a las existencias de las líneas de la factura. Una línea se asocia a un artículo por el SKU en su texto (`[SKU-123]` o el nombre completo), el producto vinculado o el nombre del artículo; las coincidencias ambiguas se omiten, nunca se adivinan. `POST /api/inventory/issue-from-invoice/:id` lo ejecuta a mano; cada factura se procesa una sola vez. Los **pedidos de la tienda online** pagados siempre retiran sus mercancías (el SKU de la variante está en la línea de la factura); las variantes y las existencias de la tienda son estos artículos ([store.md](store.md#products-variants-and-stock)).
- **Stock mínimo:** cuando las existencias bajan hasta el mínimo o por debajo, **una vez por cada bajada** se dispara el evento `stock.low` (disparador de workflow, con el contacto del proveedor), y los usuarios con el área *Inventario* reciben una notificación push. Subir el mínimo o reponer lo vuelve a armar.
- **Recuento de inventario (Inventur):** un recuento lista las cantidades esperadas (congeladas al iniciarlo); introduce lo que has contado; al cerrarlo se contabilizan las **diferencias** como movimientos de corrección.
- **Pedidos de compra:** borrador → pedido (opcionalmente enviado por correo al contacto del proveedor) → recibido parcialmente → recibido. Al recibir se contabiliza la entrada de mercancías con el coste unitario del pedido y se dispara `purchase_order.received`.
- **Valoración:** valor de las existencias a coste medio ponderado, por artículo y ubicación, a hoy o a cualquier fecha pasada (la fecha de corte termina a medianoche en la zona horaria de la subcuenta); exportación a CSV.

<a id="3-hr-basics"></a>
## 3. Conceptos básicos de RR. HH.

*Recursos humanos*: pestañas para el personal de RR. HH.: Empleados · Ausencias · Calendario · Cuentas de vacaciones · Jornada laboral · Listas de comprobación · Festivos · Configuración; además de **Mi área** para cada empleado.

- Los **empleados** pueden ser accesos de HyperLevel o personas sin ningún acceso. Datos del contrato: número (P-001 …), nombre, datos de contacto, puesto, departamento, responsable (un acceso), tipo de empleo (jornada completa, parcial, minijob, en prácticas, autónomo), fecha de inicio/fin, periodo de prueba, plazo de preaviso, horas semanales, **días laborables** (p. ej. de lunes a jueves), días de vacaciones al año, **estado federado** para los festivos, notas internas (solo RR. HH.). Se puede vincular un contacto del CRM para que los workflows puedan llegar a la persona. Solo se puede eliminar a personas que ya se han ido, y por quienes pueden ver datos sensibles; los plazos de conservación de la documentación salarial (Lohnunterlagen, 6–10 años) son responsabilidad del empleador.
- Los **campos sensibles** se guardan en un único bloque cifrado (AES-256-GCM, la misma gestión de claves que otros secretos) y requieren la segunda barrera descrita antes. Los **documentos** (contrato, certificados, nóminas …, 8 MB, PDF/imágenes/texto/Office) tienen una visibilidad: *Solo RR. HH.*, *El empleado puede verlo* o *Sensible*.
- **Ausencias:** tipos **vacaciones**, **baja por enfermedad** y **otras** (con una etiqueta como permiso especial). Los días laborables se cuentan a partir de los días laborables del empleado, los **festivos del estado federado** y los medios días (inicio y/o fin). La solicitud se comprueba: no antes del inicio ni después del fin del empleo, sin solapamientos (dos medios días en un mismo día están bien), **saldo** suficiente para las vacaciones (por año natural, también a través del cambio de año), y los empleados no pueden reservar vacaciones en el pasado. Las **bajas por enfermedad** registran que alguien está ausente, **nunca por qué** (datos de salud): no se guarda ningún motivo; un indicador opcional señala que existe un justificante médico. Se aprueban automáticamente si *Configuración → Las bajas por enfermedad no necesitan aprobación* está activado. Las vacaciones y otros permisos pasan por **solicitud → aprobación** por RR. HH. o por el responsable del empleado; **nadie aprueba su propia solicitud** (salvo los administradores de la agencia: nadie está por encima de ellos). RR. HH. puede introducir una ausencia ya aprobada directamente, o superar el saldo deliberadamente (`force`).
- **Calendario del equipo:** RR. HH. ve todos los tipos y estados; los compañeros ven las ausencias aprobadas como «Vacaciones» o simplemente «ausente» (la baja por enfermedad nunca como tal) y sus propias solicitudes.
- **Cálculo de permisos** (`server/services/hr-leave.ts`, funciones puras, con pruebas):
  - *Festivos:* los basados en la Pascua (Viernes Santo, Lunes de Pascua, Ascensión, Lunes de Pentecostés, Corpus Christi) y los festivos fijos por Bundesland, incluidos Reyes (BW, BY, ST), Día de la Mujer (BE, MV desde 2023), Día de la Reforma, Todos los Santos, Día de Penitencia y Oración (SN), Día Mundial del Niño (TH) y los festivos puntuales de Berlín. Los festivos locales que se aplican solo en partes de un estado (p. ej. la Asunción en Baviera, la Fiesta de la Paz de Augsburgo) **no** están incluidos.
  - *Derecho:* los días anuales completos para un año completo; en el año de incorporación o de salida, **1/12 por cada mes completo de empleo**, una fracción de al menos medio día se redondea hacia arriba, una menor se conserva (§ 5 BUrlG).
  - *Saldo:* derecho + arrastre + ajustes − vacaciones aprobadas; las vacaciones solicitadas están *pendientes* y reducen lo *disponible*. El **arrastre** se introduce por año (el sistema sugiere el resto no usado del año anterior, limitado por *Máximo de días de arrastre*); el arrastre no usado hasta la **fecha de caducidad** (por defecto el 31 de marzo, se puede desactivar) se pierde; las vacaciones tomadas hasta entonces usan primero el arrastre.
- **Listas de comprobación:** las plantillas estándar de **incorporación (onboarding)** y **salida (offboarding)** se crean una vez por subcuenta (edítalas o sustitúyelas); al iniciar una para un empleado se fijan las fechas de vencimiento a partir de la fecha de inicio (incorporación) o de fin (salida). Los elementos corresponden a RR. HH., al empleado, al responsable o a TI; los empleados marcan los suyos.
- **Resumen de jornada laboral:** por empleado, las horas objetivo de un periodo (horas semanales repartidas entre los días laborables, menos festivos y ausencias aprobadas), los días de ausencia y, cuando hay un módulo de control horario conectado, las horas registradas y la diferencia. Las horas proceden del control horario del planificador de proyectos (*Zeiterfassung*), asociadas por acceso: entradas terminadas que no se rechazaron en una hoja de horas, contadas por día en la zona horaria de la subcuenta. Consulta [Hooks](#hooks-for-other-modules). RR. HH. por sí mismo no registra el tiempo.

<a id="agents-workflows-and-api"></a>
## Agentes, workflows y API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Herramientas MCP (agente de HyperLevel, Claude, Codex)

| Herramienta | Área | Qué hace |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Asientos, ingresos, gastos, resultado, principales tipos de coste, cuentas a cobrar/pagar abiertas de un periodo |
| `ghl_euer_report` | accounting | EÜR de un año o periodo |
| `ghl_vat_overview` | accounting | Cifras clave de la declaración de IVA de un mes/trimestre/año |
| `ghl_open_items` | accounting | Cuentas a cobrar o a pagar abiertas |
| `ghl_receipt_status` | accounting | Recuentos de la bandeja de justificantes y los últimos justificantes, o uno concreto |
| `ghl_stock_levels` | inventory | Existencias por artículo (búsqueda, solo bajo mínimos) |
| `ghl_low_stock` | inventory | Artículos en el mínimo o por debajo |
| `ghl_stock_movement` | inventory | Contabilizar una entrada, salida o corrección (modifica las existencias) |
| `ghl_create_absence_request` | personal | Presentar una solicitud de ausencia para un empleado (por ID o correo): nunca aprueba, nunca se salta las comprobaciones, nunca ve campos sensibles |

Las herramientas se ejecutan a través de las rutas habituales, por lo que se aplican los mismos permisos, el mismo aislamiento y el mismo registro de auditoría; están en el grupo de herramientas *Back office*.

<a id="workflow-triggers"></a>
### Disparadores de workflow

| Disparador | Se activa cuando | Datos del evento |
| --- | --- | --- |
| `stock.low` | las existencias bajan hasta el mínimo o por debajo (una vez por cada bajada) | `contactId` (proveedor), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | un pedido de compra se recibe por completo | ID y número del pedido, proveedor |
| `receipt.received` | llegó un justificante (subida, foto, correo) | `receiptId`, `source`, `file` |
| `receipt.booked` | se contabilizó un justificante | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | se solicitó o se registró una ausencia | `contactId` (vinculado o por correo), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | aprobada (también las bajas por enfermedad confirmadas automáticamente) | igual |
| `absence.rejected` | rechazada | igual |

Los workflows necesitan un contacto para ejecutarse; cuando un evento no tiene ninguno (un empleado sin contacto del CRM ni coincidencia de correo), el workflow no se inicia. Las notificaciones push van a los aprobadores (solicitud), al empleado (decisión) y a los usuarios de *Inventario* (stock bajo).

<a id="api-overview"></a>
### Resumen de la API

Todas las rutas son rutas de subcuenta (`x-location-id` o una clave de API) y están enumeradas en `docs/api.md`. En resumen:

- `/api/accounting/…`: `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…`: `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…`: `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…`: el registro propio de quien llama: `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…`: el buzón público de justificantes (JSON, hasta 24 MB y 10 adjuntos por llamada, protegido con clave)

<a id="mobile-api"></a>
### API móvil

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) y `GET /api/mobile/stock/low`: relés finos hacia las rutas anteriores con las mismas áreas y comprobaciones (documentados en `docs/api.md` → Mobile-App). Un token de dispositivo nunca llega a `/api/hr`, así que los campos sensibles permanecen cerrados en el teléfono.

<a id="hooks-for-other-modules"></a>
## Hooks para otros módulos

- `app.services.stripeEvents: ((app, event) => void)[]`: el módulo de Stripe los llama para los eventos que no gestiona por sí mismo; la contabilidad los usa para payouts, comisiones y reembolsos.
- `app.services.accounting`: lo usa el lado de facturas (y las pruebas) para disparar una contabilización de puesta al día; `app.services.accountingPending` / `accountingFlush` permiten que las pruebas y el apagado esperen al trabajo en segundo plano.
- **Control horario (planificador de proyectos) ↔ RR. HH.**, ambas direcciones son hooks de servicio sencillos, de modo que cualquiera de los dos lados se puede sustituir:
  - RR. HH. **ofrece** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (ausencias aprobadas y festivos del estado federado de la persona, `value` 1 o 0,5) y `app.services.absences.targetHours(locationId, userId, from, to)` → horas o `null` cuando el acceso no es un empleado.
  - RR. HH. **consume** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (síncrono o una promesa). Si ningún módulo lo proporciona, el resumen de jornada laboral muestra solo las horas objetivo y las ausencias (`tracking_connected: false`).
  - `modules/backoffice-time.ts` es el pegamento para el planificador: registra `workingTimeProvider` a partir de `pm_time_entries` (solo lectura, suma solo por acceso: no sale ninguna nota, tarea ni proyecto) cuando esa tabla existe y ningún otro módulo ha registrado antes un proveedor.
- `app.services.hrBalance(locationId, employeeId, year)`: saldo de vacaciones; `app.services.hrHolidays(year, state)`: los festivos.
- `app.services.privacyErase`: contabilidad, inventario y RR. HH. registran hooks que **desvinculan** a un contacto borrado en lugar de eliminar registros que deben conservarse.

<a id="self-hosting-checklist"></a>
## Lista de comprobación para autoalojamiento

Sin paquetes nuevos y sin variables de entorno nuevas. Por subcuenta:

1. **Contabilidad → Configuración:** elige SKR03/SKR04, revisa la asignación, el modo de IVA, Soll/Ist y el inicio del ejercicio fiscal; introduce el número de asesor y de cliente si el asesor usa DATEV; decide si se omiten las facturas vinculadas a Norman.
2. **Buzón de justificantes (opcional):** apunta un servicio de reenvío de correo a la URL que se muestra en *Configuración → Buzón de justificantes* (`/hooks/<sub-account>/receipts?key=…`, JSON con `from`, `subject` y `attachments: [{ filename, content_type, content (base64) }]`, hasta 10 por correo). Mantén la clave en secreto; rótala si se ha filtrado; añade remitentes permitidos.
3. **Lectura con IA (opcional):** añade una conexión de IA con un modelo con capacidad de visión (Anthropic u OpenAI) en *Configuración → IA*. Sin ella, los justificantes se introducen a mano. Los justificantes reales salen de tu servidor hacia ese proveedor: indícalo en tu aviso de privacidad.
4. **Stripe (opcional):** basta con el webhook de Stripe existente; asegúrate de que también entregue `payout.paid` y `charge.refunded` para los asientos de la cuenta puente.
5. **Permisos:** da `accounting` al contable, `inventory` al personal de almacén, `personal` al personal de RR. HH. (de forma explícita) y, para las pocas personas que pueden ver salarios, inclúyelas en *Recursos humanos → Configuración*. Vincula a los empleados con sus accesos para que puedan presentar ausencias.
6. **Copias de seguridad:** el libro mayor, el archivo de documentos (`<data dir>/acc-docs`) y los documentos de RR. HH. (`<data dir>/hr-docs`) forman parte de lo que debe copiarse; la copia de seguridad de la base de datos de la plataforma cubre las tablas, no los archivos.
7. **Festivos:** define el estado federado predeterminado por subcuenta y por empleado donde difiera.

<a id="not-included"></a>
## No incluido

Transmisión a ELSTER, cumplimiento GoBD certificado, FinTS/EBICS (la sincronización bancaria es PSD2 mediante Enable Banking, solo lectura), nóminas (Lohnabrechnung), control horario, XML de libro mayor de DATEV (Rechnungsdaten) y contabilidad de costes, asientos multimoneda (el campo de moneda existe, los valores son EUR), calendarios de amortización (los activos se contabilizan como compras) y festivos locales por debajo del nivel de estado federado.
