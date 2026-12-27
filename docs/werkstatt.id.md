[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · [Português](werkstatt.pt.md) · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · **Bahasa Indonesia** · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Bengkel, plugin, dan Marketplace

Permintaan yang diajukan orang dibangun oleh agen AI – mula-mula hanya untuk orang (atau subakun) yang memintanya,
lalu, jika terbukti bagus, untuk semua orang.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- **Bengkel** (`/app/werkstatt`) adalah tempat permintaan dibangun: *Minta dibuat* pada sebuah permintaan (atau di layar akhir
  “Permintaan baru”) membuat AI mengusulkan rencana, pemohon mengonfirmasinya, lalu pembuatan berjalan dengan log, pelacakan biaya, dan
  anggaran bulanan per subakun.
- **Marketplace** (`/app/marktplatz`) adalah tempat plugin ditemukan dan diinstal – dengan kategori, pencarian,
  tangkapan layar, rating, jumlah instalasi, layar persetujuan, pembaruan, dan pencopotan instalasi.
- **Plugin** adalah aplikasi kecil yang berjalan di sandbox: halaman menu, panel di halaman kontak/deal, widget dasbor,
  tindakan alur kerja, atau job terjadwal.

Kedua nama tersimpan dalam satu konstanta, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts); ganti
namanya di sana, maka pesan server dan aplikasi web akan mengikuti. Antarmukanya berbahasa Jerman; halaman ini berbahasa Indonesia.

