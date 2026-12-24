[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · [Français](integrations.fr.md) · **Português** · [Italiano](integrations.it.md) · [Türkçe](integrations.tr.md) · [Bahasa Indonesia](integrations.id.md) · [हिन्दी](integrations.hi.md) · [日本語](integrations.ja.md) · [한국어](integrations.ko.md) · [العربية](integrations.ar.md) · [Українська](integrations.uk.md) · [简体中文](integrations.zh.md)

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Integrações: Zapier, Make, n8n, REST hooks, webhooks de entrada, migração do HubSpot, Lexware Office/sevDesk

Tudo o que os usuários do HubSpot conhecem de “Apps e integrações” – auto-hospedado, sem marketplace. Visão geral com status ao vivo:

- **Agência → Integrações → Catálogo**: todas as integrações nativas (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, perfil do Google, Todoist, Postiz, OpenShorts (estúdio de vídeo), Norman, Supabase, Anthropic, contas de anúncios, SMTP/IMAP, MCP) mais Zapier, Make, n8n, REST hooks, webhooks de entrada e as migrações do HubSpot/GHL (Migração) – com busca, categorias, status (configurado / incompleto / aberto / pronto para usar) e instruções. As integrações por subconta mostram “x de y subcontas configuradas”. Os antigos cartões de configurações ficam em **Configuração**. Os módulos adicionam suas próprias entradas, inclusive uma sonda de status, por meio de `app.services.catalogExtra` (p. ex. o estúdio de vídeo).
- **Subconta → Apps**: o mesmo catálogo para a subconta atual. Logins de clientes veem as configurações da agência apenas como “Configurado pela agência”. Abaixo das integrações nativas aparecem apps correspondentes do **Composio** (mais de 250 apps com login gerenciado); além das abas *Apps Composio*, *Eventos de apps*, *IA e MCP* e *Conexões diretas* (Slack/Discord, Notion, Google Sheets) – veja [docs/connectors.md](connectors.md).

O status vem dos endpoints de status já existentes (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) – nenhuma API externa é chamada. API: `GET /api/integrations/catalog` (subconta), `GET /api/agency/integrations/catalog` (somente administradores).

## REST hooks

Gatilhos instantâneos para ferramentas de automação seguindo o padrão REST hook (como é comum no Zapier): a ferramenta registra uma URL de destino para um gatilho, e o HyperLevel envia a ela cada evento correspondente com um `POST`.

| Endpoint | Finalidade |
| --- | --- |
| `GET /api/hooks/me` | Testar a conexão (nome/ID da subconta) |
| `GET /api/hooks/triggers` | Gatilhos com filtros |
| `GET /api/hooks/triggers/:key/sample` | Dados de exemplo: os três últimos eventos reais dos últimos 30 dias, senão um modelo (a exclusão de um contato pela LGPD/GDPR remove os exemplos e as entregas dele) |
| `POST /api/hooks` | Assinar: `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` também funcionam) → assinatura com `id` e `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Listar, pausar/retomar (`{status: active\|paused}`), alterar filtros, cancelar a assinatura |
| `POST /api/hooks/:id/test` | Entregar um exemplo na hora |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Registro de entregas (30 dias), detalhes com payload/resposta, reenviar |

**Gatilhos** (`event`): `contact.created`, `contact.updated`, `contact.tagged` (filtro `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (próprias, do Google e de [outras plataformas](reputation.md) – campo `source`), `any` (todos os eventos, opcionalmente `events: [...]`).

**Payload**: `{id, event, type, location_id, occurred_at, contact_id, contact, data}` – `id` é o mesmo para cada evento (para deduplicação), `contact` é o contato completo, `data` os dados brutos (p. ex. `data.opportunity`, `data.appointment`, `data.invoice`).

