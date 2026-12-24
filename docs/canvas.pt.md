[English](canvas.md) · [Español](canvas.es.md) · [Français](canvas.fr.md) · **Português** · [Italiano](canvas.it.md) · [Türkçe](canvas.tr.md) · [Bahasa Indonesia](canvas.id.md) · [हिन्दी](canvas.hi.md) · [日本語](canvas.ja.md) · [한국어](canvas.ko.md) · [العربية](canvas.ar.md) · [Українська](canvas.uk.md) · [简体中文](canvas.zh.md)

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas – quadros infinitos para desenhar, planejar e criar

O Canvas é o quadro branco e a superfície de design do HyperLevel: um quadro infinito por subconta onde pessoas
**e agentes de IA** desenham juntos – mapas mentais, fluxogramas, jornadas do cliente, wireframes, layouts de
posts sociais – ao lado de **cartões ao vivo do CRM** (contatos, negócios, tickets, relatórios, funis inteiros).
Pense no Excalidraw ou no Miro, mas integrado ao resto do HyperLevel: uma nota adesiva vira tarefa, uma automação
vira diagrama, um quadro vira página de funil, e o Claude, o ChatGPT ou o Agente HyperLevel podem desenhar no
mesmo quadro enquanto você acompanha.

Menu: **Canvas** (`/app/canvas`, área `canvas` nas permissões de membros). Sem serviço extra, sem pacote npm:
o editor é React + SVG, a cena é JSON puro e as exportações são renderizadas pelo próprio HyperLevel.

<a id="using-the-editor"></a>
## Usando o editor

| Para | Como |
| --- | --- |
| Navegar | A roda do mouse / dois dedos movem, `Ctrl` + roda ou pinça dá zoom, `Espaço` + arrastar (ou a ferramenta de mão) agarra o quadro, o minimapa salta, `⇧1` enquadra tudo, `⇧2` a seleção |
| Desenhar | Retângulo `R`, elipse `O`, losango `D`, linha `L`, seta `A`, caneta `P` (suavizada, sensível à pressão), texto `T` (ou clique duplo), nota adesiva `S`, moldura `F`, borracha `X` |
| Setas | Comece ou termine uma seta em uma forma e ela **gruda**: acompanha quando a forma se move. Reta, em cotovelo ou curva, com pontas e um rótulo (clique duplo) |
| Molduras / pranchetas | Predefinições Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. O que for solto dentro pertence à moldura e se move com ela |
| Inserir | Imagens (upload, arrastar e soltar, colar com `Ctrl V`, biblioteca de mídia, **Estúdio de IA**), ícones do conjunto de ícones do app, tabelas (cole do Excel), gráficos (barras, linhas, área, pizza, rosca), modelos, texto Mermaid, **cartões ao vivo do CRM** |
| Estilo | Cores, preenchimento, traço, opacidade, cantos, fonte, tamanho – e **Desenhado à mão**: as mesmas formas com aspecto de rascunho feito à mão |
| Selecionar | Clique, `⇧` clique, seleção por retângulo, laço (`Q` ou `Ctrl` + arrastar), `Ctrl A`; grupos são selecionados como um só |
| Organizar | Guias inteligentes e encaixe na grade, alinhar e distribuir, ordem de empilhamento (`[` `]`), agrupar `Ctrl G`, bloquear `Ctrl L`, ocultar, painel de camadas |
| Editar | Desfazer/refazer `Ctrl Z` / `Ctrl ⇧ Z`, copiar/colar (também entre quadros), duplicar `Ctrl D` ou `Alt` + arrastar, as setas do teclado deslocam |
| Comentar | `C` fixa um comentário em um elemento ou em um ponto; `@Nome` menciona um colega (push + notificação no app); resolva as discussões |
| Ajuda | `?` lista todos os atalhos. Os modos escuro e claro seguem o app; o editor funciona com toque e caneta (celulares, tablets, o app Android) |

<a id="templates"></a>
### Modelos

Mapa mental, fluxograma, jornada do cliente, plano de funil, processo de vendas, organograma, SWOT, kanban, kit de
wireframe e layouts de posts sociais – disponíveis ao criar um quadro, na barra de ferramentas e como `template` na
API / MCP. São elementos comuns: edite-os como qualquer coisa que você desenha.

