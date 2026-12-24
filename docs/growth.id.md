[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · [Português](growth.pt.md) · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · **Bahasa Indonesia** · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Growth: atribusi, afiliasi & laporan iklan

Tiga modul yang saling melengkapi:

- **Atribusi** – dari mana prospek, pelanggan, dan pendapatan berasal (UTM, gclid/fbclid, halaman rujukan, halaman masuk), sentuhan pertama dan terakhir pada kontak, laporan per sumber/kampanye/funnel. Tanpa Google Analytics, tanpa Meta Pixel: semuanya berjalan lewat server Anda sendiri.
- **Manajer afiliasi** – mitra mempromosikan dengan link mereka sendiri (`?ref=<code>`), mendapat komisi dari penjualan, dan melihat angkanya di area mitra yang ringkas.
- **Laporan iklan** – biaya, klik, dan prospek dari Meta Ads dan Google Ads (hanya baca, harian), dihubungkan dengan atribusi menjadi biaya per prospek (CPL) dan ROAS. Secara opsional, Conversions API melaporkan prospek dan pembelian kembali ke Meta.
- **Manajer iklan** – buat kampanye untuk Meta dan Google Ads langsung di HyperLevel (dijeda, dengan pemeriksaan dan konfirmasi), kelola, dan ambil prospek dari iklan prospek sebagai kontak. Manajer mengatur parameter UTM secara otomatis, angkanya muncul di laporan iklan yang sama – lihat [docs/ads-manager.md](ads-manager.md).

Menu: **Atribusi** (di bawah *Pemasaran*) dan **Afiliasi** (di bawah *Pendapatan*). Izin: laporan masuk dalam area *Dasbor*, pengaturan pelacakan dan akun iklan masuk dalam *Pengaturan*, afiliasi masuk dalam *Faktur & produk*.

<a id="attribution"></a>
## Atribusi

<a id="what-is-captured"></a>
### Apa yang dicatat

| Di mana | Bagaimana |
| --- | --- |
| Funnel dan halaman situs web | Pada setiap permintaan, server membaca parameter UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), ID klik (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), kode afiliasi (`ref`), dan halaman rujukan. Halaman mendapat token pengunjung bertanda tangan yang ikut dikirim oleh formulir, pemesanan janji temu tersemat, link pembelian, dan live chat. |
| Link pembelian `/buy/…` | seperti halaman funnel; token terbawa melalui Stripe Checkout hingga pembelian |
| Formulir `/f/…` | parameter UTM dari halaman tempat formulir berada |
| Pemesanan janji temu, live chat | token atau alamat halaman tempat pemesanan atau chat berjalan |
| situs web lain (WordPress dll.) | dengan skrip di bawah *Atribusi → Pelacakan & akun iklan* (lihat di bawah) |

Tanpa UTM: ID klik → sumber platform iklan (`google / cpc`, `facebook / social` …), mesin pencari yang dikenal → `organic`, jejaring sosial → `social`, situs web lain → `referral`, sama sekali tidak ada → `(direkt)`. Link afiliasi tanpa UTM muncul sebagai `affiliate / affiliate`.

Pada **kontak** (kartu *Asal*) Anda menemukan sentuhan pertama dan terakhir beserta kampanye, funnel, dan waktunya, serta di bawahnya seluruh riwayat. “Sentuhan terakhir” adalah kunjungan terakhir yang *bukan langsung* sebelum konversi (orang yang awalnya datang lewat Google lalu kemudian mengetik alamat sendiri tetap diatribusikan ke Google).

<a id="report"></a>
### Laporan

*Atribusi → Laporan*: periode (dengan 7/30/90 hari dan “Tahun”), dikelompokkan menurut **sumber**, **sumber / medium**, **kampanye**, atau **funnel**, diatribusikan menurut **sentuhan pertama** atau **terakhir**. Per baris: prospek baru (kontak yang dibuat dalam periode), deal yang dimenangkan beserta nilai deal (menurut hari dimenangkan), pelanggan yang membayar, dan pendapatan (faktur yang dibayar termasuk Stripe, menurut tanggal pembayaran). **CSV** mengunduh tabel (dengan BOM, terbuka di Excel dengan umlaut utuh).

Kontak tanpa data (impor, manual, tanpa persetujuan) muncul sebagai `(unbekannt)`.

<a id="filtering-contacts--smart-lists"></a>
### Memfilter kontak & smart list

