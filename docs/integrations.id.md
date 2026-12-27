[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · **Bahasa Indonesia** · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Integrasi: Zapier, Make, n8n, REST hook, webhook masuk, migrasi HubSpot, Lexware Office/sevDesk

Semua yang dikenal pengguna HubSpot dari “Apps & integrations” – di-host sendiri, tanpa marketplace. Ringkasan dengan status langsung:

- **Agensi → Integrasi → Katalog**: semua integrasi bawaan (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, profil Google, Todoist, Postiz, OpenShorts (studio video), Norman, Supabase, Anthropic, akun iklan, SMTP/IMAP, MCP) serta Zapier, Make, n8n, REST hook, webhook masuk, dan migrasi dari HubSpot/GHL – dengan pencarian, kategori, status (sudah disiapkan / belum lengkap / terbuka / siap digunakan) dan petunjuk. Integrasi per subakun menampilkan “x dari y subakun sudah disiapkan”. Kartu pengaturan yang sebelumnya kini berada di **Penyiapan**. Modul menambahkan entri sendiri, termasuk pemeriksaan status, melalui `app.services.catalogExtra` (mis. studio video).
- **Subakun → Aplikasi**: katalog yang sama untuk subakun saat ini. Login klien hanya melihat pengaturan agensi sebagai “Disiapkan oleh agensi”. Di bawah integrasi bawaan muncul aplikasi yang sesuai dari **Composio** (250+ aplikasi dengan login terkelola); ditambah tab *Aplikasi Composio*, *Peristiwa aplikasi*, *AI & MCP* dan *Koneksi langsung* (Slack/Discord, Notion, Google Sheets) – lihat [docs/connectors.md](connectors.md).

Status berasal dari endpoint status yang sudah ada (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) – tidak ada API eksternal yang dipanggil. API: `GET /api/integrations/catalog` (subakun), `GET /api/agency/integrations/catalog` (hanya admin).

<a id="rest-hooks"></a>
## REST hook

Pemicu instan untuk alat otomatisasi yang mengikuti pola REST hook (seperti lazimnya di Zapier): alat tersebut mendaftarkan URL target untuk sebuah pemicu, dan HyperLevel mengirim setiap kejadian yang cocok ke sana dengan `POST`.

| Endpoint | Fungsi |
| --- | --- |
| `GET /api/hooks/me` | Uji koneksi (nama/ID subakun) |
| `GET /api/hooks/triggers` | Pemicu beserta filternya |
| `GET /api/hooks/triggers/:key/sample` | Data contoh: tiga kejadian nyata terakhir dalam 30 hari terakhir, jika tidak ada maka berupa template (penghapusan kontak sesuai GDPR juga menghapus contoh dan pengirimannya) |
| `POST /api/hooks` | Berlangganan: `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` juga berfungsi) → langganan dengan `id` dan `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Daftar, jeda/lanjutkan (`{status: active\|paused}`), ubah filter, berhenti berlangganan |
| `POST /api/hooks/:id/test` | Kirim contoh seketika |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Log pengiriman (30 hari), detail dengan payload/respons, kirim ulang |

**Pemicu** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (filter `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (milik sendiri, Google, dan [platform lain](reputation.md) – bidang `source`), `any` (semua kejadian, opsional `events: [...]`).

**Payload**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – `id` sama untuk setiap kejadian (untuk deduplikasi), `contact` adalah kontak lengkap, `data` adalah data mentah (mis. `data.opportunity`, `data.appointment`, `data.invoice`).

**Pengiriman**: header `x-pghl-signature = sha256(secret + body)` (seperti pada webhook keluar), ditambah `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = terkirim. Kesalahan jaringan, timeout (10 dtk), 408, 429 dan 5xx dicoba lagi: setelah 1 mnt, 5 mnt, 30 mnt, 2 jam dan 6 jam (maks. 6 percobaan). 4xx lainnya bersifat final. **410 Gone** tiga kali berturut-turut → langganan dinonaktifkan (aktifkan kembali di daftar). Target di jaringan internal diblokir.

**Tindakan** (`POST /api/hooks/actions/<action>`, dijalankan secara internal melalui REST API biasa dengan izin, pemeriksaan, dan log yang sama): `create_contact`, `update_contact` (berdasarkan `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/tahap berdasarkan ID **atau nama**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` dalam euro neto atau `price_cents`). Jika kontak tidak dikenal berdasarkan email/telepon, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` dan `create_invoice_draft` akan membuatnya. **Pencarian**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (masing-masing maks. 10).

