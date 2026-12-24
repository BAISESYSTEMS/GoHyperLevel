[English](werkstatt.md) · [Español](werkstatt.es.md) · [Français](werkstatt.fr.md) · **Português** · [Italiano](werkstatt.it.md) · [Türkçe](werkstatt.tr.md) · [Bahasa Indonesia](werkstatt.id.md) · [हिन्दी](werkstatt.hi.md) · [日本語](werkstatt.ja.md) · [한국어](werkstatt.ko.md) · [العربية](werkstatt.ar.md) · [Українська](werkstatt.uk.md) · [简体中文](werkstatt.zh.md)

<a id="werkstatt-plugins-and-marktplatz"></a>
# Werkstatt, plugins e Marktplatz

Os desejos que as pessoas enviam são construídos por agentes de IA – primeiro apenas para a pessoa (ou subconta) que os desejou e depois, se provarem que são bons, para todos.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- A **Werkstatt** (a Oficina, `/app/werkstatt`) é onde um desejo é construído: *Mandar construir* em um desejo (ou na tela de conclusão de "Novo desejo") faz a IA propor um plano, quem pediu o confirma, e a construção roda com um log, controle de custos e um orçamento mensal por subconta.
- O **Marktplatz** (o Marketplace, `/app/marktplatz`) é onde os plugins são descobertos e instalados – com categorias, busca, capturas de tela, avaliações, número de instalações, telas de consentimento, atualizações e desinstalação.
- **Plugins** são pequenos aplicativos que rodam em uma sandbox: uma página de menu, um painel na página de contato/oportunidade, um widget do painel, uma ação de automação ou uma tarefa agendada.

Os dois nomes ficam em uma única constante, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts); renomeie-os ali e as mensagens do servidor e o aplicativo web acompanham. A interface está em alemão; esta página está em português.

