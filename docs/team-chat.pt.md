[English](team-chat.md) · [Español](team-chat.es.md) · [Français](team-chat.fr.md) · **Português** · [Italiano](team-chat.it.md) · [Türkçe](team-chat.tr.md) · [Bahasa Indonesia](team-chat.id.md) · [हिन्दी](team-chat.hi.md) · [日本語](team-chat.ja.md) · [한국어](team-chat.ko.md) · [العربية](team-chat.ar.md) · [Українська](team-chat.uk.md) · [简体中文](team-chat.zh.md)

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat da equipe – converse com sua equipe dentro do HyperLevel

O Chat da equipe é o mensageiro interno de uma subconta (e, se quiser, de toda a agência): **canais**
(públicos ou privados), **mensagens diretas e pequenos grupos**, **threads**, reações com emoji, @menções, arquivos,
mensagens fixadas, busca, indicadores de digitação e presença. Ele está integrado ao CRM: colar um link de um contato ou
ticket mostra um **cartão ao vivo**, `/aufgabe` cria uma tarefa, `/kontakt` compartilha um contato, `/agent` consulta o agente do HyperLevel
no canal. As notificações chegam como contadores no app, **web push** e no **app Android**.

Menu: **Chat da equipe** (`/app/team-chat`, área `teamchat` nos direitos do membro) com um selo de não lidas. Sem serviço
extra, sem pacote npm, nada para instalar: a parte em tempo real é um único fluxo Server-Sent-Events por aba aberta
(*SSE para o que o servidor avisa, requisições POST comuns para tudo o que você faz*).

Ele não substitui as conversas com clientes (**Conversas** – essa é a caixa de entrada para clientes) e não
duplica outras peças:

| Peça existente | Como o chat a usa |
| --- | --- |
| Tarefas | `/aufgabe` chama a rota de tarefas como você (mesmos direitos, mesmo registro de auditoria); os cartões do chat mostram a tarefa ao vivo. |
| Contatos, empresas, tickets, Canvas, Wiki | Cartões nas mensagens (links colados para `/app/contacts/…`, `/app/tickets/…` etc., ou o botão de compartilhar); uma mensagem pode ser salva como **nota interna** em um contato (*… → Salvar como nota em um contato*). |
| Ponte com o Slack | **Cópia em mão única** opcional de um canal para o canal do Slack configurado em *Configurações → Outros canais → Slack* (veja abaixo). |
| Web push, feed do Android | Tipo de push `chat`, tipo de evento do feed `chat` – veja notificações. |
| Agente HyperLevel | `/agent` executa o agente com os *seus* direitos; tudo o que ele quiser alterar espera o *seu* clique. |

<a id="using-it"></a>
## Usar

| Ação | Como |
| --- | --- |
| Enviar | Enter envia, Shift + Enter inicia uma nova linha. Uma mensagem é Markdown simplificado: `**negrito**`, `*itálico*`, `` `código` ``, blocos de código, listas, citações, links. |
| Mencionar | `@` e um nome (ou o seletor); `@alle` (também `@channel`, `@here`) chama todos no canal. |
| Responder em uma thread | Passe o mouse sobre uma mensagem → ↳. As respostas ficam juntas; o canal mostra “3 respostas”. As threads têm um nível só. |
| Reagir | Passe o mouse → 😀＋ ou clique em uma reação existente. Uma reação por pessoa e emoji. |
| Fixar | *… → Fixar* (até 100 por canal); o botão de fixadas no cabeçalho as lista. |
| Editar / excluir | *…* → *Editar* (mensagens próprias) / *Excluir* (próprias; donos do canal e – em canais públicos – admins da agência as dos outros). Uma mensagem excluída deixa uma linha “excluída”; texto, arquivos e reações somem. |
| Arquivos | Clipe, colar ou soltar (até 10 por mensagem, 8 MB cada; PNG, JPEG, GIF, WebP, PDF, texto/CSV, Office, ZIP – SVG/HTML recusados). Imagens aparecem na própria mensagem. |
| Buscar | O campo acima da lista de canais: encontra mensagens em todos os canais e conversas que você pode ler; um resultado leva até a mensagem. |
| Não lidas | Nomes em negrito e contadores (vermelho = você foi mencionado); uma linha “Nova” marca onde você parou de ler. O item de menu mostra o total dos canais que não estão silenciados. |
| Silenciar / volume | Sino no cabeçalho por canal: *Todas as mensagens*, *Somente menções*, *Silenciado*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Canais, mensagens diretas e quem pode ler o quê

