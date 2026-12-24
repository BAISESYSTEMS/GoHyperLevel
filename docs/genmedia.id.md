[English](genmedia.md) · [Español](genmedia.es.md) · [Français](genmedia.fr.md) · [Português](genmedia.pt.md) · [Italiano](genmedia.it.md) · [Türkçe](genmedia.tr.md) · **Bahasa Indonesia** · [हिन्दी](genmedia.hi.md) · [日本語](genmedia.ja.md) · [한국어](genmedia.ko.md) · [العربية](genmedia.ar.md) · [Українська](genmedia.uk.md) · [简体中文](genmedia.zh.md)

<a id="ai-media-generation-ki-studio"></a>
# Pembuatan media AI (Studio AI)

Buat **gambar, video, musik, teks ke suara, dan transkrip** dengan penyedia AI Anda sendiri – model apa pun yang ditawarkannya. HyperLevel tidak pernah menjual ulang AI: Anda menghubungkan kunci sendiri (BYOK, *bring your own key*) dan membayar langsung ke penyedia. Hasilnya diunduh dan disimpan di HyperLevel, sehingga link penyedia yang kedaluwarsa tidak merusak email, funnel, atau postingan Anda.

Lokasi: **Pemasaran → Studio AI** (tab *Gambar*, *Video*, *Audio*, *Suara*, *Penyedia kustom*), tombol **Buat gambar AI** di pembuat email, pembuat funnel, composer Social Planner, dan bidang gambar blog/kursus/komunitas, tiga tindakan alur kerja, lima tool MCP, dan API seluler.

<a id="connect-a-provider-byok"></a>
## Hubungkan penyedia (BYOK)

Kunci disimpan di registri koneksi AI bersama: **Pengaturan → Penyedia AI (BYOK)** (satu tempat untuk semua fitur AI di sebuah subakun). Studio AI meminta koneksi dari registri setiap kali memanggil penyedia (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) dan tidak pernah menyimpan kunci di job, log, atau browser. Tanpa koneksi, setiap layar, tool, dan tindakan menampilkan: *„Hubungkan penyedia terlebih dahulu di Pengaturan → Penyedia AI (BYOK)“*.

Kapabilitas: `image`, `video`, `audio_tts` (teks ke suara), `audio_music` (musik & suara), dan `stt` (suara ke teks). Satu koneksi dapat melayani beberapa di antaranya; bidang model selalu menerima teks bebas, sehingga model baru bisa dipakai di hari rilisnya.

<a id="providers"></a>
## Penyedia

| Penyedia (id preset) | Kemampuan | Autentikasi (default) | Endpoint yang dipakai | Contoh id model |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | gambar, video, TTS, musik, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | gambar, video, TTS, musik, STT | `Bearer` | Market: `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=`; endpoint sendiri: Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, GPT-4o image `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2`; endpoint sendiri: `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | gambar, video, TTS, musik, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` atau `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` untuk model komunitas (mis. Whisper, MusicGen) |
| **OpenAI** (`openai`) | gambar, video (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, gambar referensi), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | gambar, video (Veo), TTS, musik (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transkripsi), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), `:predict` lama (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | gambar, musik | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, sinkron) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (daftar suara), musik, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | gambar, video | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (gambar ke video), `veo3.1` |
| **Luma Dream Machine** (`luma`) | gambar, video | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP kustom** (`custom_http`) | semuanya | dari koneksi | template Anda | apa saja – lihat di bawah |

URL dasar berasal dari koneksi (endpoint UE atau proxy juga bisa); defaultnya adalah URL resmi. Id preset yang tidak dikenal akan kembali ke template HTTP, sehingga preset baru tetap berfungsi.

<a id="input-mapping"></a>
### Pemetaan input

Bidang formulir (prompt, prompt negatif, rasio aspek, durasi, seed, suara, bahasa, gambar/audio referensi) dipetakan ke nama bidang masing-masing penyedia – mis. `image_size: "landscape_16_9"` untuk FLUX di fal, `size: "1536x1024"` untuk OpenAI, `ratio: "1280:720"` untuk Runway, `aspectRatio` untuk Veo. Model sangat beragam, jadi **Parameter lanjutan (JSON)** diteruskan apa adanya dan menimpa bidang yang dibuat otomatis: dengannya Anda dapat memakai setiap opsi yang dimiliki model (steps, guidance, LoRA, kontrol kamera, `generate_audio`, resolusi …).

<a id="pricing-notes"></a>
### Catatan harga

HyperLevel menampilkan biaya bila penyedia melaporkannya (kredit kie.ai, token gambar OpenAI, karakter ElevenLabs, detik komputasi fal/Replicate); Stability menampilkan harga daftarnya sebagai perkiraan (≈). Kisaran umum – selalu periksa daftar harga terbaru penyedia:

