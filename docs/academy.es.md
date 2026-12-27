[English](academy.md) · [Deutsch](academy.de.md) · **Español** · [Français](academy.fr.md) · [Português](academy.pt.md) · [Italiano](academy.it.md) · [Türkçe](academy.tr.md) · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Academia: tours guiados

La **Academia** (entrada de menú *Academia*, al final del todo, sobre *Configuración*) enseña a todos a dirigir la empresa con la app, directamente en la interfaz real: el tour resalta el campo o el botón, lo explica en una o dos frases, te dice qué pulsar o escribir, espera a que lo hayas hecho (o a que pulses “Siguiente”) y continúa, incluso a lo largo de varias páginas si hace falta.

![La Academia con un tour en marcha: el primer paso señala la guía completa de 14 capítulos](assets/academy.png)

<a id="what-is-included"></a>
## Qué incluye

- **Guía completa “Hacerte cargo de la empresa”**: 14 capítulos para un sucesor, unas cinco horas en total, cada capítulo por separado y reanudable en cualquier momento: Acceso y seguridad → Resumen de la agencia → Rutina diaria (con tickets y tu propio dashboard) → Clientes y proyectos (con empresas, objetos personalizados y propiedades) → Marketing (con lead scoring y el dashboard de marketing) → Sitios web y embudos → Cursos y comunidad → Ingresos → Reputación → Servicio y soporte → IA → Configuración e integraciones (con el catálogo de integraciones, Zapier/Make/n8n, la importación de HubSpot y la app de Android) → Operaciones → Lista de verificación final.
- **Curso “Dirige tu empresa con HyperLevel”**: diez lecciones para fundadores que dirigen su propia empresa con la app (configuración de la empresa, ventas, marketing, atención al cliente, finanzas, proyectos y tiempo, IA y automatización, métricas y rutina semanal, privacidad y cumplimiento, escalado), cada una con una tarea de 10 minutos en la interfaz real; con su propio grupo e insignias en la Academia. Versión impresa: [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (generada a partir de `web/src/tour/content/company.ts` mediante `web/src/tour/company-course.ts`), y el manual de operación que la acompaña: [company-playbook.md](company-playbook.md).
- **Tours por módulo**: más de 110 tours, uno por cada área, con 5–15 pasos, en diez grupos: Primeros pasos, Clientes y día a día, Marketing, Sitios web, cursos y comunidad, Ingresos, Reputación, Servicio y soporte, IA, Configuración y canales, y Agencia y operaciones. La lista completa con el número de pasos y la duración está en el [apéndice del manual](handbook.md#appendix-all-module-tours) y en la propia Academia.
- **“?” arriba a la derecha**: en cada página, los tours que encajan exactamente con esa página, “Continuar” y la guía completa.
- **Progreso e insignias**: se guardan por persona en el servidor: tours iniciados, tours terminados (✓), último paso. Si recargas la página, vuelves directamente al tour en marcha.
- **Empresa de prácticas** (solo agencia): una subcuenta aparte “Empresa de prácticas (Academia)” con contactos inventados (y sus empresas), oportunidades, tareas, una cita, un formulario, un sitio web, productos, una factura, una campaña, una automatización, dos tickets, un artículo de ayuda, el objeto personalizado “Proyectos” con dos registros, etiquetas de asociación y un modelo de lead scoring (todos los correos `…@example.com`). El correo y el SMS están en “Solo guardar” allí: no se envía nada. Los tours con ejercicios ofrecen cambiar a ella al principio. Créala y elimínala en la Academia; mientras estés dentro, un aviso amarillo en la parte superior te recuerda que todo es solo práctica.
- **Estado de la entrega** (solo agencia): qué está configurado y qué falta (envío de correo/SMS, datos de factura, canales, telefonía, teléfono en el navegador, asistente de IA, agente telefónico de IA, Stripe, Google, chat del sitio web, planificador social, servicio —asignación, buzón de soporte, centro de ayuda y tickets abiertos sin asignar—, traslado desde HubSpot, marca blanca, dominios, OAuth, buzones, Supabase, Todoist, SaaS, copias de seguridad, claves de agencia, app de Android con teléfonos vinculados), **quién tiene acceso** (con el estado de 2FA) y **puntos pendientes** (administradores sin 2FA, configuración obligatoria que falta, sitios web caídos, tareas vencidas). Lee de los endpoints de estado existentes: nunca se muestran contraseñas, tokens ni claves.
- **Manual**: toda la guía completa como documento (*Academia → Manual*), para imprimir o “Guardar como PDF”. La misma versión está disponible como Markdown en [handbook.md](handbook.md) (alemán: [handbook.de.md](handbook.de.md)); en la app sigue el idioma de la interfaz.
- **Guías en la app**: al final de cada tour, “Más información” lleva a la guía correspondiente de `docs/`, directamente en la app (solo con sesión iniciada; los accesos de cliente solo ven las guías sin detalles del servidor).

<a id="getting-started"></a>
## Primeros pasos

La Academia se ofrece donde la necesitas:

- **Tarjeta de bienvenida “Listo en 10 minutos: abre la Academia”**: en la página de inicio (dashboard y resumen de la agencia) hasta que se hace el primer tour (“Oriéntate”); en la demo siempre (todos los visitantes comparten un único acceso). ✕ la oculta en este navegador. Los accesos nuevos también la ven arriba en el diálogo “¿Qué quieres hacer?” del modo sencillo: “Abrir la Academia” toma los objetivos elegidos y abre el tour.
- **“Aprender” / “Iniciar tour”**: en las vistas vacías de las áreas principales (contactos, conversaciones, calendario, formularios, sitios web y embudos, automatizaciones, campañas), en la cabecera de página del dashboard, la agencia y la configuración, y en el banner de la demo (“Iniciar tour guiado”). El enlace inicia el tour que encaja con la página; si no hay ninguno, abre la Academia.
- **Menú de ayuda “?”**: hasta que se hace el primer tour, muestra “Aprender: listo en 10 minutos”.
- **Menú**: en el modo sencillo, *Academia* es una de las entradas fijas (junto a dashboard, conversaciones, contactos, calendario, tareas).

Técnicamente: `web/src/tour/learn.tsx` (pequeño, carga el motor de tours solo al hacer clic; `Empty` tiene la propiedad `learn` para ello) y `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Usar la Academia

- **Siguiente / Atrás** recorren el tour, **Omitir** salta al siguiente capítulo en la guía completa (si no, termina el tour), **✕** o **Esc** lo pausa: tu progreso se conserva. Si hay un diálogo abierto, Esc cierra primero el diálogo.
- Los pasos con 👉 te esperan: a un clic, una entrada, un cambio de página o un mensaje de éxito (“Guardado”). “Siguiente” siempre funciona.
- **Hazlo por mí** rellena un ejemplo en algunos pasos (p. ej. un nombre), solo para entradas inofensivas, nunca al enviar o eliminar.
- En el móvil, la explicación aparece como una barra en la parte inferior; el menú se abre solo para el tour cuando hace falta.
- Los accesos de cliente solo ven tours y pasos de las áreas que pueden usar; los tours y pasos de agencia, solo los administradores.

<a id="for-developers"></a>
## Para desarrolladores

- Los tours son datos simples en `web/src/tour/content/*.ts` (tipos en `web/src/tour/types.ts`), el motor está en `web/src/tour/engine.tsx`, la página en `web/src/pages/Academy.tsx`, el servidor en `server/modules/academy.ts`.
- Un paso apunta a un elemento mediante `data-tour="key"` (en `Link`, `Field`, `Stat`, `Check` y `Empty` mediante la propiedad `tour`). Disponibles automáticamente: `nav-<route>` (menú), `tab-<key>` (cada pestaña), `page-head` / `page-title` / `page-actions` (cabecera de página), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Solo añade atributos, nunca cambies el diseño.
- Tipos de paso: `info`, `click` (continúa tras un clic en el elemento), `navigate` (`to`: ruta; `to: 'forms/'` = cualquier subpágina), `fill` (espera un valor; en una lista de selección, la opción de `demo.fill`), `wait` (`toast`, `appear` o `route`). `route` abre la página antes del paso, `optional` permite un elemento ausente (entonces `missing` lo explica), `admin`/`perm` ocultan pasos, `demo` es “Hazlo por mí”.
- `tests/academy.test.ts` comprueba que cada destino existe como `data-tour` en el código, que las rutas y pestañas son reales, que los enlaces de las guías apuntan a títulos existentes y que `docs/handbook.md` / `docs/handbook.de.md` están al día (con una línea en inglés en `web/src/tour/handbook.en.ts` para cada texto). Las páginas son todos los `case '…':` de `web/src/main.tsx` (también sin entrada de menú, p. ej. `properties`). Si se renumeran los capítulos, cambian sus ID: una migración en `server/modules/academy.ts` traslada el progreso guardado (consulta `002-journey-service-chapter`). Tras cambios en la guía completa, regenera el manual:

  ```
  npm run docs:gen
  ```

### API

| Método | Ruta | Finalidad |
| --- | --- | --- |
| GET | `/api/academy` | Progreso por tour, tour en marcha, empresa de prácticas |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}`: guardar la posición; `active` = en marcha (continúa tras recargar) |
| DELETE | `/api/academy/tours/:id` | Restablecer un tour |
| DELETE | `/api/academy/active` | Ya no hay ningún tour en marcha |
| POST / DELETE | `/api/academy/sandbox` | Crear (con datos de demostración) / eliminar la empresa de prácticas, solo administradores |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Guías de `docs/` (los administradores todas, los accesos de cliente una selección) |