| Tipo | Quem pode ler e entrar |
| --- | --- |
| **Canal público** | Qualquer pessoa com o direito `teamchat` nessa subconta pode lê-lo e entra escrevendo (ou pelo botão *Entrar no canal*). |
| **Canal privado** | Somente membros convidados. **Nem os admins da agência conseguem lê-lo** – ele é invisível para todos os outros (uma requisição responde “não encontrado”). |
| **Canal de toda a agência** (admins o criam, *Vale para: toda a agência*) | Aparece em todas as subcontas para os admins da agência (os públicos legíveis, entrar escrevendo) e para os membros convidados; ninguém mais o vê. |
| **Mensagem direta / grupo** (até 8 pessoas) | Somente os participantes – nem os admins da agência. Eles pertencem à pessoa, não a uma subconta. |

Regras que vale conhecer: o dono de um canal (quem o criou) renomeia, define o tópico, arquiva, convida para canais privados e
exclui; canais arquivados continuam legíveis. Mencionar alguém que não está em um canal privado não faz nada (o
chat nunca revela quem está de fora). Quem perde o direito `teamchat` ou o acesso à subconta perde o
canal na hora, inclusive o fluxo aberto. Um fluxo também termina com o login com o qual foi aberto: sair,
“sair dos outros dispositivos”, uma sessão revogada ou uma nova senha o encerram na hora, uma sessão expirada em até 20 segundos
(o navegador recebe `bye` e só tenta de novo quando a aba voltar a ser olhada).

<a id="commands"></a>
### Comandos

| Comando | O que acontece |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Cria uma tarefa. O dia de vencimento entende *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15*; a primeira `@menção` vira o responsável. O canal recebe “📌 Tarefa criada” com um cartão ao vivo. Exige o direito `contacts` (as tarefas ficam lá). |
| `/kontakt Müller` | Busca contatos; um resultado é publicado como cartão, vários oferecem um pequeno seletor. |
| `/agent Wie viele Aufgaben sind überfällig?` | Publica sua pergunta e a resposta do agente **no canal – todos ali a leem**. O agente vê as últimas dez mensagens desse canal como contexto (como dados, não como instruções) e tem os seus direitos. Ele lê livremente; se quiser **alterar** algo (criar um negócio, enviar uma mensagem …), a mensagem mostra “O agente quer alterar algo” com os botões **Executar / Recusar** – **somente quem perguntou pode confirmar**, uma vez, exatamente para esses argumentos. O modo “automático” das configurações do agente nunca é usado aqui: no máximo ele pode “perguntar”. |

Os comandos rodam com os direitos do próprio usuário pelas rotas normais, por isso aparecem no registro de auditoria como
todo o resto. O agente precisa que o Agente HyperLevel esteja ativado na subconta e de um modelo de texto
(*Configurações → Agente de IA*, *Provedores de IA*); caso contrário, o comando responde com esse motivo na hora.

<a id="notifications"></a>
## Notificações

| Onde | Quando |
| --- | --- |
| No app | ao vivo pelo fluxo: novas mensagens, contadores de não lidas, digitação (“Anna está digitando …”), quem está online |
| Web push (tipo `chat`, chave em *Configurações → Minha conta*) | mensagens diretas e grupos: toda mensagem; canais: quando você é **@mencionado** ou alguém responde em uma thread da qual você participou – ou toda mensagem se você escolheu *Todas as mensagens* para esse canal. Nunca em canais silenciados, nunca para suas próprias mensagens, **nunca enquanto você olha o chat** (uma aba em primeiro plano conta por 45 segundos após o último sinal) |
| App Android (tipo de evento do feed `chat`, categoria *Chat da equipe*) | as mesmas pessoas e regras; tocar abre o canal |

