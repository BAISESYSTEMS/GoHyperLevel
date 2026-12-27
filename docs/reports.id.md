[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · [Français](reports.fr.md) · [Português](reports.pt.md) · [Italiano](reports.it.md) · [Türkçe](reports.tr.md) · **Bahasa Indonesia** · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Laporan & dasbor

Analisis Anda sendiri di semua area – seperti pelaporan HubSpot: laporan yang dirakit bebas, beberapa dasbor dengan grid yang dapat diseret dan diubah ukurannya, template, berbagi, mode TV, dan email berkala. Menu **Laporan** (tepat di bawah *Dasbor*; dari dasbor juga lewat **Dasbor kustom**). Tidak memerlukan kredensial maupun paket tambahan – aplikasi menggambar semua grafik sendiri.

<a id="creating-a-report"></a>
## Membuat laporan

**Laporan → Buat laporan** (atau **+ Laporan**). Anda mengatur di sebelah kiri, dan pratinjau di sebelah kanan langsung menampilkan hasilnya.

1. Pilih **sumber data** (lihat tabel di bawah).
2. **Tampilan**: Angka (dengan perbandingan terhadap periode sebelumnya), Garis, Area, Kolom, Bertumpuk, Batang, Lingkaran, Donat, Funnel (mis. tahap pipeline), Heatmap (mis. hari dalam minggu × waktu dalam sehari), Tabel (dapat diurutkan dengan mengklik kolom). Saat Anda beralih, pembuat laporan mengatur pengelompokan yang sesuai (Garis → menurut tanggal, Heatmap → hari dalam minggu dan jam, Funnel → tahap).
3. **Metrik** (hingga 6): Jumlah, metrik terhitung dari sumber (win rate, proyeksi pendapatan berbobot, MRR, tingkat tidak hadir …), total/rata-rata/min./maks. dari bidang angka, “Hitung unik”. Grafik menampilkan metrik pertama (atau semuanya dengan satuan yang sama), tabel menampilkan semuanya.
4. **Kelompokkan menurut** (hingga 2): bidang apa pun; bidang tanggal menurut hari, minggu, bulan, kuartal, tahun, hari dalam minggu, atau waktu dalam sehari – selalu dalam zona waktu subakun. Hari/minggu kosong ditampilkan sebagai 0. Dengan dua pengelompokan, yang kedua menjadi seri (bertumpuk); lebih dari 8 seri digabungkan menjadi “Lainnya”.
5. **Filter** (hingga 20): adalah / bukan / salah satu dari / mengandung / diawali dengan / kosong; untuk angka lebih besar/lebih kecil/antara; untuk tanggal dalam periode (mis. “30 hari terakhir”) / sebelum / sesudah; ya/tidak; “memiliki tag”.
6. **Periode**: bidang tanggal mana (mis. *Dibuat pada*, *Menang pada*, *Dibayar pada*) dan periode mana: Hari ini, Kemarin, Minggu ini/lalu, 7/30/90/365 hari terakhir, Bulan ini/lalu, Kuartal ini/lalu, Tahun ini/lalu, 12 bulan terakhir, Sepanjang waktu, atau dari–sampai. **Bandingkan dengan periode sebelumnya** menempatkan periode sebelumnya sebagai pembanding setiap nilai; “Bulan ini” (sampai hari ini) dibandingkan dengan hari-hari yang sama pada bulan sebelumnya, “30 hari terakhir” dengan 30 hari sebelumnya. **Pertahankan periode ini di dasbor** membuat laporan tidak bergantung pada periode dasbor (mis. “Nilai pipeline terbuka” di seluruh data).
7. **Subakun**: “Hanya subakun ini” atau “Semua subakun saya (agensi)” (tampilan agensi; setiap sumber memiliki grup *Subakun* untuk ini).
8. **Maksimal (top N)**: hanya N grup terbesar.

Di bagian atas: beralih antara **Tabel/Grafik**, **CSV** (untuk Excel: titik koma, koma desimal), **Ke dasbor** (yang sudah ada atau baru), **Simpan ke pustaka** (nama, deskripsi, terlihat hanya oleh saya / tim subakun ini / semua admin). Laporan yang disimpan ada di bawah **Pustaka**; laporan orang lain dapat disimpan sebagai salinan.

<a id="data-sources"></a>
### Sumber data

| Sumber | Isi | Contoh |
| --- | --- | --- |
| Kontak | Sumber, Pemilik, Kota, Tag, “Memiliki peluang”, “Adalah pelanggan”, sumber pertama/terakhir (atribusi) | Prospek per sumber, Prospek → deal |
| Peluang | Pipeline, Tahap, Status, Nilai, Mata uang, Nilai terbobot, Probabilitas, Alasan kalah, Perkiraan closing (juga “terlambat”), Dibuat/Menang/Kalah/Ditutup pada, Hari hingga closing, bidang kontak | Nilai pipeline per tahap, win rate, proyeksi pendapatan (juga per bulan closing), alasan kalah, kecepatan deal |
| Tugas | Pemilik, belum selesai/selesai, terlambat, jatuh tempo/selesai pada | Tugas per pengguna, tingkat penyelesaian |
| Janji temu | Kalender, Status, Asal, Durasi, Jeda minimum | Tingkat tidak hadir, tingkat kehadiran, tingkat pembatalan |
| Pesan | Saluran, Arah, Status, Dikirim oleh, dibuka/diklik (hanya manusia), dibuka oleh mesin | Pesan per saluran, tingkat buka |
| Percakapan | belum dibaca, berbintang, dimulai pada | percakapan baru per minggu |
| Panggilan | Arah, Status, dijawab, Anggota tim, Durasi | Panggilan per pengguna, tingkat jawab, menit panggilan |
| Faktur & pembayaran | Jenis, Status, lewat jatuh tempo (mulai hari setelah tanggal jatuh tempo, dalam zona waktu subakun), Faktur langganan, bruto/neto/pajak, pelanggan | pendapatan terbayar, jumlah belum dibayar/lewat jatuh tempo |
| Pendapatan per produk | Item faktur dengan kuantitas dan pendapatan neto | Pendapatan per produk |
| Langganan (MRR) | faktur berulang yang dikonversi ke bulanan | MRR, ARR, MRR per interval |
| Kampanye | Penerima per kampanye | terkirim, tingkat buka/klik (hanya manusia; Apple Mail, proxy, dan pemindai dicantumkan terpisah sebagai “Dibuka/Diklik oleh mesin” – [docs/email-tracking.md](email-tracking.md)) |
| Pengiriman formulir | Formulir, bidang kontak | Pengiriman, konversi ke deal/pelanggan |
| Atribusi (titik sentuh) | Titik sentuh menurut jenis, saluran, sumber, medium, kampanye, funnel | pengunjung unik per saluran |
| Komisi afiliasi | Mitra, program, status, jumlah | Komisi per mitra |
| Pendaftaran kursus | Kursus, status, dimulai/selesai | Tingkat penyelesaian |

Selain itu ada “Perusahaan”, sumber untuk setiap objek kustom beserta propertinya, dan “Skor prospek” ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). Modul lain (mis. tiket) dapat mendaftarkan sumber sendiri, lihat [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Bidang kontak kustom

Bidang kustom kontak (*Pengaturan → Bidang kustom*) tersedia di sumber **Kontak** di bawah **Bidang kustom**: **bidang angka** sebagai metrik (total, rata-rata, min., maks. – mis. “Total anggaran per paket”, juga sebagai blok penyusun dasbor), serta bidang **pilihan**, **ya/tidak**, **tanggal**, dan teks untuk pengelompokan dan penyaringan. Setiap bidang hanya berlaku di subakun tempat bidang itu dibuat; bidang baru atau yang diubah langsung tersedia. Detail teknis: `server/modules/report-custom-fields.ts` (memperluas sumber `contacts` di `app.services.reportSources`, kunci bidang `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilitas tahap (proyeksi berbobot)

**Peluang → Edit pipeline**: di sebelah kanan setiap tahap, probabilitas dalam % bahwa deal dimenangkan di tahap itu. Kosong = otomatis menurut posisi (dengan 4 tahap 20/40/60/80%). Deal yang menang dihitung 100%, yang kalah 0%. **Proyeksi pendapatan (berbobot)** adalah jumlah nilai × probabilitas dari semua deal terbuka. Mulai sekarang aplikasi mencatat tanggal menang dan kalah saat status berubah; deal lama memakai perubahan terakhirnya.

<a id="expected-close-loss-reason-and-currency"></a>
### Perkiraan closing, alasan kalah, dan mata uang

Setiap deal memiliki **tanggal perkiraan closing** opsional, **mata uang** (default EUR) dan – saat diatur ke “Kalah” – **alasan kalah**. Tanggal ini menentukan proyeksi per bulan (dasbor Penjualan: *Proyeksi per bulan perkiraan closing*, template Papan Hidup `forecast_by_close_month`); filter *Closing terlambat* menampilkan deal terbuka yang tanggalnya sudah lewat. Anda memilih alasan dari daftar pipeline (**Peluang → Edit pipeline → Alasan kalah**, satu alasan per baris; kosong = daftar default) atau menulis sendiri. *Deal kalah menurut alasan* (dasbor Penjualan, template papan `lost_reasons`) mengelompokkan menurut `lost_reason` dengan jumlah dan `calc:lost_value`. Jumlah dalam mata uang berbeda **tidak dikonversi**: total di kanban ditampilkan berdampingan per mata uang, dan di laporan pengelompokan `currency` memisahkannya.

Alasan kalah **wajib diisi** saat beralih ke “Kalah” – di antarmuka, lewat API (`lost_reason`), MCP (`ghl_update_opportunity`), hook REST `move_stage`, dan aplikasi seluler. Langkah alur kerja memiliki bidang “Alasan kalah”; jika dibiarkan kosong, “Per Automation” diisikan di sana (aplikasi seluler tanpa isian: “Per App”). Beralih kembali ke Terbuka akan menghapus alasan; deal yang kalah sebelum pembaruan ini tetap dapat diedit tanpa alasan.

<a id="dashboards"></a>
## Dasbor

**Laporan → Dasbor** menampilkan dasbor default Anda (atau yang pertama); di kiri atas Anda beralih antar semua dasbor yang boleh Anda lihat.

- **Baris filter**: periode (berlaku untuk semua widget tanpa periode tetap), subakun atau semua, Pembaruan otomatis (1/5/15/60 menit), *Dengan periode sebelumnya*, muat ulang.
- **Mengedit**: seret widget lewat gagang, ubah ukurannya di sudut kanan bawah (grid 12 kolom, yang lain ikut bergeser), ubah judul langsung, ✕ menghapus. Dengan keyboard: fokus pada gagang, gerakkan dengan tombol panah, ubah ukuran dengan Shift. **+ Widget** mengambil laporan tersimpan atau membuka pembuat laporan; pensil pada widget mengeditnya di pembuat laporan (**Perbarui widget**).
- **Berbagi**: hanya saya, tim subakun ini, atau semua admin. Dasbor yang dibagikan bersifat hanya-baca bagi orang lain, dan setiap orang melihat **hanya angka dari subakun dan area yang dapat mereka akses sendiri**. Di sini juga terdapat **Sebagai dasbor default saya**.
- **Mode TV**: layar penuh untuk layar di kantor, menyegarkan setidaknya setiap menit; Esc atau ✕ mengakhirinya.
- Di ponsel, widget ditumpuk.

<a id="templates"></a>
### Template

**Laporan → Template → Dasbor dari template** membuat dengan satu klik:

- **Penjualan**: nilai pipeline terbuka, proyeksi pendapatan berbobot, win rate, kecepatan deal, nilai pipeline per tahap (funnel), proyeksi per tahap, pendapatan menang per bulan, deal per pemilik.
- **Pemasaran**: prospek baru, prospek → deal, pengiriman formulir, tingkat buka, prospek per sumber, prospek per minggu, performa kampanye, konversi formulir.
- **Pendapatan**: MRR, pendapatan terbayar, faktur belum dibayar dan lewat jatuh tempo, pendapatan per bulan dan produk, faktur belum dibayar per pelanggan, MRR per interval.
- **Aktivitas**: panggilan, pesan keluar, tugas selesai, tingkat jawab, panggilan/pesan/tugas per pengguna, heatmap pesan masuk.
- **Janji temu**: janji temu, tingkat tidak hadir, kehadiran, dan pembatalan, janji temu per kalender dan per minggu, tingkat tidak hadir per kalender, heatmap.

<a id="schedules-report-by-e-mail"></a>
## Jadwal (laporan lewat email)

Di dasbor, **Lewat email**: harian, mingguan (hari dalam minggu), atau bulanan (tanggal 1–28) pada waktu yang dipilih, ke hingga 20 alamat. Email berisi metrik beserta perubahan dari periode sebelumnya dan setiap grafik sebagai tabel dengan batang (tanpa gambar, dapat dibaca di program email apa pun) plus link ke dasbor. Periode default: kemarin / minggu lalu / bulan lalu. Dikirim lewat pengiriman email subakun (**Pengaturan → Email**, SMTP); tanpa SMTP hanya dicatat di log. Angka dihitung dengan izin orang yang membuat jadwal. **Laporan → Jadwal**: pratinjau, kirim sekarang, edit, jeda, hapus; hasil pengiriman terakhir juga ditampilkan di sana.

<a id="security--limits"></a>
## Keamanan & batas

- Setiap kueri dibatasi pada subakun pengguna (admin: semua, login klien: milik sendiri, kunci API subakun: hanya subakun itu); login klien memerlukan izin *Dasbor* dan izin untuk area terkait (mis. *Faktur & produk* untuk sumber pendapatan).
- Paket SaaS: area yang tidak termasuk dalam paket sebuah subakun juga tidak ada di laporannya.
- Semua nilai diteruskan ke database sebagai parameter, nama bidang hanya dari daftar tetap sumber. Paling banyak 1000 grup per laporan, dan kueri dibatalkan setelah 8 detik (“Persempit periode atau filter”).

## API & MCP

REST di bawah `/api/reports/*` (lihat [api.md](api.md)), alat MCP `ghl_run_report` (laporan bebas: sumber, metrik, pengelompokan, filter, periode, perbandingan, tampilan agensi), `ghl_list_dashboards` dan `ghl_get_dashboard` (semua widget beserta angka, opsional dengan periode lain).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
