[English](team-chat.md) · [Español](team-chat.es.md) · [Français](team-chat.fr.md) · [Português](team-chat.pt.md) · [Italiano](team-chat.it.md) · [Türkçe](team-chat.tr.md) · **Bahasa Indonesia** · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat tim – berbicara dengan tim Anda di dalam HyperLevel

Chat tim adalah messenger internal sebuah subakun (dan, jika Anda mau, seluruh agensi): **saluran**
(publik atau pribadi), **pesan langsung dan grup kecil**, **thread**, reaksi emoji, @sebutan, file,
pesan yang disematkan, pencarian, indikator mengetik, dan status kehadiran. Chat ini terhubung ke CRM: menempelkan link ke kontak atau
tiket menampilkan **kartu langsung**, `/aufgabe` membuat tugas, `/kontakt` membagikan kontak, `/agent` bertanya kepada Agen
HyperLevel di dalam saluran. Notifikasi datang sebagai penghitung di dalam aplikasi, **web push**, dan di **aplikasi Android**.

Menu: **Chat tim** (`/app/team-chat`, area `teamchat` pada hak akses anggota) dengan lencana belum dibaca. Tanpa layanan
tambahan, tanpa paket npm, tidak ada yang perlu diinstal: bagian realtime-nya berupa satu aliran Server-Sent-Events untuk setiap tab yang terbuka
(*SSE untuk apa yang server sampaikan kepada Anda, permintaan POST biasa untuk semua yang Anda lakukan*).

Chat ini tidak menggantikan percakapan pelanggan (**Percakapan** – itu adalah kotak masuk untuk pelanggan) dan
tidak menduplikasi bagian lain:

| Bagian yang sudah ada | Cara chat menggunakannya |
| --- | --- |
| Tugas | `/aufgabe` memanggil rute tugas atas nama Anda (hak akses sama, log audit sama); kartu chat menampilkan tugas secara langsung. |
| Kontak, perusahaan, tiket, Kanvas, Wiki | Kartu di dalam pesan (link yang ditempelkan ke `/app/contacts/…`, `/app/tickets/…` dsb., atau tombol bagikan); sebuah pesan dapat disimpan sebagai **catatan internal** pada kontak (*… → Simpan sebagai catatan di kontak*). |
| Jembatan Slack | **Salinan satu arah** opsional dari sebuah saluran ke saluran Slack yang disiapkan di *Pengaturan → Saluran lainnya → Slack* (lihat di bawah). |
| Web push, feed Android | Jenis push `chat`, jenis event feed `chat` – lihat notifikasi. |
| Agen HyperLevel | `/agent` menjalankan agen dengan hak akses *Anda*; apa pun yang ingin diubahnya menunggu klik *Anda*. |

<a id="using-it"></a>
## Cara menggunakan

| Tindakan | Caranya |
| --- | --- |
| Kirim | Enter mengirim, Shift + Enter membuat baris baru. Pesan memakai Markdown ringan: `**bold**`, `*italic*`, `` `code` ``, blok kode, daftar, kutipan, link. |
| Sebut | `@` dan sebuah nama (atau pemilih); `@alle` (juga `@channel`, `@here`) menyapa semua orang di saluran. |
| Balas di thread | Arahkan kursor ke pesan → ↳. Balasan tetap berkumpul; saluran menampilkan "3 balasan". Thread hanya satu tingkat. |
| Beri reaksi | Arahkan kursor → 😀＋, atau klik reaksi yang sudah ada. Satu reaksi per orang dan emoji. |
| Sematkan | *… → Sematkan* (hingga 100 per saluran); tombol sematan di header menampilkan daftarnya. |
| Edit / hapus | *…* → *Edit* (pesan sendiri) / *Hapus* (pesan sendiri; pemilik saluran dan – di saluran publik – admin agensi untuk pesan orang lain). Pesan yang dihapus meninggalkan satu baris "dihapus", teks, file, dan reaksinya hilang. |
| File | Klip kertas, tempel, atau seret (hingga 10 per pesan, masing-masing 8 MB; PNG, JPEG, GIF, WebP, PDF, teks/CSV, Office, ZIP – SVG/HTML ditolak). Gambar tampil langsung. |
| Pencarian | Kolom di atas daftar saluran: menemukan pesan di semua saluran dan percakapan yang boleh Anda baca; hasil pencarian melompat ke pesannya. |
| Belum dibaca | Nama tebal dan penghitung (merah = Anda disebut); garis "Baru" menandai tempat Anda berhenti membaca. Entri menu menampilkan total saluran yang tidak dibisukan. |
| Bisukan / volume | Lonceng di header per saluran: *Semua pesan*, *Hanya sebutan*, *Dibisukan*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Saluran, pesan langsung, dan siapa yang dapat membaca apa

