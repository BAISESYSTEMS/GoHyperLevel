[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · **Türkçe** · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Stripe ödemeleri

Her alt hesap **kendi Stripe hesabını** bağlar. Bundan sonra:

- **Faturalar:** Her açık faturanın müşteri linkinde (`/i/…`) **“Şimdi öde (kart, SEPA, Apple Pay …)”** butonu görünür. Buton, **açık tutar** için müşterinin e-posta adresiyle Stripe Checkout'u açar. Üzerinde hiç işlem yapılmamış bir faturada tüm kalemler yer alır (brüt, KDV dahil). Faturanın bir kısmı zaten ödendiyse, bir alacak dekontuyla mahsup edildiyse veya (nihai faturada) kısmi faturalarla düşüldüyse, tek bir **“Kalan bakiye, fatura RE-…”** satırı görünür. Bu satır neyin düşüldüğünü belirtir (kalemlerde olduğu gibi KDV notuyla). Açık tutar kalmadıysa buton da görünmez. Ödemeden sonra fatura **ödendi** durumuna geçer (tarih ve Stripe referansıyla), **“Fatura ödendi”** iş akışı tetikleyicisi çalışır ve giden webhook'lar `invoice.paid` alır (`via: "Stripe"` ile).
- **Ürünler:** Her ürünün herkese açık bir **satın alma linki** vardır: `https://<domain>/buy/<product-id>` veya kısa adla `…/buy/online-kurs`. Bir satın almadan sonra: kişi oluşturulur ya da e-posta adresinden eşleştirilir, **ödenmiş bir fatura** oluşturulur (isterseniz otomatik olarak e-postayla gönderilir), kişiye **`kauf:<short-name>`** etiketi eklenir (örneğin kurs erişimi açmak için) ve **“Ürün satın alındı”** iş akışı tetikleyicisi çalışır (`contactId`, `productId`, `invoiceId` ile `product.purchased`).
- **Abonelik ürünleri** (aylık/yıllık aralık) Stripe aboneliği olarak yürür: her yenileme burada ödenmiş bir fatura oluşturur, müşteri aboneliği iptal ettiğinde satın alma etiketi yeniden kaldırılır.
- **Faturalar ve teklifler** bölümünde “Stripe bağlı” yazısı durumu gösterir, “Stripe üzerinden” ifadesi ise çevrimiçi ödenen faturaları işaretler. Faturada ne zaman ve hangi referansla ödendiği görünür (Stripe paneli linkiyle).

**Diğer ödeme sağlayıcıları:** Stripe'ın yanında **PayPal** (“Sonra öde” dahil) ve **Mollie** (iDEAL, SEPA havalesi, kartlar, Klarna) de bağlayabilirsiniz: *Ayarlar → Stripe ve ödemeler* altında. Bu durumda satın alma sayfası ödeme yöntemini sorar. Faturalarda “Şimdi öde” butonunun yanında ödeme sayfasına götüren ikinci bir buton çıkar (hediye kartları da orada kullanılabilir). [Online mağaza](store.md) ise bağlı tüm sağlayıcıları sunar. Abonelikler ve taksitli ödemeler Stripe'ta kalır. Kurulum ve akış: [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Kurulum (5 dakika)

1. **Secret key:** Stripe paneli → *Developers* → *API keys* → “Secret key” (`sk_live_…`; denemek için önce test modunda `sk_test_…` kullanın). Anahtarı uygulamada **Ayarlar → Stripe** altına girip kaydedin. Uygulama anahtarı hemen kontrol eder (“Bağlantıyı test et” her zaman kullanılabilir).
2. **Webhook:** Stripe paneli → *Developers* → *Webhooks* → **“Add endpoint”**
   - Uç nokta URL'si: `https://<your-domain>/hooks/stripe/<locationId>`. Hazır adres Ayarlar → Stripe altında gösterilir, kopyalamanız yeterlidir.
   - Olaylar: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; abonelik ürünleri için ayrıca `invoice.paid` ve `customer.subscription.deleted`. İsteğe bağlı olarak `charge.refunded` (“Ödeme iade edildi” iş akışı tetikleyicisi), `invoice.payment_failed` ve `checkout.session.async_payment_failed` (“Ödeme başarısız” tetikleyicisi, [docs/workflow-actions.md](workflow-actions.md#triggers)) ile `customer.subscription.deleted` (“Abonelik iptal edildi / sona erdi” tetikleyicisi). `charge.refunded`: iadeler `payment.refunded` olayını bildirir (webhook'lar/iş akışları) ve satış ortağı komisyonlarını geri alır ([docs/growth.md](growth.md#affiliate-manager)).
   - **Ödeme sayfası terk edildi (terk edilen sepet)** tetikleyicisi için `checkout.session.expired` olayını da ekleyin ([E-posta pazarlaması](email-marketing.md#abandoned-cart)): böylece Stripe, ödenmemiş bir ödeme sayfasını 24 saat sonra bildirir.
   - [Taksitli ödeme](payment-plans.md) ve [ihtar takibi](dunning.md) için şunları da ekleyin: `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (ve yukarıdaki gibi `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed`). Taksitli ödemeler ve abonelikler için Stripe'ta *Settings → Subscriptions and emails → Failed payments* altında **Smart Retries** özelliğini ayarlayın.
   - Uç noktayı oluşturduktan sonra **signing secret** değerini (`whsec_…`) görüntüleyin ve Ayarlar → Stripe altına girin.
3. **Ödeme yöntemleri:** Stripe paneli → *Settings* → *Payment methods*. Checkout, orada etkin olan her şeyi otomatik olarak gösterir (kart, SEPA doğrudan borçlandırma, Apple Pay, Google Pay, Klarna …). Stripe Checkout ile Apple Pay için ayrıca alan adı doğrulaması gerekmez.

Anahtar ve signing secret şifrelenmiş olarak saklanır ve tarayıcıya hiçbir zaman geri gönderilmez (yalnızca ipucu olarak `sk_test_…abcd`). “Bağlantıyı kes” ikisini de siler; bundan sonra “Şimdi öde” ve satın alma linkleri kapalıdır.

<a id="buy-links"></a>
## Satın alma linkleri

Ürünler → üründeki **“Satın alma linki”** öğesini kopyalayın ve dişli simgesiyle ayarlayın:

| Ayar | Etkisi |
| --- | --- |
| Kısa ad | Ürün ID'si yerine `/buy/<short-name>` (tüm alt hesaplarda benzersiz) |
| Alıcılar için etiket | Varsayılan `kauf:<short-name>` (kısa ad yoksa ürün adından alınır) |
| Satın alma sonrası yönlendirme | Örneğin kurs sayfası veya teşekkür sayfası (`https://…`); boşsa uygulama bir teşekkür sayfası gösterir |
| Satın alma linki aktif | Kapalı = sayfaya erişilemez |

Link, fiyatı (brüt) ve “Hemen satın al” butonunu içeren küçük bir ürün sayfası açar. Kuruluysa order bump ve indirim kodu alanı da görünür (aşağıya bakın). Linke `?email=kunde@example.com` eklerseniz e-posta adresi Stripe'ta önceden doldurulur (huniler veya e-postalar için pratiktir).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell ve indirim kodları

Bunlar da satın alma linkinin dişli penceresindedir ve *Kaydet* ile kaydedilir. **Ek anahtar veya ek webhook olayı gerekmez**.

| Ayar | Etkisi |
| --- | --- |
| Order bump | Satın alma sayfasında kendi metniyle, onay kutusu olarak sunulan ikinci bir ürün (tek seferlik satın alma, aynı para birimi). İşaretlenirse → Stripe Checkout'ta ikinci kalem olur; ödenmiş fatura her iki kalemi de içerir (her biri kendi vergi oranıyla). Kişi iki satın alma etiketini de alır, “Ürün satın alındı” her iki ürün için de tetiklenir (bump olayı `via: "order_bump"` taşır). Abonelik ürünlerinde de çalışır (bump, ilk ödemeyle birlikte bir kez tahsil edilir). |
| Tek tıkla upsell | Ödemenin hemen ardından sunulan bir ürün (tek seferlik satın alma). Bunun için Checkout bir Stripe müşterisi oluşturur ve ödeme yöntemini kaydeder (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “Evet, ekle” hiçbir bilgiyi yeniden girmeden tahsilat yapar (PaymentIntent `off_session`, `confirm`); her satın almada olduğu gibi etiket ve “Ürün satın alındı” ile kendi ödenmiş faturasını oluşturur. Banka onay isterse (3-D Secure, `authentication_required`) veya kart reddedilirse, müşteri upsell ürünü için normal bir Stripe ödeme sayfasından devam eder (müşteri ve e-posta önceden doldurulur). “Hayır, teşekkürler” teşekkür sayfasına veya ana ürünün yönlendirme adresine götürür. Teklif bir saat geçerlidir ve yalnızca bir kez kabul edilebilir. Yalnızca tek seferlik satın almalardan sonra sunulur (aboneliklerden sonra değil). Pencerede kaç kez sunulduğu ve kabul edildiği görünür. |
| İndirim kodları | Ürün başına kendi kodlarınız: yüzde veya sabit tutar (brüt), isteğe bağlı olarak son kullanma tarihi ve en fazla kullanım sayısıyla; kapatılabilir. Alıcılar kodu satın alma sayfasında girer (kod anında kontrol edilir, toplam güncellenir). Checkout indirimli fiyatı tahsil eder ve faturada indirim ayrı bir satır olarak görünür. Yalnızca ana ürün ve tek seferlik satın almalar için geçerlidir. Bir üst sınır varsa, alıcı Stripe ödeme sayfasındayken bir kullanım hakkı ayrılır. Sayfanın süresi 31 dakika sonra dolar ve satın alma tamamlanmazsa kod yeniden serbest kalır (SEPA ödemesi, banka yanıt verene kadar hakkı tutar). Böylece “ilk 10 kişiye” özel bir kod, aynı anda çok sayıda alıcı olsa bile yalnızca on kez kullanılır. |
| Stripe kupon kodlarına izin ver | Stripe ödeme sayfasında promosyon kodu alanını gösterir (`allow_promotion_codes`). Kodları Stripe panelinde oluşturursunuz (*Product catalog → Coupons*). Stripe'ın uyguladığı indirim faturada “Kupon (Stripe)” satırı olarak görünür. Kendi indirim kodlarınızdan biri kullanılırsa Stripe alanı kapalı olur. |

**Upsell için Stripe panelinde:** ek bir şey gerekmez. Kartlar, Apple Pay, Google Pay ve SEPA sonraki ödemeler için kaydedilebilir. SEPA'da upsell ödemesi başlangıçta “işleniyor” durumundadır; uygulama her 10 dakikada bir Stripe'a sorar ve para onaylanır onaylanmaz faturayı düzenler.

**A/B testleri:** A/B testi süren huni sayfalarındaki satın alma linkleri ziyaretçi kimliğini (`?ab=…`) otomatik olarak alır. Kimlik, satın alma sayfasından Checkout meta verilerine taşınır; böylece satın alma doğru varyanta atfedilir.

<a id="what-happens-when-someone-pays"></a>
## Biri ödeme yaptığında ne olur?

- Stripe ödemeyi `/hooks/stripe/<locationId>` adresine bildirir. İmza (`Stripe-Signature`, zaman damgası + gövde üzerinden HMAC-SHA256) doğrulanır; 5 dakikadan eski veya hatalıysa → reddedilir.
- Her olay yalnızca bir kez işlenir (Stripe hata durumunda webhook'ları tekrarlar). Bir fatura asla iki kez “ödendi” olarak işaretlenmez ve bir satın alma asla iki fatura oluşturmaz.
- Müşteri Stripe'tan döndüğünde uygulama doğrudan Stripe'a sorar. Böylece webhook henüz yolda olsa bile fatura hemen ödenmiş görünür.
- **SEPA doğrudan borçlandırma** birkaç gün sürer: Stripe parayı onaylayana kadar (`checkout.session.async_payment_succeeded`) ödeme “işleniyor” durumundadır. Bu sırada faturada “Şimdi öde” yerine bir ödemenin işlendiğine dair not görünür ve ikinci bir ödeme sayfası açılmaz (müşteri iki kez ödemiş olurdu); üç hafta yanıt gelmezse buton geri gelir. Tahsilat başarısız olursa bu, kişinin aktivitesinde görünür ve fatura yeniden çevrimiçi ödenebilir.
- “Şimdi öde” butonuna çift tıklamak iki değil, tek bir ödeme sayfası açar. 30 dakika içinde geri dönen kişi aynı sayfayı görür (açık tutar değişmediği sürece).
- Gelen para ne kadarsa o işlenir, ama asla açık tutardan fazlası işlenmez. Açık tutarın tamamı gelirse fatura ödenmiş olur; daha azı **kısmi ödeme** olarak işlenir (fatura kalan tutarla açık kalır). Daha fazla para gelirse (örneğin ödeme sayfasının açılmasıyla ödeme arasında bir havale veya alacak dekontu geldiyse) yalnızca açık tutar işlenir. Her sapma (fazla, eksik, başka para birimi, açık tutarı olmayan bir faturaya gelen para) faturanın işlem günlüğünde (`payment.mismatch`) ve kişinin aktivitesinde görünür; böylece bir iade unutulmaz. Aynı ödeme (webhook tekrarı, PaymentIntent olayı, Stripe'tan dönüş) yalnızca bir kez işlenir.
- Satın alma linkleri ve Stripe ödemeleri, fatura numara aralığındaki sıradaki numarayla **kesinleştirilmiş** faturalar oluşturur (GoBD, bkz. [invoicing.md](invoicing.md)); taslak bir fatura ödendiğinde kesinleştirilir. Stripe'ta yapılan bir iade faturayı kendiliğinden iptal etmez. Bunu faturadaki “İptal et” ile siz yaparsınız (yalnızca ödemeli randevularda bu otomatik olur).

<a id="testing"></a>
## Test etme

Test modunda (`sk_test_…`) `4242 4242 4242 4242` test kartıyla, gelecekteki herhangi bir son kullanma tarihi ve herhangi bir güvenlik koduyla ödeme yapın. Yerel ortamda, herkese açık bir adres olmadan, webhook'ları [Stripe CLI](https://docs.stripe.com/stripe-cli) iletir:

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
