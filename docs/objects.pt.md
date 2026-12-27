[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · [Français](objects.fr.md) · **Português** · [Italiano](objects.it.md) · [Türkçe](objects.tr.md) · [Bahasa Indonesia](objects.id.md) · [हिन्दी](objects.hi.md) · [日本語](objects.ja.md) · [한국어](objects.ko.md) · [العربية](objects.ar.md) · [Українська](objects.uk.md) · [简体中文](objects.zh.md)

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Empresas, objetos personalizados, associações e lead scoring

O CRM relacional como no HubSpot: além de contatos e negócios existem **empresas**, **objetos personalizados** (p. ex. veículos, contratos, imóveis), **associações** entre quaisquer registros com rótulos, uma página de **Propriedades** para todos os campos e **lead scoring**. Não há nada para configurar nem credenciais – tudo roda no seu próprio servidor.

<a id="companies"></a>
## Empresas

Menu **Empresas** (abaixo de Contatos).

- **Campos:** nome, domínio, setor, porte (1-10 … 1000+, um número é encaixado em uma faixa), telefone, site, endereço/CEP/cidade/país, responsável, estágio do ciclo de vida (assinante, lead, MQL, SQL, oportunidade, cliente, evangelista, outro), descrição – além de propriedades personalizadas (veja abaixo).
- **Sem duplicatas:** cada domínio existe só uma vez. Criar uma empresa com um domínio existente atualiza a empresa existente (API, importação, automações). Empresas duplicadas (mesmo nome) são reunidas com **Mesclar** na página da empresa – contatos, negócios, notas e campos vazios vão junto.
- **Contatos ↔ empresas:** muitos para muitos, com exatamente uma **empresa principal** por contato. O campo “Empresa” no contato sempre mostra o nome dela e assim continua compatível com recursos mais antigos (placeholder `{{contact.company}}`, exportações, Supabase):
  - Se você digitar um nome de empresa no contato (formulário, API, importação), a empresa com esse nome vira a principal – se não existir, ela é criada (pode ser desativado).
  - Se você limpar o campo, a associação permanece, só o “principal” é removido. Se a associação principal for removida ou a empresa for excluída, a próxima empresa assume (senão o campo fica vazio).
  - Renomear uma empresa altera o campo em todos os contatos que a têm como principal.
  - Alterações sem evento (importação de CSV, automação “Definir campo”) são captadas pela tarefa em segundo plano em poucos minutos.
- **Automático pelo domínio do e-mail:** contatos com `…@firma.de` são vinculados à empresa `firma.de` (quando o contato é criado e quando uma empresa recebe seu domínio) – nunca para endereços de e-mail gratuitos (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). Opcionalmente o HyperLevel cria uma empresa por conta própria para domínios comerciais desconhecidos. As configurações ficam atrás do ícone de engrenagem na lista de empresas (“Associar todos os contatos agora” verifica então todos os contatos).
- **Negócios:** novas oportunidades são vinculadas à empresa principal do contato; outras empresas podem ser vinculadas na janela do negócio.
- **Página da empresa:** propriedades (por grupo), métricas (contatos, valor dos negócios sem os perdidos, tarefas abertas), **atividade** das alterações da empresa *e* de todos os contatos vinculados, notas, tarefas (elas também aparecem em *Tarefas*), todas as associações com rótulos.
- **Lista:** busca, filtros em todos os campos (inclusive propriedades personalizadas, número de contatos/negócios, valor dos negócios), escolher e ordenar colunas, **visualizações salvas** por usuário (opcionalmente visíveis para a equipe), importação de CSV (as colunas são reconhecidas, mesmo domínio – senão mesmo nome – atualiza; arquivos em UTF-8 ou – como no Excel “CSV (separado por vírgulas)” – Windows-1252) e exportação de CSV.
- **Listas de contatos e listas inteligentes** filtram por propriedades das empresas vinculadas (Contatos → “Empresa: …”), p. ex. todos os contatos de empresas do setor “Software”; o filtro passa a fazer parte da lista inteligente e, portanto, também das campanhas.

<a id="custom-objects"></a>
## Objetos personalizados

O menu **Objetos** mostra todos os objetos; objetos personalizados também aparecem listados diretamente abaixo dele na barra lateral.

- **Criar um objeto:** nome no singular e no plural, ícone, descrição e a **propriedade de exibição** (o nome de um registro em listas e associações, p. ex. “Placa” – opcionalmente única). Outras propriedades na mesma janela ou depois. O nome interno sempre começa com `p_` (p. ex. `p_fahrzeuge`) e assim nunca colide com tipos de outros módulos.
- **Propriedades** têm um tipo: texto, texto de várias linhas, número, moeda (€), data, data e hora, seleção, seleção múltipla, caixa de seleção, URL, e-mail, telefone, usuário, arquivo (upload) – e opcionalmente **obrigatória** e **única**. Os valores são verificados e normalizados por tipo ao salvar (p. ex. “1.234,50” → 1234.5, “03.10.2026” → 2026-10-03, “24.12.2026 18:00” → 18h no fuso horário da subconta, opções sem diferenciar maiúsculas de minúsculas; um dia como 31 de fevereiro não existe).
- **Registros:** lista com busca, filtros (comparações adequadas a cada tipo), colunas, ordenação e visualizações salvas por usuário; página do registro com propriedades, atividade (cada alteração com antigo → novo), notas e associações; importação de CSV (cabeçalhos das colunas = nomes das propriedades, propriedades únicas atualizam em vez de criar duplicatas, erros com número da linha) e exportação.
- Excluir um objeto também remove seus registros, propriedades, visualizações e associações (a interface pergunta antes).

<a id="associations"></a>
## Associações

Todo registro pode ser associado a qualquer outro: contatos, empresas, negócios, tarefas, registros de objetos personalizados, **tickets** do helpdesk – e tipos que outros módulos registram. O campo **Associações** aparece nas páginas de contato, empresa e registro e na janela do negócio: buscar, associar, definir rótulos, marcar como principal, remover.

- **Rótulos** descrevem a relação, p. ex. contato ↔ empresa “Decisor”, “Contato de cobrança”, contato ↔ veículo “Motorista”. Você cria rótulos em *Propriedades* do respectivo objeto; um rótulo excluído desaparece de todas as associações.
- Se um registro for excluído (contato, negócio, tarefa, empresa, registro, também por uma subconta ou funil excluído), suas associações desaparecem automaticamente.
- Os eventos `association.created` / `association.removed` vão para os webhooks.

<a id="properties"></a>
## Propriedades

Menu **Objetos → Propriedades** (ou *Configurações → Campos e tags → Todas as propriedades*): uma página para os campos personalizados de **contatos** (os campos personalizados existentes – utilizáveis sem alteração, agora com grupo e descrição), **empresas**, **negócios** e cada **objeto personalizado**.

- Organize as propriedades em **grupos** (os grupos estruturam as propriedades nas páginas de empresa e de registro), rótulo, tipo, opções, descrição (texto de ajuda sob o campo), obrigatória, única. As propriedades padrão são exibidas para referência.
- As propriedades de contato oferecem os tipos que a página do contato suporta (texto, várias linhas, número, data, seleção, caixa de seleção, e-mail, telefone, URL); ali não há obrigatória/única.
- Você edita as **propriedades de negócio** na janela do negócio do funil.
- Ao excluir uma propriedade de empresas, negócios ou objetos, seus valores são removidos; campos de contato mantêm seus valores (como antes). “Única” só pode ser ativada se não houver valores duplicados.

<a id="workflows"></a>
## Automações

- **Gatilhos:** “Empresa criada”, “Empresa atualizada”, “Propriedade da empresa alterada” (propriedade e opcionalmente um novo valor, p. ex. estágio = `customer`), “Registro (objeto personalizado) criado/atualizado”, “Propriedade do registro alterada” (por objeto). As automações rodam por contato – os **contatos associados ao registro** são iniciados, opcionalmente só com um determinado rótulo (p. ex. apenas “Decisor”) ou apenas aqueles cuja empresa principal ele é. Placeholders: `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Ações:** “Criar empresa/registro” (valores com placeholders, empresa por domínio sem duplicata, associar de imediato ao contato – com rótulo e como empresa principal), “Atualizar empresa/registro” (o registro do gatilho, todos os registros associados ao contato ou a empresa principal), “Associar registros” (encontrar por uma propriedade, p. ex. empresa com domínio = `{{contact.email}}` – endereços de e-mail viram o domínio –, opcionalmente criar se nenhuma corresponder; ou o registro do gatilho).

## Lead scoring

Menu **Lead scoring** (Marketing). Um ou mais **modelos** por subconta; um deles é o **score principal** (coluna, filtro e ordenação na lista de contatos).

- **Propriedades (fit):** pontos quando um contato se encaixa – campos do contato (origem, e-mail, cidade …), campos personalizados, tags, origem pela atribuição (primeira/última origem, mídia, campanha, número de visitas) e **propriedades das empresas vinculadas** (setor, porte, estágio, propriedades personalizadas da empresa). Comparações: é, não é, contém, está vazio/não está vazio, maior/menor que.
- **Atividade (engajamento):** pontos por evento – e-mail aberto, link clicado, formulário enviado, visita à página (atribuição), compromisso agendado, mensagem recebida (qualquer canal ou só chat, WhatsApp, SMS, resposta de e-mail), chamada realizada, negócio criado; por critério opcionalmente um **máximo de pontos** e um **período** (p. ex. apenas cliques dos últimos 90 dias). A atividade anterior também conta (lida dos dados existentes).
- **Pontos negativos** subtraem (e-mail gratuito, domínio de concorrente …); o score nunca cai abaixo de 0, e há um **teto** opcional (p. ex. 100).
- **Decaimento:** p. ex. −10% a cada 30 dias sem atividade (última abertura, clique, envio, agendamento, mensagem …).
- **Limiares** com nomes, p. ex. MQL a partir de 50, SQL a partir de 80 – aparecem como rótulo no contato e na lista.
- **Recalculado** imediatamente em eventos correspondentes (novas tags, formulários, cliques, compromissos, mensagens, alterações da empresa …) e toda noite (decaimento, períodos); “Recalcular” funciona a qualquer momento. Depois que você altera as regras, o recálculo é imediato.
- **No contato:** score com limiar, detalhamento por critério e **histórico** (quando, por quê, ▲/▼).
- **Lista de contatos:** coluna “Score” (ordenável), filtro “Score: a partir de MQL/SQL” – também em listas inteligentes e, portanto, em campanhas. API: `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL ou superior), `?sort=score`.
- **Gatilhos de automação:** “Lead score atinge o limiar” (modelo, limiar – só ao subir acima do limiar) e “Lead score alterado” (subiu/caiu, score mínimo); placeholders `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshots, Supabase, relatórios, importação

- **Snapshots** incluem as **definições**: objetos personalizados, todas as propriedades com grupos, grupos/descrições dos campos de contato, rótulos de associação e modelos de lead scoring – nunca empresas, registros ou scores.
- **Espelho do Supabase:** tabelas adicionais `ghl_companies` (com `custom` como JSON), `ghl_object_records` (`object_type` = chave como `p_fahrzeuge`, `object_label`, `display`, `properties` como JSON) e `ghl_associations` (com nomes de rótulos). O SQL fica, como de costume, em *Agência → Integrações → Espelho do Supabase* (execute-o mais uma vez).
- **Relatórios:** fontes de dados “Empresas” (setor, porte, estágio, responsável, cidade, criada em, valor total/ganho/em aberto dos negócios, número de contatos/negócios, propriedades personalizadas da empresa), para cada objeto personalizado uma fonte “<plural> (objeto)” com suas propriedades como agrupamentos e métricas, e “Pontuações de lead” (modelo, limiar, score, score médio, parcela acima de um limiar, campos do contato).
- **Importação do HubSpot** (*Apps → HubSpot*): as empresas vão para este módulo (sem duplicatas mesmo em uma importação repetida – pelo ID do HubSpot, senão pelo domínio), seus contatos são associados (primeira empresa = principal).

<a id="permissions"></a>
## Permissões

Empresas, registros, associações, visualizações e scores pertencem à área **Contatos e tarefas**; criar/alterar objetos, propriedades, rótulos e modelos de scoring exige **configurações da subconta** (as listas podem ser lidas por todos). Chaves de agência “somente leitura” não podem alterar nada.

<a id="api--mcp"></a>
## API e MCP

Todos os endpoints em [api.md](api.md#companies-objects--associations). Ferramentas MCP: `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Para desenvolvedores: conectar outros módulos

- `app.services.associations` – `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` registra um tipo de registro próprio (com `table`, as associações são removidas automaticamente ao excluir), além de `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Exemplo do helpdesk: `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` – propriedades por objeto (`defs`, `validate`, `createProperty`), atividade e notas por registro.
- `app.services.companies` – `upsert(loc, input)` → `{id, created, company}` (idempotente para importações com `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact`; `app.services.customObjects` – `types`, `type`, `upsert`, `update`, `get`, `list`.
- Novos hooks no núcleo: `app.services.supabaseTables` (suas próprias tabelas de espelho com SQL), `app.services.workflowTriggerFilters` (filtros para seus próprios gatilhos), `app.services.contactSorts` (suas próprias ordenações para a lista de contatos).