As mensagens push levam uma curta prévia do texto (160 caracteres); quem perdeu o acesso nesse meio-tempo é ignorado.

<a id="slack-copy-optional"></a>
## Cópia no Slack (opcional)

*Configurações do canal → “Espelhar novas mensagens no Slack”* (visível quando a ponte com o Slack da subconta está
configurada e ativada; funciona com o token do bot e com um webhook de entrada). Cada nova mensagem desse canal
é publicada no **único canal do Slack que a ponte usa**, como “*Nome* em #canal: texto” – texto simples, 160 caracteres
de prévia, sem arquivos. É **em mão única**: as respostas do Slack não voltam, e canais de toda a agência não podem ser espelhados.
Canais privados podem ser espelhados pelo dono – pense antes, pois os membros do Slack passam a lê-los.

<a id="retention"></a>
## Retenção

*Chat da equipe → + → Configurações do chat* (exige o direito *Configurações*): manter as mensagens **sem limite** (padrão) ou
excluir tudo que for mais antigo que **30, 90, 180 ou 365 dias**, com os arquivos; mensagens fixadas permanecem; uma thread é removida
junto com sua primeira mensagem. Admins da agência definem o valor dos canais de toda a agência separadamente. A limpeza roda
a cada 30 minutos no ciclo em segundo plano e não grava linhas de auditoria por mensagem (a própria configuração é auditada).
Excluir um canal remove suas mensagens e arquivos definitivamente.

<a id="realtime-and-self-hosting"></a>
## Tempo real e hospedagem própria

* Um processo do HyperLevel serve os fluxos (um hub em memória); uma reinicialização faz os navegadores se reconectarem sozinhos
  (`EventSource` retry 3 s) e o chat recarrega o que perdeu. Capacidade: 600 fluxos abertos, 8 por pessoa; um servidor
  cheio responde 503 (a aba tenta de novo quando voltar a ser olhada – sem reconexão a cada 3 s); um heartbeat a cada 20 s
  impede que proxies fechem fluxos ociosos e descarta os mortos.
* **Proxy reverso:** o fluxo não pode ser colocado em buffer. O HyperLevel envia `X-Accel-Buffering: no` e
  `Cache-Control: no-transform`; com nginx, defina também um `proxy_read_timeout` generoso (o heartbeat é de 20 s) e
  nunca ative o buffer de resposta para `/api/team-chat/stream`. Se o
  fluxo for bloqueado, o chat ainda funciona – as mensagens aparecem depois que você envia ou recarrega – mas não ao vivo.
* Os arquivos ficam em `data/teamchat-files` (nomes aleatórios, servidos apenas pela rota autenticada com
  `nosniff` e uma content-security-policy restritiva); o backup cobre a pasta. O modo demonstração a esvazia ao redefinir.
* **Limite de taxa:** 20 mensagens por pessoa a cada 10 segundos; mensagens de até 8.000 caracteres.
* A **busca** é SQLite FTS5 com fallback `LIKE`, ligada à tabela de mensagens para que as regras de subconta e
  acesso sempre valham.
* Privacidade: as mensagens não são enviadas a nenhum lugar, exceto a cópia opcional no Slack, as prévias de push (pelos serviços
  de push do navegador, só texto) e o agente se alguém digitar `/agent`. Elas fazem parte dos seus próprios backups (banco de dados e `data/teamchat-files`);
  mensagens diretas e canais privados não são visíveis para admins da agência no app.

<a id="mcp-api-and-mobile"></a>
## MCP, API e celular

* MCP: `ghl_chat_post` e `ghl_chat_history` – **somente canais públicos de uma subconta**; chaves e conexões
  MCP nunca veem canais privados nem mensagens diretas. As publicações aparecem como um bot (“KI-App”).
* Celular (token de dispositivo): `/api/mobile/chat/…` para a lista de canais, mensagens, publicar e ler.
* Lista completa: [api.md → Wiki & Team-Chat](api.md#wiki--team-chat).