Di **Kontak** tersedia (begitu data ada) filter untuk sumber dan kampanye, baik hanya sentuhan pertama maupun terakhir; `(ohne Herkunft)` menampilkan kontak tanpa data. “Simpan filter” membuat smart list – kampanye ke smart list itu memakai filter yang sama. Lewat API: `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Parameter UTM di iklan

- **Meta Ads** (iklan → *Parameter URL*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (akun → *Template pelacakan*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – penandaan otomatis (`gclid`) boleh tetap aktif sekaligus.

Untuk laporan iklan, `utm_campaign` harus sama dengan **nama kampanye** atau **ID kampanye** (huruf besar/kecil tidak berpengaruh).

<a id="embedding-other-websites"></a>
### Menyematkan di situs web lain

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

Skrip ini (siap disalin di bawah *Pelacakan & akun iklan*) melaporkan kunjungan ke `/api/public/attribution/<locationId>/touch`, menyimpan token hanya dengan persetujuan dalam cookie tersendiri di situs web **ini**, dan menempelkannya ke link serta iframe untuk formulir (`/f/`), pemesanan janji temu (`/book/`), dan link pembelian (`/buy/`); live chat juga membacanya.

Persetujuan dari banner cookie Anda:

```js
window.pghlConsent = true;        // sebelum skrip, atau nanti:
pghl.consent(true);               // ya – cookie diatur
pghl.consent(false);              // tidak – cookie dihapus
// atau banner mengatur cookie pghl_consent=1 (ya) atau 0 (tidak)
```

<a id="consent-on-funnel-pages"></a>
### Persetujuan di halaman funnel

Demi keamanan, halaman funnel berjalan dalam sandbox – skrip di halaman tidak dapat mengatur cookie di sana. Karena itu:

- Centang **“Tampilkan pemberitahuan kecil sendiri dengan ‘Setuju / Tidak’ di halaman funnel (hanya dengan ‘Hanya dengan persetujuan’)”**: pemberitahuan sederhana dengan *Setuju / Tidak, terima kasih* di bagian bawah setiap halaman funnel (hanya pada mode “Hanya dengan persetujuan” dan selama belum ada pilihan).
- atau banner Anda sendiri menautkan ke `<website>/pghl-consent?v=1` (ya) atau `?v=0` (tidak), secara opsional dengan `&r=/page` sebagai jalur kembali (hanya jalur di situs web yang sama). Di domain aplikasi jalurnya `/p/<funnel>/pghl-consent`, untuk link pembelian `/a/consent?v=1&r=/buy/…`.
- **Banner cookie HyperLevel** (*Pengaturan → Persetujuan & hukum → Banner cookie*, [docs/consent.md](consent.md#cookie-banner-cmp)) menggantikan pemberitahuan kecil: jika diaktifkan, hanya **satu** banner yang muncul. Cookie pengunjung `pghl_vid` diatur bila *Statistik* atau *Pemasaran* diizinkan; pilihan disimpan di cookie `pghl_cmp` (dengan `pghl_consent` sebagai bentuk singkat) dan dicatat di log.

<a id="settings"></a>
### Pengaturan

*Atribusi → Pelacakan & akun iklan → Pelacakan*:

| Pengaturan | Efek |
| --- | --- |
| Catat asal | nonaktif = tidak ada yang dicatat |
| Cookie pengunjung | **Hanya dengan persetujuan** (default), **Selalu** (hanya dengan dasar hukum Anda sendiri), **Tidak pernah** |
| Masa berlaku cookie | 1–730 hari, default 90 |
| Banner pemberitahuan | lihat di atas |

<a id="privacy-gdpr-tdddg"></a>
## Privasi (GDPR, TDDDG)

- **Tanpa pelacakan pihak ketiga.** Tidak ada skrip pihak ketiga yang dimuat; semua data ada di database Anda.
- **Cookie `pghl_vid`:** ID acak (tanpa nama, tanpa email), first-party, `HttpOnly`, `SameSite=Lax`, masa berlaku dapat diatur. Cookie ini **tidak** diperlukan secara teknis – menurut § 25 TDDDG (dahulu TTDSG) memerlukan persetujuan. Karena itu “Hanya dengan persetujuan” adalah default. Pilih “Selalu” hanya jika Anda dapat membenarkan dasar hukum lain dengan semestinya.
- **Cookie `pghl_consent`:** hanya menyimpan pilihan (ya/tidak), dan diperlukan secara teknis untuk itu.
- **Tanpa persetujuan**, tidak ada yang disimpan di perangkat: token hanya ada di halaman yang dibuka. Jika seseorang mengirim formulir di halaman itu, asal kunjungan *ini* diatribusikan ke kontak baru (pengunjung mengirim data bersama formulir). Kunjungan langsung tanpa cookie tidak meninggalkan catatan.
- **Tidak berarti tidak:** dengan `pghl_consent=0` atau Global Privacy Control aktif (`Sec-GPC: 1`, tanpa persetujuan eksplisit), kunjungan sama sekali tidak dicatat.
- **Minimalisasi data:** halaman masuk dan halaman rujukan disimpan tanpa query string (kadang berisi email atau token). Kunjungan yang tidak menjadi kontak dihapus oleh aplikasi setelah masa berlaku cookie berakhir. Pratinjau link dan crawler diabaikan.
- **Penghapusan:** saat kontak dihapus, seluruh riwayat asalnya ikut hilang (hak untuk dihapus).
- **Kebijakan privasi**, usulan kalimat: *“Kami menyimpan di server kami sendiri iklan atau situs web mana yang membawa Anda kepada kami (parameter kampanye, halaman rujukan, halaman masuk). Dengan persetujuan Anda (Art. 6(1)(a) GDPR, § 25(1) TDDDG) kami memasang cookie sendiri dengan pengenal acak untuk keperluan ini (masa berlaku 90 hari). Data tidak diteruskan kepada pihak ketiga.”* – ditambah paragraf tentang Meta Conversions API dan program afiliasi, bila digunakan.
- **Conversions API (Meta):** mengirim email, telepon, dan nama sebagai hash SHA-256, serta ID klik, ke Meta. Ini merupakan transfer data pribadi ke Meta (AS, tanggung jawab bersama) dan memerlukan **persetujuan** serta catatan di kebijakan privasi. Nonaktif secara default; bila aktif, hanya kontak yang datang lewat iklan Meta **dan** yang persetujuan “Pelacakan & cookie → Pemasaran”-nya terkonfirmasi (banner cookie atau dicatat manual) yang dikirim – seperti pada konversi offline untuk Google Ads. Tanpa persetujuan, konversi muncul di daftar sebagai *diblokir*.
- **Konversi offline (Google Ads):** mengirim ID klik (gclid/gbraid/wbraid), nilai, dan – dengan konversi yang ditingkatkan untuk prospek – email dan telepon sebagai hash SHA-256 ke Google. HyperLevel hanya mengunggah kontak yang persetujuan “Pelacakan & cookie → Pemasaran”-nya terkonfirmasi (diperiksa saat kejadian dan tepat sebelum unggah) dan melaporkannya dengan `consent.adUserData: GRANTED`. Jangan lupa catatan di kebijakan privasi. Penyiapan: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Laporan iklan** hanya membaca angka kampanye agregat – tanpa data pribadi.
- **Program afiliasi:** nama, email, dan data bank mitra disimpan untuk penyelesaian pembayaran (Art. 6(1)(b) GDPR). Mitra tidak pernah melihat nama atau email pelanggan yang mereka rujuk, hanya tanggal, jenis, dan jumlah komisi.

<a id="affiliate-manager"></a>
## Manajer afiliasi

<a id="setup"></a>
### Penyiapan

1. **Afiliasi → Program → + Program**:
   - **Komisi** sebagai persentase dari pendapatan neto atau sebagai jumlah tetap per penjualan,
   - **Yang dihitung:** klik terakhir atau pertama,
   - **Masa berlaku cookie** (seberapa lama klik boleh berlalu saat prospek masuk; cookie pengunjung sendiri mengikuti atribusi, jadi atur masa berlakunya di sana setidaknya sama panjang),
   - **Perpanjangan langganan** (komisi berulang ya/tidak),
   - **Pembayaran mulai** (jumlah minimum), **masa tahan** (0 = setujui manual, selain itu otomatis setelah N hari, mis. 14 untuk hak pembatalan),
   - **Link tujuan** dari link mitra (kosong = funnel pertama Anda), pendaftaran publik, aktifkan langsung, ketentuan.
2. Bagikan **link pendaftaran** (`https://<domain>/affiliate/<program>/join`) atau buat mitra secara manual di bawah *Afiliasi → + Afiliasi*. Setiap mitra juga dibuat sebagai kontak dengan tag `affiliate`.
3. Mitra masuk ke **area mitra** `https://<domain>/affiliate/<program>` dengan email mereka (link login, berlaku 30 menit, sekali pakai, cookie tersendiri – terpisah dari login admin dan anggota). Untuk itu, pengiriman SMTP harus disiapkan di **Pengaturan → Email & SMS**; *Kirim link login* pada afiliasi mengirimkannya secara manual.

