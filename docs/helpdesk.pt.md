[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · [Français](helpdesk.fr.md) · **Português** · [Italiano](helpdesk.it.md) · [Türkçe](helpdesk.tr.md) · [Bahasa Indonesia](helpdesk.id.md) · [हिन्दी](helpdesk.hi.md) · [日本語](helpdesk.ja.md) · [한국어](helpdesk.ko.md) · [العربية](helpdesk.ar.md) · [Українська](helpdesk.uk.md) · [简体中文](helpdesk.zh.md)

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Atendimento: tickets, SLAs, base de conhecimento, pesquisas e health score

O helpdesk do HyperLevel – comparável ao HubSpot Service Hub. O menu **Atendimento** tem *Tickets*, *Base de conhecimento* e *Pesquisas*; as configurações ficam em **Configurações → Atendimento**. Permissões: área **Atendimento** (logins de cliente precisam da caixa “Atendimento”); as configurações de atendimento pertencem à área *Configurações*, os health scores a *Contatos*. No modo SaaS, o plano precisa incluir a área “Atendimento” (planos existentes não a recebem automaticamente – marque-a em Agência → SaaS → Plano).

Não são necessárias credenciais: as respostas saem pelo método de envio configurado (Configurações → E-mail e SMS, canais para WhatsApp); e-mail → ticket funciona por um encaminhamento para uma URL de webhook.

## Tickets

Um ticket tem assunto, descrição, **status** (uma etapa de um funil de tickets), **prioridade** (baixa, normal, alta, urgente), categoria, tags, **responsável** (login) e **equipe/fila**, contato (e um campo vazio `company_id` para um futuro objeto empresa), **origem** (e-mail, chat, WhatsApp, SMS, formulário, portal, telefone, manual, API, automação), prazo, notas internas e um **histórico** com mensagens do cliente, respostas, notas, alterações de status, prioridade e atribuição, avisos de SLA e avaliações.

**Funis:** o padrão é *Novo → Em andamento → Aguardando cliente → Resolvido → Fechado*. Em *Configurações → Atendimento → Pipelines* você pode criar quantos funis quiser com etapas próprias; cada etapa tem um significado (*Novo*, *Aberto*, *Aguardando*, *Resolvido*, *Fechado*) e opcionalmente “Pausar SLA”.

**Visualizações:** lista ou kanban (arrastar e soltar entre etapas), filtros por status, prioridade, responsável (“Atribuídos a mim”, “Sem responsável”), equipe, categoria, origem, SLA (“vence em breve”, “estourado”) e busca (assunto, texto, contato, `#number`). Os filtros podem ser salvos como **visualização** – só para você ou para a equipe. **Ações em massa:** status, prioridade, atribuição, equipe, tag, mesclar, excluir.

**Mesclar:** duplicatas (p. ex. alguém escreveu duas vezes) em um único ticket: histórico, tags e contato passam para ele, os demais são fechados e apontam para o destino.

<a id="where-tickets-come-from"></a>
### De onde vêm os tickets

| Caminho | Como funciona |
| --- | --- |
| Conversas | Botão **Criar ticket** na conversa – vincula a conversa e leva a última mensagem do cliente. Se já existir um ticket, o botão leva até ele. |
| Caixa de e-mail de suporte | *Configurações → Atendimento → E-mail → ticket*: informe a URL exibida (`/hooks/<sub-account>/support-email?key=…`) como destino de um encaminhamento de e-mail (Cloudflare Email Workers, ImprovMX, Mailgun Routes …; JSON ou formulário com `from`, `to`, `subject`, `text`/`html`). Cada e-mail vira um ticket ou cai no ticket aberto do remetente; se o serviço enviar o mesmo e-mail de novo (mesmo `Message-Id`), ele só é aceito uma vez. |
| E-mails recebidos normais | mesma página: “Ticket se uma regra corresponder” (para o endereço de suporte, assunto contém, domínio do remetente) ou “todo e-mail”. Opcionalmente também e-mails da sincronização da caixa de entrada (IMAP) – a partir do momento em que você ativar, sem e-mails antigos. |
| Formulários | Formulário → Configurações → **Criar um ticket para cada envio** (prioridade, categoria, equipe). Um campo “Assunto”/“Pedido” vira o assunto, todas as respostas a descrição. |
| Portal do cliente | “Minhas solicitações” no portal de membros (veja abaixo). |
| Chamadas | Botão de ticket na lista de chamadas – com transcrição da caixa postal, chamada vinculada. |
| API / MCP / automação | `POST /api/tickets`, `ghl_create_ticket`, ação de automação **Criar ticket**. |

**Respostas no ticket** saem pelo envio normal (e-mail, SMS, chat ao vivo, WhatsApp) para o contato, também aparecem em Conversas e levam `[Ticket #123]` no assunto no caso de e-mail. Se o cliente responder (com este número, ou em qualquer canal enquanto um ticket estiver aberto), a mensagem cai no ticket; *Aguardando cliente* e *Resolvido* voltam então para *Em andamento*. Opcionalmente o HyperLevel envia uma **confirmação de recebimento** (Configurações → Atendimento → Respostas).

**Respostas prontas** com placeholders: `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (alternativa: `{{contact.first_name|du}}`). Enquanto você escreve, o HyperLevel sugere **artigos de ajuda** correspondentes (um clique insere título e link).

<a id="assignment"></a>
### Atribuição

*Configurações → Atendimento → Equipes e atribuição*: **Manual**, **Rodízio na equipe padrão** ou **por categoria** (regra categoria → equipe ou pessoa, senão rodízio). As equipes têm membros e distribuem os tickets em turnos; em um ticket, “↻ Próximo da equipe” escolhe manualmente. **Carga de trabalho** (aba em Tickets): tickets abertos, aguardando, urgentes e atrasados por pessoa, os resolvidos nos últimos 7 dias, os sem responsável.

## SLAs

Uma meta por prioridade para a **primeira resposta** e a **resolução** (horas, 8 h = um dia útil). “Horário comercial” conta apenas o horário de funcionamento da subconta (no fuso horário dela, sem feriados/dias de fechamento), “24 horas” cada minuto. Padrão: urgente 1 h/1 dia, alta 4 h/3 dias, normal 1 dia/5 dias, baixa 2/10 dias. Em uma etapa com “Pausar SLA” (*Aguardando cliente*), o tempo de resolução fica parado e depois continua com o tempo restante. Se a prioridade mudar, valem as novas metas; se um ticket resolvido for reaberto, o tempo de resolução recomeça.

Os temporizadores aparecem na lista, no kanban e no ticket (“Resposta em 3 h”, amarelo “vence em breve” a partir de 75% do tempo – ajustável, vermelho “atrasado”). O relógio em segundo plano grava aviso e estouro no histórico, notifica por push e dispara as automações **SLA prestes a vencer** e **SLA estourado**. Escalonamento integrado (pode ser desativado): notificar o responsável por e-mail + push, aumentar a prioridade em um nível, repassar a uma equipe. Mais por meio de uma automação (modelo “SLA estourado: prioridade alta + notificar equipe”): ação **Atualizar / escalar ticket** (status, prioridade “um nível acima”, equipe, responsável inclusive rodízio, nota, notificação) e **Notificar equipe**.

**Gatilhos de automação:** ticket criado, status do ticket alterado, ticket atribuído, SLA prestes a vencer, SLA estourado, health score caiu – com filtros (prioridade, categoria, funil, etapa, responsável, primeira resposta/resolução, cor). Para que cada ticket inicie a automação, marque “O contato pode entrar mais de uma vez” na automação. Na automação, os dados do ticket ficam disponíveis como `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}` etc.

<a id="dashboard"></a>
## Painel

*Tickets → Visão geral*: tickets abertos por status, prioridade e responsável, os sem responsável, SLA estourado / vencendo em breve, **taxa de SLA** (primeira resposta e resolução, cumpridos vs. perdidos), tempo médio de primeira resposta e de resolução, tendência (tickets abertos por dia, novos vs. resolvidos), CSAT e NPS – para 7, 30 ou 90 dias.

<a id="knowledge-base--help-center"></a>
## Base de conhecimento e central de ajuda

Categorias e artigos em Markdown (títulos, listas, links, imagens, avisos, código, links de vídeo) com prévia, rascunho/publicado, tags como termos de busca, título/descrição de SEO, `noindex`. Rascunhos podem ser vistos por um link de prévia secreto.

Você ativa a **central de ajuda** em *Configurações → Atendimento → Portal e central de ajuda* (endereço, título, saudação, cor, SEO, aviso “Não encontrou nada?”). Ela fica em `https://<your-domain>/help/<address>`, em cada domínio de site conectado da subconta em `/help` (também no `sitemap.xml` dele) e opcionalmente em um domínio próprio (p. ex. `help.company.com`, registro CNAME/A apontando para o servidor). Os visitantes buscam (título, tags, texto), navegam por categoria, avaliam artigos com “Isto foi útil?” (uma vez por visitante e dia) e chegam ao portal do cliente por “Enviar uma solicitação”. Cada página tem título, descrição, canonical, tags Open Graph e JSON-LD; `/help/<address>/sitemap.xml` lista todos os artigos. Visualizações e avaliações aparecem na lista de artigos.

