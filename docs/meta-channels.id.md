[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · **Bahasa Indonesia** · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

# WhatsApp, Messenger & Instagram

WhatsApp Business (Cloud API), Facebook Messenger, dan Instagram Direct masuk langsung ke **Percakapan** – berdampingan dengan email, SMS, dan live chat. Setiap subakun menghubungkan nomornya sendiri dan satu atau [beberapa halaman beserta akun Instagram-nya](#beberapa-halaman-dan-akun-instagram).

- **Kotak masuk:** ikon saluran pada setiap percakapan dan pesan, filter per saluran, gambar/pesan suara/video/dokumen langsung di dalam pesan, lokasi sebagai link peta, status *terkirim → tersampaikan → dibaca* (atau *gagal* beserta alasannya).
- **Membalas:** kolom input menampilkan tab *WhatsApp*, *Messenger*, atau *Instagram*. Kolom tersebut menunjukkan apakah jendela 24 jam masih terbuka. Di luar jendela, WhatsApp menawarkan **template** yang sudah disetujui (pratinjau, isi placeholder).
- **Kontak:** pengirim WhatsApp dicocokkan berdasarkan nomor telepon (E.164, seperti di modul kontak) – kontak yang sudah ada dipakai ulang dan tidak diganti namanya. Pengirim Messenger/Instagram mendapat kontak dengan nama dari profil Meta (sejauh dibagikan oleh Meta) dan tag `messenger` atau `instagram`; aplikasi mengingat pemetaan PSID/IGSID → kontak.
- **Otomatisasi:** pemicu “Pesan diterima” dengan saluran *WhatsApp/Messenger/Instagram*; tindakan **“Kirim WhatsApp”** (teks di dalam jendela 24 jam, di luar itu template – atau selalu salah satu dari keduanya; placeholder seperti `{{contact.first_name}}` berfungsi). “STOP” mengaktifkan “Jangan ganggu”.
- **API & MCP:** `POST /api/messages` dengan `channel: whatsapp|messenger|instagram`, template melalui `POST /api/messages/meta`; tool MCP `ghl_send_message` (semua saluran), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Prasyarat: HyperLevel dapat diakses di alamat **https** publik (`PGHL_BASE_URL`), jika tidak Meta tidak dapat mengirimkan pesan.

<a id="1-create-the-meta-app"></a>
## 1. Membuat aplikasi Meta

1. Siapkan portofolio bisnis di [business.facebook.com](https://business.facebook.com) (verifikasi nanti untuk batas yang lebih tinggi).
2. Di [developers.facebook.com](https://developers.facebook.com/apps) → **Create app** → kasus penggunaan *Other* → tipe **Business** → hubungkan ke portofolio bisnis.
3. **App settings → Basic:** salin **app secret**. Masukkan ke HyperLevel di **Pengaturan → Saluran → App secret**. Tanpa itu, HyperLevel tidak menerima pesan apa pun – setiap pengiriman diverifikasi dengan tanda tangan `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. Di aplikasi, **Add product → WhatsApp**. Di bawah **WhatsApp → API Setup**, tambahkan nomor milik Anda sendiri (atau gunakan nomor uji untuk mencoba). Nomor tersebut tidak boleh berjalan di aplikasi WhatsApp biasa pada saat yang sama.
2. Di sana, salin **ID nomor telepon** (*Phone number ID*, bukan nomornya sendiri) dan **ID akun WhatsApp Business** (*WhatsApp Business Account ID*).
3. Buat **token permanen** (token di halaman API kedaluwarsa setelah 24 jam):
   - Business settings → **Users → System users** → *Add* (peran Admin).
   - *Assign assets*: aplikasi dan akun WhatsApp (kontrol penuh).
   - *Generate new token*: pilih aplikasi, masa berlaku **Never**, izin `whatsapp_business_messaging` dan `whatsapp_business_management`.
4. Di HyperLevel, **Pengaturan → Saluran**: masukkan ID nomor telepon, ID akun, dan token → **Simpan** → **Uji koneksi** (menampilkan nama tampilan, nomor, dan peringkat kualitas).
5. **Webhook:** di aplikasi pada **WhatsApp → Configuration → Edit webhook**, masukkan **callback URL** (`https://<domain>/hooks/meta/<locationId>`) dan **verify token** dari HyperLevel → *Verify and save*. Lalu berlangganan bidang webhook **`messages`**.
   Sebagai alternatif, **“Berlangganan webhook di Meta”** di HyperLevel menetapkan callback URL hanya untuk akun WhatsApp ini (webhook override) dan mendaftarkan aplikasi ke akun tersebut; bidang `messages` tetap harus dilanggan di aplikasi.
6. Ubah aplikasi ke **Live**. Dalam mode pengembangan, pesan hanya dikirim ke nomor uji yang terdaftar (kesalahan “not allowed to send to this number”).
7. Di **WhatsApp Manager**, tambahkan metode pembayaran dan buat **template** (kategori Marketing, Utility, atau Authentication). Template yang disetujui muncul di HyperLevel setelah beberapa menit (daftar disimpan dalam cache selama 5 menit). Yang didukung adalah header teks, header gambar/video/dokumen (melalui link https), placeholder `{{1}}` atau bernama `{{vorname}}`, serta tombol balasan, telepon, dan link.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger dan Instagram Direct

1. Halaman Facebook termasuk dalam portofolio bisnis; akun profesional Instagram ditautkan ke halaman tersebut. Di aplikasi Instagram: **Settings → Messages and story replies → Connected tools → Allow access to messages**.
2. Di aplikasi, **Add product → Messenger** (untuk Instagram juga **Instagram** dengan *Facebook Login*).
3. **Token halaman:** tetapkan halaman sebagai aset untuk pengguna sistem dan buat token (masa berlaku *Never*) dengan `pages_messaging`, `pages_manage_metadata`, `pages_show_list` dan, untuk Instagram, `instagram_basic` dan `instagram_manage_messages`.
4. Masukkan **ID halaman** (halaman → About → Page transparency) dan **ID akun Instagram** (di Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`) ke HyperLevel, beserta token → Simpan → Uji koneksi.
5. **Webhook:** di bawah **Messenger → Settings → Webhooks** (objek *Page*) dan untuk objek **Instagram**, masukkan callback URL dan verify token yang sama. Bidang: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (opsional `message_reactions`).
6. Halaman harus melanggankan aplikasi: **“Berlangganan webhook di Meta”** di HyperLevel melakukannya (`POST /<page-id>/subscribed_apps`); sebagai alternatif gunakan “Add page” di pengaturan Messenger aplikasi.
7. Untuk pesan dari orang sembarang, aplikasi memerlukan **app review** (Advanced Access) untuk `pages_messaging` dan `instagram_manage_messages`. Sampai saat itu, aplikasi hanya berfungsi dengan orang yang memiliki peran di aplikasi.

Nama berasal dari profil Meta (`first_name/last_name` atau `name/username`). Jika izinnya tidak ada, kontak diberi nama “Messenger contact” atau “Instagram contact” dan dapat diganti namanya.

<a id="multiple-pages-and-instagram-accounts"></a>
## Beberapa halaman dan akun Instagram

Satu subakun dapat menghubungkan **beberapa halaman Facebook** (masing-masing dengan akun Instagram yang tertaut) – misalnya satu halaman per cabang atau merek. Di **Pengaturan → Saluran → Halaman dan akun Instagram** → *+ Halaman lain*: masukkan ID halaman, opsional ID akun Instagram, dan token **halaman ini**; *Uji koneksi* membaca nama dan username semua halaman, dan *Berlangganan webhook di Meta* mendaftarkan setiap halaman.

- **Masuk:** setiap pesan dialokasikan ke halaman yang tepat melalui ID halaman atau ID akun Instagram (`entry.id` dari webhook) – termasuk antar subakun dengan app secret yang sama.
- **Kotak masuk:** jika ada lebih dari satu halaman, halaman muncul sebagai subsaluran pada pesan (“Messenger · Branch North”, “Instagram · @brand”), dan kolom input menunjukkan melalui halaman mana balasan dikirim.
- **Membalas:** Facebook memberikan ID orang yang terpisah (PSID/IGSID) per halaman. HyperLevel mengingat ke halaman mana seseorang menulis dan membalas dengan **token halaman tersebut**. Jika sebuah halaman dihapus, kontaknya tidak dapat dibalas lagi (kesalahan “… is no longer connected”).
- **Migrasi:** halaman tunggal sebelumnya otomatis menjadi halaman pertama dalam daftar saat pembaruan (migrasi `002-pages`), dan kontaknya tetap terhubung ke halaman itu. Bidang `page_id`, `page_token`, `ig_account_id` dari `PUT /api/settings/meta` tetap mengedit halaman pertama ini.
- [Ulasan dari Facebook](reputation.md) memilih salah satu halaman, [komentar di kotak masuk](social-comments.md) dibalas dengan token halaman yang postingannya dikomentari. [Komentar ke DM](comment-to-dm.md) bekerja dengan halaman pertama.

<a id="comments-under-posts-comment-to-dm"></a>
## Komentar di bawah postingan (komentar ke DM)

Koneksi yang sama juga mendukung [Komentar ke DM](comment-to-dm.md): jika sebuah kata kunci muncul dalam komentar di bawah postingan Instagram, Reel, atau postingan Facebook, HyperLevel membalas secara publik dan mengirim pesan pribadi berisi link. Untuk itu, berlangganan tambahan di webhook: Instagram `comments`, halaman `feed` (tombol *Berlangganan komentar* di halaman *Komentar ke DM* melakukannya melalui API) serta izin `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; untuk akun orang lain, aplikasi memerlukan Advanced Access (app review) – rincian ada di panduan.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Satu aplikasi Meta untuk beberapa subakun

Sebuah aplikasi Meta hanya memiliki **satu** callback URL per produk. Ada dua cara:

- **Aplikasi terpisah untuk setiap klien** – masing-masing memasukkan `…/hooks/meta/<locationId>` miliknya sendiri.
- **Satu aplikasi agensi** – masukkan **app secret yang sama** di semua subakun dan gunakan callback URL dari salah satu subakun tersebut di aplikasi. HyperLevel mengalokasikan setiap pesan ke subakun yang tepat melalui ID nomor telepon, ID halaman, atau ID Instagram (hanya antar subakun dengan app secret yang sama). Untuk WhatsApp, “Berlangganan webhook di Meta” tetap menetapkan alamat tersendiri per akun WhatsApp.

Pesan ke ID yang tidak termasuk subakun mana pun akan diabaikan; catatannya ditampilkan di **Pengaturan → Saluran**.

<a id="24-hour-window-and-costs"></a>
## Jendela 24 jam dan biaya

- **Jendela:** Anda hanya boleh mengirim teks bebas dalam 24 jam setelah pesan terakhir kontak. Di WhatsApp, di luar jendela (dan untuk pesan pertama) hanya **template yang disetujui** yang berfungsi; Messenger dan Instagram tidak mengizinkan apa pun di luar jendela (message tag tidak didukung di sini). HyperLevel memeriksanya sebelum mengirim dan menampilkan statusnya di kolom input.
- **WhatsApp berbayar:** Meta menagih template menurut kategori (Marketing, Utility, Authentication) dan negara penerima – dulu per percakapan 24 jam, kini per pesan template. Balasan di dalam jendela saat ini gratis. Harga terkini: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger dan Instagram gratis.

<a id="what-the-app-stores"></a>
## Yang disimpan aplikasi

- ID dalam teks biasa, **token dan app secret terenkripsi** (AES-256-GCM dengan kunci server dari folder data); semuanya tidak pernah dikirim kembali ke browser. Jika kunci server diganti, token harus dimasukkan ulang.
- Pesan di tabel pesan biasa (`channel` = `whatsapp`/`messenger`/`instagram`), setiap pesan Meta hanya sekali (Meta mengirim beberapa kali saat terjadi kesalahan).
- Media hanya sebagai referensi: HyperLevel mengambil file WhatsApp hanya saat Anda melihatnya, melalui Graph API (Meta menyimpannya selama 30 hari), dan lampiran Messenger/Instagram melalui link CDN Meta. Token hanya dikirim ke server Meta sendiri dalam proses ini.
- Pesan yang ditulis langsung di aplikasi WhatsApp Business, Meta Business Suite, atau Instagram tidak muncul (Meta tidak mengirimkannya, atau hanya sebagai “echo” yang diabaikan).

<a id="troubleshooting"></a>
## Pemecahan masalah

| Pesan | Penyebab |
| --- | --- |
| Meta: “Callback URL could not be verified” | Verify token salah disalin, alamat tidak dapat dijangkau melalui https, atau proxy memblokir `/hooks/` |
| Tidak ada pesan masuk, “Belum ada yang diterima” | Bidang `messages` belum dilanggan, halaman belum dilanggan, aplikasi dalam mode pengembangan |
| 401 “Invalid signature” di log server | App secret di HyperLevel tidak cocok dengan aplikasi |
| “Access token invalid or expired” | Token berumur pendek yang dipakai – masukkan token pengguna sistem yang permanen |
| “Outside the 24-hour window” | Kirim template atau tunggu sampai kontak menulis |
| “Recipient is not allowed as a test number” | Aplikasi masih dalam mode pengembangan |
| “…to unknown ID … ignored” | Periksa ID nomor telepon/ID halaman/ID Instagram di pengaturan |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Endpoint lainnya: `GET /api/messages/meta/status?contact_id=` (saluran, penerima, status jendela, `via` = halaman balasan), `GET /api/messages/meta/media/:messageId` (file dari pesan masuk), `GET/PUT/DELETE /api/settings/meta` (dengan `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Publik: `GET/POST /hooks/meta/:locationId` (webhook Meta).