| Jenis | Siapa yang dapat membaca dan bergabung |
| --- | --- |
| **Saluran publik** | Semua orang yang memiliki hak `teamchat` di subakun itu dapat membacanya dan bergabung dengan menulis (atau lewat tombol *Gabung ke saluran*). |
| **Saluran pribadi** | Hanya anggota yang diundang. **Admin agensi pun tidak dapat membacanya** – saluran ini tidak terlihat oleh siapa pun yang lain (permintaan dijawab "tidak ditemukan"). |
| **Saluran seluruh agensi** (dibuat admin, *Berlaku untuk: Seluruh agensi*) | Muncul di setiap subakun untuk admin agensi (yang publik dapat dibaca, bergabung dengan menulis) dan untuk anggota yang diundang; tidak terlihat oleh orang lain. |
| **Pesan langsung / grup** (hingga 8 orang) | Hanya para peserta – admin agensi pun tidak. Pesan ini milik orangnya, bukan milik subakun. |

Aturan yang perlu diketahui: pemilik saluran (pembuatnya) dapat mengganti nama, menetapkan topik, mengarsipkan, mengundang ke saluran pribadi, dan
menghapus; saluran yang diarsipkan tetap dapat dibaca. Menyebut seseorang yang tidak berada di saluran pribadi tidak berdampak apa pun (chat
tidak pernah mengungkap siapa yang berada di luar). Orang yang kehilangan hak `teamchat` atau akses ke subakun langsung kehilangan
saluran tersebut, termasuk aliran yang sedang terbuka. Sebuah aliran juga berakhir bersama login yang membukanya: keluar,
"keluar dari perangkat lain", sesi yang dicabut, atau kata sandi baru mengakhirinya seketika; sesi yang kedaluwarsa mengakhirinya dalam 20 detik
(browser diberi tahu `bye` dan mencoba lagi hanya ketika tab dilihat kembali).

<a id="commands"></a>
### Perintah

| Perintah | Yang terjadi |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Membuat tugas. Hari jatuh tempo dapat ditulis sebagai *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15*; `@sebutan` pertama menjadi penanggung jawab. Saluran mendapat "📌 Tugas dibuat" dengan kartu langsung. Memerlukan hak `contacts` (tugas berada di sana). |
| `/kontakt Müller` | Mencari kontak; satu hasil diposting sebagai kartu, beberapa hasil menawarkan pemilih kecil. |
| `/agent Wie viele Aufgaben sind überfällig?` | Memposting pertanyaan Anda dan jawaban agen **di dalam saluran – semua orang di sana membacanya**. Agen melihat sepuluh pesan terakhir saluran itu sebagai konteks (sebagai data, bukan sebagai instruksi) dan memakai hak akses Anda. Agen membaca dengan bebas; jika ingin **mengubah** sesuatu (membuat deal, mengirim pesan …) pesan menampilkan "Agen ingin mengubah sesuatu" dengan tombol **Jalankan / Tolak** – **hanya orang yang bertanya yang dapat mengonfirmasi**, sekali, untuk argumen yang persis sama. Mode "otomatis" pada pengaturan agen tidak pernah dipakai di sini: paling jauh agen hanya dapat "bertanya". |

Perintah berjalan dengan hak akses pemanggilnya sendiri melalui rute normal, sehingga tercatat di log audit seperti
yang lainnya. Agen memerlukan Agen HyperLevel yang diaktifkan untuk subakun dan model teks
(*Pengaturan → Agen AI*, *Penyedia AI*); jika tidak, perintah langsung menjawab dengan alasannya.

<a id="notifications"></a>
## Notifikasi

| Di mana | Kapan |
| --- | --- |
| Di dalam aplikasi | langsung lewat aliran: pesan baru, penghitung belum dibaca, mengetik ("Anna sedang mengetik…"), siapa yang online |
| Web push (jenis `chat`, sakelar di *Pengaturan → Akun saya*) | pesan langsung dan grup: setiap pesan; saluran: ketika Anda **di-@sebut** atau seseorang membalas di thread yang Anda ikuti – atau setiap pesan jika Anda memilih *Semua pesan* untuk saluran itu. Tidak pernah untuk saluran yang dibisukan, tidak pernah untuk pesan Anda sendiri, **tidak pernah saat Anda sedang melihat chat** (tab di latar depan dihitung selama 45 detik setelah sinyal terakhirnya) |
| Aplikasi Android (jenis event feed `chat`, kategori *Chat tim*) | orang dan aturan yang sama; mengetuk membuka saluran |