**Entrega**: cabeçalho `x-pghl-signature = sha256(secret + body)` (como nos webhooks de saída), mais `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = entregue. Erros de rede, timeouts (10 s), 408, 429 e 5xx são repetidos: após 1 min, 5 min, 30 min, 2 h e 6 h (máx. 6 tentativas). Os outros 4xx são definitivos. **410 Gone** três vezes seguidas → a assinatura é desativada (reative-a na lista). Destinos em redes internas são bloqueados.

**Ações** (`POST /api/hooks/actions/<action>`, elas rodam internamente pela API REST normal, com as mesmas permissões, verificações e registro): `create_contact`, `update_contact` (por `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (funil/etapa por ID **ou nome**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` em euros líquidos ou `price_cents`). Se um contato não for conhecido pelo e-mail/telefone, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` e `create_invoice_draft` o criam. **Buscas**: `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (máx. 10 cada).

Login: chave da subconta (`pghl_…`, Configurações → API e webhooks) ou chave da agência (`pghla_…`) mais `x-location-id`. Na interface, **Configurações → API e webhooks** mostra as assinaturas (origem Zapier/Make/n8n/API, status, última resposta) e o registro de entregas.

## Zapier

Um app privado pronto está no repositório: `integrations/zapier/` (Zapier Platform CLI). Você decide se o envia:

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Conexão no Zapier: endereço (p. ex. `https://crm.example.com`), chave de API e, para chaves de agência, o ID da subconta. Incluídos: todos os 17 gatilhos como gatilhos instantâneos, as 10 ações, “Encontrar contato (ou criar)”, “Encontrar oportunidade” e listas suspensas de funis, etapas, tags, formulários, calendários, produtos. Detalhes: [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Um app personalizado como JSON em `integrations/make/` (base, conexão, webhook dedicado com attach/detach, gatilho instantâneo, ações, buscas, RPCs). Crie-o no Make em **Custom Apps** e cole as seções: [integrations/make/README.md](../integrations/make/README.md).

## n8n

Modelos importáveis em `integrations/n8n/` (apenas nós de webhook, requisição HTTP e gatilho manual): criar uma assinatura, receber eventos, formulário → negócio, negócio ganho → rascunho de fatura, lead de fora, chamada perdida → retorno. Acesso no n8n: autenticação por cabeçalho “HyperLevel API” com `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhooks de entrada

Gatilho de automação **“Webhook recebido (com mapeamento de campos)”** (`webhook.received`) – para ferramentas que só conseguem “enviar um webhook para uma URL” (lojas, Typeform, Calendly, seus próprios sites):

- Toda automação com esse gatilho recebe uma URL secreta `https://<domain>/hooks/in/<token>` (copie-a no gatilho; “Nova URL” invalida a antiga).
- As últimas cinco requisições são salvas como **dados de teste** (por no máximo 30 dias); “Aguardar dados de teste” mostra as novas na hora. No **modo de teste** a requisição é só salva, a automação não inicia. Se a automação não estiver ativa, a URL responde com 409 (os dados de teste ainda são salvos). A exclusão de um contato pela LGPD/GDPR remove os dados de teste que contêm o e-mail ou o telefone dele.
- **Mapeamento de campos**: caminho no JSON (`customer.email`, `items.0.sku`, `order[0].id`) → campo do contato, campo personalizado (`custom.<key>`), tags ou “Não perturbe”; “Mapear automaticamente” sugere campos pelo nome, “Prévia” mostra o resultado sem salvar. Sem mapeamento, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … e `tags` são lidos diretamente (ou de `contact`). Mais tags fixas por automação.
- O contato é criado ou mesclado por e-mail/telefone e então a automação inicia; na automação o JSON inteiro está disponível como `{{webhook.…}}`.
- **Assinatura opcional**: “Exigir assinatura” gera um segredo (visível uma vez, guardado criptografado). Então toda requisição precisa trazer `X-Signature-256: sha256=<HMAC-SHA256 do corpo bruto, hex>` (também `X-Hub-Signature-256`, `X-Pghl-Hmac`; Base64 também funciona) – senão 401.
- **Limite** por URL: padrão 60 requisições por minuto (1–600), acima disso 429.
- **Novas tentativas**: se o remetente incluir um ID de entrega (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), a mesma entrega inicia a automação uma única vez (por 7 dias); a nova tentativa recebe `{ok: true, duplicate: true}`. Sem ID, cada requisição conta.

API (login ou chave): `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` desliga), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. O gatilho clássico “Webhook de entrada” (`/hooks/workflow/:id?key=`) reconhece novas tentativas pelos mesmos IDs de entrega e rejeita com 400 requisições sem e-mail, telefone ou nome (antes eram criados contatos vazios).

<a id="hubspot-import"></a>
## Importação do HubSpot

**Configurações → Importar → Migrar do HubSpot** traz uma conta do HubSpot para a subconta atual.

