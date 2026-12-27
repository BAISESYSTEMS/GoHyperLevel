[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · [Français](stripe.fr.md) · **Português** · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Pagamentos com Stripe

Cada subconta conecta **a sua própria conta Stripe**. Depois disso:

- **Faturas:** o link do cliente (`/i/…`) de toda fatura em aberto mostra **“Pagar agora (cartão, SEPA, Apple Pay …)”**. O botão abre o Stripe Checkout para o **valor em aberto** com o endereço de e-mail do cliente: uma fatura intacta com todos os seus itens (bruto, com IVA); se parte dela já foi paga, estornada com uma nota de crédito ou – numa fatura final – abatida por faturas parciais, uma única linha **“Fatura do saldo restante RE-…”** que nomeia o que foi abatido (com a observação do IVA, como nos itens). Se nada mais estiver em aberto, não há botão. Após o pagamento, a fatura passa a **paga** (com a data e a referência do Stripe), o gatilho de automação **“Fatura paga”** dispara e os webhooks de saída recebem `invoice.paid` (com `via: "Stripe"`).
- **Produtos:** todo produto tem um **link de compra** público `https://<domain>/buy/<product-id>` ou, com um nome curto, `…/buy/online-kurs`. Após uma compra: o contato é criado ou identificado pelo endereço de e-mail, uma **fatura paga** é criada (e enviada por e-mail automaticamente, se você quiser), o contato recebe a tag **`kauf:<short-name>`** (por exemplo, para liberar cursos) e o gatilho de automação **“Produto comprado”** dispara (`product.purchased` com `contactId`, `productId`, `invoiceId`).
- **Produtos de assinatura** (intervalo mensal/anual) funcionam como assinaturas do Stripe: cada renovação cria aqui uma fatura paga e, quando o cliente cancela, a tag de compra é removida de novo.
- Em **Faturas e orçamentos**, “Stripe conectado” mostra o status e “via Stripe” marca as faturas pagas online; a fatura mostra quando foi paga e com qual referência (link para o painel do Stripe).

**Outros provedores de pagamento:** além do Stripe, você pode conectar o **PayPal** (inclusive “Pagar depois”) e o **Mollie** (iDEAL, transferência SEPA, cartões, Klarna) – em *Configurações → Stripe e pagamentos*. A página de compra então pergunta “Pagar com”, as faturas ganham um segundo botão ao lado de “Pagar agora” que leva à página de pagamento (onde também é possível resgatar vales-presente) e a [loja online](store.md) oferece todos os provedores conectados. Assinaturas e planos de pagamento ficam com o Stripe. Configuração e fluxo: [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Configuração (5 minutos)

1. **Chave secreta:** painel do Stripe → *Developers* → *API keys* → “Secret key” (`sk_live_…`; para experimentar, use primeiro `sk_test_…` no modo de teste). Informe-a no app em **Configurações → Stripe** e salve – o app verifica a chave na hora (“Testar conexão” funciona a qualquer momento).
2. **Webhook:** painel do Stripe → *Developers* → *Webhooks* → **“Add endpoint”**
   - URL do endpoint: `https://<your-domain>/hooks/stripe/<locationId>` – o endereço pronto aparece em Configurações → Stripe, pronto para copiar.
   - Eventos: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`; para produtos de assinatura também `invoice.paid` e `customer.subscription.deleted`. Opcionalmente `charge.refunded` (gatilho de automação “Pagamento reembolsado”), `invoice.payment_failed` e `checkout.session.async_payment_failed` (gatilho “Pagamento falhou”, [docs/workflow-actions.md](workflow-actions.md#triggers)) e `customer.subscription.deleted` (gatilho “Assinatura cancelada / encerrada”). `charge.refunded`: reembolsos reportam `payment.refunded` (webhooks/automações) e estornam comissões de afiliados ([docs/growth.md](growth.md#affiliate-manager)).
   - Para o gatilho **Checkout abandonado (abandono de carrinho)**, adicione também `checkout.session.expired` ([E-mail marketing](email-marketing.md#abandoned-cart)): com ele, o Stripe informa uma página de pagamento não paga após 24 horas.
   - Para [planos de pagamento](payment-plans.md) e [cobrança de inadimplência](dunning.md), adicione também: `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (e `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` como acima). Para planos de pagamento e assinaturas, configure o **Smart Retries** no Stripe em *Settings → Subscriptions and emails → Failed payments*.
   - Depois de criá-lo, revele o **segredo de assinatura** do endpoint (`whsec_…`) e informe-o em Configurações → Stripe.
3. **Formas de pagamento:** painel do Stripe → *Settings* → *Payment methods*. O Checkout mostra automaticamente tudo o que estiver ativo ali (cartão, débito direto SEPA, Apple Pay, Google Pay, Klarna …). O Apple Pay não precisa de verificação de domínio própria com o Stripe Checkout.

A chave e o segredo de assinatura são guardados criptografados e nunca são enviados de volta ao navegador (apenas `sk_test_…abcd` como dica). “Desconectar” apaga ambos; “Pagar agora” e os links de compra ficam então desativados.

<a id="buy-links"></a>
## Links de compra

Produtos → copie o **“Link de compra”** no produto e ajuste-o com o ícone de engrenagem:

| Ajuste | Efeito |
| --- | --- |
| Nome curto | `/buy/<short-name>` em vez do ID do produto (único em todas as subcontas) |
| Tag para compradores | Padrão `kauf:<short-name>` (sem nome curto: tirado do nome do produto) |
| Redirecionamento após a compra | por exemplo, a página do curso ou uma página de agradecimento (`https://…`); caso contrário, o app mostra uma página de agradecimento |
| Link de compra ativo | Desligado = página inacessível |

O link abre uma pequena página do produto com o preço (bruto) e “Comprar agora” – com um order bump e um campo de código de desconto, se configurados (veja abaixo). Acrescentar `?email=kunde@example.com` ao link preenche previamente o endereço de e-mail no Stripe (útil a partir de funis ou e-mails).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell e códigos de desconto

Também no diálogo de engrenagem do link de compra, salvo com *Salvar*. Não exige **nenhuma outra chave nem outros eventos de webhook**.

| Ajuste | Efeito |
| --- | --- |
| Order bump | Um segundo produto (compra única, mesma moeda) como caixa de seleção na página de compra, com texto próprio. Se marcado → segundo item no Stripe Checkout; a fatura paga contém os dois itens (cada um com sua alíquota). O contato recebe as duas tags de compra, “Produto comprado” dispara para os dois produtos (o evento do bump leva `via: "order_bump"`). Também funciona em produtos de assinatura (o bump é cobrado uma vez, com o primeiro pagamento). |
| Upsell com um clique | Um produto (compra única) oferecido logo após o pagamento. Para isso, o Checkout cria um cliente no Stripe e salva a forma de pagamento (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). “Sim, adicionar” cobra sem digitar nada de novo (PaymentIntent `off_session`, `confirm`); cria uma fatura paga própria, com tag e “Produto comprado” como em qualquer compra. Se o banco pedir confirmação (3-D Secure, `authentication_required`) ou o cartão for recusado, o cliente segue para uma página de pagamento normal do Stripe para o produto do upsell (cliente e e-mail preenchidos). “Não, obrigado” leva à página de agradecimento ou ao redirecionamento do produto principal. A oferta vale por uma hora e só pode ser aceita uma vez. Somente após compras únicas (não após assinaturas). O diálogo mostra quantas vezes foi oferecida e aceita. |
| Códigos de desconto | Seus próprios códigos por produto: percentual ou valor fixo (bruto), opcionalmente com data de validade e número máximo de resgates, e podem ser desativados. Os compradores informam o código na página de compra (verificado na hora, o total é atualizado); o Checkout cobra o preço reduzido e a fatura mostra o desconto em uma linha própria. Vale para o produto principal, só para compras únicas. Com um máximo, um resgate fica reservado enquanto o comprador está na página de pagamento do Stripe: a página expira após 31 minutos e, se a compra não for concluída, o código fica livre de novo (um pagamento SEPA o segura até o banco responder) – assim, um código “para os 10 primeiros” sai só dez vezes, mesmo com muitos compradores simultâneos. |
| Permitir códigos de cupom do Stripe | Mostra o campo de códigos promocionais na página de pagamento do Stripe (`allow_promotion_codes`). Você cria os códigos no painel do Stripe (*Product catalog → Coupons*). O desconto concedido pelo Stripe aparece na fatura como uma linha “Cupom (Stripe)”. Se um dos seus próprios códigos de desconto for resgatado, o campo do Stripe fica desligado. |

**Para o upsell no painel do Stripe:** nada de extra – cartões, Apple Pay, Google Pay e SEPA podem ser salvos para pagamentos futuros. Com SEPA, o pagamento do upsell fica primeiro “em processamento”; o app consulta o Stripe a cada 10 minutos e emite a fatura assim que o dinheiro for confirmado.

**Testes A/B:** links de compra em páginas de funil com um teste A/B em andamento recebem automaticamente o ID do visitante (`?ab=…`); ele segue pela página de compra até os metadados do Checkout, para que a compra seja atribuída à variante certa.

<a id="what-happens-when-someone-pays"></a>
## O que acontece quando alguém paga

- O Stripe informa o pagamento a `/hooks/stripe/<locationId>`. A assinatura (`Stripe-Signature`, HMAC-SHA256 sobre timestamp + corpo) é verificada; mais velha que 5 minutos ou errada → rejeitada.
- Cada evento é processado apenas uma vez (o Stripe repete webhooks em caso de erro). Uma fatura nunca é marcada como “paga” duas vezes, e uma compra nunca cria duas faturas.
- Quando o cliente volta do Stripe, o app consulta o Stripe diretamente – assim a fatura aparece como paga de imediato, mesmo que o webhook ainda esteja a caminho.
- O **débito direto SEPA** leva alguns dias: até o Stripe confirmar o dinheiro (`checkout.session.async_payment_succeeded`), o pagamento fica “em processamento”. Nesse meio-tempo, a fatura mostra um aviso de que um pagamento está sendo processado em vez de “Pagar agora” e não abre uma segunda página de pagamento (o cliente pagaria duas vezes); após três semanas sem resposta, o botão volta. Se falhar, isso aparece na atividade do contato e a fatura pode ser paga online de novo.
- Um clique duplo em “Pagar agora” abre uma página de pagamento, não duas; quem voltar em até 30 minutos recebe a mesma (enquanto o valor em aberto for o mesmo).
- O que chega é o que é lançado – nunca mais do que está em aberto: o valor em aberto deixa a fatura paga, qualquer valor menor é lançado como **pagamento parcial** (a fatura continua em aberto com o restante). Se chegar mais – por exemplo, porque uma transferência bancária ou nota de crédito entrou entre abrir a página de pagamento e pagar – só o valor em aberto é lançado. Toda divergência (a mais, a menos, outra moeda, dinheiro para uma fatura sem nada em aberto) aparece no registro da fatura (`payment.mismatch`) e na atividade do contato, para que um reembolso não seja esquecido. O mesmo pagamento (nova tentativa de webhook, evento PaymentIntent, retorno do Stripe) é lançado apenas uma vez.
- Links de compra e pagamentos do Stripe criam faturas **finalizadas** com o próximo número da faixa de numeração de faturas (GoBD, veja [invoicing.md](invoicing.md)); um rascunho é finalizado quando é pago. Um reembolso no Stripe não cancela a fatura por si só – você faz isso com “Cancelar fatura” na fatura (somente em agendamentos de compromisso com pagamento isso acontece automaticamente).

<a id="testing"></a>
## Testar

No modo de teste (`sk_test_…`), pague com o cartão de teste `4242 4242 4242 4242`, qualquer data de validade futura e qualquer código de segurança. Localmente, sem endereço público, o [Stripe CLI](https://docs.stripe.com/stripe-cli) encaminha os webhooks:

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
