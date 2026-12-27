[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · **Français** · [Português](stripe.pt.md) · [Italiano](stripe.it.md) · [Türkçe](stripe.tr.md) · [Bahasa Indonesia](stripe.id.md) · [हिन्दी](stripe.hi.md) · [日本語](stripe.ja.md) · [한국어](stripe.ko.md) · [العربية](stripe.ar.md) · [Українська](stripe.uk.md) · [简体中文](stripe.zh.md)

<a id="stripe-payments"></a>
# Paiements avec Stripe

Chaque sous-compte connecte **son propre compte Stripe**. Ensuite :

- **Factures :** le lien client (`/i/…`) de chaque facture ouverte affiche **« Payer maintenant (carte, SEPA, Apple Pay …) »**. Le bouton ouvre Stripe Checkout pour le **montant restant dû** avec l’adresse e-mail du client : une facture intacte avec toutes ses lignes (TTC, TVA incluse) ; si une partie est déjà payée, créditée par un avoir ou – sur une facture finale – déduite par des factures partielles, une seule ligne **« Facture de solde RE-… »** qui indique ce qui a été déduit (avec la mention de TVA, comme sur les lignes). S’il ne reste plus rien à payer, il n’y a pas de bouton. Après le paiement, la facture passe à **payée** (avec la date et la référence Stripe), le déclencheur de workflow **« Facture payée »** se déclenche et les webhooks sortants reçoivent `invoice.paid` (avec `via: "Stripe"`).
- **Produits :** chaque produit a un **lien d’achat** public `https://<domain>/buy/<product-id>` ou, avec un nom court, `…/buy/online-kurs`. Après un achat : le contact est créé ou identifié par l’adresse e-mail, une **facture payée** est créée (et envoyée automatiquement par e-mail si vous le souhaitez), le contact reçoit le tag **`kauf:<short-name>`** (p. ex. pour débloquer des cours) et le déclencheur de workflow **« Produit acheté »** se déclenche (`product.purchased` avec `contactId`, `productId`, `invoiceId`).
- Les **produits d’abonnement** (intervalle mensuel/annuel) fonctionnent comme des abonnements Stripe : chaque renouvellement crée ici une facture payée et, quand le client résilie, le tag d’achat est de nouveau retiré.
- Dans **Factures et devis**, « Stripe connecté » montre l’état et « via Stripe » marque les factures payées en ligne ; la facture indique quand elle a été payée et avec quelle référence (lien vers le tableau de bord Stripe).

**Autres prestataires de paiement :** en plus de Stripe, vous pouvez connecter **PayPal** (y compris « Payer plus tard ») et **Mollie** (iDEAL, virement SEPA, cartes, Klarna) – sous *Paramètres → Stripe et paiements*. La page d’achat demande alors « Payer avec », les factures reçoivent un second bouton à côté de « Payer maintenant » qui mène à la page de paiement (où l’on peut aussi utiliser des cartes cadeaux), et la [boutique en ligne](store.md) propose chaque prestataire connecté. Abonnements et plans de paiement restent chez Stripe. Configuration et déroulement : [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Configuration (5 minutes)

1. **Clé secrète :** tableau de bord Stripe → *Développeurs* → *Clés API* → « Clé secrète » (`sk_live_…` ; pour essayer, utilisez d’abord `sk_test_…` en mode test). Saisissez-la dans l’appli sous **Paramètres → Stripe** et enregistrez – l’appli vérifie aussitôt la clé (« Tester la connexion » fonctionne à tout moment).
2. **Webhook :** tableau de bord Stripe → *Développeurs* → *Webhooks* → **« Ajouter un point de terminaison »**
   - URL du point de terminaison : `https://<votre-domaine>/hooks/stripe/<locationId>` – l’adresse complète est affichée sous Paramètres → Stripe, prête à copier.
   - Événements : `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` ; pour les produits d’abonnement aussi `invoice.paid` et `customer.subscription.deleted`. Facultativement `charge.refunded` (déclencheur de workflow « Paiement remboursé »), `invoice.payment_failed` et `checkout.session.async_payment_failed` (déclencheur « Paiement échoué », [docs/workflow-actions.md](workflow-actions.md#triggers)) et `customer.subscription.deleted` (déclencheur « Abonnement résilié / terminé »). `charge.refunded` : les remboursements signalent `payment.refunded` (webhooks/workflows) et annulent les commissions d’affiliation ([docs/growth.md](growth.md#affiliate-manager)).
   - Pour le déclencheur **Paiement abandonné (panier abandonné)**, ajoutez aussi `checkout.session.expired` ([E-mail marketing](email-marketing.md#abandoned-cart)) : Stripe signale alors une page de paiement impayée après 24 heures.
   - Pour les [plans de paiement](payment-plans.md) et les [relances](dunning.md), ajoutez aussi : `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (et `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` comme ci-dessus). Pour les plans de paiement et abonnements, configurez **Smart Retries** dans Stripe sous *Paramètres → Abonnements et e-mails → Paiements échoués*.
   - Après la création, affichez le **secret de signature** du point de terminaison (`whsec_…`) et saisissez-le sous Paramètres → Stripe.
3. **Moyens de paiement :** tableau de bord Stripe → *Paramètres* → *Moyens de paiement*. Checkout affiche automatiquement tout ce qui y est actif (carte, prélèvement SEPA, Apple Pay, Google Pay, Klarna …). Apple Pay n’a pas besoin de vérification de domaine propre avec Stripe Checkout.

La clé et le secret de signature sont enregistrés chiffrés et jamais renvoyés au navigateur (seulement `sk_test_…abcd` comme indice). « Déconnecter » supprime les deux ; « Payer maintenant » et les liens d’achat sont alors désactivés.

<a id="buy-links"></a>
## Liens d’achat

Produits → copiez le **« Lien d’achat »** sur le produit et ajustez-le avec l’icône d’engrenage :

| Réglage | Effet |
| --- | --- |
| Nom court | `/buy/<short-name>` au lieu de l’ID du produit (unique sur tous les sous-comptes) |
| Tag pour les acheteurs | Par défaut `kauf:<short-name>` (sans nom court : tiré du nom du produit) |
| Redirection après l’achat | p. ex. la page du cours ou une page de remerciement (`https://…`) ; sinon l’appli affiche une page de remerciement |
| Lien d’achat actif | Désactivé = page inaccessible |

Le lien ouvre une petite page produit avec le prix (TTC) et « Acheter maintenant » – avec un order bump et un champ de code de réduction s’ils sont configurés (voir ci-dessous). Ajouter `?email=kunde@example.com` au lien préremplit l’adresse e-mail dans Stripe (pratique depuis les funnels ou les e-mails).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell et codes de réduction

Aussi dans la boîte de dialogue d’engrenage du lien d’achat, enregistré avec *Enregistrer*. Cela ne nécessite **aucune autre clé ni autre événement de webhook**.

| Réglage | Effet |
| --- | --- |
| Order bump | Un second produit (achat unique, même devise) comme case à cocher sur la page d’achat, avec son propre texte. Si coché → seconde ligne dans Stripe Checkout ; la facture payée contient les deux lignes (chacune avec son propre taux de taxe). Le contact reçoit les deux tags d’achat, « Produit acheté » se déclenche pour les deux produits (l’événement du bump porte `via: "order_bump"`). Fonctionne aussi pour les produits d’abonnement (le bump est facturé une fois avec le premier paiement). |
| Upsell en un clic | Un produit (achat unique) proposé juste après le paiement. Pour cela, Checkout crée un client Stripe et enregistre le moyen de paiement (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). « Oui, l’ajouter » débite sans rien ressaisir (PaymentIntent `off_session`, `confirm`) ; cela crée sa propre facture payée, avec tag et « Produit acheté » comme pour tout achat. Si la banque demande une confirmation (3-D Secure, `authentication_required`) ou que la carte est refusée, le client continue sur une page de paiement Stripe normale pour le produit d’upsell (client et e-mail préremplis). « Non merci » mène à la page de remerciement ou à la redirection du produit principal. L’offre est valable une heure et ne peut être acceptée qu’une fois. Seulement après des achats uniques (pas après des abonnements). La boîte de dialogue montre combien de fois elle a été proposée et acceptée. |
| Codes de réduction | Vos propres codes par produit : pourcentage ou montant fixe (TTC), éventuellement avec une date d’expiration et un nombre maximal d’utilisations, et peuvent être désactivés. Les acheteurs saisissent le code sur la page d’achat (vérifié instantanément, le total est mis à jour) ; Checkout débite le prix réduit et la facture affiche la réduction comme ligne propre. S’applique au produit principal, achats uniques seulement. Avec un maximum, une utilisation est réservée pendant qu’un acheteur est sur la page de paiement Stripe : la page expire après 31 minutes et, si l’achat n’est pas finalisé, le code est de nouveau libre (un paiement SEPA le retient jusqu’à la réponse de la banque) – ainsi un code « pour les 10 premiers » n’est distribué que dix fois, même avec de nombreux acheteurs simultanés. |
| Autoriser les codes promo Stripe | Affiche le champ des codes promotionnels sur la page de paiement Stripe (`allow_promotion_codes`). Vous créez les codes dans le tableau de bord Stripe (*Catalogue de produits → Coupons*). La réduction accordée par Stripe apparaît sur la facture comme ligne « Coupon (Stripe) ». Si l’un de vos propres codes de réduction est utilisé, le champ Stripe est désactivé. |

**Pour l’upsell dans le tableau de bord Stripe :** rien de plus – cartes, Apple Pay, Google Pay et SEPA peuvent être enregistrés pour des paiements ultérieurs. Avec SEPA, le paiement de l’upsell est d’abord « en cours de traitement » ; l’appli interroge Stripe toutes les 10 minutes et émet la facture dès que l’argent est confirmé.

**Tests A/B :** les liens d’achat sur des pages de funnel avec un test A/B en cours reçoivent automatiquement l’ID du visiteur (`?ab=…`) ; il traverse la page d’achat jusque dans les métadonnées de Checkout afin que l’achat soit attribué à la bonne variante.

<a id="what-happens-when-someone-pays"></a>
## Ce qui se passe quand quelqu’un paie

- Stripe signale le paiement à `/hooks/stripe/<locationId>`. La signature (`Stripe-Signature`, HMAC-SHA256 sur horodatage + corps) est vérifiée ; plus ancienne que 5 minutes ou incorrecte → rejetée.
- Chaque événement n’est traité qu’une fois (Stripe répète les webhooks en cas d’erreur). Une facture n’est jamais marquée « payée » deux fois, et un achat ne crée jamais deux factures.
- Quand le client revient de Stripe, l’appli interroge directement Stripe – la facture s’affiche donc comme payée aussitôt, même si le webhook est encore en route.
- Le **prélèvement SEPA** prend quelques jours : tant que Stripe n’a pas confirmé l’argent (`checkout.session.async_payment_succeeded`), le paiement est « en cours de traitement ». Entre-temps, la facture affiche une mention indiquant qu’un paiement est en cours de traitement au lieu de « Payer maintenant », et n’ouvre pas de seconde page de paiement (le client paierait deux fois) ; après trois semaines sans réponse, le bouton revient. En cas d’échec, cela figure dans l’activité du contact, et la facture peut de nouveau être payée en ligne.
- Un double clic sur « Payer maintenant » ouvre une seule page de paiement, pas deux ; quiconque revient dans les 30 minutes obtient la même (tant que le montant restant dû est le même).
- Ce qui arrive est ce qui est comptabilisé – jamais plus que ce qui est dû : le montant restant dû fait passer la facture à payée, tout montant inférieur est comptabilisé comme **paiement partiel** (la facture reste ouverte avec le solde). Si davantage arrive – par exemple parce qu’un virement ou un avoir est intervenu entre l’ouverture de la page de paiement et le paiement – seul le montant restant dû est comptabilisé. Chaque écart (trop, trop peu, autre devise, argent pour une facture sans solde) apparaît dans le journal de la facture (`payment.mismatch`) et dans l’activité du contact, pour qu’un remboursement ne soit pas oublié. Un même paiement (nouvel essai du webhook, événement PaymentIntent, retour de Stripe) n’est comptabilisé qu’une fois.
- Les liens d’achat et paiements Stripe créent des factures **figées** avec le numéro suivant de la plage de numéros de facture (GoBD, voir [invoicing.md](invoicing.md)) ; un brouillon est figé lorsqu’il est payé. Un remboursement dans Stripe n’annule pas la facture à lui seul – vous le faites avec « Annuler la facture » sur la facture (cela se fait automatiquement seulement pour les réservations de rendez-vous avec paiement).

<a id="testing"></a>
## Tests

En mode test (`sk_test_…`), payez avec la carte de test `4242 4242 4242 4242`, n’importe quelle date d’expiration future et n’importe quel code de sécurité. En local, sans adresse publique, la [CLI Stripe](https://docs.stripe.com/stripe-cli) transmet les webhooks :

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
