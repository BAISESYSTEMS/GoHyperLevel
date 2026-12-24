[English](werkstatt.md) · **Español** · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Taller, plugins y Marketplace

Los deseos que envía la gente los construyen agentes de IA: primero solo para la persona (o subcuenta) que los deseó y,
si resultan buenos, después para todos.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- **Taller** (`/app/werkstatt`) es donde se construye un deseo: *Encargar una construcción* en un deseo (o en la pantalla final de
  “Nuevo deseo”) hace que la IA proponga un plan, quien lo pidió lo confirma y la construcción se ejecuta con un registro, seguimiento de costes y
  un presupuesto mensual por subcuenta.
- **Marketplace** (`/app/marktplatz`) es donde se descubren e instalan los plugins, con categorías, búsqueda,
  capturas de pantalla, valoraciones, número de instalaciones, pantallas de consentimiento, actualizaciones y desinstalación.
- Los **plugins** son pequeñas apps que se ejecutan en una sandbox: una página de menú, un panel en la página del contacto/oportunidad, un widget del panel,
  una acción de automatización o una tarea programada.

Ambos nombres viven en una sola constante, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts); si los renombras
ahí, los mensajes del servidor y la app web los siguen. La interfaz está en alemán; esta página, en español.

- [Capturas de pantalla](#screenshots)
- [Arquitectura](#architecture)
- [Política, aprobación y presupuesto](#policy-approval-and-budget)
- [Compuerta de modelos y nivel de razonamiento](#model-gate-and-denkstufe)
- [Red de seguridad](#sicherheitsnetz)
- [En el chat del agente](#in-the-agent-chat)
- [Licencia: núcleo AGPL y Pro](#license-agpl-core-and-pro)
- [Modelo de seguridad](#security-model)
- [Escribir un plugin a mano](#writing-a-plugin-by-hand)
- [Marketplace](#marktplatz)
- [Nivel 3: funciones del núcleo y feature flags](#stage-3-core-features-and-feature-flags)
- [Herramientas MCP y el agente](#mcp-tools-and-the-agent)
- [Configuración](#configuration)
- [Prueba real (smoke test)](#live-smoke-test)
- [Así pruebas el Taller](#so-testest-du-die-werkstatt) (guía de pruebas en alemán)

<a id="screenshots"></a>
## Capturas de pantalla

| | Claro | Oscuro | Móvil |
| --- | --- | --- | --- |
| El plan de construcción (qué se crea, permisos, coste) | [![Plan](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Plan, oscuro](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Plan, móvil](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Un plugin en marcha (Deal-Ampel, iframe en sandbox) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, oscuro](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, móvil](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| El Marketplace | [![Marketplace](assets/marktplatz.png)](assets/marktplatz.png) | [![Marketplace, oscuro](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marketplace, móvil](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

La red de seguridad y el chat del agente (hechos con `scripts/werkstatt-safety-screenshots.ts`, IA con guion, datos de demostración ficticios):

| | Claro | Oscuro | Móvil |
| --- | --- | --- | --- |
| Chat del agente: el plan como tarjeta, confirmado con el botón de la propia persona | [![Plan en el chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Plan en el chat, oscuro](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Plan en el chat, móvil](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat del agente: terminado, con la vista previa en sandbox, Abrir / Encargar un cambio / Descartar | [![Chat terminado](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Chat terminado, oscuro](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Chat terminado, móvil](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat del agente: “haz las tarjetas más marcadas” → versión 2 con el resumen de diferencias | [![Cambio en el chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Cambio en el chat, oscuro](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Cambio en el chat, móvil](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Diálogo de publicación: revisión y segunda opinión, una junto a otra | [![Publicar](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Publicar, oscuro](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Publicar, móvil](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Versiones con sus sellos y el diff | [![Versiones](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versiones, oscuro](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versiones, móvil](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| La compuerta de modelos dice que no (hay conectado un modelo de uso diario) | [![Compuerta de modelos](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Compuerta de modelos, oscuro](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Compuerta de modelos, móvil](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Política: modelo mínimo | [![Política de modelos](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Política de modelos, oscuro](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Política de modelos, móvil](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Proveedores de IA → Nivel de razonamiento | [![Nivel de razonamiento](assets/ai-effort.png)](assets/ai-effort.png) | [![Nivel de razonamiento, oscuro](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Nivel de razonamiento, móvil](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

La página de detalle de un plugin con la vista previa en vivo ([imagen](assets/marktplatz-detail.png)), una solicitud terminada con su registro
([imagen](assets/werkstatt-build-done.png)) y la pantalla de políticas ([imagen](assets/werkstatt-policy.png)). Están hechas
a partir de una instancia de demostración ficticia con `scripts/werkstatt-screenshots.ts` (IA con guion, sin claves; véase
[Configuración](#configuration)).

<a id="architecture"></a>
## Arquitectura

Todo es un conjunto propio de módulos; no se ha añadido nada a los módulos de funciones existentes salvo pequeños hooks
(`app.services`, una lista de guardas, el registro de acciones de automatización).

| Módulo | Qué hace |
| --- | --- |
| `modules/werkstatt.ts` | Construcciones: análisis → plan → consentimiento → (aprobación) → construcción, registro, progreso, coste, avisos en la app, política, ejecución de prueba |
| `modules/plugins.ts` | Almacén de plugins (versiones, instalaciones, ámbitos de despliegue), la ruta del puente, las rutas de interfaz aislada, la acción de automatización `plugin_action`, el planificador de tareas, exportar/importar |
| `modules/marktplatz.ts` | Catálogo, instalación con consentimiento, actualizaciones, reseñas, capturas de pantalla, revisión de seguridad con IA y publicación |
| `modules/werkstatt-core.ts` | Nivel 3: especificación + issue de GitHub para un agente de código, seguimiento del estado, “incluido en el núcleo” |
| `modules/werkstatt-tools.ts` | Herramientas MCP y la pista para el agente |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` y la pantalla de administración |
| `modules/ai-effort.ts` | Ajustes del nivel de razonamiento (predeterminado de la agencia, por capacidad, por subcuenta) para `aiRun` y el chat del agente |
| `modules/license.ts` | `app.services.license.has('pro')` – un stub que dice que sí hasta que exista un sistema de licencias |
| `services/werkstatt/*` | Lógica pura: manifiesto, comprobaciones estáticas, puente, ejecutor de la sandbox, pasos declarativos, prompts de generación, política, salud, compuerta de modelos (`modelgate.ts`, `models.ts`), firma (`signing.ts`, `trust.ts`), segunda opinión, diff de versiones e insignias |
| `services/ai-effort.ts` | Qué nivel de razonamiento admite un modelo y qué recibe cada proveedor |
| `web/src/werkstatt/ChatCards.tsx` | Las tarjetas del chat del agente (plan, progreso en vivo, vista previa, diff): un chunk de carga diferida |

**Dos niveles de construcción.** La IA (mediante `app.services.aiRun`, así que funciona con Anthropic, OpenAI y cualquier
conexión compatible con OpenAI, como OpenRouter; salida estructurada) decide para cada deseo:

1. **Nivel 1 “Configuración”**: sin código. Un plan de bloques de construcción existentes, creado mediante la API normal con el
   usuario que lo pidió, solo en su subcuenta: automatizaciones (como borradores), campos personalizados, objetos personalizados, propiedades,
   informes, paneles, agentes de IA personalizados (privados), plantillas, formularios, pipelines, etiquetas. Todo se puede deshacer.
2. **Nivel 2 “Miniapp”**: un plugin: manifiesto + interfaz + lógica de servidor opcional. La IA se trata como una autora no fiable:
   su salida se analiza, se valida, se comprueba de forma estática y se autoprueba en la sandbox; los problemas vuelven al modelo
   (hasta las *Rondas de corrección* de la política, 2 por defecto) antes de que la construcción se rinda con un mensaje legible. El registro se conserva.

**La vida de una solicitud:** `planning` → `planned` (el plan: qué se crea, permisos, coste estimado) →
`awaiting_approval` (solo si la política lo pide) → `building` → `done` | `failed`; `cancelled`, `rejected` y `undone`
son los otros finales. Mientras trabaja, la construcción muestra una línea de progreso con los nombres de los pasos (“Paso 2 de 3: …”,
“Se está revisando el plugin (intento 2 de 3)”); la página consulta cada 1,5 s.

**Notificaciones.** Plan listo, aprobación necesaria, aprobada/rechazada, terminada/fallida: una entrada en la app (franja en la
página del Taller, insignia bajo el elemento de menú), una notificación push y, para las decisiones que alguien espera, un correo.
La solicitud de aprobación llega a todos los administradores con dos botones push *Liberar* / *Rechazar* y dos enlaces en el correo
(`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Los enlaces solo **abren** la solicitud con su plan y
un diálogo de confirmación: nunca se decide nada con un enlace ni con pulsar un botón de la propia notificación.
El tipo de push `werkstatt` se puede desactivar por usuario como los demás tipos; los correos respetan el interruptor «Correo al recibir respuestas»
de *Errores y deseos*. Las solicitudes y alarmas que pertenecen a una subcuenta también llegan al feed de notificaciones de la app del
móvil (`/api/mobile/feed`, tipo de evento `werkstatt`); las versiones de la app que no conocen el tipo lo omiten.

**Ciclo de vida del plugin.** Un plugin tiene versiones (`1.0.0`, `1.0.1`, …) con un registro de cambios; la primera empieza **privada**
(solo su autor). *Encargar un cambio* escribe una versión nueva a partir de comentarios en el chat (se muestra antes la estimación); las versiones antiguas se quedan
y se pueden restaurar. Una versión que pide más permisos de los que necesita la activa requiere un nuevo consentimiento antes de
activarse. Ámbitos de despliegue: `private` → `location` (la subcuenta) → `agency` (todas las subcuentas, solo administradores) →
`marketplace` (solo administradores, tras la revisión de seguridad).

<a id="policy-approval-and-budget"></a>
## Política, aprobación y presupuesto

*Taller → Políticas* (administradores; para toda la agencia, se guarda en `agency_settings`). Los valores predeterminados son seguros:

| Ajuste | Predeterminado | Significado |
| --- | --- | --- |
| Quién puede encargar construcciones (`who`) | `admins` | `admins`, `team` (personas con el derecho “Configuración”) o `everyone` en una subcuenta |
| Personas / subcuentas autorizadas adicionalmente (`allow_users`, `allow_locations`) | vacío | Solo concede permisos: estas personas (o todos en estas subcuentas) pueden construir aunque `who` sea `admins`. Nunca restringe un `who` más amplio. |
| Aprobación (`approval`) | activada | Las construcciones de quienes no son administradores esperan la aprobación de un administrador |
| Presupuesto (`budget_usd`, `budgets`) | 5 $ por subcuenta y mes | Cuenta todo el coste de IA del Taller (planes, construcciones, cambios, revisiones, especificaciones); cuando se agota no empieza nada nuevo. Es posible fijar un importe propio por subcuenta. |
| Rondas de corrección (`repair_rounds`) | 2 | Cuántas veces puede el modelo reparar una respuesta inutilizable o una comprobación fallida (0–4) |
| Lógica de servidor (`server_logic`) | `script` | `script` (sandbox), `declarative` (solo pasos) o `off` |
| Hosts externos (`allowed_hosts`) | ninguno | Hosts que un plugin puede declarar para imágenes/fuentes/scripts/conexiones |
| Parada de emergencia (`kill`) | 10 errores en 10 min y ≥ 50 %, o una media de 8000 ms en ≥ 10 llamadas | Véase [Interruptor de emergencia](#kill-switch) |
| Modelo mínimo (`model_gate`) | activado, las cuatro familias, versiones más nuevas, nivel 1 con el modelo normal | Véase [Compuerta de modelos](#model-gate-mindest-modell) |
| Segunda opinión (`second_opinion`) | activada | Pro; la publicación espera una segunda opinión cuando hay un segundo modelo conectado |
| Plugins firmados (`trusted_keys`) | ninguno | Claves públicas Ed25519 cuyos paquetes firmados cuentan como “firmado” (las claves de HyperLevel están integradas) |
| Funciones del núcleo (`core`) | – | Repositorio de GitHub, agente (`@codex` / `@claude`), subcuenta que guarda el token de GitHub |

Costes: el plan muestra el modelo y una estimación (típica y en el peor caso con rondas de corrección) antes de que quien lo pidió
confirme; el coste real de la construcción (según el uso del proveedor) se suma a la solicitud y al total del mes. La conexión de IA
usada es la que `aiRun` resuelva para la subcuenta: el enrutamiento BYOK para “Texto” (el propio de la subcuenta o el
de la agencia) y, si no, la propia clave de Anthropic/OpenAI del asistente. **El asistente de IA debe estar activado en la
subcuenta** (Configuración → Asistente de IA): el Taller muestra exactamente eso como aviso cuando no lo está.

<a id="model-gate-and-denkstufe"></a>
## Compuerta de modelos y nivel de razonamiento

<a id="model-gate-mindest-modell"></a>
### Compuerta de modelos (modelo mínimo)

Escribir código y juzgarlo solo es tan bueno como el modelo que hay detrás. Por eso el Taller trabaja únicamente con un **modelo de primer nivel**:
*Taller → Políticas → Modelo mínimo*. Hay cuatro familias integradas, que se comparan sin distinguir mayúsculas y también detrás
de un prefijo de proveedor de OpenRouter (`anthropic/claude-opus-5.5`):

| Familia | Patrones |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **Las versiones más nuevas de estas familias** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) también cuentan (interruptor, activado por defecto). Las versiones
  se comparan, no se adivinan: `claude-opus-4-20250514` no es más nuevo.
- Los administradores pueden desactivar familias una a una y añadir **patrones propios** (`*my-model*`; globs con al menos tres caracteres
  fijos, así que sin `*` comodín total).
- **El nivel 1 puede usar el modelo normal** (interruptor, activado por defecto): planificar y construir una configuración a partir de bloques existentes
  (sin código) funciona con lo que esté conectado. Un plan de miniapp hecho con un modelo más débil se muestra con la negativa; *Recrear
  el plan* lo planifica de nuevo cuando se conecta un modelo de primer nivel.
- Qué pasa por la compuerta: escribir plugins (`werkstatt_build`, también “Encargar un cambio”), la revisión de seguridad y la segunda opinión,
  las especificaciones del núcleo y, con el nivel 1 desactivado, también el plan. La comprobación ocurre antes de gastar un solo token
  y otra vez cuando empieza la construcción.
- La negativa es un texto llano con un enlace: “Para el Taller necesitas un modelo de primer nivel (p. ej. GPT-6 Sol, Astra,
  Claude Opus 5.5 o Fable 5.5); ahora mismo está configurado «…». Elige en Configuración → Proveedores de IA, en «Taller»,
  un modelo adecuado (`/app/settings/ai-providers`).” (a los miembros se les dice que pidan ayuda a un administrador).

**Qué modelo atiende al Taller** es su propia capacidad de enrutamiento en *Configuración → Proveedores de IA → ¿Qué modelo para qué?*:
**Taller** (construcciones, cambios, planes, especificaciones; recurre a **Texto**), y **Taller: segunda opinión** (el
segundo revisor, véase [Red de seguridad](#sicherheitsnetz)). En ambos se puede escribir un id de modelo.

<a id="denkstufe-reasoning-effort"></a>
### Nivel de razonamiento (esfuerzo de razonamiento)

*Configuración → Proveedores de IA → Nivel de razonamiento*: cuánto se esfuerzan en pensar los modelos. Un **Nivel de razonamiento (predeterminado)**, integrado:
**máximo (`xhigh`)**, y un nivel opcional por capacidad: agente de IA, Taller (construcción, cambio, especificaciones), Taller
(revisión, segunda opinión), textos rápidos de IA, resúmenes, agente telefónico. Se puede fijar para toda la agencia y, opcionalmente,
por subcuenta (el valor propio de la subcuenta gana). Un nivel más alto cuesta más tokens y tarda más; el agente telefónico y
los textos rápidos suelen ir bien con uno más bajo. **El Taller nunca baja de “alto”**: un ajuste más bajo se sube.

Lo que recibe un proveedor:

| Wire | Parámetro |
| --- | --- |
| Anthropic Messages | `output_config.effort` (familia Claude 5; Haiku no tiene) |
| OpenAI Responses | `reasoning.effort` (gpt-5, serie o, gpt-6) |
| OpenAI-compatible Chat Completions (OpenAI, Azure, la capa de Gemini, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Un modelo que no admite el nivel recibe **el más alto que soporta** y lo indica en el registro de la construcción: *“IA: claude-sonnet-5-5
· nivel de razonamiento alto (xhigh → high, no admitido por el modelo)”*. A un modelo sin ningún control de razonamiento no se le envía nada
en las llamadas cotidianas. Si un proveedor rechaza el nivel, una llamada cotidiana se repite una vez sin él; el Taller (que
no debe pensar menos en silencio) falla con un mensaje claro. El modelo y el nivel de razonamiento se muestran en cada construcción, en cada
versión de plugin (fila de insignias) y en la ejecución de prueba. Véase `services/ai-effort.ts` para la tabla de modelos.

## Sicherheitsnetz

La red de seguridad que rodea lo que construyen los agentes de IA, desde la primera línea hasta el Marketplace:

- **Antes de ejecutarse:** comprobaciones estáticas, la autoprueba en sandbox con **una ejecución de prueba por punto de entrada** (página, cada panel con
  el contexto de su contacto u oportunidad, cada widget, cada acción y tarea): un panel que falla hace fallar la versión aunque
  la página funcione.
- **Fila de insignias en cada versión** (página del plugin → *Versiones*): estática ✓ · pruebas ✓ (con “3/3 puntos de entrada”) ·
  revisión de seguridad superada · segunda opinión · firmado / “sin verificar” · modelo y nivel de razonamiento. Bajo el registro de cambios, un
  resumen de diferencias dice qué cambió (permisos nuevos, puntos de entrada, líneas de interfaz y de código de servidor).
- **Antes del Marketplace:** la revisión de seguridad con IA (lista de comprobación, solo con un modelo de primer nivel) y luego, con **Pro**, una **segunda opinión**
  de un modelo de primer nivel *distinto* y permitido. Debe diferir del modelo que escribió la versión y del que hizo la
  primera revisión; responde a la misma lista de comprobación de forma independiente, y el diálogo de publicación muestra ambos veredictos uno al lado del otro
  con lo que difiere. Una segunda opinión fallida bloquea la publicación; los avisos necesitan la misma confirmación explícita de “leído”. Cuando hay un segundo
  modelo conectado (enrutamiento *Taller: segunda opinión*) y la política lo pide (por defecto), la publicación espera a esa opinión.
- **Mientras se ejecuta:** salud por plugin (errores, **tiempo medio de respuesta**, uso), el [interruptor de emergencia](#kill-switch) con
  notificación y reversión con un clic.
- **Las propuestas para el núcleo nunca se despliegan solas.** *Proponer como función del núcleo* solo escribe una especificación y abre un issue; el pull
  request necesita CI en verde (typecheck, pruebas, build) y una revisión humana, y la función empieza detrás de un feature flag
  (`core.<slug>`, desactivado). El issue lo dice.

<a id="in-the-agent-chat"></a>
## En el chat del agente

El agente de HyperLevel ejecuta todo el ciclo de vida en la conversación (*Realtime Feature Lifecycle*):

1. **Un deseo** (“Me gustaría tener un semáforo que muestre qué oportunidades llevan mucho tiempo paradas”): el agente comprueba primero el Marketplace
   (`ghl_list_plugins`) y luego llama a `ghl_build_from_wish` (solo planifica: unos céntimos, no construye nada).
2. **El plan como tarjeta** en el chat: qué se construye, permisos con su riesgo, coste estimado, modelo y nivel de razonamiento, y el
   mensaje de la compuerta de modelos si el modelo conectado es demasiado débil. La persona confirma con el **botón propio de la tarjeta** (misma
   ruta que en el Taller, mismo consentimiento: la confirmación debe enumerar exactamente los permisos del plan). El propio agente nunca
   confirma un plan salvo que la persona diga “sí, construye” en el chat, y entonces la confirmación del agente sigue preguntando antes (clase
   *sensible*, también en “Autónomo”).
3. **Progreso en vivo:** la misma tarjeta muestra los nombres de los pasos mientras se construye (consulta periódica), “A la espera de aprobación” cuando la
   política pide la aprobación de un administrador.
4. **Una tarjeta de vista previa:** el plugin terminado aparece en línea en un marco con sandbox (`sandbox="allow-scripts"`, sin
   `allow-same-origin`; paneles en modo de datos de ejemplo) con sus sellos y los botones **Abrir**, **Encargar un cambio** (un campo
   de texto con la estimación de coste), **Versión anterior** y **Descartar**.
5. **Cambios en la conversación:** “Haz las tarjetas más oscuras” → `ghl_change_plugin` → versión 2 con el resumen de diferencias en la
   tarjeta y en la respuesta del agente; la versión anterior se queda, la reversión es un clic.
6. **Los administradores** gestionan el ciclo de vida desde el chat: `ghl_plugin_overview` (aprobaciones en espera, plugins con salud, estado de la revisión y
   del Marketplace) y `ghl_plugin_admin` (aprobar o rechazar una solicitud, revisión, segunda opinión, publicar, despublicar,
   revertir, desactivar, activar, ámbito de despliegue, propuesta para el núcleo). Cada una pide confirmación; publicar necesita el id de la revisión
   y la aprobación explícita del administrador, exactamente igual que el diálogo.

Solo la tarjeta más reciente de una solicitud es interactiva; las anteriores se reducen a una línea. Las tarjetas son un chunk de carga diferida
que se carga cuando hay en pantalla un resultado de estas herramientas.

<a id="license-agpl-core-and-pro"></a>
## Licencia: núcleo AGPL y Pro

El runtime de plugins y las **construcciones locales con tu propia clave de IA** se quedan en el núcleo AGPL y nunca piden licencia: construir,
la sandbox, el despliegue privado/por subcuenta/para toda la agencia, exportar/importar paquetes sin firmar, la revisión de seguridad
con IA única, el interruptor de emergencia, la reversión y el chat del agente. Algunas cosas a su alrededor son **Pro** y están tras una comprobación de licencia
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`):

| Función Pro | Dónde |
| --- | --- |
| Publicar en el **Marketplace** e instalar desde él (por subcuenta, con pantallas de consentimiento) | rutas de publicar, instalar, actualizar |
| Instalar **plugins firmados por HyperLevel** (Ed25519) | importación de un paquete cuya firma es válida para una clave de confianza |
| La **segunda opinión** de otro modelo de primer nivel | diálogo de publicación |
| El **despliegue avanzado**: un porcentaje de las subcuentas | etapa “Porcentaje” del feature flag |

Explorar el Marketplace, ejecutar los plugins instalados y todo lo anterior sigue disponible sin licencia; una licencia ausente es un mensaje
llano (“… es una función Pro: hace falta una licencia HyperLevel Pro. Construir y
usar plugins sigue funcionando sin licencia.”), y las pantallas marcan estos lugares con un pequeño **Pro**.

**Todavía no hay un sistema de licencias.** `modules/license.ts` registra un stub cuyo `has()` es siempre `true`, así que hoy nada está
bloqueado y quienes se autoalojan no cambian nada. Un futuro módulo de licencias solo tiene que asignar su propio
`app.services.license = { has(feature) }`; `hasPro()` trata un servicio ausente como con licencia.

**Plugins firmados.** Un paquete (`*.gohigh-plugin.json`) puede llevar una firma Ed25519 sobre su contenido (JSON canónico de
`format, bundle_version, plugin, version, integrity`). Al importar, la app la comprueba con las claves en las que confía:

| Resultado | Significado | Instalación |
| --- | --- | --- |
| **firmado** | firma válida de una clave de confianza (“firmado por HyperLevel” para las claves integradas) | Pro |
| **sin verificar** (sin firma, o con una clave que esta instalación no conoce) | aviso con el motivo | solo si quien importa marca “Sé que este paquete no está verificado” (`accept_unverified`) |
| **no válida** | la firma no coincide con el contenido: editado tras firmarse o falsificado | rechazado, sin forma de evitarlo |

Claves de confianza: las claves integradas de HyperLevel (`services/werkstatt/trusted-keys.ts`, solo claves públicas; el id integrado
siempre gana, nadie puede reclamarlo mediante los ajustes), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON) y *Taller → Políticas →
Plugins firmados*. Una instalación que define `PGHL_PLUGIN_SIGNING_KEY` firma sus propias exportaciones. `scripts/werkstatt-sign.mjs`
crea claves y firma/verifica paquetes para los publicadores:

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Maintainers:** el par de claves de publicador de HyperLevel tiene que generarlo HyperLevel (nunca subas la mitad privada al repositorio); su mitad
> pública va en `GOHIGH_PUBLIC_KEYS`. Hasta que haya una clave listada ahí, ningún paquete cuenta como firmado por HyperLevel.

<a id="security-model"></a>
## Modelo de seguridad

Un plugin es código escrito por una IA (o por un desconocido, si se importa). El diseño asume que es hostil y apila las
defensas; ninguna depende de que el plugin se comporte.

**Aislamiento de la interfaz (navegador).** La interfaz del plugin es un documento servido desde una ruta dedicada (`/plugin-frame/<version>`) e
incrustado como `<iframe sandbox="allow-scripts">`, **sin** `allow-same-origin`, así que tiene un origen opaco: sin
cookies, sin localStorage, sin acceso a la app. Su CSP (cabecera de respuesta *y* la directiva `sandbox` del iframe):
`default-src 'none'`; scripts/estilos solo en línea (más los hosts declarados y permitidos por el administrador); `connect-src 'none'`;
sin marcos, workers ni objetos. Habla con la app solo mediante `postMessage` con una **página anfitriona**
(`/plugin-host/<id>`, CSP con nonce, `frame-ancestors 'self'`). La página anfitriona comprueba cada petición contra un
catálogo fijo de operaciones y el manifiesto, y la reenvía a `POST /api/plugins/<id>/call`. La cookie de sesión y
la cabecera CSRF pertenecen al marco de la app, nunca al plugin. La navegación del marco se detecta y el plugin se
detiene.

**El puente** (`services/werkstatt/bridge.ts`) es el único lugar donde las peticiones del plugin se convierten en llamadas a la API. Para cada
llamada comprueba: (1) que la operación esté en el catálogo; (2) que el **ámbito del manifiesto** del plugin la permita (un
ámbito no declarado se deniega y se cuenta como evento); (3) el **área de permisos propia del usuario** (`contacts`, `conversations`, …): un
miembro sin acceso a las conversaciones no puede leerlas a través de un plugin; (4) que la llamada se haga **como ese usuario,
fijada a la subcuenta actual** mediante el invocador interno de rutas (nunca una ubicación tomada del cuerpo de la petición);
las guardas rechazan todo lo que esté fuera de una lista de rutas permitidas para `via=plugin`; (5) límites: 600 llamadas por minuto por
plugin y usuario, IA 30 llamadas por hora por plugin y subcuenta, almacenamiento 100 claves / 64 KB por valor / 512 KB por
plugin y subcuenta. Los registros que crea un plugin se rastrean para que *Desinstalar → limpiar* pueda eliminarlos. Deliberadamente
**no hay ámbito para enviar mensajes, eliminar registros ni hacer pagos**.

**Lógica de servidor en un proceso hijo** (tareas, acciones de automatización en `server_mode: "script"`): el modelo de permisos
de Node 22 (`node --permission` sin ningún `--allow-*`: sin sistema de archivos, sin procesos hijo, sin workers, sin addons, sin WASI),
`--max-old-space-size=96`, `--disallow-code-generation-from-strings`, un tiempo límite estricto con `SIGKILL`, un límite de llamadas
(200 por ejecución) e IPC hacia el puente como única salida. Dentro del hijo el código se ejecuta en un contexto `vm` sin
autoridad ambiental (sin `process`, `require`, temporizadores, arrays tipados; generación de código desde cadenas desactivada) y solo
cruzan la frontera cadenas JSON, nunca objetos del anfitrión.

**Comprobaciones estáticas antes de que una versión pueda estar activa** (`services/werkstatt/checks.ts`): límites de tamaño (interfaz 200 KB, servidor
100 KB, pasos 40 KB, total 320 KB), APIs prohibidas (red, almacenamiento, eval/Function, `window.open`, navegación,
workers, import dinámico, indicios de ofuscación …), etiquetas/atributos prohibidos (`iframe`, `object`, `embed`, `base`, `meta`,
`link`, manejadores de eventos en línea con URL, `javascript:`), URL y hosts externos solo si se declaran en el manifiesto
**y** están en la lista permitida del administrador, operaciones usadas frente a ámbitos declarados, puntos de entrada frente al código. Después, la **autoprueba**
ejecuta cada manejador y los scripts de la interfaz en la sandbox con datos de ejemplo (no se lee ni se escribe nada real).

**Límites honestos.**

- El modelo de permisos de Node **no** restringe la red. El ejecutor parchea cada función que abre una
  conexión (net/tls/http/https/http2/dgram/dns) y la sonda de la sandbox lo verifica, pero la garantía más fuerte es
  un espacio de nombres de red propio: donde `unshare -rn` funciona (Linux con espacios de nombres de usuario), el hijo se ejecuta dentro de uno y no tiene
  ningún dispositivo de red. La pantalla de estado (*Políticas → Sandbox*) muestra cuál de las dos protege este servidor.
  Define `PGHL_PLUGIN_NETNS=off` para desactivar el espacio de nombres.
- `vm` no es por sí solo una frontera de seguridad; es una capa bajo el modelo de permisos, el límite de memoria, el
  tiempo límite y el espacio de nombres.
- Las comprobaciones estáticas son a nivel de regex; el código ofuscado puede colarse. El aislamiento en tiempo de ejecución es la protección real:
  por eso están las dos y por eso un plugin publicado recibe además una revisión de IA.
- Un error del motor del navegador podría romper la sandbox de un iframe; mantén el navegador actualizado. WebRTC se neutraliza en el
  arranque del marco y está prohibido estáticamente; la precarga de DNS se desactiva mediante cabecera.
- La IA que escribe un plugin puede sufrir una inyección de prompt a través del texto del deseo. El deseo se trata como datos, la salida se
  analiza de forma estricta y nada de lo que diga el modelo se ejecuta antes de las comprobaciones, la autoprueba y, para compartir, la
  revisión y un administrador.

<a id="why-two-kinds-of-server-logic"></a>
### Por qué hay dos tipos de lógica de servidor

Algunos servidores no pueden ejecutar el proceso hijo con permisos restringidos (un Node antiguo, una sandbox que lo prohíbe, un contenedor
sin `unshare`). Por eso el Taller conoce los **pasos declarativos**: una lista de llamadas a las mismas operaciones con
`{{templates}}`, `foreach` e `if`, interpretada por el propio servidor. No se ejecuta código, así que no hay nada de lo que
escapar. La política puede forzarlo (`server_logic: declarative`), y el Taller recurre a él automáticamente cuando la
sonda de la sandbox falla, avisando al usuario en el plan. Los plugins con script son la opción flexible; los declarativos son la
que siempre puedes confiar en que se ejecutará en cualquier sitio.

<a id="kill-switch"></a>
### Interruptor de emergencia

Cada error de un plugin (informes de error de la interfaz, ejecuciones fallidas, llamadas denegadas) es un evento. Cuando un plugin tiene `errors` eventos
en `window_min` minutos y suponen al menos `ratio` de sus eventos, se desactiva en todas las subcuentas, se avisa a los administradores
y se registra un error automático en *Errores y deseos* (la captura de errores existente). Un administrador puede volver a
activarlo (*Plugin → Volver a activar*) o desactivarlo a mano.

**La lentitud también cuenta.** Cuando el tiempo medio de respuesta de las llamadas, tareas y acciones de un plugin durante la ventana alcanza
`latency_ms` (8000 ms por defecto, 0 = desactivado) y hubo al menos `min_calls` de ellas, el plugin se desactiva
igual (“Demasiado lento: de media 900 ms en 10 minutos …”). La página del Taller y la tarjeta de salud del plugin muestran la
media de las últimas 24 horas y la tasa de errores.

**Quién se entera.** Los administradores y el autor del plugin reciben un aviso en la app (tipo `alarm`), una notificación push con el
botón *Revertir* y un correo con el mismo enlace. El enlace (`/app/werkstatt/plugins/<id>?action=rollback`) solo
**abre** la confirmación de reversión; nada se revierte con un enlace ni con un botón de la propia notificación.

**Reversión con un clic** (`POST /api/plugins/:id/rollback {version_id?}`): la versión anterior a la activa (o la
indicada) vuelve a ejecutarse, para el autor, para cada instalación que estuviera fijada a la versión defectuosa y, si el Marketplace la
ofrecía, para la ficha (cuando la versión anterior nunca se revisó, la ficha se retira). Un plugin desactivado se
vuelve a activar desde cero; la versión defectuosa permanece en la lista. Una reversión nunca pide permisos nuevos: la
versión anterior ya se ejecutó antes, así que lo que necesita ya fue aceptado.

<a id="writing-a-plugin-by-hand"></a>
## Escribir un plugin a mano

No necesitas la IA. Un plugin es un único paquete JSON (`*.gohigh-plugin.json`); *Taller → Mis plugins → Importar plugin* lo acepta,
muestra la lista de consentimiento y ejecuta las mismas comprobaciones y la misma autoprueba que con uno escrito por IA. *Exportar*
crea uno a partir de cualquier plugin que puedas ver; así comparten plugins también quienes se autoalojan.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

El importador vuelve a validarlo todo, nunca se fía de ids ni de indicadores, e inicia el plugin **privado y sin revisar**.

<a id="manifest-reference"></a>
### Referencia del manifiesto

| Campo | Tipo | Notas |
| --- | --- | --- |
| `name` | string, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Se hace único por instalación (sufijo) |
| `icon` | nombre estilo Lucide, p. ej. `gift`, `sparkles`, `traffic-cone`, `star` | Los nombres desconocidos muestran una pieza de puzle |
| `version` | `x.y.z` | El servidor lo fija en las versiones nuevas |
| `description` | string, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | lista de claves de ámbito (máx. 20) | Solo lo que usa el código; la revisión señala los que no se usan |
| `entries.page` | `{ title, icon? }` | Una página en el menú bajo *Marketplace* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (máx. 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (máx. 3) | Panel |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (máx. 5) | Paso de automatización *Acción del plugin*; los campos son plantillas de campos de combinación |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (máx. 3) | `at` es la hora local de la subcuenta |
| `server` | `{ mode: "script"\|"declarative" }` | Obligatorio para acciones y tareas |
| `externalHosts` | lista de nombres de host (máx. 5) | Solo es efectivo si un administrador los permitió; por defecto: ninguno |
| `author` | string | opcional |

Se requiere al menos un punto de entrada. Las claves desconocidas se rechazan. Los `id` son `a-z0-9_` y empiezan por una letra.

**Ámbitos** (`services/werkstatt/manifest.ts`; la pantalla de consentimiento muestra etiqueta, pista y riesgo):

| Ámbito | Permite | Riesgo |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | leer contactos, notas, tareas / crear, actualizar, etiquetar | medio / alto |
| `notes:write` | añadir notas a los contactos | medio |
| `tasks:read` / `tasks:write` | tus tareas / crear, actualizar, completar | bajo / medio |
| `conversations:read` | mensajes con contactos | alto |
| `opportunities:read` / `opportunities:write` | oportunidades y pipelines / mover, cambiar estado y valor | bajo / alto |
| `calendars:read` | citas | bajo |
| `companies:read` / `companies:write` | empresas | bajo / medio |
| `tickets:read`, `invoices:read` | tickets, facturas y presupuestos | medio |
| `objects:read` / `objects:write` | registros de objetos personalizados | bajo / medio |
| `reports:read` | ejecutar consultas de informes | medio |
| `ai:run` | texto con el proveedor de IA de la subcuenta (cuesta tokens, 30 por hora) | medio |

Cada operación necesita además el área de permisos propia del usuario. `storage.*` (almacenamiento del plugin) siempre está permitido.

**API de la interfaz** (dentro de `ui_html`, un fragmento de cuerpo con `<style>`/`<script>` en línea; sin `<html>`, `<head>`, `<iframe>` …):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

Las operaciones son `gohigh.<area>.<name>(args)` y devuelven promesas: `contacts.list/get/create/update/tag`, `notes.add`,
`tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Argumentos y resultados exactos: el bloque *Funciones* de la
guía de autoría en [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) y
[`ops.ts`](../server/services/werkstatt/ops.ts). Con el marco vienen variables CSS listas para usar (`--bg --panel --text --muted --line --brand …`,
claro/oscuro) y clases (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …). No disponibles:
`fetch`, `XMLHttpRequest`, almacenamiento, cookies, `eval`, `window.open`, `parent`, `postMessage`.

**Script de servidor** (`server_js`, `server.mode: "script"`): JavaScript simple, sin `import`/`require`/`process`/temporizadores.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

Las tareas y acciones se ejecutan como el usuario que instaló el plugin (instalación privada: esa persona; para la subcuenta o toda la agencia:
el administrador que lo liberó), con como máximo 200 llamadas y 10 segundos por ejecución.

**Pasos declarativos** (`steps`, `server.mode: "declarative"`):

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Pasos: `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. Como máximo 50 pasos, 3 niveles, 200 iteraciones. Plantillas: `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Ejemplos** para empezar (y para instalar desde *Taller → Mis plugins → Ejemplos*): `geburtstags-erinnerungen`
(tarea diaria que crea tareas, más una página), `deal-ampel` (widget de panel y página que muestran las oportunidades como semáforos),
`notizen-zusammenfassung` (panel de contacto, resumen con IA), `followup-aufgabe` (acción de automatización declarativa). Código fuente:
[`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## Marketplace

- **Instalar.** Por subcuenta (derecho de equipo “Configuración”) o solo para ti. La pantalla de consentimiento enumera exactamente
  los permisos del manifiesto con su riesgo; el servidor solo acepta la instalación cuando el consentimiento coincide con esa lista.
  Los plugins cuya lógica de servidor u hosts externos no permite la política no se pueden instalar.
- Las **actualizaciones** muestran el registro de cambios desde la versión instalada; los permisos nuevos requieren un nuevo consentimiento, los que no cambian
  se actualizan sin preguntar.
- **Desinstalar** quita el plugin de la subcuenta; opcionalmente también los datos que guardó y los registros que
  creó allí.
- **Valoraciones y reseñas.** Cualquiera que tenga el plugin (también mientras sigue privado: la valoración ayuda al administrador a
  decidir) puede valorar de 1 a 5 y escribir una nota; el Marketplace muestra la media, el número y las instalaciones.
- **Capturas de pantalla**: autores/administradores suben hasta cuatro; los administradores pueden capturar una automáticamente (opcional, véase
  [Configuración](#configuration)). La página de detalle también tiene una **vista previa en vivo con datos de ejemplo** que se ejecuta en la misma
  sandbox, sin datos reales.
- **Curación.** Solo los administradores publican, en dos pasos: una **revisión de seguridad con IA** (una lista de comprobación: ámbitos mínimos, sin
  exfiltración, sin recursos externos, sin APIs peligrosas, tratamiento de datos, escrituras justificadas, inyección en la IA, coincide con la
  descripción, robustez) combinada con los hallazgos del propio programa (que solo pueden empeorar el veredicto), y después la
  aprobación propia del administrador. `fail` bloquea, `warn` necesita un explícito “He leído los avisos”. Una revisión pertenece a
  la versión exacta. Solo revisa un modelo de primer nivel ([Compuerta de modelos](#model-gate-mindest-modell)); con **Pro**, una **segunda opinión**
  de otro modelo de primer nivel se intercala ([Red de seguridad](#sicherheitsnetz)). Publicar, instalar y actualizar
  a través del Marketplace son funciones Pro ([Licencia](#license-agpl-core-and-pro)); explorar es gratis.
- **Salud** por plugin: instalaciones, uso, errores (24 h / 7 d), votos del deseo, valoración, y el interruptor de emergencia.
- **Exportar / importar** como paquete JSON (véase más arriba).

<a id="stage-3-core-features-and-feature-flags"></a>
## Nivel 3: funciones del núcleo y feature flags

Para un plugin popular, los administradores eligen *Proponer como función del núcleo*: la IA escribe una especificación a partir del deseo, del
código del plugin y de sus datos de uso; el módulo **github-codex** abre un issue en el repositorio configurado con una
instrucción `@codex` o `@claude` (el token de GitHub es el cifrado de *Configuración → Herramientas de IA → GitHub para
Codex*; el repositorio y el agente están en la política o se escriben en el diálogo). Sin token o repositorio, el diálogo lo
dice y la especificación se conserva: el issue se puede abrir más tarde en *Taller → Funciones del núcleo*. La propuesta se rastrea:
issue → pull request → fusionada. Cuando se publica la versión del núcleo (introducida a mano, o automáticamente cuando la app alcanza la
versión objetivo de una propuesta fusionada), el plugin se marca como **“incluido en el núcleo”** y sus instalaciones **migran**
(se desactivan, se conservan los datos) o **se retiran** (se eliminan); se avisa a todas las personas que lo tenían.

Los **feature flags** permiten desplegar funciones del núcleo por etapas: `Desactivado → Privado (usuarios elegidos) → Subcuentas (elegidas) → Porcentaje
(una parte estable de las subcuentas) → Todas`, y cada etapa incluye las anteriores. La etapa de porcentaje es el
despliegue avanzado y una función **Pro** (las demás etapas son gratuitas).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

La app web puede pedir a `GET /api/flags/me` los flags que están activos para el usuario con sesión iniciada. Pantalla de administración:
*Taller → Funciones*.

<a id="mcp-tools-and-the-agent"></a>
## Herramientas MCP y el agente

| Herramienta | Qué hace |
| --- | --- |
| `ghl_list_plugins` | Plugins visibles en la subcuenta (y en el Marketplace), con estado y salud |
| `ghl_install_plugin` | Instala un plugin del Marketplace. La primera llamada solo muestra los permisos; con `accept_permissions: true` (después de que el usuario los vea) instala (Pro) |
| `ghl_build_from_wish` | Inicia una construcción a partir de un deseo o un texto, con la misma política, compuerta de modelos, aprobación y presupuesto que en la app; **solo planifica** (el chat muestra el plan como tarjeta); con `build_id`, `confirm` y `accept_permissions` confirma el plan. `wait: false` responde de inmediato |
| `ghl_plugin_status` | Versión, estado, salud, sellos por versión, construcciones de un plugin; el estado en vivo y el diff de una construcción |
| `ghl_change_plugin` | “Encargar un cambio”: una versión nueva a partir de una conversación, devuelve el resumen de diferencias |
| `ghl_discard_plugin` | Elimina un plugin del usuario (destructivo: siempre pregunta) |
| `ghl_plugin_overview` | Administradores: solicitudes en espera de aprobación, plugins con salud, estado de la revisión y del Marketplace |
| `ghl_plugin_admin` | Administradores: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Necesitan una identidad de usuario (una clave de agencia o una sesión) porque instalar y construir se hacen siempre *como alguien*. La clase de
agente de una llamada sigue el riesgo: planificar es una escritura normal (unos céntimos); confirmar una construcción, cambiar, descartar y
la herramienta de administración son *sensibles* (una tarjeta de confirmación incluso en “Autónomo”). Al agente de HyperLevel se le dice esto en su prompt
(`app.services.agentPromptExtras`), véase [En el chat del agente](#in-the-agent-chat).

<a id="configuration"></a>
## Configuración

| Ajuste | Dónde | Notas |
| --- | --- | --- |
| Política | Taller → Políticas | véase más arriba |
| Conexión de IA | Configuración → Proveedores de IA / Agencia → Herramientas de IA | Anthropic, OpenAI o cualquier preset compatible con OpenAI; el enrutamiento “Texto” decide quién atiende `aiRun` |
| Asistente de IA activado | Configuración → Asistente de IA | por subcuenta |
| Nivel de razonamiento | Configuración → Proveedores de IA → Nivel de razonamiento | predeterminado `xhigh`; por capacidad; el Taller nunca por debajo de `high` |
| Enrutamiento “Taller”, “Taller: segunda opinión” | Configuración → Proveedores de IA → ¿Qué modelo para qué? | qué modelo construye / da la segunda opinión |
| Modelo mínimo, plugins firmados, segunda opinión | Taller → Políticas | véase [Compuerta de modelos](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | entorno | JSON `[{"id","label","public_key"}]`: más publicadores cuyos paquetes firmados cuentan como “firmado” |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | entorno | PEM PKCS#8 (se admite `\n`) + id: esta instalación firma sus exportaciones con ella y confía en ella |
| `PGHL_PLUGIN_NETNS=off` | entorno | No usar `unshare -rn` para el proceso hijo |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | entorno | Captura capturas de pantalla del Marketplace automáticamente con un Chromium headless en el servidor (desactivado por defecto: ejecuta un navegador sobre código de plugins) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | entorno | Necesario en contenedores sin espacios de nombres de usuario; elimina la sandbox propia de Chromium: solo en un contenedor desechable |

Las capturas de pantalla de la documentación y del README se hacen con `npm run build && node --import tsx scripts/werkstatt-screenshots.ts`
(una IA con guion, sin claves).

<a id="live-smoke-test"></a>
## Prueba real (smoke test)

`scripts/werkstatt-smoke.mjs` comprueba una instancia en marcha **sin construir ni gastar nada**: lista la política
(quién puede construir, aprobación, presupuesto), las conexiones de IA y el enrutamiento, hace una *ejecución de prueba* para un deseo de ejemplo (política, disponibilidad
de la IA, presupuesto, estimación de coste, tamaño del prompt: sin llamada al modelo, sin guardar nada) y comprueba la configuración de GitHub para las propuestas
del núcleo.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Basta con una clave de agencia de solo lectura. El código de salida 0 significa que todo lo necesario está en su sitio, 1 significa que algo impide construir
(las líneas marcadas con `FAIL`). `--live-plan` (opcional, gasta unos céntimos) pide de verdad un plan a la IA y cancela la
solicitud después; `--json` imprime el resultado en formato legible por máquinas.

<a id="so-testest-du-die-werkstatt"></a>
## Así pruebas el Taller

Para quienes prueban el Taller por primera vez: como miembro de una subcuenta propia (p. ej. Mia) y
como administrador de la agencia.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Preparación (administrador, una sola vez, unos 5 minutos)

1. **Conectar la IA.** *Agencia → Herramientas de IA* (o *Configuración → Proveedores de IA*): crea una conexión
   (Anthropic, OpenAI o un servicio compatible con OpenAI como **OpenRouter**; introduce la clave, elige el modelo) y
   selecciónala en *Routing* para **Texto**. Consejo: usa un modelo potente; las miniapps son respuestas JSON largas.
   **Importante:** las miniapps solo las escribe y las revisa un **modelo de primer nivel** (GPT-6 Sol, Astra, Claude Opus 5.5 o
   Fable 5.5; con OpenRouter, p. ej. `anthropic/claude-opus-5.5`). Elige ese modelo en el mismo enrutamiento en
   **Taller**; si no, el Taller planifica configuraciones, pero rechaza las miniapps con un mensaje claro y
   un enlace hasta aquí. *Taller → Políticas → Modelo mínimo* muestra y cambia la regla.
   *Opcional:* en **Taller: segunda opinión** elige un **segundo** modelo distinto de primer nivel (Pro); así, antes de
   publicar, un segundo modelo revisa de forma independiente del primero.
2. **Activar el asistente de IA** en cada subcuenta donde se construya (*Configuración → Asistente de IA*, interruptor activado).
   También en la subcuenta en la que tú, como administrador, haces la revisión de seguridad.
3. **Habilitar el Taller.** *Taller → Políticas*: “¿Quién puede encargar construcciones?” se queda en *Solo administradores (predeterminado)*; en **Personas autorizadas
   adicionalmente** marca a quien prueba (p. ej. Mia) o su subcuenta. Deja activada la **Aprobación por un administrador**, revisa el **Presupuesto**
   (por defecto 5 $ por subcuenta y mes). Guarda.
4. *Opcional para el paso 9:* en *Configuración → Herramientas de IA → GitHub para Codex* introduce un token de GitHub y, en
   las políticas, en *Funciones del núcleo*, fija el repositorio (`propietario/nombre`).
5. **Revisar el nivel de razonamiento:** *Configuración → Proveedores de IA → Nivel de razonamiento*. Por defecto es “máximo (xhigh)”; el Taller nunca consulta
   por debajo de “alto”. Para el agente telefónico y los textos rápidos puedes poner uno más bajo (ahorra costes y tiempo).
6. **Comprobar:** `node scripts/werkstatt-smoke.mjs` (véase [Prueba real (smoke test)](#live-smoke-test)) informa de si todo está listo,
   sin coste, y muestra modelo, nivel de razonamiento, modelo mínimo y estado de Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### El proceso, paso a paso (como miembro)

1. **Enviar un deseo.** Arriba a la derecha, *Feedback → Enviar un deseo*, p. ej. “Quiero ver de un vistazo qué
   oportunidades llevan tiempo sin tocarse: verde, amarillo, rojo.”
2. **Encargar una construcción.** En la ventana “¡Gracias!” (o más tarde en la página de deseos) haz clic en **Encargar una construcción** y luego en *Crear
   plan*. Ves en vivo lo que hace la IA (“La IA está analizando el deseo …”). Suele tardar medio
   minuto; puedes cerrar la ventana: después la solicitud aparece en *Taller → Solicitudes*.
3. **Revisar el plan.** El plan muestra el nivel (*Configuración* o *Miniapp*), **qué se construye**, **qué
   permisos** hacen falta (leer/cambiar, riesgo) y el **coste estimado de IA**. Marca la casilla y pulsa *Enviar para
   aprobación* (o *Construir ahora*, si no hace falta aprobación). Debajo se indica **con qué modelo y nivel de razonamiento**
   se construye. Si el modelo es demasiado débil, ahí aparece el mensaje “Para el Taller necesitas un
   modelo de primer nivel …” con el botón *Ir a los proveedores de IA*; tras corregirlo, *Recrear el plan* crea el plan
   de nuevo.
4. **Aprobación (administrador).** El administrador recibe un aviso en la app (menú *Taller*, franja “Novedades para ti”), un
   mensaje push con **Liberar / Rechazar** y un correo con los mismos enlaces. Los enlaces abren la solicitud con
   plan y coste; solo en el diálogo se decide. Hasta entonces el miembro ve **“Pendiente de aprobación”** y recibe un aviso
   de la decisión.
5. **Construcción.** Tras la aprobación se ejecuta la construcción; el progreso aparece en vivo en el registro (“La IA está escribiendo el plugin”,
   “Se están ejecutando la revisión de seguridad y la autoprueba”, en las configuraciones “Paso 2 de 3 …”). Si la respuesta de la IA
   resulta inutilizable, tiene hasta las *Rondas de corrección* de intentos más; después aparece un mensaje de error legible
   en la solicitud y el registro se conserva.
6. **El plugin privado.** El plugin terminado está activo **solo para el miembro** (aparece bajo el elemento de menú
   *Marketplace* o como panel/widget). Los demás, incluso en la misma subcuenta, no lo ven. En *Taller → Mis
   plugins* se ven permisos, salud y versiones.
7. **Probar y valorar.** Prueba el plugin y, en la página del plugin, usa *Probar y valorar* (1–5 estrellas + nota).
   Si algo no gusta: **Encargar un cambio** (muestra el coste estimado) → versión nueva tras (si procede) la aprobación; la
   antigua se queda y se puede volver a activar en *Versiones*. Cada versión lleva **sellos** (estática ✓, pruebas ✓,
   revisión, segunda opinión, firma, modelo · nivel de razonamiento) y un resumen de lo que cambió. **Revertir**
   (en *Estado*) vuelve a hacer actual la versión anterior con un clic.
8. **Publicar (administrador).** En el plugin, *Publicar en Marketplace*: primero la **revisión de seguridad con IA** (lista de comprobación
   con resultado), con Pro y un segundo modelo después la **segunda opinión** (ambos veredictos aparecen uno al lado del otro, y si
   difieren, con el punto en el que lo hacen), y luego la confirmación propia. Después aparece en el
   *Marketplace* para todas las subcuentas.
9. **Instalar en otra subcuenta.** Un miembro del equipo de otra subcuenta abre el
   *Marketplace*, mira la **vista previa en vivo con datos de ejemplo**, lee los permisos e instala.
10. **Función del núcleo (administrador).** En el plugin, *Proponer como función del núcleo*: la IA escribe una especificación y crea un
    issue de GitHub (`@codex` o `@claude`). Si falta el token de GitHub, el diálogo indica exactamente qué hacer; la
    especificación queda guardada. El estado (issue → PR → fusionado) aparece en *Taller → Funciones del núcleo*. Nada
    de esto se entrega automáticamente: antes están la CI, la revisión por una persona y un feature flag.
11. **Parada de emergencia y reversión (administrador, opcional).** En *Políticas → Parada de emergencia* puedes fijar un umbral bajo
    (p. ej. tiempo de respuesta de 300 ms) y llamar varias veces al plugin: se desactiva, los administradores y el
    autor reciben aviso, push y correo con **Revertir**; con un clic, la versión anterior vuelve a ejecutarse.

<a id="im-agent-chat-testen"></a>
### Probar en el chat del agente

1. *Configuración → Proveedores de IA*: una conexión para el agente (enrutamiento **Agente de IA**). El agente necesita un modelo con
   soporte de herramientas; el propio Taller usa el enrutamiento “Taller”.
2. En el chat (Ctrl/⌘ + J) expresa un deseo: “Me gustaría tener un semáforo que muestre qué oportunidades llevan mucho tiempo paradas.” El agente
   planifica y muestra el **plan como tarjeta**. *Tú* haces clic en *Construir ahora*; el agente nunca confirma por su cuenta.
3. La tarjeta muestra **en vivo** los pasos y después una **vista previa** en la sandbox con *Abrir*, *Encargar un cambio*,
   *Versión anterior* y *Descartar*.
4. “Haz los bordes de las tarjetas más marcados”: el agente pregunta brevemente, construye la **versión 2** y resume el cambio; la
   tarjeta muestra las diferencias.
5. Como administrador: “¿Hay aprobaciones pendientes?”: el agente muestra las solicitudes en espera; “Aprueba la solicitud”, “Revisa el plugin”,
   “Publícalo”, “Revíertelo”: cada acción pregunta antes.

<a id="wenn-etwas-nicht-klappt"></a>
### Si algo no funciona

| Mensaje | Significado / solución |
| --- | --- |
| “En el Taller solo construyen los administradores …” | Quien prueba no está habilitado: Políticas → *Personas autorizadas adicionalmente* |
| “El asistente de IA está desactivado.” | Activa Configuración → Asistente de IA (en la subcuenta de quien prueba) |
| “No hay ninguna clave de API de … registrada” | Falta la conexión o está desactivada: revisa los proveedores de IA, fija el enrutamiento para *Texto* |
| “El presupuesto mensual del Taller está agotado” | Políticas → aumenta el presupuesto (posible por subcuenta) |
| “Ni siquiera tras … intentos la IA ha devuelto un plan/plugin utilizable” | El modelo no sabe dar respuestas estructuradas (JSON): elige un modelo más potente, describe el deseo con más precisión o aumenta las rondas de corrección |
| “El plugin no ha superado la comprobación automática” | Las comprobaciones (accesos prohibidos, autoprueba) están listadas en el registro; volver a intentarlo o *Encargar un cambio* suele ayudar |
| “El sandbox de scripts no está disponible en este servidor” | Solo se ejecutan plugins declarativos (véase [Por qué hay dos tipos de lógica de servidor](#why-two-kinds-of-server-logic)) |
| “Aún no hay ningún token de GitHub guardado” | Configuración → Herramientas de IA → GitHub para Codex; repositorio en las políticas |
| “Para el Taller necesitas un modelo de primer nivel (p. ej. GPT-6 Sol, Astra, Claude Opus 5.5 o Fable 5.5) …” | Configuración → Proveedores de IA → elige un modelo de primer nivel en **Taller**; o añade patrones propios en *Políticas → Modelo mínimo*. Las configuraciones (nivel 1) funcionan también sin él |
| “… no admite el nivel de razonamiento «xhigh»” | El modelo del proveedor rechaza el parámetro: elige otro modelo o, solo para llamadas cotidianas, baja el nivel de razonamiento (el Taller nunca baja de “alto”) |
| “… es una función Pro” | La publicación en el Marketplace, los plugins firmados, la segunda opinión y el despliegue por porcentaje requieren la licencia Pro; construir y usar, no |
| “Sin verificar: este paquete no está firmado …” | Un paquete sin firma válida: instálalo solo tras marcar la casilla expresamente y comprobar el origen |
| “La segunda opinión debe ser de otro modelo …” | En *Taller: segunda opinión* elige un modelo de primer nivel distinto del que construyó y revisó primero |

Todo lo que se crea al probar se puede deshacer: las configuraciones con *Deshacer todo* en la solicitud,
los plugins con *Desinstalar* (opcionalmente con limpieza) o *Eliminar*.
