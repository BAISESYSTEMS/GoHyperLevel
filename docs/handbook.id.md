[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · **Bahasa Indonesia** · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Buku panduan: Mengambil alih perusahaan dengan HyperLevel

Buku panduan ini adalah versi cetak dari panduan lengkap **“Mengambil alih perusahaan”** di **Akademi** (menu *Akademi* di HyperLevel). Dalam 14 bab, buku ini membimbing penerus melalui semua hal yang diperlukan untuk menjalankan perusahaan – mulai dari akses yang aman dan rutinitas harian hingga pengoperasian server. Seluruhnya memerlukan sekitar 5 jam; setiap bab dapat dikerjakan sendiri-sendiri dan dilanjutkan nanti.

> Cara terbaik adalah mengerjakan bab-bab langsung di aplikasi: tur di sana menandai setiap bidang dan tombol, menjelaskannya, lalu menunggu sampai Anda mencobanya. Untuk latihan, Akademi dapat membuat **perusahaan latihan** dengan pelanggan fiktif jika Anda mau – di sana tidak ada yang bisa rusak dan tidak ada yang dikirim.

**Daftar isi**

1. [Akses & keamanan](#bab-1-akses--keamanan) – Kata sandi, autentikasi dua faktor, perangkat, siapa yang punya akses – dan di mana kredensial disimpan (tidak pernah sebagai teks biasa).
2. [Ikhtisar agensi](#bab-2-ikhtisar-agensi) – Proyek dan klien, pengalih proyek, Ctrl+K, dan sesi Claude setiap proyek.
3. [Rutinitas harian](#bab-3-rutinitas-harian) – Putaran 15 menit setiap pagi: kotak masuk (termasuk WhatsApp dan panggilan), tugas, janji temu, pipeline, tiket – dan dasbor Anda sendiri.
4. [Klien & proyek](#bab-4-klien--proyek) – Profil kontak dan perusahaan, objek dan properti kustom, profil proyek, pemantauan situs web, dokumen, dan artefak Claude.
5. [Pemasaran](#bab-5-pemasaran) – Kampanye dengan desainer email, Social Planner, alur kerja, atribusi, afiliasi, iklan, skor prospek, dan laporan pemasaran.
6. [Situs web & funnel](#bab-6-situs-web--funnel) – Pembuat halaman, blog, uji A/B, formulir, reservasi kalender, dan domain kustom.
7. [Kursus & komunitas](#bab-7-kursus--komunitas) – Kursus online, area anggota, dan grup komunitas – akses, moderasi, anggota.
8. [Pendapatan](#bab-8-pendapatan) – Faktur & penawaran, Stripe, produk & link pembelian, akuntansi dengan Norman, kontrak.
9. [Reputasi](#bab-9-reputasi) – Mengumpulkan ulasan, menghubungkan profil Google, membalas ulasan.
10. [Layanan & dukungan](#bab-10-layanan--dukungan) – Tiket dan SLA, penugasan, kotak surat dukungan, basis pengetahuan, kepuasan (CSAT/NPS), dan pelanggan berisiko di skor kesehatan.
11. [AI](#bab-11-ai) – Asisten AI di kotak masuk dan chat, agen telepon AI, dan alat Claude (MCP).
12. [Pengaturan & integrasi](#bab-12-pengaturan--integrasi) – Saluran, teleponi, Stripe, katalog integrasi, Zapier/Make/n8n, impor HubSpot, OAuth, Todoist, Supabase, aplikasi Android, SaaS, white label, domain, snapshot.
13. [Operasional](#bab-13-operasional) – Backup, log, rutinitas mingguan sumber daya server, dan apa yang dilakukan jika situs web mati.
14. [Daftar periksa akhir](#bab-14-daftar-periksa-akhir) – Centang semuanya: akses, pengiriman, pembayaran, backup, situs web, otomatisasi – setelah itu perusahaan sudah Anda ambil alih.

---

## Bab 1: Akses & keamanan

Kata sandi, autentikasi dua faktor, perangkat, siapa yang punya akses – dan di mana kredensial disimpan (tidak pernah sebagai teks biasa). *(sekitar 20 menit)*

1. **Selamat datang di serah terima** – Panduan ini membawa Anda melalui semua yang diperlukan untuk menjalankan perusahaan dengan HyperLevel dalam 14 bab. Setiap bab memakan waktu 10–35 menit. Jeda kapan saja dengan ✕ – di Akademi Anda akan melanjutkan tepat dari titik ini.
2. **Aturan dasar untuk kredensial** – Kata sandi, kunci API, dan token harus disimpan di **pengelola kata sandi** (mis. 1Password atau Bitwarden) – jangan pernah di catatan, email, chat, atau profil proyek. HyperLevel tidak pernah menampilkan lagi rahasia yang sudah disimpan, hanya “tersimpan”.
3. **Kata sandi Anda** *(Pengaturan → Akun saya)* – Apakah kata sandi Anda diberikan oleh orang lain? Ubah sekarang – panjang, unik, dari pengelola kata sandi.
4. **Aktifkan autentikasi dua faktor** – Dengan 2FA, kata sandi yang dicuri saja tidak cukup. Saat masuk, HyperLevel juga meminta kode 6 digit dari aplikasi autentikator Anda. – *Caranya:* Klik **Siapkan 2FA**, pindai kode QR dengan aplikasi, lalu masukkan kodenya.
5. **Simpan kode cadangan** – Setelah 2FA aktif, kode cadangan akan muncul. Simpan di pengelola kata sandi atau cetak – kode ini berguna jika ponsel Anda hilang.
6. **Perangkat yang masuk** – Saat serah terima: keluar dari semua perangkat lain. Setelah itu hanya Anda yang masuk.
7. **Siapa yang punya akses?** *(Pengaturan → Tim)* – Hapus akun mantan karyawan dan periksa siapa yang menjadi **Admin**. Setiap admin harus memiliki tanda 2FA hijau – jika tidak, “Reset 2FA” lalu minta mereka menyiapkannya lagi.
8. **Status serah terima** *(Akademi)* – Di sini Anda melihat sekilas siapa yang masih tanpa 2FA, apa yang sudah disiapkan, dan apa yang belum. Kita akan kembali ke sini di akhir.
9. **Kunci untuk Claude & lainnya** *(Agensi → API & MCP)* – Kunci agensi mengizinkan Claude (MCP) dan program lain mengakses sistem. Hapus kunci yang tidak dikenal atau lama; kunci baru hanya ditampilkan sekali – langsung simpan ke pengelola kata sandi.
10. **Kunci API subakun** *(Pengaturan → API & webhook)* – Hal yang sama untuk setiap subakun: hapus apa yang tidak Anda kenal. “Terakhir digunakan” menunjukkan apa yang masih dibutuhkan.
11. **Akun di luar HyperLevel** – Daftar semua akun milik perusahaan: penyedia domain, server (mis. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, kotak surat email. Untuk setiap akun: kredensial di pengelola kata sandi, 2FA aktif, email penagihan dan kontak selalu terbaru.

**Yang telah Anda pelajari:**

- Tempat kredensial disimpan: di pengelola kata sandi, jangan pernah di catatan atau email
- Mengamankan akun Anda dengan 2FA dan kode cadangan
- Keluar dari perangkat yang tidak dikenal
- Memeriksa akses, admin, dan kunci

Selengkapnya: [Fitur: keamanan](../README.md#features)

---

## Bab 2: Ikhtisar agensi

Proyek dan klien, pengalih proyek, Ctrl+K, dan sesi Claude setiap proyek. *(sekitar 15 menit)*

1. **Semua proyek** *(Agensi → Proyek)* – Setiap kartu adalah proyek atau klien (subakun) – dengan status, ketersediaan situs web, deal terbuka, tugas, dan pesan. Satu klik membawa Anda masuk.
2. **Proyek Anda** *(Proyek)* – Setiap proyek punya profil: apa itu, bagaimana jalannya, di mana letak semuanya.
3. **Pengalih proyek** – Di kiri atas Anda berpindah antar proyek – dengan pencarian. Yang terakhir dipakai ada di atas.
4. **Ctrl+K** – Bilah perintah menemukan proyek, halaman, dokumen, dan sesi Claude. – *Caranya:* Klik **Lompat** atau tekan Ctrl+K.
5. **Coba sendiri** – Ketik nama proyek lalu tekan Enter. Esc menutup bilah.
6. **Sesi Claude** – Banyak proyek punya sesi Claude (claude.ai/code) tempat pekerjaan proyek berlangsung. Linknya ada di sini dan di tombol Claude – dengan begitu Anda juga mengambil alih pengembangan yang sedang berjalan.
7. **Dokumen & artefak** – Laporan, konsep, dan artefak Claude untuk proyek. Baca semuanya sekali saat Anda mengambil alih.
8. **Klien** *(Agensi → Pelanggan)* – Semua klien dengan kontak, situs web, dan login. Di sini Anda juga membuat klien baru.
9. **Di semua proyek** *(Agensi → Proyek)* – Kontak, deal, tugas, dan dokumen juga tersedia lintas proyek – praktis untuk ikhtisar pagi hari.
10. **Bantuan selalu tersedia** – Bingung di suatu halaman? Klik **?** di kanan atas – tur yang sesuai dimulai dari sana.

**Yang telah Anda pelajari:**

- Menemukan semua proyek dan klien
- Berpindah cepat dengan pengalih proyek dan Ctrl+K
- Di mana sesi Claude dan dokumen proyek berada
- Menggunakan daftar lintas proyek

Selengkapnya: [Sebagai agensi](../README.md#features)

---

## Bab 3: Rutinitas harian

Putaran 15 menit setiap pagi: kotak masuk (termasuk WhatsApp dan panggilan), tugas, janji temu, pipeline, tiket – dan dasbor Anda sendiri. *(sekitar 20 menit)*

1. **Putaran pagi** – Putaran yang sama setiap pagi, sekitar 15 menit: 1. dasbor, 2. kotak masuk, 3. panggilan tak terjawab, 4. tugas, 5. janji temu, 6. pipeline – dan jika Anda melayani pelanggan: 7. tiket. Dengan banyak proyek: ikhtisar agensi dulu.
2. **1. Dasbor** *(Dasbor)* – Sekilas sudah cukup: kontak baru, pesan, janji temu, pendapatan. Ada angka yang tidak biasa? Tindak lanjuti.
3. **2. Kotak masuk: hanya yang baru** *(Percakapan)* – Email, SMS, WhatsApp, Messenger, Instagram, chat, dan panggilan semuanya masuk ke sini. – *Caranya:* Klik **Baru**.
4. **Kerjakan satu per satu** – Dari atas ke bawah: buka, balas, atau catat sebagai tugas. Di “Draf”, balasan dari asisten AI dan draf email yang diimpor menunggu persetujuan Anda.
5. **Membalas** – Pilih saluran di bagian bawah percakapan lalu tulis. WhatsApp punya jendela 24 jam – setelah itu hanya dengan template.
6. **3. Panggilan tak terjawab** *(Panggilan)* – Siapa yang menelepon tetapi tidak tersambung ke siapa pun – dengan voicemail untuk didengarkan. – *Caranya:* Klik **Tak terjawab**.
7. **Menelepon balik** – “Telepon balik” berdering dulu di perangkat Anda (ponsel atau browser) lalu menyambungkan.
8. **4. Tugas** *(Tugas)* – Apa yang jatuh tempo hari ini, apa yang terlambat (merah)? Centang yang sudah selesai, buat tugas baru dengan tanggal.
9. **5. Janji temu** *(Kalender)* – Janji temu yang akan datang. Setelah janji temu, atur statusnya (hadir / tidak hadir) – ini dihitung di dasbor dan dapat memulai alur kerja.
10. **6. Pipeline** *(Peluang)* – Pindahkan deal, perbarui nilai, tandai yang menang dan kalah. Pipeline yang terawat adalah proyeksi pendapatan Anda.
11. **7. Tiket** *(Tiket)* – Jika Anda melayani dukungan: urutkan menurut “SLA dulu” dan filter “Belum ditugaskan” – yang berisiko ditangani lebih dulu. Selengkapnya di bab “Layanan & dukungan”.
12. **Dasbor pagi Anda** *(Laporan)* – Di bawah **Laporan**, Anda membuat dasbor dari template dengan satu klik (mis. “Penjualan” atau “Aktivitas”) – dan dengan “Lewat email” dasbor dikirim ke Anda setiap pagi.
13. **Semua proyek sekaligus** *(Agensi → Tugas)* – Dengan banyak proyek: Agensi → Tugas menampilkan semua tugas terbuka dari semua proyek, yang terlambat lebih dulu.
14. **Tips: push ke ponsel** *(Pengaturan → Akun saya)* – Aktifkan notifikasi push agar Anda tidak perlu terus memeriksa: pesan baru, tugas jatuh tempo, pembayaran.

**Yang telah Anda pelajari:**

- Urutan tetap putaran pagi
- Menangani pesan belum dibaca dan panggilan tak terjawab
- Memantau tugas dan janji temu
- Merawat pipeline
- Menggunakan dasbor sendiri di bawah Laporan

Selengkapnya: [Fitur sekilas](../README.md#features)

---

## Bab 4: Klien & proyek

Profil kontak dan perusahaan, objek dan properti kustom, profil proyek, pemantauan situs web, dokumen, dan artefak Claude. *(sekitar 25 menit)*

1. **Menemukan klien** *(Kontak)* – Nama, email, telepon, atau perusahaan – pencarian menemukan semuanya. – *Caranya:* Cari klien, mis. “Anna”.
2. **Buka** – Satu klik pada baris membuka profil kontak dengan semua data dan riwayatnya. – *Caranya:* Klik sebuah kontak.
3. **Profil** – Semua data, bidang kustom, tag, “Jangan ganggu”, dan tindakan: telepon, minta ulasan, buat faktur.
4. **Riwayat** – Semua yang pernah terjadi dengan klien: pesan, janji temu, formulir, pembelian, catatan, tugas. Untuk klien penting, baca semuanya sekali.
5. **Tag** – Tag mengatur newsletter, alur kerja, dan akses kursus. Ubah dengan sengaja – tag yang dihapus bisa, misalnya, mencabut akses kursus.
6. **Perusahaan** *(Perusahaan)* – Kontak termasuk dalam perusahaan – otomatis lewat bidang “Perusahaan” atau domain email. Halaman perusahaan menampilkan semua kontak, deal, tiket, dan tugas perusahaan itu.
7. **Perusahaan ganda** – Setelah pengambilalihan, perusahaan sering terduplikasi (“Muster GmbH” dan “Muster”). Cari namanya dan gabungkan di halaman perusahaan dengan “Gabungkan”.
8. **Objek kustom** *(Objek)* – Ada objek kustom seperti proyek, kontrak, atau kendaraan? Objek itu tercantum di sini dan di bilah samping – dengan data dan asosiasi ke kontak dan perusahaan.
9. **Profil proyek** *(Proyek)* – Apa proyeknya, apa tujuannya, link apa, server apa? Jaga agar tetap terbaru – ini adalah ingatan perusahaan.
10. **Pemantauan situs web** – Hijau = situs web merespons. Diperiksa setiap 10 menit; jika mati, Anda mendapat peringatan.
11. **Masukkan situs web** – Jika alamat kosong, pemantauan juga nonaktif.
12. **Dokumen & artefak** – Konsep, laporan, dan artefak Claude. Claude menyimpan laporan langsung di sini lewat alat MCP.
13. **Semua dokumen** *(Agensi → Dokumen)* – Semua dokumen dari semua proyek di satu tempat – juga bisa ditemukan lewat Ctrl+K.
14. **Properti** *(Properti)* – Kurang satu informasi (mis. “Akhir kontrak”)? Di bawah Properti Anda membuat bidang kustom untuk kontak, perusahaan, deal, dan objek kustom – dalam grup dan dengan teks bantuan.

**Yang telah Anda pelajari:**

- Menemukan klien dan melihat semua tentangnya
- Menggunakan tag dan catatan dengan bijak
- Perusahaan, objek kustom, dan properti
- Menjaga profil proyek tetap terbaru
- Pemantauan situs web, dokumen, dan artefak Claude

Selengkapnya: [Fitur: kontak & proyek](../README.md#features)

---

## Bab 5: Pemasaran

Kampanye dengan desainer email, Social Planner, alur kerja, atribusi, afiliasi, iklan, skor prospek, dan laporan pemasaran. *(sekitar 30 menit)*

1. **Apa yang sedang berjalan sekarang?** – Saat mengambil alih, lihat dulu apa yang terjadi secara otomatis: alur kerja aktif, kampanye terjadwal, postingan sosial terjadwal. Pahami dulu, baru ubah.
2. **Kampanye** *(Kampanye)* – Newsletter lewat email atau SMS. Kampanye terjadwal terkirim sendiri – periksa apakah masih sesuai.
3. **Template & desainer** – Kotak masuk dan setiap alur kerja memakai template. Template dirancang dengan desainer email (punya tur sendiri).
4. **Otomatisasi** *(Otomatisasi)* – Alur kerja berjalan di latar belakang – mis. email selamat datang, pengingat, “Panggilan tak terjawab → SMS”. Status “aktif” berarti benar-benar berjalan.
5. **Periksa daftarnya** – Buka setiap alur kerja aktif sekali: pemicu, langkah, riwayat. Jeda alur kerja yang tidak dibutuhkan lagi, jangan dihapus.
6. **Social Planner** *(Social Planner)* – Postingan terjadwal untuk Instagram, Facebook, LinkedIn, dan lainnya di kalender bulanan.
7. **Dari mana pelanggan berasal?** *(Atribusi → Laporan)* – Atribusi menampilkan prospek, deal, dan pendapatan per sumber, kampanye, atau funnel – tanpa pelacakan pihak ketiga.
8. **Iklan** – Jika Meta atau Google Ads terhubung: biaya per prospek dan pendapatan per euro iklan untuk setiap kampanye. Dengan begitu Anda tahu iklan mana yang layak.
9. **Afiliasi** *(Afiliasi)* – Mitra yang merekomendasikan Anda mendapat komisi. Sebulan sekali: setujui dan bayarkan komisi.
10. **Skor prospek** *(Skor prospek)* – Poin untuk properti yang cocok dan aktivitas menunjukkan siapa yang siap membeli. Dari ambang seperti MQL atau SQL, alur kerja dapat memberi tahu tim penjualan – periksa apakah aturan dan ambangnya masih tepat.
11. **Dasbor pemasaran** *(Laporan → Template)* – Template “Pemasaran” menampilkan prospek baru, prospek → deal, prospek per sumber, dan performa kampanye – sebagai dasbor Anda sendiri dengan satu klik.
12. **Lebih dalam** – Setiap area punya tur modul dengan latihan: Kampanye, Desainer email, Alur kerja, “Terima webhook”, Social Planner, Atribusi, Afiliasi, Skor prospek, dan Laporan.

**Yang telah Anda pelajari:**

- Apa yang sedang berjalan di kampanye dan alur kerja
- Tempat newsletter dan template dirancang
- Menjadwalkan postingan sosial
- Dari mana pelanggan berasal dan berapa biaya iklan
- Prospek mana yang siap membeli (skor prospek)

Selengkapnya: [Atribusi, afiliasi & iklan](growth.md)

---

## Bab 6: Situs web & funnel

Pembuat halaman, blog, uji A/B, formulir, reservasi kalender, dan domain kustom. *(sekitar 30 menit)*

1. **Semua halaman** *(Funnel & situs web)* – Funnel (rangkaian seperti pendaftaran → terima kasih) dan situs web lengkap. Setiap kartu menampilkan tayangan dan domain.
2. **Daftar** – Buka setiap situs web sekali dan klik “Live ↗”: apakah semuanya tampak benar, apakah informasi legal dan kebijakan privasi sudah tepat?
3. **Edit** – Halaman terdiri dari blok (hero, teks, gambar, formulir, kalender, FAQ, harga…) dengan pratinjau langsung. Tur “Funnel & situs web” menunjukkannya langkah demi langkah.
4. **Blog** – Setiap situs web punya blog (tab “Blog” di editor). Postingan dapat dijadwalkan; Claude dapat menulis draf.
5. **Uji A/B** – Untuk setiap halaman Anda dapat menguji dua versi satu sama lain (tab “Uji A/B”) dan menayangkan pemenangnya dengan satu klik.
6. **Formulir** *(Formulir & survei)* – Formulir dan survei membuat kontak dan memulai alur kerja. Di “Kiriman” Anda melihat semua yang masuk.
7. **Daftar formulir** – Perhatikan kiriman: jika tidak ada yang masuk lagi, mungkin formulir rusak atau hilang dari situs web.
8. **Reservasi online** *(Kalender)* – Kalender punya halaman reservasi publik. – *Caranya:* Klik **Kalender**.
9. **Link reservasi** – Link ini Anda temukan di situs web, di email, dan pada agen telepon AI. Jangan mengubahnya sembarangan.
10. **Domain** *(Agensi → Domain)* – Domain kustom: A record di penyedia domain mengarah ke server, HTTPS berjalan sendiri. Penting: perpanjang domain tepat waktu!

**Yang telah Anda pelajari:**

- Situs web dan funnel apa yang ada dan cara mengeditnya
- Di mana blog dan uji A/B berada
- Formulir dan halaman reservasi
- Cara kerja domain

Selengkapnya: [Blog & kursus](courses.md)

---

## Bab 7: Kursus & komunitas

Kursus online, area anggota, dan grup komunitas – akses, moderasi, anggota. *(sekitar 15 menit)*

1. **Kursus** *(Kursus)* – Kursus dengan modul dan pelajaran. Anggota belajar di area anggota tanpa kata sandi – mereka mendapat link login lewat email.
2. **Daftar kursus** – Status, pelajaran, peserta. Buka kursus untuk melihat konten, peserta, dan akses.
3. **Area anggota** – Alamat dan tampilan area anggota. Tanpa pengiriman email yang berfungsi, link login tidak akan sampai!
4. **Cara mendapat akses** – Lewat tag (mis. kauf:kurs), saat membeli produk, lewat alur kerja, atau secara manual. Jika tag dihapus, akses ikut hilang.
5. **Komunitas** *(Komunitas)* – Grup dengan saluran, postingan, acara, dan papan peringkat di area anggota.
6. **Moderasi** – Periksa laporan secara berkala: sembunyikan atau hapus postingan, atau blokir anggota. Postingan sebagai tim Anda tulis di dalam grup.

**Yang telah Anda pelajari:**

- Cara kursus disusun dan cara anggota mendapat akses
- Area anggota (login lewat link email)
- Grup komunitas dan moderasi

Selengkapnya: [Komunitas](community.md)

---

## Bab 8: Pendapatan

Faktur & penawaran, Stripe, produk & link pembelian, akuntansi dengan Norman, kontrak. *(sekitar 30 menit)*

1. **Faktur** *(Faktur & penawaran)* – Di atas: berapa yang belum dibayar dan berapa yang sudah dibayar. Seminggu sekali: tagih yang sudah lewat jatuh tempo.
2. **Daftar** – Status setiap faktur. Lencana **Norman** biru berarti faktur sudah masuk akuntansi.
3. **Penawaran & langganan** – Penawaran dapat diterima pelanggan secara online. Langganan adalah faktur yang berulang otomatis – periksa apakah semuanya masih perlu berjalan.
4. **Data faktur** *(Pengaturan → Faktur)* – Rentang nomor, USt, tenggat pembayaran – dan yang sangat penting: rekening bank dan nomor pajak. Jika rekening berubah, sesuaikan di sini.
5. **Stripe** *(Pengaturan → Stripe)* – Dengan Stripe, pelanggan membayar dengan kartu, SEPA, atau Apple/Google Pay. “Live” berarti uang sungguhan, “Mode uji” tidak.
6. **Periksa webhook** – Jika di sini tertulis “belum ada”, pembayaran tidak dicatat otomatis. Petunjuknya ada tepat di bawahnya.
7. **Produk & link pembelian** *(Produk)* – Layanan dengan harga. Dengan Stripe, setiap produk punya link pembelian (/buy/…), opsional dengan order bump, upsell, dan kode diskon.
8. **Akuntansi dengan Norman** – Claude mentransfer faktur yang sudah dibayar ke Norman (akuntansi) lewat alat MCP – termasuk bukti transaksi. Ini ditangani oleh sesi Claude atau konsultan pajak Anda; periksa setiap bulan apakah semua faktur memiliki lencana Norman.
9. **Kontrak** *(Kontrak)* – Kontrak dari template, ditandatangani online, dengan checksum dan log. Kontrak yang sudah ditandatangani dapat Anda cetak sebagai PDF kapan saja.

**Yang telah Anda pelajari:**

- Memantau faktur yang belum dan sudah dibayar
- Memeriksa data faktur dan Stripe
- Produk, link pembelian, dan langganan
- Cara faktur masuk ke akuntansi (Norman)
- Meminta kontrak ditandatangani online

Selengkapnya: [Stripe & pembayaran](stripe.md)

---

## Bab 9: Reputasi

Mengumpulkan ulasan, menghubungkan profil Google, membalas ulasan. *(sekitar 10 menit)*

1. **Ulasan** *(Ulasan)* – Rata-rata dan sebaran. Tujuannya: ulasan baru secara rutin – ini adalah argumen penjualan terkuat.
2. **Permintaan** – Kirim permintaan setelah setiap pekerjaan selesai – idealnya otomatis lewat alur kerja setelah janji temu.
3. **Google** – Ulasan Google baru muncul di sini. Balas setiap ulasan – termasuk yang buruk, dengan ramah dan sopan.
4. **Widget** – Widget ulasan menampilkan ulasan bagus di situs web. Sudah terpasang? Jika belum, salin kode dan tempel ke situs web.
5. **Hubungkan profil Google** *(Pengaturan → Ulasan)* – Dengan profil bisnis terhubung, Anda membalas langsung dari HyperLevel dan memublikasikan postingan Google.

**Yang telah Anda pelajari:**

- Mengirim permintaan ulasan
- Membaca dan membalas ulasan Google
- Widget ulasan

Selengkapnya: [Ulasan Google](self-hosting.md#google-reviews)

---

## Bab 10: Layanan & dukungan

Tiket dan SLA, penugasan, kotak surat dukungan, basis pengetahuan, kepuasan (CSAT/NPS), dan pelanggan berisiko di skor kesehatan. *(sekitar 20 menit)*

1. **Layanan sekilas** – Jika perusahaan melayani pelanggan, semuanya berjalan lewat tiket: setiap permintaan dengan nomor, penanggung jawab, dan tenggat. Saat mengambil alih, pastikan dulu: siapa yang menangani tiket – dan tenggat apa yang dijanjikan kepada pelanggan?
2. **Tiket terbuka** *(Tiket)* – Filter “Belum ditugaskan” dan “SLA: Terlampaui”. Yang ada di sana adalah pekerjaan paling mendesak – tugaskan lebih dulu.
3. **Daftar** – Satu klik membuka tiket dengan riwayat, balasan, catatan internal, SLA, dan kepuasan. Tur “Tiket” menunjukkan semuanya langkah demi langkah.
4. **Ikhtisar** *(Tiket → Ikhtisar)* – Tingkat SLA, waktu respons dan penyelesaian, CSAT dan NPS beberapa minggu terakhir – dengan begitu Anda melihat seberapa baik layanan berjalan saat ini.
5. **Beban kerja** *(Tiket → Beban kerja)* – Siapa punya berapa tiket terbuka, mendesak, dan terlambat? Jika seseorang kelebihan beban atau pergi, Anda mengalihkannya di sini.
6. **SLA & penugasan** *(Pengaturan → Layanan)* – Tenggat apa yang berlaku per prioritas, dan apakah hanya jam kerja yang dihitung? “Tim & penugasan” menunjukkan siapa yang mendapat tiket baru – periksa apakah mantan karyawan masih ada di tim.
7. **Kotak surat dukungan** – “Email → tiket” menunjukkan email mana yang menjadi tiket. Penerusan di penyedia email (mis. support@…) juga masuk ke daftar akun.
8. **Basis pengetahuan** *(Basis pengetahuan)* – Artikel bantuan untuk pusat bantuan publik – juga membantu saat membalas dan untuk asisten AI. Perbarui dulu artikel yang usang (harga, alur).
9. **Kepuasan** *(Survei → Kepuasan (CSAT))* – Setelah setiap tiket selesai ditangani, pelanggan menilai dengan 1–5 smiley. Baca penilaian buruk beberapa minggu terakhir – dan telepon balik jika perlu.
10. **Pelanggan berisiko** *(Kontak)* – Skor kesehatan menggabungkan tiket, ulasan, aktivitas, faktur terbuka, dan deal menjadi satu lampu lalu lintas. Filter “kritis” – pelanggan inilah yang Anda telepon lebih dulu setelah serah terima.

**Yang telah Anda pelajari:**

- Tempat permintaan pelanggan masuk dan siapa yang menanganinya
- Memeriksa tenggat SLA, tim, dan penugasan
- Menjaga basis pengetahuan dan pusat bantuan tetap terbaru
- Mengukur kepuasan dan mengenali pelanggan berisiko

Selengkapnya: [Layanan: tiket, SLA & lainnya](helpdesk.md)

---

## Bab 11: AI

Asisten AI di kotak masuk dan chat, agen telepon AI, dan alat Claude (MCP). *(sekitar 20 menit)*

1. **Asisten AI** *(Pengaturan → Asisten AI)* – Claude menyarankan balasan di kotak masuk, merangkum, dan dapat menjawab di chat situs web. Di atas: aktif/nonaktif, model, pemakaian.
2. **Kunci & biaya** – Kunci Anthropic berjalan lewat akun Anthropic perusahaan – periksa siapa pemiliknya dan ke mana tagihan dikirim.
3. **Merawat pengetahuan** – Jika harga, layanan, atau jam buka berubah, perbarui di sini – jika tidak, asisten akan menyampaikan informasi lama.
4. **Di kotak masuk** *(Percakapan)* – Saran muncul di samping percakapan. Tidak pernah ada yang terkirim otomatis.
5. **Agen telepon AI** *(Pengaturan → Teleponi)* – Menerima panggilan, membuat janji temu, dan mencatat pesan. Setelah setiap panggilan ada ringkasan di kontak.
6. **Alat Claude (MCP)** *(Agensi → API & MCP)* – Lewat MCP, Claude bekerja langsung dengan HyperLevel: kontak, deal, kotak masuk, draf blog, laporan, akuntansi. Setiap perubahan tercatat di log.
7. **Sesi Claude** – Pengembangan dan tugas yang lebih besar berjalan di sesi Claude per proyek (Proyek → Sesi Claude). Di sana juga terlihat apa yang terakhir dikerjakan.

**Yang telah Anda pelajari:**

- Apa yang boleh dan tidak boleh dilakukan asisten AI
- Merawat pengetahuan dan batas
- Cara kerja agen telepon AI
- Cara Claude bekerja dengan perusahaan lewat MCP

Selengkapnya: [Asisten AI](ai-assistant.md)

---

## Bab 12: Pengaturan & integrasi

Saluran, teleponi, Stripe, katalog integrasi, Zapier/Make/n8n, impor HubSpot, OAuth, Todoist, Supabase, aplikasi Android, SaaS, white label, domain, snapshot. *(sekitar 45 menit, khusus agensi)*

1. **Sepatah kata tentang rahasia** – Di semua pengaturan berlaku: kata sandi, token, dan kunci yang tersimpan tidak pernah ditampilkan lagi. Jika perlu mengubahnya, cukup masukkan yang baru – yang lama tidak diperlukan.
2. **Data perusahaan** *(Pengaturan → Perusahaan)* – Nama, alamat, telepon, email untuk notifikasi tim – biasanya hal pertama yang berubah saat serah terima.
3. **Pengiriman email** *(Pengaturan → Email & SMS)* – “Hanya simpan” berarti tidak ada email yang terkirim. Pastikan SMTP sudah disiapkan dan kirim pesan uji ke diri sendiri.
4. **Saluran** *(Pengaturan → Saluran)* – WhatsApp, Messenger, dan Instagram lewat aplikasi Meta. Token milik pengguna sistem di Meta Business Manager perusahaan.
5. **Teleponi** *(Pengaturan → Teleponi)* – Akses dan nomor Twilio, penerusan, voicemail, telepon browser, dan agen telepon AI.
6. **Stripe** *(Pengaturan → Stripe)* – Akun Stripe milik subakun. Akses ke dasbor Stripe harus disimpan di pengelola kata sandi.
7. **Katalog integrasi** *(Aplikasi)* – Katalog menampilkan per subakun integrasi mana yang sudah disiapkan, belum lengkap, atau masih terbuka – dengan jalan langsung ke pengaturannya. Ideal sebagai daftar periksa saat mengambil alih.
8. **Zapier, Make & n8n** *(Pengaturan → API & webhook)* – Alat otomatisasi apa yang terhubung ke sistem? Setiap langganan menampilkan sumber dan respons terakhir. Jeda semua yang tidak dikenal – dan pastikan siapa pemilik akun Zapier, Make, atau n8n.
9. **Migrasi dari HubSpot** *(Pengaturan → Impor)* – Perusahaan berasal dari HubSpot (atau GoHighLevel)? Di sini Anda membawa datanya – dengan uji coba, dan dapat dijalankan berkali-kali. Setelah itu, putuskan lagi token HubSpot.
10. **Google & Microsoft** *(Agensi → Integrasi)* – Aplikasi OAuth agensi untuk sinkronisasi kalender dan profil Google. Aplikasi ini milik akun Google Cloud atau Microsoft perusahaan.
11. **Kotak surat** – Sinkronisasi IMAP kotak surat dengan aturan email mana yang masuk ke proyek mana.
12. **Todoist** – Sinkronisasi tugas dengan Todoist – berjalan dengan akun Todoist yang tokennya disimpan di sini. Jika berganti: masukkan token baru.
13. **Mirror Supabase** – Mencerminkan data ke database Supabase untuk proyek lain. Tidak dipakai? Biarkan nonaktif.
14. **Aplikasi untuk ponsel** *(Pengaturan → Akun saya)* – Aplikasi Android membawa kotak masuk, tugas, angka, dan widget ke ponsel Anda (kode QR di bawah “Ke aplikasi”, ponsel yang dipasangkan di bawah “Perangkat (aplikasi)” – akhiri sesi yang tidak dikenal). Di iPhone dan iPad, HyperLevel berjalan sebagai aplikasi web dari layar utama, dengan notifikasi dan angka di ikon.
15. **Mode SaaS** *(Agensi → SaaS)* – Menjual HyperLevel sebagai langganan ke pelanggan – dengan Stripe agensi sendiri. Periksa langganan pelanggan yang sedang berjalan.
16. **White label** *(Agensi → White label)* – Nama, logo, warna, teks login, dan **email dukungan** – ini sebaiknya Anda ubah menjadi milik Anda saat mengambil alih.
17. **Domain** *(Agensi → Domain)* – Semua domain dengan statusnya. Domain itu sendiri berada di penyedia domain – catat tanggal kedaluwarsa di kalender!
18. **Snapshot** *(Agensi → Snapshot)* – Paket awal untuk klien baru. Ekspor snapshot terpenting Anda sekali sebagai file – ini sekaligus cadangan template Anda.

**Yang telah Anda pelajari:**

- Integrasi apa yang ada dan di mana pengaturannya
- Bahwa rahasia tidak pernah ditampilkan lagi – hanya diganti
- Memeriksa alat otomatisasi, impor, dan ponsel yang dipasangkan
- Pengaturan seluruh agensi: white label, domain, SaaS, snapshot

Selengkapnya: [Operasional & integrasi](self-hosting.md)

---

## Bab 13: Operasional

Backup, log, rutinitas mingguan sumber daya server, dan apa yang dilakukan jika situs web mati. *(sekitar 20 menit, khusus agensi)*

1. **Backup** *(Pengaturan → Subakun)* – Otomatis setiap hari, 14 terakhir disimpan di server. Unduh satu sekarang dan simpan di tempat kedua – ulangi setiap bulan. – *Caranya:* Klik **Unduh sekarang**.
2. **Isi backup** – Seluruh database (semua subakun, kontak, faktur…). Gambar dan unggahan juga ada di folder data server – penyedia server ikut mencadangkannya.
3. **Log** *(Agensi → Log)* – Setiap perubahan dengan waktu, orang, dan jalurnya (antarmuka, API, MCP). Jika sesuatu berubah “dengan sendirinya”, di sinilah Anda menemukan penyebabnya.
4. **Rutinitas server mingguan** – Seminggu sekali (10 menit): 1) Apakah backup terakhir dari hari ini? 2) Apakah semua situs web hijau? 3) Di panel server (mis. Hostinger → VPS) lihat CPU, memori, dan ruang disk – di atas 80% berarti: bersihkan backup/log lama atau tingkatkan paket. 4) Adakah peringatan dari penyedia domain atau server?
5. **Situs web mati – langkah 1** *(Agensi → Proyek)* – Titik merah berarti situs web tidak merespons. Buka sendiri di browser (juga di ponsel tanpa Wi-Fi) – mungkin hanya sebentar.
6. **Situs web mati – langkah 2** – Jika berlanjut: periksa di penyedia domain apakah domain sudah dibayar dan A-record mengarah ke server. Lalu periksa di panel server apakah server berjalan – jika perlu, mulai ulang.
7. **Situs web mati – langkah 3** – Jika tidak membantu: buka sesi Claude proyek (Ctrl+K → “Claude: …”) dan jelaskan apa yang Anda lihat. Beri tahu pelanggan secara singkat – jujur dan dengan perkiraan waktu.
8. **Notifikasi ke ponsel** *(Pengaturan → Akun saya)* – Dengan push, Anda langsung tahu saat situs web mati – dan saat sudah berjalan lagi.
9. **Update** – Versi baru HyperLevel dipasang oleh developer atau Claude (lihat sesi Claude). Selalu buat backup terlebih dahulu; perubahan database berjalan otomatis saat startup.

**Yang telah Anda pelajari:**

- Unduh backup dan simpan dengan aman
- Lacak siapa mengubah apa lewat log
- Rutinitas server mingguan
- Rencana darurat saat situs web mati

Selengkapnya: [Backup](backups.md)

---

## Bab 14: Daftar periksa akhir

Centang semuanya: akses, pengiriman, pembayaran, backup, situs web, otomatisasi – setelah itu perusahaan sudah Anda ambil alih. *(sekitar 15 menit, khusus agensi)*

1. **Status serah terima** *(Akademi)* – Telusuri poin yang masih terbuka dari atas ke bawah. Setiap poin punya link ke tempat penyelesaiannya.
2. **☐ Akses** – Semua kata sandi ada di pengelola kata sandi, 2FA aktif untuk semua admin, akses lama, kunci, dan ponsel asing (perangkat aplikasi) sudah dihapus, akun di penyedia domain, server, pembayaran, dan AI sudah dialihkan ke Anda.
3. **☐ Pengiriman** – Pengiriman email sudah disiapkan dan diuji dengan pesan percobaan; SMS/WhatsApp juga, jika dipakai.
4. **☐ Uang** – Rekening bank dan nomor pajak di faktur sudah benar, webhook Stripe sudah disiapkan, langganan sudah diperiksa, akuntansi (Norman) sudah terbaru.
5. **☐ Keamanan operasional** – Satu backup disimpan di luar lokasi, semua situs web berstatus hijau, domain diperpanjang, rutinitas server mingguan ada di kalender.
6. **☐ Otomatisasi** – Anda tahu semua alur kerja aktif, kampanye/postingan terjadwal, laporan lewat email, dan langganan Zapier, Make, atau n8n. Yang tidak boleh berjalan lagi sudah dijeda.
7. **☐ Layanan** – Tiket terbuka sudah dibagikan, target SLA dan tim sudah sesuai, kotak masuk dukungan meneruskan ke HyperLevel, dan artikel bantuan sudah terbaru.
8. **☐ Pelanggan & tim** – Email dukungan dan pengirim sudah diganti ke Anda, tim sudah diberi tahu, pelanggan terpenting sudah dihubungi secara pribadi.
9. **Panduan** *(Akademi → Buku panduan)* – Cetak panduan atau simpan sebagai PDF – untuk map di kantor.
10. **Selesai!** *(Akademi)* – Anda sudah mengambil alih perusahaan. 🎉 Tur modul tetap tersedia sebagai referensi – dan **?** di kanan atas membantu di setiap halaman.

**Yang telah Anda pelajari:**

- Semua akses menjadi milik Anda dan sudah diamankan
- Pengiriman, pembayaran, dan backup berfungsi
- Anda tahu apa yang terjadi otomatis dan di mana harus memeriksa
- Panduan sudah dicetak dan siap

Selengkapnya: [Buku panduan](handbook.md)

---

## Lampiran: Semua tur modul

Selain panduan lengkap, setiap area memiliki tur singkat (5–15 langkah). Anda dapat menemukannya di Akademi atau melalui tanda **?** di kanan atas setiap halaman.

### Langkah pertama

- **Mengenal tampilan** (10 langkah, sekitar 5 mnt) – Menu, pengalih proyek, pencarian, Ctrl+K, dan “?” – antarmuka dalam lima menit.
- **Akademi & perusahaan latihan** (7 langkah, sekitar 4 mnt) – Panduan lengkap, tur modul, lencana, status serah terima, dan panduan.
- **Urungkan, riwayat, dan sampah** (8 langkah, sekitar 3 mnt) – Setiap perubahan bisa dibatalkan: pemberitahuan setelah perubahan, Ctrl+Z, riwayat, dan sampah.
- **Laporkan bug & daftar permintaan** (15 langkah, sekitar 4 mnt) – Laporkan bug dengan screenshot, baca balasan di “Laporan saya”, dan beri suara untuk fitur baru.

### Kursus: Kelola perusahaan Anda

- **Penyiapan perusahaan: branding, tim, izin, data pajak** (6 langkah, sekitar 15 mnt) – Data perusahaan, logo dan warna, data pajak dan faktur, tim dengan izin yang tepat – fondasi untuk semuanya.
- **Penjualan: pipeline, skor prospek, sekuens, penawaran** (6 langkah, sekitar 15 mnt) – Dari calon pelanggan hingga pelanggan: pipeline yang sesuai proses penjualan Anda, skor prospek, sekuens personal, dan penawaran dengan tanda tangan.
- **Pemasaran: funnel, formulir, email, sosial, atribusi** (6 langkah, sekitar 15 mnt) – Landing page dan daftar tunggu, formulir dengan double opt-in, newsletter, Social Planner, dan pertanyaan saluran mana yang benar-benar membawa pelanggan.
- **Layanan pelanggan: kotak masuk, helpdesk, SLA, basis pengetahuan** (6 langkah, sekitar 15 mnt) – Semua saluran dalam satu kotak masuk, tiket dengan SLA, basis pengetahuan yang menjawab pertanyaan sebelum ditanyakan.
- **Keuangan: faktur, SEPA, pengingat pembayaran, DATEV, kalkulator laba** (6 langkah, sekitar 20 mnt) – Faktur dengan XRechnung/ZUGFeRD, debit langsung SEPA, pengingat pembayaran otomatis, ekspor DATEV, akuntansi ringan, dan kalkulator laba untuk harga Anda.
- **Proyek & waktu** (6 langkah, sekitar 10 mnt) – Tugas, proyek, rutinitas berulang, dan pelacakan waktu – agar roadmap dan minggu Anda tidak hanya ada di kepala.
- **Karyawan AI & otomatisasi** (6 langkah, sekitar 15 mnt) – Alur kerja yang mengambil alih rutinitas, dan agen AI dengan batasan jelas: draf, persetujuan, log – tidak ada yang dikirim ke pelanggan tanpa diperiksa.
- **Metrik & rutinitas mingguan** (6 langkah, sekitar 15 mnt) – Kokpit CEO dengan MRR, ARR, masa uji coba, konversi, pembatalan, sumber, dan SLA – plus tinjauan mingguan dalam 30 menit.
- **Privasi & kepatuhan: GDPR, AVV, retensi, GoBD** (6 langkah, sekitar 15 mnt) – Persetujuan dengan bukti, perjanjian pemrosesan data, tenggat penghapusan, dan bukti transaksi yang tidak dapat diubah – apa yang ditangani aplikasi dan apa yang harus Anda atur sendiri.
- **Skalakan bisnis: tim, peran, snapshot, mode agensi** (6 langkah, sekitar 15 mnt, agensi) – Saat bisnis tumbuh: peran alih-alih izin satuan, template alih-alih kerja manual, mode agensi untuk mitra – dan kapan merekrut alih-alih mengotomatisasi.

### Pelanggan & operasional harian

- **Membaca dasbor** (7 langkah, sekitar 3 mnt) – Angka kunci, kontak baru, janji temu, pipeline, dan sumber prospek sekilas.
- **Profil proyek & pemantauan situs web** (11 langkah, sekitar 5 mnt) – Status, pemeriksaan situs web setiap 10 menit, target, dokumen, sesi Claude, dan catatan server per proyek.
- **Kotak masuk: semua pesan di satu tempat** (7 langkah, sekitar 5 mnt) – Email, SMS, chat, WhatsApp, Messenger, Instagram, dan panggilan – baca, filter, balas.
- **Panggilan & telepon browser** (7 langkah, sekitar 4 mnt) – Daftar panggilan, panggilan tak terjawab, voicemail, menelepon balik, dan menelepon langsung di browser.
- **Kalender & reservasi online** (9 langkah, sekitar 6 mnt) – Lihat janji temu, buat kalender dengan halaman reservasi, atur ketersediaan dan pengingat.
- **Sinkronisasi kalender dengan Google & Outlook** (7 langkah, sekitar 4 mnt) – Hubungkan kalender Google atau Outlook Anda sendiri agar tidak ada reservasi ganda.
- **Kelola kontak** (13 langkah, sekitar 7 mnt) – Cari, filter, buat, beri tag, baca riwayat, impor, dan ekspor.
- **Pipeline & deal** (10 langkah, sekitar 5 mnt) – Seret deal sebagai kartu melalui tahap, perbarui nilai, tandai menang/kalah.
- **Tugas** (7 langkah, sekitar 3 mnt) – Buat to-do, beri tenggat, centang – juga di kontak.
- **Power dialer: menyelesaikan daftar panggilan** (7 langkah, sekitar 6 mnt) – Ubah smart list atau tag menjadi daftar panggilan, telepon kontak satu per satu, catat hasilnya, atur panggilan balik – sambil persetujuan, “Jangan ganggu”, dan jam panggilan dipatuhi otomatis.
- **Kotak masuk tim: tugaskan, tunda, catat** (13 langkah, sekitar 7 mnt) – Siapa mengerjakan apa: tampilan, penanggung jawab, status, tunda, catatan internal, tenggat balasan, dan aturan untuk percakapan baru.
- **Kalender tim: round robin, pertanyaan, pembayaran, video** (13 langkah, sekitar 8 mnt) – Bagikan reservasi ke tim, ajukan pertanyaan, minta pembayaran saat reservasi, buat link video, dan gunakan formulir routing.
- **Perencanaan proyek: proyek, papan & Gantt** (15 langkah, sekitar 8 mnt) – Rencanakan proyek dengan tugas, subtugas, dan dependensi – sebagai daftar, papan, kalender, atau diagram Gantt.
- **Pelacakan waktu: timer, lembar waktu, penagihan** (14 langkah, sekitar 6 mnt) – Catat waktu dengan timer atau belakangan, setujui minggu, analisis laporan, dan ubah menjadi faktur.
- **Laporan & dasbor** (11 langkah, sekitar 7 mnt) – Dasbor dari template, periode dan filter, bagikan, kirim lewat email – dan buat laporan sendiri.
- **Perusahaan** (12 langkah, sekitar 6 mnt) – Daftar perusahaan dengan tampilan, pencocokan otomatis lewat domain email, halaman perusahaan dengan asosiasi – dan gabungkan duplikat.
- **Objek kustom & asosiasi** (14 langkah, sekitar 7 mnt) – Tipe data Anda sendiri seperti kendaraan atau kontrak: pembuat objek, data, dan asosiasi dengan label.
- **Properti & grup** (12 langkah, sekitar 5 mnt) – Bidang kustom untuk kontak, perusahaan, deal, dan objek kustom – dalam grup, dengan tipe dan teks bantuan – serta label untuk asosiasi.
- **Wiki: simpan pengetahuan tim** (12 langkah, sekitar 7 mnt) – Halaman dalam area dan tingkat, dengan kartu langsung dari CRM, daftar periksa, komentar, riwayat, dan link berbagi.
- **Chat tim: koordinasi cepat** (9 langkah, sekitar 6 mnt) – Saluran, pesan langsung, dan thread – dengan kartu dari CRM, perintah seperti /aufgabe, dan agen AI.
- **Living Boards: ruang kerja sesuai keinginan Anda** (12 langkah, sekitar 7 mnt) – Susun halaman beranda sendiri dari blok – dengan menyeret atau dengan memberi tahu papan apa yang ingin Anda lihat – dengan riwayat dan urungkan.
- **Sekuens: menghubungi pelanggan baru dalam beberapa langkah** (11 langkah, sekitar 7 mnt) – Dari kotak surat Anda sendiri: email, tugas, dan panggilan dengan jeda waktu – dan berhenti begitu ada yang membalas.
- **Kuota, duplikat, dan akses** (10 langkah, sekitar 8 mnt) – Target dan papan peringkat untuk tim, gabungkan kontak ganda dengan rapi, dan tentukan siapa melihat data mana.

### Pemasaran

- **Kampanye & newsletter** (11 langkah, sekitar 7 mnt) – Newsletter email atau SMS ke tag atau smart list – dengan pengiriman uji dan penjadwalan.
- **Pemasaran email: segmen, uji & keterkirimaan** (13 langkah, sekitar 8 mnt) – Template siap pakai, audiens berdasarkan perilaku, uji A/B, pengiriman di waktu terbaik, dan keterkirimaan – untuk lebih banyak pembukaan dan lebih sedikit masuk folder spam.
- **Desainer email** (10 langkah, sekitar 6 mnt) – Email indah dengan drag & drop: bagian, blok, pratinjau di ponsel, email uji.
- **Otomatisasi (alur kerja)** (11 langkah, sekitar 8 mnt) – Pemicu → tindakan: kirim email otomatis, pasang tag, buat tugas, tunggu, bercabang.
- **Social Planner** (5 langkah, sekitar 4 mnt) – Jadwalkan postingan untuk Instagram, Facebook, LinkedIn, dll. – di kalender bulanan.
- **Studio video** (8 langkah, sekitar 5 mnt) – Short pilihan AI dengan subtitel dari video panjang – periksa, sesuaikan, dan jadwalkan di Social Planner.
- **Atribusi & iklan** (9 langkah, sekitar 6 mnt) – Dari mana prospek dan pendapatan berasal – UTM, kampanye, funnel – plus biaya per prospek dan ROAS dari Meta/Google Ads.
- **Afiliasi (program mitra)** (8 langkah, sekitar 5 mnt) – Mitra merekomendasikan Anda dengan link sendiri – setujui dan bayarkan komisi.
- **Alur kerja: menemukan dan mengatur langkah** (12 langkah, sekitar 6 mnt) – Lebih dari 130 tindakan dan lebih dari 140 pemicu: pemilih dengan pencarian dan bantuan, formulir per langkah, pemicu per topik, dan filter untuk setiap pemicu.
- **Alur kerja: uji, versi, dan pertukaran** (9 langkah, sekitar 5 mnt) – Uji dengan data contoh, baca log per langkah, publikasikan draf, pulihkan versi, dan tukar alur kerja sebagai JSON.
- **Skor prospek: MQL & SQL** (12 langkah, sekitar 7 mnt) – Poin untuk properti yang cocok dan aktivitas, ambang seperti MQL dan SQL, penurunan – dan skor di kontak dan daftar kontak.
- **Kanvas: menggambar, merencanakan, mendesain** (15 langkah, sekitar 8 mnt) – Papan tak terbatas dengan bentuk, panah, catatan, dan desain – dengan kartu langsung dari CRM, gambar AI, dan kerja bersama.
- **Iklan: Meta & Google** (15 langkah, sekitar 8 mnt) – Buat, periksa, dan kelola kampanye di Facebook, Instagram, dan Google langsung di HyperLevel – semuanya dimulai dalam keadaan dijeda, dan uang baru keluar setelah konfirmasi Anda.
- **Webinar: pendaftaran dan penjualan otomatis** (15 langkah, sekitar 8 mnt) – Putar video pada waktu yang dijadwalkan, kumpulkan pendaftaran, kirim pengingat, tampilkan pertanyaan dan penawaran – dan lihat siapa hadir dan berapa lama.
- **Komentar ke DM di Instagram dan Facebook** (9 langkah, sekitar 6 mnt) – Balas secara publik pada kata kunci di komentar, kirim link secara pribadi, dan buat kontak.
- **“Terima webhook” di alur kerja** (10 langkah, sekitar 6 mnt) – Terima data dari toko, Typeform, dll. lewat webhook: URL rahasia, data uji, pemetaan bidang, dan tanda tangan.

### Situs web, kursus & komunitas

- **Membangun funnel & situs web** (13 langkah, sekitar 8 mnt) – Landing page dan seluruh situs web dari blok – dengan pratinjau langsung, SEO, dan domain sendiri.
- **Pembuat situs web: template, bagian & desain** (9 langkah, sekitar 9 mnt) – Mulai dari satu dari 23 template, seret bagian dengan kolom, sesuaikan untuk ponsel dan tablet, tetapkan warna dan header sekali untuk seluruh situs web.
- **Koleksi, pengalihan, aksesibilitas & statistik** (9 langkah, sekitar 8 mnt) – Kelola tim, proyek, atau produk sebagai koleksi, alihkan alamat lama, periksa aksesibilitas halaman, dan lihat di setiap langkah tempat pengunjung keluar.
- **Menulis blog** (6 langkah, sekitar 5 mnt) – Postingan dalam Markdown dengan gambar sampul – draf, terjadwal, atau dipublikasikan, dengan RSS dan sitemap.
- **Uji A/B** (5 langkah, sekitar 5 mnt) – Uji dua versi halaman satu sama lain – dengan target, pembagian, dan pemenang dalam satu klik.
- **Formulir & survei** (14 langkah, sekitar 8 mnt) – Buat bidang, kirim prospek ke CRM, mulai alur kerja, sematkan – juga pertanyaan demi pertanyaan, dengan poin dan template siap pakai.
- **Kursus & area anggota** (14 langkah, sekitar 9 mnt) – Kursus online dengan video sendiri, modul, dan pelajaran – akses lewat tag, pembelian, alur kerja, atau manual; jalur belajar, kohort, diskusi, dan analitik.
- **Komunitas** (15 langkah, sekitar 10 mnt) – Grup dengan saluran, postingan, acara, poin, dan papan peringkat – dengan halaman bergabung publik, tingkat berbayar, statistik, tantangan, panggilan langsung, dan pesan.
- **Kuis, tugas, dan sertifikat** (10 langkah, sekitar 8 mnt) – Uji pengetahuan, nilai tugas, dan terbitkan sertifikat dengan PDF dan halaman verifikasi.

### Pendapatan

- **Faktur & penawaran** (15 langkah, sekitar 7 mnt) – Tulis faktur, kunci, kirim sebagai PDF/XRechnung, catat pembayaran, batalkan – sesuai GoBD, dengan penawaran dan langganan.
- **Produk & link pembelian** (7 langkah, sekitar 5 mnt) – Buat layanan dengan harga – dan jual dengan Stripe sebagai halaman beli /buy/…, termasuk order bump dan upsell.
- **Hubungkan Stripe & order bump** (5 langkah, sekitar 5 mnt) – Pembayaran online dengan kartu, SEPA, Apple/Google Pay – kunci, webhook, mode uji, order bump, dan upsell.
- **Tanda tangan kontrak online** (5 langkah, sekitar 4 mnt) – Template dengan placeholder, link untuk menandatangani, checksum, dan log.
- **Akuntansi ringan: bukti transaksi, entri jurnal, DATEV** (14 langkah, sekitar 8 mnt) – Kumpulkan bukti transaksi, siapkan entri jurnal, rekonsiliasi bank, dan serahkan semuanya ke konsultan pajak – tanpa menggantikan perangkat lunak tersertifikasi.
- **Inventaris & pembelian** (11 langkah, sekitar 6 mnt) – Barang, stok, dan lokasi gudang, stok minimum dengan peringatan, pesanan ke pemasok, stok opname, dan penilaian persediaan.
- **Kalkulator laba: berapa yang tersisa?** (15 langkah, sekitar 8 mnt) – Masukkan harga, jumlah pelanggan, biaya, dan pajak dan langsung lihat berapa yang tersisa – dengan tabel, break-even, proyeksi, dan skenario.
- **Cicilan: pelanggan membayar secara cicilan** (8 langkah, sekitar 5 mnt) – Kaitkan rencana cicilan ke produk, tawarkan di halaman beli, dan lihat siapa sudah membayar sampai mana.
- **Pengingat pembayaran: pembayaran gagal & faktur lewat jatuh tempo** (14 langkah, sekitar 8 mnt) – Tangani pembayaran langganan yang gagal, tindak lanjuti faktur lewat jatuh tempo, dan biarkan pelanggan mengelola langganannya sendiri.
- **SEPA: debit langsung tanpa penyedia pembayaran** (12 langkah, sekitar 7 mnt) – Kumpulkan mandat, tarik faktur belum dibayar lewat debit langsung, catat debit dikembalikan, dan buat file transfer untuk pemasok.
- **Penawaran: dari deal hingga tanda tangan** (11 langkah, sekitar 8 mnt) – Item pada deal, penawaran dengan opsi dan uang muka, tanda tangan online, dan faktur.
- **Akuntansi: Lexware Office & sevDesk** (6 langkah, sekitar 4 mnt) – Faktur yang sudah dikunci terkirim otomatis ke Lexware Office atau sevDesk, pembayaran masuk kembali – dan deal yang menang dikirim ke Google Ads jika Anda mau.

### Reputasi

- **Mengumpulkan ulasan** (7 langkah, sekitar 4 mnt) – Kirim permintaan ulasan: 4–5★ diarahkan ke Google, kritik tetap internal – plus widget untuk situs web.
- **Profil Bisnis Google** (5 langkah, sekitar 4 mnt) – Hubungkan profil: semua ulasan, balas langsung, publikasikan postingan Google.

### Layanan & dukungan

- **Tiket: menangani permintaan pelanggan** (14 langkah, sekitar 8 mnt) – Filter, tampilan, buat tiket, balas atau catat, pantau SLA – plus ikhtisar dan beban kerja tim.
- **Basis pengetahuan & pusat bantuan** (11 langkah, sekitar 6 mnt) – Tulis artikel bantuan dalam kategori, publikasikan, dan tampilkan di pusat bantuan publik – juga sebagai saran saat membalas.
- **Survei (CSAT & NPS) dan skor kesehatan** (9 langkah, sekitar 6 mnt) – Kepuasan setelah tiket selesai, rekomendasi lewat survei NPS, dan lampu lalu lintas pelanggan dari semua sinyal.
- **Menyiapkan layanan: SLA, tim & penugasan** (12 langkah, sekitar 10 mnt) – Target SLA dan jam kerja, pipeline tiket, tim dan aturan penugasan, email → tiket, balasan, CSAT, portal, dan skor kesehatan.

### AI

- **Menganalisis percakapan: ringkasan, tugas, scorecard** (9 langkah, sekitar 6 mnt) – Transkripsikan dan analisis panggilan terekam dan rekaman rapat: ringkasan, tugas, sentimen, porsi bicara, kata pengisi – dan nilai dengan scorecard.
- **Menyiapkan asisten AI** (10 langkah, sekitar 6 mnt) – Claude menyarankan balasan, merangkum, dan menangani chat situs web – dengan kunci sendiri dan batas bulanan.
- **Agen telepon AI** (6 langkah, sekitar 5 mnt) – Claude menjawab panggilan, membuat janji temu, mencatat pesan, dan menyambungkan panggilan.
- **Hubungkan alat AI (Codex, ChatGPT, Claude)** (10 langkah, sekitar 5 mnt) – Codex, Claude Code, Cursor, ChatGPT, dan Claude.ai bekerja langsung dengan HyperLevel – dengan kunci sendiri atau lewat login (OAuth).
- **Alat Claude (MCP)** (5 langkah, sekitar 4 mnt, agensi) – Claude & lainnya bekerja langsung dengan HyperLevel: kontak, deal, kotak masuk, draf blog, laporan.
- **Agen AI** (10 langkah, sekitar 5 mnt) – Karyawan AI di setiap halaman: mencari, merangkum, membuat data, dan menyelesaikan tugas – dengan konfirmasi sebelum perubahan apa pun.
- **Penyedia AI (BYOK)** (8 langkah, sekitar 4 mnt) – Model apa pun dengan kunci Anda sendiri: OpenAI, Anthropic, Gemini, OpenRouter, Groq, model lokal, fal.ai, kie.ai, dan lainnya.
- **AI Studio: bangun aplikasi lewat chat (beta)** (5 langkah, sekitar 3 mnt) – Dengan kunci Claude, OpenAI, atau OpenRouter Anda sendiri, bangun aplikasi dan situs web kecil lewat chat, periksa di pratinjau, dan publikasikan di alamat sendiri.
- **Studio AI: gambar, video & suara** (12 langkah, sekitar 5 mnt) – Buat gambar, video, musik, dan suara dengan penyedia AI Anda sendiri (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs…) – dengan model apa pun.
- **Bengkel: minta wujudkan keinginan** (15 langkah, sekitar 6 mnt) – Dari satu keinginan menjadi rencana, setelah konfirmasi Anda menjadi penyiapan atau plugin sendiri – awalnya hanya untuk Anda.
- **Marketplace: temukan dan pasang plugin** (8 langkah, sekitar 4 mnt) – Plugin dengan kategori, pencarian, pratinjau langsung, dan ulasan – dipasang dengan daftar izin yang jelas.
- **Suara & pengenalan suara** (10 langkah, sekitar 6 mnt) – Suara sendiri untuk agen telepon dan agen AI, tombol mikrofon, voicemail sebagai teks – dengan penyedia Anda (ElevenLabs, OpenAI, Deepgram, lokal…).
- **Membuat alur kerja dengan AI** (8 langkah, sekitar 5 mnt) – Jelaskan proses dengan bahasa sehari-hari, periksa usulan, dan simpan sebagai draf.

### Pengaturan & saluran

- **Menu telepon, jadwal, dan antrean** (9 langkah, sekitar 7 mnt) – Sambut penelepon dengan pengumuman, arahkan lewat tombol, patuhi jam buka dan hari libur, bunyikan telepon di grup dan antrean – dan uji alurnya terlebih dahulu.
- **Membeli dan menetapkan nomor, serta panggilan per sumber** (5 langkah, sekitar 6 mnt) – Beli dan lepas nomor telepon di Twilio, beri setiap nomor tujuan, nomor pelacakan per kampanye dan nomor pool untuk situs web – dengan laporan panggilan per sumber.
- **Hubungkan kotak surat: Gmail & Outlook** (12 langkah, sekitar 5 mnt) – Hubungkan Gmail atau Outlook langsung: email di kotak masuk, balas dari HyperLevel di thread yang sama, arsipkan, label, draf, dan pengiriman terjadwal.
- **Mode ruang dan XR: bekerja dengan tatapan, pinch, dan headset** (9 langkah, sekitar 5 mnt) – Target besar untuk Vision Pro, Quest, dan Android XR, empat halaman berdampingan di layar raksasa headset – dan papan sebagai panel melayang di ruangan.
- **Amankan akun Anda** (6 langkah, sekitar 4 mnt) – Kata sandi, autentikasi dua faktor, perangkat yang masuk, dan terang/gelap.
- **Sesuaikan tampilan** (11 langkah, sekitar 5 mnt) – Tema, warna aksen, warna area, sidebar sempit, paket ikon, dan area mana yang muncul di menu.
- **Aplikasi & notifikasi push** (5 langkah, sekitar 3 mnt) – Pasang HyperLevel sebagai aplikasi dan dapatkan push untuk pesan, situs web mati, tugas, dan pembayaran.
- **Pengaturan: dasar-dasar** (11 langkah, sekitar 7 mnt) – Data perusahaan, pengiriman email dan SMS, data faktur, bidang kustom & tag, API.
- **Persetujuan & hukum** (11 langkah, sekitar 8 mnt) – Dapatkan persetujuan dengan bukti, banner cookie, teks hukum, dan halaman pesanan menurut hukum Jerman – sebagai draf, bukan nasihat hukum.
- **Saluran: WhatsApp, Messenger, Instagram** (5 langkah, sekitar 5 mnt) – Hubungkan aplikasi Meta agar pesan WhatsApp, Messenger, dan Instagram masuk ke kotak masuk.
- **Saluran lain: Telegram, Discord, Slack, push** (7 langkah, sekitar 6 mnt) – Hubungkan bot Telegram, komunitas Discord, Slack untuk tim, dan push browser ke kontak.
- **Teleponi & telepon browser** (5 langkah, sekitar 6 mnt) – Hubungkan Twilio, penerusan, jam kerja, voicemail – dan menelepon di browser.
- **Chat situs web** (5 langkah, sekitar 3 mnt) – Gelembung chat untuk setiap situs web – pesan masuk ke kotak masuk, dan asisten AI bisa membalas jika Anda mau.
- **Tim & akses** (6 langkah, sekitar 4 mnt, agensi) – Buat login karyawan dan klien, berikan izin per area, reset 2FA.
- **Akun cloud Anda** (11 langkah, sekitar 5 mnt) – Hanya untuk akun yang di-host: paket dan faktur, tim, pemakaian, ekspor data, dan hapus akun.
- **Migrasi: dari alat sebelumnya ke sini** (14 langkah, sekitar 7 mnt) – Pindahkan kontak, deal, tiket, proyek, halaman wiki, tabel, formulir, janji temu, dan lainnya dari 24 alat – dari Mailchimp hingga sevDesk – dengan pratinjau, uji coba, dan urungkan.
- **Periksa keterkirimaan email** (9 langkah, sekitar 5 mnt) – Periksa SPF, DKIM, DMARC, dan MX domain pengirim Anda dan salin catatan DNS yang kurang dengan petunjuk dalam bahasa Jerman – agar kampanye tidak masuk spam.
- **Memori pengetahuan (Cognee)** (9 langkah, sekitar 5 mnt) – Tanya graf pengetahuan dari wiki, catatan, tiket, dll. – hanya dengan yang secara eksplisit dibagikan subakun Anda, dengan penyamaran dan penghapusan.
- **Katalog integrasi & aplikasi** (7 langkah, sekitar 4 mnt) – Apa yang terhubung dan apa lagi yang mungkin: semua integrasi dengan status, petunjuk, dan jalan langsung ke penyiapan.
- **Composio: hubungkan 250+ aplikasi** (9 langkah, sekitar 6 mnt) – Hubungkan Slack, HubSpot, Shopify, Google Sheets, dll. lewat Composio, gunakan di alur kerja, terima peristiwa aplikasi, dan bagikan ke AI & MCP.
- **Nango: aplikasi dengan aplikasi OAuth sendiri** (7 langkah, sekitar 5 mnt) – Hubungkan ratusan API lewat Nango – agensi menyiapkan satu aplikasi OAuth per penyedia sekali saja, subakun cukup klik “Hubungkan”.
- **Server MCP eksternal sebagai alat** (8 langkah, sekitar 6 mnt) – Hubungkan GitHub, Notion, Linear, Zapier, dll. lewat MCP: setujui alat, gunakan di alur kerja dan agen AI, teruskan ke Claude dan Codex.
- **Zapier, Make & n8n (REST hook)** (7 langkah, sekitar 5 mnt) – Kunci API per alat, pemicu instan lewat REST hook, log pengiriman, dan referensi API.
- **Migrasi dari HubSpot** (8 langkah, sekitar 5 mnt) – Ambil kontak, perusahaan, deal, catatan, tugas, aktivitas, dan tiket dari HubSpot – dengan uji coba dan progres.
- **Aplikasi untuk ponsel & widget** (7 langkah, sekitar 4 mnt) – Pasang dan pasangkan aplikasi Android, kelola perangkat yang dipasangkan, widget, dan notifikasi.
- **iPhone & iPad: HyperLevel sebagai aplikasi** (9 langkah, sekitar 4 mnt) – Tambahkan ke layar utama, aktifkan notifikasi dan angka di ikon, tampilan iPad, dan pintasan keyboard.

### Agensi & operasional

- **SDM: cuti, ketidakhadiran, karyawan** (13 langkah, sekitar 7 mnt) – Ajukan dan setujui cuti, kalender tim, data karyawan dengan bidang gaji terlindungi, dan daftar periksa untuk karyawan masuk dan keluar.
- **Ikhtisar agensi** (7 langkah, sekitar 5 mnt, agensi) – Semua proyek dengan angka kunci dan status situs web, kontak, deal, tugas, dan dokumen lintas proyek.
- **Klien & snapshot** (5 langkah, sekitar 4 mnt, agensi) – Klien baru dalam hitungan detik: subakun dari paket awal, login klien, branding sendiri.
- **Mode SaaS** (5 langkah, sekitar 5 mnt, agensi) – Jual subakun sebagai langganan: paket, halaman pendaftaran, batas, pembayaran lewat Stripe agensi.
- **Operasional cloud** (12 langkah, sekitar 7 mnt, agensi) – Menjalankan versi yang di-host: angka kunci, pelanggan, harga, fair use, pembayaran gagal, Stripe, dan teks hukum.
- **White label & domain** (7 langkah, sekitar 5 mnt, agensi) – Nama, logo, warna, dan domain aplikasi sendiri – dan domain untuk situs web klien.
- **Login: SSO, passkey & aturan** (7 langkah, sekitar 6 mnt, agensi) – Cara tim dan klien masuk: Google, Microsoft, GitHub, Apple, penyedia SSO sendiri, passkey, link email – dengan aturan untuk akun baru dan 2FA.
- **Integrasi: OAuth, kotak surat, Postiz** (5 langkah, sekitar 5 mnt, agensi) – Aplikasi Google/Microsoft untuk kalender & profil Google, sinkronisasi kotak surat IMAP, dan Social Planner.
- **Sinkronisasi Todoist** (5 langkah, sekitar 3 mnt, agensi) – Sinkronkan tugas semua proyek dengan Todoist Anda ke dua arah.
- **Mirror Supabase** (5 langkah, sekitar 3 mnt, agensi) – Proyek, kontak, deal, tugas, faktur, dan dokumen terus-menerus ke Supabase Anda.
- **Operasional: backup, log, gangguan** (6 langkah, sekitar 6 mnt, agensi) – Ambil backup, baca log, periksa sumber daya server – dan apa yang harus dilakukan jika situs web mati.
- **Link mitra** (5 langkah, sekitar 2 mnt, agensi) – Link “Buat akun” ke penyedia: ganti link mitra, nonaktifkan satu per satu atau seluruhnya, dan lihat klik.
