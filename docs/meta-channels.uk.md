[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · [Português](meta-channels.pt.md) · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · **Українська** · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger та Instagram

WhatsApp Business (Cloud API), Facebook Messenger та Instagram Direct потрапляють прямо в **Розмови** – поруч з email, SMS і живим чатом. Кожен субакаунт підключає власний номер і одну або [кілька сторінок з їхніми обліковими записами Instagram](#multiple-pages-and-instagram-accounts).

- **Вхідні:** піктограма каналу на кожній розмові та повідомленні, фільтр за кожним каналом, зображення, голосові повідомлення, відео й документи прямо в повідомленні, локації як посилання на карту, стан *надіслано → доставлено → читання* (або *помилка* з причиною).
- **Відповіді:** у полі введення є вкладки *WhatsApp*, *Messenger* або *Instagram*. Поле показує, чи відкрите 24-годинне вікно. Поза вікном WhatsApp пропонує схвалені **шаблони** (перегляд, заповнення змінних).
- **Контакти:** відправників WhatsApp зіставляють за номером телефону (E.164, як у модулі контактів) – наявні контакти використовуються повторно й не перейменовуються. Відправники Messenger/Instagram отримують контакт з іменем із профілю Meta (наскільки Meta його надає) та тегом `messenger` або `instagram`; застосунок запам’ятовує відповідність PSID/IGSID → контакт.
- **Автоматизації:** тригер «Повідомлення отримано» з каналом *WhatsApp/Messenger/Instagram*; дія **«Надіслати WhatsApp»** (текст у межах 24-годинного вікна, інакше шаблон – або завжди щось одне з двох; змінні на зразок `{{contact.first_name}}` працюють). «STOP» вмикає «Не турбувати».
- **API та MCP:** `POST /api/messages` з `channel: whatsapp|messenger|instagram`, шаблони через `POST /api/messages/meta`; інструменти MCP `ghl_send_message` (усі канали), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Передумова: HyperLevel доступний за публічною **https**-адресою (`PGHL_BASE_URL`), інакше Meta не зможе доставляти повідомлення.

<a id="1-create-the-meta-app"></a>
## 1. Створіть застосунок Meta

1. Майте бізнес-портфоліо на [business.facebook.com](https://business.facebook.com) (пізніше верифікуйте його, щоб отримати вищі ліміти).
2. На [developers.facebook.com](https://developers.facebook.com/apps) → **Create app** → сценарій використання *Other* → тип **Business** → пов’яжіть із бізнес-портфоліо.
3. **App settings → Basic:** скопіюйте **App Secret**. Він вводиться в HyperLevel у **Налаштування → Канали → App Secret**. Без нього HyperLevel не приймає жодних повідомлень – кожна доставка перевіряється за підписом `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. У застосунку: **Add product → WhatsApp**. У **WhatsApp → API Setup** додайте власний номер (або скористайтеся тестовим, щоб спробувати). Номер не повинен одночасно працювати у звичайному застосунку WhatsApp.
2. Там же скопіюйте **ID номера телефону** (*Phone number ID*, не сам номер) та **ID облікового запису WhatsApp Business** (*WhatsApp Business Account ID*).
3. Створіть **постійний токен** (токен на сторінці API спливає через 24 години):
   - Business settings → **Users → System users** → *Add* (роль Admin).
   - *Assign assets*: застосунок і обліковий запис WhatsApp (повний контроль).
   - *Generate new token*: виберіть застосунок, строк дії **Never**, дозволи `whatsapp_business_messaging` та `whatsapp_business_management`.
4. У HyperLevel, **Налаштування → Канали**: введіть ID номера телефону, ID облікового запису та токен → **Зберегти** → **Перевірити підключення** (показує відображуване ім’я, номер і рейтинг якості).
5. **Вебхук:** у застосунку в **WhatsApp → Configuration → Edit webhook** введіть **Callback URL** (`https://<domain>/hooks/meta/<locationId>`) і **Verify-Token** з HyperLevel → *Verify and save*. Потім підпишіться на поле вебхука **`messages`**.
   Натомість кнопка **«Підписати вебхуки в Meta»** в HyperLevel задає Callback URL лише для цього облікового запису WhatsApp (перевизначення вебхука) і підписує застосунок на обліковий запис; на поле `messages` все одно треба підписатися в застосунку.
6. Переведіть застосунок у режим **Live**. У режимі розробки повідомлення надходять лише на зареєстровані тестові номери (помилка «not allowed to send to this number»).
7. У **WhatsApp Manager** додайте спосіб оплати та створіть **шаблони** (категорія Marketing, Utility або Authentication). Схвалені шаблони з’являються в HyperLevel через кілька хвилин (список кешується на 5 хвилин). Підтримуються текстові заголовки, заголовки із зображенням/відео/документом (за https-посиланням), змінні `{{1}}` або іменовані `{{vorname}}`, а також кнопки відповіді, дзвінка та посилання.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger та Instagram Direct

1. Сторінка Facebook належить бізнес-портфоліо; професійний обліковий запис Instagram пов’язаний зі сторінкою. У застосунку Instagram: **Settings → Messages and story replies → Connected tools → Allow access to messages**.
2. У застосунку: **Add product → Messenger** (для Instagram також **Instagram** з *Facebook Login*).
3. **Токен сторінки:** призначте сторінку як актив системному користувачеві та згенеруйте токен (строк дії *Never*) з `pages_messaging`, `pages_manage_metadata`, `pages_show_list`, а для Instagram – `instagram_basic` та `instagram_manage_messages`.
4. Введіть у HyperLevel **ID сторінки** (сторінка → About → Page transparency) та **ID облікового запису Instagram** (у Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`), а також токен → Зберегти → Перевірити підключення.
5. **Вебхуки:** у **Messenger → Settings → Webhooks** (об’єкт *Page*) і для об’єкта **Instagram** введіть той самий Callback URL і той самий Verify-Token. Поля: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (за бажанням `message_reactions`).
6. Сторінка має підписати застосунок: це робить кнопка **«Підписати вебхуки в Meta»** в HyperLevel (`POST /<page-id>/subscribed_apps`); або скористайтеся «Add page» у налаштуваннях Messenger застосунку.
7. Для повідомлень від будь-яких людей застосунку потрібна **перевірка застосунку** (Advanced Access) для `pages_messaging` та `instagram_manage_messages`. До того часу він працює лише з людьми, які мають роль у застосунку.

Імена беруться з профілю Meta (`first_name/last_name` або `name/username`). Якщо дозволу бракує, контакт називається «Контакт Messenger» або «Контакт Instagram», і його можна перейменувати.

<a id="multiple-pages-and-instagram-accounts"></a>
## Кілька сторінок і облікових записів Instagram

Субакаунт може підключити **кілька сторінок Facebook** (кожну з пов’язаним обліковим записом Instagram) – наприклад, по сторінці на філію чи бренд. У **Налаштування → Канали → Сторінки та облікові записи Instagram** → *+ Ще одна сторінка*: введіть ID сторінки, за бажанням ID облікового запису Instagram і токен **цієї** сторінки; *Перевірити підключення* зчитує назви та імена користувачів усіх сторінок, а *Підписати вебхуки в Meta* підписує кожну сторінку.

- **Вхідні повідомлення:** кожне повідомлення прив’язується до потрібної сторінки за ID сторінки або ID облікового запису Instagram (`entry.id` вебхука) – також між субакаунтами з тим самим App Secret.
- **Скринька вхідних:** якщо сторінок більше однієї, сторінка відображається в повідомленні як підканал («Messenger · Філія Північ», «Instagram · @brand»), а поле введення показує, через яку сторінку піде відповідь.
- **Відповіді:** Facebook присвоює окремі ідентифікатори людей (PSID/IGSID) для кожної сторінки. HyperLevel запам’ятовує, на яку сторінку хтось написав, і відповідає з **токеном тієї сторінки**. Якщо сторінку видалено, її контактам більше не можна відповісти (помилка «… більше не підключено»).
- **Перенесення:** попередня єдина сторінка під час оновлення автоматично стала першою у списку (міграція `002-pages`), і її контакти залишаються прив’язаними до неї. Поля `page_id`, `page_token`, `ig_account_id` у `PUT /api/settings/meta` і далі редагують цю першу сторінку.
- [Відгуки з Facebook](reputation.md) вибирають одну зі сторінок, [коментарі у вхідних](social-comments.md) відповідають із токеном сторінки, під дописом якої залишено коментар. [З коментаря в особисті](comment-to-dm.md) працює з першою сторінкою.

<a id="comments-under-posts-comment-to-dm"></a>
## Коментарі під дописами (з коментаря в особисті)

Те саме підключення забезпечує й функцію [З коментаря в особисті](comment-to-dm.md): коли в коментарі під дописом Instagram, Reel чи дописом Facebook з’являється ключове слово, HyperLevel відповідає публічно та приватно надсилає повідомлення з посиланням. Для цього додатково підпишіться у вебхуку: Instagram `comments`, сторінка `feed` (кнопка *Підписатися на коментарі* на сторінці *З коментаря в особисті* робить це через API) та на дозволи `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; для чужих облікових записів застосунку потрібен Advanced Access (перевірка застосунку) – подробиці в інструкції.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Один застосунок Meta на кілька субакаунтів

Застосунок Meta має лише **один** Callback URL на продукт. Є два шляхи:

- **Окремий застосунок для кожного клієнта** – кожен вводить власний `…/hooks/meta/<locationId>`.
- **Один застосунок агенції** – введіть **той самий App Secret** у всіх субакаунтах і використайте в застосунку Callback URL будь-якого з них. HyperLevel направляє кожне повідомлення в потрібний субакаунт за ID номера телефону, ID сторінки або ID Instagram (лише між субакаунтами з тим самим App Secret). Для WhatsApp кнопка «Підписати вебхуки в Meta» все одно задає окрему адресу для кожного облікового запису WhatsApp.

Повідомлення на ідентифікатори, що не належать жодному субакаунту, ігноруються; примітка про це показується в **Налаштування → Канали**.

<a id="24-hour-window-and-costs"></a>
## 24-годинне вікно та вартість

- **Вікно:** довільний текст можна надсилати лише протягом 24 годин після останнього повідомлення контакту. У WhatsApp поза вікном (і для найпершого повідомлення) працює лише **схвалений шаблон**; Messenger та Instagram поза вікном не дозволяють нічого (теги повідомлень тут не підтримуються). HyperLevel перевіряє це перед надсиланням і показує стан у полі введення.
- **WhatsApp коштує грошей:** Meta стягує плату за шаблони залежно від категорії (Marketing, Utility, Authentication) і країни одержувача – раніше за 24-годинну розмову, тепер за кожне шаблонне повідомлення. Відповіді в межах вікна наразі безкоштовні. Актуальні ціни: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger та Instagram безкоштовні.

<a id="what-the-app-stores"></a>
## Що зберігає застосунок

- Ідентифікатори – відкритим текстом, **токени та App Secret – зашифрованими** (AES-256-GCM із ключем сервера з теки даних); вони ніколи не повертаються в браузер. Якщо ключ сервера змінити, токени доведеться ввести знову.
- Повідомлення – у звичайній таблиці повідомлень (`channel` = `whatsapp`/`messenger`/`instagram`), кожне повідомлення Meta лише один раз (у разі помилок Meta доставляє по кілька разів).
- Медіа – лише як посилання: HyperLevel отримує файли WhatsApp тільки під час перегляду, через Graph API (Meta зберігає їх 30 днів), а вкладення Messenger/Instagram – за CDN-посиланням Meta. Токен при цьому надсилається лише на власні сервери Meta.
- Повідомлення, написані безпосередньо в застосунку WhatsApp Business, Meta Business Suite чи Instagram, не з’являються (Meta їх не надсилає або надсилає лише як «echo», яке ігнорується).

<a id="troubleshooting"></a>
## Усунення несправностей

| Повідомлення | Причина |
| --- | --- |
| Meta: “Callback URL could not be verified” | Неправильно скопійовано Verify-Token, адреса недоступна через https або проксі блокує `/hooks/` |
| Немає вхідних повідомлень, «Ще нічого не отримано» | Не підписано поле `messages`, не підписано сторінку, застосунок у режимі розробки |
| 401 “Invalid signature” у журналі сервера | App Secret у HyperLevel не відповідає застосунку |
| «Токен доступу недійсний або прострочений» | Використано короткочасний токен – введіть постійний токен системного користувача |
| «Поза 24-годинним вікном» | Надішліть шаблон або зачекайте, доки контакт напише |
| «Одержувач не дозволений як тестовий номер» | Застосунок досі в режимі розробки |
| «…на невідомий ID … проігноровано» | Перевірте ID номера телефону / ID сторінки / ID Instagram у налаштуваннях |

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

Інші кінцеві точки: `GET /api/messages/meta/status?contact_id=` (канали, одержувачі, стан вікна, `via` = сторінка відповіді), `GET /api/messages/meta/media/:messageId` (файл вхідного повідомлення), `GET/PUT/DELETE /api/settings/meta` (з `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Публічні: `GET/POST /hooks/meta/:locationId` (вебхук Meta).