Di area mitra: link dan kode pribadi, klik, prospek, penjualan, komisi tertunda/disetujui/dibayarkan, daftar komisi dan pembayaran, data pembayaran sendiri (IBAN atau PayPal).

<a id="how-counting-works"></a>
### Cara penghitungan

- **Klik:** permintaan ke halaman funnel/situs web, link pembelian, atau halaman dengan skrip pelacakan dengan `?ref=<code>` dari mitra aktif. Pengunjung atau koneksi yang sama dihitung paling banyak sekali dalam 24 jam; klik dari koneksi yang terakhir dipakai mitra untuk masuk tidak dihitung. ID pengunjung dan hash koneksi dari sebuah klik dihapus setelah dua hari; klik itu sendiri (halaman, halaman rujukan, dihitung) tetap ada untuk angka.
- **Prospek:** pengunjung menjadi kontak (formulir, janji temu, chat, pembelian) dan memiliki klik mitra dalam masa berlaku cookie. Yang sudah dirujuk tetap dirujuk.
- **Rujukan diri sendiri** (kontak yang sama atau email yang sama dengan mitra) tidak dihitung dan muncul di aktivitas.
- **Komisi:** setiap faktur yang dibayar dari pelanggan yang dirujuk – ditetapkan lunas secara manual, dibayar lewat Stripe, atau dibeli lewat link pembelian – menghasilkan komisi (status *tertunda*). Perpanjangan langganan (langganan Stripe, faktur berulang) hanya jika program mengizinkan. Setiap faktur dihitung hanya sekali.
- **Pembatalan, pengembalian dana, nota kredit:** pengembalian dana Stripe (`charge.refunded`, berlangganan juga di webhook Stripe), faktur yang dibatalkan, atau **nota kredit / koreksi faktur** untuk faktur → komisi yang tertunda/disetujui dibatalkan, dan untuk pengembalian dana sebagian atau nota kredit sebagian komisi dikurangi secara proporsional (untuk nota kredit sebanding dengan jumlah neto yang dikreditkan; nota kredit yang sudah dibuat sebelum pembayaran dihitung tepat saat komisi dibuat). Jika komisi sudah dibayarkan atau berada dalam pembayaran yang tertunda, komisi tetap seperti semula, dan dibuat **chargeback** negatif yang diperhitungkan pada pembayaran berikutnya – tidak pernah lebih dari yang sudah dibayarkan. Pengembalian dana dan nota kredit untuk uang yang sama tidak dihitung dua kali (pengurangan yang lebih besar yang berlaku). Pembatalan langganan hanya mengakhiri komisi di masa depan.

