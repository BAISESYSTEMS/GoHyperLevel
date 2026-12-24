[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · **Bahasa Indonesia** · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Pembayaran Stripe

Setiap subakun menghubungkan **akun Stripe-nya sendiri**. Setelah itu:

- **Faktur:** Link pelanggan (`/i/…`) dari setiap faktur yang masih terbuka menampilkan **“Bayar sekarang (kartu, SEPA, Apple Pay …)”**. Tombol ini membuka Stripe Checkout untuk **jumlah yang masih terbuka** dengan alamat email pelanggan: untuk faktur yang belum disentuh, semua item faktur (bruto, termasuk PPN); jika sebagian sudah dibayar, dikreditkan dengan nota kredit, atau – pada faktur akhir – dikurangi melalui faktur parsial, satu baris **“Faktur sisa saldo RE-…”** yang menyebutkan apa yang dikurangi (dengan catatan PPN, seperti pada item faktur). Jika tidak ada lagi yang terbuka, tombol tidak muncul. Setelah pembayaran, faktur ditandai **dibayar** (dengan tanggal dan referensi Stripe), pemicu alur kerja **“Faktur dibayar”** berjalan, dan webhook keluar menerima `invoice.paid` (dengan `via: "Stripe"`).
- **Produk:** Setiap produk memiliki **link pembelian** publik `https://<domain>/buy/<product-id>` atau, dengan nama pendek, `…/buy/online-kurs`. Setelah pembelian: kontak dibuat atau dicocokkan berdasarkan alamat email, **faktur yang sudah dibayar** dibuat (dan dikirim otomatis lewat email jika Anda mau), kontak mendapat tag **`kauf:<nama-pendek>`** (mis. untuk membuka akses kursus) dan pemicu alur kerja **“Produk dibeli”** berjalan (`product.purchased` dengan `contactId`, `productId`, `invoiceId`).
- **Produk langganan** (interval bulanan/tahunan) berjalan sebagai langganan Stripe: setiap perpanjangan membuat faktur yang sudah dibayar di sini, dan saat pelanggan berhenti berlangganan, tag pembelian dihapus lagi.
- Di **Faktur & penawaran**, “Stripe terhubung” menampilkan statusnya dan “via Stripe” menandai faktur yang dibayar secara online; faktur menunjukkan kapan dibayar dan dengan referensi apa (link ke dasbor Stripe).

**Penyedia pembayaran lain:** Selain Stripe, Anda dapat menghubungkan **PayPal** (termasuk “Bayar nanti”) dan **Mollie** (iDEAL, transfer bank SEPA, kartu, Klarna) – di *Pengaturan → Stripe & pembayaran*. Halaman pembelian lalu menanyakan “Bayar dengan”, faktur mendapat tombol kedua di samping “Bayar sekarang” yang mengarah ke halaman pembayaran (tempat voucher hadiah juga dapat ditukarkan), dan [toko online](store.md) menawarkan semua penyedia yang terhubung. Langganan dan cicilan tetap lewat Stripe. Penyiapan dan alurnya: [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Penyiapan (5 menit)

1. **Kunci rahasia:** Dasbor Stripe → *Developers* → *API keys* → “Secret key” (`sk_live_…`; untuk mencoba, gunakan dulu `sk_test_…` dalam mode uji). Masukkan di aplikasi pada **Pengaturan → Stripe** lalu simpan – aplikasi langsung memeriksa kunci tersebut (“Uji koneksi” dapat dipakai kapan saja).
2. **Webhook:** Dasbor Stripe → *Developers* → *Webhooks* → **“Add endpoint”**
   - URL endpoint: `https://<your-domain>/hooks/stripe/<locationId>` – alamat lengkapnya ditampilkan di Pengaturan → Stripe, siap disalin.
   - Event: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; untuk produk langganan juga `invoice.paid` dan `customer.subscription.deleted`. Opsional `charge.refunded` (pemicu alur kerja “Pembayaran dikembalikan”), `invoice.payment_failed` dan `checkout.session.async_payment_failed` (pemicu “Pembayaran gagal”, [docs/workflow-actions.md](workflow-actions.md#triggers)) serta `customer.subscription.deleted` (pemicu “Langganan dibatalkan / berakhir”). `charge.refunded`: pengembalian dana dilaporkan sebagai `payment.refunded` (webhook/alur kerja) dan membatalkan komisi afiliasi ([docs/growth.md](growth.md#affiliate-manager)).
   - Untuk pemicu **Checkout ditinggalkan (keranjang ditinggalkan)**, tambahkan juga `checkout.session.expired` ([Email marketing](email-marketing.md#abandoned-cart)): dengan ini, Stripe melaporkan halaman pembayaran yang belum dibayar setelah 24 jam.
   - Untuk [cicilan](payment-plans.md) dan [pengingat pembayaran](dunning.md), tambahkan juga: `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (serta `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` seperti di atas). Untuk cicilan dan langganan, siapkan **Smart Retries** di Stripe pada *Settings → Subscriptions and emails → Failed payments*.
   - Setelah dibuat, tampilkan **signing secret** endpoint (`whsec_…`) lalu masukkan di Pengaturan → Stripe.
3. **Metode pembayaran:** Dasbor Stripe → *Settings* → *Payment methods*. Checkout otomatis menampilkan semua yang aktif di sana (kartu, debit langsung SEPA, Apple Pay, Google Pay, Klarna …). Apple Pay tidak memerlukan verifikasi domain tersendiri dengan Stripe Checkout.

Kunci dan signing secret disimpan terenkripsi dan tidak pernah dikirim kembali ke browser (hanya `sk_test_…abcd` sebagai petunjuk). “Putuskan” menghapus keduanya; “Bayar sekarang” dan link pembelian lalu nonaktif.

<a id="buy-links"></a>
## Link pembelian

Produk → salin **“Link pembelian”** pada produk dan atur dengan ikon roda gigi:

| Pengaturan | Efek |
| --- | --- |
| Nama pendek | `/buy/<nama-pendek>` sebagai ganti ID produk (unik di semua subakun) |
| Tag untuk pembeli | Default `kauf:<nama-pendek>` (tanpa nama pendek: diambil dari nama produk) |
| Pengalihan setelah pembelian | mis. halaman kursus atau halaman terima kasih (`https://…`); jika tidak, aplikasi menampilkan halaman terima kasih |
| Link pembelian aktif | Nonaktif = halaman tidak dapat diakses |

Link ini membuka halaman produk kecil dengan harga (bruto) dan “Beli sekarang” – dengan order bump dan kolom kode diskon jika disiapkan (lihat di bawah). Menambahkan `?email=kunde@example.com` ke link akan mengisi alamat email di Stripe secara otomatis (berguna dari funnel atau email).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell, dan kode diskon

Juga di dialog roda gigi pada link pembelian, disimpan dengan *Simpan*. Tidak memerlukan **kunci tambahan dan event webhook tambahan**.

| Pengaturan | Efek |
| --- | --- |
| Order bump | Produk kedua (pembelian sekali bayar, mata uang sama) sebagai kotak centang di halaman pembelian, dengan teksnya sendiri. Jika dicentang → item baris kedua di Stripe Checkout; faktur yang sudah dibayar berisi kedua item (masing-masing dengan tarif pajaknya sendiri). Kontak mendapat kedua tag pembelian, “Produk dibeli” berjalan untuk kedua produk (event bump membawa `via: "order_bump"`). Juga berlaku untuk produk langganan (bump ditagih sekali bersama pembayaran pertama). |
| Upsell sekali klik | Produk (pembelian sekali bayar) yang ditawarkan tepat setelah pembayaran. Untuk ini, Checkout membuat pelanggan Stripe dan menyimpan metode pembayaran (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “Ya, tambahkan” menagih tanpa perlu memasukkan apa pun lagi (PaymentIntent `off_session`, `confirm`); ini membuat faktur dibayar tersendiri, dengan tag dan “Produk dibeli” seperti pada pembelian lainnya. Jika bank meminta konfirmasi (3-D Secure, `authentication_required`) atau kartu ditolak, pelanggan melanjutkan ke halaman pembayaran Stripe biasa untuk produk upsell (pelanggan dan email sudah terisi). “Tidak, terima kasih” mengarah ke halaman terima kasih atau ke pengalihan produk utama. Penawaran berlaku selama satu jam dan hanya dapat diterima sekali. Hanya setelah pembelian sekali bayar (bukan setelah langganan). Dialog menampilkan seberapa sering penawaran ditampilkan dan diterima. |
| Kode diskon | Kode Anda sendiri per produk: persen atau jumlah tetap (bruto), opsional dengan tanggal kedaluwarsa dan jumlah penukaran maksimum, dan dapat dinonaktifkan. Pembeli memasukkan kode di halaman pembelian (diperiksa seketika, total diperbarui); Checkout menagih harga yang sudah dipotong, dan faktur menampilkan diskon sebagai baris tersendiri. Berlaku untuk produk utama, hanya pembelian sekali bayar. Dengan batas maksimum, satu penukaran dicadangkan selama pembeli berada di halaman pembayaran Stripe: halaman kedaluwarsa setelah 31 menit, dan jika pembelian tidak diselesaikan, kode bebas lagi (pembayaran SEPA menahannya sampai bank merespons) – jadi kode “untuk 10 pertama” hanya keluar sepuluh kali meski banyak pembeli bersamaan. |
| Izinkan kode voucher Stripe | Menampilkan kolom kode promo di halaman pembayaran Stripe (`allow_promotion_codes`). Anda membuat kodenya di dasbor Stripe (*Product catalog → Coupons*). Diskon yang diberikan Stripe muncul di faktur sebagai baris “Kupon (Stripe)”. Jika salah satu kode diskon Anda sendiri ditukarkan, kolom Stripe dinonaktifkan. |

**Untuk upsell di dasbor Stripe:** tidak perlu apa-apa lagi – kartu, Apple Pay, Google Pay, dan SEPA dapat disimpan untuk pembayaran berikutnya. Dengan SEPA, pembayaran upsell awalnya “diproses”; aplikasi menanyakan Stripe setiap 10 menit dan menerbitkan faktur begitu uang dikonfirmasi.

**Uji A/B:** Link pembelian pada halaman funnel dengan uji A/B yang sedang berjalan otomatis mendapat ID pengunjung (`?ab=…`); ID ini diteruskan melalui halaman pembelian ke metadata Checkout sehingga pembelian dihitung ke varian yang benar.

<a id="what-happens-when-someone-pays"></a>
## Apa yang terjadi saat seseorang membayar

- Stripe melaporkan pembayaran ke `/hooks/stripe/<locationId>`. Tanda tangan (`Stripe-Signature`, HMAC-SHA256 atas stempel waktu + isi) diverifikasi; lebih lama dari 5 menit atau salah → ditolak.
- Setiap event hanya diproses sekali (Stripe mengulang webhook saat terjadi error). Faktur tidak pernah ditandai “dibayar” dua kali, dan satu pembelian tidak pernah membuat dua faktur.
- Saat pelanggan kembali dari Stripe, aplikasi bertanya langsung ke Stripe – sehingga faktur langsung tampil sebagai dibayar meski webhook masih dalam perjalanan.
- **Debit langsung SEPA** memerlukan beberapa hari: sampai Stripe mengonfirmasi uangnya (`checkout.session.async_payment_succeeded`), pembayaran berstatus “diproses”. Sementara itu faktur menampilkan catatan bahwa pembayaran sedang diproses sebagai ganti “Bayar sekarang”, dan tidak membuka halaman pembayaran kedua (pelanggan akan membayar dua kali); setelah tiga minggu tanpa respons, tombol muncul kembali. Jika gagal, hal itu muncul di aktivitas kontak, dan faktur dapat dibayar online lagi.
- Klik ganda pada “Bayar sekarang” membuka satu halaman pembayaran, bukan dua; siapa pun yang kembali dalam 30 menit mendapat halaman yang sama (selama jumlah yang terbuka sama).
- Yang masuk itulah yang dicatat – tidak pernah lebih dari yang terbuka: jumlah yang terbuka membuat faktur lunas, yang lebih kecil dicatat sebagai **pembayaran parsial** (faktur tetap terbuka dengan sisanya). Jika yang masuk lebih besar – misalnya karena transfer bank atau nota kredit masuk di antara pembukaan halaman pembayaran dan pembayaran – hanya jumlah yang terbuka yang dicatat. Setiap penyimpangan (terlalu banyak, terlalu sedikit, mata uang lain, uang untuk faktur yang tidak ada sisa) muncul di log faktur (`payment.mismatch`) dan di aktivitas kontak, sehingga pengembalian dana tidak terlupakan. Pembayaran yang sama (pengulangan webhook, event PaymentIntent, kembali dari Stripe) hanya dicatat sekali.
- Link pembelian dan pembayaran Stripe membuat faktur **final** dengan nomor berikutnya dari rentang nomor faktur (GoBD, lihat [invoicing.md](invoicing.md)); draf difinalkan saat dibayar. Pengembalian dana di Stripe tidak membatalkan faktur dengan sendirinya – Anda melakukannya dengan “Batalkan faktur” pada faktur (hanya untuk pemesanan janji temu dengan pembayaran, hal ini terjadi otomatis).

<a id="testing"></a>
## Pengujian

Dalam mode uji (`sk_test_…`), bayar dengan kartu uji `4242 4242 4242 4242`, tanggal kedaluwarsa apa pun di masa depan, dan kode keamanan apa pun. Secara lokal, tanpa alamat publik, [Stripe CLI](https://docs.stripe.com/stripe-cli) meneruskan webhook:

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
