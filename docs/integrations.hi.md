[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · **हिन्दी** · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# इंटीग्रेशन: Zapier, Make, n8n, REST हुक, इनबाउंड वेबहुक, HubSpot माइग्रेशन, Lexware Office/sevDesk

HubSpot उपयोगकर्ता “Apps & integrations” में जो कुछ जानते हैं, वह सब – अपने सर्वर पर, बिना मार्केटप्लेस के। लाइव स्थिति के साथ अवलोकन:

- **एजेंसी → इंटीग्रेशन → कैटलॉग**: सभी बिल्ट-इन इंटीग्रेशन (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, Google प्रोफ़ाइल, Todoist, Postiz, OpenShorts (वीडियो स्टूडियो), Norman, Supabase, Anthropic, विज्ञापन अकाउंट, SMTP/IMAP, MCP) और साथ में Zapier, Make, n8n, REST हुक, इनबाउंड वेबहुक तथा HubSpot/GHL से माइग्रेशन – खोज, श्रेणियों, स्थिति (सेट अप / अधूरा / खुला / उपयोग के लिए तैयार) और निर्देशों के साथ। हर सब-अकाउंट के अपने इंटीग्रेशन पर “y में से x सब-अकाउंट सेट अप” दिखता है। पहले की सेटिंग कार्ड अब **सेटअप** में हैं। मॉड्यूल `app.services.catalogExtra` के ज़रिए स्थिति जाँच समेत अपनी एंट्री जोड़ते हैं (जैसे वीडियो स्टूडियो)।
- **सब-अकाउंट → ऐप**: मौजूदा सब-अकाउंट के लिए वही कैटलॉग। क्लाइंट लॉगिन को एजेंसी की सेटिंग केवल “एजेंसी सेटअप करती है” के रूप में दिखती हैं। बिल्ट-इन इंटीग्रेशन के नीचे **Composio** (250 से ज़्यादा ऐप, प्रबंधित साइन-इन के साथ) के मेल खाते ऐप दिखते हैं; साथ में टैब *Composio ऐप*, *ऐप इवेंट*, *AI और MCP* और *सीधे कनेक्शन* (Slack/Discord, Notion, Google Sheets) – देखें [docs/connectors.md](connectors.md)।

स्थिति मौजूदा स्टेटस एंडपॉइंट से आती है (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) – किसी बाहरी API को कॉल नहीं किया जाता। API: `GET /api/integrations/catalog` (सब-अकाउंट), `GET /api/agency/integrations/catalog` (केवल एडमिन)।

<a id="rest-hooks"></a>
## REST हुक

REST हुक पैटर्न पर चलने वाले ऑटोमेशन टूल के लिए तुरंत ट्रिगर (जैसा Zapier में आम है): टूल किसी ट्रिगर के लिए एक टारगेट URL पंजीकृत करता है, और HyperLevel हर मेल खाते इवेंट को वहाँ `POST` से भेजता है।

| एंडपॉइंट | उद्देश्य |
| --- | --- |
| `GET /api/hooks/me` | कनेक्शन जाँचें (सब-अकाउंट का नाम/ID) |
| `GET /api/hooks/triggers` | फ़िल्टर के साथ ट्रिगर |
| `GET /api/hooks/triggers/:key/sample` | नमूना डेटा: पिछले 30 दिनों के आखिरी तीन असली इवेंट, नहीं तो एक टेम्पलेट (किसी संपर्क को GDPR के तहत मिटाने पर उसके नमूने और डिलीवरी भी हट जाते हैं) |
| `POST /api/hooks` | सब्सक्राइब करें: `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` भी चलते हैं) → `id` और `secret` वाला सब्सक्रिप्शन |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | सूची, रोकें/फिर शुरू करें (`{status: active\|paused}`), फ़िल्टर बदलें, सब्सक्रिप्शन हटाएँ |
| `POST /api/hooks/:id/test` | नमूना तुरंत भेजें |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | डिलीवरी लॉग (30 दिन), पेलोड/प्रतिक्रिया के साथ विवरण, दोबारा भेजें |

