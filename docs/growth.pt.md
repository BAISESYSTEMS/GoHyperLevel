[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · [Français](growth.fr.md) · **Português** · [Italiano](growth.it.md) · [Türkçe](growth.tr.md) · [Bahasa Indonesia](growth.id.md) · [हिन्दी](growth.hi.md) · [日本語](growth.ja.md) · [한국어](growth.ko.md) · [العربية](growth.ar.md) · [Українська](growth.uk.md) · [简体中文](growth.zh.md)

<a id="growth-attribution-affiliates--ad-reports"></a>
# Growth: atribuição, afiliados e relatórios de anúncios

Três módulos que funcionam juntos:

- **Atribuição** – de onde vêm leads, clientes e faturamento (UTM, gclid/fbclid, referrer, página de entrada), primeiro e último ponto de contato no contato, relatório por fonte/campanha/funil. Sem Google Analytics, sem Meta Pixel: tudo passa pelo seu próprio servidor.
- **Gerenciador de afiliados** – parceiros divulgam com o próprio link (`?ref=<code>`), ganham comissão sobre vendas e veem seus números em uma pequena área do parceiro.
- **Relatórios de anúncios** – gasto, cliques e leads do Meta Ads e do Google Ads (somente leitura, diário), ligados à atribuição em custo por lead (CPL) e ROAS. Opcionalmente, a Conversions API reporta leads e compras de volta ao Meta.
- **Gerenciador de anúncios** – crie campanhas para Meta e Google Ads direto no HyperLevel (pausadas, com verificação e confirmação), gerencie-as e busque leads de anúncios de lead como contatos. O gerenciador define os parâmetros UTM automaticamente, e os números aparecem no mesmo relatório de anúncios – veja [docs/ads-manager.md](ads-manager.md).

Menu: **Atribuição** (em *Marketing*) e **Afiliados** (em *Faturamento*). Permissões: o relatório pertence à área *Painel*, as configurações de rastreamento e de contas de anúncios a *Configurações*, os afiliados a *Faturas e produtos*.

<a id="attribution"></a>
## Atribuição

<a id="what-is-captured"></a>
### O que é capturado

| Onde | Como |
| --- | --- |
| Páginas de funil e de sites | A cada requisição, o servidor lê os parâmetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), os IDs de clique (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), o código de afiliado (`ref`) e o referrer. A página recebe um token de visitante assinado, que formulários, agendamentos incorporados, links de compra e o chat ao vivo enviam junto. |
| Links de compra `/buy/…` | como as páginas de funil; o token acompanha o Stripe Checkout até a compra |
| Formulários `/f/…` | os parâmetros UTM da página em que o formulário está |
| Agendamento de compromissos, chat ao vivo | token ou o endereço da página em que o agendamento ou o chat está |
| outros sites (WordPress e afins) | com o script em *Atribuição → Rastreamento e contas de anúncios* (veja abaixo) |

Sem UTM: ID de clique → fonte da plataforma de anúncios (`google / cpc`, `facebook / social` …), mecanismo de busca conhecido → `organic`, rede social → `social`, outro site → `referral`, nada → `(direkt)`. Um link de afiliado sem UTM aparece como `affiliate / affiliate`.

No **contato** (cartão *Origem*) você encontra o primeiro e o último ponto de contato com campanha, funil e horário, e abaixo todo o histórico. “Último toque” é a última visita *não direta* antes da conversão (quem chega primeiro pelo Google e depois digita o endereço continua atribuído ao Google).

<a id="report"></a>
### Relatório

*Atribuição → Relatório*: período (com 7/30/90 dias e “Ano”), agrupado por **fonte**, **fonte / mídia**, **campanha** ou **funil**, atribuído por **primeiro** ou **último toque**. Por linha: novos leads (contatos criados no período), negócios ganhos com valor (pelo dia em que foram ganhos), clientes pagantes e faturamento (faturas pagas, incluindo Stripe, pela data do pagamento). **CSV** baixa a tabela (com BOM, abre no Excel com os acentos intactos).

