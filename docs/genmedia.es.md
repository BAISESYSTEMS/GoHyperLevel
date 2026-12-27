[English](genmedia.md) · **Español** · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Generación de medios con IA (Estudio de IA)

Crea **imágenes, vídeos, música, texto a voz y transcripciones** con tu propio proveedor de IA, con cualquier modelo que ofrezca. HyperLevel nunca revende IA: conectas tu propia clave (BYOK, *bring your own key*) y pagas directamente al proveedor. Los resultados se descargan y se conservan en HyperLevel, así que los enlaces del proveedor pueden caducar sin romper tus correos electrónicos, funnels ni publicaciones.

Dónde: **Marketing → Estudio de IA** (pestañas *Imagen*, *Vídeo*, *Audio*, *Voz*, *Proveedores propios*), el botón **Generar imagen con IA** en el editor de correo, el editor de funnels, el compositor del Social Planner y los campos de imagen de blog/curso/comunidad, tres acciones de workflow, cinco herramientas MCP y la API móvil.

<a id="connect-a-provider-byok"></a>
## Conectar un proveedor (BYOK)

Las claves viven en el registro compartido de conexiones de IA: **Configuración → Proveedores de IA (BYOK)** (un único lugar para todas las funciones de IA de una subcuenta). El Estudio de IA pide una conexión al registro cada vez que llama a un proveedor (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) y nunca guarda claves en trabajos, registros ni en el navegador. Sin una conexión, cada pantalla, herramienta y acción dice: *«Primero conecta un proveedor en Configuración → Proveedores de IA (BYOK)»*.

Capacidades: `image`, `video`, `audio_tts` (texto a voz), `audio_music` (música y sonido) y `stt` (voz a texto). Una conexión puede servir varias; el campo del modelo siempre acepta texto libre, así que los modelos nuevos funcionan el mismo día en que salen.

<a id="providers"></a>
## Proveedores

| Proveedor (id del preset) | Qué puede hacer | Autenticación (predeterminada) | Endpoints usados | Ejemplos de ID de modelo |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | imagen, vídeo, TTS, música, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | imagen, vídeo, TTS, música, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; endpoints propios: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, imagen GPT-4o `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; endpoints propios: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | imagen, vídeo, TTS, música, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` o `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` para modelos de la comunidad (p. ej. Whisper, MusicGen) |
| **OpenAI** (`openai`) | imagen, vídeo (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, imagen de referencia), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | imagen, vídeo (Veo), TTS, música (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transcripción), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), `:predict` heredado (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | imagen, música | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, síncrono) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (lista de voces), música, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | imagen, vídeo | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (imagen a vídeo), `veo3.1` |
| **Luma Dream Machine** (`luma`) | imagen, vídeo | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP personalizado** (`custom_http`) | todo | desde la conexión | tu plantilla | cualquiera; ver más abajo |

Las URL base vienen de la conexión (sirve un endpoint de la UE o un proxy); los valores predeterminados son los oficiales. Un id de preset desconocido recurre a la plantilla HTTP, así que los presets nuevos siguen funcionando.

<a id="input-mapping"></a>
### Asignación de entradas

Los campos del formulario (prompt, prompt negativo, relación de aspecto, duración, seed, voz, idioma, imagen/audio de referencia) se asignan a los nombres de campo de cada proveedor, p. ej. `image_size: "landscape_16_9"` para FLUX en fal, `size: "1536x1024"` para OpenAI, `ratio: "1280:720"` para Runway, `aspectRatio` para Veo. Los modelos difieren mucho, así que **Parámetros avanzados (JSON)** se pasa sin cambios y prevalece sobre los campos generados: con él puedes usar todas las opciones que tenga un modelo (pasos, guidance, LoRA, control de cámara, `generate_audio`, resolución …).

<a id="pricing-notes"></a>
### Notas sobre precios

HyperLevel muestra el coste cuando el proveedor lo informa (créditos de kie.ai, tokens de imagen de OpenAI, caracteres de ElevenLabs, segundos de cómputo de fal/Replicate); Stability muestra su precio de lista como estimación (≈). Órdenes de magnitud habituales; comprueba siempre la lista de precios vigente del proveedor:

- **fal.ai** – por resultado (las imágenes, de unas décimas de céntimo a unos pocos céntimos cada una; el vídeo, por segundo); crédito prepago.
- **kie.ai** – créditos por tarea (según su documentación: imágenes normalmente 10–50 créditos, vídeos 100–500).
- **Replicate** – los modelos oficiales, por resultado; los demás, por segundo de tiempo de GPU.
- **OpenAI** – imágenes según calidad/tamaño (basado en tokens), TTS por carácter, transcripción por minuto, Sora por segundo de vídeo.
- **Gemini** – Nano Banana por imagen, Veo por segundo de vídeo, TTS por token; nivel gratuito para algunos modelos.
- **Stability AI** – créditos (0,01 $ cada uno): Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** – caracteres de tu plan; música por generación.
- **Runway / Luma** – créditos por segundo de vídeo o por generación.

