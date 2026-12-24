[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · [Français](reports.fr.md) · **Português** · [Italiano](reports.it.md) · [Türkçe](reports.tr.md) · [Bahasa Indonesia](reports.id.md) · [हिन्दी](reports.hi.md) · [日本語](reports.ja.md) · [한국어](reports.ko.md) · [العربية](reports.ar.md) · [Українська](reports.uk.md) · [简体中文](reports.zh.md)

<a id="reports--dashboards"></a>
# Relatórios e painéis

Suas próprias análises em todas as áreas – como os relatórios do HubSpot: relatórios montados livremente, vários painéis com uma grade que você pode arrastar e redimensionar, modelos, compartilhamento, modo TV e e-mails periódicos. Menu **Relatórios** (logo abaixo de *Painel*; a partir do painel também por **Painéis personalizados**). Não precisa de credenciais nem de pacote extra – o app desenha todos os gráficos por conta própria.

<a id="creating-a-report"></a>
## Criar um relatório

**Relatórios → Criar relatório** (ou **+ Relatório**). Você configura à esquerda, e a prévia à direita mostra o resultado na hora.

1. Escolha a **fonte de dados** (veja a tabela abaixo).
2. **Tipo de gráfico**: Número (com comparação com o período anterior), Linha, Área, Colunas, Empilhado, Barras, Pizza, Rosca, Funil (p. ex. etapas do funil), Mapa de calor (p. ex. dia da semana × hora do dia), Tabela (ordenável ao clicar na coluna). Ao trocar, o construtor define os agrupamentos adequados (Linha → por data, Mapa de calor → dia da semana e hora, Funil → etapa).
3. **Medidas** (até 6): Contagem, medidas calculadas da fonte (taxa de ganho, previsão de faturamento ponderada, MRR, taxa de não comparecimento …), soma/méd./mín./máx. de campos numéricos, “Contagem de únicos”. Os gráficos mostram a primeira medida (ou todas com a mesma unidade), a tabela mostra todas.
4. **Agrupar por** (até 2): qualquer campo; campos de data por dia, semana, mês, trimestre, ano, dia da semana ou hora do dia – sempre no fuso horário da subconta. Dias/semanas vazios aparecem como 0. Com dois agrupamentos, o segundo vira a série (empilhada); mais de 8 séries são reunidas em “Outros”.
5. **Filtros** (até 20): é / não é / é um de / contém / começa com / está vazio; para números maior/menor/entre; para datas no período (p. ex. “Últimos 30 dias”) / antes / depois; sim/não; “tem a tag”.
6. **Período**: qual campo de data (p. ex. *Criado em*, *Ganho em*, *Pago em*) e qual período: Hoje, Ontem, Esta semana/Semana passada, Últimos 7/30/90/365 dias, Este mês/Mês passado, Este trimestre/Trimestre passado, Este ano/Ano passado, Últimos 12 meses, Todo o período, ou de–até. **Comparar com o período anterior** coloca o período anterior ao lado de cada valor; “Este mês” (até hoje) é comparado com os mesmos dias do mês anterior, “Últimos 30 dias” com os 30 dias anteriores. **Manter este período no painel** deixa o relatório independente do período do painel (p. ex. “Valor do funil em aberto” sobre todos os dados).
7. **Subcontas**: “Somente esta subconta” ou “Todas as minhas subcontas (agência)” (visão da agência; toda fonte tem para isso o grupo *Subconta*).
8. **No máximo (top N)**: apenas os N maiores grupos.

No alto: alterne entre **Tabela/Gráfico**, **CSV** (para Excel: ponto e vírgula, vírgula decimal), **Ir para o painel** (existente ou novo), **Salvar na biblioteca** (nome, descrição, visível só para mim / equipe desta subconta / todos os administradores). Os relatórios salvos ficam em **Biblioteca**; relatórios de outras pessoas podem ser salvos como cópia.

<a id="data-sources"></a>
### Fontes de dados

| Fonte | Conteúdo | Exemplos |
| --- | --- | --- |
| Contatos | Origem, Responsável, Cidade, Tags, “Tem oportunidade”, “É cliente”, primeira/última origem (atribuição) | Leads por origem, lead → negócio |
| Oportunidades | Funil, Etapa, Status, Valor, Moeda, Valor ponderado, Probabilidade, Motivo da perda, Fechamento previsto (também “atrasado”), Criado/Ganho/Perdido/Fechado em, Dias até o fechamento, campos do contato | Valor do funil por etapa, taxa de ganho, previsão de faturamento (também por mês de fechamento), motivos de perda, velocidade dos negócios |
| Tarefas | Responsável, aberta/concluída, atrasada, vencimento/concluída em | Tarefas por usuário, taxa de conclusão |
| Compromissos | Calendário, Status, Origem, Duração, Antecedência | Taxa de não comparecimento, taxa de comparecimento, taxa de cancelamento |
| Mensagens | Canal, Direção, Status, Enviada por, aberta/clicada (somente pessoas), aberta por máquinas | Mensagens por canal, taxa de abertura |
| Conversas | não lida, com estrela, iniciada em | novas conversas por semana |
| Chamadas | Direção, Status, atendida, Membro da equipe, Duração | Chamadas por usuário, taxa de atendimento, minutos de chamada |
| Faturas e pagamentos | Tipo, Status, atrasada (a partir do dia seguinte ao vencimento, no fuso horário da subconta), Fatura de assinatura, bruto/líquido/imposto, cliente | faturamento pago, valores em aberto/atrasados |
| Faturamento por produto | Linhas de fatura com quantidade e faturamento líquido | Faturamento por produto |
| Assinaturas (MRR) | faturas recorrentes convertidas para mês | MRR, ARR, MRR por intervalo |
| Campanhas | Destinatários por campanha | enviados, taxa de abertura/clique (somente pessoas; Apple Mail, proxies e scanners são listados separadamente como “Aberto/Clicado por máquinas” – [docs/email-tracking.md](email-tracking.md)) |
| Envios de formulário | Formulário, campos do contato | Envios, conversão em negócio/cliente |
| Atribuição (pontos de contato) | Pontos de contato por tipo, canal, origem, mídia, campanha, funil | visitantes únicos por canal |
| Comissões de afiliados | Parceiro, programa, status, valor | Comissão por parceiro |
| Matrículas em cursos | Curso, status, iniciado/concluído | Taxa de conclusão |

Além disso há “Empresas”, uma fonte para cada objeto personalizado com suas propriedades e “Pontuações de lead” ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). Outros módulos (p. ex. tickets) podem registrar fontes próprias, veja [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Campos personalizados de contato

Os campos personalizados dos contatos (*Configurações → Campos personalizados*) ficam disponíveis na fonte **Contatos** em **Campos personalizados**: **campos numéricos** como medida (soma, méd., mín., máx. – p. ex. “Soma do orçamento por pacote”, também como bloco do painel), campos de **escolha**, **sim/não**, **data** e texto para agrupar e filtrar. Cada campo vale apenas nas subcontas em que foi criado; campos novos ou alterados ficam disponíveis imediatamente. Detalhes técnicos: `server/modules/report-custom-fields.ts` (estende a fonte `contacts` em `app.services.reportSources`, chave do campo `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilidade da etapa (previsão ponderada)

**Oportunidades → Editar funil**: à direita de cada etapa, a probabilidade em % de um negócio ser ganho ali. Vazio = automático pela posição (com 4 etapas 20/40/60/80%). Negócios ganhos contam como 100%, perdidos como 0%. A **previsão de faturamento (ponderada)** é a soma de valor × probabilidade de todos os negócios em aberto. A partir de agora o app registra a data de ganho e de perda quando o status muda; negócios mais antigos usam a última alteração.

<a id="expected-close-loss-reason-and-currency"></a>
### Fechamento previsto, motivo da perda e moeda

Todo negócio tem uma **data de fechamento prevista** opcional, uma **moeda** (padrão EUR) e – quando é definido como “Perdido” – um **motivo da perda**. A data alimenta a previsão por mês (painel de Vendas: *Previsão por mês de fechamento previsto*, modelo de Living Boards `forecast_by_close_month`); o filtro *Fechamento atrasado* mostra negócios em aberto cuja data já passou. Você escolhe os motivos na lista do funil (**Oportunidades → Editar funil → Motivos da perda**, um motivo por linha; vazio = lista padrão) ou escreve o seu. *Negócios perdidos por motivo* (painel de Vendas, modelo de quadro `lost_reasons`) agrupa por `lost_reason` com contagem e `calc:lost_value`. Valores em moedas diferentes **não são convertidos**: os totais no kanban aparecem lado a lado por moeda, e nos relatórios o agrupamento `currency` as separa.

O motivo da perda é **obrigatório** ao mudar para “Perdido” – na interface, pela API (`lost_reason`), pelo MCP (`ghl_update_opportunity`), pelo hook REST `move_stage` e pelo app para celular. As etapas de automação têm um campo “Motivo da perda”; se ficar vazio, entra “Por automação” (app para celular sem preenchimento: “Pelo app”). Voltar para Aberto apaga o motivo; negócios perdidos antes desta atualização continuam editáveis sem motivo.

<a id="dashboards"></a>
## Painéis

**Relatórios → Dashboards** mostra seu painel padrão (ou o primeiro); no canto superior esquerdo você alterna entre todos os painéis que pode ver.

- **Linha de filtros**: período (vale para todos os widgets sem período fixo), subconta ou todas, Atualização automática (1/5/15/60 minutos), *Com período anterior*, recarregar.
- **Edição**: arraste os widgets pela alça, redimensione no canto inferior direito (grade de 12 colunas, os outros se ajustam), altere o título diretamente, ✕ remove. Pelo teclado: foque a alça, mova com as setas, redimensione com Shift. **+ Widget** busca um relatório salvo ou abre o construtor; o lápis em um widget o edita no construtor (**Atualizar widget**).
- **Compartilhamento**: só eu, equipe desta subconta ou todos os administradores. Painéis compartilhados são somente leitura para os outros, e cada pessoa vê **apenas números das subcontas e áreas a que ela mesma tem acesso**. Aqui também fica **Como meu painel padrão**.
- **Modo TV**: tela cheia para o monitor do escritório, atualiza pelo menos a cada minuto; Esc ou ✕ encerra.
- No celular, os widgets ficam empilhados.

<a id="templates"></a>
### Modelos

**Relatórios → Modelos → Painel a partir de modelo** cria com um clique:

- **Vendas**: valor do funil em aberto, previsão de faturamento ponderada, taxa de ganho, velocidade dos negócios, valor do funil por etapa (funil), previsão por etapa, faturamento ganho por mês, negócios por responsável.
- **Marketing**: novos leads, lead → negócio, envios de formulário, taxa de abertura, leads por origem, leads por semana, desempenho das campanhas, conversão dos formulários.
- **Faturamento**: MRR, faturamento pago, faturas em aberto e atrasadas, faturamento por mês e produto, faturas em aberto por cliente, MRR por intervalo.
- **Atividade**: chamadas, mensagens enviadas, tarefas concluídas, taxa de atendimento, chamadas/mensagens/tarefas por usuário, mapa de calor das mensagens recebidas.
- **Compromissos**: compromissos, taxa de não comparecimento, de comparecimento e de cancelamento, compromissos por calendário e por semana, taxa de não comparecimento por calendário, mapa de calor.

<a id="schedules-report-by-e-mail"></a>
## Agendamentos (relatório por e-mail)

Em um painel, **Por e-mail**: diariamente, semanalmente (dia da semana) ou mensalmente (dia 1–28) no horário escolhido, para até 20 endereços. O e-mail contém as medidas com a variação em relação ao período anterior e cada gráfico como tabela com barras (sem imagens, legível em qualquer programa de e-mail) mais um link para o painel. Período padrão: ontem / semana passada / mês passado. É enviado pelo envio de e-mail da subconta (**Configurações → E-mail**, SMTP); sem SMTP ele só é registrado no log. Os números são calculados com as permissões de quem criou o agendamento. **Relatórios → Agendamentos**: prévia, enviar agora, editar, pausar, excluir; o resultado do último envio também aparece ali.

<a id="security--limits"></a>
## Segurança e limites

- Toda consulta é restrita às subcontas do usuário (administradores: todas, logins de cliente: as próprias, chaves de API de uma subconta: somente aquela); logins de cliente precisam da permissão *Painel* e da permissão da respectiva área (p. ex. *Faturas e produtos* para fontes de faturamento).
- Planos SaaS: áreas que o plano de uma subconta não inclui também ficam de fora dos relatórios dela.
- Todos os valores são passados ao banco de dados como parâmetros, nomes de campo apenas da lista fixa da fonte. No máximo 1000 grupos por relatório, e uma consulta é interrompida após 8 segundos (“Reduza o período ou o filtro”).

<a id="api--mcp"></a>
## API e MCP

REST em `/api/reports/*` (veja [api.md](api.md)), ferramentas MCP `ghl_run_report` (relatório livre: fonte, medidas, agrupamentos, filtros, período, comparação, visão da agência), `ghl_list_dashboards` e `ghl_get_dashboard` (todos os widgets com números, opcionalmente outro período).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
