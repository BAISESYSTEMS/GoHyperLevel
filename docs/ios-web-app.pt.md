[English](ios-web-app.md) · [Español](ios-web-app.es.md) · [Français](ios-web-app.fr.md) · **Português** · [Italiano](ios-web-app.it.md) · [Türkçe](ios-web-app.tr.md) · [Bahasa Indonesia](ios-web-app.id.md) · [हिन्दी](ios-web-app.hi.md) · [日本語](ios-web-app.ja.md) · [한국어](ios-web-app.ko.md) · [العربية](ios-web-app.ar.md) · [Українська](ios-web-app.uk.md) · [简体中文](ios-web-app.zh.md)

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad e dobráveis: o web app instalável

Não existe um app iOS nativo, de propósito: o HyperLevel roda no iPhone e no iPad como um **web app a partir da Tela de Início** – com janela própria,
sem barras do navegador, um ícone com o nome e o logo da sua agência, notificações push, um número no ícone e layouts feitos para
o celular, o iPad (retrato, paisagem, Split View, Stage Manager) e dobráveis como o iPhone Duo. Sem App Store, sem revisão,
sem etapa de build: uma atualização é um deploy.

| Parte | O que é | Onde |
| --- | --- | --- |
| **Instalação** | Meta tags da tela de início, ícones de toque em todos os tamanhos, imagens de abertura para cada tela atual de iPhone/iPad/dobrável em claro e escuro, um manifest com `display: standalone`; tudo na cor, no nome e no logo da sua agência | `web/index.html` (as linhas do head são escritas no build), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Guia de instalação** | Uma folha amigável "Adicionar à Tela de Início" com o ícone de Compartilhar desenhado, exibida alguns segundos após o login no iOS (nunca no app instalado), lembrada por pessoa | `web/src/ios/InstallSheet.tsx`, também *Configurações → Minha conta → iPhone e iPad* |
| **Push** | Web Push a partir do app instalado (iOS/iPadOS 16.4+), um botão explícito **Ativar notificações**, um toque em uma notificação abre a página certa | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Selo** | O número de mensagens não lidas no ícone do app (Badging API) – definido pelo app e por cada mensagem push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Layout de celular** | Abaixo de 600 px: uma barra inferior (Início, Mensagens, Contatos, Tarefas, Mais), um painel por vez, ciente do teclado | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Layout de iPad / desdobrado** | A partir de 600 px: a barra lateral como trilho; a partir de 720 px: lista + registro lado a lado (caixa de entrada, contatos, tarefas; contatos só enquanto um contato está aberto – caso contrário, a tabela inteira), negócios abrem como gaveta | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Teclado, caneta, ponteiro** | ⌘K, ⌘N, ⌘/ (segure ⌘ para a visão geral), Esc; a Apple Pencil escreve em todos os campos (Scribble); estados de hover com ponteiro, sem hover preso após um toque | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Tudo é construído com as peças existentes (service worker, Web Push, manifest, white label); não precisa de nenhum serviço novo, nenhuma
configuração do self-hoster e nenhum pacote npm. Web Push e instalação precisam de **HTTPS** (um certificado real, ou `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## O que foi testado e o que não foi

Seja claro sobre isso ao prometer algo a clientes.

- **Testado neste repositório:** a lógica pura (detecção, aviso de instalação com dispensa, passos do push, selo, compartilhamento, teclado,
  classes de largura, leitura da dobra), o servidor (manifest, ícones white label e imagens de abertura desenhados por marca, a contagem do selo, payloads
  de push), o service worker contra caches falsos (selo no push, cliques em notificações que nunca saem do app, mudança
  de assinatura, página offline, tamanho do cache), as proteções de CSS (dvh, campos de 16 px, chaves balanceadas) e os **layouts no Chromium headless
  com user agents de iOS e as viewports do iPhone 15, iPhone SE, iPad Pro 12,9" (paisagem e retrato), iPad mini, Split View
  (507 e 678 px) e o iPhone Duo (dobrado e desdobrado), claro e escuro** – `npm run ios:shots`. A mesma execução **alterna a
  janela 466×678 → 890×626 → 466×678 em uma só sessão e verifica que rota, página, posição de rolagem, diálogo aberto, menu aberto, texto
  digitado, seleção e foco sobrevivem sem recarregar.**
- **Não testado em hardware:** um iPhone, iPad ou iPhone Duo de verdade. O Chromium não é o WebKit: as barras de ferramentas do próprio Safari, o teclado
  na tela (é simulado reduzindo a viewport visual), a instalação na tela de início, o serviço de push da Apple e a Badging
  API se comportam como a Apple documenta, mas não foram executados aqui. Relate qualquer diferença com o dispositivo e a versão do iOS.

<a id="install"></a>
## Instalar

1. Abra o HyperLevel no **Safari** e faça login (qualquer outro navegador no iOS/iPadOS 16.4+ também pode adicionar web apps; um navegador embutido em apps, como o do Instagram ou do Gmail, não pode – abra o link no Safari).
2. Toque em **Compartilhar** (iPhone: a barra inferior, iPad: canto superior direito; em versões mais novas do iOS pode ficar em **⋯**), role e toque em
   **Adicionar à Tela de Início**, deixe **Abrir como app da web** ativado, toque em **Adicionar**.
3. A partir de agora, abra o HyperLevel por esse ícone. Você precisa **fazer login mais uma vez** dentro do app: o Safari e o app da Tela de Início não
   compartilham cookies. A sessão então dura tanto quanto o seu login (o cookie tem uma duração, então sobrevive ao fechamento do app).

A folha aparece sozinha alguns segundos após o login em um iPhone ou iPad em um navegador. *Entendi* a oculta
por duas semanas, na segunda vez por dois meses, na terceira vez (ou *Não mostrar mais*) para sempre – lembrado por pessoa naquele
dispositivo. Ela nunca aparece dentro do app instalado, dentro do app Android nem em outros sistemas. O mesmo guia está sempre em
*Configurações → Minha conta → iPhone e iPad*.

### White label

O **nome, a cor e o logo** da agência (*Agência → Branding*, ou o branding próprio de um cliente em seu próprio domínio) são usados para

- o manifest (`name`, `short_name`, `theme_color`) e o `apple-mobile-web-app-title`,
- os **ícones de toque** (120, 152, 167, 180 e 1024 px – opacos e sem margem, o iOS arredonda os cantos sozinho) e os ícones do Android
  (192, 512 e um 512 maskable), desenhados no servidor na cor da marca com o logo (um PNG/JPEG enviado ou linkado; um SVG ou nenhum
  logo resulta na primeira letra do nome),
- as **imagens de abertura**: o ícone do app e o nome sobre a cor de fundo própria do app, claro e escuro, para cada tela listada em
  `server/services/pwa-devices.ts`.

Sem nenhuma alteração de branding, são usados os ícones do HyperLevel que acompanham o produto (escalados a partir de `icon-1024.png`). As imagens são geradas sob demanda (alguns
milissegundos; a maior imagem de iPad cerca de 150 ms), mantidas na memória e armazenadas em cache pelo navegador por uma hora.

> **O iOS lê nome, ícone e imagem de abertura quando o app é adicionado.** Depois de alterar o branding, remova o app da
> Tela de Início e adicione-o de novo para ver a nova aparência.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notificações push no iPhone e no iPad

O que a Apple exige e como o HyperLevel atende:

| Requisito | No HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 ou mais novo** | A página de configurações avisa quando a versão é mais antiga (`push-flow.ts`). |
| O app precisa estar **na Tela de Início** (uma aba do Safari não tem `PushManager`) | `display: standalone` no manifest; a página de configurações explica "Primeiro adicione à Tela de Início" com um botão para o guia. |
| A permissão só pode ser pedida **a partir de um toque** | *Configurações → Minha conta → Notificações → **Ativar notificações***: o primeiro `await` do handler de clique é `Notification.requestPermission()`. |
| **Todo** push precisa exibir uma notificação (pushes silenciosos fazem a assinatura ser removida) | O service worker sempre exibe uma – uma genérica quando o payload é ilegível. |
| Um contato **VAPID** válido | O endereço de e-mail do administrador, ou `PGHL_PUSH_CONTACT` (um endereço `mailto:` ou `https:`). O endpoint da Apple `web.push.apple.com` é aceito. |

A página de configurações guia pelos passos: *Primeiro instalar* → *Ativar notificações* → *ligado* (com a escolha do que notificar
e um botão de teste); *bloqueado* explica onde fica a chave (iOS **Ajustes → Notificações → HyperLevel**); *Reconectar dispositivo*
aparece quando o iOS tem permissão, mas este dispositivo não está mais registrado (ele substituiu a assinatura, ou outra pessoa
fez login). O service worker também se reinscreve sozinho quando o serviço de push substitui uma assinatura (`pushsubscriptionchange`).

**Deep links a partir de notificações.** Um toque em uma notificação abre ou foca o app instalado e mostra a página a que ela se refere
(`/app/conversations/<id>`, `/app/tasks`, …) na subconta certa (`?loc=`). Apenas caminhos dentro de `/app` são abertos; qualquer outro
vai para a página inicial.

<a id="the-number-on-the-app-icon"></a>
### O número no ícone do app

O ícone mostra quantas mensagens não foram lidas (todas as subcontas que você pode ver, apenas se você puder usar a caixa de entrada; o número da barra inferior conta apenas a subconta na tela). Ele é definido

- pelo app sempre que vem para o primeiro plano, após navegar e a cada 90 segundos enquanto visível (`GET /api/app-badge`), e
- pelo **service worker** a partir do número `badge` dentro de cada mensagem push – assim fica correto com o app fechado.

Ele desaparece em 0. O iOS só permite um selo depois que as notificações foram permitidas. Navegadores sem a Badging API simplesmente não mostram nada.

## Layouts

O layout depende da **largura da janela, nunca do user agent**, então o mesmo código atende um celular, um iPad em Split View, uma
janela do Stage Manager e um dobrável que se abre.

| Largura | Classe | O que você recebe | Dispositivos |
| --- | --- | --- | --- |
| abaixo de 600 px | compacta | barra inferior, menu como gaveta atrás de **Mais**, lista **ou** registro (com *‹ Lista* / *‹ Tarefas*) | iPhone (320–440 px), iPhone Duo dobrado (466), iPad Slide Over e 1/3 de Split View (320–507) |
| 600 – 1023 px | média | a barra lateral como trilho de ícones, sempre; a partir de **720 px** lista e registro lado a lado | iPad em retrato (744–834), 1/2 e 2/3 de Split View, iPhone Duo desdobrado (626 em pé, 890 na horizontal), iPhone em paisagem |
| 1024 px ou mais | expandida | a barra lateral completa (ou o trilho que você escolheu), três colunas na caixa de entrada | iPad em paisagem, janelas do Stage Manager, desktop |

Onde cabem dois painéis, a escolha é uma container query de CSS na própria caixa (`MasterDetail.tsx`): **caixa de entrada** (visões | lista | conversa,
recolhendo passo a passo), **contatos** (lista | contato), **tarefas** (lista | tarefa com título, descrição, prazo e concluída).
Um **negócio** abre como gaveta à direita para que o funil continue visível. Mais estreitas, as mesmas páginas mostram um painel por vez.

**Teclado.** O teclado na tela reduz a viewport visual, mas não a viewport de layout no iOS. `viewport.ts` mede a
diferença (`visualViewport`), define `--vv-h`/`--kb-h` e `data-keyboard="open"`; o shell então acompanha a parte visível, a barra inferior
sai da frente, os campos de escrita ficam acima das teclas e um campo em foco é rolado para a vista.

**Sensação nativa.**

| Tópico | O que é feito |
| --- | --- |
| Notch, Dynamic Island, indicador de início | `viewport-fit=cover` e `env(safe-area-inset-*)` no shell, na barra superior, na barra inferior, na gaveta, nos diálogos, nos toasts e nos botões flutuantes. O estilo da barra de status é `default`: permanece legível em claro e escuro (`black-translucent` sempre desenha texto branco, que some em um cabeçalho claro, e não consegue seguir o tema). |
| `100vh` | Todo tamanho em `vh` tem um gêmeo `dvh` logo depois (protegido por um teste) – a barra de endereço e o indicador de início se movem. |
| Zoom | Campos têm 16 px em telas de toque (o iOS dá zoom nos menores); o **zoom por pinça não é bloqueado** (acessibilidade). `touch-action: manipulation` remove o atraso do toque duplo. |
| Efeito elástico | A página de fundo nunca quica (`overscroll-behavior`); áreas de rolagem quicam por conta própria. |
| Puxar para atualizar | No app instalado, puxar uma página para baixo no topo a recarrega (não em páginas com gestos próprios: canvas, quadros, wiki, editores; não enquanto o teclado está aberto). |
| Toque | Alvos de pelo menos 44 px; sem flash cinza no toque, mas um estado pressionado; sem `:hover` preso após um toque; botões de ação que apareciam no hover permanecem visíveis. |
| Arquivos soltos | Um arquivo solto fora de uma área de upload não substitui mais o app por esse arquivo. |

## iPad

- **Split View, Slide Over, Stage Manager:** qualquer largura a partir de 320 px funciona, não há verificações de dispositivo. As classes acima mudam
  enquanto você arrasta o divisor ou redimensiona a janela; nada recarrega e nada se perde.
- **Teclado físico:** ⌘K ir para, ⌘N a ação principal da página ("+ Contato", "+ Oportunidade" …), ⌘B barra lateral, ⌘Z desfazer, ⌘⏎ enviar/salvar, Esc fecha um
  diálogo, menu ou a visão geral; **⌘/** mostra todos eles e **segurar ⌘ por um segundo** mostra a lista curta (a sobreposição "segurar ⌘"
  do próprio sistema não está disponível para web apps). A caixa de entrada tem teclas próprias (`?` as lista). A ordem de tabulação segue a página.
- **Trackpad e mouse:** estados de hover e dicas do trilho, menus de clique direito onde existem no desktop (o canvas),
  arrastar e soltar de cartões de funil e de tickets e de arquivos em áreas de upload (canvas, wiki, estúdio de vídeo, biblioteca de mídia).
- **Apple Pencil:** campos padrão, então o **Scribble** transforma a escrita à mão em texto em todos os campos; o canvas desenha com
  Pointer Events e **pressão da caneta** (`pointerType: 'pen'`).
- **Folha de compartilhamento:** faturas (*Compartilhar* ao lado de *Ver / PDF*) e exportações (relatórios como CSV, a calculadora de lucro) passam pela
  folha de compartilhamento do sistema no app instalado – Mail, Mensagens, AirDrop, *Salvar em Arquivos*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo e outros dobráveis

O iPhone Duo é um iPhone dobrável (2026). As viewports CSS abaixo vêm de **terceiros** (webmobilefirst.com, screensize.io),
que dizem que a Apple ainda não havia publicado valores de navegador – trate-as como estimativas; **nada no layout depende delas**:

| Estado | Viewport (px CSS, 3×) | Classe | Layout |
| --- | --- | --- | --- |
| dobrado (5,4") | 466 × 678 | compacta | celular: barra inferior, um painel |
| desdobrado (7,6"), na horizontal | 890 × 626 | média | trilho, lista + conversa lado a lado |
| desdobrado, em pé | 626 × 890 | média | trilho, um painel por vez (abaixo de 720 px) |

**Dobrar e desdobrar mantêm o seu lugar.** A classe de largura é trocada em `<html>` no mesmo frame do redimensionamento; as páginas não são
remontadas: rota, posição de rolagem, diálogo aberto, gaveta de menu aberta, texto digitado, seleção e foco permanecem. Dois detalhes fazem isso
funcionar para painéis que existem em apenas um layout: lista e registro permanecem montados seja qual for o exibido (`MasterDetail`), e a posição de leitura de
uma conversa – rolada pela conversa inteira quando dobrado e pela lista de mensagens quando desdobrado – é transportada como uma fração da
altura de rolagem (`viewport.ts`). `npm run ios:shots` verifica tudo isso em uma ida e volta 466×678 → 890×626 → 466×678.

**A dobradiça.** Se um navegador a informar (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`),
`html` recebe `data-segments="2"` e `--hinge-gap`, a caixa de entrada alinha sua lista ao primeiro segmento e os diálogos ficam fora do vão.
O Safari hoje não publica nada disso; o layout não precisa.