<a id="how-a-job-runs"></a>
## Cómo se ejecuta un trabajo

1. Una petición (Estudio de IA, botón del editor, workflow, MCP, app) crea un trabajo en `genmedia_jobs` (subcuenta, usuario, proveedor, modelo, capacidad, entrada, estado) y responde al instante.
2. El trabajo se envía en segundo plano. Las API síncronas (imágenes/voz de OpenAI, Stability, ElevenLabs, `generateContent` de Gemini) terminan ahí mismo; las asíncronas (cola de fal, tareas de kie, predicciones de Replicate, operaciones de Gemini/Veo, OpenAI Sora, Runway, Luma) las **consulta el planificador** con un intervalo creciente.
3. Si HyperLevel funciona en una dirección pública `https://`, los proveedores que lo admiten reciben una **URL de callback por trabajo** (`/hooks/genmedia/<token>`, 24 bytes aleatorios, guardados solo como SHA-256). Los callbacks firmados se verifican: fal.ai (ED25519 mediante su JWKS), Replicate (HMAC con el secreto de webhook de la cuenta), kie.ai (HMAC cuando la conexión lleva un `webhookSecret`). Los callbacks sin firma (Luma, kie sin secreto, falsificados) nunca se consideran fiables: solo hacen que HyperLevel pregunte al proveedor de inmediato.
4. Los resultados se descargan con una **protección SSRF** (sin direcciones privadas, de loopback, link-local ni de metadatos: se comprueba la literal y la IP resuelta, y de nuevo en cada redirección; la clave del proveedor solo se envía a los hosts del propio proveedor), **límites de tamaño** (imágenes 30 MB, audio 60 MB, vídeo 200 MB) y una **comprobación del tipo a partir de los bytes** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A; nunca HTML/SVG). La voz PCM sin procesar de Gemini se convierte en WAV.
5. Los archivos se guardan en `data/genmedia/` y se sirven en `/genmedia/f/<random>.<ext>` (con rangos de bytes para poder avanzar en el vídeo). **A la biblioteca** copia un resultado en la biblioteca multimedia (`/uploads/…`); al eliminar un trabajo se conservan las copias de la biblioteca. Las entradas subidas (imágenes de referencia, grabaciones por transcribir) se eliminan a los 30 días.
6. Los errores transitorios (red, 429, 5xx) se reintentan hasta 5 veces con espera creciente; un envío solo cuando el proveedor respondió con 429/5xx, de modo que un timeout nunca crea un segundo trabajo de pago. Los trabajos caducan a los 15 min (imágenes, audio), 20 min (transcripciones) o 45 min (vídeo). Como máximo 10 trabajos en ejecución por subcuenta.

Cuando un trabajo termina, se dispara el evento `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`), utilizable como disparador de workflow **Medio de IA listo** y para webhooks salientes; `genmedia.failed` en caso de error.

<a id="using-results-everywhere"></a>
## Usar los resultados en todas partes