**ट्रिगर** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (फ़िल्टर `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (अपने, Google और [अन्य प्लेटफ़ॉर्म](reputation.md) – फ़ील्ड `source`), `any` (सभी इवेंट, चाहें तो `events: [...]` के साथ)।

**पेलोड**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – `id` हर इवेंट के लिए एक ही रहता है (डुप्लिकेट पहचानने के लिए), `contact` पूरा संपर्क है, `data` कच्चा डेटा है (जैसे `data.opportunity`, `data.appointment`, `data.invoice`)।

**डिलीवरी**: हेडर `x-pghl-signature = sha256(secret + body)` (आउटगोइंग वेबहुक की तरह), साथ में `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`। 2xx = डिलीवर हुआ। नेटवर्क त्रुटि, टाइमआउट (10 सेकंड), 408, 429 और 5xx पर दोबारा कोशिश होती है: 1 मिनट, 5 मिनट, 30 मिनट, 2 घंटे और 6 घंटे बाद (अधिकतम 6 कोशिशें)। अन्य 4xx अंतिम माने जाते हैं। लगातार तीन बार **410 Gone** आने पर सब्सक्रिप्शन निष्क्रिय हो जाता है (सूची में उसे फिर चालू करें)। आंतरिक नेटवर्क के टारगेट अवरुद्ध हैं।

**एक्शन** (`POST /api/hooks/actions/<action>`, ये भीतर से सामान्य REST API के ज़रिए उन्हीं अनुमतियों, जाँचों और लॉग के साथ चलते हैं): `create_contact`, `update_contact` (`contact_id`/`email`/`phone` से, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (पाइपलाइन/स्टेज ID **या नाम** से), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` यूरो में नेट या `price_cents`)। अगर कोई संपर्क ईमेल/फ़ोन से नहीं मिलता, तो `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` और `create_invoice_draft` उसे बना देते हैं। **खोज**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (हर एक में अधिकतम 10)।

साइन-इन: सब-अकाउंट कुंजी (`pghl_…`, सेटिंग → API और वेबहुक) या एजेंसी कुंजी (`pghla_…`) और साथ में `x-location-id`। इंटरफ़ेस में **सेटिंग → API और वेबहुक** सब्सक्रिप्शन (स्रोत Zapier/Make/n8n/API, स्थिति, आखिरी प्रतिक्रिया) और डिलीवरी लॉग दिखाता है।

## Zapier

एक तैयार निजी ऐप रिपॉज़िटरी में है: `integrations/zapier/` (Zapier Platform CLI)। उसे अपलोड करना है या नहीं, यह आप खुद तय करते हैं:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Zapier में कनेक्शन: पता (जैसे `https://crm.example.com`), API कुंजी, और एजेंसी कुंजी के लिए सब-अकाउंट ID। शामिल हैं: सभी 17 ट्रिगर तुरंत ट्रिगर के रूप में, 10 एक्शन, “Find contact (or create)”, “Find opportunity”, और पाइपलाइन, स्टेज, टैग, फ़ॉर्म, कैलेंडर, प्रॉडक्ट के लिए ड्रॉपडाउन सूचियाँ। विवरण: [integrations/zapier/README.md](../integrations/zapier/README.md)।

## Make

`integrations/make/` में JSON के रूप में एक कस्टम ऐप (बेस, कनेक्शन, attach/detach वाला अपना वेबहुक, तुरंत ट्रिगर, एक्शन, खोज, RPC)। उसे Make में **Custom Apps** के तहत बनाएँ और हिस्से पेस्ट करें: [integrations/make/README.md](../integrations/make/README.md)।

## n8n

`integrations/n8n/` में इंपोर्ट करने लायक टेम्पलेट (केवल वेबहुक, HTTP रिक्वेस्ट और मैन्युअल ट्रिगर नोड): सब्सक्रिप्शन बनाना, इवेंट पाना, फ़ॉर्म → डील, डील जीती गई → इनवॉइस ड्राफ़्ट, बाहर से लीड, छूटी कॉल → वापस कॉल। n8n में एक्सेस: हेडर ऑथ “HyperLevel API”, `Authorization: Bearer pghl_…` के साथ। [integrations/n8n/README.md](../integrations/n8n/README.md)।

