[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · **العربية** · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp وMessenger وInstagram

تصل رسائل WhatsApp Business (Cloud API) وFacebook Messenger وInstagram Direct مباشرةً إلى **المحادثات**، إلى جانب البريد الإلكتروني وSMS والدردشة المباشرة. يربط كل حساب فرعي رقمه الخاص وصفحة واحدة أو [عدة صفحات مع حسابات Instagram الخاصة بها](#multiple-pages-and-instagram-accounts).

- **صندوق الوارد:** أيقونة القناة على كل محادثة وكل رسالة، وعامل تصفية لكل قناة، والصور والرسائل الصوتية ومقاطع الفيديو والمستندات داخل الرسالة نفسها، والمواقع على شكل رابط خريطة، وحالة *تم الإرسال ← تم التسليم ← تمت القراءة* (أو *فشل* مع السبب).
- **الرد:** يعرض حقل الإدخال علامات التبويب *WhatsApp* أو *Messenger* أو *Instagram*. ويبيّن الحقل ما إذا كانت نافذة الـ 24 ساعة مفتوحة. خارج النافذة يعرض WhatsApp **القوالب** المعتمدة (معاينة وتعبئة العناصر النائبة).
- **جهات الاتصال:** تتم مطابقة مرسلي WhatsApp حسب رقم الهاتف (E.164، كما في وحدة جهات الاتصال)، وتُستخدم جهات الاتصال الموجودة دون تغيير أسمائها. أما مرسلو Messenger/Instagram فتُنشأ لهم جهة اتصال باسم من ملف Meta الشخصي (بقدر ما تتيحه Meta) مع العلامة `messenger` أو `instagram`، ويحفظ التطبيق ربط PSID/IGSID بجهة الاتصال.
- **الأتمتة:** المشغّل «تم استلام رسالة» مع القناة *WhatsApp/Messenger/Instagram*؛ والإجراء **«إرسال WhatsApp»** (نص داخل نافذة الـ 24 ساعة، وإلا قالب، أو أحدهما دائمًا؛ وتعمل العناصر النائبة مثل `{{contact.first_name}}`). وتؤدي كلمة «STOP» إلى تفعيل «عدم الإزعاج».
- **API وMCP:** `POST /api/messages` مع `channel: whatsapp|messenger|instagram`، والقوالب عبر `POST /api/messages/meta`؛ وأدوات MCP هي `ghl_send_message` (كل القنوات) و`ghl_list_whatsapp_templates` و`ghl_send_whatsapp`.

المتطلب الأساسي: يجب أن يكون HyperLevel متاحًا على عنوان **https** عام (`PGHL_BASE_URL`)، وإلا تعذّر على Meta تسليم الرسائل.

<a id="1-create-the-meta-app"></a>
## 1. إنشاء تطبيق Meta

1. احرص على أن يكون لديك محفظة أعمال على [business.facebook.com](https://business.facebook.com) (وتحقّق منها لاحقًا للحصول على حدود أعلى).
2. في [developers.facebook.com](https://developers.facebook.com/apps) ← **Create app** ← حالة الاستخدام *Other* ← النوع **Business** ← اربطه بمحفظة الأعمال.
3. **App settings ← Basic:** انسخ **app secret**. يوضع في HyperLevel ضمن **الإعدادات ← القنوات ← App Secret**. بدونه لا يقبل HyperLevel أي رسائل، إذ يتم التحقق من كل عملية تسليم بالتوقيع `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. في التطبيق، **Add product ← WhatsApp**. ضمن **WhatsApp ← API Setup** أضف رقمًا خاصًا بك (أو استخدم رقم الاختبار للتجربة). يجب ألا يعمل الرقم في تطبيق WhatsApp العادي في الوقت نفسه.
2. انسخ من هناك **معرّف رقم الهاتف** (*Phone number ID*، وليس الرقم نفسه) و**معرّف حساب WhatsApp Business** (*WhatsApp Business Account ID*).
3. أنشئ **رمزًا دائمًا** (ينتهي الرمز الموجود في صفحة API بعد 24 ساعة):
   - Business settings ← **Users ← System users** ← *Add* (الدور Admin).
   - *Assign assets*: التطبيق وحساب WhatsApp (تحكم كامل).
   - *Generate new token*: اختر التطبيق، وانتهاء الصلاحية **Never**، والأذونات `whatsapp_business_messaging` و`whatsapp_business_management`.
4. في HyperLevel، **الإعدادات ← القنوات**: أدخل معرّف رقم الهاتف ومعرّف الحساب والرمز ← **حفظ** ← **اختبار الاتصال** (يعرض اسم العرض والرقم وتقييم الجودة).
5. **Webhook:** في التطبيق ضمن **WhatsApp ← Configuration ← Edit webhook** أدخل **عنوان Callback URL** (`https://<domain>/hooks/meta/<locationId>`) و**Verify Token** من HyperLevel ← *Verify and save*. ثم اشترك في حقل webhook المسمى **`messages`**.
   وبدلًا من ذلك، يضبط **«الاشتراك في Webhooks لدى Meta»** في HyperLevel عنوان Callback URL لحساب WhatsApp هذا فقط (webhook override) ويشترك التطبيق في الحساب؛ ويجب مع ذلك الاشتراك في الحقل `messages` داخل التطبيق.
6. حوّل التطبيق إلى وضع **Live**. في وضع التطوير تُرسل الرسائل إلى أرقام الاختبار المسجّلة فقط (الخطأ «not allowed to send to this number»).
7. في **WhatsApp Manager** أضف طريقة دفع وأنشئ **القوالب** (الفئة Marketing أو Utility أو Authentication). تظهر القوالب المعتمدة في HyperLevel بعد بضع دقائق (تُخزَّن القائمة مؤقتًا لمدة 5 دقائق). المدعوم: رؤوس نصية، ورؤوس صورة/فيديو/مستند (عبر رابط https)، وعناصر نائبة بالشكل `{{1}}` أو بأسماء مثل `{{vorname}}`، وأزرار الرد والهاتف والرابط.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger وInstagram Direct

1. تتبع صفحة Facebook محفظة الأعمال، ويكون حساب Instagram المهني مرتبطًا بالصفحة. في تطبيق Instagram: **Settings ← Messages and story replies ← Connected tools ← Allow access to messages**.
2. في التطبيق، **Add product ← Messenger** (ولـ Instagram أضف أيضًا **Instagram** مع *Facebook Login*).
3. **رمز الصفحة:** عيّن الصفحة كأصل لمستخدم النظام وأنشئ رمزًا (انتهاء الصلاحية *Never*) بالأذونات `pages_messaging` و`pages_manage_metadata` و`pages_show_list`، ولـ Instagram أضف `instagram_basic` و`instagram_manage_messages`.
4. أدخل في HyperLevel **معرّف الصفحة** (الصفحة ← About ← Page transparency) و**معرّف حساب Instagram** (في Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`) مع الرمز ← حفظ ← اختبار الاتصال.
5. **Webhooks:** ضمن **Messenger ← Settings ← Webhooks** (الكائن *Page*) وللكائن **Instagram**، أدخل عنوان Callback URL نفسه وVerify Token نفسه. الحقول: `messages` و`messaging_postbacks` و`message_deliveries` و`message_reads` (و`message_reactions` اختياريًا).
6. يجب أن تشترك الصفحة في التطبيق: يتولى ذلك **«الاشتراك في Webhooks لدى Meta»** في HyperLevel (`POST /<page-id>/subscribed_apps`)؛ أو استخدم بدلًا منه «Add page» في إعدادات Messenger للتطبيق.
7. لاستقبال رسائل من أي شخص، يحتاج التطبيق إلى **مراجعة التطبيق** (Advanced Access) للإذنين `pages_messaging` و`instagram_manage_messages`. وإلى ذلك الحين يعمل فقط مع الأشخاص الذين لهم دور في التطبيق.

تأتي الأسماء من ملف Meta الشخصي (`first_name/last_name` أو `name/username`). وإذا كان الإذن غير متوفر، تُسمّى جهة الاتصال «Messenger contact» أو «Instagram contact» ويمكن تغيير اسمها.

<a id="multiple-pages-and-instagram-accounts"></a>
## عدة صفحات وحسابات Instagram

يمكن للحساب الفرعي الواحد ربط **عدة صفحات Facebook** (لكل صفحة حساب Instagram مرتبط)، مثلًا صفحة لكل فرع أو علامة تجارية. ضمن **الإعدادات ← القنوات ← الصفحات وحسابات Instagram** ← *+ صفحة أخرى*: أدخل معرّف الصفحة، واختياريًا معرّف حساب Instagram، ورمز **هذه** الصفحة؛ ويقرأ *اختبار الاتصال* أسماء كل الصفحات وأسماء المستخدمين فيها، ويشترك *الاشتراك في Webhooks لدى Meta* في كل الصفحات.

- **الوارد:** تُسند كل رسالة إلى الصفحة الصحيحة عبر معرّف الصفحة أو معرّف حساب Instagram (`entry.id` في webhook)، وذلك أيضًا بين الحسابات الفرعية التي تستخدم App Secret نفسه.
- **صندوق الوارد:** عند وجود أكثر من صفحة تظهر الصفحة كقناة فرعية على الرسالة («Messenger · Branch North» و«Instagram · @brand»)، ويبيّن حقل الإدخال الصفحة التي سيخرج منها الرد.
- **الرد:** تمنح Facebook معرّفات أشخاص منفصلة (PSID/IGSID) لكل صفحة. يتذكر HyperLevel الصفحة التي كتب إليها الشخص ويرد باستخدام **رمز تلك الصفحة**. وإذا أُزيلت صفحة، لم يعد ممكنًا الرد على جهات الاتصال الخاصة بها (الخطأ «… is no longer connected»).
- **الترحيل:** أصبحت الصفحة الوحيدة السابقة تلقائيًا أول صفحة في القائمة أثناء التحديث (الترحيل `002-pages`)، وتبقى جهات الاتصال الخاصة بها مسندة إليها. وما زالت الحقول `page_id` و`page_token` و`ig_account_id` في `PUT /api/settings/meta` تعدّل هذه الصفحة الأولى.
- تختار [التقييمات من Facebook](reputation.md) إحدى الصفحات، وتردّ [التعليقات في صندوق الوارد](social-comments.md) باستخدام رمز الصفحة التي كُتب التعليق على منشورها. ويعمل [من التعليق إلى رسالة مباشرة](comment-to-dm.md) مع الصفحة الأولى.

<a id="comments-under-posts-comment-to-dm"></a>
## التعليقات على المنشورات (من التعليق إلى رسالة مباشرة)

يحمل الاتصال نفسه أيضًا [من التعليق إلى رسالة مباشرة](comment-to-dm.md): عند ظهور كلمة مفتاحية في تعليق على منشور Instagram أو Reel أو منشور Facebook، يرد HyperLevel علنًا ويرسل بشكل خاص رسالة تتضمن رابطًا. لذلك اشترك إضافةً في webhook في: Instagram `comments` والصفحة `feed` (يتولى ذلك زر *الاشتراك في التعليقات* في صفحة *من التعليق إلى رسالة مباشرة* عبر API) والأذونات `instagram_manage_comments` و`pages_manage_engagement` و`pages_read_engagement` و`pages_manage_metadata`؛ ولحسابات الآخرين يحتاج التطبيق إلى Advanced Access (مراجعة التطبيق). التفاصيل في الدليل.

<a id="one-meta-app-for-several-sub-accounts"></a>
## تطبيق Meta واحد لعدة حسابات فرعية

لا يتيح تطبيق Meta سوى عنوان Callback URL **واحد** لكل منتج. هناك طريقتان:

- **تطبيق منفصل لكل عميل:** يُدخل كل عميل عنوانه الخاص `…/hooks/meta/<locationId>`.
- **تطبيق واحد للوكالة:** أدخل **App Secret نفسه** في كل الحسابات الفرعية، واستخدم عنوان Callback URL لأي حساب فرعي منها في التطبيق. يُسند HyperLevel كل رسالة إلى الحساب الفرعي الصحيح عبر معرّف رقم الهاتف أو معرّف الصفحة أو معرّف Instagram (بين الحسابات الفرعية التي لها App Secret نفسه فقط). أما في WhatsApp فيضبط «الاشتراك في Webhooks لدى Meta» عنوانًا خاصًا لكل حساب WhatsApp على أي حال.

تُتجاهل الرسائل الموجهة إلى معرّفات لا تخص أي حساب فرعي؛ ويظهر التنبيه ضمن **الإعدادات ← القنوات**.

<a id="24-hour-window-and-costs"></a>
## نافذة الـ 24 ساعة والتكاليف

- **النافذة:** يمكنك إرسال نص حر خلال 24 ساعة فقط بعد آخر رسالة من جهة الاتصال. في WhatsApp، خارج النافذة (وللرسالة الأولى تمامًا) لا يعمل سوى **قالب معتمد**؛ أما Messenger وInstagram فلا يسمحان بأي شيء خارج النافذة (علامات الرسائل غير مدعومة هنا). يتحقق HyperLevel من ذلك قبل الإرسال ويعرض الحالة في حقل الإدخال.
- **WhatsApp مدفوع:** تحاسب Meta على القوالب حسب الفئة (Marketing وUtility وAuthentication) وبلد المستلم (كانت المحاسبة سابقًا لكل محادثة مدتها 24 ساعة، وأصبحت الآن لكل رسالة قالب). الردود داخل النافذة مجانية حاليًا. الأسعار الحالية: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). أما Messenger وInstagram فمجانيان.

<a id="what-the-app-stores"></a>
## ما يخزّنه التطبيق

- المعرّفات كنص عادي، أما **الرموز وApp Secret فمشفّرة** (AES-256-GCM بمفتاح الخادم من مجلد البيانات)؛ ولا تُعاد إلى المتصفح أبدًا. وإذا تغيّر مفتاح الخادم، وجب إدخال الرموز من جديد.
- الرسائل في جدول الرسائل العادي (`channel` = `whatsapp`/`messenger`/`instagram`)، وتُحفظ كل رسالة من Meta مرة واحدة فقط (تسلّم Meta الرسالة أكثر من مرة عند حدوث أخطاء).
- الوسائط تُحفظ كمرجع فقط: يجلب HyperLevel ملفات WhatsApp عند عرضها فقط، عبر Graph API (تحتفظ بها Meta لمدة 30 يومًا)، ومرفقات Messenger/Instagram عبر رابط CDN الخاص بـ Meta. ولا يذهب الرمز في أثناء ذلك إلا إلى خوادم Meta نفسها.
- لا تظهر الرسائل المكتوبة مباشرة في تطبيق WhatsApp Business أو Meta Business Suite أو Instagram (لا ترسلها Meta، أو ترسلها فقط على شكل «echo» يتم تجاهله).

<a id="troubleshooting"></a>
## استكشاف الأخطاء وإصلاحها

| الرسالة | السبب |
| --- | --- |
| Meta: «Callback URL could not be verified» | نُسخ Verify Token بشكل خاطئ، أو العنوان غير متاح عبر https، أو يحظر وكيل (proxy) المسار `/hooks/` |
| لا توجد رسائل واردة، «Nothing received yet» | لم يتم الاشتراك في الحقل `messages`، أو لم تشترك الصفحة، أو التطبيق في وضع التطوير |
| 401 «Invalid signature» في سجل الخادم | App Secret في HyperLevel لا يطابق التطبيق |
| «Access token invalid or expired» | استُخدم رمز قصير الأمد؛ أدخل رمزًا دائمًا لمستخدم النظام |
| «Outside the 24-hour window» | أرسل قالبًا أو انتظر حتى تكتب جهة الاتصال |
| «Recipient is not allowed as a test number» | التطبيق ما زال في وضع التطوير |
| «…to unknown ID … ignored» | تحقق من معرّف رقم الهاتف/معرّف الصفحة/معرّف Instagram في الإعدادات |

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

نقاط نهاية أخرى: `GET /api/messages/meta/status?contact_id=` (القنوات والمستلمون وحالة النافذة، و`via` = الصفحة التي يخرج منها الرد)، و`GET /api/messages/meta/media/:messageId` (ملف رسالة واردة)، و`GET/PUT/DELETE /api/settings/meta` (مع `pages`)، و`GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`)، و`PATCH/DELETE /api/settings/meta/pages/:id`، و`POST /api/settings/meta/test`، و`POST /api/settings/meta/subscribe`، و`GET /api/conversations?channel=whatsapp`. نقطة نهاية عامة: `GET/POST /hooks/meta/:locationId` (webhook الخاص بـ Meta).
