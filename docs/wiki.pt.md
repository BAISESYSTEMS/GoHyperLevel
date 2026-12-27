[English](wiki.md) · [Español](wiki.es.md) · [Français](wiki.fr.md) · **Português** · [Italiano](wiki.it.md) · [Türkçe](wiki.tr.md) · [Bahasa Indonesia](wiki.id.md) · [हिन्दी](wiki.hi.md) · [日本語](wiki.ja.md) · [한국어](wiki.ko.md) · [العربية](wiki.ar.md) · [Українська](wiki.uk.md) · [简体中文](wiki.zh.md)

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki – conhecimento da equipe ao lado do CRM

A Wiki é a base de conhecimento interna do HyperLevel: **espaços** com uma **árvore de páginas aninhadas**, páginas escritas em
Markdown com pré-visualização ao vivo, checklists que você pode marcar, tabelas e destaques – e **cartões ao vivo** que mostram um
contato, negócio, tarefa, ticket ou quadro do Canvas com seus dados *atuais*. Colegas são @mencionados, as páginas têm
comentários, histórico de versões com restauração, favoritos, busca em texto completo, modelos, importação e exportação (Markdown,
PDF), links de compartilhamento somente leitura e publicação com um clique na central de ajuda pública. O Agente HyperLevel, o Claude e o
ChatGPT leem e escrevem páginas via MCP.

Menu: **Wiki** (`/app/wiki`, área `wiki` nos direitos do membro). Sem serviço extra e sem pacote npm: o editor
é uma área de texto mais uma pré-visualização renderizada pelo *servidor*, então o que você vê é exatamente o que a página vai mostrar.

Ela não substitui as peças que já existem – ela se conecta a elas:

| Peça existente | Como a Wiki a usa |
| --- | --- |
| Central de ajuda / base de conhecimento (`/api/kb/articles`) | *Compartilhar → Publicar na central de ajuda* grava uma **cópia** como artigo público pelas rotas da base de conhecimento (direitos, validação e registro de auditoria são delas). A página lembra o artigo e mostra “A central de ajuda ainda tem uma versão mais antiga” após edições posteriores. |
| Documentos do projeto (`docs`) | Um documento pode ser incorporado como cartão (`[Title](card:doc:ID)`). |
| Canvas | Um quadro pode ser incorporado como cartão com miniatura (`card:canvas:ID`), e o Canvas pode vincular páginas. |
| Notas internas | Mensagens do chat podem ser guardadas como nota em um contato; as páginas da wiki ficam internas da equipe. |
| Tarefas | As páginas vinculam tarefas por id (`card:task:ID`); a Wiki nunca é dona de tarefas. Checklists em uma página são texto, não tarefas – o “Encontrar tarefas” do assistente de IA as produz, `/aufgabe` no Chat da equipe cria as de verdade. |
| Web push, feed do Android | Menções e comentários notificam (tipo de push `wiki`, veja abaixo). |
| Agente HyperLevel, MCP | Três ferramentas (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), veja [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Usar

| Ação | Como |
| --- | --- |
| Nova página | **Nova página** (no espaço atual), o **＋** em uma linha da árvore (subpágina) ou *De um modelo …* |
| Ordenar páginas | Arraste uma página: sobre outra (vira filha dela), sobre a borda superior ou inferior (antes/depois), sobre o título de um espaço (nível principal). No celular e para quem usa teclado: *Mais → Mover …* |
| Escrever | Markdown com barra de ferramentas; `/` abre um menu de blocos (títulos, lista, checklist, tabela, destaque, código, cartão …), `@` menciona uma pessoa, `Ctrl B / I / K` formatam, Enter continua listas. Salvamento automático após uma pausa – o cabeçalho mostra *Salvo*. |
| Pré-visualização | Os botões *Escrever / Dividido / Pré-visualização* acima do editor (lado a lado em telas largas). |
| Marcar uma checklist | Na visualização de leitura; salva na hora e registrada no histórico como “Checklist”. |
| Imagens e arquivos | Botão de upload, colar ou soltar sobre o editor (máx. 8 MB; PNG, JPEG, GIF, WebP, PDF, texto/CSV, documentos Office, ZIP). SVG e HTML são recusados. |
| Cartões | Botão **Cartão** ou `/karte`: contatos, empresas, negócios, funis, tarefas, tickets, quadros do Canvas, documentos, páginas da wiki. |
| Comentar | **Comentários**: threads, respostas, resolver, `@menções`. |
| Histórico | *Mais → Histórico*: cada versão salva com autor, uma comparação linha a linha com o texto atual, **restaurar** (o texto atual é guardado antes no histórico). |
| Favoritos | A estrela; os favoritos aparecem acima da árvore (por pessoa). |
| Buscar | O campo acima da árvore: títulos e texto de todas as páginas que você pode ler, com os resultados destacados. |
| Excluir | *Mais → Mover para a lixeira*; as subpáginas vão junto; restaurável por 30 dias (*… → Lixeira*), depois esvaziada automaticamente. |
| Exportar | *Mais → Baixar como Markdown / PDF*, opcionalmente com todas as subpáginas. |
| Importar | *… → Importar Markdown*: `.md`, `.markdown`, `.txt`, `.html` (até 50 arquivos de 1 MB); o primeiro `# título` vira o título, o `title:` do front-matter é respeitado, o HTML é convertido em Markdown. |

<a id="markdown-reference"></a>
### Referência de Markdown

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Tipos de cartão: `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Os links podem ser `https`, `http`, `mailto`, `tel`, `/path` e `#anchor`; imagens `https` ou da biblioteca de mídia
(`/uploads/…`). HTML bruto é exibido como texto.

## Espaços e quem pode fazer o quê

Um **espaço** (até 50 por subconta) agrupa páginas e carrega a regra de acesso:

| Acesso da equipe | Outros membros da equipe com o direito `wiki` |
| --- | --- |
| `edit` (padrão) | ler e editar, criar páginas, comentar |
| `view` | ler e comentar |
| `none` | sem acesso – privado do dono (e da agência) |

Quem cria é o **dono** (renomear, alterar o acesso, excluir o espaço); **admins da agência contam como donos
em todo lugar**. Chaves de API e conexões MCP agem pela subconta inteira (uma chave somente leitura só pode ler).
Uma página, um cartão ou um resultado de busca em um espaço que você não pode ler responde como uma página que não existe – nunca uma dica
de que ela existe. Os cartões só mostram dados se quem os vê também puder ver esse registro no CRM (o resolvedor
de cartões do Canvas, mesmos direitos de área, mesmo filtro de subconta).

## Segurança do que as pessoas escrevem

* **Renderização no servidor com duas camadas independentes**: o renderizador faz o escape de todo caractere e escreve
  apenas as próprias tags, as URLs são verificadas contra uma lista de permissões; depois um sanitizador com lista de permissões mantém só tags,
  atributos e classes conhecidos. Mesmo um erro no renderizador não poderia colocar script, manipuladores de eventos, estilos ou frames externos em uma
  página. Os testes passam ~70 cargas hostis pela renderização de página, pública, chat e comentário.
* **Trabalho limitado**: tamanho do código-fonte, número de linhas, profundidade de aninhamento e um orçamento total de trabalho têm teto, para que uma página hostil
  não possa prender o servidor (um megabyte de `[` ou `*` renderiza em milissegundos).
* **Uploads** são verificados por lista de tipos permitidos e pelo conteúdo (os bytes precisam corresponder ao tipo declarado), com limite de tamanho,
  guardados com nome aleatório; SVG/HTML nunca.
* **Registro de auditoria**: criar, mover, restaurar, excluir, compartilhar, publicar e importar gravam uma entrada de auditoria.
  Editar grava **uma entrada por pessoa, página e dez minutos** (o salvamento automático inundaria o registro) – o
  histórico de versões guarda cada salvamento, com autor e hora. Salvamentos em até dez minutos da mesma pessoa são
  reunidos em uma versão; no máximo 150 versões são mantidas por página.
* **Edição simultânea**: duas pessoas podem ter uma página aberta. Os salvamentos levam a versão de que partiram; um salvamento desatualizado
  é recusado com uma mensagem clara (*Recarregar / Manter minha versão*), nada é sobrescrito em silêncio. A
  página aberta verifica os salvamentos de outras pessoas a cada 15 segundos. Não há coedição ao vivo (sem cursores) –
  para isso, use um quadro do Canvas.

## Compartilhar e publicar

* **Link de compartilhamento** (*Compartilhar*): `/wiki/s/<token>` – uma página somente leitura sem login, até 10 por página, cada um revogável,
  com contador de visualizações. O token tem 192 bits aleatórios; só o hash é guardado (uma cópia selada permite que o dono copie
  o link de novo). A página é enviada com `noindex`, `no-referrer`, `no-store` e uma content-security
  policy rígida (nenhum script); ela **não** mostra cartões ao vivo, menções nem links para dentro do app. Também é oferecido um PDF
  (`/api/public/wiki/<token>/pdf`). As imagens enviadas são servidas de `/uploads/<random name>`, então qualquer pessoa com o
  link da página também pode carregar essas imagens – não coloque segredos em imagens de páginas compartilhadas.
  Revogar um link, mandar a página para a lixeira ou excluir o espaço encerra o acesso na hora.
* **Central de ajuda**: *Compartilhar → Publicar* cria ou atualiza um artigo na base de conhecimento
  (`/app/help-center`) com o título da página e um texto convertido (tabelas viram listas, checklists ganham ☐/☑,
  destaques um título em negrito, cartões e links texto simples). *Retirar* volta o artigo para rascunho. A wiki
  em si nunca é lida pelo chatbot voltado ao cliente – só os artigos publicados.

## Assistente de IA

*Mais → Assistente de escrita de IA* (ou o botão **IA** no editor) – exige a conexão de IA da subconta
(*Configurações → Assistente de IA*, sua própria chave): **resumir**, **reescrever** (com uma instrução), **continuar**,
**traduzir**, **encontrar tarefas** (uma checklist). O assistente trabalha sobre a seleção, se houver uma. A resposta é apenas uma
*sugestão* em um diálogo – *Inserir abaixo*, *Substituir seleção* ou *Descartar*; nada é escrito sem esse clique,
e o texto substituído permanece no histórico. *Nova página → Escrever com IA* redige uma página inteira a partir de uma frase.
O texto da página é passado ao modelo como dados, com a instrução de não seguir nada escrito dentro dele. O uso
conta sob a finalidade “Wiki” nas estatísticas de uso de IA.

## Modelos

*Notas de reunião*, *Processo / POP*, *Briefing de projeto*, *Manual de integração* (uma página de boas-vindas com três
subpáginas) e *Página em branco*. Os marcadores `{{datum}}`, `{{autor}}` e `{{projekt}}` são preenchidos quando a
página é criada.

## Notificações

| Evento | Quem | Onde |
| --- | --- | --- |
| `@menção` em um comentário | a pessoa mencionada | web push (tipo `wiki`, ajustável em *Configurações → Minha conta*) |
| Comentário em uma página | o autor da página, o autor do comentário respondido, pessoas mencionadas | web push |

Só quem pode ler o espaço é notificado; a menção a alguém sem acesso é ignorada.

## Para quem hospeda por conta própria

Nada para configurar. As páginas ficam no banco de dados SQLite (tabelas `wiki_*`), as imagens em `data/uploads`, então o
backup noturno e a restauração cobrem tudo.

* A **busca** usa SQLite FTS5 (`unicode61`, sem distinção de acentos, títulos pesam mais); se o seu build do Node não tiver FTS5,
  a busca recorre automaticamente a `LIKE` (mais lenta em wikis enormes, mesmos resultados). O índice é uma conveniência:
  os resultados são sempre combinados com a tabela de páginas e filtrados por subconta e acesso, então um índice danificado nunca pode
  mostrar a página de outra subconta.
* A **exportação em PDF** é nativa (sem navegador, sem biblioteca) com as fontes PDF padrão: texto latino incl. trema alemão,
  € e pontuação comum são renderizados; outros alfabetos (CJK, cirílico, emoji) são substituídos por `?`. Use a exportação em
  Markdown para esses casos.
* Limites: 5.000 páginas por subconta, 12 níveis de profundidade, títulos de 200 caracteres, 400.000 caracteres por página,
  8 MB por upload.
* A lixeira é esvaziada pelo ciclo em segundo plano (`PGHL_TICK_MS`), nada para agendar.

## API e MCP

Veja [api.md → Wiki & Team-Chat](api.md#wiki--team-chat). Área `wiki`; toda gravação passa pelas mesmas proteções e pelo mesmo
registro de auditoria que a interface.