- **fal.ai** – per hasil (gambar kira-kira beberapa persepuluh sen hingga beberapa sen per gambar, video per detik); kredit prabayar.
- **kie.ai** – kredit per tugas (menurut dokumentasi mereka: gambar biasanya 10–50 kredit, video 100–500).
- **Replicate** – model resmi per hasil, lainnya per detik waktu GPU.
- **OpenAI** – gambar menurut kualitas/ukuran (berbasis token), TTS per karakter, transkripsi per menit, Sora per detik video.
- **Gemini** – Nano Banana per gambar, Veo per detik video, TTS per token; ada paket gratis untuk beberapa model.
- **Stability AI** – kredit ($0,01 per kredit): Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** – karakter dari paket Anda; musik per pembuatan.
- **Runway / Luma** – kredit per detik video atau per pembuatan.

<a id="how-a-job-runs"></a>
## Cara kerja sebuah job

1. Sebuah permintaan (Studio AI, tombol editor, alur kerja, MCP, aplikasi) membuat job di `genmedia_jobs` (subakun, pengguna, penyedia, model, kapabilitas, input, status) dan langsung mengembalikan respons.
2. Job dikirim di latar belakang. API sinkron (gambar/suara OpenAI, Stability, ElevenLabs, Gemini `generateContent`) selesai saat itu juga; API asinkron (antrean fal, tugas kie, prediksi Replicate, operasi Gemini/Veo, OpenAI Sora, Runway, Luma) di-**polling oleh penjadwal** dengan interval yang makin panjang.
3. Jika HyperLevel berjalan di alamat `https://` publik, penyedia yang mendukungnya mendapat **URL callback per job** (`/hooks/genmedia/<token>`, 24 byte acak, disimpan hanya sebagai SHA-256). Callback bertanda tangan diverifikasi – fal.ai (ED25519 lewat JWKS), Replicate (HMAC dengan rahasia webhook akun), kie.ai (HMAC bila koneksi memiliki `webhookSecret`). Callback tanpa tanda tangan (Luma, kie tanpa rahasia, yang dipalsukan) tidak pernah dipercaya: callback itu hanya membuat HyperLevel langsung menanyakan status ke penyedia.
4. Hasil diunduh dengan **perlindungan SSRF** (tanpa alamat privat, loopback, link-local, atau metadata – diperiksa pada alamat literal dan IP hasil resolusi, lalu lagi pada setiap redirect; kunci penyedia hanya dikirim ke host milik penyedia itu sendiri), **batas ukuran** (gambar 30 MB, audio 60 MB, video 200 MB), dan **pemeriksaan tipe dari byte** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A – tidak pernah HTML/SVG). Suara PCM mentah dari Gemini diubah menjadi WAV.
5. File disimpan di `data/genmedia/` dan disajikan di `/genmedia/f/<random>.<ext>` (dengan byte range untuk pencarian posisi video). **Ke pustaka media** menyalin hasil ke pustaka media (`/uploads/…`); menghapus job tidak menghapus salinan di pustaka. Input yang diunggah (gambar referensi, rekaman untuk ditranskripsikan) dihapus setelah 30 hari.
6. Error sementara (jaringan, 429, 5xx) dicoba ulang hingga 5 kali dengan backoff – pengiriman hanya diulang bila penyedia menjawab 429/5xx, sehingga timeout tidak pernah membuat job berbayar kedua. Job kedaluwarsa setelah 15 menit (gambar, audio), 20 menit (transkrip), atau 45 menit (video). Maksimal 10 job berjalan per subakun.