Contatos sem dados (importação, manual, sem consentimento) aparecem como `(unbekannt)`.

<a id="filtering-contacts--smart-lists"></a>
### Filtrar contatos e listas inteligentes

Em **Contatos** há (assim que existirem dados) filtros por fonte e campanha, apenas por primeiro ou último toque; `(ohne Herkunft)` mostra contatos sem dados. “Salvar filtro” cria uma lista inteligente – campanhas para essa lista inteligente usam o mesmo filtro. Pela API: `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Parâmetros UTM nos anúncios

- **Meta Ads** (anúncio → *Parâmetros de URL*): `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (conta → *Modelo de rastreamento*): `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` – a marcação automática (`gclid`) pode continuar ativa além disso.

Para os relatórios de anúncios, `utm_campaign` precisa corresponder ao **nome da campanha** ou ao **ID da campanha** (maiúsculas e minúsculas não importam).

<a id="embedding-other-websites"></a>
### Incorporar em outros sites

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

O script (pronto para copiar em *Rastreamento e contas de anúncios*) reporta a visita a `/api/public/attribution/<locationId>/touch`, guarda o token somente com consentimento em um cookie próprio **neste** site e o anexa a links e iframes de formulários (`/f/`), agendamentos (`/book/`) e links de compra (`/buy/`); o chat ao vivo também o lê.

Consentimento do seu banner de cookies:

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Consentimento nas páginas de funil

Por segurança, as páginas de funil rodam em uma sandbox – scripts da página não conseguem definir cookies ali. Por isso:

