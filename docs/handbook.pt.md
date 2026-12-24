[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · [Français](handbook.fr.md) · **Português** · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Manual: assumir a empresa com o HyperLevel

Este manual é a versão impressa do guia completo **“Assumir a empresa”** da **Academia** (o item *Academia* no menu do HyperLevel). Em 14 capítulos, ele acompanha quem assume a empresa por tudo o que é preciso para dirigi-la – do acesso seguro e da rotina diária até a operação do servidor. Ao todo leva cerca de 5 horas; cada capítulo pode ser feito separadamente e retomado depois.

> O melhor é seguir os capítulos direto no app: lá o tour destaca cada campo e cada botão, explica e espera você experimentar. Para praticar, a Academia pode criar uma **empresa de treino** com clientes fictícios: nada pode ser quebrado e nada é enviado.

**Sumário**

1. [Acesso e segurança](#capítulo-1-acesso-e-segurança) – Senha, login em dois fatores, dispositivos, quem tem acesso – e onde ficam as credenciais (nunca em texto puro).
2. [Visão da agência](#capítulo-2-visão-da-agência) – Projetos e clientes, seletor de projeto, Ctrl+K e as sessões do Claude de cada projeto.
3. [Rotina diária](#capítulo-3-rotina-diária) – A rodada de 15 minutos toda manhã: Caixa de entrada (incl. WhatsApp e chamadas), tarefas, compromissos, funil, tickets – e seu próprio painel.
4. [Clientes e projetos](#capítulo-4-clientes-e-projetos) – Fichas de contatos e empresas, objetos e propriedades próprios, ficha do projeto, monitoramento do site, documentos e artefatos do Claude.
5. [Marketing](#capítulo-5-marketing) – Campanhas com o designer de e-mail, planejador de redes sociais, automações, atribuição, afiliados, anúncios, pontuação de leads e relatórios de marketing.
6. [Sites e funis](#capítulo-6-sites-e-funis) – Construtor de páginas, blog, testes A/B, formulários, agendamento por calendário e domínios próprios.
7. [Cursos e comunidade](#capítulo-7-cursos-e-comunidade) – Cursos online, área de membros e grupos da comunidade – acesso, moderação, membros.
8. [Faturamento](#capítulo-8-faturamento) – Faturas e orçamentos, Stripe, produtos e links de compra, contabilidade com Norman, contratos.
9. [Reputação](#capítulo-9-reputação) – Coletar avaliações, conectar o perfil do Google, responder a resenhas.
10. [Serviço e suporte](#capítulo-10-serviço-e-suporte) – Tickets e SLAs, atribuição, caixa de suporte, base de conhecimento, satisfação (CSAT/NPS) e clientes em risco no health score.
11. [IA](#capítulo-11-ia) – Assistente de IA na Caixa de entrada e no chat, agente telefônico de IA e as ferramentas do Claude (MCP).
12. [Configurações e integrações](#capítulo-12-configurações-e-integrações) – Canais, telefonia, Stripe, catálogo de integrações, Zapier/Make/n8n, importação do HubSpot, OAuth, Todoist, Supabase, app Android, SaaS, white-label, domínios, snapshots.
13. [Operação](#capítulo-13-operação) – Backups, registro, a rotina semanal de recursos do servidor e o que fazer quando um site cai.
14. [Checklist final](#capítulo-14-checklist-final) – Marque tudo: acessos, envio, pagamentos, backups, sites, automações – então a empresa está assumida.

---

## Capítulo 1: Acesso e segurança

Senha, login em dois fatores, dispositivos, quem tem acesso – e onde ficam as credenciais (nunca em texto puro). *(cerca de 20 minutos)*

1. **Boas-vindas à transição** – Este guia leva você por 14 capítulos em tudo o que precisa para dirigir a empresa com o HyperLevel. Cada capítulo leva de 10 a 35 minutos. Pause quando quiser com ✕ – na Academia você continua exatamente daqui.
2. **Regra básica para credenciais** – Senhas, chaves de API e tokens ficam em um **gerenciador de senhas** (por ex. 1Password ou Bitwarden) – nunca em notas, e-mails, chats ou na ficha do projeto. O HyperLevel nunca mostra segredos salvos de novo, só “salvo”.
3. **Sua senha** *(Configurações → Minha conta)* – Recebeu a senha de outra pessoa? Então troque agora – longa, única, vinda do gerenciador de senhas.
4. **Ativar login em dois fatores** – Com 2FA, uma senha roubada não basta. Ao entrar, o HyperLevel pede também um código de 6 dígitos do seu app autenticador. – *Como fazer:* Clique em **Configurar 2FA**, escaneie o QR code com o app e digite o código.
5. **Guardar os códigos de backup** – Depois de ativar, aparecem códigos de backup. Salve-os no gerenciador de senhas ou imprima – eles ajudam se você perder o celular.
6. **Dispositivos conectados** – Em uma transição: desconecte todos os outros dispositivos. Depois, só você fica conectado.
7. **Quem tem acesso?** *(Configurações → Equipe)* – Exclua os acessos de ex-funcionários e confira quem é **Admin**. Todo admin deve ter o selo verde de 2FA – senão, “Redefinir 2FA” e peça para configurar de novo.
8. **Status da transição** *(Academia)* – Aqui você vê de relance quem ainda está sem 2FA, o que está configurado e o que falta. Voltamos a isso no final.
9. **Chaves para Claude & cia.** *(Agência → API e MCP)* – Chaves da agência permitem que o Claude (MCP) e outros programas acessem a conta. Exclua chaves desconhecidas ou antigas; as novas aparecem só uma vez – copie logo para o gerenciador de senhas.
10. **Chaves de API da subconta** *(Configurações → API e webhooks)* – O mesmo para cada subconta: exclua o que você não conhece. “Último uso” mostra o que ainda é necessário.
11. **Contas fora do HyperLevel** – Liste todas as contas que pertencem à empresa: provedor de domínio, servidor (por ex. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, caixa de e-mail. Para cada uma: acesso no gerenciador de senhas, 2FA ativo, e-mail de cobrança e de contato atualizados.

**O que você aprendeu:**

- Onde as credenciais devem ficar: no gerenciador de senhas, nunca em notas ou e-mails
- Proteger o próprio acesso com 2FA e códigos de backup
- Desconectar dispositivos desconhecidos
- Revisar acessos, admins e chaves

Saiba mais: [Recursos: Segurança](../README.md#features)

---

## Capítulo 2: Visão da agência

Projetos e clientes, seletor de projeto, Ctrl+K e as sessões do Claude de cada projeto. *(cerca de 15 minutos)*

1. **Todos os projetos** *(Agência → Projetos)* – Cada cartão é um projeto ou cliente (subconta) – com status, disponibilidade do site, oportunidades abertas, tarefas e mensagens. Um clique entra nele.
2. **Seu projeto** *(Projeto)* – Todo projeto tem uma ficha: o que é, como vai, onde está cada coisa.
3. **Seletor de projeto** – No canto superior esquerdo você troca de projeto – com busca. Os usados por último ficam no topo.
4. **Ctrl+K** – A barra de comandos encontra projetos, páginas, documentos e sessões do Claude. – *Como fazer:* Clique em **Ir para** ou pressione Ctrl+K.
5. **Experimente** – Digite o nome de um projeto e pressione Enter. Esc fecha a barra.
6. **Sessões do Claude** – Para muitos projetos existe uma sessão do Claude (claude.ai/code) em que se trabalha no projeto. O link fica aqui e no botão do Claude – assim você assume também o desenvolvimento em andamento.
7. **Documentos e artefatos** – Relatórios, conceitos e artefatos do Claude do projeto. Leia tudo uma vez na transição.
8. **Clientes** *(Agência → Clientes)* – Todos os clientes com contatos, sites e logins. É aqui também que você cadastra novos clientes.
9. **Entre todos os projetos** *(Agência → Projetos)* – Contatos, oportunidades, tarefas e documentos também existem entre projetos – prático para a visão geral da manhã.
10. **A ajuda está sempre ali** – Se travar em alguma página, clique no **?** no canto superior direito – lá começa o tour certo.

**O que você aprendeu:**

- Encontrar todos os projetos e clientes
- Pular rápido com o seletor de projeto e Ctrl+K
- Onde ficam as sessões do Claude e os documentos de um projeto
- Usar as listas entre projetos

Saiba mais: [Como agência](../README.md#features)

---

## Capítulo 3: Rotina diária

A rodada de 15 minutos toda manhã: Caixa de entrada (incl. WhatsApp e chamadas), tarefas, compromissos, funil, tickets – e seu próprio painel. *(cerca de 20 minutos)*

1. **A rodada da manhã** – Toda manhã a mesma rodada, cerca de 15 minutos: 1. Painel, 2. Caixa de entrada, 3. chamadas perdidas, 4. tarefas, 5. compromissos, 6. funil – e, se vocês fazem atendimento: 7. tickets. Com vários projetos: primeiro a visão da agência.
2. **1. Painel** *(Dashboard)* – Um olhar basta: novos contatos, mensagens, compromissos, faturamento. Números fora do normal? Investigue.
3. **2. Caixa de entrada: só o novo** *(Conversas)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat e chamadas chegam todos aqui. – *Como fazer:* Clique em **Novo**.
4. **Processar** – De cima para baixo: abrir, responder ou anotar como tarefa. Em “Rascunhos” esperam respostas do assistente de IA e rascunhos de e-mail importados pela sua aprovação.
5. **Responder** – No histórico, escolha o canal embaixo e escreva. No WhatsApp vale a janela de 24 horas – depois, só com modelo.
6. **3. Chamadas perdidas** *(Chamadas)* – Quem ligou e não conseguiu falar com ninguém – com caixa postal para ouvir. – *Como fazer:* Clique em **Perdidas**.
7. **Retornar** – “Retornar a ligação” toca primeiro no seu telefone (celular ou navegador) e depois conecta.
8. **4. Tarefas** *(Tarefas)* – O que vence hoje, o que está atrasado (vermelho)? Marque o que foi concluído e crie o novo com data.
9. **5. Compromissos** *(Calendário)* – Os próximos compromissos. Depois de um compromisso, defina o status (compareceu / não compareceu) – isso conta no painel e pode iniciar automações.
10. **6. Pipeline** *(Oportunidades)* – Avance as oportunidades, atualize valores, marque ganhas e perdidas. Um funil bem cuidado é a sua previsão de faturamento.
11. **7. Tickets** *(Tickets)* – Se vocês fazem suporte: ordene por “SLA primeiro” e filtre por “Não atribuído” – o que está em risco vem primeiro. Mais no capítulo “Serviço e suporte”.
12. **Seu painel da manhã** *(Relatórios)* – Em **Relatórios** você cria um painel a partir de um modelo com um clique (por ex. “Vendas” ou “Atividade”) – e o recebe todas as manhãs com “Por e-mail”.
13. **Todos os projetos de uma vez** *(Agência → Tarefas)* – Com vários projetos: Agência → Tarefas mostra todas as tarefas abertas de todos os projetos, as atrasadas primeiro.
14. **Dica: push no celular** *(Configurações → Minha conta)* – Ative as notificações push e você não precisa ficar conferindo: novas mensagens, tarefas vencendo, pagamentos.

**O que você aprendeu:**

- A ordem fixa da rodada da manhã
- Tratar mensagens não lidas e chamadas perdidas
- Ficar de olho em tarefas e compromissos
- Cuidar do funil
- Usar um painel próprio em Relatórios

Saiba mais: [Recursos em resumo](../README.md#features)

---

## Capítulo 4: Clientes e projetos

Fichas de contatos e empresas, objetos e propriedades próprios, ficha do projeto, monitoramento do site, documentos e artefatos do Claude. *(cerca de 25 minutos)*

1. **Encontrar um cliente** *(Contatos)* – Nome, e-mail, telefone ou empresa – a busca encontra tudo. – *Como fazer:* Busque um cliente, por ex. “Anna”.
2. **Abrir** – Um clique na linha abre a ficha do contato com todos os dados e o histórico. – *Como fazer:* Clique em um contato.
3. **A ficha** – Todos os dados, campos próprios, tags, “Não perturbe” e ações: ligar, pedir avaliação, emitir fatura.
4. **O histórico** – Tudo o que aconteceu com o cliente: mensagens, compromissos, formulários, compras, notas, tarefas. Com clientes importantes, leia tudo uma vez.
5. **Tags** – As tags controlam newsletters, automações e acessos a cursos. Altere com cuidado – uma tag removida pode, por ex., tirar o acesso a um curso.
6. **Empresas** *(Empresas)* – Contatos pertencem a empresas – automaticamente pelo campo “Empresa” ou pelo domínio do e-mail. A página da empresa mostra todos os contatos, oportunidades, tickets e tarefas dela.
7. **Empresas duplicadas** – Depois de uma transição, é comum haver empresas duplicadas (“Muster Ltda.” e “Muster”). Busque pelo nome e una-as na página da empresa com “Mesclar”.
8. **Objetos próprios** *(Objetos)* – Há objetos próprios como projetos, contratos ou veículos? Eles ficam aqui e na barra lateral – com registros e vínculos com contatos e empresas.
9. **A ficha do projeto** *(Projeto)* – O que é o projeto, quais metas, quais links, quais servidores? Mantenha atualizada – ela é a memória da empresa.
10. **Monitoramento do site** – Verde = o site responde. A verificação ocorre a cada 10 minutos; em caso de queda, você recebe um aviso.
11. **Cadastrar o site** – Sem o endereço, o monitoramento também fica desligado.
12. **Documentos e artefatos** – Conceitos, relatórios e artefatos do Claude. O Claude salva relatórios diretamente aqui pelas ferramentas MCP.
13. **Todos os documentos** *(Agência → Documentos)* – Todos os documentos de todos os projetos em um só lugar – também encontrados com Ctrl+K.
14. **Propriedades** *(Características)* – Falta uma informação (por ex. “Fim do contrato”)? Em Propriedades você cria campos próprios para contatos, empresas, oportunidades e objetos próprios – em grupos e com texto de ajuda.

**O que você aprendeu:**

- Encontrar um cliente e ver tudo sobre ele
- Usar tags e notas com sentido
- Empresas, objetos próprios e propriedades
- Manter a ficha do projeto atualizada
- Monitoramento do site, documentos e artefatos do Claude

Saiba mais: [Recursos: Contatos e projetos](../README.md#features)

---

## Capítulo 5: Marketing

Campanhas com o designer de e-mail, planejador de redes sociais, automações, atribuição, afiliados, anúncios, pontuação de leads e relatórios de marketing. *(cerca de 30 minutos)*

1. **O que está rodando agora?** – Em uma transição, veja primeiro o que acontece automaticamente: automações ativas, campanhas agendadas, posts sociais agendados. Primeiro entender, depois mudar.
2. **Campanhas** *(Campanhas)* – Newsletters por e-mail ou SMS. Campanhas agendadas saem sozinhas – confira se ainda fazem sentido.
3. **Modelos e designer** – Modelos são usados pela Caixa de entrada e por toda automação. Eles são criados com o designer de e-mail (tour próprio).
4. **Automações** *(Automações)* – As automações rodam em segundo plano – por ex. e-mails de boas-vindas, lembretes, “Chamada perdida → SMS”. Status “ativo” significa: está rodando de verdade.
5. **Revisar a lista** – Abra cada automação ativa uma vez: gatilho, etapas, histórico. O que ninguém mais usa, pause em vez de excluir.
6. **Social Planner** *(Planejador social)* – Posts agendados para Instagram, Facebook, LinkedIn & cia. no calendário mensal.
7. **De onde vêm os clientes?** *(Atribuição → Relatório)* – A atribuição mostra leads, oportunidades e faturamento por origem, campanha ou funil – sem rastreamento de terceiros.
8. **Anúncios** – Com Meta ou Google Ads conectados: custo por lead e faturamento por real investido em cada campanha. Assim você vê qual anúncio vale a pena.
9. **Afiliados** *(Afiliados)* – Parceiros que indicam você recebem comissão. Uma vez por mês: aprovar e pagar as comissões.
10. **Pontuação de leads** *(Lead scoring)* – Pontos por propriedades adequadas e atividade mostram quem está pronto para comprar. A partir de um limite como MQL ou SQL, uma automação pode avisar as vendas – confira se regras e limites ainda estão certos.
11. **Painel de marketing** *(Relatórios → Modelos)* – O modelo “Marketing” mostra novos leads, lead → oportunidade, leads por origem e desempenho das campanhas – com um clique como painel próprio.
12. **Aprofundar** – Para cada área há um tour de módulo com exercícios: campanhas, designer de e-mail, automações, “Receber webhook”, planejador de redes sociais, atribuição, afiliados, pontuação de leads e relatórios.

**O que você aprendeu:**

- O que está rodando em campanhas e automações
- Onde newsletters e modelos são criados
- Planejar posts sociais
- De onde vêm os clientes e quanto custam os anúncios
- Quais leads estão prontos para comprar (pontuação de leads)

Saiba mais: [Atribuição, afiliados e anúncios](growth.md)

---

## Capítulo 6: Sites e funis

Construtor de páginas, blog, testes A/B, formulários, agendamento por calendário e domínios próprios. *(cerca de 30 minutos)*

1. **Todas as páginas** *(Funis e sites)* – Funis (sequências como inscrição → obrigado) e sites completos. Cada cartão mostra visualizações e domínio.
2. **A lista** – Abra cada site uma vez e clique em “Ao vivo ↗”: está tudo certo, o impressum e a política de privacidade conferem?
3. **Editar** – As páginas são feitas de blocos (hero, texto, imagem, formulário, calendário, FAQ, preços …) com pré-visualização ao vivo. O tour “Funis e sites” mostra passo a passo.
4. **Blog** – Todo site tem um blog (aba “Blog” no editor). Posts podem ser agendados; o Claude pode escrever rascunhos.
5. **Testes A/B** – Em cada página você pode testar duas versões uma contra a outra (aba “Teste A/B”) e publicar a vencedora com um clique.
6. **Formulários** *(Formulários e pesquisas)* – Formulários e pesquisas criam contatos e iniciam automações. Em “Envios” você vê tudo o que chegou.
7. **Lista de formulários** – Fique de olho nos envios: se nada mais chega, talvez um formulário esteja quebrado ou tenha sumido do site.
8. **Agendamento online** *(Calendário)* – Calendários têm uma página pública de agendamento. – *Como fazer:* Clique em **Calendário**.
9. **Link de agendamento** – Você encontra esse link em sites, e-mails e no agente telefônico de IA. Não o altere sem necessidade.
10. **Domínios** *(Agência → Domínios)* – Domínios próprios: registro A no provedor de domínio apontando para o servidor, o HTTPS vem sozinho. Importante: renove os domínios a tempo!

**O que você aprendeu:**

- Quais sites e funis existem e como editá-los
- Onde ficam o blog e os testes A/B
- Formulários e páginas de agendamento
- Como funcionam os domínios

Saiba mais: [Blog e cursos](courses.md)

---

## Capítulo 7: Cursos e comunidade

Cursos online, área de membros e grupos da comunidade – acesso, moderação, membros. *(cerca de 15 minutos)*

1. **Cursos** *(Cursos)* – Cursos com módulos e aulas. Os membros estudam na área de membros, sem senha – recebem um link de login por e-mail.
2. **Lista de cursos** – Status, aulas, participantes. Abra um curso para ver conteúdo, participantes e acesso.
3. **Área de membros** – Endereço e aparência da área de membros. Sem envio de e-mail funcionando, os links de login não chegam!
4. **Como conseguir acesso** – Por tag (por ex. kauf:kurs), na compra de um produto, por automação ou manualmente. Se a tag for removida, o acesso acaba.
5. **Comunidade** *(Comunidade)* – Grupos com canais, posts, eventos e ranking na área de membros.
6. **Moderação** – Veja regularmente as denúncias: ocultar ou excluir posts ou bloquear membros. Posts como equipe você escreve no grupo.

**O que você aprendeu:**

- Como os cursos são montados e como os membros ganham acesso
- A área de membros (login por link de e-mail)
- Grupos da comunidade e moderação

Saiba mais: [Comunidade](community.md)

---

## Capítulo 8: Faturamento

Faturas e orçamentos, Stripe, produtos e links de compra, contabilidade com Norman, contratos. *(cerca de 30 minutos)*

1. **Faturas** *(Faturas e orçamentos)* – Em cima: quanto está em aberto e quanto foi pago. Uma vez por semana: cobrar o que está atrasado.
2. **A lista** – Status por fatura. Um selo azul **Norman** significa: a fatura já está na contabilidade.
3. **Orçamentos e assinaturas** – O cliente pode aceitar orçamentos online. Assinaturas são faturas que se repetem automaticamente – confira se todas ainda devem continuar.
4. **Dados de faturamento** *(Configurações → Faturas)* – Sequência de numeração, impostos, prazo de pagamento – e o mais importante: dados bancários e número fiscal. Se a conta mudar, ajuste aqui.
5. **Stripe** *(Configurações → Stripe)* – Com o Stripe, os clientes pagam por cartão, SEPA ou Apple/Google Pay. “Ao vivo” significa dinheiro de verdade, “Modo de teste” não.
6. **Verificar webhook** – Se aparecer “ausente”, os pagamentos não são lançados automaticamente. O passo a passo está logo abaixo.
7. **Produtos e links de compra** *(Produtos)* – Serviços com preços. Com o Stripe, cada produto tem um link de compra (/buy/…), opcionalmente com order bump, upsell e códigos de desconto.
8. **Contabilidade com Norman** – O Claude transfere as faturas pagas para o Norman (contabilidade) pelas ferramentas MCP – incluindo o comprovante. Quem cuida disso é a sessão do Claude ou seu contador; confira todo mês se todas as faturas têm o selo Norman.
9. **Contratos** *(Contratos)* – Contratos a partir de modelos, assinados online, com checksum e registro. Contratos assinados podem ser impressos em PDF a qualquer momento.

**O que você aprendeu:**

- Ver faturas abertas e pagas
- Conferir dados de faturamento e Stripe
- Produtos, links de compra e assinaturas
- Como as faturas chegam à contabilidade (Norman)
- Pedir assinatura de contratos online

Saiba mais: [Stripe e pagamentos](stripe.md)

---

## Capítulo 9: Reputação

Coletar avaliações, conectar o perfil do Google, responder a resenhas. *(cerca de 10 minutos)*

1. **Avaliações** *(Avaliações)* – Média e distribuição. Meta: novas avaliações com regularidade – elas são o argumento de venda mais forte.
2. **Solicitações** – Envie uma solicitação após cada serviço concluído – de preferência automática, por automação depois do compromisso.
3. **Google** – Novas resenhas do Google aparecem aqui. Responda a todas – inclusive as ruins, com gentileza e objetividade.
4. **Widget** – O widget de avaliações mostra as boas avaliações no site. Está instalado? Se não, copie o código e cole no site.
5. **Conectar o perfil do Google** *(Configurações → Avaliações)* – Com o perfil da empresa conectado, você responde direto do HyperLevel e publica posts no Google.

**O que você aprendeu:**

- Enviar solicitações de avaliação
- Ler e responder resenhas do Google
- O widget de avaliações

Saiba mais: [Avaliações do Google](self-hosting.md#google-reviews)

---

## Capítulo 10: Serviço e suporte

Tickets e SLAs, atribuição, caixa de suporte, base de conhecimento, satisfação (CSAT/NPS) e clientes em risco no health score. *(cerca de 20 minutos)*

1. **Serviço em resumo** – Se a empresa faz atendimento ao cliente, ele passa por tickets: cada solicitação com número, responsável e prazo. Em uma transição, esclareça primeiro: quem trata os tickets – e quais prazos foram prometidos aos clientes?
2. **Tickets abertos** *(Tickets)* – Filtre por “Não atribuído” e “SLA: Estourado”. O que aparece ali é a frente mais urgente – distribua primeiro.
3. **A lista** – Um clique abre o ticket com histórico, respostas, notas internas, SLA e satisfação. O tour “Tickets” mostra tudo passo a passo.
4. **Resumo** *(Tickets → Visão geral)* – Taxas de SLA, tempos de resposta e resolução, CSAT e NPS das últimas semanas – assim você vê como está o atendimento agora.
5. **Carga** *(Tickets → Carga de trabalho)* – Quem tem quantos tickets abertos, urgentes e atrasados? Se alguém estiver sobrecarregado ou sair, redistribua aqui.
6. **SLAs e atribuição** *(Configurações → Atendimento)* – Quais prazos valem por prioridade, e só contam horas comerciais? Em “Equipes e atribuição” fica quem recebe os novos tickets – confira se ex-funcionários ainda estão em equipes.
7. **Caixa de suporte** – Em “E-mail → Ticket” fica quais e-mails viram tickets. O encaminhamento no provedor de e-mail (por ex. support@…) também entra na lista de contas.
8. **Base de conhecimento** *(Base de conhecimento)* – Artigos de ajuda para a central de ajuda pública – eles também ajudam nas respostas e no assistente de IA. Comece revisando artigos desatualizados (preços, processos).
9. **Satisfação** *(Pesquisas → Satisfação (CSAT))* – Depois de cada ticket resolvido, o cliente avalia com 1–5 smileys. Leia as avaliações ruins das últimas semanas – e ligue de volta se for preciso.
10. **Clientes em risco** *(Contatos)* – O health score reúne tickets, avaliações, atividade, faturas abertas e oportunidades em um semáforo. Filtre por “crítico” – são esses clientes que você liga primeiro depois da transição.

**O que você aprendeu:**

- Onde caem as solicitações dos clientes e quem as trata
- Conferir prazos de SLA, equipes e atribuição
- Manter a base de conhecimento e a central de ajuda atualizadas
- Medir a satisfação e identificar clientes em risco

Saiba mais: [Serviço: tickets, SLAs e mais](helpdesk.md)

---

## Capítulo 11: IA

Assistente de IA na Caixa de entrada e no chat, agente telefônico de IA e as ferramentas do Claude (MCP). *(cerca de 20 minutos)*

1. **Assistente de IA** *(Configurações → Assistente de IA)* – O Claude sugere respostas na Caixa de entrada, resume e pode responder no chat do site. Em cima: ligar/desligar, modelo, consumo.
2. **Chave e custos** – A chave da Anthropic roda em uma conta Anthropic da empresa – confira de quem é e para onde vai a cobrança.
3. **Manter o conhecimento** – Se preços, serviços ou horários mudarem, atualize aqui – senão o assistente passa informação antiga.
4. **Na Caixa de entrada** *(Conversas)* – As sugestões aparecem ao lado do histórico. Nada é enviado automaticamente.
5. **Agente telefônico de IA** *(Configurações → Telefonia)* – Atende chamadas, marca compromissos e anota recados. Depois de cada chamada há um resumo no contato.
6. **Ferramentas do Claude (MCP)** *(Agência → API e MCP)* – Via MCP, o Claude trabalha direto com o HyperLevel: contatos, oportunidades, Caixa de entrada, rascunhos de blog, relatórios, contabilidade. Toda alteração fica no registro.
7. **Sessões do Claude** – Desenvolvimento e tarefas maiores rodam em sessões do Claude por projeto (Projeto → Sessões do Claude). Lá também consta no que se trabalhou por último.

**O que você aprendeu:**

- O que o assistente de IA pode e não pode fazer
- Manter conhecimento e limite
- Como o agente telefônico de IA trabalha
- Como o Claude trabalha com a empresa via MCP

Saiba mais: [Assistente de IA](ai-assistant.md)

---

## Capítulo 12: Configurações e integrações

Canais, telefonia, Stripe, catálogo de integrações, Zapier/Make/n8n, importação do HubSpot, OAuth, Todoist, Supabase, app Android, SaaS, white-label, domínios, snapshots. *(cerca de 45 minutos, só para a agência)*

1. **Uma palavra sobre segredos** – Em todas as configurações vale: senhas, tokens e chaves salvos nunca são mostrados de novo. Se precisar trocar um, basta digitar o novo – o antigo não é necessário.
2. **Dados da empresa** *(Configurações → Empresa)* – Nome, endereço, telefone, e-mail para notificações da equipe – em uma transição, normalmente é a primeira coisa a mudar.
3. **Envio de e-mail** *(Configurações → E-mail e SMS)* – “Só salvar” significa: nenhum e-mail sai. Confira se o SMTP está configurado e envie uma mensagem de teste para você.
4. **Canais** *(Configurações → Canais)* – WhatsApp, Messenger e Instagram pelo app da Meta. Os tokens pertencem a um usuário do sistema no Meta Business Manager da empresa.
5. **Telefonia** *(Configurações → Telefonia)* – Acesso e número do Twilio, encaminhamento, caixa postal, telefone no navegador e agente telefônico de IA.
6. **Stripe** *(Configurações → Stripe)* – A conta Stripe da subconta. O acesso ao painel do Stripe deve ficar no gerenciador de senhas.
7. **Catálogo de integrações** *(Apps)* – O catálogo mostra, por subconta, quais integrações estão configuradas, incompletas ou pendentes – com caminho direto para a configuração. Ideal como checklist na transição.
8. **Zapier, Make e n8n** *(Configurações → API e webhooks)* – Quais ferramentas de automação estão ligadas ao sistema? Cada assinatura mostra origem e última resposta. Pause o que for desconhecido – e esclareça de quem é a conta do Zapier, Make ou n8n.
9. **Migração do HubSpot** *(Configurações → Importação)* – A empresa vem do HubSpot (ou GoHighLevel)? Aqui você traz os dados – com execução de teste e podendo repetir. Depois, desconecte o token do HubSpot.
10. **Google e Microsoft** *(Agência → Integrações)* – Os apps OAuth da agência para sincronizar calendário e perfil do Google. Eles pertencem a uma conta do Google Cloud ou da Microsoft da empresa.
11. **Caixas de e-mail** – Sincronização IMAP das caixas com regras de qual e-mail vai para qual projeto.
12. **Todoist** – Sincroniza as tarefas com o Todoist – roda com a conta do Todoist cujo token está salvo aqui. Se trocar de conta: digite o novo token.
13. **Espelho do Supabase** – Espelha dados em um banco Supabase para outros projetos. Não usa? Basta deixar desligado.
14. **App para celular** *(Configurações → Minha conta)* – O app Android traz Caixa de entrada, tarefas, números e widgets para o celular (QR code em “Ir para o app”, celulares pareados em “Dispositivos (app)” – desconecte os desconhecidos). No iPhone e iPad, o HyperLevel roda como web app a partir da tela inicial, com notificações e número no ícone.
15. **Modo SaaS** *(Agência → SaaS)* – Vende o HyperLevel como assinatura para clientes – com Stripe próprio da agência. Confira as assinaturas de clientes em andamento.
16. **White-label** *(Agência → White label)* – Nome, logo, cor, textos de login e **e-mail de suporte** – troque este último por um seu na transição.
17. **Domínios** *(Agência → Domínios)* – Todos os domínios com status. Os domínios em si ficam no provedor de domínio – anote as datas de vencimento no calendário!
18. **Snapshots** *(Agência → Snapshots)* – Pacotes iniciais para novos clientes. Exporte seus snapshots mais importantes uma vez como arquivo – isso também é um backup dos seus modelos.

**O que você aprendeu:**

- Quais integrações existem e onde configurá-las
- Que segredos nunca são mostrados de novo – só substituídos
- Conferir ferramentas de automação, importações e celulares pareados
- Configurações de toda a agência: white-label, domínios, SaaS, snapshots

Saiba mais: [Operação e integrações](self-hosting.md)

---

## Capítulo 13: Operação

Backups, registro, a rotina semanal de recursos do servidor e o que fazer quando um site cai. *(cerca de 20 minutos, só para a agência)*

1. **Backups** *(Configurações → Subcontas)* – Automáticos todo dia, os últimos 14 ficam no servidor. Baixe um agora e guarde em um segundo lugar – repita todo mês. – *Como fazer:* Clique em **Baixar agora**.
2. **O que há no backup** – O banco de dados completo (todas as subcontas, contatos, faturas …). Imagens e uploads ficam também na pasta de dados do servidor – o provedor do servidor faz backup deles.
3. **O registro** *(Agência → Registro)* – Cada alteração com hora, pessoa e origem (interface, API, MCP). Se algo mudou “sozinho”, a causa está aqui.
4. **Rotina semanal do servidor** – Uma vez por semana (10 minutos): 1) O último backup é de hoje? 2) Todos os sites estão verdes? 3) No painel do servidor (por ex. Hostinger → VPS), veja CPU, memória e espaço em disco – acima de 80 % de uso, limpe backups/logs antigos ou aumente o plano. 4) Há avisos do provedor de domínio ou de servidor?
5. **Site fora do ar – passo 1** *(Agência → Projetos)* – Um ponto vermelho significa: o site não responde. Abra você mesmo no navegador (também no celular sem Wi-Fi) – talvez tenha sido só por pouco tempo.
6. **Site fora do ar – passo 2** – Se continuar: no provedor de domínio, confira se o domínio está pago e se o registro A aponta para o servidor. Depois, no painel do servidor, veja se ele está rodando – se preciso, reinicie.
7. **Site fora do ar – passo 3** – Se não ajudar: abra a sessão do Claude do projeto (Ctrl+K → “Claude: …”) e descreva o que você vê. Avise os clientes brevemente – com honestidade e com um prazo.
8. **Avisos no celular** *(Configurações → Minha conta)* – Com push, você sabe na hora quando um site cai – e quando volta.
9. **Atualizações** – Novas versões do HyperLevel são instaladas por um desenvolvedor ou pelo Claude (veja a sessão do Claude). Sempre crie um backup antes; mudanças no banco de dados rodam sozinhas na inicialização.

**O que você aprendeu:**

- Baixar backups e guardá-los com segurança
- Ver no registro quem mudou o quê
- A rotina semanal do servidor
- O plano de emergência para um site fora do ar

Saiba mais: [Backup](backups.md)

---

## Capítulo 14: Checklist final

Marque tudo: acessos, envio, pagamentos, backups, sites, automações – então a empresa está assumida. *(cerca de 15 minutos, só para a agência)*

1. **O status da transição** *(Academia)* – Percorra os pontos abertos de cima para baixo. Cada ponto tem um link para onde ele é resolvido.
2. **☐ Acessos** – Todas as senhas no gerenciador de senhas, 2FA em todos os admins, acessos antigos, chaves e celulares desconhecidos (dispositivos do app) removidos, contas de provedores de domínio, servidor, pagamento e IA transferidas para você.
3. **☐ Envio** – Envio de e-mail configurado e testado com uma mensagem; SMS/WhatsApp, se usados, também.
4. **☐ Dinheiro** – Dados bancários e número fiscal nas faturas corretos, webhook do Stripe configurado, assinaturas conferidas, contabilidade (Norman) em dia.
5. **☐ Segurança da operação** – Um backup guardado fora do local, todos os sites verdes, domínios renovados, a rotina semanal do servidor está no calendário.
6. **☐ Automação** – Você conhece todas as automações ativas, campanhas/posts agendados, relatórios por e-mail e as assinaturas do Zapier, Make ou n8n. O que não deve mais valer está pausado.
7. **☐ Serviço** – Tickets abertos distribuídos, metas de SLA e equipes corretas, a caixa de suporte encaminha para o HyperLevel e os artigos de ajuda estão atualizados.
8. **☐ Clientes e equipe** – E-mail de suporte e remetente trocados para os seus, equipe informada, clientes mais importantes contatados pessoalmente.
9. **O manual** *(Academia → Manual)* – Imprima o manual ou salve como PDF – para a pasta no escritório.
10. **Conseguiu!** *(Academia)* – Você assumiu a empresa. 🎉 Os tours de módulo ficam para consulta – e o **?** no canto superior direito ajuda em cada página.

**O que você aprendeu:**

- Todos os acessos são seus e estão protegidos
- Envio, pagamentos e backups funcionam
- Você sabe o que acontece automaticamente e onde conferir
- O manual está impresso e à mão

Saiba mais: [Manual](handbook.md)

---

## Anexo: todos os tours guiados dos módulos

Além do guia completo, cada área tem um tour guiado curto (5 a 15 passos). Você os encontra na Academia ou pelo **?** no canto superior direito de cada página.

### Primeiros passos

- **Como se orientar** (10 passos, cerca de 5 min.) – Menu, seletor de projeto, busca, Ctrl+K e o “?” – a interface em cinco minutos.
- **A Academia e a empresa de prática** (7 passos, cerca de 4 min.) – Guia completo, tours de módulo, selos, status da transição e o manual.
- **Desfazer, histórico e lixeira** (8 passos, cerca de 3 min.) – Toda alteração pode ser desfeita: aviso depois da alteração, Ctrl+Z, histórico e lixeira.
- **Reportar erros e lista de desejos** (15 passos, cerca de 4 min.) – Reportar um erro com captura de tela, ler respostas em “Meus relatos” e votar em novos recursos.

### Curso: Dirigir sua empresa

- **Configuração da empresa: marca, equipe, permissões, dados fiscais** (6 passos, cerca de 15 min.) – Dados da empresa, logo e cores, dados fiscais e de faturamento, a equipe com as permissões certas – a base para todo o resto.
- **Vendas: funil, pontuação de leads, sequências, orçamentos** (6 passos, cerca de 15 min.) – Do interessado ao cliente: um funil que se encaixa no seu processo de vendas, pontuação de leads, sequências pessoais e orçamentos com assinatura.
- **Marketing: funis, formulários, e-mail, redes sociais, atribuição** (6 passos, cerca de 15 min.) – Landing page e lista de espera, formulários com double opt-in, newsletter, planejador de redes sociais e a pergunta de qual canal realmente traz clientes.
- **Atendimento ao cliente: Caixa de entrada, helpdesk, SLAs, base de conhecimento** (6 passos, cerca de 15 min.) – Todos os canais em uma Caixa de entrada, tickets com SLA, uma base de conhecimento que responde às dúvidas antes de serem feitas.
- **Finanças: faturas, SEPA, cobrança, DATEV, calculadora de lucro** (6 passos, cerca de 20 min.) – Faturas com XRechnung/ZUGFeRD, débito direto por SEPA, cobrança automática, exportação DATEV, contabilidade simples e a calculadora de lucro para seus preços.
- **Projetos e tempo** (6 passos, cerca de 10 min.) – Tarefas, projetos, rotinas recorrentes e controle de horas – para que o roadmap e a sua semana não vivam só na cabeça.
- **Funcionários de IA e automação** (6 passos, cerca de 15 min.) – Automações que tiram a rotina das suas costas e agentes de IA com limites claros: rascunhos, aprovações, registro – nada vai ao cliente sem revisão.
- **Indicadores e rotina semanal** (6 passos, cerca de 15 min.) – O cockpit do CEO com MRR, ARR, períodos de teste, conversão, cancelamentos, origens e SLA – e uma revisão semanal em 30 minutos.
- **Privacidade e compliance: LGPD, DPA, retenção, GoBD** (6 passos, cerca de 15 min.) – Consentimentos com comprovação, tratamento de dados por contrato, prazos de exclusão e comprovantes imutáveis – o que o app assume e o que você mesmo precisa resolver.
- **Escalar: equipe, funções, snapshots, modo agência** (6 passos, cerca de 15 min., agência) – Quando o negócio cresce: funções em vez de permissões individuais, modelos em vez de trabalho manual, modo agência para parceiros – e quando contratar em vez de automatizar.

### Clientes e dia a dia

- **Ler o painel** (7 passos, cerca de 3 min.) – Indicadores, novos contatos, compromissos, funil e origens de leads de relance.
- **Ficha do projeto e monitoramento do site** (11 passos, cerca de 5 min.) – Status, verificação do site a cada 10 minutos, metas, documentos, sessões do Claude e avisos de servidor por projeto.
- **Caixa de entrada: todas as mensagens em um só lugar** (7 passos, cerca de 5 min.) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram e chamadas – ler, filtrar, responder.
- **Chamadas e telefone no navegador** (7 passos, cerca de 4 min.) – Lista de chamadas, perdidas, caixas postais, retorno e ligações direto no navegador.
- **Calendário e agendamento online** (9 passos, cerca de 6 min.) – Ver compromissos, criar calendários com página de agendamento, definir disponibilidade e lembretes.
- **Sincronização de calendário com Google e Outlook** (7 passos, cerca de 4 min.) – Conectar o próprio calendário do Google ou Outlook para que nada seja marcado em duplicidade.
- **Gerenciar contatos** (13 passos, cerca de 7 min.) – Buscar, filtrar, criar, aplicar tags, ler o histórico, importar e exportar.
- **Funil e oportunidades** (10 passos, cerca de 5 min.) – Arrastar oportunidades como cartões pelas etapas, manter valores, marcar ganha/perdida.
- **Tarefas** (7 passos, cerca de 3 min.) – Criar tarefas, definir vencimento, marcar como concluídas – também no contato.
- **Power dialer: percorrer listas de chamadas** (7 passos, cerca de 6 min.) – Transformar Smart Lists ou tags em uma lista de chamadas, ligar contato por contato, registrar o resultado, combinar retornos – respeitando automaticamente consentimento, “Não perturbe” e horários de ligação.
- **Caixa de entrada da equipe: atribuir, adiar, anotar** (13 passos, cerca de 7 min.) – Quem faz o quê: visualizações, responsáveis, status, adiar, notas internas, prazos de resposta e as regras para novas conversas.
- **Calendário da equipe: round robin, perguntas, pagamento, vídeo** (13 passos, cerca de 8 min.) – Distribuir agendamentos na equipe, fazer perguntas, cobrar no agendamento, gerar links de vídeo e usar formulários de roteamento.
- **Planejamento de projetos: projetos, quadro e Gantt** (15 passos, cerca de 8 min.) – Planejar projetos com tarefas, subtarefas e dependências – como lista, quadro, calendário ou diagrama de Gantt.
- **Controle de horas: timer, folha semanal, cobrança** (14 passos, cerca de 6 min.) – Registrar tempo por timer ou depois, aprovar semanas, analisar relatórios e transformá-los em faturas.
- **Relatórios e painéis** (11 passos, cerca de 7 min.) – Painel a partir de modelo, período e filtro, compartilhar, enviar por e-mail – e criar relatórios próprios.
- **Empresas** (12 passos, cerca de 6 min.) – Lista de empresas com visualizações, vínculo automático pelo domínio do e-mail, a página da empresa com vínculos – e mesclar duplicatas.
- **Objetos próprios e vínculos** (14 passos, cerca de 7 min.) – Tipos de registro próprios como veículos ou contratos: construtor de objetos, registros e vínculos com rótulos.
- **Propriedades e grupos** (12 passos, cerca de 5 min.) – Campos próprios para contatos, empresas, oportunidades e objetos próprios – em grupos, com tipo e texto de ajuda – e os rótulos dos vínculos.
- **Wiki: registrar o conhecimento da equipe** (12 passos, cerca de 7 min.) – Páginas em áreas e níveis, com cartões ao vivo do CRM, checklists, comentários, histórico e link de compartilhamento.
- **Chat da equipe: alinhar rápido** (9 passos, cerca de 6 min.) – Canais, mensagens diretas e threads – com cartões do CRM, comandos como /aufgabe e o agente de IA.
- **Living Boards: seu espaço de trabalho do seu jeito** (12 passos, cerca de 7 min.) – Monte uma página inicial própria com blocos – arrastando ou dizendo ao quadro o que você quer ver – com histórico e desfazer.
- **Sequências: abordar novos clientes em várias etapas** (11 passos, cerca de 7 min.) – Pela sua própria caixa de e-mail: e-mails, tarefas e chamadas com tempos de espera – e fim assim que alguém responde.
- **Metas, duplicatas e acesso** (10 passos, cerca de 8 min.) – Metas e ranking para a equipe, mesclar contatos duplicados com limpeza e definir quem vê quais registros.

### Marketing

- **Campanhas e newsletters** (11 passos, cerca de 7 min.) – Newsletters por e-mail ou SMS para tags ou Smart Lists – com envio de teste e agendamento.
- **E-mail marketing: segmentos, testes e entregabilidade** (13 passos, cerca de 8 min.) – Modelos prontos, públicos por comportamento, testes A/B, envio no melhor horário e entregabilidade – para mais aberturas e menos pasta de spam.
- **Designer de e-mail** (10 passos, cerca de 6 min.) – E-mails bonitos com arrastar e soltar: seções, blocos, pré-visualização no celular, e-mail de teste.
- **Automações (workflows)** (11 passos, cerca de 8 min.) – Gatilho → ações: enviar e-mails automaticamente, aplicar tags, criar tarefas, esperar, ramificar.
- **Social Planner** (5 passos, cerca de 4 min.) – Planejar posts para Instagram, Facebook, LinkedIn & cia. – no calendário mensal.
- **Estúdio de vídeo** (8 passos, cerca de 5 min.) – De vídeos longos, shorts escolhidos por IA com legendas – revisar, ajustar e agendar no planejador de redes sociais.
- **Atribuição e anúncios** (9 passos, cerca de 6 min.) – De onde vêm leads e faturamento – UTM, campanhas, funis – mais custo por lead e ROAS dos Meta/Google Ads.
- **Afiliados (programa de parceiros)** (8 passos, cerca de 5 min.) – Parceiros indicam você com link próprio – aprovar e pagar comissões.
- **Automações: encontrar e configurar etapas** (12 passos, cerca de 6 min.) – Mais de 130 ações e mais de 140 gatilhos: seleção com busca e ajuda, formulários por etapa, gatilhos por tema e filtro para cada gatilho.
- **Automações: testar, versões e troca** (9 passos, cerca de 5 min.) – Testar com dados de exemplo, ler o registro por etapa, publicar rascunhos, restaurar versões e trocar automações como JSON.
- **Pontuação de leads: MQL e SQL** (12 passos, cerca de 7 min.) – Pontos por propriedades adequadas e atividade, limites como MQL e SQL, decaimento – e a pontuação no contato e na lista de contatos.
- **Canvas: desenhar, planejar, criar** (15 passos, cerca de 8 min.) – Quadros infinitos com formas, setas, notas e designs – com cartões ao vivo do CRM, desenho com IA e trabalho em conjunto.
- **Anúncios: Meta e Google** (15 passos, cerca de 8 min.) – Criar, revisar e controlar campanhas no Facebook, Instagram e Google direto no HyperLevel – tudo começa pausado, o dinheiro só flui depois da sua confirmação.
- **Webinários: inscrever e vender automaticamente** (15 passos, cerca de 8 min.) – Exibir um vídeo no horário marcado, coletar inscrições, lembrar, mostrar perguntas e oferta – e ver quem ficou por quanto tempo.
- **Comentário para DM no Instagram e Facebook** (9 passos, cerca de 6 min.) – Responder publicamente a uma palavra-chave no comentário, enviar o link em privado e criar o contato.
- **“Receber webhook” em automações** (10 passos, cerca de 6 min.) – Receber dados de lojas, Typeform & cia. por webhook: URL secreta, dados de teste, mapeamento de campos e assinatura.

### Sites, cursos e comunidade

- **Criar funis e sites** (13 passos, cerca de 8 min.) – Landing pages e sites inteiros com blocos – com pré-visualização ao vivo, SEO e domínio próprio.
- **Construtor de sites: modelos, seções e design** (9 passos, cerca de 9 min.) – Comece com um dos 23 modelos, arraste seções com colunas, refine para celular e tablet, defina cores e cabeçalho uma vez para o site todo.
- **Coleções, redirecionamentos, acessibilidade e estatísticas** (9 passos, cerca de 8 min.) – Manter equipe, projetos ou produtos como coleção, redirecionar endereços antigos, checar a acessibilidade da página e ver em cada etapa onde os visitantes saem.
- **Escrever o blog** (6 passos, cerca de 5 min.) – Posts em Markdown com imagem de capa – rascunho, agendado ou publicado, com RSS e sitemap.
- **Testes A/B** (5 passos, cerca de 5 min.) – Testar duas versões de uma página uma contra a outra – com meta, divisão e vencedora com um clique.
- **Formulários e pesquisas** (14 passos, cerca de 8 min.) – Montar campos, enviar leads ao CRM, iniciar automações, incorporar – também pergunta por pergunta, com pontos e modelos prontos.
- **Cursos e área de membros** (14 passos, cerca de 9 min.) – Cursos online com vídeo próprio, módulos e aulas – acesso por tag, compra, automação ou manualmente; trilhas de aprendizado, turmas, discussão e análise.
- **Comunidade** (15 passos, cerca de 10 min.) – Grupos com canais, posts, eventos, pontos e ranking – com página pública de entrada, níveis pagos, números, desafios, chamadas ao vivo e mensagens.
- **Quizzes, tarefas e certificados** (10 passos, cerca de 8 min.) – Testar conhecimento, avaliar tarefas e emitir certificados com PDF e página de verificação.

### Faturamento

- **Faturas e orçamentos** (15 passos, cerca de 7 min.) – Escrever fatura, fechar, enviar como PDF/XRechnung, registrar pagamentos, cancelar – em conformidade com a GoBD, com orçamentos e assinaturas.
- **Produtos e links de compra** (7 passos, cerca de 5 min.) – Criar serviços com preços – e vender com o Stripe como página de compra /buy/…, incl. order bump e upsell.
- **Conectar o Stripe e order bumps** (5 passos, cerca de 5 min.) – Pagamento online por cartão, SEPA, Apple/Google Pay – chave, webhook, modo de teste, order bump e upsell.
- **Assinar contratos online** (5 passos, cerca de 4 min.) – Modelos com variáveis, link para assinar, checksum e registro.
- **Contabilidade simples: comprovantes, lançamentos, DATEV** (14 passos, cerca de 8 min.) – Reunir comprovantes, preparar lançamentos, conciliar o banco e entregar tudo ao contador – sem substituir software certificado.
- **Estoque e compras** (11 passos, cerca de 6 min.) – Artigos, saldos e locais de estoque, estoque mínimo com alerta, pedidos a fornecedores, inventário e valorização do estoque.
- **Calculadora de lucro: o que sobra?** (15 passos, cerca de 8 min.) – Digite preços, número de clientes, custos e impostos e veja na hora o que sobra depois de tudo – com tabela, ponto de equilíbrio, previsão e cenários.
- **Parcelamento: clientes pagam em parcelas** (8 passos, cerca de 5 min.) – Vincular um plano de parcelas a um produto, oferecer na página de compra e ver quem pagou até onde.
- **Cobrança: inadimplência e faturas atrasadas** (14 passos, cerca de 8 min.) – Tratar pagamentos de assinatura que falharam, cobrar faturas atrasadas e deixar os clientes gerenciarem a própria assinatura.
- **SEPA: débito direto sem provedor de pagamento** (12 passos, cerca de 7 min.) – Obter mandatos, cobrar faturas abertas por débito direto, registrar devoluções e gerar arquivos de transferência para fornecedores.
- **Orçamentos: da oportunidade à assinatura** (11 passos, cerca de 8 min.) – Itens na oportunidade, um orçamento com opções e entrada, assinatura online e fatura.
- **Contabilidade: Lexware Office e sevDesk** (6 passos, cerca de 4 min.) – Faturas fechadas vão sozinhas para o Lexware Office ou sevDesk, os pagamentos recebidos voltam – e oportunidades ganhas, se quiser, vão para o Google Ads.

### Reputação

- **Coletar avaliações** (7 passos, cerca de 4 min.) – Enviar solicitações de avaliação: 4–5★ vão para o Google, críticas ficam internas – mais widget para o site.
- **Perfil da empresa no Google** (5 passos, cerca de 4 min.) – Conectar o perfil: todas as resenhas, responder direto, publicar posts no Google.

### Serviço e suporte

- **Tickets: tratar solicitações de clientes** (14 passos, cerca de 8 min.) – Filtrar, visualizações, criar um ticket, responder ou anotar, SLA à vista – e resumo e carga da equipe.
- **Base de conhecimento e central de ajuda** (11 passos, cerca de 6 min.) – Escrever artigos de ajuda em categorias, publicar e mostrar na central de ajuda pública – também como sugestão ao responder.
- **Pesquisas (CSAT e NPS) e health score** (9 passos, cerca de 6 min.) – Satisfação após tickets resolvidos, recomendação por pesquisa NPS e o semáforo do cliente a partir de todos os sinais.
- **Configurar o serviço: SLAs, equipes e atribuição** (12 passos, cerca de 10 min.) – Metas de SLA e horário comercial, funis de tickets, equipes e regras de atribuição, e-mail → ticket, respostas, CSAT, portal e health score.

### IA

- **Analisar conversas: resumo, tarefas, scorecards** (9 passos, cerca de 6 min.) – Transcrever e analisar chamadas gravadas e gravações de reuniões: resumo, tarefas, sentimento, tempo de fala, vícios de linguagem – e avaliar com scorecards.
- **Configurar o assistente de IA** (10 passos, cerca de 6 min.) – O Claude sugere respostas, resume, atende o chat do site – com chave própria e limite mensal.
- **Agente telefônico de IA** (6 passos, cerca de 5 min.) – O Claude atende chamadas, marca compromissos, anota recados e transfere.
- **Conectar ferramentas de IA (Codex, ChatGPT, Claude)** (10 passos, cerca de 5 min.) – Codex, Claude Code, Cursor, ChatGPT e Claude.ai trabalham direto com o HyperLevel – por chave própria ou por login (OAuth).
- **Ferramentas do Claude (MCP)** (5 passos, cerca de 4 min., agência) – Claude & cia. trabalham direto com o HyperLevel: contatos, oportunidades, Caixa de entrada, rascunhos de blog, relatórios.
- **O agente de IA** (10 passos, cerca de 5 min.) – Um funcionário de IA em cada página: busca, resume, cria e resolve tarefas – com confirmação antes de alterações.
- **Provedores de IA (BYOK)** (8 passos, cerca de 4 min.) – Qualquer modelo com sua própria chave: OpenAI, Anthropic, Gemini, OpenRouter, Groq, modelos locais, fal.ai, kie.ai e mais.
- **AI Studio: criar apps no chat (beta)** (5 passos, cerca de 3 min.) – Com sua própria chave do Claude, OpenAI ou OpenRouter, crie pequenos apps e sites no chat, confira na pré-visualização e publique em um endereço próprio.
- **Estúdio de IA: imagens, vídeos e voz** (12 passos, cerca de 5 min.) – Com seu próprio provedor de IA (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …), gere imagens, vídeos, música e voz – com qualquer modelo.
- **Oficina: mandar construir seus pedidos** (15 passos, cerca de 6 min.) – De um pedido sai um plano, depois da sua confirmação uma configuração ou um plugin próprio – no começo só para você.
- **Marketplace: descobrir e instalar plugins** (8 passos, cerca de 4 min.) – Plugins com categorias, busca, pré-visualização ao vivo e avaliações – instale com uma lista clara de permissões.
- **Voz e reconhecimento de fala** (10 passos, cerca de 6 min.) – Voz própria para o agente telefônico e o agente de IA, botão de microfone, caixa postal como texto – com seu provedor (ElevenLabs, OpenAI, Deepgram, local …).
- **Criar automações com IA** (8 passos, cerca de 5 min.) – Descrever um fluxo em linguagem do dia a dia, revisar a sugestão e salvar como rascunho.

### Configurações e canais

- **Menu telefônico, horários e filas** (9 passos, cerca de 7 min.) – Receber quem liga com um aviso, direcionar por tecla, respeitar horário comercial e feriados, tocar em grupos e filas – e testar o fluxo antes.
- **Comprar números, atribuir e chamadas por origem** (5 passos, cerca de 6 min.) – Comprar números no Twilio e liberar, dar um destino a cada número, números de rastreamento por campanha e números de pool para o site – com análise das chamadas por origem.
- **Conectar caixa de e-mail: Gmail e Outlook** (12 passos, cerca de 5 min.) – Conectar Gmail ou Outlook direto: e-mails na Caixa de entrada, responder do HyperLevel na mesma thread, arquivar, rótulos, rascunhos e envio agendado.
- **Modo espaço e XR: trabalhar com olhar, pinça e óculos** (9 passos, cerca de 5 min.) – Alvos grandes para Vision Pro, Quest e Android XR, quatro páginas lado a lado na tela gigante dos óculos – e quadros como painéis flutuantes no espaço.
- **Proteger sua conta** (6 passos, cerca de 4 min.) – Senha, login em dois fatores, dispositivos conectados e claro/escuro.
- **Ajustar a aparência** (11 passos, cerca de 5 min.) – Tema, cor de destaque, cores das áreas, barra lateral estreita, pacote de ícones e quais áreas aparecem no menu.
- **App e notificações push** (5 passos, cerca de 3 min.) – Instalar o HyperLevel como app e push para mensagens, quedas de site, tarefas e pagamentos.
- **Configurações: o básico** (11 passos, cerca de 7 min.) – Dados da empresa, envio de e-mail e SMS, dados de faturamento, campos próprios e tags, API.
- **Consentimento e jurídico** (11 passos, cerca de 8 min.) – Obter consentimentos com comprovação, banner de cookies, textos legais e página de pedido conforme a lei alemã – como rascunho, não como assessoria jurídica.
- **Canais: WhatsApp, Messenger, Instagram** (5 passos, cerca de 5 min.) – Conectar o app da Meta para que mensagens de WhatsApp, Messenger e Instagram cheguem à Caixa de entrada.
- **Outros canais: Telegram, Discord, Slack, push** (7 passos, cerca de 6 min.) – Conectar bot do Telegram, comunidade do Discord, Slack para a equipe e push do navegador para contatos.
- **Telefonia e telefone no navegador** (5 passos, cerca de 6 min.) – Conectar o Twilio, encaminhamento, horário comercial, caixa postal – e ligar pelo navegador.
- **Chat do site** (5 passos, cerca de 3 min.) – Balão de chat para qualquer site – as mensagens chegam à Caixa de entrada e, se quiser, o assistente de IA responde.
- **Equipe e acessos** (6 passos, cerca de 4 min., agência) – Criar funcionários e logins de clientes, definir permissões por área, redefinir 2FA.
- **Sua conta na nuvem** (11 passos, cerca de 5 min.) – Só para contas hospedadas: plano e faturas, equipe, consumo, exportação de dados e excluir a conta.
- **Migração: da ferramenta atual para cá** (14 passos, cerca de 7 min.) – Trazer contatos, oportunidades, tickets, projetos, páginas de wiki, tabelas, formulários, compromissos e mais de 24 ferramentas – do Mailchimp ao sevDesk – com pré-visualização, execução de teste e desfazer.
- **Verificar entrega de e-mail** (9 passos, cerca de 5 min.) – Conferir SPF, DKIM, DMARC e MX do domínio remetente e copiar os registros DNS que faltam com instruções – para que as campanhas não caiam no spam.
- **Memória de conhecimento (Cognee)** (9 passos, cerca de 5 min.) – Consultar um grafo de conhecimento de wiki, notas, tickets & cia. – só com o que a sua subconta libera expressamente, com ocultação e exclusão.
- **Catálogo de integrações e apps** (7 passos, cerca de 4 min.) – O que está conectado e o que ainda dá para fazer: todas as integrações com status, instruções e caminho direto para a configuração.
- **Composio: conectar mais de 250 apps** (9 passos, cerca de 6 min.) – Conectar Slack, HubSpot, Shopify, Google Sheets & cia. pelo Composio, usar em automações, receber eventos dos apps e liberar para IA e MCP.
- **Nango: apps com OAuth próprio** (7 passos, cerca de 5 min.) – Conectar centenas de APIs pelo Nango – a agência configura um app OAuth por provedor, as subcontas só clicam em “Conectar”.
- **Servidores MCP externos como ferramentas** (8 passos, cerca de 6 min.) – Conectar GitHub, Notion, Linear, Zapier & cia. por MCP: liberar ferramentas, usar em automações e no agente de IA, repassar ao Claude e ao Codex.
- **Zapier, Make e n8n (REST hooks)** (7 passos, cerca de 5 min.) – Chave de API por ferramenta, gatilhos instantâneos por REST hook, registro de entrega e a referência da API.
- **Migração do HubSpot** (8 passos, cerca de 5 min.) – Trazer contatos, empresas, oportunidades, notas, tarefas, atividades e tickets do HubSpot – com execução de teste e progresso.
- **App para celular e widgets** (7 passos, cerca de 4 min.) – Instalar e parear o app Android, gerenciar dispositivos pareados, widgets e notificações.
- **iPhone e iPad: HyperLevel como app** (9 passos, cerca de 4 min.) – Adicionar à tela inicial, ativar notificações e número no ícone, visão para iPad e atalhos de teclado.

### Agência e operação

- **Pessoal: férias, ausências, funcionários** (13 passos, cerca de 7 min.) – Pedir e aprovar férias, calendário da equipe, dados de funcionários com campos de salário protegidos e checklists de entrada e saída.
- **Visão da agência** (7 passos, cerca de 5 min., agência) – Todos os projetos com indicadores e status do site, contatos, oportunidades, tarefas e documentos entre projetos.
- **Clientes e snapshots** (5 passos, cerca de 4 min., agência) – Novos clientes em segundos: subconta a partir de um pacote inicial, login do cliente, marca própria.
- **Modo SaaS** (5 passos, cerca de 5 min., agência) – Vender subcontas como assinatura: planos, página de cadastro, limites, pagamentos pelo Stripe da agência.
- **Operação na nuvem** (12 passos, cerca de 7 min., agência) – Operar a versão hospedada: indicadores, clientes, preços, uso justo, inadimplência, Stripe e textos legais.
- **White-label e domínios** (7 passos, cerca de 5 min., agência) – Nome, logo, cor e domínio do app próprios – e domínios para os sites dos clientes.
- **Login: SSO, passkeys e regras** (7 passos, cerca de 6 min., agência) – Como equipe e clientes entram: Google, Microsoft, GitHub, Apple, provedor SSO próprio, passkeys, link por e-mail – com regras para novas contas e 2FA.
- **Integrações: OAuth, caixas de e-mail, Postiz** (5 passos, cerca de 5 min., agência) – Apps do Google/Microsoft para calendário e perfil do Google, sincronização IMAP de caixas de e-mail e o planejador de redes sociais.
- **Sincronização com o Todoist** (5 passos, cerca de 3 min., agência) – Sincronizar as tarefas de todos os projetos nos dois sentidos com o seu Todoist.
- **Espelho do Supabase** (5 passos, cerca de 3 min., agência) – Projetos, contatos, oportunidades, tarefas, faturas e documentos continuamente no seu Supabase.
- **Operação: backups, registro, falhas** (6 passos, cerca de 6 min., agência) – Fazer backups, ler o registro, conferir recursos do servidor – e o que fazer quando um site cai.
- **Links de parceiros** (5 passos, cerca de 2 min., agência) – Links de “Criar conta” para provedores: substituir links de parceiros, desligar um a um ou todos e ver os cliques.