Artigos publicados fluem automaticamente para o conhecimento do **assistente de IA** (sugestões de resposta, chatbot); o MCP busca com `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portal do cliente “Minhas solicitações”

No portal de membros (`/portal/<sub-account>/tickets`, link no alto e um cartão na página inicial): os clientes veem seus tickets com status (“Aguardando você”), leem as respostas da equipe, respondem e enviam novas solicitações (assunto, tema, mensagem). Nunca veem notas internas, atribuições ou detalhes de SLA. Contatos com um ticket (ou curso/comunidade) podem entrar; com “Todo contato com endereço de e-mail pode entrar”, todo contato conhecido. Os formulários no portal são protegidos contra páginas externas (origem + token).

<a id="satisfaction-csat--nps"></a>
## Satisfação (CSAT) e NPS

**CSAT:** quando um ticket é resolvido ou fechado, o contato (opcionalmente com atraso) recebe um link assinado – por e-mail com cinco botões de carinha, senão por SMS. A página pede de 1 a 5 e um comentário; só conta o envio (scanners de e-mail que abrem links não votam). O resultado aparece no ticket, no contato, no painel e em *Pesquisas → Satisfação* (média, parcela de satisfeitos, taxa de resposta, distribuição, comentários). Evento `csat.received`. A pesquisa sai uma vez por ticket: isso é anotado no ticket antes do envio – se o ticket for reaberto e resolvido de novo, nenhuma segunda é enviada (nem enquanto a primeira ainda está a caminho). *Enviar pesquisa* no ticket a envia deliberadamente mais uma vez; um clique duplo nele é rejeitado enquanto ela está a caminho. Uma pesquisa de satisfação conta juridicamente como publicidade: contatos com “Não perturbe”, com consentimento retirado ou sem consentimento pelo [portão de envio](consent.md#the-send-gate) não recebem uma (nem manualmente), e o e-mail traz o link de cancelamento de inscrição.

**NPS:** *Pesquisas → Recomendação* → pesquisa com uma pergunta, canal (e-mail/SMS), público (tags ou lista inteligente) e texto com `{{nps_link}}`. “Enviar” envia mensagem a todos os contatos correspondentes (sem “Não perturbe”) em segundo plano, “Enviar a novos contatos” depois só aos novos. Cada destinatário é reservado antes do envio, de modo que duas execuções ao mesmo tempo não enviam duas vezes; uma mensagem que estava em andamento durante uma reinicialização não é enviada de novo, mas contada como falha (“Envio interrompido”) após 30 minutos. Cada link é pessoal e assinado; as respostas (0–10 + motivo) podem ser alteradas. NPS = % de promotores (9–10) − % de detratores (0–6). Evento `nps.received`.

<a id="customer-health-score"></a>
## Health score do cliente

De 0 a 100 por contato com um semáforo (verde a partir de 70, amarelo a partir de 40 – ajustável) a partir de sinais ponderados: tickets abertos, tickets atrasados (SLA), última avaliação de CSAT, último NPS, dias desde a última atividade, faturas atrasadas, status do negócio (ganho/aberto/perdido no último ano) e engajamento por e-mail (aberturas/cliques nos últimos 90 dias). Cada sinal rende de 0 a 100 pontos; sinais sem dados não contam. Pesos, limiares e “caiu de” ficam em *Configurações → Atendimento → Health score*.

O score é recalculado assim que algo relevante acontece (ticket, avaliação, pagamento, negócio, mensagem, abertura de e-mail) e, fora isso, a cada 12 horas em segundo plano. Aparece como **coluna e filtro** em *Contatos* (também pode ser salvo em listas inteligentes) e no cartão **Atendimento** na página do contato (com detalhamento, tickets e pesquisas). Se a cor piorar ou o valor cair pelo menos 15 pontos, o gatilho **Health score caiu** é iniciado (`health_score.dropped` com `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Relatórios e importação

