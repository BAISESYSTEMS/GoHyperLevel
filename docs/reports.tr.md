[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · [Français](reports.fr.md) · [Português](reports.pt.md) · [Italiano](reports.it.md) · **Türkçe** · [Bahasa Indonesia](reports.id.md) · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Raporlar ve gösterge panelleri

Tüm bölümler için kendi analizleriniz, HubSpot'un raporlaması gibi: serbestçe oluşturulan raporlar, sürükleyip boyutlandırabileceğiniz ızgaraya sahip birden fazla gösterge paneli, şablonlar, paylaşım, TV modu ve düzenli e-postalar. Menüde **Raporlar** (*Gösterge paneli* seçeneğinin hemen altında; gösterge panelinden **Özel gösterge panelleri** ile de açılır). Kimlik bilgisi veya ek paket gerektirmez, tüm grafikleri uygulama kendisi çizer.

<a id="creating-a-report"></a>
## Rapor oluşturma

**Raporlar → Rapor oluştur** (veya **+ Rapor**). Ayarları solda yaparsınız, sağdaki önizleme sonucu hemen gösterir.

1. **Veri kaynağı** seçin (aşağıdaki tabloya bakın).
2. **Gösterim**: Metrik (önceki dönemle karşılaştırmalı), Çizgi, Alan, Sütunlar, Yığılmış, Çubuklar, Pasta, Halka, Huni (örn. pipeline aşamaları), Isı haritası (örn. haftanın günü × saat), Tablo (sütuna tıklayarak sıralanır). Gösterimi değiştirdiğinizde oluşturucu uygun gruplamaları ayarlar (Çizgi → tarihe göre, Isı haritası → haftanın günü ve saat, Huni → aşama).
3. **Metrikler** (en fazla 6): Sayı, kaynağın hesaplanan metrikleri (kazanma oranı, ağırlıklı ciro tahmini, MRR, gelmeme (no-show) oranı …), sayı alanlarının toplamı/ortalaması/en küçüğü/en büyüğü, “Benzersiz say”. Grafikler ilk metriği (veya aynı birimdeki tümünü), tablo ise hepsini gösterir.
4. **Gruplama** (en fazla 2): herhangi bir alan; tarih alanları güne, haftaya, aya, çeyreğe, yıla, haftanın gününe veya saate göre, her zaman alt hesabın saat diliminde. Boş günler/haftalar 0 olarak görünür. İki gruplamada ikincisi seriye dönüşür (yığılmış); 8'den fazla seri “Diğer” altında birleştirilir.
5. **Filtreler** (en fazla 20): eşittir / eşit değildir / şunlardan biri / içerir / ile başlar / boş; sayılarda büyüktür/küçüktür/arasında; tarihlerde dönem içinde (örn. “Son 30 gün”) / öncesinde / sonrasında; evet/hayır; “etiketi var”.
6. **Dönem**: hangi tarih alanı (örn. *Oluşturulma tarihi*, *Kazanılma tarihi*, *Ödeme tarihi*) ve hangi dönem: Bugün, Dün, Bu hafta/Geçen hafta, Son 7/30/90/365 gün, Bu ay/Geçen ay, Bu çeyrek/Geçen çeyrek, Bu yıl/Geçen yıl, Son 12 ay, Tüm zamanlar veya iki tarih arası. **Önceki dönemle karşılaştır**, her değeri bir önceki dönemle yan yana koyar; “Bu ay” (bugüne kadar) önceki ayın aynı günleriyle, “Son 30 gün” ise ondan önceki 30 günle karşılaştırılır. **Gösterge panelinde bu dönemi koru**, raporu gösterge panelinin döneminden bağımsız tutar (örn. tüm veriler üzerinden “Açık pipeline değeri”).
7. **Alt hesaplar**: “Yalnızca bu alt hesap” veya “Tüm alt hesaplarım (ajans)” (ajans görünümü; bunun için her kaynakta *Alt hesap* grubu vardır).
8. **En fazla (ilk N)**: yalnızca en büyük N grup.

Üstte: **Tablo/Grafik** arasında geçiş, **CSV** (Excel için: noktalı virgül, ondalık virgül), **Gösterge paneline git** (mevcut veya yeni), **Kütüphaneye kaydet** (ad, açıklama, görünürlük: yalnızca ben / bu alt hesabın ekibi / tüm yöneticiler). Kaydedilen raporlar **Kütüphane** altında durur; başkalarının raporları kopya olarak kaydedilebilir.

<a id="data-sources"></a>
### Veri kaynakları

| Kaynak | İçerik | Örnekler |
| --- | --- | --- |
| Kişiler | Kaynak, Sorumlu, Şehir, Etiketler, “Fırsatı var”, “Müşteri mi”, ilk/son kaynak (ilişkilendirme) | Kaynağa göre müşteri adayları, Aday → fırsat |
| Fırsatlar | Pipeline, Aşama, Durum, Değer, Para birimi, Ağırlıklı değer, Olasılık, Kayıp nedeni, Beklenen kapanış (“gecikmiş” dahil), Oluşturulma/Kazanılma/Kaybedilme/Kapanış tarihi, Kapanışa kadar gün, kişi alanları | Aşamaya göre pipeline değeri, kazanma oranı, ciro tahmini (kapanış ayına göre de), kayıp nedenleri, fırsat hızı |
| Görevler | Sorumlu, açık/tamamlandı, gecikmiş, son tarih/tamamlanma tarihi | Kullanıcı başına görev, tamamlanma oranı |
| Randevular | Takvim, Durum, Kaynak, Süre, Ön süre | Gelmeme (no-show) oranı, gelme oranı, iptal oranı |
| Mesajlar | Kanal, Yön, Durum, Gönderen, açıldı/tıklandı (yalnızca insanlar), makine tarafından açıldı | Kanala göre mesajlar, açılma oranı |
| Konuşmalar | okunmamış, yıldızlı, başlama tarihi | haftalık yeni konuşmalar |
| Çağrılar | Yön, Durum, yanıtlandı, Ekip üyesi, Süre | Kullanıcı başına çağrı, yanıtlanma oranı, görüşme dakikaları |
| Faturalar ve ödemeler | Tür, Durum, gecikmiş (vade tarihini izleyen günden itibaren, alt hesabın saat diliminde), Abonelik faturası, brüt/net/vergi, müşteri | ödenen ciro, açık/gecikmiş tutarlar |
| Ürüne göre ciro | Miktar ve net ciroyla fatura kalemleri | Ürüne göre ciro |
| Abonelikler (MRR) | aya çevrilmiş yinelenen faturalar | MRR, ARR, aralığa göre MRR |
| Kampanyalar | Kampanya başına alıcılar | gönderilen, açılma/tıklama oranı (yalnızca insanlar; Apple Mail, proxy'ler ve tarayıcı yazılımlar “Makine tarafından açıldı/tıklandı” olarak ayrı listelenir, bkz. [docs/email-tracking.md](email-tracking.md)) |
| Form gönderimleri | Form, kişi alanları | Gönderimler, fırsata/müşteriye dönüşüm |
| İlişkilendirme (temas noktaları) | Tür, kanal, kaynak, ortam, kampanya ve huniye göre temas noktaları | kanal başına tekil ziyaretçi |
| Satış ortağı komisyonları | Ortak, program, durum, tutar | Ortak başına komisyon |
| Kurs kayıtları | Kurs, durum, başlandı/tamamlandı | Tamamlanma oranı |

Bunlara ek olarak “Firmalar”, her özel nesne için kendi özellikleriyle bir kaynak ve “Aday puanları” vardır ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). Diğer modüller (örn. destek talepleri) kendi kaynaklarını kaydedebilir, bkz. [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Özel kişi alanları

Kişilerin özel alanları (*Ayarlar → Özel alanlar*) **Kişiler** kaynağında **Özel alanlar** altında kullanılabilir: **sayı alanları** metrik olarak (toplam, ortalama, en küçük, en büyük; örn. “Pakete göre toplam bütçe”, gösterge paneli bileşeni olarak da), **seçim**, **evet/hayır**, **tarih** ve metin alanları ise gruplama ve filtreleme için. Her alan yalnızca oluşturulduğu alt hesaplarda geçerlidir; yeni veya değiştirilen alanlar hemen kullanılabilir. Teknik ayrıntılar: `server/modules/report-custom-fields.ts` (`app.services.reportSources` içindeki `contacts` kaynağını genişletir, alan anahtarı `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Aşama olasılığı (ağırlıklı tahmin)

**Fırsatlar → Pipeline'ı düzenle**: her aşamanın sağında, fırsatın o aşamada kazanılma olasılığı % olarak yer alır. Boş = konuma göre otomatik (4 aşamada %20/40/60/80). Kazanılan fırsatlar %100, kaybedilenler %0 sayılır. **Ciro tahmini (ağırlıklı)**, tüm açık fırsatlarda değer × olasılık toplamıdır. Uygulama artık durum değiştiğinde kazanılma ve kaybedilme tarihini kaydeder; eski fırsatlarda son değişiklik tarihi kullanılır.

<a id="expected-close-loss-reason-and-currency"></a>
### Beklenen kapanış, kayıp nedeni ve para birimi

Her fırsatta isteğe bağlı bir **beklenen kapanış tarihi**, bir **para birimi** (varsayılan EUR) ve fırsat “Kaybedildi” olarak işaretlendiğinde bir **kayıp nedeni** bulunur. Tarih, aya göre tahmini belirler (Satış gösterge paneli: *Beklenen kapanış ayına göre tahmin*, Living Boards şablonu `forecast_by_close_month`); *Kapanış gecikti* filtresi tarihi geçmiş açık fırsatları gösterir. Nedenleri pipeline'ın listesinden seçersiniz (**Fırsatlar → Pipeline'ı düzenle → Kayıp nedenleri**, satır başına bir neden; boş = varsayılan liste) veya kendiniz yazarsınız. *Nedene göre kaybedilen fırsatlar* (Satış gösterge paneli, pano şablonu `lost_reasons`), `lost_reason` alanına göre sayı ve `calc:lost_value` ile gruplar. Farklı para birimlerindeki tutarlar **dönüştürülmez**: kanban'daki toplamlar para birimi başına yan yana görünür, raporlarda ise `currency` gruplaması bunları ayırır.

“Kaybedildi” durumuna geçerken kayıp nedeni **zorunludur**: arayüzde, API üzerinden (`lost_reason`), MCP'de (`ghl_update_opportunity`), `move_stage` REST hook'unda ve mobil uygulamada. İş akışı adımlarında “Kayıp nedeni” alanı vardır; boş kalırsa oraya “Per Automation” yazılır (mobil uygulamada giriş yapılmazsa: “Per App”). Durum yeniden Açık yapılırsa neden silinir; bu güncellemeden önce kaybedilen fırsatlar neden girilmeden düzenlenebilir.

<a id="dashboards"></a>
## Gösterge panelleri

**Raporlar → Gösterge panelleri** varsayılan gösterge panelinizi (veya ilkini) gösterir; sol üstten görmeye yetkiniz olan tüm paneller arasında geçiş yaparsınız.

- **Filtre satırı**: dönem (sabit dönemi olmayan tüm widget'lara uygulanır), tek alt hesap veya tümü, Otomatik yenileme (1/5/15/60 dakika), *Önceki dönemle*, yeniden yükle.
- **Düzenleme**: widget'ları tutamacından sürükleyin, sağ alt köşeden boyutlandırın (12 sütunlu ızgara, diğerleri yer açar), başlığı doğrudan değiştirin, ✕ ile kaldırın. Klavyeyle: tutamaca odaklanın, ok tuşlarıyla taşıyın, Shift ile boyutlandırın. **+ Widget** kaydedilmiş bir raporu getirir veya oluşturucuyu açar; widget üzerindeki kalem onu oluşturucuda düzenler (**Widget'ı güncelle**).
- **Paylaşım**: yalnızca ben, bu alt hesabın ekibi veya tüm yöneticiler. Paylaşılan gösterge panelleri başkaları için salt okunurdur ve her kişi **yalnızca kendisinin erişebildiği alt hesap ve bölümlerin sayılarını** görür. **Varsayılan gösterge panelim yap** seçeneği de buradadır.
- **TV modu**: ofisteki ekran için tam ekran, en az dakikada bir yenilenir; Esc veya ✕ ile kapanır.
- Telefonda widget'lar alt alta dizilir.

<a id="templates"></a>
### Şablonlar

**Raporlar → Şablonlar → Şablondan gösterge paneli** tek tıklamayla şunları oluşturur:

- **Satış**: açık pipeline değeri, ağırlıklı ciro tahmini, kazanma oranı, fırsat hızı, aşamaya göre pipeline değeri (huni), aşamaya göre tahmin, aylık kazanılan ciro, sorumluya göre fırsatlar.
- **Pazarlama**: yeni müşteri adayları, aday → fırsat, form gönderimleri, açılma oranı, kaynağa göre adaylar, haftalık adaylar, kampanya performansı, form dönüşümü.
- **Ciro**: MRR, ödenen ciro, açık ve gecikmiş faturalar, ay ve ürüne göre ciro, müşteriye göre açık faturalar, aralığa göre MRR.
- **Aktivite**: çağrılar, giden mesajlar, tamamlanan görevler, yanıtlanma oranı, kullanıcı başına çağrı/mesaj/görev, gelen mesajların ısı haritası.
- **Randevular**: randevular, gelmeme (no-show), gelme ve iptal oranı, takvime ve haftaya göre randevular, takvime göre gelmeme oranı, ısı haritası.

<a id="schedules-report-by-e-mail"></a>
## Zamanlamalar (e-postayla rapor)

Bir gösterge panelinde **E-postayla**: seçilen saatte günlük, haftalık (haftanın günü) veya aylık (ayın 1–28'i), en fazla 20 adrese. E-postada önceki döneme göre değişimle birlikte metrikler, her grafik çubuklu tablo olarak (görsel yok, her e-posta programında okunur) ve gösterge paneline bir link bulunur. Varsayılan dönem: dün / geçen hafta / geçen ay. Gönderim alt hesabın e-posta teslimatı üzerinden yapılır (**Ayarlar → E-posta**, SMTP); SMTP yoksa yalnızca işlem günlüğüne yazılır. Sayılar, zamanlamayı oluşturan kişinin yetkileriyle hesaplanır. **Raporlar → Zamanlamalar**: önizleme, şimdi gönder, düzenle, duraklat, sil; son gönderimin sonucu da orada görünür.

<a id="security--limits"></a>
## Güvenlik ve sınırlar

- Her sorgu kullanıcının alt hesaplarıyla sınırlıdır (yöneticiler: tümü, müşteri girişleri: kendilerininki, bir alt hesabın API anahtarları: yalnızca o alt hesap); müşteri girişlerinin *Gösterge paneli* yetkisine ve ilgili bölümün yetkisine ihtiyacı vardır (örn. ciro kaynakları için *Faturalar ve ürünler*).
- SaaS paketleri: bir alt hesabın paketinde bulunmayan bölümler, raporlarında da yer almaz.
- Tüm değerler veritabanına parametre olarak iletilir, alan adları yalnızca kaynağın sabit listesinden alınır. Rapor başına en fazla 1000 grup olur ve sorgu 8 saniye sonra durdurulur (“Narrow the period or filter”, yani dönemi veya filtreyi daraltın).

<a id="api--mcp"></a>
## API ve MCP

`/api/reports/*` altında REST (bkz. [api.md](api.md)), MCP araçları `ghl_run_report` (serbest biçimli rapor: kaynak, metrikler, gruplamalar, filtreler, dönem, karşılaştırma, ajans görünümü), `ghl_list_dashboards` ve `ghl_get_dashboard` (sayılarıyla tüm widget'lar, isteğe bağlı olarak farklı bir dönem).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