<a id="inbound-webhooks"></a>
## इनबाउंड वेबहुक

वर्कफ़्लो ट्रिगर **“Webhook received (with field mapping)”** (`webhook.received`) – उन टूल के लिए जो केवल “किसी URL पर वेबहुक भेज” सकते हैं (शॉप, Typeform, Calendly, आपकी अपनी वेबसाइटें):

- इस ट्रिगर वाले हर वर्कफ़्लो को एक गुप्त URL `https://<domain>/hooks/in/<token>` मिलता है (उसे ट्रिगर में कॉपी करें, “नया URL” पुराने को अमान्य कर देता है)।
- आखिरी पाँच रिक्वेस्ट **टेस्ट डेटा** के रूप में सहेजे जाते हैं (अधिकतम 30 दिन के लिए); “टेस्ट डेटा का इंतज़ार करें” नए रिक्वेस्ट तुरंत दिखाता है। **टेस्ट मोड** में रिक्वेस्ट केवल सहेजा जाता है, वर्कफ़्लो शुरू नहीं होता। अगर वर्कफ़्लो सक्रिय नहीं है, तो URL 409 लौटाता है (टेस्ट डेटा फिर भी सहेजा जाता है)। किसी संपर्क को GDPR के तहत मिटाने पर वह टेस्ट डेटा हट जाता है जिसमें उनका ईमेल पता या फ़ोन नंबर है।
- **फ़ील्ड मैपिंग**: JSON में पथ (`customer.email`, `items.0.sku`, `order[0].id`) → संपर्क फ़ील्ड, कस्टम फ़ील्ड (`custom.<key>`), टैग या “परेशान न करें”; “अपने आप मैप करें” नाम के आधार पर फ़ील्ड सुझाता है, “पूर्वावलोकन” बिना सहेजे नतीजा दिखाता है। मैपिंग के बिना `email`, `phone`, `first_name`, `last_name`, `name`, `company` … और `tags` सीधे पढ़े जाते हैं (या `contact` से)। इसके अलावा हर वर्कफ़्लो के लिए तय टैग।
- संपर्क ईमेल/फ़ोन के आधार पर बनाया या मर्ज किया जाता है, फिर वर्कफ़्लो शुरू होता है; वर्कफ़्लो में पूरा JSON `{{webhook.…}}` के रूप में उपलब्ध रहता है।
- **वैकल्पिक सिग्नेचर**: “सिग्नेचर ज़रूरी करें” एक सीक्रेट बनाता है (एक बार दिखता है, एन्क्रिप्टेड रूप में सहेजा जाता है)। तब हर रिक्वेस्ट में `X-Signature-256: sha256=<HMAC-SHA256 of the raw body, hex>` होना चाहिए (`X-Hub-Signature-256`, `X-Pghl-Hmac` भी, Base64 भी चलता है) – नहीं तो 401।
- हर URL की **सीमा**: डिफ़ॉल्ट 60 रिक्वेस्ट प्रति मिनट (1–600), उससे ऊपर 429।
- **दोबारा कोशिशें**: अगर भेजने वाला डिलीवरी ID देता है (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), तो वही डिलीवरी वर्कफ़्लो को केवल एक बार शुरू करती है (7 दिन तक); दोबारा भेजने पर `{ok: true, duplicate: true}` मिलता है। ID के बिना हर रिक्वेस्ट गिना जाता है।

API (लॉगिन या कुंजी): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` इसे बंद कर देता है), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`। क्लासिक ट्रिगर “Inbound webhook” (`/hooks/workflow/:id?key=`) उन्हीं डिलीवरी ID से दोबारा भेजे गए रिक्वेस्ट पहचानता है और बिना ईमेल, फ़ोन या नाम वाले रिक्वेस्ट को 400 से ठुकराता है (पहले खाली संपर्क बन जाते थे)।

