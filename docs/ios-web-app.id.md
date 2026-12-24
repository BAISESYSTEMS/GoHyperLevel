[English](ios-web-app.md) · [Español](ios-web-app.es.md) · [Français](ios-web-app.fr.md) · [Português](ios-web-app.pt.md) · [Italiano](ios-web-app.it.md) · [Türkçe](ios-web-app.tr.md) · **Bahasa Indonesia** · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad, dan perangkat lipat: aplikasi web yang dapat diinstal

Sengaja tidak ada aplikasi iOS native: HyperLevel berjalan di iPhone dan iPad sebagai **aplikasi web dari Layar Utama** – jendela sendiri
tanpa bilah browser, ikon dengan nama dan logo agensi Anda, notifikasi push, angka di ikon, serta tata letak yang dibuat untuk
ponsel, iPad (potret, lanskap, Split View, Stage Manager) dan perangkat lipat seperti iPhone Duo. Tanpa App Store, tanpa peninjauan,
tanpa proses build: pembaruan cukup dengan deploy.

| Bagian | Fungsinya | Lokasi |
| --- | --- | --- |
| **Instalasi** | Meta layar utama, ikon sentuh dalam semua ukuran, gambar peluncuran untuk setiap layar iPhone/iPad/perangkat lipat saat ini dalam mode terang dan gelap, serta manifest dengan `display: standalone`; semuanya dalam warna, nama, dan logo agensi Anda | `web/index.html` (baris head dibuat saat build), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Panduan instalasi** | Lembar ramah “Tambah ke Layar Utama” dengan ikon Bagikan yang digambar, ditampilkan beberapa detik setelah masuk di iOS (tidak pernah di aplikasi yang sudah terinstal), diingat per orang | `web/src/ios/InstallSheet.tsx`, juga *Pengaturan → Akun saya → iPhone & iPad* |
| **Push** | Web Push dari aplikasi yang terinstal (iOS/iPadOS 16.4+), tombol eksplisit **Aktifkan notifikasi**, ketukan pada notifikasi membuka halaman yang tepat | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Badge** | Jumlah pesan belum dibaca di ikon aplikasi (Badging API) – diatur oleh aplikasi dan oleh setiap pesan push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Tata letak ponsel** | Di bawah 600 px: bilah bawah (Beranda, Pesan, Kontak, Tugas, Lainnya), satu panel dalam satu waktu, peka terhadap keyboard | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Tata letak iPad / terbuka** | Mulai 600 px: bilah samping sebagai rail; mulai 720 px: daftar + data berdampingan (kotak masuk, kontak, tugas; kontak hanya saat sebuah kontak dibuka – selain itu tabel penuh), deal terbuka sebagai drawer | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Keyboard, pena, penunjuk** | ⌘K, ⌘N, ⌘/ (tahan ⌘ untuk ikhtisar), Esc; Apple Pencil menulis ke setiap bidang (Scribble); status hover dengan penunjuk, tanpa hover yang menempel setelah ketukan | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Semuanya dibangun dari bagian yang sudah ada (service worker, Web Push, manifest, branding white-label); tidak perlu layanan baru, tidak
ada pengaturan dari pihak self-hoster, dan tidak ada paket npm. Web Push dan instalasi memerlukan **HTTPS** (sertifikat asli, atau `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Apa yang sudah diuji, dan apa yang belum

Jelaskan hal ini dengan terang saat Anda menjanjikan sesuatu kepada pelanggan.

- **Diuji di repositori ini:** logika murni (deteksi, petunjuk instalasi dengan penutupan, langkah push, badge, bagikan, keyboard,
  kelas lebar, pembacaan lipatan), server (manifest, ikon white-label dan gambar peluncuran yang digambar per merek, jumlah badge, payload
  push), service worker terhadap cache palsu (badge pada push, klik notifikasi yang tidak pernah keluar dari aplikasi, perubahan
  langganan, halaman offline, ukuran cache), penjaga CSS (dvh, bidang 16 px, kurung kurawal seimbang), dan **tata letak di Chromium
  headless dengan user agent iOS dan viewport iPhone 15, iPhone SE, iPad Pro 12,9" (lanskap dan potret), iPad mini, Split View
  (507 dan 678 px) serta iPhone Duo (terlipat dan terbuka), terang dan gelap** – `npm run ios:shots`. Proses yang sama **mengganti
  jendela 466×678 → 890×626 → 466×678 dalam satu sesi dan memeriksa bahwa rute, halaman, posisi gulir, dialog terbuka, menu terbuka, teks
  yang diketik, pilihan, dan fokus tetap bertahan tanpa memuat ulang.**
- **Belum diuji di perangkat keras:** iPhone, iPad, atau iPhone Duo yang sebenarnya. Chromium bukan WebKit: bilah alat Safari sendiri, keyboard
  di layar (disimulasikan dengan mengecilkan viewport visual), instalasi ke layar utama, layanan push Apple, dan Badging
  API berperilaku seperti yang didokumentasikan Apple, tetapi tidak dijalankan di sini. Laporkan setiap perbedaan beserta perangkat dan versi iOS-nya.

<a id="install"></a>
## Instalasi

1. Buka HyperLevel di **Safari** dan masuk (browser lain di iOS/iPadOS 16.4+ juga dapat menambahkan aplikasi web; browser dalam aplikasi seperti
   milik Instagram atau Gmail tidak bisa – buka tautannya di Safari).
2. Ketuk **Bagikan** (iPhone: bilah bawah, iPad: kanan atas; di iOS yang lebih baru bisa berada di bawah **⋯**), gulir, ketuk
   **Tambah ke Layar Utama**, biarkan **Buka sebagai Aplikasi Web** tetap aktif, ketuk **Tambah**.
3. Mulai sekarang buka HyperLevel dari ikon itu. Anda harus **masuk sekali lagi** di dalam aplikasi: Safari dan aplikasi Layar Utama tidak
   berbagi cookie. Sesi kemudian berlangsung selama login Anda berlaku (cookie punya masa berlaku, sehingga bertahan saat aplikasi ditutup).

Lembar ini muncul sendiri beberapa detik setelah Anda masuk di iPhone atau iPad dalam browser. *Mengerti* menyembunyikannya
selama dua minggu, kedua kalinya selama dua bulan, ketiga kalinya (atau *Jangan tampilkan lagi*) untuk selamanya – diingat per orang pada perangkat
itu. Lembar ini tidak pernah muncul di dalam aplikasi yang terinstal, di dalam aplikasi Android, atau di sistem lain. Panduan yang sama selalu ada di
*Pengaturan → Akun saya → iPhone & iPad*.

### White label

**Nama, warna, dan logo** agensi (*Agensi → Branding*, atau branding milik klien di domainnya sendiri) digunakan untuk

- manifest (`name`, `short_name`, `theme_color`) dan `apple-mobile-web-app-title`,
- **ikon sentuh** (120, 152, 167, 180, dan 1024 px – buram dan penuh hingga tepi, iOS membulatkan sudutnya sendiri) serta ikon Android
  (192, 512, dan 512 maskable), digambar di server dalam warna merek dengan logo (PNG/JPEG yang diunggah atau ditautkan; SVG atau tanpa
  logo menghasilkan huruf pertama dari nama),
- **gambar peluncuran**: ikon aplikasi dan nama pada warna latar aplikasi sendiri, terang dan gelap, untuk setiap layar yang tercantum di
  `server/services/pwa-devices.ts`.

Tanpa perubahan branding, ikon HyperLevel bawaan digunakan (diskalakan dari `icon-1024.png`). Gambar dibuat sesuai permintaan (beberapa
milidetik; gambar iPad terbesar sekitar 150 ms), disimpan di memori, dan di-cache oleh browser selama satu jam.

> **iOS membaca nama, ikon, dan gambar peluncuran saat aplikasi ditambahkan.** Setelah mengubah branding, hapus aplikasi dari
> Layar Utama lalu tambahkan lagi untuk melihat tampilan barunya.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notifikasi push di iPhone dan iPad

Apa yang disyaratkan Apple, dan bagaimana HyperLevel memenuhinya:

| Persyaratan | Di HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 atau lebih baru** | Halaman pengaturan menyampaikannya bila versinya lebih lama (`push-flow.ts`). |
| Aplikasi harus **ada di Layar Utama** (tab Safari tidak punya `PushManager`) | `display: standalone` di manifest; halaman pengaturan menjelaskan “Tambahkan ke layar utama dulu” dengan tombol untuk panduannya. |
| Izin hanya boleh diminta **dari sebuah ketukan** | *Pengaturan → Akun saya → Notifikasi → **Aktifkan notifikasi***: `await` pertama pada handler klik adalah `Notification.requestPermission()`. |
| **Setiap** push harus menampilkan notifikasi (push senyap membuat langganan dihapus) | Service worker selalu menampilkannya – notifikasi umum bila payload tidak terbaca. |
| Kontak **VAPID** yang valid | Alamat email admin, atau `PGHL_PUSH_CONTACT` (alamat `mailto:` atau `https:`). Endpoint Apple `web.push.apple.com` diterima. |

Halaman pengaturan memandu langkah-langkahnya: *Instal dulu* → *Aktifkan notifikasi* → *aktif* (dengan pilihan hal yang ingin diberi tahu
dan tombol tes); *diblokir* menjelaskan di mana letak sakelarnya (iOS **Pengaturan → Notifikasi → HyperLevel**); *Hubungkan ulang
perangkat* muncul saat iOS sudah memberi izin tetapi perangkat ini tidak terdaftar lagi (iOS mengganti langganan, atau orang
lain masuk). Service worker juga berlangganan ulang sendiri saat layanan push mengganti langganan (`pushsubscriptionchange`).

**Tautan dalam dari notifikasi.** Ketukan pada notifikasi membuka atau memfokuskan aplikasi yang terinstal dan menampilkan halaman yang dimaksud
(`/app/conversations/<id>`, `/app/tasks`, …) di subakun yang tepat (`?loc=`). Hanya jalur di dalam `/app` yang pernah dibuka; yang lain
mendarat di halaman mulai.

<a id="the-number-on-the-app-icon"></a>
### Angka di ikon aplikasi

Ikon menampilkan jumlah pesan belum dibaca (semua subakun yang boleh Anda lihat, hanya jika Anda boleh menggunakan kotak masuk; angka di bilah bawah hanya menghitung subakun yang ada di layar). Angka ini diatur

- oleh aplikasi setiap kali tampil di depan, setelah bernavigasi, dan setiap 90 detik selama terlihat (`GET /api/app-badge`), serta
- oleh **service worker** dari angka `badge` di dalam setiap pesan push – sehingga tetap benar saat aplikasi ditutup.

Angka hilang pada 0. iOS hanya mengizinkan badge setelah notifikasi diizinkan. Browser tanpa Badging API tidak menampilkan apa-apa.

<a id="layouts"></a>
## Tata letak

Tata letak bergantung pada **lebar jendela, tidak pernah pada user agent**, sehingga kode yang sama melayani ponsel, iPad di Split View, jendela
Stage Manager, dan perangkat lipat yang dibuka.

| Lebar | Kelas | Yang Anda dapatkan | Perangkat |
| --- | --- | --- | --- |
| di bawah 600 px | compact | bilah bawah, menu sebagai drawer di balik **Lainnya**, daftar **atau** data (dengan *‹ Daftar* / *‹ Tugas*) | iPhone (320–440 px), iPhone Duo terlipat (466), iPad Slide Over dan Split View 1/3 (320–507) |
| 600 – 1023 px | medium | bilah samping sebagai rail ikon, selalu; mulai **720 px** daftar dan data berdampingan | iPad potret (744–834), Split View 1/2 dan 2/3, iPhone Duo terbuka (626 tegak, 890 dipegang melebar), iPhone lanskap |
| 1024 px ke atas | expanded | bilah samping penuh (atau rail pilihan Anda), tiga kolom di kotak masuk | iPad lanskap, jendela Stage Manager, desktop |

Bila dua panel muat, pilihannya ditentukan oleh CSS container query pada kotak itu sendiri (`MasterDetail.tsx`): **kotak masuk** (tampilan | daftar | percakapan,
menciut selangkah demi selangkah), **kontak** (daftar | kontak), **tugas** (daftar | tugas dengan judul, deskripsi, tanggal jatuh tempo, dan status selesai).
Sebuah **deal** terbuka sebagai drawer di kanan sehingga pipeline tetap terlihat. Bila lebih sempit, halaman yang sama menampilkan satu panel dalam satu waktu.

**Keyboard.** Keyboard di layar mengecilkan viewport visual tetapi tidak mengecilkan viewport tata letak di iOS. `viewport.ts` mengukur
selisihnya (`visualViewport`), mengatur `--vv-h`/`--kb-h` dan `data-keyboard="open"`; shell kemudian mengikuti bagian yang terlihat, bilah bawah
menyingkir, composer tetap di atas tombol, dan bidang yang difokuskan digulir ke dalam tampilan.

**Nuansa native.**

| Topik | Yang dilakukan |
| --- | --- |
| Notch, Dynamic Island, indikator beranda | `viewport-fit=cover` dan `env(safe-area-inset-*)` pada shell, bilah atas, bilah bawah, drawer, dialog, toast, dan tombol mengambang. Gaya bilah status adalah `default`: tetap terbaca dalam mode terang dan gelap (`black-translucent` selalu menggambar teks putih, yang hilang pada header terang, dan tidak dapat mengikuti tema). |
| `100vh` | Setiap ukuran `vh` punya kembaran `dvh` tepat setelahnya (dijaga oleh sebuah tes) – bilah alamat dan indikator beranda bergerak. |
| Zoom | Bidang berukuran 16 px di layar sentuh (iOS memperbesar bidang yang lebih kecil); **zoom cubit tidak diblokir** (aksesibilitas). `touch-action: manipulation` menghilangkan jeda ketuk dua kali. |
| Pantulan | Halaman di belakang tidak pernah memantul (`overscroll-behavior`); area gulir memantul sendiri. |
| Tarik untuk menyegarkan | Di aplikasi yang terinstal, menarik halaman ke bawah di bagian atas akan memuatnya lagi (tidak pada halaman dengan gestur sendiri: kanvas, papan, wiki, editor; tidak saat keyboard terbuka). |
| Sentuhan | Target minimal 44 px; tanpa kilatan ketuk abu-abu tetapi dengan status ditekan; tanpa `:hover` yang menempel setelah ketukan; tombol tindakan yang muncul perlahan saat hover tetap terlihat. |
| File yang dijatuhkan | File yang dijatuhkan di luar area unggah tidak lagi menggantikan aplikasi dengan file itu. |

## iPad

- **Split View, Slide Over, Stage Manager:** lebar apa pun mulai 320 px berfungsi, tidak ada pemeriksaan perangkat. Kelas di atas berubah
  saat Anda menggeser pembagi atau mengubah ukuran jendela; tidak ada yang dimuat ulang dan tidak ada yang hilang.
- **Keyboard fisik:** ⌘K lompat, ⌘N tindakan utama halaman (“+ Kontak”, “+ Peluang” …), ⌘B bilah samping, ⌘Z urungkan, ⌘⏎ kirim/simpan, Esc menutup
  dialog, menu, atau ikhtisar; **⌘/** menampilkan semuanya, dan **menahan ⌘ selama satu detik** menampilkan daftar singkat (overlay “tahan ⌘”
  bawaan sistem tidak tersedia untuk aplikasi web). Kotak masuk punya tombol sendiri (`?` mencantumkannya). Urutan tab mengikuti halaman.
- **Trackpad dan mouse:** status hover dan tooltip pada rail, menu klik kanan di tempat yang ada di desktop (kanvas),
  seret dan lepas kartu pipeline dan tiket serta file ke area unggah (kanvas, wiki, studio video, pustaka media).
- **Apple Pencil:** bidang standar, sehingga **Scribble** mengubah tulisan tangan menjadi teks di setiap bidang; kanvas menggambar dengan
  Pointer Events dan **tekanan pena** (`pointerType: 'pen'`).
- **Lembar Bagikan:** faktur (*Bagikan* di samping *Lihat / PDF*) dan ekspor (laporan sebagai CSV, kalkulator laba) melewati
  lembar bagikan sistem di aplikasi yang terinstal – Mail, Pesan, AirDrop, *Simpan ke File*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo dan perangkat lipat lainnya

iPhone Duo adalah iPhone lipat (2026). Viewport CSS di bawah berasal dari **pihak ketiga** (webmobilefirst.com, screensize.io)
yang menyebut Apple belum menerbitkan nilai browser – anggap sebagai perkiraan; **tidak ada bagian tata letak yang bergantung padanya**:

| Kondisi | Viewport (CSS px, 3×) | Kelas | Tata letak |
| --- | --- | --- | --- |
| terlipat (5,4") | 466 × 678 | compact | ponsel: bilah bawah, satu panel |
| terbuka (7,6"), dipegang melebar | 890 × 626 | medium | rail, daftar + percakapan berdampingan |
| terbuka, dipegang tegak | 626 × 890 | medium | rail, satu panel dalam satu waktu (di bawah 720 px) |

**Melipat dan membuka tetap mempertahankan posisi Anda.** Kelas lebar diganti pada `<html>` dalam frame yang sama dengan perubahan ukuran; halaman tidak
dipasang ulang: rute, posisi gulir, dialog terbuka, drawer menu terbuka, teks yang diketik, pilihan, dan fokus tetap ada. Dua detail membuat hal itu
berhasil untuk panel yang hanya ada di satu tata letak: daftar dan data tetap terpasang mana pun yang ditampilkan (`MasterDetail`), dan posisi baca
sebuah percakapan – digulir oleh seluruh utas saat terlipat dan oleh daftar pesan saat terbuka – dibawa sebagai bagian dari
tinggi gulir (`viewport.ts`). `npm run ios:shots` memeriksa semuanya pada putaran 466×678 → 890×626 → 466×678.

**Engsel.** Jika browser melaporkannya (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`),
`html` mendapat `data-segments="2"` dan `--hinge-gap`, kotak masuk menyejajarkan daftarnya dengan segmen pertama, dan dialog menjauh dari celah.
Saat ini Safari tidak menyediakan semua ini; tata letak tidak membutuhkannya.