- **Galería** (por pestaña): vista previa, coste del proveedor, *Descarga*, *A la biblioteca*, *Publicación social* (borrador en el Social Planner: las imágenes por la vía habitual, los vídeos como enlace de medio firmado), *A correo/funnel* (lo añade a la biblioteca y copia el enlace), *Repetir* (mismos ajustes), *Variación* (nueva seed), *editar* (carga los ajustes en el formulario), *Cancelar*/*Eliminar*.
- **Generar imagen con IA** en el selector de imágenes del editor de correo, en los campos de imagen del editor de funnels, en el compositor social y en el selector de imágenes de blog/curso/comunidad: prompt → imagen → termina en la biblioteca multimedia y en el campo.
- **Estudio de vídeo**: los shorts con IA de OpenShorts usan su propia clave de fal.ai; su API todavía no tiene entrada de b-roll, así que los vídeos generados no están conectados a él (descárgalos o usa el enlace).
- **Voice AI**: el agente telefónico habla con las voces `<Say>` de Twilio; reproducir audio de ElevenLabs/OpenAI en cada turno requeriría un flujo `<Play>` con audio generado de antemano y añade latencia, por lo que no está conectado.

<a id="workflow-actions"></a>
## Acciones de workflow

| Acción | Campos | El resultado va a |
| --- | --- | --- |
| **Generar imagen con IA** (`genmedia_image`) | conexión (opcional), modelo, prompt con campos de combinación, relación de aspecto | campo personalizado (enlace), nota en el contacto (con enlace), borrador de publicación social, o solo el Estudio de IA |
| **Generar vídeo con IA** (`genmedia_video`) | + duración | igual |
| **Texto a voz** (`genmedia_tts`) | texto con campos de combinación, voz | campo personalizado o nota |

La acción inicia el trabajo y el workflow continúa; el resultado llega cuando el proveedor termina (siempre también en la biblioteca multimedia). Encadena los siguientes pasos con el disparador **Medio de IA listo**, p. ej. envía al contacto un correo electrónico con `{{event.url}}`.

<a id="mcp-tools"></a>
## Herramientas MCP

Limitadas a la subcuenta (mismos derechos, comprobaciones y registro de auditoría que la interfaz; el agente de la app y Claude/ChatGPT/Codex las reciben automáticamente):

- `ghl_generate_image` – prompt, modelo, relación de aspecto, seed, `image_url` de referencia, `params` sin procesar, `wait_seconds` (60 por defecto)
- `ghl_generate_video` – prompt, duración, relación de aspecto, imagen inicial; devuelve el `job_id` al instante salvo que se indique `wait_seconds`
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` o `upload_id`, `language`
- `ghl_get_media_job` – estado, URL de los archivos (biblioteca multimedia), texto, coste, error

<a id="add-any-provider-with-an-http-template"></a>
## Añadir cualquier proveedor con una plantilla HTTP

Estudio de IA → **Proveedores propios** → *+ Plantilla*. Crea en los ajustes BYOK, para la clave, una conexión de tipo *Proveedor propio (HTTP)* (estilo de autenticación bearer / header / query) y, opcionalmente, una URL base.

| Campo | Significado |
| --- | --- |
| Dirección | `https://…` o una ruta a continuación de la URL base de la conexión; `{{api_key}}` se permite aquí y en las cabeceras (en ningún otro sitio) |
| Método, Cabeceras | `POST`/`GET`/`PUT`, cabeceras adicionales como JSON |
| Cuerpo JSON | marcadores `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Dentro de una cadena se escapan; `"{{seed}}"` como cadena completa conserva el tipo JSON (número, objeto, `null` si está vacío) |
| Ruta del resultado | dónde está el archivo: `images[0].url`, `output`, `data[*].url`, `$.result.video` (una URL, una lista de URL u objetos con `url`), o datos en **Base64**. Voz a texto: *Ruta del texto* |
| Asíncrono | URL de estado con valores de la primera respuesta (`https://api.example.com/v1/tasks/{{response.id}}`), ruta de estado + valores de “listo”, ruta/valores de fallo opcionales y ruta del error, intervalo |

Ejemplo: una API de imágenes asíncrona:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Las API que responden con el propio archivo (muchos servicios TTS) no necesitan ruta del resultado: una respuesta binaria que sea un archivo multimedia válido se toma tal cual. Los servicios autoalojados en tu propia red (ComfyUI, un TTS local) los bloquea la protección SSRF salvo que el servidor se ejecute con `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Seguridad y derechos

- Los trabajos, archivos, plantillas y entradas están limitados a la subcuenta; las demás subcuentas reciben 404. Los nombres de archivo guardados son aleatorios (24 caracteres), como en la biblioteca multimedia.
- Los accesos de cliente necesitan una de las áreas de contenido *Social Planner*, *Funnels y sitios web*, *Campañas y plantillas* o *Cursos*; la entrada del menú sigue a *Social Planner*. En modo SaaS, el Estudio de IA queda cerrado cuando el plan excluye todas estas áreas, y las cuentas en pausa son de solo lectura. Publicar en canales sociales requiere además el área social.
- Las claves de API de una subcuenta y los tokens OAuth de MCP llegan solo a su subcuenta; los tokens de dispositivo (`ghm_…`) funcionan únicamente en `/api/mobile/genmedia`.
- Los prompts y parámetros se validan (longitud, objeto JSON ≤ 20 KB, relaciones de aspecto, duraciones); los archivos de referencia deben ser subidas propias o enlaces públicos `https://`; las rutas de tarea de kie.ai deben ser rutas `/api/…` en el host de la conexión.

<a id="configuration"></a>
## Configuración

| Variable | Valor predeterminado | Significado |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | mayor resultado que se conserva |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 según el tipo | abandonar un trabajo tras estos minutos |
| `PGHL_ALLOW_PRIVATE_FETCH` | desactivado | permitir direcciones privadas/LAN (generadores autoalojados) |

## API

Consulta [docs/api.md → Estudio de IA](api.md#ai-studio-media-generation) para los endpoints REST y [App móvil](api.md#mobile-app) para `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## Por verificar con claves reales

Los adaptadores siguen la documentación pública de los proveedores (octubre de 2026) y se prueban con simulaciones de la forma de las respuestas grabadas, no con cuentas reales. Conviene comprobar con claves reales: los nombres de los campos de entrada de fal por modelo (`image_size` frente a `aspect_ratio`, formatos de duración), los ids de modelo del market de kie.ai y los endpoints heredados de Suno/Midjourney, los tipos de `imageConfig` de Gemini y `durationSeconds` de Veo, el JSON de `images/edits` de OpenAI con URL de datos, los nombres de campo multipart de Stability, el nombre de la cabecera de coste de ElevenLabs, las URL de archivo de Replicate que necesitan el token, y las firmas de webhook de fal/Replicate.