<a id="hubspot-import"></a>
## HubSpot इंपोर्ट

**सेटिंग → इंपोर्ट → HubSpot से माइग्रेट करें** एक HubSpot अकाउंट को मौजूदा सब-अकाउंट में ले आता है।

1. HubSpot में: Settings → Integrations → **Private Apps** → “Create a private app”। स्कोप (केवल पढ़ने के): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`।
2. टोकन (`pat-…`) डालें – उसकी जाँच होती है (`/account-info/v3/details`), उसे **एन्क्रिप्टेड** रूप में सहेजा जाता है और दोबारा कभी नहीं दिखाया जाता; “डिस्कनेक्ट करें” उसे हटा देता है।
3. हिस्से चुनें और **ट्रायल रन** चलाएँ: HubSpot में हर क्षेत्र की गिनती, पहले से इंपोर्ट किए गए, नए।
4. **इंपोर्ट शुरू करें**: बैकग्राउंड में चलता है, हर चरण की प्रगति और लॉग के साथ; “रोकें” और “फिर शुरू करें” (त्रुटियों या सर्वर रीस्टार्ट के बाद भी – यह सहेजी गई जगह से आगे बढ़ता है)।

| HubSpot | HyperLevel |
| --- | --- |
| Owner | उसी ईमेल वाला उपयोगकर्ता (संपर्क, डील, टास्क में “असाइन किया गया” के लिए); मेल न खाने पर: लॉग में एक नोट |
| Contact properties | कस्टम फ़ील्ड (आपके खुद बनाए सभी, साथ में पद, लाइफ़साइकल स्टेज, लीड स्टेटस, उद्योग, राज्य, मोबाइल फ़ोन); चुने हुए मान सादे टेक्स्ट के रूप में |
| Contacts | संपर्क (नाम, ईमेल, फ़ोन/मोबाइल, कंपनी, पता, वेबसाइट, जन्मतिथि, बनाने की तारीख, स्रोत “HubSpot”); उसी ईमेल वाले मौजूदा संपर्क मर्ज कर दिए जाते हैं |
| Companies | कंपनियाँ मॉड्यूल, अगर इंस्टॉल है (`app.services.companies`), नहीं तो संपर्क के फ़ील्ड “कंपनी” में कंपनी का नाम |
| Deal pipelines + stages | उन्हीं स्टेज वाली पाइपलाइन (बाद में जोड़े गए आपके अपने स्टेज बने रहते हैं) |
| Deals | अवसर (वैल्यू, स्टेज, स्टेज से जीत/हार, ज़िम्मेदार); बिना संपर्क वाली डील गिनी जाती हैं और छोड़ दी जाती हैं |
| Notes | संपर्क पर नोट (HTML → टेक्स्ट, मूल तारीख) |
| Tasks | टास्क (पूरा/बाकी, नियत तारीख, ज़िम्मेदार) |
| Calls, e-mails, meetings | संपर्क की टाइमलाइन में गतिविधियाँ (`hubspot.call` आदि, मूल तारीख) |
| Tickets | हेल्पडेस्क मॉड्यूल, अगर इंस्टॉल है (`app.services.ticketsImport`), नहीं तो नोट के साथ छोड़ दिए जाते हैं |
| Contact lists | सूची के नाम वाले टैग |

कई बार चल सकता है: हर HubSpot ID याद रखी जाती है (`hubspot_ids`), दूसरी बार चलाने पर डुप्लिकेट बनाने के बजाय अपडेट होता है। इंपोर्ट किए गए संपर्क कोई वर्कफ़्लो/वेबहुक ट्रिगर नहीं करते। HubSpot की सीमाएँ: कॉल के बीच थोड़ा विराम; 429 पर `Retry-After` का इंतज़ार होता है (नहीं तो 1 सेकंड, 2 सेकंड, 4 सेकंड … 30 सेकंड तक, अधिकतम 6 कोशिशें), 5xx पर भी यही; उसके बाद रन रुक जाता है और फिर शुरू किया जा सकता है। अगर किसी हिस्से का स्कोप नहीं है (403), तो वह हिस्सा नोट के साथ छोड़ दिया जाता है।

API (केवल इंटरफ़ेस में साइन इन होने पर): `GET /api/import/hubspot` (बिना टोकन के कनेक्शन, हिस्से, आखिरी ट्रायल रन और इंपोर्ट), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (parts: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`।

