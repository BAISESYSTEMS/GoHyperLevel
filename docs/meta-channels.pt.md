[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · [Français](meta-channels.fr.md) · **Português** · [Italiano](meta-channels.it.md) · [Türkçe](meta-channels.tr.md) · [Bahasa Indonesia](meta-channels.id.md) · [हिन्दी](meta-channels.hi.md) · [日本語](meta-channels.ja.md) · [한국어](meta-channels.ko.md) · [العربية](meta-channels.ar.md) · [Українська](meta-channels.uk.md) · [简体中文](meta-channels.zh.md)

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger e Instagram

WhatsApp Business (Cloud API), Facebook Messenger e Instagram Direct chegam direto em **Conversas** – ao lado de e-mail, SMS e chat ao vivo. Cada subconta conecta o próprio número e uma ou [várias páginas com suas contas do Instagram](#multiple-pages-and-instagram-accounts).

- **Caixa de entrada:** um ícone de canal em cada conversa e mensagem, um filtro por canal, imagens/mensagens de voz/vídeos/documentos direto na mensagem, localizações como link de mapa, status *enviada → entregue → lida* (ou *falhou* com o motivo).
- **Responder:** o campo de entrada mostra as abas *WhatsApp*, *Messenger* ou *Instagram*. O campo mostra se a janela de 24 horas está aberta. Fora da janela, o WhatsApp oferece os **modelos** aprovados (prévia, preencher os placeholders).
- **Contatos:** remetentes do WhatsApp são identificados pelo número de telefone (E.164, como no módulo de contatos) – contatos existentes são reaproveitados e não são renomeados. Remetentes do Messenger/Instagram ganham um contato com o nome do perfil da Meta (na medida em que a Meta o libera) e a tag `messenger` ou `instagram`; o app guarda a associação PSID/IGSID → contato.
- **Automações:** gatilho “Mensagem recebida” com o canal *WhatsApp/Messenger/Instagram*; ação **“Enviar WhatsApp”** (texto dentro da janela de 24 horas, senão um modelo – ou sempre um dos dois; placeholders como `{{contact.first_name}}` funcionam). “STOP” define “Não perturbe”.
- **API e MCP:** `POST /api/messages` com `channel: whatsapp|messenger|instagram`, modelos por `POST /api/messages/meta`; ferramentas MCP `ghl_send_message` (todos os canais), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Pré-requisito: o HyperLevel precisa estar acessível em um endereço **https** público (`PGHL_BASE_URL`), caso contrário a Meta não consegue entregar mensagens.

<a id="1-create-the-meta-app"></a>
## 1. Criar o app da Meta

1. Tenha um portfólio empresarial em [business.facebook.com](https://business.facebook.com) (verifique-o depois para obter limites maiores).
2. Em [developers.facebook.com](https://developers.facebook.com/apps) → **Criar app** → caso de uso *Outro* → tipo **Empresa** → conecte-o ao portfólio empresarial.
3. **Configurações do app → Básico:** copie o **segredo do app**. Ele vai no HyperLevel em **Configurações → Canais → Segredo do app**. Sem ele, o HyperLevel não aceita mensagens – cada entrega é verificada com a assinatura `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. No app, **Adicionar produto → WhatsApp**. Em **WhatsApp → Configuração da API**, adicione um número próprio (ou use o número de teste para experimentar). O número não pode estar em uso ao mesmo tempo no WhatsApp comum.
2. Ali, copie o **ID do número de telefone** (*Phone number ID*, não o número em si) e o **ID da conta do WhatsApp Business** (*WhatsApp Business Account ID*).
3. Crie um **token permanente** (o token da página da API expira após 24 horas):
   - Configurações da empresa → **Usuários → Usuários do sistema** → *Adicionar* (função Administrador).
   - *Atribuir ativos*: o app e a conta do WhatsApp (controle total).
   - *Gerar novo token*: escolha o app, expiração **Nunca**, permissões `whatsapp_business_messaging` e `whatsapp_business_management`.
4. No HyperLevel, **Configurações → Canais**: informe o ID do número de telefone, o ID da conta e o token → **Salvar** → **Testar conexão** (mostra o nome de exibição, o número e a classificação de qualidade).
5. **Webhook:** no app, em **WhatsApp → Configuração → Editar webhook**, informe a **URL de callback** (`https://<domain>/hooks/meta/<locationId>`) e o **token de verificação** do HyperLevel → *Verificar e salvar*. Depois assine o campo de webhook **`messages`**.
   Como alternativa, **“Assinar webhooks na Meta”** no HyperLevel define a URL de callback apenas para esta conta do WhatsApp (webhook override) e assina o app na conta; o campo `messages` ainda precisa ser assinado no app.
6. Mude o app para **Ao vivo**. No modo de desenvolvimento, as mensagens só vão para números de teste cadastrados (erro “not allowed to send to this number”).
7. No **WhatsApp Manager**, adicione uma forma de pagamento e crie **modelos** (categoria Marketing, Utilidade ou Autenticação). Os modelos aprovados aparecem no HyperLevel após alguns minutos (a lista fica em cache por 5 minutos). São aceitos cabeçalhos de texto, cabeçalhos de imagem/vídeo/documento (por link https), placeholders `{{1}}` ou nomeados `{{vorname}}` e botões de resposta, de telefone e de link.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger e Instagram Direct

1. A página do Facebook pertence ao portfólio empresarial; a conta profissional do Instagram está vinculada à página. No app do Instagram: **Configurações → Mensagens e respostas a stories → Ferramentas conectadas → Permitir acesso às mensagens**.
2. No app, **Adicionar produto → Messenger** (para o Instagram, também **Instagram** com *Login do Facebook*).
3. **Token da página:** atribua a página como ativo ao usuário do sistema e gere um token (expiração *Nunca*) com `pages_messaging`, `pages_manage_metadata`, `pages_show_list` e, para o Instagram, `instagram_basic` e `instagram_manage_messages`.
4. Informe no HyperLevel o **ID da página** (página → Sobre → Transparência da página) e o **ID da conta do Instagram** (no Graph API Explorer: `GET /<page-id>?fields=instagram_business_account`), além do token → Salvar → Testar conexão.
5. **Webhooks:** em **Messenger → Configurações → Webhooks** (objeto *Page*) e para o objeto **Instagram**, informe a mesma URL de callback e o mesmo token de verificação. Campos: `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (opcionalmente `message_reactions`).
6. A página precisa assinar o app: **“Assinar webhooks na Meta”** no HyperLevel faz isso (`POST /<page-id>/subscribed_apps`); como alternativa, use “Adicionar página” nas configurações do Messenger do app.
7. Para mensagens de pessoas quaisquer, o app precisa de **análise do app** (Advanced Access) para `pages_messaging` e `instagram_manage_messages`. Até lá, só funciona com pessoas que têm uma função no app.

Os nomes vêm do perfil da Meta (`first_name/last_name` ou `name/username`). Se a permissão estiver faltando, o contato se chama “Contato do Messenger” ou “Contato do Instagram” e pode ser renomeado.

<a id="multiple-pages-and-instagram-accounts"></a>
## Várias páginas e contas do Instagram

Uma subconta pode conectar **várias páginas do Facebook** (cada uma com uma conta do Instagram vinculada) – p. ex. uma página por filial ou marca. Em **Configurações → Canais → Páginas e contas do Instagram** → *+ Outra página*: informe o ID da página, opcionalmente o ID da conta do Instagram, e o token **desta** página; *Testar conexão* lê os nomes e nomes de usuário de todas as páginas, e *Assinar webhooks na Meta* assina todas as páginas.

- **Recebimento:** cada mensagem é atribuída à página certa pelo ID da página ou pelo ID da conta do Instagram (`entry.id` do webhook) – também entre subcontas com o mesmo segredo do app.
- **Caixa de entrada:** com mais de uma página, a página aparece como subcanal na mensagem (“Messenger · Filial Norte”, “Instagram · @marca”), e o campo de entrada mostra por qual página a resposta sai.
- **Responder:** o Facebook atribui IDs de pessoa separados (PSID/IGSID) por página. O HyperLevel lembra para qual página a pessoa escreveu e responde com o **token dessa página**. Se uma página for removida, não é mais possível responder aos contatos dela (erro “… is no longer connected”).
- **Migração:** a página única anterior virou automaticamente a primeira página da lista na atualização (migração `002-pages`), e seus contatos continuam atribuídos a ela. Os campos `page_id`, `page_token`, `ig_account_id` de `PUT /api/settings/meta` ainda editam essa primeira página.
- [Avaliações do Facebook](reputation.md) escolhem uma das páginas, [comentários na caixa de entrada](social-comments.md) respondem com o token da página cuja publicação foi comentada. [Comment to DM](comment-to-dm.md) funciona com a primeira página.

<a id="comments-under-posts-comment-to-dm"></a>
## Comentários em publicações (comment to DM)

A mesma conexão também sustenta o [Comment to DM](comment-to-dm.md): quando uma palavra-chave aparece em um comentário em uma publicação do Instagram, em um Reel ou em uma publicação do Facebook, o HyperLevel responde publicamente e envia em particular uma mensagem com um link. Para isso, assine também no webhook: Instagram `comments`, página `feed` (o botão *Assinar comentários* na página *Comment to DM* faz isso via API) e as permissões `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata`; para contas de outras pessoas o app precisa de Advanced Access (análise do app) – detalhes no guia.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Um app da Meta para várias subcontas

Um app da Meta tem apenas **uma** URL de callback por produto. Dois caminhos:

- **Um app separado por cliente** – cada um informa o próprio `…/hooks/meta/<locationId>`.
- **Um app da agência** – informe **o mesmo segredo do app** em todas as subcontas e use no app a URL de callback de qualquer uma dessas subcontas. O HyperLevel atribui cada mensagem à subconta certa pelo ID do número de telefone, ID da página ou ID do Instagram (somente entre subcontas com o mesmo segredo do app). No WhatsApp, “Assinar webhooks na Meta” define de qualquer forma um endereço próprio por conta do WhatsApp.

Mensagens para IDs que não pertencem a nenhuma subconta são ignoradas; o aviso aparece em **Configurações → Canais**.

<a id="24-hour-window-and-costs"></a>
## Janela de 24 horas e custos

- **Janela:** você só pode enviar texto livre até 24 horas após a última mensagem do contato. No WhatsApp, fora da janela (e para a primeira mensagem) só funciona um **modelo aprovado**; Messenger e Instagram não permitem nada fora da janela (tags de mensagem não são suportadas aqui). O HyperLevel verifica isso antes de enviar e mostra o estado no campo de entrada.
- **O WhatsApp custa dinheiro:** a Meta cobra pelos modelos por categoria (Marketing, Utilidade, Autenticação) e pelo país do destinatário – antes por conversa de 24 horas, agora por mensagem de modelo. Respostas dentro da janela são gratuitas no momento. Preços atuais: [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger e Instagram são gratuitos.

<a id="what-the-app-stores"></a>
## O que o app armazena

- IDs em texto simples, **tokens e segredo do app criptografados** (AES-256-GCM com a chave do servidor da pasta de dados); eles nunca são devolvidos ao navegador. Se a chave do servidor for alterada, os tokens precisam ser informados novamente.
- Mensagens na tabela normal de mensagens (`channel` = `whatsapp`/`messenger`/`instagram`), cada mensagem da Meta apenas uma vez (a Meta entrega várias vezes em caso de erro).
- Mídia apenas como referência: o HyperLevel busca os arquivos do WhatsApp somente quando você os visualiza, pela Graph API (a Meta os guarda por 30 dias), e os anexos do Messenger/Instagram pelo link da CDN da Meta. O token só vai para os servidores da própria Meta nesse processo.
- Mensagens escritas diretamente no app WhatsApp Business, no Meta Business Suite ou no Instagram não aparecem (a Meta não as envia, ou só como “eco”, que é ignorado).

<a id="troubleshooting"></a>
## Solução de problemas

| Mensagem | Causa |
| --- | --- |
| Meta: “Callback URL could not be verified” | Token de verificação copiado errado, endereço inacessível por https ou um proxy bloqueia `/hooks/` |
| Nenhuma mensagem recebida, “Nothing received yet” | Campo `messages` não assinado, página não assinada, app no modo de desenvolvimento |
| 401 “Invalid signature” no log do servidor | O segredo do app no HyperLevel não corresponde ao app |
| “Access token invalid or expired” | Foi usado um token de curta duração – informe um token permanente de usuário do sistema |
| “Outside the 24-hour window” | Envie um modelo ou espere o contato escrever |
| “Recipient is not allowed as a test number” | App ainda no modo de desenvolvimento |
| “…to unknown ID … ignored” | Confira o ID do número de telefone/ID da página/ID do Instagram nas configurações |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Mais endpoints: `GET /api/messages/meta/status?contact_id=` (canais, destinatários, estado da janela, `via` = página da resposta), `GET /api/messages/meta/media/:messageId` (arquivo de uma mensagem recebida), `GET/PUT/DELETE /api/settings/meta` (com `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Público: `GET/POST /hooks/meta/:locationId` (webhook da Meta).