Imagens de abertura e ícones existem para as duas telas (`iphone-duo-folded`, `iphone-duo-open` em `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Offline e robustez

- **Service worker** (`web/public/sw.js`): o shell do app é servido do cache apenas quando todos os arquivos que ele nomeia estão em cache (um shell
  parcialmente em cache iniciaria uma página em branco); arquivos com hash só são colocados em cache quando são o que o nome diz; as respostas de `/api` são a alternativa
  offline, **limitadas a 80 entradas por dispositivo** e apagadas ao sair; uma página própria ("Você está offline", modo escuro, áreas seguras,
  *Tentar novamente*) aparece quando ainda não há nada em cache.
- **Armazenamento no iOS:** o Safari apaga o armazenamento escrito por scripts de um site após 7 dias sem visita; **apps adicionados à Tela de Início são isentos
  desse limite** (Intelligent Tracking Prevention do WebKit), mas o iOS ainda pode remover o armazenamento quando o disco está cheio. O app pede armazenamento
  persistente (`navigator.storage.persist()`, iOS 17+), mantém os caches pequenos e nunca depende deles: um cache ausente é uma primeira
  inicialização mais lenta, não perda de dados (tudo vive no seu servidor).
- **Boot guard** (`web/public/boot-guard.js`): se o app não iniciar em 10 segundos, ele substitui a página em branco por uma página simples
  (o que deu errado, *Recarregar*, *Apagar dados offline*), dentro das áreas seguras, e reporta o problema para usuários que permitiram relatórios de erro.
- **Câmera e arquivos:** os campos de upload listam seus tipos de arquivo (`accept="image/png,image/jpeg,…"`), então o iOS oferece *Fototeca*, *Tirar
  foto* e *Arquivos*; um atributo `capture` deliberadamente não é definido – ele forçaria a câmera e esconderia a biblioteca.
- **Share target:** a Web Share Target API (receber compartilhamentos de outros apps) **não está disponível no Safari**, então o manifest não tem
  `share_target`. Compartilhar a partir do HyperLevel funciona (acima).

<a id="deep-links-what-ios-allows"></a>
## Deep links: o que o iOS permite

- **Notificações** abrem o app instalado (acima).
- **Links em e-mails, mensagens e outros apps abrem no Safari, não no app instalado.** O iOS não tem Universal Links para web apps da Tela de Início
  nem captura de links. Um link para `/app/…` mostra a página no Safari; faça login ali, ou abra o app pela Tela de Início
  e navegue. (O app Android abre esses links.)
- **Dentro do app**, links para páginas fora do escopo `/app` – uma fatura pública (`/i/…`), uma página de agendamento, uma tela de consentimento OAuth de
  outro provedor – abrem em um pequeno navegador embutido com um botão *Concluído*. É assim que o iOS trata links fora do escopo; conectar
  Google ou Microsoft a partir do app instalado pode terminar nessa janela – toque em *Concluído* e reabra a página.

<a id="limits-compared-with-a-native-app"></a>
## Limites em comparação com um app nativo

| | Web app no iPhone/iPad | App nativo |
| --- | --- | --- |
| Instalação | Safari → Adicionar à Tela de Início (guiada) | App Store |
| Push | iOS 16.4+, app instalado, um toque para permitir; sem mídia rica, sem ações na tela de bloqueio além de dois botões | tudo que o APNs oferece, alertas críticos |
| Widgets, Siri/Atalhos, Live Activities, Share extension, Spotlight | **não** | sim |
| Trabalho em segundo plano | nenhum com o app fechado (pushes acordam o service worker por pouco tempo) | background fetch, localização, chamadas VoIP |
| Links de outros apps | abrem no Safari | Universal Links abrem o app |
| Offline | o shell e as últimas respostas | o que o app armazenar |
| Chamadas telefônicas | telefone do navegador enquanto o app está aberto; sem CallKit | CallKit |
| Haptics | indisponível | sim (deliberadamente omitido) |
| Biometria | Passkeys (Face ID/Touch ID) funcionam para o login | sim |
| Atualizações | imediatas na próxima abertura | pela loja |

<a id="troubleshooting"></a>
## Solução de problemas

| Sintoma | Causa e solução |
| --- | --- |
| Sem "Adicionar à Tela de Início" na folha de Compartilhar | Navegador embutido (Instagram, Gmail …): abra a página no Safari. Abas de navegação privada em versões antigas do iOS também não conseguem adicionar. |
| Depois de instalar, o app pede o login de novo | O Safari e o app da Tela de Início mantêm cookies separados – faça login uma vez dentro do app. |
| "Ativar notificações" não aparece | Você ainda está no Safari: abra o HyperLevel pelo ícone da Tela de Início. O iOS precisa ser 16.4 ou mais novo. |
| O diálogo do iOS nunca apareceu / "bloqueado" | A permissão foi negada uma vez. iOS **Ajustes → Notificações → HyperLevel** (ou o nome do app) → permitir. |
| A notificação de teste chega, mas as reais não | Modos de foco e *Notificações → Entrega* as ocultam; verifique também a escolha do que notificar (*Minha conta*). |
| "Reconectar dispositivo" | O iOS substituiu a assinatura. Toque no botão; a permissão só é necessária uma vez. |
| Sem número no ícone | As notificações precisam estar permitidas; 0 não lidas não mostra nada. Verifique *Minha conta → iPhone e iPad*. |
| O nome ou o ícone é o antigo | O iOS os lê quando o app é adicionado: remova o app e adicione-o de novo. |
| Tela em branco após uma atualização | O boot guard mostra uma página após 10 s; *Recarregar* e depois *Apagar dados offline* se persistir. Além disso: feche o app completamente e reabra. |
| O teclado cobre um campo | Relate com a versão do iOS – o layout segue o `visualViewport`; teclados de terceiros às vezes informam a altura com atraso. |
| O layout parece de celular em um iPad | A janela é mais estreita que 600 px (Slide Over, Split View estreito) – esse é o layout de celular, por design. |

<a id="for-developers"></a>
## Para desenvolvedores

| Peça | Arquivo |
| --- | --- |
| Tabela de dispositivos (tamanho CSS × proporção de pixels, uma linha por tela), linhas do head, media queries das imagens de abertura | `server/services/pwa-devices.ts` (sem imports; o build o usa) |
| Manifest, marca white label, desenho de ícones e imagens de abertura | `server/services/pwa-ios.ts` |
| Rotas `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Linhas do head em `index.html` no build (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Detecção, classes de largura, teclado, dobradiça | `web/src/ios/platform.ts`, `viewport.ts` |
| Aviso de instalação, passos do push, selo, compartilhamento, atalhos, abas | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Barra inferior, folha de instalação, cartão de configurações, folha de atalhos, puxar para atualizar, lista + registro | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Estilos | `web/src/ios/ios.css` (shell, carregado com a entrada), `ios-sheet.css` (lazy) |
| Testes | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts`; execução no navegador: `npm run ios:shots` |

Um novo dispositivo é uma linha em `IOS_DEVICES` – as linhas do head, os tamanhos de imagem permitidos e os testes acompanham. Uma nova página de lista + registro é
`<MasterDetail open={!!id} list={…} detail={…} />`; linhas da lista podem ter `.md-sub` para uma segunda linha na lista estreita.
Os tamanhos das imagens de abertura estão em lista de permissão (`SPLASH_SIZES`): a rota não pode ser usada para pedir imagens arbitrárias.

Ambiente: `PGHL_PUSH_CONTACT` (contato do push, `mailto:` ou `https:`). Nada mais.
