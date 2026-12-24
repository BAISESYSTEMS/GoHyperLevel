[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · [Français](app.fr.md) · **Português** · [Italiano](app.it.md) · [Türkçe](app.tr.md) · [Bahasa Indonesia](app.id.md) · [हिन्दी](app.hi.md) · [日本語](app.ja.md) · [한국어](app.ko.md) · [العربية](app.ar.md) · [Українська](app.uk.md) · [简体中文](app.zh.md)

<a id="installing-the-app--push-notifications"></a>
# Instalar o app e notificações push

Dois caminhos para o seu celular: o app web instalável (abaixo) ou o [app Android](#android-app) nativo.

A interface é um app web instalável (PWA): ícone próprio na tela inicial ou no menu Iniciar, janela própria sem barra do navegador, inicia também offline (com os dados carregados por último) e avisa seu dispositivo das novidades por push.

<a id="installing"></a>
## Instalar

- **Chrome / Edge (Windows, Mac, Linux, Android):** “Instalar app” aparece embaixo – ou use o ícone de instalação à direita da barra de endereços. Há também um botão em **Configurações → Minha conta** enquanto o navegador o oferecer.
- **iPhone / iPad:** no Safari, toque em *Compartilhar* → **“Adicionar à Tela de Início”**. No iOS, o push funciona a partir do 16.4 e somente no app instalado dessa forma.

Nome, cor e ícone vêm da marca (Agência → white label; em um domínio de login de cliente, a marca do cliente). O ícone (quadrado azul com duas setas) vem como `icon.svg` e como PNG em 192/512 px, além de uma variante “maskable”.

<a id="turning-on-notifications"></a>
## Ativar notificações

**Configurações → Minha conta → Notificações:** marque “Notificações neste dispositivo”, permita o pedido do navegador, “Enviar uma notificação de teste”. Isso vale por dispositivo; todos os dispositivos com notificações aparecem listados abaixo e podem ser removidos um a um.

O que avisa você (pode ser desativado, vale para todos os seus dispositivos):

| Tipo | Quando | Para quem |
| --- | --- | --- |
| Novas mensagens | e-mail, SMS ou chat ao vivo recebido (no máximo uma vez a cada 30 segundos por conversa) | a pessoa atribuída ao contato; caso contrário, todos com acesso às conversas da subconta |
| Site fora do ar / de volta | monitoramento do site no perfil do projeto | todos com acesso à subconta |
| Tarefas | atribuídas a você (por outra pessoa, por automação, API ou MCP); todas as manhãs a partir das 8 horas: o que vence hoje | a pessoa atribuída |
| Pagamentos e compras | fatura paga pelo Stripe, produto comprado | todos com acesso às faturas |

Um clique na notificação abre a página correspondente (e troca para a subconta certa).

<a id="technical-details--operations"></a>
## Detalhes técnicos e operação

- O push precisa de **HTTPS** (ou `localhost`). Nenhum serviço de terceiros está envolvido: o app fala Web Push (VAPID + mensagens criptografadas conforme a RFC 8291) diretamente com os serviços de push dos navegadores (Google, Mozilla, Apple, Microsoft).
- As chaves VAPID são criadas na primeira inicialização e guardadas no banco de dados (a parte privada criptografada). Um backup as contém – após uma migração, as assinaturas existentes continuam funcionando.
- Opcionalmente, defina `PGHL_PUSH_CONTACT=mailto:du@example.com` – os serviços de push recebem esse endereço de contato (padrão: o e-mail do primeiro admin).
- O service worker (`/sw.js`, escopo `/app`) armazena em cache apenas o próprio app e – para o início offline – as últimas respostas da API da sua própria conta; ao sair, esse cache é apagado. Páginas públicas (agendamento, formulários, faturas, funis) são deixadas de fora. Ele só guarda arquivos que realmente são o que o nome diz (nunca uma página HTML com nome de script, nunca uma resposta de erro) e só serve a página de início offline se todos os arquivos de que ela precisa estiverem no cache. Se a interface não iniciar, `/boot-guard.js` substitui a página em branco após 10 segundos por “O app não conseguiu iniciar” (Recarregar, Limpar dados offline) – veja [App Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- Outros módulos enviam suas próprias notificações por `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## App Android

Além do app web, há um app Android nativo (pacote `org.gohigh.android` – seu próprio ID de pacote, se você mesmo o compilar –, nome e cores da marca, por exemplo “HyperLevel”). Ele mostra a caixa de entrada, tarefas, compromissos, negócios, chamadas, números e projetos de **todas** as subcontas a que você tem acesso, traz widgets para a tela inicial e avisa das novidades por notificações. Todo o resto ele abre como uma visualização web desta interface.

<a id="installing"></a>
### Instalar

- No celular, abra **`https://<your-domain>/android`** (ou escaneie com a câmera o código QR dessa página) → **Baixar app** → abra `hyperlevel.apk` → no navegador, “Permitir apps desta fonte” → **Instalar**. Se o Google Play Protect avisar: “Mais detalhes” → “Instalar mesmo assim” (o app não vem da Play Store).
- Entre no app com suas credenciais habituais (também com código de dois fatores). O app avisa sozinho sobre atualizações.
- Em **Configurações → Minha conta**, o cartão **“App para o seu celular”** no topo leva a `/android`.

<a id="pairing--devices"></a>
### Pareamento e dispositivos

Depois que você entra no app, ele troca uma vez sua sessão por uma **chave de dispositivo** (`ghm_…`). Ela fica só no celular; o servidor a guarda como hash SHA-256 e nunca mais a mostra. A chave vale apenas para a interface do app (`/api/mobile/*`) e age como o usuário conectado – admins da agência veem todas as subcontas, logins de clientes só a própria e só as áreas compartilhadas com eles; o plano SaaS (áreas ocultas, conta pausada = somente leitura) vale exatamente como no navegador.

**Configurações → Minha conta → Dispositivos (app)** lista todos os celulares pareados (nome, versão do app, último uso, IP) com **Sair**. Os dispositivos também são desconectados ao *Alterar senha*, *Sair de todos os outros* e quando um admin redefine a senha do login (*Equipe*) ou o desconecta de todos os lugares (`POST /api/users/:id/sessions/revoke`). Um dispositivo desconectado recebe `401` e pede um novo login. Toda alteração feita pelo app aparece no registro de alterações com o canal **“App”**; cada dispositivo é limitado a 300 requisições por minuto.

<a id="widgets--notifications"></a>
### Widgets e notificações

- Os **widgets** leem `GET /api/mobile/summary` (novos leads hoje/7 dias, negócios abertos e valor, ganhos no mês, faturamento hoje/mês com curva de 30 dias, faturas em aberto, conversas não lidas, tarefas hoje/atrasadas, compromissos hoje, chamadas perdidas hoje, estrelas, sites no ar/fora do ar, leads dos últimos 14 dias), além de caixa de entrada, tarefas, compromissos, negócios, chamadas, avaliações, pagamentos e posts sociais – cada um para todas as subcontas ou só uma. “Hoje” é o dia no fuso horário da respectiva subconta.
- As **notificações** são buscadas pelo próprio app por `GET /api/mobile/feed?since=<cursor>` (não precisa de serviço de push): novas mensagens recebidas (no máximo uma vez a cada 30 segundos por conversa), chamadas perdidas, novos leads/contatos, faturas pagas, site fora do ar/de volta, tarefas vencendo (na hora do vencimento, ou às 8 horas do dia do vencimento, só para a pessoa atribuída) e novas avaliações. A primeira busca retorna apenas o cursor – sem notificações antigas. Isso só é guardado se pelo menos um celular estiver pareado, e por 14 dias.
- Um toque em uma notificação abre a página correspondente no app, por exemplo `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** primeiro troca para a subconta (se você puder vê-la); `?c=` abre uma conversa diretamente.

<a id="publishing-a-new-app-version-agency"></a>
### Publicar uma nova versão do app (agência)

**Configurações → Minha conta → Dispositivos (app) → Enviar nova versão do app:** escolha o APK de release assinado, informe o código da versão (`versionCode`, deve ser pelo menos igual ao atual; o mesmo código substitui o build), o nome da versão e “O que há de novo?”. Por script, isso funciona com um login de admin ou uma chave da agência (escrita):

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

O arquivo (até 200 MB) é guardado em `<PGHL_DATA_DIR>/mobile-app/` (as últimas três versões), e o servidor calcula o checksum SHA-256. Logo depois, ele fica disponível em `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) e `GET /api/mobile/app` (a verificação de atualização do app, com `min_supported_code` – apps mais antigos então exigem atualização; opcionalmente o cabeçalho `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` confirma ao Android que links deste domínio podem abrir no app. O padrão é o certificado de release do app (`51:33:42:92:…:05:DF`) – nada a fazer quanto a isso. Para outra chave de assinatura: informe a impressão digital SHA-256 em *Enviar nova versão do app* (várias, separadas por vírgulas), por `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}` ou pela variável de ambiente `PGHL_ANDROID_CERT_SHA256` (vale enquanto nada estiver informado na agência). O arquivo precisa estar acessível em todo domínio cujos links o app deve abrir (endereço principal e domínio do app da agência).
