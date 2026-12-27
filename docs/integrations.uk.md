[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · [Português](integrations.pt.md) · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · **Українська** · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Інтеграції: Zapier, Make, n8n, REST hooks, вхідні вебхуки, перенесення з HubSpot, Lexware Office/sevDesk

Усе, що користувачі HubSpot знають як «Apps & integrations», – на власному сервері, без маркетплейсу. Огляд із поточним станом:

- **Агенція → Інтеграції → Каталог**: усі вбудовані інтеграції (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, профіль Google, Todoist, Postiz, OpenShorts (відеостудія), Norman, Supabase, Anthropic, рекламні кабінети, SMTP/IMAP, MCP), а також Zapier, Make, n8n, REST hooks, вхідні вебхуки та перенесення з HubSpot/GHL – з пошуком, категоріями, станом (налаштовано / неповне / відкрите / готове до використання) та інструкціями. Для інтеграцій на рівні субакаунтів показано «налаштовано x з y субакаунтів». Колишні картки налаштувань тепер під **Налаштування**. Модулі додають власні записи, зокрема з перевіркою стану, через `app.services.catalogExtra` (наприклад, відеостудія).
- **Субакаунт → Застосунки**: той самий каталог для поточного субакаунта. Клієнтські входи бачать налаштування агенції лише як «Налаштовано агенцією». Під вбудованими інтеграціями з’являються відповідні застосунки з **Composio** (понад 250 застосунків із керованим входом), а також вкладки *Застосунки Composio*, *Події застосунків*, *ШІ та MCP* і *Прямі підключення* (Slack/Discord, Notion, Google Sheets) – див. [docs/connectors.md](connectors.md).

Стан береться з наявних кінцевих точок стану (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) – жоден зовнішній API не викликається. API: `GET /api/integrations/catalog` (субакаунт), `GET /api/agency/integrations/catalog` (лише адміністратори).

## REST hooks

Миттєві тригери для інструментів автоматизації за шаблоном REST hook (як це заведено в Zapier): інструмент реєструє цільовий URL для тригера, а HyperLevel надсилає туди кожну відповідну подію запитом `POST`.

| Кінцева точка | Призначення |
| --- | --- |
| `GET /api/hooks/me` | Перевірити підключення (назва/ID субакаунта) |
| `GET /api/hooks/triggers` | Тригери з фільтрами |
| `GET /api/hooks/triggers/:key/sample` | Зразки даних: три останні реальні події за останні 30 днів, інакше шаблон (стирання контакту за GDPR видаляє його зразки та доставки) |
| `POST /api/hooks` | Підписатися: `{target_url, event, filters?, source?, label?}` (також працюють `hookUrl`/`url`/`targetUrl`) → підписка з `id` і `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Список, призупинення/продовження (`{status: active\|paused}`), зміна фільтрів, відписка |
| `POST /api/hooks/:id/test` | Одразу доставити зразок |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Журнал доставок (30 днів), подробиці з payload/відповіддю, повторне надсилання |

**Тригери** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (фільтр `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (власні відгуки, Google та [інші платформи](reputation.md) – поле `source`), `any` (усі події, за бажанням `events: [...]`).

**Payload**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – `id` однаковий для кожної події (для усунення дублікатів), `contact` – повний контакт, `data` – необроблені дані (наприклад, `data.opportunity`, `data.appointment`, `data.invoice`).

**Доставка**: заголовок `x-pghl-signature = sha256(secret + body)` (як у вихідних вебхуків), а також `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = доставлено. Мережеві помилки, тайм-аути (10 с), 408, 429 і 5xx повторюються: через 1 хв, 5 хв, 30 хв, 2 год і 6 год (щонайбільше 6 спроб). Інші 4xx остаточні. **410 Gone** тричі поспіль → підписку вимкнено (увімкніть її знову у списку). Цілі у внутрішніх мережах блокуються.

**Дії** (`POST /api/hooks/actions/<action>`, виконуються всередині через звичайний REST API з тими самими дозволами, перевірками та журналом): `create_contact`, `update_contact` (за `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (воронка/етап за ID **або назвою**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` у євро без податку або `price_cents`). Якщо контакт із таким email чи телефоном невідомий, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` і `create_invoice_draft` створюють його. **Пошук**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (щонайбільше по 10).

Вхід: ключ субакаунта (`pghl_…`, Налаштування → API і вебхуки) або ключ агенції (`pghla_…`) разом з `x-location-id`. В інтерфейсі **Налаштування → API і вебхуки** показує підписки (джерело Zapier/Make/n8n/API, стан, остання відповідь) і журнал доставок.

## Zapier

Готовий приватний застосунок є в репозиторії: `integrations/zapier/` (Zapier Platform CLI). Чи завантажувати його, вирішуєте ви:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Підключення в Zapier: адреса (наприклад, `https://crm.example.com`), ключ API, а для ключів агенції – ID субакаунта. Включено: усі 17 тригерів як миттєві тригери, 10 дій, «Знайти контакт (або створити)», «Знайти угоду» та випадні списки для воронок, етапів, тегів, форм, календарів, товарів. Подробиці: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Власний застосунок у форматі JSON у `integrations/make/` (base, connection, виділений вебхук з attach/detach, миттєвий тригер, дії, пошуки, RPC). Створіть його в Make у розділі **Custom Apps** і вставте секції: [integrations/make/README.md](../integrations/make/README.md).

## n8n

Шаблони для імпорту в `integrations/n8n/` (лише вузли вебхука, HTTP-запиту та ручного запуску): створення підписки, отримання подій, форма → угода, виграна угода → чернетка рахунку, лід іззовні, пропущений дзвінок → передзвонити. Доступ у n8n: автентифікація заголовком «HyperLevel API» з `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Вхідні вебхуки

Тригер сценарію **«Отримано вебхук (із зіставленням полів)»** (`webhook.received`) – для інструментів, які вміють лише «надіслати вебхук на URL» (магазини, Typeform, Calendly, ваші власні сайти):

- Кожен сценарій із цим тригером отримує секретний URL `https://<domain>/hooks/in/<token>` (скопіюйте його в тригері; «Новий URL» робить старий недійсним).
- Останні п’ять запитів зберігаються як **тестові дані** (щонайбільше 30 днів); «Чекати на тестові дані» одразу показує нові. У **тестовому режимі** запит лише зберігається, сценарій не запускається. Якщо сценарій неактивний, URL відповідає 409 (тестові дані все одно зберігаються). Стирання контакту за GDPR видаляє тестові дані, що містять його email-адресу чи номер телефону.
- **Зіставлення полів**: шлях у JSON (`customer.email`, `items.0.sku`, `order[0].id`) → поле контакту, власне поле (`custom.<key>`), теги або «Не турбувати»; «Зіставити автоматично» пропонує поля за назвою, «Перегляд» показує результат без збереження. Без зіставлення `email`, `phone`, `first_name`, `last_name`, `name`, `company` … і `tags` читаються напряму (або з `contact`). Плюс сталі теги для кожного сценарію.
- Контакт створюється або об’єднується за email чи телефоном, після чого запускається сценарій; у сценарії весь JSON доступний як `{{webhook.…}}`.
- **Необов’язковий підпис**: «Вимагати підпис» генерує секрет (видно один раз, зберігається зашифрованим). Тоді кожен запит має містити `X-Signature-256: sha256=<HMAC-SHA256 of the raw body, hex>` (також `X-Hub-Signature-256`, `X-Pghl-Hmac`, Base64 теж працює) – інакше 401.
- **Ліміт** на URL: типово 60 запитів за хвилину (1–600), понад це – 429.
- **Повторні спроби**: якщо відправник передає ID доставки (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), та сама доставка запускає сценарій лише один раз (протягом 7 днів); повторний запит отримує `{ok: true, duplicate: true}`. Без ID враховується кожен запит.

API (вхід або ключ): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` вимикає), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Класичний тригер «Вхідний вебхук» (`/hooks/workflow/:id?key=`) розпізнає повторні спроби за тими самими ID доставки та відхиляє запити без email, телефону чи імені з кодом 400 (інакше створювалися б порожні контакти).

<a id="hubspot-import"></a>
## Імпорт із HubSpot

**Налаштування → Імпорт → Перенесення з HubSpot** переносить обліковий запис HubSpot у поточний субакаунт.

1. У HubSpot: Settings → Integrations → **Private Apps** → “Create a private app”. Області доступу (читання): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Введіть токен (`pat-…`) – він перевіряється (`/account-info/v3/details`), зберігається **зашифрованим** і більше ніколи не показується; «Відключити» видаляє його.
3. Виберіть частини та виконайте **пробний запуск**: кількість по кожному розділу в HubSpot, уже імпортовано, нові.
4. **Почати імпорт**: виконується у фоні з прогресом по кожному кроку та журналом; «Призупинити» і «Продовжити» (також після помилок чи перезапуску сервера – продовжує зі збереженої позиції).

| HubSpot | HyperLevel |
| --- | --- |
| Власник | Користувач із тим самим email (для «Призначено» в контактах, угодах, завданнях); без відповідника: запис у журналі |
| Властивості контакту | власні поля (усі створені вами, а також посада, етап життєвого циклу, статус ліда, галузь, штат/область, мобільний телефон); значення списків вибору як звичайний текст |
| Контакти | контакти (ім’я, email, телефон/мобільний, компанія, адреса, вебсайт, день народження, дата створення, джерело «HubSpot»); наявні контакти з тим самим email об’єднуються |
| Компанії | модуль компаній, якщо встановлено (`app.services.companies`), інакше назва компанії в полі контакту «Компанія» |
| Воронки угод + етапи | воронки з тими самими етапами (ваші власні етапи, додані пізніше, зберігаються) |
| Угоди | угоди (вартість, етап, виграна/програна за етапом, власник); угоди без контакту підраховуються та пропускаються |
| Нотатки | нотатки в контакті (HTML → текст, початкова дата) |
| Завдання | завдання (виконано/не виконано, термін, власник) |
| Дзвінки, листи, зустрічі | дії в стрічці контакту (`hubspot.call` тощо, початкова дата) |
| Тікети | модуль служби підтримки, якщо встановлено (`app.services.ticketsImport`), інакше пропускаються з приміткою |
| Списки контактів | теги з назвою списку |

Можна запускати кілька разів: кожен ID HubSpot запам’ятовується (`hubspot_ids`), повторний запуск оновлює, а не дублює. Імпортовані контакти не запускають сценарії та вебхуки. Ліміти HubSpot: коротка пауза між викликами; на 429 витримується `Retry-After` (інакше 1 с, 2 с, 4 с … до 30 с, щонайбільше 6 спроб), так само для 5xx; після цього запуск переривається, і його можна продовжити. Якщо бракує області доступу для якоїсь частини (403), ця частина пропускається з приміткою.

API (лише з виконаним входом в інтерфейс): `GET /api/import/hubspot` (підключення без токена, частини, останні пробний запуск та імпорт), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (частини: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Для модулів компаній і служби підтримки** (точка підключення, щоб імпорт їх використовував): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (або `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) і `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office і sevDesk: синхронізація наживо

HyperLevel виставляє рахунок – наскрізний номер без пропусків, фіналізований документ, PDF і XRechnung, – а ваша бухгалтерська програма автоматично отримує копію. Раніше були лише одноразовий імпорт через [Перенесення](umzug.md) і ручне пов’язування (`ghl_link_invoice`).

**Де:** субакаунт → **Застосунки → Бухгалтерія** (також у каталозі інтеграцій як *Lexware Office (синхронізація наживо)* / *sevDesk (синхронізація наживо)*). Одна програма на субакаунт.

**Підключення:**

| Програма | Що ввести | Де це взяти |
| --- | --- | --- |
| Lexware Office (раніше lexoffice) | ключ API для Public API | Lexware Office → *Settings → Extensions → Public API* (німецькою: Einstellungen → Erweiterungen → Public API) → створіть ключ (потрібен тариф із доступом до API) |
| sevDesk | API-токен | sevDesk → *Settings → Users* (німецькою: Einstellungen → Benutzer) → ваш користувач → *API token* |

Ключ зберігається зашифрованим (AES-256-GCM із ключем сервера) і ніколи не повертається в браузер – на сторінці видно лише `…abcd`. **Перевірити підключення** викликає `GET /v1/profile` (Lexware) або `GET /SevUser` (sevDesk; якщо контактну особу не задано, нею в рахунках sevDesk стає перший користувач).

**Що відбувається:**

1. Рахунок або кредит-ноту **фіналізовано** (вручну, під час оплати, сторнувальним рахунком, через Stripe, з пропозиції) – подія `invoice.finalised` ставить документ у чергу. Одне завдання на документ і програму: повторна подія, ручне передавання чи пізніша зміна ніколи не створюють другого завдання.
2. **Клієнта** знаходять або створюють у програмі: спочатку за збереженим зв’язком, потім за номером клієнта з власного поля контакту (типовий ключ `customer_number` – його заповнює імпорт «Перенесення»), потім за email-адресою, інакше як нового клієнта (компанія з контактною особою або фізична особа; платіжна адреса, email, телефон, ідентифікаційний номер платника ПДВ). У Lexware натомість можна використовувати *збірного клієнта*.
3. **Документ**:
   - **Lexware Office:** вихідний документ (`POST /v1/vouchers`, тип `salesinvoice` / `salescreditnote`) з номером HyperLevel як номером документа, датами рахунку, послуги та терміну оплати, по одній позиції на кожну ставку податку (нетто, податок, ставка, категорія проводки – типово *Дохід* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), після чого прикріплюється PDF від HyperLevel (`POST /v1/vouchers/{id}/files`). Lexware проводить документ, але не виставляє другий рахунок. Остаточний рахунок проводиться без відрахованих авансових рахунків – їх уже проведено окремо.
   - **sevDesk:** рахунок (`POST /Invoice/Factory/saveInvoice`) з номером HyperLevel, усіма позиціями (ціни нетто, ставка податку, одиниця), податковим правилом відповідно до податкового режиму HyperLevel (стандартне оподаткування → 1, експорт → 2, постачання всередині ЄС → 3, звільнення від податку за § 4 → 4, reverse charge → 5, малий підприємець § 19 → 11; також передається давніший `taxType`), тип рахунку `RE`/`TR`/`ER`, після чого він *позначається як надісланий* (`PUT /Invoice/{id}/sendBy` з `VPDF` – нічого не надсилається поштою). Кредит-ноти та сторнувальні рахунки стають кредит-нотами sevDesk (`POST /CreditNote/Factory/saveCreditNote`) з номером HyperLevel.
4. ID у програмі зберігається в **`invoice_links`** (провайдер `lexware` / `sevdesk`) – у списку рахунків з’являється значок, `ghl_list_invoices` повертає його.
5. Кожні дві години (і кнопкою **Звірити платежі**) HyperLevel запитує в програми **неоплачені пов’язані рахунки** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Усе, що надійшло там понад відоме HyperLevel, записується звичайним шляхом платежу (`recordPayment`, джерело `lexware` / `sevdesk`, дата з програми): рахунок стає *оплаченим* або *частково оплаченим*, `invoice.paid` запускає сценарії, бухгалтерію та – якщо ввімкнено – офлайн-конверсію Google Ads.

**Ніколи двічі:** крім єдиного завдання на документ, ID у програмі зберігається щойно він з’являється (а завдання пам’ятає, як далеко дійшло – створено, PDF прикріплено, позначено надісланим); нова спроба продовжує звідти, а не починає спочатку. Перш ніж щось створити, HyperLevel шукає в програмі документ із тим самим номером (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) і натомість пов’язує його – це охоплює й запуск, що обірвався між «створено» та «збережено». Рахунок, уже пов’язаний з іншим провайдером (наприклад, Norman), пропускається.

**Обмеження та помилки:** Lexware дозволяє два запити за секунду на ключ; HyperLevel відповідно дозує кожен виклик ключа (sevDesk: чотири за секунду). На `429` витримується `Retry-After`; у разі `5xx` і обірваних з’єднань виконуються три повторні спроби з очікуванням у межах одного запуску; після цього нова спроба – через 1 хв, 5 хв, 15 хв, 1 год, 3 год, 6 год і 12 год, а далі завдання зупиняється. Відхилений ключ (`401/403`) або документ, відхилений програмою (`400/406/422`), зупиняє завдання одразу. Усе потрапляє в **журнал** на сторінці; зупинені завдання мають кнопку **Спробувати ще раз**, а запис у каталозі стає жовтим, доки якесь завдання не вдається.

**Старіші рахунки:** **Передати старіші рахунки** ставить у чергу фіналізовані з указаної дати рахунки, ще ніде не пов’язані (по 200 за натискання).

**Параметри (зіставлення):** визначення клієнта (знайти або створити / збірний клієнт Lexware), власне поле з номером клієнта, кредит-ноти увімк./вимк., звіряння платежів увімк./вимк., Lexware: прикріплювати PDF, категорія проводки; sevDesk: позначати надісланим, контактна особа (ID SevUser), ID одиниці. Вимкнення *Передавати автоматично* призупиняє синхронізацію, не забуваючи ключ.

**(Поки) не входить:** платежі, записані в HyperLevel, не передаються в програму (проведіть їх там або довіртеся банківському імпорту); знижка за швидку оплату, відрахована в програмі, залишає залишок неоплаченим у HyperLevel; зміни чи видалення в програмі не повертаються назад; одна програма на субакаунт. Інтеграція відповідає публічній документації API обох програм і перевірена на імітаціях – спочатку перевірте один рахунок, одну кредит-ноту та один платіж зі справжнім обліковим записом (особливо пошук за email у sevDesk `GET /CommunicationWay`, поля кредит-ноти та категорії проводок Lexware для reverse charge / звільнених від податку продажів).

API (субакаунт, розділ *Налаштування*): `GET /api/books-sync` (провайдер, параметри, стан, лічильники – без ключа), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Код: `server/modules/books-sync.ts` (черга, хуки, маршрути), `server/services/books-sync-model.ts` (дані запитів, дозування, очікування), `server/services/books-sync-http.ts` (клієнти; тестові хуки `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI і довідник API

- `GET /api/openapi.json` – OpenAPI 3.1 для публічного REST API та REST hooks (зокрема розділ `webhooks` для доставок), наприклад для Postman, Insomnia, n8n або генераторів коду.
- `GET /api/docs.html` – довідник у вигляді вебсторінки, яку відтворюємо ми самі (без CDN і скриптів). Сам `/api/docs` уже зайнятий API документів проєктів, тому `.html`.

Обидва генеруються з написаного вручну каталогу маршрутів (`server/services/openapi.ts`); тест перевіряє, що кожен задокументований шлях існує в маршрутизаторі.
