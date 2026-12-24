[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · [Français](email-marketing.fr.md) · **Português** · [Italiano](email-marketing.it.md) · [Türkçe](email-marketing.tr.md) · [Bahasa Indonesia](email-marketing.id.md) · [हिन्दी](email-marketing.hi.md) · [日本語](email-marketing.ja.md) · [한국어](email-marketing.ko.md) · [العربية](email-marketing.ar.md) · [Українська](email-marketing.uk.md) · [简体中文](email-marketing.zh.md)

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# E-mail marketing: testes, segmentos, modelos e entregabilidade

Campanhas com a profundidade do Klaviyo, do ActiveCampaign ou do Brevo – sem serviços extras. Tudo fica em **Campanhas**: a aba *Campanhas* (com teste A/B, lembrete e horário de envio no rascunho), *Segmentos*, *Galeria de modelos*, *Modelos*, *Entregabilidade* e *Links de gatilho*. As páginas carregam por conta própria, então o restante do app não fica maior.

- [Modo simples](#modo-simples)
- [Testes A/B](#testes-ab)
- [Lembrete para quem não abriu](#lembrete-para-quem-não-abriu)
- [Enviar no melhor horário](#enviar-no-melhor-horário)
- [Segmentos por comportamento](#segmentos-por-comportamento)
- [Campanhas de WhatsApp com modelos](#campanhas-de-whatsapp-com-modelos)
- [Carrinho abandonado](#carrinho-abandonado)
- [Galeria de modelos](#galeria-de-modelos)
- [Entregabilidade](#entregabilidade)
- [Central de preferências no rodapé](#central-de-preferências-no-rodapé)
- [REST API e MCP](#rest-api-e-mcp)
- [Para desenvolvedores](#para-desenvolvedores)

<a id="simple-mode"></a>
## Modo simples

No [modo simples](theming.md#einfach-modus), o rascunho da campanha mostra apenas nome, canal, assunto, conteúdo, lista inteligente,
tags, teste e envio. Em **Mais campos** você encontra: nome do remetente e *Texto é HTML*, segmento, bem como “Com qualquer uma destas
tags”/“Sem tags”, **Teste A/B e lembrete para quem não abriu** e **Horário de envio por contato e velocidade**. Cada área
abre sozinha assim que algo é definido nela. No editor de e-mail, cores, espaçamento, alinhamento e
aparência dos botões de um bloco, de uma seção e do e-mail inteiro ficam em **Aparência** (aberta assim que algo difere do
padrão). O modo profissional mostra tudo como antes.

<a id="ab-tests"></a>
## Testes A/B

No rascunho de uma **campanha de e-mail** → cartão **Teste A/B** → *Testar assunto ou conteúdo*.

| Configuração | Significado |
| --- | --- |
| Variantes | A (original) e mais 1–3. Cada variante tem um **assunto**, opcionalmente um **nome de remetente** (o endereço permanece o mesmo) e opcionalmente **conteúdo próprio** (no editor de e-mail; *Criar conteúdo próprio* começa com uma cópia do original). Uma variante precisa diferir do original em alguma coisa. |
| Grupo de teste | 5–50% dos destinatários (padrão 20%), dividido igualmente entre as variantes. Os grupos são aleatórios, mas repetíveis (o mesmo rascunho gera a mesma distribuição). Cada variante precisa de pelo menos 2 destinatários; caso contrário, a campanha vai para todos sem teste (o motivo aparece no resultado). |
| Vencedora por | **Aberturas** (pessoas), **cliques** ou **faturamento** (faturas pagas do contato nos 14 dias após o e-mail). A comparação é por destinatário, não pela contagem bruta. Aberturas de máquinas (Apple Mail, proxy de imagens do Gmail, scanners) nunca contam. |
| Tempo de espera | 1 hora a 14 dias (padrão 24 horas). |

**Fluxo:** ao enviar, os e-mails de teste vão para o grupo de teste e todos os outros destinatários esperam (status *aguardando a vencedora*, a campanha mostra *Teste A/B em andamento*). Passado o tempo de espera, o servidor determina a vencedora e a envia a todos que esperaram. Em caso de empate, decide a próxima métrica (cliques, depois aberturas), depois a letra menor; sem nenhum evento, sai o original.

**Resultado:** na campanha, o cartão *Teste A/B: resultado* mostra, para cada variante, enviados, abertos, cliques, compradores, faturamento e uma avaliação em relação ao original (“claramente melhor”, “sem diferença clara”, “cedo demais”, probabilidade de ser melhor). Enquanto o teste espera, você pode **determinar a vencedora agora** (automaticamente, ou fixar uma variante com “Enviar B”). Depois disso, a decisão é definitiva. No rascunho, *Testar* envia uma variante específica a um contato de teste, se você quiser.

<a id="reminder-to-non-openers"></a>
## Lembrete para quem não abriu

Cartão **Lembrete para quem não abriu** no rascunho (ou depois, em uma campanha em andamento ou enviada): novo **assunto**, horário (1 hora a 30 dias, padrão 72 horas após o fim do envio), opcionalmente outro nome de remetente.

- Quem recebeu o e-mail e **não o abriu nem clicou como pessoa** recebe o lembrete. Um programa de e-mail que carrega imagens em segundo plano não conta como abertura – assim esses leitores não são pulados por engano.
- O lembrete vira uma campanha própria (marcada como *Lembrete* na lista). Ele sai apenas uma vez e não lembra de novo. Quem cancelou a inscrição nesse meio-tempo, ativou “Não perturbe” ou retirou o consentimento é pulado, como em qualquer campanha.
- Em uma campanha que terminou de enviar, há também **Enviar agora para quem não abriu**. Sem pessoas que não abriram, nenhum lembrete é criado (o motivo aparece no cartão).

<a id="send-at-the-best-time"></a>
## Enviar no melhor horário

Em *Envio* → **Horário de envio** → *No melhor horário por contato*. Em até 24 horas, cada contato recebe o e-mail na hora em que costuma abrir e-mails.

- A base são as **aberturas por pessoas** (tabela `email_events`, sem aberturas de máquinas) dos últimos meses – por contato, uma distribuição por hora no fuso horário do projeto, suavizada pelas horas vizinhas (uma única abertura às 3h da manhã não define um melhor horário).
- **Alternativa:** contatos sem dados próprios recebem na hora mais popular do projeto inteiro e, sem nenhum dado, na *hora de envio padrão* (*Entregabilidade → Configurações*, padrão 10h).
- O envio é distribuído com um deslocamento fixo de minutos que difere por contato (sem correria na hora cheia). Quem já está na sua hora recebe o e-mail imediatamente; todos os outros, na próxima hora correspondente, no máximo após 24 horas. O horário é calculado uma vez no início (em testes A/B, quando a vencedora é enviada).
- *Mostrar distribuição* mostra antes quantos destinatários caem em cada hora e quantos dados existem. Mudanças de horário de verão são consideradas por mês; no meio de um mês, uma hora pode ficar deslocada.
- Pode ser combinado com agendamento (*Agendado para*) e com o plano de aquecimento.

<a id="segments-by-behavior"></a>
## Segmentos por comportamento

**Campanhas → Segmentos** (REST: `/api/segments`). Um segmento é um público salvo feito de **condições**, combinadas com *todas* (AND) ou *pelo menos uma* (OR) – grupos podem ser aninhados em até 4 níveis (no máximo 60 condições), e cada condição e cada grupo pode ser invertido com *não*. Na parte de baixo, o segmento mostra **ao vivo** quantos contatos correspondem, com exemplos.

| Condição | Exemplo |
| --- | --- |
| Comportamento de e-mail | abriu / clicou / não abriu / recebeu – qualquer campanha ou uma específica, nos últimos N dias |
| Compra | comprou (um produto específico) / não comprou, nos últimos N dias |
| Página visitada | a página de entrada de uma visita contém `/preise`, nos últimos N dias (do rastreamento de visitantes da [atribuição](growth.md): funis, sites, links com UTM) |
| Formulário | enviou / não enviou um formulário específico |
| Tag, campo do contato | tag presente; campo é / contém / começa com / vazio / maior que / antes de uma data …, também campos personalizados |
| Consentimento | existe / falta consentimento para e-mail, SMS ou WhatsApp (o veredito do portão de envio) |
| Última atividade, criado | nos últimos / há mais de N dias; nunca ativo |
| Interesse em e-mails | ativo nos últimos N dias / nunca abre embora tenham chegado pelo menos X e-mails |
| Verificação de endereço, Não perturbe | endereço está OK / arriscado / inválido / não verificado; tem “Não perturbe” |
| Outro segmento | é membro de outro segmento salvo |

**Inícios rápidos** na janela: *Clicou, mas não comprou*, *Há muito tempo sem abrir*, *Novos na lista*, *Visitou a página de preços, não comprou*, *Leitores ativos*.

**Como usar:**
- **Em campanhas:** cartão *Destinatários* → *Segmento (comportamento)*. O segmento é combinado com tags e lista inteligente (tudo precisa valer). O portão de envio vale como sempre: consentimento, “Não perturbe” e verificação de endereço continuam vindo primeiro.
- **Em automações:** gatilhos **Contato entra em um segmento** e **… sai de um segmento** (`segment.entered`, `segment.left`). Para isso, ative *Observar entradas e saídas* no segmento; a participação é recalculada a cada 5 minutos. Quando você ativa (e após uma definição alterada), os membros de hoje são apenas anotados e não disparam nada.
- *Iniciar campanha* cria na hora um rascunho a partir do segmento; *Ver contatos* lista os membros.

Um segmento não pode ser excluído enquanto for usado por um rascunho, uma campanha agendada ou em andamento, uma automação ativa ou outro segmento. Se mesmo assim for removido, uma campanha com ele não alcança ninguém (nunca todos).

<a id="whatsapp-campaigns-with-templates"></a>
## Campanhas de WhatsApp com modelos

Canal **WhatsApp** na campanha. O que é enviado é um **modelo aprovado** pela Meta (a conexão e os modelos vêm de *Configurações → Canais*, veja [meta-channels.md](meta-channels.md)). Os valores dos placeholders do modelo podem conter campos de mesclagem (`{{contact.first_name|du}}`).

- O servidor lê a **categoria** da Meta; ela nunca vem do navegador. Modelos de **Marketing** são publicidade: só contatos com **consentimento de WhatsApp** válido recebem a mensagem (o [portão de envio](consent.md)). **Modelos de serviço (Utility)** não precisam de consentimento publicitário – “Não perturbe” e números ausentes continuam excluídos, porém. **Modelos de código único (Authentication)** não podem ser enviados como campanha.
- Modelos ausentes ou não aprovados, placeholders não preenchidos e conexão ausente são recusados antes do envio com uma mensagem clara. A contagem de destinatários mostra quantos são pulados por falta de consentimento.
- Velocidade, agendamento e segmentos valem como no e-mail; teste A/B, lembrete e horário de envio existem apenas para e-mail.

<a id="abandoned-cart"></a>
## Carrinho abandonado

Gatilho **Checkout abandonado (carrinho abandonado)** (`checkout.abandoned`) e o modelo de automação **Série de carrinho abandonado** (*Automações → Nova automação*).

- O Stripe reporta `checkout.session.expired` quando uma página de pagamento não paga expira após 24 horas. **Ative esse evento no webhook do Stripe** (veja [stripe.md](stripe.md)). Só são consideradas compras de produtos deste projeto, não links de fatura.
- O contato é reconhecido pelo endereço de e-mail (do checkout ou do link de compra). Endereços desconhecidos só criam um contato se *Entregabilidade → Configurações → Carrinho abandonado* permitir – padrão: não. Quem comprou o produto nesse meio-tempo não recebe nada.
- A **loja online** ([store.md](store.md#abandoned-carts)) também reporta `checkout.abandoned`: um carrinho com endereço de e-mail e sem pedido pago após o tempo definido (padrão 60 minutos). `{{event.recovery_url}}` leva então ao checkout com o carrinho, `{{event.source}}` é `store`.
- O contato recebe a tag `warenkorbabbruch` (a compra a remove de novo). O evento contém `{{event.product_name}}`, `{{event.recovery_url}}` (link para a página de compra), `{{event.amount_cents}}` e `{{event.currency}}`.
- O modelo envia três e-mails da galeria de modelos (E-commerce: *Carrinho: você esqueceu algo*, *ainda em dúvida?*, *último lembrete*) após 0, 2 e 5 dias. Depois de cada espera, uma meta verifica se a tag ainda está lá; quem comprou nesse meio-tempo sai da série. E-mails publicitários também precisam aqui de consentimento válido.

<a id="template-gallery"></a>
## Galeria de modelos

**Campanhas → Galeria de modelos**: 60 modelos alemães prontos e responsivos em 13 categorias – Newsletter, Oferta e desconto, Boas-vindas, Evento e convite, Webinar, Curso e treinamento, Fatura e pagamento, Feriados e estações, B2B e vendas, Coach e consultoria, Ofícios e serviços, E-commerce, Feedback e reativação.

- **Busca** em nome, descrição e palavras-chave (tolerante a trema: “gruesse” encontra “Grüße”); os números nas categorias pertencem à busca.
- Um clique abre a **pré-visualização** (computador e smartphone, com dados de exemplo). *Criar uma nova campanha com ele* ou *Salvar como modelo próprio* (aparece em *Modelos*). No rascunho da campanha, *Escolher da galeria* leva o modelo para a campanha atual (opcionalmente com o assunto do modelo).
- Os modelos são designs completamente comuns do [editor de e-mail](email-builder.md): você pode alterar tudo depois. Eles têm texto de pré-visualização, rodapé com endereço e link de cancelamento, contraste suficiente e áreas de toque grandes. *Sie* / *du* (tratamento formal/informal) e *Service* (fatura, pedido – não é publicidade) estão indicados no modelo.

<a id="deliverability"></a>
## Entregabilidade

**Campanhas → Entregabilidade** (a verificação de SPF, DKIM e DMARC do domínio do remetente está em [deliverability.md](deliverability.md)).

**Reputação.** Taxas de bounce, reclamação e cancelamento de inscrição dos e-mails de campanha – no total, **por campanha, por domínio do destinatário e por semana** (30 dias a 1 ano):

| Valor | Alerta a partir de | Crítico a partir de |
| --- | --- | --- |
| Bounces | 2% | 5% |
| Reclamações de spam | 0,1% | 0,3% |
| Cancelamentos de inscrição | 0,5% | 1% |

Com menos de 100 e-mails enviados, as taxas quase não têm significado (“poucos dados”); apenas várias reclamações alertam cedo. Cada alerta diz o que fazer. Os cancelamentos de inscrição são atribuídos ao último e-mail de campanha que o contato recebeu nos 7 dias anteriores. O alerta também aparece na campanha e na janela de envio.

**Plano de aquecimento.** Novos domínios de remetente precisam de tempo. O plano (*Suave* cerca de 6 semanas a partir de 20 e-mails/dia, *Padrão* cerca de 4 semanas a partir de 50, *Rápido* cerca de 2,5 semanas a partir de 100) limita os **e-mails de campanha por dia** e aumenta o limite diariamente até a operação normal. As campanhas o respeitam ao enviar; o que não couber mais sai no dia seguinte, e contatos que abriram e-mails mais recentemente vêm primeiro. Se os valores ficarem críticos, **o limite é reduzido pela metade**. *Pausar* suspende o limite até você retomar.

**Higiene da lista.**
- **Soft bounces repetidos:** a partir de 3 (ajustável de 2 a 10) falhas de entrega seguidas (90 dias), o endereço é definido como “Não perturbe” – automaticamente a cada hora ou com um clique (*Excluir todos*).
- **Segmento Sunset:** contatos que recebem e-mails há N meses (padrão 6), mas nunca abrem nem clicam, em um segmento criado automaticamente *Sunset: há muito tempo sem abrir* – opcionalmente também com a tag `inaktiv`. Envie primeiro um e-mail de reativação, depois faça a limpeza.

**Verificação de endereço.** Verifica a grafia, se o domínio consegue receber e-mail (**MX**, com um registro A como alternativa, “null MX” = inválido), **domínios descartáveis**, **endereços de função** (`info@`, `support@` …) e sugere uma correção para erros de digitação em domínios conhecidos (`gmial.com`). Resultado: *OK*, *arriscado* (chega, mas é uma aposta ruim) ou *inválido* (gera bounce). Novos contatos são verificados em segundo plano; as campanhas deixam de fora endereços inválidos (ajustável também para endereços descartáveis e de função). Uma falha de DNS nunca torna um endereço inválido. *Marcar os inválidos* dá a eles a tag *E-Mail prüfen* (“verificar e-mail”); *Verificar endereços manualmente* testa até 200 endereços imediatamente. As consultas DNS só rodam no servidor em execução (testes e execuções offline verificam a grafia e listas de palavras).

**Configurações:** limite de soft bounces, exclusão automática, meses até “inativo”, regras da verificação de endereço, hora de envio padrão, carrinho abandonado para endereços desconhecidos.

<a id="preference-center-in-the-footer"></a>
## Central de preferências no rodapé

A [central de preferências](consent.md) (escolher tópicos e canais em vez de cancelar a inscrição por completo) recebe um link automático nos e-mails de campanha **ao lado de “Cancelar inscrição”**, desde que *Configurações → Consentimento → E-mails publicitários linkam a página de preferências* esteja ativado. No editor, o texto do link pode ser alterado no bloco de rodapé (*Link de preferências*); se você definir seu próprio link com `{{preferences_url}}`, não recebe um segundo. O link de cancelamento permanece de qualquer forma; o rastreamento não redireciona nenhum dos dois links.

<a id="conditional-content"></a>
## Conteúdo condicional

Em todo e-mail, SMS, mensagem de automação e documento com placeholders, você pode vincular seções a condições – no editor de e-mail, basta escrever num bloco de texto:

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Operadores:** `==`, `!=`, `contains`/`enthält` (o texto contém), `has`/`hat` (a lista contém – por exemplo, tags), `>`, `>=`, `<`, `<=` (números); sem operador, o campo só precisa estar preenchido, `not`/`!` na frente inverte. Maiúsculas e minúsculas não importam. Um operador em forma de palavra é precedido de um espaço (`contact.tags has "VIP"`, não `contact.tagshas "VIP"`).
- Os blocos podem ser aninhados e ter `{{else}}`; um bloco incompleto permanece como está (a mensagem nunca quebra). Modelos com mais de 2 milhões de caracteres não são avaliados e saem inalterados.
- Em sites existe o mesmo com os parâmetros do link: `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Tecnicamente: `services/template-conditions.ts` (parser, puro, linear: um scanner de tags escrito à mão em vez de uma regex com backtracking, para que um modelo forjado não possa travar o servidor), conectado por `templatePass` em `core/template.ts` por `modules/template-conditions.ts`; testes em `tests/gaps-sites-marketing.test.ts` e `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## REST API e MCP

| Endpoint | Finalidade |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Resultados do teste A/B (variantes, taxas, avaliação, status) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Determinar a vencedora agora (automaticamente sem `key`), enquanto o teste espera |
| `POST/DELETE /api/campaigns/:id/resend` | Configurar o lembrete para quem não abriu (`{subject, after_hours, sender_name?, now?}`) ou removê-lo |
| `GET /api/campaigns/:id/sto` | Distribuição das horas de envio para a seleção atual de destinatários |
| `PATCH /api/campaigns/:id` | adicionalmente `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}`; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segmentos; `count` conta uma definição não salva `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galeria de modelos |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Plano de aquecimento (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Taxas por campanha, domínio, semana com limites e alertas |
| `GET/PUT /api/deliverability/settings` | Configurações de higiene, verificação de endereço, horário de envio, carrinho abandonado |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Soft bounces e sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Verificação de endereço |

Ferramentas MCP: `ghl_campaign_ab_results` (resultado A/B e lembrete), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (listar, buscar, adotar um modelo), `ghl_deliverability_report`. Permissões: área *Campanhas*; segmentos e galeria podem ser vistos por todos com acesso de leitura.

<a id="for-developers"></a>
## Para desenvolvedores

Lógica e banco de dados são separados, cada função tem seu próprio módulo – nenhuma função vive em `server.ts` nem no estado.

| Arquivo | Conteúdo |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Configuração, divisão, vencedora (puro) e os números do banco de dados |
| `server/services/mk-sto.ts` | Distribuição por hora, suavização, melhor horário, horário de envio por contato |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Validar a definição, traduzi-la em **uma** condição SQL, contar, observar |
| `server/services/campaign-run.ts` | Laço de envio: público, divisão, limite de aquecimento, horário de envio, WhatsApp, vencedora, lembrete |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Entregabilidade |
| `server/services/mk-whatsapp.ts` | Verificação do modelo de WhatsApp de uma campanha |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Modelos (blocos de construção, temas, 60 designs), busca, pré-visualização |
| `server/modules/mk-abandoned.ts` | Gatilho `checkout.abandoned` por `app.services.stripeTaps` e o modelo de automação |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Interface (segmentos, galeria e entregabilidade só são carregados quando a aba é aberta) |

**Cada destinatário exatamente uma vez:** antes do envio, o destinatário é reservado (status *enviando*); uma segunda execução de envio ao mesmo tempo – “Enviar” e o agendador – o pula. Uma campanha só termina quando nada está esperando e nada está em andamento. Uma mensagem que estava em andamento durante uma reinicialização do servidor não é repetida (o provedor pode já tê-la aceitado): após 30 minutos ela aparece na lista como *Erro* com “Versand unterbrochen” (“envio interrompido”).

Testes: `tests/mk-*.test.ts` (vencedora A/B, lembrete, horário de envio, segmentos e contagem, carrinho abandonado, limites de aquecimento, limiares, verificação de endereço, WhatsApp, galeria, link de preferências) e isolamento de tenants em `tests/tenant-isolation.test.ts` (seeds em `tests/security-fixtures.ts`).
