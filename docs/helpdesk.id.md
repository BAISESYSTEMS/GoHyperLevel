[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · [Français](helpdesk.fr.md) · [Português](helpdesk.pt.md) · [Italiano](helpdesk.it.md) · [Türkçe](helpdesk.tr.md) · **Bahasa Indonesia** · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Layanan: tiket, SLA, basis pengetahuan, survei & skor kesehatan

Helpdesk HyperLevel – sebanding dengan HubSpot Service Hub. Menu **Layanan** berisi *Tiket*, *Basis pengetahuan*, dan *Survei*; pengaturannya ada di **Pengaturan → Layanan**. Izin: area **Layanan** (login klien memerlukan kotak centang “Layanan”); pengaturan layanan termasuk area *Pengaturan*, skor kesehatan termasuk *Kontak*. Dalam mode SaaS, paket harus mencakup area “Layanan” (paket yang sudah ada tidak mendapatkannya secara otomatis – centang di Agensi → SaaS → Paket).

Tanpa kredensial: balasan dikirim lewat metode pengiriman yang sudah disiapkan (Pengaturan → Email & SMS, saluran untuk WhatsApp); email → tiket berjalan lewat penerusan ke URL webhook.

<a id="tickets"></a>
## Tiket

Sebuah tiket memiliki subjek, deskripsi, **status** (satu tahap dari pipeline tiket), **prioritas** (rendah, normal, tinggi, mendesak), kategori, tag, **penanggung jawab** (login) dan **tim/antrean**, kontak (serta bidang kosong `company_id` untuk objek perusahaan di kemudian hari), **sumber** (email, chat, WhatsApp, SMS, formulir, portal, telepon, manual, API, alur kerja), tanggal jatuh tempo, catatan internal, dan **riwayat** berisi pesan pelanggan, balasan, catatan, perubahan status, prioritas, dan penugasan, peringatan SLA, serta penilaian.

**Pipeline:** defaultnya *Baru → Diproses → Menunggu pelanggan → Teratasi → Ditutup*. Di *Pengaturan → Layanan → Pipeline* Anda dapat membuat pipeline dalam jumlah berapa pun dengan tahapnya sendiri; setiap tahap memiliki arti (*Baru*, *Terbuka*, *Menunggu*, *Teratasi*, *Ditutup*) dan, jika perlu, “Jeda SLA”.

**Tampilan:** daftar atau kanban (seret & lepas antar tahap), filter menurut status, prioritas, penanggung jawab (“Ditugaskan ke saya”, “Belum ditugaskan”), tim, kategori, sumber, SLA (“segera jatuh tempo”, “terlampaui”), dan pencarian (subjek, teks, kontak, `#number`). Filter dapat disimpan sebagai **tampilan** – hanya untuk Anda atau untuk tim. **Tindakan massal:** status, prioritas, penugasan, tim, tag, gabungkan, hapus.

**Menggabungkan:** tiket ganda (mis. seseorang menulis dua kali) menjadi satu tiket: riwayat, tag, dan kontak dipindahkan, tiket lainnya ditutup dan merujuk ke tiket tujuan.

<a id="where-tickets-come-from"></a>
### Dari mana tiket berasal

| Cara | Cara kerjanya |
| --- | --- |
| Percakapan | Tombol **Buat tiket** di percakapan – menautkan percakapan dan mengambil pesan pelanggan terakhir. Jika tiket sudah ada, tombol ini membawa Anda ke sana. |
| Kotak surat dukungan | *Pengaturan → Layanan → Email → tiket*: masukkan URL yang ditampilkan (`/hooks/<sub-account>/support-email?key=…`) sebagai tujuan penerusan email (Cloudflare Email Workers, ImprovMX, Mailgun Routes …; JSON atau formulir dengan `from`, `to`, `subject`, `text`/`html`). Setiap email menjadi tiket atau masuk ke tiket pengirim yang masih terbuka; jika layanan mengirim email yang sama lagi (`Message-Id` sama), email itu hanya diterima sekali. |
| Email masuk biasa | halaman yang sama: “Tiket jika ada aturan yang cocok” (ke alamat dukungan, subjek mengandung, domain pengirim) atau “setiap email”. Jika perlu, termasuk email dari sinkronisasi kotak surat (IMAP) – sejak Anda mengaktifkannya, tanpa email lama. |
| Formulir | Formulir → Pengaturan → **Buat tiket untuk setiap kiriman** (prioritas, kategori, tim). Bidang “Subjek”/“Keperluan” menjadi subjek, semua jawaban menjadi deskripsi. |
| Portal pelanggan | “Permintaan saya” di portal anggota (lihat di bawah). |
| Panggilan | Tombol tiket di daftar panggilan – dengan transkrip pesan suara, panggilan tertaut. |
| API / MCP / alur kerja | `POST /api/tickets`, `ghl_create_ticket`, tindakan alur kerja **Buat tiket**. |

**Balasan di tiket** dikirim ke kontak lewat pengiriman biasa (email, SMS, live chat, WhatsApp), juga muncul di Percakapan, dan membawa `[Ticket #123]` di subjek untuk email. Jika pelanggan membalas (dengan nomor ini, atau lewat saluran apa pun selama ada tiket yang terbuka), pesan masuk ke tiket; *Menunggu pelanggan* dan *Teratasi* lalu kembali ke *Diproses*. Jika perlu, HyperLevel mengirim **konfirmasi penerimaan** (Pengaturan → Layanan → Balasan).

**Balasan cepat** dengan placeholder: `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (fallback: `{{contact.first_name|du}}`). Saat Anda menulis, HyperLevel menyarankan **artikel bantuan** yang sesuai (satu klik menyisipkan judul dan link).

<a id="assignment"></a>
### Penugasan

*Pengaturan → Layanan → Tim & penugasan*: **Manual**, **Round robin di tim default** atau **menurut kategori** (aturan kategori → tim atau orang, jika tidak round robin). Tim memiliki anggota dan membagikan tiket secara bergiliran; di dalam tiket, “↻ Berikutnya di tim” memilih secara manual. **Beban kerja** (tab di Tiket): tiket terbuka, menunggu, mendesak, dan terlambat per orang, yang teratasi dalam 7 hari terakhir, dan yang belum ditugaskan.

<a id="slas"></a>
## SLA

Satu target per prioritas untuk **balasan pertama** dan **penyelesaian** (dalam jam, 8 jam = satu hari kerja). “Jam kerja” hanya menghitung jam buka subakun (dalam zona waktunya, tanpa hari libur nasional/hari tutup), “sepanjang waktu” menghitung setiap menit. Default: mendesak 1 jam/1 hari, tinggi 4 jam/3 hari, normal 1 hari/5 hari, rendah 2/10 hari. Pada tahap dengan “Jeda SLA” (*Menunggu pelanggan*), waktu penyelesaian berhenti lalu dilanjutkan dengan sisa waktunya. Jika prioritas berubah, target yang baru berlaku; jika tiket yang sudah teratasi dibuka kembali, waktu penyelesaian dimulai dari awal.

Timer muncul di daftar, kanban, dan tiket (“Balasan dalam 3 jam”, kuning “segera jatuh tempo” mulai 75% dari waktu – dapat diatur, merah “terlambat”). Jam latar belakang menulis peringatan dan pelanggaran ke riwayat, melaporkannya lewat push, dan memicu alur kerja **SLA segera berakhir** dan **SLA terlampaui**. Eskalasi bawaan (dapat dinonaktifkan): memberi tahu penanggung jawab lewat email + push, menaikkan prioritas satu tingkat, menyerahkan ke tim. Lebih lanjut lewat alur kerja (template “SLA terlampaui: prioritas tinggi + beri tahu tim”): tindakan **Ubah / eskalasi tiket** (status, prioritas “satu tingkat lebih tinggi”, tim, penanggung jawab termasuk round robin, catatan, notifikasi) dan **Beri tahu tim**.

**Pemicu alur kerja:** tiket dibuat, status tiket berubah, tiket ditugaskan, SLA segera berakhir, SLA terlampaui, skor kesehatan turun – dengan filter (prioritas, kategori, pipeline, tahap, penanggung jawab, balasan pertama/penyelesaian, warna). Agar setiap tiket memulai alur kerja, centang “Kontak boleh masuk lebih dari sekali” di alur kerja. Di dalam alur kerja, data tiket tersedia sebagai `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}`, dan seterusnya.

<a id="dashboard"></a>
## Dasbor

*Tiket → Ikhtisar*: tiket terbuka menurut status, prioritas, dan penanggung jawab, tiket yang belum ditugaskan, SLA terlampaui / segera jatuh tempo, **tingkat SLA** (balasan pertama dan penyelesaian, terpenuhi vs. terlewat), rata-rata balasan pertama dan rata-rata waktu penyelesaian, tren (tiket terbuka per hari, baru vs. teratasi), CSAT dan NPS – untuk 7, 30, atau 90 hari.

<a id="knowledge-base--help-center"></a>
## Basis pengetahuan & pusat bantuan

Kategori dan artikel dalam Markdown (judul, daftar, link, gambar, catatan, kode, link video) dengan pratinjau, draf/dipublikasikan, tag sebagai kata kunci pencarian, judul/deskripsi SEO, `noindex`. Draf dapat dilihat lewat link pratinjau rahasia.

Anda mengaktifkan **pusat bantuan** di *Pengaturan → Layanan → Portal & pusat bantuan* (alamat, judul, sapaan, warna, SEO, catatan “Tidak menemukan?”). Pusat bantuan berada di `https://<your-domain>/help/<address>`, di setiap domain situs web subakun yang terhubung pada `/help` (juga di `sitemap.xml`-nya) dan, jika perlu, di domain sendiri (mis. `help.company.com`, record CNAME/A mengarah ke server). Pengunjung mencari (judul, tag, teks), menelusuri menurut kategori, menilai artikel dengan “Apakah ini membantu?” (sekali per pengunjung per hari), dan masuk ke portal pelanggan lewat “Kirim permintaan”. Setiap halaman memiliki judul, deskripsi, canonical, tag Open Graph, dan JSON-LD; `/help/<address>/sitemap.xml` mencantumkan semua artikel. Tampilan dan penilaian muncul di daftar artikel.

