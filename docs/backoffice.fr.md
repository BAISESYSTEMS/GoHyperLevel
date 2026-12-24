[English](backoffice.md) · [Español](backoffice.es.md) · **Français** · [Português](backoffice.pt.md) · [Italiano](backoffice.it.md) · [Türkçe](backoffice.tr.md) · [Bahasa Indonesia](backoffice.id.md) · [हिन्दी](backoffice.hi.md) · [日本語](backoffice.ja.md) · [한국어](backoffice.ko.md) · [العربية](backoffice.ar.md) · [Українська](backoffice.uk.md) · [简体中文](backoffice.zh.md)

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back-Office : comptabilité (light), stocks et RH

Trois domaines dans le même système que le CRM, pour les petites entreprises allemandes : **Comptabilité** (Buchhaltung light, préparation pour le conseiller fiscal (Steuerberater)), **Stocks et achats** (stock et approvisionnement) et **RH** (bases de la gestion du personnel). Groupe de menu **Back-Office** ; chaque domaine a sa propre autorisation (`accounting`, `inventory`, `personal`) et, en mode SaaS, doit faire partie de l'abonnement.

> **Mention légale – à lire impérativement.**
> La comptabilité est une **« Buchhaltung light, Vorbereitung für den Steuerberater »** (comptabilité light, préparation pour le conseiller fiscal). Ce n'est **pas un logiciel de comptabilité certifié**, elle ne dispose **d'aucune certification GoBD**, elle ne constitue **pas un conseil fiscal** et elle ne **transmet rien à l'administration fiscale** (pas d'ELSTER). Elle suit les principes GoBD là où c'est praticable (voir le tableau ci-dessous), mais la conformité GoBD d'un processus de comptabilisation dépend de la manière dont une entreprise l'utilise, de sa documentation de procédure et de son conseiller fiscal (Steuerberater) – et non de ce logiciel. Chaque rapport et chaque export est destiné à être vérifié et finalisé avec le conseiller fiscal. Les montants sont en EUR (le champ devise est conservé dans les données). La même mention est affichée en haut de l'écran de comptabilité, dans les rapports et dans la réponse de statut (`disclaimer`).

Sommaire : [Autorisations](#permissions-and-who-sees-what) · [Comptabilité](#1-bookkeeping-light) · [Stocks](#2-stock-and-purchasing) · [RH](#3-hr-basics) · [Agents, workflows, API](#agents-workflows-and-api) · [Points d'accroche pour d'autres modules](#hooks-for-other-modules) · [Auto-hébergement](#self-hosting-checklist) · [Non inclus](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Autorisations et qui voit quoi

| Domaine | Ouvre | Remarques |
| --- | --- | --- |
| `accounting` – Comptabilité (Pièces justificatives, Écritures, Rapports) | `/api/accounting/*` | Les membres ont besoin de la case cochée ; les administrateurs d'agence l'ont toujours. |
| `inventory` – Stocks et achats | `/api/inventory/*` | |
| `personal` – RH (Collaborateurs, Absences) | `/api/hr/*` | **Doit être accordée explicitement.** Un accès avec « tous les domaines » (la valeur par défaut des accès client) n'obtient *pas* les RH – les données RH sont trop sensibles pour une valeur par défaut. Les administrateurs d'agence l'ont toujours. |

Les RH disposent d'un second verrou pour les **champs sensibles** (salaire, IBAN, numéro fiscal, numéro de sécurité sociale, classe d'imposition, caisse d'assurance maladie, date de naissance) et pour les documents marqués « sensibles » : seuls les administrateurs d'agence et les personnes que les RH inscrivent sous *RH → Paramètres → Accès aux données sensibles* y ont accès, uniquement dans une session de navigateur (jamais avec des clés API, MCP, jetons mobiles), et chaque lecture et modification est inscrite au journal d'audit (qui, quelle personne – jamais les valeurs). Tous les autres – y compris le personnel RH qui ne figure pas sur cette liste – voient les données contractuelles, mais pas ces champs.

Chaque accès ne voit **que sa propre fiche** sous *RH → Mon espace* (`/api/me/hr/*`) : données contractuelles (sans notes internes), solde de congés, ses propres absences, documents que les RH ont partagés avec la personne, ses checklists et – si elle encadre des personnes – les demandes de son équipe. Le calendrier d'équipe nécessite une fiche collaborateur (ou des droits RH/manager), car il affiche les noms des collègues.

<a id="1-bookkeeping-light"></a>
## 1. Comptabilité light

<a id="what-is-implemented-against-the-gobd-principles"></a>
### Ce qui est mis en œuvre au regard des principes GoBD

| Principe | Dans le système | Non couvert |
| --- | --- | --- |
| Les écritures ne peuvent être ni modifiées ni supprimées (Unveränderbarkeit) | Les écritures comptabilisées et leurs lignes sont immuables au niveau de la base de données (des triggers SQLite refusent `UPDATE`/`DELETE`). Une correction est une **écriture d'extourne (Storno)** qui inverse débit et crédit et référence l'écriture d'origine ; l'original est conservé. Les écritures portent un hash SHA-256 chaîné à l'écriture précédente (`GET /api/accounting/verify` recalcule la chaîne et signale la première rupture). | Quiconque a un accès direct au fichier de base de données peut toujours remplacer le fichier entier – c'est une question d'hébergement (sauvegardes, contrôle d'accès), pas quelque chose qu'un logiciel à l'intérieur du fichier peut résoudre. |
| Traçabilité (Nachvollziehbarkeit) | Chaque écriture a un numéro séquentiel, une date, un libellé, une source (facture, paiement, pièce justificative, banque, Stripe, manuelle), l'utilisateur et un lien vers le document. La **piste d'audit** comptable (`acc_audit`, en ajout seul, jamais purgée) enregistre qui a fait quoi et quand. | La documentation de procédure (Verfahrensdokumentation) relève de l'entreprise elle-même. |
| Exhaustivité et ordre | Numéros séquentiels sans trous ; le journal peut être exporté en CSV. | |
| Archive des pièces (Belegarchiv) | Les pièces justificatives sont archivées dès leur arrivée (téléversement, photo prise au téléphone, e-mail transféré) avec leur **hash SHA-256**, écrites une seule fois, jamais écrasées ni supprimées. `GET /api/accounting/documents/:id/verify` recalcule le hash du fichier sur le disque. Les doublons exacts (même hash) sont reconnus. | Les durées de conservation et la suppression à leur expiration ne sont pas automatisées. L'effacement d'un *contact* au titre de la protection des données ne supprime que le lien vers le contact ; les écritures restent (obligation de conservation). |
| Clôture d'une période (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` fige tous les mois jusqu'à ce mois inclus. Un verrouillage **ne peut pas être annulé** ; aucune écriture (pas même une extourne) n'est acceptée dans un mois figé – les corrections vont dans la période en cours. | |
| Actualité (Zeitgerechtigkeit) | La date de comptabilisation des écritures automatiques suit le document (date de facture, date de paiement, date bancaire) ; le système enregistre quand elles ont été passées. | |