<a id="approving-and-paying-out"></a>
### Menyetujui dan membayarkan

1. *Komisi* (filter “Tertunda”) → centang → **Setujui** (atau otomatis lewat masa tahan).
2. *Pembayaran komisi* → **Buat pembayaran**: menggabungkan semua komisi yang disetujui per mitra begitu totalnya mencapai batas pembayaran.
3. Unduh **CSV** (semua pembayaran yang belum dibayar dengan IBAN/PayPal) atau **file SEPA** (`pain.001.001.03`, eksekusi hari berikutnya) lalu unggah di online banking. File SEPA memakai IBAN/BIC Anda dari **Pengaturan → Faktur**; mitra PayPal hanya ada di CSV.
4. Setelah transfer, klik **Dibayarkan** – komisi kemudian tampil sebagai *dibayarkan*.

Juga tersedia: *Nota kredit / koreksi* untuk entri manual (juga negatif), *Batalkan* untuk komisi individual.

<a id="workflows"></a>
### Alur kerja

Pemicu **“Afiliasi baru”** (`affiliate.created`) dan **“Komisi dibuat”** (`affiliate.commission_created`); `contactId` masing-masing adalah kontak mitra (mis. email selamat datang, “Anda mendapat komisi”). Data: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` atau `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Laporan iklan (Meta Ads & Google Ads)

