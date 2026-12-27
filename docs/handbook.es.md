[English](handbook.md) · [Deutsch](handbook.de.md) · **Español** · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Manual: Hacerse cargo de la empresa con HyperLevel

Este manual es la versión impresa de la guía completa **“Hacerse cargo de la empresa”** de la **Academia** (la opción *Academia* del menú de HyperLevel). En 14 capítulos acompaña a quien toma el relevo por todo lo necesario para dirigir la empresa: desde el acceso seguro y la rutina diaria hasta el funcionamiento del servidor. En total lleva unas 5 horas; cada capítulo se puede hacer por separado y continuar más tarde.

> Lo mejor es hacer los capítulos directamente en la app: allí la guía resalta cada campo y cada botón, lo explica y espera a que lo pruebes. Para practicar, la Academia puede crear una **empresa de práctica** con clientes inventados: ahí no se puede romper nada y no se envía nada.

**Contenido**

1. [Acceso y seguridad](#capítulo-1-acceso-y-seguridad) – Contraseña, inicio de sesión en dos pasos, dispositivos, quién tiene acceso – y dónde se guardan las credenciales (nunca en texto plano).
2. [Resumen de la agencia](#capítulo-2-resumen-de-la-agencia) – Proyectos y clientes, selector de proyectos, Ctrl+K y las sesiones de Claude de cada proyecto.
3. [Rutina diaria](#capítulo-3-rutina-diaria) – La ronda de 15 minutos de cada mañana: bandeja de entrada (incl. WhatsApp y llamadas), tareas, citas, pipeline, tickets – y tu propio panel.
4. [Clientes y proyectos](#capítulo-4-clientes-y-proyectos) – Fichas de contactos y empresas, objetos y propiedades personalizados, ficha del proyecto, monitorización del sitio web, documentos y artefactos de Claude.
5. [Marketing](#capítulo-5-marketing) – Campañas con el diseñador de correos, Social Planner, automatizaciones, atribución, afiliados, publicidad, lead scoring e informes de marketing.
6. [Sitios web y funnels](#capítulo-6-sitios-web-y-funnels) – Constructor de páginas, blog, pruebas A/B, formularios, reserva de calendario y dominios propios.
7. [Cursos y comunidad](#capítulo-7-cursos-y-comunidad) – Cursos en línea, área de miembros y grupos de comunidad – acceso, moderación, miembros.
8. [Ingresos](#capítulo-8-ingresos) – Facturas y presupuestos, Stripe, productos y enlaces de compra, contabilidad con Norman, contratos.
9. [Reputación](#capítulo-9-reputación) – Recoger reseñas, conectar el perfil de Google, responder a las reseñas.
10. [Servicio y soporte](#capítulo-10-servicio-y-soporte) – Tickets y SLA, asignación, buzón de soporte, base de conocimiento, satisfacción (CSAT/NPS) y clientes en riesgo en el health score.
11. [IA](#capítulo-11-ia) – Asistente de IA en la bandeja de entrada y el chat, agente telefónico de IA y las herramientas de Claude (MCP).
12. [Configuración e integraciones](#capítulo-12-configuración-e-integraciones) – Canales, telefonía, Stripe, catálogo de integraciones, Zapier/Make/n8n, importación de HubSpot, OAuth, Todoist, Supabase, app para Android, SaaS, marca blanca, dominios, snapshots.
13. [Operaciones](#capítulo-13-operaciones) – Copias de seguridad, registro, la rutina semanal de recursos del servidor y qué hacer si un sitio web está caído.
14. [Lista de comprobación final](#capítulo-14-lista-de-comprobación-final) – Marca todo: accesos, envíos, pagos, copias de seguridad, sitios web, automatizaciones – y la empresa será tuya.

---

## Capítulo 1: Acceso y seguridad

Contraseña, inicio de sesión en dos pasos, dispositivos, quién tiene acceso – y dónde se guardan las credenciales (nunca en texto plano). *(unos 20 minutos)*

1. **Te damos la bienvenida al traspaso** – Esta guía te lleva en 14 capítulos por todo lo que necesitas para dirigir la empresa con HyperLevel. Cada capítulo dura entre 10 y 35 minutos. Pausa cuando quieras con ✕ – en la Academia continúas justo donde lo dejaste.
2. **Regla básica para las credenciales** – Las contraseñas, claves de API y tokens van en un **gestor de contraseñas** (p. ej. 1Password o Bitwarden) – nunca en notas, correos, chats ni en la ficha del proyecto. HyperLevel nunca vuelve a mostrar los secretos guardados, solo “guardado”.
3. **Tu contraseña** *(Configuración → Mi cuenta)* – ¿Te dio tu contraseña otra persona? Entonces cámbiala ahora – larga, única y generada con el gestor de contraseñas.
4. **Activa el inicio de sesión en dos pasos** – Con 2FA ya no basta con una contraseña robada. Al iniciar sesión, HyperLevel te pide además un código de 6 dígitos de tu app de autenticación. – *Cómo se hace:* Haz clic en **Configurar 2FA**, escanea el código QR con la app e introduce el código.
5. **Guarda los códigos de respaldo** – Tras activarlo aparecen códigos de respaldo. Guárdalos en el gestor de contraseñas o imprímelos – te ayudan si pierdes el móvil.
6. **Dispositivos con sesión iniciada** – En un traspaso: cierra la sesión en todos los demás dispositivos. Después solo quedarás tú con la sesión iniciada.
7. **¿Quién tiene acceso?** *(Configuración → Equipo)* – Elimina los accesos de antiguos empleados y revisa quién es **Admin**. Cada admin debería tener la señal verde de 2FA – si no, “Restablecer 2FA” y que lo configure de nuevo.
8. **Estado del traspaso** *(Academia)* – Aquí ves de un vistazo quién aún no tiene 2FA, qué está configurado y qué falta. Volveremos a esto al final.
9. **Claves para Claude y compañía** *(Agencia → API y MCP)* – Las claves de agencia permiten el acceso a Claude (MCP) y a otros programas. Elimina las claves desconocidas o antiguas; las nuevas se muestran una sola vez – guárdalas enseguida en el gestor de contraseñas.
10. **Claves de API de la subcuenta** *(Configuración → API y webhooks)* – Lo mismo en cada subcuenta: elimina lo que no conozcas. “Último uso” muestra qué se sigue necesitando.
11. **Cuentas fuera de HyperLevel** – Haz una lista de todas las cuentas que pertenecen a la empresa: proveedor de dominios, servidor (p. ej. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, buzón de correo. Para cada una: acceso en el gestor de contraseñas, 2FA activado y correos de facturación y contacto al día.

**Lo que has aprendido:**

- Dónde van las credenciales: en el gestor de contraseñas, nunca en notas ni correos
- Proteger tu propio acceso con 2FA y códigos de respaldo
- Cerrar la sesión de dispositivos ajenos
- Revisar accesos, admins y claves

Más información: [Funciones: seguridad](../README.md#features)

---

## Capítulo 2: Resumen de la agencia

Proyectos y clientes, selector de proyectos, Ctrl+K y las sesiones de Claude de cada proyecto. *(unos 15 minutos)*

1. **Todos los proyectos** *(Agencia → Proyectos)* – Cada tarjeta es un proyecto o cliente (subcuenta) – con estado, disponibilidad del sitio web, oportunidades abiertas, tareas y correo. Un clic te lleva dentro.
2. **Tu proyecto** *(Proyecto)* – Cada proyecto tiene una ficha: qué es, cómo va y dónde está cada cosa.
3. **Selector de proyectos** – Arriba a la izquierda cambias entre proyectos – con búsqueda. Los usados recientemente aparecen primero.
4. **Ctrl+K** – La barra de comandos encuentra proyectos, páginas, documentos y sesiones de Claude. – *Cómo se hace:* Haz clic en **Ir a** o pulsa Ctrl+K.
5. **Pruébalo** – Escribe el nombre de un proyecto y pulsa Enter. Esc cierra la barra.
6. **Sesiones de Claude** – Muchos proyectos tienen una sesión de Claude (claude.ai/code) en la que se trabaja en el proyecto. El enlace está aquí y en el botón de Claude – así también retomas el desarrollo en curso.
7. **Documentos y artefactos** – Informes, conceptos y artefactos de Claude del proyecto. Léelos una vez al hacer el traspaso.
8. **Clientes** *(Agencia → Clientes)* – Todos los clientes con contactos, sitios web e inicios de sesión. Aquí también creas clientes nuevos.
9. **En todos los proyectos** *(Agencia → Proyectos)* – Contactos, oportunidades, tareas y documentos también están disponibles entre proyectos – práctico para el resumen de la mañana.
10. **La ayuda siempre está a mano** – Si en una página no sabes cómo seguir, haz clic arriba a la derecha en **?** – ahí empieza el recorrido adecuado.

**Lo que has aprendido:**

- Encontrar todos los proyectos y clientes
- Saltar rápido con el selector de proyectos y Ctrl+K
- Dónde están las sesiones de Claude y los documentos de un proyecto
- Usar las listas de todos los proyectos

Más información: [Como agencia](../README.md#features)

---

## Capítulo 3: Rutina diaria

La ronda de 15 minutos de cada mañana: bandeja de entrada (incl. WhatsApp y llamadas), tareas, citas, pipeline, tickets – y tu propio panel. *(unos 20 minutos)*

1. **La ronda de la mañana** – Cada mañana la misma ronda, unos 15 minutos: 1. panel, 2. bandeja de entrada, 3. llamadas perdidas, 4. tareas, 5. citas, 6. pipeline – y si hacéis atención al cliente: 7. tickets. Con varios proyectos: primero el resumen de la agencia.
2. **1. Panel** *(Dashboard)* – Basta una mirada: contactos nuevos, mensajes, citas, ingresos. ¿Cifras inusuales? Investiga.
3. **2. Bandeja de entrada: solo lo nuevo** *(Conversaciones)* – Correo, SMS, WhatsApp, Messenger, Instagram, chat y llamadas llegan todos aquí. – *Cómo se hace:* Haz clic en **Nuevo**.
4. **Trabajar los mensajes** – De arriba abajo: abrir, responder o apuntar como tarea. En “Borradores” esperan tu aprobación las respuestas del asistente de IA y los borradores de correo importados.
5. **Responder** – Elige el canal abajo en el historial y escribe. En WhatsApp rige la ventana de 24 horas – después, solo con plantilla.
6. **3. Llamadas perdidas** *(Llamadas)* – Quién llamó y no consiguió hablar con nadie – con buzón de voz para escuchar. – *Cómo se hace:* Haz clic en **Perdidas**.
7. **Devolver la llamada** – “Devolver llamada” suena primero en tu teléfono (móvil o navegador) y luego conecta.
8. **4. Tareas** *(Tareas)* – ¿Qué vence hoy y qué está vencido (en rojo)? Marca lo hecho y crea lo nuevo con fecha.
9. **5. Citas** *(Calendario)* – Las próximas citas. Después de una cita, marca el estado (asistió / no asistió) – cuenta para el panel y puede iniciar automatizaciones.
10. **6. Pipeline** *(Oportunidades)* – Avanza las oportunidades, actualiza valores, marca las ganadas y las perdidas. Un pipeline bien cuidado es tu previsión de ingresos.
11. **7. Tickets** *(Tickets)* – ¿Hacéis soporte? Ordena por “SLA primero” y filtra por “Sin asignar” – lo que está en riesgo se atiende primero. Más en el capítulo “Servicio y soporte”.
12. **Tu panel de la mañana** *(Informes)* – En **Informes** creas con un clic un panel a partir de una plantilla (p. ej. “Ventas” o “Actividad”) – y te lo envían cada mañana con “Por correo”.
13. **Todos los proyectos a la vez** *(Agencia → Tareas)* – Con varios proyectos: Agencia → Tareas muestra todas las tareas abiertas de todos los proyectos, las vencidas primero.
14. **Consejo: notificaciones push en el móvil** *(Configuración → Mi cuenta)* – Activa las notificaciones push y no tendrás que estar mirando todo el rato: mensajes nuevos, tareas por vencer, pagos.

**Lo que has aprendido:**

- El orden fijo de la ronda de la mañana
- Atender los mensajes sin leer y las llamadas perdidas
- Tener a la vista tareas y citas
- Cuidar el pipeline
- Usar un panel propio en Informes

Más información: [Resumen de funciones](../README.md#features)

---

## Capítulo 4: Clientes y proyectos

Fichas de contactos y empresas, objetos y propiedades personalizados, ficha del proyecto, monitorización del sitio web, documentos y artefactos de Claude. *(unos 25 minutos)*

1. **Encontrar a un cliente** *(Contactos)* – Nombre, correo, teléfono o empresa – la búsqueda lo encuentra todo. – *Cómo se hace:* Busca a un cliente, p. ej. “Anna”.
2. **Abrir** – Un clic en la fila abre la ficha del contacto con todos sus datos y el historial. – *Cómo se hace:* Haz clic en un contacto.
3. **La ficha** – Todos los datos, campos propios, etiquetas, “No molestar” y acciones: llamar, pedir una reseña, crear una factura.
4. **El historial** – Todo lo que ha pasado con el cliente: mensajes, citas, formularios, compras, notas, tareas. En clientes importantes, léelo todo una vez.
5. **Etiquetas** – Las etiquetas controlan boletines, automatizaciones y accesos a cursos. Cámbialas con cuidado – quitar una etiqueta puede, por ejemplo, retirar el acceso a un curso.
6. **Empresas** *(Empresas)* – Los contactos pertenecen a empresas – automáticamente por el campo “Empresa” o por el dominio del correo. La página de la empresa muestra todos sus contactos, oportunidades, tickets y tareas.
7. **Empresas duplicadas** – Tras un traspaso es frecuente que haya empresas duplicadas (“Muster GmbH” y “Muster”). Busca por el nombre y únelas en la página de la empresa con “Fusionar”.
8. **Objetos personalizados** *(Objetos)* – ¿Hay objetos propios como proyectos, contratos o vehículos? Aparecen aquí y en la barra lateral – con registros y vínculos a contactos y empresas.
9. **La ficha del proyecto** *(Proyecto)* – ¿Qué es el proyecto, qué objetivos, enlaces y servidores tiene? Mantenla al día – es la memoria de la empresa.
10. **Monitorización del sitio web** – Verde = el sitio web responde. Se comprueba cada 10 minutos; si cae, recibes un aviso.
11. **Añadir el sitio web** – Si falta la dirección, la monitorización también está desactivada.
12. **Documentos y artefactos** – Conceptos, informes y artefactos de Claude. Claude guarda los informes aquí directamente mediante las herramientas MCP.
13. **Todos los documentos** *(Agencia → Documentos)* – Todos los documentos de todos los proyectos en un solo lugar – también se encuentran con Ctrl+K.
14. **Propiedades** *(Propiedades)* – ¿Te falta algún dato (p. ej. “Fin del contrato”)? En Propiedades creas campos propios para contactos, empresas, oportunidades y objetos personalizados – en grupos y con texto de ayuda.

**Lo que has aprendido:**

- Encontrar a un cliente y ver todo sobre él
- Usar bien las etiquetas y las notas
- Empresas, objetos personalizados y propiedades
- Mantener al día la ficha del proyecto
- Monitorización del sitio web, documentos y artefactos de Claude

Más información: [Funciones: contactos y proyectos](../README.md#features)

---

## Capítulo 5: Marketing

Campañas con el diseñador de correos, Social Planner, automatizaciones, atribución, afiliados, publicidad, lead scoring e informes de marketing. *(unos 30 minutos)*

1. **¿Qué está en marcha ahora?** – En un traspaso, mira primero qué ocurre automáticamente: automatizaciones activas, campañas programadas, publicaciones sociales programadas. Primero entender, después cambiar.
2. **Campañas** *(Campañas)* – Boletines por correo o SMS. Las campañas programadas salen solas – comprueba si siguen siendo válidas.
3. **Plantillas y diseñador** – Las plantillas las usan la bandeja de entrada y cada automatización. Se diseñan con el diseñador de correos (recorrido propio).
4. **Automatizaciones** *(Automatizaciones)* – Las automatizaciones funcionan en segundo plano – p. ej. correos de bienvenida, recordatorios, “Llamada perdida → SMS”. Estado “activa” significa: funciona de verdad.
5. **Revisar la lista** – Abre cada automatización activa una vez: disparador, pasos, historial. Lo que ya nadie necesita, ponlo en pausa en vez de borrarlo.
6. **Social Planner** *(Social Planner)* – Publicaciones programadas para Instagram, Facebook, LinkedIn y más en el calendario mensual.
7. **¿De dónde vienen los clientes?** *(Atribución → Informe)* – La atribución muestra leads, oportunidades e ingresos por fuente, campaña o embudo – sin seguimiento de terceros.
8. **Publicidad** – Si hay anuncios de Meta o Google conectados: coste por lead e ingresos por cada euro de publicidad por campaña. Así ves qué anuncio compensa.
9. **Afiliados** *(Afiliados)* – Los socios que te recomiendan reciben comisión. Una vez al mes: aprobar y pagar las comisiones.
10. **Lead scoring** *(Lead scoring)* – Los puntos por propiedades adecuadas y por actividad muestran quién está listo para comprar. Al superar un umbral como MQL o SQL, una automatización puede avisar a ventas – comprueba si las reglas y los umbrales siguen siendo correctos.
11. **Panel de marketing** *(Informes → Plantillas)* – La plantilla “Marketing” muestra leads nuevos, lead → oportunidad, leads por fuente y rendimiento de campañas – con un clic como panel propio.
12. **Profundizar** – Para cada área hay un recorrido de módulo con ejercicios: campañas, diseñador de correos, automatizaciones, “Recibir webhook”, Social Planner, atribución, afiliados, lead scoring e informes.

**Lo que has aprendido:**

- Qué campañas y automatizaciones están en marcha
- Dónde se diseñan boletines y plantillas
- Programar publicaciones sociales
- De dónde vienen los clientes y cuánto cuesta la publicidad
- Qué leads están listos para comprar (lead scoring)

Más información: [Atribución, afiliados y publicidad](growth.md)

---

## Capítulo 6: Sitios web y funnels

Constructor de páginas, blog, pruebas A/B, formularios, reserva de calendario y dominios propios. *(unos 30 minutos)*

1. **Todas las páginas** *(Funnels y sitios web)* – Funnels (secuencias como registro → gracias) y sitios web completos. Cada tarjeta muestra visitas y dominio.
2. **La lista** – Abre cada sitio web una vez y haz clic en “En vivo ↗”: ¿se ve todo bien, están el aviso legal y la política de privacidad?
3. **Editar** – Las páginas se componen de bloques (hero, texto, imagen, formulario, calendario, FAQ, precios …) con vista previa en vivo. El recorrido “Funnels y sitios web” lo muestra paso a paso.
4. **Blog** – Cada sitio web tiene un blog (pestaña “Blog” en el editor). Las entradas se pueden programar; Claude puede escribir borradores.
5. **Pruebas A/B** – En cada página puedes probar dos versiones una contra otra (pestaña “Prueba A/B”) y publicar la ganadora con un clic.
6. **Formularios** *(Formularios y encuestas)* – Los formularios y encuestas crean contactos e inician automatizaciones. En “Envíos” ves todo lo que ha entrado.
7. **Lista de formularios** – Vigila los envíos: si ya no entra nada, quizá un formulario esté roto o haya desaparecido del sitio web.
8. **Reserva en línea** *(Calendario)* – Los calendarios tienen una página de reservas pública. – *Cómo se hace:* Haz clic en **Calendario**.
9. **Enlace de reserva** – Este enlace está en sitios web, en correos y en el agente telefónico de IA. No lo cambies a la ligera.
10. **Dominios** *(Agencia → Dominios)* – Dominios propios: registro A en el proveedor de dominios apuntando al servidor, el HTTPS llega solo. Importante: ¡renueva los dominios a tiempo!

**Lo que has aprendido:**

- Qué sitios web y funnels hay y cómo se editan
- Dónde están el blog y las pruebas A/B
- Formularios y páginas de reserva
- Cómo funcionan los dominios

Más información: [Blog y cursos](courses.md)

---

## Capítulo 7: Cursos y comunidad

Cursos en línea, área de miembros y grupos de comunidad – acceso, moderación, miembros. *(unos 15 minutos)*

1. **Cursos** *(Cursos)* – Cursos con módulos y lecciones. Los miembros aprenden en el área de miembros, sin contraseña – reciben un enlace de acceso por correo.
2. **Lista de cursos** – Estado, lecciones, participantes. Abre un curso para ver contenido, participantes y acceso.
3. **Área de miembros** – Dirección y aspecto del área de miembros. ¡Sin un envío de correo que funcione no llegan los enlaces de acceso!
4. **Cómo se obtiene acceso** – Por etiqueta (p. ej. kauf:kurs), al comprar un producto, por automatización o a mano. Si se quita la etiqueta, el acceso desaparece.
5. **Comunidad** *(Comunidad)* – Grupos con canales, publicaciones, eventos y clasificación en el área de miembros.
6. **Moderación** – Revisa los avisos con regularidad: oculta o elimina publicaciones, o bloquea a miembros. Las publicaciones como equipo las escribes en el grupo.

**Lo que has aprendido:**

- Cómo se estructuran los cursos y cómo obtienen acceso los miembros
- El área de miembros (inicio de sesión con enlace por correo)
- Grupos de comunidad y moderación

Más información: [Comunidad](community.md)

---

## Capítulo 8: Ingresos

Facturas y presupuestos, Stripe, productos y enlaces de compra, contabilidad con Norman, contratos. *(unos 30 minutos)*

1. **Facturas** *(Facturas y presupuestos)* – Arriba: cuánto está pendiente y cuánto pagado. Una vez por semana: reclama lo vencido.
2. **La lista** – Estado de cada factura. Una insignia azul de **Norman** significa: la factura ya está en la contabilidad.
3. **Presupuestos y suscripciones** – El cliente puede aceptar los presupuestos en línea. Las suscripciones son facturas que se repiten automáticamente – comprueba si todas deben seguir activas.
4. **Datos de facturación** *(Configuración → Facturas)* – Serie de numeración, IVA, plazo de pago – y muy importante: datos bancarios y número fiscal. Si cambia la cuenta, ajústalo aquí.
5. **Stripe** *(Configuración → Stripe)* – Con Stripe los clientes pagan con tarjeta, SEPA o Apple/Google Pay. “Live” significa dinero real, “Modo de prueba” no.
6. **Comprobar el webhook** – Si aquí pone “falta”, los pagos no se contabilizan automáticamente. Las instrucciones están justo debajo.
7. **Productos y enlaces de compra** *(Productos)* – Servicios con precios. Con Stripe cada producto tiene un enlace de compra (/buy/…), opcionalmente con order bump, upsell y códigos de descuento.
8. **Contabilidad con Norman** – Claude traslada las facturas pagadas a Norman (contabilidad) mediante las herramientas MCP – con su justificante. Es responsable la sesión de Claude o tu asesoría fiscal; comprueba cada mes que todas las facturas tengan la insignia de Norman.
9. **Contratos** *(Contratos)* – Contratos a partir de plantillas, firmados en línea, con suma de verificación y registro. Puedes imprimir los contratos firmados en PDF cuando quieras.

**Lo que has aprendido:**

- Ver de un vistazo facturas pendientes y pagadas
- Revisar los datos de facturación y Stripe
- Productos, enlaces de compra y suscripciones
- Cómo llegan las facturas a la contabilidad (Norman)
- Hacer que los contratos se firmen en línea

Más información: [Stripe y pagos](stripe.md)

---

## Capítulo 9: Reputación

Recoger reseñas, conectar el perfil de Google, responder a las reseñas. *(unos 10 minutos)*

1. **Reseñas** *(Reseñas)* – Promedio y distribución. Objetivo: reseñas nuevas con regularidad – son el argumento de venta más fuerte.
2. **Solicitudes** – Envía una solicitud tras cada trabajo terminado – lo mejor es automáticamente con una automatización después de la cita.
3. **Google** – Las nuevas reseñas de Google aparecen aquí. Responde a todas – también a las malas, con amabilidad y objetividad.
4. **Widget** – El widget de reseñas muestra las buenas reseñas en el sitio web. ¿Está instalado? Si no, copia el código y pégalo en el sitio web.
5. **Conectar el perfil de Google** *(Configuración → Reseñas)* – Con el perfil de empresa conectado, respondes directamente desde HyperLevel y publicas entradas de Google.

**Lo que has aprendido:**

- Enviar solicitudes de reseña
- Leer y responder las reseñas de Google
- El widget de reseñas

Más información: [Reseñas de Google](self-hosting.md#google-reviews)

---

## Capítulo 10: Servicio y soporte

Tickets y SLA, asignación, buzón de soporte, base de conocimiento, satisfacción (CSAT/NPS) y clientes en riesgo en el health score. *(unos 20 minutos)*

1. **Servicio en resumen** – Si la empresa ofrece atención al cliente, funciona con tickets: cada consulta con número, responsable y plazo. En un traspaso, aclara primero: ¿quién atiende los tickets – y qué plazos se prometieron a los clientes?
2. **Tickets abiertos** *(Tickets)* – Filtra por “Sin asignar” y “SLA: superado”. Lo que aparece ahí es lo más urgente – repártelo primero.
3. **La lista** – Un clic abre el ticket con historial, respuestas, notas internas, SLA y satisfacción. El recorrido “Tickets” lo muestra paso a paso.
4. **Resumen** *(Tickets → Resumen)* – Cuotas de SLA, tiempos de respuesta y resolución, CSAT y NPS de las últimas semanas – así ves lo bien que va el servicio ahora.
5. **Carga de trabajo** *(Tickets → Carga de trabajo)* – ¿Quién tiene cuántos tickets abiertos, urgentes y vencidos? Si alguien está sobrecargado o se va, reasigna aquí.
6. **SLA y asignación** *(Configuración → Servicio)* – ¿Qué plazos rigen según la prioridad y cuentan solo las horas laborables? En “Equipos y asignación” ves quién recibe los tickets nuevos – comprueba si antiguos empleados siguen en equipos.
7. **Buzón de soporte** – En “Correo → ticket” ves qué correos se convierten en tickets. El reenvío en el proveedor de correo (p. ej. support@…) también va en la lista de cuentas.
8. **Base de conocimiento** *(Base de conocimiento)* – Artículos de ayuda para el centro de ayuda público – también ayudan al responder y al asistente de IA. Revisa primero los artículos desactualizados (precios, procesos).
9. **Satisfacción** *(Encuestas → Satisfacción (CSAT))* – Tras cada ticket resuelto, el cliente valora con 1–5 caritas. Lee las valoraciones malas de las últimas semanas – y llama si hace falta.
10. **Clientes en riesgo** *(Contactos)* – El health score resume tickets, reseñas, actividad, facturas abiertas y oportunidades en un semáforo. Filtra por “crítico” – a estos clientes los llamas primero tras el traspaso.

**Lo que has aprendido:**

- Dónde llegan las consultas de clientes y quién las atiende
- Revisar plazos de SLA, equipos y asignación
- Mantener al día la base de conocimiento y el centro de ayuda
- Medir la satisfacción y detectar clientes en riesgo

Más información: [Servicio: tickets, SLA y más](helpdesk.md)

---

## Capítulo 11: IA

Asistente de IA en la bandeja de entrada y el chat, agente telefónico de IA y las herramientas de Claude (MCP). *(unos 20 minutos)*

1. **Asistente de IA** *(Configuración → Asistente de IA)* – Claude sugiere respuestas en la bandeja de entrada, resume y puede responder en el chat del sitio web. Arriba: activado/desactivado, modelo, consumo.
2. **Clave y costes** – La clave de Anthropic funciona con una cuenta de Anthropic de la empresa – comprueba de quién es y adónde va la factura.
3. **Mantener el conocimiento** – Si cambian precios, servicios u horarios, actualízalo aquí – si no, el asistente cuenta cosas antiguas.
4. **En la bandeja de entrada** *(Conversaciones)* – Las sugerencias aparecen junto al historial. Nunca se envía nada automáticamente.
5. **Agente telefónico de IA** *(Configuración → Telefonía)* – Atiende llamadas, reserva citas y toma mensajes. Tras cada llamada hay un resumen en el contacto.
6. **Herramientas de Claude (MCP)** *(Agencia → API y MCP)* – Con MCP, Claude trabaja directamente con HyperLevel: contactos, oportunidades, bandeja de entrada, borradores de blog, informes, contabilidad. Cada cambio queda en el registro.
7. **Sesiones de Claude** – El desarrollo y las tareas más grandes se hacen en sesiones de Claude por proyecto (Proyecto → Sesiones de Claude). Ahí también se ve en qué se trabajó por última vez.

**Lo que has aprendido:**

- Qué puede y qué no puede hacer el asistente de IA
- Mantener el conocimiento y el límite
- Cómo trabaja el agente telefónico de IA
- Cómo trabaja Claude con la empresa mediante MCP

Más información: [Asistente de IA](ai-assistant.md)

---

## Capítulo 12: Configuración e integraciones

Canales, telefonía, Stripe, catálogo de integraciones, Zapier/Make/n8n, importación de HubSpot, OAuth, Todoist, Supabase, app para Android, SaaS, marca blanca, dominios, snapshots. *(unos 45 minutos, solo para la agencia)*

1. **Una palabra sobre los secretos** – En toda la configuración rige: las contraseñas, tokens y claves guardados nunca se vuelven a mostrar. Si tienes que cambiar uno, simplemente introduce el nuevo – no necesitas el antiguo.
2. **Datos de la empresa** *(Configuración → Empresa)* – Nombre, dirección, teléfono, correo para las notificaciones del equipo – en un traspaso suele ser lo primero que cambia.
3. **Envío de correo** *(Configuración → Correo y SMS)* – “Solo guardar” significa: no sale ningún correo. Comprueba que SMTP esté configurado y envíate un mensaje de prueba.
4. **Canales** *(Configuración → Canales)* – WhatsApp, Messenger e Instagram mediante la app de Meta. Los tokens pertenecen a un usuario del sistema en el Meta Business Manager de la empresa.
5. **Telefonía** *(Configuración → Telefonía)* – Acceso a Twilio y número, desvío, buzón de voz, teléfono en el navegador y agente telefónico de IA.
6. **Stripe** *(Configuración → Stripe)* – La cuenta de Stripe de la subcuenta. El acceso al panel de Stripe va en el gestor de contraseñas.
7. **Catálogo de integraciones** *(Apps)* – El catálogo muestra por subcuenta qué integraciones están configuradas, incompletas o pendientes – con acceso directo al ajuste. Ideal como lista de comprobación en el traspaso.
8. **Zapier, Make y n8n** *(Configuración → API y webhooks)* – ¿Qué herramientas de automatización están conectadas al sistema? Cada suscripción muestra su origen y la última respuesta. Pausa lo desconocido – y aclara de quién es la cuenta de Zapier, Make o n8n.
9. **Migración desde HubSpot** *(Configuración → Importar)* – ¿La empresa viene de HubSpot (o GoHighLevel)? Aquí traes los datos – con prueba previa y ejecutable varias veces. Después, desconecta de nuevo el token de HubSpot.
10. **Google y Microsoft** *(Agencia → Integraciones)* – Las apps OAuth de la agencia para la sincronización del calendario y el perfil de Google. Pertenecen a una cuenta de Google Cloud o de Microsoft de la empresa.
11. **Buzones** – Sincronización IMAP de los buzones con reglas sobre qué correo va a qué proyecto.
12. **Todoist** – Sincronización de tareas con Todoist – funciona con la cuenta de Todoist cuyo token está guardado aquí. Si cambias de cuenta: introduce un token nuevo.
13. **Espejo de Supabase** – Replica datos en una base de datos de Supabase para otros proyectos. ¿No lo usas? Déjalo desactivado.
14. **App para el móvil** *(Configuración → Mi cuenta)* – La app de Android lleva bandeja de entrada, tareas, cifras y widgets al móvil (código QR en “Obtener la app”, móviles vinculados en “Dispositivos (app)” – cierra la sesión de los ajenos). En iPhone y iPad, HyperLevel funciona como app web desde la pantalla de inicio, con notificaciones y cifra en el icono.
15. **Modo SaaS** *(Agencia → SaaS)* – Vende HyperLevel como suscripción a clientes – con un Stripe propio de la agencia. Revisa las suscripciones de clientes en curso.
16. **Marca blanca** *(Agencia → Marca blanca)* – Nombre, logotipo, color, textos de inicio de sesión y **correo de soporte** – este último deberías cambiarlo por el tuyo en el traspaso.
17. **Dominios** *(Agencia → Dominios)* – Todos los dominios con su estado. Los dominios en sí están en el proveedor de dominios – ¡anota las fechas de vencimiento en el calendario!
18. **Snapshots** *(Agencia → Snapshots)* – Paquetes de inicio para clientes nuevos. Exporta tus snapshots más importantes una vez como archivo – a la vez es una copia de seguridad de tus plantillas.

**Lo que has aprendido:**

- Qué integraciones hay y dónde se configuran
- Que los secretos nunca se vuelven a mostrar – solo se reemplazan
- Revisar herramientas de automatización, importaciones y móviles vinculados
- Ajustes de toda la agencia: marca blanca, dominios, SaaS, snapshots

Más información: [Operaciones e integraciones](self-hosting.md)

---

## Capítulo 13: Operaciones

Copias de seguridad, registro, la rutina semanal de recursos del servidor y qué hacer si un sitio web está caído. *(unos 20 minutos, solo para la agencia)*

1. **Copias de seguridad** *(Configuración → Subcuentas)* – Automáticas cada día; las últimas 14 se quedan en el servidor. Descarga una ahora y guárdala en un segundo lugar – repítelo cada mes. – *Cómo se hace:* Haz clic en **Descargar ahora**.
2. **Qué incluye la copia de seguridad** – La base de datos completa (todas las subcuentas, contactos, facturas …). Las imágenes y archivos subidos están además en la carpeta de datos del servidor – esa la respalda el proveedor del servidor.
3. **El registro** *(Agencia → Registro)* – Cada cambio con hora, persona y vía (interfaz, API, MCP). Si algo es distinto “por sí solo”, aquí encuentras la causa.
4. **Rutina semanal del servidor** – Una vez por semana (10 minutos): 1) ¿La última copia es de hoy? 2) ¿Todos los sitios web en verde? 3) En el panel del servidor (p. ej. Hostinger → VPS) mira CPU, memoria y espacio en disco – más de un 80 % de espacio significa: limpiar copias o logs antiguos o ampliar el plan. 4) ¿Hay avisos del proveedor de dominios o del servidor?
5. **Sitio web caído – paso 1** *(Agencia → Proyectos)* – Un punto rojo significa: el sitio web no responde. Ábrelo tú mismo en el navegador (también en el móvil sin wifi) – quizá fue solo un momento.
6. **Sitio web caído – paso 2** – Si continúa: comprueba en el proveedor de dominios que el dominio esté pagado y que el registro A apunte al servidor. Luego comprueba en el panel del servidor que esté funcionando – si hace falta, reinícialo.
7. **Sitio web caído – paso 3** – Si eso no ayuda: abre la sesión de Claude del proyecto (Ctrl+K → “Claude: …”) y describe lo que ves. Informa brevemente a los clientes – con sinceridad y con un plazo.
8. **Avisos en el móvil** *(Configuración → Mi cuenta)* – Con push te enteras al instante cuando un sitio web cae – y cuando vuelve a funcionar.
9. **Actualizaciones** – Las versiones nuevas de HyperLevel las instala un desarrollador o Claude (ver sesión de Claude). Antes, haz siempre una copia de seguridad; los cambios en la base de datos se aplican solos al arrancar.

**Lo que has aprendido:**

- Descargar copias de seguridad y guardarlas de forma segura
- Ver en el registro quién cambió qué
- La rutina semanal del servidor
- El plan de emergencia ante un sitio web caído

Más información: [Copia de seguridad](backups.md)

---

## Capítulo 14: Lista de comprobación final

Marca todo: accesos, envíos, pagos, copias de seguridad, sitios web, automatizaciones – y la empresa será tuya. *(unos 15 minutos, solo para la agencia)*

1. **El estado de la entrega** *(Academia)* – Repasa los puntos pendientes de arriba abajo. Cada punto tiene un enlace al lugar donde se resuelve.
2. **☐ Accesos** – Todas las contraseñas en el gestor de contraseñas, 2FA en todos los administradores, accesos antiguos, claves y móviles ajenos (dispositivos de la app) eliminados, cuentas de proveedores de dominio, servidor, pagos e IA transferidas a ti.
3. **☐ Envíos** – Envío de correo configurado y probado con un mensaje de prueba; SMS/WhatsApp también, si los usas.
4. **☐ Dinero** – Los datos bancarios y el número fiscal de las facturas son correctos, webhook de Stripe configurado, suscripciones revisadas, contabilidad (Norman) al día.
5. **☐ Seguridad operativa** – Hay una copia de seguridad fuera de casa, todos los sitios web están en verde, dominios renovados y la rutina semanal del servidor está en el calendario.
6. **☐ Automatización** – Conoces todas las automatizaciones activas, las campañas y publicaciones programadas, los informes por correo y las suscripciones de Zapier, Make o n8n. Lo que ya no encaja está en pausa.
7. **☐ Servicio** – Los tickets abiertos están asignados, los objetivos de SLA y los equipos son correctos, el buzón de soporte reenvía a HyperLevel y los artículos de ayuda están al día.
8. **☐ Clientes y equipo** – Correo de soporte y remitente cambiados a tu nombre, equipo informado, clientes más importantes contactados personalmente.
9. **El manual** *(Academia → Manual)* – Imprime el manual o guárdalo como PDF, para la carpeta de la oficina.
10. **¡Listo!** *(Academia)* – Te has hecho cargo de la empresa. 🎉 Los recorridos de los módulos siguen disponibles para consultar, y el **?** de arriba a la derecha te ayuda en cada página.

**Lo que has aprendido:**

- Todos los accesos son tuyos y están protegidos
- Los envíos, los pagos y las copias de seguridad funcionan
- Sabes qué ocurre automáticamente y dónde comprobarlo
- El manual está impreso y listo

Más información: [Manual](handbook.md)

---

## Anexo: Todas las guías por módulo

Además de la guía completa, cada área tiene una guía breve (5–15 pasos). Las encuentras en la Academia o en el **?** arriba a la derecha de cada página.

### Primeros pasos

- **Cómo orientarte** (10 pasos, unos 5 min.) – Menú, selector de proyecto, búsqueda, Ctrl+K y el “?”: la interfaz en cinco minutos.
- **La Academia y la empresa de práctica** (7 pasos, unos 4 min.) – Guía completa, recorridos de módulos, insignias, estado de la entrega y el manual.
- **Deshacer, historial y papelera** (8 pasos, unos 3 min.) – Todo cambio se puede deshacer: el aviso tras el cambio, Ctrl+Z, el historial y la papelera.
- **Informar de errores y lista de deseos** (15 pasos, unos 4 min.) – Informa de un error con una captura de pantalla, lee las respuestas en “Mis avisos” y vota por nuevas funciones.

### Curso: dirige tu empresa

- **Configuración de la empresa: marca, equipo, permisos, datos fiscales** (6 pasos, unos 15 min.) – Datos de la empresa, logotipo y colores, datos fiscales y de facturación, tu equipo con los permisos adecuados: la base de todo lo demás.
- **Ventas: pipeline, lead scoring, secuencias, presupuestos** (6 pasos, unos 15 min.) – Del interesado al cliente: un pipeline que encaja con tu proceso de venta, lead scoring, secuencias personales y presupuestos con firma.
- **Marketing: embudos, formularios, correo, redes sociales, atribución** (6 pasos, unos 15 min.) – Página de destino y lista de espera, formularios con doble opt-in, boletín, planificador de redes sociales y la pregunta de qué canal trae clientes de verdad.
- **Atención al cliente: bandeja de entrada, helpdesk, SLA, base de conocimiento** (6 pasos, unos 15 min.) – Todos los canales en una bandeja de entrada, tickets con SLA y una base de conocimiento que responde a las preguntas antes de que se hagan.
- **Finanzas: facturas, SEPA, reclamaciones de pago, DATEV, calculadora de beneficios** (6 pasos, unos 20 min.) – Facturas con XRechnung/ZUGFeRD, domiciliación SEPA, reclamación de pagos automática, exportación DATEV, contabilidad ligera y la calculadora de beneficios para tus precios.
- **Proyectos y tiempo** (6 pasos, unos 10 min.) – Tareas, proyectos, rutinas recurrentes y registro de tiempo, para que la hoja de ruta y tu semana no vivan solo en tu cabeza.
- **Empleados de IA y automatización** (6 pasos, unos 15 min.) – Automatizaciones que te quitan la rutina y agentes de IA con límites claros: borradores, aprobaciones, registro; nada llega a los clientes sin revisar.
- **Métricas y rutina semanal** (6 pasos, unos 15 min.) – El panel del CEO con MRR, ARR, pruebas, conversión, bajas, fuentes y SLA, y una revisión semanal en 30 minutos.
- **Privacidad y cumplimiento: RGPD, ADT, conservación, GoBD** (6 pasos, unos 15 min.) – Consentimientos con prueba, acuerdos de encargo de tratamiento, plazos de supresión y registros inalterables: lo que la app se encarga de hacer y lo que debes resolver tú.
- **Escalar: equipo, roles, snapshots, modo agencia** (6 pasos, unos 15 min., agencia) – Cuando todo crece: roles en lugar de permisos individuales, plantillas en lugar de trabajo manual, modo agencia para socios y cuándo contratar en lugar de automatizar.

### Clientes y día a día

- **Leer el panel** (7 pasos, unos 3 min.) – Cifras clave, contactos nuevos, citas, pipeline y fuentes de leads de un vistazo.
- **Ficha del proyecto y supervisión del sitio web** (11 pasos, unos 5 min.) – Estado, comprobación del sitio web cada 10 minutos, objetivos, documentos, sesiones de Claude y notas del servidor por proyecto.
- **Bandeja de entrada: todos los mensajes en un solo lugar** (7 pasos, unos 5 min.) – Correo, SMS, chat, WhatsApp, Messenger, Instagram y llamadas: lee, filtra y responde.
- **Llamadas y teléfono en el navegador** (7 pasos, unos 4 min.) – Lista de llamadas, llamadas perdidas, mensajes de voz, devolver llamadas y telefonear directamente desde el navegador.
- **Calendarios y reservas en línea** (9 pasos, unos 6 min.) – Consulta las citas, crea calendarios con página de reservas, y configura la disponibilidad y los recordatorios.
- **Sincronización del calendario con Google y Outlook** (7 pasos, unos 4 min.) – Conecta tu propio calendario de Google u Outlook para que nada se reserve dos veces.
- **Gestionar contactos** (13 pasos, unos 7 min.) – Buscar, filtrar, crear, asignar etiquetas, leer el historial, importar y exportar.
- **Pipeline y oportunidades** (10 pasos, unos 5 min.) – Arrastra las oportunidades como tarjetas por las etapas, mantén los valores al día y márcalas como ganadas o perdidas.
- **Tareas** (7 pasos, unos 3 min.) – Crea tareas pendientes, ponles fecha límite y márcalas como hechas, también desde el contacto.
- **Power dialer: recorrer listas de llamadas** (7 pasos, unos 6 min.) – Convierte listas inteligentes o etiquetas en una lista de llamadas, llama contacto tras contacto, registra el resultado, acuerda devoluciones de llamada, y respeta automáticamente el consentimiento, “No molestar” y los horarios de llamada.
- **Bandeja de entrada del equipo: asignar, posponer, anotar** (13 pasos, unos 7 min.) – Quién hace qué: vistas, responsables, estado, posponer, notas internas, plazos de respuesta y las reglas para conversaciones nuevas.
- **Calendarios de equipo: round robin, preguntas, pago, vídeo** (13 pasos, unos 8 min.) – Reparte las reservas entre el equipo, haz preguntas, cobra al reservar, genera enlaces de vídeo y usa formularios de enrutamiento.
- **Planificación de proyectos: proyectos, tablero y Gantt** (15 pasos, unos 8 min.) – Planifica proyectos con tareas, subtareas y dependencias, en forma de lista, tablero, calendario o diagrama de Gantt.
- **Control de tiempo: temporizador, hojas de horas, facturación** (14 pasos, unos 6 min.) – Registra el tiempo con un temporizador o a posteriori, aprueba semanas, analiza informes y conviértelos en facturas.
- **Informes y dashboards** (11 pasos, unos 7 min.) – Dashboard a partir de una plantilla, periodo y filtros, compartir, enviar por correo, y crea tus propios informes.
- **Empresas** (12 pasos, unos 6 min.) – Lista de empresas con vistas, asignación automática por dominio de correo, la página de la empresa con asociaciones y fusión de duplicados.
- **Objetos personalizados y asociaciones** (14 pasos, unos 7 min.) – Tus propios tipos de registro, como vehículos o contratos: constructor de objetos, registros y asociaciones con etiquetas.
- **Propiedades y grupos** (12 pasos, unos 5 min.) – Campos personalizados para contactos, empresas, oportunidades y objetos propios, en grupos, con tipo y texto de ayuda, y las etiquetas para las asociaciones.
- **Wiki: guardar el conocimiento del equipo** (12 pasos, unos 7 min.) – Páginas en espacios y niveles, con tarjetas en vivo del CRM, listas de tareas, comentarios, historial y enlace para compartir.
- **Chat de equipo: coordinarse rápido** (9 pasos, unos 6 min.) – Canales, mensajes directos e hilos, con tarjetas del CRM, comandos como /aufgabe y el agente de IA.
- **Living Boards: tu espacio de trabajo como tú quieras** (12 pasos, unos 7 min.) – Arma tu propia página de inicio con bloques, arrastrando o diciéndole al tablero qué quieres ver, con historial y deshacer.
- **Secuencias: contactar con clientes nuevos en varios pasos** (11 pasos, unos 7 min.) – Desde tu propio buzón: correos, tareas y llamadas con tiempos de espera, y se detiene en cuanto alguien responde.
- **Cuotas, duplicados y acceso** (10 pasos, unos 8 min.) – Objetivos y clasificación para el equipo, fusión limpia de contactos duplicados y control de quién ve qué registros.

### Marketing

- **Campañas y newsletters** (11 pasos, unos 7 min.) – Newsletters por correo o SMS a etiquetas o listas inteligentes, con envío de prueba y programación.
- **Marketing por correo: segmentos, pruebas y entregabilidad** (13 pasos, unos 8 min.) – Plantillas listas, audiencias por comportamiento, pruebas A/B, envío a la mejor hora y entregabilidad: más aperturas y menos carpetas de spam.
- **Diseñador de correos** (10 pasos, unos 6 min.) – Correos preciosos con arrastrar y soltar: secciones, bloques, vista previa en el móvil, correo de prueba.
- **Automatizaciones (workflows)** (11 pasos, unos 8 min.) – Disparador → acciones: envía correos automáticamente, pon etiquetas, crea tareas, espera, ramifica.
- **Social Planner** (5 pasos, unos 4 min.) – Programa publicaciones para Instagram, Facebook, LinkedIn y más, en un calendario mensual.
- **Estudio de vídeo** (8 pasos, unos 5 min.) – Shorts elegidos por IA a partir de vídeos largos, con subtítulos: revísalos, ajústalos y prográmalos en el Social Planner.
- **Atribución y publicidad** (9 pasos, unos 6 min.) – De dónde vienen los leads y los ingresos (UTM, campañas, funnels), más coste por lead y ROAS de Meta/Google Ads.
- **Afiliados (programa de socios)** (8 pasos, unos 5 min.) – Los socios te recomiendan con su propio enlace: aprueba y paga las comisiones.
- **Workflows: encontrar y configurar pasos** (12 pasos, unos 6 min.) – Más de 130 acciones y más de 140 disparadores: selector con búsqueda y ayuda, formularios por paso, disparadores por tema y filtros para cada disparador.
- **Workflows: pruebas, versiones e intercambio** (9 pasos, unos 5 min.) – Prueba con datos de ejemplo, lee el registro de cada paso, publica borradores, recupera versiones e intercambia workflows como JSON.
- **Lead scoring: MQL y SQL** (12 pasos, unos 7 min.) – Puntos por propiedades que encajan y por actividad, umbrales como MQL y SQL, caducidad – y la puntuación en el contacto y en la lista de contactos.
- **Canvas: dibujar, planificar, diseñar** (15 pasos, unos 8 min.) – Tableros infinitos con formas, flechas, notas y diseños, con tarjetas en vivo del CRM, dibujo con IA y trabajo en conjunto.
- **Anuncios: Meta y Google** (15 pasos, unos 8 min.) – Crea, revisa y gestiona campañas de Facebook, Instagram y Google directamente en HyperLevel: todo empieza en pausa y el dinero solo se gasta tras tu confirmación.
- **Webinars: inscripciones y ventas automatizadas** (15 pasos, unos 8 min.) – Reproduce un video a la hora fijada, recoge inscripciones, envía recordatorios, muestra preguntas y una oferta, y ve quién estuvo y cuánto tiempo.
- **Comentario a DM en Instagram y Facebook** (9 pasos, unos 6 min.) – Responde públicamente a una palabra clave en un comentario, envía el enlace en privado y crea el contacto.
- **“Recibir webhook” en automatizaciones** (10 pasos, unos 6 min.) – Recibe datos de tiendas, Typeform y más por webhook: URL secreta, datos de prueba, asignación de campos y firma.

### Sitios web, cursos y comunidad

- **Crear funnels y sitios web** (13 pasos, unos 8 min.) – Landing pages y sitios web completos a partir de bloques, con vista previa en vivo, SEO y dominio propio.
- **Constructor de sitios web: plantillas, secciones y diseño** (9 pasos, unos 9 min.) – Empieza con una de las 23 plantillas, arrastra secciones con columnas, ajusta el detalle para móvil y tablet y define una sola vez los colores y la cabecera de todo el sitio.
- **Colecciones, redirecciones, accesibilidad y estadísticas** (9 pasos, unos 8 min.) – Gestiona el equipo, los proyectos o los productos como una colección, redirige las direcciones antiguas, revisa la accesibilidad de la página y comprueba en qué paso abandonan los visitantes.
- **Escribir el blog** (6 pasos, unos 5 min.) – Entradas en Markdown con imagen de portada: borrador, programada o publicada, con RSS y mapa del sitio.
- **Pruebas A/B** (5 pasos, unos 5 min.) – Prueba dos versiones de una página una contra otra, con un objetivo, un reparto del tráfico y el ganador con un clic.
- **Formularios y encuestas** (14 pasos, unos 8 min.) – Crea campos, envía los leads al CRM, inicia automatizaciones e intégralos en tu web, también pregunta por pregunta, con puntos y plantillas listas para usar.
- **Cursos y área de miembros** (14 pasos, unos 9 min.) – Cursos en línea con vídeo propio, módulos y lecciones: acceso por etiqueta, compra, automatización o a mano; rutas de aprendizaje, cohortes, debate y analíticas.
- **Comunidad** (15 pasos, unos 10 min.) – Grupos con canales, publicaciones, eventos, puntos y clasificación, con página pública de inscripción, niveles de pago, cifras, retos, llamadas en vivo y mensajes.
- **Cuestionarios, tareas y certificados** (10 pasos, unos 8 min.) – Evalúa conocimientos, corrige tareas y emite certificados con PDF y página de verificación.

### Ingresos

- **Facturas y presupuestos** (15 pasos, unos 7 min.) – Escribir una factura, cerrarla, enviarla como PDF o XRechnung, registrar pagos y anularla, conforme a GoBD, con presupuestos y suscripciones.
- **Productos y enlaces de compra** (7 pasos, unos 5 min.) – Crea servicios con precios y véndelos con Stripe como página de compra /buy/…, incluidos order bump y upsell.
- **Conectar Stripe y order bumps** (5 pasos, unos 5 min.) – Pago en línea con tarjeta, SEPA, Apple Pay y Google Pay: claves, webhook, modo de prueba, order bump y upsell.
- **Firmar contratos en línea** (5 pasos, unos 4 min.) – Plantillas con marcadores de posición, enlace para firmar, suma de verificación y registro.
- **Contabilidad básica: recibos, asientos, DATEV** (14 pasos, unos 8 min.) – Reúne recibos, prepara asientos, concilia el banco y entrégalo todo al asesor fiscal, sin sustituir un software certificado.
- **Almacén y compras** (11 pasos, unos 6 min.) – Artículos, existencias y ubicaciones, stock mínimo con aviso, pedidos a proveedores, inventario y valoración del almacén.
- **Calculadora de beneficios: ¿qué queda?** (15 pasos, unos 8 min.) – Introduce precios, número de clientes, costos e impuestos y ve al instante qué queda después de todo, con tabla, punto de equilibrio, previsión y escenarios.
- **Pago a plazos: los clientes pagan en cuotas** (8 pasos, unos 5 min.) – Añade un plan de cuotas a un producto, ofrécelo en la página de compra y consulta cuánto ha pagado cada cliente.
- **Gestión de cobros: pagos fallidos y facturas vencidas** (14 pasos, unos 8 min.) – Recupera los pagos fallidos de suscripciones, reclama las facturas vencidas y deja que los clientes gestionen su suscripción por sí mismos.
- **SEPA: domiciliación sin proveedor de pagos** (12 pasos, unos 7 min.) – Obtén mandatos, cobra facturas abiertas por domiciliación, registra devoluciones y genera archivos de transferencia para proveedores.
- **Presupuestos: de la oportunidad a la firma** (11 pasos, unos 8 min.) – Líneas en la oportunidad, un presupuesto con opciones y anticipo, firma en línea y factura.
- **Contabilidad: Lexware Office y sevDesk** (6 pasos, unos 4 min.) – Las facturas cerradas van solas a Lexware Office o sevDesk, los cobros vuelven, y las oportunidades ganadas, si quieres, se envían a Google Ads.

### Reputación

- **Recopilar reseñas** (7 pasos, unos 4 min.) – Envía solicitudes de reseña: las de 4–5★ van a Google, las críticas quedan en privado – y un widget para el sitio web.
- **Perfil de empresa de Google** (5 pasos, unos 4 min.) – Conecta el perfil: todas las reseñas, responde directamente y publica novedades en Google.

### Servicio y soporte

- **Tickets: atender las solicitudes de clientes** (14 pasos, unos 8 min.) – Filtrar, vistas, crear un ticket, responder o anotar, controlar el SLA y ver el resumen y la carga del equipo.
- **Base de conocimiento y centro de ayuda** (11 pasos, unos 6 min.) – Escribe artículos de ayuda por categorías, publícalos y muéstralos en el centro de ayuda público, también como sugerencia al responder.
- **Encuestas (CSAT y NPS) y Health Score** (9 pasos, unos 6 min.) – Satisfacción tras los tickets resueltos, recomendación mediante la encuesta NPS y el semáforo de clientes basado en todas las señales.
- **Configurar el servicio: SLA, equipos y asignación** (12 pasos, unos 10 min.) – Objetivos de SLA y horario laboral, pipelines de tickets, equipos y reglas de asignación, correo → ticket, respuestas, CSAT, portal y Health Score.

### IA

- **Analizar conversaciones: resumen, tareas, scorecards** (9 pasos, unos 6 min.) – Transcribe y analiza llamadas grabadas y grabaciones de reuniones: resumen, tareas, sentimiento, porcentaje de habla, muletillas, y valóralas con scorecards.
- **Configurar el asistente de IA** (10 pasos, unos 6 min.) – Claude sugiere respuestas, resume y atiende el chat del sitio web, con clave propia y límite mensual.
- **Agente telefónico de IA** (6 pasos, unos 5 min.) – Claude atiende llamadas, reserva citas, toma mensajes y transfiere la llamada.
- **Conectar herramientas de IA (Codex, ChatGPT, Claude)** (10 pasos, unos 5 min.) – Codex, Claude Code, Cursor, ChatGPT y Claude.ai trabajan directamente con HyperLevel, con clave propia o iniciando sesión (OAuth).
- **Herramientas de Claude (MCP)** (5 pasos, unos 4 min., agencia) – Claude y compañía trabajan directamente con HyperLevel: contactos, oportunidades, bandeja de entrada, borradores de blog, informes.
- **El agente de IA** (10 pasos, unos 5 min.) – Un empleado de IA en cada página: busca, resume, crea registros y hace tareas, con confirmación antes de cualquier cambio.
- **Proveedores de IA (BYOK)** (8 pasos, unos 4 min.) – Cualquier modelo con tu propia clave: OpenAI, Anthropic, Gemini, OpenRouter, Groq, modelos locales, fal.ai, kie.ai y más.
- **AI Studio: crear apps en el chat (beta)** (5 pasos, unos 3 min.) – Con tu propia clave de Claude, OpenAI u OpenRouter, crea pequeñas apps y sitios web en el chat, revísalos en la vista previa y publícalos en su propia dirección.
- **Estudio de IA: imágenes, videos y voz** (12 pasos, unos 5 min.) – Genera imágenes, videos, música y voz con tu propio proveedor de IA (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …), con cualquier modelo.
- **Werkstatt: haz que se construyan tus deseos** (15 pasos, unos 6 min.) – De un deseo sale un plan y, tras tu confirmación, una configuración o un plugin propio, al principio solo para ti.
- **Marketplace: descubrir e instalar plugins** (8 pasos, unos 4 min.) – Plugins con categorías, búsqueda, vista previa en vivo y valoraciones, que se instalan con una lista clara de permisos.
- **Voz y reconocimiento de voz** (10 pasos, unos 6 min.) – Voz propia para el agente telefónico y el agente de IA, botón de micrófono y buzón de voz como texto, con tu proveedor (ElevenLabs, OpenAI, Deepgram, local …).
- **Crear automatizaciones con IA** (8 pasos, unos 5 min.) – Describe un proceso con tus propias palabras, revisa la propuesta y guárdala como borrador.

### Configuración y canales

- **Menú telefónico, horarios y colas de espera** (9 pasos, unos 7 min.) – Da la bienvenida a quien llama con un mensaje, distribúyelo por tecla, respeta horarios y festivos, haz sonar grupos y colas, y prueba el flujo de antemano.
- **Comprar y asignar números, y llamadas por origen** (5 pasos, unos 6 min.) – Compra y libera números de teléfono en Twilio, asigna un destino a cada número, usa números de seguimiento por campaña y números de grupo para el sitio web, con informes de llamadas por origen.
- **Conectar un buzón: Gmail y Outlook** (12 pasos, unos 5 min.) – Conecta Gmail u Outlook directamente: correos en la bandeja de entrada, respuesta desde HyperLevel en el mismo hilo, archivar, etiquetas, borradores y envío programado.
- **Modo espacial y XR: trabaja con la mirada, el pellizco y las gafas** (9 pasos, unos 5 min.) – Objetivos grandes para Vision Pro, Quest y Android XR, cuatro páginas una al lado de otra en la pantalla gigante de las gafas y tableros como paneles flotantes en el espacio.
- **Protege tu cuenta** (6 pasos, unos 4 min.) – Contraseña, inicio de sesión en dos pasos, dispositivos con sesión iniciada y modo claro/oscuro.
- **Personaliza la apariencia** (11 pasos, unos 5 min.) – Tema, color de acento, colores de áreas, barra lateral estrecha, paquete de iconos y qué áreas aparecen en el menú.
- **App y notificaciones push** (5 pasos, unos 3 min.) – Instala HyperLevel como app y activa las notificaciones push para mensajes, caídas del sitio web, tareas y pagos.
- **Configuración: lo básico** (11 pasos, unos 7 min.) – Datos de la empresa, envío de correo y SMS, datos de facturación, campos personalizados y etiquetas, API.
- **Consentimiento y legal** (11 pasos, unos 8 min.) – Obtén consentimientos con justificante, banner de cookies, textos legales y página de pedido según la ley alemana, como borrador y no como asesoramiento jurídico.
- **Canales: WhatsApp, Messenger, Instagram** (5 pasos, unos 5 min.) – Conecta la app de Meta para que los mensajes de WhatsApp, Messenger e Instagram lleguen a la bandeja de entrada.
- **Más canales: Telegram, Discord, Slack, push** (7 pasos, unos 6 min.) – Conecta un bot de Telegram, una comunidad de Discord, Slack para el equipo y notificaciones push del navegador a contactos.
- **Telefonía y teléfono del navegador** (5 pasos, unos 6 min.) – Conecta Twilio, el desvío, el horario comercial, el buzón de voz y llama desde el navegador.
- **Chat del sitio web** (5 pasos, unos 3 min.) – Una burbuja de chat para cualquier sitio web: los mensajes llegan a la bandeja de entrada y, si quieres, responde el asistente de IA.
- **Equipo y accesos** (6 pasos, unos 4 min., agencia) – Crea accesos para el equipo y los clientes, asigna permisos por área y restablece la 2FA.
- **Tu cuenta en la nube** (11 pasos, unos 5 min.) – Solo para cuentas alojadas: plan y facturas, equipo, consumo, exportación de datos y eliminación de la cuenta.
- **Migración: de tu herramienta anterior a esta** (14 pasos, unos 7 min.) – Trae contactos, oportunidades, tickets, proyectos, páginas de wiki, tablas, formularios, citas y más de 24 herramientas, de Mailchimp a sevDesk, con vista previa, simulación y opción de deshacer.
- **Comprobar la entregabilidad del correo** (9 pasos, unos 5 min.) – Comprueba SPF, DKIM, DMARC y MX de tu dominio de envío y copia los registros DNS que falten con instrucciones en alemán, para que las campañas no acaben en spam.
- **Memoria de conocimiento (Cognee)** (9 pasos, unos 5 min.) – Consulta un grafo de conocimiento creado a partir del wiki, las notas, los tickets y más, solo con lo que tu subcuenta comparte de forma expresa, con ocultación de datos y eliminación.
- **Catálogo de integraciones y apps** (7 pasos, unos 4 min.) – Qué está conectado y qué más se puede hacer: todas las integraciones con su estado, instrucciones y acceso directo a la configuración.
- **Composio: conectar más de 250 apps** (9 pasos, unos 6 min.) – Conecta Slack, HubSpot, Shopify, Google Sheets y más con Composio, úsalas en automatizaciones, recibe eventos de las apps y compártelas con la IA y MCP.
- **Nango: apps con tus propias apps OAuth** (7 pasos, unos 5 min.) – Conecta cientos de API con Nango: la agencia configura una vez una app OAuth por proveedor y las subcuentas solo hacen clic en “Conectar”.
- **Servidores MCP externos como herramientas** (8 pasos, unos 6 min.) – Conecta GitHub, Notion, Linear, Zapier y más mediante MCP: autoriza herramientas, úsalas en automatizaciones y en el agente de IA y pásalas a Claude y Codex.
- **Zapier, Make y n8n (REST-hooks)** (7 pasos, unos 5 min.) – Una clave de API por herramienta, disparadores instantáneos con REST-hook, registro de entregas y la referencia de la API.
- **Migración desde HubSpot** (8 pasos, unos 5 min.) – Trae contactos, empresas, oportunidades, notas, tareas, actividades y tickets de HubSpot, con simulación y progreso.
- **App para el móvil y widgets** (7 pasos, unos 4 min.) – Instala y vincula la app de Android, gestiona los dispositivos vinculados, widgets y notificaciones.
- **iPhone y iPad: HyperLevel como app** (9 pasos, unos 4 min.) – Añádela a la pantalla de inicio, activa las notificaciones y el número en el icono, vista de iPad y atajos de teclado.

### Agencia y operaciones

- **Personal: vacaciones, ausencias, empleados** (13 pasos, unos 7 min.) – Solicita y aprueba vacaciones, calendario del equipo, datos de empleados con campos salariales protegidos y listas de tareas para altas y bajas.
- **Resumen de la agencia** (7 pasos, unos 5 min., agencia) – Todos los proyectos con cifras clave y estado del sitio web, además de contactos, oportunidades, tareas y documentos de todos los proyectos.
- **Clientes y snapshots** (5 pasos, unos 4 min., agencia) – Clientes nuevos en segundos: una subcuenta a partir de un paquete inicial, acceso para el cliente, marca propia.
- **Modo SaaS** (5 pasos, unos 5 min., agencia) – Vende subcuentas como suscripción: planes, página de registro, límites, pagos con el Stripe de la agencia.
- **Operación en la nube** (12 pasos, unos 7 min., agencia) – Opera la versión alojada: cifras clave, clientes, precios, uso razonable, impagos, Stripe y textos legales.
- **Marca blanca y dominios** (7 pasos, unos 5 min., agencia) – Nombre, logo, color y dominio de la app propios, y dominios para los sitios web de los clientes.
- **Inicio de sesión: SSO, passkeys y reglas** (7 pasos, unos 6 min., agencia) – Cómo inician sesión el equipo y los clientes: Google, Microsoft, GitHub, Apple, SSO propio, passkeys, enlace por correo, con reglas para cuentas nuevas y 2FA.
- **Integraciones: OAuth, buzones, Postiz** (5 pasos, unos 5 min., agencia) – Apps de Google/Microsoft para calendarios y perfil de Google, sincronización de buzones IMAP y el Social Planner.
- **Sincronización con Todoist** (5 pasos, unos 3 min., agencia) – Sincroniza las tareas de todos los proyectos con tu Todoist en ambas direcciones.
- **Espejo de Supabase** (5 pasos, unos 3 min., agencia) – Proyectos, contactos, oportunidades, tareas, facturas y documentos, de forma continua en tu Supabase.
- **Operación: copias de seguridad, registro, incidencias** (6 pasos, unos 6 min., agencia) – Haz copias de seguridad, lee el registro, revisa los recursos del servidor y sabe qué hacer cuando un sitio web está caído.
- **Enlaces de socio** (5 pasos, unos 2 min., agencia) – Enlaces de “Crear cuenta” a proveedores: sustituye los enlaces de socio, desactívalos uno a uno o todos y consulta los clics.