Artikel yang dipublikasikan otomatis masuk ke pengetahuan **asisten AI** (saran balasan, chatbot); MCP mencari dengan `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portal pelanggan “Permintaan saya”

Di portal anggota (`/portal/<sub-account>/tickets`, link di bagian atas dan kartu di halaman beranda): pelanggan melihat tiket mereka beserta statusnya (“Menunggu Anda”), membaca balasan tim, membalas, dan mengirim permintaan baru (subjek, topik, pesan). Mereka tidak pernah melihat catatan internal, penugasan, atau detail SLA. Kontak yang memiliki tiket (atau kursus/komunitas) boleh masuk; dengan “Setiap kontak dengan alamat email boleh masuk”, setiap kontak yang dikenal boleh masuk. Formulir di portal dilindungi dari halaman asing (origin + token).

<a id="satisfaction-csat--nps"></a>
## Kepuasan (CSAT) & NPS

**CSAT:** saat tiket teratasi atau ditutup, kontak (dengan penundaan, jika diatur) menerima link bertanda tangan – lewat email dengan lima tombol smiley, selain itu lewat SMS. Halaman tersebut meminta penilaian 1–5 dan komentar; hanya pengiriman yang dihitung (pemindai email yang membuka link tidak memberi suara). Hasilnya ditampilkan di tiket, di kontak, di dasbor, dan di *Survei → Kepuasan* (rata-rata, porsi yang puas, tingkat respons, distribusi, komentar). Event `csat.received`. Survei dikirim sekali per tiket: hal itu dicatat di tiket sebelum dikirim – jika tiket dibuka kembali dan teratasi lagi, survei kedua tidak dikirim (bahkan tidak saat yang pertama masih dalam perjalanan). *Kirim survei* di tiket sengaja mengirimnya sekali lagi; klik ganda padanya ditolak selama pengiriman masih berjalan. Survei kepuasan secara hukum dianggap iklan: kontak dengan “Jangan ganggu”, yang menarik persetujuan, atau tanpa persetujuan menurut [gerbang pengiriman](consent.md#the-send-gate) tidak menerimanya (bahkan tidak secara manual), dan email memuat link berhenti berlangganan.

**NPS:** *Survei → Rekomendasi* → survei dengan satu pertanyaan, saluran (email/SMS), audiens (tag atau smart list), dan teks dengan `{{nps_link}}`. “Kirim” mengirim pesan ke semua kontak yang cocok (tanpa “Jangan ganggu”) di latar belakang, “Hubungi kontak baru” kemudian hanya ke yang baru. Setiap penerima dipesan sebelum pengiriman, sehingga dua proses pada saat yang sama tidak mengirim pesan dua kali; pesan yang sedang dikirim saat restart tidak dikirim ulang tetapi dihitung gagal (“Pengiriman terputus”) setelah 30 menit. Setiap link bersifat pribadi dan bertanda tangan; jawaban (0–10 + alasan) dapat diubah. NPS = % promotor (9–10) − % detraktor (0–6). Event `nps.received`.

<a id="customer-health-score"></a>
## Skor kesehatan pelanggan

0–100 per kontak dengan lampu lalu lintas (hijau mulai 70, kuning mulai 40 – dapat diatur) dari sinyal berbobot: tiket terbuka, tiket terlambat (SLA), penilaian CSAT terakhir, NPS terakhir, hari sejak aktivitas terakhir, faktur lewat jatuh tempo, status deal (menang/terbuka/kalah dalam setahun terakhir), dan keterlibatan email (pembukaan/klik dalam 90 hari terakhir). Setiap sinyal menghasilkan 0–100 poin; sinyal tanpa data tidak dihitung. Bobot, ambang batas, dan “turun dari” ada di *Pengaturan → Layanan → Skor kesehatan*.

Skor dihitung ulang segera setelah ada kejadian yang relevan (tiket, penilaian, pembayaran, deal, pesan, pembukaan email) dan selebihnya setiap 12 jam di latar belakang. Skor muncul sebagai **kolom dan filter** di *Kontak* (juga dapat disimpan di smart list) dan di kartu **Layanan** pada halaman kontak (dengan rincian, tiket, dan survei). Jika warna berubah menjadi lebih buruk atau nilai turun setidaknya 15 poin, pemicu **Skor kesehatan turun** dimulai (`health_score.dropped` dengan `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Laporan & impor

