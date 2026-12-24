[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · [Português](mailbox-sync.pt.md) · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · **Bahasa Indonesia** · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Sinkronisasi kotak surat: Gmail dan Outlook / Microsoft 365

HyperLevel dapat bekerja dengan kotak surat **secara native melalui API resmi** Google (Gmail API) dan Microsoft (Graph) –
tanpa IMAP, tanpa kata sandi SMTP. ([Sinkronisasi IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) yang lebih lama tetap tersedia untuk penyedia
lainnya.)

- **Kotak masuk, email terkirim, dan draf** menjadi percakapan dan pesan: kontak dicocokkan berdasarkan alamat email; thread,
  lampiran, label/folder, serta status dibaca, bintang, dan arsip ikut terbawa.
- **Dua arah:** arsipkan, beri label, tandai dibaca/belum dibaca, dan beri bintang di HyperLevel – dan itu terjadi juga di Gmail/Outlook,
  begitu pula sebaliknya. Draf juga: buat, edit, kirim, dan hapus di salah satu tempat.
- **Balas dari HyperLevel melalui kotak surat Anda sendiri**, di thread yang sama (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), lengkap dengan tanda tangan, lampiran, draf, atau **pengiriman terjadwal**.
- **Push** bila memungkinkan (Gmail → Cloud Pub/Sub, notifikasi perubahan Graph), jika tidak, polling setiap 3 menit.
- **Email alur kerja** dapat dikirim melalui kotak surat yang terhubung (penyedia *Kotak surat terhubung*).
- **Tool MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` untuk Agen HyperLevel, Claude, dan Codex.

Daftar isi: [Penyiapan](#setup-for-the-agency-once) · [Menghubungkan](#connecting-a-mailbox) · [Cara kerja sinkronisasi](#how-the-sync-works) ·
[Pengiriman](#sending-and-drafts) · [Push](#push-notifications) · [Kebijakan dan peninjauan](#google-restricted-scopes-and-what-to-do-about-them) ·
[Persetujuan Microsoft](#microsoft-permissions-and-admin-consent) · [Keamanan](#security-and-privacy) · [API dan MCP](#api-and-mcp) ·
[Pemecahan masalah](#troubleshooting) · [Untuk developer](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Penyiapan untuk agensi (sekali saja)

Koneksi kotak surat memakai ulang aplikasi OAuth Google dan Microsoft milik agensi (**Agensi → Integrasi → Penyiapan →
Google & Microsoft (OAuth)**, atau `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Jika sinkronisasi kalender
sudah berfungsi, **redirect URI sudah terdaftar** – email memakai URI yang sama. Yang perlu Anda tambahkan:

<a id="redirect-uris-to-register"></a>
### Redirect URI yang harus didaftarkan

| Lokasi | URI |
| --- | --- |
| Google Cloud Console → Credentials → OAuth client Anda (tipe *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → platform *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Jika agensi memiliki domain aktif (white-label), alamatnya ditampilkan sebagai URI kedua di kartu yang sama – daftarkan keduanya. Alamat
yang Anda gunakan untuk masuk adalah alamat tujuan kembalinya alur. Browser tidak memanggil apa pun selain itu.

Hanya untuk **push** (opsional, lihat di bawah) ada alamat server-ke-server – ini *bukan* redirect URI:

| Tujuan | URL |
| --- | --- |
| Endpoint push Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (kartu pengaturan menampilkannya dengan kunci rahasia di bagian akhir) |
| Notifikasi perubahan Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` dan `…/graph/lifecycle` (dibuat otomatis untuk setiap kotak surat) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: aktifkan API dan tambahkan scope

1. Di proyek Google Cloud untuk aplikasi OAuth Anda: **APIs & Services → Library → Gmail API → Enable.** (Untuk push, aktifkan juga
   *Cloud Pub/Sub API*.)
2. **OAuth consent screen → Data access (scopes):** tambahkan
   - `…/auth/gmail.modify` (membaca, memberi label, mengarsipkan, membuat draf, mengirim – semuanya kecuali penghapusan permanen),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (hanya diperlukan untuk tingkat akses *hanya baca*),
   - serta `openid` dan `email` (sudah ada untuk kalender/SSO).
3. Tentukan cara aplikasi dipublikasikan – ini penting, lihat [di bawah](#google-restricted-scopes-and-what-to-do-about-them).

HyperLevel meminta tepat scope sesuai **tingkat akses** yang dipilih saat seseorang menghubungkan kotak surat:

| Tingkat akses | Scope Gmail | Scope Microsoft Graph (delegated) |
| --- | --- | --- |
| **Penuh** – membaca, mengirim, mengelola | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Hanya baca** – sinkronisasi, tidak pernah mengubah atau mengirim | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Hanya kirim** – tanpa sinkronisasi (untuk email alur kerja) | `gmail.send` | `Mail.Send`, `offline_access` |
| Kotak surat bersama (Microsoft) | – | varian `.Shared`: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (atau `Mail.Read.Shared`) |

Google memungkinkan pengguna menghapus centang izin satu per satu di layar persetujuan; jika ada izin yang diperlukan hilang, HyperLevel mencabut
izin tersebut dan meminta koneksi ulang dengan semua izin.

<a id="microsoft-app-registration"></a>
### Microsoft: pendaftaran aplikasi

Di pendaftaran aplikasi Entra yang sama dengan yang dipakai untuk kalender: **API permissions → Microsoft Graph → Delegated permissions**
→ tambahkan `Mail.ReadWrite`, `Mail.Send` (dan, untuk kotak surat bersama, `Mail.ReadWrite.Shared`, `Mail.Send.Shared`;
untuk akses hanya baca `Mail.Read`). `offline_access`, `openid`, `email` sudah ada. Lihat
[Izin Microsoft dan persetujuan admin](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Menghubungkan kotak surat

**Pengaturan → Email & SMS → Hubungkan kotak surat (Gmail / Outlook).** Pilih

- **penyedia** (Gmail / Google Workspace, Outlook / Microsoft 365; untuk Outlook, opsional alamat
  **kotak surat bersama** yang dapat dibuka akun Anda),
- **untuk siapa:** *Subakun ini* (seluruh tim subakun tersebut bekerja di dalamnya; memerlukan area pengaturan) atau
  *Hanya untuk saya* (kotak surat **pribadi** yang hanya dapat Anda gunakan),
- **tingkat akses** (penuh, hanya baca, hanya kirim).

Anda akan diarahkan ke Google/Microsoft, memberikan persetujuan, lalu kembali; impor pertama berjalan di latar belakang (“sedang diimpor”).
Beberapa kotak surat per subakun diperbolehkan, termasuk beberapa kotak surat pribadi. Jika akun yang sama dihubungkan lagi, kotak surat
dan semua pengaturannya tetap dipertahankan (hanya token yang diganti).

| | Kotak surat subakun | Kotak surat pribadi |
| --- | --- | --- |
| Email disimpan di | selalu subakun tersebut | subakun yang dituju oleh **aturan** Anda (aturan pertama yang cocok yang berlaku; subakun default opsional; semua yang lain **tidak diimpor**) |
| Siapa yang dapat menggunakan | semua orang dengan akses *Percakapan* di subakun (membaca, membalas, mengarsipkan, memberi label); *Pengaturan* untuk mengelola | hanya pemilik, hanya di browser atau aplikasi – **tidak pernah melalui kunci API, kunci agensi, atau MCP** |
| Aturan dapat menargetkan | – | hanya subakun yang boleh digunakan pemilik (diperiksa saat menyimpan *dan* pada setiap sinkronisasi) |

Kotak surat pribadi **tidak mengimpor apa pun** sampai Anda menambahkan aturan atau subakun default – sehingga email pribadi tidak
akan masuk ke CRM secara tidak sengaja. Email yang masuk melalui kotak surat pribadi dapat dilihat oleh subakun tempat email itu disimpan (itu
adalah data CRM subakun tersebut), tetapi hanya pemilik yang dapat mengubahnya di penyedia.

<a id="settings-per-mailbox"></a>
### Pengaturan per kotak surat

*Pengaturan* di kartu kotak surat: nama, tanda tangan, **jendela sinkronisasi** (30 hari hingga satu tahun, default 90), **pemilih folder /
label**, filter pengirim (semua pengirim, atau hanya kontak yang sudah ada), melewati kategori Promosi dan Sosial di Gmail, apakah email masuk baru boleh memulai alur kerja, **Lacak pembukaan dan klik** (nonaktif secara default – lihat di bawah), aturan
perutean, status push, dan *Impor ulang semuanya*.
Mengubah folder atau memperbesar jendela memicu pembacaan ulang (email yang sudah dikenal terdeteksi; tidak ada yang digandakan).

- Gmail: label sistem *Kotak masuk, Terkirim, Draf*, label Anda sendiri, dan *Semua email* (semuanya kecuali Spam dan
  Sampah). Default: Kotak masuk, Terkirim, Draf.
- Outlook: folder standar (Inbox, Sent Items, Drafts, Archive) dan folder Anda langsung di bawah Inbox. Default:
  Inbox, Sent Items, Drafts, Archive. Kategori berfungsi sebagai label.

Spam / Junk dan Sampah / Deleted Items tidak pernah diimpor.

<a id="how-the-sync-works"></a>
## Cara kerja sinkronisasi

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Impor pertama | `users.messages.list` per label yang dipilih di dalam jendela; `historyId` diambil **sebelum** daftar dibaca agar tidak ada email yang masuk saat itu terlewat | satu kueri `messages/delta` per folder yang dipilih, difilter dengan `receivedDateTime` |
| Selanjutnya | `users.history.list` dari `historyId` yang tersimpan (pesan ditambahkan/dihapus, label ditambahkan/dihapus) | `deltaLink` tersimpan dari setiap folder |
| Kursor terlalu lama | HTTP 404 → jendela dibaca ulang | HTTP 410 → folder tersebut dibaca ulang |
| ID | ID pesan | ID immutable (`Prefer: IdType="ImmutableId"`), sehingga pesan tetap memiliki ID-nya saat dipindahkan |
| Isi pesan | `format=full`, sadar charset, teks biasa diutamakan | `Prefer: outlook.body-content-type="text"` |

- Impor pertama yang panjang dibagi ke beberapa putaran (sekitar 150 pesan per putaran) dan dilanjutkan dari titik terakhir.
- **Pemetaan:** satu percakapan per kontak (seperti di seluruh HyperLevel); setiap pesan jarak jauh menjadi satu pesan di dalamnya. Satu
  baris `mailbox_messages` menyimpan ID thread, folder, label, flag dibaca/bintang, lampiran, dan `Message-ID` RFC.
- **Email yang sama dua kali** (salinan di kotak surat kedua, email yang dikirim dari HyperLevel, email alur kerja yang kembali dari *Terkirim*) dikenali
  melalui `Message-ID` / ID penyedia dan ditautkan, bukan digandakan.
- **Flag, dua arah.** Dibaca, bintang, arsip, dan label yang Anda ubah di HyperLevel langsung diterapkan ke salinan kami dan diantrekan untuk
  penyedia (outbox dengan percobaan ulang dan back-off; perubahan yang tertunda tidak pernah ditimpa oleh status penyedia yang lebih lama). Perubahan
  di penyedia tiba pada sinkronisasi/push berikutnya. Membuka percakapan juga menandai emailnya sebagai dibaca di penyedia.
  Arsip = Gmail: hapus `INBOX`; Outlook: pindahkan ke folder *Archive*. Bintang = Gmail `STARRED`; Outlook flag.
- **Dihapus atau dibuang ke sampah di penyedia:** pesan **tetap ada di percakapan** (riwayat itu berharga) dan hanya
  diberi tanda; **draf yang belum terkirim** ikut hilang di sini.
- **Alur kerja:** email masuk baru setelah impor pertama memicu `message.inbound` (seperti email webhook). Impor itu sendiri
  tidak pernah memicunya, begitu juga email yang lebih lama dari 48 jam.
- **Helpdesk:** dengan *Email → Tiket → sertakan email yang diimpor*, email tersebut juga menjadi tiket (sejak diaktifkan, tanpa banjir email lama).
- Batas yang sengaja dipertahankan: 100.000 karakter teks per email, 8 MB lampiran per email yang kami kirim, 50
  penerima.

Kegagalan: masalah jaringan dan penyedia memicu back-off (3 menit, berlipat ganda, hingga satu jam; `Retry-After` dihormati). Izin yang dicabut
atau kedaluwarsa menghentikan kotak surat dan menampilkan **hubungkan ulang**; pekerjaan latar belakang tidak menyentuhnya sampai dihubungkan kembali.

<a id="sending-and-drafts"></a>
## Pengiriman dan draf

Dari sebuah percakapan: **Balas melalui kotak surat** (pemilih kotak surat, To/Cc/Bcc, subjek, teks, lampiran, tanda tangan, *Kirim
nanti*, *Simpan sebagai draf*). Balasan tersebut

- tetap berada di thread: Gmail mendapatkan `threadId`, `In-Reply-To`, dan `References` dari email yang dibalas (serta subjek `Re:`);
  Outlook memakai `createReply` pada pesan (sehingga Outlook mempertahankan percakapannya);
- dicatat di percakapan kontak sebagai terkirim atas nama kotak surat tersebut, dan salinan yang kemudian muncul di *Terkirim*
  dikenali;
- mendapatkan **tanda tangan** kotak surat (dapat diaktifkan/dinonaktifkan per email).

Tersedia juga: email baru dari kotak surat mana pun (`POST /api/mail/send`), **pengiriman terjadwal** (hingga 90 hari ke depan; pekerjaan latar belakang
yang mengirimnya; jika Gmail/Outlook menolaknya (sibuk, batas laju), pengiriman dicoba lagi hingga tiga kali lalu ditampilkan – tetapi jika
pengiriman sama sekali tidak mendapat jawaban (timeout, koneksi terputus saat menunggu), pengiriman tidak diulang, karena email mungkin sudah keluar:
email ditandai gagal dengan catatan untuk memeriksa *Terkirim*; hal yang sama berlaku untuk email yang sedang dikirim server saat server mengalami crash
atau restart – setelah 30 menit dalam status *mengirim*, email ditandai gagal dengan catatan tersebut dan tidak pernah dikirim ulang secara otomatis), dan
**draf yang berada di kotak surat**: membuat, mengubah, mengirim,
dan menghapus berfungsi di HyperLevel dan muncul di Gmail/Outlook, dan draf yang ditulis di sana muncul di sini (edit di Gmail memberi
draf ID pesan baru – pemetaan mengikutinya).

**Pelacakan pembukaan dan klik (opt-in).** Dengan *Lacak pembukaan dan klik* diaktifkan untuk kotak surat, email yang dikirim dari HyperLevel
melaluinya (email baru, balasan, pengiriman terjadwal) membawa piksel dan tautan terlacak yang sama seperti email kampanye; editor balasan
memiliki sakelar untuk mengirim satu email tanpa pelacakan. Nonaktif secara default, karena melacak email 1:1 mungkin memerlukan persetujuan penerima. Hanya
orang yang dihitung – Apple Mail, proxy gambar, dan pemindai tautan dikenali dan ditampilkan sebagai “+N otomatis”. Tidak dilacak: draf,
bagian teks biasa, email yang dikirim di luar HyperLevel. Detail dan privasi: [docs/email-tracking.md](email-tracking.md).

Lampiran: hingga 10 file, total 8 MB per email. File Outlook di atas 3 MB dikirim melalui sesi unggah. Unduhan
lampiran yang diterima di-stream dari penyedia sesuai permintaan dan selalu disajikan sebagai unduhan biasa (`octet-stream`,
`Content-Disposition: attachment`, sandbox).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### Email subakun melalui kotak surat

*Pengaturan → Email & SMS → Penyedia → Kotak surat terhubung*, pilih salah satu kotak surat subakun. Alur kerja,
kampanye, dan pesan biasa dari kotak masuk kemudian dikirim melaluinya (sehingga muncul di folder *Terkirim*-nya). Footer berhenti berlangganan
dan pelacakan tetap seperti semula. Gmail dan Microsoft memiliki batas pengiriman sendiri (Gmail sekitar 500 penerima per hari untuk akun
gratis, 2.000 untuk Workspace; Exchange Online 10.000 penerima per hari, 30 per menit) – kotak surat bukan pengirim massal;
gunakan penyedia API email untuk kampanye ke banyak orang.

<a id="push-notifications"></a>
## Notifikasi push

Tanpa push, kotak surat dipolling setiap 3 menit (setiap 15 menit sebagai pengaman saat push aktif). Dengan push, email
muncul dalam hitungan detik.

### Gmail → Cloud Pub/Sub

1. Di proyek Google Cloud: buat **topik Pub/Sub**, misalnya `projects/my-project/topics/gmail-push`, dan beri akun
   Google **`gmail-api-push@system.gserviceaccount.com`** peran *Pub/Sub Publisher* pada topik tersebut.
2. Buat **langganan push** pada topik tersebut dengan endpoint dari *Agensi → Integrasi → Penyiapan → Sinkronisasi kotak surat:
   push* (`https://…/hooks/mailbox/gmail?key=…`).
3. Disarankan: aktifkan **autentikasi** pada langganan dengan akun layanan (beri service agent Pub/Sub peran
   *Service Account Token Creator* pada akun tersebut) dan audiens (default: URL endpoint tanpa kunci). Masukkan
   **akun layanan** (dan audiens kustom, jika Anda menetapkannya) di kartu. HyperLevel kemudian memverifikasi token OpenID yang ditandatangani Google
   pada setiap panggilan: tanda tangan (kunci yang dipublikasikan Google), penerbit, masa berlaku, **audiens**, email terverifikasi =
   **akun layanan** yang dipatok. Tanpa akun layanan, hanya rahasia bersama di URL yang diperiksa (perbandingan
   waktu konstan; perbarui dengan *Perbarui kunci*).
4. Masukkan **topik** di kartu dan simpan. Setiap kotak surat Gmail kemudian memulai `users.watch` (juga melalui *Pengaturan → Siapkan push (ulang)*); HyperLevel memperbaruinya sebelum tujuh hari berakhir.

Push hanyalah petunjuk (“ada yang berubah”, yaitu history ID); sinkronisasi itu sendiri membaca melalui API. Alamat yang tidak dikenal,
pengiriman ganda, dan isi pesan yang tidak terbaca diakui dan diabaikan.

<a id="microsoft-graph-change-notifications"></a>
### Notifikasi perubahan Microsoft Graph

Memerlukan **alamat https publik** (`PGHL_BASE_URL`). HyperLevel membuat satu langganan per kotak surat pada `me/messages` (atau
`users/<shared>/messages`) dengan **`clientState`** acak (tersegel), menjawab **handshake validasi** Microsoft
(`validationToken` dikembalikan apa adanya sebagai teks biasa) dan hanya menerima notifikasi dengan `clientState` yang cocok (jika tidak, `401`).
Langganan berlaku kurang dari 3 hari; langganan diperbarui di latar belakang, dan endpoint **lifecycle** menangani
`reauthorizationRequired` (perbarui), `subscriptionRemoved` (berlangganan lagi) dan `missed` (baca sekarang). Jika langganan
tidak dapat dibuat (tidak ada alamat publik, firewall), kotak surat dipolling dan kartu menjelaskan alasannya.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Scope terbatas Google dan yang perlu dilakukan

Google mengklasifikasikan scope Gmail: **`gmail.modify` dan `gmail.readonly` bersifat “restricted”**, `gmail.send` bersifat “sensitive”.
Untuk **aplikasi produksi publik** yang menyimpan data scope restricted di server (seperti yang dilakukan HyperLevel), Google mewajibkan
**verifikasi aplikasi OAuth ditambah penilaian keamanan tahunan (CASA, oleh asesor yang disetujui)** – usaha dan biaya yang nyata, dan
aturannya berubah, jadi periksa persyaratan terbaru Google sebelum Anda merencanakan berdasarkan hal ini.

Artinya bagi Anda:

| Opsi | Cocok jika | Peninjauan? | Kekurangan |
| --- | --- | --- | --- |
| **Aplikasi agensi Anda sendiri dalam mode “Testing” dengan pengguna uji** | Anda dan tim/klien Anda (hingga 100 pengguna uji yang Anda daftarkan) | tidak ada | **Refresh token kedaluwarsa setelah 7 hari** dalam mode testing – hubungkan ulang setiap minggu (kartu menampilkan *hubungkan ulang*) |
| **Aplikasi internal (Google Workspace)** | semua orang berada dalam satu organisasi Workspace; atur tipe pengguna layar persetujuan ke *Internal* | tidak ada | hanya akun organisasi tersebut; token tidak kedaluwarsa |
| **Produksi, terverifikasi** | banyak pelanggan eksternal menghubungkan Gmail mereka | verifikasi **dan** CASA | biaya, waktu, penilaian ulang tahunan |
| **Hanya kirim** (`gmail.send`, tingkat akses *Hanya kirim*) | Anda hanya perlu mengirim melalui Gmail (email alur kerja) | verifikasi scope sensitive, tanpa CASA | tanpa sinkronisasi, tanpa membaca |
| **IMAP dengan kata sandi aplikasi** ([sinkronisasi IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) yang lebih lama) | pengaturan kecil, tanpa aplikasi OAuth | tidak ada | tanpa push, tanpa label/flag dua arah, tanpa balasan berthread |

Untuk agensi yang melakukan self-hosting, jawaban yang umum adalah *Testing* (hubungkan ulang setiap minggu) atau *Internal*. Aplikasi produksi yang belum terverifikasi
dibatasi hingga 100 pengguna dengan layar peringatan. Layar persetujuan memerlukan nama aplikasi, email dukungan, dan domain yang diotorisasi;
semua ini bukan batasan HyperLevel – ini adalah kebijakan Google untuk data Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Izin Microsoft dan persetujuan admin

**Izin email delegated Microsoft Graph tidak memerlukan peninjauan khusus** dari Microsoft: `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` dan varian `.Shared` dapat diminta oleh aplikasi terdaftar mana pun. Dua hal masih dapat menghalangi:

- **Pengaturan persetujuan tenant.** Banyak organisasi hanya mengizinkan pengguna menyetujui daftar singkat izin berisiko rendah (atau hanya
  untuk aplikasi dari *verified publisher*). Dalam kasus itu, **administrator tenant harus memberikan persetujuan** sekali: Entra admin center →
  Enterprise applications → aplikasi Anda → Permissions → *Grant admin consent*, atau kirim ke admin
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. Alur koneksi kemudian berfungsi untuk setiap
  pengguna tenant tersebut.
- **Kotak surat bersama** memerlukan scope `.Shared` *dan* orang yang masuk memiliki **Full Access** (membaca/mengelola) atau
  **Send As / Send on Behalf** (mengirim) pada kotak surat di Exchange admin center. HyperLevel memeriksa akses saat menghubungkan.

Pengaturan tenant: `common` menerima akun kerja dan pribadi, `organizations` hanya akun kerja, atau masukkan ID tenant.
Rahasia klien aplikasi kedaluwarsa (paling lama 24 bulan) – buat yang baru sebelum itu.

<a id="security-and-privacy"></a>
## Keamanan dan privasi

- Token (akses dan refresh) disegel dengan AES-256-GCM seperti setiap kredensial yang tersimpan dan tidak pernah meninggalkan server; tidak ada
  respons API yang memuatnya (tes kebocoran rahasia mencakup rute baru).
- Alur OAuth memakai PKCE (S256) dan `state` bertanda tangan yang kedaluwarsa setelah 10 menit, terikat pada sesi browser, dan
  hanya dapat dipakai sekali. Menghubungkan memerlukan login browser; kunci dan MCP tidak dapat menghubungkan atau memutuskan kotak surat.
- Isolasi subakun: setiap rute memfilter berdasarkan subakun; kotak surat satu subakun tidak terlihat oleh yang lain
  (juga dalam tes isolasi tenant). Area: mengelola = *Pengaturan*, bekerja di kotak masuk = *Percakapan*.
- Kotak surat pribadi hanya dapat digunakan oleh pemiliknya dalam sesi atau aplikasi.
- Pemeriksaan token Pub/Sub dan `clientState` Graph dijelaskan di atas; webhook tidak mengungkapkan apa pun dan mengakui
  isi pesan yang tidak dapat dipakai.
- Setiap penulisan tercatat di log audit (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Memutuskan koneksi** mencabut izin di Google (Microsoft tidak memiliki cara untuk mencabut satu token – hapus juga aplikasi di
  *myaccount.microsoft.com → Privacy → Apps*), menghentikan push, dan menghapus token serta pemetaan sinkronisasi. Email yang sudah ada di
  percakapan **tetap ada** (hapus kontak – atau gunakan penghapusan GDPR – untuk menghapusnya).
- GDPR: menghapus kontak juga menghapus baris pemetaan email-nya; email di kotak surat itu sendiri adalah milik pemilik kotak surat.
- Keamanan agen: Agen HyperLevel memperlakukan email sebagai konten yang tidak tepercaya; `ghl_mail_send` adalah tool *sensitif* (meminta konfirmasi sebelum
  mengirim kecuali admin menonaktifkannya), `ghl_mail_draft` hanya membuat draf.

<a id="api-and-mcp"></a>
## API dan MCP

Rute (dibatasi per subakun, `x-location-id`; *area* menentukan siapa yang boleh memanggilnya):

| Area | Rute |
| --- | --- |
| Pengaturan | `GET /api/mailboxes` (kotak surat, penyedia, kesiapan push), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agensi | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Percakapan | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Publik | `GET /oauth/<google\|microsoft>/callback` (dipakai bersama kalender dan Business Profile), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` dan `/hooks/mailbox/graph/lifecycle` |
| Hook kotak masuk | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` memfilter berdasarkan kotak surat; baris membawa `mail: {folder, labels, label_names, mailboxes}`; `GET /api/conversations/:id/messages` menambahkan `mail` (folder, label, flag, lampiran dengan URL unduhan) ke setiap pesan |
| Aplikasi seluler | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Isi pengiriman: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Tool MCP (setiap tool adalah relai ke rute-rute ini, sehingga hak akses dan log audit berlaku):

- `ghl_mailbox_list` – kotak surat subakun (tidak pernah yang pribadi), status, kemampuan.
- `ghl_mail_search` – mencari email yang disinkronkan (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`), `remote=true` mencari di Gmail/Outlook.
- `ghl_mail_draft` – membuat (atau dengan `draft_id` mengubah) draf di kotak surat; tidak ada yang dikirim.
- `ghl_mail_send` – mengirim, membalas dalam thread (`reply_to_message_id`), mengirim draf (`draft_id`) atau menjadwalkan (`send_at`).

<a id="troubleshooting"></a>
## Pemecahan masalah

| Gejala | Penyebab / solusi |
| --- | --- |
| “Agensi belum menyimpan aplikasi Google” | masukkan aplikasi OAuth di *Agensi → Integrasi* |
| Google: *Access blocked* / “app not verified” | akun bukan **pengguna uji** aplikasi (Testing), atau aplikasi bersifat *Internal* dan akun tidak berada di organisasi |
| Google: perlu menghubungkan ulang setiap minggu | aplikasi dalam mode *Testing*: refresh token kedaluwarsa setelah 7 hari – gunakan *Internal*, atau publikasikan dan verifikasi |
| Google: `Gmail API has not been used in project … or it is disabled` | aktifkan **Gmail API** di proyek Cloud |
| Microsoft: “Need admin approval” | admin tenant harus memberikan persetujuan, lihat di atas |
| Kotak surat bersama Outlook: “Tidak ada akses ke kotak surat bersama” | akun memerlukan Full Access / Send As pada kotak surat tersebut |
| Kotak surat menampilkan **hubungkan ulang** | izin dicabut atau kedaluwarsa (penggantian kata sandi, admin, batas testing 7 hari): *Hubungkan ulang* di kartu |
| Email tidak tiba dalam hitungan detik | push belum dikonfigurasi → dipolling setiap 3 menit; lihat kartu push |
| Tidak ada yang diimpor dari kotak surat pribadi | tambahkan aturan perutean atau subakun default |
| “Tidak ada yang dapat diarsipkan” | email berada di kotak surat yang tidak boleh Anda ubah (kotak surat pribadi milik orang lain, akses hanya baca) |
| Email hilang | di luar jendela sinkronisasi, di folder/label yang tidak dipilih, di Spam/Sampah, atau di Promosi/Sosial Gmail (nonaktifkan di pengaturan) |

<a id="for-developers"></a>
## Untuk developer

- File: `server/modules/mailboxes.ts` (tabel, koneksi OAuth, pengaturan, pekerjaan sinkronisasi, hook kotak masuk, entri katalog),
  `mailbox-mail.ts` (`/api/mail/*`, transport alur kerja, tool MCP, seluler), `mailbox-push.ts` (endpoint push, registrasi,
  pembaruan); `server/services/mailbox-sync.ts` (mesin, outbox), `mailbox-gmail.ts` dan `mailbox-graph.ts` (klien di balik
  satu `MailApi`), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (pemeriksaan token),
  `mailbox-kit.ts` (tipe, scope, MIME); UI di `web/src/pages/Mailboxes.tsx`.
- OAuth: tujuan `mail` dari `oauth_connections`; `modules/oauth-connect.ts` meneruskan callback bersama ke
  `app.services.oauthPurposes.mail`. Token berasal dari `app.services.oauth.token(connectionId)`.
- Hook kotak masuk yang ditambahkan ke `modules/conversations.ts`: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  Penyedia `mailbox` terhubung ke `deliverEmail` melalui `app.services.emailTransports`.
- Tes memakai endpoint Gmail/Graph/OAuth palsu (`tests/mailbox-fakes.ts`) melalui `app.services.oauthFetch`:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Tidak ada yang berkomunikasi dengan
  layanan yang sebenarnya.
