[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · **Português** · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Geração de mídia com IA (Estúdio de IA)

Crie **imagens, vídeos, músicas, texto para fala e transcrições** com o seu próprio provedor de IA – qualquer modelo que ele ofereça. O HyperLevel nunca revende IA: você conecta a sua própria chave (BYOK, *bring your own key*) e paga diretamente ao provedor. Os resultados são baixados e guardados no HyperLevel, então os links do provedor podem expirar sem quebrar seus e-mails, funis ou posts.

Onde: **Marketing → Estúdio de IA** (abas *Imagem*, *Vídeo*, *Áudio*, *Voz*, *Provedores personalizados*), o botão **Gerar imagem com IA** no construtor de e-mails, no construtor de funis, no compositor do planejador social e nos campos de imagem de blog/curso/comunidade, três ações de automação, cinco ferramentas MCP e a API mobile.

<a id="connect-a-provider-byok"></a>
## Conectar um provedor (BYOK)

As chaves ficam no registro compartilhado de conexões de IA: **Configurações → Provedores de IA (BYOK)** (um único lugar para todos os recursos de IA de uma subconta). O Estúdio de IA pede uma conexão ao registro a cada vez que chama um provedor (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) e nunca guarda chaves em tarefas, registros ou no navegador. Sem uma conexão, toda tela, ferramenta e ação diz: *“Primeiro conecte um provedor em Configurações → Provedores de IA (BYOK)”*.

Capacidades: `image`, `video`, `audio_tts` (texto para fala), `audio_music` (música e som) e `stt` (fala para texto). Uma conexão pode atender várias delas; o campo de modelo sempre aceita texto livre, então modelos novos funcionam no dia em que são lançados.

<a id="providers"></a>
## Provedores

| Provedor (id do preset) | Faz | Autenticação (padrão) | Endpoints usados | Exemplos de ids de modelo |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | imagem, vídeo, TTS, música, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | imagem, vídeo, TTS, música, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; endpoints próprios: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; endpoints próprios: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | imagem, vídeo, TTS, música, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` ou `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` para modelos da comunidade (p. ex. Whisper, MusicGen) |
| **OpenAI** (`openai`) | imagem, vídeo (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, imagem de referência), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | imagem, vídeo (Veo), TTS, música (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transcrição), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), `:predict` legado (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | imagem, música | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, síncrono) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (lista de vozes), música, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | imagem, vídeo | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (imagem para vídeo), `veo3.1` |
| **Luma Dream Machine** (`luma`) | imagem, vídeo | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP personalizado** (`custom_http`) | tudo | da conexão | o seu modelo | qualquer um – veja abaixo |

As URLs base vêm da conexão (um endpoint da UE ou um proxy funciona); os padrões são os oficiais. Um id de preset desconhecido cai no modelo HTTP, então presets novos continuam funcionando.

<a id="input-mapping"></a>
### Mapeamento das entradas

Os campos do formulário (prompt, prompt negativo, proporção, duração, seed, voz, idioma, imagem/áudio de referência) são mapeados para os nomes de campo de cada provedor – p. ex. `image_size: "landscape_16_9"` para o FLUX no fal, `size: "1536x1024"` para a OpenAI, `ratio: "1280:720"` para a Runway, `aspectRatio` para o Veo. Os modelos diferem bastante, então **Parâmetros avançados (JSON)** é repassado sem alterações e prevalece sobre os campos gerados: com ele você pode usar toda opção que um modelo tem (steps, guidance, LoRAs, controle de câmera, `generate_audio`, resolução …).

<a id="pricing-notes"></a>
### Observações sobre preços

O HyperLevel mostra o custo quando o provedor o informa (créditos da kie.ai, tokens de imagem da OpenAI, caracteres da ElevenLabs, segundos de computação da fal/Replicate); a Stability mostra o preço de tabela como estimativa (≈). Ordens de grandeza típicas – sempre confira a tabela de preços atual do provedor:

- **fal.ai** – por saída (imagens de uns décimos de centavo a alguns centavos cada, vídeo por segundo); crédito pré-pago.
- **kie.ai** – créditos por tarefa (segundo a documentação deles: imagens em geral 10–50 créditos, vídeos 100–500).
- **Replicate** – modelos oficiais por saída, os demais por segundo de GPU.
- **OpenAI** – imagens por qualidade/tamanho (baseado em tokens), TTS por caractere, transcrição por minuto, Sora por segundo de vídeo.
- **Gemini** – Nano Banana por imagem, Veo por segundo de vídeo, TTS por token; camada gratuita para alguns modelos.
- **Stability AI** – créditos (US$ 0,01 cada): Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** – caracteres do seu plano; música por geração.
- **Runway / Luma** – créditos por segundo de vídeo ou por geração.

<a id="how-a-job-runs"></a>
## Como uma tarefa é executada

1. Uma requisição (Estúdio de IA, botão do editor, automação, MCP, app) cria uma tarefa em `genmedia_jobs` (subconta, usuário, provedor, modelo, capacidade, entrada, status) e responde na hora.
2. A tarefa é enviada em segundo plano. APIs síncronas (imagens/fala da OpenAI, Stability, ElevenLabs, Gemini `generateContent`) terminam ali mesmo; as assíncronas (fila da fal, tarefas da kie, predictions da Replicate, operações Gemini/Veo, OpenAI Sora, Runway, Luma) são **consultadas pelo agendador** com um intervalo crescente.
3. Se o HyperLevel roda em um endereço público `https://`, os provedores que suportam recebem uma **URL de callback por tarefa** (`/hooks/genmedia/<token>`, 24 bytes aleatórios, guardados apenas como SHA-256). Callbacks assinados são verificados – fal.ai (ED25519 via JWKS), Replicate (HMAC com o segredo de webhook da conta), kie.ai (HMAC quando a conexão tem um `webhookSecret`). Callbacks sem assinatura (Luma, kie sem segredo, falsificados) nunca são considerados confiáveis: eles apenas fazem o HyperLevel consultar o provedor imediatamente.
4. Os resultados são baixados com uma **proteção SSRF** (sem endereços privados, loopback, link-local ou de metadados – verificada no literal e no IP resolvido, de novo a cada redirecionamento; a chave do provedor só é enviada aos hosts do próprio provedor), **limites de tamanho** (imagens 30 MB, áudio 60 MB, vídeo 200 MB) e uma **verificação de tipo pelos bytes** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A – nunca HTML/SVG). A fala em PCM bruto do Gemini vira WAV.
5. Os arquivos ficam em `data/genmedia/` e são servidos em `/genmedia/f/<random>.<ext>` (com intervalos de bytes para navegar no vídeo). **Na Mediateca** copia um resultado para a biblioteca de mídia (`/uploads/…`); excluir uma tarefa mantém as cópias da biblioteca. As entradas enviadas (imagens de referência, gravações para transcrever) são removidas após 30 dias.
6. Erros transitórios (rede, 429, 5xx) são repetidos até 5 vezes com espera crescente – um envio só quando o provedor respondeu com 429/5xx, de modo que um timeout nunca cria uma segunda tarefa paga. As tarefas expiram após 15 min (imagens, áudio), 20 min (transcrições) ou 45 min (vídeo). No máximo 10 tarefas em execução por subconta.