- [Capturas de tela](#screenshots)
- [Arquitetura](#architecture)
- [Diretrizes, aprovação e orçamento](#policy-approval-and-budget)
- [Modelo mínimo e Denkstufe](#model-gate-and-denkstufe)
- [Sicherheitsnetz](#sicherheitsnetz)
- [No chat do agente](#in-the-agent-chat)
- [Licença: núcleo AGPL e Pro](#license-agpl-core-and-pro)
- [Modelo de segurança](#security-model)
- [Escrever um plugin à mão](#writing-a-plugin-by-hand)
- [Marktplatz](#marktplatz)
- [Nível 3: funções do núcleo e feature flags](#stage-3-core-features-and-feature-flags)
- [Ferramentas MCP e o agente](#mcp-tools-and-the-agent)
- [Configuração](#configuration)
- [Teste de fumaça ao vivo](#live-smoke-test)
- [Como testar a Werkstatt](#so-testest-du-die-werkstatt) (guia para testadores)

<a id="screenshots"></a>
## Capturas de tela

| | Claro | Escuro | Celular |
| --- | --- | --- | --- |
| O plano de construção (o que é criado, permissões, custo) | [![Plano](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Plano, escuro](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Plano, celular](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Um plugin em execução (Deal-Ampel, iframe em sandbox) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, escuro](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, celular](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| O Marktplatz | [![Marktplatz](assets/marktplatz.png)](assets/marktplatz.png) | [![Marktplatz, escuro](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marktplatz, celular](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

O Sicherheitsnetz e o chat do agente (feitos por `scripts/werkstatt-safety-screenshots.ts`, IA roteirizada, dados de demonstração fictícios):

| | Claro | Escuro | Celular |
| --- | --- | --- | --- |
| Chat do agente: o plano como cartão, confirmado com o próprio botão da pessoa | [![Plano no chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Plano no chat, escuro](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Plano no chat, celular](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat do agente: concluído, com a prévia em sandbox, Abrir / Mandar alterar / Descartar | [![Chat concluído](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Chat concluído, escuro](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Chat concluído, celular](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat do agente: "mach die Karten kräftiger" → versão 2 com o resumo das diferenças | [![Alteração no chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Alteração no chat, escuro](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Alteração no chat, celular](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Diálogo de publicação: revisão e segunda opinião lado a lado | [![Publicação](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Publicação, escuro](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Publicação, celular](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Versões com seus selos e as diferenças | [![Versões](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versões, escuro](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versões, celular](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| O modelo mínimo diz não (um modelo comum está conectado) | [![Modelo mínimo](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Modelo mínimo, escuro](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Modelo mínimo, celular](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Diretrizes: Mindest-Modell (modelo mínimo) | [![Regra de modelo](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Regra de modelo, escuro](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Regra de modelo, celular](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Provedores de IA → Nível de raciocínio (Denkstufe) | [![Denkstufe](assets/ai-effort.png)](assets/ai-effort.png) | [![Denkstufe, escuro](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Denkstufe, celular](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

A página de detalhes de um plugin com a prévia ao vivo ([imagem](assets/marktplatz-detail.png)), um pedido concluído com seu log ([imagem](assets/werkstatt-build-done.png)) e a tela de diretrizes ([imagem](assets/werkstatt-policy.png)). Elas são feitas a partir de uma instância de demonstração fictícia por `scripts/werkstatt-screenshots.ts` (IA roteirizada, sem chaves; veja [Configuração](#configuration)).

<a id="architecture"></a>
## Arquitetura

Tudo é um conjunto próprio de módulos; nada foi acrescentado aos módulos de funções existentes, exceto pequenos pontos de integração (`app.services`, uma lista de guardas, o registro de ações de automação).

| Módulo | O que faz |
| --- | --- |
| `modules/werkstatt.ts` | Construções: análise → plano → consentimento → (aprovação) → construção, log, progresso, custo, notificações no aplicativo, diretrizes, simulação |
| `modules/plugins.ts` | Armazenamento de plugins (versões, instalações, escopos de distribuição), a rota da ponte, as rotas de interface isoladas, a ação de automação `plugin_action`, o agendador de tarefas, exportação/importação |
| `modules/marktplatz.ts` | Catálogo, instalação com consentimento, atualizações, avaliações, capturas de tela, revisão de segurança por IA e publicação |
| `modules/werkstatt-core.ts` | Nível 3: especificação + issue no GitHub para um agente de código, acompanhamento do status, "im Kern enthalten" (incluído no núcleo) |
| `modules/werkstatt-tools.ts` | Ferramentas MCP e a dica para o agente |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` e a tela de administração |
| `modules/ai-effort.ts` | Configurações do nível de raciocínio (padrão da agência, por capacidade, por subconta) para `aiRun` e o chat do agente |
| `modules/license.ts` | `app.services.license.has('pro')` – um stub que diz sim enquanto não existir um sistema de licenças |
| `services/werkstatt/*` | Lógica pura: manifesto, verificações estáticas, ponte, executor em sandbox, etapas declarativas, prompts de geração, diretrizes, saúde, modelo mínimo (`modelgate.ts`, `models.ts`), assinatura (`signing.ts`, `trust.ts`), segunda opinião, diferenças entre versões e selos |
| `services/ai-effort.ts` | Qual nível de raciocínio um modelo assume e o que cada provedor recebe |
| `web/src/werkstatt/ChatCards.tsx` | Os cartões do chat do agente (plano, progresso ao vivo, prévia, diferenças) – um chunk carregado sob demanda |

**Dois níveis de construção.** A IA (por meio de `app.services.aiRun`, portanto funciona com Anthropic, OpenAI e qualquer conexão compatível com OpenAI, como OpenRouter; saída estruturada) decide para cada desejo:

1. **Stufe 1 "Einrichtung"** (nível 1 "Configuração") – sem código. Um plano feito de blocos existentes, criado pela API normal como o usuário que pediu, apenas na subconta dele: automações (como rascunhos), campos personalizados, objetos personalizados, propriedades, relatórios, painéis, agentes de IA personalizados (privados), modelos, formulários, pipelines, tags. Tudo pode ser desfeito.
2. **Stufe 2 "Mini-App"** (nível 2 "Miniapp") – um plugin: manifesto + interface + lógica de servidor opcional. A IA é tratada como um autor não confiável: sua saída é analisada, validada, verificada estaticamente e autotestada na sandbox; os problemas voltam para o modelo (até o número de *rodadas de correção* das diretrizes, padrão 2) antes que a construção desista com uma mensagem legível. O log permanece.

**A vida de um pedido:** `planning` → `planned` (o plano: o que é criado, permissões, custo estimado) → `awaiting_approval` (somente se as diretrizes pedirem) → `building` → `done` | `failed`; `cancelled`, `rejected` e `undone` são os outros desfechos. Enquanto trabalha, a construção mostra uma linha de progresso com os nomes das etapas ("Schritt 2 von 3: …", "Plugin wird überarbeitet (Versuch 2 von 3)") – a página consulta o servidor a cada 1,5 s.

**Notificações.** Plano pronto, aprovação necessária, aprovado/recusado, concluído/falhou: uma entrada no aplicativo (faixa na página da Werkstatt, selo sob o item de menu), uma notificação push e – para decisões que alguém está aguardando – um e-mail. O pedido de aprovação vai para todos os admins com dois botões push *Aprovar* / *Recusar* e dois links no e-mail (`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Os links apenas **abrem** o pedido com seu plano e um diálogo de confirmação – nada é decidido por um link nem por um toque em um botão da própria notificação. O tipo de push `werkstatt` pode ser desativado por usuário, como os outros tipos; os e-mails respeitam a chave "E-Mail bei Antworten" (e-mail em caso de respostas) de *Erros e desejos*. Pedidos e alertas que pertencem a uma subconta também chegam ao feed de notificações do aplicativo de celular (`/api/mobile/feed`, tipo de evento `werkstatt`); versões do aplicativo que não conhecem esse tipo o ignoram.

**Ciclo de vida do plugin.** Um plugin tem versões (`1.0.0`, `1.0.1`, …) com um registro de alterações; a primeira começa como **privada** (apenas seu autor). *Mandar alterar* escreve uma nova versão a partir de um retorno no chat (a estimativa é mostrada primeiro); as versões antigas permanecem e podem ser restauradas. Uma versão que pede mais permissões do que a ativa precisa de um novo consentimento antes de se tornar ativa. Escopos de distribuição: `private` → `location` (a subconta) → `agency` (todas as subcontas, somente admins) → `marketplace` (somente admins, após a revisão de segurança).

<a id="policy-approval-and-budget"></a>
## Diretrizes, aprovação e orçamento

*Oficina → Políticas* (admins; para toda a agência, armazenadas em `agency_settings`). Os padrões são seguros:

| Configuração | Padrão | Significado |
| --- | --- | --- |
| Quem pode construir (`who`) | `admins` | `admins`, `team` (pessoas com a permissão "Configurações") ou `everyone` (todos) de uma subconta |
| Pessoas / subcontas permitidas adicionalmente (`allow_users`, `allow_locations`) | vazio | Apenas concede: essas pessoas (ou todos nessas subcontas) podem construir mesmo quando `who` é `admins`. Nunca restringe um `who` mais amplo. |
| Aprovação (`approval`) | ativada | Construções de não admins aguardam a aprovação de um admin |
| Orçamento (`budget_usd`, `budgets`) | 5 $ por subconta e por mês | Todo custo de IA da Werkstatt (planos, construções, alterações, revisões, especificações) conta; quando ele se esgota, nada novo começa. Valor próprio por subconta é possível. |
| Rodadas de correção (`repair_rounds`) | 2 | Quantas vezes o modelo pode reparar uma resposta inutilizável ou uma verificação que falhou (0–4) |
| Lógica de servidor (`server_logic`) | `script` | `script` (sandbox), `declarative` (somente etapas) ou `off` |
| Hosts externos (`allowed_hosts`) | nenhum | Hosts que um plugin pode declarar para imagens/fontes/scripts/conexões |
| Desligamento de emergência (`kill`) | 10 erros em 10 min e ≥ 50 %, ou uma média de 8000 ms em ≥ 10 chamadas | Veja [Desligamento de emergência](#kill-switch) |
| Modelo mínimo (`model_gate`) | ativado, as quatro famílias, versões mais novas, Stufe 1 com o modelo normal | Veja [Modelo mínimo](#model-gate-mindest-modell) |
| Segunda opinião (`second_opinion`) | ativada | Pro; a publicação aguarda uma segunda opinião quando um segundo modelo está conectado |
| Plugins assinados (`trusted_keys`) | nenhum | Chaves públicas Ed25519 cujos bundles assinados contam como „signiert“ (assinado) (as chaves HyperLevel vêm embutidas) |
| Funções do núcleo (`core`) | – | Repositório GitHub, agente (`@codex` / `@claude`), subconta que guarda o token do GitHub |

Custos: o plano mostra o modelo e uma estimativa (caso típico e pior caso com rodadas de correção) antes de quem pediu confirmar; o custo real da construção (pelo uso informado pelo provedor) é somado ao pedido e ao total do mês. A conexão de IA usada é aquela que `aiRun` resolve para a subconta: o roteamento BYOK para "Text" (o da própria subconta ou o da agência); caso contrário, a própria chave Anthropic/OpenAI do assistente. **O Assistente de IA precisa estar ativado na subconta** (Configurações → Assistente de IA) – a Werkstatt mostra exatamente isso como dica quando não está.

<a id="model-gate-and-denkstufe"></a>
## Modelo mínimo e Denkstufe

<a id="model-gate-mindest-modell"></a>
### Modelo mínimo (Mindest-Modell)

Escrever código e julgá-lo só é tão bom quanto o modelo por trás disso. Por isso a Werkstatt trabalha apenas com um **modelo de ponta**: *Oficina → Políticas → Modelo mínimo*. Quatro famílias vêm embutidas, reconhecidas sem diferenciar maiúsculas e minúsculas e também atrás de um prefixo de fornecedor do OpenRouter (`anthropic/claude-opus-5.5`):

| Família | Padrões |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **Versões mais novas dessas famílias** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) também contam (chave, ativada por padrão). As versões são comparadas, não adivinhadas: `claude-opus-4-20250514` não é mais nova.
- Admins podem desativar as famílias uma a uma e adicionar **padrões próprios** (`*my-model*`; globs com pelo menos três caracteres fixos, portanto nada de `*` genérico).
- **A Stufe 1 pode usar o modelo normal** (chave, ativada por padrão): planejar e construir uma configuração a partir de blocos existentes (sem código) funciona com o que estiver conectado. Um plano de Mini-App feito com um modelo mais fraco é mostrado com a recusa; *Recriar plano* o planeja de novo assim que um modelo de ponta estiver conectado.
- O que passa pelo controle: escrever plugins (`werkstatt_build`, também "Mandar alterar"), a revisão de segurança e a segunda opinião, especificações para o núcleo – e, com a Stufe 1 desativada, também o plano. A verificação acontece antes de gastar um único token e novamente quando a construção começa.
- A recusa é escrita em alemão simples, com um link: „Für die Werkstatt brauchst du ein Spitzenmodell (z. B. GPT-6 Sol, Astra, Claude Opus 5.5 oder Fable 5.5) – aktuell ist „…“ eingestellt. Wähle unter Einstellungen → KI-Anbieter bei „Werkstatt“ ein passendes Modell (`/app/settings/ai-providers`).“ (Para a Werkstatt você precisa de um modelo de ponta …; escolha em Configurações → Provedores de IA, em „Oficina“, um modelo adequado.) Membros são orientados a pedir a um admin.

**Qual modelo atende a Werkstatt** é uma capacidade de roteamento própria em *Configurações → Provedores de IA → Qual modelo para quê?*: **Werkstatt** (construções, alterações, planos, especificações; recorre a **Text**) e **Werkstatt: Zweitmeinung** (o segundo revisor, veja [Sicherheitsnetz](#sicherheitsnetz)). Um ID de modelo pode ser digitado para qualquer um dos dois.

<a id="denkstufe-reasoning-effort"></a>
### Denkstufe (nível de raciocínio)

*Configurações → Provedores de IA → Nível de raciocínio*: o quanto os modelos pensam. Um **nível de raciocínio (padrão)** – embutido: **máximo (`xhigh`)** – e um nível opcional por capacidade: agente de IA, Werkstatt (construção, alteração, especificações), Werkstatt (revisão, segunda opinião), textos rápidos de IA, resumos, agente telefônico. Ele pode ser definido para toda a agência e, opcionalmente, por subconta (o valor próprio da subconta prevalece). Um nível mais alto custa mais tokens e demora mais; agente telefônico e textos rápidos geralmente se saem bem com um nível mais baixo. **A Werkstatt nunca fica abaixo de „hoch“ (alto)** – uma configuração inferior é elevada.

O que um provedor recebe:

| Protocolo | Parâmetro |
| --- | --- |
| Anthropic Messages | `output_config.effort` (família Claude 5; Haiku não tem) |
| OpenAI Responses | `reasoning.effort` (gpt-5, série o, gpt-6) |
| Chat Completions compatível com OpenAI (OpenAI, Azure, a camada do Gemini, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Um modelo que não aceita o nível recebe o **mais alto que suporta** e informa isso no log da construção: *„KI: claude-sonnet-5-5 · Denkstufe hoch (xhigh → high, vom Modell nicht unterstützt)“*. Um modelo sem nenhum controle de raciocínio não recebe nada nas chamadas do dia a dia. Se um provedor recusar o nível, uma chamada do dia a dia é repetida uma vez sem ele; a Werkstatt (que não pode pensar menos em silêncio) falha, em vez disso, com uma mensagem clara. Modelo e nível de raciocínio são mostrados em toda construção, em toda versão de plugin (fileira de selos) e na simulação. Veja `services/ai-effort.ts` para a tabela de modelos.

## Sicherheitsnetz

A rede de segurança em torno do que os agentes de IA constroem, da primeira linha até o Marktplatz:

- **Antes de rodar:** verificações estáticas, o autoteste na sandbox com **uma execução de fumaça por ponto de entrada** (página, cada painel com o contexto do seu contato ou oportunidade, cada widget, cada ação e tarefa) – um painel que trava reprova a versão mesmo que a página funcione.
- **Fileira de selos em cada versão** (página do plugin → *Versões*): estático ✓ · testes ✓ (com „3/3 Einstiegspunkte“, pontos de entrada) · revisão de segurança aprovada · segunda opinião · assinado / „ungeprüft“ (não verificado) · modelo e nível de raciocínio. Abaixo do registro de alterações, um resumo das diferenças diz o que mudou (novas permissões, pontos de entrada, linhas de código de interface e de servidor).
- **Antes do Marktplatz:** a revisão de segurança por IA (checklist, somente com um modelo de ponta), depois – **Pro** – uma **segunda opinião** de um modelo de ponta permitido *diferente*. Ele precisa ser diferente do modelo que escreveu a versão e daquele que fez a primeira revisão; responde à mesma checklist de forma independente, e o diálogo de publicação mostra os dois veredictos lado a lado, com o que diverge. Uma segunda opinião reprovada bloqueia a publicação; observações exigem o mesmo „gelesen“ (lido) explícito. Quando um segundo modelo está conectado (roteamento *Werkstatt: Zweitmeinung*) e as diretrizes pedem (padrão), a publicação aguarda por ela.
- **Enquanto roda:** saúde por plugin (erros, **tempo médio de resposta**, uso), o [desligamento de emergência](#kill-switch) com notificação, e reversão com um clique.
- **Propostas para o núcleo nunca são implantadas automaticamente.** *Propor como função do núcleo* apenas escreve uma especificação e abre uma issue; o pull request precisa de CI verde (verificação de tipos, testes, build) e de uma revisão humana, e a função começa atrás de um feature flag (`core.<slug>`, desligado). A issue diz isso.

<a id="in-the-agent-chat"></a>
## No chat do agente

O HyperLevel Agent conduz todo o ciclo de vida na conversa (*Realtime Feature Lifecycle*):

1. **Um desejo** („Ich hätte gern eine Ampel, die zeigt, welche Deals lange liegen“ – eu queria um semáforo que mostre quais oportunidades estão paradas há muito tempo) – o agente verifica primeiro o Marktplatz (`ghl_list_plugins`) e depois chama `ghl_build_from_wish` (somente planejamento: alguns centavos, não constrói nada).
2. **O plano como cartão** no chat: o que é construído, permissões com risco, custo estimado, modelo e nível de raciocínio – e a mensagem do modelo mínimo se o modelo conectado for fraco demais. A pessoa confirma com o **próprio botão do cartão** (mesma rota que na Werkstatt, mesmo consentimento: a confirmação precisa listar exatamente as permissões do plano). O próprio agente nunca confirma um plano, a menos que a pessoa diga „ja, bauen“ (sim, construir) no chat – e mesmo então a confirmação do agente pergunta antes (classe *sensitive*, também em „Autônomo“).
3. **Progresso ao vivo:** o mesmo cartão mostra os nomes das etapas enquanto a construção roda (polling), „Wartet auf Freigabe“ (aguardando aprovação) quando as diretrizes pedem a aprovação de um admin.
4. **Um cartão de prévia:** o plugin pronto aparece inline em um frame em sandbox (`sandbox="allow-scripts"`, sem `allow-same-origin`; painéis no modo de dados de exemplo) com seus selos e os botões **Abrir**, **Mandar alterar** (um campo de texto com a estimativa de custo), **Voltar versão** e **Descartar**.
5. **Alterações conversando:** „Mach die Karten dunkler“ (deixe os cartões mais escuros) → `ghl_change_plugin` → versão 2 com o resumo das diferenças no cartão e na resposta do agente; a versão antiga permanece, a reversão é um clique.
6. **Admins** gerenciam o ciclo de vida pelo chat: `ghl_plugin_overview` (aprovações pendentes, plugins com saúde, estado de revisão e do Marktplatz) e `ghl_plugin_admin` (aprovar ou recusar um pedido, revisão, segunda opinião, publicar, despublicar, reverter, desativar, ativar, escopo de distribuição, proposta para o núcleo). Cada um pede confirmação; publicar exige o ID da revisão e a aprovação explícita do admin, exatamente como no diálogo.

Somente o cartão mais recente de um pedido é interativo; os mais antigos encolhem para uma linha. Os cartões são um chunk carregado sob demanda quando um resultado dessas ferramentas está na tela.

<a id="license-agpl-core-and-pro"></a>
## Licença: núcleo AGPL e Pro

O runtime de plugins e as **construções locais com a sua própria chave de IA** permanecem no núcleo AGPL e nunca pedem licença: construir, a sandbox, a distribuição privada/por subconta/para toda a agência, exportação/importação de bundles não assinados, a revisão de segurança por IA simples, o desligamento de emergência, a reversão e o chat do agente. Algumas coisas em torno disso são **Pro** e ficam atrás de uma verificação de licença (`app.services.license.has('pro')`, `services/werkstatt/license.ts`):

| Função Pro | Onde |
| --- | --- |
| Publicar no **Marktplatz** e instalar a partir dele (por subconta, com telas de consentimento) | rotas de publicação, instalação e atualização |
| Instalar **plugins assinados pela HyperLevel** (Ed25519) | importação de um bundle cuja assinatura é válida para uma chave confiável |
| A **segunda opinião** de outro modelo de ponta | diálogo de publicação |
| A **distribuição avançada**: uma porcentagem das subcontas | estágio de feature flag „Prozent“ (porcentagem) |

Navegar pelo Marktplatz, rodar plugins instalados e tudo o que foi citado acima continua disponível sem licença; uma licença ausente gera uma mensagem simples em alemão („… ist eine Pro-Funktion – dafür ist eine HyperLevel-Pro-Lizenz nötig. Plugins bauen und nutzen funktioniert weiterhin ohne Lizenz.“ – … é uma função Pro; para isso é necessária uma licença HyperLevel Pro. Construir e usar plugins continua funcionando sem licença.), e as telas marcam esses pontos com um pequeno **Pro**.

**Ainda não existe um sistema de licenças.** `modules/license.ts` registra um stub cujo `has()` é sempre `true`, então nada está bloqueado hoje e quem hospeda por conta própria não precisa mudar nada. Um futuro módulo de licenças só precisa atribuir seu próprio `app.services.license = { has(feature) }`; `hasPro()` trata um serviço ausente como licenciado.

**Plugins assinados.** Um bundle (`*.gohigh-plugin.json`) pode trazer uma assinatura Ed25519 sobre seu conteúdo (JSON canônico de `format, bundle_version, plugin, version, integrity`). Na importação, o aplicativo a verifica contra as chaves em que confia:

| Resultado | Significado | Instalação |
| --- | --- | --- |
| **signiert** (assinado) | assinatura válida de uma chave confiável („von HyperLevel signiert“ – assinado pela HyperLevel – para as chaves embutidas) | Pro |
| **ungeprüft** (não verificado; sem assinatura, ou uma chave que esta instalação não conhece) | aviso com o motivo | somente depois que quem importa marcar „ich weiß, dass das Paket ungeprüft ist“ (sei que o pacote não foi verificado) (`accept_unverified`) |
| **ungültig** (inválido) | a assinatura não corresponde ao conteúdo – editado após a assinatura ou falsificado | recusado, sem nenhuma forma de contornar |

Chaves confiáveis: as chaves HyperLevel embutidas (`services/werkstatt/trusted-keys.ts`, somente chaves públicas; o ID embutido sempre prevalece, ninguém pode reivindicá-lo pelas configurações), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON) e *Oficina → Diretrizes → Plugins assinados*. Uma instalação que define `PGHL_PLUGIN_SIGNING_KEY` assina suas próprias exportações. `scripts/werkstatt-sign.mjs` gera chaves e assina/verifica bundles para publicadores:

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Mantenedores:** o par de chaves de publicador da HyperLevel precisa ser gerado pela HyperLevel (nunca faça commit da metade privada); sua metade
> pública vai para `GOHIGH_PUBLIC_KEYS`. Enquanto nenhuma chave estiver listada ali, nenhum bundle conta como assinado pela HyperLevel.

<a id="security-model"></a>
## Modelo de segurança

Um plugin é código escrito por uma IA (ou por um estranho, se importado). O projeto parte do princípio de que ele é hostil e empilha as defesas; nenhuma delas depende de o plugin se comportar bem.

**Isolamento da interface (navegador).** A interface do plugin é um documento servido por uma rota dedicada (`/plugin-frame/<version>`) e embutido como `<iframe sandbox="allow-scripts">` – **sem** `allow-same-origin`, portanto ele tem uma origem opaca: sem cookies, sem localStorage, sem acesso ao aplicativo. Sua CSP (cabeçalho da resposta *e* a diretiva `sandbox` do iframe): `default-src 'none'`; scripts/estilos somente inline (mais os hosts declarados e permitidos pelo admin); `connect-src 'none'`; sem frames, workers, objects. Ele se comunica com o aplicativo apenas por `postMessage` com uma **página host** (`/plugin-host/<id>`, CSP com nonce, `frame-ancestors 'self'`). A página host confere cada requisição contra um catálogo fixo de operações e o manifesto e a repassa para `POST /api/plugins/<id>/call`. O cookie de sessão e o cabeçalho CSRF pertencem ao frame do aplicativo, nunca ao plugin. A navegação do frame é detectada e o plugin é interrompido.

**A ponte** (`services/werkstatt/bridge.ts`) é o único lugar onde requisições de plugin viram chamadas de API. Para cada chamada ela verifica: (1) a operação está no catálogo; (2) o **escopo do manifesto** do plugin a permite (um escopo não declarado é negado e contado como evento); (3) a **área de permissão do próprio usuário** (`contacts`, `conversations`, …) – um membro sem acesso a conversas não consegue lê-las por meio de um plugin; (4) a chamada é feita **como esse usuário, fixada na subconta atual**, pelo chamador interno de rotas (nunca um local vindo do corpo da requisição); guardas recusam tudo o que estiver fora de uma lista de rotas permitidas para `via=plugin`; (5) limites: 600 chamadas por minuto por plugin e usuário, IA 30 chamadas por hora por plugin e subconta, armazenamento 100 chaves / 64 KB por valor / 512 KB por plugin e subconta. Os registros que um plugin cria são rastreados para que *Deinstallieren → aufräumen* (Desinstalar → limpar) possa removê-los. Deliberadamente **não existe escopo para enviar mensagens, excluir registros ou pagamentos**.

**Lógica de servidor em um processo filho** (tarefas, ações de automação em `server_mode: "script"`): o modelo de permissões do Node 22 (`node --permission` sem nenhum `--allow-*`: sem sistema de arquivos, sem processos filhos, sem workers, sem addons, sem WASI), `--max-old-space-size=96`, `--disallow-code-generation-from-strings`, um timeout rígido com `SIGKILL`, um limite de chamadas (200 por execução) e IPC com a ponte como única saída. Dentro do processo filho, o código roda em um contexto `vm` sem autoridade ambiente (sem `process`, `require`, timers, typed arrays; geração de código a partir de strings desligada) e apenas strings JSON atravessam a fronteira – nunca objetos do host.

**Verificações estáticas antes que uma versão possa ficar ativa** (`services/werkstatt/checks.ts`): limites de tamanho (interface 200 KB, servidor 100 KB, etapas 40 KB, total 320 KB), APIs proibidas (rede, armazenamento, eval/Function, `window.open`, navegação, workers, import dinâmico, indícios de ofuscação …), tags/atributos proibidos (`iframe`, `object`, `embed`, `base`, `meta`, `link`, manipuladores de eventos inline com URLs, `javascript:`), URLs e hosts externos somente quando declarados no manifesto **e** na lista de permissões do admin, operações usadas vs. escopos declarados, pontos de entrada vs. código. Em seguida, o **autoteste** executa cada handler e os scripts da interface na sandbox com dados de exemplo (nada real é lido nem gravado).

**Limites honestos.**

- O modelo de permissões do Node **não** restringe a rede. O executor modifica toda função que abre uma conexão (net/tls/http/https/http2/dgram/dns) e a sonda da sandbox verifica isso, mas a garantia mais forte é um namespace de rede próprio: onde `unshare -rn` funciona (Linux com user namespaces), o processo filho roda dentro de um e não tem nenhum dispositivo de rede. A tela de status (*Diretrizes → Sandbox*) mostra qual dos dois protege este servidor. Defina `PGHL_PLUGIN_NETNS=off` para desativar o namespace.
- `vm` não é, por si só, uma fronteira de segurança; é uma camada sob o modelo de permissões, o limite de memória, o timeout e o namespace.
- As verificações estáticas são no nível de regex; código ofuscado pode passar por elas. O isolamento em tempo de execução é a proteção real – é por isso que ambos existem e por isso um plugin publicado também recebe uma revisão por IA.
- Um bug no motor do navegador poderia escapar de uma sandbox de iframe; mantenha o navegador atualizado. O WebRTC é neutralizado no bootstrap do frame e proibido estaticamente; o DNS prefetch é desligado por cabeçalho.
- A IA que escreve um plugin pode sofrer prompt injection pelo texto do desejo. O desejo é tratado como dado, a saída é analisada de forma estrita, e nada do que o modelo diz é executado antes das verificações, do autoteste e – para compartilhar – da revisão e de um admin.

<a id="why-two-kinds-of-server-logic"></a>
### Por que dois tipos de lógica de servidor

Alguns servidores não conseguem rodar o processo filho com permissões restritas (um Node antigo, uma sandbox que o proíbe, um contêiner sem `unshare`). Por isso a Werkstatt conhece **etapas declarativas** – uma lista de chamadas às mesmas operações com `{{templates}}`, `foreach` e `if`, interpretadas pelo próprio servidor. Nenhum código roda, então não há de onde escapar. As diretrizes podem impor isso (`server_logic: declarative`), e a Werkstatt recorre a isso automaticamente quando a sonda da sandbox falha, informando o usuário no plano. Plugins de script são a opção flexível; plugins declarativos são aqueles em que você sempre pode confiar para rodar em qualquer lugar.

<a id="kill-switch"></a>
### Desligamento de emergência

Todo erro de um plugin (relatórios de erro da interface, execuções que falharam, chamadas negadas) é um evento. Quando um plugin tem `errors` eventos em `window_min` minutos e eles representam pelo menos `ratio` dos seus eventos, ele é desligado em todas as subcontas, os admins são notificados e um erro automático é registrado em *Erros e desejos* (a captura de erros existente). Um admin pode ligá-lo de novo (*Plugin → Ligar de novo*) ou desligá-lo à mão.

**A lentidão também conta.** Quando o tempo médio de resposta das chamadas, tarefas e ações de um plugin na janela atinge `latency_ms` (padrão 8000 ms, 0 = desligado) e houve pelo menos `min_calls` delas, o plugin é desligado da mesma forma ("Zu langsam: im Schnitt 900 ms in 10 Minuten …" – lento demais: em média 900 ms em 10 minutos). A página da Werkstatt e o cartão de saúde do plugin mostram a média das últimas 24 horas e a taxa de erros.

**Quem fica sabendo.** Os admins e o autor do plugin recebem uma nota no aplicativo (tipo `alarm`), uma notificação push com o botão *Zurückrollen* (Reverter) e um e-mail com o mesmo link. O link (`/app/werkstatt/plugins/<id>?action=rollback`) apenas **abre** a confirmação da reversão – nada é revertido por um link nem por um botão da própria notificação.

**Reversão com um clique** (`POST /api/plugins/:id/rollback {version_id?}`): a versão anterior à ativa (ou a indicada) volta a rodar – para o autor, para toda instalação que estava fixada na versão ruim e, se o Marktplatz a oferecia, para o anúncio (quando a versão mais antiga nunca foi revisada, o anúncio é retirado em vez disso). Um plugin desligado é religado com a ficha limpa; a versão ruim permanece na lista. Uma reversão nunca pede novas permissões: a versão mais antiga já rodou antes, então o que ela precisa foi aceito.

<a id="writing-a-plugin-by-hand"></a>
## Escrever um plugin à mão

Você não precisa da IA. Um plugin é um bundle JSON (`*.gohigh-plugin.json`); *Oficina → Meus plugins → Importar plugin* o recebe, mostra a lista de consentimento e executa as mesmas verificações e o mesmo autoteste que para um plugin escrito por IA. *Exportar* gera um a partir de qualquer plugin que você consiga ver – é também assim que quem hospeda por conta própria compartilha plugins.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

O importador valida tudo novamente, nunca confia em IDs ou flags e inicia o plugin como **privado e não revisado**.

<a id="manifest-reference"></a>
### Referência do manifesto

| Campo | Tipo | Observações |
| --- | --- | --- |
| `name` | string, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Tornado único por instalação (sufixo) |
| `icon` | nome no estilo Lucide, p. ex. `gift`, `sparkles`, `traffic-cone`, `star` | Nomes desconhecidos mostram uma peça de quebra-cabeça |
| `version` | `x.y.z` | O servidor o define para novas versões |
| `description` | string, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | lista de chaves de escopo (máx. 20) | Somente o que o código usa – a revisão aponta os não usados |
| `entries.page` | `{ title, icon? }` | Uma página no menu abaixo de *Marketplace* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (máx. 3) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (máx. 3) | Painel |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (máx. 5) | Etapa de automação *Plugin-Aktion* (ação de plugin); os campos são modelos com campos de mesclagem |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (máx. 3) | `at` é o horário local da subconta |
| `server` | `{ mode: "script"\|"declarative" }` | Obrigatório para ações e tarefas |
| `externalHosts` | lista de nomes de host (máx. 5) | Só tem efeito quando um admin os permitiu; padrão: nenhum |
| `author` | string | opcional |

É obrigatório ao menos um ponto de entrada. Chaves desconhecidas são rejeitadas. `id`s são `a-z0-9_`, começando com uma letra.

**Escopos** (`services/werkstatt/manifest.ts`; a tela de consentimento mostra rótulo, dica e risco):

| Escopo | Permite | Risco |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | ler contatos, notas, tarefas / criar, atualizar, aplicar tags | médio / alto |
| `notes:write` | adicionar notas a contatos | médio |
| `tasks:read` / `tasks:write` | suas tarefas / criar, atualizar, concluir | baixo / médio |
| `conversations:read` | mensagens com contatos | alto |
| `opportunities:read` / `opportunities:write` | oportunidades e pipelines / mover, alterar status e valor | baixo / alto |
| `calendars:read` | compromissos | baixo |
| `companies:read` / `companies:write` | empresas | baixo / médio |
| `tickets:read`, `invoices:read` | tickets, faturas e orçamentos | médio |
| `objects:read` / `objects:write` | registros de objetos personalizados | baixo / médio |
| `reports:read` | executar consultas de relatórios | médio |
| `ai:run` | texto com o provedor de IA da subconta (custa tokens, 30 por hora) | médio |

Toda operação também exige a área de permissão do próprio usuário. `storage.*` (armazenamento do plugin) é sempre permitido.

**API da interface** (dentro de `ui_html`, um fragmento de body com `<style>`/`<script>` inline; sem `<html>`, `<head>`, `<iframe>` …):

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

As operações são `gohigh.<area>.<name>(args)` e retornam promises: `contacts.list/get/create/update/tag`, `notes.add`, `tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`, `appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`, `reports.run`, `ai.complete`, `storage.get/set/remove/list`. Argumentos e resultados exatos: o bloco *Funktionen* do guia de autoria em [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) e [`ops.ts`](../server/services/werkstatt/ops.ts). Variáveis CSS prontas (`--bg --panel --text --muted --line --brand …`, claro/escuro) e classes (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …) vêm com o frame. Não disponíveis: `fetch`, `XMLHttpRequest`, armazenamento, cookies, `eval`, `window.open`, `parent`, `postMessage`.

**Script de servidor** (`server_js`, `server.mode: "script"`): JavaScript puro, sem `import`/`require`/`process`/timers.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

Tarefas e ações rodam como o usuário que instalou o plugin (instalação privada: essa pessoa; por subconta ou para toda a agência: o admin que o liberou), com no máximo 200 chamadas e 10 segundos por execução.

**Etapas declarativas** (`steps`, `server.mode: "declarative"`):

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Etapas: `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`, `{set, value}`, `{result}`. No máximo 50 etapas, 3 níveis, 200 iterações. Modelos: `{{input.field}}`, `{{contact.id}}`, `{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Exemplos** para começar (e para instalar em *Oficina → Meus plugins → Exemplos*): `geburtstags-erinnerungen` (tarefa diária que cria tarefas, mais uma página), `deal-ampel` (widget do painel e página que mostram as oportunidades como semáforos), `notizen-zusammenfassung` (painel do contato, resumo por IA), `followup-aufgabe` (ação de automação declarativa). Código-fonte: [`examples.ts`](../server/services/werkstatt/examples.ts).

## Marktplatz

- **Instalação.** Por subconta (permissão de equipe "Configurações") ou só para você. A tela de consentimento lista exatamente as permissões do manifesto com seu risco; o servidor só aceita a instalação quando o consentimento é igual a essa lista. Plugins cuja lógica de servidor ou cujos hosts externos as diretrizes não permitem não podem ser instalados.
- **Atualizações** mostram o registro de alterações desde a versão instalada; novas permissões exigem um novo consentimento, as inalteradas atualizam sem perguntar.
- **Desinstalar** remove o plugin da subconta; opcionalmente também os dados que ele armazenou e os registros que criou ali.
- **Avaliações e comentários.** Qualquer pessoa que tenha o plugin (também enquanto ele ainda é privado – a avaliação ajuda o admin a decidir) pode dar nota de 1 a 5 e escrever uma observação; o Marktplatz mostra a média, o número de avaliações e as instalações.
- **Capturas de tela**: autores/admins enviam até quatro; admins podem capturar uma automaticamente (opt-in, veja [Configuração](#configuration)). A página de detalhes também tem uma **prévia ao vivo com dados de exemplo**, rodando na mesma sandbox – sem nenhum dado real envolvido.
- **Curadoria.** Somente admins publicam, em duas etapas: uma **revisão de segurança por IA** (uma checklist: escopos mínimos, sem exfiltração, sem recursos externos, sem APIs perigosas, tratamento de dados, gravações justificadas, injeção na IA, correspondência com a descrição, robustez) combinada com as constatações do próprio programa (que só podem piorar o veredicto) e, depois, a aprovação do próprio admin. `fail` bloqueia, `warn` exige um "ich habe die Hinweise gelesen" (li as observações) explícito. Uma revisão pertence exatamente àquela versão. Somente um modelo de ponta revisa ([Modelo mínimo](#model-gate-mindest-modell)); com **Pro**, uma **segunda opinião** de outro modelo de ponta entra no meio ([Sicherheitsnetz](#sicherheitsnetz)). Publicar, instalar e atualizar pelo Marktplatz são funções Pro ([Licença](#license-agpl-core-and-pro)); navegar é gratuito.
- **Saúde** por plugin: instalações, uso, erros (24 h / 7 d), votos do desejo, avaliação – e o desligamento de emergência.
- **Exportação / importação** como bundle JSON (veja acima).

<a id="stage-3-core-features-and-feature-flags"></a>
## Nível 3: funções do núcleo e feature flags

Para um plugin popular, os admins escolhem *Propor como função do núcleo*: a IA escreve uma especificação a partir do desejo, do código do plugin e dos seus dados de uso; o módulo **github-codex** abre uma issue no repositório configurado com uma instrução `@codex` ou `@claude` (o token do GitHub é o token selado de *Configurações → Ferramentas de IA → GitHub para o Codex*; repositório e agente ficam nas diretrizes ou são digitados no diálogo). Sem token ou repositório, o diálogo avisa e a especificação é mantida – a issue pode ser aberta depois em *Oficina → Recursos do núcleo*. A proposta é acompanhada: issue → pull request → merge. Quando a versão do núcleo é lançada (informada à mão, ou automaticamente quando o aplicativo atinge a versão-alvo de uma proposta com merge), o plugin é marcado como **"im Kern enthalten"** (incluído no núcleo) e suas instalações **migram** (desligadas, dados mantidos) ou são **aposentadas** (removidas); todos que o tinham são notificados.

**Feature flags** permitem distribuir funções do núcleo em estágios: `Aus → Privat (chosen users) → Sub-Accounts (chosen) → Prozent (a stable share of sub-accounts) → Alle` (desligado → privado (usuários escolhidos) → subcontas (escolhidas) → porcentagem (uma parcela estável das subcontas) → todos), cada estágio incluindo os anteriores. O estágio de porcentagem é a distribuição avançada e uma função **Pro** (os outros estágios são gratuitos).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

O aplicativo web pode consultar `GET /api/flags/me` para obter os flags que estão ativos para o usuário conectado. Tela de administração: *Oficina → Recursos*.

<a id="mcp-tools-and-the-agent"></a>
## Ferramentas MCP e o agente

| Ferramenta | O quê |
| --- | --- |
| `ghl_list_plugins` | Plugins visíveis na subconta (e no Marktplatz), com status e saúde |
| `ghl_install_plugin` | Instala um plugin do Marktplatz. A primeira chamada apenas mostra as permissões; com `accept_permissions: true` (depois que o usuário as viu), instala (Pro) |
| `ghl_build_from_wish` | Inicia uma construção a partir de um desejo ou de um texto – mesmas diretrizes, modelo mínimo, aprovação e orçamento que no aplicativo; **somente planeja** (o chat mostra o plano como cartão); com `build_id`, `confirm` e `accept_permissions`, confirma o plano. `wait: false` responde imediatamente |
| `ghl_plugin_status` | Versão, status, saúde, selos por versão, construções de um plugin; o estado ao vivo e as diferenças de uma construção |
| `ghl_change_plugin` | „Ändern lassen“ (Mandar alterar): uma nova versão a partir de uma conversa, retorna o resumo das diferenças |
| `ghl_discard_plugin` | Exclui um plugin do usuário (destrutivo: sempre pergunta) |
| `ghl_plugin_overview` | Admins: pedidos aguardando aprovação, plugins com saúde, estado de revisão e do Marktplatz |
| `ghl_plugin_admin` | Admins: `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Elas precisam de uma identidade de usuário (uma chave de agência ou uma sessão), porque instalar e construir são sempre feitos *como alguém*. A classe de agente de uma chamada segue o risco: planejar é uma gravação comum (alguns centavos); confirmar uma construção, alterar, descartar e a ferramenta de admin são *sensitive* (um cartão de confirmação mesmo em „Autônomo“). O HyperLevel Agent é informado disso em seu prompt (`app.services.agentPromptExtras`), veja [No chat do agente](#in-the-agent-chat).

<a id="configuration"></a>
## Configuração

| Configuração | Onde | Observações |
| --- | --- | --- |
| Diretrizes | Oficina → Políticas | veja acima |
| Conexão de IA | Configurações → Provedores de IA / Agência → Ferramentas de IA | Anthropic, OpenAI ou qualquer predefinição compatível com OpenAI; o roteamento "Text" decide quem atende `aiRun` |
| Assistente de IA ativado | Configurações → Assistente de IA | por subconta |
| Nível de raciocínio | Configurações → Provedores de IA → Nível de raciocínio | padrão `xhigh`; por capacidade; a Werkstatt nunca abaixo de `high` |
| Roteamento „Oficina“, „Oficina: segunda opinião“ | Configurações → Provedores de IA → Qual modelo para quê? | qual modelo constrói / dá a segunda opinião |
| Modelo mínimo, plugins assinados, segunda opinião | Oficina → Políticas | veja [Modelo mínimo](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | ambiente | JSON `[{"id","label","public_key"}]`: mais publicadores cujos bundles assinados contam como „signiert“ |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | ambiente | PEM PKCS#8 (`\n` permitido) + ID: esta instalação assina suas exportações com ela e confia nela |
| `PGHL_PLUGIN_NETNS=off` | ambiente | Não usar `unshare -rn` para o processo filho |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | ambiente | Capturar telas do Marktplatz automaticamente com um Chromium headless no servidor (desligado por padrão: roda um navegador sobre código de plugin) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | ambiente | Necessário em contêineres sem user namespaces; remove a sandbox própria do Chromium – somente em um contêiner descartável |

As capturas de tela da documentação e do README são feitas com `npm run build && node --import tsx scripts/werkstatt-screenshots.ts` (uma IA roteirizada, sem chaves).

<a id="live-smoke-test"></a>
## Teste de fumaça ao vivo

`scripts/werkstatt-smoke.mjs` verifica uma instância em execução **sem construir nem gastar nada**: lista as diretrizes (quem pode construir, aprovação, orçamento), as conexões de IA e o roteamento, faz uma *simulação* para um desejo de exemplo (diretrizes, prontidão da IA, orçamento, estimativa de custo, tamanho do prompt – sem chamada ao modelo, nada armazenado) e verifica a configuração do GitHub para propostas ao núcleo.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Uma chave de agência somente leitura é suficiente. O código de saída 0 significa que tudo o que é necessário está pronto; 1 significa que algo impede a construção (as linhas marcadas com `FAIL`). `--live-plan` (opt-in, gasta alguns centavos) realmente pede um plano à IA e cancela o pedido em seguida; `--json` imprime o resultado em formato legível por máquina.

<a id="so-testest-du-die-werkstatt"></a>
## Como testar a Werkstatt

Para todas as pessoas que experimentam a Werkstatt pela primeira vez – como membro de uma subconta própria (p. ex. Mia) e como admin da agência.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Preparação (admin, uma única vez, cerca de 5 minutos)

1. **Conectar a IA.** *Agência → Ferramentas de IA* (ou *Configurações → Provedores de IA*): criar uma conexão – Anthropic, OpenAI ou um serviço compatível com OpenAI como o **OpenRouter** (informar a chave, escolher o modelo) – e selecioná-la em *Roteamento* para **Text**. Dica: use um modelo forte; Mini-Apps são respostas JSON longas. **Importante:** somente um **modelo de ponta** escreve e revisa Mini-Apps (GPT-6 Sol, Astra, Claude Opus 5.5 ou Fable 5.5; pelo OpenRouter, p. ex., `anthropic/claude-opus-5.5`). Escolha esse modelo no mesmo roteamento para **Werkstatt** – caso contrário, a Werkstatt até planeja configurações, mas recusa Mini-Apps com uma mensagem clara e um link para cá. *Oficina → Políticas → Modelo mínimo* mostra e altera a regra. *Opcional:* em **Werkstatt: Zweitmeinung**, escolha um modelo de ponta **diferente** (Pro) – assim, antes da publicação, um segundo modelo revisa de forma independente do primeiro.
2. **Ativar o Assistente de IA** em cada subconta em que se constrói (*Configurações → Assistente de IA*, chave ligada). Também na subconta em que você, como admin, faz a revisão de segurança.
3. **Liberar a Werkstatt.** *Oficina → Políticas*: „Quem pode construir“ fica em *Somente admins*; em **Pessoas permitidas adicionalmente**, marque o testador (p. ex. Mia) ou a subconta dele. Deixe **Aprovação pelo admin** ativada, confira o **orçamento** (padrão 5 $ por subconta e por mês). Salvar.
4. *Opcional para a etapa 9:* em *Configurações → Ferramentas de IA → GitHub para Codex*, informe um token do GitHub e defina nas diretrizes, em *Funções do núcleo*, o repositório (`besitzer/name`).
5. **Ver o nível de raciocínio:** *Configurações → Provedores de IA → Nível de raciocínio*. O padrão é „maximal (xhigh)“; a Werkstatt nunca pede menos que „hoch“ (alto). Para o agente telefônico e textos rápidos, você pode configurar mais baixo (economiza custo e tempo).
6. **Verificar:** `node scripts/werkstatt-smoke.mjs` (veja [Teste de fumaça ao vivo](#live-smoke-test)) informa se tudo está pronto – sem custo – e mostra o modelo, o nível de raciocínio, o modelo mínimo e o estado Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### O fluxo, passo a passo (como membro)

1. **Enviar um desejo.** No canto superior direito, *Feedback → Enviar pedido*, p. ex. „Quero ver rapidamente quais oportunidades não são mexidas há muito tempo – verde, amarelo, vermelho.“
2. **Mandar construir.** Na janela „Obrigado!“ (ou depois, na página do desejo), clique em **Mandar construir** e depois em *Criar plano*. Você vê ao vivo o que a IA está fazendo („A IA está analisando o desejo …“). Isso costuma levar meio minuto; você pode fechar a janela – o pedido fica depois em *Oficina → Pedidos*.
3. **Conferir o plano.** O plano mostra o nível (*Configuração* ou *Mini-App*), **o que será construído**, **quais permissões** são necessárias (ler/alterar, risco) e os **custos de IA estimados**. Marque a caixa, *Enviar para aprovação* (ou *Construir agora*, se não for necessária aprovação). Abaixo aparece **com qual modelo e qual nível de raciocínio** será construído. Se o modelo for fraco demais, aparece ali a mensagem „Para a Werkstatt você precisa de um modelo de ponta …“ com o botão *Ir para os provedores de IA* – depois da correção, *Recriar plano* cria o plano mais uma vez.
4. **Aprovação (admin).** O admin recebe um aviso no aplicativo (menu *Oficina*, faixa „Novo para você“), uma notificação push com **Aprovar / Recusar** e um e-mail com os mesmos links. Os links abrem o pedido com o plano e os custos; a decisão só acontece no diálogo. Até lá, o membro vê **„Aguardando aprovação“** e é notificado sobre a decisão.
5. **Construção.** Após a aprovação, a construção roda; o progresso aparece ao vivo no log („A IA está escrevendo o plugin“, „Revisão de segurança e autoteste em andamento“, em configurações „Etapa 2 de 3 …“). Se a resposta da IA for inutilizável, ela recebe até *Rodadas de correção* novas tentativas – depois disso, aparece uma mensagem de erro legível no pedido e o log é mantido.
6. **O plugin privado.** O plugin pronto fica ativo **somente para o membro** (aparece sob o item de menu *Marketplace* ou como painel/widget). Outras pessoas – mesmo na mesma subconta – não o veem. Em *Oficina → Meus plugins* você vê permissões, saúde e versões.
7. **Testar e avaliar.** Experimente o plugin e, na página do plugin, use *Testar e avaliar* (1–5 estrelas + nota). Se algo não agradar: **Mandar alterar** (mostra os custos estimados) → nova versão após aprovação (se necessária); a antiga permanece e pode ser reativada em *Versões*. Cada versão traz **selos** (estático ✓, testes ✓, revisão, segunda opinião, assinatura, modelo · nível de raciocínio) e um resumo do que mudou. **Reverter** (em *Saúde*) torna a versão anterior a atual de novo com um clique.
8. **Publicar (admin).** No plugin, *Publicar no Marketplace*: primeiro a **revisão de segurança por IA** (checklist com resultado), com Pro e um segundo modelo depois a **segunda opinião** – os dois veredictos aparecem lado a lado e, quando divergem, com o ponto em que diferem –, depois a confirmação do próprio admin. Em seguida, ele aparece no *Marketplace* para todas as subcontas.
9. **Instalar em outra subconta.** Um membro da equipe de outra subconta abre o *Marketplace*, olha a **prévia ao vivo com dados de exemplo**, lê as permissões e instala.
10. **Função do núcleo (admin).** No plugin, *Propor como função do núcleo*: a IA escreve uma especificação e cria uma issue no GitHub (`@codex` ou `@claude`). Se faltar o token do GitHub, o diálogo diz exatamente o que fazer – a especificação fica salva. O estado (issue → PR → merge) aparece em *Oficina → Recursos do núcleo*. Nada disso é entregue automaticamente: CI, revisão por uma pessoa e um feature flag vêm antes.
11. **Desligamento de emergência e reversão (admin, opcional).** Em *Políticas → Interruptor de emergência* você pode configurar um limite baixo (p. ex. tempo de resposta de 300 ms) e chamar o plugin várias vezes: ele se desliga, admins e autor recebem aviso, push e e-mail com **Reverter** – um clique e a versão anterior volta a rodar.

<a id="im-agent-chat-testen"></a>
### Testar no chat do agente

1. *Configurações → Provedores de IA*: uma conexão para o agente (roteamento **Agente de IA**). O agente precisa de um modelo com suporte a ferramentas; a própria Werkstatt usa o roteamento „Oficina“.
2. No chat (Ctrl/⌘ + J), expresse um desejo: „Eu queria um semáforo que mostre quais oportunidades estão paradas há muito tempo.“ O agente planeja e mostra o **plano como cartão**. *Você* clica em *Construir agora* – o agente nunca confirma sozinho.
3. O cartão mostra as etapas **ao vivo** e depois uma **prévia** na sandbox com *Abrir*, *Mandar alterar*, *Voltar versão* e *Descartar*.
4. „Deixe os cartões com bordas mais fortes“: o agente pergunta rapidamente, constrói a **versão 2** e resume a alteração; o cartão mostra as diferenças.
5. Como admin: „Há aprovações?“ – o agente mostra os pedidos pendentes; „Aprove o pedido“, „Revise o plugin“, „Publique-o“, „Reverta-o“ – cada ação pergunta antes.

<a id="wenn-etwas-nicht-klappt"></a>
### Se algo não funcionar

| Mensagem | Significado / solução |
| --- | --- |
| „Na Werkstatt, somente admins constroem …“ | O testador não foi liberado: Políticas → *Pessoas adicionalmente permitidas* |
| „O Assistente de IA está desligado.“ | Configurações → Ligar assistente de IA (na subconta do testador) |
| „Nenhuma chave de API … cadastrada“ | A conexão está faltando ou desligada: conferir os Provedores de IA, definir o roteamento para *Text* |
| „O orçamento mensal da Werkstatt se esgotou“ | Diretrizes → aumentar o orçamento (possível por subconta) |
| „Mesmo após … tentativas, a IA não entregou um plano/plugin utilizável“ | O modelo não consegue dar respostas estruturadas (JSON) – escolha um modelo mais forte, descreva o desejo com mais precisão ou aumente as rodadas de correção |
| „O plugin não passou na verificação automática“ | As verificações (acessos proibidos, autoteste) estão listadas no log; uma nova tentativa ou *Mandar alterar* geralmente resolve |
| „A sandbox de scripts não está disponível neste servidor“ | Somente plugins declarativos rodam (veja [Por que dois tipos de lógica de servidor](#why-two-kinds-of-server-logic)) |
| „Ainda não há token do GitHub cadastrado“ | Configurações → Ferramentas de IA → GitHub para Codex; repositório nas diretrizes |
| „Para a Werkstatt você precisa de um modelo de ponta (p. ex. GPT-6 Sol, Astra, Claude Opus 5.5 ou Fable 5.5) …“ | Configurações → Provedores de IA → escolher um modelo de ponta para **Werkstatt**; ou adicionar padrões próprios em *Políticas → Modelo mínimo*. Configurações (Stufe 1) funcionam também sem isso |
| „… não aceita o nível de raciocínio „xhigh““ | O modelo do provedor recusa o parâmetro: escolha outro modelo ou – somente para chamadas do dia a dia – reduza o nível de raciocínio (a Werkstatt nunca fica abaixo de „alto“) |
| „… é uma função Pro“ | Publicação no Marketplace, plugins assinados, segunda opinião e distribuição por porcentagem exigem a licença Pro; construir e usar, não |
| „Não verificado: este pacote não está assinado …“ | Um pacote sem assinatura válida: só instale depois de marcar a caixa explicitamente e verifique a origem |
| „A segunda opinião precisa ser de outro modelo …“ | Em *Werkstatt: Zweitmeinung*, escolha um modelo de ponta diferente daquele que construiu e revisou primeiro |

Tudo o que for criado durante os testes pode ser desfeito: configurações por *Desfazer tudo* no pedido, plugins por *Desinstalar* (opcionalmente com limpeza) ou *Excluir*.
