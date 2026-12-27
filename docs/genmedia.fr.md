[English](genmedia.md) · [Español](genmedia.es.md) · **Français** · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · [Bahasa Indonesia](genmedia.id.md) · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Génération de médias par IA (Studio IA)

Créez des **images, vidéos, musiques, synthèses vocales et transcriptions** avec votre propre fournisseur d’IA – n’importe quel modèle qu’il propose. HyperLevel ne revend jamais d’IA : vous connectez votre propre clé (BYOK, *bring your own key*) et payez directement le fournisseur. Les résultats sont téléchargés et conservés dans HyperLevel, de sorte que les liens du fournisseur peuvent expirer sans casser vos e-mails, funnels ou publications.

Où : **Marketing → Studio IA** (onglets *Image*, *Vidéo*, *Audio*, *Voix*, *Fournisseurs personnalisés*), le bouton **Générer une image IA** dans l’éditeur d’e-mails, le générateur de funnels, le compositeur du planificateur social et les champs d’image de blog/cours/communauté, trois actions de workflow, cinq outils MCP et l’API mobile.

<a id="connect-a-provider-byok"></a>
## Connecter un fournisseur (BYOK)

Les clés vivent dans le registre commun des connexions IA : **Paramètres → Fournisseurs d’IA (BYOK)** (un seul endroit pour toutes les fonctions IA d’un sous-compte). Le Studio IA demande une connexion au registre à chaque appel d’un fournisseur (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) et n’enregistre jamais de clés dans les tâches, journaux ou le navigateur. Sans connexion, chaque écran, outil et action dit : *« Connectez d’abord un fournisseur sous Paramètres → Fournisseurs d’IA (BYOK) »*.

Capacités : `image`, `video`, `audio_tts` (synthèse vocale), `audio_music` (musique et sons) et `stt` (reconnaissance vocale). Une connexion peut en servir plusieurs ; le champ du modèle accepte toujours du texte libre, de sorte que les nouveaux modèles fonctionnent le jour de leur sortie.

<a id="providers"></a>
## Fournisseurs

| Fournisseur (ID de préréglage) | Peut | Authentification (par défaut) | Points d’accès utilisés | Exemples d’ID de modèle |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | image, vidéo, TTS, musique, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | image, vidéo, TTS, musique, STT | `Bearer` | Market : `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=` ; points d’accès propres : Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, image GPT-4o `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2` ; points d’accès propres : `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | image, vidéo, TTS, musique, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` ou `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` pour les modèles communautaires (p. ex. Whisper, MusicGen) |
| **OpenAI** (`openai`) | image, vidéo (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, image de référence), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | image, vidéo (Veo), TTS, musique (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transcription), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), ancien `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | image, musique | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, synchrone) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (liste de voix), musique, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | image, vidéo | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (image vers vidéo), `veo3.1` |
| **Luma Dream Machine** (`luma`) | image, vidéo | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP personnalisé** (`custom_http`) | tout | selon la connexion | votre modèle | n’importe lequel – voir plus bas |

Les URL de base viennent de la connexion (un point d’accès UE ou un proxy fonctionne) ; les valeurs par défaut sont les officielles. Un ID de préréglage inconnu se replie sur le modèle HTTP, de sorte que les nouveaux préréglages continuent de fonctionner.

<a id="input-mapping"></a>
### Correspondance des entrées

Les champs du formulaire (prompt, prompt négatif, format d’image, durée, seed, voix, langue, image/audio de référence) sont associés aux noms de champs de chaque fournisseur – p. ex. `image_size: "landscape_16_9"` pour FLUX sur fal, `size: "1536x1024"` pour OpenAI, `ratio: "1280:720"` pour Runway, `aspectRatio` pour Veo. Les modèles diffèrent beaucoup, c’est pourquoi **Paramètres avancés (JSON)** est transmis tel quel et l’emporte sur les champs générés : vous pouvez ainsi utiliser chaque option d’un modèle (steps, guidance, LoRAs, contrôle de caméra, `generate_audio`, résolution …).

<a id="pricing-notes"></a>
### Remarques sur les prix

HyperLevel affiche le coût quand le fournisseur le communique (crédits kie.ai, jetons d’image OpenAI, caractères ElevenLabs, secondes de calcul fal/Replicate) ; Stability affiche son prix catalogue comme estimation (≈). Ordres de grandeur typiques – vérifiez toujours la liste de prix actuelle du fournisseur :

- **fal.ai** – par sortie (images grosso modo quelques dixièmes de centime à quelques centimes chacune, vidéo par seconde) ; crédit prépayé.
- **kie.ai** – crédits par tâche (leur documentation : images typiquement 10–50 crédits, vidéos 100–500).
- **Replicate** – modèles officiels par sortie, les autres par seconde de temps GPU.
- **OpenAI** – images selon qualité/taille (par jetons), TTS par caractère, transcription par minute, Sora par seconde de vidéo.
- **Gemini** – Nano Banana par image, Veo par seconde de vidéo, TTS par jeton ; niveau gratuit pour certains modèles.
- **Stability AI** – crédits (0,01 $ chacun) : Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** – caractères de votre offre ; musique par génération.
- **Runway / Luma** – crédits par seconde de vidéo ou par génération.

<a id="how-a-job-runs"></a>
## Comment une tâche s’exécute

1. Une demande (Studio IA, bouton de l’éditeur, workflow, MCP, appli) crée une tâche dans `genmedia_jobs` (sous-compte, utilisateur, fournisseur, modèle, capacité, entrée, statut) et répond aussitôt.
2. La tâche est soumise en arrière-plan. Les API synchrones (images/voix OpenAI, Stability, ElevenLabs, Gemini `generateContent`) se terminent sur place ; les asynchrones (file fal, tâches kie, prédictions Replicate, opérations Gemini/Veo, OpenAI Sora, Runway, Luma) sont **interrogées par le planificateur** avec un intervalle croissant.
3. Si HyperLevel tourne à une adresse publique `https://`, les fournisseurs qui le prennent en charge reçoivent une **URL de rappel par tâche** (`/hooks/genmedia/<token>`, 24 octets aléatoires, enregistrés seulement sous forme de SHA-256). Les rappels signés sont vérifiés – fal.ai (ED25519 via son JWKS), Replicate (HMAC avec le secret de webhook du compte), kie.ai (HMAC quand la connexion porte un `webhookSecret`). Les rappels non signés (Luma, kie sans secret, falsifiés) ne sont jamais crus : ils font seulement interroger aussitôt le fournisseur par HyperLevel.
4. Les résultats sont téléchargés avec une **protection SSRF** (aucune adresse privée, de bouclage, link-local ou de métadonnées – vérifiée sur la valeur littérale et l’IP résolue, de nouveau à chaque redirection ; la clé du fournisseur n’est envoyée qu’aux hôtes du fournisseur lui-même), des **limites de taille** (images 30 Mo, audio 60 Mo, vidéo 200 Mo) et une **vérification de type d’après les octets** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A – jamais HTML/SVG). La voix PCM brute de Gemini devient du WAV.
5. Les fichiers sont stockés sous `data/genmedia/` et servis à `/genmedia/f/<aléatoire>.<ext>` (avec plages d’octets pour la navigation vidéo). **Dans la médiathèque** copie un résultat dans la médiathèque (`/uploads/…`) ; supprimer une tâche conserve les copies de la médiathèque. Les entrées téléversées (images de référence, enregistrements à transcrire) sont supprimées après 30 jours.
6. Les erreurs passagères (réseau, 429, 5xx) sont réessayées jusqu’à 5 fois avec temporisation – un envoi seulement quand le fournisseur a répondu 429/5xx, de sorte qu’un délai dépassé ne crée jamais une seconde tâche payante. Les tâches expirent après 15 min (images, audio), 20 min (transcriptions) ou 45 min (vidéo). 10 tâches en cours au plus par sous-compte.

