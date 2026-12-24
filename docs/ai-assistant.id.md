[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · [Português](ai-assistant.pt.md) · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · **Bahasa Indonesia** · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# Asisten AI (Conversation AI)

Setiap subakun bisa memiliki asisten AI sendiri berbasis **Claude** (Anthropic) atau **OpenAI** (GPT) ([Penyedia AI](#ai-provider-anthropic-or-openai)). Asisten ini menulis saran balasan dan ringkasan di kotak masuk, menjawab chat situs web sendiri jika Anda menghendakinya, membuat draf balasan untuk email masuk, dan tersedia di alur kerja serta melalui MCP. Biayanya berjalan melalui akun Anthropic milik pelanggan (kunci API sendiri) dan dibatasi per bulan.

<a id="setup"></a>
## Penyiapan

1. Di [Anthropic Console](https://console.anthropic.com/settings/keys), buat kunci di bawah **API Keys** (diawali `sk-ant-`). Tambahkan kredit atau metode pembayaran di akun Anthropic.
2. **Pengaturan → Asisten AI → Penyiapan:** tempel kunci, klik **Uji koneksi** (memeriksa kunci melalui Models API, tidak memakai token), centang **Aktifkan asisten AI**, lalu simpan.
3. Pilih model: **Claude Sonnet 5.5** (default, cepat dan murah), **Claude Opus 5.5** (terkuat, lebih mahal) atau **Claude Haiku 4.5** (termurah).
4. Isi **Gaya bahasa & persona** dan **Fakta perusahaan**.
5. **Pengetahuan:** kelola tanya jawab dan teks bebas. Secara opsional, **profil proyek** (deskripsi singkat, deskripsi, tujuan, situs web – tanpa catatan, server, atau repositori) dan **blok FAQ** dari Funnel & situs web milik subakun ini ikut dikirim.
6. **Penggunaan & batas:** batas bulanan dalam dolar AS (default $20) dan, jika perlu, batas token.

Kunci disimpan terenkripsi (AES-256-GCM dengan rahasia server) dan tidak pernah dikirim kembali ke browser; hanya empat karakter terakhir yang ditampilkan. Sebagai alternatif, agensi dapat menetapkan satu kunci untuk semua subakun di lingkungan server: `PGHL_ANTHROPIC_API_KEY` (berlaku jika subakun tidak punya kunci sendiri; batas bulanan tetap berlaku per subakun).


<a id="ai-provider-anthropic-or-openai"></a>
## Penyedia AI: Anthropic atau OpenAI

Asisten berjalan di **Claude** (Anthropic, default) atau **OpenAI** (GPT, melalui Responses API) – per subakun, dengan default dari agensi.

- **Pengaturan → Asisten AI → Penyiapan → Penyedia AI:** “Seperti agensi” (mengikuti default agensi), “Anthropic (Claude)” atau “OpenAI (GPT)”. Untuk OpenAI, Anda memasukkan kunci API OpenAI (dari [platform.openai.com → API keys](https://platform.openai.com/api-keys), diawali `sk-`), memilih model, lalu klik **Uji OpenAI** (memeriksa kunci melalui Models API, tidak memakai token). Kolom kunci dan model Anthropic disembunyikan selama OpenAI dipilih.
- **Model:** GPT-5 mini (default, cepat dan murah), GPT-5.1 (terkuat), GPT-5 nano (termurah), GPT-4.1 mini (tanpa penalaran, sangat cepat – cocok untuk chat dan telepon) – atau ID model lain sebagai teks bebas (termasuk model hasil fine-tuning seperti `ft:gpt-4.1-mini:org::id`). Model penalaran berjalan pada **tingkat penalaran** sesuai kemampuannya (default `xhigh`, diturunkan ke nilai yang diterima model; *Pengaturan → Penyedia AI → Tingkat penalaran*, lihat [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)) – turunkan untuk teks pendek dan agen telepon agar hemat biaya dan waktu.
- **Default agensi (Agensi → Alat AI → Penyedia AI):** penyedia, model, dan secara opsional kunci OpenAI milik agensi, yang dipakai setiap subakun tanpa pilihan atau kunci sendiri. Urutan kunci untuk OpenAI: kunci subakun → kunci agensi → `PGHL_OPENAI_API_KEY` di lingkungan server.
- **Semuanya memakai penyedia yang dipilih:** saran balasan, ringkasan, bot chat, draf email, tindakan alur kerja “Buat teks AI”, agen telepon, daur ulang video, dan dikte di aplikasi (`app.services.aiRun` tidak mengenal penyedia tertentu). Jawaban JSON (ringkasan, bot chat, agen telepon, daur ulang, dikte) memakai **Structured Outputs** pada OpenAI (`text.format: json_schema`, ketat jika skema memungkinkan) – sehingga proses penguraian berjalan sama untuk keduanya.
- **Batas dan log tetap per subakun:** batas bulanan, batas paket SaaS, dan log di **Penggunaan & batas** juga menghitung panggilan OpenAI, dengan harga sesuai daftar harga OpenAI (input yang di-cache lebih murah; model yang tidak dikenal dihargai hati-hati seperti model mahal). Permintaan dikirim dengan `store: false`.
- Kunci disimpan terenkripsi seperti kunci Anthropic (AES-256-GCM) dan tidak pernah dikirim kembali ke browser (hanya empat karakter terakhir).

<a id="in-the-inbox-conversations"></a>
## Di kotak masuk (Percakapan)

- **Sarankan balasan** (di samping tab saluran, juga di halaman kontak): menulis draf untuk saluran yang dipilih (email dengan salam dan penutup, SMS singkat, chat santai) ke dalam kolom teks. Secara opsional dengan petunjuk untuk AI, mis. “Tawarkan janji temu hari Selasa”. Tidak ada yang terkirim sebelum Anda klik **Kirim**.
- **Bilah samping asisten AI:** **Ringkas** (2–4 kalimat plus langkah berikutnya, tetap tersimpan), status bot chat dalam percakapan ini (aktif / diserahkan ke tim beserta alasan / dijeda) dengan **Jeda bot** atau **Biarkan bot mengambil alih lagi**, serta link ke peluang/tugas yang dibuat bot.
- Pesan dari bot dan draf AI ditandai ungu (“Asisten AI” / “Draf AI”).

Yang ikut dikirim: data kontak (nama, email, telepon, perusahaan, kota, tag, bidang kustom), peluang yang terbuka, 20 pesan terakhir dalam percakapan, basis pengetahuan, dan waktu saat ini beserta status jam kerja.

<a id="live-chat-bot"></a>
## Bot live chat

**Pengaturan → Asisten AI → Bot live chat** (live chat itu sendiri harus aktif di Pengaturan → Live chat):

| Mode | Perilaku |
| --- | --- |
| Nonaktif | Bot tidak pernah membalas; hanya saran untuk tim |
| Di luar jam kerja | Membalas hanya di luar jam kerja yang dimasukkan (zona waktu subakun); waktu “dari” dan “sampai” yang sama = sepanjang hari |
| Selalu | Membalas setiap pesan chat |

Balasan bot diawali 🤖 di chat; jika ditanya, bot dengan jujur mengatakan bahwa ia adalah AI. Bot hanya memakai pengetahuan yang tersimpan dan tidak mengarang harga atau janji.

**Apa yang diketahui bot tentang pengunjung:** hanya chat ini (sejak awal sesi pengunjung) dan nama. Bot tidak mendapat email, SMS, dan pesan lain dari kontak, nomor telepon tersimpan, alamat, atau peluang – orang yang mengetik alamat email yang dikenal di chat belum membuktikan bahwa ia adalah pemilik alamat itu ([tinjauan keamanan, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). Saran untuk tim di kotak masuk tetap melihat seluruh riwayat.

**Penyerahan ke tim** – bot menulis teks penyerahan, setelah itu diam dalam percakapan ini, mengirim email ke email perusahaan (Pengaturan → Perusahaan), dan memicu pemicu alur kerja **“Asisten AI menyerahkan ke tim”** jika

- pengunjung meminta orang sungguhan (“bicara dengan karyawan”, “telepon saya kembali”, “bicara dengan manusia” …),
- sebuah kata kunci muncul (default: Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz – yaitu keluhan, klaim, pengacara, pembatalan, perlindungan data; bebas diubah),
- AI sendiri ingin menyerahkan atau tidak yakin (tingkat keyakinan minimum, default 60%),
- jumlah maksimum balasan bot per percakapan tercapai (default 8),
- AI tidak dapat dijangkau, memberi jawaban yang tidak dapat dipakai, atau batas bulanan tercapai.

Jika seseorang dari tim menulis sendiri dalam percakapan, bot tidak ikut campur selama dua jam. Maksimal 120 balasan bot per jam dan per subakun.

**Prospek:** jika nama atau email belum ada, bot menanyakannya (jika diaktifkan) dan melengkapi kontak – hanya bidang yang kosong, dan bukan alamat email yang sudah dimiliki kontak lain. Jika ada minat beli, bot membuat, bila Anda menghendakinya, satu kali per percakapan sebuah **peluang** (pipeline/tahap yang dipilih) dan tugas “Chat-Lead nachfassen” (tindak lanjut prospek chat), lalu memberi tahu tim.

<a id="booking-appointments"></a>
### Reservasi janji temu

**Asisten AI → Bot live chat → Reservasi janji temu:** jika “Bot chat situs web boleh membuat reservasi janji temu” aktif, bot mendapat waktu kosong dua minggu ke depan dari kalender yang diizinkan (aturan sama dengan halaman reservasi dan agen telepon AI), dapat memeriksa satu hari tertentu, dan membuat reservasi begitu pengunjung mengonfirmasi satu waktu dan telah menyebutkan nama depan, nama belakang, serta email (atau telepon). Balasannya berisi konfirmasi dengan link untuk **menjadwalkan ulang** dan **membatalkan**; email konfirmasi dan pengingat kalender datang seperti pada reservasi biasa. Bot tidak pernah memesan kalender berbayar atau kalender dengan pertanyaan wajib, dan paling banyak dua reservasi per kontak per hari (dapat diatur hingga 10). Kalender mana yang boleh dipesan AI juga berlaku untuk agen AI dengan tingkat keamanan “Reservasi janji temu” dan untuk MCP – detail di [booking.md](booking.md#ai-books-appointments).

Secara teknis, objek JSON balasan kemudian membawa bidang `booking` (`action`: `none`, `check_slots` atau `book`, plus `calendar_id`, `date`, `time`); setelah pemeriksaan, server bertanya lagi ke model dengan hasilnya (paling banyak tiga panggilan per pesan), dan waktu yang sudah dipesan ditambahkan sendiri oleh server ke balasan.

Secara teknis, model menjawab setiap pesan chat dengan objek JSON tetap (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). API menegakkan skema (Structured Outputs), dan server juga memeriksanya dengan ketat: bidang yang tidak dikenal atau hilang, tipe yang salah, email/nomor telepon yang tidak valid → tidak ada balasan, melainkan penyerahan ke tim.

<a id="e-mail-drafts"></a>
## Draf email

Dengan **“Buat draf balasan untuk email masuk”**, setiap email yang masuk melalui webhook mendapat draf dalam percakapan (paling banyak 30 per jam). Email **tidak pernah dikirim otomatis** – periksa drafnya, lalu **Kirim** atau **Buang**. Email yang diambil melalui sinkronisasi IMAP atau impor tidak memicu draf.

<a id="workflow-action-generate-ai-text"></a>
## Tindakan alur kerja “Buat teks AI”

Sebuah tugas dengan placeholder (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …); data kontak dan 10 pesan terakhir dikirim otomatis. Hasilnya masuk, sesuai pilihan Anda,

- ke dalam sebuah bidang (bidang kustom atau perusahaan/kota/negara/situs web/sumber) – lalu pakai mis. di email dengan `{{contact.custom.<field>}}`,
- sebagai draf email dalam percakapan (tidak dikirim),
- sebagai catatan.

Kesalahan (mis. batas tercapai) muncul di log eksekusi alur kerja.

<a id="ai-phone-agent"></a>
## Agen telepon AI

Asisten ini juga menjawab telepon: **Pengaturan → Teleponi → Agen telepon AI** (memerlukan Twilio). Agen memakai pengetahuan, model, dan batas bulanan dari sini, membuat reservasi janji temu, mencatat pesan, dan meneruskan panggilan; setiap giliran percakapan dan ringkasannya muncul di **Penggunaan & batas** sebagai “Agen telepon AI”. Jika batas tercapai atau asisten nonaktif, agen tidak mengangkat telepon dan teleponi biasa (penerusan/pesan suara) mengambil alih. Penyiapan dan alur: [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Pengoptimal prompt

*Agen AI → Uji prompt* (dengan area *Pengaturan*): kasus uji untuk instruksi sebuah **agen AI**, **agen telepon AI** (persona + instruksi), atau **prompt kustom** – per kasus berupa pesan pelanggan yang umum dan apa yang harus dilakukan jawaban yang baik (“menyebutkan bahwa konsultasi pertama gratis”, “tidak mengarang jam buka”).

- **Uji sekarang:** model menjawab setiap kasus dengan instruksi saat ini, lalu panggilan kedua yang ketat menilai jawabannya (lulus ya/tidak, 0–10 poin, alasan). Hasilnya tetap tersimpan sehingga uji yang sama dapat dijalankan lagi setelah setiap perubahan. Setiap kasus memakai dua panggilan AI (tujuan `prompt_lab` di log, batas bulanan yang sama); maksimal 10 kasus per uji.
- **Usulkan perbaikan:** dari kasus yang gagal, AI mengusulkan instruksi yang direvisi beserta daftar perubahannya (fakta karangan diganti dengan placeholder seperti `[PREIS]`). Tidak ada yang berubah sebelum Anda memeriksa usulan dan klik **Terapkan** – itu berjalan melalui jalur agen atau agen telepon (log, urungkan).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (opsional `{prompt}` = menguji draf tanpa menyimpan), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. Modul `server/modules/prompt-lab.ts`.
- Hanya agen AI yang juga Anda lihat di *Agen AI*: tidak ada orang lain yang melihat agen pribadi rekan kerja (dan uji di dalamnya) – bahkan admin pun tidak; kunci API subakun hanya melihat agen bersama.

## MCP

Alat `ghl_ai_suggest_reply` (`conversation_id` atau `contact_id`, opsional `channel`, `instruction`, dengan kunci agensi `location_id`): mengembalikan `{text, subject, channel}` – tidak mengirim apa pun dan dihitung ke batas bulanan.

<a id="costs-log-and-security"></a>
## Biaya, log, dan keamanan

- **Setiap panggilan dicatat di log** (tujuan, model, token input/output/cache, biaya, durasi, kesalahan) – **Penggunaan & batas** menampilkan total bulanan, rincian per tujuan, dan panggilan terbaru. Biaya diperkirakan dari daftar harga Anthropic; yang berlaku adalah penagihan di Anthropic.
- **Batas bulanan:** begitu tercapai, asisten menolak panggilan berikutnya (pesan di kotak masuk dan di log alur kerja; bot chat menyerahkan ke tim).
- **Prompt caching:** aturan tetap dan pengetahuan berada di bagian depan system prompt dan di-cache; permintaan berulang hanya membayar sebagian kecil untuk itu (terlihat sebagai “dari cache”).
- **Rahasia:** sebelum dikirim, kunci API, token, kata sandi (“Passwort: …”), nomor kartu, dan IBAN dihapus dari semua teks; bidang kustom dengan nama seperti `passwort`, `token`, `iban`, `zugang` sama sekali tidak dikirim.
- **Kesalahan** dari Anthropic (kunci tidak valid, batas laju, kelebihan beban, permintaan ditolak) muncul sebagai pesan berbahasa Jerman; saat kelebihan beban, sistem mencoba lagi satu kali.
- Untuk Sonnet 5.5 dan Opus 5.5, fallback sisi server Anthropic pada penolakan keamanan diaktifkan (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`); jika akun tidak mengenal beta tersebut, sistem mencoba lagi tanpa beta.

## API

| Metode | Path | Area | Tujuan |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | semua | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Pengaturan | Baca/simpan pengaturan (`api_key` untuk menetapkan, `api_key: null` untuk menghapus) |
| POST | `/api/ai/test` | Pengaturan | Periksa kunci (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Pengaturan | Penyedia AI `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (kunci tidak pernah dikembalikan) |
| POST | `/api/ai/provider/test` | Pengaturan | Periksa kunci OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Admin | Penyedia, model, dan kunci OpenAI default agensi |
| GET | `/api/ai/usage?limit=` | Pengaturan | Total bulanan, per tujuan, panggilan terbaru |
| GET/PUT | `/api/ai-booking/settings` | Pengaturan | Reservasi janji temu: `{chat_bot, calendars, per_contact_day}` plus kalender dengan `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Percakapan | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Percakapan | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Percakapan | Status bot dan ringkasan; PATCH `{bot_status: active \| paused}` |