**कंपनी/हेल्पडेस्क मॉड्यूल के लिए** (एक हुक, ताकि इंपोर्ट उनका उपयोग करे): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (या `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) और `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`।

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office और sevDesk: लाइव सिंक

HyperLevel इनवॉइस जारी करता है – बिना अंतराल वाला नंबर, अंतिम रूप दिया दस्तावेज़, PDF और XRechnung – और आपके अकाउंटिंग सॉफ़्टवेयर को अपने आप उसकी एक कॉपी मिल जाती है। पहले केवल एक बार का [माइग्रेशन](umzug.md) इंपोर्ट और मैन्युअल लिंक (`ghl_link_invoice`) था।

**कहाँ:** सब-अकाउंट → **ऐप → अकाउंटिंग** (इंटीग्रेशन कैटलॉग में भी *Lexware Office (live sync)* / *sevDesk (live sync)* के नाम से)। हर सब-अकाउंट के लिए एक प्रोग्राम।

**कनेक्ट करें:**

| प्रोग्राम | आप क्या डालते हैं | कहाँ से मिलता है |
| --- | --- | --- |
| Lexware Office (पहले lexoffice) | Public API की API कुंजी | Lexware Office → *Settings → Extensions → Public API* (जर्मन में: Einstellungen → Erweiterungen → Public API) → कुंजी बनाएँ (API एक्सेस वाला प्लान चाहिए) |
| sevDesk | API टोकन | sevDesk → *Settings → Users* (जर्मन में: Einstellungen → Benutzer) → आपका उपयोगकर्ता → *API token* |

कुंजी सील करके सहेजी जाती है (सर्वर कुंजी के साथ AES-256-GCM) और ब्राउज़र को कभी वापस नहीं भेजी जाती – पेज केवल `…abcd` दिखाता है। **कनेक्शन जाँचें** `GET /v1/profile` (Lexware) या `GET /SevUser` (sevDesk; अगर आप कोई तय नहीं करते, तो पहला उपयोगकर्ता sevDesk इनवॉइस पर संपर्क व्यक्ति बन जाता है) को कॉल करता है।

**क्या होता है:**

1. कोई इनवॉइस या क्रेडिट नोट **अंतिम रूप** पाता है (हाथ से, भुगतान पर, रद्द करने वाले इनवॉइस से, Stripe के ज़रिए, कोटेशन से) – इवेंट `invoice.finalised` उसे कतार में डाल देता है। हर दस्तावेज़ और प्रोग्राम के लिए एक जॉब: दोहराया गया इवेंट, मैन्युअल ट्रांसफ़र या बाद का कोई बदलाव कभी दूसरा जॉब नहीं बनाता।
2. **ग्राहक** प्रोग्राम में खोजा या बनाया जाता है: पहले सहेजे गए लिंक से, फिर कस्टम संपर्क फ़ील्ड के ग्राहक नंबर से (डिफ़ॉल्ट कुंजी `customer_number` – माइग्रेशन इंपोर्ट इसे भरता है), फिर ईमेल पते से, नहीं तो नए ग्राहक के रूप में (संपर्क व्यक्ति वाली कंपनी, या व्यक्ति; बिलिंग पता, ईमेल, फ़ोन, VAT ID)। Lexware में इसके बजाय *कलेक्टिव ग्राहक* इस्तेमाल किया जा सकता है।
3. **दस्तावेज़**:
   - **Lexware Office:** एक आउटगोइंग वाउचर (`POST /v1/vouchers`, टाइप `salesinvoice` / `salescreditnote`), जिसमें वाउचर नंबर के रूप में HyperLevel का नंबर, इनवॉइस, सेवा और नियत तारीख, हर टैक्स दर के लिए एक आइटम (नेट, टैक्स, दर, पोस्टिंग श्रेणी – डिफ़ॉल्ट *Income* `8f8664a8-fd86-11e1-a21f-0800200c9a66`) होते हैं, उसके बाद HyperLevel का PDF जोड़ा जाता है (`POST /v1/vouchers/{id}/files`)। Lexware वाउचर की एंट्री करता है पर दूसरा इनवॉइस जारी नहीं करता। अंतिम इनवॉइस की एंट्री घटाए गए अग्रिम इनवॉइस के बिना होती है – वे पहले ही अलग-अलग दर्ज हो चुके हैं।
   - **sevDesk:** एक इनवॉइस (`POST /Invoice/Factory/saveInvoice`) जिसमें HyperLevel का नंबर, सभी आइटम (नेट कीमतें, टैक्स दर, यूनिट), HyperLevel के टैक्स व्यवहार से तय टैक्स नियम (सामान्य कराधान → 1, निर्यात → 2, यूरोपीय संघ के भीतर आपूर्ति → 3, कर-मुक्त § 4 → 4, रिवर्स चार्ज → 5, छोटा व्यवसाय § 19 → 11; पुराना `taxType` भी साथ भेजा जाता है), इनवॉइस प्रकार `RE`/`TR`/`ER` होते हैं, फिर उसे *भेजा हुआ चिह्नित* किया जाता है (`PUT /Invoice/{id}/sendBy` के साथ `VPDF` – ईमेल से कुछ नहीं भेजा जाता)। क्रेडिट नोट और रद्द करने वाले इनवॉइस HyperLevel के नंबर के साथ sevDesk के क्रेडिट नोट बनते हैं (`POST /CreditNote/Factory/saveCreditNote`)।
4. प्रोग्राम की ID **`invoice_links`** में सहेजी जाती है (प्रोवाइडर `lexware` / `sevdesk`) – इनवॉइस की सूची में बैज दिखता है, `ghl_list_invoices` उसे लौटाता है।
5. हर दो घंटे में (और **भुगतान सिंक करें** पर) HyperLevel प्रोग्राम से **खुले लिंक किए गए इनवॉइस** पूछता है (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`)। वहाँ जो रकम HyperLevel की जानकारी से ज़्यादा आ चुकी है, वह सामान्य भुगतान मार्ग से दर्ज होती है (`recordPayment`, स्रोत `lexware` / `sevdesk`, तारीख प्रोग्राम से): इनवॉइस *भुगतान हुआ* या *आंशिक भुगतान* हो जाता है, `invoice.paid` वर्कफ़्लो शुरू करता है, बहीखाता और – अगर चालू हो – Google Ads ऑफ़लाइन कन्वर्ज़न भी चलते हैं।

