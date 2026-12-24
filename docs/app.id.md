[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · [Français](app.fr.md) · [Português](app.pt.md) · [Italiano](app.it.md) · [Türkçe](app.tr.md) · **Bahasa Indonesia** · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Menginstal aplikasi & notifikasi push

Dua cara untuk membawanya ke ponsel Anda: aplikasi web yang dapat diinstal (di bawah) atau [aplikasi Android](#aplikasi-android) asli.

Antarmukanya adalah aplikasi web yang dapat diinstal (PWA): memiliki ikon sendiri di layar utama atau menu mulai, jendela sendiri tanpa bilah browser, dapat dimulai secara offline (dengan data yang dimuat terakhir kali), dan mengirim kabar terbaru ke perangkat Anda lewat push.

<a id="installing"></a>
## Menginstal

- **Chrome / Edge (Windows, Mac, Linux, Android):** “Instal aplikasi” muncul di bagian bawah – atau gunakan ikon instal di sisi kanan bilah alamat. Ada juga tombol di bawah **Pengaturan → Akun saya** selama browser menawarkannya.
- **iPhone / iPad:** Di Safari, ketuk *Bagikan* → **“Tambah ke Layar Utama”**. Di iOS, push berfungsi mulai dari versi 16.4 dan hanya di aplikasi yang diinstal dengan cara ini.

Nama, warna, dan ikon berasal dari branding (Agensi → White label; pada domain login klien, branding klien). Ikon (persegi biru dengan dua panah) tersedia sebagai `icon.svg` dan sebagai PNG berukuran 192/512 px, serta varian “maskable”.

<a id="turning-on-notifications"></a>
## Mengaktifkan notifikasi

**Pengaturan → Akun saya → Notifikasi:** centang “Notifikasi di perangkat ini”, izinkan permintaan browser, lalu “Kirim notifikasi uji coba”. Pengaturan ini berlaku per perangkat; semua perangkat dengan notifikasi tercantum di bawahnya dan dapat dihapus satu per satu.

Hal-hal yang memicu notifikasi (dapat dinonaktifkan, berlaku untuk semua perangkat Anda):

| Jenis | Kapan | Untuk siapa |
| --- | --- | --- |
| Pesan baru | email masuk, SMS, live chat (paling banyak sekali per 30 detik untuk setiap percakapan) | penanggung jawab kontak, jika tidak ada maka semua orang yang memiliki akses ke percakapan subakun |
| Situs web mati / kembali online | pemantauan situs web di profil proyek | semua orang yang memiliki akses ke subakun |
| Tugas | ditugaskan kepada Anda (oleh orang lain, oleh alur kerja, API, atau MCP); setiap pagi mulai pukul 08:00: apa yang jatuh tempo hari ini | orang yang ditugaskan |
| Pembayaran dan pembelian | faktur dibayar lewat Stripe, produk dibeli | semua orang yang memiliki akses ke faktur |

Klik pada notifikasi akan membuka halaman yang sesuai (dan beralih ke subakun yang tepat).

<a id="technical-details--operations"></a>
## Detail teknis & operasional

- Push memerlukan **HTTPS** (atau `localhost`). Tidak ada layanan pihak ketiga yang terlibat: aplikasi berkomunikasi lewat Web Push (VAPID + pesan terenkripsi menurut RFC 8291) langsung dengan layanan push milik browser (Google, Mozilla, Apple, Microsoft).
- Kunci VAPID dibuat saat pertama kali dijalankan dan disimpan di database (bagian privatnya dienkripsi). Backup berisi kunci tersebut – setelah migrasi, langganan yang ada tetap berfungsi.
- Secara opsional, atur `PGHL_PUSH_CONTACT=mailto:du@example.com` – layanan push menerima alamat kontak ini (default: alamat email admin pertama).
- Service worker (`/sw.js`, cakupan `/app`) hanya menyimpan cache untuk aplikasi itu sendiri dan – untuk tampilan awal offline – respons API terbaru dari akun Anda sendiri; saat Anda keluar, cache ini dihapus. Halaman publik (reservasi, formulir, faktur, funnel) tidak disentuh. Service worker hanya menyimpan file yang benar-benar sesuai dengan namanya (tidak pernah halaman HTML dengan nama skrip, tidak pernah respons error), dan hanya menyajikan halaman awal offline jika semua file yang dibutuhkannya ada di cache. Jika antarmuka tidak dapat dimulai, `/boot-guard.js` mengganti halaman kosong setelah 10 detik dengan “Aplikasi tidak dapat dimulai” (Muat ulang, Hapus data offline) – lihat [aplikasi Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- Modul lain mengirim notifikasinya sendiri lewat `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## Aplikasi Android

Selain aplikasi web, tersedia aplikasi Android asli (paket `org.gohigh.android` – ID paket Anda sendiri jika Anda membangunnya sendiri –, nama dan warna berasal dari branding, mis. “HyperLevel”). Aplikasi ini menampilkan kotak masuk, tugas, janji temu, deal, panggilan, angka, dan proyek dari **semua** subakun yang dapat Anda akses, menyediakan widget layar utama, dan melaporkan kabar terbaru sebagai notifikasi. Hal lainnya dibuka sebagai tampilan web dari antarmuka ini.

<a id="installing"></a>
### Menginstal

- Di ponsel Anda, buka **`https://<your-domain>/android`** (atau pindai kode QR di halaman itu dengan kamera) → **Unduh aplikasi** → buka `hyperlevel.apk` → untuk browser, “Izinkan aplikasi dari sumber ini” → **Instal**. Jika Google Play Protect memberi peringatan: “Detail lainnya” → “Tetap instal” (aplikasi ini tidak berasal dari Play Store).
- Masuk ke aplikasi dengan kredensial Anda yang biasa (juga dengan kode dua faktor). Aplikasi melaporkan pembaruan sendiri.
- Di bawah **Pengaturan → Akun saya**, kartu **“Aplikasi untuk ponsel”** di bagian atas mengarah ke `/android`.

<a id="pairing--devices"></a>
### Penautan & perangkat

Setelah Anda masuk ke aplikasi, aplikasi menukar sesinya satu kali dengan **kunci perangkat** (`ghm_…`). Kunci ini hanya tersimpan di ponsel; server menyimpannya sebagai hash SHA-256 dan tidak pernah menampilkannya lagi. Kunci ini hanya berlaku untuk antarmuka aplikasi (`/api/mobile/*`) dan bertindak sebagai pengguna yang sedang masuk – admin agensi melihat semua subakun, login klien hanya melihat subakunnya sendiri dan hanya area yang dibagikan kepada mereka; paket SaaS (area tersembunyi, akun dijeda = hanya-baca) berlaku persis seperti di browser.

**Pengaturan → Akun saya → Perangkat (aplikasi)** mencantumkan semua ponsel yang tertaut (nama, versi aplikasi, terakhir digunakan, IP) dengan **Keluar**. Perangkat juga dikeluarkan saat *Ubah kata sandi*, *Keluar dari semua yang lain*, dan saat admin mereset kata sandi login (*Tim*) atau mengeluarkannya dari semua sesi (`POST /api/users/:id/sessions/revoke`). Perangkat yang sudah keluar menerima `401` dan meminta login baru. Setiap perubahan yang dilakukan dari aplikasi muncul di log perubahan dengan saluran **“App”**; setiap perangkat dibatasi hingga 300 permintaan per menit.

<a id="widgets--notifications"></a>
### Widget & notifikasi

- **Widget** membaca `GET /api/mobile/summary` (prospek baru hari ini/7 hari, deal terbuka dan nilainya, menang bulan ini, pendapatan hari ini/bulan ini dengan kurva 30 hari, faktur belum dibayar, percakapan belum dibaca, tugas hari ini/terlambat, janji temu hari ini, panggilan tak terjawab hari ini, bintang, situs web online/offline, prospek 14 hari terakhir), ditambah kotak masuk, tugas, janji temu, deal, panggilan, ulasan, pembayaran, dan postingan sosial – masing-masing untuk semua subakun atau hanya satu. “Hari ini” adalah hari dalam zona waktu subakun yang bersangkutan.
- **Notifikasi** diambil oleh aplikasi sendiri lewat `GET /api/mobile/feed?since=<cursor>` (tidak memerlukan layanan push): pesan masuk baru (paling banyak sekali per 30 detik untuk setiap percakapan), panggilan tak terjawab, prospek/kontak baru, faktur yang sudah dibayar, situs web mati/kembali online, tugas yang jatuh tempo (pada waktu jatuh tempo, atau pukul 08:00 pada tanggal jatuh tempo, hanya untuk orang yang ditugaskan), dan ulasan baru. Pengambilan pertama hanya mengembalikan cursor – tanpa notifikasi lama. Data ini hanya disimpan jika setidaknya satu ponsel tertaut, dan selama 14 hari.
- Ketukan pada notifikasi membuka halaman yang sesuai di aplikasi, mis. `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** lebih dulu beralih ke subakun (jika Anda boleh melihatnya); `?c=` langsung membuka sebuah percakapan.

<a id="publishing-a-new-app-version-agency"></a>
### Mempublikasikan versi aplikasi baru (agensi)

**Pengaturan → Akun saya → Perangkat (aplikasi) → Unggah versi aplikasi baru:** pilih APK rilis yang sudah ditandatangani, masukkan kode versi (`versionCode`, minimal sama dengan yang sekarang; kode yang sama menggantikan build), nama versi, dan “Apa yang baru?”. Lewat skrip, ini dapat dilakukan dengan login admin atau kunci agensi (tulis):

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

File (hingga 200 MB) disimpan di `<PGHL_DATA_DIR>/mobile-app/` (tiga versi terakhir), dan server menghitung checksum SHA-256. Segera setelah itu, file tersedia di `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) dan `GET /api/mobile/app` (pengecekan pembaruan aplikasi, dengan `min_supported_code` – aplikasi yang lebih lama kemudian mewajibkan pembaruan; secara opsional dengan header `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` mengonfirmasi kepada Android bahwa link ke domain ini boleh dibuka di aplikasi. Defaultnya adalah sertifikat rilis aplikasi (`51:33:42:92:…:05:DF`) – tidak ada yang perlu dilakukan untuk itu. Untuk kunci penandatanganan yang berbeda: masukkan sidik jari SHA-256 di bawah *Unggah versi aplikasi baru* (beberapa, dipisahkan koma), lewat `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}`, atau lewat variabel lingkungan `PGHL_ANDROID_CERT_SHA256` (berlaku selama belum ada yang dimasukkan di agensi). File ini harus dapat dijangkau di setiap domain yang linknya ingin dibuka oleh aplikasi (alamat utama dan domain aplikasi agensi).
