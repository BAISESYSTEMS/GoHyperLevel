[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · **Bahasa Indonesia** · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back office: akuntansi (ringan), inventaris, dan SDM

Tiga area dalam sistem yang sama dengan CRM, untuk usaha kecil di Jerman: **Akuntansi** (pembukuan ringan, persiapan untuk konsultan pajak), **Inventaris & pembelian** (stok dan pembelian), dan **SDM** (dasar-dasar kepegawaian). Grup menunya **Back office**; setiap area memiliki izin sendiri (`accounting`, `inventory`, `personal`) dan, dalam mode SaaS, harus termasuk dalam paket.

> **Pemberitahuan hukum – harap dibaca.**
> Akuntansi ini adalah **“Akuntansi ringan, persiapan untuk konsultan pajak”**. Ini **bukan perangkat lunak akuntansi bersertifikat**, **tidak memiliki sertifikasi GoBD**, **bukan nasihat pajak**, dan **tidak mengirimkan apa pun ke kantor pajak** (tanpa ELSTER). Akuntansi ini mengikuti prinsip GoBD sejauh dapat diterapkan (lihat tabel di bawah), tetapi apakah suatu proses pencatatan sesuai GoBD ditentukan oleh cara perusahaan menggunakannya, dokumentasi prosedurnya, dan konsultan pajaknya – bukan oleh perangkat lunak ini. Setiap laporan dan setiap ekspor dimaksudkan untuk diperiksa dan difinalkan bersama konsultan pajak. Jumlah dalam EUR (bidang mata uang tetap disimpan dalam data). Pemberitahuan yang sama ditampilkan di bagian atas layar akuntansi, dalam laporan, dan dalam respons status (`disclaimer`).

Isi: [Izin](#permissions-and-who-sees-what) · [Akuntansi](#1-bookkeeping-light) · [Inventaris](#2-stock-and-purchasing) · [SDM](#3-hr-basics) · [Agen, alur kerja, API](#agents-workflows-and-api) · [Hook untuk modul lain](#hooks-for-other-modules) · [Self-hosting](#self-hosting-checklist) · [Tidak termasuk](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Izin dan siapa melihat apa

| Area | Membuka | Catatan |
| --- | --- | --- |
| `accounting` – Akuntansi (bukti transaksi, entri jurnal, laporan) | `/api/accounting/*` | Anggota memerlukan centang; admin agensi selalu memilikinya. |
| `inventory` – Inventaris & pembelian | `/api/inventory/*` | |
| `personal` – SDM (karyawan, ketidakhadiran) | `/api/hr/*` | **Harus diberikan secara eksplisit.** Login dengan “semua area” (default untuk login klien) *tidak* mendapat SDM – data SDM terlalu sensitif untuk dijadikan default. Admin agensi selalu memilikinya. |

SDM memiliki gerbang kedua untuk **bidang sensitif** (gaji, IBAN, ID pajak, nomor jaminan sosial, kelas pajak, asuransi kesehatan, tanggal lahir) dan untuk dokumen yang ditandai “rahasia”: hanya admin agensi dan orang yang didaftarkan SDM di *SDM → Pengaturan → Akses ke data sensitif*, hanya dalam sesi browser (tidak pernah dengan kunci API, MCP, atau token seluler), dan setiap pembacaan serta perubahan ditulis ke log audit (siapa, orang yang mana – tidak pernah nilainya). Semua orang lain – termasuk staf SDM yang tidak ada dalam daftar itu – melihat data kontrak, tetapi tidak melihat bidang tersebut.

Setiap login **hanya melihat datanya sendiri** di *SDM → Area saya* (`/api/me/hr/*`): data kontrak (tanpa catatan internal), saldo cuti, ketidakhadiran sendiri, dokumen yang dibagikan SDM kepadanya, daftar periksanya, dan – jika ia atasan – pengajuan dari timnya. Kalender tim memerlukan data karyawan (atau hak SDM/atasan) karena menampilkan nama rekan kerja.

<a id="1-bookkeeping-light"></a>
## 1. Akuntansi ringan

<a id="what-is-implemented-against-the-gobd-principles"></a>
### Apa yang sudah diterapkan dari prinsip GoBD

| Prinsip | Dalam sistem | Tidak tercakup |
| --- | --- | --- |
| Entri tidak dapat diubah atau dihapus (Unveränderbarkeit) | Entri jurnal yang sudah dicatat beserta barisnya tidak dapat diubah di tingkat basis data (trigger SQLite menolak `UPDATE`/`DELETE`). Koreksi dilakukan dengan **jurnal pembalik** yang menukar debit dan kredit serta merujuk ke entri asli; entri asli tetap ada. Setiap entri membawa hash SHA-256 yang dirantai ke entri sebelumnya (`GET /api/accounting/verify` menghitung ulang rantai dan melaporkan putusnya rantai yang pertama). | Siapa pun yang memiliki akses langsung ke file basis data tetap dapat mengganti seluruh file – itu urusan hosting (cadangan, kontrol akses), bukan sesuatu yang dapat diselesaikan perangkat lunak di dalam file tersebut. |
| Ketertelusuran (Nachvollziehbarkeit) | Setiap pencatatan memiliki nomor urut, tanggal, keterangan, sumber (faktur, pembayaran, bukti transaksi, bank, Stripe, manual), pengguna, dan tautan ke dokumen. **Jejak audit** akuntansi (`acc_audit`, hanya dapat ditambah, tidak pernah dipangkas) mencatat siapa melakukan apa dan kapan. | Dokumentasi prosedur (Verfahrensdokumentation) menjadi tanggung jawab perusahaan sendiri. |
| Kelengkapan dan keteraturan | Nomor urut tanpa celah; jurnal dapat diekspor sebagai CSV. | |
| Arsip dokumen (Belegarchiv) | Bukti transaksi diarsipkan begitu tiba (unggahan, foto ponsel, email yang diteruskan) dengan **hash SHA-256**, ditulis satu kali, tidak pernah ditimpa atau dihapus. `GET /api/accounting/documents/:id/verify` menghitung ulang hash file di disk. Duplikat persis (hash yang sama) dikenali. | Masa penyimpanan dan penghapusan setelahnya tidak diotomatiskan. Penghapusan data pribadi suatu *kontak* hanya menghapus tautan ke kontak tersebut; entri tetap ada (kewajiban penyimpanan). |
| Penutupan periode (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` mengunci semua bulan hingga dan termasuk bulan tersebut. Penguncian **tidak dapat diurungkan**; tidak ada pencatatan (bahkan jurnal pembalik) yang diterima dalam bulan yang dikunci – koreksi masuk ke periode berjalan. | |
| Ketepatan waktu | Tanggal jurnal pada pencatatan otomatis mengikuti dokumen (tanggal faktur, tanggal pembayaran, tanggal bank); sistem mencatat kapan entri dibuat. | |

<a id="set-up"></a>
### Penyiapan

*Akuntansi → Pengaturan* (atau `POST /api/accounting/setup {standard: "skr03"|"skr04"}`): bagan akun (SKR03 atau SKR04, pilihan praktis sekitar 150 akun, dapat diperluas), **pemetaan** peran yang dibutuhkan pencatatan otomatis (bank, piutang, utang, pendapatan 19/7/0%, akun PPN, akun kliring Stripe, biaya Stripe, …), apakah perusahaan menggunakan PPN biasa atau aturan usaha kecil (§ 19 UStG), **pemajakan Soll atau Ist** (PPN menurut tanggal faktur atau menurut pembayaran), bulan pertama tahun buku, dan nomor DATEV (nomor konsultan dan nomor klien, panjang nomor akun). Tidak ada yang dicatat sebelum area ini disiapkan untuk subakun.

<a id="receipts-inbox-belege"></a>
### Penerimaan bukti transaksi (Belege)

1. **Memasukkan bukti transaksi:** unggah (PDF, PNG/JPEG/WebP/HEIC, faktur XML; 8 MB), foto ponsel lewat API seluler, atau **teruskan lewat email** – layanan penerusan email (Cloudflare Email Workers, Make, Zapier, n8n …) mengirim lampiran sebagai JSON ke `POST /hooks/<sub-account>/receipts?key=…`. Kuncinya ditampilkan di *Pengaturan → Penerimaan bukti transaksi* dan dapat diperbarui; kunci disimpan tersegel. Daftar pengirim yang diizinkan dapat membatasi siapa yang boleh mengirim.
2. **Membacanya:**
   - **XRechnung / ZUGFeRD (CII) / UBL** dibaca *persis* dari XML (juga dari XML yang tertanam dalam PDF ZUGFeRD) – pemasok, nomor, tanggal, neto/PPN/bruto per tarif, jatuh tempo, IBAN – dengan parser XML kecil yang aman (tanpa entitas, tanpa referensi eksternal).
   - Selain itu, **AI** membaca PDF dan foto jika subakun memiliki koneksi AI yang modelnya mendukung pengenalan gambar (*Pengaturan → AI*, Anthropic atau OpenAI). Hasilnya diperlakukan sebagai **data yang tidak tepercaya**: setiap bidang divalidasi (tanggal, jumlah, tarif 0/7/19, neto + PPN = bruto), nilai yang tidak masuk akal dibuang, dan bukti transaksi selalu menunggu pemeriksaan seseorang di *Perlu diperiksa*.
   - Tanpa koneksi yang mendukung pengenalan gambar, bidang diisi **secara manual**; selain itu tidak ada yang berubah.
   - Sistem menyarankan **akun beban** berdasarkan pemasok (dipelajari dari bukti transaksi sebelumnya dari pemasok yang sama) atau kata kunci (bahan bakar, perangkat lunak, telepon, perjalanan …).
3. **Memeriksa dan mencatat:** pemasok, tanggal, jumlah per tarif PPN, akun, dibayar atau belum dibayar (utang). Pencatatan membuat entri jurnal (beban, PPN masukan, bank atau utang) yang tertaut ke dokumen terarsip. Pembelian dengan reverse charge (§ 13b) memakai kode penanda `rc19` (jumlahnya neto; sistem mencatat pajak yang dihitung sendiri dan PPN masukan yang sesuai).

<a id="tax-codes"></a>
### Kode pajak

| Kode | Arti | SPT Masa PPN (Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Pendapatan dengan PPN 19% / 7% | 81 / 86 (dasar) | 3 / 2 |
| `ust0` | Pendapatan bebas pajak | – | – |
| `ust_ig` | Penyerahan intra-Uni Eropa (bebas pajak) | 41 | – |
| `ust_export` | Ekspor (bebas pajak) | 43 | – |
| `ust_rc` | Reverse charge, pajak terutang oleh penerima | 21 | – |
| `kl` | Usaha kecil (§ 19), tanpa PPN | – | – |
| `vst19` / `vst7` | PPN masukan 19% / 7% | 66 | 9 / 8 |
| `vst0` | Beban tanpa PPN masukan | – | – |
| `rc19` | Pembelian § 13b, 19% dihitung sendiri | 46 / 47 (dasar / pajak), PPN masukan 67 | 94 |

Satu pencatatan memiliki satu akun debit, satu akun kredit, jumlah (bruto; untuk `rc19` neto), dan kode pajak, lalu dijabarkan menjadi **baris yang seimbang** (total debit selalu sama dengan total kredit untuk setiap entri – diperiksa dalam kode dan sekali lagi sebelum commit). Pembulatan dilakukan ke sen penuh, dengan setengah dibulatkan menjauhi nol.

<a id="auto-posting"></a>
### Pencatatan otomatis

Jika *Pengaturan → Catat otomatis* aktif (setiap bagian terpisah), HyperLevel mencatat sendiri:

- **Faktur** saat diterbitkan (terkirim / belum dibayar): piutang terhadap pendapatan dan PPN keluaran per tarif (19/7/0%); faktur usaha kecil tanpa PPN; faktur reverse charge, intra-Uni Eropa, ekspor, dan bebas pajak pada akun pendapatannya masing-masing (menurut perlakuan pajak faktur). Hanya faktur yang sudah difinalisasi – draf tidak pernah dicatat. Faktur yang dibatalkan dibalik oleh **faktur pembatalan** (Stornorechnung), dan **nota kredit** (Gutschrift) dicatat terbalik dengan nomor asli sebagai referensi; pada faktur akhir, faktur termin yang sudah diperhitungkan dikurangkan ([invoicing.md](invoicing.md)).
- **Pembayaran** (ditandai dibayar, pembayaran sebagian, checkout Stripe) pada tanggal pembayaran: bank (atau akun kliring Stripe) terhadap piutang. Pencatatan ini idempoten: setiap sumber memiliki kunci (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …), sehingga percobaan ulang atau proses yang dimulai dua kali tidak pernah mencatat dua kali, dan saldo dicocokkan dengan buku besar.
- **Stripe:** pembayaran kartu masuk ke **akun kliring** (1360 / 1460); pencairan mencatat kliring → bank dan biaya (dibaca dari transaksi saldo) ke akun biaya; pengembalian dana dicatat balik. Ini memerlukan webhook Stripe dari modul Stripe (`payout.paid`, `charge.refunded` …) – tanpa kredensial tambahan.
- Proses berkala di latar belakang menjadi jaring pengaman untuk apa pun yang terlewat selagi server mati.
- **Berdampingan dengan Norman:** faktur yang sudah ditautkan dengan Norman (lencana di daftar faktur) dicatat di pihak Norman jika Anda memakai keduanya. Aktifkan *Lewati faktur yang tertaut dengan Norman* (`autopost.skip_linked`) agar faktur itu tidak dicatat dua kali di sini.

`POST /api/accounting/autopost/run` menjalankan pencatatan susulan secara manual.

<a id="bank-import-and-matching"></a>
### Impor bank dan pencocokan

*Bank → Impor*: **CSV** (ekspor bank Jerman yang umum: deteksi header, pemisah `;` atau `,`, format tanggal dan jumlah dengan koma desimal, kolom debit/kredit atau jumlah bertanda, UTF-8 dan Windows-1252) dan **CAMT.053** (XML, rekening koran dari bank ke nasabah). Setiap baris mendapat kunci deduplikasi (tanggal, jumlah, teks, pihak lawan), sehingga mengimpor file yang sama lagi tidak menambahkan apa pun.

*Bank → Hubungkan rekening bank* (sinkronisasi bank): transaksi yang sudah dibukukan pada rekening bisnis masuk dengan sendirinya lewat **Enable Banking** – penyedia akses PSD2 berlisensi yang menjangkau hampir semua bank dan Sparkasse di Jerman. Hanya baca: saldo dan transaksi yang sudah dibukukan, tanpa pembayaran. Agensi mendaftarkan satu aplikasi Enable Banking sekali saja (*Akses agensi*: ID aplikasi + kunci privat RSA, disimpan tersegel; URL redirect `…/oauth/bank/enablebanking/callback` dimasukkan di Enable Banking). Orang dengan izin “Pengaturan” lalu memilih bank, masuk di bank itu sendiri (HyperLevel tidak pernah melihat kata sandi bank), dan persetujuannya berlaku hingga 180 hari – kartu memperingatkan 14 hari sebelum berakhir dan menawarkan “Hubungkan ulang”. Sinkronisasi pertama dimulai pada hari setelah baris terakhir yang sudah diimpor dari file rekening koran untuk rekening tersebut (jika tidak ada, 90 hari ke belakang), sehingga impor file dan sinkronisasi tidak menghasilkan data ganda; baris yang membawa referensi dari bank sendiri diberi kunci IBAN + referensi. Setelah itu, tugas latar belakang membaca setiap koneksi kira-kira setiap 8 jam (menurut PSD2, bank mengizinkan empat pembacaan tanpa kehadiran per hari); “Ambil sekarang” mengirimkan IP dan browser orang tersebut, sehingga dianggap sebagai pembacaan dengan kehadiran pemilik rekening. Baris baru langsung dicocokkan dengan faktur dan bukti transaksi yang belum dibayar; transaksi tertunda (belum dibukukan) dilewati. “Putuskan” mengakhiri persetujuan di bank; baris yang sudah diambil tetap ada. Server: `server/services/bank-sync.ts` (klien, pemetaan), `server/modules/accounting-bank-sync.ts` (rute, tugas).

Untuk setiap baris, pencocokan mengusulkan faktur yang belum dibayar (uang masuk) atau bukti transaksi yang belum dibayar (uang keluar) dengan skor dari nomor faktur dalam keperluan transfer (60), jumlah (35), dan nama pihak lawan (15); mulai 50 poin baris itu menjadi kandidat, dan satu kandidat yang jelas langsung dipilih lebih dulu. **Tidak ada yang dicatat tanpa klik** (*Konfirmasi*): konfirmasi mencatat pembayaran pada **tanggal bank** (pembayaran sebagian diperbolehkan), `book` mencatat baris ke akun pilihan Anda (biaya, bunga, pribadi), `ignore` menyembunyikannya. Semuanya dapat direset sampai periode dikunci.

<a id="reports"></a>
### Laporan

Semua laporan dihitung dari buku besar dan merupakan pratinjau untuk konsultan pajak.

- **Laba rugi basis kas (EÜR)** (menurut arus masuk/keluar): penerimaan dan pengeluaran usaha per grup, PPN yang diterima dan dibayar, PPN yang dibayar ke kantor pajak, penyusutan aset yang ditampilkan sebagai pembelian aset, laba. Pencatatan secara kredit dihitung saat pelunasannya dicatat (proporsional untuk pembayaran sebagian); pajak reverse charge saling meniadakan.
- **Neraca saldo (SuSa)** (Summen- und Saldenliste) dan **Laporan manajemen (BWA)** menurut grup; akun neraca dibawa dari tahun ke tahun, akun laba rugi dimulai dari nol pada setiap tahun buku.
- **SPT Masa PPN (USt):** kode **81, 86, 41, 43, 21, 46/47, 66, 67** dan jumlah yang harus dibayar, untuk satu bulan, kuartal, atau tahun, menurut tanggal faktur (Soll) atau menurut pembayaran (Ist). *Hanya persiapan – tanpa ELSTER.*
- **Pos terbuka** (piutang dan utang) dengan umur dan jumlah hari lewat jatuh tempo, per tanggal tertentu.
- **Jurnal** sebagai CSV (titik koma, UTF-8 dengan BOM, formula dinetralkan).

<a id="datev-export-buchungsstapel-extf"></a>
### Ekspor DATEV (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` menampilkan apa yang akan diekspor; `GET /api/accounting/datev/export?from=&to=` mengunduh filenya. Berikut formatnya, agar konsultan Anda tahu apa yang akan diterima:

- **EXTF**, versi header **700**, kategori data **21** (Buchungsstapel), versi format **13**; baris header memiliki 31 bidang (nama format, nomor konsultan dan nomor klien, awal tahun buku, panjang nomor akun, rentang tanggal, nama, mata uang EUR …), baris kedua berisi **125 judul kolom** dari versi tersebut, lalu satu baris per pencatatan.
- **Pengodean: Windows-1252** (“ANSI” menurut DATEV), tanpa byte-order mark, akhir baris **CR LF**, `;` sebagai pemisah, teks dalam tanda kutip ganda (tanda kutip di dalamnya digandakan), jumlah dengan koma desimal dan tanpa pemisah ribuan. Karakter yang tidak ada dalam Windows-1252 diganti dengan `?`.
- Kolom yang digunakan: *Umsatz* (bruto), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (nomor dokumen, dibatasi pada karakter yang diizinkan DATEV), *Buchungstext* (60 karakter), *Beleglink* (`BEDI "<GUID>"`, lihat dokumen di bawah), *Festschreibung* (0), *Fälligkeit*. Semua kolom lain tetap ada dan kosong.
- **Pajak:** jumlah diekspor secara **bruto** dan pajaknya dibawa oleh **BU-Schlüssel** (atau oleh akun, jika itu akun otomatis – ekspor memeriksa agar akun dengan fungsi otomatis tidak juga mendapat kunci BU). DATEV memisahkan pajaknya sendiri, jadi tidak ada baris PPN terpisah yang diekspor.
- **Dokumen:** `GET /api/accounting/datev/documents?from=&to=` adalah ZIP (hanya disimpan, tanpa kompresi) untuk **DATEV Belegtransfer / DATEV Unternehmen online** dengan
  - `document.xml` dalam format DATEV *Document v06.0* (namespace `http://xml.datev.de/bedi/tps/document/v06.0`): header dengan tanggal, nomor konsultan dan nomor klien (jika sesuai skema), serta nama perusahaan; satu `document` per file dengan **GUID**, `type="1"` (**Rechnungseingang** – bukti transaksi yang sudah dicatat) atau `type="2"` (**Rechnungsausgang** – faktur dan nota kredit yang dicatat dari modul faktur), `processID="1"` (*buchungsrelevant*; `&process=archive` menghasilkan `2`, hanya arsip), keterangan singkat dan kata kunci, serta file sebagai `extension xsi:type="File"`;
  - file-filenya: bukti transaksi asli, dan untuk faktur **PDF terarsip yang pertama** (yang dikirim – ZUGFeRD atau biasa) atau, jika tidak ada yang diarsipkan, PDF yang baru dibuat;
  - `index.csv` (entri, tanggal, nomor dokumen, mitra, jumlah, file, SHA-256 dengan pemeriksaan, Rechnungseingang/-ausgang, GUID) – `&index=0` meniadakannya jika Belegtransfer hanya boleh melihat `document.xml` dan file-filenya.
- **Beleglink:** baris EXTF dari entri yang memiliki dokumen membawa `BEDI "<GUID>"` di kolom *Beleglink*, dengan GUID yang sama seperti dokumen itu dalam `document.xml`. GUID diturunkan dari subakun dan dokumen, sehingga Buchungsstapel dan ZIP dokumen selalu cocok, kapan pun dan dalam urutan apa pun keduanya diekspor. Pembayaran tidak membawa tautan (dokumennya adalah faktur). `&beleglink=0` pada ekspor membiarkan kolom itu kosong (jika dokumen tidak dikirim ke DATEV). Impor dokumen lebih dulu, baru kemudian Buchungsstapel, agar DATEV dapat menemukan tautannya.
- **Batasan ekspor dokumen:** tidak divalidasi terhadap XSD DATEV dalam rangkaian pengujian (formatnya mengikuti skema yang dipublikasikan DATEV), paling banyak 4.999 dokumen per ZIP (pilih periode yang lebih pendek), tanpa file data buku besar (`accountsReceivableLedger`/`accountsPayableLedger`) dan tanpa folder repositori; dokumen dari entri manual tanpa bukti transaksi tidak disertakan.
- Tidak tercakup: pusat biaya, diskon bayar cepat (Skonto), uang muka, kasus khusus DATEV Rechnungswesen, format buku besar XML dari antarmuka XML DATEV.
- **Harap uji impor bersama konsultan Anda sebelum mengandalkannya.** Formatnya mengikuti deskripsi yang dipublikasikan DATEV; ekspor ini tidak bersertifikat DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Inventaris dan pembelian

*Inventaris & pembelian*: tab Stok · Pergerakan · Lokasi penyimpanan · Stok opname · Pesanan pembelian · Penilaian · Pengaturan.

- **Item** memiliki SKU (unik per subakun), nama, satuan, **EAN** (divalidasi: digit pemeriksa EAN-8/13, UPC-A, GTIN-14), **varian** opsional (suatu item dapat memiliki item utama), tautan ke **produk** dari modul Produk, stok minimum, kuantitas pemesanan ulang, dan pemasok (kontak CRM beserta nomor item di pemasok). Item yang memiliki riwayat hanya dapat dinonaktifkan.
- **Lokasi** (lokasi penyimpanan); satu lokasi default (“Hauptlager”). Lokasi yang masih memiliki stok tidak dapat dinonaktifkan.
- **Pergerakan:** barang masuk (dengan harga satuan), barang keluar, pemindahan antarlokasi, koreksi (juga negatif). Log pergerakan hanya dapat ditambah dan menyimpan harga rata-rata bergerak setelah setiap pergerakan (sehingga penilaian dapat dihitung **per tanggal mana pun**). Stok negatif ditolak kecuali *Izinkan stok negatif* aktif.
- **Barang keluar otomatis:** saat faktur **dibayar** (default), **dikirim**, atau tidak pernah (*Pengaturan → Barang keluar otomatis*), stok dari baris faktur dikeluarkan. Baris dicocokkan dengan item melalui SKU dalam teksnya (`[SKU-123]` atau seluruh nama), produk yang tertaut, atau nama item; kecocokan yang ambigu dilewati, tidak pernah ditebak. `POST /api/inventory/issue-from-invoice/:id` menjalankannya secara manual; stok untuk setiap faktur hanya dikeluarkan satu kali. **Pesanan toko online** yang sudah dibayar selalu mengeluarkan barangnya (SKU varian tercantum pada baris faktur) – varian dan stok toko adalah item-item ini ([store.md](store.md#products-variants-and-stock)).
- **Stok minimum:** saat stok turun hingga atau di bawah minimum, event `stock.low` dipicu **satu kali per penurunan** (pemicu alur kerja, dengan kontak pemasok), dan pengguna dengan area *Inventaris & pembelian* mendapat notifikasi push. Menaikkan minimum atau mengisi ulang stok mengaktifkannya kembali.
- **Stok opname (Inventur):** penghitungan mencantumkan kuantitas menurut sistem (dibekukan saat dimulai); masukkan hasil hitungan Anda; saat diselesaikan, **selisihnya** dicatat sebagai pergerakan koreksi.
- **Pesanan pembelian:** draf → dipesan (opsional dikirim lewat email ke kontak pemasok) → diterima sebagian → diterima. Penerimaan mencatat barang masuk dengan harga satuan dari pesanan dan memicu `purchase_order.received`.
- **Penilaian:** nilai stok dengan harga rata-rata bergerak, per item dan lokasi, per hari ini atau tanggal mana pun di masa lalu (tanggal acuan berakhir pada tengah malam di zona waktu subakun); ekspor CSV.

<a id="3-hr-basics"></a>
## 3. Dasar-dasar SDM

*SDM* – tab untuk staf SDM: Karyawan · Ketidakhadiran · Kalender · Saldo cuti · Waktu kerja · Daftar periksa · Hari libur · Pengaturan; ditambah **Area saya** untuk setiap karyawan.

- **Karyawan** dapat berupa login HyperLevel atau orang tanpa login sama sekali. Data kontrak: nomor (P-001 …), nama, data kontak, posisi, departemen, atasan (sebuah login), jenis kerja (penuh waktu, paruh waktu, minijob, magang, freelance), tanggal masuk/keluar, masa percobaan, masa pemberitahuan, jam kerja per minggu, **hari kerja** (mis. Senin–Kamis), hari cuti per tahun, **negara bagian** untuk hari libur, catatan internal (hanya SDM). Kontak CRM dapat ditautkan agar alur kerja dapat menjangkau orang tersebut. Penghapusan hanya dapat dilakukan untuk orang yang sudah keluar, oleh mereka yang boleh melihat data sensitif; masa penyimpanan dokumen penggajian (Lohnunterlagen, 6–10 tahun) menjadi tanggung jawab pemberi kerja.
- **Bidang sensitif** disimpan dalam satu blok tersegel (AES-256-GCM, penanganan kunci sama seperti rahasia lainnya) dan memerlukan gerbang kedua yang dijelaskan di atas. **Dokumen** (kontrak, surat keterangan, slip gaji …, 8 MB, PDF/gambar/teks/Office) memiliki visibilitas: *hanya SDM*, *Karyawan dapat melihatnya*, atau *rahasia*.
- **Ketidakhadiran:** jenisnya **cuti**, **laporan sakit**, dan **lainnya** (dengan keterangan seperti cuti khusus). Hari kerja dihitung dari hari kerja karyawan, **hari libur negara bagian**, dan setengah hari (awal dan/atau akhir). Pengajuan diperiksa: tidak sebelum awal atau setelah akhir hubungan kerja, tidak tumpang tindih (dua kali setengah hari pada satu hari diperbolehkan), **saldo** cuti mencukupi (per tahun kalender, juga melewati pergantian tahun), dan karyawan tidak dapat mengajukan cuti untuk tanggal yang sudah lewat. **Laporan sakit** mencatat bahwa seseorang tidak hadir – **tidak pernah alasannya** (data kesehatan): tidak ada alasan yang disimpan; penanda opsional menyatakan bahwa ada surat dokter. Laporan sakit disetujui otomatis jika *Pengaturan → Laporan sakit tidak perlu disetujui* aktif. Cuti dan ketidakhadiran lain melalui **pengajuan → persetujuan** oleh SDM atau atasan karyawan; **tidak seorang pun menyetujui pengajuannya sendiri** (kecuali admin agensi – tidak ada yang di atas mereka). SDM dapat mencatat ketidakhadiran yang langsung disetujui, atau dengan sengaja melampaui saldo (`force`).
- **Kalender tim:** SDM melihat setiap jenis dan status; rekan kerja melihat ketidakhadiran yang disetujui sebagai “Cuti” atau hanya “tidak hadir” (sakit tidak pernah ditampilkan sebagai sakit) serta pengajuan mereka sendiri.
- **Perhitungan cuti** (`server/services/hr-leave.ts`, fungsi murni, teruji):
  - *Hari libur:* hari libur berdasarkan Paskah (Jumat Agung, Senin Paskah, Kenaikan Yesus Kristus, Senin Pentakosta, Corpus Christi) dan hari libur tetap per negara bagian (Bundesland), termasuk Epifani (BW, BY, ST), Hari Perempuan (BE, MV sejak 2023), Hari Reformasi, Hari Semua Orang Kudus, Hari Pertobatan (SN), Hari Anak Sedunia (TH), dan hari libur satu kali di Berlin. Hari libur lokal yang hanya berlaku di sebagian wilayah suatu negara bagian (mis. Mariä Himmelfahrt di Bayern, Festival Perdamaian Augsburg) **tidak** termasuk.
  - *Hak cuti:* seluruh hari cuti tahunan untuk satu tahun penuh; pada tahun masuk atau keluar **1/12 per bulan penuh masa kerja**, pecahan minimal setengah hari dibulatkan ke atas, pecahan yang lebih kecil dipertahankan (§ 5 BUrlG).
  - *Saldo:* hak cuti + sisa cuti yang dibawa + koreksi − cuti yang disetujui; cuti yang diajukan berstatus *menunggu* dan mengurangi yang *tersedia*. **Sisa cuti yang dibawa** diisi per tahun (sistem menyarankan sisa yang belum dipakai dari tahun sebelumnya, dibatasi oleh *Maksimum hari yang dapat dibawa*); sisa cuti yang tidak dipakai sampai **tanggal kedaluwarsa** (default 31 Maret, dapat dinonaktifkan) hangus; cuti yang diambil hingga tanggal itu memakai sisa cuti lebih dulu.
- **Daftar periksa:** template standar **onboarding** dan **offboarding** dibuat satu kali per subakun (edit atau ganti); saat daftar dimulai untuk seorang karyawan, tenggatnya ditetapkan dari tanggal masuk (onboarding) atau tanggal keluar (offboarding). Butir menjadi tugas SDM, karyawan, atasan, atau IT; karyawan mencentang butir miliknya sendiri.
- **Ikhtisar waktu kerja:** per karyawan, target jam dalam suatu periode (jam kerja per minggu yang dibagi ke hari kerja, dikurangi hari libur dan ketidakhadiran yang disetujui), hari tidak hadir, dan – jika modul pelacakan waktu terhubung – jam yang tercatat serta selisihnya. Jam tersebut berasal dari pelacakan waktu di perencana proyek (*Pelacakan waktu*), dicocokkan menurut login: entri selesai yang tidak ditolak pada lembar waktu, dihitung per hari dalam zona waktu subakun. Lihat [Hook](#hooks-for-other-modules). SDM sendiri tidak melacak waktu.

<a id="agents-workflows-and-api"></a>
## Agen, alur kerja, dan API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Alat MCP (agen HyperLevel, Claude, Codex)

| Alat | Area | Fungsi |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Entri jurnal, pendapatan, beban, laba/rugi, jenis biaya terbesar, piutang/utang yang belum dibayar untuk suatu periode |
| `ghl_euer_report` | accounting | EÜR untuk satu tahun atau periode |
| `ghl_vat_overview` | accounting | Angka SPT Masa PPN untuk satu bulan/kuartal/tahun |
| `ghl_open_items` | accounting | Piutang atau utang yang belum dibayar |
| `ghl_receipt_status` | accounting | Jumlah dalam penerimaan bukti transaksi dan bukti transaksi terbaru, atau satu bukti transaksi |
| `ghl_stock_levels` | inventory | Stok per item (pencarian, hanya yang menipis) |
| `ghl_low_stock` | inventory | Item yang berada pada atau di bawah minimum |
| `ghl_stock_movement` | inventory | Mencatat barang masuk, barang keluar, atau koreksi (mengubah stok) |
| `ghl_create_absence_request` | personal | Membuat pengajuan ketidakhadiran untuk seorang karyawan (menurut ID atau email) – tidak pernah menyetujui, tidak pernah melewati pemeriksaan, tidak pernah melihat bidang sensitif |

Alat-alat ini berjalan melalui rute biasa, sehingga izin, isolasi, dan log audit yang sama berlaku; semuanya berada dalam grup alat *Back office*.

<a id="workflow-triggers"></a>
### Pemicu alur kerja

| Pemicu | Dipicu saat | Data event |
| --- | --- | --- |
| `stock.low` | stok turun hingga atau di bawah minimum (satu kali per penurunan) | `contactId` (pemasok), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | pesanan pembelian diterima seluruhnya | ID dan nomor pesanan, pemasok |
| `receipt.received` | bukti transaksi tiba (unggahan, foto, email) | `receiptId`, `source`, `file` |
| `receipt.booked` | bukti transaksi dicatat | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | ketidakhadiran diajukan atau dicatat | `contactId` (tertaut atau menurut email), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | disetujui (juga laporan sakit yang dikonfirmasi otomatis) | sama |
| `absence.rejected` | ditolak | sama |

Alur kerja memerlukan kontak sebagai sasaran eksekusinya; jika event tidak memilikinya (karyawan tanpa kontak CRM atau tanpa kecocokan email), alur kerja tidak dimulai. Notifikasi push dikirim ke pemberi persetujuan (pengajuan), karyawan (keputusan), dan pengguna area *Inventaris & pembelian* (stok menipis).

<a id="api-overview"></a>
### Ikhtisar API

Semua rute adalah rute subakun (`x-location-id` atau kunci API) dan tercantum dalam `docs/api.md`. Singkatnya:

- `/api/accounting/…` – `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` – `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` – `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` – data milik pemanggil sendiri: `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` – penerimaan bukti transaksi publik (JSON, hingga 24 MB dan 10 lampiran per panggilan, dilindungi kunci)

<a id="mobile-api"></a>
### API seluler

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) dan `GET /api/mobile/stock/low` – penerus tipis ke rute di atas dengan area dan pemeriksaan yang sama (didokumentasikan dalam `docs/api.md` → Mobile-App). Token perangkat tidak pernah menjangkau `/api/hr`, sehingga bidang sensitif tetap tertutup di ponsel.

<a id="hooks-for-other-modules"></a>
## Hook untuk modul lain

- `app.services.stripeEvents: ((app, event) => void)[]` – modul Stripe memanggilnya untuk event yang tidak ditanganinya sendiri; akuntansi memakainya untuk pencairan, biaya, dan pengembalian dana.
- `app.services.accounting` – dipakai oleh sisi faktur (dan pengujian) untuk memicu pencatatan susulan; `app.services.accountingPending` / `accountingFlush` memungkinkan pengujian dan proses penghentian server menunggu pekerjaan latar belakang.
- **Pelacakan waktu (perencana proyek) ↔ SDM**, kedua arah berupa service hook biasa, sehingga masing-masing sisi dapat diganti:
  - SDM **menawarkan** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (ketidakhadiran yang disetujui dan hari libur di negara bagian orang tersebut, `value` 1 atau 0.5) dan `app.services.absences.targetHours(locationId, userId, from, to)` → jam, atau `null` jika login tersebut bukan karyawan.
  - SDM **memakai** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (sinkron atau promise). Jika tidak ada modul yang menyediakannya, ikhtisar waktu kerja hanya menampilkan target jam dan ketidakhadiran (`tracking_connected: false`).
  - `modules/backoffice-time.ts` adalah penghubung untuk perencana: modul ini mendaftarkan `workingTimeProvider` dari `pm_time_entries` (hanya baca, hanya total per login – tidak ada catatan, tugas, atau proyek yang keluar dari sana) jika tabel itu ada dan belum ada modul lain yang mendaftarkan penyedia lebih dulu.
- `app.services.hrBalance(locationId, employeeId, year)` – saldo cuti; `app.services.hrHolidays(year, state)` – hari libur.
- `app.services.privacyErase`: akuntansi, inventaris, dan SDM mendaftarkan hook yang **melepas tautan** kontak yang dihapus alih-alih menghapus data yang wajib disimpan.

<a id="self-hosting-checklist"></a>
## Daftar periksa self-hosting

Tidak ada paket baru dan tidak ada variabel lingkungan baru. Per subakun:

1. **Akuntansi → Pengaturan:** pilih SKR03/SKR04, periksa pemetaan, mode PPN, Soll/Ist, awal tahun buku; masukkan nomor konsultan dan nomor klien jika konsultan memakai DATEV; tentukan apakah faktur yang tertaut dengan Norman dilewati.
2. **Penerimaan bukti transaksi (opsional):** arahkan layanan penerusan email ke URL yang ditampilkan di *Pengaturan → Penerimaan bukti transaksi* (`/hooks/<sub-account>/receipts?key=…`, JSON dengan `from`, `subject`, dan `attachments: [{ filename, content_type, content (base64) }]` – hingga 10 per email). Rahasiakan kuncinya; perbarui jika bocor; tambahkan pengirim yang diizinkan.
3. **Pembacaan AI (opsional):** tambahkan koneksi AI dengan model yang mendukung pengenalan gambar (Anthropic atau OpenAI) di *Pengaturan → AI*. Tanpa itu, bukti transaksi diisi secara manual. Bukti transaksi asli meninggalkan server Anda menuju penyedia tersebut – sebutkan hal ini dalam pemberitahuan privasi Anda.
4. **Stripe (opsional):** webhook Stripe yang sudah ada sudah cukup; pastikan webhook itu juga mengirimkan `payout.paid` dan `charge.refunded` untuk pencatatan akun kliring.
5. **Izin:** berikan `accounting` kepada petugas pembukuan, `inventory` kepada staf gudang, `personal` kepada staf SDM (secara eksplisit), dan – untuk segelintir orang yang boleh melihat gaji – daftarkan mereka di *SDM → Pengaturan*. Tautkan karyawan dengan login mereka agar dapat mengajukan ketidakhadiran.
6. **Cadangan:** buku besar, arsip dokumen (`<data dir>/acc-docs`), dan dokumen SDM (`<data dir>/hr-docs`) termasuk yang harus dicadangkan; cadangan basis data dari platform mencakup tabel, bukan file.
7. **Hari libur:** atur negara bagian default per subakun, dan per karyawan jika berbeda.

<a id="not-included"></a>
## Tidak termasuk

Pengiriman ELSTER, kepatuhan GoBD bersertifikat, FinTS/EBICS (sinkronisasi bank memakai PSD2 lewat Enable Banking, hanya baca), penggajian (Lohnabrechnung), pelacakan waktu, XML buku besar DATEV (Rechnungsdaten) dan akuntansi biaya, pencatatan multimata uang (bidang mata uang ada, nilainya dalam EUR), jadwal penyusutan (aset dicatat sebagai pembelian), serta hari libur lokal di bawah tingkat negara bagian.