**Relatórios** (menu *Relatórios*): fontes *Tickets* (status/etapa, tipo de status, prioridade, categoria, origem, responsável, equipe, funil, tags, criado/primeira resposta/resolvido/fechado em, tempo de primeira resposta e de resolução em minutos, SLA estourado – geral, primeira resposta, resolução –, CSAT; métricas taxa de SLA, taxa de resolução, primeira resposta média, tempo médio de resolução), *Satisfação (CSAT)* (nota, satisfeito sim/não, comentário, responsável; nota média, parcela de satisfeitos), *Recomendação (NPS)* (nota, promotor/neutro/detrator, pesquisa; NPS) e *Health score do cliente* (score, semáforo, variação) – cada uma com campos do contato. Permissões: área *Atendimento* (health score: *Contatos*).

**Importação do HubSpot** (*Configurações → Importar*, parte “Tickets”): tickets do HubSpot viram tickets do HyperLevel – funil pelo nome (senão o primeiro), etapa pelo nome ou significado (“New” → Novo, “Waiting on contact” → Aguardando cliente, “Waiting on us” → Em andamento, “Closed” → Fechado), prioridade LOW/MEDIUM/HIGH/URGENT → baixa/normal/alta/urgente, responsável e contato como no restante da importação, data de criação original. Uma segunda execução atualiza em vez de duplicar (ID do HubSpot no ticket). Tickets importados não recebem prazos de SLA e não disparam automações.

