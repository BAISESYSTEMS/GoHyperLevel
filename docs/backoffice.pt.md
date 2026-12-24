[English](backoffice.md) · [Español](backoffice.es.md) · [Français](backoffice.fr.md) · **Português** · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back-Office: contabilidade (light), estoque e RH

Três áreas no mesmo sistema do CRM, para pequenas empresas alemãs: **Contabilidade** (Buchhaltung light, preparação para o consultor tributário (Steuerberater)), **Estoque e compras** (estoque e suprimentos) e **Pessoal** (noções básicas de RH). Grupo de menu **Back-Office**; cada área tem sua própria permissão (`accounting`, `inventory`, `personal`) e, no modo SaaS, precisa fazer parte do plano.

> **Aviso legal – leia com atenção.**
> A contabilidade é uma **„Buchhaltung light, Vorbereitung für den Steuerberater“** (contabilidade light, preparação para o consultor tributário). Ela **não é um software de contabilidade certificado**, **não possui certificação GoBD**, **não constitui consultoria tributária** e **não transmite nada à autoridade fiscal** (sem ELSTER). Ela segue os princípios GoBD onde isso é viável (veja a tabela abaixo), mas se um processo de lançamento está em conformidade com a GoBD é decidido pela forma como a empresa o utiliza, pela sua documentação de procedimentos e pelo seu consultor tributário (Steuerberater) – não por este software. Todo relatório e toda exportação destinam-se a ser verificados e finalizados com o consultor tributário. Os valores estão em EUR (o campo de moeda é mantido nos dados). O mesmo aviso aparece no topo da tela de contabilidade, nos relatórios e na resposta de status (`disclaimer`).

