[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · [Français](email-marketing.fr.md) · [Português](email-marketing.pt.md) · [Italiano](email-marketing.it.md) · [Türkçe](email-marketing.tr.md) · **Bahasa Indonesia** · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# Pemasaran e-mail: uji, segmen, template, dan keterkirimaan

Kampanye dengan kedalaman Klaviyo, ActiveCampaign, atau Brevo – tanpa layanan tambahan. Semuanya ada di **Kampanye**: tab *Kampanye* (dengan uji A/B, pengingat, dan waktu kirim di draf), *Segmen*, *Galeri template*, *Template*, *Keterkirimaan*, dan *Link pemicu*. Halaman-halaman ini dimuat sendiri, sehingga bagian aplikasi lainnya tidak bertambah berat.

- [Mode sederhana](#simple-mode)
- [Uji A/B](#ab-tests)
- [Pengingat untuk yang belum membuka](#reminder-to-non-openers)
- [Kirim pada waktu terbaik](#send-at-the-best-time)
- [Segmen berdasarkan perilaku](#segments-by-behavior)
- [Kampanye WhatsApp dengan template](#whatsapp-campaigns-with-templates)
- [Keranjang ditinggalkan](#abandoned-cart)
- [Galeri template](#template-gallery)
- [Keterkirimaan](#deliverability)
- [Pusat preferensi di footer](#preference-center-in-the-footer)
- [REST API dan MCP](#rest-api-and-mcp)
- [Untuk pengembang](#for-developers)

<a id="simple-mode"></a>
## Mode sederhana

Di [mode sederhana](theming.md#einfach-modus), draf kampanye hanya menampilkan nama, saluran, subjek, isi, smart list,
tag, uji, dan pengiriman. Di balik **Bidang lainnya** Anda akan menemukan: nama pengirim dan *Teks berformat HTML*, segmen serta “Dengan salah satu tag ini”/“Tanpa tag”, **Uji A/B & pengingat untuk yang belum membuka**, dan **Waktu kirim per kontak & kecepatan**. Setiap area
terbuka sendiri begitu ada yang diatur di dalamnya. Di desainer e-mail, warna, jarak, perataan, dan
tampilan tombol dari sebuah blok, satu seksi, dan seluruh e-mail ada di bawah **Tampilan** (terbuka begitu ada yang berbeda dari
default). Mode pro menampilkan semuanya seperti sebelumnya.

<a id="ab-tests"></a>
## Uji A/B

Di draf **kampanye e-mail** → kartu **Uji A/B** → *Uji subjek atau isi*.

| Pengaturan | Arti |
| --- | --- |
| Varian | A (asli) dan 1–3 lainnya. Setiap varian punya **subjek**, opsional **nama pengirim** (alamatnya tetap sama), dan opsional **isi sendiri** (di desainer e-mail; *Buat isi sendiri* dimulai dengan salinan versi asli). Sebuah varian harus berbeda dari versi asli dalam setidaknya satu hal. |
| Grup uji | 5–50% penerima (default 20%), dibagi rata ke semua varian. Grupnya acak tetapi dapat diulang (draf yang sama menghasilkan pembagian yang sama). Setiap varian membutuhkan minimal 2 penerima, jika tidak kampanye dikirim ke semua orang tanpa uji (alasannya ditampilkan di hasil). |
| Pemenang berdasarkan | **Dibuka** (orang), **klik**, atau **pendapatan** (faktur yang dibayar oleh kontak dalam 14 hari setelah e-mail). Perbandingan dilakukan per penerima, bukan jumlah mentah. Pembukaan oleh mesin (Apple Mail, proxy gambar Gmail, pemindai) tidak pernah dihitung. |
| Waktu tunggu | 1 jam sampai 14 hari (default 24 jam). |

**Alur:** saat pengiriman, e-mail uji dikirim ke grup uji dan semua penerima lainnya menunggu (status *menunggu pemenang*, kampanye menampilkan *Uji A/B berjalan*). Setelah waktu tunggu berakhir, server menentukan pemenang dan mengirimkannya ke semua yang menunggu. Jika seri, ukuran berikutnya yang menentukan (klik, lalu pembukaan), kemudian huruf yang lebih kecil; tanpa satu pun kejadian, versi asli yang dikirim.

**Hasil:** di kampanye, kartu *Uji A/B: hasil* menampilkan untuk setiap varian jumlah terkirim, dibuka, diklik, pembeli, pendapatan, dan penilaian terhadap versi asli (“jelas lebih baik”, “tidak ada perbedaan yang jelas”, “terlalu dini”, probabilitas lebih baik). Selama uji menunggu, Anda dapat **menentukan pemenang sekarang juga** (otomatis, atau tetapkan satu varian dengan “Kirim B”). Setelah itu, keputusan bersifat final. Di draf, *Uji* mengirim varian tertentu ke kontak uji jika Anda mau.

<a id="reminder-to-non-openers"></a>
## Pengingat untuk yang belum membuka

Kartu **Pengingat untuk yang belum membuka** di draf (atau nanti pada kampanye yang sedang berjalan atau sudah terkirim): **subjek** baru, waktu (1 jam sampai 30 hari, default 72 jam setelah pengiriman selesai), dan opsional nama pengirim yang berbeda.

- Yang diingatkan adalah mereka yang menerima e-mail dan **tidak membuka atau mengkliknya sebagai orang**. Program e-mail yang memuat gambar di latar belakang tidak dihitung sebagai pembukaan – jadi pembaca ini tidak terlewat secara keliru.
- Pengingat menjadi kampanye tersendiri (ditandai *Pengingat* di daftar). Pengingat hanya dikirim satu kali dan tidak mengingatkan lagi. Siapa pun yang sementara itu berhenti berlangganan, mengatur “Jangan ganggu”, atau mencabut persetujuan akan dilewati, seperti pada kampanye lainnya.
- Pada kampanye yang pengirimannya sudah selesai, tersedia juga **Kirim ke yang belum membuka sekarang**. Jika tidak ada yang belum membuka, pengingat tidak dibuat (alasannya ditampilkan di kartu).

<a id="send-at-the-best-time"></a>
## Kirim pada waktu terbaik

Di bawah *Pengiriman* → **Waktu kirim** → *Pada waktu terbaik per kontak*. Dalam 24 jam, setiap kontak menerima e-mail pada jam saat mereka biasanya membuka e-mail.

- Dasarnya adalah **pembukaan oleh orang** (tabel `email_events`, tanpa pembukaan oleh mesin) dalam beberapa bulan terakhir – per kontak berupa distribusi per jam di zona waktu proyek, dihaluskan terhadap jam-jam di sekitarnya (satu pembukaan pukul 03:00 tidak menjadikannya waktu terbaik).
- **Cadangan:** kontak tanpa data sendiri mendapat jam paling populer di seluruh proyek, dan jika tidak ada data sama sekali, dipakai *jam kirim default* (*Keterkirimaan → Pengaturan*, default pukul 10:00).
- Pengiriman disebar dengan selisih menit tetap yang berbeda untuk setiap kontak (tidak menumpuk di jam penuh). Kontak yang sudah berada di jamnya menerima e-mail segera; yang lain pada jam yang sesuai berikutnya, paling lambat setelah 24 jam. Waktunya dihitung sekali di awal (untuk uji A/B, saat pemenang dikirim).
- *Tampilkan distribusi* menunjukkan sebelumnya berapa penerima yang jatuh pada jam tertentu dan seberapa banyak datanya. Perubahan waktu musim panas diperhitungkan per bulan; di tengah bulan, selisihnya bisa satu jam.
- Dapat dikombinasikan dengan penjadwalan (*Dijadwalkan untuk*) dan dengan rencana pemanasan.

<a id="segments-by-behavior"></a>
## Segmen berdasarkan perilaku

**Kampanye → Segmen** (REST: `/api/segments`). Segmen adalah audiens tersimpan yang terdiri dari **kondisi**, digabungkan dengan *semua* (AND) atau *setidaknya satu* (OR) – grup dapat bersarang hingga 4 tingkat (maksimal 60 kondisi), dan setiap kondisi serta setiap grup dapat dibalik dengan *bukan*. Di bagian bawah, segmen menampilkan **secara langsung** berapa kontak yang cocok, beserta contohnya.

| Kondisi | Contoh |
| --- | --- |
| Perilaku e-mail | telah membuka / mengklik / belum membuka / menerima – kampanye apa pun atau yang tertentu, dalam N hari terakhir |
| Pembelian | telah membeli (produk tertentu) / belum membeli, dalam N hari terakhir |
| Halaman dikunjungi | halaman masuk kunjungan berisi `/preise`, dalam N hari terakhir (dari pelacakan pengunjung di [atribusi](growth.md): funnel, situs web, link dengan UTM) |
| Formulir | telah mengirim / belum mengirim formulir tertentu |
| Tag, bidang kontak | tag ada; bidang sama dengan / berisi / diawali dengan / kosong / lebih besar dari / sebelum tanggal …, termasuk bidang kustom |
| Persetujuan | persetujuan untuk e-mail, SMS, atau WhatsApp ada / tidak ada (putusan gerbang kirim) |
| Aktivitas terakhir, dibuat | dalam N hari terakhir / lebih dari N hari lalu; tidak pernah aktif |
| Minat pada e-mail | aktif dalam N hari terakhir / tidak pernah membuka meskipun setidaknya X e-mail sudah masuk |
| Pemeriksaan alamat, Jangan ganggu | alamat OK / berisiko / tidak valid / belum diperiksa; memiliki “Jangan ganggu” |
| Segmen lain | anggota segmen tersimpan lainnya |

**Awal cepat** di dialog: *Mengklik tetapi tidak membeli*, *Lama tidak membuka*, *Baru di daftar*, *Mengunjungi halaman harga, tidak membeli*, *Pembaca aktif*.

**Cara memakainya:**
- **Di kampanye:** kartu *Penerima* → *Segmen (perilaku)*. Segmen digabungkan dengan tag dan smart list (semuanya harus terpenuhi). Gerbang kirim berlaku seperti biasa: persetujuan, “Jangan ganggu”, dan pemeriksaan alamat tetap didahulukan.
- **Di alur kerja:** pemicu **Kontak masuk ke segmen** dan **… keluar dari segmen** (`segment.entered`, `segment.left`). Untuk itu, aktifkan *Pantau masuk dan keluar* pada segmen; keanggotaan dihitung ulang setiap 5 menit. Saat Anda mengaktifkannya (dan setelah definisi diubah), anggota saat ini hanya dicatat dan tidak memicu apa pun.
- *Mulai kampanye* langsung membuat draf dari segmen; *Lihat kontak* mendaftar para anggotanya.

Segmen tidak dapat dihapus selama dipakai oleh draf, kampanye terjadwal atau yang sedang berjalan, alur kerja aktif, atau segmen lain. Jika tetap dihapus, kampanye dengan segmen itu tidak menjangkau siapa pun (tidak pernah semua orang).

<a id="whatsapp-campaigns-with-templates"></a>
## Kampanye WhatsApp dengan template

Saluran **WhatsApp** di kampanye. Yang dikirim adalah **template yang disetujui** Meta (koneksi dan template berasal dari *Pengaturan → Saluran*, lihat [meta-channels.md](meta-channels.md)). Nilai untuk placeholder template boleh berisi merge field (`{{contact.first_name|du}}`).

- Server membaca **kategori** dari Meta; kategori tidak pernah berasal dari browser. Template **Marketing** adalah iklan: hanya kontak dengan **persetujuan WhatsApp** yang sah yang menerima pesan (yaitu [gerbang kirim](consent.md)). **Template layanan (Utility)** tidak memerlukan persetujuan iklan – “Jangan ganggu” dan nomor yang hilang tetap dikecualikan. **Template kode sekali pakai (Authentication)** tidak dapat dikirim sebagai kampanye.
- Template yang hilang atau belum disetujui, placeholder yang belum terisi, dan koneksi yang hilang ditolak sebelum pengiriman dengan pesan yang jelas. Jumlah penerima menunjukkan berapa yang dilewati karena tidak ada persetujuan.
- Kecepatan, penjadwalan, dan segmen berlaku seperti pada e-mail; uji A/B, pengingat, dan waktu kirim hanya ada untuk e-mail.

<a id="abandoned-cart"></a>
## Keranjang ditinggalkan

Pemicu **Checkout ditinggalkan (keranjang ditinggalkan)** (`checkout.abandoned`) dan template alur kerja **Rangkaian keranjang ditinggalkan** (*Otomatisasi → Alur kerja baru*).

- Stripe melaporkan `checkout.session.expired` ketika halaman pembayaran yang belum dibayar kedaluwarsa setelah 24 jam. **Aktifkan event ini di webhook Stripe** (lihat [stripe.md](stripe.md)). Hanya pembelian produk proyek ini yang diperhitungkan, bukan link faktur.
- Kontak dikenali dari alamat e-mailnya (dari checkout atau link pembelian). Alamat yang tidak dikenal hanya membuat kontak jika *Keterkirimaan → Pengaturan → Keranjang ditinggalkan* mengizinkannya – default: tidak. Siapa pun yang sementara itu sudah membeli produknya tidak menerima apa-apa.
- **Toko online** ([store.md](store.md#abandoned-carts)) juga melaporkan `checkout.abandoned`: keranjang dengan alamat e-mail dan tanpa pesanan yang dibayar setelah waktu yang ditentukan (default 60 menit). `{{event.recovery_url}}` kemudian mengarah ke checkout dengan keranjang tersebut, `{{event.source}}` adalah `store`.
- Kontak mendapat tag `warenkorbabbruch` (pembelian menghapusnya lagi). Event berisi `{{event.product_name}}`, `{{event.recovery_url}}` (link ke halaman pembelian), `{{event.amount_cents}}`, dan `{{event.currency}}`.
- Template mengirim tiga e-mail dari galeri template (E-commerce: *Warenkorb: du hast etwas vergessen* (“Keranjang: Anda melupakan sesuatu”), *noch unsicher?* (“masih ragu?”), *letzte Erinnerung* (“pengingat terakhir”)) setelah 0, 2, dan 5 hari. Setelah setiap jeda, sebuah sasaran memeriksa apakah tag masih ada; siapa pun yang sementara itu sudah membeli keluar dari rangkaian. E-mail iklan di sini juga membutuhkan persetujuan yang sah.

<a id="template-gallery"></a>
## Galeri template

**Kampanye → Galeri template**: 60 template siap pakai yang responsif dalam bahasa Jerman di 13 kategori – Newsletter, Penawaran & diskon, Sambutan, Acara & undangan, Webinar, Kursus & pelatihan, Faktur & pembayaran, Hari libur & musim, B2B & penjualan, Coach & konsultasi, Tukang & jasa, E-commerce, Umpan balik & reaktivasi.

- **Pencarian** mencakup nama, deskripsi, dan kata kunci (toleran terhadap umlaut: “gruesse” menemukan “Grüße”); angka pada kategori mengikuti pencarian.
- Satu klik membuka **pratinjau** (komputer dan ponsel, dengan data contoh). *Buat kampanye baru dengannya* atau *Simpan sebagai template sendiri* (muncul di bawah *Template*). Di draf kampanye, *Pilih dari galeri* membawa template ke kampanye saat ini (opsional beserta subjek template).
- Template ini adalah desain biasa dari [desainer e-mail](email-builder.md): Anda dapat mengubah semuanya setelahnya. Template memiliki teks pratinjau, footer dengan alamat dan link berhenti berlangganan, kontras yang memadai, dan area ketuk yang besar. *Sie* / *du* (sapaan formal/informal) dan *Service* (faktur, pesanan – bukan iklan) dicatat pada template.

<a id="deliverability"></a>
## Keterkirimaan

**Kampanye → Keterkirimaan** (pemeriksaan SPF, DKIM, dan DMARC domain pengirim ada di [deliverability.md](deliverability.md)).

**Reputasi.** Tingkat bounce, keluhan, dan berhenti berlangganan dari e-mail kampanye – secara keseluruhan, **per kampanye, per domain penerima, dan per minggu** (30 hari sampai 1 tahun):

| Nilai | Peringatan mulai | Kritis mulai |
| --- | --- | --- |
| Bounce | 2% | 5% |
| Keluhan spam | 0,1% | 0,3% |
| Berhenti berlangganan | 0,5% | 1% |

Di bawah 100 e-mail terkirim, tingkat ini hampir tidak bermakna (“data terlalu sedikit”); hanya beberapa keluhan sekaligus yang memberi peringatan dini. Setiap peringatan menyebutkan apa yang perlu dilakukan. Berhenti berlangganan dikaitkan dengan e-mail kampanye terakhir yang diterima kontak dalam 7 hari sebelumnya. Peringatan juga muncul di kampanye dan di jendela pengiriman.

**Rencana pemanasan.** Domain pengirim baru membutuhkan waktu. Rencana ini (*Lembut* sekitar 6 minggu mulai dari 20 e-mail/hari, *Standar* sekitar 4 minggu mulai dari 50, *Cepat* sekitar 2,5 minggu mulai dari 100) membatasi **e-mail kampanye per hari** dan menaikkan batasnya setiap hari sampai operasi normal. Kampanye mematuhinya saat mengirim; yang tidak muat lagi dikirim keesokan harinya, dan kontak yang paling baru membuka e-mail didahulukan. Jika nilainya menjadi kritis, **batasnya dikurangi setengah**. *Jeda* mencabut batas sampai Anda melanjutkan.

**Kebersihan daftar.**
- **Soft bounce berulang:** mulai 3 (dapat diatur 2–10) kegagalan pengiriman berturut-turut (90 hari), alamat diatur ke “Jangan ganggu” – otomatis setiap jam atau dengan satu klik (*Kecualikan semua*).
- **Segmen sunset:** kontak yang sudah menerima e-mail selama N bulan (default 6) tetapi tidak pernah membuka atau mengklik, dalam segmen yang dibuat otomatis *Sunset: lama tidak membuka* – opsional juga dengan tag `inaktiv`. Kirim e-mail reaktivasi lebih dulu, baru bersihkan.

**Pemeriksaan alamat.** Memeriksa ejaan, apakah domain dapat menerima e-mail (**MX**, dengan record A sebagai cadangan, “null MX” = tidak valid), **domain sekali pakai**, **alamat peran** (`info@`, `support@` …) dan menyarankan koreksi untuk salah ketik pada domain terkenal (`gmial.com`). Hasil: *OK*, *berisiko* (sampai, tetapi kurang bisa diandalkan), atau *tidak valid* (bounce). Kontak baru diperiksa di latar belakang; kampanye melewatkan alamat yang tidak valid (dapat diatur juga untuk alamat sekali pakai dan alamat peran). Gangguan DNS tidak pernah membuat alamat menjadi tidak valid. *Tandai yang tidak valid* memberi mereka tag *E-Mail prüfen* (“periksa e-mail”); *Periksa alamat secara manual* menguji hingga 200 alamat sekaligus. Kueri DNS hanya berjalan di server yang aktif (pengujian dan proses offline memeriksa ejaan dan daftar kata).

**Pengaturan:** batas soft bounce, pengecualian otomatis, jumlah bulan sampai “nonaktif”, aturan pemeriksaan alamat, jam kirim default, keranjang ditinggalkan untuk alamat yang tidak dikenal.

<a id="preference-center-in-the-footer"></a>
## Pusat preferensi di footer

[Pusat preferensi](consent.md) (memilih topik dan saluran alih-alih berhenti berlangganan sepenuhnya) otomatis ditautkan di e-mail kampanye **di samping “Berhenti berlangganan”** selama *Pengaturan → Persetujuan → E-mail iklan menautkan halaman preferensi* aktif. Di desainer, teks link dapat diubah di blok footer (*Link preferensi*); jika Anda mengatur link sendiri dengan `{{preferences_url}}`, Anda tidak mendapat link kedua. Link berhenti berlangganan tetap ada dalam kondisi apa pun; pelacakan juga tidak mengalihkan kedua link tersebut.

<a id="conditional-content"></a>
## Konten bersyarat

Di setiap e-mail, SMS, pesan alur kerja, dan dokumen dengan placeholder, Anda dapat mengaitkan bagian tertentu dengan kondisi – di desainer e-mail, cukup tulis di blok teks:

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Operator:** `==`, `!=`, `contains`/`enthält` (teks berisi), `has`/`hat` (daftar berisi – mis. tag), `>`, `>=`, `<`, `<=` (angka); tanpa operator, bidang cukup terisi saja, `not`/`!` di depannya membalik kondisi. Huruf besar/kecil tidak berpengaruh. Operator berupa kata didahului spasi (`contact.tags has "VIP"`, bukan `contact.tagshas "VIP"`).
- Blok boleh bersarang dan memiliki `{{else}}`; blok yang tidak lengkap dibiarkan apa adanya (pesan tidak pernah rusak). Template di atas 2 juta karakter tidak dievaluasi dan dikirim tanpa perubahan.
- Di situs web ada hal yang sama dengan parameter link: `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Secara teknis: `services/template-conditions.ts` (parser, murni, linear: pemindai tag tulisan tangan, bukan regex dengan backtracking, sehingga template yang dibuat khusus tidak dapat memblokir server), dihubungkan melalui `templatePass` di `core/template.ts` oleh `modules/template-conditions.ts`; pengujian di `tests/gaps-sites-marketing.test.ts` dan `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## REST API dan MCP

| Endpoint | Tujuan |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Hasil uji A/B (varian, tingkat, penilaian, status) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Tentukan pemenang sekarang (otomatis tanpa `key`), selama uji menunggu |
| `POST/DELETE /api/campaigns/:id/resend` | Siapkan pengingat untuk yang belum membuka (`{subject, after_hours, sender_name?, now?}`) atau hapus |
| `GET /api/campaigns/:id/sto` | Distribusi jam kirim untuk pilihan penerima saat ini |
| `PATCH /api/campaigns/:id` | tambahan `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}`; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segmen; `count` menghitung definisi yang belum disimpan `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galeri template |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Rencana pemanasan (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Tingkat per kampanye, domain, minggu dengan ambang batas dan peringatan |
| `GET/PUT /api/deliverability/settings` | Pengaturan untuk kebersihan, pemeriksaan alamat, waktu kirim, keranjang ditinggalkan |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Soft bounce dan sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Pemeriksaan alamat |

Tool MCP: `ghl_campaign_ab_results` (hasil A/B dan pengingat), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (daftar, cari, ambil template), `ghl_deliverability_report`. Izin: area *Kampanye*; segmen dan galeri dapat dilihat oleh semua orang yang memiliki akses baca.

<a id="for-developers"></a>
## Untuk pengembang

Logika dan database dipisahkan, setiap fungsi memiliki modulnya sendiri – tidak ada fungsi yang berada di `server.ts` atau di state.

| File | Isi |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Konfigurasi, pembagian, pemenang (murni), dan angka dari database |
| `server/services/mk-sto.ts` | Distribusi per jam, penghalusan, waktu terbaik, waktu kirim per kontak |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Validasi definisi, terjemahkan menjadi **satu** kondisi SQL, hitung, pemantauan |
| `server/services/campaign-run.ts` | Loop pengiriman: audiens, pembagian, batas pemanasan, waktu kirim, WhatsApp, pemenang, pengingat |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Keterkirimaan |
| `server/services/mk-whatsapp.ts` | Pemeriksaan template WhatsApp sebuah kampanye |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Template (blok bangunan, tema, 60 desain), pencarian, pratinjau |
| `server/modules/mk-abandoned.ts` | Pemicu `checkout.abandoned` melalui `app.services.stripeTaps` dan template alur kerja |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Antarmuka (segmen, galeri, dan keterkirimaan baru dimuat saat tab dibuka) |

**Setiap penerima tepat satu kali:** sebelum pengiriman, penerima dipesan (status *mengirim*); proses pengiriman kedua pada saat yang sama – “Kirim” dan penjadwal – melewatinya. Kampanye baru selesai jika tidak ada yang menunggu dan tidak ada lagi yang sedang dalam proses. Pesan yang sedang dalam proses saat server dimulai ulang tidak diulang (penyedia mungkin sudah menerimanya): setelah 30 menit pesan itu muncul di daftar sebagai *Kesalahan* dengan “Versand unterbrochen” (“pengiriman terputus”).

Pengujian: `tests/mk-*.test.ts` (pemenang A/B, pengingat, waktu kirim, segmen dan penghitungan, keranjang ditinggalkan, batas pemanasan, ambang batas, pemeriksaan alamat, WhatsApp, galeri, link preferensi) dan isolasi tenant di `tests/tenant-isolation.test.ts` (seed di `tests/security-fixtures.ts`).
