[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · [Français](email-builder.fr.md) · [Português](email-builder.pt.md) · [Italiano](email-builder.it.md) · **Türkçe** · [Bahasa Indonesia](email-builder.id.md) · [हिन्दी](email-builder.hi.md) · [日本語](email-builder.ja.md) · [한국어](email-builder.ko.md) · [العربية](email-builder.ar.md) · [Українська](email-builder.uk.md) · [简体中文](email-builder.zh.md)

<a id="email-designer-drag--drop"></a>
# E-posta tasarımcısı (sürükle bırak)

> **Şablon galerisi** içinde 60 hazır Almanca şablon bulunur. A/B testleri, segmentler ve teslim edilebilirlik [E-posta pazarlaması](email-marketing.md) kılavuzunda anlatılır.

E-postaları GoHighLevel'de alıştığınız gibi tasarlayın: blokları soldan çalışma alanına sürükleyin, sağda ayarlayın, hepsi bu. Tasarımcıya şuralardan ulaşabilirsiniz:

- **Kampanyalar** → bir kampanya açın → *İçerik* → **E-posta tasarımcısıyla tasarla**,
- **Kampanyalar → Şablonlar** → şablon (e-posta) → **E-posta tasarımcısıyla tasarla**,
- **Otomasyonlar** → **E-posta gönder** adımı → **E-posta tasarımcısıyla tasarla**.

[Basit modda](theming.md#einfach-modus) bir bloğun hizalaması, boşlukları, renkleri ve yazı boyutu (butonda ayrıca renkler, köşeler ve tam genişlik, görselde genişlik), bir bölümün arka planı ve boşlukları ile tüm e-postanın görünümü **Görünüm** altında yer alır. Varsayılandan farklı bir şey varsa bu alan açık gelir.

Düz metin veya HTML e-postalar eskisi gibi çalışır. *Metin olarak yaz* bir tasarımı yeniden kapatır. Giriş bilgisi gerekmez: e-postalar **Ayarlar → E-posta ve SMS** altında kurulan gönderim yöntemiyle gider (SMTP yoksa e-postalar yalnızca kaydedilir).

<a id="using-the-designer"></a>
## Tasarımcıyı kullanma

| Alan | Neler var |
| --- | --- |
| Solda: bloklar | **Düzen** (1, 2 veya 3 sütunlu bölüm), **İçerik**: başlık, metin, görsel, buton, ayırıcı, boşluk, sosyal medya, video, HTML, alt bilgi. Sürükleyin (veya dokunun = seçimin arkasına eklenir). **Bölümlerim**: kaydedilmiş, yeniden kullanılabilir bölümler. **Şablonlar**: 6 başlangıç şablonu (Bülten, Teklif, Etkinlik daveti, Değerlendirme isteği, Hoş geldiniz, Sade mektup). |
| Ortada: çalışma alanı | Blokları taşıyın (sütunlar ve bölümler arasında da), bölümleri tutamaçlarından sürükleyin; blok/bölüm araç çubuğu: yukarı, aşağı, çoğalt, sil. |
| Sağda: ayarlar | Her blok için içeriği ve görünümü (boşluklar, hizalama, renkler, yazı boyutu), her bölüm için sütun oranı (50/50, 33/67, 67/33, 33/33/33), arka plan ve iç boşluk. Hiçbir şey seçili değilken: genişlik (varsayılan 600 px), arka plan, içerik rengi, yazı tipi, metin ve link rengi, önizleme metni (preheader) ve denetim (hatalar/notlar). **Yer tutucu ekle**, imlecin bulunduğu yere `{{contact.first_name}}` ve benzerlerini ekler. |
| Üstte | Konu, geri al/yinele (Ctrl+Z / Ctrl+Y), masaüstü/telefon, **Önizleme** (“Max Mustermann” örnek verileriyle), **Metin** (metin sürümü), **Test** (tek bir adrese test e-postası, konuda `[TEST]` ile), Kaydet; ✕ veya Esc kapatır. Delete seçili bloğu siler. |

Metin blokları **kalın** (`**bold**`), *italik* (`*italic*`), linkler (`[text](https://…)`) ve listeleri (`- ` veya `1. ` ile başlayan satırlar) destekler. Bunları araç çubuğu ekler. Görseller yüklediklerinizden (veya adresle) gelir. Video blokları videoya bağlanan bir küçük resim gösterir (YouTube için otomatik).

**Alt bilgi:** firma adı, adres (varsayılan `{{location.address}}`, *Ayarlar → Firma* altından), açıklama metni, abonelikten çıkma linki ve isteğe bağlı bir **tercih linki** (metni size kalmış; kendiniz bir şey girmezseniz, [tercih merkezi](consent.md) bağlı olduğu sürece gönderimde “Abmelden” (abonelikten çık) linkinin yanına “Einstellungen” (ayarlar) eklenir). **Kampanyalarda alt bilgi zorunludur**: alt bilgi veya adres yoksa gönderim başlamaz. Şablonlarda veya iş akışı e-postalarında eksikse firma, adres ve abonelikten çıkma linki içeren küçük bir alt bilgi otomatik olarak eklenir.

<a id="what-happens-when-you-save"></a>
## Kaydettiğinizde ne olur

Tasarım, metnin yanında JSON olarak kaydedilir (`design`). **Sunucu** bundan şunları üretir:

- hazır HTML (`body`, `is_html = 1`): satır içi stillerle tablo düzeni, Outlook butonları (VML), telefonda alt alta dizilen sütunlar, koyu mod ipuçları, alternatif metinler, kaçışlanmış metin, yalnızca `http(s)`, `mailto:` ve `tel:` linkleri, betik/form/iframe içermeyen HTML blokları,
- tasarımdan oluşturulan metin sürümü (`body_text`; linkler “metin (adres)”, butonlar “yazı: adres” biçiminde).

Yer tutucular HTML'de kalır ve ancak gönderim sırasında alıcı bazında doldurulur (değerler HTML açısından güvenlidir). Kişiye özel abonelikten çıkma linki kaydedilen HTML'de `%%unsubscribe_url%%` olarak durur ve gönderimde doldurulur. Metinde bunu `{{unsubscribe_url}}` ile kendiniz de ekleyebilirsiniz. Açılma/tıklama takibi ve tetikleyici linkler diğer tüm e-postalardaki gibi çalışır.

HTML'i sunucu oluşturduğu için API, MCP ve iş akışları her zaman hazır HTML'i gönderir. Tasarımlar hakkında bir şey bilmeleri gerekmez.

## API

`POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` isteklerindeki ve `send_email` iş akışı adımlarındaki (`steps` içinde) alanlar:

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

- Blok türleri: `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, ağlar: facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). Blok başına `style`: `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Eksik değerler varsayılanlarla doldurulur, renkler `#rgb`/`#rrggbb` biçiminde olmalıdır, sayılar sınırlar içine çekilir; bilinmeyen blok türleri → 400.
- Yanıt `design` (temizlenmiş), `body` (HTML) ve `body_text` içerir. `design: null` düz e-postaya geri döner. `design` olmadan yeni bir `body` göndermek de tasarımı siler.
- `GET /api/templates/:id`, şablonu tasarımıyla birlikte döndürür.

Tasarımcıyla ilgili diğer uç noktalar:

| Uç nokta | Amaç |
| --- | --- |
| `GET /api/email-builder/starters` | Başlangıç şablonları `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, metin ve denetim sonucu `issues: [{level: error\|warning, text}]`, kaydetmeden |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | Test e-postası (yer tutucular örnek veya kişi verileriyle doldurulur, 10 dakikada en fazla 20) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Kaydedilmiş bölümler `{name, section}` |

MCP: `ghl_list_email_templates` (şablonlar ve başlangıç şablonları) ve `ghl_save_email_template` (`name`, `subject`, `body` veya `design` veya `starter`).

Yetkiler: her şey *Kampanyalar ve şablonlar* kapsamındadır. Başlangıç şablonlarını ve bölümleri alt hesabın tüm girişleri okuyabilir (iş akışı düzenleyicisi dahil).