<a id="set-up"></a>
### Configuration

*Comptabilité → Paramètres* (ou `POST /api/accounting/setup {standard: "skr03"|"skr04"}`) : le plan comptable (SKR03 ou SKR04, une sélection pratique d'environ 150 comptes, extensible), le **mappage** des rôles dont les écritures automatiques ont besoin (banque, créances, dettes, chiffre d'affaires 19/7/0 %, comptes de TVA, compte de transit Stripe, frais Stripe, …), si l'entreprise applique la TVA normale ou le régime des petites entreprises (§ 19 UStG), l'**imposition Soll ou Ist** (TVA selon la date de facture ou selon l'encaissement), le premier mois de l'exercice, et les numéros DATEV (numéro de conseiller et numéro de client, longueur des comptes). Rien n'est comptabilisé avant que le domaine ait été configuré pour le sous-compte.

<a id="receipts-inbox-belege"></a>
### Boîte de réception des pièces (Pièces justificatives)

1. **Faire entrer une pièce :** téléversement (PDF, PNG/JPEG/WebP/HEIC, factures XML ; 8 Mo), photo prise au téléphone via l'API mobile, ou **transfert par e-mail** – un service de transfert d'e-mails (Cloudflare Email Workers, Make, Zapier, n8n …) envoie les pièces jointes en JSON à `POST /hooks/<sub-account>/receipts?key=…`. La clé est affichée sous *Paramètres → Boîte aux lettres des pièces* et peut être renouvelée ; elle est stockée scellée. Une liste d'expéditeurs autorisés peut restreindre qui peut envoyer.
2. **La lire :**
   - Les formats **XRechnung / ZUGFeRD (CII) / UBL** sont lus *exactement* à partir du XML (y compris le XML intégré dans un PDF ZUGFeRD) – fournisseur, numéro, date, HT/TVA/TTC par taux, échéance, IBAN – avec un petit analyseur XML sûr (pas d'entités, pas de références externes).
   - Sinon, l'**IA** lit les PDF et les photos si le sous-compte dispose d'une connexion IA dont le modèle prend en charge la vision (*Paramètres → IA*, Anthropic ou OpenAI). Le résultat est traité comme des **données non fiables** : chaque champ est validé (dates, montants, taux 0/7/19, HT + TVA = TTC), les valeurs invraisemblables sont écartées, et la pièce attend toujours dans *Vérification* qu'une personne la contrôle.
   - Sans connexion capable de vision, les champs sont saisis **à la main** ; rien d'autre ne change.
   - Le système propose le **compte de charges** à partir du fournisseur (appris des pièces précédentes du même fournisseur) ou à partir de mots-clés (carburant, logiciel, téléphone, déplacement …).
3. **Vérifier et comptabiliser :** fournisseur, date, montants par taux de TVA, compte, payé ou ouvert (dette). La comptabilisation crée l'écriture (charge, TVA déductible, banque ou dette) liée au document archivé. Les achats en autoliquidation (§ 13b) utilisent le code `rc19` (le montant est HT ; le système comptabilise la taxe autoliquidée et la TVA déductible correspondante).

<a id="tax-codes"></a>
### Codes de taxe

| Code | Signification | Déclaration de TVA (Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Chiffre d'affaires avec TVA à 19 % / 7 % | 81 / 86 (base) | 3 / 2 |
| `ust0` | Chiffre d'affaires exonéré | – | – |
| `ust_ig` | Livraison intracommunautaire (exonérée) | 41 | – |
| `ust_export` | Exportation (exonérée) | 43 | – |
| `ust_rc` | Autoliquidation, le destinataire doit la taxe | 21 | – |
| `kl` | Petite entreprise (§ 19), sans TVA | – | – |
| `vst19` / `vst7` | TVA déductible 19 % / 7 % | 66 | 9 / 8 |
| `vst0` | Charge sans TVA déductible | – | – |
| `rc19` | Achat § 13b, 19 % autoliquidée | 46 / 47 (base / taxe), TVA déductible 67 | 94 |

Une écriture a un compte au débit, un compte au crédit, un montant (TTC ; pour `rc19` le HT), un code de taxe, et se décompose en **lignes équilibrées** (la somme des débits est égale à la somme des crédits, toujours, par écriture – vérifié dans le code et de nouveau avant la validation). L'arrondi se fait au centime entier, la demie étant arrondie en s'éloignant de zéro.

<a id="auto-posting"></a>
### Comptabilisation automatique

Avec *Paramètres → Comptabilisation automatique* activée (chaque partie séparément), HyperLevel comptabilise de lui-même :

- les **factures** lorsqu'elles sont émises (envoyées / ouvertes) : créance contre chiffre d'affaires et TVA collectée par taux (19/7/0 %) ; factures de petite entreprise sans TVA ; factures en autoliquidation, intracommunautaires, à l'exportation et exonérées sur leurs propres comptes de chiffre d'affaires (selon le traitement fiscal de la facture). Uniquement les factures finalisées – les brouillons ne sont jamais comptabilisés. Une facture annulée est extournée par sa **facture d'annulation (Stornorechnung)**, et un **avoir** est comptabilisé en sens inverse avec le numéro d'origine comme référence ; sur une facture finale, les factures partielles déduites sont soustraites ([invoicing.md](invoicing.md)).
- les **paiements** (marqués payés, paiements partiels, Stripe Checkout) à la date de paiement : banque (ou compte de transit Stripe) contre la créance. La comptabilisation est idempotente : chaque source a une clé (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …), si bien qu'une nouvelle tentative ou un second démarrage ne comptabilise jamais deux fois, et le solde est vérifié par rapport au grand livre.
- **Stripe :** les paiements par carte vont sur un **compte de transit** (1360 / 1460) ; un versement comptabilise transit → banque et les frais (lus dans les balance transactions) sur le compte de frais ; les remboursements sont contre-passés. Cela nécessite le webhook Stripe du module Stripe (`payout.paid`, `charge.refunded` …) – aucun identifiant supplémentaire.
- Un traitement périodique en arrière-plan sert de filet de sécurité pour tout ce qui a été manqué pendant que le serveur était arrêté.
- **Coexistence avec Norman :** les factures qui ont été liées à Norman (le badge dans la liste des factures) sont comptabilisées du côté de Norman si vous utilisez les deux. Activez *Ignorer les factures liées à Norman* (`autopost.skip_linked`) afin qu'elles ne soient pas comptabilisées deux fois ici.

`POST /api/accounting/autopost/run` lance le rattrapage à la main.

<a id="bank-import-and-matching"></a>
### Import bancaire et rapprochement

*Banque → Import* : **CSV** (les exports habituels des banques allemandes : détection de l'en-tête, séparateurs `;` ou `,`, formats de date et de montant avec virgule décimale, colonnes débit/crédit ou montants signés, UTF-8 et Windows-1252) et **CAMT.053** (XML, relevé bank-to-customer). Chaque ligne reçoit une clé de dédoublonnage (date, montant, libellé, contrepartie), si bien qu'importer à nouveau le même fichier n'ajoute rien.

*Banque → Connecter un compte bancaire* (synchronisation bancaire) : les transactions comptabilisées d'un compte professionnel arrivent d'elles-mêmes via **Enable Banking** – un prestataire d'accès PSD2 agréé qui atteint presque toutes les banques et Sparkassen allemandes. Lecture seule : soldes et transactions comptabilisées, aucun paiement. L'agence enregistre une seule fois une application Enable Banking (*Accès agence* : ID d'application + clé privée RSA, stockée scellée ; l'URL de redirection `…/oauth/bank/enablebanking/callback` est saisie chez Enable Banking). Une personne disposant du droit « Paramètres » choisit ensuite la banque, se connecte auprès de la banque elle-même (HyperLevel ne voit jamais le mot de passe bancaire) et le consentement dure jusqu'à 180 jours – la carte avertit 14 jours avant son expiration et propose « Reconnecter ». La première synchronisation commence le lendemain de la dernière ligne déjà importée depuis un fichier de relevé de ce compte (sinon 90 jours en arrière), de sorte que les imports de fichiers et la synchronisation ne se recoupent pas ; les lignes portant la référence propre de la banque sont indexées par IBAN + référence. Ensuite, une tâche en arrière-plan lit chaque connexion environ toutes les 8 heures (les banques autorisent quatre lectures sans surveillance par jour au titre de la PSD2) ; « Récupérer maintenant » transmet l'IP et le navigateur de la personne, ce qui en fait une lecture en présence du titulaire du compte. Les nouvelles lignes sont aussitôt rapprochées des factures et pièces ouvertes ; les transactions en attente (pas encore comptabilisées) sont ignorées. « Déconnecter » met fin au consentement auprès de la banque ; les lignes déjà récupérées restent. Serveur : `server/services/bank-sync.ts` (client, mappage), `server/modules/accounting-bank-sync.ts` (routes, tâche).

Le rapprochement propose, pour chaque ligne, des factures ouvertes (argent entrant) ou des pièces ouvertes (argent sortant) avec un score calculé à partir du numéro de facture dans le motif (60), du montant (35) et du nom de la contrepartie (15) ; à partir de 50 points, c'est un candidat, et un candidat unique et net est présélectionné. **Rien n'est comptabilisé sans un clic** (*Confirmer*) : la confirmation comptabilise le paiement à la **date bancaire** (paiements partiels autorisés), `book` passe une ligne sur un compte de votre choix (frais, intérêts, privé), `ignore` la masque. Tout cela peut être réinitialisé tant que la période n'est pas figée.

<a id="reports"></a>
### Rapports

Tous les rapports sont calculés à partir du grand livre et sont des aperçus destinés au conseiller fiscal.

- **EÜR** (comptabilité de trésorerie, selon les entrées/sorties) : recettes et dépenses d'exploitation par groupe, TVA collectée et payée, TVA versée à l'administration fiscale, amortissement des immobilisations présenté comme achats d'immobilisations, bénéfice. Les opérations à crédit comptent lorsque le règlement est comptabilisé (au prorata pour les paiements partiels) ; la taxe en autoliquidation se neutralise.
- **SuSa** (Summen- und Saldenliste, balance des comptes) et **BWA** par groupes ; les comptes de bilan sont reportés d'une année sur l'autre, les comptes de résultat sont remis à zéro avec l'exercice.
- **USt-Voranmeldung** (déclaration préalable de TVA) : les cases **81, 86, 41, 43, 21, 46/47, 66, 67** et le montant à payer, pour un mois, un trimestre ou une année, selon la date de facture (Soll) ou selon l'encaissement (Ist). *Préparation uniquement – pas d'ELSTER.*
- **Postes ouverts** (créances et dettes) avec ancienneté et jours de retard, à une date donnée.
- **Journal** en CSV (point-virgule, UTF-8 avec BOM, formules neutralisées).

<a id="datev-export-buchungsstapel-extf"></a>
### Export DATEV (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` montre ce qui serait exporté ; `GET /api/accounting/datev/export?from=&to=` télécharge le fichier. Format, pour que votre conseiller sache à quoi s'attendre :

- **EXTF**, version d'en-tête **700**, catégorie de données **21** (Buchungsstapel), version de format **13** ; la ligne d'en-tête comporte 31 champs (nom du format, numéro de conseiller et numéro de client, début de l'exercice, longueur des comptes, période, nom, devise EUR …), la deuxième ligne les **125 intitulés de colonnes** de cette version, puis une ligne par écriture.
- **Encodage : Windows-1252** (l'« ANSI » de DATEV), sans marque d'ordre des octets, fins de ligne **CR LF**, `;` comme séparateur, texte entre guillemets doubles (guillemets doublés), montants avec virgule décimale et sans séparateur de milliers. Les caractères qui n'existent pas en Windows-1252 sont remplacés par `?`.
- Colonnes utilisées : *Umsatz* (TTC), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (numéro de pièce, limité aux caractères que DATEV autorise), *Buchungstext* (60 caractères), *Beleglink* (`BEDI "<GUID>"`, voir documents ci-dessous), *Festschreibung* (0), *Fälligkeit*. Toutes les autres colonnes sont présentes et vides.
- **Taxe :** le montant est exporté **TTC** et la taxe est portée par le **BU-Schlüssel** (ou par le compte, s'il s'agit d'un compte automatique – l'export vérifie qu'un compte ayant une fonction automatique ne reçoit pas en plus une clé BU). DATEV ventile lui-même la taxe, aucune ligne de TVA séparée n'est donc exportée.
- **Documents :** `GET /api/accounting/datev/documents?from=&to=` est un ZIP (stocké, sans compression) pour **DATEV Belegtransfer / DATEV Unternehmen online** contenant
  - `document.xml` au format DATEV *Document v06.0* (namespace `http://xml.datev.de/bedi/tps/document/v06.0`) : en-tête avec date, numéro de conseiller et numéro de client (lorsqu'ils respectent le schéma) et le nom de l'entreprise ; un `document` par fichier avec un **GUID**, `type="1"` (**Rechnungseingang** – pièces d'achat comptabilisées) ou `type="2"` (**Rechnungsausgang** – factures et avoirs comptabilisés depuis la facturation), `processID="1"` (*buchungsrelevant*, pertinent pour la comptabilisation ; `&process=archive` donne `2`, archivage uniquement), une courte description et des mots-clés, et le fichier sous forme de `extension xsi:type="File"` ;
  - les fichiers : la pièce d'origine et, pour une facture, son **premier PDF archivé** (celui qui a été envoyé – ZUGFeRD ou simple) ou, si aucun n'a été archivé, un PDF fraîchement généré ;
  - `index.csv` (écriture, dates, numéro de pièce, partenaire, montant, fichier, SHA-256 avec vérification, Rechnungseingang/-ausgang, GUID) – `&index=0` l'omet si Belegtransfer ne doit voir que `document.xml` et les fichiers.
- **Beleglink :** les lignes EXTF d'une écriture comportant un document portent `BEDI "<GUID>"` dans la colonne *Beleglink*, avec le même GUID que ce document dans `document.xml`. Le GUID est dérivé du sous-compte et du document, de sorte que le Buchungsstapel et le ZIP des documents concordent, quel que soit le moment ou l'ordre de leur export. Les paiements ne portent aucun lien (leur document est la facture). `&beleglink=0` sur l'export laisse la colonne vide (si les documents ne vont pas chez DATEV). Importez d'abord les documents, puis le Buchungsstapel, afin que DATEV puisse résoudre les liens.
- **Limites de l'export des documents :** non validé par rapport au XSD de DATEV dans la suite de tests (le format suit le schéma publié par DATEV), au maximum 4 999 documents par ZIP (choisissez une période plus courte), pas de fichiers de données de grand livre (`accountsReceivableLedger`/`accountsPayableLedger`) ni de dossiers de dépôt ; les documents des écritures manuelles sans pièce ne sont pas inclus.
- Non couvert : centres de coûts, escompte (Skonto), acomptes, cas particuliers de DATEV Rechnungswesen, les formats XML de grand livre de l'interface XML DATEV.
- **Veuillez tester un import avec votre conseiller avant de vous y fier.** Le format suit la description publiée par DATEV ; l'export n'est pas certifié DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Stocks et achats

*Stocks et achats* : onglets Stock · Mouvements · Emplacements · Inventaire · Commandes fournisseurs · Valorisation · Paramètres.

- Les **articles** ont un SKU (unique par sous-compte), un nom, une unité, un **EAN** (validé : chiffre de contrôle EAN-8/13, UPC-A, GTIN-14), des **variantes** optionnelles (un article peut avoir un parent), un lien vers un **produit** du module Produits, un stock minimum, une quantité de réapprovisionnement et un fournisseur (un contact CRM plus la référence article du fournisseur). Les articles ayant un historique peuvent seulement être désactivés.
- **Emplacements** (lieux de stockage) ; un emplacement par défaut (« Hauptlager »). Un emplacement contenant du stock ne peut pas être désactivé.
- **Mouvements :** entrée de marchandises (avec coût unitaire), sortie de marchandises, transfert entre emplacements, correction (également négative). Le journal des mouvements est en ajout seul et conserve le coût moyen pondéré après chaque mouvement (si bien que la valorisation peut être calculée **à n'importe quelle date**). Un stock négatif est refusé, sauf si *Autoriser un stock négatif* est activé.
- **Sortie de marchandises automatique :** lorsqu'une facture est **payée** (par défaut), **envoyée**, ou jamais (*Paramètres → Sortie de marchandises automatique*), le stock des lignes de la facture est sorti. Une ligne est associée à un article par le SKU figurant dans son texte (`[SKU-123]` ou le nom entier), le produit lié ou le nom de l'article ; les correspondances ambiguës sont ignorées, jamais devinées. `POST /api/inventory/issue-from-invoice/:id` le lance à la main ; chaque facture n'est sortie qu'une seule fois. Les **commandes payées de la boutique en ligne** sortent toujours leurs marchandises (le SKU de la variante figure sur la ligne de facture) – les variantes et le stock de la boutique sont ces articles ([store.md](store.md#products-variants-and-stock)).
- **Stock minimum :** lorsque le stock tombe au niveau du minimum ou en dessous, l'événement `stock.low` se déclenche **une fois par baisse** (déclencheur de workflow, avec le contact fournisseur), et les utilisateurs ayant le domaine *Stocks et achats* reçoivent une notification push. Relever le minimum ou réapprovisionner le réarme.
- **Inventaire (Inventur) :** un comptage liste les quantités attendues (figées au démarrage) ; saisissez ce que vous avez compté ; la clôture comptabilise les **écarts** sous forme de mouvements de correction.
- **Commandes fournisseurs :** brouillon → commandée (envoyée éventuellement par e-mail au contact fournisseur) → partiellement reçue → reçue. La réception comptabilise l'entrée de marchandises au coût unitaire de la commande et déclenche `purchase_order.received`.
- **Valorisation :** valeur du stock au coût moyen pondéré, par article et par emplacement, à la date du jour ou à n'importe quelle date passée (la date de référence se termine à minuit dans le fuseau horaire du sous-compte) ; export CSV.

<a id="3-hr-basics"></a>
## 3. Bases RH

*RH* – onglets pour le personnel RH : Collaborateurs · Absences · Calendrier · Comptes de congés · Temps de travail · Checklists · Jours fériés · Paramètres ; plus **Mon espace** pour chaque collaborateur.

- Les **collaborateurs** peuvent être des accès HyperLevel ou des personnes sans aucun accès. Données contractuelles : numéro (P-001 …), nom, coordonnées, poste, service, manager (un accès), type d'emploi (temps plein, temps partiel, mini-job, apprenti, freelance), date de début/de fin, période d'essai, préavis, heures hebdomadaires, **jours travaillés** (p. ex. lundi–jeudi), jours de congé par an, **Land** pour les jours fériés, notes internes (RH uniquement). Un contact CRM peut être lié afin que les workflows puissent joindre la personne. La suppression n'est possible que pour les personnes qui ont quitté l'entreprise, et seulement par celles et ceux qui peuvent voir les données sensibles ; les durées de conservation des documents de paie (Lohnunterlagen, 6–10 ans) relèvent de la responsabilité de l'employeur.
- Les **champs sensibles** sont stockés dans un bloc scellé (AES-256-GCM, même gestion de clé que pour les autres secrets) et nécessitent le second verrou décrit plus haut. Les **documents** (contrat, attestations, bulletins de paie …, 8 Mo, PDF/images/texte/Office) ont une visibilité : *RH uniquement*, *visible par le collaborateur* ou *sensible*.
- **Absences :** types **congé**, **arrêt maladie** et **autre** (avec un libellé tel que congé exceptionnel). Les jours ouvrés sont comptés à partir des jours travaillés du collaborateur, des **jours fériés du Land** et des demi-journées (début et/ou fin). La demande est vérifiée : pas avant le début ni après la fin du contrat, pas de chevauchement (deux demi-journées le même jour sont acceptées), **solde** suffisant pour les congés (par année civile, y compris à cheval sur une fin d'année), et les collaborateurs ne peuvent pas poser de congés dans le passé. Les **arrêts maladie** enregistrent qu'une personne est absente – **jamais pourquoi** (données de santé) : aucun motif n'est stocké ; un indicateur optionnel signale l'existence d'un certificat médical. Ils sont approuvés automatiquement si *Paramètres → Les arrêts maladie ne nécessitent pas d'approbation* est activé. Les congés et les autres absences passent par **demande → approbation** par les RH ou le manager du collaborateur ; **personne n'approuve sa propre demande** (sauf les administrateurs d'agence – personne n'est au-dessus d'eux). Les RH peuvent saisir une absence directement approuvée, ou dépasser délibérément le solde (`force`).
- **Calendrier d'équipe :** les RH voient chaque type et chaque statut ; les collègues voient les absences approuvées comme « Congé » ou simplement « absent » (jamais un arrêt maladie en tant que tel) ainsi que leurs propres demandes.
- **Calcul des congés** (`server/services/hr-leave.ts`, fonctions pures, testées) :
  - *Jours fériés :* jours fériés dépendant de Pâques (Vendredi saint, lundi de Pâques, Ascension, lundi de Pentecôte, Fête-Dieu) et jours fériés fixes par Land (Bundesland), y compris l'Épiphanie (BW, BY, ST), la Journée de la femme (BE, MV à partir de 2023), la fête de la Réforme, la Toussaint, le Jour de pénitence (SN), la Journée mondiale de l'enfance (TH) et les jours fériés ponctuels de Berlin. Les jours fériés locaux qui ne s'appliquent qu'à une partie d'un Land (p. ex. Mariä Himmelfahrt en Bavière, la fête de la Paix d'Augsbourg) ne sont **pas** inclus.
  - *Droit :* la totalité des jours annuels pour une année complète ; l'année d'entrée ou de départ, **1/12 par mois complet d'emploi**, une fraction d'au moins une demi-journée étant arrondie au jour supérieur, une fraction plus petite étant conservée (§ 5 BUrlG).
  - *Solde :* droit + report + ajustements − congés approuvés ; les congés demandés sont *en attente* et réduisent ce qui est *disponible*. Le **report** est saisi par année (le système propose le reliquat non utilisé de l'année précédente, plafonné par *Nombre maximal de jours reportés*) ; le report non utilisé avant la **date d'expiration** (par défaut le 31 mars, désactivable) est perdu ; les congés pris jusqu'à cette date consomment d'abord le report.
- **Checklists :** des modèles standard d'**onboarding** et d'**offboarding** sont créés une fois par sous-compte (modifiez-les ou remplacez-les) ; en démarrer une pour un collaborateur fixe les échéances à partir de la date de début (onboarding) ou de la date de fin (offboarding). Les éléments relèvent des RH, du collaborateur, du manager ou de l'informatique ; les collaborateurs cochent les leurs.
- **Vue d'ensemble du temps de travail :** par collaborateur, les heures cibles d'une période (heures hebdomadaires réparties sur les jours travaillés, moins les jours fériés et les absences approuvées), les jours d'absence et – lorsqu'un module de suivi du temps est connecté – les heures saisies et l'écart. Les heures proviennent du suivi du temps du planificateur de projets (*Zeiterfassung*), associées par accès : les saisies terminées qui n'ont pas été rejetées sur une feuille de temps, comptées par jour dans le fuseau horaire du sous-compte. Voir [Points d'accroche](#hooks-for-other-modules). Les RH elles-mêmes ne suivent pas le temps.

<a id="agents-workflows-and-api"></a>
## Agents, workflows et API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Outils MCP (agent HyperLevel, Claude, Codex)

| Outil | Domaine | Fait |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Écritures, recettes, dépenses, résultat, principaux types de coûts, créances/dettes ouvertes pour une période |
| `ghl_euer_report` | accounting | EÜR pour une année ou une période |
| `ghl_vat_overview` | accounting | Chiffres clés de la déclaration de TVA pour un mois/trimestre/an |
| `ghl_open_items` | accounting | Créances ou dettes ouvertes |
| `ghl_receipt_status` | accounting | Compteurs de la boîte de réception des pièces et dernières pièces, ou une pièce |
| `ghl_stock_levels` | inventory | Stock par article (recherche, uniquement les stocks bas) |
| `ghl_low_stock` | inventory | Articles au niveau du minimum ou en dessous |
| `ghl_stock_movement` | inventory | Comptabiliser une entrée, une sortie ou une correction (modifie le stock) |
| `ghl_create_absence_request` | personal | Déposer une demande d'absence pour un collaborateur (par id ou e-mail) – n'approuve jamais, ne contourne jamais les vérifications, ne voit jamais les champs sensibles |

Les outils passent par les routes habituelles, si bien que les mêmes autorisations, la même isolation et le même journal d'audit s'appliquent ; ils se trouvent dans le groupe d'outils *Back-Office*.

<a id="workflow-triggers"></a>
### Déclencheurs de workflow

| Déclencheur | Se déclenche quand | Données de l'événement |
| --- | --- | --- |
| `stock.low` | le stock tombe au niveau du minimum ou en dessous (une fois par baisse) | `contactId` (fournisseur), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | une commande fournisseur est entièrement reçue | id et numéro de la commande, fournisseur |
| `receipt.received` | une pièce est arrivée (téléversement, photo, e-mail) | `receiptId`, `source`, `file` |
| `receipt.booked` | une pièce a été comptabilisée | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | une absence a été demandée ou notée | `contactId` (lié ou par e-mail), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | approuvée (y compris les arrêts maladie confirmés automatiquement) | idem |
| `absence.rejected` | refusée | idem |

Les workflows ont besoin d'un contact pour lequel s'exécuter ; lorsqu'un événement n'en a pas (un collaborateur sans contact CRM ni correspondance d'e-mail), le workflow ne démarre pas. Les notifications push vont aux approbateurs (demande), au collaborateur (décision) et aux utilisateurs de *Stocks et achats* (stock bas).

<a id="api-overview"></a>
### Aperçu de l'API

Toutes les routes sont des routes de sous-compte (`x-location-id` ou une clé API) et sont listées dans `docs/api.md`. En bref :

- `/api/accounting/…` – `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` – `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` – `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` – la fiche propre de l'appelant : `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` – la boîte aux lettres publique des pièces (JSON, jusqu'à 24 Mo et 10 pièces jointes par appel, protégée par clé)

<a id="mobile-api"></a>
### API mobile

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) et `GET /api/mobile/stock/low` – de simples relais vers les routes ci-dessus avec les mêmes domaines et vérifications (documentés dans `docs/api.md` → Mobile-App). Un jeton d'appareil n'atteint jamais `/api/hr`, si bien que les champs sensibles restent fermés sur le téléphone.

<a id="hooks-for-other-modules"></a>
## Points d'accroche pour d'autres modules

- `app.services.stripeEvents: ((app, event) => void)[]` – le module Stripe les appelle pour les événements qu'il ne traite pas lui-même ; la comptabilité les utilise pour les versements, les frais et les remboursements.
- `app.services.accounting` – utilisé côté factures (et par les tests) pour déclencher une comptabilisation de rattrapage ; `app.services.accountingPending` / `accountingFlush` permettent aux tests et à l'arrêt d'attendre la fin du travail en arrière-plan.
- **Suivi du temps (planificateur de projets) ↔ RH**, les deux sens sont de simples points d'accroche de service, si bien que chaque côté peut être remplacé :
  - Les RH **proposent** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (absences approuvées et jours fériés du Land de la personne, `value` 1 ou 0.5) et `app.services.absences.targetHours(locationId, userId, from, to)` → heures ou `null` lorsque l'accès n'est pas un collaborateur.
  - Les RH **consomment** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (synchrone ou promesse). Si aucun module ne le fournit, la vue d'ensemble du temps de travail n'affiche que les heures cibles et les absences (`tracking_connected: false`).
  - `modules/backoffice-time.ts` fait le lien pour le planificateur : il enregistre `workingTimeProvider` à partir de `pm_time_entries` (lecture seule, sommes par accès uniquement – aucune note, tâche ou projet n'en sort) lorsque cette table existe et qu'aucun autre module n'a enregistré de fournisseur auparavant.
- `app.services.hrBalance(locationId, employeeId, year)` – solde de congés ; `app.services.hrHolidays(year, state)` – les jours fériés.
- `app.services.privacyErase` : la comptabilité, les stocks et les RH enregistrent des points d'accroche qui **délient** un contact effacé au lieu de supprimer des enregistrements soumis à conservation.

<a id="self-hosting-checklist"></a>
## Checklist d'auto-hébergement

Aucun nouveau paquet ni nouvelle variable d'environnement. Par sous-compte :

1. **Comptabilité → Paramètres :** choisissez SKR03/SKR04, vérifiez le mappage, le régime de TVA, Soll/Ist, le début de l'exercice ; saisissez le numéro de conseiller et le numéro de client si le conseiller utilise DATEV ; décidez si les factures liées à Norman sont ignorées.
2. **Boîte aux lettres des pièces (optionnelle) :** faites pointer un service de transfert d'e-mails vers l'URL affichée sous *Paramètres → Boîte aux lettres des pièces* (`/hooks/<sub-account>/receipts?key=…`, JSON avec `from`, `subject` et `attachments: [{ filename, content_type, content (base64) }]` – jusqu'à 10 par e-mail). Gardez la clé secrète ; renouvelez-la si elle a fuité ; ajoutez les expéditeurs autorisés.
3. **Lecture par IA (optionnelle) :** ajoutez une connexion IA avec un modèle capable de vision (Anthropic ou OpenAI) sous *Paramètres → IA*. Sans elle, les pièces sont saisies à la main. Les vraies pièces quittent votre serveur vers ce fournisseur – indiquez-le dans votre déclaration de confidentialité.
4. **Stripe (optionnel) :** le webhook Stripe existant suffit ; assurez-vous qu'il transmet aussi `payout.paid` et `charge.refunded` pour les écritures du compte de transit.
5. **Autorisations :** donnez `accounting` au comptable, `inventory` au personnel d'entrepôt, `personal` au personnel RH (explicitement) et – pour les quelques personnes qui peuvent voir les salaires – inscrivez-les sous *RH → Paramètres*. Liez les collaborateurs à leurs accès afin qu'ils puissent déposer des absences.
6. **Sauvegardes :** le grand livre, l'archive des documents (`<data dir>/acc-docs`) et les documents RH (`<data dir>/hr-docs`) font partie de ce qui doit être sauvegardé ; la sauvegarde de la base de données de la plateforme couvre les tables, pas les fichiers.
7. **Jours fériés :** définissez le Land par défaut par sous-compte et par collaborateur lorsqu'il diffère.

<a id="not-included"></a>
## Non inclus

Transmission ELSTER, conformité GoBD certifiée, FinTS/EBICS (la synchronisation bancaire passe par la PSD2 via Enable Banking, en lecture seule), la paie (Lohnabrechnung), le suivi du temps, le XML de grand livre DATEV (Rechnungsdaten) et la comptabilité analytique, les écritures multidevises (le champ devise existe, les valeurs sont en EUR), les plans d'amortissement (les immobilisations sont comptabilisées comme achats), et les jours fériés locaux en dessous du niveau du Land.
