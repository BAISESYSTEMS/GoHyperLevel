[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · **العربية** · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# عمليات التكامل: Zapier وMake وn8n وREST hooks وwebhooks الواردة ونقل البيانات من HubSpot وLexware Office/sevDesk

كل ما يعرفه مستخدمو HubSpot من «Apps & integrations»، لكن على خادمك الخاص ودون سوق تطبيقات. نظرة عامة مع الحالة المباشرة:

- **الوكالة ← عمليات التكامل ← الكتالوج**: جميع عمليات التكامل المدمجة (Stripe وTwilio وMeta/WhatsApp وGoogle/Microsoft وملف Google وTodoist وPostiz وOpenShorts (استوديو الفيديو) وNorman وSupabase وAnthropic وحسابات الإعلانات وSMTP/IMAP وMCP) إضافةً إلى Zapier وMake وn8n وREST hooks وwebhooks الواردة وعمليات نقل البيانات من HubSpot/GHL، مع البحث والفئات والحالة (تم الإعداد / غير مكتمل / مفتوح / جاهز للاستخدام) والتعليمات. وبالنسبة إلى عمليات التكامل الخاصة بكل حساب فرعي يظهر «تم إعداد x من y حسابًا فرعيًا». أما بطاقات الإعدادات السابقة فتجدها ضمن **الإعداد**. وتضيف الوحدات إدخالاتها الخاصة، بما فيها فحص الحالة، عبر `app.services.catalogExtra` (مثلًا استوديو الفيديو).
- **الحساب الفرعي ← التطبيقات**: الكتالوج نفسه للحساب الفرعي الحالي. ولا يرى العملاء الذين يسجّلون الدخول إعدادات الوكالة إلا بصيغة «تم الإعداد من قِبل الوكالة». وتحت عمليات التكامل المدمجة تظهر التطبيقات المطابقة من **Composio** (أكثر من 250 تطبيقًا مع تسجيل دخول مُدار)، إضافةً إلى علامات التبويب *تطبيقات Composio* و*أحداث التطبيقات* و*الذكاء الاصطناعي وMCP* و*اتصالات مباشرة* (Slack/Discord وNotion وGoogle Sheets) – راجع [docs/connectors.md](connectors.md).

تأتي الحالة من نقاط نهاية الحالة الموجودة أصلًا (`GET /api/stripe` و`/api/telephony/settings` و`/api/settings/meta` و`/api/ai/settings` و`/api/ads/accounts` و`/api/agency/todoist` وغيرها) – ولا يُستدعى أي API خارجي. واجهة API: `GET /api/integrations/catalog` (الحساب الفرعي)، `GET /api/agency/integrations/catalog` (للمشرفين فقط).

## REST hooks

مشغّلات فورية لأدوات الأتمتة وفق نمط REST hook (كما هو معتاد في Zapier): تسجّل الأداة عنوانًا مستهدفًا لمشغّل معيّن، ويرسل HyperLevel كل حدث مطابق إلى هذا العنوان عبر `POST`.

| نقطة النهاية | الغرض |
| --- | --- |
| `GET /api/hooks/me` | اختبار الاتصال (اسم الحساب الفرعي ومعرّفه) |
| `GET /api/hooks/triggers` | المشغّلات مع عوامل التصفية |
| `GET /api/hooks/triggers/:key/sample` | بيانات نموذجية: آخر ثلاثة أحداث حقيقية خلال آخر 30 يومًا، وإلا قالب (يؤدي حذف جهة اتصال وفق DSGVO إلى إزالة نماذجها وعمليات التسليم الخاصة بها) |
| `POST /api/hooks` | الاشتراك: `{target_url, event, filters?, source?, label?}` (وتعمل أيضًا `hookUrl`/`url`/`targetUrl`) ← اشتراك مع `id` و`secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | عرض القائمة، وإيقاف الاشتراك مؤقتًا أو استئنافه (`{status: active\|paused}`)، وتغيير عوامل التصفية، وإلغاء الاشتراك |
| `POST /api/hooks/:id/test` | تسليم نموذج فورًا |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | سجل التسليم (30 يومًا)، والتفاصيل مع الحمولة والاستجابة، وإعادة الإرسال |

**المشغّلات** (`event`): `contact.created` و`contact.updated` و`contact.tagged` (عامل التصفية `tag`) و`opportunity.created` (`pipeline_id`) و`opportunity.stage_changed` (`pipeline_id` و`stage_id`) و`opportunity.won` و`opportunity.lost` (`pipeline_id`) و`form.submitted` (`form_id`) و`appointment.booked` و`appointment.cancelled` (`calendar_id`) و`invoice.paid` و`product.purchased` (`product_id`) و`task.completed` و`message.inbound` (`channel`) و`call.missed` و`review.received` (الخاصة والخاصة بـ Google و[المنصات الأخرى](reputation.md) – الحقل `source`) و`any` (جميع الأحداث، ويمكن اختياريًا `events: [...]`).

**الحمولة**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – قيمة `id` واحدة لكل حدث (لإزالة التكرار)، و`contact` هي جهة الاتصال كاملة، و`data` هي البيانات الخام (مثل `data.opportunity` و`data.appointment` و`data.invoice`).

**التسليم**: الترويسة `x-pghl-signature = sha256(secret + body)` (كما في webhooks الصادرة)، إضافةً إلى `x-pghl-event` و`x-pghl-delivery` و`x-pghl-hook` و`x-pghl-attempt`. الرمز 2xx يعني تم التسليم. تتم إعادة المحاولة عند أخطاء الشبكة وانتهاء المهلة (10 ثوانٍ) والرموز 408 و429 و5xx: بعد دقيقة واحدة، ثم 5 دقائق، ثم 30 دقيقة، ثم ساعتين، ثم 6 ساعات (6 محاولات كحد أقصى). أما رموز 4xx الأخرى فنهائية. إذا تكرر الرمز **410 Gone** ثلاث مرات متتالية، يُعطَّل الاشتراك (أعد تفعيله من القائمة). ويتم حظر الأهداف الموجودة في الشبكات الداخلية.

**الإجراءات** (`POST /api/hooks/actions/<action>`، وتُنفَّذ داخليًا عبر واجهة REST API العادية بالأذونات والفحوصات والسجل نفسها): `create_contact` و`update_contact` (بحسب `contact_id`/`email`/`phone`، و`new_email`) و`add_tag` و`remove_tag` و`create_opportunity` (المسار والمرحلة بحسب المعرّف **أو الاسم**) و`move_stage` و`create_task` و`add_note` و`send_message` و`create_invoice_draft` (`items: [{name, qty, price}]` باليورو بالصافي أو `price_cents`). وإذا لم تكن جهة الاتصال معروفة بالبريد الإلكتروني/الهاتف، فإن `add_tag` و`create_opportunity` و`create_task` و`add_note` و`send_message` و`create_invoice_draft` تنشئها. **عمليات البحث**: `GET /api/hooks/search/contacts?email|phone|q|id` و`GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (10 نتائج كحد أقصى لكل منهما).

تسجيل الدخول: مفتاح الحساب الفرعي (`pghl_…`، الإعدادات ← API وWebhooks) أو مفتاح الوكالة (`pghla_…`) مع `x-location-id`. وفي الواجهة تعرض **الإعدادات ← API وWebhooks** الاشتراكات (المصدر Zapier/Make/n8n/API والحالة وآخر استجابة) وسجل التسليم.

## Zapier

يوجد تطبيق خاص جاهز في المستودع: `integrations/zapier/` (Zapier Platform CLI). وأنت من يقرر بنفسك ما إذا كنت ستحمّله:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

الاتصال في Zapier: العنوان (مثلًا `https://crm.example.com`) ومفتاح API، ومع مفاتيح الوكالة معرّف الحساب الفرعي. المتضمَّن: جميع المشغّلات الـ 17 كمشغّلات فورية، والإجراءات العشرة، و«Find contact (or create)» و«Find opportunity»، وقوائم منسدلة لمسارات المبيعات والمراحل والعلامات والنماذج والتقاويم والمنتجات. التفاصيل: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

تطبيق مخصص بصيغة JSON في `integrations/make/` (الأساس والاتصال وwebhook مخصص مع الربط وإلغاء الربط ومشغّل فوري وإجراءات وعمليات بحث وRPC). أنشئه في Make ضمن **Custom Apps** والصق الأقسام: [integrations/make/README.md](../integrations/make/README.md).

## n8n

قوالب قابلة للاستيراد في `integrations/n8n/` (عقد webhook وطلب HTTP والمشغّل اليدوي فقط): إنشاء اشتراك، واستقبال الأحداث، ونموذج ← صفقة، وصفقة رابحة ← مسودة فاتورة، وعميل محتمل من الخارج، ومكالمة فائتة ← معاودة الاتصال. الوصول في n8n: مصادقة بالترويسة «HyperLevel API» مع `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhooks الواردة

مشغّل سير العمل **«تم استلام Webhook (مع مطابقة الحقول)»** (`webhook.received`) – للأدوات التي لا تستطيع سوى «إرسال webhook إلى عنوان» (المتاجر وTypeform وCalendly ومواقعك الخاصة):

- يحصل كل سير عمل يستخدم هذا المشغّل على عنوان سري `https://<domain>/hooks/in/<token>` (انسخه من المشغّل، و«عنوان جديد» يُبطل العنوان القديم).
- تُحفظ آخر خمسة طلبات بوصفها **بيانات اختبار** (30 يومًا كحد أقصى)، ويعرض «انتظار بيانات الاختبار» الطلبات الجديدة فورًا. في **وضع الاختبار** يُحفظ الطلب فقط ولا يبدأ سير العمل. وإذا لم يكن سير العمل نشطًا، يردّ العنوان بالرمز 409 (وتُحفظ بيانات الاختبار مع ذلك). ويؤدي حذف جهة اتصال وفق DSGVO إلى إزالة بيانات الاختبار التي تحتوي على بريدها الإلكتروني أو رقم هاتفها.
- **مطابقة الحقول**: المسار داخل JSON (`customer.email` و`items.0.sku` و`order[0].id`) ← حقل جهة الاتصال أو حقل مخصص (`custom.<key>`) أو العلامات أو «عدم الإزعاج»؛ وتقترح «مطابقة تلقائية» الحقول بحسب الاسم، وتعرض «معاينة» النتيجة دون حفظ. وبدون مطابقة تُقرأ `email` و`phone` و`first_name` و`last_name` و`name` و`company` … و`tags` مباشرة (أو من `contact`). إضافةً إلى علامات ثابتة لكل سير عمل.
- تُنشأ جهة الاتصال أو تُدمج بحسب البريد الإلكتروني/الهاتف، ثم يبدأ سير العمل؛ ويكون JSON كاملًا متاحًا داخل سير العمل بصيغة `{{webhook.…}}`.
- **توقيع اختياري**: «اشتراط التوقيع» ينشئ سرًّا (يظهر مرة واحدة ويُخزَّن مشفّرًا). عندها يجب أن يحمل كل طلب `X-Signature-256: sha256=<HMAC-SHA256 of the raw body, hex>` (وكذلك `X-Hub-Signature-256` و`X-Pghl-Hmac`، ويصلح Base64 أيضًا) – وإلا فالرمز 401.
- **الحد** لكل عنوان: افتراضيًا 60 طلبًا في الدقيقة (من 1 إلى 600)، وما زاد على ذلك يُرفض بالرمز 429.
- **إعادة المحاولة**: إذا أرسل المرسل معرّف تسليم (`webhook-id` أو `svix-id` أو `Idempotency-Key` أو `X-Webhook-Id` أو `X-Delivery-Id` أو `X-GitHub-Delivery` أو `X-Shopify-Webhook-Id` …)، فإن التسليم نفسه يبدأ سير العمل مرة واحدة فقط (لمدة 7 أيام)؛ وتحصل إعادة المحاولة على `{ok: true, duplicate: true}`. وبدون معرّف يُحتسب كل طلب.

واجهة API (تسجيل الدخول أو المفتاح): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`) و`POST …/secret` (`{enabled: false}` يوقفه) و`POST …/rotate` و`POST …/preview` (`{capture_id?, payload?, mapping?}`) و`DELETE …/captures`. أما المشغّل الكلاسيكي «Webhook وارد» (`/hooks/workflow/:id?key=`) فيتعرّف على إعادة المحاولة بمعرّفات التسليم نفسها ويرفض بالرمز 400 الطلبات التي لا تحتوي على بريد إلكتروني أو هاتف أو اسم (كانت تُنشأ بخلاف ذلك جهات اتصال فارغة).

<a id="hubspot-import"></a>
## الاستيراد من HubSpot

**الإعدادات ← استيراد ← نقل البيانات من HubSpot** ينقل حساب HubSpot إلى الحساب الفرعي الحالي.

1. في HubSpot: Settings → Integrations → **Private Apps** → «Create a private app». النطاقات (للقراءة): `crm.objects.contacts.read` و`crm.objects.companies.read` و`crm.objects.deals.read` و`crm.objects.owners.read` و`crm.schemas.contacts.read` و`crm.lists.read` و`tickets` و`sales-email-read`.
2. أدخل الرمز (`pat-…`) – يجري التحقق منه (`/account-info/v3/details`) ويُخزَّن **مشفّرًا** ولا يُعرض مرة أخرى؛ و«إلغاء الربط» يحذفه.
3. اختر الأجزاء ونفّذ **تشغيلًا تجريبيًا**: العدد لكل مجال في HubSpot، وما تم استيراده سابقًا، وما هو جديد.
4. **بدء الاستيراد**: يعمل في الخلفية مع التقدم لكل خطوة وسجل؛ و«إيقاف مؤقت» و«استئناف» (وكذلك بعد الأخطاء أو إعادة تشغيل الخادم – فيتابع من الموضع المحفوظ).

| HubSpot | HyperLevel |
| --- | --- |
| Owner | المستخدم الذي له البريد الإلكتروني نفسه (لحقل «المسؤول» في جهات الاتصال والصفقات والمهام)؛ وعند عدم وجود تطابق: ملاحظة في السجل |
| Contact properties | حقول مخصصة (كل ما أنشأته بنفسك، إضافةً إلى المسمى الوظيفي ومرحلة دورة الحياة وحالة العميل المحتمل والقطاع والولاية ورقم الجوال)؛ وتُنقل قيم الاختيار نصًّا عاديًا |
| Contacts | جهات الاتصال (الاسم والبريد الإلكتروني والهاتف/الجوال والشركة والعنوان وموقع الويب وتاريخ الميلاد وتاريخ الإنشاء والمصدر «HubSpot»)؛ وتُدمج جهات الاتصال الموجودة التي لها البريد الإلكتروني نفسه |
| Companies | وحدة الشركات إن كانت مثبّتة (`app.services.companies`)، وإلا فاسم الشركة في حقل جهة الاتصال «الشركة» |
| Deal pipelines + stages | مسارات مبيعات بالمراحل نفسها (وتبقى مراحلك الخاصة المضافة لاحقًا) |
| Deals | الفرص (القيمة والمرحلة والرابحة/الخاسرة بحسب المرحلة والمسؤول)؛ وتُحتسب الصفقات التي بلا جهة اتصال وتُتخطّى |
| Notes | ملاحظات على جهة الاتصال (HTML ← نص، بالتاريخ الأصلي) |
| Tasks | المهام (مكتملة/مفتوحة وتاريخ الاستحقاق والمسؤول) |
| Calls, e-mails, meetings | أنشطة في الخط الزمني لجهة الاتصال (`hubspot.call` وغيرها، بالتاريخ الأصلي) |
| Tickets | وحدة مكتب المساعدة إن كانت مثبّتة (`app.services.ticketsImport`)، وإلا تُتخطّى مع ملاحظة |
| Contact lists | علامات باسم القائمة |

يمكن تشغيله أكثر من مرة: يُحفظ كل معرّف من HubSpot (`hubspot_ids`)، وتحدّث المرة الثانية بدل أن تكرّر. ولا تُطلق جهات الاتصال المستوردة أي سير عمل أو webhooks. حدود HubSpot: توقف قصير بين الاستدعاءات؛ وعند الرمز 429 يُنتظر `Retry-After` (وإلا ثانية، ثم ثانيتان، ثم 4 ثوانٍ … حتى 30 ثانية، بحد أقصى 6 محاولات)، وكذلك عند 5xx؛ وبعد ذلك يتوقف التشغيل ويمكن استئنافه. وإذا كان النطاق المطلوب لجزء ما غير متوفر (403)، يُتخطّى ذلك الجزء مع ملاحظة.

واجهة API (عند تسجيل الدخول إلى الواجهة فقط): `GET /api/import/hubspot` (الاتصال بدون الرمز والأجزاء وآخر تشغيل تجريبي وآخر استيراد) و`PUT/DELETE /api/import/hubspot/connection` `{token}` و`POST /api/import/hubspot/dry-run` `{parts}` و`POST /api/import/hubspot/start` `{parts}` (الأجزاء: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`) و`GET /api/import/hubspot/jobs[/:id]` و`POST /api/import/hubspot/jobs/:id/pause|resume`.