**कभी दो बार नहीं:** हर दस्तावेज़ के एक जॉब के अलावा, प्रोग्राम की ID बनते ही सहेज ली जाती है (और जॉब याद रखता है कि वह कहाँ तक पहुँचा – बना, PDF जुड़ा, भेजा हुआ चिह्नित); नई कोशिश शुरू से शुरू करने के बजाय वहीं से आगे बढ़ती है। कुछ भी बनाने से पहले HyperLevel प्रोग्राम में उसी नंबर वाला दस्तावेज़ खोजता है (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) और नया बनाने के बजाय उसे लिंक कर देता है – इससे वह रन भी संभल जाता है जो “बना” और “सहेजा गया” के बीच टूट गया था। जो इनवॉइस पहले से किसी दूसरे प्रोवाइडर (जैसे Norman) से जुड़ा है, उसे छोड़ दिया जाता है।

**सीमाएँ और त्रुटियाँ:** Lexware हर कुंजी पर प्रति सेकंड दो रिक्वेस्ट की अनुमति देता है; HyperLevel किसी कुंजी की हर कॉल उसी गति से भेजता है (sevDesk: प्रति सेकंड चार)। `429` पर `Retry-After` का इंतज़ार होता है; `5xx` और टूटे कनेक्शन पर एक ही रन में इंतज़ार के साथ तीन बार कोशिश होती है; उसके बाद 1 मिनट, 5 मिनट, 15 मिनट, 1 घंटे, 3 घंटे, 6 घंटे और 12 घंटे बाद नई कोशिश होती है, फिर जॉब रुक जाता है। अस्वीकार की गई कुंजी (`401/403`) या प्रोग्राम द्वारा ठुकराया गया दस्तावेज़ (`400/406/422`) तुरंत रोक देता है। सब कुछ पेज के **लॉग** में दिखता है; रुके हुए जॉब पर **फिर कोशिश करें** होता है, और जब तक कोई जॉब विफल हो रहा है, कैटलॉग की एंट्री पीली रहती है।

