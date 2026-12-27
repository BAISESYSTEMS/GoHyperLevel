[English](wiki.md) · [Español](wiki.es.md) · [Français](wiki.fr.md) · [Português](wiki.pt.md) · [Italiano](wiki.it.md) · [Türkçe](wiki.tr.md) · **Bahasa Indonesia** · [हिन्दी](wiki.hi.md) · [日本語](wiki.ja.md) · [한국어](wiki.ko.md) · [العربية](wiki.ar.md) · [Українська](wiki.uk.md) · [简体中文](wiki.zh.md)

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki – pengetahuan tim di samping CRM

Wiki adalah basis pengetahuan internal HyperLevel: **area** dengan **pohon halaman bertingkat**, halaman yang ditulis
dalam Markdown dengan pratinjau langsung, daftar periksa yang bisa dicentang, tabel, dan callout – serta **kartu langsung** yang menampilkan
kontak, deal, tugas, tiket, atau papan Kanvas dengan data *terkini*. Rekan tim di-@mention, halaman punya
komentar, riwayat versi dengan fitur pulihkan, favorit, pencarian teks lengkap, template, impor dan ekspor (Markdown,
PDF), tautan bagikan hanya-baca, dan publikasi sekali klik ke pusat bantuan publik. Agen HyperLevel, Claude, dan
ChatGPT membaca dan menulis halaman lewat MCP.

Menu: **Wiki** (`/app/wiki`, area `wiki` dalam hak anggota). Tanpa layanan tambahan dan tanpa paket npm: editornya
berupa kolom teks plus pratinjau yang dirender oleh *server*, sehingga yang Anda lihat persis sama dengan tampilan halaman nantinya.

Wiki tidak menggantikan bagian yang sudah ada – ia menghubungkannya:

| Bagian yang sudah ada | Cara Wiki menggunakannya |
| --- | --- |
| Pusat bantuan / basis pengetahuan (`/api/kb/articles`) | *Bagikan → Publikasikan di Pusat bantuan* menulis **salinan** sebagai artikel publik melalui rute basis pengetahuan (hak akses, validasi, dan log audit mengikuti rute tersebut). Halaman mengingat artikelnya dan menampilkan "Di Pusat bantuan masih ada versi lama halaman ini" setelah ada pengeditan berikutnya. |
| Dokumen proyek (`docs`) | Sebuah dokumen dapat disematkan sebagai kartu (`[Title](card:doc:ID)`). |
| Kanvas | Sebuah papan dapat disematkan sebagai kartu dengan gambar mini (`card:canvas:ID`), dan Kanvas dapat menautkan halaman. |
| Catatan internal | Pesan chat dapat disimpan sebagai catatan pada kontak; halaman wiki tetap internal untuk tim. |
| Tugas | Halaman menautkan tugas lewat id (`card:task:ID`); Wiki tidak pernah memiliki tugas. Daftar periksa pada halaman hanyalah teks, bukan tugas – "Temukan tugas" dari asisten AI menghasilkannya, `/aufgabe` di Chat tim membuat tugas sungguhan. |
| Web push, feed Android | Sebutan dan komentar mengirim notifikasi (jenis push `wiki`, lihat di bawah). |
| Agen HyperLevel, MCP | Tiga tool (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), lihat [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Cara menggunakan

| Tindakan | Caranya |
| --- | --- |
| Halaman baru | **Halaman baru** (di area saat ini), **＋** pada baris pohon (subhalaman), atau *Dari template…* |
| Mengatur urutan halaman | Seret halaman: ke halaman lain (menjadi anaknya), ke tepi atas atau bawah (sebelum/sesudah), ke judul area (tingkat teratas). Di ponsel dan untuk pengguna keyboard: *Lainnya → Pindahkan…* |
| Menulis | Markdown dengan toolbar; `/` membuka menu blok (judul, daftar, daftar periksa, tabel, callout, kode, kartu …), `@` me-mention seseorang, `Ctrl B / I / K` untuk format, Enter melanjutkan daftar. Simpan otomatis setelah jeda – header menampilkan *Disimpan*. |
| Pratinjau | Tombol *Tulis / Terbagi / Pratinjau* di atas editor (berdampingan di layar lebar). |
| Mencentang daftar periksa | Di tampilan baca; langsung disimpan dan dicatat di riwayat sebagai "Daftar periksa". |
| Gambar dan file | Tombol unggah, tempel, atau jatuhkan ke editor (maks. 8 MB; PNG, JPEG, GIF, WebP, PDF, teks/CSV, dokumen Office, ZIP). SVG dan HTML ditolak. |
| Kartu | Tombol **Kartu** atau `/karte`: kontak, perusahaan, deal, pipeline, tugas, tiket, papan Kanvas, dokumen, halaman wiki. |
| Berkomentar | **Komentar**: utas, balasan, tandai selesai, `@mentions`. |
| Riwayat | *Lainnya → Riwayat*: setiap versi yang tersimpan beserta penulis, perbedaan per baris dengan teks saat ini, dan **pulihkan** (teks saat ini disimpan dulu ke riwayat). |
| Favorit | Bintang; favorit ditampilkan di atas pohon (per orang). |
| Pencarian | Kolom di atas pohon: judul dan teks setiap halaman yang boleh Anda baca, hasil disorot. |
| Hapus | *Lainnya → Ke sampah*; subhalaman ikut; dapat dipulihkan selama 30 hari (*… → Sampah*), lalu dikosongkan otomatis. |
| Ekspor | *Lainnya → Unduh sebagai Markdown / PDF*, jika perlu beserta semua subhalaman. |
| Impor | *… → Impor Markdown*: `.md`, `.markdown`, `.txt`, `.html` (hingga 50 file masing-masing 1 MB); `# heading` pertama menjadi judul, `title:` di front-matter diikuti, HTML dikonversi ke Markdown. |

<a id="markdown-reference"></a>
### Referensi Markdown

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Jenis kartu: `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Tautan boleh berupa `https`, `http`, `mailto`, `tel`, `/path`, dan `#anchor`; gambar `https` atau pustaka media
(`/uploads/…`). HTML mentah ditampilkan sebagai teks.

## Area dan siapa boleh melakukan apa

Sebuah **area** (hingga 50 per subakun) mengelompokkan halaman dan membawa aturan akses:

| Akses tim | Anggota tim lain dengan hak `wiki` |
| --- | --- |
| `edit` (default) | membaca dan mengedit, membuat halaman, berkomentar |
| `view` | membaca dan berkomentar |
| `none` | tanpa akses – privat bagi pemilik (dan agensi) |

Pembuatnya adalah **pemilik** (mengganti nama, mengubah akses, menghapus area); **admin agensi dianggap pemilik
di mana saja**. Kunci API dan koneksi MCP bertindak untuk seluruh subakun (kunci hanya-baca hanya dapat membaca).
Halaman, kartu, atau hasil pencarian di area yang tidak dapat Anda baca dijawab seperti halaman yang tidak ada – tanpa petunjuk
bahwa halaman itu ada. Kartu hanya menampilkan data jika pengguna yang melihatnya juga boleh melihat data tersebut di CRM (resolver kartu
Kanvas, hak area yang sama, filter subakun yang sama).

## Keamanan atas apa yang ditulis orang

* **Rendering di sisi server dengan dua lapisan independen**: renderer meng-escape setiap karakter dan hanya menulis
  tag miliknya sendiri, URL diperiksa terhadap daftar yang diizinkan; lalu sanitizer berbasis daftar izin hanya mempertahankan tag,
  atribut, dan kelas yang dikenal. Bahkan bug pada renderer tidak akan dapat menaruh skrip, event handler, gaya, atau frame asing di
  halaman. Pengujian menjalankan sekitar 70 payload berbahaya melalui rendering halaman, publik, chat, dan komentar.
* **Beban kerja dibatasi**: ukuran sumber, jumlah baris, kedalaman bersarang, dan anggaran kerja total dibatasi, sehingga halaman berbahaya
  tidak dapat membebani server (satu megabyte `[` atau `*` dirender dalam milidetik).
* **Unggahan** diperiksa lewat daftar izin tipe dan lewat isinya (byte harus cocok dengan tipe yang dinyatakan), dibatasi ukurannya,
  disimpan dengan nama acak; SVG/HTML tidak pernah.
* **Log audit**: membuat, memindahkan, memulihkan, menghapus, membagikan, mempublikasikan, dan mengimpor menulis entri audit.
  Pengeditan menulis **satu entri per orang, halaman, dan sepuluh menit** (jika tidak, simpan otomatis akan membanjiri log) – riwayat
  versi menyimpan setiap penyimpanan, beserta penulis dan waktu. Penyimpanan dalam sepuluh menit oleh orang yang sama
  digabung menjadi satu versi; paling banyak 150 versi disimpan per halaman.
* **Pengeditan bersamaan**: dua orang dapat membuka satu halaman. Penyimpanan membawa versi tempat ia dimulai; penyimpanan
  yang usang ditolak dengan pesan yang jelas (*Muat ulang / Pertahankan versi saya*), tidak ada yang tertimpa tanpa disadari. Halaman
  yang terbuka memeriksa penyimpanan orang lain setiap 15 detik. Tidak ada pengeditan bersama langsung (tanpa kursor) –
  untuk itu, gunakan papan Kanvas.

## Berbagi dan mempublikasikan

* **Tautan bagikan** (*Bagikan*): `/wiki/s/<token>` – halaman hanya-baca tanpa login, hingga 10 per halaman, masing-masing dapat dicabut,
  dengan penghitung tampilan. Token terdiri dari 192 bit acak; hanya hash-nya yang disimpan (salinan tersegel memungkinkan pemilik menyalin
  tautan lagi). Halaman dikirim dengan `noindex`, `no-referrer`, `no-store`, dan kebijakan keamanan konten
  yang ketat (tanpa skrip sama sekali); halaman itu **tidak** menampilkan kartu langsung, sebutan, atau tautan ke dalam aplikasi. PDF juga tersedia
  (`/api/public/wiki/<token>/pdf`). Gambar yang diunggah disajikan dari `/uploads/<random name>`, sehingga siapa pun yang memiliki
  tautan halaman juga dapat memuat gambar tersebut – jangan menaruh rahasia dalam gambar di halaman yang dibagikan.
  Mencabut tautan, membuang halaman ke sampah, atau menghapus area mengakhiri akses seketika.
* **Pusat bantuan**: *Bagikan → Publikasikan* membuat atau memperbarui artikel di basis pengetahuan
  (`/app/help-center`) dengan judul halaman dan teks hasil konversi (tabel menjadi daftar, daftar periksa mendapat ☐/☑,
  callout mendapat judul tebal, kartu dan tautan menjadi teks biasa). *Tarik* mengembalikan artikel ke draf. Wiki
  itu sendiri tidak pernah dibaca oleh chatbot yang menghadap pelanggan – hanya artikel yang dipublikasikan.

## Asisten AI

*Lainnya → Bantuan menulis AI* (atau tombol **AI** di editor) – membutuhkan koneksi AI subakun
(*Pengaturan → Asisten AI*, kunci Anda sendiri): **ringkas**, **tulis ulang** (dengan instruksi), **lanjutkan**,
**terjemahkan**, **temukan tugas** (sebuah daftar periksa). Asisten bekerja pada bagian yang dipilih jika ada. Jawabannya hanya
*saran* dalam sebuah dialog – *Sisipkan di bawah*, *Ganti pilihan*, atau *Buang*; tidak ada yang ditulis tanpa klik itu,
dan teks yang diganti tetap ada di riwayat. *Halaman baru → Tulis dengan AI* membuat draf seluruh halaman dari satu kalimat.
Teks halaman diberikan kepada model sebagai data dengan instruksi untuk tidak mengikuti apa pun yang tertulis di dalamnya. Penggunaan
dihitung dengan tujuan "Wiki" dalam statistik penggunaan AI.

## Template

*Catatan rapat*, *Proses / SOP*, *Brief proyek*, *Panduan onboarding* (halaman sambutan dengan tiga
subhalaman), dan *Halaman kosong*. Placeholder `{{datum}}`, `{{autor}}`, dan `{{projekt}}` diisi saat
halaman dibuat.

## Notifikasi

| Peristiwa | Siapa | Di mana |
| --- | --- | --- |
| `@mention` dalam komentar | orang yang disebut | web push (jenis `wiki`, dapat diatur di *Pengaturan → Akun saya*) |
| Komentar pada halaman | penulis halaman, penulis komentar yang dibalas, orang yang disebut | web push |

Hanya orang yang boleh membaca area yang diberi notifikasi; sebutan terhadap orang tanpa akses diabaikan.

## Untuk yang hosting sendiri

Tidak ada yang perlu disiapkan. Halaman tersimpan di database SQLite (tabel `wiki_*`), gambar di `data/uploads`, sehingga
pencadangan malam dan pemulihan mencakup semuanya.

* **Pencarian** memakai SQLite FTS5 (`unicode61`, tidak peka aksen, judul berbobot lebih); jika build Node Anda tidak memiliki FTS5
  pencarian otomatis beralih ke `LIKE` (lebih lambat pada wiki yang sangat besar, hasil sama). Indeks hanyalah kemudahan:
  hasil selalu digabungkan dengan tabel halaman dan difilter menurut subakun dan akses, sehingga indeks yang rusak tidak pernah dapat
  menampilkan halaman subakun lain.
* **Ekspor PDF** sudah bawaan (tanpa browser, tanpa pustaka) dengan font PDF standar: teks Latin termasuk umlaut Jerman,
  € dan tanda baca umum dirender; aksara lain (CJK, Sirilik, emoji) diganti dengan `?`. Gunakan ekspor Markdown
  untuk itu.
* Batas: 5.000 halaman per subakun, kedalaman 12 tingkat, judul 200 karakter, 400.000 karakter per halaman,
  8 MB per unggahan.
* Sampah dikosongkan oleh tick latar belakang (`PGHL_TICK_MS`), tidak perlu dijadwalkan.

## API dan MCP

Lihat [api.md → Wiki & Team-Chat](api.md#wiki--team-chat). Area `wiki`; setiap penulisan melewati penjaga dan
log audit yang sama dengan UI.