Masuk: kunci subakun (`pghl_…`, Pengaturan → API & webhook) atau kunci agensi (`pghla_…`) ditambah `x-location-id`. Di antarmuka, **Pengaturan → API & webhook** menampilkan langganan (sumber Zapier/Make/n8n/API, status, respons terakhir) dan log pengiriman.

## Zapier

Aplikasi privat siap pakai tersedia di repositori: `integrations/zapier/` (Zapier Platform CLI). Anda sendiri yang memutuskan apakah akan mengunggahnya:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Koneksi di Zapier: alamat (mis. `https://crm.example.com`), kunci API, dan untuk kunci agensi juga ID subakun. Termasuk: semua 17 pemicu sebagai pemicu instan, 10 tindakan, “Find contact (or create)”, “Find opportunity”, serta daftar dropdown untuk pipeline, tahap, tag, formulir, kalender, produk. Detail: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Aplikasi kustom sebagai JSON di `integrations/make/` (basis, koneksi, webhook khusus dengan attach/detach, pemicu instan, tindakan, pencarian, RPC). Buat di Make pada **Custom Apps** lalu tempelkan bagian-bagiannya: [integrations/make/README.md](../integrations/make/README.md).

## n8n

Template yang dapat diimpor di `integrations/n8n/` (hanya node webhook, HTTP request, dan pemicu manual): buat langganan, terima kejadian, formulir → deal, deal menang → draf faktur, prospek dari luar, panggilan tak terjawab → telepon balik. Akses di n8n: autentikasi header “HyperLevel API” dengan `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhook masuk

Pemicu alur kerja **“Webhook diterima (dengan pemetaan bidang)”** (`webhook.received`) – untuk alat yang hanya bisa “mengirim webhook ke sebuah URL” (toko, Typeform, Calendly, situs web Anda sendiri):

- Setiap alur kerja dengan pemicu ini mendapat URL rahasia `https://<domain>/hooks/in/<token>` (salin di pemicu; “URL baru” membuat URL lama tidak berlaku).
- Lima permintaan terakhir disimpan sebagai **data uji** (paling lama 30 hari); “Tunggu data uji” langsung menampilkan data baru. Dalam **mode uji**, permintaan hanya disimpan dan alur kerja tidak dimulai. Jika alur kerja tidak aktif, URL menjawab dengan 409 (data uji tetap disimpan). Penghapusan kontak sesuai GDPR juga menghapus data uji yang berisi alamat email atau nomor telepon kontak tersebut.
- **Pemetaan bidang**: path dalam JSON (`customer.email`, `items.0.sku`, `order[0].id`) → bidang kontak, bidang kustom (`custom.<key>`), tag, atau “Jangan ganggu”; “Petakan otomatis” menyarankan bidang berdasarkan nama, “Pratinjau” menampilkan hasilnya tanpa menyimpan. Tanpa pemetaan, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … dan `tags` dibaca langsung (atau dari `contact`). Ditambah tag tetap per alur kerja.
- Kontak dibuat atau digabungkan berdasarkan email/telepon, lalu alur kerja dimulai; di dalam alur kerja seluruh JSON tersedia sebagai `{{webhook.…}}`.
- **Tanda tangan opsional**: “Wajibkan tanda tangan” membuat secret (hanya terlihat sekali, disimpan terenkripsi). Setelah itu setiap permintaan harus membawa `X-Signature-256: sha256=<HMAC-SHA256 dari body mentah, hex>` (juga `X-Hub-Signature-256`, `X-Pghl-Hmac`, Base64 juga bisa) – jika tidak, 401.
- **Batas** per URL: default 60 permintaan per menit (1–600), di atasnya 429.
- **Pengiriman ulang**: jika pengirim menyertakan ID pengiriman (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), pengiriman yang sama hanya memulai alur kerja satu kali (selama 7 hari); pengiriman ulang mendapat `{ok: true, duplicate: true}`. Tanpa ID, setiap permintaan dihitung.

