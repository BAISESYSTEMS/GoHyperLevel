[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · [Français](mailbox-sync.fr.md) · **Português** · [Italiano](mailbox-sync.it.md) · [Türkçe](mailbox-sync.tr.md) · [Bahasa Indonesia](mailbox-sync.id.md) · [हिन्दी](mailbox-sync.hi.md) · [日本語](mailbox-sync.ja.md) · [한국어](mailbox-sync.ko.md) · [العربية](mailbox-sync.ar.md) · [Українська](mailbox-sync.uk.md) · [简体中文](mailbox-sync.zh.md)

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Sincronização de caixa de e-mail: Gmail e Outlook / Microsoft 365

O HyperLevel pode trabalhar com uma caixa de e-mail **nativamente pelas APIs oficiais** do Google (Gmail API) e da Microsoft (Graph) –
sem IMAP, sem senhas SMTP. (A [sincronização IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) mais antiga continua disponível para qualquer outro
provedor.)

- **Caixa de entrada, e-mails enviados e rascunhos** viram conversas e mensagens: o contato é identificado pelo endereço de e-mail; threads,
  anexos, marcadores/pastas e o estado de lido, favorito e arquivado vêm junto.
- **Nos dois sentidos:** arquive, marque, marque como lido/não lido e favorite no HyperLevel – e isso acontece no Gmail/Outlook, e vice-versa.
  Rascunhos também: crie, edite, envie e exclua em qualquer um dos lados.
- **Responda pelo HyperLevel usando sua própria caixa de e-mail**, na mesma thread (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), com assinatura, anexos, um rascunho ou **envio agendado**.
- **Push** quando possível (Gmail → Cloud Pub/Sub, notificações de alteração do Graph); caso contrário, uma consulta a cada 3 minutos.
- Os **e-mails de automação** podem opcionalmente sair por uma caixa conectada (provedor *Caixa de e-mail conectada*).
- **Ferramentas MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` para o agente do HyperLevel, o Claude e o Codex.

Sumário: [Configuração](#setup-for-the-agency-once) · [Conexão](#connecting-a-mailbox) · [Como a sincronização funciona](#how-the-sync-works) ·
[Envio](#sending-and-drafts) · [Push](#push-notifications) · [Política e revisão](#google-restricted-scopes-and-what-to-do-about-them) ·
[Consentimento da Microsoft](#microsoft-permissions-and-admin-consent) · [Segurança](#security-and-privacy) · [API e MCP](#api-and-mcp) ·
[Solução de problemas](#troubleshooting) · [Para desenvolvedores](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Configuração para a agência (uma vez)

A conexão da caixa de e-mail reaproveita os apps OAuth do Google e da Microsoft da agência (**Agência → Integrações → Configuração →
Google e Microsoft (OAuth)**, ou `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Se a sincronização do calendário
já funciona, **os URIs de redirecionamento já estão cadastrados** – o e-mail usa os mesmos. O que você adiciona:

<a id="redirect-uris-to-register"></a>
### URIs de redirecionamento a cadastrar

| Onde | URI |
| --- | --- |
| Google Cloud Console → Credenciais → seu cliente OAuth (tipo *Aplicativo da Web*) → *URIs de redirecionamento autorizados* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → Registro de aplicativo → Autenticação → plataforma *Web* → *URIs de redirecionamento* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Com um domínio de agência ativo (white-label), o endereço dele aparece como segundo URI no mesmo cartão – cadastre os dois. O
endereço em que você está conectado é o que o fluxo usa para voltar. O navegador não chama mais nada.

Somente para o **push** (opcional, veja abaixo) existem endereços de servidor para servidor – eles *não* são URIs de redirecionamento:

| Finalidade | URL |
| --- | --- |
| Endpoint de push do Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (o cartão de configurações o mostra com a chave secreta anexada) |
| Notificações de alteração do Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` e `…/graph/lifecycle` (criados automaticamente por caixa de e-mail) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google: ativar a API e adicionar os escopos

1. No projeto do Google Cloud do seu app OAuth: **APIs e serviços → Biblioteca → Gmail API → Ativar.** (Para o push, também
   a *Cloud Pub/Sub API*.)
2. **Tela de consentimento OAuth → Acesso a dados (escopos):** adicione
   - `…/auth/gmail.modify` (ler, marcar, arquivar, rascunho, enviar – tudo, exceto exclusão permanente),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (necessário apenas para o nível de acesso *somente leitura*),
   - além de `openid` e `email` (já presentes para o calendário/SSO).
3. Decida como o app será publicado – isso importa, veja [abaixo](#google-restricted-scopes-and-what-to-do-about-them).

O HyperLevel solicita exatamente os escopos do **nível de acesso** escolhido quando alguém se conecta:

| Nível de acesso | Escopos do Gmail | Escopos do Microsoft Graph (delegados) |
| --- | --- | --- |
| **Completo** – ler, enviar, gerenciar | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Somente leitura** – sincronizar, nunca alterar nem enviar | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Somente envio** – sem sincronização (para e-mails de automação) | `gmail.send` | `Mail.Send`, `offline_access` |
| Caixa compartilhada (Microsoft) | – | as variantes `.Shared`: `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (ou `Mail.Read.Shared`) |

O Google permite desmarcar permissões individuais na tela de consentimento; se uma permissão necessária estiver faltando, o HyperLevel revoga
a autorização e pede para conectar de novo com todas elas.

<a id="microsoft-app-registration"></a>
### Microsoft: registro do aplicativo

No mesmo registro de aplicativo do Entra usado para o calendário: **Permissões de API → Microsoft Graph → Permissões delegadas**
→ adicione `Mail.ReadWrite`, `Mail.Send` (e, para caixas compartilhadas, `Mail.ReadWrite.Shared`, `Mail.Send.Shared`;
para acesso somente leitura, `Mail.Read`). `offline_access`, `openid` e `email` já estão lá. Veja
[Permissões da Microsoft e consentimento do administrador](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Conectar uma caixa de e-mail

**Configurações → E-mail e SMS → Conectar caixa de e-mail (Gmail / Outlook).** Escolha

- o **provedor** (Gmail / Google Workspace, Outlook / Microsoft 365; no Outlook, opcionalmente o endereço de uma
  **caixa compartilhada** que sua conta consiga abrir),
- **para quem:** *Esta subconta* (toda a equipe dessa subconta trabalha nela; exige a área de Configurações) ou
  *Somente para mim* (uma caixa **pessoal** que só você pode usar),
- o **nível de acesso** (completo, somente leitura, somente envio).

Você é enviado ao Google/Microsoft, dá o consentimento e volta; a primeira importação roda em segundo plano (“importando”).
Várias caixas por subconta são permitidas, inclusive várias pessoais. A mesma conta conectada de novo mantém a
caixa e todas as suas configurações (apenas os tokens são substituídos).

| | Caixa da subconta | Caixa pessoal |
| --- | --- | --- |
| Os e-mails são arquivados em | sempre nessa subconta | nas subcontas para as quais suas **regras** apontam (vale a primeira regra que corresponder; subconta padrão opcional; todo o resto **não é importado**) |
| Quem pode usar | todos com *Conversas* na subconta (ler, responder, arquivar, marcar); *Configurações* para gerenciar | somente o proprietário, somente no navegador ou no app – **nunca por chave de API, chave de agência ou MCP** |
| As regras podem ter como alvo | – | somente subcontas que o proprietário pode usar (verificado ao salvar *e* a cada sincronização) |

Uma caixa pessoal **não importa nada** até que você adicione uma regra ou uma subconta padrão – assim, e-mails privados nunca vão parar no
CRM por acidente. Um e-mail que chegou por uma caixa pessoal fica visível para a subconta em que foi arquivado (são dados do CRM dessa
subconta), mas somente o proprietário pode alterá-lo no provedor.

<a id="settings-per-mailbox"></a>
### Configurações por caixa de e-mail

*Configurações* no cartão da caixa: nome, assinatura, **janela de sincronização** (de 30 dias a um ano, padrão 90), o **seletor de pastas /
marcadores**, filtro de remetentes (todos os remetentes ou somente contatos que já existem), ignorar as categorias Promoções e Social do Gmail, se novos e-mails recebidos podem iniciar automações, **Rastrear aberturas e cliques** (desativado por padrão – veja abaixo), as
regras de roteamento, o status do push e *Reler tudo*.
Alterar as pastas ou ampliar a janela dispara uma nova leitura (e-mails conhecidos são reconhecidos; nada é duplicado).

- Gmail: marcadores do sistema *Caixa de entrada, Enviados, Rascunhos*, seus próprios marcadores e *Todos os e-mails* (tudo, exceto Spam e
  Lixeira). Padrão: Caixa de entrada, Enviados, Rascunhos.
- Outlook: as pastas conhecidas (Caixa de Entrada, Itens Enviados, Rascunhos, Arquivo Morto) e suas pastas diretamente sob a Caixa de Entrada. Padrão:
  Caixa de Entrada, Itens Enviados, Rascunhos, Arquivo Morto. As categorias são os marcadores.

Spam / Lixo Eletrônico e Lixeira / Itens Excluídos nunca são importados.

<a id="how-the-sync-works"></a>
## Como a sincronização funciona

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Primeira importação | `users.messages.list` por marcador escolhido dentro da janela; o `historyId` é obtido **antes** de listar, para que nada que chegue nesse meio-tempo seja perdido | uma consulta `messages/delta` por pasta escolhida, filtrada por `receivedDateTime` |
| Depois | `users.history.list` a partir do `historyId` armazenado (mensagens adicionadas/excluídas, marcadores adicionados/removidos) | o `deltaLink` armazenado de cada pasta |
| Cursor antigo demais | HTTP 404 → a janela é lida de novo | HTTP 410 → essa pasta é lida de novo |
| IDs | ID da mensagem | IDs imutáveis (`Prefer: IdType="ImmutableId"`), para que uma mensagem mantenha o ID ao ser movida |
| Corpos | `format=full`, atento ao conjunto de caracteres, texto simples preferido | `Prefer: outlook.body-content-type="text"` |

- Uma primeira importação longa é dividida em várias execuções (cerca de 150 mensagens cada) e continua de onde parou.
- **Mapeamento:** uma conversa por contato (como em todo o HyperLevel); cada mensagem remota é uma mensagem nela. Uma linha
  `mailbox_messages` guarda o ID da thread, a pasta, os marcadores, os indicadores de lido/favorito, os anexos e o `Message-ID` RFC.
- **O mesmo e-mail duas vezes** (uma cópia em uma segunda caixa, um e-mail enviado pelo HyperLevel, um e-mail de automação que volta de *Enviados*) é
  reconhecido por `Message-ID` / ID do provedor e vinculado, não duplicado.
- **Indicadores, nos dois sentidos.** Lido, favorito, arquivo e marcadores que você altera no HyperLevel são aplicados na hora à nossa cópia e colocados na fila para o
  provedor (uma caixa de saída com novas tentativas e espera crescente; uma alteração pendente nunca é sobrescrita por um estado mais antigo do provedor). As alterações
  feitas no provedor chegam na próxima sincronização/push. Abrir uma conversa também marca os e-mails dela como lidos no provedor.
  Arquivar = Gmail: remover `INBOX`; Outlook: mover para a pasta *Arquivo Morto*. Favoritar = Gmail `STARRED`; Outlook: sinalizador.
- **Excluído ou enviado para a lixeira no provedor:** a mensagem **permanece na conversa** (o histórico é valioso) e é apenas
  marcada; **rascunhos não enviados** somem aqui também.
- **Automações:** novos e-mails recebidos depois da primeira importação emitem `message.inbound` (como e-mails por webhook). A importação em si
  nunca emite, nem e-mails com mais de 48 horas.
- **Helpdesk:** com *E-mail → Ticket → incluir e-mails importados*, os e-mails também viram tickets (a partir da ativação, sem enxurrada).
- Limites mantidos de propósito: 100 000 caracteres de texto por e-mail, 8 MB de anexos por e-mail enviado por nós, 50
  destinatários.

Falhas: problemas de rede e do provedor ativam uma espera crescente (3 minutos, dobrando, até uma hora; `Retry-After` é respeitado). Uma autorização
revogada ou expirada interrompe a caixa e mostra **reconectar**; a tarefa em segundo plano a deixa de lado até a reconexão.

<a id="sending-and-drafts"></a>
## Envio e rascunhos

A partir de uma conversa: **Responder pela caixa de e-mail** (seletor de caixa, Para/Cc/Cco, assunto, texto, anexos, assinatura, *Enviar
depois*, *Salvar como rascunho*). A resposta

- permanece na thread: o Gmail recebe `threadId`, `In-Reply-To` e `References` do e-mail respondido (e um assunto com `Re:`);
  o Outlook usa `createReply` na mensagem (assim o Outlook mantém a sua conversa);
- é registrada na conversa do contato como enviada pelo nome da caixa, e a cópia que aparece depois em *Enviados* é
  reconhecida;
- recebe a **assinatura** da caixa (pode ser desativada por e-mail).

Também disponíveis: novo e-mail de qualquer caixa (`POST /api/mail/send`), **envio agendado** (até 90 dias de antecedência; uma tarefa em segundo plano
o envia; quando o Gmail/Outlook o recusa (ocupado, limite de taxa), ele é tentado de novo até três vezes e depois exibido – mas quando
o envio não recebeu resposta alguma (um timeout, uma conexão perdida durante a espera), ele não é repetido, porque o e-mail pode já ter saído:
ele é marcado como falho com uma nota para olhar em *Enviados*; o mesmo vale para um e-mail que o servidor estava enviando quando travou
ou reiniciou – depois de 30 minutos em *enviando*, ele é marcado como falho com essa nota, nunca reenviado automaticamente), e
**rascunhos que vivem na caixa de e-mail**: criar, alterar, enviar
e excluir funcionam no HyperLevel e aparecem no Gmail/Outlook, e rascunhos escritos lá aparecem aqui (uma edição no Gmail dá ao
rascunho um novo ID de mensagem – o mapeamento acompanha).

**Rastreamento de aberturas e cliques (opcional).** Com *Rastrear aberturas e cliques* ativado para a caixa, os e-mails enviados do HyperLevel
por ela (novos e-mails, respostas, envios agendados) levam o mesmo pixel e os mesmos links rastreados dos e-mails de campanha; o editor de resposta
tem uma chave para enviar um único e-mail sem rastreamento. Desativado por padrão, porque rastrear e-mails 1:1 pode exigir o consentimento do destinatário. Só
pessoas contam – Apple Mail, proxies de imagem e scanners de links são reconhecidos e exibidos como “+N automático”. Não são rastreados: rascunhos,
a parte em texto simples, e-mails enviados fora do HyperLevel. Detalhes e privacidade: [docs/email-tracking.md](email-tracking.md).

Anexos: até 10 arquivos, 8 MB no total por e-mail. Arquivos do Outlook acima de 3 MB passam por uma sessão de upload. Downloads de anexos
recebidos são transmitidos sob demanda a partir do provedor e sempre entregues como download simples (`octet-stream`,
`Content-Disposition: attachment`, em sandbox).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### E-mails da subconta por uma caixa de e-mail

*Configurações → E-mail e SMS → Provedor → Caixa de e-mail conectada*, escolha uma das caixas da subconta. Automações,
campanhas e mensagens simples da caixa de entrada passam então por ela (assim aparecem na pasta *Enviados* dela). O rodapé de cancelamento de inscrição
e o rastreamento continuam como estão. O Gmail e a Microsoft têm seus próprios limites de envio (Gmail cerca de 500 destinatários por dia para
contas gratuitas, 2 000 para o Workspace; Exchange Online 10 000 destinatários por dia, 30 por minuto) – uma caixa de e-mail não é um remetente em massa;
use um provedor de API de e-mail para campanhas para muitas pessoas.

<a id="push-notifications"></a>
## Notificações push

Sem push, a caixa é consultada a cada 3 minutos (a cada 15 minutos como rede de segurança quando o push está ativo). Com push, os e-mails
aparecem em segundos.

### Gmail → Cloud Pub/Sub

1. No projeto do Google Cloud: crie um **tópico Pub/Sub**, p. ex. `projects/my-project/topics/gmail-push`, e dê à
   conta Google **`gmail-api-push@system.gserviceaccount.com`** a função *Pub/Sub Publisher* nele.
2. Crie uma **assinatura push** nesse tópico com o endpoint de *Agência → Integrações → Configuração → Sincronização de caixa de e-mail:
   push* (`https://…/hooks/mailbox/gmail?key=…`).
3. Recomendado: ative a **autenticação** na assinatura com uma conta de serviço (dê ao agente de serviço do Pub/Sub a função
   *Service Account Token Creator* nela) e uma audiência (padrão: a URL do endpoint sem a chave). Informe a
   **conta de serviço** (e uma audiência personalizada, se você definiu uma) no cartão. O HyperLevel então verifica o token OpenID assinado pelo Google
   a cada chamada: assinatura (chaves publicadas pelo Google), emissor, expiração, **audiência**, e-mail verificado =
   a **conta de serviço** fixada. Sem conta de serviço, apenas o segredo compartilhado na URL é verificado (comparação em tempo constante;
   renove-o com *Renovar chave*).
4. Informe o **tópico** no cartão e salve. Cada caixa do Gmail então inicia um `users.watch` (também por *Configurações → Push
   (re)configurar*); o HyperLevel o renova antes de os sete dias terminarem.

Um push é apenas um aviso (“algo mudou”, o ID de histórico); a sincronização em si lê pela API. Endereços desconhecidos,
entregas duplicadas e corpos ilegíveis são confirmados e ignorados.

<a id="microsoft-graph-change-notifications"></a>
### Notificações de alteração do Microsoft Graph

Exige um **endereço https público** (`PGHL_BASE_URL`). O HyperLevel cria uma assinatura por caixa em `me/messages` (ou
`users/<shared>/messages`) com um **`clientState`** aleatório (selado), responde ao **handshake de validação** da Microsoft (o
`validationToken` é devolvido como texto simples) e aceita notificações somente com o `clientState` correspondente (caso contrário, `401`).
As assinaturas duram menos de 3 dias; são renovadas em segundo plano, e o endpoint **lifecycle** trata
`reauthorizationRequired` (renovar), `subscriptionRemoved` (assinar de novo) e `missed` (ler agora). Se a assinatura
não puder ser criada (sem endereço público, firewall), a caixa é consultada e o cartão informa o motivo.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Escopos restritos do Google e o que fazer a respeito

O Google classifica os escopos do Gmail: **`gmail.modify` e `gmail.readonly` são “restritos”**, `gmail.send` é “sensível”.
Para um **app público em produção** que armazena em um servidor dados de escopos restritos (o que o HyperLevel faz), o Google exige
**verificação do app OAuth mais uma avaliação de segurança anual (CASA, por um avaliador credenciado)** – esforço e custo reais, e
as regras mudam, então confira os requisitos atuais do Google antes de planejar em torno disso.

O que isso significa para você:

| Opção | Quando serve | Revisão? | Pegadinha |
| --- | --- | --- | --- |
| **Seu próprio app de agência em “Teste” com usuários de teste** | você e sua equipe/seus clientes (até 100 usuários de teste que você lista) | nenhuma | **Os tokens de atualização expiram após 7 dias** no modo de teste – conecte de novo toda semana (o cartão mostra *reconectar*) |
| **App interno (Google Workspace)** | todos estão em uma única organização do Workspace; defina o tipo de usuário da tela de consentimento como *Interno* | nenhuma | somente contas dessa organização; os tokens não expiram |
| **Produção, verificado** | muitos clientes externos conectam o Gmail | verificação **e** CASA | custo, tempo, reavaliação anual |
| **Somente envio** (`gmail.send`, nível de acesso *Somente envio*) | você só precisa enviar pelo Gmail (e-mails de automação) | verificação de escopo sensível, sem CASA | sem sincronização, sem leitura |
| **IMAP com senha de app** (a [sincronização IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail) mais antiga) | instalações pequenas, sem querer um app OAuth | nenhuma | sem push, sem marcadores/indicadores nos dois sentidos, sem respostas em thread |

Para uma agência com hospedagem própria, a resposta usual é *Teste* (reconectar toda semana) ou *Interno*. Um app de produção não verificado é
limitado a 100 usuários, com uma tela de aviso. A tela de consentimento exige um nome de app, um e-mail de suporte e um domínio autorizado;
nada disso é uma limitação do HyperLevel – é a política do Google para dados do Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Permissões da Microsoft e consentimento do administrador

As **permissões delegadas de e-mail do Microsoft Graph não exigem nenhuma revisão especial** da Microsoft: `Mail.ReadWrite`, `Mail.Send`,
`Mail.Read` e as variantes `.Shared` podem ser solicitadas por qualquer app registrado. Duas coisas ainda podem atrapalhar:

- **Configurações de consentimento do tenant.** Muitas organizações só deixam os usuários consentir com uma lista curta de permissões de baixo risco (ou somente
  com apps de *editores verificados*). Nesse caso, um **administrador do tenant precisa conceder o consentimento** uma vez: centro de administração do Entra →
  Aplicativos empresariais → seu app → Permissões → *Conceder consentimento do administrador*, ou envie ao administrador
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. O fluxo de conexão passa então a funcionar para todos os
  usuários desse tenant.
- **Caixas compartilhadas** exigem os escopos `.Shared` *e* que a pessoa conectada tenha **Acesso Total** (ler/gerenciar) ou
  **Enviar Como / Enviar em Nome de** (enviar) na caixa, no centro de administração do Exchange. O HyperLevel verifica o acesso ao conectar.

Configuração do tenant: `common` aceita contas corporativas e pessoais, `organizations` somente contas corporativas, ou informe um ID de tenant.
O segredo do cliente do app expira (no máximo em 24 meses) – crie um novo antes disso.

<a id="security-and-privacy"></a>
## Segurança e privacidade

- Os tokens (de acesso e de atualização) são selados com AES-256-GCM como toda credencial armazenada e nunca saem do servidor; nenhuma
  resposta da API os contém (o teste de vazamento de segredos cobre as novas rotas).
- O fluxo OAuth usa PKCE (S256) e um `state` assinado que expira após 10 minutos, está vinculado à sessão do navegador e
  só pode ser usado uma vez. Conectar exige login no navegador; chaves e MCP não conseguem conectar nem desconectar caixas de e-mail.
- Isolamento entre subcontas: toda rota filtra pela subconta; a caixa de uma subconta é invisível para as outras
  (também no teste de isolamento de tenants). Áreas: gerenciar = *Configurações*, trabalhar na caixa de entrada = *Conversas*.
- Caixas pessoais só podem ser usadas pelo proprietário, em uma sessão ou no app.
- As verificações do token do Pub/Sub e do `clientState` do Graph estão descritas acima; os webhooks não revelam nada e confirmam
  corpos inutilizáveis.
- Toda gravação fica no log de auditoria (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`, `mail.send.create`,
  `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Desconectar** revoga a autorização no Google (a Microsoft não tem como revogar um único token – remova também o app em
  *myaccount.microsoft.com → Privacidade → Aplicativos*), interrompe o push e exclui os tokens e o mapeamento de sincronização. Os e-mails já presentes nas
  conversas **permanecem** (exclua o contato – ou use o apagamento da LGPD/GDPR – para removê-los).
- LGPD/GDPR: apagar um contato também remove as linhas de mapeamento dos e-mails dele; o e-mail na própria caixa pertence ao proprietário da caixa.
- Segurança do agente: o agente do HyperLevel trata e-mails como conteúdo não confiável; `ghl_mail_send` é uma ferramenta *sensível* (ela pergunta antes de
  enviar, a menos que um administrador tenha desativado isso), `ghl_mail_draft` apenas cria um rascunho.

<a id="api-and-mcp"></a>
## API e MCP

Rotas (limitadas à subconta, `x-location-id`; a *área* decide quem pode chamá-las):

| Área | Rota |
| --- | --- |
| Configurações | `GET /api/mailboxes` (caixas, provedores, prontidão do push), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agência | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Conversas | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Público | `GET /oauth/<google\|microsoft>/callback` (compartilhado com o calendário e o Perfil da Empresa), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` e `/hooks/mailbox/graph/lifecycle` |
| Ganchos da caixa de entrada | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` filtra por caixa; as linhas trazem `mail: {folder, labels, label_names, mailboxes}`; `GET /api/conversations/:id/messages` adiciona `mail` (pasta, marcadores, indicadores, anexos com URLs de download) a cada mensagem |
| App mobile | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Corpo de envio: `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Ferramentas MCP (cada ferramenta repassa para essas rotas, então permissões e log de auditoria se aplicam):

- `ghl_mailbox_list` – as caixas da subconta (nunca as pessoais), status, capacidades.
- `ghl_mail_search` – busca nos e-mails sincronizados (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`); `remote=true` busca no Gmail/Outlook.
- `ghl_mail_draft` – cria (ou, com `draft_id`, altera) um rascunho na caixa; nada é enviado.
- `ghl_mail_send` – envia, responde em uma thread (`reply_to_message_id`), envia um rascunho (`draft_id`) ou agenda (`send_at`).

<a id="troubleshooting"></a>
## Solução de problemas

| Sintoma | Causa / correção |
| --- | --- |
| “A agência ainda não cadastrou um app do Google” | informe o app OAuth em *Agência → Integrações* |
| Google: *Acesso bloqueado* / “app não verificado” | a conta não é um **usuário de teste** do app (Teste), ou o app é *Interno* e a conta não está na organização |
| Google: é preciso reconectar toda semana | o app está em *Teste*: os tokens de atualização expiram após 7 dias – use *Interno*, ou publique e verifique |
| Google: `Gmail API has not been used in project … or it is disabled` | ative a **Gmail API** no projeto do Cloud |
| Microsoft: “Need admin approval” | um administrador do tenant precisa dar o consentimento, veja acima |
| Caixa compartilhada do Outlook: “Sem acesso à caixa de e-mail compartilhada” | a conta precisa de Acesso Total / Enviar Como nela |
| A caixa mostra **reconectar** | a autorização foi revogada ou expirou (troca de senha, administrador, limite de 7 dias do modo de teste): *Reconectar* no cartão |
| O e-mail não chega em segundos | push não configurado → consulta a cada 3 minutos; veja o cartão de push |
| Nada é importado de uma caixa pessoal | adicione uma regra de roteamento ou uma subconta padrão |
| “Não há nada para arquivar” | o e-mail está em uma caixa que você não pode alterar (caixa pessoal de outra pessoa, acesso somente leitura) |
| E-mail ausente | fora da janela de sincronização, em uma pasta/marcador não selecionado, em Spam/Lixeira, ou em Promoções/Social do Gmail (desative isso nas configurações) |

<a id="for-developers"></a>
## Para desenvolvedores

- Arquivos: `server/modules/mailboxes.ts` (tabelas, conexão OAuth, configurações, tarefa de sincronização, ganchos da caixa de entrada, entrada do catálogo),
  `mailbox-mail.ts` (`/api/mail/*`, transporte de automação, ferramentas MCP, mobile), `mailbox-push.ts` (endpoints de push, registro,
  renovação); `server/services/mailbox-sync.ts` (motor, caixa de saída), `mailbox-gmail.ts` e `mailbox-graph.ts` (clientes por trás de
  uma única `MailApi`), `mailbox-send.ts`, `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (verificações de token),
  `mailbox-kit.ts` (tipos, escopos, MIME); interface em `web/src/pages/Mailboxes.tsx`.
- OAuth: finalidade `mail` de `oauth_connections`; `modules/oauth-connect.ts` repassa o callback compartilhado para
  `app.services.oauthPurposes.mail`. Os tokens vêm de `app.services.oauth.token(connectionId)`.
- Ganchos da caixa de entrada adicionados a `modules/conversations.ts`: `app.services.conversationFilters`, `conversationRows`, `messageRows`.
  O provedor `mailbox` se conecta ao `deliverEmail` por meio de `app.services.emailTransports`.
- Os testes usam endpoints falsos de Gmail/Graph/OAuth (`tests/mailbox-fakes.ts`) por meio de `app.services.oauthFetch`:
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Nada fala com os
  serviços reais.
