[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · [Français](academy.fr.md) · [Português](academy.pt.md) · [Italiano](academy.it.md) · [Türkçe](academy.tr.md) · **Bahasa Indonesia** · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Akademi – tur terpandu

**Akademi** (menu *Akademi*, paling bawah di atas *Pengaturan*) mengajarkan semua orang cara menjalankan perusahaan dengan aplikasi – langsung di antarmuka yang asli: tur menyorot bidang atau tombol, menjelaskannya dalam satu dua kalimat, memberi tahu apa yang perlu diklik atau diketik, menunggu sampai Anda melakukannya (atau Anda mengklik “Lanjut”), lalu melanjutkan – bila perlu melintasi beberapa halaman.

![Akademi dengan tur yang sedang berjalan: langkah pertama mengarah ke panduan lengkap dengan 14 bab](assets/academy.png)

<a id="what-is-included"></a>
## Isinya

- **Panduan lengkap “Mengambil alih perusahaan”** – 14 bab untuk penerus, total sekitar lima jam, setiap bab berdiri sendiri dan bisa dilanjutkan kapan saja: Akses & keamanan → Ikhtisar agensi → Rutinitas harian (dengan tiket dan dasbor Anda sendiri) → Klien & proyek (dengan perusahaan, objek kustom, dan properti) → Pemasaran (dengan lead scoring dan dasbor pemasaran) → Situs web & funnel → Kursus & komunitas → Pendapatan → Reputasi → Layanan & dukungan → AI → Pengaturan & integrasi (dengan katalog integrasi, Zapier/Make/n8n, impor HubSpot, dan aplikasi Android) → Operasional → Daftar periksa akhir.
- **Kursus “Menjalankan perusahaan Anda dengan HyperLevel”** – sepuluh pelajaran untuk pendiri yang menjalankan perusahaannya sendiri dengan aplikasi (penyiapan perusahaan, penjualan, pemasaran, layanan pelanggan, keuangan, proyek & waktu, AI & otomatisasi, metrik & rutinitas mingguan, privasi & kepatuhan, penskalaan), masing-masing dengan tugas 10 menit di antarmuka yang asli; punya grup dan lencana sendiri di Akademi. Versi cetak: [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (dibuat dari `web/src/tour/content/company.ts` melalui `web/src/tour/company-course.ts`), serta buku panduan operasional yang menyertainya: [company-playbook.md](company-playbook.md).
- **Tur modul** – lebih dari 110 tur, satu untuk setiap area dengan 5–15 langkah, dalam sepuluh grup: Langkah pertama, Pelanggan & operasional harian, Pemasaran, Situs web & kursus & komunitas, Pendapatan, Reputasi, Layanan & dukungan, AI, Pengaturan & saluran, serta Agensi & operasional. Daftar lengkap dengan jumlah langkah dan durasinya ada di [lampiran buku panduan](handbook.md#appendix-all-module-tours) dan di Akademi itu sendiri.
- **“?” di kanan atas** – di setiap halaman: tur yang cocok persis dengan halaman ini, “Lanjutkan”, dan panduan lengkap.
- **Progres & lencana** – disimpan per orang di server: tur yang dimulai, tur yang selesai (✓), langkah terakhir. Jika Anda memuat ulang halaman, Anda langsung kembali ke tur yang sedang berjalan.
- **Perusahaan latihan** (khusus agensi) – subakun tersendiri “Perusahaan latihan (Akademi)” dengan kontak rekaan (beserta perusahaannya), deal, tugas, satu janji temu, satu formulir, satu situs web, produk, satu faktur, satu kampanye, satu alur kerja, dua tiket, satu artikel bantuan, objek kustom “Proyek” dengan dua data, label asosiasi, dan satu model lead scoring (semua email `…@example.com`). Email dan SMS di sana diatur ke “Hanya simpan” – tidak ada yang dikirim. Tur dengan latihan menawarkan untuk pindah ke sana di awal. Buat dan hapus di Akademi; selama Anda berada di dalamnya, pemberitahuan kuning di bagian atas mengingatkan bahwa semuanya hanya latihan.
- **Status serah terima** (khusus agensi) – apa yang sudah disiapkan dan apa yang masih kurang (pengiriman email/SMS, detail faktur, saluran, teleponi, telepon browser, asisten AI, agen telepon AI, Stripe, Google, chat situs web, social planner, layanan – penugasan, kotak masuk dukungan, pusat bantuan, dan tiket terbuka tanpa penanggung jawab –, migrasi HubSpot, white label, domain, OAuth, kotak surat, Supabase, Todoist, SaaS, cadangan, kunci agensi, aplikasi Android dengan ponsel yang dipasangkan), **siapa yang punya akses** (dengan status 2FA) dan **hal yang masih terbuka** (admin tanpa 2FA, penyiapan wajib yang belum ada, situs web yang mati, tugas yang terlambat). Datanya dibaca dari endpoint status yang sudah ada – kata sandi, token, dan kunci tidak pernah ditampilkan.
- **Buku panduan** – seluruh panduan lengkap sebagai dokumen (*Akademi → Buku panduan*), untuk dicetak atau “Simpan sebagai PDF”. Versi yang sama tersedia sebagai Markdown di [handbook.md](handbook.md) (Jerman: [handbook.de.md](handbook.de.md)); di aplikasi, bahasanya mengikuti bahasa antarmuka.
- **Panduan di dalam aplikasi** – di akhir setiap tur, “Selengkapnya” mengarah ke panduan yang sesuai dari `docs/`, langsung di aplikasi (hanya saat sudah masuk; login pelanggan hanya melihat panduan tanpa detail server).

<a id="getting-started"></a>
## Memulai

Akademi ditawarkan di tempat yang Anda butuhkan:

- **Kartu sambutan “Siap dalam 10 menit – mulai Akademi”** – di beranda (dasbor dan ikhtisar agensi) sampai tur pertama (“Kenali aplikasi”) selesai; di demo selalu tampil (semua pengunjung memakai satu login bersama). ✕ menyembunyikannya di browser ini. Login baru juga melihatnya di bagian atas dialog “Apa yang ingin Anda lakukan?” pada mode sederhana – “Mulai Akademi” membawa tujuan yang dipilih dan membuka tur.
- **“Belajar” / “Mulai tur”** – di tampilan kosong area utama (kontak, percakapan, kalender, formulir, situs web & funnel, alur kerja, kampanye), di header halaman dasbor, agensi, dan pengaturan, serta di banner demo (“Mulai tur terpandu”). Link ini memulai tur yang cocok dengan halaman; jika tidak ada, Akademi yang terbuka.
- **Menu bantuan “?”** – sampai tur pertama selesai, menu ini menampilkan “Belajar: siap dalam 10 menit”.
- **Menu** – di mode sederhana, *Akademi* adalah salah satu entri tetap (di samping dasbor, percakapan, kontak, kalender, tugas).

Secara teknis: `web/src/tour/learn.tsx` (kecil, memuat mesin tur hanya saat diklik; `Empty` punya prop `learn` untuk itu) dan `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Menggunakan Akademi

- **Lanjut / Kembali** menelusuri tur, **Lewati** melompat ke bab berikutnya di panduan lengkap (jika tidak, tur berakhir), **✕** atau **Esc** menjeda – kemajuan Anda tetap tersimpan. Jika ada dialog yang terbuka, Esc menutup dialog terlebih dahulu.
- Langkah dengan 👉 menunggu Anda: untuk sebuah klik, isian, pergantian halaman, atau pesan berhasil (“Disimpan”). “Lanjut” selalu berfungsi.
- **Kerjakan untuk saya** mengisi contoh pada beberapa langkah (mis. sebuah nama) – hanya untuk isian yang tidak berbahaya, tidak pernah saat mengirim atau menghapus.
- Di ponsel, penjelasan muncul sebagai bilah di bagian bawah; menu terbuka sendiri untuk tur jika diperlukan.
- Login pelanggan hanya melihat tur dan langkah untuk area yang boleh mereka gunakan; tur dan langkah agensi hanya untuk admin.

<a id="for-developers"></a>
## Untuk developer

- Tur adalah data biasa di `web/src/tour/content/*.ts` (tipe di `web/src/tour/types.ts`), mesinnya ada di `web/src/tour/engine.tsx`, halamannya di `web/src/pages/Academy.tsx`, servernya di `server/modules/academy.ts`.
- Sebuah langkah menunjuk elemen lewat `data-tour="key"` (pada `Link`, `Field`, `Stat`, `Check`, dan `Empty` melalui prop `tour`). Tersedia otomatis: `nav-<route>` (menu), `tab-<key>` (setiap tab), `page-head` / `page-title` / `page-actions` (header halaman), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Tambahkan atribut saja, jangan ubah tata letak.
- Jenis langkah: `info`, `click` (berlanjut setelah klik pada elemen), `navigate` (`to`: rute; `to: 'forms/'` = subhalaman apa pun), `fill` (menunggu sebuah nilai; untuk daftar pilihan, menunggu opsi dari `demo.fill`), `wait` (`toast`, `appear`, atau `route`). `route` membuka halaman sebelum langkah, `optional` mengizinkan elemen yang tidak ada (lalu `missing` menjelaskannya), `admin`/`perm` menyembunyikan langkah, `demo` adalah “Kerjakan untuk saya”.
- `tests/academy.test.ts` memeriksa bahwa setiap target ada sebagai `data-tour` di kode, rute dan tab itu nyata, link panduan menunjuk ke judul yang ada, dan `docs/handbook.md` / `docs/handbook.de.md` sudah mutakhir (dengan satu baris bahasa Inggris di `web/src/tour/handbook.en.ts` untuk setiap teks). Halaman ditentukan oleh semua `case '…':` di `web/src/main.tsx` (juga tanpa entri menu, mis. `properties`). Jika bab diberi nomor ulang, ID-nya berubah – sebuah migrasi di `server/modules/academy.ts` membawa kemajuan yang tersimpan (lihat `002-journey-service-chapter`). Setelah mengubah panduan lengkap, buat ulang buku panduan:

  ```
  npm run docs:gen
  ```

### API

| Metode | Path | Tujuan |
| --- | --- | --- |
| GET | `/api/academy` | Kemajuan per tur, tur yang berjalan, perusahaan latihan |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}` – simpan posisi; `active` = sedang berjalan (berlanjut setelah dimuat ulang) |
| DELETE | `/api/academy/tours/:id` | Reset sebuah tur |
| DELETE | `/api/academy/active` | Tidak ada tur yang berjalan lagi |
| POST / DELETE | `/api/academy/sandbox` | Buat (dengan data demo) / hapus perusahaan latihan – hanya admin |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Panduan dari `docs/` (admin semuanya, login pelanggan sebagian) |
