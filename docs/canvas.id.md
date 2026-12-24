[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · [Português](canvas.pt.md) · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · **Bahasa Indonesia** · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Kanvas – papan tanpa batas untuk menggambar, merencanakan, dan mendesain

Kanvas adalah papan tulis dan area desain HyperLevel: satu papan tanpa batas per subakun, tempat orang
**dan agen AI** menggambar bersama – peta pikiran, diagram alir, perjalanan pelanggan, wireframe, tata letak
postingan sosial – berdampingan dengan **kartu langsung dari CRM** (kontak, deal, tiket, laporan, seluruh pipeline).
Bayangkan Excalidraw atau Miro, tetapi terhubung ke seluruh bagian HyperLevel lainnya: catatan tempel menjadi tugas, alur kerja
menjadi diagram, bingkai menjadi halaman funnel, dan Claude, ChatGPT, atau Agen HyperLevel dapat menggambar di
papan yang sama selagi Anda menonton.

Menu: **Kanvas** (`/app/canvas`, area `canvas` dalam hak anggota). Tanpa layanan tambahan, tanpa paket npm:
editornya berbasis React + SVG, adegannya berupa JSON biasa, dan hasil ekspor dirender oleh HyperLevel sendiri.

<a id="using-the-editor"></a>
## Menggunakan editor

| Tindakan | Cara |
| --- | --- |
| Berpindah | Roda mouse / dua jari menggeser, `Ctrl` + roda atau cubit memperbesar, `Spasi` + seret (atau alat tangan) menggenggam papan, minimap melompat, `⇧1` menampilkan semuanya, `⇧2` menampilkan pilihan |
| Menggambar | Persegi panjang `R`, elips `O`, belah ketupat `D`, garis `L`, panah `A`, pena `P` (dihaluskan, peka tekanan), teks `T` (atau klik ganda), catatan tempel `S`, bingkai `F`, penghapus `X` |
| Panah | Mulai atau akhiri panah pada sebuah bentuk dan panah akan **menempel**: ikut bergerak saat bentuknya dipindahkan. Lurus, siku, atau melengkung, dengan kepala panah dan label (klik ganda) |
| Bingkai / artboard | Preset Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. Objek yang dijatuhkan di dalamnya menjadi bagian bingkai dan ikut berpindah bersamanya |
| Sisipkan | Gambar (unggah, seret & lepas, tempel dengan `Ctrl V`, pustaka media, **Studio AI**), ikon dari set ikon aplikasi, tabel (tempel dari Excel), bagan (batang, garis, area, pai, donat), template, teks Mermaid, **kartu CRM langsung** |
| Gaya | Warna, isian, garis tepi, opasitas, sudut, font, ukuran – dan **Gambar tangan**: bentuk yang sama dengan tampilan sketsa gambar tangan |
| Pilih | Klik, `⇧` klik, kotak seleksi, lasso (`Q` atau `Ctrl` + seret), `Ctrl A`; grup dipilih sebagai satu kesatuan |
| Susun | Pemandu cerdas dan penjajaran ke grid, ratakan dan distribusikan, urutan z (`[` `]`), grup `Ctrl G`, kunci `Ctrl L`, sembunyikan, panel lapisan |
| Edit | Urungkan/ulangi `Ctrl Z` / `Ctrl ⇧ Z`, salin/tempel (juga antarpapan), duplikat `Ctrl D` atau `Alt` + seret, tombol panah menggeser sedikit |
| Komentar | `C` menyematkan komentar pada elemen atau titik tertentu; `@Nama` menyebut rekan kerja (notifikasi push + notifikasi aplikasi); tandai utas sebagai selesai |
| Bantuan | `?` menampilkan semua pintasan. Mode gelap dan terang mengikuti aplikasi; editor berfungsi dengan sentuhan dan pena (ponsel, tablet, aplikasi Android) |

<a id="templates"></a>
### Template

Peta pikiran, diagram alir, perjalanan pelanggan, rencana funnel, proses penjualan, bagan organisasi, SWOT, kanban, kit
wireframe, dan tata letak postingan sosial – tersedia saat Anda membuat papan, dari toolbar, dan sebagai `template` di
API / MCP. Semuanya berupa elemen biasa: edit seperti objek lain yang Anda gambar.

<a id="boards-access-and-sharing"></a>
### Papan, akses, dan berbagi

* Papan milik satu subakun. Pembuatnya adalah **pemilik**; admin agensi dianggap sebagai pemilik di mana saja.
* **Akses tim** menentukan apa yang boleh dilakukan semua orang lain yang memiliki hak `canvas` di subakun tersebut:
  `edit`, `view` (melihat dan berkomentar), atau `none` (pribadi). Pemilik dapat memberi peran berbeda kepada
  orang tertentu (*Bagikan → Tim*).
* **Link publik** (*Bagikan → Link publik*): halaman hanya-baca dengan zoom dan geser, tanpa login, memuat ulang
  sendiri. Kartu CRM tidak menampilkan data langsung di sana. Hingga 10 link per papan, masing-masing dapat dicabut, dengan penghitung tayangan.
* **Kunci API dan koneksi MCP** bertindak untuk seluruh subakun (seperti API lainnya). Kunci
  hanya-baca tidak dapat menggambar.
* **Versi:** papan menyimpan dirinya sendiri setiap 30 menit selama diedit (30 versi terakhir disimpan), Anda dapat
  menyimpan versi bernama dan memulihkan salah satunya – kondisi saat ini disimpan terlebih dahulu, tidak ada yang hilang.

<a id="crm-on-the-board"></a>
## CRM di papan

* **Kartu langsung** – `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (laporan tersimpan sebagai bagan atau angka) dan `pipeline` (seluruh papan beserta tahap dan deal). Kartu menampilkan
  data **terkini**, memuat ulang setiap menit, dan membukanya dengan klik ganda. Setiap kartu dibaca dengan hak
  pengguna yang melihatnya: anggota tanpa area `helpdesk` melihat kartu galat sebagai ganti tiket, data
  dari subakun lain tidak pernah muncul. Link publik dan ekspor halaman yang dibagikan tidak pernah berisi data langsung.
* **Ke kanvas:** halaman kontak, perusahaan, tiket, pipeline, dan alur kerja memiliki tombol *Ke kanvas* yang menaruh
  datanya sebagai kartu langsung (alur kerja sebagai diagram) di papan yang sudah ada atau papan baru, lalu langsung membuka papan tersebut.
* **Catatan tempel → tugas atau deal:** pilih catatan (atau bentuk apa pun yang berisi teks) → *Sebagai tugas* / *Sebagai deal*.
  Baris pertama menjadi judul, nominal seperti “5.000 €” menjadi nilai deal. Catatan diganti dengan kartu langsung
  dari data baru. Setiap penulisan melalui rute biasa (hak, validasi, dan log audit yang sama).
* **Alur kerja → diagram:** *⋯ → Alur kerja sebagai diagram* menggambar pemicu, langkah, dan percabangan sebuah otomatisasi
  sebagai diagram alir; bingkainya tertaut kembali ke alur kerja.
* **Diagram alir → draf alur kerja:** *⋯ → Diagram alir → draf alur kerja* mengubah diagram alir menjadi alur kerja
  **draf** (mulai → pemicu, bentuk → langkah seperti email, SMS, tunggu, tag, tugas, belah ketupat → if/else). Tidak ada yang
  berjalan sampai Anda memeriksa dan mengaktifkannya.
* **Bingkai → halaman funnel:** *⋯ → Bingkai → halaman funnel* (atau *Sebagai halaman funnel* di inspektur) membuat
  satu halaman per bingkai, dari kiri ke kanan: teks besar atau tebal menjadi judul, teks lain menjadi paragraf, bentuk
  berwarna dengan teks menjadi tombol, gambar tetap menjadi gambar.

<a id="output"></a>
## Keluaran

*Ekspor* merender seluruh papan, pilihan, atau satu bingkai sebagai **PNG** (1–4×, opsional transparan atau
gelap), **SVG** (teks tetap berupa teks), atau **PDF** (vektor; satu halaman per bingkai jika Anda mau). Dari sana:

* *Ke pustaka media / gunakan…* menyimpan gambar di pustaka media dan menawarkannya sebagai **draf postingan sosial**
  (Social Planner), **draf kampanye email**, gambar **halaman funnel**, atau sekadar link.
* Ekspor yang sama tersedia untuk agen (`ghl_canvas_export`) dan sebagai link
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

## AI

* **Minta AI menggambar** (`K` di papan, atau di ikhtisar papan): jelaskan diagram alir, peta pikiran, bagan organisasi,
  diagram, atau wireframe dalam satu kalimat. Hasilnya berupa gambar biasa yang dapat diedit (node, panah
  terikat, grup sebagai bingkai) yang ditempatkan di titik kosong. Jika ada pilihan, teks tersebut dipakai sebagai konteks.
* **Jelaskan pilihan** – menulis ringkasan singkat dari pilihan sebagai catatan di sebelahnya.
* **Ubah jadi tugas** – menurunkan tugas dari pilihan dan menata tugas tersebut sebagai kartu tugas langsung.
* **Rapikan tata letak** – menata bentuk yang saling terhubung (pohon, alur, atau grid) tanpa panggilan AI apa pun.

Fitur ini memakai koneksi AI milik subakun (*Pengaturan → AI*, tujuan “Kanvas”) dan dihitung terhadap
batas AI bulanan. Tanpa koneksi, tombol akan menampilkan galat yang jelas; semua fitur lain tetap berfungsi.

<a id="agents-and-mcp"></a>
## Agen dan MCP

Setiap papan adalah sebuah API, sehingga agen bekerja pada objek yang sama persis dengan yang dilihat orang. Perubahan muncul **langsung** bagi
semua yang menonton, dengan **kursor agen berlabel** (nama kunci atau “Agen AI (atas nama …)”).
Klik pada seseorang (atau agen) di header untuk **mengikuti** mereka: tampilan Anda tetap berpusat pada kursor mereka sampai Anda menggeser,
memperbesar, atau menekan ✕. *Tim ada di sini → Tampilkan kursor orang lain: Nonaktif* menyembunyikan kursor orang lain dan berhenti mengirim kursor Anda
([Kolaborasi langsung](collaboration.md)).

| Alat | Fungsi |
| --- | --- |
| `ghl_canvas_list` | Papan dalam satu subakun, dengan jumlah elemen, perubahan terakhir, dan siapa yang sedang menonton |
| `ghl_canvas_create` | Papan baru – kosong, dari template, dari Mermaid, atau dengan elemen |
| `ghl_canvas_get` | Elemen sebagai JSON, **kerangka teks** (bingkai, isi, panah dari → ke) dan/atau gambar SVG |
| `ghl_canvas_add_elements` | Banyak elemen sekaligus; panah terhubung lewat `from`/`to`; `ref` memberi nama, `at` menempatkan di sebelah sesuatu, `in` memasukkan ke bingkai, `layout` menata |
| `ghl_canvas_update_elements` | Mengubah bidang; `base_version` melaporkan konflik, `strict` menolak penulisan yang usang |
| `ghl_canvas_delete_elements` | Menghapus (bingkai ikut membawa isinya) |
| `ghl_canvas_layout` | Tata letak otomatis: pohon, alur, peta pikiran, radial, grid – untuk elemen yang ada atau grafik baru |
| `ghl_canvas_from_mermaid` | Diagram alir, peta pikiran, atau diagram urutan Mermaid sebagai elemen yang dapat diedit |
| `ghl_canvas_export` | PNG / SVG / PDF ke pustaka media, mengembalikan URL |
| `ghl_canvas_comment` | Berkomentar pada elemen atau titik; `@Nama` mengirim notifikasi |

**Agen HyperLevel** (Ctrl/⌘ + J) menawarkan alat-alat ini secara otomatis (grup “Kanvas”); saat sebuah papan terbuka,
agen tahu papan mana itu. Coba: *“Gambarkan perjalanan pelanggan untuk kursus online kami di papan ini”*, *“Buat satu tugas untuk setiap
catatan di sini”*, *“Ekspor bingkai ‘Mobile’ sebagai PNG dan jadikan draf postingan sosial”*.
Claude, ChatGPT, dan Codex memakai alat yang sama lewat `/mcp`. Hasil alat menyertakan `link` ke papan
(`/app/canvas/<id>?focus=<ids>` membukanya dengan zoom ke objek yang baru saja digambar).

<a id="the-scene-model"></a>
## Model adegan

Papan adalah daftar datar elemen dengan id yang stabil; koordinat dalam satuan papan (1 satuan = 1 px pada 100 %),
`x`/`y` adalah sudut kiri atas, `y` bertambah ke bawah. JSON murni – inilah yang disimpan API dan dibaca agen.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Tipe: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (pena), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Bidang umum: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, teks (`text fontSize font bold italic align valign
color`), struktur (`groupIds frameId locked hidden name link meta`). Bidang per tipe: `points`, `start`/`end`
(pengikatan), `route`, `startHead`/`endHead` (garis), `preset` (bingkai), `src` (gambar: hanya file pustaka
media), `icon`, `cells`/`header` (tabel), `chart`, `card {kind,id}`. Setiap bidang divalidasi dan dibatasi saat
ditulis; bidang yang tidak dikenal dibuang, `null` menghapus bidang opsional. Server menetapkan `version` dan `seed`.

Batas: 5.000 elemen per papan, 1.000 operasi per permintaan, 10.000 karakter teks, 4.000 titik per
goresan, 400 sel tabel, 200 nilai bagan, 8 MB per gambar.

## API

Semua rute berada di bawah area `canvas`; `X-Location-Id` (atau `?locationId=`) memilih subakun seperti
di tempat lain. Rincian akses: pemilik > edit > view, lihat di atas.

| Metode | Path | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Daftar papan (+ @sebutan yang belum dibaca) / buat (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Daftar template · komentar terbuka yang menyebut saya · gambar di pustaka media |
| GET / PATCH / DELETE | `/api/canvas/:id` | Baca (`?outline=1&svg=1`) / ganti nama, pengaturan, `team_access` / hapus |
| POST | `/api/canvas/:id/duplicate` | Salin papan |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` – versi elemen, penggabungan per bidang, hasil per operasi (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Pembuatan yang ramah agen: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Menyusul ketinggalan setelah koneksi tersambung kembali |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (aliran seseorang berakhir bersama login-nya – keluar, dicabut, kedaluwarsa – atau akses mereka ke papan; aliran kunci atau koneksi MCP berakhir saat kunci dihapus atau koneksi diputus). Papan penuh (200 penonton): 503 sebagai ganti aliran |
| POST | `/api/canvas/:id/presence` | Kursor/pilihan (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Menyisipkan template / teks Mermaid / tata letak otomatis |
| POST | `/api/canvas/:id/cards` | Menyelesaikan kartu langsung (`refs: [{kind,id}]`) dengan hak pemanggil |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Render (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Sama, disimpan ke pustaka media (mengembalikan `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Mengunggah gambar (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 MB, isi diperiksa) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Siapa yang dapat melihat papan / mengatur peran seseorang (pemilik) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Link publik (pemilik) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versi |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Komentar dengan `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Catatan → tugas/deal (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Alur kerja → diagram, diagram alir → draf alur kerja, bingkai → halaman funnel |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Halaman hanya-baca publik dan JSON-nya (tanpa login) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Untuk aplikasi Android: papan dari semua subakun yang terlihat, dirender sebagai SVG |

**Konkurensi:** setiap elemen memiliki `version`. Perubahan digabungkan per bidang (penulis terakhir menang per bidang),
`baseVersion` mengubah balapan yang kalah menjadi hasil `conflict` beserta elemen hasil gabungan, `strict: true` membuat
server menolak penulisan yang usang. Elemen yang dihapus meninggalkan penanda, sehingga pembaruan yang terlambat tidak menghidupkannya kembali –
hanya `add` (urungkan) yang bisa.

<a id="security"></a>
## Keamanan

* Teks **tidak pernah** dikeluarkan sebagai markup: SVG dan PDF dibuat hanya dari nilai yang sudah di-escape; link dibatasi
  pada `http(s)://` dan `/app/…`; gambar hanya dari pustaka media (`/uploads/<file>`), endpoint SVG
  mengirim `Content-Security-Policy` yang ketat.
* Setiap rute menyaring berdasarkan subakun; papan, komentar, link, dan versi dari subakun lain
  tidak terlihat (bagian dari tes isolasi tenant). Kartu langsung memakai hak area milik pemanggil.
* Link publik adalah token yang tidak dapat ditebak (hanya SHA-256-nya yang disimpan), dapat dicabut, hanya-baca, dan menyembunyikan data
  CRM langsung; halaman tidak memuat sumber daya pihak ketiga dan membawa `Content-Security-Policy` yang ketat.
* Agen terikat pada subakun dan hak milik kunci atau pengguna; perubahan muncul di log audit
  (`canvas.edit`, paling banyak satu baris per orang dan papan setiap 10 menit selama pengeditan).

<a id="phones-tablets-and-the-android-app"></a>
## Ponsel, tablet, dan aplikasi Android

Editor dibuat untuk sentuhan dan pena: satu jari menggambar (dengan alat) atau menggeser (dengan alat pilih), dua
jari menggeser dan memperbesar, tekan lama membuka menu konteks, panel menjadi bottom sheet dan toolbar menjadi
bilah yang dapat digulir. Di dalam aplikasi Android, editor berjalan di WebView aplikasi seperti aplikasi web lainnya (`/app/canvas`
terbuka di sana). Untuk daftar dan pratinjau native, API aplikasi menyediakan `GET /api/mobile/canvases` (semua papan dari
subakun yang terlihat, dengan `access`, `web_url`, `svg_url`) dan `GET /api/mobile/canvases/:id/svg` (gambar
papan yang sudah dirender, `?theme=dark`, `?max=<px>`), menggunakan token perangkat dan hak pengguna.