Gambar peluncuran dan ikon tersedia untuk kedua layar (`iphone-duo-folded`, `iphone-duo-open` di `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Offline dan ketangguhan

- **Service worker** (`web/public/sw.js`): shell aplikasi disajikan dari cache hanya bila setiap file yang disebutnya sudah di-cache (shell yang setengah
  ter-cache akan memulai halaman kosong); file ber-hash di-cache hanya bila isinya sesuai namanya; jawaban `/api` adalah cadangan offline,
  **dibatasi 80 entri per perangkat** dan dihapus saat keluar; halaman tersendiri (“Anda sedang offline”, mode gelap, area aman,
  *Coba lagi*) muncul bila belum ada yang di-cache.
- **Penyimpanan di iOS:** Safari menghapus penyimpanan situs yang ditulis skrip setelah 7 hari tanpa kunjungan; **aplikasi yang ditambahkan ke Layar Utama dikecualikan dari
  batas itu** (Intelligent Tracking Prevention milik WebKit), tetapi iOS tetap dapat menghapus penyimpanan saat disk penuh. Aplikasi meminta penyimpanan
  persisten (`navigator.storage.persist()`, iOS 17+), menjaga cache tetap kecil, dan tidak pernah bergantung padanya: cache yang hilang berarti
  start pertama yang lebih lambat, bukan kehilangan data (semuanya tersimpan di server Anda).
- **Penjaga boot** (`web/public/boot-guard.js`): jika aplikasi tidak mulai dalam 10 detik, halaman kosong diganti dengan halaman sederhana
  (apa yang salah, *Muat ulang*, *Hapus data offline*), di dalam area aman, dan melaporkannya untuk pengguna yang mengizinkan laporan kesalahan.
- **Kamera dan file:** bidang unggah mencantumkan tipe file-nya (`accept="image/png,image/jpeg,…"`), sehingga iOS menawarkan *Pustaka Foto*, *Ambil
  Foto*, dan *File*; atribut `capture` sengaja tidak diatur – atribut itu akan memaksa kamera dan menyembunyikan pustaka.
- **Share target:** Web Share Target API (menerima kiriman dari aplikasi lain) **tidak tersedia di Safari**, sehingga manifest tidak punya
  `share_target`. Membagikan keluar dari HyperLevel berfungsi (lihat di atas).

<a id="deep-links-what-ios-allows"></a>
## Tautan dalam: yang diizinkan iOS

- **Notifikasi** membuka aplikasi yang terinstal (lihat di atas).
- **Tautan di email, pesan, dan aplikasi lain terbuka di Safari, bukan di aplikasi yang terinstal.** iOS tidak punya Universal Links untuk aplikasi
  web Layar Utama dan tidak ada penangkapan tautan. Tautan ke `/app/…` menampilkan halaman di Safari; masuklah di sana, atau buka aplikasi dari Layar Utama
  lalu bernavigasi. (Aplikasi Android membuka tautan seperti itu.)
- **Di dalam aplikasi**, tautan ke halaman di luar cakupan `/app` – faktur publik (`/i/…`), halaman reservasi, layar persetujuan OAuth milik
  penyedia lain – terbuka di browser kecil dalam aplikasi dengan tombol *Selesai*. Begitulah iOS memperlakukan tautan di luar cakupan; menghubungkan
  Google atau Microsoft dari aplikasi yang terinstal bisa berakhir di jendela itu – ketuk *Selesai* dan buka lagi halamannya.

<a id="limits-compared-with-a-native-app"></a>
## Batasan dibandingkan aplikasi native

| | Aplikasi web di iPhone/iPad | Aplikasi native |
| --- | --- | --- |
| Instalasi | Safari → Tambah ke Layar Utama (dipandu) | App Store |
| Push | iOS 16.4+, aplikasi terinstal, satu ketukan untuk mengizinkan; tanpa media kaya, tanpa tindakan di layar kunci selain dua tombol | semua yang ditawarkan APNs, peringatan kritis |
| Widget, Siri/Shortcuts, Live Activities, ekstensi Bagikan, Spotlight | **tidak ada** | ada |
| Pekerjaan latar belakang | tidak ada saat aplikasi ditutup (push membangunkan service worker sebentar) | background fetch, lokasi, panggilan VoIP |
| Tautan dari aplikasi lain | terbuka di Safari | Universal Links membuka aplikasi |
| Offline | shell dan jawaban terakhir | apa pun yang disimpan aplikasi |
| Panggilan telepon | telepon browser selama aplikasi terbuka; tanpa CallKit | CallKit |
| Haptik | tidak tersedia | ada (sengaja dilewati) |
| Biometrik | Passkey (Face ID/Touch ID) untuk masuk berfungsi | ada |
| Pembaruan | langsung pada start berikutnya | melalui toko |

<a id="troubleshooting"></a>
## Pemecahan masalah

| Gejala | Penyebab dan solusi |
| --- | --- |
| Tidak ada “Tambah ke Layar Utama” di lembar Bagikan | Browser dalam aplikasi (Instagram, Gmail …): buka halaman di Safari. Tab penjelajahan pribadi di versi iOS lama juga tidak dapat menambahkan. |
| Setelah instalasi, aplikasi meminta login lagi | Safari dan aplikasi Layar Utama menyimpan cookie terpisah – masuk sekali di dalam aplikasi. |
| “Aktifkan notifikasi” tidak ada | Anda masih di Safari: buka HyperLevel dari ikon Layar Utama. iOS harus 16.4 atau lebih baru. |
| Dialog iOS tidak pernah muncul / “diblokir” | Izin pernah ditolak. iOS **Pengaturan → Notifikasi → HyperLevel** (atau nama aplikasi) → izinkan. |
| Notifikasi tes sampai tetapi yang asli tidak | Mode Fokus dan *Notifikasi → Pengiriman* menyembunyikannya; periksa juga pilihan hal yang ingin diberi tahu (*Akun saya*). |
| “Hubungkan ulang perangkat” | iOS mengganti langganan. Ketuk tombolnya; izin hanya dibutuhkan sekali. |
| Tidak ada angka di ikon | Notifikasi harus diizinkan; 0 belum dibaca tidak menampilkan apa-apa. Periksa *Akun saya → iPhone & iPad*. |
| Nama atau ikon masih yang lama | iOS membacanya saat aplikasi ditambahkan: hapus aplikasi lalu tambahkan lagi. |
| Layar kosong setelah pembaruan | Penjaga boot menampilkan halaman setelah 10 dtk; *Muat ulang*, lalu *Hapus data offline* bila berlanjut. Juga: tutup aplikasi sepenuhnya dan buka lagi. |
| Keyboard menutupi bidang | Laporkan beserta versi iOS – tata letak mengikuti `visualViewport`; keyboard pihak ketiga kadang melaporkan tingginya terlambat. |
| Tata letak terlihat seperti ponsel di iPad | Jendela lebih sempit dari 600 px (Slide Over, Split View sempit) – itu tata letak ponsel secara desain. |

<a id="for-developers"></a>
## Untuk developer

| Bagian | File |
| --- | --- |
| Tabel perangkat (ukuran CSS × rasio piksel, satu baris per layar), baris head, media query gambar peluncuran | `server/services/pwa-devices.ts` (tanpa impor; build menggunakannya) |
| Manifest, merek white-label, penggambaran ikon dan gambar peluncuran | `server/services/pwa-ios.ts` |
| Rute `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Baris head ke `index.html` saat build (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Deteksi, kelas lebar, keyboard, engsel | `web/src/ios/platform.ts`, `viewport.ts` |
| Petunjuk instalasi, langkah push, badge, bagikan, pintasan, tab | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Bilah bawah, lembar instalasi, kartu pengaturan, lembar pintasan, tarik untuk menyegarkan, daftar + data | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Gaya | `web/src/ios/ios.css` (shell, dimuat bersama entri), `ios-sheet.css` (lazy) |
| Tes | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts`; uji di browser: `npm run ios:shots` |

Perangkat baru adalah satu baris di `IOS_DEVICES` – baris head, ukuran gambar yang diizinkan, dan tes mengikutinya. Halaman daftar + data baru adalah
`<MasterDetail open={!!id} list={…} detail={…} />`; baris dalam daftar boleh membawa `.md-sub` untuk baris kedua di daftar yang sempit.
Ukuran gambar peluncuran masuk daftar putih (`SPLASH_SIZES`): rute tidak dapat diminta untuk gambar sembarang.

Environment: `PGHL_PUSH_CONTACT` (kontak push, `mailto:` atau `https:`). Tidak ada yang lain.
