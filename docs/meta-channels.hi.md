[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · **हिन्दी** · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger और Instagram

WhatsApp Business (Cloud API), Facebook Messenger और Instagram Direct सीधे **बातचीत** में आते हैं – ईमेल, SMS और लाइव चैट के बगल में। हर सब-अकाउंट अपना नंबर और एक या [कई पेज उनके Instagram अकाउंट के साथ](#multiple-pages-and-instagram-accounts) कनेक्ट करता है।

- **इनबॉक्स:** हर बातचीत और हर मैसेज पर चैनल का आइकन, हर चैनल के लिए फ़िल्टर, इमेज/वॉइस मैसेज/वीडियो/दस्तावेज़ सीधे मैसेज में, लोकेशन मैप लिंक के रूप में, स्थिति *भेजा गया → पहुँचा → पढ़ा गया* (या कारण के साथ *विफल*)।
- **जवाब देना:** इनपुट फ़ील्ड में *WhatsApp*, *Messenger* या *Instagram* टैब दिखते हैं। फ़ील्ड बताता है कि 24 घंटे की विंडो खुली है या नहीं। विंडो के बाहर WhatsApp मंज़ूर किए गए **टेम्पलेट** देता है (प्रीव्यू, प्लेसहोल्डर भरें)।
- **संपर्क:** WhatsApp भेजने वालों को फ़ोन नंबर (E.164, जैसा संपर्क मॉड्यूल में) से मिलाया जाता है – मौजूदा संपर्क ही इस्तेमाल होते हैं और उनका नाम नहीं बदला जाता। Messenger/Instagram भेजने वालों के लिए Meta प्रोफ़ाइल के नाम (जितना Meta देता है) और टैग `messenger` या `instagram` के साथ संपर्क बनता है; ऐप PSID/IGSID → संपर्क का मिलान याद रखता है।
- **ऑटोमेशन:** ट्रिगर “मैसेज मिला” चैनल *WhatsApp/Messenger/Instagram* के साथ; एक्शन **“WhatsApp भेजें”** (24 घंटे की विंडो में टेक्स्ट, वरना टेम्पलेट – या हमेशा दोनों में से एक; `{{contact.first_name}}` जैसे प्लेसहोल्डर काम करते हैं)। “STOP” से “परेशान न करें” लग जाता है।
- **API और MCP:** `channel: whatsapp|messenger|instagram` के साथ `POST /api/messages`, टेम्पलेट `POST /api/messages/meta` से; MCP टूल `ghl_send_message` (सभी चैनल), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`।

पूर्व-आवश्यकता: HyperLevel एक सार्वजनिक **https** पते (`PGHL_BASE_URL`) पर पहुँच में हो, वरना Meta मैसेज नहीं पहुँचा सकता।

<a id="1-create-the-meta-app"></a>
## 1. Meta ऐप बनाएँ

1. [business.facebook.com](https://business.facebook.com) पर आपके पास एक बिज़नेस पोर्टफ़ोलियो होना चाहिए (ऊँची सीमाओं के लिए उसे बाद में वेरिफ़ाई करें)।
2. [developers.facebook.com](https://developers.facebook.com/apps) पर → **Create app** → यूज़ केस *Other* → टाइप **Business** → उसे बिज़नेस पोर्टफ़ोलियो से जोड़ें।
3. **App settings → Basic:** **ऐप सीक्रेट** कॉपी करें। इसे HyperLevel में **सेटिंग → चैनल → ऐप सीक्रेट** में डालें। इसके बिना HyperLevel कोई मैसेज स्वीकार नहीं करता – हर डिलीवरी हस्ताक्षर `X-Hub-Signature-256` से जाँची जाती है।

## 2. WhatsApp Business

1. ऐप में **Add product → WhatsApp**। **WhatsApp → API Setup** में अपना नंबर जोड़ें (या आज़माने के लिए टेस्ट नंबर इस्तेमाल करें)। वही नंबर उसी समय सामान्य WhatsApp ऐप में नहीं चलना चाहिए।
2. वहाँ से **फ़ोन नंबर ID** (*Phone number ID*, नंबर खुद नहीं) और **WhatsApp Business अकाउंट ID** (*WhatsApp Business Account ID*) कॉपी करें।
3. एक **स्थायी टोकन** बनाएँ (API पेज वाला टोकन 24 घंटे में समाप्त हो जाता है):
   - Business settings → **Users → System users** → *Add* (भूमिका Admin)।
   - *Assign assets*: ऐप और WhatsApp अकाउंट (पूरा नियंत्रण)।
   - *Generate new token*: ऐप चुनें, समाप्ति **Never**, अनुमतियाँ `whatsapp_business_messaging` और `whatsapp_business_management`।
4. HyperLevel में, **सेटिंग → चैनल**: फ़ोन नंबर ID, अकाउंट ID और टोकन डालें → **सहेजें** → **कनेक्शन जाँचें** (दिखने वाला नाम, नंबर और क्वालिटी रेटिंग दिखाता है)।
5. **वेबहुक:** ऐप में **WhatsApp → Configuration → Edit webhook** पर **कॉलबैक URL** (`https://<domain>/hooks/meta/<locationId>`) और HyperLevel का **Verify Token** डालें → *Verify and save*। फिर वेबहुक फ़ील्ड **`messages`** सब्सक्राइब करें।
   वैकल्पिक रूप से, HyperLevel में **“Meta पर वेबहुक सब्सक्राइब करें”** सिर्फ़ इस WhatsApp अकाउंट के लिए कॉलबैक URL सेट करता है (वेबहुक ओवरराइड) और ऐप को अकाउंट के लिए सब्सक्राइब करता है; `messages` फ़ील्ड फिर भी ऐप में सब्सक्राइब करना होगा।
6. ऐप को **Live** पर करें। डेवलपमेंट मोड में मैसेज सिर्फ़ रजिस्टर किए गए टेस्ट नंबरों पर जाते हैं (त्रुटि “not allowed to send to this number”)।
7. **WhatsApp Manager** में भुगतान का तरीका जोड़ें और **टेम्पलेट** बनाएँ (श्रेणी Marketing, Utility या Authentication)। मंज़ूर टेम्पलेट कुछ मिनट बाद HyperLevel में दिखते हैं (सूची 5 मिनट कैश रहती है)। टेक्स्ट हेडर, इमेज/वीडियो/दस्तावेज़ हेडर (https लिंक से), प्लेसहोल्डर `{{1}}` या नाम वाले `{{vorname}}`, और रिप्लाई, फ़ोन व लिंक बटन समर्थित हैं।

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger और Instagram Direct

1. Facebook पेज बिज़नेस पोर्टफ़ोलियो का हिस्सा हो; Instagram प्रोफ़ेशनल अकाउंट पेज से जुड़ा हो। Instagram ऐप में: **Settings → Messages and story replies → Connected tools → Allow access to messages**।
2. ऐप में **Add product → Messenger** (Instagram के लिए **Instagram** भी, *Facebook Login* के साथ)।
3. **पेज टोकन:** पेज को सिस्टम उपयोगकर्ता के एसेट के रूप में असाइन करें और `pages_messaging`, `pages_manage_metadata`, `pages_show_list` और, Instagram के लिए, `instagram_basic` व `instagram_manage_messages` अनुमतियों के साथ टोकन बनाएँ (समाप्ति *Never*)।
4. **पेज ID** (पेज → About → Page transparency) और **Instagram अकाउंट ID** (Graph API Explorer में: `GET /<page-id>?fields=instagram_business_account`) HyperLevel में टोकन के साथ डालें → सहेजें → कनेक्शन जाँचें।
5. **वेबहुक:** **Messenger → Settings → Webhooks** में (ऑब्जेक्ट *Page*) और ऑब्जेक्ट **Instagram** के लिए वही कॉलबैक URL और वही Verify Token डालें। फ़ील्ड: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (वैकल्पिक `message_reactions`)।
6. पेज को ऐप सब्सक्राइब करना होगा: HyperLevel में **“Meta पर वेबहुक सब्सक्राइब करें”** यह करता है (`POST /<page-id>/subscribed_apps`); वैकल्पिक रूप से ऐप की Messenger सेटिंग में “Add page” इस्तेमाल करें।
7. किसी भी व्यक्ति के मैसेज के लिए ऐप को `pages_messaging` और `instagram_manage_messages` के लिए **ऐप रिव्यू** (Advanced Access) चाहिए। तब तक यह सिर्फ़ उन लोगों के साथ चलता है जिनकी ऐप में कोई भूमिका है।

नाम Meta प्रोफ़ाइल से आते हैं (`first_name/last_name` या `name/username`)। अनुमति न हो तो संपर्क का नाम “Messenger contact” या “Instagram contact” होता है और उसे बदला जा सकता है।

<a id="multiple-pages-and-instagram-accounts"></a>
## कई पेज और Instagram अकाउंट

एक सब-अकाउंट **कई Facebook पेज** कनेक्ट कर सकता है (हर एक के साथ जुड़ा Instagram अकाउंट) – जैसे हर शाखा या ब्रांड के लिए एक पेज। **सेटिंग → चैनल → पेज और Instagram अकाउंट** → *+ एक और पेज*: पेज ID, वैकल्पिक रूप से Instagram अकाउंट ID, और **इसी** पेज का टोकन डालें; *कनेक्शन जाँचें* सभी पेजों के नाम और यूज़रनेम पढ़ता है, और *Meta पर वेबहुक सब्सक्राइब करें* हर पेज को सब्सक्राइब करता है।

- **आने वाले मैसेज:** हर मैसेज पेज ID या Instagram अकाउंट ID (वेबहुक का `entry.id`) से सही पेज को सौंपा जाता है – उन सब-अकाउंट के बीच भी जिनका ऐप सीक्रेट एक ही है।
- **इनबॉक्स:** एक से ज़्यादा पेज होने पर पेज मैसेज पर उप-चैनल के रूप में दिखता है (“Messenger · Branch North”, “Instagram · @brand”), और इनपुट फ़ील्ड दिखाता है कि जवाब किस पेज से जाएगा।
- **जवाब देना:** Facebook हर पेज के लिए व्यक्तियों की अलग ID (PSID/IGSID) देता है। HyperLevel याद रखता है कि किसी ने किस पेज पर लिखा और **उसी पेज के टोकन** से जवाब देता है। अगर कोई पेज हटाया जाए, तो उसके संपर्कों को जवाब नहीं दिया जा सकता (त्रुटि “… is no longer connected”)।
- **माइग्रेशन:** पहले वाला अकेला पेज अपडेट के दौरान अपने आप सूची का पहला पेज बन गया (माइग्रेशन `002-pages`), और उसके संपर्क उसी से जुड़े रहते हैं। `PUT /api/settings/meta` के फ़ील्ड `page_id`, `page_token`, `ig_account_id` अब भी इसी पहले पेज को बदलते हैं।
- [Facebook के रिव्यू](reputation.md) पेजों में से एक चुनते हैं, [इनबॉक्स में कमेंट](social-comments.md) उस पेज के टोकन से जवाब देते हैं जिसकी पोस्ट पर कमेंट हुआ। [कमेंट से DM](comment-to-dm.md) पहले पेज के साथ काम करता है।

<a id="comments-under-posts-comment-to-dm"></a>
## पोस्ट के नीचे कमेंट (कमेंट से DM)

यही कनेक्शन [कमेंट से DM](comment-to-dm.md) भी चलाता है: जब Instagram पोस्ट, Reel या Facebook पोस्ट के नीचे किसी कमेंट में कीवर्ड आता है, तो HyperLevel सार्वजनिक रूप से जवाब देता है और निजी तौर पर लिंक वाला मैसेज भेजता है। इसके लिए वेबहुक में अतिरिक्त रूप से सब्सक्राइब करें: Instagram `comments`, पेज `feed` (*कमेंट से DM* पेज का *कमेंट सब्सक्राइब करें* बटन यह API से कर देता है) और अनुमतियाँ `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; दूसरों के अकाउंट के लिए ऐप को Advanced Access (ऐप रिव्यू) चाहिए – विवरण गाइड में हैं।

<a id="one-meta-app-for-several-sub-accounts"></a>
## कई सब-अकाउंट के लिए एक Meta ऐप

एक Meta ऐप में हर प्रॉडक्ट के लिए सिर्फ़ **एक** कॉलबैक URL होता है। दो तरीके:

- **हर ग्राहक के लिए अलग ऐप** – हर कोई अपना `…/hooks/meta/<locationId>` डालता है।
- **एक एजेंसी ऐप** – सभी सब-अकाउंट में **वही ऐप सीक्रेट** डालें और ऐप में इनमें से किसी एक सब-अकाउंट का कॉलबैक URL इस्तेमाल करें। HyperLevel हर मैसेज को फ़ोन नंबर ID, पेज ID या Instagram ID से सही सब-अकाउंट को सौंपता है (सिर्फ़ उन सब-अकाउंट के बीच जिनका ऐप सीक्रेट एक ही है)। WhatsApp के लिए “Meta पर वेबहुक सब्सक्राइब करें” वैसे भी हर WhatsApp अकाउंट का अपना पता सेट करता है।

जिन ID का कोई सब-अकाउंट नहीं है, उनके मैसेज अनदेखे कर दिए जाते हैं; यह सूचना **सेटिंग → चैनल** में दिखती है।

<a id="24-hour-window-and-costs"></a>
## 24 घंटे की विंडो और लागत

- **विंडो:** आप सामान्य टेक्स्ट सिर्फ़ संपर्क के आखिरी मैसेज के 24 घंटे के भीतर भेज सकते हैं। WhatsApp पर विंडो के बाहर (और बिल्कुल पहले मैसेज के लिए) सिर्फ़ **मंज़ूर किया गया टेम्पलेट** चलता है; Messenger और Instagram विंडो के बाहर कुछ भी नहीं भेजने देते (मैसेज टैग यहाँ समर्थित नहीं हैं)। HyperLevel भेजने से पहले यह जाँचता है और इनपुट फ़ील्ड में स्थिति दिखाता है।
- **WhatsApp में पैसे लगते हैं:** Meta टेम्पलेट के लिए श्रेणी (Marketing, Utility, Authentication) और पाने वाले के देश के अनुसार शुल्क लेता है – पहले हर 24 घंटे की बातचीत पर, अब हर टेम्पलेट मैसेज पर। विंडो के भीतर जवाब फ़िलहाल मुफ़्त हैं। मौजूदा कीमतें: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing)। Messenger और Instagram मुफ़्त हैं।

<a id="what-the-app-stores"></a>
## ऐप क्या सहेजता है

- ID सादे टेक्स्ट में, **टोकन और ऐप सीक्रेट एन्क्रिप्टेड** (डेटा फ़ोल्डर की सर्वर कुंजी से AES-256-GCM); वे ब्राउज़र को कभी वापस नहीं भेजे जाते। सर्वर कुंजी बदलने पर टोकन दोबारा डालने होंगे।
- मैसेज सामान्य मैसेज टेबल में (`channel` = `whatsapp`/`messenger`/`instagram`), हर Meta मैसेज सिर्फ़ एक बार (त्रुटि होने पर Meta कई बार भेजता है)।
- मीडिया सिर्फ़ संदर्भ के रूप में: HyperLevel WhatsApp फ़ाइलें तभी लाता है जब आप उन्हें देखते हैं, Graph API से (Meta उन्हें 30 दिन रखता है), और Messenger/Instagram अटैचमेंट Meta के CDN लिंक से। टोकन इस प्रक्रिया में सिर्फ़ Meta के अपने सर्वर पर जाता है।
- जो मैसेज सीधे WhatsApp Business ऐप, Meta Business Suite या Instagram में लिखे गए, वे नहीं दिखते (Meta उन्हें भेजता ही नहीं, या सिर्फ़ “echo” के रूप में, जिसे अनदेखा किया जाता है)।

<a id="troubleshooting"></a>
## समस्या निवारण

| संदेश | कारण |
| --- | --- |
| Meta: “Callback URL could not be verified” | Verify Token गलत कॉपी हुआ, पता https से पहुँच में नहीं, या कोई प्रॉक्सी `/hooks/` को रोकता है |
| कोई आने वाला मैसेज नहीं, “अभी तक कुछ नहीं मिला” | फ़ील्ड `messages` सब्सक्राइब नहीं है, पेज सब्सक्राइब नहीं है, ऐप डेवलपमेंट मोड में है |
| सर्वर लॉग में 401 “Invalid signature” | HyperLevel का ऐप सीक्रेट ऐप से मेल नहीं खाता |
| “Access token invalid or expired” | अल्पकालिक टोकन इस्तेमाल हुआ – सिस्टम उपयोगकर्ता का स्थायी टोकन डालें |
| “Outside the 24-hour window” | टेम्पलेट भेजें या संपर्क के लिखने तक रुकें |
| “Recipient is not allowed as a test number” | ऐप अभी डेवलपमेंट मोड में है |
| “…to unknown ID … ignored” | सेटिंग में फ़ोन नंबर ID/पेज ID/Instagram ID जाँचें |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

अन्य एंडपॉइंट: `GET /api/messages/meta/status?contact_id=` (चैनल, प्राप्तकर्ता, विंडो की स्थिति, `via` = जवाब वाला पेज), `GET /api/messages/meta/media/:messageId` (आने वाले मैसेज की फ़ाइल), `GET/PUT/DELETE /api/settings/meta` (`pages` के साथ), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`। सार्वजनिक: `GET/POST /hooks/meta/:locationId` (Meta वेबहुक)।