Quando uma tarefa termina, o evento `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) é disparado – utilizável como gatilho de automação **Mídia de IA pronta** e para webhooks de saída; `genmedia.failed` em caso de erro.

<a id="using-results-everywhere"></a>
## Usar os resultados em qualquer lugar

- **Galeria** (por aba): prévia, custo do provedor, *Baixar*, *Na Mediateca*, *Post social* (rascunho no planejador social – imagens pelo caminho normal, vídeos como link de mídia assinado), *No e-mail/funil* (adiciona à biblioteca e copia o link), *Novo* (mesmas configurações), *Variação* (novo seed), *editar* (carrega as configurações no formulário), *Cancelar*/*Excluir*.
- **Gerar imagem com IA** no seletor de imagens do construtor de e-mails, nos campos de imagem do construtor de funis, no compositor social e no seletor de imagens de blog/curso/comunidade: prompt → imagem → ela vai para a biblioteca de mídia e para o campo.
- **Estúdio de vídeo**: os shorts de IA do OpenShorts usam a própria chave da fal.ai; a API deles ainda não tem entrada de b-roll, então os vídeos gerados não estão integrados (baixe ou use o link).
- **Voice AI**: o agente telefônico fala com as vozes `<Say>` da Twilio; tocar áudio da ElevenLabs/OpenAI a cada turno exigiria um fluxo `<Play>` com áudio pré-gerado e aumenta a latência, por isso não está integrado.

<a id="workflow-actions"></a>
## Ações de automação

| Ação | Campos | O resultado vai para |
| --- | --- | --- |
| **Gerar imagem com IA** (`genmedia_image`) | conexão (opcional), modelo, prompt com campos de mesclagem, proporção | campo personalizado (link), nota no contato (com link), rascunho de post social ou só o Estúdio de IA |
| **Gerar vídeo com IA** (`genmedia_video`) | + duração | igual |
| **Texto para fala** (`genmedia_tts`) | texto com campos de mesclagem, voz | campo personalizado ou nota |

A ação inicia a tarefa e a automação continua; o resultado chega quando o provedor termina (sempre também na biblioteca de mídia). Encadeie os passos seguintes com o gatilho **Mídia de IA pronta** – p. ex. enviar ao contato um e-mail com `{{event.url}}`.

<a id="mcp-tools"></a>
## Ferramentas MCP

Com escopo de subconta (mesmos direitos, verificações e registro de auditoria da interface; o agente do app e o Claude/ChatGPT/Codex as recebem automaticamente):

- `ghl_generate_image` – prompt, modelo, proporção, seed, `image_url` de referência, `params` brutos, `wait_seconds` (padrão 60)
- `ghl_generate_video` – prompt, duração, proporção, imagem inicial; devolve o `job_id` na hora, a menos que `wait_seconds` esteja definido
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` ou `upload_id`, `language`
- `ghl_get_media_job` – status, URLs dos arquivos (biblioteca de mídia), texto, custo, erro