API (login atau kunci): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` menonaktifkannya), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Pemicu klasik “Webhook masuk” (`/hooks/workflow/:id?key=`) mengenali pengiriman ulang dari ID pengiriman yang sama dan menolak permintaan tanpa email, telepon, atau nama dengan 400 (sebelumnya kontak kosong ikut dibuat).

<a id="hubspot-import"></a>
## Impor HubSpot

**Pengaturan → Impor → Migrasi dari HubSpot** membawa akun HubSpot ke subakun saat ini.

1. Di HubSpot: Settings → Integrations → **Private Apps** → “Create a private app”. Scope (baca): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Masukkan token (`pat-…`) – token diperiksa (`/account-info/v3/details`), disimpan **terenkripsi**, dan tidak pernah ditampilkan lagi; “Putuskan” menghapusnya.
3. Pilih bagian yang dibawa lalu jalankan **uji coba**: jumlah per area di HubSpot, yang sudah diimpor, yang baru.
4. **Mulai impor**: berjalan di latar belakang dengan progres per langkah dan log; “Jeda” dan “Lanjutkan” (juga setelah kesalahan atau restart server – proses berlanjut dari posisi yang tersimpan).

| HubSpot | HyperLevel |
| --- | --- |
| Owner | Pengguna dengan email yang sama (untuk “ditugaskan ke” pada kontak, deal, tugas); jika tidak ada yang cocok: catatan di log |
| Contact properties | bidang kustom (semua yang Anda buat sendiri, ditambah jabatan, lifecycle stage, lead status, industri, provinsi, ponsel); nilai pilihan sebagai teks biasa |
| Contacts | kontak (nama, email, telepon/ponsel, perusahaan, alamat, situs web, tanggal lahir, tanggal pembuatan, sumber “HubSpot”); kontak yang sudah ada dengan email yang sama digabungkan |
| Companies | modul perusahaan, jika terpasang (`app.services.companies`), jika tidak nama perusahaan masuk ke bidang kontak “Perusahaan” |
| Deal pipelines + stages | pipeline dengan tahap yang sama (tahap buatan Anda yang ditambahkan kemudian tetap dipertahankan) |
| Deals | peluang (nilai, tahap, menang/kalah dari tahap, pemilik); deal tanpa kontak dihitung lalu dilewati |
| Notes | catatan pada kontak (HTML → teks, tanggal asli) |
| Tasks | tugas (selesai/belum selesai, tenggat, pemilik) |
| Calls, e-mails, meetings | aktivitas di linimasa kontak (`hubspot.call` dst., tanggal asli) |
| Tickets | modul helpdesk, jika terpasang (`app.services.ticketsImport`), jika tidak dilewati dengan catatan |
| Contact lists | tag dengan nama daftar |

Dapat dijalankan berulang kali: setiap ID HubSpot diingat (`hubspot_ids`), proses kedua memperbarui, bukan menggandakan. Kontak yang diimpor tidak memicu alur kerja/webhook. Batas HubSpot: jeda singkat antar panggilan; pada 429, `Retry-After` ditunggu (jika tidak ada: 1 dtk, 2 dtk, 4 dtk … hingga 30 dtk, maks. 6 percobaan), demikian juga pada 5xx; setelah itu proses berhenti dan dapat dilanjutkan. Jika scope untuk suatu bagian tidak ada (403), bagian itu dilewati dengan catatan.

API (hanya saat masuk ke antarmuka): `GET /api/import/hubspot` (koneksi tanpa token, bagian, uji coba dan impor terakhir), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (parts: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Untuk modul perusahaan/helpdesk** (hook agar impor memakainya): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (alternatifnya `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) dan `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office dan sevDesk: sinkronisasi langsung

HyperLevel menerbitkan faktur – nomor berurutan tanpa celah, dokumen final, PDF dan XRechnung – dan perangkat lunak akuntansi Anda otomatis mendapat salinannya. Sebelumnya hanya ada impor sekali jalan [Migrasi](umzug.md) dan tautan manual (`ghl_link_invoice`).

**Lokasi:** subakun → **Aplikasi → Akuntansi** (juga di katalog integrasi sebagai *Lexware Office (sinkronisasi langsung)* / *sevDesk (sinkronisasi langsung)*). Satu program per subakun.

**Hubungkan:**

| Program | Yang Anda masukkan | Di mana mendapatkannya |
| --- | --- | --- |
| Lexware Office (dulu lexoffice) | Kunci API dari Public API | Lexware Office → *Settings → Extensions → Public API* (Jerman: Einstellungen → Erweiterungen → Public API) → buat kunci (diperlukan paket dengan akses API) |
| sevDesk | Token API | sevDesk → *Settings → Users* (Jerman: Einstellungen → Benutzer) → pengguna Anda → *API token* |

Kunci disimpan tersegel (AES-256-GCM dengan kunci server) dan tidak pernah dikirim kembali ke browser – halaman hanya menampilkan `…abcd`. **Uji koneksi** memanggil `GET /v1/profile` (Lexware) atau `GET /SevUser` (sevDesk; pengguna pertama menjadi kontak person pada faktur sevDesk jika Anda tidak menentukannya).

**Yang terjadi:**

1. Faktur atau nota kredit **difinalkan** (manual, saat pembayaran, lewat faktur pembatalan, lewat Stripe, dari penawaran) – kejadian `invoice.finalised` memasukkannya ke antrean. Satu job per dokumen dan program: kejadian yang berulang, pengiriman manual, atau perubahan di kemudian hari tidak pernah membuat job kedua.
2. **Pelanggan** dicari atau dibuat di program: pertama lewat tautan yang tersimpan, lalu lewat nomor pelanggan dari bidang kontak kustom (key default `customer_number` – impor Migrasi mengisinya), lalu lewat alamat email, jika tidak sebagai pelanggan baru (perusahaan dengan kontak person, atau perorangan; alamat penagihan, email, telepon, ID PPN). Di Lexware, *pelanggan kolektif* dapat digunakan sebagai gantinya.
3. **Dokumen**:
   - **Lexware Office:** bukti keluar (`POST /v1/vouchers`, tipe `salesinvoice` / `salescreditnote`) dengan nomor HyperLevel sebagai nomor bukti, tanggal faktur, tanggal layanan, dan tanggal jatuh tempo, satu item per tarif pajak (neto, pajak, tarif, kategori pencatatan – default *Pendapatan* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), setelah itu PDF HyperLevel dilampirkan (`POST /v1/vouchers/{id}/files`). Lexware mencatat bukti tersebut tetapi tidak menerbitkan faktur kedua. Faktur akhir dicatat tanpa faktur uang muka yang dipotong – faktur tersebut sudah dicatat satu per satu.
   - **sevDesk:** faktur (`POST /Invoice/Factory/saveInvoice`) dengan nomor HyperLevel, semua item (harga neto, tarif pajak, satuan), aturan pajak dari perlakuan pajak HyperLevel (pajak standar → 1, ekspor → 2, pengiriman intra-komunitas → 3, bebas pajak § 4 → 4, reverse charge → 5, usaha kecil § 19 → 11; `taxType` yang lebih lama ikut dikirim), tipe faktur `RE`/`TR`/`ER`, lalu *ditandai terkirim* (`PUT /Invoice/{id}/sendBy` dengan `VPDF` – tidak ada email yang dikirim). Nota kredit dan faktur pembatalan menjadi nota kredit sevDesk (`POST /CreditNote/Factory/saveCreditNote`) dengan nomor HyperLevel.
4. ID di program disimpan di **`invoice_links`** (provider `lexware` / `sevdesk`) – daftar faktur menampilkan lencananya, `ghl_list_invoices` mengembalikannya.
5. Setiap dua jam (dan dengan **Sinkronkan pembayaran**), HyperLevel menanyakan ke program tentang **faktur tertaut yang belum dibayar** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Pembayaran yang masuk di sana melebihi yang diketahui HyperLevel dicatat melalui jalur pembayaran biasa (`recordPayment`, sumber `lexware` / `sevdesk`, tanggal dari program): faktur menjadi *lunas* atau *lunas sebagian*, `invoice.paid` memulai alur kerja, pembukuan dan – jika diaktifkan – konversi offline Google Ads.

**Tidak pernah dua kali:** selain satu job per dokumen, ID di program disimpan segera setelah ada (dan job mengingat sejauh mana prosesnya – dibuat, PDF dilampirkan, ditandai terkirim); percobaan baru melanjutkan dari sana, bukan mulai dari awal. Sebelum apa pun dibuat, HyperLevel mencari di program dokumen dengan nomor yang sama (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) dan menautkannya – ini juga mencakup proses yang terputus antara “dibuat” dan “disimpan”. Faktur yang sudah tertaut ke penyedia lain (mis. Norman) dilewati.

**Batas dan kesalahan:** Lexware mengizinkan dua permintaan per detik per kunci; HyperLevel mengatur jeda setiap panggilan per kunci sesuai batas itu (sevDesk: empat per detik). Pada `429`, `Retry-After` ditunggu; `5xx` dan koneksi terputus dicoba lagi tiga kali dengan jeda dalam satu proses; setelah itu percobaan baru menyusul setelah 1 mnt, 5 mnt, 15 mnt, 1 jam, 3 jam, 6 jam dan 12 jam, lalu job berhenti. Kunci yang ditolak (`401/403`) atau dokumen yang ditolak program (`400/406/422`) langsung menghentikan job. Semuanya masuk ke **log** di halaman; job yang berhenti memiliki **Coba lagi**, dan entri katalog berwarna kuning selama ada job yang gagal.

**Faktur lama:** **Kirim faktur lama** memasukkan ke antrean faktur final sejak tanggal tertentu yang belum tertaut ke mana pun (200 per klik).

**Opsi (pemetaan):** pencocokan pelanggan (cari atau buat / pelanggan kolektif Lexware), bidang kustom dengan nomor pelanggan, nota kredit aktif/nonaktif, rekonsiliasi pembayaran aktif/nonaktif, Lexware: lampirkan PDF, kategori pencatatan; sevDesk: tandai terkirim, kontak person (ID SevUser), ID satuan. Menonaktifkan *Kirim otomatis* menjeda sinkronisasi tanpa melupakan kunci.

**Belum disertakan:** pembayaran yang dicatat di HyperLevel tidak dikirim ke program (catat di sana atau serahkan ke impor bank); diskon bayar cepat yang dipotong di program membuat sisanya tetap terbuka di HyperLevel; perubahan atau penghapusan di program tidak kembali; satu program per subakun. Integrasi ini mengikuti dokumentasi API publik kedua program dan diuji terhadap mock – periksa dulu satu faktur, satu nota kredit, dan satu pembayaran dengan akun nyata (terutama pencarian email sevDesk `GET /CommunicationWay`, bidang nota kredit, dan kategori pencatatan Lexware untuk reverse charge / penjualan bebas pajak).

API (subakun, area *Pengaturan*): `GET /api/books-sync` (provider, opsi, status, penghitung – tanpa kunci), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Kode: `server/modules/books-sync.ts` (antrean, hook, route), `server/services/books-sync-model.ts` (payload, pengaturan jeda, waktu tunggu), `server/services/books-sync-http.ts` (klien; hook uji `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI & referensi API

- `GET /api/openapi.json` – OpenAPI 3.1 dari REST API publik dan REST hook (termasuk bagian `webhooks` untuk pengiriman), mis. untuk Postman, Insomnia, n8n, atau generator kode.
- `GET /api/docs.html` – referensi sebagai halaman web, dirender oleh kami sendiri (tanpa CDN, tanpa skrip). `/api/docs` sendiri sudah merupakan API dokumen proyek, karena itu `.html`.

Keduanya dihasilkan dari katalog route yang ditulis tangan (`server/services/openapi.ts`); sebuah tes memeriksa bahwa setiap path yang didokumentasikan ada di router.