**Laporan** (menu *Laporan*): sumber *Tiket* (status/tahap, jenis status, prioritas, kategori, sumber, penanggung jawab, tim, pipeline, tag, dibuat/balasan pertama/teratasi/ditutup pada, waktu balasan pertama dan penyelesaian dalam menit, SLA terlampaui – keseluruhan, balasan pertama, penyelesaian –, CSAT; metrik tingkat SLA, tingkat penyelesaian, rata-rata balasan pertama, rata-rata waktu penyelesaian), *Kepuasan (CSAT)* (penilaian, puas ya/tidak, komentar, penanggung jawab; rata-rata penilaian, porsi yang puas), *Rekomendasi (NPS)* (penilaian, promotor/pasif/detraktor, survei; NPS) dan *Skor kesehatan pelanggan* (skor, lampu lalu lintas, perubahan) – masing-masing dengan bidang kontak. Izin: area *Layanan* (skor kesehatan: *Kontak*).

**Impor HubSpot** (*Pengaturan → Impor*, bagian “Tiket”): tiket HubSpot menjadi tiket HyperLevel – pipeline menurut nama (jika tidak, yang pertama), tahap menurut nama atau arti (“Baru” → Baru, “Menunggu kontak” → Menunggu pelanggan, “Menunggu kami” → Diproses, “Ditutup” → Ditutup), prioritas LOW/MEDIUM/HIGH/URGENT → rendah/normal/tinggi/mendesak, pemilik dan kontak seperti pada impor lainnya, tanggal pembuatan asli. Proses kedua memperbarui, bukan menggandakan (ID HubSpot ada di tiket). Tiket yang diimpor tidak mendapat tenggat SLA dan tidak memicu alur kerja.

