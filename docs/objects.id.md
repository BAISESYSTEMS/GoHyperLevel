[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · [Português](objects.pt.md) · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · **Bahasa Indonesia** · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Perusahaan, objek kustom, asosiasi & skor prospek

CRM relasional seperti di HubSpot: selain kontak dan deal, ada **perusahaan**, **objek kustom** (mis. kendaraan, kontrak, properti), **asosiasi** antar data apa pun dengan label, halaman **Properti** untuk semua bidang, serta **skor prospek**. Tidak ada yang perlu disiapkan dan tidak perlu kredensial – semuanya berjalan di server Anda sendiri.

<a id="companies"></a>
## Perusahaan

Menu **Perusahaan** (di bawah Kontak).

- **Bidang:** nama, domain, industri, ukuran (1-10 … 1000+, angka otomatis dimasukkan ke rentang yang sesuai), telepon, situs web, alamat/kode pos/kota/negara, penanggung jawab, tahap siklus hidup (subscriber, prospek, MQL, SQL, peluang, pelanggan, evangelist, lainnya), deskripsi – ditambah properti kustom (lihat di bawah).
- **Tanpa duplikat:** setiap domain hanya ada satu kali. Membuat perusahaan dengan domain yang sudah ada akan memperbarui perusahaan tersebut (API, impor, alur kerja). Perusahaan ganda (nama sama) digabungkan dengan **Gabungkan** di halaman perusahaan – kontak, deal, catatan, dan bidang kosong ikut dipindahkan.
- **Kontak ↔ perusahaan:** many-to-many, dengan tepat satu **perusahaan utama** per kontak. Bidang “Perusahaan” pada kontak selalu menampilkan namanya sehingga tetap kompatibel dengan fitur lama (placeholder `{{contact.company}}`, ekspor, Supabase):
  - Jika Anda mengetik nama perusahaan pada kontak (formulir, API, impor), perusahaan dengan nama itu menjadi perusahaan utama – jika belum ada, perusahaan dibuat (dapat dinonaktifkan).
  - Jika Anda mengosongkan bidang tersebut, asosiasi tetap ada, hanya status “utama” yang dilepas. Jika asosiasi utama dihapus atau perusahaan dihapus, perusahaan berikutnya naik menjadi utama (jika tidak ada, bidang menjadi kosong).
  - Mengganti nama perusahaan akan mengubah bidang pada semua kontak yang menjadikan perusahaan ini sebagai perusahaan utama.
  - Perubahan tanpa event (impor CSV, alur kerja “Atur bidang”) diambil oleh tugas latar belakang dalam beberapa menit.
- **Otomatis lewat domain email:** kontak dengan `…@firma.de` ditautkan ke perusahaan `firma.de` (saat kontak dibuat dan saat perusahaan mendapat domain) – tidak pernah untuk alamat email gratis (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). Secara opsional HyperLevel membuat sendiri perusahaan untuk domain perusahaan yang belum dikenal. Pengaturannya ada di balik ikon roda gigi pada daftar perusahaan (“Sinkronkan semua kontak sekarang” lalu memeriksa semua kontak).
- **Deal:** peluang baru ditautkan ke perusahaan utama dari kontaknya; perusahaan lain dapat ditautkan di dialog deal.
- **Halaman perusahaan:** properti (per grup), metrik (kontak, nilai deal tanpa yang kalah, tugas terbuka), **aktivitas** dari perubahan perusahaan *dan* semua kontak yang tertaut, catatan, tugas (juga muncul di *Tugas*), semua asosiasi beserta label.
- **Daftar:** pencarian, filter pada setiap bidang (termasuk properti kustom, jumlah kontak/deal, nilai deal), pilih dan urutkan kolom, **tampilan tersimpan** per pengguna (opsional terlihat oleh tim), impor CSV (kolom dikenali otomatis, domain sama – jika tidak, nama sama – akan memperbarui; file dalam UTF-8 atau – seperti dari Excel “CSV (comma delimited)” – Windows-1252) dan ekspor CSV.
- **Daftar kontak & smart list** memfilter berdasarkan properti perusahaan yang tertaut (Kontak → “Perusahaan: …”), mis. semua kontak dari perusahaan di industri “Software”; filter ini menjadi bagian dari smart list dan dengan demikian juga dari kampanye.

<a id="custom-objects"></a>
## Objek kustom

Menu **Objek** menampilkan semua objek; objek kustom juga tercantum langsung di bawahnya pada bilah sisi.

- **Membuat objek:** nama dalam bentuk tunggal dan jamak, ikon, deskripsi, dan **properti tampilan** (nama sebuah data dalam daftar dan asosiasi, mis. “Plat nomor” – opsional unik). Properti lainnya langsung di dialog yang sama atau nanti. Nama internal selalu diawali `p_` (mis. `p_fahrzeuge`) sehingga tidak pernah bentrok dengan tipe dari modul lain.
- **Properti** memiliki tipe: teks, teks multibaris, angka, mata uang (€), tanggal, tanggal & waktu, pilihan, pilihan ganda, kotak centang, URL, email, telepon, pengguna, file (unggahan) – dan opsional **wajib diisi** serta **unik**. Nilai diperiksa dan dinormalkan sesuai tipe saat disimpan (mis. “1.234,50” → 1234.5, “03.10.2026” → 2026-10-03, “24.12.2026 18:00” → pukul 6 sore di zona waktu subakun, opsi tidak peka huruf besar/kecil; hari seperti 31 Februari tidak ada).
- **Data:** daftar dengan pencarian, filter (perbandingan yang sesuai dengan setiap tipe), kolom, pengurutan, dan tampilan tersimpan per pengguna; halaman data dengan properti, aktivitas (setiap perubahan dengan lama → baru), catatan, dan asosiasi; impor CSV (header kolom = nama properti, properti unik memperbarui alih-alih membuat duplikat, kesalahan disertai nomor baris) dan ekspor.
- Menghapus objek juga menghapus datanya, properti, tampilan, dan asosiasinya (antarmuka bertanya dulu).

<a id="associations"></a>
## Asosiasi

Setiap data dapat diasosiasikan dengan data lain mana pun: kontak, perusahaan, deal, tugas, data objek kustom, **tiket** helpdesk – dan tipe yang didaftarkan modul lain. Bidang **Asosiasi** muncul di halaman kontak, perusahaan, dan data serta di dialog deal: cari, asosiasikan, atur label, tandai sebagai utama, hapus.

- **Label** menjelaskan hubungannya, mis. kontak ↔ perusahaan “Pengambil keputusan”, “Kontak penagihan”, kontak ↔ kendaraan “Pengemudi”. Anda membuat label di bawah *Properti* untuk objek yang bersangkutan; label yang dihapus hilang dari semua asosiasi.
- Jika sebuah data dihapus (kontak, deal, tugas, perusahaan, data, juga melalui subakun yang dihapus atau pipeline yang dihapus), asosiasinya hilang secara otomatis.
- Event `association.created` / `association.removed` dikirim ke webhook.

<a id="properties"></a>
## Properti

Menu **Objek → Properti** (atau *Pengaturan → Bidang & tag → Semua properti*): satu halaman untuk bidang kustom **kontak** (bidang kustom yang sudah ada – dapat dipakai tanpa perubahan, kini dengan grup dan deskripsi), **perusahaan**, **deal**, dan setiap **objek kustom**.

- Susun properti dalam **grup** (grup menata properti di halaman perusahaan dan data), label, tipe, opsi, deskripsi (teks bantuan di bawah bidang), wajib diisi, unik. Properti standar ditampilkan sebagai acuan.
- Properti kontak menawarkan tipe yang didukung halaman kontak (teks, multibaris, angka, tanggal, pilihan, kotak centang, email, telepon, URL); di sana tidak ada opsi wajib diisi/unik.
- **Properti deal** Anda edit di dialog deal pada pipeline.
- Jika Anda menghapus properti perusahaan, deal, atau objek, nilainya ikut terhapus; bidang kontak tetap mempertahankan nilainya (seperti sebelumnya). “Unik” hanya dapat diaktifkan jika tidak ada nilai ganda.

<a id="workflows"></a>
## Alur kerja

- **Pemicu:** “Perusahaan dibuat”, “Perusahaan diperbarui”, “Properti perusahaan berubah” (properti dan opsional nilai baru, mis. tahap = `customer`), “Data (objek kustom) dibuat/diperbarui”, “Properti data berubah” (per objek). Alur kerja berjalan per kontak – **kontak yang diasosiasikan dengan data** akan dimulai, opsional hanya dengan label tertentu (mis. hanya “Pengambil keputusan”) atau hanya yang perusahaan utamanya adalah data tersebut. Placeholder: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Tindakan:** “Buat perusahaan/data” (nilai dengan placeholder, perusahaan berdasarkan domain tanpa duplikat, langsung diasosiasikan dengan kontak – dengan label dan sebagai perusahaan utama), “Perbarui perusahaan/data” (data dari pemicu, semua data yang diasosiasikan dengan kontak, atau perusahaan utama), “Asosiasikan data” (cari lewat properti, mis. perusahaan dengan domain = `{{contact.email}}` – alamat email diubah menjadi domain –, opsional dibuat jika tidak ada yang cocok; atau data dari pemicu).

<a id="lead-scoring"></a>
## Skor prospek

Menu **Skor prospek** (Pemasaran). Satu atau beberapa **model** per subakun; satu di antaranya adalah **skor utama** (kolom, filter, dan pengurutan di daftar kontak).

- **Properti (kecocokan):** poin jika kontak sesuai – bidang kontak (sumber, email, kota …), bidang kustom, tag, asal dari atribusi (sumber pertama/terakhir, medium, kampanye, jumlah kunjungan) dan **properti perusahaan yang tertaut** (industri, ukuran, tahap, properti perusahaan kustom). Perbandingan: adalah, bukan, mengandung, kosong/tidak kosong, lebih besar/lebih kecil dari.
- **Aktivitas (keterlibatan):** poin per event – email dibuka, link diklik, formulir dikirim, kunjungan halaman (atribusi), janji temu dipesan, pesan diterima (saluran apa pun atau hanya chat, WhatsApp, SMS, balasan email), panggilan terlaksana, deal dibuat; per kriteria opsional **poin maksimum** dan **periode** (mis. hanya klik dalam 90 hari terakhir). Aktivitas sebelumnya juga dihitung (dibaca dari data yang ada).
- **Poin negatif** mengurangi (email gratis, domain kompetitor …); skor tidak pernah turun di bawah 0, dan ada **batas atas** opsional (mis. 100).
- **Penurunan:** mis. −10% per 30 hari tanpa aktivitas (pembukaan, klik, pengiriman, pemesanan, pesan terakhir …).
- **Ambang batas** dengan nama, mis. MQL mulai 50, SQL mulai 80 – tampil sebagai label pada kontak dan di daftar.
- **Dihitung ulang** segera saat ada event yang sesuai (tag baru, formulir, klik, janji temu, pesan, perubahan perusahaan …) dan setiap malam (penurunan, periode); “Hitung ulang” dapat dijalankan kapan saja. Setelah Anda mengubah aturan, skor langsung dihitung ulang.
- **Pada kontak:** skor dengan ambang batas, rincian per kriteria, dan **riwayat** (kapan, mengapa, ▲/▼).
- **Daftar kontak:** kolom “Skor” (dapat diurutkan), filter “Skor: mulai dari MQL/SQL” – juga di smart list dan dengan demikian di kampanye. API: `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL atau lebih tinggi), `?sort=score`.
- **Pemicu alur kerja:** “Skor prospek mencapai ambang batas” (model, ambang batas – hanya saat naik melewati ambang batas) dan “Skor prospek berubah” (naik/turun, skor minimum); placeholder `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshot, Supabase, laporan, impor

- **Snapshot** mencakup **definisi**: objek kustom, semua properti beserta grup, grup/deskripsi bidang kontak, label asosiasi, dan model skor prospek – tidak pernah perusahaan, data, atau skor.
- **Mirror Supabase:** tabel tambahan `ghl_companies` (dengan `custom` sebagai JSON), `ghl_object_records` (`object_type` = key seperti `p_fahrzeuge`, `object_label`, `display`, `properties` sebagai JSON) dan `ghl_associations` (dengan nama label). SQL-nya, seperti biasa, ada di *Agensi → Integrasi → Mirror Supabase* (jalankan sekali lagi).
- **Laporan:** sumber data “Perusahaan” (industri, ukuran, tahap, penanggung jawab, kota, tanggal dibuat, total nilai deal/menang/terbuka, jumlah kontak/deal, properti perusahaan kustom), untuk setiap objek kustom sebuah sumber “<jamak> (objek)” dengan propertinya sebagai pengelompokan dan metrik, serta “Skor prospek” (model, ambang batas, skor, skor rata-rata, persentase di atas ambang batas, bidang kontak).
- **Impor HubSpot** (*Aplikasi → HubSpot*): perusahaan masuk ke modul ini (tanpa duplikat meskipun diimpor berulang – lewat ID HubSpot, jika tidak lewat domain), kontaknya diasosiasikan (perusahaan pertama = utama).

<a id="permissions"></a>
## Izin

Perusahaan, data, asosiasi, tampilan, dan skor termasuk dalam area **Kontak & tugas**; membuat/mengubah objek, properti, label, dan model skor memerlukan **pengaturan subakun** (daftar dapat dibaca oleh semua orang). Kunci agensi “hanya baca” tidak dapat mengubah apa pun.

## API & MCP

Semua endpoint ada di [api.md](api.md#companies-objects--associations). Tool MCP: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Untuk developer: menghubungkan modul lain

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` mendaftarkan tipe data Anda sendiri (dengan `table`, asosiasi dihapus otomatis saat data dihapus), ditambah `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Contoh helpdesk: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – properti per objek (`defs`, `validate`, `createProperty`), aktivitas dan catatan per data.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}` (idempoten untuk impor dengan `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`; `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`.
- Hook baru di inti: `app.services.supabaseTables` (tabel mirror Anda sendiri beserta SQL), `app.services.workflowTriggerFilters` (filter untuk pemicu Anda sendiri), `app.services.contactSorts` (urutan sortir Anda sendiri untuk daftar kontak).
