[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · **Italiano** · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Generazione di contenuti multimediali con l'IA (Studio IA)

Crea **immagini, video, musica, sintesi vocale e trascrizioni** con il tuo provider IA e con qualsiasi modello offra. HyperLevel non rivende mai l'IA: colleghi la tua chiave (BYOK, *bring your own key*) e paghi direttamente il provider. I risultati vengono scaricati e conservati in HyperLevel, così i link del provider possono scadere senza compromettere le tue email, i tuoi funnel o i tuoi post.

Dove: **Marketing → Studio IA** (schede *Immagine*, *Video*, *Audio*, *Voce*, *Provider personalizzati*), il pulsante **Genera immagine IA** nell'editor email, nell'editor funnel, nella finestra di composizione del social planner e nei campi immagine di blog, corsi e community, tre azioni dei workflow, cinque strumenti MCP e l'API mobile.

<a id="connect-a-provider-byok"></a>
## Connettere un provider (BYOK)

Le chiavi si trovano nel registro condiviso delle connessioni IA: **Impostazioni → Provider IA (BYOK)** (un unico posto per tutte le funzioni IA di un sub-account). Lo Studio IA chiede al registro una connessione ogni volta che chiama un provider (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) e non salva mai le chiavi nelle elaborazioni, nei registri o nel browser. Senza una connessione, ogni schermata, strumento e azione dice: *“Connetti prima un provider in Impostazioni → Provider IA (BYOK)”*.

Capacità: `image`, `video`, `audio_tts` (da testo a voce), `audio_music` (musica e suoni) e `stt` (da voce a testo). Una connessione può servirne diverse; il campo del modello accetta sempre testo libero, così i nuovi modelli funzionano dal giorno in cui escono.

<a id="providers"></a>
## Provider

| Provider (ID preimpostazione) | Cosa sa fare | Autenticazione (predefinita) | Endpoint usati | Esempi di ID modello |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | immagini, video, TTS, musica, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | immagini, video, TTS, musica, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; endpoint propri: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, immagine GPT-4o `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; endpoint propri: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | immagini, video, TTS, musica, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` o `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` per i modelli della community (ad es. Whisper, MusicGen) |
| **OpenAI** (`openai`) | immagini, video (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, immagine di riferimento), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | immagini, video (Veo), TTS, musica (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, trascrizione), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), `:predict` legacy (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | immagini, musica | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, sincrono) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (elenco voci), musica, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | immagini, video | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (da immagine a video), `veo3.1` |
| **Luma Dream Machine** (`luma`) | immagini, video | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP personalizzato** (`custom_http`) | tutto | dalla connessione | il tuo modello HTTP | qualsiasi cosa: vedi sotto |

Gli URL di base arrivano dalla connessione (funzionano anche un endpoint UE o un proxy); quelli predefiniti sono quelli ufficiali. Un ID preimpostazione sconosciuto ripiega sul modello HTTP, così le nuove preimpostazioni continuano a funzionare.

<a id="input-mapping"></a>
### Corrispondenza degli input

I campi del modulo (prompt, prompt negativo, proporzioni, durata, seed, voce, lingua, immagine o audio di riferimento) vengono fatti corrispondere ai nomi dei campi di ciascun provider: ad es. `image_size: "landscape_16_9"` per FLUX su fal, `size: "1536x1024"` per OpenAI, `ratio: "1280:720"` per Runway, `aspectRatio` per Veo. I modelli sono molto diversi tra loro, perciò **Parametri avanzati (JSON)** viene passato senza modifiche e prevale sui campi generati: così puoi usare ogni opzione di un modello (step, guidance, LoRA, controllo della telecamera, `generate_audio`, risoluzione…).

<a id="pricing-notes"></a>
### Note sui prezzi

HyperLevel mostra il costo quando il provider lo comunica (crediti kie.ai, token immagine di OpenAI, caratteri di ElevenLabs, secondi di calcolo di fal/Replicate); per Stability mostra il prezzo di listino come stima (≈). Ordini di grandezza tipici (controlla sempre il listino aggiornato del provider):