Quand une tâche se termine, l’événement `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) se déclenche – utilisable comme déclencheur de workflow **Média IA terminé** et pour les webhooks sortants ; `genmedia.failed` en cas d’erreur.

<a id="using-results-everywhere"></a>
## Utiliser les résultats partout

- **Galerie** (par onglet) : aperçu, coût du fournisseur, *Télécharger*, *Dans la médiathèque*, *Publication sociale* (brouillon dans le planificateur social – images par la route habituelle, vidéos comme lien média signé), *Dans l’e-mail/le funnel* (ajoute à la bibliothèque et copie le lien), *Nouveau* (mêmes réglages), *Variation* (nouveau seed), *modifier* (charge les réglages dans le formulaire), *Annuler*/*Supprimer*.
- **Générer une image IA** dans le sélecteur d’images de l’éditeur d’e-mails, les champs d’image du générateur de funnels, le compositeur social et le sélecteur d’images de blog/cours/communauté : prompt → image → elle arrive dans la médiathèque et dans le champ.
- **Studio vidéo** : les shorts IA d’OpenShorts utilisent leur propre clé fal.ai ; il n’y a pas encore d’entrée b-roll dans leur API, donc les vidéos générées n’y sont pas branchées (téléchargez-les ou utilisez le lien à la place).
- **Voice AI** : l’agent téléphonique parle via les voix Twilio `<Say>` ; lire de l’audio ElevenLabs/OpenAI à chaque tour nécessiterait un flux `<Play>` avec audio pré-généré et ajoute de la latence, il n’est donc pas branché.

<a id="workflow-actions"></a>
## Actions de workflow

| Action | Champs | Le résultat va vers |
| --- | --- | --- |
| **Générer une image IA** (`genmedia_image`) | connexion (facultative), modèle, prompt avec champs de fusion, format d’image | champ personnalisé (lien), note sur le contact (avec lien), brouillon de publication sociale, ou seulement Studio IA |
| **Générer une vidéo IA** (`genmedia_video`) | + durée | idem |
| **Texte en voix** (`genmedia_tts`) | texte avec champs de fusion, voix | champ personnalisé ou note |

L’action démarre la tâche et poursuit le workflow ; le résultat arrive quand le fournisseur a terminé (toujours aussi dans la médiathèque). Enchaînez des suites avec le déclencheur **Média IA terminé** – p. ex. envoyer au contact un e-mail avec `{{event.url}}`.

<a id="mcp-tools"></a>
## Outils MCP

Limités au sous-compte (mêmes droits, vérifications et journal d’audit que l’interface ; l’agent de l’appli et Claude/ChatGPT/Codex les reçoivent automatiquement) :

- `ghl_generate_image` – prompt, modèle, format d’image, seed, `image_url` de référence, `params` bruts, `wait_seconds` (60 par défaut)
- `ghl_generate_video` – prompt, durée, format d’image, image de départ ; renvoie aussitôt le `job_id` sauf si `wait_seconds` est défini
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` ou `upload_id`, `language`
- `ghl_get_media_job` – statut, URL de fichiers (médiathèque), texte, coût, erreur