**पुराने इनवॉइस:** **पुराने इनवॉइस भेजें** किसी तारीख से शुरू होने वाले अंतिम रूप दिए गए, अब तक कहीं न जुड़े इनवॉइस को कतार में डालता है (हर क्लिक पर 200)।

**विकल्प (मैपिंग):** ग्राहक का मिलान (खोजें या बनाएँ / Lexware कलेक्टिव ग्राहक), ग्राहक नंबर वाला कस्टम फ़ील्ड, क्रेडिट नोट चालू/बंद, भुगतान मिलान चालू/बंद, Lexware: PDF जोड़ना, पोस्टिंग श्रेणी; sevDesk: भेजा हुआ चिह्नित करना, संपर्क व्यक्ति (SevUser ID), यूनिट ID। *अपने आप भेजें* बंद करने से कुंजी भूले बिना सिंक रुक जाता है।

**(अभी) शामिल नहीं:** HyperLevel में दर्ज भुगतान प्रोग्राम तक नहीं जाते (उन्हें वहाँ दर्ज करें या बैंक इंपोर्ट से होने दें); प्रोग्राम में काटी गई कैश डिस्काउंट की बाकी रकम HyperLevel में खुली रहती है; प्रोग्राम में किए गए बदलाव या हटाना वापस नहीं आते; हर सब-अकाउंट के लिए एक प्रोग्राम। यह इंटीग्रेशन दोनों प्रोग्राम के सार्वजनिक API दस्तावेज़ों के अनुसार बना है और मॉक पर परखा गया है – पहले असली अकाउंट से एक इनवॉइस, एक क्रेडिट नोट और एक भुगतान जाँचें (खासकर sevDesk की ईमेल खोज `GET /CommunicationWay`, क्रेडिट नोट के फ़ील्ड और रिवर्स चार्ज / कर-मुक्त बिक्री के लिए Lexware की पोस्टिंग श्रेणियाँ)।

API (सब-अकाउंट, क्षेत्र *सेटिंग*): `GET /api/books-sync` (प्रोवाइडर, विकल्प, स्थिति, काउंटर – कुंजी नहीं), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`। कोड: `server/modules/books-sync.ts` (कतार, हुक, रूट), `server/services/books-sync-model.ts` (पेलोड, गति नियंत्रण, इंतज़ार), `server/services/books-sync-http.ts` (क्लाइंट; टेस्ट हुक `app.services.booksSyncFetch` / `booksSyncSleep`)।

<a id="openapi--api-reference"></a>
## OpenAPI और API रेफ़रेंस

- `GET /api/openapi.json` – सार्वजनिक REST API और REST हुक का OpenAPI 3.1 (डिलीवरी के लिए `webhooks` सेक्शन समेत), जैसे Postman, Insomnia, n8n या कोड जनरेटर के लिए।
- `GET /api/docs.html` – वेब पेज के रूप में रेफ़रेंस, जिसे हम खुद रेंडर करते हैं (न CDN, न स्क्रिप्ट)। `/api/docs` खुद पहले से प्रोजेक्ट दस्तावेज़ों का API है, इसीलिए `.html`।

दोनों हाथ से लिखे रूट कैटलॉग (`server/services/openapi.ts`) से बनते हैं; एक टेस्ट जाँचता है कि हर दस्तावेज़ित पथ राउटर में मौजूद है।