- **fal.ai**: si paga per risultato (immagini: circa da pochi decimi di centesimo a pochi centesimi l'una; video: al secondo); credito prepagato.
- **kie.ai**: crediti per task (secondo la loro documentazione: immagini di solito 10–50 crediti, video 100–500).
- **Replicate**: i modelli ufficiali per risultato, gli altri al secondo di tempo GPU.
- **OpenAI**: immagini in base a qualità e dimensione (a token), TTS per carattere, trascrizione al minuto, Sora al secondo di video.
- **Gemini**: Nano Banana per immagine, Veo al secondo di video, TTS in base ai token; piano gratuito per alcuni modelli.
- **Stability AI**: crediti (0,01 $ ciascuno): Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs**: caratteri inclusi nel tuo piano; musica per ogni generazione.
- **Runway / Luma**: crediti al secondo di video o per generazione.

<a id="how-a-job-runs"></a>
## Come si svolge un'elaborazione

1. Una richiesta (Studio IA, pulsante dell'editor, workflow, MCP, app) crea un'elaborazione in `genmedia_jobs` (sub-account, utente, provider, modello, capacità, input, stato) e risponde subito.
2. L'elaborazione viene inviata in background. Le API sincrone (immagini/voce di OpenAI, Stability, ElevenLabs, `generateContent` di Gemini) terminano direttamente lì; quelle asincrone (coda di fal, task di kie, prediction di Replicate, operazioni di Gemini/Veo, OpenAI Sora, Runway, Luma) vengono **interrogate dallo scheduler** a intervalli crescenti.
3. Se HyperLevel è in esecuzione su un indirizzo pubblico `https://`, i provider che lo supportano ricevono un **URL di callback per elaborazione** (`/hooks/genmedia/<token>`, 24 byte casuali, salvati solo come SHA-256). I callback firmati vengono verificati: fal.ai (ED25519 tramite il suo JWKS), Replicate (HMAC con il secret webhook dell'account), kie.ai (HMAC quando la connessione contiene un `webhookSecret`). Dei callback non firmati (Luma, kie senza secret, quelli contraffatti) non ci si fida mai: servono solo a far sì che HyperLevel interroghi subito il provider.
4. I risultati vengono scaricati con una **protezione SSRF** (niente indirizzi privati, loopback, link-local o di metadati: il controllo avviene sull'indirizzo scritto e sull'IP risolto, di nuovo a ogni reindirizzamento; la chiave del provider viene inviata solo agli host del provider), **limiti di dimensione** (immagini 30 MB, audio 60 MB, video 200 MB) e un **controllo del tipo in base ai byte** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A, mai HTML/SVG). La voce PCM grezza di Gemini diventa WAV.
5. I file vengono salvati in `data/genmedia/` e serviti da `/genmedia/f/<random>.<ext>` (con intervalli di byte per scorrere nei video). **Salva in libreria** copia un risultato nella libreria media (`/uploads/…`); eliminando un'elaborazione, le copie nella libreria restano. Gli input caricati (immagini di riferimento, registrazioni da trascrivere) vengono rimossi dopo 30 giorni.
6. In caso di errori temporanei (rete, 429, 5xx) si riprova fino a 5 volte con backoff (un invio solo quando il provider ha risposto con 429/5xx, così un timeout non crea mai una seconda elaborazione a pagamento). Le elaborazioni vanno in timeout dopo 15 min (immagini, audio), 20 min (trascrizioni) o 45 min (video). Al massimo 10 elaborazioni in corso per sub-account.

Quando un'elaborazione termina, scatta l'evento `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`), utilizzabile come trigger di workflow **Contenuto IA pronto** e per i webhook in uscita; in caso di errori scatta `genmedia.failed`.

<a id="using-results-everywhere"></a>
## Usare i risultati ovunque

- **Galleria** (per scheda): anteprima, costo del provider, *Scarica*, *Salva in libreria*, *Post social* (bozza nel social planner: le immagini tramite il percorso normale, i video come link multimediale firmato), *In email/funnel* (aggiunge alla libreria e copia il link), *Di nuovo* (stesse impostazioni), *Variazione* (nuovo seed), *Modifica* (carica le impostazioni nel modulo), *Annulla*/*Elimina*.
- **Genera immagine IA** nel selettore immagini dell'editor email, nei campi immagine dell'editor funnel, nella finestra di composizione social e nel selettore immagini di blog, corsi e community: prompt → immagine → finisce nella libreria media e nel campo.
- **Video Studio**: gli short IA di OpenShorts usano una propria chiave fal.ai; la sua API non prevede ancora un input per il b-roll, quindi i video generati non vi sono collegati (scaricali o usa il link).
- **Voice AI**: l'agente telefonico parla con le voci `<Say>` di Twilio; riprodurre l'audio di ElevenLabs/OpenAI a ogni turno richiederebbe un flusso `<Play>` con audio pregenerato e aggiungerebbe latenza, quindi non è collegato.

<a id="workflow-actions"></a>
## Azioni dei workflow

| Azione | Campi | Il risultato va in |
| --- | --- | --- |
| **Genera immagine IA** (`genmedia_image`) | connessione (facoltativa), modello, prompt con campi unione, proporzioni | campo personalizzato (link), nota sul contatto (con link), bozza di post social o solo Studio IA |
| **Genera video IA** (`genmedia_video`) | + durata | come sopra |
| **Da testo a voce** (`genmedia_tts`) | testo con campi unione, voce | campo personalizzato o nota |

L'azione avvia l'elaborazione e il workflow prosegue; il risultato arriva quando il provider ha finito (sempre anche nella libreria media). Concatena i passaggi successivi con il trigger **Contenuto IA pronto**: ad es. invia al contatto un'email con `{{event.url}}`.

<a id="mcp-tools"></a>
## Strumenti MCP

Limitati al sub-account (stessi permessi, controlli e registro di audit dell'interfaccia; l'agente nell'app e Claude/ChatGPT/Codex li ricevono automaticamente):

- `ghl_generate_image`: prompt, modello, proporzioni, seed, `image_url` di riferimento, `params` grezzi, `wait_seconds` (predefinito 60)
- `ghl_generate_video`: prompt, durata, proporzioni, immagine iniziale; restituisce subito il `job_id`, a meno che non sia impostato `wait_seconds`
- `ghl_generate_audio`: `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe`: `audio_url` o `upload_id`, `language`
- `ghl_get_media_job`: stato, URL dei file (libreria media), testo, costo, errore

<a id="add-any-provider-with-an-http-template"></a>
## Aggiungere qualsiasi provider con un modello HTTP

Studio IA → **Provider personalizzati** → *+ Modello*. Nelle impostazioni BYOK crea una connessione di tipo *Provider personalizzato (HTTP)* per la chiave (tipo di autenticazione bearer / header / query) e, se vuoi, un URL di base.

| Campo | Significato |
| --- | --- |
| Indirizzo | `https://…` o un percorso dopo l'URL di base della connessione; `{{api_key}}` è consentito qui e nelle intestazioni (e da nessun'altra parte) |
| Metodo, Intestazioni | `POST`/`GET`/`PUT`, intestazioni aggiuntive in JSON |
| Body JSON | segnaposto `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. All'interno di una stringa vengono sottoposti a escape; `"{{seed}}"` come stringa intera mantiene il tipo JSON (numero, oggetto, `null` se vuoto) |
| Percorso del risultato | dove si trova il file: `images[0].url`, `output`, `data[*].url`, `$.result.video` (un URL, un elenco di URL o di oggetti con `url`) oppure dati **Base64**. Da voce a testo: *Percorso del testo (trascrizione)* |
| Asincrono | URL di stato con valori della prima risposta (`https://api.example.com/v1/tasks/{{response.id}}`), percorso dello stato + valori di “completato”, facoltativi percorso e valori di errore e percorso del messaggio di errore, intervallo |

Esempio: un'API di immagini asincrona.

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Le API che rispondono con il file stesso (molti servizi TTS) non richiedono un percorso del risultato: una risposta binaria che è un file multimediale valido viene presa così com'è. I servizi self-hosted nella tua rete (ComfyUI, un TTS locale) sono bloccati dalla protezione SSRF, a meno che il server non sia avviato con `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Sicurezza e permessi

- Elaborazioni, file, modelli e input sono limitati al sub-account; gli altri sub-account ricevono 404. I nomi dei file salvati sono casuali (24 caratteri), come nella libreria media.
- Gli accessi dei clienti richiedono una delle aree di contenuto *Social Planner*, *Funnel e siti web*, *Campagne e modelli* o *Corsi*; la voce di menu segue *Social Planner*. In modalità SaaS lo Studio IA è chiuso quando il piano esclude tutte queste aree, e gli account in pausa sono in sola lettura. Per pubblicare sui canali social serve inoltre l'area social.
- Le chiavi API di un sub-account e i token OAuth MCP raggiungono solo il proprio sub-account; i token dei dispositivi (`ghm_…`) funzionano solo su `/api/mobile/genmedia`.
- Prompt e parametri vengono convalidati (lunghezza, oggetto JSON ≤ 20 KB, proporzioni, durate); i file di riferimento devono essere caricamenti propri o link pubblici `https://`; i percorsi dei task di kie.ai devono essere percorsi `/api/…` sull'host della connessione.

<a id="configuration"></a>
## Configurazione

| Variabile | Predefinito | Significato |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | dimensione massima del risultato conservato |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 secondo il tipo | abbandona un'elaborazione dopo questo numero di minuti |
| `PGHL_ALLOW_PRIVATE_FETCH` | disattivato | consente indirizzi privati/LAN (generatori self-hosted) |

## API

Vedi [docs/api.md → Studio IA](api.md#ai-studio-media-generation) per gli endpoint REST e [App mobile](api.md#mobile-app) per `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## Da verificare con chiavi reali

Gli adattatori seguono la documentazione pubblica dei provider (ottobre 2026) e sono testati con finti provider che riproducono il formato delle risposte registrate, non con account reali. Vale la pena controllare con chiavi reali: i nomi dei campi di input di fal per ciascun modello (`image_size` o `aspect_ratio`, formati della durata), gli ID dei modelli del market di kie.ai e gli endpoint legacy di Suno/Midjourney, i tipi di `imageConfig` di Gemini e di `durationSeconds` di Veo, il JSON di `images/edits` di OpenAI con data URL, i nomi dei campi multipart di Stability, il nome dell'header dei costi di ElevenLabs, gli URL dei file di Replicate che richiedono il token e le firme dei webhook di fal/Replicate.
