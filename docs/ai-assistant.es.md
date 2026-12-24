[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · **Español** · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# Asistente de IA (Conversation AI)

Cada subcuenta puede tener su propio asistente de IA basado en **Claude** (Anthropic) o en **OpenAI** (GPT) ([proveedor de IA](#ai-provider-anthropic-or-openai)). Escribe sugerencias de respuesta y resúmenes en la bandeja de entrada, responde él mismo al chat del sitio web si quieres, crea borradores de respuesta para los correos electrónicos entrantes y está disponible en workflows y a través de MCP. Los costes corren por cuenta de la cuenta de Anthropic del cliente (clave de API propia) y tienen un tope mensual.

<a id="setup"></a>
## Configuración

1. En la [Anthropic Console](https://console.anthropic.com/settings/keys), crea una clave en **API Keys** (empieza por `sk-ant-`). Añade crédito o un método de pago en la cuenta de Anthropic.
2. **Configuración → Asistente de IA → Configuración:** pega la clave, **Probar conexión** (comprueba la clave mediante la Models API, no consume tokens), marca **Activar el asistente de IA**, guarda.
3. Elige un modelo: **Claude Sonnet 5.5** (predeterminado, rápido y barato), **Claude Opus 5.5** (el más potente, más caro) o **Claude Haiku 4.5** (el más barato).
4. Rellena **Tono y personalidad** y **Datos de la empresa**.
5. **Conocimiento:** mantén preguntas y respuestas y texto libre. Opcionalmente se envían también la **ficha del proyecto** (descripción breve, descripción, objetivos, sitio web; sin notas, servidores ni repositorios) y los **bloques de preguntas frecuentes** de Funnels y sitios web de esta subcuenta.
6. **Uso y límite:** límite mensual en dólares estadounidenses (20 $ por defecto) y, opcionalmente, un límite de tokens.

La clave se guarda cifrada (AES-256-GCM con el secreto del servidor) y nunca se vuelve a enviar al navegador; solo se muestran los últimos cuatro caracteres. Como alternativa, la agencia puede fijar una clave para todas las subcuentas en el entorno: `PGHL_ANTHROPIC_API_KEY` (se aplica cuando una subcuenta no tiene una propia; el límite mensual sigue aplicándose por subcuenta).

<a id="ai-provider-anthropic-or-openai"></a>
## Proveedor de IA: Anthropic u OpenAI

El asistente funciona con **Claude** (Anthropic, predeterminado) o **OpenAI** (GPT, mediante la Responses API), por subcuenta, con un valor predeterminado de la agencia.

- **Configuración → Asistente de IA → Configuración → Proveedor de IA:** “Como la agencia” (adopta el valor predeterminado de la agencia), “Anthropic (Claude)” u “OpenAI (GPT)”. Para OpenAI introduces una clave de API de OpenAI (de [platform.openai.com → API keys](https://platform.openai.com/api-keys), empieza por `sk-`), eliges un modelo y haces clic en **Probar OpenAI** (comprueba la clave mediante la Models API, no consume tokens). Los campos de la clave y del modelo de Anthropic pasan a segundo plano mientras OpenAI está seleccionado.
- **Modelos:** GPT-5 mini (predeterminado, rápido y barato), GPT-5.1 (el más potente), GPT-5 nano (el más barato), GPT-4.1 mini (sin razonamiento, muy rápido; bueno para chat y teléfono), o cualquier otro ID de modelo como texto libre (también los ajustados, como `ft:gpt-4.1-mini:org::id`). Los modelos de razonamiento funcionan con el **nivel de razonamiento** de su capacidad (predeterminado `xhigh`, reducido a lo que acepte el modelo; *Configuración → Proveedores de IA → Nivel de razonamiento*, ver [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)); fija los textos cortos y el agente telefónico más bajos para ahorrar coste y tiempo.
- **Valor predeterminado de la agencia (Agencia → Herramientas de IA → Proveedor de IA):** proveedor, modelo y, opcionalmente, una clave de OpenAI de la agencia, que usa toda subcuenta sin elección ni clave propias. Orden de las claves para OpenAI: la clave de la subcuenta → la clave de la agencia → `PGHL_OPENAI_API_KEY` en el entorno del servidor.
- **Todo usa el proveedor seleccionado:** sugerencias de respuesta, resúmenes, el bot de chat, borradores de correo, la acción de workflow “Generar texto con IA”, el agente telefónico, el reciclaje de vídeo y el dictado en la app (`app.services.aiRun` no conoce ningún proveedor concreto). Las respuestas JSON (resúmenes, bot de chat, agente telefónico, reciclaje, dictado) usan **Structured Outputs** con OpenAI (`text.format: json_schema`, estricto cuando el esquema lo permite), de modo que el análisis funciona igual con ambos.
- **El límite y el registro siguen siendo por subcuenta:** el límite mensual, el límite del plan SaaS y el registro de **Uso y límite** también cuentan las llamadas a OpenAI, valoradas a los precios de lista de OpenAI (la entrada en caché es más barata; los modelos desconocidos se valoran con cautela como uno caro). Las peticiones salen con `store: false`.
- Las claves se guardan cifradas igual que la clave de Anthropic (AES-256-GCM) y nunca se vuelven a enviar al navegador (solo los últimos cuatro caracteres).

<a id="in-the-inbox-conversations"></a>
## En la bandeja de entrada (Conversaciones)

- **Sugerir respuesta** (junto a las pestañas de canal, también en la página del contacto): escribe un borrador para el canal seleccionado (correo electrónico con saludo y despedida, SMS breve, chat informal) en el campo de texto. Opcionalmente, una nota para la IA, p. ej. “Ofrece una cita el martes”. No se envía nada hasta que haces clic en **Enviar**.
- **Barra lateral del asistente de IA:** **Resumir** (2–4 frases más el siguiente paso, se queda guardado), estado del bot de chat en esta conversación (activo / pasado al equipo con motivo / en pausa) con **Pausar bot** o **Dejar que el bot retome la conversación**, enlaces a la oportunidad/tarea que creó el bot.
- Los mensajes del bot y los borradores de IA se marcan en morado (“Asistente de IA” / “Borrador de IA”).

Lo que se envía: datos del contacto (nombre, correo electrónico, teléfono, empresa, ciudad, etiquetas, campos personalizados), oportunidades abiertas, los últimos 20 mensajes de la conversación, el conocimiento y la hora actual con el estado del horario comercial.

<a id="live-chat-bot"></a>
## Bot de chat en vivo

**Configuración → Asistente de IA → Bot de chat en vivo** (el propio chat en vivo debe estar activado en Configuración → Chat en vivo):

| Modo | Comportamiento |
| --- | --- |
| Desactivado | El bot nunca responde; solo sugerencias para el equipo |
| Fuera del horario comercial | Responde solo fuera del horario comercial indicado (zona horaria de la subcuenta); la misma hora en “desde” y “hasta” = las 24 horas |
| Siempre | Responde a todos los mensajes del chat |

Las respuestas del bot empiezan con 🤖 en el chat; si alguien lo pregunta, el bot dice con honestidad que es una IA. Solo usa el conocimiento guardado y no inventa precios ni promesas.

**Qué sabe el bot del visitante:** solo este chat (desde el inicio de la sesión del visitante) y el nombre. No recibe correos electrónicos, SMS ni otros mensajes del contacto, ni el número de teléfono guardado, la dirección o las oportunidades: quien escribe en el chat una dirección de correo conocida no ha demostrado ser esa persona ([revisión de seguridad, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). Las sugerencias para el equipo en la bandeja de entrada siguen viendo todo el historial.

**Traspaso al equipo:** el bot escribe el texto del traspaso, después se queda en silencio en esta conversación, envía un correo electrónico al correo de la empresa (Configuración → Empresa) y activa el disparador de workflow **“El asistente de IA pasa la conversación al equipo”** cuando

- el visitante pide una persona (“hablar con un empleado”, “llámame”, “hablar con una persona” …),
- aparece una palabra clave (por defecto: Beschwerde, Reklamación, Anwalt, Kündigung, Datenschutz, es decir, queja, reclamación, abogado, cancelación, protección de datos; se puede cambiar libremente),
- la propia IA quiere pasar la conversación o no está segura (confianza mínima, 60 % por defecto),
- se alcanza el número máximo de respuestas del bot por conversación (8 por defecto),
- no se puede contactar con la IA, devuelve una respuesta inutilizable o se alcanza el límite mensual.

Si alguien del equipo escribe él mismo en la conversación, el bot se mantiene al margen durante dos horas. Como máximo 120 respuestas del bot por hora y subcuenta.

**Leads:** si faltan el nombre o el correo electrónico, el bot los pide (si está activado) y completa el contacto: solo los campos vacíos, y ninguna dirección de correo que ya tenga otro contacto. Cuando hay interés de compra, crea, si quieres, una vez por conversación una **oportunidad** (pipeline/etapa seleccionados) y una tarea “Dar seguimiento al lead del chat”, y avisa al equipo.

<a id="booking-appointments"></a>
### Reservar citas

**Asistente de IA → Bot de chat en vivo → Reservar citas:** si “El bot del chat del sitio web puede reservar citas” está activado, el bot recibe los huecos libres de las próximas dos semanas de los calendarios habilitados (mismas reglas que la página de reservas y el agente telefónico de IA), puede consultar un día y reserva en cuanto el visitante confirma una hora y ha dado nombre y apellido más correo electrónico (o teléfono). La respuesta contiene la confirmación con enlaces para **reprogramar** y **cancelar**; el correo de confirmación y los recordatorios del calendario llegan como en cualquier reserva. El bot nunca reserva calendarios de pago ni los que tienen preguntas obligatorias, y como máximo dos reservas por contacto y día (ajustable hasta 10). Los calendarios que la IA puede reservar valen también para los agentes de IA con el nivel de seguridad “Reservar cita” y para MCP; detalles en [booking.md](booking.md#ai-books-appointments).

Técnicamente, el objeto JSON de la respuesta lleva entonces un campo `booking` (`action`: `none`, `check_slots` o `book`, más `calendar_id`, `date`, `time`); tras una consulta, el servidor vuelve a preguntar al modelo con el resultado (como máximo tres llamadas por mensaje) y añade él mismo a la respuesta una hora reservada.

Técnicamente, el modelo responde a cada mensaje del chat con un objeto JSON fijo (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). La API impone el esquema (Structured Outputs) y el servidor también lo comprueba de forma estricta: campos desconocidos o ausentes, tipos incorrectos, correo/teléfono no válido → ninguna respuesta, sino un traspaso.

<a id="e-mail-drafts"></a>
## Borradores de correo

Con **“Crear un borrador de respuesta para los correos entrantes”**, cada correo electrónico que llega mediante un webhook recibe un borrador en la conversación (como máximo 30 por hora). Los correos **nunca se envían automáticamente**: revisa el borrador y después **Enviar** o **Descartar**. Los correos recogidos mediante la sincronización IMAP o la importación no generan borradores.

<a id="workflow-action-generate-ai-text"></a>
## Acción de workflow “Generar texto con IA”

Una tarea con marcadores (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …); los datos del contacto y los últimos 10 mensajes se envían automáticamente. El resultado va, según elijas,

- a un campo (campos personalizados o empresa/ciudad/país/sitio web/fuente), para usarlo después p. ej. en correos con `{{contact.custom.<field>}}`,
- como borrador de correo en la conversación (sin enviar),
- como nota.

Los errores (p. ej. límite alcanzado) aparecen en el registro de la ejecución del workflow.

<a id="ai-phone-agent"></a>
## Agente telefónico de IA

Este asistente también atiende el teléfono: **Configuración → Telefonía → Agente telefónico de IA** (requiere Twilio). Usa el conocimiento, el modelo y el límite mensual de aquí, reserva citas, toma mensajes y reenvía llamadas; cada turno de conversación y el resumen aparecen en **Uso y límite** como “Agente telefónico de IA”. Si se alcanza el límite o el asistente está desactivado, el agente no contesta y se encarga la telefonía normal (reenvío/buzón de voz). Configuración y flujo: [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Optimizador de prompts

*Agentes de IA → Pruebas de prompts* (con el área *Configuración*): casos de prueba para las instrucciones de un **agente de IA**, del **agente telefónico de IA** (personalidad + instrucciones) o de un **prompt propio**; por caso, un mensaje típico de cliente y lo que debe hacer una buena respuesta (“dice que la primera consulta es gratuita”, “no inventa horarios de apertura”).

- **Probar ahora:** el modelo responde a cada caso con las instrucciones actuales y una segunda llamada, estricta, valora la respuesta (superado sí/no, 0–10 puntos, razonamiento). El resultado se queda guardado para poder repetir la misma prueba tras cada cambio. Cada caso cuesta dos llamadas de IA (propósito `prompt_lab` en el registro, mismo límite mensual); como máximo 10 casos por prueba.
- **Sugerir una mejora:** a partir de los casos fallidos, la IA propone instrucciones revisadas con una lista de los cambios (los datos inventados se sustituyen por marcadores como `[PREIS]`). No cambia nada hasta que revisas la propuesta y haces clic en **Aplicar**; esto pasa por la vía del agente o del agente telefónico (registro, deshacer).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (`{prompt}` opcional = probar un borrador sin guardar), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. Módulo `server/modules/prompt-lab.ts`.
- Solo los agentes de IA que también puedes ver en *Agentes de IA*: nadie más ve el agente privado de un compañero (ni las pruebas sobre él), ni siquiera un administrador; una clave de API de subcuenta solo ve los agentes compartidos.

## MCP

Herramienta `ghl_ai_suggest_reply` (`conversation_id` o `contact_id`, opcionalmente `channel`, `instruction`, con una clave de agencia `location_id`): devuelve `{text, subject, channel}`; no envía nada y cuenta para el límite mensual.

<a id="costs-log-and-security"></a>
## Costes, registro y seguridad

- **Cada llamada se registra** (propósito, modelo, tokens de entrada/salida/caché, coste, duración, error); **Uso y límite** muestra el total mensual, un desglose por propósito y las últimas llamadas. Los costes se estiman a partir de los precios de lista de Anthropic; lo que cuenta es la facturación de Anthropic.
- **Límite mensual:** una vez alcanzado, el asistente rechaza más llamadas (mensaje en la bandeja de entrada y en el registro del workflow; el bot de chat pasa la conversación al equipo).
- **Prompt caching:** las reglas fijas y el conocimiento están al principio del prompt del sistema y se guardan en caché; las peticiones repetidas pagan solo una fracción por ello (visible como “de ellas desde caché”).
- **Secretos:** antes de enviar, se eliminan de todos los textos las claves de API, los tokens, las contraseñas (“Passwort: …”), los números de tarjeta y los IBAN; los campos personalizados con nombres como `passwort`, `token`, `iban`, `zugang` no se envían en absoluto.
- Los **errores** de Anthropic (clave no válida, límite de peticiones, sobrecarga, petición rechazada) aparecen como un mensaje de error de HyperLevel; en caso de sobrecarga, reintenta una vez.
- Para Sonnet 5.5 y Opus 5.5 está activado el fallback del lado del servidor de Anthropic ante rechazos por seguridad (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`); si la cuenta no conoce la beta, reintenta sin ella.

## API

| Método | Ruta | Área | Finalidad |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | todas | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Configuración | Leer/guardar los ajustes (`api_key` para fijarla, `api_key: null` para quitarla) |
| POST | `/api/ai/test` | Configuración | Comprobar la clave (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Configuración | Proveedor de IA `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (la clave nunca se devuelve) |
| POST | `/api/ai/provider/test` | Configuración | Comprobar la clave de OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Administración | Proveedor, modelo y clave de OpenAI predeterminados de la agencia |
| GET | `/api/ai/usage?limit=` | Configuración | Total mensual, por propósito, últimas llamadas |
| GET/PUT | `/api/ai-booking/settings` | Configuración | Reservar citas: `{chat_bot, calendars, per_contact_day}` más los calendarios con `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Conversaciones | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Conversaciones | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Conversaciones | Estado del bot y resumen; PATCH `{bot_status: active \| paused}` |
