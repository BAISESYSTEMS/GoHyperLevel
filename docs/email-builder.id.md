[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · [Türkçe](email-builder.tr.md) · **Bahasa Indonesia** · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# Desainer e-mail (seret & lepas)

> 60 template berbahasa Jerman siap pakai ada di **Galeri template**; uji A/B, segmen, dan keterkirimaan dijelaskan di [Pemasaran e-mail](email-marketing.md).

Rancang e-mail seperti di GoHighLevel: seret blok ke kanvas di sebelah kiri, atur di sebelah kanan, selesai. Desainer tersedia di

- **Kampanye** → buka sebuah kampanye → *Isi* → **Rancang dengan desainer email**,
- **Kampanye → Template** → template (e-mail) → **Rancang dengan desainer email**,
- **Otomatisasi** → langkah **Kirim email** → **Rancang dengan desainer email**.

Di [mode sederhana](theming.md#einfach-modus), perataan, jarak, warna, dan ukuran font sebuah blok (untuk tombol juga warna, sudut, dan lebar penuh, untuk gambar lebarnya), latar belakang dan jarak sebuah bagian, serta tampilan seluruh e-mail ada di bawah **Tampilan** – terbuka begitu ada yang berbeda dari default.

E-mail teks biasa atau HTML tetap berfungsi seperti sebelumnya; *Tulis sebagai teks* mematikan desain kembali. Tidak diperlukan kredensial – e-mail dikirim melalui metode pengiriman yang disiapkan di **Pengaturan → Email & SMS** (tanpa SMTP, e-mail hanya disimpan).

<a id="using-the-designer"></a>
## Menggunakan desainer

| Area | Yang Anda dapatkan |
| --- | --- |
| Kiri: blok | **Tata letak** (satu bagian dengan 1, 2, atau 3 kolom), **Konten**: judul, teks, gambar, tombol, garis pemisah, jarak, media sosial, video, HTML, footer. Seret blok (atau ketuk = sisipkan setelah pilihan). **Bagian saya**: bagian tersimpan yang dapat dipakai lagi. **Template**: 6 template awal (Newsletter, Penawaran, Undangan acara, Permintaan ulasan, Selamat datang, Surat sederhana). |
| Tengah: kanvas | Pindahkan blok (juga antar kolom dan bagian), seret bagian lewat gagangnya; bilah alat pada blok/bagian: naik, turun, duplikat, hapus. |
| Kanan: pengaturan | Untuk setiap blok: isi dan tampilannya (jarak, perataan, warna, ukuran font); untuk setiap bagian: pembagian kolom (50/50, 33/67, 67/33, 33/33/33), latar belakang, dan jarak dalam. Jika tidak ada yang dipilih: lebar (default 600 px), latar belakang, warna konten, font, warna teks dan link, teks pratinjau (preheader), serta pemeriksaan (kesalahan/petunjuk). **Sisipkan placeholder** menempatkan `{{contact.first_name}}` dan sejenisnya di posisi kursor. |
| Atas | Subjek, urungkan/ulangi (Ctrl+Z / Ctrl+Y), desktop/ponsel, **Pratinjau** (dengan data contoh “Max Mustermann”), **Teks** (versi teks), **Uji** (e-mail uji ke satu alamat, subjek dengan `[TEST]`), Simpan, ✕ atau Esc menutup. Del menghapus blok yang dipilih. |

Blok teks mendukung **tebal** (`**tebal**`), *miring* (`*miring*`), link (`[teks](https://…)`), dan daftar (baris yang diawali `- ` atau `1. `) – bilah alat menyisipkannya. Gambar berasal dari unggahan (atau lewat alamat); blok video menampilkan gambar pratinjau (otomatis untuk YouTube) yang tertaut ke video.

**Footer:** nama perusahaan, alamat (default `{{location.address}}` dari *Pengaturan → Perusahaan*), teks pemberitahuan, link berhenti berlangganan, dan **link preferensi** opsional (teksnya terserah Anda; tanpa isian sendiri, saat pengiriman ditambahkan “Einstellungen” (pengaturan) di samping “Abmelden” (berhenti berlangganan) selama [pusat preferensi](consent.md) tertaut). Di **kampanye footer wajib ada** – tanpa footer atau tanpa alamat, pengiriman tidak dimulai. Jika footer tidak ada di template atau e-mail alur kerja, footer kecil berisi perusahaan, alamat, dan link berhenti berlangganan ditambahkan otomatis.

<a id="what-happens-when-you-save"></a>
## Yang terjadi saat Anda menyimpan

Desain disimpan sebagai JSON (`design`) di samping teks. **Server** mengubahnya menjadi

- HTML jadi (`body`, `is_html = 1`): tata letak tabel dengan gaya inline, tombol Outlook (VML), kolom bertumpuk di ponsel, petunjuk mode gelap, teks alternatif, teks yang di-escape, hanya link `http(s)`, `mailto:`, dan `tel:`, blok HTML tanpa skrip/formulir/iframe,
- versi teks (`body_text`), dibuat dari desain (link sebagai “teks (alamat)”, tombol sebagai “label: alamat”).

Placeholder tetap berada di HTML dan baru diganti per penerima saat pengiriman (nilainya aman untuk HTML). Link berhenti berlangganan pribadi disimpan di HTML tersimpan sebagai `%%unsubscribe_url%%` dan diisi saat pengiriman; di teks Anda dapat menautkannya sendiri dengan `{{unsubscribe_url}}`. Pelacakan pembukaan/klik dan link pemicu bekerja seperti pada semua e-mail lainnya.

Karena server yang merender, API, MCP, dan alur kerja selalu mengirim HTML jadi – mereka tidak perlu tahu apa pun tentang desain.

## API

Bidang pada `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id`, dan pada langkah alur kerja `send_email` (di `steps`):

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- Jenis blok: `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, jaringan: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` per blok: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Nilai yang hilang mendapat default, warna harus `#rgb`/`#rrggbb`, angka dibatasi rentangnya; jenis blok yang tidak dikenal → 400.
- Respons berisi `design` (sudah dirapikan), `body` (HTML), dan `body_text`. `design: null` mengembalikan ke e-mail biasa; `body` baru tanpa `design` juga membuang desain.
- `GET /api/templates/:id` mengembalikan template beserta desainnya.

Di sekitar desainer:

| Endpoint | Tujuan |
| --- | --- |
| `GET /api/email-builder/starters` | Template awal `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, teks, dan pemeriksaan `issues: [{level: error\|warning, text}]`, tanpa menyimpan |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | E-mail uji (placeholder diisi dengan data contoh atau data kontak, maksimal 20 per 10 menit) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Bagian tersimpan `{name, section}` |

MCP: `ghl_list_email_templates` (template + template awal) dan `ghl_save_email_template` (`name`, `subject`, `body` atau `design` atau `starter`).

Izin: semuanya di bawah *Kampanye & template*; template awal dan bagian dapat dibaca oleh semua login subakun (termasuk editor alur kerja).