<a id="api-mcp--events"></a>
## API, MCP & event

Endpoint: [docs/api.md](api.md#service-helpdesk). Tool MCP: `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Event (webhook dan alur kerja, semuanya dengan `ticketId` dan `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, `contactId` jika kontak terlampir): `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Ditambah `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Untuk developer

Modul: `server/modules/tickets.ts` (tabel, tiket, pipeline, tim, tampilan, balasan cepat, pengaturan, email → tiket, formulir, tindakan alur kerja, MCP), `helpdesk-sla.ts` (jam SLA, eskalasi, dasbor, beban kerja), `knowledge-base.ts` (artikel, pusat bantuan, pencarian, pengetahuan AI), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (lewat `app.services.portalKit`). Logika bersama: `server/services/tickets.ts` (buat/ubah/balas/gabungkan, perutean masuk), komponen murni di `services/helpdesk.ts`, `services/helpdesk-sla.ts` (perhitungan jam kerja) dan `services/health-score.ts`. Modul lain dapat membuat tiket lewat `app.services.helpdesk.createTicket/updateTicket`, impor berjalan lewat `app.services.ticketsImport` (idempoten per `external_source` + `external_id`); `helpdesk-reports.ts` mendaftarkan sumber laporan; pengetahuan baru untuk asisten AI masuk lewat `app.services.aiKnowledge`.