<a id="api-mcp--events"></a>
## API, MCP e eventos

Endpoints: [docs/api.md](api.md#service-helpdesk). Ferramentas MCP: `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Eventos (webhooks e automações, todos com `ticketId` e `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, `contactId` se houver um contato anexado): `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). Além de `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`), `health_score.dropped`.

<a id="for-developers"></a>
## Para desenvolvedores

Módulos: `server/modules/tickets.ts` (tabelas, tickets, funis, equipes, visualizações, respostas prontas, configurações, e-mail → ticket, formulários, ações de automação, MCP), `helpdesk-sla.ts` (relógio de SLA, escalonamento, painel, carga de trabalho), `knowledge-base.ts` (artigos, central de ajuda, busca, conhecimento de IA), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (via `app.services.portalKit`). Lógica compartilhada: `server/services/tickets.ts` (criar/alterar/responder/mesclar, roteamento de entrada), blocos puros em `services/helpdesk.ts`, `services/helpdesk-sla.ts` (cálculo de horário comercial) e `services/health-score.ts`. Outros módulos podem criar tickets por `app.services.helpdesk.createTicket/updateTicket`, importações passam por `app.services.ticketsImport` (idempotente por `external_source` + `external_id`); `helpdesk-reports.ts` registra as fontes de relatório; novo conhecimento para o assistente de IA entra por `app.services.aiKnowledge`.