- [Tangkapan layar](#screenshots)
- [Arsitektur](#architecture)
- [Kebijakan, persetujuan, dan anggaran](#policy-approval-and-budget)
- [Gerbang model dan tingkat penalaran](#model-gate-and-denkstufe)
- [Jaring pengaman](#sicherheitsnetz)
- [Di chat agen](#in-the-agent-chat)
- [Lisensi: inti AGPL dan Pro](#license-agpl-core-and-pro)
- [Model keamanan](#security-model)
- [Menulis plugin secara manual](#writing-a-plugin-by-hand)
- [Marketplace](#marktplatz)
- [Tingkat 3: fitur inti dan feature flag](#stage-3-core-features-and-feature-flags)
- [Alat MCP dan agen](#mcp-tools-and-the-agent)
- [Konfigurasi](#configuration)
- [Smoke test langsung](#live-smoke-test)
- [Cara menguji Bengkel](#so-testest-du-die-werkstatt) (panduan penguji)

<a id="screenshots"></a>
## Tangkapan layar

| | Terang | Gelap | Ponsel |
| --- | --- | --- | --- |
| Rencana pembuatan (apa yang dibuat, izin, biaya) | [![Rencana](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Rencana, gelap](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Rencana, ponsel](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Plugin yang sedang berjalan (Deal-Ampel, iframe dalam sandbox) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, gelap](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, ponsel](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| Marketplace | [![Marketplace](assets/marktplatz.png)](assets/marktplatz.png) | [![Marketplace, gelap](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marketplace, ponsel](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

Jaring pengaman dan chat agen (dibuat dengan `scripts/werkstatt-safety-screenshots.ts`, AI berskrip, data demo fiktif):

| | Terang | Gelap | Ponsel |
| --- | --- | --- | --- |
| Chat agen: rencana sebagai kartu, dikonfirmasi dengan tombol milik orang itu sendiri | [![Rencana di chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Rencana di chat, gelap](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Rencana di chat, ponsel](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat agen: selesai, dengan pratinjau dalam sandbox, Buka / Minta diubah / Buang | [![Chat selesai](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Chat selesai, gelap](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Chat selesai, ponsel](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat agen: “buat kartunya lebih tegas” → versi 2 dengan ringkasan perbedaan | [![Perubahan di chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Perubahan di chat, gelap](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Perubahan di chat, ponsel](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Dialog publikasi: pemeriksaan dan pendapat kedua berdampingan | [![Publikasikan](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Publikasikan, gelap](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Publikasikan, ponsel](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Versi dengan segel dan perbedaannya | [![Versi](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versi, gelap](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versi, ponsel](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| Gerbang model menolak (yang terhubung adalah model sehari-hari) | [![Gerbang model](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Gerbang model, gelap](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Gerbang model, ponsel](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Kebijakan: Model minimum | [![Kebijakan model](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Kebijakan model, gelap](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Kebijakan model, ponsel](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Penyedia AI → Tingkat penalaran | [![Tingkat penalaran](assets/ai-effort.png)](assets/ai-effort.png) | [![Tingkat penalaran, gelap](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Tingkat penalaran, ponsel](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

Halaman detail plugin dengan pratinjau langsung ([gambar](assets/marktplatz-detail.png)), permintaan yang sudah selesai beserta log-nya
([gambar](assets/werkstatt-build-done.png)), dan layar kebijakan ([gambar](assets/werkstatt-policy.png)). Semuanya dibuat
dari instans demo fiktif dengan `scripts/werkstatt-screenshots.ts` (AI berskrip, tanpa kunci; lihat
[Konfigurasi](#configuration)).

<a id="architecture"></a>
## Arsitektur

Semuanya berupa kumpulan modul tersendiri; tidak ada yang ditambahkan ke modul fitur yang sudah ada selain hook kecil
(`app.services`, daftar guard, registri tindakan alur kerja).

| Modul | Fungsinya |
| --- | --- |
| `modules/werkstatt.ts` | Pembuatan: analisis → rencana → persetujuan pemohon → (persetujuan admin) → pembuatan, log, progres, biaya, pemberitahuan di aplikasi, kebijakan, dry run |
| `modules/plugins.ts` | Penyimpanan plugin (versi, instalasi, cakupan rollout), rute bridge, rute UI terisolasi, tindakan alur kerja `plugin_action`, penjadwal job, ekspor/impor |
| `modules/marktplatz.ts` | Katalog, instalasi dengan persetujuan, pembaruan, ulasan, tangkapan layar, pemeriksaan keamanan AI, dan publikasi |
| `modules/werkstatt-core.ts` | Tingkat 3: spesifikasi + issue GitHub untuk agen coding, pelacakan status, “termasuk di inti” |
| `modules/werkstatt-tools.ts` | Alat MCP dan petunjuk untuk agen |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` dan layar admin |
| `modules/ai-effort.ts` | Pengaturan tingkat penalaran (default agensi, per kemampuan, per subakun) untuk `aiRun` dan chat agen |
| `modules/license.ts` | `app.services.license.has('pro')` – stub yang selalu menjawab ya sampai ada sistem lisensi |
| `services/werkstatt/*` | Logika murni: manifes, pemeriksaan statis, bridge, runner sandbox, langkah deklaratif, prompt pembuatan, kebijakan, kesehatan, gerbang model (`modelgate.ts`, `models.ts`), penandatanganan (`signing.ts`, `trust.ts`), pendapat kedua, perbedaan versi dan segel |
| `services/ai-effort.ts` | Tingkat penalaran yang diterima sebuah model dan apa yang diterima setiap penyedia |
| `web/src/werkstatt/ChatCards.tsx` | Kartu di chat agen (rencana, progres langsung, pratinjau, perbedaan) – sebuah lazy chunk |

**Dua tingkat pembuatan.** AI (melalui `app.services.aiRun`, sehingga berfungsi dengan Anthropic, OpenAI, dan semua
koneksi yang kompatibel dengan OpenAI seperti OpenRouter; output terstruktur) memutuskan untuk setiap permintaan:

1. **Tingkat 1 “Penyiapan”** – tanpa kode. Rencana berisi blok penyusun yang sudah ada, dibuat melalui API biasa atas nama
   pengguna yang meminta, hanya di subakunnya: alur kerja (sebagai draf), bidang kustom, objek kustom, properti,
   laporan, dasbor, agen AI kustom (privat), template, formulir, pipeline, tag. Semuanya dapat diurungkan.
2. **Tingkat 2 “Mini app”** – sebuah plugin: manifes + UI + logika server opsional. AI diperlakukan sebagai penulis yang tidak tepercaya:
   outputnya diurai, divalidasi, diperiksa secara statis, dan diuji mandiri di sandbox; masalah dikembalikan ke model
   (hingga jumlah *Putaran koreksi* dalam kebijakan, default 2) sebelum pembuatan menyerah dengan pesan yang mudah dibaca. Log tetap tersimpan.

**Siklus hidup permintaan:** `planning` → `planned` (rencana: apa yang dibuat, izin, perkiraan biaya) →
`awaiting_approval` (hanya jika kebijakan memintanya) → `building` → `done` | `failed`; `cancelled`, `rejected`, dan `undone`
adalah akhir lainnya. Selama bekerja, pembuatan menampilkan baris progres dengan nama langkah (“Langkah 2 dari 3: …”,
“Merevisi plugin (percobaan 2 dari 3)”) – halaman melakukan polling setiap 1,5 detik.

**Notifikasi.** Rencana siap, persetujuan diperlukan, disetujui/ditolak, selesai/gagal: sebuah entri di aplikasi (strip di
halaman Bengkel, badge di bawah item menu), notifikasi push, dan – untuk keputusan yang ditunggu seseorang – email.
Permohonan persetujuan dikirim ke semua admin dengan dua tombol push *Setujui* / *Tolak* dan dua link di email
(`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Link tersebut hanya **membuka** permintaan beserta rencananya dan
dialog konfirmasi – tidak ada yang pernah diputuskan oleh link atau penekanan tombol pada notifikasi itu sendiri.
Jenis push `werkstatt` dapat dimatikan per pengguna seperti jenis lainnya; email mengikuti sakelar “Email saat ada balasan”
di *Bug & permintaan*. Permintaan dan alarm milik subakun juga masuk ke feed notifikasi aplikasi
ponsel (`/api/mobile/feed`, tipe event `werkstatt`); versi aplikasi yang tidak mengenal tipe ini melewatinya.

**Siklus hidup plugin.** Sebuah plugin memiliki versi (`1.0.0`, `1.0.1`, …) dengan catatan perubahan; versi pertama dimulai sebagai **privat**
(hanya penulisnya). *Minta diubah* menulis versi baru dari masukan di chat (perkiraan biaya ditampilkan dulu); versi lama tetap ada
dan dapat dipulihkan. Versi yang meminta izin lebih banyak daripada versi aktif memerlukan persetujuan baru sebelum
menjadi aktif. Cakupan rollout: `private` → `location` (subakun) → `agency` (semua subakun, hanya admin) →
`marketplace` (hanya admin, setelah pemeriksaan keamanan).

<a id="policy-approval-and-budget"></a>
## Kebijakan, persetujuan, dan anggaran

*Bengkel → Kebijakan* (admin; berlaku di seluruh agensi, tersimpan di `agency_settings`). Nilai default-nya aman:

| Pengaturan | Default | Arti |
| --- | --- | --- |
| Siapa yang boleh meminta pembuatan (`who`) | `admins` | `admins`, `team` (orang dengan izin “Pengaturan”), atau `everyone` di sebuah subakun |
| Orang / subakun tambahan yang diizinkan (`allow_users`, `allow_locations`) | kosong | Hanya memberi izin: orang-orang ini (atau semua orang di subakun ini) boleh membangun meskipun `who` adalah `admins`. Tidak pernah membatasi `who` yang lebih luas. |
| Persetujuan (`approval`) | aktif | Pembuatan oleh non-admin menunggu persetujuan admin |
| Anggaran (`budget_usd`, `budgets`) | $5 per subakun per bulan | Semua biaya AI Bengkel (rencana, pembuatan, perubahan, pemeriksaan, spesifikasi) dihitung; jika sudah habis, tidak ada yang baru dimulai. Jumlah tersendiri per subakun dimungkinkan. |
| Putaran koreksi (`repair_rounds`) | 2 | Seberapa sering model boleh memperbaiki jawaban yang tidak dapat dipakai atau pemeriksaan yang gagal (0–4) |
| Logika server (`server_logic`) | `script` | `script` (sandbox), `declarative` (hanya langkah), atau `off` |
| Host eksternal (`allowed_hosts`) | tidak ada | Host yang boleh dideklarasikan plugin untuk gambar/font/skrip/koneksi |
| Tombol darurat (`kill`) | 10 error dalam 10 menit dan ≥ 50%, atau rata-rata 8000 ms pada ≥ 10 panggilan | Lihat [Tombol darurat](#kill-switch) |
| Model minimum (`model_gate`) | aktif, keempat keluarga, versi yang lebih baru, tingkat 1 dengan model biasa | Lihat [Gerbang model](#model-gate-mindest-modell) |
| Pendapat kedua (`second_opinion`) | aktif | Pro; publikasi menunggu pendapat kedua jika model kedua terhubung |
| Plugin bertanda tangan (`trusted_keys`) | tidak ada | Kunci publik Ed25519 yang bundel bertanda tangannya dianggap “bertanda tangan” (kunci HyperLevel sudah tertanam) |
| Fitur inti (`core`) | – | Repositori GitHub, agen (`@codex` / `@claude`), subakun yang menyimpan token GitHub |

Biaya: rencana menampilkan model dan perkiraan (tipikal dan kasus terburuk dengan putaran koreksi) sebelum pemohon
mengonfirmasi; biaya sebenarnya dari pembuatan (dari data penggunaan penyedia) ditambahkan ke permintaan dan ke total bulan itu. Koneksi AI
yang dipakai adalah apa pun yang ditentukan `aiRun` untuk subakun: routing BYOK untuk “Teks” (milik subakun sendiri atau milik
agensi), jika tidak ada maka kunci Anthropic/OpenAI milik asisten sendiri. **Asisten AI harus diaktifkan di
subakun** (Pengaturan → Asisten AI) – Bengkel menampilkan persis hal itu sebagai petunjuk jika belum aktif.

<a id="model-gate-and-denkstufe"></a>
## Gerbang model dan tingkat penalaran

<a id="model-gate-mindest-modell"></a>
### Gerbang model (Model minimum)

Menulis kode dan menilainya hanya sebaik model di baliknya. Karena itu Bengkel hanya bekerja dengan **model papan
atas**: *Bengkel → Kebijakan → Model minimum*. Empat keluarga sudah tertanam, dicocokkan tanpa membedakan huruf besar/kecil dan juga di balik
awalan vendor OpenRouter (`anthropic/claude-opus-5.5`):

| Keluarga | Pola |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **Versi yang lebih baru dari keluarga ini** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) juga dihitung (sakelar, default aktif). Versi
  dibandingkan, bukan ditebak: `claude-opus-4-20250514` bukan versi yang lebih baru.
- Admin dapat menonaktifkan keluarga satu per satu dan menambahkan **pola sendiri** (`*my-model*`; glob dengan minimal tiga karakter
  tetap, jadi `*` saja tidak bisa).
- **Tingkat 1 boleh memakai model biasa** (sakelar, default aktif): merencanakan dan membuat konfigurasi dari blok yang sudah ada
  (tanpa kode) berfungsi dengan model apa pun yang terhubung. Rencana mini app yang dibuat dengan model yang lebih lemah ditampilkan beserta penolakannya; *Buat
  ulang rencana* merencanakannya lagi setelah model papan atas terhubung.
- Yang dijaga gerbang ini: penulisan plugin (`werkstatt_build`, juga “Minta diubah”), pemeriksaan keamanan dan pendapat kedua,
  spesifikasi fitur inti – dan, jika tingkat 1 dinonaktifkan, juga rencananya. Pemeriksaan terjadi sebelum satu token pun
  terpakai, dan sekali lagi saat pembuatan dimulai.
- Penolakannya berupa kalimat biasa dengan sebuah link: “Bengkel membutuhkan model papan atas (mis. GPT-6 Sol, Astra,
  Claude Opus 5.5, atau Fable 5.5) – saat ini “…” dipilih. Di Pengaturan → Penyedia AI, pilih model yang sesuai untuk “Bengkel”
  (`/app/settings/ai-providers`).” (anggota diminta menghubungi admin).

**Model mana yang melayani Bengkel** adalah kemampuan routing tersendiri di *Pengaturan → Penyedia AI → Model mana untuk
apa?*: **Bengkel** (pembuatan, perubahan, rencana, spesifikasi; jika kosong memakai **Teks**), dan **Bengkel: pendapat kedua** (pemeriksa
kedua, lihat [Jaring pengaman](#sicherheitsnetz)). ID model dapat diketik untuk keduanya.

<a id="denkstufe-reasoning-effort"></a>
### Tingkat penalaran (reasoning effort)

*Pengaturan → Penyedia AI → Tingkat penalaran*: seberapa keras model berpikir. Satu **Tingkat penalaran (default)** – bawaannya
**maksimal (`xhigh`)** – dan tingkat opsional per kemampuan: Agen AI, Bengkel (pembuatan, perubahan, spesifikasi), Bengkel
(pemeriksaan, pendapat kedua), teks AI cepat, ringkasan, agen telepon. Ini dapat diatur untuk seluruh agensi dan, secara opsional,
per subakun (nilai milik subakun yang berlaku). Tingkat yang lebih tinggi memakai lebih banyak token dan waktu; agen telepon dan
teks cepat biasanya cukup dengan tingkat yang lebih rendah. **Bengkel tidak pernah di bawah “tinggi”** – pengaturan yang lebih rendah akan dinaikkan.

Yang diterima penyedia:

| Protokol | Parameter |
| --- | --- |
| Anthropic Messages | `output_config.effort` (keluarga Claude 5; Haiku tidak memilikinya) |
| OpenAI Responses | `reasoning.effort` (gpt-5, seri o, gpt-6) |
| Chat Completions yang kompatibel dengan OpenAI (OpenAI, Azure, lapisan Gemini, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Model yang tidak dapat menerima tingkat tersebut mendapat **tingkat tertinggi yang didukungnya**, dan hal itu dicatat di log pembuatan: *“AI: claude-sonnet-5-5
· tingkat penalaran tinggi (xhigh → high, tidak didukung oleh model)”*. Untuk model tanpa kontrol penalaran sama sekali, tidak ada yang dikirim
dalam panggilan sehari-hari. Jika penyedia menolak tingkat itu, panggilan sehari-hari diulang sekali tanpanya; Bengkel (yang
tidak boleh diam-diam berpikir lebih sedikit) justru gagal dengan pesan yang jelas. Model dan tingkat penalaran ditampilkan pada setiap pembuatan, setiap
versi plugin (baris segel), dan dalam dry run. Lihat `services/ai-effort.ts` untuk tabel model.

<a id="sicherheitsnetz"></a>
## Jaring pengaman

Jaring pengaman di sekeliling apa yang dibangun agen AI, dari baris pertama sampai Marketplace:

- **Sebelum berjalan:** pemeriksaan statis, uji mandiri di sandbox dengan **satu smoke run per titik masuk** (halaman, setiap panel dengan
  konteks kontak atau deal-nya, setiap widget, setiap tindakan dan job) – panel yang crash membuat versi itu gagal meskipun
  halamannya berfungsi.
- **Baris segel pada setiap versi** (halaman plugin → *Versi*): statis ✓ · uji coba ✓ (dengan “3/3 titik masuk”) ·
  pemeriksaan keamanan lulus · pendapat kedua · bertanda tangan / “belum diverifikasi” · model dan tingkat penalaran. Di bawah catatan perubahan,
  ringkasan perbedaan menyebutkan apa yang berubah (izin baru, titik masuk, jumlah baris kode UI dan server).
- **Sebelum Marketplace:** pemeriksaan keamanan AI (daftar periksa, hanya dengan model papan atas), lalu – **Pro** – **pendapat kedua**
  dari model papan atas *lain* yang diizinkan. Model ini harus berbeda dari model yang menulis versi tersebut dan dari model yang melakukan
  pemeriksaan pertama; model ini menjawab daftar periksa yang sama secara mandiri, dan dialog publikasi menampilkan kedua penilaian berdampingan
  beserta perbedaannya. Pendapat kedua yang gagal memblokir publikasi; catatan memerlukan konfirmasi eksplisit “sudah membaca” yang sama. Jika model
  kedua terhubung (routing *Bengkel: pendapat kedua*) dan kebijakan memintanya (default), publikasi menunggunya.
- **Selama berjalan:** kesehatan per plugin (error, **waktu respons rata-rata**, penggunaan), [tombol darurat](#kill-switch) dengan
  notifikasi, dan pengembalian versi dengan satu klik.
- **Usulan fitur inti tidak pernah dirilis otomatis.** *Usulkan sebagai fitur inti* hanya menulis spesifikasi dan membuka issue; pull
  request memerlukan CI hijau (typecheck, uji, build) dan review oleh manusia, dan fitur dimulai di balik feature flag
  (`core.<slug>`, nonaktif). Issue tersebut juga menyatakannya.

<a id="in-the-agent-chat"></a>
## Di chat agen

HyperLevel Agent menjalankan seluruh siklus hidup dalam percakapan (*Realtime Feature Lifecycle*):

1. **Permintaan** (“Saya ingin lampu lalu lintas yang menunjukkan deal mana yang sudah lama tidak bergerak”) – agen memeriksa Marketplace terlebih dahulu
   (`ghl_list_plugins`), lalu memanggil `ghl_build_from_wish` (hanya merencanakan: beberapa sen, tidak membuat apa pun).
2. **Rencana sebagai kartu** di chat: apa yang dibuat, izin beserta risikonya, perkiraan biaya, model dan tingkat penalaran – serta
   pesan gerbang model jika model yang terhubung terlalu lemah. Orang tersebut mengonfirmasi dengan **tombol di kartu itu sendiri** (rute
   yang sama seperti di Bengkel, persetujuan yang sama: konfirmasi harus mencantumkan persis izin dalam rencana). Agen sendiri tidak pernah
   mengonfirmasi rencana kecuali orang itu mengatakan “ya, buat” di chat – dan bahkan saat itu konfirmasi agen tetap bertanya dulu (kelas
   *sensitive*, juga dalam mode “Otonom”).
3. **Progres langsung:** kartu yang sama menampilkan nama langkah selama pembuatan berjalan (polling), “Menunggu persetujuan” jika
   kebijakan meminta persetujuan admin.
4. **Kartu pratinjau:** plugin yang sudah jadi muncul langsung di chat dalam frame ber-sandbox (`sandbox="allow-scripts"`, tanpa
   `allow-same-origin`; panel dalam mode data contoh) dengan segelnya dan tombol **Buka**, **Minta diubah** (bidang
   teks dengan perkiraan biaya), **Versi sebelumnya**, dan **Buang**.
5. **Perubahan lewat percakapan:** “Buat kartunya lebih gelap” → `ghl_change_plugin` → versi 2 dengan ringkasan perbedaan di
   kartu dan di jawaban agen; versi lama tetap ada, pengembaliannya cukup satu klik.
6. **Admin** mengelola siklus hidup dari chat: `ghl_plugin_overview` (persetujuan yang menunggu, plugin beserta kesehatan, pemeriksaan, dan
   status Marketplace) dan `ghl_plugin_admin` (menyetujui atau menolak permintaan, pemeriksaan, pendapat kedua, memublikasikan, membatalkan publikasi,
   mengembalikan versi, menonaktifkan, mengaktifkan, cakupan rollout, usulan fitur inti). Masing-masing meminta konfirmasi; publikasi memerlukan ID pemeriksaan
   dan persetujuan eksplisit admin, persis seperti dialognya.

Hanya kartu terbaru dari sebuah permintaan yang interaktif; kartu lama menyusut menjadi satu baris. Kartu-kartu itu adalah satu lazy chunk yang dimuat
saat hasil dari alat ini tampil di layar.

<a id="license-agpl-core-and-pro"></a>
## Lisensi: inti AGPL dan Pro

Runtime plugin dan **pembuatan lokal dengan kunci AI Anda sendiri** tetap berada di inti AGPL dan tidak pernah meminta lisensi: pembuatan,
sandbox, rollout privat/subakun/seluruh agensi, ekspor/impor bundel tanpa tanda tangan, pemeriksaan keamanan AI tunggal,
tombol darurat, pengembalian versi, dan chat agen. Beberapa hal di sekitarnya adalah **Pro** dan berada di balik pemeriksaan lisensi
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`):

| Fitur Pro | Di mana |
| --- | --- |
| Memublikasikan ke dan menginstal dari **Marketplace** (per subakun, dengan layar persetujuan) | rute publikasi, instalasi, pembaruan |
| Menginstal **plugin bertanda tangan HyperLevel** (Ed25519) | impor bundel yang tanda tangannya valid untuk kunci tepercaya |
| **Pendapat kedua** dari model papan atas lain | dialog publikasi |
| **Rollout lanjutan**: persentase dari subakun | tingkat feature flag “Persen” |

Menjelajahi Marketplace, menjalankan plugin yang terinstal, dan semua hal di atas tetap tersedia tanpa lisensi; lisensi yang tidak ada
ditampilkan sebagai pesan biasa (“… adalah fitur Pro – diperlukan lisensi HyperLevel Pro. Membangun dan
menggunakan plugin tetap berfungsi tanpa lisensi.”), dan layar menandai tempat-tempat ini dengan **Pro** kecil.

**Sistem lisensi belum ada.** `modules/license.ts` mendaftarkan stub yang `has()`-nya selalu `true`, sehingga saat ini tidak ada
yang terkunci dan pengguna self-hosting tidak perlu mengubah apa pun. Modul lisensi di masa depan hanya perlu menetapkan
`app.services.license = { has(feature) }` miliknya sendiri; `hasPro()` menganggap layanan yang tidak ada sebagai berlisensi.

**Plugin bertanda tangan.** Sebuah bundel (`*.gohigh-plugin.json`) dapat membawa tanda tangan Ed25519 atas isinya (JSON kanonis dari
`format, bundle_version, plugin, version, integrity`). Saat impor, aplikasi memeriksanya terhadap kunci yang dipercayainya:

| Hasil | Arti | Instalasi |
| --- | --- | --- |
| **bertanda tangan** | tanda tangan valid dari kunci tepercaya (“Ditandatangani HyperLevel” untuk kunci bawaan) | Pro |
| **belum diverifikasi** (tanpa tanda tangan, atau kunci yang tidak dikenal instalasi ini) | peringatan beserta alasannya | hanya setelah pengimpor mencentang “Saya tahu paket ini belum diverifikasi” (`accept_unverified`) |
| **tidak valid** | tanda tangan tidak cocok dengan isinya – diedit setelah ditandatangani atau dipalsukan | ditolak, tanpa jalan lain |

Kunci tepercaya: kunci HyperLevel bawaan (`services/werkstatt/trusted-keys.ts`, hanya kunci publik; ID bawaan selalu
menang, tidak ada yang dapat mengklaimnya lewat pengaturan), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON), dan *Bengkel → Kebijakan →
Plugin bertanda tangan*. Instalasi yang menetapkan `PGHL_PLUGIN_SIGNING_KEY` menandatangani ekspornya sendiri. `scripts/werkstatt-sign.mjs`
membuat kunci serta menandatangani/memverifikasi bundel untuk penerbit:

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Pengelola:** pasangan kunci penerbit HyperLevel harus dibuat oleh HyperLevel (jangan pernah meng-commit bagian privatnya); bagian
> publiknya dimasukkan ke `GOHIGH_PUBLIC_KEYS`. Sampai ada kunci yang tercantum di sana, tidak ada bundel yang dianggap ditandatangani HyperLevel.

<a id="security-model"></a>
## Model keamanan

Plugin adalah kode yang ditulis oleh AI (atau orang asing, jika diimpor). Rancangannya menganggap plugin bersifat jahat dan menyusun
pertahanan berlapis; tidak satu pun bergantung pada plugin yang berperilaku baik.

**Isolasi UI (browser).** UI plugin adalah dokumen yang disajikan dari rute khusus (`/plugin-frame/<version>`) dan
disematkan sebagai `<iframe sandbox="allow-scripts">` – **tanpa** `allow-same-origin`, sehingga memiliki origin opak: tidak ada
cookie, tidak ada localStorage, tidak ada akses ke aplikasi. CSP-nya (header respons *dan* direktif `sandbox` pada iframe):
`default-src 'none'`; skrip/gaya hanya inline (ditambah host yang dideklarasikan dan diizinkan admin); `connect-src 'none'`;
tanpa frame, worker, objek. UI berkomunikasi dengan aplikasi hanya melalui `postMessage` dengan **halaman host**
(`/plugin-host/<id>`, CSP nonce, `frame-ancestors 'self'`). Halaman host memeriksa setiap permintaan terhadap katalog
operasi yang tetap dan manifesnya, lalu meneruskannya ke `POST /api/plugins/<id>/call`. Cookie sesi dan
header CSRF adalah milik frame aplikasi, tidak pernah milik plugin. Navigasi frame terdeteksi dan plugin
dihentikan.

**Bridge** (`services/werkstatt/bridge.ts`) adalah satu-satunya tempat permintaan plugin menjadi panggilan API. Untuk setiap
panggilan diperiksa: (1) operasinya ada di katalog; (2) **scope manifes** plugin mengizinkannya (scope yang tidak
dideklarasikan ditolak dan dihitung sebagai event); (3) **area izin pengguna sendiri** (`contacts`, `conversations`, …) –
anggota tanpa akses ke percakapan tidak dapat membacanya lewat plugin; (4) panggilan dilakukan **sebagai pengguna tersebut,
terikat pada subakun saat ini** melalui pemanggil rute internal (tidak pernah memakai lokasi dari isi permintaan);
guard menolak semua hal di luar daftar rute yang diizinkan untuk `via=plugin`; (5) batas: 600 panggilan per menit per
plugin dan pengguna, AI 30 panggilan per jam per plugin dan subakun, penyimpanan 100 kunci / 64 KB per nilai / 512 KB per
plugin dan subakun. Data yang dibuat plugin dilacak agar *Copot instalasi → bersihkan* dapat menghapusnya. Dengan
sengaja **tidak ada scope untuk mengirim pesan, menghapus data, atau pembayaran**.

**Logika server dalam proses anak** (job, tindakan alur kerja dengan `server_mode: "script"`): model izin
Node 22 (`node --permission` tanpa `--allow-*`: tanpa sistem file, tanpa proses anak, tanpa worker, tanpa addon, tanpa WASI),
`--max-old-space-size=96`, `--disallow-code-generation-from-strings`, batas waktu keras dengan `SIGKILL`, batas panggilan
(200 per eksekusi), dan IPC ke bridge sebagai satu-satunya jalan keluar. Di dalam proses anak, kode berjalan dalam konteks `vm` tanpa
wewenang bawaan (tanpa `process`, `require`, timer, typed array; pembuatan kode dari string nonaktif) dan hanya string JSON
yang melintasi batas – tidak pernah objek host.

**Pemeriksaan statis sebelum sebuah versi boleh aktif** (`services/werkstatt/checks.ts`): batas ukuran (UI 200 KB, server
100 KB, langkah 40 KB, total 320 KB), API terlarang (jaringan, penyimpanan, eval/Function, `window.open`, navigasi,
worker, impor dinamis, tanda-tanda pengaburan kode …), tag/atribut terlarang (`iframe`, `object`, `embed`, `base`, `meta`,
`link`, event handler inline dengan URL, `javascript:`), URL dan host eksternal hanya jika dideklarasikan di manifes
**dan** ada di daftar yang diizinkan admin, operasi yang dipakai dibandingkan scope yang dideklarasikan, titik masuk dibandingkan kode. Setelah itu **uji mandiri**
menjalankan setiap handler dan skrip UI di sandbox dengan data contoh (tidak ada data nyata yang dibaca atau ditulis).

**Batasan secara jujur.**

- Model izin Node **tidak** membatasi jaringan. Runner menambal setiap fungsi yang membuka
  koneksi (net/tls/http/https/http2/dgram/dns) dan probe sandbox memverifikasinya, tetapi jaminan terkuat adalah
  namespace jaringan tersendiri: di tempat `unshare -rn` berfungsi (Linux dengan user namespace), proses anak berjalan di dalamnya dan
  sama sekali tidak memiliki perangkat jaringan. Layar status (*Kebijakan → Sandbox*) menunjukkan mana dari keduanya yang melindungi server ini.
  Tetapkan `PGHL_PLUGIN_NETNS=off` untuk menonaktifkan namespace.
- `vm` sendiri bukan batas keamanan; ini hanya satu lapisan di bawah model izin, batas memori, batas
  waktu, dan namespace.
- Pemeriksaan statis bekerja di tingkat regex; kode yang dikaburkan dapat lolos. Isolasi saat berjalan adalah perlindungan yang sebenarnya –
  itulah sebabnya keduanya ada dan sebabnya plugin yang dipublikasikan juga mendapat pemeriksaan AI.
- Bug pada mesin browser dapat menembus sandbox iframe; pastikan browser selalu diperbarui. WebRTC dinetralkan di
  bootstrap frame dan dilarang secara statis; DNS prefetch dimatikan lewat header.
- AI yang menulis plugin dapat menjadi sasaran prompt injection lewat teks permintaan. Permintaan diperlakukan sebagai data, outputnya
  diurai secara ketat, dan tidak ada ucapan model yang dijalankan sebelum pemeriksaan, uji mandiri, dan – untuk berbagi –
  pemeriksaan keamanan serta seorang admin.

<a id="why-two-kinds-of-server-logic"></a>
### Mengapa ada dua jenis logika server

Beberapa server tidak dapat menjalankan proses anak dengan izin terbatas (Node lama, sandbox yang melarangnya, container
tanpa `unshare`). Karena itu Bengkel mengenal **langkah deklaratif** – daftar panggilan ke operasi yang sama dengan
`{{templates}}`, `foreach`, dan `if`, yang ditafsirkan oleh server sendiri. Tidak ada kode yang berjalan, jadi tidak ada yang bisa
ditembus. Kebijakan dapat mewajibkannya (`server_logic: declarative`), dan Bengkel otomatis beralih ke cara ini jika
probe sandbox gagal, dengan memberi tahu pengguna di dalam rencana. Plugin skrip adalah pilihan yang fleksibel; plugin deklaratif adalah
pilihan yang selalu dapat diandalkan untuk berjalan di mana saja.

<a id="kill-switch"></a>
### Tombol darurat

Setiap error plugin (laporan error UI, eksekusi gagal, panggilan ditolak) adalah sebuah event. Jika sebuah plugin memiliki `errors` event dalam
`window_min` menit dan jumlah itu mencapai minimal `ratio` dari seluruh event-nya, plugin dinonaktifkan di semua subakun, admin
diberi tahu, dan error otomatis dicatat di *Bug & permintaan* (pencatatan error yang sudah ada). Admin dapat mengaktifkannya
lagi (*Plugin → Aktifkan kembali*) atau mematikannya secara manual.

**Kelambatan juga dihitung.** Jika waktu respons rata-rata dari panggilan, job, dan tindakan plugin dalam jendela waktu itu mencapai
`latency_ms` (default 8000 ms, 0 = nonaktif) dan jumlahnya minimal `min_calls`, plugin dinonaktifkan dengan
cara yang sama (“Terlalu lambat: rata-rata 900 ms dalam 10 menit …”). Halaman Bengkel dan kartu kesehatan plugin menampilkan
rata-rata 24 jam terakhir dan tingkat error.

**Siapa yang diberi tahu.** Admin dan penulis plugin mendapat pemberitahuan di aplikasi (jenis `alarm`), notifikasi push dengan
tombol *Kembalikan*, dan email dengan link yang sama. Link tersebut (`/app/werkstatt/plugins/<id>?action=rollback`) hanya
**membuka** konfirmasi pengembalian – tidak ada yang dikembalikan oleh link atau tombol pada notifikasi itu sendiri.

**Pengembalian dengan satu klik** (`POST /api/plugins/:id/rollback {version_id?}`): versi sebelum versi aktif (atau versi yang
disebutkan) berjalan lagi – untuk penulisnya, untuk setiap instalasi yang terikat pada versi bermasalah, dan, jika Marketplace menawarkannya,
untuk entri di sana (jika versi lama tidak pernah diperiksa, entri itu justru diturunkan). Plugin yang dimatikan
diaktifkan lagi dengan catatan bersih; versi bermasalah tetap ada di daftar. Pengembalian tidak pernah meminta izin baru:
versi lama sudah pernah berjalan, jadi yang dibutuhkannya sudah disetujui.

<a id="writing-a-plugin-by-hand"></a>
## Menulis plugin secara manual

Anda tidak memerlukan AI. Plugin adalah satu bundel JSON (`*.gohigh-plugin.json`); *Bengkel → Plugin saya → Impor
plugin* menerimanya, menampilkan daftar persetujuan, dan menjalankan pemeriksaan serta uji mandiri yang sama seperti untuk plugin tulisan AI. *Ekspor*
membuat bundel dari plugin apa pun yang dapat Anda lihat – begitulah pula cara pengguna self-hosting berbagi plugin.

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

Pengimpor memvalidasi semuanya lagi, tidak pernah memercayai ID atau flag, dan memulai plugin sebagai **privat dan belum diperiksa**.

<a id="manifest-reference"></a>
### Referensi manifes

| Bidang | Tipe | Catatan |
| --- | --- | --- |
| `name` | string, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Dibuat unik per instalasi (akhiran) |
| `icon` | Nama bergaya Lucide, mis. `gift`, `sparkles`, `traffic-cone`, `star` | Nama yang tidak dikenal menampilkan keping puzzle |
| `version` | `x.y.z` | Server menetapkannya untuk versi baru |
| `description` | string, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | daftar kunci scope (maks. 20) | Hanya yang dipakai kode – pemeriksaan menandai yang tidak terpakai |
| `entries.page` | `{ title, icon? }` | Halaman di menu di bawah *Marketplace* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (maks. 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (maks. 3) | Dasbor |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (maks. 5) | Langkah alur kerja *Tindakan plugin*; bidangnya adalah template dengan merge field |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (maks. 3) | `at` adalah waktu setempat subakun |
| `server` | `{ mode: "script"\|"declarative" }` | Wajib untuk tindakan dan job |
| `externalHosts` | daftar nama host (maks. 5) | Hanya berlaku jika admin mengizinkannya; default: tidak ada |
| `author` | string | opsional |

Minimal satu titik masuk diperlukan. Kunci yang tidak dikenal ditolak. `id` terdiri dari `a-z0-9_` dan diawali huruf.

**Scope** (`services/werkstatt/manifest.ts`; layar persetujuan menampilkan label, petunjuk, dan risiko):

| Scope | Mengizinkan | Risiko |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | membaca kontak, catatan, tugas / membuat, memperbarui, memberi tag | sedang / tinggi |
| `notes:write` | menambahkan catatan ke kontak | sedang |
| `tasks:read` / `tasks:write` | tugas Anda / membuat, memperbarui, menyelesaikan | rendah / sedang |
| `conversations:read` | pesan dengan kontak | tinggi |
| `opportunities:read` / `opportunities:write` | deal dan pipeline / memindahkan, mengubah status dan nilai | rendah / tinggi |
| `calendars:read` | janji temu | rendah |
| `companies:read` / `companies:write` | perusahaan | rendah / sedang |
| `tickets:read`, `invoices:read` | tiket, faktur, dan penawaran | sedang |
| `objects:read` / `objects:write` | data objek kustom | rendah / sedang |
| `reports:read` | menjalankan kueri laporan | sedang |
| `ai:run` | teks dengan penyedia AI subakun (memakai token, 30 per jam) | sedang |

Setiap operasi juga memerlukan area izin pengguna sendiri. `storage.*` (penyimpanan plugin) selalu diizinkan.

**API UI** (di dalam `ui_html`, potongan body dengan `<style>`/`<script>` inline; tanpa `<html>`, `<head>`, `<iframe>` …):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

Operasi berbentuk `gohigh.<area>.<name>(args)` dan mengembalikan promise: `contacts.list/get/create/update/tag`, `notes.add`,
`tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Argumen dan hasil persisnya: blok *Funktionen* dalam
panduan penulisan di [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) dan
[`ops.ts`](../server/services/werkstatt/ops.ts). Variabel CSS siap pakai (`--bg --panel --text --muted --line --brand …`,
terang/gelap) dan class (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …) sudah tersedia di frame. Tidak tersedia:
`fetch`, `XMLHttpRequest`, penyimpanan, cookie, `eval`, `window.open`, `parent`, `postMessage`.

**Skrip server** (`server_js`, `server.mode: "script"`): JavaScript biasa, tanpa `import`/`require`/`process`/timer.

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

Job dan tindakan berjalan sebagai pengguna yang menginstal plugin (instalasi privat: orang tersebut; subakun atau seluruh agensi:
admin yang merilisnya), maksimal 200 panggilan dan 10 detik per eksekusi.

**Langkah deklaratif** (`steps`, `server.mode: "declarative"`):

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

Langkah: `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. Maksimal 50 langkah, 3 tingkat, 200 iterasi. Template: `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Contoh** untuk memulai (dan untuk diinstal dari *Bengkel → Plugin saya → Contoh*): `geburtstags-erinnerungen`
(job harian yang membuat tugas, ditambah sebuah halaman), `deal-ampel` (widget dasbor dan halaman yang menampilkan deal sebagai lampu lalu lintas),
`notizen-zusammenfassung` (panel kontak, ringkasan AI), `followup-aufgabe` (tindakan alur kerja deklaratif). Sumber:
[`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## Marketplace

- **Menginstal.** Per subakun (izin tim “Pengaturan”) atau hanya untuk diri sendiri. Layar persetujuan mencantumkan persis
  izin dalam manifes beserta risikonya; server hanya menerima instalasi jika persetujuannya sama dengan daftar itu.
  Plugin yang logika server atau host eksternalnya tidak diizinkan kebijakan tidak dapat diinstal.
- **Pembaruan** menampilkan catatan perubahan sejak versi yang terinstal; izin baru memerlukan persetujuan baru, sedangkan jika izinnya tetap
  sama, pembaruan berjalan tanpa bertanya.
- **Mencopot instalasi** menghapus plugin dari subakun; secara opsional juga data yang disimpannya dan data yang
  dibuatnya di sana.
- **Rating dan ulasan.** Siapa pun yang memiliki plugin (juga selagi masih privat – rating membantu admin
  mengambil keputusan) dapat memberi nilai 1–5 dan menulis catatan; Marketplace menampilkan rata-rata, jumlah, dan instalasi.
- **Tangkapan layar**: penulis/admin mengunggah hingga empat; admin dapat mengambil satu secara otomatis (opt-in, lihat
  [Konfigurasi](#configuration)). Halaman detail juga memiliki **pratinjau langsung dengan data contoh** yang berjalan di sandbox
  yang sama – tanpa melibatkan data nyata.
- **Kurasi.** Hanya admin yang memublikasikan, dalam dua langkah: **pemeriksaan keamanan AI** (daftar periksa: scope minimal, tidak ada
  eksfiltrasi, tidak ada sumber daya eksternal, tidak ada API berbahaya, penanganan data, penulisan yang beralasan, injeksi AI, sesuai
  deskripsi, ketahanan) digabungkan dengan temuan program sendiri (yang hanya dapat memperburuk penilaian), lalu
  persetujuan admin sendiri. `fail` memblokir, `warn` memerlukan konfirmasi eksplisit “Saya sudah membaca catatannya”. Pemeriksaan berlaku untuk
  versi yang persis itu. Hanya model papan atas yang memeriksa ([Gerbang model](#model-gate-mindest-modell)); dengan **Pro**, **pendapat kedua**
  dari model papan atas lain hadir di antaranya ([Jaring pengaman](#sicherheitsnetz)). Memublikasikan, menginstal, dan memperbarui
  melalui Marketplace adalah fitur Pro ([Lisensi](#license-agpl-core-and-pro)); menjelajah gratis.
- **Kesehatan** per plugin: instalasi, penggunaan, error (24 jam / 7 hr), suara untuk permintaan, rating – dan tombol darurat.
- **Ekspor / impor** sebagai bundel JSON (lihat di atas).

<a id="stage-3-core-features-and-feature-flags"></a>
## Tingkat 3: fitur inti dan feature flag

Untuk plugin populer, admin memilih *Usulkan sebagai fitur inti*: AI menulis spesifikasi dari permintaan, kode
plugin, dan data penggunaannya; modul **github-codex** membuka issue di repositori yang dikonfigurasi dengan
instruksi `@codex` atau `@claude` (token GitHub-nya adalah token tersegel dari *Pengaturan → Alat AI → GitHub untuk
Codex*; repositori dan agen ada di kebijakan atau diketik di dialog). Tanpa token atau repositori, dialog
memberitahukannya dan spesifikasi tetap disimpan – issue dapat dibuka nanti di *Bengkel → Fitur inti*. Usulan dilacak:
issue → pull request → di-merge. Saat versi inti dirilis (dimasukkan secara manual, atau otomatis ketika aplikasi mencapai
versi target dari usulan yang sudah di-merge), plugin ditandai **“termasuk di inti”** dan instalasinya **dimigrasikan**
(dinonaktifkan, data disimpan) atau **dihentikan** (dihapus); semua orang yang memilikinya diberi tahu.

**Feature flag** memungkinkan fitur inti diluncurkan bertahap: `Aus → Privat (chosen users) → Sub-Accounts (chosen) → Prozent
(a stable share of sub-accounts) → Alle` (Nonaktif → Privat untuk pengguna terpilih → Subakun terpilih → Persen, yaitu porsi subakun yang stabil → Semua), setiap tingkat mencakup tingkat sebelumnya. Tingkat persentase adalah rollout
lanjutan dan fitur **Pro** (tingkat lainnya gratis).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

Aplikasi web dapat menanyakan flag yang aktif untuk pengguna yang sedang masuk lewat `GET /api/flags/me`. Layar admin:
*Bengkel → Fitur*.

<a id="mcp-tools-and-the-agent"></a>
## Alat MCP dan agen

| Alat | Fungsi |
| --- | --- |
| `ghl_list_plugins` | Plugin yang terlihat di subakun (dan Marketplace), dengan status dan kesehatan |
| `ghl_install_plugin` | Menginstal plugin Marketplace. Panggilan pertama hanya menampilkan izin; dengan `accept_permissions: true` (setelah pengguna melihatnya) plugin diinstal (Pro) |
| `ghl_build_from_wish` | Memulai pembuatan dari permintaan atau teks – kebijakan, gerbang model, persetujuan, dan anggaran yang sama seperti di aplikasi; **hanya merencanakan** (chat menampilkan rencana sebagai kartu); dengan `build_id`, `confirm`, dan `accept_permissions` rencana dikonfirmasi. `wait: false` langsung menjawab |
| `ghl_plugin_status` | Versi, status, kesehatan, segel per versi, pembuatan sebuah plugin; status langsung dan perbedaan dari suatu pembuatan |
| `ghl_change_plugin` | “Minta diubah”: versi baru dari percakapan, mengembalikan ringkasan perbedaan |
| `ghl_discard_plugin` | Menghapus plugin milik pengguna (destruktif: selalu bertanya) |
| `ghl_plugin_overview` | Admin: permintaan yang menunggu persetujuan, plugin beserta kesehatan, pemeriksaan, dan status Marketplace |
| `ghl_plugin_admin` | Admin: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Alat-alat ini memerlukan identitas pengguna (kunci agensi atau sesi) karena menginstal dan membangun selalu dilakukan *sebagai seseorang*. Kelas
agen untuk sebuah panggilan mengikuti risikonya: merencanakan adalah penulisan biasa (beberapa sen), sedangkan mengonfirmasi pembuatan, mengubah, membuang, dan
alat admin bersifat *sensitive* (kartu konfirmasi bahkan dalam mode “Otonom”). HyperLevel Agent diberi tahu hal ini di prompt-nya
(`app.services.agentPromptExtras`), lihat [Di chat agen](#in-the-agent-chat).

<a id="configuration"></a>
## Konfigurasi

| Pengaturan | Di mana | Catatan |
| --- | --- | --- |
| Kebijakan | Bengkel → Kebijakan | lihat di atas |
| Koneksi AI | Pengaturan → Penyedia AI / Agensi → Alat AI | Anthropic, OpenAI, atau preset apa pun yang kompatibel dengan OpenAI; routing “Teks” menentukan siapa yang melayani `aiRun` |
| Asisten AI aktif | Pengaturan → Asisten AI | per subakun |
| Tingkat penalaran | Pengaturan → Penyedia AI → Tingkat penalaran | default `xhigh`; per kemampuan; Bengkel tidak pernah di bawah `high` |
| Routing “Bengkel”, “Bengkel: pendapat kedua” | Pengaturan → Penyedia AI → Model mana untuk apa? | model mana yang membangun / memberi pendapat kedua |
| Model minimum, plugin bertanda tangan, pendapat kedua | Bengkel → Kebijakan | lihat [Gerbang model](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | variabel lingkungan | JSON `[{"id","label","public_key"}]`: penerbit lain yang bundel bertanda tangannya dianggap “bertanda tangan” |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | variabel lingkungan | PEM PKCS#8 (`\n` diperbolehkan) + ID: instalasi ini menandatangani ekspornya dengan kunci itu dan memercayainya |
| `PGHL_PLUGIN_NETNS=off` | variabel lingkungan | Jangan gunakan `unshare -rn` untuk proses anak |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | variabel lingkungan | Mengambil tangkapan layar Marketplace secara otomatis dengan Chromium headless di server (default nonaktif: ini menjalankan browser pada kode plugin) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | variabel lingkungan | Diperlukan di container tanpa user namespace; menghilangkan sandbox Chromium sendiri – hanya di container sekali pakai |

Tangkapan layar untuk dokumentasi dan README dibuat dengan `npm run build && node --import tsx scripts/werkstatt-screenshots.ts`
(AI berskrip, tanpa kunci).

<a id="live-smoke-test"></a>
## Smoke test langsung

`scripts/werkstatt-smoke.mjs` memeriksa instans yang sedang berjalan **tanpa membuat atau membelanjakan apa pun**: skrip ini menampilkan kebijakan
(siapa yang boleh membangun, persetujuan, anggaran), koneksi AI dan routing, melakukan *dry run* untuk contoh permintaan (kebijakan, kesiapan
AI, anggaran, perkiraan biaya, ukuran prompt – tanpa panggilan model, tidak ada yang disimpan), dan memeriksa penyiapan GitHub untuk usulan
fitur inti.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Kunci agensi hanya-baca sudah cukup. Kode keluar 0 berarti semua yang diperlukan sudah tersedia, 1 berarti ada yang menghalangi pembuatan
(baris bertanda `FAIL`). `--live-plan` (opt-in, memakai beberapa sen) benar-benar meminta rencana dari AI dan membatalkan
permintaannya setelah itu; `--json` mencetak hasilnya dalam bentuk yang dapat dibaca mesin.

<a id="so-testest-du-die-werkstatt"></a>
## Cara menguji Bengkel

Untuk semua orang yang mencoba Bengkel untuk pertama kali – sebagai anggota subakun sendiri (mis. Mia) dan
sebagai admin agensi.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Persiapan (admin, sekali saja, sekitar 5 menit)

1. **Hubungkan AI.** *Agensi → Alat AI* (atau *Pengaturan → Penyedia AI*): buat koneksi –
   Anthropic, OpenAI, atau layanan yang kompatibel dengan OpenAI seperti **OpenRouter** (masukkan kunci, pilih model) – dan
   pilih koneksi itu di *Routing* untuk **Teks**. Tips: gunakan model yang kuat; mini app adalah jawaban JSON yang panjang.
   **Penting:** mini app hanya ditulis dan diperiksa oleh **model papan atas** (GPT-6 Sol, Astra, Claude Opus 5.5, atau
   Fable 5.5; lewat OpenRouter mis. `anthropic/claude-opus-5.5`). Pilih model ini di routing yang sama untuk
   **Bengkel** – jika tidak, Bengkel memang merencanakan penyiapan, tetapi menolak mini app dengan pesan yang jelas dan
   link ke sini. *Bengkel → Kebijakan → Model minimum* menampilkan dan mengubah aturannya.
   *Opsional:* pilih model papan atas **lain** untuk **Bengkel: pendapat kedua** (Pro) – maka sebelum
   publikasi, model kedua memeriksa secara terpisah dari model pertama.
2. **Aktifkan Asisten AI** di setiap subakun tempat pembuatan dilakukan (*Pengaturan → Asisten AI*, sakelar aktif).
   Juga di subakun tempat Anda sebagai admin melakukan pemeriksaan keamanan.
3. **Buka akses Bengkel.** *Bengkel → Kebijakan*: “Siapa yang boleh meminta pembuatan?” tetap pada *Hanya admin*; di **Orang tambahan
   yang diizinkan**, centang penguji (mis. Mia) atau subakunnya. Biarkan **persetujuan admin**
   aktif, periksa **Anggaran** (default $5 per subakun per bulan). Simpan.
4. *Opsional untuk langkah 9:* di *Pengaturan → Alat AI → GitHub untuk Codex*, masukkan token GitHub dan tetapkan
   repositori (`besitzer/name`) di kebijakan pada *Fitur inti*.
5. **Lihat tingkat penalaran:** *Pengaturan → Penyedia AI → Tingkat penalaran*. Default-nya “maksimal (xhigh)”; Bengkel tidak pernah
   meminta di bawah “tinggi”. Untuk agen telepon dan teks cepat, Anda boleh mengaturnya lebih rendah (menghemat biaya dan waktu).
6. **Periksa:** `node scripts/werkstatt-smoke.mjs` (lihat [Smoke test langsung](#live-smoke-test)) melaporkan apakah semuanya
   siap – tanpa biaya – dan menampilkan model, tingkat penalaran, model minimum, dan status Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### Alurnya, langkah demi langkah (sebagai anggota)

1. **Ajukan permintaan.** Di kanan atas *Masukan → Ajukan permintaan*, mis. “Saya ingin melihat sekilas deal
   mana yang sudah lama tidak disentuh – hijau, kuning, merah.”
2. **Minta dibuat.** Di jendela “Terima kasih!” (atau nanti di halaman permintaan), klik **Minta dibuat**, lalu *Buat
   rencana*. Anda melihat langsung apa yang sedang dikerjakan AI (“AI sedang menganalisis permintaan…”). Biasanya perlu sekitar setengah
   menit; Anda dapat menutup jendela – permintaannya kemudian ada di *Bengkel → Permintaan*.
3. **Periksa rencana.** Rencana menampilkan tingkatnya (*Penyiapan* atau *Mini app*), **apa yang dibuat**, **izin
   apa** yang diperlukan (baca/ubah, risiko), dan **perkiraan biaya AI**. Centang kotaknya, lalu *Kirim untuk
   persetujuan* (atau *Buat sekarang* jika tidak perlu persetujuan). Di bawahnya tertulis **dengan model dan tingkat penalaran
   apa** pembuatan dilakukan. Jika modelnya terlalu lemah, di sana muncul pesan “Bengkel membutuhkan
   model papan atas …” dengan tombol *Ke penyedia AI* – setelah diperbaiki, *Buat ulang rencana* membuat rencana itu
   sekali lagi.
4. **Persetujuan (admin).** Admin mendapat pemberitahuan di aplikasi (menu *Bengkel*, strip “Baru untuk Anda”),
   notifikasi push dengan **Setujui / Tolak**, dan email dengan link yang sama. Link tersebut membuka permintaan beserta
   rencana dan biayanya; keputusan baru diambil di dialog. Sampai saat itu anggota melihat **“Menunggu persetujuan”** dan akan
   diberi tahu tentang keputusannya.
5. **Pembuatan.** Setelah disetujui, pembuatan berjalan; progresnya terlihat langsung di log (“AI sedang menulis plugin”,
   “Pemeriksaan keamanan dan uji mandiri sedang berjalan”, untuk penyiapan “Langkah 2 dari 3 …”). Jika jawaban AI
   tidak dapat dipakai, AI mendapat percobaan tambahan hingga sejumlah *Putaran koreksi* – setelah itu ada pesan error yang mudah dibaca
   di permintaan dan log tetap tersimpan.
6. **Plugin privat.** Plugin yang sudah jadi **hanya aktif untuk anggota tersebut** (muncul di bawah item menu
   *Marketplace* atau sebagai panel/widget). Orang lain – juga di subakun yang sama – tidak melihatnya. Di *Bengkel → Plugin
   saya* terlihat izin, kesehatan, dan versi.
7. **Coba dan beri rating.** Cobalah plugin, lalu di halaman plugin *Coba dan beri rating* (1–5 bintang + catatan).
   Jika ada yang tidak cocok: **Minta diubah** (menampilkan perkiraan biaya) → versi baru setelah persetujuan (jika perlu);
   versi lama tetap ada dan dapat diaktifkan lagi di *Versi*. Setiap versi membawa **segel** (statis ✓, uji coba ✓,
   pemeriksaan, pendapat kedua, tanda tangan, model · tingkat penalaran) dan ringkasan tentang apa yang berubah. **Kembalikan**
   (di *Kesehatan*) menjadikan versi sebelumnya versi saat ini lagi dengan satu klik.
8. **Publikasikan (admin).** Pada plugin, *Publikasikan di Marketplace*: pertama **pemeriksaan keamanan AI** (daftar periksa
   beserta hasilnya), dengan Pro dan model kedua lalu **pendapat kedua** – kedua penilaian tampil berdampingan, jika
   berbeda disertai poin yang membedakannya –, lalu konfirmasi Anda sendiri. Setelah itu plugin muncul di
   *Marketplace* untuk semua subakun.
9. **Instal di subakun lain.** Anggota tim dari subakun lain membuka
   *Marketplace*, melihat **pratinjau langsung dengan data contoh**, membaca izinnya, lalu menginstal.
10. **Fitur inti (admin).** Pada plugin, *Usulkan sebagai fitur inti*: AI menulis spesifikasi dan membuat
    issue GitHub (`@codex` atau `@claude`). Jika token GitHub tidak ada, dialog menjelaskan persis apa yang harus dilakukan –
    spesifikasinya tetap tersimpan. Statusnya (issue → PR → di-merge) ada di *Bengkel → Fitur inti*. Tidak ada
    yang dirilis otomatis: CI, review oleh manusia, dan feature flag harus dilalui dulu.
11. **Tombol darurat dan pengembalian (admin, opsional).** Di *Kebijakan → Tombol darurat*, Anda dapat mengatur
    ambang yang rendah (mis. waktu respons 300 ms) dan memanggil plugin beberapa kali: plugin nonaktif sendiri, admin dan
    penulisnya mendapat pemberitahuan, push, dan email dengan **Kembalikan** – satu klik, dan versi sebelumnya berjalan lagi.

<a id="im-agent-chat-testen"></a>
### Menguji di chat agen

1. *Pengaturan → Penyedia AI*: koneksi untuk agen (routing **Agen AI**). Agen memerlukan model dengan
   dukungan alat; Bengkel sendiri memakai routing “Bengkel”.
2. Di chat (Ctrl/⌘ + J), sampaikan permintaan: “Saya ingin lampu lalu lintas yang menunjukkan deal mana yang sudah lama tidak bergerak.” Agen
   membuat rencana dan menampilkan **rencana sebagai kartu**. *Anda* yang mengklik *Buat sekarang* – agen tidak pernah mengonfirmasi sendiri.
3. Kartu menampilkan langkah-langkahnya secara **langsung**, lalu **pratinjau** di sandbox dengan *Buka*, *Minta diubah*,
   *Versi sebelumnya*, dan *Buang*.
4. “Buat garis tepi kartunya lebih tegas”: agen bertanya singkat, membuat **versi 2**, dan merangkum perubahannya;
   kartu menampilkan perbedaannya.
5. Sebagai admin: “Apakah ada yang perlu disetujui?” – agen menampilkan permintaan yang menunggu; “Setujui permintaan itu”, “Periksa plugin itu”,
   “Publikasikan”, “Kembalikan ke versi sebelumnya” – setiap tindakan meminta konfirmasi dulu.

<a id="wenn-etwas-nicht-klappt"></a>
### Jika ada yang tidak berhasil

| Pesan | Arti / solusi |
| --- | --- |
| “Di Bengkel, hanya admin yang dapat membangun …” | Penguji belum diberi akses: Kebijakan → *Orang tambahan yang diizinkan* |
| “Asisten AI nonaktif.” | Pengaturan → Aktifkan asisten AI (di subakun penguji) |
| “Kunci API … belum ditambahkan” | Koneksi tidak ada atau nonaktif: periksa Penyedia AI, tetapkan routing untuk *Teks* |
| “Anggaran bulanan Bengkel sudah habis” | Kebijakan → naikkan anggaran (bisa per subakun) |
| “Setelah … percobaan, AI tetap tidak menghasilkan rencana/plugin yang dapat digunakan” | Model tidak dapat memberikan jawaban terstruktur (JSON) – pilih model yang lebih kuat, jelaskan permintaan dengan lebih rinci, atau tambah putaran koreksi |
| “Plugin tidak lulus pemeriksaan otomatis” | Pemeriksaannya (akses terlarang, uji mandiri) tercantum di log; mencoba lagi atau *Minta diubah* biasanya membantu |
| “Sandbox skrip tidak tersedia di server ini” | Hanya plugin deklaratif yang berjalan (lihat [Mengapa ada dua jenis logika server](#why-two-kinds-of-server-logic)) |
| “Token GitHub belum ditambahkan” | Pengaturan → Alat AI → GitHub untuk Codex; repositori di kebijakan |
| “Bengkel membutuhkan model papan atas (mis. GPT-6 Sol, Astra, Claude Opus 5.5, atau Fable 5.5) …” | Pengaturan → Penyedia AI → pilih model papan atas untuk **Bengkel**; atau tambahkan pola sendiri di *Kebijakan → Model minimum*. Penyiapan (tingkat 1) juga bisa tanpa itu |
| “… tidak menerima tingkat penalaran “xhigh”” | Model penyedia menolak parameter ini: pilih model lain atau – hanya untuk panggilan sehari-hari – turunkan tingkat penalaran (Bengkel tidak pernah di bawah “tinggi”) |
| “… adalah fitur Pro” | Publikasi di Marketplace, plugin bertanda tangan, pendapat kedua, dan rollout persentase memerlukan lisensi Pro; membangun dan menggunakan tidak |
| “Belum diverifikasi: paket ini tidak ditandatangani …” | Paket tanpa tanda tangan yang valid: instal hanya setelah mencentang secara eksplisit, periksa asalnya |
| “Pendapat kedua harus berasal dari model yang berbeda …” | Untuk *Bengkel: pendapat kedua*, pilih model papan atas selain yang membuat dan pertama kali memeriksa |

Semua yang dihasilkan saat pengujian dapat diurungkan: penyiapan lewat *Urungkan semua* di permintaan,
plugin lewat *Copot instalasi* (opsional dengan pembersihan) atau *Hapus*.