<a id="add-any-provider-with-an-http-template"></a>
## Adicione qualquer provedor com um modelo HTTP

Estúdio de IA → **Provedores próprios** → *+ Modelo*. Crie nas configurações de BYOK uma conexão do tipo *Provedor personalizado (HTTP)* para a chave (estilo de autenticação bearer / header / query) e, opcionalmente, uma URL base.

| Campo | Significado |
| --- | --- |
| Endereço | `https://…` ou um caminho após a URL base da conexão; `{{api_key}}` é permitido aqui e nos cabeçalhos (em nenhum outro lugar) |
| Método, Cabeçalhos | `POST`/`GET`/`PUT`, cabeçalhos extras como JSON |
| Corpo JSON | placeholders `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Dentro de uma string eles são escapados; `"{{seed}}"` como string inteira mantém o tipo JSON (número, objeto, `null` quando vazio) |
| Caminho do resultado | onde está o arquivo: `images[0].url`, `output`, `data[*].url`, `$.result.video` (uma URL, uma lista de URLs ou objetos com `url`) – ou dados em **Base64**. Fala para texto: *Caminho do texto* |
| Assíncrono | URL de status com valores da primeira resposta (`https://api.example.com/v1/tasks/{{response.id}}`), caminho de status + valores de “concluído”, caminho/valores de falha e caminho de erro opcionais, intervalo |

Exemplo – uma API assíncrona de imagem:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

APIs que respondem com o próprio arquivo (muitos serviços de TTS) não precisam de caminho de resultado: uma resposta binária que seja um arquivo de mídia válido é aceita como está. Serviços auto-hospedados na sua própria rede (ComfyUI, um TTS local) são bloqueados pela proteção SSRF, a menos que o servidor rode com `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Segurança e permissões

- Tarefas, arquivos, modelos e entradas têm escopo de subconta; outras subcontas recebem 404. Os nomes de arquivo guardados são aleatórios (24 caracteres), como na biblioteca de mídia.
- Logins de clientes precisam de uma das áreas de conteúdo *Planejador social*, *Funis e sites*, *Campanhas e modelos* ou *Cursos*; a entrada do menu segue o *Planejador social*. No modo SaaS, o Estúdio de IA fica fechado quando o plano deixa de fora todas essas áreas, e contas pausadas ficam somente leitura. Publicar nos canais sociais exige ainda a área social.
- As chaves de API de uma subconta e os tokens OAuth do MCP alcançam apenas a sua subconta; tokens de dispositivo (`ghm_…`) funcionam somente em `/api/mobile/genmedia`.
- Prompts e parâmetros são validados (tamanho, objeto JSON ≤ 20 KB, proporções, durações); arquivos de referência precisam ser uploads próprios ou links públicos `https://`; os caminhos de tarefa da kie.ai precisam ser caminhos `/api/…` no host da conexão.

<a id="configuration"></a>
## Configuração

| Variável | Padrão | Significado |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | maior resultado mantido |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 por tipo | desistir de uma tarefa após esses minutos |
| `PGHL_ALLOW_PRIVATE_FETCH` | desligado | permitir endereços privados/de LAN (geradores auto-hospedados) |

## API

Veja [docs/api.md → Estúdio de IA](api.md#ai-studio-media-generation) para os endpoints REST e [App mobile](api.md#mobile-app) para `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## A verificar com chaves reais

Os adaptadores seguem a documentação pública dos provedores (outubro de 2026) e são testados contra simulações no formato gravado, não contra contas reais. Vale conferir com chaves reais: nomes dos campos de entrada da fal por modelo (`image_size` vs `aspect_ratio`, formatos de duração), ids de modelo do market da kie.ai e endpoints legados de Suno/Midjourney, tipos de `imageConfig` do Gemini e `durationSeconds` do Veo, JSON de `images/edits` da OpenAI com data URLs, nomes dos campos multipart da Stability, nome do cabeçalho de custo da ElevenLabs, URLs de arquivo da Replicate que exigem o token e as assinaturas de webhook da fal/Replicate.