Conteúdo: [Permissões](#permissions-and-who-sees-what) · [Contabilidade](#1-bookkeeping-light) · [Estoque](#2-stock-and-purchasing) · [RH](#3-hr-basics) · [Agentes, workflows, API](#agents-workflows-and-api) · [Pontos de integração para outros módulos](#hooks-for-other-modules) · [Auto-hospedagem](#self-hosting-checklist) · [Não incluído](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Permissões e quem vê o quê

| Área | Libera | Observações |
| --- | --- | --- |
| `accounting` – Contabilidade (Comprovantes, Lançamentos, Relatórios) | `/api/accounting/*` | Membros precisam da caixa marcada; administradores da agência sempre a têm. |
| `inventory` – Estoque e compras | `/api/inventory/*` | |
| `personal` – Pessoal (Colaboradores, Ausências) | `/api/hr/*` | **Precisa ser concedida explicitamente.** Um acesso com "todas as áreas" (o padrão dos acessos de cliente) *não* recebe o RH – os dados de RH são sensíveis demais para um padrão. Administradores da agência sempre a têm. |

O RH tem uma segunda barreira para os **campos sensíveis** (salário, IBAN, número de identificação fiscal, número da previdência social, classe de imposto, plano de saúde, data de nascimento) e para documentos marcados como "sensíveis": somente administradores da agência e as pessoas que o RH lista em *Pessoal → Configurações → Acesso a dados sensíveis*, somente em uma sessão de navegador (nunca com chaves de API, MCP, tokens móveis), e toda leitura e alteração é registrada no log de auditoria (quem, qual pessoa – nunca os valores). Todos os demais – inclusive funcionários do RH que não estão nessa lista – veem os dados contratuais, mas não esses campos.

Cada acesso vê **apenas o próprio registro** em *Pessoal → Minha área* (`/api/me/hr/*`): dados contratuais (sem notas internas), saldo de férias, as próprias ausências, documentos que o RH compartilhou com a pessoa, suas checklists e – se ela gerencia pessoas – as solicitações da sua equipe. O calendário da equipe exige um registro de colaborador (ou direitos de RH/gestor), porque mostra os nomes dos colegas.

<a id="1-bookkeeping-light"></a>
## 1. Contabilidade light

<a id="what-is-implemented-against-the-gobd-principles"></a>
### O que está implementado em relação aos princípios GoBD

| Princípio | No sistema | Não coberto |
| --- | --- | --- |
| Lançamentos não podem ser alterados nem excluídos (Unveränderbarkeit) | Lançamentos registrados e suas linhas são imutáveis no nível do banco de dados (triggers SQLite recusam `UPDATE`/`DELETE`). Uma correção é um **lançamento de estorno (Storno)** que inverte débito e crédito e referencia o original; o original permanece. Os lançamentos carregam um hash SHA-256 encadeado ao lançamento anterior (`GET /api/accounting/verify` recalcula a cadeia e informa a primeira quebra). | Qualquer pessoa com acesso direto ao arquivo do banco de dados ainda pode substituir o arquivo inteiro – isso é uma questão de hospedagem (backups, controle de acesso), não algo que um software dentro do arquivo possa resolver. |
| Rastreabilidade (Nachvollziehbarkeit) | Todo lançamento tem um número sequencial, data, histórico, origem (fatura, pagamento, comprovante, banco, Stripe, manual), o usuário e um link para o documento. A **trilha de auditoria** contábil (`acc_audit`, somente acréscimo, nunca expurgada) registra quem fez o quê e quando. | A documentação de procedimentos (Verfahrensdokumentation) é da própria empresa. |
| Integridade e ordem | Números sequenciais sem lacunas; o diário pode ser exportado em CSV. | |
| Arquivo de comprovantes (Belegarchiv) | Os comprovantes são arquivados no momento em que chegam (upload, foto do celular, e-mail encaminhado) com seu **hash SHA-256**, gravados uma única vez, nunca sobrescritos nem excluídos. `GET /api/accounting/documents/:id/verify` recalcula o hash do arquivo no disco. Duplicatas exatas (mesmo hash) são reconhecidas. | Os prazos de guarda e a exclusão após eles não são automatizados. A exclusão de um *contato* por proteção de dados remove apenas o vínculo com o contato; os lançamentos permanecem (dever de guarda). |
| Fechamento de um período (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` bloqueia todos os meses até esse mês, inclusive. Um bloqueio **não pode ser desfeito**; nenhum lançamento (nem mesmo um estorno) é aceito em um mês bloqueado – as correções vão para o período corrente. | |
| Tempestividade | A data de lançamento dos lançamentos automáticos segue o documento (data da fatura, data do pagamento, data bancária); o sistema registra quando eles foram feitos. | |

<a id="set-up"></a>
### Configuração

*Contabilidade → Configurações* (ou `POST /api/accounting/setup {standard: "skr03"|"skr04"}`): o plano de contas (SKR03 ou SKR04, uma seleção prática de cerca de 150 contas, ampliável), o **mapeamento** das funções de que os lançamentos automáticos precisam (banco, contas a receber, contas a pagar, receita 19/7/0 %, contas de IVA, conta transitória Stripe, tarifas Stripe, …), se a empresa aplica o IVA normal ou o regime de pequenas empresas (§ 19 UStG), a **tributação Soll ou Ist** (IVA pela data da fatura ou pelo recebimento), o primeiro mês do exercício fiscal e os números DATEV (número do consultor e do cliente, comprimento das contas). Nada é lançado antes de a área ter sido configurada para a subconta.

<a id="receipts-inbox-belege"></a>
### Caixa de entrada de comprovantes (Belege)

1. **Receber um comprovante:** upload (PDF, PNG/JPEG/WebP/HEIC, faturas XML; 8 MB), foto do celular pela API móvel, ou **encaminhamento por e-mail** – um serviço de encaminhamento de e-mail (Cloudflare Email Workers, Make, Zapier, n8n …) envia os anexos como JSON para `POST /hooks/<sub-account>/receipts?key=…`. A chave é exibida em *Configurações → Caixa postal de comprovantes* e pode ser renovada; ela é armazenada selada. Uma lista de remetentes permitidos pode restringir quem pode enviar.
2. **Ler o comprovante:**
   - **XRechnung / ZUGFeRD (CII) / UBL** são lidos *exatamente* a partir do XML (também do XML embutido em um PDF ZUGFeRD) – fornecedor, número, data, líquido/IVA/bruto por alíquota, vencimento, IBAN – com um pequeno parser XML seguro (sem entidades, sem referências externas).
   - Caso contrário, a **IA** lê PDFs e fotos se a subconta tiver uma conexão de IA cujo modelo suporte visão (*Configurações → IA*, Anthropic ou OpenAI). O resultado é tratado como **dado não confiável**: cada campo é validado (datas, valores, alíquotas 0/7/19, líquido + IVA = bruto), valores implausíveis são descartados, e o comprovante sempre aguarda em *Revisão* por uma pessoa.
   - Sem uma conexão com suporte a visão, os campos são preenchidos **à mão**; nada mais muda.
   - O sistema sugere a **conta de despesa** a partir do fornecedor (aprendida de comprovantes anteriores do mesmo fornecedor) ou de palavras-chave (combustível, software, telefone, viagem …).
3. **Conferir e lançar:** fornecedor, data, valores por alíquota de IVA, conta, pago ou em aberto (conta a pagar). O lançamento cria o registro (despesa, IVA a recuperar, banco ou conta a pagar) vinculado ao documento arquivado. Compras com inversão do sujeito passivo (§ 13b) usam o código `rc19` (o valor é líquido; o sistema lança o imposto autoliquidado e o IVA a recuperar correspondente).

<a id="tax-codes"></a>
### Códigos de imposto

| Código | Significado | Declaração de IVA (Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Receita com IVA de 19 % / 7 % | 81 / 86 (base) | 3 / 2 |
| `ust0` | Receita isenta | – | – |
| `ust_ig` | Fornecimento intracomunitário (isento) | 41 | – |
| `ust_export` | Exportação (isenta) | 43 | – |
| `ust_rc` | Inversão do sujeito passivo, o destinatário deve o imposto | 21 | – |
| `kl` | Pequena empresa (§ 19), sem IVA | – | – |
| `vst19` / `vst7` | IVA a recuperar 19 % / 7 % | 66 | 9 / 8 |
| `vst0` | Despesa sem IVA a recuperar | – | – |
| `rc19` | Compra § 13b, 19 % autoliquidado | 46 / 47 (base / imposto), IVA a recuperar 67 | 94 |

Um lançamento tem uma conta de débito, uma conta de crédito, um valor (bruto; para `rc19` o líquido), um código de imposto e se desdobra em **linhas balanceadas** (a soma dos débitos é igual à soma dos créditos, sempre, por lançamento – verificado no código e novamente antes do commit). O arredondamento é para centavos inteiros, com a metade arredondada para longe do zero.

<a id="auto-posting"></a>
### Lançamento automático

Com *Configurações → Lançamento automático* ativado (cada parte separadamente), o HyperLevel lança por conta própria:

- **Faturas** quando são emitidas (enviadas / em aberto): conta a receber contra receita e IVA devido por alíquota (19/7/0 %); faturas de pequena empresa sem IVA; faturas com inversão do sujeito passivo, intracomunitárias, de exportação e isentas em suas próprias contas de receita (conforme o tratamento tributário da fatura). Somente faturas finalizadas – rascunhos nunca são lançados. Uma fatura cancelada é estornada por sua **fatura de cancelamento (Stornorechnung)**, e uma **nota de crédito (Gutschrift)** é lançada de forma invertida com o número original como referência; em uma fatura final, as faturas parciais deduzidas são subtraídas ([invoicing.md](invoicing.md)).
- **Pagamentos** (marcados como pagos, pagamentos parciais, checkout Stripe) na data do pagamento: banco (ou conta transitória Stripe) contra a conta a receber. O lançamento é idempotente: cada origem tem uma chave (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …), de modo que uma nova tentativa ou um segundo início nunca lança duas vezes, e o saldo é conferido com o razão.
- **Stripe:** pagamentos com cartão vão para uma **conta transitória** (1360 / 1460); um repasse lança transitória → banco e as tarifas (lidas das balance transactions) na conta de tarifas; reembolsos são lançados de volta. Isso exige o webhook Stripe do módulo Stripe (`payout.paid`, `charge.refunded` …) – nenhuma credencial extra.
- Uma rotina periódica em segundo plano é a rede de segurança para qualquer coisa perdida enquanto o servidor estava desligado.
- **Convivência com o Norman:** faturas que foram vinculadas ao Norman (o selo na lista de faturas) são lançadas pelo lado do Norman, se você usar os dois. Ative *Ignorar faturas vinculadas ao Norman* (`autopost.skip_linked`) para que não sejam lançadas duas vezes aqui.

`POST /api/accounting/autopost/run` executa a recuperação manualmente.

<a id="bank-import-and-matching"></a>
### Importação bancária e conciliação

*Banco → Importar*: **CSV** (as exportações habituais dos bancos alemães: detecção do cabeçalho, separadores `;` ou `,`, formatos de data e valor com vírgula decimal, colunas de débito/crédito ou valores com sinal, UTF-8 e Windows-1252) e **CAMT.053** (XML, extrato bank-to-customer). Cada linha recebe uma chave de deduplicação (data, valor, histórico, contraparte), de modo que importar o mesmo arquivo novamente não acrescenta nada.

*Banco → Conectar conta bancária* (sincronização bancária): as transações lançadas de uma conta empresarial chegam sozinhas por meio do **Enable Banking** – um provedor de acesso PSD2 licenciado que alcança quase todos os bancos e Sparkassen alemães. Somente leitura: saldos e transações lançadas, nenhum pagamento. A agência registra uma aplicação Enable Banking uma única vez (*Acesso da agência*: ID da aplicação + chave privada RSA, armazenada selada; a URL de redirecionamento `…/oauth/bank/enablebanking/callback` é cadastrada no Enable Banking). Uma pessoa com a permissão "Configurações" então escolhe o banco, faz login no próprio banco (o HyperLevel nunca vê a senha bancária) e o consentimento dura até 180 dias – o cartão avisa 14 dias antes do fim e oferece "Reconectar". A primeira sincronização começa no dia seguinte à última linha já importada de um arquivo de extrato dessa conta (senão, 90 dias para trás), de modo que importações de arquivo e a sincronização não se sobrepõem; linhas que trazem a referência própria do banco são indexadas por IBAN + referência. Depois, uma tarefa em segundo plano lê cada conexão a cada 8 horas, aproximadamente (os bancos permitem quatro leituras não assistidas por dia segundo a PSD2); "Buscar agora" envia o IP e o navegador da pessoa, o que a torna uma leitura com o titular da conta presente. Novas linhas são conciliadas de imediato com faturas e comprovantes em aberto; transações pendentes (ainda não lançadas) são ignoradas. "Desconectar" encerra o consentimento no banco; as linhas já buscadas permanecem. Servidor: `server/services/bank-sync.ts` (cliente, mapeamento), `server/modules/accounting-bank-sync.ts` (rotas, tarefa).

A conciliação propõe, para cada linha, faturas em aberto (dinheiro entrando) ou comprovantes em aberto (dinheiro saindo) com uma pontuação calculada a partir do número da fatura no histórico (60), do valor (35) e do nome da contraparte (15); a partir de 50 pontos é um candidato, e um único candidato claro é pré-selecionado. **Nada é lançado sem um clique** (*Confirmar*): confirmar lança o pagamento na **data bancária** (pagamentos parciais permitidos), `book` lança uma linha em uma conta de sua escolha (tarifas, juros, particular), `ignore` a oculta. Tudo isso pode ser redefinido até o período ser bloqueado.

<a id="reports"></a>
### Relatórios

Todos os relatórios são calculados a partir do razão e são prévias para o consultor tributário.

- **EÜR** (regime de caixa, por entradas/saídas): receitas e despesas operacionais por grupo, IVA cobrado e pago, IVA pago à autoridade fiscal, depreciação de ativos mostrada como compras de ativos, lucro. Operações a prazo contam quando a liquidação é lançada (proporcionalmente para pagamentos parciais); o imposto com inversão do sujeito passivo se anula.
- **SuSa** (Summen- und Saldenliste, balancete) e **BWA** por grupos; contas patrimoniais são transportadas de um ano para o outro, contas de resultado são zeradas com o exercício fiscal.
- **USt-Voranmeldung** (declaração antecipada de IVA): os campos **81, 86, 41, 43, 21, 46/47, 66, 67** e o valor a pagar, para um mês, trimestre ou ano, pela data da fatura (Soll) ou pelo recebimento (Ist). *Somente preparação – sem ELSTER.*
- **Itens em aberto** (contas a receber e a pagar) com idade e dias de atraso, em uma data de referência.
- **Diário** em CSV (ponto e vírgula, UTF-8 com BOM, fórmulas neutralizadas).

<a id="datev-export-buchungsstapel-extf"></a>
### Exportação DATEV (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` mostra o que seria exportado; `GET /api/accounting/datev/export?from=&to=` baixa o arquivo. Formato, para que seu consultor saiba o que esperar:

- **EXTF**, versão de cabeçalho **700**, categoria de dados **21** (Buchungsstapel), versão de formato **13**; a linha de cabeçalho tem 31 campos (nome do formato, número do consultor e do cliente, início do exercício fiscal, comprimento das contas, período, nome, moeda EUR …), a segunda linha os **125 títulos de colunas** dessa versão, depois uma linha por lançamento.
- **Codificação: Windows-1252** (o "ANSI" da DATEV), sem byte-order mark, finais de linha **CR LF**, `;` como separador, texto entre aspas duplas (aspas duplicadas), valores com vírgula decimal e sem separador de milhar. Caracteres que não existem no Windows-1252 são substituídos por `?`.
- Colunas usadas: *Umsatz* (bruto), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (número do documento, restrito aos caracteres que a DATEV permite), *Buchungstext* (60 caracteres), *Beleglink* (`BEDI "<GUID>"`, veja documentos abaixo), *Festschreibung* (0), *Fälligkeit*. Todas as outras colunas estão presentes e vazias.
- **Imposto:** o valor é exportado **bruto** e o imposto é indicado pelo **BU-Schlüssel** (ou pela conta, se for uma conta automática – a exportação verifica que uma conta com função automática não receba também uma chave BU). A própria DATEV desmembra o imposto, por isso nenhuma linha de IVA separada é exportada.
- **Documentos:** `GET /api/accounting/datev/documents?from=&to=` é um ZIP (armazenado, sem compressão) para **DATEV Belegtransfer / DATEV Unternehmen online** com
  - `document.xml` no formato DATEV *Document v06.0* (namespace `http://xml.datev.de/bedi/tps/document/v06.0`): cabeçalho com data, número do consultor e do cliente (quando se encaixam no schema) e o nome da empresa; um `document` por arquivo com um **GUID**, `type="1"` (**Rechnungseingang** – comprovantes de entrada lançados) ou `type="2"` (**Rechnungsausgang** – faturas e notas de crédito lançadas a partir do faturamento), `processID="1"` (*buchungsrelevant*, relevante para lançamento; `&process=archive` gera `2`, somente arquivo), uma breve descrição e palavras-chave, e o arquivo como `extension xsi:type="File"`;
  - os arquivos: o comprovante original e, para uma fatura, seu **primeiro PDF arquivado** (o que foi enviado – ZUGFeRD ou simples) ou, se nenhum foi arquivado, um PDF gerado na hora;
  - `index.csv` (lançamento, datas, número do documento, parceiro, valor, arquivo, SHA-256 com verificação, Rechnungseingang/-ausgang, GUID) – `&index=0` o omite se o Belegtransfer deve ver apenas `document.xml` e os arquivos.
- **Beleglink:** as linhas EXTF de um lançamento com documento trazem `BEDI "<GUID>"` na coluna *Beleglink*, com o mesmo GUID desse documento no `document.xml`. O GUID é derivado da subconta e do documento, de modo que o Buchungsstapel e o ZIP de documentos coincidem, não importa quando nem em que ordem sejam exportados. Pagamentos não trazem vínculo (seu documento é a fatura). `&beleglink=0` na exportação deixa a coluna vazia (se os documentos não forem para a DATEV). Importe primeiro os documentos, depois o Buchungsstapel, para que a DATEV consiga resolver os vínculos.
- **Limites da exportação de documentos:** não validada contra o XSD da DATEV na suíte de testes (o formato segue o schema publicado pela DATEV), no máximo 4.999 documentos por ZIP (escolha um período mais curto), sem arquivos de dados de razão (`accountsReceivableLedger`/`accountsPayableLedger`) e sem pastas de repositório; documentos de lançamentos manuais sem comprovante não são incluídos.
- Não coberto: centros de custo, desconto por pagamento antecipado (Skonto), adiantamentos, casos especiais do DATEV Rechnungswesen, os formatos XML de razão da interface XML da DATEV.
- **Teste uma importação com seu consultor antes de confiar nela.** O formato segue a descrição publicada pela DATEV; a exportação não é certificada pela DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Estoque e compras

*Estoque e compras*: abas Estoque · Movimentações · Locais · Inventário · Pedidos de compra · Avaliação · Configurações.

- **Artigos** têm um SKU (único por subconta), nome, unidade, **EAN** (validado: dígito verificador EAN-8/13, UPC-A, GTIN-14), **variantes** opcionais (um artigo pode ter um pai), um vínculo com um **produto** do módulo Produtos, estoque mínimo, quantidade de reposição e um fornecedor (um contato do CRM mais o código do artigo no fornecedor). Artigos com histórico só podem ser desativados.
- **Locais** (locais de armazenagem); um local padrão ("Hauptlager"). Um local com estoque não pode ser desativado.
- **Movimentações:** entrada de mercadorias (com custo unitário), saída de mercadorias, transferência entre locais, correção (também negativa). O registro de movimentações é somente de acréscimo e guarda o custo médio ponderado após cada movimentação (assim a avaliação pode ser calculada **em qualquer data**). Estoque negativo é recusado, a menos que *Permitir estoque negativo* esteja ativado.
- **Saída automática de mercadorias:** quando uma fatura é **paga** (padrão), **enviada**, ou nunca (*Configurações → Saída automática de mercadorias*), o estoque das linhas da fatura é baixado. Uma linha é associada a um artigo pelo SKU em seu texto (`[SKU-123]` ou o nome inteiro), pelo produto vinculado ou pelo nome do artigo; correspondências ambíguas são ignoradas, nunca adivinhadas. `POST /api/inventory/issue-from-invoice/:id` executa isso manualmente; cada fatura é baixada uma única vez. **Pedidos pagos da loja online** sempre baixam suas mercadorias (o SKU da variante está na linha da fatura) – as variantes e o estoque da loja são esses artigos ([store.md](store.md#products-variants-and-stock)).
- **Estoque mínimo:** quando o estoque cai até o mínimo ou abaixo dele, o evento `stock.low` dispara **uma vez por queda** (gatilho de workflow, com o contato do fornecedor), e usuários com a área *Estoque* recebem uma notificação push. Aumentar o mínimo ou repor o estoque o rearma.
- **Inventário (Inventur):** uma contagem lista as quantidades esperadas (congeladas ao iniciar); informe o que você contou; o fechamento lança as **diferenças** como movimentações de correção.
- **Pedidos de compra:** rascunho → pedido (opcionalmente enviado por e-mail ao contato do fornecedor) → parcialmente recebido → recebido. O recebimento lança a entrada de mercadorias com o custo unitário do pedido e dispara `purchase_order.received`.
- **Avaliação:** valor do estoque ao custo médio ponderado, por artigo e local, na data de hoje ou em qualquer data passada (a data de referência termina à meia-noite no fuso horário da subconta); exportação em CSV.

<a id="3-hr-basics"></a>
## 3. Noções básicas de RH

*Pessoal* – abas para a equipe de RH: Colaboradores · Ausências · Calendário · Contas de férias · Jornada de trabalho · Checklists · Feriados · Configurações; além de **Minha área** para cada colaborador.

- **Colaboradores** podem ser acessos do HyperLevel ou pessoas sem nenhum acesso. Dados contratuais: número (P-001 …), nome, dados de contato, cargo, departamento, gestor (um acesso), tipo de vínculo (integral, parcial, minijob, aprendiz, freelancer), data de início/fim, período de experiência, aviso prévio, horas semanais, **dias de trabalho** (p. ex. segunda a quinta), dias de férias por ano, **estado (Bundesland)** para feriados, notas internas (somente RH). Um contato do CRM pode ser vinculado para que os workflows consigam alcançar a pessoa. A exclusão só é possível para pessoas que saíram da empresa, e somente por quem pode ver dados sensíveis; os prazos de guarda dos documentos de folha (Lohnunterlagen, 6–10 anos) são de responsabilidade do empregador.
- **Campos sensíveis** são armazenados em um bloco selado (AES-256-GCM, mesmo tratamento de chave que os outros segredos) e exigem a segunda barreira descrita acima. **Documentos** (contrato, certificados, holerites …, 8 MB, PDF/imagens/texto/Office) têm uma visibilidade: *somente RH*, *colaborador pode ver* ou *sensível*.
- **Ausências:** tipos **férias**, **atestado de doença** e **outra** (com um rótulo, como licença especial). Os dias úteis são contados a partir dos dias de trabalho do colaborador, dos **feriados do estado** e de meios-dias (início e/ou fim). A solicitação é verificada: não antes do início nem depois do fim do vínculo, sem sobreposição (dois meios-dias no mesmo dia são aceitos), **saldo** suficiente para férias (por ano civil, também atravessando uma virada de ano), e colaboradores não podem lançar férias no passado. **Atestados de doença** registram que alguém está ausente – **nunca o motivo** (dados de saúde): nenhum motivo é armazenado; um indicador opcional informa que existe atestado médico. Eles são aprovados automaticamente se *Configurações → Atestados de doença não precisam de aprovação* estiver ativado. Férias e outras licenças passam por **solicitação → aprovação** pelo RH ou pelo gestor do colaborador; **ninguém aprova a própria solicitação** (exceto administradores da agência – ninguém está acima deles). O RH pode registrar uma ausência já aprovada, ou exceder o saldo deliberadamente (`force`).
- **Calendário da equipe:** o RH vê todos os tipos e status; os colegas veem as ausências aprovadas como "Férias" ou apenas "ausente" (licença médica nunca como tal) e as próprias solicitações.
- **Cálculo de férias** (`server/services/hr-leave.ts`, funções puras, testadas):
  - *Feriados:* baseados na Páscoa (Sexta-feira Santa, Segunda-feira de Páscoa, Ascensão, Segunda-feira de Pentecostes, Corpus Christi) e feriados fixos por Bundesland, incluindo Epifania (BW, BY, ST), Dia da Mulher (BE, MV a partir de 2023), Dia da Reforma, Todos os Santos, Dia de Penitência (SN), Dia Mundial da Criança (TH) e os feriados únicos de Berlim. Feriados locais que valem apenas em partes de um estado (p. ex. Mariä Himmelfahrt na Baviera, o Festival da Paz de Augsburg) **não** estão incluídos.
  - *Direito:* os dias anuais completos para um ano inteiro; no ano de admissão ou de saída, **1/12 por mês completo de vínculo**, uma fração de pelo menos meio dia arredondada para cima, uma fração menor mantida (§ 5 BUrlG).
  - *Saldo:* direito + saldo transferido + ajustes − férias aprovadas; férias solicitadas ficam *pendentes* e reduzem o que está *disponível*. O **saldo transferido** é informado por ano (o sistema sugere o restante não utilizado do ano anterior, limitado por *Máximo de dias transferidos*); o saldo transferido não usado até a **data de expiração** (padrão 31 de março, pode ser desativada) é perdido; férias tiradas até lá consomem primeiro o saldo transferido.
- **Checklists:** modelos padrão de **onboarding** e **offboarding** são criados uma vez por subconta (edite-os ou substitua-os); iniciar um para um colaborador fixa os prazos a partir da data de início (onboarding) ou da data de fim (offboarding). Os itens pertencem ao RH, ao colaborador, ao gestor ou à TI; os colaboradores marcam os seus.
- **Visão geral da jornada de trabalho:** por colaborador, as horas previstas de um período (horas semanais distribuídas pelos dias de trabalho, menos feriados e ausências aprovadas), os dias de ausência e – quando um módulo de controle de horas está conectado – as horas registradas e a diferença. As horas vêm do controle de horas do planejador de projetos (*Zeiterfassung*), associadas pelo acesso: registros concluídos que não foram rejeitados em uma folha de horas, contados por dia no fuso horário da subconta. Veja [Pontos de integração](#hooks-for-other-modules). O próprio RH não controla horas.

<a id="agents-workflows-and-api"></a>
## Agentes, workflows e API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Ferramentas MCP (agente HyperLevel, Claude, Codex)

| Ferramenta | Área | Faz |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Lançamentos, receitas, despesas, resultado, principais tipos de custo, contas a receber/a pagar em aberto de um período |
| `ghl_euer_report` | accounting | EÜR de um ano ou período |
| `ghl_vat_overview` | accounting | Números-chave da declaração de IVA de um mês/trimestre/ano |
| `ghl_open_items` | accounting | Contas a receber ou a pagar em aberto |
| `ghl_receipt_status` | accounting | Contagens da caixa de entrada de comprovantes e os comprovantes mais recentes, ou um comprovante |
| `ghl_stock_levels` | inventory | Estoque por artigo (busca, somente baixos) |
| `ghl_low_stock` | inventory | Artigos no mínimo ou abaixo dele |
| `ghl_stock_movement` | inventory | Lançar uma entrada, saída ou correção (altera o estoque) |
| `ghl_create_absence_request` | personal | Registrar uma solicitação de ausência para um colaborador (por id ou e-mail) – nunca aprova, nunca pula as verificações, nunca vê campos sensíveis |

As ferramentas passam pelas rotas normais, então valem as mesmas permissões, o mesmo isolamento e o mesmo log de auditoria; elas ficam no grupo de ferramentas *Back-Office*.

<a id="workflow-triggers"></a>
### Gatilhos de workflow

| Gatilho | Dispara quando | Dados do evento |
| --- | --- | --- |
| `stock.low` | o estoque cai até o mínimo ou abaixo dele (uma vez por queda) | `contactId` (fornecedor), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | um pedido de compra é recebido por completo | id e número do pedido, fornecedor |
| `receipt.received` | um comprovante chegou (upload, foto, e-mail) | `receiptId`, `source`, `file` |
| `receipt.booked` | um comprovante foi lançado | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | uma ausência foi solicitada ou registrada | `contactId` (vinculado ou por e-mail), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | aprovada (também atestados de doença confirmados automaticamente) | idem |
| `absence.rejected` | rejeitada | idem |

Workflows precisam de um contato para o qual rodar; quando um evento não tem nenhum (um colaborador sem contato no CRM nem correspondência de e-mail), o workflow não inicia. Notificações push vão para os aprovadores (solicitação), para o colaborador (decisão) e para os usuários de *Estoque* (estoque baixo).

<a id="api-overview"></a>
### Visão geral da API

Todas as rotas são rotas de subconta (`x-location-id` ou uma chave de API) e estão listadas em `docs/api.md`. Em resumo:

- `/api/accounting/…` – `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` – `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` – `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` – o próprio registro de quem chama: `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` – a caixa postal pública de comprovantes (JSON, até 24 MB e 10 anexos por chamada, protegida por chave)

<a id="mobile-api"></a>
### API móvel

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) e `GET /api/mobile/stock/low` – repasses simples para as rotas acima, com as mesmas áreas e verificações (documentados em `docs/api.md` → Mobile-App). Um token de dispositivo nunca chega a `/api/hr`, então os campos sensíveis continuam fechados no celular.

<a id="hooks-for-other-modules"></a>
## Pontos de integração para outros módulos

- `app.services.stripeEvents: ((app, event) => void)[]` – o módulo Stripe os chama para eventos que ele mesmo não trata; a contabilidade os usa para repasses, tarifas e reembolsos.
- `app.services.accounting` – usado pelo lado das faturas (e pelos testes) para acionar um lançamento de recuperação; `app.services.accountingPending` / `accountingFlush` permitem que os testes e o desligamento aguardem o trabalho em segundo plano.
- **Controle de horas (planejador de projetos) ↔ RH**, as duas direções são simples pontos de integração de serviço, de modo que qualquer lado pode ser substituído:
  - O RH **oferece** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (ausências aprovadas e feriados do estado da pessoa, `value` 1 ou 0.5) e `app.services.absences.targetHours(locationId, userId, from, to)` → horas ou `null` quando o acesso não é de um colaborador.
  - O RH **consome** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (síncrono ou uma promise). Se nenhum módulo o fornecer, a visão geral da jornada de trabalho mostra apenas horas previstas e ausências (`tracking_connected: false`).
  - `modules/backoffice-time.ts` é a ligação para o planejador: registra `workingTimeProvider` a partir de `pm_time_entries` (somente leitura, apenas somas por acesso – nenhuma nota, tarefa ou projeto sai dali) quando essa tabela existe e nenhum outro módulo registrou um provedor antes.
- `app.services.hrBalance(locationId, employeeId, year)` – saldo de férias; `app.services.hrHolidays(year, state)` – os feriados.
- `app.services.privacyErase`: contabilidade, estoque e RH registram pontos de integração que **desvinculam** um contato excluído em vez de apagar registros sujeitos a guarda.

<a id="self-hosting-checklist"></a>
## Checklist de auto-hospedagem

Nenhum pacote novo e nenhuma variável de ambiente nova. Por subconta:

1. **Contabilidade → Configurações:** escolha SKR03/SKR04, confira o mapeamento, o regime de IVA, Soll/Ist, o início do exercício fiscal; informe o número do consultor e do cliente se o consultor usa DATEV; decida se as faturas vinculadas ao Norman serão ignoradas.
2. **Caixa postal de comprovantes (opcional):** aponte um serviço de encaminhamento de e-mail para a URL exibida em *Configurações → Caixa postal de comprovantes* (`/hooks/<sub-account>/receipts?key=…`, JSON com `from`, `subject` e `attachments: [{ filename, content_type, content (base64) }]` – até 10 por e-mail). Mantenha a chave em segredo; renove-a se ela vazou; adicione os remetentes permitidos.
3. **Leitura por IA (opcional):** adicione uma conexão de IA com um modelo com suporte a visão (Anthropic ou OpenAI) em *Configurações → IA*. Sem ela, os comprovantes são preenchidos à mão. Comprovantes reais saem do seu servidor para esse provedor – informe isso no seu aviso de privacidade.
4. **Stripe (opcional):** o webhook Stripe existente é suficiente; certifique-se de que ele também entrega `payout.paid` e `charge.refunded` para os lançamentos da conta transitória.
5. **Permissões:** dê `accounting` a quem faz a contabilidade, `inventory` à equipe do depósito, `personal` à equipe de RH (explicitamente) e – para as poucas pessoas que podem ver salários – liste-as em *Pessoal → Configurações*. Vincule os colaboradores aos seus acessos para que possam registrar ausências.
6. **Backups:** o razão, o arquivo de documentos (`<data dir>/acc-docs`) e os documentos de RH (`<data dir>/hr-docs`) fazem parte do que precisa ter backup; o backup do banco de dados da plataforma cobre as tabelas, não os arquivos.
7. **Feriados:** defina o estado padrão por subconta e por colaborador onde for diferente.

<a id="not-included"></a>
## Não incluído

Transmissão ELSTER, conformidade GoBD certificada, FinTS/EBICS (a sincronização bancária é PSD2 via Enable Banking, somente leitura), folha de pagamento (Lohnabrechnung), controle de horas, XML de razão DATEV (Rechnungsdaten) e contabilidade de custos, lançamentos em várias moedas (o campo de moeda existe, os valores são em EUR), planos de depreciação (ativos são lançados como compras) e feriados locais abaixo do nível estadual.
