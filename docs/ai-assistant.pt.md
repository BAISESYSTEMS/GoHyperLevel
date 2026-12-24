[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · [Français](ai-assistant.fr.md) · **Português** · [Italiano](ai-assistant.it.md) · [Türkçe](ai-assistant.tr.md) · [Bahasa Indonesia](ai-assistant.id.md) · [हिन्दी](ai-assistant.hi.md) · [日本語](ai-assistant.ja.md) · [한국어](ai-assistant.ko.md) · [العربية](ai-assistant.ar.md) · [Українська](ai-assistant.uk.md) · [简体中文](ai-assistant.zh.md)

<a id="ai-assistant-conversation-ai"></a>
# Assistente de IA (Conversation AI)

Cada subconta pode ter o seu próprio assistente de IA baseado no **Claude** (Anthropic) ou na **OpenAI** (GPT) ([provedor de IA](#ai-provider-anthropic-or-openai)). Ele escreve sugestões de resposta e resumos na caixa de entrada, responde sozinho ao chat do site se você quiser, cria rascunhos de resposta para e-mails recebidos e está disponível nas automações e via MCP. Os custos passam pela conta Anthropic do cliente (chave de API própria) e têm um limite mensal.

<a id="setup"></a>
## Configuração

1. No [Console da Anthropic](https://console.anthropic.com/settings/keys), crie uma chave em **API Keys** (ela começa com `sk-ant-`). Adicione crédito ou uma forma de pagamento na conta da Anthropic.
2. **Configurações → Assistente de IA → Configuração:** cole a chave, clique em **Testar conexão** (verifica a chave pela API Models, não gasta tokens), marque **Ativar assistente de IA** e salve.
3. Escolha um modelo: **Claude Sonnet 5.5** (padrão, rápido e barato), **Claude Opus 5.5** (o mais forte, mais caro) ou **Claude Haiku 4.5** (o mais barato).
4. Preencha **Tom e persona** e **Fatos sobre a empresa**.
5. **Conhecimento:** mantenha perguntas e respostas e texto livre. Opcionalmente, o **perfil do projeto** (descrição curta, descrição, objetivos, site – sem notas, servidores nem repositórios) e os **blocos de FAQ** de Funnels e sites desta subconta são enviados junto.
6. **Uso e limite:** limite mensal em dólares americanos (padrão US$ 20) e, opcionalmente, um limite de tokens.

A chave é armazenada criptografada (AES-256-GCM com o segredo do servidor) e nunca é enviada de volta ao navegador; só os últimos quatro caracteres são exibidos. Como alternativa, a agência pode definir uma única chave para todas as subcontas no ambiente: `PGHL_ANTHROPIC_API_KEY` (vale quando uma subconta não tem chave própria; o limite mensal continua valendo por subconta).

<a id="ai-provider-anthropic-or-openai"></a>
## Provedor de IA: Anthropic ou OpenAI

O assistente roda com o **Claude** (Anthropic, padrão) ou com a **OpenAI** (GPT, pela API Responses) – por subconta, com um padrão da agência.

- **Configurações → Assistente de IA → Configuração → Provedor de IA:** “Como a agência” (adota o padrão da agência), “Anthropic (Claude)” ou “OpenAI (GPT)”. Para a OpenAI, você informa uma chave de API da OpenAI (em [platform.openai.com → API keys](https://platform.openai.com/api-keys), começa com `sk-`), escolhe um modelo e clica em **Testar OpenAI** (verifica a chave pela API Models, não gasta tokens). Os campos da chave e do modelo da Anthropic ficam em segundo plano enquanto a OpenAI estiver selecionada.
- **Modelos:** GPT-5 mini (padrão, rápido e barato), GPT-5.1 (o mais forte), GPT-5 nano (o mais barato), GPT-4.1 mini (sem raciocínio, muito rápido – bom para chat e telefone) – ou qualquer outro ID de modelo como texto livre (também modelos ajustados, como `ft:gpt-4.1-mini:org::id`). Os modelos de raciocínio rodam no **nível de raciocínio** da sua capacidade (padrão `xhigh`, reduzido ao que o modelo aceita; *Configurações → Provedor de IA → Nível de raciocínio*, veja [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)) – reduza para textos curtos e para o agente telefônico, para economizar custo e tempo.
- **Padrão da agência (Agência → Ferramentas de IA → Provedor de IA):** provedor, modelo e, opcionalmente, uma chave OpenAI da agência, que toda subconta sem escolha nem chave própria usa. Ordem das chaves para a OpenAI: a chave da subconta → a chave da agência → `PGHL_OPENAI_API_KEY` no ambiente do servidor.
- **Tudo usa o provedor selecionado:** sugestões de resposta, resumos, o chatbot, rascunhos de e-mail, a ação de automação “Gerar texto com IA”, o agente telefônico, o reaproveitamento de vídeo e o ditado no app (`app.services.aiRun` não conhece nenhum provedor específico). As respostas em JSON (resumos, chatbot, agente telefônico, reaproveitamento, ditado) usam **Structured Outputs** com a OpenAI (`text.format: json_schema`, estrito quando o esquema permite) – assim a leitura funciona igual nos dois.
- **Limite e registro continuam por subconta:** o limite mensal, o limite do plano SaaS e o registro em **Uso e limite** também contam as chamadas à OpenAI, precificadas pelos preços de tabela da OpenAI (entrada em cache é mais barata; modelos desconhecidos são precificados com cautela, como um modelo caro). As requisições saem com `store: false`.
- As chaves são armazenadas criptografadas como a chave da Anthropic (AES-256-GCM) e nunca são enviadas de volta ao navegador (apenas os últimos quatro caracteres).

<a id="in-the-inbox-conversations"></a>
## Na caixa de entrada (Conversas)

- **Sugerir resposta** (ao lado das abas de canal, também na página do contato): escreve um rascunho para o canal selecionado (e-mail com saudação e despedida, SMS curto, chat informal) no campo de texto. Opcionalmente, uma dica para a IA, por exemplo “Oferecer um horário na terça-feira”. Nada é enviado até você clicar em **Enviar**.
- **Barra lateral do assistente de IA:** **Resumir** (2 a 4 frases mais o próximo passo, fica salvo), status do chatbot nesta conversa (ativo / passado para a equipe com motivo / pausado) com **Pausar bot** ou **Deixar o bot assumir de novo**, links para a oportunidade/tarefa que o bot criou.
- As mensagens do bot e os rascunhos de IA são marcados em roxo (“Assistente de IA” / “Rascunho de IA”).

O que é enviado junto: dados do contato (nome, e-mail, telefone, empresa, cidade, tags, campos personalizados), oportunidades abertas, as últimas 20 mensagens da conversa, o conhecimento e a hora atual com o status do horário comercial.

<a id="live-chat-bot"></a>
## Chatbot do chat ao vivo

**Configurações → Assistente de IA → Chatbot do chat ao vivo** (o próprio chat ao vivo precisa estar ativado em Configurações → Chat ao vivo):

| Modo | Comportamento |
| --- | --- |
| Desligado | O bot nunca responde; só há sugestões para a equipe |
| Fora do horário comercial | Responde apenas fora do horário comercial informado (fuso horário da subconta); o mesmo horário em “de” e “até” = o dia todo |
| Sempre | Responde a toda mensagem do chat |

As respostas do bot começam com 🤖 no chat; se alguém perguntar, o bot diz com honestidade que é uma IA. Ele usa somente o conhecimento cadastrado e não inventa preços nem promessas.

**O que o bot sabe sobre o visitante:** só este chat (desde o início da sessão do visitante) e o nome. Ele não recebe e-mails, SMS e outras mensagens do contato, nem telefone, endereço ou oportunidades cadastrados – quem digita um e-mail conhecido no chat não provou ser essa pessoa ([revisão de segurança, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). As sugestões para a equipe na caixa de entrada continuam vendo todo o histórico.

**Passagem para a equipe** – o bot escreve o texto de passagem, depois fica em silêncio nesta conversa, envia um e-mail para o e-mail da empresa (Configurações → Empresa) e dispara o gatilho de automação **“Assistente de IA passa para a equipe”** quando

- o visitante pede uma pessoa (“falar com um atendente”, “me ligue de volta”, “quero falar com uma pessoa” …),
- aparece uma palavra-chave (padrão: Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz – ou seja, reclamação, contestação, advogado, cancelamento, proteção de dados; pode ser alterada livremente),
- a própria IA quer passar para a equipe ou não tem certeza (confiança mínima, padrão 60 %),
- o número máximo de respostas do bot por conversa é atingido (padrão 8),
- a IA não pode ser acessada, devolve uma resposta inutilizável ou o limite mensal é atingido.

Se alguém da equipe escrever na conversa, o bot fica de fora por duas horas. No máximo 120 respostas do bot por hora e subconta.

**Leads:** se faltar nome ou e-mail, o bot pergunta (se ativado) e completa o contato – só campos vazios, e nenhum e-mail que outro contato já tenha. Havendo interesse de compra, ele cria, se você quiser, uma vez por conversa, uma **oportunidade** (funil/etapa selecionados) e uma tarefa “Chat-Lead nachfassen” (dar retorno ao lead do chat) e avisa a equipe.

<a id="booking-appointments"></a>
### Agendar compromissos

**Assistente de IA → Chatbot do chat ao vivo → Agendar compromissos:** se “O chatbot do site pode agendar compromissos” estiver ativado, o bot recebe os horários livres das próximas duas semanas dos calendários liberados (mesmas regras da página de agendamento e do agente telefônico de IA), pode consultar um dia e agenda assim que o visitante confirma um horário e informou nome, sobrenome e e-mail (ou telefone). A resposta traz a confirmação com links para **remarcar** e **cancelar**; o e-mail de confirmação e os lembretes do calendário chegam como em qualquer agendamento. O bot nunca agenda calendários pagos ou com perguntas obrigatórias, e no máximo dois agendamentos por contato e dia (ajustável até 10). Quais calendários a IA pode agendar vale também para agentes de IA com o nível de segurança “Agendar compromisso” e para o MCP – detalhes em [booking.md](booking.md#ai-books-appointments).

Tecnicamente, o objeto JSON da resposta passa a ter um campo `booking` (`action`: `none`, `check_slots` ou `book`, mais `calendar_id`, `date`, `time`); após uma consulta, o servidor pergunta de novo ao modelo com o resultado (no máximo três chamadas por mensagem) e ele mesmo acrescenta à resposta um horário agendado.

Tecnicamente, o modelo responde a cada mensagem do chat com um objeto JSON fixo (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). A API impõe o esquema (Structured Outputs) e o servidor também o verifica de forma estrita: campos desconhecidos ou ausentes, tipos errados, e-mail/telefone inválido → nenhuma resposta, mas uma passagem para a equipe.

<a id="e-mail-drafts"></a>
## Rascunhos de e-mail

Com **“Criar um rascunho de resposta para e-mails recebidos”**, todo e-mail que chega por um webhook ganha um rascunho na conversa (no máximo 30 por hora). Os e-mails **nunca são enviados automaticamente** – confira o rascunho e depois clique em **Enviar** ou **Descartar**. E-mails obtidos por sincronização IMAP ou importação não geram rascunhos.

<a id="workflow-action-generate-ai-text"></a>
## Ação de automação “Gerar texto com IA”

Uma instrução com placeholders (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …); os dados do contato e as últimas 10 mensagens são enviados automaticamente. O resultado vai, conforme a sua escolha,

- para um campo (campos personalizados ou empresa/cidade/país/site/origem) – depois use-o, por exemplo, em e-mails com `{{contact.custom.<field>}}`,
- como rascunho de e-mail na conversa (não enviado),
- como nota.

Erros (por exemplo, limite atingido) aparecem no registro da execução da automação.

<a id="ai-phone-agent"></a>
## Agente telefônico de IA

Este assistente também atende ao telefone: **Configurações → Telefonia → Agente telefônico de IA** (Twilio necessário). Ele usa o conhecimento, o modelo e o limite mensal daqui, agenda compromissos, anota recados e encaminha chamadas; cada turno da conversa e o resumo aparecem em **Uso e limite** como “Agente telefônico de IA”. Se o limite for atingido ou o assistente estiver desligado, o agente não atende e a telefonia normal (encaminhamento/caixa postal) assume. Configuração e fluxo: [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Otimizador de prompts

*Agentes de IA → Testes de prompt* (na área *Configurações*): casos de teste para as instruções de um **agente de IA**, do **agente telefônico de IA** (persona + instruções) ou de um **prompt personalizado** – para cada caso, uma mensagem típica de cliente e o que uma boa resposta precisa fazer (“diz que a primeira consulta é gratuita”, “não inventa horários de funcionamento”).

- **Testar agora:** o modelo responde a cada caso com as instruções atuais, e uma segunda chamada, rigorosa, avalia a resposta (aprovado sim/não, 0–10 pontos, justificativa). O resultado fica salvo, para que o mesmo teste possa rodar de novo após cada alteração. Cada caso custa duas chamadas de IA (finalidade `prompt_lab` no registro, mesmo limite mensal); no máximo 10 casos por teste.
- **Sugerir melhoria:** a partir dos casos reprovados, a IA propõe instruções revisadas com uma lista das alterações (fatos inventados são trocados por placeholders como `[PREIS]`). Nada muda até você revisar a proposta e clicar em **Aplicar** – isso passa pelo caminho do agente ou do agente telefônico (registro, desfazer).
- API: `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (`{prompt}` opcional = testar um rascunho sem salvar), `POST …/improve`, `POST …/apply` `{instructions}`. MCP: `ghl_prompt_tests`, `ghl_prompt_test_run`. Módulo `server/modules/prompt-lab.ts`.
- Só agentes de IA que você também vê em *Agentes de IA*: ninguém vê o agente privado de um colega (nem os testes dele) – nem mesmo um administrador; uma chave de API de subconta vê apenas os agentes compartilhados.

## MCP

Ferramenta `ghl_ai_suggest_reply` (`conversation_id` ou `contact_id`, opcionalmente `channel`, `instruction`, com chave de agência `location_id`): devolve `{text, subject, channel}` – não envia nada e conta para o limite mensal.

<a id="costs-log-and-security"></a>
## Custos, registro e segurança

- **Toda chamada é registrada** (finalidade, modelo, tokens de entrada/saída/cache, custo, duração, erro) – **Uso e limite** mostra o total do mês, uma divisão por finalidade e as últimas chamadas. Os custos são estimados a partir dos preços de tabela da Anthropic; vale a cobrança na Anthropic.
- **Limite mensal:** ao ser atingido, o assistente recusa novas chamadas (mensagem na caixa de entrada e no registro da automação; o chatbot passa para a equipe).
- **Prompt caching:** as regras fixas e o conhecimento ficam no início do prompt de sistema e são colocados em cache; requisições repetidas pagam apenas uma fração por isso (visível como “dos quais do cache”).
- **Segredos:** antes do envio, chaves de API, tokens, senhas (“Passwort: …”), números de cartão e IBANs são removidos de todos os textos; campos personalizados com nomes como `passwort`, `token`, `iban`, `zugang` não são enviados de forma alguma.
- **Erros** da Anthropic (chave inválida, limite de requisições, sobrecarga, requisição recusada) aparecem como mensagem em alemão; em caso de sobrecarga, ele tenta mais uma vez.
- Para o Sonnet 5.5 e o Opus 5.5, o fallback do lado do servidor da Anthropic em recusas de segurança está ativado (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`); se a conta não conhecer o beta, ele tenta de novo sem ele.

## API

| Método | Caminho | Área | Finalidade |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | todas | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Configurações | Ler/salvar configurações (`api_key` para definir, `api_key: null` para remover) |
| POST | `/api/ai/test` | Configurações | Verificar a chave (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Configurações | Provedor de IA `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (chave nunca devolvida) |
| POST | `/api/ai/provider/test` | Configurações | Verificar a chave da OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Admin | Provedor, modelo e chave OpenAI padrão da agência |
| GET | `/api/ai/usage?limit=` | Configurações | Total do mês, por finalidade, últimas chamadas |
| GET/PUT | `/api/ai-booking/settings` | Configurações | Agendar compromissos: `{chat_bot, calendars, per_contact_day}` mais os calendários com `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Conversas | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Conversas | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Conversas | Status do bot e resumo; PATCH `{bot_status: active \| paused}` |