<a id="add-any-provider-with-an-http-template"></a>
## Ajouter n’importe quel fournisseur avec un modèle HTTP

Studio IA → **Fournisseurs personnalisés** → *+ Modèle*. Créez dans les paramètres BYOK une connexion de type *Fournisseur personnalisé (HTTP)* pour la clé (style d’authentification bearer / en-tête / query) et éventuellement une URL de base.

| Champ | Signification |
| --- | --- |
| Adresse | `https://…` ou un chemin après l’URL de base de la connexion ; `{{api_key}}` est autorisé ici et dans les en-têtes (nulle part ailleurs) |
| Méthode, en-têtes | `POST`/`GET`/`PUT`, en-têtes supplémentaires en JSON |
| Corps JSON | variables `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Dans une chaîne, elles sont échappées ; `"{{seed}}"` comme chaîne entière conserve le type JSON (nombre, objet, `null` si vide) |
| Chemin du résultat | où se trouve le fichier : `images[0].url`, `output`, `data[*].url`, `$.result.video` (une URL, une liste d’URL ou des objets avec `url`) – ou des données **Base64**. Reconnaissance vocale : *Chemin du texte* |
| Asynchrone | URL d’état avec des valeurs de la première réponse (`https://api.example.com/v1/tasks/{{response.id}}`), chemin d’état + valeurs « terminé », chemin/valeurs d’échec et chemin d’erreur facultatifs, intervalle |

Exemple – une API d’images asynchrone :

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Les API qui répondent avec le fichier lui-même (beaucoup de services TTS) n’ont pas besoin de chemin de résultat : une réponse binaire qui est un fichier média valide est prise telle quelle. Les services auto-hébergés dans votre propre réseau (ComfyUI, un TTS local) sont bloqués par la protection SSRF, sauf si le serveur tourne avec `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Sécurité et droits

- Tâches, fichiers, modèles et entrées sont limités au sous-compte ; les autres sous-comptes reçoivent 404. Les noms de fichiers enregistrés sont aléatoires (24 caractères), comme la médiathèque.
- Les connexions clients ont besoin de l’une des zones de contenu *Planificateur social*, *Funnels et sites web*, *Campagnes et modèles* ou *Cours* ; l’entrée de menu suit *Planificateur social*. En mode SaaS, le Studio IA est fermé quand l’offre omet toutes ces zones, et les comptes en pause sont en lecture seule. Publier sur les canaux sociaux nécessite en plus la zone sociale.
- Les clés d’API d’un sous-compte et les jetons OAuth MCP n’atteignent que leur sous-compte ; les jetons d’appareil (`ghm_…`) ne fonctionnent que sur `/api/mobile/genmedia`.
- Prompts et paramètres sont validés (longueur, objet JSON ≤ 20 Ko, formats d’image, durées) ; les fichiers de référence doivent être des téléversements propres ou des liens `https://` publics ; les chemins de tâche kie.ai doivent être des chemins `/api/…` sur l’hôte de la connexion.

## Configuration

| Variable | Par défaut | Signification |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | plus grand résultat conservé |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 selon le type | abandonner une tâche après autant de minutes |
| `PGHL_ALLOW_PRIVATE_FETCH` | désactivé | autoriser les adresses privées/LAN (générateurs auto-hébergés) |

## API

Voir [docs/api.md → Studio IA](api.md#ai-studio-media-generation) pour les points d’accès REST et [Appli mobile](api.md#mobile-app) pour `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## À vérifier avec de vraies clés

Les adaptateurs suivent la documentation publique des fournisseurs (octobre 2026) et sont testés contre des simulations de forme enregistrée, pas contre des comptes réels. À vérifier avec de vraies clés : noms des champs d’entrée fal par modèle (`image_size` vs `aspect_ratio`, formats de durée), ID de modèles du marché kie.ai et anciens points d’accès Suno/Midjourney, types `imageConfig` de Gemini et `durationSeconds` de Veo, JSON `images/edits` d’OpenAI avec URL de données, noms de champs multipart de Stability, nom de l’en-tête de coût d’ElevenLabs, URL de fichiers Replicate qui exigent le jeton, et signatures de webhook fal/Replicate.