1. No HubSpot: Configurações → Integrações → **Private Apps** → “Create a private app”. Escopos (leitura): `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Informe o token (`pat-…`) – ele é verificado (`/account-info/v3/details`), guardado **criptografado** e nunca mais exibido; “Desconectar” o exclui.
3. Escolha as partes e execute uma **simulação**: contagem por área no HubSpot, já importados, novos.
4. **Iniciar importação**: roda em segundo plano com progresso por etapa e um registro; “Pausar” e “Retomar” (também após erros ou uma reinicialização do servidor – continua da posição salva).

| HubSpot | HyperLevel |
| --- | --- |
| Proprietário | Usuário com o mesmo e-mail (para “atribuído a” em contatos, negócios, tarefas); sem correspondência: uma nota no registro |
| Propriedades de contato | campos personalizados (todos os que você criou, mais cargo, estágio do ciclo de vida, status do lead, setor, estado, celular); valores de seleção como texto simples |
| Contatos | contatos (nome, e-mail, telefone/celular, empresa, endereço, site, aniversário, data de criação, origem “HubSpot”); contatos existentes com o mesmo e-mail são mesclados |
| Empresas | módulo de empresas, se instalado (`app.services.companies`), senão o nome da empresa no campo “Empresa” do contato |
| Funis de negócios + etapas | funis com as mesmas etapas (as etapas próprias adicionadas depois são mantidas) |
| Negócios | oportunidades (valor, etapa, ganho/perdido pela etapa, proprietário); negócios sem contato são contados e ignorados |
| Notas | notas no contato (HTML → texto, data original) |
| Tarefas | tarefas (concluída/aberta, vencimento, proprietário) |
| Chamadas, e-mails, reuniões | atividades na linha do tempo do contato (`hubspot.call` etc., data original) |
| Tickets | módulo de helpdesk, se instalado (`app.services.ticketsImport`), senão ignorados com uma nota |
| Listas de contatos | tags com o nome da lista |

Pode rodar várias vezes: todo ID do HubSpot é lembrado (`hubspot_ids`), uma segunda execução atualiza em vez de duplicar. Contatos importados não disparam automações/webhooks. Limites do HubSpot: uma pequena pausa entre as chamadas; em 429, o `Retry-After` é aguardado (senão 1 s, 2 s, 4 s … até 30 s, máx. 6 tentativas), o mesmo para 5xx; depois disso a execução é interrompida e pode ser retomada. Se faltar o escopo de uma parte (403), essa parte é ignorada com uma nota.

API (somente com login na interface): `GET /api/import/hubspot` (conexão sem token, partes, última simulação e importação), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (partes: `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Para módulos de empresas/helpdesk** (um hook para a importação usá-los): `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (alternativamente `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) e `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office e sevDesk: sincronização ao vivo

O HyperLevel emite a fatura – número sequencial sem lacunas, documento finalizado, PDF e XRechnung – e o seu software de contabilidade recebe uma cópia automaticamente. Antes havia apenas a importação única da [Migração](umzug.md) e o vínculo manual (`ghl_link_invoice`).

**Onde:** subconta → **Apps → Contabilidade** (também no catálogo de integrações como *Lexware Office (sincronização ao vivo)* / *sevDesk (sincronização ao vivo)*). Um programa por subconta.

**Conectar:**

| Programa | O que você informa | Onde obter |
| --- | --- | --- |
| Lexware Office (antes lexoffice) | Chave de API da Public API | Lexware Office → *Configurações → Extensões → Public API* (em alemão: Einstellungen → Erweiterungen → Public API) → criar uma chave (é necessário um plano com acesso à API) |
| sevDesk | Token de API | sevDesk → *Configurações → Usuários* (em alemão: Einstellungen → Benutzer) → seu usuário → *Token de API* |

A chave é guardada selada (AES-256-GCM com a chave do servidor) e nunca devolvida ao navegador – a página mostra apenas `…abcd`. **Testar conexão** chama `GET /v1/profile` (Lexware) ou `GET /SevUser` (sevDesk; o primeiro usuário vira a pessoa de contato nas faturas do sevDesk, se você não definir uma).

**O que acontece:**

1. Uma fatura ou nota de crédito é **finalizada** (manualmente, no pagamento, por uma fatura de cancelamento, via Stripe, a partir de um orçamento) – o evento `invoice.finalised` a coloca na fila. Uma tarefa por documento e programa: um evento repetido, uma transferência manual ou uma alteração posterior nunca cria uma segunda tarefa.
2. O **cliente** é encontrado ou criado no programa: primeiro pelo vínculo guardado, depois pelo número de cliente de um campo personalizado do contato (chave padrão `customer_number` – a importação da Migração o preenche), depois pelo endereço de e-mail, senão como novo cliente (empresa com pessoa de contato, ou pessoa; endereço de cobrança, e-mail, telefone, número de IVA). No Lexware pode-se usar o *cliente coletivo*.
3. O **documento**:
   - **Lexware Office:** um comprovante de saída (`POST /v1/vouchers`, tipo `salesinvoice` / `salescreditnote`) com o número do HyperLevel como número do comprovante, data da fatura, do serviço e de vencimento, um item por alíquota (líquido, imposto, alíquota, categoria de lançamento – padrão *Receita* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), depois do que o PDF do HyperLevel é anexado (`POST /v1/vouchers/{id}/files`). O Lexware lança o comprovante, mas não emite uma segunda fatura. Uma fatura final é lançada sem as faturas de adiantamento deduzidas – elas já foram lançadas individualmente.
   - **sevDesk:** uma fatura (`POST /Invoice/Factory/saveInvoice`) com o número do HyperLevel, todos os itens (preços líquidos, alíquota, unidade), a regra tributária a partir do tratamento fiscal do HyperLevel (tributação normal → 1, exportação → 2, fornecimento intracomunitário → 3, isento § 4 → 4, reverse charge → 5, pequena empresa § 19 → 11; o `taxType` mais antigo é enviado junto), tipo de fatura `RE`/`TR`/`ER`, depois *marcada como enviada* (`PUT /Invoice/{id}/sendBy` com `VPDF` – nenhum e-mail é enviado). Notas de crédito e faturas de cancelamento viram notas de crédito do sevDesk (`POST /CreditNote/Factory/saveCreditNote`) com o número do HyperLevel.
4. O ID no programa é guardado em **`invoice_links`** (provedor `lexware` / `sevdesk`) – a lista de faturas mostra o selo, `ghl_list_invoices` o devolve.
5. A cada duas horas (e com **Conciliar pagamentos**), o HyperLevel pergunta ao programa pelas **faturas vinculadas em aberto** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). O que tiver entrado lá além do que o HyperLevel conhece é registrado pelo caminho normal de pagamento (`recordPayment`, origem `lexware` / `sevdesk`, data do programa): a fatura passa a *paga* ou *parcialmente paga*, `invoice.paid` inicia automações, a contabilidade e – se ativada – a conversão offline do Google Ads.

**Nunca duas vezes:** além da única tarefa por documento, o ID no programa é guardado assim que existe (e a tarefa lembra até onde chegou – criado, PDF anexado, marcado como enviado); uma nova tentativa continua dali em vez de recomeçar. Antes de criar qualquer coisa, o HyperLevel procura no programa um documento com o mesmo número (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) e o vincula em vez disso – isso cobre também uma execução interrompida entre “criado” e “guardado”. Uma fatura já vinculada a outro provedor (p. ex. Norman) é ignorada.

**Limites e erros:** o Lexware permite duas requisições por segundo e chave; o HyperLevel regula cada chamada de uma chave de acordo (sevDesk: quatro por segundo). Em `429`, o `Retry-After` é aguardado; `5xx` e conexões interrompidas são repetidos três vezes com espera dentro de uma execução; depois disso segue uma nova tentativa após 1 min, 5 min, 15 min, 1 h, 3 h, 6 h e 12 h, e então a tarefa para. Uma chave rejeitada (`401/403`) ou um documento rejeitado pelo programa (`400/406/422`) para imediatamente. Tudo vai para o **registro** na página; as tarefas paradas têm **Tentar novamente**, e a entrada do catálogo fica amarela enquanto uma tarefa estiver falhando.

**Faturas mais antigas:** **Transferir faturas mais antigas** coloca na fila faturas finalizadas a partir de uma data que ainda não estão vinculadas a lugar nenhum (200 por clique).

**Opções (mapeamento):** correspondência de clientes (encontrar ou criar / cliente coletivo do Lexware), campo personalizado com o número do cliente, notas de crédito ligado/desligado, conciliação de pagamentos ligada/desligada, Lexware: anexar PDF, categoria de lançamento; sevDesk: marcar como enviada, pessoa de contato (ID de SevUser), ID da unidade. Desligar *Transferir automaticamente* pausa a sincronização sem esquecer a chave.

**Não incluído (ainda):** pagamentos registrados no HyperLevel não vão para o programa (lance-os lá ou deixe a importação bancária fazer); um desconto à vista deduzido no programa deixa o restante em aberto no HyperLevel; alterações ou exclusões no programa não voltam; um programa por subconta. A integração segue a documentação pública da API dos dois programas e é testada contra simulações – primeiro confira uma fatura, uma nota de crédito e um pagamento com uma conta real (em especial a busca por e-mail do sevDesk `GET /CommunicationWay`, os campos da nota de crédito e as categorias de lançamento do Lexware para reverse charge / vendas isentas).

API (subconta, área *Configurações*): `GET /api/books-sync` (provedor, opções, status, contadores – sem chave), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Código: `server/modules/books-sync.ts` (fila, hooks, rotas), `server/services/books-sync-model.ts` (payloads, ritmo, esperas), `server/services/books-sync-http.ts` (clientes; hooks de teste `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI e referência da API

- `GET /api/openapi.json` – OpenAPI 3.1 da API REST pública e dos REST hooks (inclusive uma seção `webhooks` para as entregas), p. ex. para Postman, Insomnia, n8n ou geradores de código.
- `GET /api/docs.html` – referência como página web, renderizada por nós (sem CDN, sem script). `/api/docs` em si já é a API de documentos dos projetos, daí o `.html`.

Ambos são gerados a partir de um catálogo de rotas escrito à mão (`server/services/openapi.ts`); um teste verifica se todo caminho documentado existe no roteador.