*Atribusi → Pelacakan & akun iklan*. Semua kunci disimpan terenkripsi dan tidak pernah dikirim kembali ke browser. Aplikasi mengambil 7 hari terakhir setiap hari (30 hari pada kali pertama), karena platform mengoreksi angka secara surut; “Ambil 30 hari” dan “Ambil sekarang” tersedia kapan saja.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Pengguna → Pengguna sistem* → buat pengguna sistem (peran Karyawan sudah cukup), tetapkan **akun iklan** kepadanya (izin *Lihat akun iklan*).
2. *Buat token* untuk aplikasi Meta Anda dengan izin **`ads_read`**, masa berlaku “Tidak pernah”.
3. Masukkan di aplikasi: **ID akun iklan** (`act_1234567890` atau hanya angkanya) dan **token**. “Uji koneksi” mengambil 7 hari terakhir.

Yang dibaca adalah `GET /v23.0/act_<id>/insights` (tingkat kampanye, per hari): biaya, impresi, klik, dan prospek (tindakan `lead`). Versi API dapat diubah bila perlu lewat `api_version` di `PUT /api/ads/accounts/meta`.

**Conversions API (opsional):** masukkan ID pixel/dataset dari Events Manager dan centang kotaknya; token di atas lalu juga memerlukan akses ke dataset (atau Anda memasukkan token CAPI terpisah, Events Manager → Pengaturan → *Buat token akses*). Yang dikirim adalah `Lead` (kontak pertama dari formulir, janji temu, atau chat) dan `Purchase` (setiap faktur yang dibayar, beserta jumlahnya) sebagai `action_source: system_generated` dengan email/telepon/nama yang di-hash, `external_id`, dan – bila ada – `fbc` dari `fbclid`. Setiap konversi dikirim tepat sekali (`event_id` `lead_<contact>` / `purchase_<invoice>`); dengan **kode uji** konversi muncul di bawah *Test events*. Daftar “Konversi terkirim” menampilkan status dan error. Privasi: lihat di atas.

### Google Ads

Google Ads API membutuhkan empat hal – siapkan sekali, lalu berjalan:

1. **Developer token:** Google Ads (akun manajer/MCC) → *Tools → API Center*. Untuk akun Anda sendiri, akses “Explorer”/“Basic” sudah cukup; token uji hanya membaca akun uji.
2. **Klien OAuth:** [Google Cloud Console](https://console.cloud.google.com) → buat proyek → aktifkan *Google Ads API* → *APIs & Services → Credentials → OAuth client ID* (jenis “Web application”, URI pengalihan yang diizinkan `https://developers.google.com/oauthplayground`). Catat client ID dan client secret.
3. **Refresh token** (tanpa formulir login sendiri, secara manual): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → ikon roda gigi → *Use your own OAuth credentials* → masukkan client ID/secret → di sebelah kiri masukkan scope `https://www.googleapis.com/auth/adwords` → *Authorize APIs* dengan akun Google yang memiliki akses ke akun iklan → *Exchange authorization code for tokens* → salin **refresh token**. (Jika layar persetujuan OAuth diatur ke “Testing”, token kedaluwarsa setelah 7 hari – atur ke “In production”.)
4. **ID pelanggan** akun iklan (`123-456-7890`, kanan atas di Google Ads); jika akses melalui akun manajer, sertakan juga ID-nya sebagai **ID akun manajer**.

Yang dibaca adalah `googleAds:searchStream` (API `v21`, dapat diubah lewat `api_version`): biaya, impresi, klik, dan konversi per kampanye dan hari.

<a id="cpl-and-roas"></a>
### CPL dan ROAS

*Atribusi → Iklan: CPL & ROAS*: per kampanye biaya, klik, CTR, prospek menurut platform, **prospek di CRM** (kontak yang `utm_campaign`-nya sama dengan nama atau ID kampanye – untuk kampanye Meta dengan sumber facebook/instagram, untuk Google dengan sumber google), **biaya per prospek** (biaya ÷ prospek CRM), **pendapatan** (faktur yang dibayar dari prospek ini dalam periode) dan **ROAS** (pendapatan ÷ biaya). Di atasnya, biaya per hari. Prospek dihitung menurut sentuhan terakhir (default) atau pertama, sesuai pilihan Anda.

## API

| Area | Endpoint |
| --- | --- |
| Atribusi | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (parameter sama), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; filter `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Afiliasi | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Iklan | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Publik | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, area mitra `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Alat MCP: `ghl_attribution_report` (prospek, deal, pendapatan per sumber/kampanye/funnel) dan `ghl_list_affiliates` (mitra beserta angkanya, tanpa data bank).