**لوحدات الشركات ومكتب المساعدة** (نقطة ربط ليستخدمها الاستيراد): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (أو بدلًا من ذلك `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) و`app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office وsevDesk: المزامنة المباشرة

يُصدر HyperLevel الفاتورة – بترقيم متسلسل دون فجوات ومستند نهائي وPDF وXRechnung – ويحصل برنامج المحاسبة لديك تلقائيًا على نسخة منها. كان المتاح سابقًا استيراد [نقل البيانات](umzug.md) لمرة واحدة والربط اليدوي (`ghl_link_invoice`) فقط.

**أين:** الحساب الفرعي ← **التطبيقات ← المحاسبة** (وكذلك في كتالوج عمليات التكامل بالاسمين *Lexware Office (live sync)* / *sevDesk (live sync)*). برنامج واحد لكل حساب فرعي.

**الربط:**

| البرنامج | ما تدخله | من أين تحصل عليه |
| --- | --- | --- |
| Lexware Office (لقبه السابق lexoffice) | مفتاح API الخاص بـ Public API | Lexware Office ← *Settings → Extensions → Public API* (بالألمانية: Einstellungen → Erweiterungen → Public API) ← أنشئ مفتاحًا (يلزم اشتراك يتيح الوصول إلى API) |
| sevDesk | رمز API | sevDesk ← *Settings → Users* (بالألمانية: Einstellungen → Benutzer) ← مستخدمك ← *API token* |

يُخزَّن المفتاح مختومًا (AES-256-GCM بمفتاح الخادم) ولا يُعاد إلى المتصفح أبدًا – وتعرض الصفحة `…abcd` فقط. يستدعي **اختبار الاتصال** الأمر `GET /v1/profile` (Lexware) أو `GET /SevUser` (sevDesk؛ ويصبح أول مستخدم هو جهة الاتصال في فواتير sevDesk إذا لم تحدد واحدة).

**ما الذي يحدث:**

1. **تُقفَل** فاتورة أو إشعار دائن (يدويًا، أو عند الدفع، أو بفاتورة إلغاء، أو عبر Stripe، أو من عرض سعر) – فيضعه الحدث `invoice.finalised` في قائمة الانتظار. مهمة واحدة لكل مستند وبرنامج: لا يؤدي حدث مكرر أو نقل يدوي أو تغيير لاحق إلى إنشاء مهمة ثانية.
2. يُعثر على **العميل** في البرنامج أو يُنشأ: أولًا عبر الربط المخزَّن، ثم عبر رقم العميل من حقل مخصص لجهة الاتصال (المفتاح الافتراضي `customer_number` – ويملؤه استيراد نقل البيانات)، ثم عبر عنوان البريد الإلكتروني، وإلا يُنشأ عميلًا جديدًا (شركة مع جهة اتصال، أو شخص؛ وعنوان الفوترة والبريد الإلكتروني والهاتف ورقم ضريبة القيمة المضافة). وفي Lexware يمكن استخدام *العميل الجامع* بدلًا من ذلك.
3. **المستند**:
   - **Lexware Office:** إيصال صادر (`POST /v1/vouchers`، النوع `salesinvoice` / `salescreditnote`) برقم HyperLevel بوصفه رقم الإيصال، مع تاريخ الفاتورة والخدمة والاستحقاق، وبند واحد لكل نسبة ضريبة (الصافي والضريبة والنسبة وفئة القيد – الافتراضية *الإيرادات* `8f8664a8-fd86-11e1-a21f-0800200c9a66`)، ثم يُرفق ملف PDF الخاص بـ HyperLevel (`POST /v1/vouchers/{id}/files`). يسجّل Lexware الإيصال ولا يُصدر فاتورة ثانية. وتُسجَّل الفاتورة النهائية دون فواتير الدفعات المقدمة المخصومة – لأنها سُجّلت كلٌّ على حدة من قبل.
   - **sevDesk:** فاتورة (`POST /Invoice/Factory/saveInvoice`) برقم HyperLevel وجميع البنود (الأسعار الصافية ونسبة الضريبة والوحدة) وقاعدة الضريبة المأخوذة من المعاملة الضريبية في HyperLevel (الخضوع العادي للضريبة ← 1، التصدير ← 2، التوريد داخل الاتحاد ← 3، معفى من الضريبة وفق § 4 ← 4، الاحتساب العكسي ← 5، المنشآت الصغيرة وفق § 19 ← 11؛ ويُرسل معها `taxType` الأقدم)، ونوع الفاتورة `RE`/`TR`/`ER`، ثم **تُعلَّم كمرسلة** (`PUT /Invoice/{id}/sendBy` مع `VPDF` – دون إرسال أي بريد إلكتروني). وتصبح الإشعارات الدائنة وفواتير الإلغاء إشعارات دائنة في sevDesk (`POST /CreditNote/Factory/saveCreditNote`) برقم HyperLevel.
4. يُخزَّن المعرّف في البرنامج داخل **`invoice_links`** (المزوّد `lexware` / `sevdesk`) – وتعرض قائمة الفواتير الشارة، ويعيده `ghl_list_invoices`.
5. كل ساعتين (وعند **مزامنة الدفعات**) يسأل HyperLevel البرنامج عن **الفواتير المرتبطة غير المسددة** (Lexware `GET /v1/payments/{id}`، وsevDesk `GET /Invoice/{id}`). وما ورد هناك زيادةً على ما يعرفه HyperLevel يُسجَّل عبر مسار الدفع المعتاد (`recordPayment`، المصدر `lexware` / `sevdesk`، والتاريخ من البرنامج): تصبح الفاتورة *مدفوعة* أو *مدفوعة جزئيًا*، ويبدأ `invoice.paid` سير العمل، وكذلك القيد المحاسبي – وتحويل Google Ads دون اتصال إن كان مفعّلًا.

**لا مرتين أبدًا:** إضافةً إلى المهمة الواحدة لكل مستند، يُخزَّن المعرّف في البرنامج بمجرد وجوده (وتتذكر المهمة المرحلة التي وصلت إليها – أُنشئ، أُرفق PDF، عُلِّم كمرسل)؛ وتتابع المحاولة الجديدة من هناك بدل البدء من جديد. وقبل إنشاء أي شيء، يبحث HyperLevel في البرنامج عن مستند يحمل الرقم نفسه (`GET /v1/vouchers?voucherNumber=` و`GET /Invoice?invoiceNumber=`) ويربطه بدل ذلك – ويشمل هذا أيضًا تشغيلًا انقطع بين «أُنشئ» و«خُزِّن». وتُتخطّى الفاتورة المرتبطة أصلًا بمزوّد آخر (مثل Norman).

**الحدود والأخطاء:** يسمح Lexware بطلبين في الثانية لكل مفتاح؛ ويضبط HyperLevel وتيرة كل استدعاء لمفتاح ما وفق ذلك (sevDesk: أربعة في الثانية). وعند `429` يُنتظر `Retry-After`؛ وتُعاد محاولة `5xx` والاتصالات المنقطعة ثلاث مرات مع انتظار داخل التشغيل الواحد؛ وبعد ذلك تأتي محاولة جديدة بعد دقيقة واحدة، ثم 5 دقائق، ثم 15 دقيقة، ثم ساعة، ثم 3 ساعات، ثم 6 ساعات، ثم 12 ساعة، وبعدها تتوقف المهمة. أما المفتاح المرفوض (`401/403`) أو المستند الذي يرفضه البرنامج (`400/406/422`) فيوقف المهمة فورًا. ويُسجَّل كل شيء في **السجل** على الصفحة؛ وللمهام المتوقفة **إعادة المحاولة**، ويتحول إدخال الكتالوج إلى الأصفر ما دامت هناك مهمة فاشلة.

**الفواتير الأقدم:** يضع **نقل الفواتير الأقدم** في قائمة الانتظار الفواتير المقفلة منذ تاريخ معيّن وغير المرتبطة بأي مكان بعد (200 لكل نقرة).

**الخيارات (المطابقة):** مطابقة العملاء (العثور أو الإنشاء / العميل الجامع في Lexware)، والحقل المخصص لرقم العميل، وتشغيل/إيقاف الإشعارات الدائنة، وتشغيل/إيقاف مطابقة المدفوعات، وفي Lexware: إرفاق PDF وفئة القيد؛ وفي sevDesk: التعليم كمرسل وجهة الاتصال (معرّف SevUser) ومعرّف الوحدة. ويؤدي إيقاف *النقل التلقائي* إلى إيقاف المزامنة مؤقتًا دون نسيان المفتاح.

**غير متضمَّن (بعد):** لا تذهب المدفوعات المسجّلة في HyperLevel إلى البرنامج (سجّلها هناك أو دع استيراد البنك يفعل ذلك)؛ والخصم النقدي المخصوم في البرنامج يترك الباقي مفتوحًا في HyperLevel؛ ولا تعود التعديلات أو عمليات الحذف التي تجري في البرنامج؛ وبرنامج واحد لكل حساب فرعي. يتبع التكامل وثائق API العامة لكلا البرنامجين ويُختبر مقابل نماذج محاكاة – فتحقق أولًا من فاتورة واحدة وإشعار دائن واحد ودفعة واحدة بحساب حقيقي (خصوصًا البحث بالبريد الإلكتروني في sevDesk `GET /CommunicationWay` وحقول الإشعار الدائن وفئات القيد في Lexware للاحتساب العكسي / المبيعات المعفاة من الضريبة).

واجهة API (الحساب الفرعي، المجال *الإعدادات*): `GET /api/books-sync` (المزوّد والخيارات والحالة والعدّادات – دون المفتاح) و`PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}` و`DELETE /api/books-sync` و`POST /api/books-sync/test` و`GET /api/books-sync/jobs?status=` و`GET /api/books-sync/log` و`POST /api/books-sync/jobs/:id/retry` و`POST /api/books-sync/invoices/:id/push` و`POST /api/books-sync/backfill` `{since: YYYY-MM-DD}` و`POST /api/books-sync/pull`. الشيفرة: `server/modules/books-sync.ts` (قائمة الانتظار والنقاط والمسارات) و`server/services/books-sync-model.ts` (الحمولات ووتيرة الطلبات وفترات الانتظار) و`server/services/books-sync-http.ts` (العملاء؛ ونقاط الاختبار `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI ومرجع API

- `GET /api/openapi.json` – OpenAPI 3.1 لواجهة REST API العامة وREST hooks (بما في ذلك قسم `webhooks` لعمليات التسليم)، مثلًا لـ Postman وInsomnia وn8n أو لمولّدات الشيفرة.
- `GET /api/docs.html` – المرجع كصفحة ويب، نعرضها بأنفسنا (دون CDN ودون سكربت). أما `/api/docs` نفسه فهو أصلًا واجهة مستندات المشاريع، ولذلك الامتداد `.html`.

كلاهما يُولَّد من كتالوج مسارات مكتوب يدويًا (`server/services/openapi.ts`)؛ ويتحقق اختبار من أن كل مسار موثَّق موجود في الموجّه.