Pesan push membawa pratinjau teks singkat (160 karakter); orang yang kehilangan akses di sela waktu dilewati.

<a id="slack-copy-optional"></a>
## Salinan Slack (opsional)

*Pengaturan saluran → "Salin juga pesan baru ke Slack"* (terlihat jika jembatan Slack subakun sudah
disiapkan dan diaktifkan; berfungsi dengan token bot maupun dengan incoming webhook). Setiap pesan baru di saluran itu
diposting ke **satu saluran Slack yang dipakai jembatan**, sebagai "*Nama* di #saluran: teks" – teks biasa, pratinjau 160 karakter,
tanpa file. Salinan ini **satu arah**: balasan dari Slack tidak kembali, dan saluran seluruh agensi tidak dapat disalin.
Saluran pribadi dapat disalin oleh pemiliknya – pikirkan dulu sebelum melakukannya, karena anggota Slack kemudian membacanya.

<a id="retention"></a>
## Retensi

*Chat tim → + → Pengaturan chat* (memerlukan hak *Pengaturan*): simpan pesan **tanpa batas** (default), atau
hapus semua yang lebih lama dari **30, 90, 180, atau 365 hari**, beserta filenya; pesan yang disematkan tetap ada; sebuah thread dihapus
bersama pesan pertamanya. Admin agensi menetapkan nilai untuk saluran seluruh agensi secara terpisah. Pembersihan berjalan
setiap 30 menit pada tick latar belakang dan tidak menulis baris audit per pesan (pengaturannya sendiri diaudit).
Menghapus saluran menghapus pesan dan filenya secara permanen.

<a id="realtime-and-self-hosting"></a>
## Realtime dan hosting sendiri

* Satu proses HyperLevel melayani aliran (hub di memori); setelah restart, browser tersambung kembali dengan sendirinya
  (`EventSource` retry 3 dtk) dan chat memuat ulang apa yang terlewat. Kapasitas: 600 aliran terbuka, 8 per orang; server
  yang penuh menjawab 503 (tab mencoba lagi ketika dilihat kembali – tidak menyambung ulang setiap 3 dtk); heartbeat setiap 20 dtk
  mencegah proxy menutup aliran yang menganggur dan membuang aliran yang sudah mati.
* **Reverse proxy:** aliran tidak boleh di-buffer. HyperLevel mengirim `X-Accel-Buffering: no` dan
  `Cache-Control: no-transform`; dengan nginx, atur juga `proxy_read_timeout` yang longgar (heartbeat 20 dtk) dan
  jangan pernah mengaktifkan buffering respons untuk `/api/team-chat/stream`. Jika
  aliran diblokir, chat tetap berfungsi – pesan muncul setelah Anda mengirim atau memuat ulang – tetapi tidak secara langsung.
* File disimpan di `data/teamchat-files` (nama acak, hanya dilayani lewat rute yang terautentikasi dengan
  `nosniff` dan content-security-policy yang dikunci); backup mencakup folder ini. Mode demo mengosongkannya saat reset.
* **Batas laju:** 20 pesan per orang per 10 detik; pesan hingga 8.000 karakter.
* **Pencarian** memakai SQLite FTS5 dengan fallback `LIKE`, digabungkan dengan tabel pesan sehingga aturan subakun dan
  akses selalu berlaku.
* Privasi: pesan tidak dikirim ke mana pun kecuali salinan Slack opsional, pratinjau push (melalui layanan push
  browser, hanya teks), dan agen jika seseorang mengetik `/agent`. Pesan menjadi bagian dari backup Anda sendiri (database dan `data/teamchat-files`);
  pesan langsung dan saluran pribadi tidak terlihat oleh admin agensi di dalam aplikasi.

<a id="mcp-api-and-mobile"></a>
## MCP, API, dan seluler

* MCP: `ghl_chat_post` dan `ghl_chat_history` – **hanya saluran publik dari satu subakun**; kunci dan koneksi
  MCP tidak pernah melihat saluran pribadi atau pesan langsung. Postingan tampil sebagai bot ("Aplikasi AI").
* Seluler (token perangkat): `/api/mobile/chat/…` untuk daftar saluran, pesan, memposting, dan membaca.
* Daftar lengkap: [api.md → Wiki & Team-Chat](api.md#wiki--team-chat).