- Marque **“Mostrar aviso próprio com ‘Concordar / Não’ nas páginas de funil (somente com ‘Só com consentimento’)”**: um aviso simples com *Concordar / Não, obrigado* na parte de baixo de cada página de funil (apenas no modo “Só com consentimento” e enquanto nenhuma escolha tiver sido feita).
- ou o seu próprio banner leva a `<website>/pghl-consent?v=1` (sim) ou `?v=0` (não), opcionalmente com `&r=/page` como caminho de retorno (somente caminhos do mesmo site). No domínio do app o caminho é `/p/<funnel>/pghl-consent`, para links de compra `/a/consent?v=1&r=/buy/…`.
- O **banner de cookies do HyperLevel** (*Configurações → Consentimento e jurídico → Banner de cookies*, [docs/consent.md](consent.md#cookie-banner-cmp)) substitui o aviso simples: se estiver ativado, aparece apenas **um** banner. O cookie de visitante `pghl_vid` é definido quando *Estatísticas* ou *Marketing* é permitido; a escolha é guardada no cookie `pghl_cmp` (com `pghl_consent` como forma curta) e registrada.

<a id="settings"></a>
### Configurações

*Atribuição → Rastreamento e contas de anúncios → Rastreamento*:

| Configuração | Efeito |
| --- | --- |
| Capturar origem | desativado = nada é capturado |
| Cookie de visitante | **Só com consentimento** (padrão), **Sempre** (somente com base legal própria), **Nunca** |
| Duração do cookie | 1–730 dias, padrão 90 |
| Banner de aviso | veja acima |

<a id="privacy-gdpr-tdddg"></a>
## Privacidade (LGPD, GDPR, TDDDG)

- **Sem rastreamento de terceiros.** Nenhum script de terceiros é carregado; todos os dados ficam no seu banco de dados.
- **Cookie `pghl_vid`:** um ID aleatório (sem nome, sem e-mail), first-party, `HttpOnly`, `SameSite=Lax`, duração ajustável. Ele **não** é tecnicamente necessário – segundo o § 25 TDDDG (antes TTDSG) exige consentimento. Por isso “Só com consentimento” é o padrão. Escolha “Sempre” apenas se você conseguir justificar corretamente outra base legal.
- **Cookie `pghl_consent`:** guarda apenas a escolha (sim/não) e, para isso, é tecnicamente necessário.
- **Sem consentimento**, nada é armazenado no dispositivo: o token existe apenas na página aberta. Se alguém enviar um formulário nela, a origem *desta* visita é atribuída ao novo contato (o visitante envia os dados junto com o formulário). Visitas diretas sem cookie não deixam registro.
- **Não significa não:** com `pghl_consent=0` ou com o Global Privacy Control ativado (`Sec-GPC: 1`, sem um sim explícito), a visita não é capturada de forma alguma.
- **Minimização de dados:** a página de entrada e o referrer são guardados sem a query string (às vezes ela contém e-mails ou tokens). Visitas que não viraram contato são excluídas pelo app depois que a duração do cookie expira. Pré-visualizações de links e crawlers são ignorados.
- **Exclusão:** quando um contato é excluído, todo o histórico de origem dele desaparece junto (direito ao apagamento).
- **Política de privacidade**, sugestão de texto: *“Guardamos em nosso próprio servidor qual anúncio ou site levou você até nós (parâmetros de campanha, página de origem, página de entrada). Com o seu consentimento (art. 6º, 1, a do GDPR, § 25 (1) TDDDG) definimos para isso um cookie próprio com um identificador aleatório (duração de 90 dias). Os dados não são repassados a terceiros.”* – mais os parágrafos sobre a Meta Conversions API e o programa de afiliados, se forem usados.
- **Conversions API (Meta):** transmite e-mail, telefone e nome como hash SHA-256, além do ID de clique, ao Meta. Isso é uma transferência de dados pessoais ao Meta (EUA, controladoria conjunta) e exige **consentimento** e um aviso na política de privacidade. Desativada por padrão; quando ativada, só são enviados contatos que vieram por anúncios do Meta **e** cujo consentimento “Rastreamento e cookies → Marketing” esteja confirmado (banner de cookies ou registrado manualmente) – como nas conversões offline do Google Ads. Sem consentimento, a conversão aparece na lista como *bloqueada*.
- **Conversões offline (Google Ads):** transmitem ao Google o ID de clique (gclid/gbraid/wbraid), o valor e – com conversões otimizadas para leads – e-mail e telefone como hash SHA-256. O HyperLevel só envia contatos cujo consentimento “Rastreamento e cookies → Marketing” esteja confirmado (verificado no evento e logo antes do envio) e os reporta com `consent.adUserData: GRANTED`. Não esqueça o aviso na política de privacidade. Configuração: [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Relatórios de anúncios** leem apenas números agregados de campanhas – nenhum dado pessoal.
- **Programa de afiliados:** nome, e-mail e dados bancários dos parceiros são guardados para o acerto (art. 6º, 1, b do GDPR). Os parceiros nunca veem nomes ou e-mails dos clientes que indicaram, apenas data, tipo e valor da comissão.

<a id="affiliate-manager"></a>
## Gerenciador de afiliados

<a id="setup"></a>
### Configuração

1. **Afiliados → Programas → + Programa**:
   - **Comissão** como porcentagem do faturamento líquido ou como valor fixo por venda,
   - **Conta:** último ou primeiro clique,
   - **Duração do cookie** (a idade máxima do clique quando o lead chega; o cookie de visitante em si segue a atribuição, então defina lá uma duração pelo menos igual),
   - **Renovações de assinatura** (comissão recorrente sim/não),
   - **Pagamento a partir de** (valor mínimo), **prazo de carência** (0 = aprovar manualmente, caso contrário automaticamente após N dias, por exemplo 14 para o direito de arrependimento),
   - **Link de destino** dos links dos parceiros (vazio = seu primeiro funil), cadastro público, ativar imediatamente, termos.
2. Compartilhe o **link de cadastro** (`https://<domain>/affiliate/<program>/join`) ou crie parceiros manualmente em *Afiliados → + Afiliado*. Todo parceiro também é criado como contato com a tag `affiliate`.
3. Os parceiros entram na **área do parceiro** `https://<domain>/affiliate/<program>` com o e-mail (link de login válido por 30 minutos, de uso único, cookie próprio – separado dos logins de administrador e de membro). Para isso, o envio por SMTP precisa estar configurado em **Configurações → E-mail e SMS**; *Enviar link de login* no afiliado o envia manualmente.

Na área do parceiro: link e código pessoais, cliques, leads, vendas, comissão aberta/aprovada/paga, lista de comissões e pagamentos, dados próprios de pagamento (IBAN ou PayPal).

<a id="how-counting-works"></a>
### Como funciona a contagem

- **Clique:** uma requisição a uma página de funil/site, a um link de compra ou a uma página com o script de rastreamento com `?ref=<code>` de um parceiro ativo. O mesmo visitante ou a mesma conexão conta no máximo uma vez em 24 horas; cliques da conexão com a qual o parceiro entrou por último não contam. O ID do visitante e o hash da conexão de um clique são excluídos após dois dias; o clique em si (página, referrer, contado) permanece para os números.
- **Lead:** o visitante vira contato (formulário, compromisso, chat, compra) e tem um clique de parceiro dentro da duração do cookie. Quem foi indicado uma vez continua indicado.
- **Autoindicação** (mesmo contato ou mesmo e-mail do parceiro) não é contada e aparece na atividade.
- **Comissão:** toda fatura paga de um cliente indicado – marcada como paga manualmente, paga pelo Stripe ou comprada por um link de compra – gera uma comissão (status *aberta*). Renovações de assinatura (assinatura Stripe, faturas recorrentes) só se o programa permitir. Cada fatura conta apenas uma vez.
- **Cancelamento, reembolso, nota de crédito:** um reembolso do Stripe (`charge.refunded`, assine-o também no webhook do Stripe), uma fatura cancelada ou uma **nota de crédito / correção de fatura** da fatura → uma comissão aberta/aprovada é cancelada e, em caso de reembolso parcial ou nota de crédito parcial, é reduzida proporcionalmente (para notas de crédito, proporcional ao valor líquido creditado; uma nota de crédito já emitida antes do pagamento conta assim que a comissão é criada). Se a comissão já tiver sido paga ou estiver em um pagamento aberto, ela permanece como estava e é criado um **estorno** negativo, que é compensado no próximo pagamento – nunca mais do que foi pago. Um reembolso e uma nota de crédito para o mesmo dinheiro não contam duas vezes (vale a maior redução). O cancelamento de uma assinatura apenas encerra comissões futuras.

<a id="approving-and-paying-out"></a>
### Aprovar e pagar

1. *Comissões* (filtro “Aberto”) → marcar → **aprovar** (ou automaticamente pelo prazo de carência).
2. *Pagamentos* → **Criar pagamentos**: agrupa todas as comissões aprovadas por parceiro assim que o total atingir o valor mínimo de pagamento.
3. Baixe o **CSV** (todos os pagamentos abertos com IBAN/PayPal) ou o **arquivo SEPA** (`pain.001.001.03`, execução no dia seguinte) e envie-o no internet banking. O arquivo SEPA usa seu IBAN/BIC de **Configurações → Faturas**; parceiros do PayPal estão apenas no CSV.
4. Depois da transferência, clique em **Pago** – as comissões passam a aparecer como *pagas*.

Também: *Nota de crédito / correção* para lançamentos manuais (também negativos), *Cancelar* para comissões individuais.

<a id="workflows"></a>
### Automações

Gatilhos **“Novo afiliado”** (`affiliate.created`) e **“Comissão criada”** (`affiliate.commission_created`); `contactId` é, em cada caso, o contato do parceiro (por exemplo, e-mail de boas-vindas, “Você ganhou comissão”). Dados: `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` ou `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Relatórios de anúncios (Meta Ads e Google Ads)

*Atribuição → Rastreamento e contas de anúncios*. Todas as chaves são guardadas criptografadas e nunca são enviadas de volta ao navegador. O app busca os últimos 7 dias todos os dias (30 na primeira vez), porque as plataformas corrigem números retroativamente; “Buscar 30 dias” e “Buscar agora” estão disponíveis a qualquer momento.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Usuários → Usuários do sistema* → crie um usuário do sistema (a função Funcionário basta) e atribua a ele a **conta de anúncios** (permissão *Ver conta de anúncios*).
2. *Gerar token* para o seu app da Meta com a permissão **`ads_read`**, validade “Nunca”.
3. No app, informe: **ID da conta de anúncios** (`act_1234567890` ou só os dígitos) e o **token**. “Testar conexão” busca os últimos 7 dias.

O que é lido é `GET /v23.0/act_<id>/insights` (nível de campanha, por dia): gasto, impressões, cliques e leads (ação `lead`). A versão da API pode ser alterada, se necessário, por meio de `api_version` em `PUT /api/ads/accounts/meta`.

**Conversions API (opcional):** informe o ID do pixel/conjunto de dados do Gerenciador de Eventos e marque a caixa; o token acima então também precisa de acesso ao conjunto de dados (ou você informa um token CAPI separado, Gerenciador de Eventos → Configurações → *Gerar token de acesso*). São enviados `Lead` (primeiro contato por formulário, compromisso ou chat) e `Purchase` (cada fatura paga, com valor) como `action_source: system_generated` com e-mail/telefone/nome em hash, `external_id` e – se existir – `fbc` do `fbclid`. Cada conversão sai exatamente uma vez (`event_id` `lead_<contact>` / `purchase_<invoice>`); com o **código de teste** elas aparecem em *Eventos de teste*. A lista “Conversões enviadas” mostra status e erros. Privacidade: veja acima.

### Google Ads

A API do Google Ads precisa de quatro coisas – configure uma vez e depois ela funciona sozinha:

1. **Token de desenvolvedor:** Google Ads (conta de administrador/MCC) → *Ferramentas → Central de API*. Para contas próprias, o acesso “Explorer”/“Basic” basta; um token de teste só lê contas de teste.
2. **Cliente OAuth:** [Google Cloud Console](https://console.cloud.google.com) → crie um projeto → ative a *Google Ads API* → *APIs e serviços → Credenciais → ID do cliente OAuth* (tipo “Aplicativo da Web”, URI de redirecionamento autorizado `https://developers.google.com/oauthplayground`). Anote o ID do cliente e a chave secreta do cliente.
3. **Refresh token** (sem tela de login própria, manualmente): [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → ícone de engrenagem → *Use your own OAuth credentials* → informe ID/chave secreta do cliente → à esquerda, informe o escopo `https://www.googleapis.com/auth/adwords` → *Authorize APIs* com a conta Google que tem acesso à conta de anúncios → *Exchange authorization code for tokens* → copie o **refresh token**. (Se a tela de consentimento OAuth estiver em “Teste”, o token expira após 7 dias – defina-a como “Em produção”.)
4. **ID do cliente** da conta de anúncios (`123-456-7890`, no canto superior direito do Google Ads); se o acesso for por uma conta de administrador, informe também o ID dela como **ID da conta de administrador**.

O que é lido é `googleAds:searchStream` (API `v21`, alterável por `api_version`): custo, impressões, cliques e conversões por campanha e dia.

<a id="cpl-and-roas"></a>
### CPL e ROAS

*Atribuição → Anúncios: CPL e ROAS*: por campanha, gasto, cliques, CTR, leads segundo a plataforma, **leads no CRM** (contatos cujo `utm_campaign` corresponde ao nome ou ID da campanha – para campanhas do Meta com fonte facebook/instagram, para o Google com fonte google), **custo por lead** (gasto ÷ leads do CRM), **faturamento** (faturas pagas desses leads no período) e **ROAS** (faturamento ÷ gasto). Acima, o gasto por dia. Os leads contam pelo último toque (padrão) ou pelo primeiro, conforme sua escolha.

## API

| Área | Endpoints |
| --- | --- |
| Atribuição | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (mesmos parâmetros), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}`; filtro `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Afiliados | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Anúncios | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Público | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, área do parceiro `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Ferramentas MCP: `ghl_attribution_report` (leads, negócios, faturamento por fonte/campanha/funil) e `ghl_list_affiliates` (parceiros com números, sem dados bancários).
