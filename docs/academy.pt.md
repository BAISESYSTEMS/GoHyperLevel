[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · [Français](academy.fr.md) · **Português** · [Italiano](academy.it.md) · [Türkçe](academy.tr.md) · [Bahasa Indonesia](academy.id.md) · [हिन्दी](academy.hi.md) · [日本語](academy.ja.md) · [한국어](academy.ko.md) · [العربية](academy.ar.md) · [Українська](academy.uk.md) · [简体中文](academy.zh.md)

<a id="academy--guided-tours"></a>
# Academia – tours guiados

A **Academia** (item de menu *Academia*, bem embaixo, acima de *Configurações*) ensina a todos como gerenciar a empresa com o app – direto na interface real: o tour destaca o campo ou o botão, explica em uma ou duas frases, diz o que clicar ou digitar, espera até você fazer (ou clicar em “Avançar”) e segue adiante – se preciso, por várias páginas.

![A Academia com um tour em andamento: o primeiro passo aponta para o guia completo com 14 capítulos](assets/academy.png)

<a id="what-is-included"></a>
## O que está incluído

- **Guia completo “Assuma a empresa”** – 14 capítulos para um sucessor, cerca de cinco horas no total, cada capítulo independente e retomável a qualquer momento: Acesso e segurança → Visão geral da agência → Rotina diária (com tickets e seu próprio painel) → Clientes e projetos (com empresas, objetos personalizados e propriedades) → Marketing (com lead scoring e o painel de marketing) → Sites e funis → Cursos e comunidade → Faturamento → Reputação → Atendimento e suporte → IA → Configurações e integrações (com o catálogo de integrações, Zapier/Make/n8n, importação do HubSpot e o app Android) → Operação → Checklist final.
- **Curso “Gerencie sua empresa com o HyperLevel”** – dez aulas para fundadores que gerenciam a própria empresa com o app (configuração da empresa, vendas, marketing, atendimento ao cliente, finanças, projetos e tempo, IA e automação, métricas e rotina semanal, privacidade e conformidade, escala), cada uma com uma tarefa de 10 minutos na interface real; grupo e selos próprios na Academia. Versão impressa: [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (gerada a partir de `web/src/tour/content/company.ts` via `web/src/tour/company-course.ts`) e o manual de operação que a acompanha: [company-playbook.md](company-playbook.md).
- **Tours por módulo** – mais de 110 tours, um para cada área, com 5 a 15 passos, em dez grupos: Primeiros passos, Clientes e dia a dia, Marketing, Sites, cursos e comunidade, Faturamento, Reputação, Atendimento e suporte, IA, Configurações e canais, e Agência e operação. A lista completa com número de passos e duração está no [apêndice do manual](handbook.md#appendix-all-module-tours) e na própria Academia.
- **“?” no canto superior direito** – em todas as páginas: os tours que combinam exatamente com esta página, “Continuar” e o guia completo.
- **Progresso e selos** – salvos por pessoa no servidor: tours iniciados, tours concluídos (✓), último passo. Se você recarregar a página, volta direto para o tour em andamento.
- **Empresa de treino** (somente agência) – uma subconta separada “Empresa de treino (Academia)” com contatos fictícios (e suas empresas), negócios, tarefas, um compromisso, um formulário, um site, produtos, uma fatura, uma campanha, uma automação, dois tickets, um artigo de ajuda, o objeto personalizado “Projetos” com dois registros, rótulos de associação e um modelo de lead scoring (todos os e-mails `…@example.com`). E-mail e SMS ficam em “Somente salvar” ali – nada é enviado. Tours com exercícios oferecem trocar para lá no início. Crie e exclua na Academia; enquanto você estiver dentro, um aviso amarelo no topo lembra que tudo é apenas treino.
- **Status da entrega** (somente agência) – o que está configurado e o que falta (envio de e-mail/SMS, dados da fatura, canais, telefonia, telefone no navegador, assistente de IA, agente telefônico de IA, Stripe, Google, chat do site, planejador de redes sociais, atendimento – atribuição, caixa de suporte, central de ajuda e tickets abertos sem responsável –, migração do HubSpot, white label, domínios, OAuth, caixas de e-mail, Supabase, Todoist, SaaS, backups, chaves da agência, app Android com celulares pareados), **quem tem acesso** (com status do 2FA) e **pendências** (admins sem 2FA, configuração obrigatória ausente, sites fora do ar, tarefas atrasadas). Ele lê dos endpoints de status já existentes – senhas, tokens e chaves nunca são exibidos.
- **Manual** – o guia completo inteiro como documento (*Academia → Manual*), para imprimir ou “Salvar como PDF”. A mesma versão está disponível em Markdown em [handbook.md](handbook.md) (alemão: [handbook.de.md](handbook.de.md)); no app ela segue o idioma da interface.
- **Guias no app** – no fim de cada tour, “Mais sobre isso” leva ao guia correspondente de `docs/`, direto no app (somente com login; logins de clientes só veem os guias sem detalhes de servidor).

<a id="getting-started"></a>
## Primeiros passos

A Academia é oferecida onde você precisa dela:

- **Cartão de boas-vindas “Pronto em 10 minutos – inicie a Academia”** – na página inicial (painel e visão geral da agência) até o primeiro tour (“Oriente-se”) ser concluído; na demonstração, sempre (todos os visitantes usam um único login). ✕ o oculta neste navegador. Novos logins também o veem no topo do diálogo “O que você quer fazer?” do modo simples – “Iniciar a Academia” assume os objetivos escolhidos e abre o tour.
- **“Aprender” / “Iniciar tour”** – nas telas vazias das áreas principais (contatos, conversas, calendário, formulários, sites e funis, automações, campanhas), no cabeçalho da página do painel, da agência e das configurações, e no banner da demonstração (“Iniciar tour guiado”). O link inicia o tour que combina com a página; se não houver, abre a Academia.
- **Menu de ajuda “?”** – até o primeiro tour ser concluído, mostra “Aprender: pronto em 10 minutos”.
- **Menu** – no modo simples, *Academia* é uma das entradas fixas (ao lado de painel, conversas, contatos, calendário, tarefas).

Tecnicamente: `web/src/tour/learn.tsx` (pequeno, carrega o mecanismo de tours só ao clicar; `Empty` tem a propriedade `learn` para isso) e `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Usar a Academia

- **Avançar / Voltar** percorrem o tour, **Pular** vai para o próximo capítulo no guia completo (caso contrário, encerra o tour), **✕** ou **Esc** pausa – seu progresso é mantido. Se um diálogo estiver aberto, o Esc fecha primeiro o diálogo.
- Passos com 👉 esperam por você: por um clique, uma entrada, uma troca de página ou uma mensagem de sucesso (“Salvo”). “Avançar” sempre funciona.
- **Fazer por mim** preenche um exemplo em alguns passos (por exemplo, um nome) – apenas para entradas inofensivas, nunca ao enviar ou excluir.
- No celular, a explicação aparece como uma barra na parte de baixo; o menu abre sozinho para o tour quando necessário.
- Logins de clientes só veem tours e passos das áreas que podem usar; tours e passos da agência, só admins.

<a id="for-developers"></a>
## Para desenvolvedores

- Os tours são dados simples em `web/src/tour/content/*.ts` (tipos em `web/src/tour/types.ts`), o mecanismo está em `web/src/tour/engine.tsx`, a página em `web/src/pages/Academy.tsx`, o servidor em `server/modules/academy.ts`.
- Um passo aponta para um elemento por `data-tour="key"` (em `Link`, `Field`, `Stat`, `Check` e `Empty` pela propriedade `tour`). Disponíveis automaticamente: `nav-<route>` (menu), `tab-<key>` (cada aba), `page-head` / `page-title` / `page-actions` (cabeçalho da página), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Apenas acrescente atributos, nunca altere o layout.
- Tipos de passo: `info`, `click` (continua após um clique no elemento), `navigate` (`to`: rota; `to: 'forms/'` = qualquer subpágina), `fill` (espera um valor; em uma lista de seleção, pela opção de `demo.fill`), `wait` (`toast`, `appear` ou `route`). `route` abre a página antes do passo, `optional` permite um elemento ausente (aí `missing` explica), `admin`/`perm` ocultam passos, `demo` é “Fazer por mim”.
- `tests/academy.test.ts` verifica se cada alvo existe como `data-tour` no código, se rotas e abas são reais, se os links dos guias apontam para títulos existentes e se `docs/handbook.md` / `docs/handbook.de.md` estão atualizados (com uma linha em inglês em `web/src/tour/handbook.en.ts` para cada texto). As páginas são todos os `case '…':` em `web/src/main.tsx` (também sem entrada de menu, por exemplo `properties`). Se os capítulos forem renumerados, seus IDs mudam – uma migração em `server/modules/academy.ts` leva junto o progresso salvo (veja `002-journey-service-chapter`). Depois de alterações no guia completo, gere o manual novamente:

  ```
  npm run docs:gen
  ```

### API

| Método | Caminho | Finalidade |
| --- | --- | --- |
| GET | `/api/academy` | Progresso por tour, tour em andamento, empresa de treino |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}` – salvar a posição; `active` = em andamento (continua após recarregar) |
| DELETE | `/api/academy/tours/:id` | Reiniciar um tour |
| DELETE | `/api/academy/active` | Nenhum tour está mais em andamento |
| POST / DELETE | `/api/academy/sandbox` | Criar (com dados de demonstração) / excluir a empresa de treino – somente admins |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Guias de `docs/` (admins todos, logins de clientes uma seleção) |