Saat sebuah job selesai, event `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) dipicu – dapat dipakai sebagai pemicu alur kerja **Media AI siap** dan untuk webhook keluar; `genmedia.failed` dipicu saat terjadi error.

<a id="using-results-everywhere"></a>
## Memakai hasil di mana saja

- **Galeri** (per tab): pratinjau, biaya dari penyedia, *Unduh*, *Ke pustaka media*, *Postingan sosial* (draf di Social Planner – gambar lewat jalur biasa, video sebagai link media bertanda tangan), *Ke email/funnel* (menambahkan ke pustaka dan menyalin link), *Baru* (pengaturan sama), *Variasi* (seed baru), *edit* (memuat pengaturan ke formulir), *Batal*/*Hapus*.
- **Buat gambar AI** di pemilih gambar pembuat email, bidang gambar pembuat funnel, composer sosial, dan pemilih gambar blog/kursus/komunitas: prompt → gambar → masuk ke pustaka media dan ke bidang tersebut.
- **Studio video**: AI shorts dari OpenShorts memakai kunci fal.ai sendiri; API-nya belum punya input b-roll, jadi video yang dibuat belum terhubung ke sana (unduh atau pakai link-nya).
- **Voice AI**: agen telepon berbicara lewat suara Twilio `<Say>`; memutar audio ElevenLabs/OpenAI per giliran memerlukan alur `<Play>` dengan audio yang dibuat sebelumnya dan menambah latensi, sehingga belum dihubungkan.

<a id="workflow-actions"></a>
## Tindakan alur kerja

| Tindakan | Bidang | Hasil dikirim ke |
| --- | --- | --- |
| **Buat gambar AI** (`genmedia_image`) | koneksi (opsional), model, prompt dengan merge field, rasio aspek | bidang kustom (link), catatan di kontak (dengan link), draf postingan sosial, atau hanya Studio AI |
| **Buat video AI** (`genmedia_video`) | + durasi | sama |
| **Teks ke suara** (`genmedia_tts`) | teks dengan merge field, suara | bidang kustom atau catatan |

Tindakan ini memulai job dan alur kerja langsung berlanjut; hasilnya tiba saat penyedia selesai (selalu juga di pustaka media). Rangkai tindak lanjut dengan pemicu **Media AI siap** – mis. kirim email ke kontak dengan `{{event.url}}`.

<a id="mcp-tools"></a>
## Tool MCP

Dibatasi pada subakun (hak, pemeriksaan, dan log audit sama seperti UI; agen di aplikasi dan Claude/ChatGPT/Codex mendapatkannya secara otomatis):

- `ghl_generate_image` – prompt, model, rasio aspek, seed, `image_url` referensi, `params` mentah, `wait_seconds` (default 60)
- `ghl_generate_video` – prompt, durasi, rasio aspek, gambar awal; langsung mengembalikan `job_id` kecuali `wait_seconds` diatur
- `ghl_generate_audio` – `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` – `audio_url` atau `upload_id`, `language`
- `ghl_get_media_job` – status, URL file (pustaka media), teks, biaya, error

<a id="add-any-provider-with-an-http-template"></a>
## Tambahkan penyedia apa pun dengan template HTTP

Studio AI → **Penyedia kustom** → *+ Template*. Buat koneksi bertipe *Penyedia kustom (HTTP)* di pengaturan BYOK untuk kunci (gaya autentikasi bearer / header / query) dan, bila perlu, URL dasar.

| Bidang | Arti |
| --- | --- |
| Alamat | `https://…` atau path setelah URL dasar koneksi; `{{api_key}}` diizinkan di sini dan di header (tidak di tempat lain) |
| Metode, Header | `POST`/`GET`/`PUT`, header tambahan sebagai JSON |
| Body JSON | placeholder `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Di dalam string, placeholder di-escape; `"{{seed}}"` sebagai string utuh mempertahankan tipe JSON (angka, objek, `null` bila kosong) |
| Jalur hasil | lokasi file: `images[0].url`, `output`, `data[*].url`, `$.result.video` (sebuah URL, daftar URL, atau objek dengan `url`) – atau data **Base64**. Suara ke teks: *Jalur teks* |
| Asinkron | URL status dengan nilai dari jawaban pertama (`https://api.example.com/v1/tasks/{{response.id}}`), jalur status + nilai “selesai”, opsional jalur/nilai gagal dan jalur error, interval |

Contoh – API gambar asinkron:

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

API yang menjawab dengan file itu sendiri (banyak layanan TTS) tidak memerlukan jalur hasil: jawaban biner yang merupakan file media valid diterima apa adanya. Layanan self-hosted di jaringan Anda sendiri (ComfyUI, TTS lokal) diblokir oleh perlindungan SSRF kecuali server berjalan dengan `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Keamanan & hak akses

- Job, file, template, dan input dibatasi pada subakun; subakun lain mendapat 404. Nama file yang disimpan acak (24 karakter), seperti pustaka media.
- Login klien memerlukan salah satu area konten *Social Planner*, *Funnel & situs web*, *Kampanye & template*, atau *Kursus*; entri menu mengikuti *Social Planner*. Dalam mode SaaS, Studio AI ditutup bila paket tidak menyertakan satu pun area ini, dan akun yang dijeda bersifat hanya-baca. Memposting ke saluran sosial juga memerlukan area sosial.
- Kunci API sebuah subakun dan token OAuth MCP hanya menjangkau subakunnya; token perangkat (`ghm_…`) hanya berfungsi di `/api/mobile/genmedia`.
- Prompt dan parameter divalidasi (panjang, objek JSON ≤ 20 KB, rasio aspek, durasi); file referensi harus berupa unggahan sendiri atau link `https://` publik; path tugas kie.ai harus berupa path `/api/…` pada host koneksi.

<a id="configuration"></a>
## Konfigurasi

| Variabel | Default | Arti |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | hasil terbesar yang disimpan |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 menurut tipe | menyerah pada job setelah sekian menit |
| `PGHL_ALLOW_PRIVATE_FETCH` | nonaktif | izinkan alamat privat/LAN (generator self-hosted) |

## API

Lihat [docs/api.md → KI-Studio](api.md#ai-studio-media-generation) untuk endpoint REST dan [Mobile-App](api.md#mobile-app) untuk `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## Untuk diverifikasi dengan kunci asli

Adaptor mengikuti dokumentasi publik penyedia (Oktober 2026) dan diuji dengan tiruan berbentuk rekaman, bukan akun live. Layak diperiksa dengan kunci asli: nama bidang input fal per model (`image_size` vs `aspect_ratio`, format durasi), id model market kie.ai dan endpoint lama Suno/Midjourney, tipe `imageConfig` Gemini dan `durationSeconds` Veo, JSON `images/edits` OpenAI dengan data URL, nama bidang multipart Stability, nama header biaya ElevenLabs, URL file Replicate yang memerlukan token, dan tanda tangan webhook fal/Replicate.