<a id="boards-access-and-sharing"></a>
### Quadros, acesso e compartilhamento

* Um quadro pertence a uma subconta. Quem o cria é o **proprietário**; administradores da agência contam como proprietários em todo lugar.
* O **acesso da equipe** define o que todas as outras pessoas com a permissão `canvas` nessa subconta podem fazer:
  `edit` (editar), `view` (ver e comentar) ou `none` (privado). O proprietário pode dar a pessoas específicas outra função
  (*Compartilhar → Equipe*).
* **Link público** (*Compartilhar → Link público*): página somente leitura com zoom e movimento, sem login, que se atualiza
  sozinha. Os cartões do CRM não mostram dados ao vivo ali. Até 10 links por quadro, cada um revogável, com contador de visualizações.
* **Chaves de API e conexões MCP** agem em nome da subconta inteira (como qualquer outra API). Uma chave somente leitura
  não pode desenhar.
* **Versões:** o quadro se salva sozinho a cada 30 minutos enquanto é editado (as últimas 30 são mantidas), você pode
  salvar versões nomeadas e restaurar uma – o estado atual é salvo antes, nada se perde.

<a id="crm-on-the-board"></a>
## CRM no quadro

* **Cartões ao vivo** – `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (um relatório salvo como gráfico ou números) e `pipeline` (o funil inteiro com etapas e negócios). Eles mostram
  o registro **atual**, atualizam a cada minuto e o abrem com clique duplo. Cada cartão é lido com as permissões
  de quem o vê: um membro sem a área `helpdesk` vê um cartão de erro no lugar de um ticket, e registros
  de outras subcontas nunca aparecem. Links públicos e exportações de páginas compartilhadas nunca contêm dados ao vivo.
* **Para o Canvas:** as páginas de contato, empresa, ticket, funil e automação têm um botão *Para o Canvas* que coloca o
  registro como cartão ao vivo (uma automação como diagrama) em um quadro existente ou novo e abre o quadro ali mesmo.
* **Nota adesiva → tarefa ou negócio:** selecione notas (ou qualquer forma com texto) → *Como tarefa* / *Como negócio*. A
  primeira linha vira o título, um valor como “5.000 €” vira o valor do negócio. A nota é substituída por um cartão ao vivo
  do novo registro. Toda gravação passa pelo caminho normal (mesmas permissões, validação, registro de auditoria).
* **Automação → diagrama:** *⋯ → Automação como diagrama* desenha o gatilho, as etapas e as ramificações de uma automação
  como fluxograma; a moldura leva de volta à automação.
* **Fluxograma → rascunho de automação:** *⋯ → Fluxograma → Rascunho de automação* transforma um fluxograma em uma automação
  **rascunho** (início → gatilho, formas → etapas como e-mail, SMS, espera, tag, tarefa, losangos → se/senão). Nada
  roda até você revisar e ativar.
* **Molduras → páginas de funil:** *⋯ → Molduras → Páginas de funil* (ou *Como páginas de funil* no inspetor) cria
  uma página por moldura, da esquerda para a direita: texto grande ou em negrito vira título, os demais textos parágrafos, formas
  coloridas com texto botões, imagens continuam imagens.

<a id="output"></a>
## Saída

*Exportar* renderiza o quadro inteiro, a seleção ou uma moldura como **PNG** (1–4×, opcionalmente transparente ou
escuro), **SVG** (o texto continua texto) ou **PDF** (vetorial; uma página por moldura, se quiser). A partir daí:

* *Na Mediateca / usar …* guarda a imagem na biblioteca de mídia e a oferece como **rascunho de post social**
  (Planejador social), **rascunho de campanha de e-mail**, imagem de **página de funil** ou apenas um link.
* As mesmas exportações estão disponíveis para os agentes (`ghl_canvas_export`) e como links
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## IA

* **Pedir à IA para desenhar** (`K` no quadro, ou na visão geral dos quadros): descreva um fluxograma, mapa mental, organograma,
  diagrama ou wireframe em uma frase. O resultado é um desenho normal e editável (nós, setas conectadas,
  grupos como molduras) colocado em um ponto livre. Com uma seleção, o texto é usado como contexto.
* **Explicar seleção** – escreve um resumo curto da seleção como nota ao lado dela.
* **Transformar em tarefas** – deriva tarefas da seleção e as organiza como cartões de tarefa ao vivo.
* **Arrumar layout** – organiza as formas conectadas (árvore, fluxo ou grade) sem nenhuma chamada de IA.

Usa a conexão de IA da subconta (*Configurações → IA*, finalidade “Canvas”) e conta para o
limite mensal de IA. Sem uma conexão, os botões respondem com um erro claro; todo o resto funciona.

<a id="agents-and-mcp"></a>
## Agentes e MCP

Todo quadro é uma API, então os agentes trabalham nos mesmos objetos que as pessoas veem. As edições aparecem **ao vivo** para
todos que estão olhando, com um **cursor de agente identificado** (o nome da chave ou “Agente de IA (em nome de …)”).
Um clique em uma pessoa (ou agente) no cabeçalho **segue** essa pessoa: sua visão fica centralizada no cursor dela até você mover,
dar zoom ou apertar ✕. *A equipe está aqui → Mostrar cursores dos outros: Desligado* oculta os cursores dos outros e deixa de enviar o seu
([Colaboração ao vivo](collaboration.md)).

| Ferramenta | Faz |
| --- | --- |
| `ghl_canvas_list` | Quadros de uma subconta, com número de elementos, última alteração e quem está olhando |
| `ghl_canvas_create` | Novo quadro – vazio, a partir de um modelo, de Mermaid ou com elementos |
| `ghl_canvas_get` | Elementos como JSON, um **esboço em texto** (molduras, conteúdos, setas de → para) e/ou uma imagem SVG |
| `ghl_canvas_add_elements` | Muitos elementos de uma vez; as setas conectam por `from`/`to`; `ref` dá nomes, `at` posiciona ao lado de algo, `in` coloca em uma moldura, `layout` organiza |
| `ghl_canvas_update_elements` | Altera campos; `base_version` informa conflitos, `strict` recusa gravações desatualizadas |
| `ghl_canvas_delete_elements` | Exclui (as molduras levam o conteúdo junto) |
| `ghl_canvas_layout` | Layout automático: árvore, fluxo, mapa mental, radial, grade – para elementos existentes ou um grafo novo |
| `ghl_canvas_from_mermaid` | Fluxograma, mapa mental ou diagrama de sequência Mermaid como elementos editáveis |
| `ghl_canvas_export` | PNG / SVG / PDF na biblioteca de mídia, devolve a URL |
| `ghl_canvas_comment` | Comenta em um elemento ou ponto; `@Nome` notifica |

O **Agente HyperLevel** (Ctrl/⌘ + J) oferece essas ferramentas automaticamente (grupo “Canvas”); com um quadro aberto,
ele sabe qual é. Experimente: *“Desenhe a jornada do cliente do nosso curso online neste quadro”*, *“Crie uma tarefa para cada
nota aqui”*, *“Exporte a moldura ‘Mobile’ como PNG e faça dela um rascunho de post social”*.
Claude, ChatGPT e Codex usam as mesmas ferramentas via `/mcp`. Os resultados das ferramentas incluem um `link` para o quadro
(`/app/canvas/<id>?focus=<ids>` o abre com zoom no que acabou de ser desenhado).

<a id="the-scene-model"></a>
## O modelo de cena

Um quadro é uma lista plana de elementos com ids estáveis; as coordenadas são unidades do quadro (1 unidade = 1 px a 100 %),
`x`/`y` é o canto superior esquerdo, `y` cresce para baixo. JSON puro – é isso que a API guarda e os agentes leem.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Tipos: `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (caneta), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Campos comuns: `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, texto (`text fontSize font bold italic align valign
color`), estrutura (`groupIds frameId locked hidden name link meta`). Campos por tipo: `points`, `start`/`end`
(vínculos), `route`, `startHead`/`endHead` (linhas), `preset` (molduras), `src` (imagens: somente arquivos da
biblioteca de mídia), `icon`, `cells`/`header` (tabelas), `chart`, `card {kind,id}`. Todo campo é validado e limitado na
gravação; campos desconhecidos são descartados, `null` remove um campo opcional. O servidor atribui `version` e `seed`.

Limites: 5.000 elementos por quadro, 1.000 operações por requisição, 10.000 caracteres de texto, 4.000 pontos por
traço, 400 células de tabela, 200 valores de gráfico, 8 MB por imagem.

## API

Todas as rotas ficam na área `canvas`; `X-Location-Id` (ou `?locationId=`) seleciona a subconta como
em todo o resto. Detalhes do acesso: proprietário > editar > ver, veja acima.

| Método | Caminho | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Listar quadros (+ @menções não lidas) / criar (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Lista de modelos · comentários abertos que me mencionam · imagens da biblioteca de mídia |
| GET / PATCH / DELETE | `/api/canvas/:id` | Ler (`?outline=1&svg=1`) / renomear, configurações, `team_access` / excluir |
| POST | `/api/canvas/:id/duplicate` | Copiar um quadro |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` – versões dos elementos, mesclagem por campo, resultados por operação (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Criação amigável para agentes: `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Recuperar o que passou após uma reconexão |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE**: `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (o stream de uma pessoa termina com o login dela – saída, revogação, expiração – ou com o acesso dela ao quadro; o stream de uma chave ou conexão MCP termina quando a chave é excluída ou a conexão é encerrada). Quadro cheio (200 espectadores): 503 em vez de um stream |
| POST | `/api/canvas/:id/presence` | Cursor/seleção (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Inserir um modelo / texto Mermaid / layout automático |
| POST | `/api/canvas/:id/cards` | Resolver cartões ao vivo (`refs: [{kind,id}]`) com as permissões de quem chama |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Renderizar (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | Igual, salvo na biblioteca de mídia (devolve `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Enviar uma imagem (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 MB, conteúdo verificado) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Quem pode ver o quadro / definir a função de uma pessoa (proprietário) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Links públicos (proprietário) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versões |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Comentários com `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Notas → tarefas/negócios (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Automação → diagrama, fluxograma → rascunho de automação, molduras → páginas de funil |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Página pública somente leitura e seu JSON (sem login) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Para o app Android: quadros de todas as subcontas visíveis, renderizados como SVG |

**Concorrência:** todo elemento tem uma `version`. As alterações são mescladas por campo (vale a última gravação por campo),
`baseVersion` transforma uma disputa perdida em um resultado `conflict` com o elemento mesclado, `strict: true` faz o
servidor recusar gravações desatualizadas. Elementos excluídos deixam uma marca de remoção, de modo que uma atualização tardia não os ressuscita –
só um `add` (desfazer) o faz.

<a id="security"></a>
## Segurança

* O texto **nunca** é emitido como marcação: SVG e PDF são construídos apenas a partir de valores escapados; os links são limitados
  a `http(s)://` e `/app/…`; imagens somente da biblioteca de mídia (`/uploads/<file>`), os endpoints SVG
  enviam uma `Content-Security-Policy` estrita.
* Toda rota filtra pela subconta; quadros, comentários, links e versões de outras subcontas são
  invisíveis (parte dos testes de isolamento de tenants). Os cartões ao vivo usam as permissões de área de quem chama.
* Links públicos são tokens impossíveis de adivinhar (só o SHA-256 é guardado), revogáveis, somente leitura e ocultam dados ao vivo do
  CRM; a página não carrega recursos de terceiros e traz uma `Content-Security-Policy` estrita.
* Os agentes ficam presos à subconta e às permissões da chave ou do usuário; as alterações aparecem no registro de auditoria
  (`canvas.edit`, no máximo uma linha por pessoa e quadro a cada 10 minutos durante a edição).

<a id="phones-tablets-and-the-android-app"></a>
## Celulares, tablets e o app Android

O editor foi feito para toque e caneta: um dedo desenha (com uma ferramenta) ou move (com a ferramenta de seleção), dois
dedos movem e dão zoom, o toque longo abre o menu de contexto, os painéis viram bottom sheets e a barra de ferramentas uma
barra rolável. Dentro do app Android ele roda na WebView do app como o resto do app web (`/app/canvas`
abre ali). Para listas e prévias nativas, a API do app serve `GET /api/mobile/canvases` (todos os quadros das
subcontas visíveis, com `access`, `web_url`, `svg_url`) e `GET /api/mobile/canvases/:id/svg` (uma imagem renderizada
do quadro, `?theme=dark`, `?max=<px>`), usando o token do dispositivo e as permissões do usuário.
