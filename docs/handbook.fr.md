[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · **Français** · [Português](handbook.pt.md) · [Italiano](handbook.it.md) · [Türkçe](handbook.tr.md) · [Bahasa Indonesia](handbook.id.md) · [हिन्दी](handbook.hi.md) · [日本語](handbook.ja.md) · [한국어](handbook.ko.md) · [العربية](handbook.ar.md) · [Nederlands](handbook.nl.md) · [Українська](handbook.uk.md) · [Polski](handbook.pl.md) · [Svenska](handbook.sv.md) · [ไทย](handbook.th.md) · [简体中文](handbook.zh.md) · [繁體中文](handbook.zh-Hant.md) · [Русский](handbook.ru.md) · [Dansk](handbook.da.md) · [Tiếng Việt](handbook.vi.md) · [Română](handbook.ro.md) · [Magyar](handbook.hu.md) · [Čeština](handbook.cs.md) · [Ελληνικά](handbook.el.md) · [Norsk bokmål](handbook.nb.md) · [עברית](handbook.he.md) · [فارسی](handbook.fa.md) · [বাংলা](handbook.bn.md)

# Manuel : reprendre l’entreprise avec HyperLevel

Ce manuel est la version imprimée du guide complet **« Reprendre l’entreprise »** de l’**Académie** (l’entrée *Académie* du menu de HyperLevel). En 14 chapitres, il accompagne la personne qui prend la relève à travers tout ce qu’il faut pour diriger l’entreprise – de l’accès sécurisé et de la routine quotidienne jusqu’à l’exploitation du serveur. Le tout dure environ 5 heures ; chaque chapitre peut se faire séparément et se poursuivre plus tard.

> Le mieux est de suivre les chapitres directement dans l’appli : la visite y met en évidence chaque champ et chaque bouton, l’explique et attend que vous l’ayez essayé. Pour s’exercer, l’Académie peut créer une **entreprise d’entraînement** avec des clients inventés : rien ne peut y être cassé et rien n’est envoyé.

**Sommaire**

1. [Accès et sécurité](#chapitre-1--accès-et-sécurité) – Mot de passe, connexion en deux étapes, appareils, qui a accès – et où se trouvent les identifiants (jamais en clair).
2. [Vue d’ensemble de l’agence](#chapitre-2--vue-densemble-de-lagence) – Projets et clients, sélecteur de projet, Ctrl+K et les sessions Claude de chaque projet.
3. [Routine quotidienne](#chapitre-3--routine-quotidienne) – La tournée de 15 minutes chaque matin : boîte de réception (y compris WhatsApp et appels), tâches, rendez-vous, pipeline, tickets – et votre propre tableau de bord.
4. [Clients et projets](#chapitre-4--clients-et-projets) – Fiches de contacts et d’entreprises, objets et propriétés personnalisés, fiche du projet, surveillance du site web, documents et artefacts Claude.
5. [Marketing](#chapitre-5--marketing) – Campagnes avec le concepteur d’e-mails, planificateur social, workflows, attribution, affiliés, publicité, scoring de leads et rapports marketing.
6. [Sites web et funnels](#chapitre-6--sites-web-et-funnels) – Constructeur de pages, blog, tests A/B, formulaires, réservation de calendrier et domaines personnalisés.
7. [Cours et communauté](#chapitre-7--cours-et-communauté) – Cours en ligne, espace membres et groupes de communauté – accès, modération, membres.
8. [Chiffre d’affaires](#chapitre-8--chiffre-daffaires) – Factures et devis, Stripe, produits et liens d’achat, comptabilité avec Norman, contrats.
9. [Réputation](#chapitre-9--réputation) – Collecter des avis, connecter le profil Google, répondre aux avis.
10. [Service et support](#chapitre-10--service-et-support) – Tickets et SLA, attribution, boîte de support, base de connaissances, satisfaction (CSAT/NPS) et clients à risque dans le score de santé.
11. [IA](#chapitre-11--ia) – Assistant IA dans la boîte de réception et le chat, agent téléphonique IA et les outils Claude (MCP).
12. [Paramètres et intégrations](#chapitre-12--paramètres-et-intégrations) – Canaux, téléphonie, Stripe, catalogue d’intégrations, Zapier/Make/n8n, import HubSpot, OAuth, Todoist, Supabase, appli Android, SaaS, marque blanche, domaines, snapshots.
13. [Exploitation](#chapitre-13--exploitation) – Sauvegardes, journal, la routine hebdomadaire des ressources du serveur et que faire si un site web est en panne.
14. [Liste de contrôle finale](#chapitre-14--liste-de-contrôle-finale) – Tout cocher : accès, envoi, paiements, sauvegardes, sites web, automatisations – alors l’entreprise est reprise.

---

## Chapitre 1 : Accès et sécurité

Mot de passe, connexion en deux étapes, appareils, qui a accès – et où se trouvent les identifiants (jamais en clair). *(environ 20 minutes)*

1. **Bienvenue dans la reprise** – Ce guide vous mène en 14 chapitres à travers tout ce dont vous avez besoin pour diriger l’entreprise avec HyperLevel. Chaque chapitre dure de 10 à 35 minutes. Mettez en pause à tout moment avec ✕ – dans l’Académie, vous reprenez exactement ici.
2. **Règle de base pour les identifiants** – Mots de passe, clés d’API et jetons doivent aller dans un **gestionnaire de mots de passe** (p. ex. 1Password ou Bitwarden) – jamais dans des notes, e-mails, chats ou dans la fiche du projet. HyperLevel n’affiche plus jamais les secrets enregistrés, seulement « enregistré ».
3. **Votre mot de passe** *(Paramètres → Mon compte)* – Avez-vous reçu votre mot de passe de quelqu’un d’autre ? Alors changez-le maintenant – long, unique, issu du gestionnaire de mots de passe.
4. **Activer la connexion en deux étapes** – Avec la 2FA, un mot de passe volé ne suffit plus. À la connexion, HyperLevel demande en plus un code à 6 chiffres de votre application d’authentification. – *Comment faire :* Cliquez sur **Configurer la 2FA**, scannez le code QR avec l’application et saisissez le code.
5. **Sauvegarder les codes de secours** – Après l’activation, des codes de secours apparaissent. Enregistrez-les dans le gestionnaire de mots de passe ou imprimez-les – ils aident si le téléphone est perdu.
6. **Appareils connectés** – Lors d’un transfert : déconnectez tous les autres appareils. Ensuite, vous êtes le seul connecté.
7. **Qui a accès ?** *(Paramètres → Équipe)* – Supprimez les accès des anciens collaborateurs et vérifiez qui est **admin**. Chaque admin devrait avoir le signe vert de la 2FA – sinon « Réinitialiser la 2FA » et la faire reconfigurer.
8. **Statut du transfert** *(Académie)* – Vous voyez ici d’un coup d’œil qui est encore sans 2FA, ce qui est configuré et ce qui manque. Nous y reviendrons à la fin.
9. **Clés pour Claude et consorts** *(Agence → API et MCP)* – Les clés d’agence permettent à Claude (MCP) et à d’autres programmes d’accéder au système. Supprimez les clés inconnues ou anciennes ; les nouvelles ne sont affichées qu’une fois – à copier aussitôt dans le gestionnaire de mots de passe.
10. **Clés d’API du sous-compte** *(Paramètres → API et webhooks)* – Pareil pour chaque sous-compte : supprimez ce que vous ne connaissez pas. « Dernière utilisation » montre ce qui sert encore.
11. **Comptes en dehors de HyperLevel** – Listez tous les comptes qui appartiennent à l’entreprise : registraire de domaine, serveurs (p. ex. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, boîte e-mail. Pour chacun : accès dans le gestionnaire de mots de passe, 2FA activée, e-mail de facturation et de contact à jour.

**Ce que vous avez appris :**

- Où ranger les identifiants : dans le gestionnaire de mots de passe, jamais dans des notes ou des e-mails
- Sécuriser son propre accès avec la 2FA et des codes de secours
- Déconnecter les appareils inconnus
- Vérifier les accès, les admins et les clés

Plus d’informations : [Fonctions : sécurité](../README.md#features)

---

## Chapitre 2 : Vue d’ensemble de l’agence

Projets et clients, sélecteur de projet, Ctrl+K et les sessions Claude de chaque projet. *(environ 15 minutes)*

1. **Tous les projets** *(Agence → Projets)* – Chaque carte est un projet ou un client (sous-compte) – avec statut, disponibilité du site web, affaires ouvertes, tâches et courrier. Un clic vous y fait entrer.
2. **Votre projet** *(Projet)* – Chaque projet a une fiche : de quoi s’agit-il, comment ça se passe, où se trouve quoi.
3. **Sélecteur de projet** – En haut à gauche, vous passez d’un projet à l’autre – avec recherche. Les plus récemment utilisés figurent en haut.
4. **Ctrl+K** – La barre de commandes trouve projets, pages, documents et sessions Claude. – *Comment faire :* Cliquez sur **Aller à** ou appuyez sur Ctrl+K.
5. **Essayez** – Tapez le nom d’un projet et appuyez sur Entrée. Échap ferme la barre.
6. **Sessions Claude** – Pour de nombreux projets, il existe une session Claude (claude.ai/code) dans laquelle on travaille sur le projet. Le lien figure ici et dans le bouton Claude – ainsi, vous reprenez aussi le développement en cours.
7. **Documents et artefacts** – Rapports, concepts et artefacts Claude du projet. Lisez-les une fois lors de la reprise.
8. **Clients** *(Agence → Clients)* – Tous les clients avec contacts, sites web et identifiants de connexion. C’est aussi ici que vous créez de nouveaux clients.
9. **Sur tous les projets** *(Agence → Projets)* – Contacts, affaires, tâches et documents existent aussi tous projets confondus – pratique pour la vue d’ensemble du matin.
10. **L’aide est toujours là** – Si vous ne savez plus que faire sur une page, cliquez en haut à droite sur le **?** – la visite guidée adaptée démarre.

**Ce que vous avez appris :**

- Trouver tous les projets et clients
- Sauter rapidement avec le sélecteur de projet et Ctrl+K
- Où se rattachent les sessions Claude et les documents d’un projet
- Utiliser les listes tous projets confondus

Plus d’informations : [En tant qu’agence](../README.md#features)

---

## Chapitre 3 : Routine quotidienne

La tournée de 15 minutes chaque matin : boîte de réception (y compris WhatsApp et appels), tâches, rendez-vous, pipeline, tickets – et votre propre tableau de bord. *(environ 20 minutes)*

1. **La tournée du matin** – Chaque matin la même tournée, environ 15 minutes : 1. tableau de bord, 2. boîte de réception, 3. appels manqués, 4. tâches, 5. rendez-vous, 6. pipeline – et si vous faites du service client : 7. tickets. Avec plusieurs projets : d’abord la vue d’ensemble de l’agence.
2. **1. Tableau de bord** *(Tableau de bord)* – Un coup d’œil suffit : nouveaux contacts, messages, rendez-vous, chiffre d’affaires. Des chiffres inhabituels ? Creusez.
3. **2. Boîte de réception : seulement les nouveautés** *(Conversations)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat et appels arrivent tous ici. – *Comment faire :* Cliquez sur **Nouveau**.
4. **Traiter** – De haut en bas : ouvrir, répondre ou garder en tâche. Sous « Brouillons », les réponses de l’assistant IA et les brouillons d’e-mails importés attendent votre validation.
5. **Répondre** – Choisissez le canal en bas de l’historique et écrivez. Sur WhatsApp, la fenêtre de 24 heures s’applique – ensuite uniquement avec un modèle.
6. **3. Appels manqués** *(Appels)* – Qui a appelé sans joindre personne – avec messagerie vocale à écouter. – *Comment faire :* Cliquez sur **Manqués**.
7. **Rappeler** – « Rappeler » sonne d’abord chez vous (mobile ou navigateur), puis met en relation.
8. **4. Tâches** *(Tâches)* – Qu’est-ce qui est dû aujourd’hui, qu’est-ce qui est en retard (en rouge) ? Cochez ce qui est fait, créez le nouveau avec une date.
9. **5. Rendez-vous** *(Calendriers)* – Les rendez-vous à venir. Après un rendez-vous, définissez le statut (présent / absent) – cela compte pour le tableau de bord et peut déclencher des workflows.
10. **6. Pipeline** *(Opportunités)* – Faire avancer les affaires, mettre à jour les valeurs, marquer les gagnées et les perdues. Un pipeline bien tenu est votre prévision de chiffre d’affaires.
11. **7. Tickets** *(Tickets)* – Vous faites du support : triez par « SLA d’abord » et filtrez sur « Non attribué » – ce qui est menacé passe en premier. Plus de détails au chapitre « Service et support ».
12. **Votre tableau de bord du matin** *(Rapports)* – Sous **Rapports**, créez-vous en un clic un tableau de bord à partir d’un modèle (p. ex. « Ventes » ou « Activité ») – et faites-le-vous envoyer chaque matin avec « Par e-mail ».
13. **Tous les projets à la fois** *(Agence → Tâches)* – Avec plusieurs projets : Agence → Tâches montre toutes les tâches ouvertes de tous les projets, les plus en retard d’abord.
14. **Astuce : notifications push sur le mobile** *(Paramètres → Mon compte)* – Activez les notifications push, vous n’aurez ainsi plus à vérifier sans cesse : nouveaux messages, tâches échues, paiements.

**Ce que vous avez appris :**

- L’ordre fixe de la tournée du matin
- Traiter les messages non lus et les appels manqués
- Garder tâches et rendez-vous à l’œil
- Tenir le pipeline à jour
- Utiliser son propre tableau de bord sous Rapports

Plus d’informations : [Aperçu des fonctions](../README.md#features)

---

## Chapitre 4 : Clients et projets

Fiches de contacts et d’entreprises, objets et propriétés personnalisés, fiche du projet, surveillance du site web, documents et artefacts Claude. *(environ 25 minutes)*

1. **Trouver un client** *(Contacts)* – Nom, e-mail, téléphone ou entreprise – la recherche trouve tout. – *Comment faire :* Cherchez un client, p. ex. « Anna ».
2. **Ouvrir** – Un clic sur la ligne ouvre la fiche du contact avec toutes les données et l’historique. – *Comment faire :* Cliquez sur un contact.
3. **La fiche** – Toutes les données, champs personnalisés, tags, « Ne pas déranger » et actions : appeler, demander un avis, établir une facture.
4. **L’historique** – Tout ce qui est arrivé au client : messages, rendez-vous, formulaires, achats, notes, tâches. Pour les clients importants, lisez tout une fois.
5. **Tags** – Les tags pilotent newsletters, workflows et accès aux cours. Modifiez-les en connaissance de cause – un tag retiré peut p. ex. retirer un accès à un cours.
6. **Entreprises** *(Entreprises)* – Les contacts appartiennent à des entreprises – automatiquement via le champ « Entreprise » ou le domaine de l’e-mail. La page de l’entreprise montre tous les contacts, affaires, tickets et tâches d’une entreprise.
7. **Entreprises en double** – Après une reprise, les entreprises existent souvent en double (« Muster GmbH » et « Muster »). Cherchez par le nom et fusionnez-les sur la page de l’entreprise avec « Fusionner ».
8. **Objets personnalisés** *(Objets)* – Existe-t-il des objets personnalisés comme projets, contrats ou véhicules ? Ils figurent ici et dans la barre latérale – avec enregistrements et liens vers contacts et entreprises.
9. **La fiche du projet** *(Projet)* – Qu’est-ce que le projet, quels objectifs, quels liens, quels serveurs ? Gardez-la à jour – c’est la mémoire de l’entreprise.
10. **Surveillance du site web** – Vert = le site répond. Vérification toutes les 10 minutes ; en cas de panne, une alerte est émise.
11. **Saisir le site web** – Si l’adresse manque, la surveillance est aussi désactivée.
12. **Documents et artefacts** – Concepts, rapports et artefacts Claude. Claude dépose les rapports directement ici via les outils MCP.
13. **Tous les documents** *(Agence → Documents)* – Tous les documents de tous les projets au même endroit – aussi accessibles via Ctrl+K.
14. **Propriétés** *(Propriétés)* – Une information vous manque (p. ex. « Fin de contrat ») ? Sous Propriétés, vous créez des champs personnalisés pour contacts, entreprises, affaires et objets personnalisés – en groupes et avec texte d’aide.

**Ce que vous avez appris :**

- Trouver un client et tout voir à son sujet
- Utiliser tags et notes à bon escient
- Entreprises, objets personnalisés et propriétés
- Tenir la fiche du projet à jour
- Surveillance du site web, documents et artefacts Claude

Plus d’informations : [Fonctions : contacts et projets](../README.md#features)

---

## Chapitre 5 : Marketing

Campagnes avec le concepteur d’e-mails, planificateur social, workflows, attribution, affiliés, publicité, scoring de leads et rapports marketing. *(environ 30 minutes)*

1. **Qu’est-ce qui tourne en ce moment ?** – Lors d’une reprise, regardez d’abord ce qui se passe automatiquement : workflows actifs, campagnes planifiées, publications sociales planifiées. D’abord comprendre, ensuite modifier.
2. **Campagnes** *(Campagnes)* – Newsletters par e-mail ou SMS. Les campagnes planifiées partent d’elles-mêmes – vérifiez si elles sont toujours d’actualité.
3. **Modèles et concepteur** – La boîte de réception et chaque workflow utilisent les modèles. Ils se conçoivent avec le concepteur d’e-mails (visite guidée à part).
4. **Automatisations** *(Automatisations)* – Les workflows tournent en arrière-plan – p. ex. e-mails de bienvenue, rappels, « Appel manqué → SMS ». Le statut « actif » signifie : ça tourne vraiment.
5. **Vérifier la liste** – Ouvrez chaque workflow actif une fois : déclencheur, étapes, historique. Ce dont plus personne n’a besoin, mettez-le en pause plutôt que de le supprimer.
6. **Social Planner** *(Social Planner)* – Publications planifiées pour Instagram, Facebook, LinkedIn et consorts dans le calendrier mensuel.
7. **D’où viennent les clients ?** *(Attribution → Rapport)* – L’attribution montre leads, affaires et chiffre d’affaires par source, campagne ou funnel – sans aucun suivi tiers.
8. **Publicité** – Si Meta ou Google Ads sont connectés : coût par lead et chiffre d’affaires par euro publicitaire pour chaque campagne. Vous voyez ainsi quelle annonce en vaut la peine.
9. **Affiliés** *(Affiliés)* – Les partenaires qui vous recommandent reçoivent une commission. Une fois par mois : valider et verser les commissions.
10. **Scoring de leads** *(Lead scoring)* – Des points pour les propriétés pertinentes et l’activité montrent qui est prêt à acheter. À partir d’un seuil comme MQL ou SQL, un workflow peut informer les ventes – vérifiez si règles et seuils sont toujours corrects.
11. **Tableau de bord marketing** *(Rapports → Modèles)* – Le modèle « Marketing » montre nouveaux leads, lead → affaire, leads par source et performance des campagnes – en un clic comme tableau de bord personnel.
12. **Aller plus loin** – Pour chaque domaine, il existe une visite guidée de module avec exercices : campagnes, concepteur d’e-mails, workflows, « Recevoir un webhook », planificateur social, attribution, affiliés, scoring de leads et rapports.

**Ce que vous avez appris :**

- Ce qui tourne actuellement en campagnes et workflows
- Où l’on conçoit newsletters et modèles
- Planifier des publications sociales
- D’où viennent les clients et ce que coûte la publicité
- Quels leads sont prêts à acheter (scoring de leads)

Plus d’informations : [Attribution, affiliés et publicité](growth.md)

---

## Chapitre 6 : Sites web et funnels

Constructeur de pages, blog, tests A/B, formulaires, réservation de calendrier et domaines personnalisés. *(environ 30 minutes)*

1. **Toutes les pages** *(Funnels et sites web)* – Funnels (enchaînements comme inscription → merci) et sites web complets. Chaque carte montre les vues et le domaine.
2. **La liste** – Ouvrez chaque site web une fois et cliquez sur « En ligne ↗ » : tout est-il correct, les mentions légales et la protection des données sont-elles en place ?
3. **Modifier** – Les pages se composent de blocs (hero, texte, image, formulaire, calendrier, FAQ, tarifs …) avec aperçu en direct. La visite guidée « Funnels et sites web » le montre pas à pas.
4. **Blog** – Chaque site web a un blog (onglet « Blog » dans l’éditeur). Les articles peuvent être planifiés ; Claude peut rédiger des brouillons.
5. **Tests A/B** – Pour chaque page, vous pouvez tester deux versions l’une contre l’autre (onglet « Test A/B ») et mettre le gagnant en ligne d’un clic.
6. **Formulaires** *(Formulaires et sondages)* – Les formulaires et sondages créent des contacts et déclenchent des workflows. Sous « Envois », vous voyez tout ce qui est arrivé.
7. **Liste des formulaires** – Surveillez les envois : si plus rien n’arrive, un formulaire est peut-être défectueux ou a disparu du site web.
8. **Réservation en ligne** *(Calendriers)* – Les calendriers ont une page de réservation publique. – *Comment faire :* Cliquez sur **Calendrier**.
9. **Lien de réservation** – Vous trouvez ce lien sur des sites web, dans des e-mails et chez l’agent téléphonique IA. Ne le modifiez pas à la légère.
10. **Domaines** *(Agence → Domaines)* – Domaines personnalisés : enregistrement A chez le registraire vers le serveur, le HTTPS vient tout seul. Important : renouvelez les domaines à temps !

**Ce que vous avez appris :**

- Quels sites web et funnels existent et comment les modifier
- Où se trouvent le blog et les tests A/B
- Formulaires et pages de réservation
- Comment fonctionnent les domaines

Plus d’informations : [Blog et cours](courses.md)

---

## Chapitre 7 : Cours et communauté

Cours en ligne, espace membres et groupes de communauté – accès, modération, membres. *(environ 15 minutes)*

1. **Cours** *(Cours)* – Cours avec modules et leçons. Les membres apprennent dans l’espace membres, sans mot de passe – ils reçoivent un lien de connexion par e-mail.
2. **Liste des cours** – Statut, leçons, participants. Ouvrez un cours pour voir contenu, participants et accès.
3. **Espace membres** – Adresse et apparence de l’espace membres. Sans envoi d’e-mails fonctionnel, aucun lien de connexion n’arrive !
4. **Comment obtenir l’accès** – Par tag (p. ex. kauf:kurs), à l’achat d’un produit, par workflow ou à la main. Si le tag est retiré, l’accès disparaît.
5. **Communauté** *(Communauté)* – Groupes avec canaux, publications, rendez-vous et classement dans l’espace membres.
6. **Modération** – Consultez régulièrement les signalements : masquer des publications, les supprimer ou bloquer des membres. Vous écrivez des publications en tant qu’équipe dans le groupe.

**Ce que vous avez appris :**

- Comment les cours sont structurés et comment les membres obtiennent l’accès
- L’espace membres (connexion par lien e-mail)
- Groupes de communauté et modération

Plus d’informations : [Communauté](community.md)

---

## Chapitre 8 : Chiffre d’affaires

Factures et devis, Stripe, produits et liens d’achat, comptabilité avec Norman, contrats. *(environ 30 minutes)*

1. **Factures** *(Factures et devis)* – En haut : combien est ouvert et combien est payé. Une fois par semaine : relancer ce qui est en retard.
2. **La liste** – Statut par facture. Un badge bleu **Norman** signifie : la facture est déjà dans la comptabilité.
3. **Devis et abonnements** – Le client peut accepter les devis en ligne. Les abonnements sont des factures qui se répètent automatiquement – vérifiez si tous doivent encore continuer.
4. **Données de facturation** *(Paramètres → Factures)* – Plage de numérotation, TVA, délai de paiement – et surtout : coordonnées bancaires et numéro fiscal. Si le compte change, adaptez-le ici.
5. **Stripe** *(Paramètres → Stripe)* – Avec Stripe, les clients paient par carte, SEPA ou Apple/Google Pay. « Live » signifie de l’argent réel, « Mode test » non.
6. **Vérifier le webhook** – Si « manquant » figure ici, les paiements ne sont pas comptabilisés automatiquement. Le mode d’emploi se trouve juste en dessous.
7. **Produits et liens d’achat** *(Produits)* – Prestations avec prix. Avec Stripe, chaque produit a un lien d’achat (/buy/…), en option avec order bump, upsell et codes de réduction.
8. **Comptabilité avec Norman** – Les factures payées sont transférées par Claude dans Norman (comptabilité) via les outils MCP – justificatif inclus. La session Claude ou votre cabinet comptable en est responsable ; vérifiez chaque mois que toutes les factures ont le badge Norman.
9. **Contrats** *(Contrats)* – Contrats issus de modèles, signés en ligne, avec somme de contrôle et journal. Vous pouvez imprimer à tout moment les contrats signés en PDF.

**Ce que vous avez appris :**

- Garder un œil sur les factures ouvertes et payées
- Vérifier données de facturation et Stripe
- Produits, liens d’achat et abonnements
- Comment les factures arrivent en comptabilité (Norman)
- Faire signer des contrats en ligne

Plus d’informations : [Stripe et paiements](stripe.md)

---

## Chapitre 9 : Réputation

Collecter des avis, connecter le profil Google, répondre aux avis. *(environ 10 minutes)*

1. **Avis** *(Avis)* – Moyenne et répartition. Objectif : de nouveaux avis régulièrement – c’est l’argument de vente le plus fort.
2. **Demandes** – Après chaque mission terminée, envoyez une demande – idéalement automatiquement par workflow après le rendez-vous.
3. **Google** – Les nouveaux avis Google apparaissent ici. Répondez à chacun – même aux mauvais, avec amabilité et objectivité.
4. **Widget** – Le widget d’avis affiche les bons avis sur le site web. Est-il intégré ? Sinon, copiez le code et insérez-le dans le site web.
5. **Connecter le profil Google** *(Paramètres → Avis)* – Avec le profil d’entreprise connecté, vous répondez directement depuis HyperLevel et publiez des posts Google.

**Ce que vous avez appris :**

- Envoyer des demandes d’avis
- Lire et répondre aux avis Google
- Le widget d’avis

Plus d’informations : [Avis Google](self-hosting.md#google-reviews)

---

## Chapitre 10 : Service et support

Tickets et SLA, attribution, boîte de support, base de connaissances, satisfaction (CSAT/NPS) et clients à risque dans le score de santé. *(environ 20 minutes)*

1. **Le service en un coup d’œil** – Si l’entreprise fait du service client, il passe par des tickets : chaque demande avec numéro, responsable et délai. Lors d’une reprise, clarifiez d’abord : qui traite les tickets – et quels délais ont été promis aux clients ?
2. **Tickets ouverts** *(Tickets)* – Filtrez sur « Non attribué » et « SLA : dépassé ». Ce qui figure là est le chantier le plus urgent – répartissez-le en premier.
3. **La liste** – Un clic ouvre le ticket avec historique, réponses, notes internes, SLA et satisfaction. La visite guidée « Tickets » montre tout pas à pas.
4. **Vue d’ensemble** *(Tickets → Aperçu)* – Taux de SLA, temps de réponse et de résolution, CSAT et NPS des dernières semaines – vous voyez ainsi la qualité actuelle du service.
5. **Charge** *(Tickets → Charge)* – Qui a combien de tickets ouverts, urgents et en retard ? Si quelqu’un est surchargé ou part, vous réattribuez ici.
6. **SLA et attribution** *(Paramètres → Service)* – Quels délais s’appliquent selon la priorité, et ne compte-t-on que les heures ouvrables ? Sous « Équipes et attribution », vous voyez qui reçoit les nouveaux tickets – vérifiez si d’anciens collaborateurs figurent encore dans des équipes.
7. **Boîte de support** – Sous « E-mail → ticket », vous voyez quels e-mails deviennent des tickets. La redirection chez le fournisseur de messagerie (p. ex. support@…) doit aussi figurer sur la liste des comptes.
8. **Base de connaissances** *(Base de connaissances)* – Articles d’aide pour le centre d’aide public – ils aident aussi à répondre et à l’assistant IA. Retravaillez d’abord les articles obsolètes (prix, processus).
9. **Satisfaction** *(Sondages → Satisfaction (CSAT))* – Après chaque ticket résolu, le client note avec 1 à 5 smileys. Lisez les mauvaises notes des dernières semaines – et rappelez si nécessaire.
10. **Clients à risque** *(Contacts)* – Le score de santé résume tickets, avis, activité, factures ouvertes et affaires en un feu tricolore. Filtrez sur « critique » – ces clients, vous les appelez en premier après la reprise.

**Ce que vous avez appris :**

- Où arrivent les demandes des clients et qui les traite
- Vérifier délais SLA, équipes et attribution
- Tenir à jour la base de connaissances et le centre d’aide
- Mesurer la satisfaction et repérer les clients à risque

Plus d’informations : [Service : tickets, SLA et plus](helpdesk.md)

---

## Chapitre 11 : IA

Assistant IA dans la boîte de réception et le chat, agent téléphonique IA et les outils Claude (MCP). *(environ 20 minutes)*

1. **Assistant IA** *(Paramètres → Assistant IA)* – Dans la boîte de réception, Claude propose des réponses, résume et peut répondre dans le chat du site web. En haut : activé/désactivé, modèle, consommation.
2. **Clé et coûts** – La clé Anthropic passe par un compte Anthropic de l’entreprise – vérifiez à qui il appartient et où va la facture.
3. **Entretenir les connaissances** – Si prix, prestations ou horaires d’ouverture changent, mettez à jour ici – sinon l’assistant raconte de l’ancien.
4. **Dans la boîte de réception** *(Conversations)* – Les suggestions apparaissent à côté de l’historique. Rien n’est jamais envoyé automatiquement.
5. **Agent téléphonique IA** *(Paramètres → Téléphonie)* – Prend les appels, réserve des rendez-vous et enregistre des messages. Après chaque appel, il y a un résumé sur le contact.
6. **Outils Claude (MCP)** *(Agence → API et MCP)* – Via MCP, Claude travaille directement avec HyperLevel : contacts, affaires, boîte de réception, brouillons de blog, rapports, comptabilité. Chaque modification figure dans le journal.
7. **Sessions Claude** – Le développement et les tâches plus importantes se font dans des sessions Claude par projet (Projet → Sessions Claude). On y trouve aussi sur quoi on a travaillé en dernier.

**Ce que vous avez appris :**

- Ce que l’assistant IA peut faire et ne pas faire
- Entretenir connaissances et limite
- Comment travaille l’agent téléphonique IA
- Comment Claude travaille avec l’entreprise via MCP

Plus d’informations : [Assistant IA](ai-assistant.md)

---

## Chapitre 12 : Paramètres et intégrations

Canaux, téléphonie, Stripe, catalogue d’intégrations, Zapier/Make/n8n, import HubSpot, OAuth, Todoist, Supabase, appli Android, SaaS, marque blanche, domaines, snapshots. *(environ 45 minutes, réservé à l’agence)*

1. **Un mot sur les secrets** – Dans tous les paramètres : les mots de passe, jetons et clés enregistrés ne sont plus jamais affichés. Si vous devez en changer un, saisissez simplement le nouveau – vous n’avez pas besoin de l’ancien.
2. **Données de l’entreprise** *(Paramètres → Entreprise)* – Nom, adresse, téléphone, e-mail pour les notifications d’équipe – lors d’une reprise, c’est souvent la première chose qui change.
3. **Envoi d’e-mails** *(Paramètres → E-mail et SMS)* – « Enregistrer seulement » signifie : aucun e-mail ne part. Vérifiez que SMTP est configuré et envoyez-vous un message de test.
4. **Canaux** *(Paramètres → Canaux)* – WhatsApp, Messenger et Instagram via l’appli Meta. Les jetons appartiennent à un utilisateur système dans le Meta Business Manager de l’entreprise.
5. **Téléphonie** *(Paramètres → Téléphonie)* – Accès Twilio et numéro, renvoi, messagerie vocale, téléphone navigateur et agent téléphonique IA.
6. **Stripe** *(Paramètres → Stripe)* – Le compte Stripe du sous-compte. L’accès au tableau de bord Stripe va dans le gestionnaire de mots de passe.
7. **Catalogue d’intégrations** *(Applis)* – Le catalogue montre, par sous-compte, quelles intégrations sont configurées, incomplètes ou ouvertes – avec accès direct au réglage. Idéal comme liste de contrôle lors de la reprise.
8. **Zapier, Make et n8n** *(Paramètres → API et webhooks)* – Quels outils d’automatisation sont reliés au système ? Chaque abonnement montre la source et la dernière réponse. Mettez en pause l’inconnu – et clarifiez à qui appartient le compte Zapier, Make ou n8n.
9. **Migration depuis HubSpot** *(Paramètres → Importer)* – L’entreprise vient-elle de HubSpot (ou GoHighLevel) ? Vous récupérez ici les données – avec essai à blanc et exécutable plusieurs fois. Ensuite, déconnectez à nouveau le jeton HubSpot.
10. **Google et Microsoft** *(Agence → Intégrations)* – Les applis OAuth de l’agence pour la synchronisation du calendrier et le profil Google. Elles appartiennent à un compte Google Cloud ou Microsoft de l’entreprise.
11. **Boîtes mail** – Synchronisation IMAP des boîtes mail avec des règles indiquant quel e-mail va dans quel projet.
12. **Todoist** – Synchronisation des tâches avec Todoist – fonctionne avec le compte Todoist dont le jeton est enregistré ici. En cas de changement : saisissez un nouveau jeton.
13. **Miroir Supabase** – Reflète des données dans une base Supabase pour d’autres projets. Non utilisé ? Laissez simplement désactivé.
14. **Appli pour le mobile** *(Paramètres → Mon compte)* – L’appli Android apporte boîte de réception, tâches, chiffres et widgets sur le mobile (code QR sous « Vers l’appli », mobiles couplés sous « Appareils (appli) » – déconnectez les inconnus). Sur iPhone et iPad, HyperLevel fonctionne comme appli web depuis l’écran d’accueil, avec notifications et pastille numérique sur l’icône.
15. **Mode SaaS** *(Agence → SaaS)* – Vend HyperLevel en abonnement aux clients – avec son propre Stripe d’agence. Vérifiez les abonnements clients en cours.
16. **Marque blanche** *(Agence → Marque blanche)* – Nom, logo, couleur, textes de connexion et **e-mail de support** – ce dernier, vous devriez le changer pour le vôtre lors de la reprise.
17. **Domaines** *(Agence → Domaines)* – Tous les domaines avec statut. Les domaines eux-mêmes sont chez le registraire – notez les dates d’expiration dans le calendrier !
18. **Snapshots** *(Agence → Snapshots)* – Packs de démarrage pour de nouveaux clients. Exportez une fois vos snapshots les plus importants sous forme de fichier – c’est aussi une sauvegarde de vos modèles.

**Ce que vous avez appris :**

- Quelles intégrations existent et où elles se règlent
- Que les secrets ne sont plus jamais affichés – seulement remplacés
- Vérifier outils d’automatisation, imports et mobiles couplés
- Paramètres à l’échelle de l’agence : marque blanche, domaines, SaaS, snapshots

Plus d’informations : [Exploitation et intégrations](self-hosting.md)

---

## Chapitre 13 : Exploitation

Sauvegardes, journal, la routine hebdomadaire des ressources du serveur et que faire si un site web est en panne. *(environ 20 minutes, réservé à l’agence)*

1. **Sauvegardes** *(Paramètres → Sous-comptes)* – Automatiques chaque jour, les 14 dernières restent sur le serveur. Téléchargez-en une maintenant et mettez-la dans un second endroit – à répéter chaque mois. – *Comment faire :* Cliquez sur **Télécharger maintenant**.
2. **Ce qu’il y a dans la sauvegarde** – La base de données complète (tous les sous-comptes, contacts, factures …). Images et envois se trouvent en plus dans le dossier de données du serveur – le fournisseur du serveur les sauvegarde aussi.
3. **Le journal** *(Agence → Journal)* – Chaque modification avec heure, personne et voie (interface, API, MCP). Si quelque chose est différent « tout seul », vous trouvez ici la cause.
4. **Routine hebdomadaire du serveur** – Une fois par semaine (10 minutes) : 1) La dernière sauvegarde date-t-elle d’aujourd’hui ? 2) Tous les sites web sont verts ? 3) Dans le panneau du serveur (p. ex. Hostinger → VPS), regardez CPU, mémoire vive et espace disque – plus de 80 % de stockage signifie : nettoyer anciennes sauvegardes/logs ou agrandir l’offre. 4) Y a-t-il des avertissements chez le fournisseur de domaine ou de serveur ?
5. **Site web en panne – étape 1** *(Agence → Projets)* – Un point rouge signifie : le site web ne répond pas. Ouvrez-le vous-même dans le navigateur (aussi sur le mobile sans Wi-Fi) – ce n’était peut-être que bref.
6. **Site web en panne – étape 2** – Si cela dure : vérifiez chez le registraire que le domaine est payé et que l’enregistrement A pointe vers le serveur. Puis vérifiez dans le panneau du serveur qu’il fonctionne – au besoin, redémarrez-le.
7. **Site web en panne – étape 3** – Si cela n’aide pas : ouvrez la session Claude du projet (Ctrl+K → « Claude : … ») et décrivez ce que vous voyez. Informez brièvement les clients – honnêtement et avec une indication de durée.
8. **Alertes sur le mobile** *(Paramètres → Mon compte)* – Avec le push, vous savez immédiatement quand un site web tombe en panne – et quand il refonctionne.
9. **Mises à jour** – Les nouvelles versions de HyperLevel sont déployées par un développeur ou par Claude (voir session Claude). Faites toujours une sauvegarde avant ; les modifications de base de données s’exécutent automatiquement au démarrage.

**Ce que vous avez appris :**

- Télécharger les sauvegardes et les ranger en lieu sûr
- Retrouver dans le journal qui a modifié quoi
- La routine hebdomadaire du serveur
- Le plan d’urgence en cas de site web en panne

Plus d’informations : [Sauvegarde](backups.md)

---

## Chapitre 14 : Liste de contrôle finale

Tout cocher : accès, envoi, paiements, sauvegardes, sites web, automatisations – alors l’entreprise est reprise. *(environ 15 minutes, réservé à l’agence)*

1. **Le statut du transfert** *(Académie)* – Parcourez les points ouverts de haut en bas. Chaque point a un lien vers l’endroit où il se règle.
2. **☐ Accès** – Tous les mots de passe dans le gestionnaire de mots de passe, 2FA chez tous les admins, anciens accès, clés et mobiles inconnus (appareils de l’appli) supprimés, comptes chez les fournisseurs de domaine, de serveur, de paiement et d’IA transférés à votre nom.
3. **☐ Envoi** – Envoi d’e-mails configuré et vérifié avec un message de test ; SMS/WhatsApp, s’ils sont utilisés, également.
4. **☐ Argent** – Coordonnées bancaires et numéro fiscal sur les factures corrects, webhook Stripe configuré, abonnements vérifiés, comptabilité (Norman) à jour.
5. **☐ Sécurité de l’exploitation** – Une sauvegarde se trouve hors site, tous les sites web sont verts, domaines renouvelés, la routine hebdomadaire du serveur figure dans le calendrier.
6. **☐ Automatisation** – Vous connaissez tous les workflows actifs, campagnes/posts planifiés, rapports par e-mail et les abonnements de Zapier, Make ou n8n. Ce qui ne doit plus convenir est en pause.
7. **☐ Service** – Les tickets ouverts sont répartis, objectifs SLA et équipes corrects, la boîte de support redirige vers HyperLevel et les articles d’aide sont à jour.
8. **☐ Clients et équipe** – E-mail de support et expéditeur changés pour les vôtres, équipe informée, clients les plus importants contactés personnellement.
9. **Le manuel** *(Académie → Manuel)* – Imprimez le manuel ou enregistrez-le en PDF – pour le classeur au bureau.
10. **C’est fait !** *(Académie)* – Vous avez repris l’entreprise. 🎉 Les visites guidées de modules restent disponibles pour consultation – et le **?** en haut à droite aide sur chaque page.

**Ce que vous avez appris :**

- Tous les accès vous appartiennent et sont sécurisés
- Envoi, paiements et sauvegardes fonctionnent
- Vous savez ce qui se passe automatiquement et où vérifier
- Le manuel est prêt, imprimé

Plus d’informations : [Manuel](handbook.md)

---

## Annexe : toutes les visites guidées de modules

En plus du guide complet, chaque zone a une courte visite guidée (5 à 15 étapes). Vous les trouvez dans l’Académie ou via le **?** en haut à droite de chaque page.

### Premiers pas

- **Comment vous repérer** (10 étapes, environ 5 min.) – Menu, sélecteur de projet, recherche, Ctrl+K et le « ? » – l’interface en cinq minutes.
- **L’Académie et l’entreprise d’entraînement** (7 étapes, environ 4 min.) – Guide global, visites guidées de modules, badges, statut du transfert et le manuel.
- **Annuler, historique et corbeille** (8 étapes, environ 3 min.) – Chaque modification peut être annulée : message après la modification, Ctrl+Z, historique et corbeille.
- **Signaler une erreur et liste de souhaits** (15 étapes, environ 4 min.) – Signaler une erreur avec capture d’écran, lire les réponses sous « Mes signalements » et voter pour de nouvelles fonctions.

### Cours : diriger votre entreprise

- **Configuration de l’entreprise : image de marque, équipe, droits, données fiscales** (6 étapes, environ 15 min.) – Données de l’entreprise, logo et couleurs, données fiscales et de facturation, l’équipe avec les bons droits – le socle de tout le reste.
- **Ventes : pipeline, scoring de leads, séquences, devis** (6 étapes, environ 15 min.) – Du prospect au client : un pipeline adapté à votre processus de vente, scoring de leads, séquences personnalisées et devis avec signature.
- **Marketing : funnels, formulaires, e-mail, social, attribution** (6 étapes, environ 15 min.) – Landing page et liste d’attente, formulaires avec double opt-in, newsletter, planificateur social et la question de savoir quel canal apporte vraiment des clients.
- **Service client : boîte de réception, helpdesk, SLA, base de connaissances** (6 étapes, environ 15 min.) – Tous les canaux dans une seule boîte de réception, tickets avec SLA, une base de connaissances qui répond aux questions avant qu’elles ne soient posées.
- **Finances : factures, SEPA, relances, DATEV, calculateur de bénéfice** (6 étapes, environ 20 min.) – Factures avec XRechnung/ZUGFeRD, prélèvement par SEPA, relances automatiques, export DATEV, comptabilité light et le calculateur de bénéfice pour vos prix.
- **Projets et temps** (6 étapes, environ 10 min.) – Tâches, projets, routines récurrentes et suivi du temps – pour que la feuille de route et votre semaine ne vivent pas que dans votre tête.
- **Collaborateurs IA et automatisation** (6 étapes, environ 15 min.) – Des workflows qui vous déchargent de la routine et des agents IA aux limites claires : brouillons, validations, journal – rien ne part vers les clients sans contrôle.
- **Indicateurs et routine hebdomadaire** (6 étapes, environ 15 min.) – Le cockpit du dirigeant avec MRR, ARR, périodes d’essai, conversion, résiliations, sources et SLA – et une revue hebdomadaire en 30 minutes.
- **Protection des données et conformité : RGPD, contrat de sous-traitance, conservation, GoBD** (6 étapes, environ 15 min.) – Consentements avec preuve, sous-traitance, délais de suppression et justificatifs inaltérables – ce que l’appli prend en charge et ce que vous devez régler vous-même.
- **Passer à l’échelle : équipe, rôles, snapshots, mode agence** (6 étapes, environ 15 min., agence) – Quand cela grandit : des rôles plutôt que des droits individuels, des modèles plutôt que du travail manuel, le mode agence pour les partenaires – et quand embaucher plutôt qu’automatiser.

### Clients et activité quotidienne

- **Lire le tableau de bord** (7 étapes, environ 3 min.) – Indicateurs, nouveaux contacts, rendez-vous, pipeline et sources de leads d’un coup d’œil.
- **Fiche du projet et surveillance du site web** (11 étapes, environ 5 min.) – Statut, contrôle du site web toutes les 10 minutes, objectifs, documents, sessions Claude et remarques sur le serveur par projet.
- **Boîte de réception : tous les messages au même endroit** (7 étapes, environ 5 min.) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram et appels – lire, filtrer, répondre.
- **Appels et téléphone navigateur** (7 étapes, environ 4 min.) – Liste d’appels, appels manqués, messageries vocales, rappeler et téléphoner directement dans le navigateur.
- **Calendrier et réservation en ligne** (9 étapes, environ 6 min.) – Voir les rendez-vous, créer un calendrier avec page de réservation, régler disponibilités et rappels.
- **Synchronisation du calendrier avec Google et Outlook** (7 étapes, environ 4 min.) – Connecter son propre calendrier Google ou Outlook pour que rien ne soit réservé en double.
- **Gérer les contacts** (13 étapes, environ 7 min.) – Rechercher, filtrer, créer, attribuer des tags, lire l’historique, importer et exporter.
- **Pipeline et affaires** (10 étapes, environ 5 min.) – Faire glisser les affaires comme des cartes à travers les étapes, tenir les valeurs à jour, marquer gagné/perdu.
- **Tâches** (7 étapes, environ 3 min.) – Créer des to-dos, leur donner une échéance, les cocher – aussi sur le contact.
- **Power dialer : traiter des listes d’appels** (7 étapes, environ 6 min.) – Faire une liste d’appels à partir de listes intelligentes ou de tags, appeler contact après contact, noter le résultat, convenir de rappels – en respectant automatiquement consentement, « Ne pas déranger » et horaires d’appel.
- **Boîte de réception d’équipe : attribuer, reporter, annoter** (13 étapes, environ 7 min.) – Qui fait quoi : vues, responsables, statut, report, notes internes, délais de réponse et règles pour les nouvelles conversations.
- **Calendrier d’équipe : round robin, questions, paiement, vidéo** (13 étapes, environ 8 min.) – Répartir les réservations dans l’équipe, poser des questions, faire payer à la réservation, générer des liens vidéo et utiliser des formulaires de routage.
- **Planification de projets : projets, tableau et Gantt** (15 étapes, environ 8 min.) – Planifier des projets avec tâches, sous-tâches et dépendances – en liste, tableau, calendrier ou diagramme de Gantt.
- **Suivi du temps : chrono, feuilles hebdomadaires, facturation** (14 étapes, environ 6 min.) – Saisir le temps avec un chrono ou après coup, valider les semaines, analyser les rapports et en faire des factures.
- **Rapports et tableaux de bord** (11 étapes, environ 7 min.) – Tableau de bord à partir d’un modèle, période et filtre, partager, envoyer par e-mail – et créer ses propres rapports.
- **Entreprises** (12 étapes, environ 6 min.) – Liste d’entreprises avec vues, rattachement automatique par domaine d’e-mail, la page de l’entreprise avec liens – et fusion des doublons.
- **Objets personnalisés et liens** (14 étapes, environ 7 min.) – Types d’enregistrements personnalisés comme véhicules ou contrats : constructeur d’objets, enregistrements et liens avec libellés.
- **Propriétés et groupes** (12 étapes, environ 5 min.) – Champs personnalisés pour contacts, entreprises, affaires et objets personnalisés – en groupes, avec type et texte d’aide – et les libellés pour les liens.
- **Wiki : consigner le savoir en équipe** (12 étapes, environ 7 min.) – Pages en espaces et niveaux, avec cartes en direct du CRM, listes de contrôle, commentaires, historique et lien de partage.
- **Chat d’équipe : se mettre d’accord vite** (9 étapes, environ 6 min.) – Canaux, messages directs et fils – avec cartes du CRM, commandes comme /aufgabe et l’agent IA.
- **Living Boards : votre poste de travail comme vous le voulez** (12 étapes, environ 7 min.) – Composez-vous une page d’accueil personnelle à partir de blocs – par glisser-déposer ou en disant au tableau ce que vous voulez voir – avec historique et annulation.
- **Séquences : contacter de nouveaux clients en plusieurs étapes** (11 étapes, environ 7 min.) – Depuis votre propre boîte mail : e-mails, tâches et appels avec délais d’attente – et arrêt dès que quelqu’un répond.
- **Quotas, doublons et accès** (10 étapes, environ 8 min.) – Objectifs et classement pour l’équipe, fusionner proprement les contacts en double et définir qui voit quels enregistrements.

### Marketing

- **Campagnes et newsletters** (11 étapes, environ 7 min.) – Newsletters par e-mail ou SMS à des tags ou listes intelligentes – avec envoi de test et planification.
- **E-mail marketing : segments, tests et délivrabilité** (13 étapes, environ 8 min.) – Modèles prêts à l’emploi, audiences selon le comportement, tests A/B, envoi à l’heure optimale et délivrabilité – pour plus d’ouvertures et moins de courrier indésirable.
- **Concepteur d’e-mails** (10 étapes, environ 6 min.) – De beaux e-mails par glisser-déposer : sections, blocs, aperçu sur mobile, e-mail de test.
- **Automatisations (workflows)** (11 étapes, environ 8 min.) – Déclencheur → actions : envoyer automatiquement des e-mails, poser des tags, créer des tâches, attendre, bifurquer.
- **Social Planner** (5 étapes, environ 4 min.) – Planifier des publications pour Instagram, Facebook, LinkedIn et consorts – dans le calendrier mensuel.
- **Studio vidéo** (8 étapes, environ 5 min.) – À partir de longues vidéos, des shorts choisis par l’IA avec sous-titres – vérifier, ajuster et planifier dans le planificateur social.
- **Attribution et publicité** (9 étapes, environ 6 min.) – D’où viennent leads et chiffre d’affaires – UTM, campagnes, funnels – plus coût par lead et ROAS depuis Meta/Google Ads.
- **Affiliés (programme de partenariat)** (8 étapes, environ 5 min.) – Les partenaires vous recommandent avec leur propre lien – valider et verser les commissions.
- **Workflows : trouver et régler les étapes** (12 étapes, environ 6 min.) – Plus de 130 actions et plus de 140 déclencheurs : sélection avec recherche et aide, formulaires par étape, déclencheurs par thème et filtre pour chaque déclencheur.
- **Workflows : tester, versions et échange** (9 étapes, environ 5 min.) – Tester avec des données d’exemple, lire le journal par étape, publier des brouillons, restaurer des versions et échanger des workflows en JSON.
- **Scoring de leads : MQL et SQL** (12 étapes, environ 7 min.) – Points pour propriétés pertinentes et activité, seuils comme MQL et SQL, décroissance – et le score sur le contact et la liste de contacts.
- **Canvas : dessiner, planifier, concevoir** (15 étapes, environ 8 min.) – Tableaux infinis avec formes, flèches, notes et designs – avec cartes en direct du CRM, dessin IA et travail collaboratif.
- **Publicités : Meta et Google** (15 étapes, environ 8 min.) – Créer, vérifier et piloter des campagnes Facebook, Instagram et Google directement dans HyperLevel – tout démarre en pause, l’argent ne coule qu’après votre confirmation.
- **Webinaires : inscrire et vendre de façon automatisée** (15 étapes, environ 8 min.) – Diffuser une vidéo à date fixe, collecter les inscriptions, rappeler, afficher questions et offre – et voir qui est resté combien de temps.
- **Commentaire vers DM sur Instagram et Facebook** (9 étapes, environ 6 min.) – Répondre publiquement à un mot-clé dans un commentaire, envoyer le lien en privé et créer le contact.
- **« Recevoir un webhook » dans les workflows** (10 étapes, environ 6 min.) – Accepter des données de boutiques, Typeform et consorts par webhook : URL secrète, données de test, association des champs et signature.

### Sites web, cours et communauté

- **Construire funnels et sites web** (13 étapes, environ 8 min.) – Landing pages et sites web complets à partir de blocs – avec aperçu en direct, SEO et domaine personnalisé.
- **Constructeur de sites : modèles, sections et design** (9 étapes, environ 9 min.) – Partir de l’un des 23 modèles, glisser des sections avec colonnes, affiner pour mobile et tablette, définir une fois couleurs et en-tête pour tout le site.
- **Collections, redirections, accessibilité et statistiques** (9 étapes, environ 8 min.) – Gérer équipe, projets ou produits comme collection, rediriger d’anciennes adresses, vérifier l’accessibilité de la page et voir à chaque étape où les visiteurs décrochent.
- **Écrire un blog** (6 étapes, environ 5 min.) – Articles en Markdown avec image de couverture – brouillon, planifié ou publié, avec RSS et sitemap.
- **Tests A/B** (5 étapes, environ 5 min.) – Tester deux versions d’une page l’une contre l’autre – avec objectif, répartition et gagnant d’un clic.
- **Formulaires et sondages** (14 étapes, environ 8 min.) – Construire des champs, envoyer les leads au CRM, déclencher des workflows, intégrer – aussi question par question, avec points et modèles prêts à l’emploi.
- **Cours et espace membres** (14 étapes, environ 9 min.) – Cours en ligne avec vidéo propre, modules et leçons – accès par tag, achat, workflow ou à la main ; parcours d’apprentissage, cohortes, discussion et analyse.
- **Communauté** (15 étapes, environ 10 min.) – Groupes avec canaux, publications, rendez-vous, points et classement – avec page d’adhésion publique, niveaux payants, chiffres, défis, appels en direct et messages.
- **Quiz, devoirs et certificats** (10 étapes, environ 8 min.) – Vérifier les connaissances, valider des devoirs et délivrer des certificats avec PDF et page de vérification.

### Chiffre d’affaires

- **Factures et devis** (15 étapes, environ 7 min.) – Établir une facture, la figer, l’envoyer en PDF/XRechnung, saisir les paiements, annuler – conforme GoBD, avec devis et abonnements.
- **Produits et liens d’achat** (7 étapes, environ 5 min.) – Créer des prestations avec prix – et les vendre avec Stripe comme page d’achat /buy/…, avec order bump et upsell.
- **Connecter Stripe et order bumps** (5 étapes, environ 5 min.) – Paiement en ligne par carte, SEPA, Apple/Google Pay – clés, webhook, mode test, order bump et upsell.
- **Faire signer des contrats en ligne** (5 étapes, environ 4 min.) – Modèles avec variables, lien de signature, somme de contrôle et journal.
- **Comptabilité light : justificatifs, écritures, DATEV** (14 étapes, environ 8 min.) – Collecter les justificatifs, préparer les écritures, rapprocher la banque et tout remettre à l’expert-comptable – sans remplacer un logiciel certifié.
- **Stock et achats** (11 étapes, environ 6 min.) – Articles, stocks et emplacements, stock minimal avec alerte, commandes auprès du fournisseur, inventaire et valorisation du stock.
- **Calculateur de bénéfice : que reste-t-il ?** (15 étapes, environ 8 min.) – Saisir prix, nombre de clients, coûts et taxes et voir aussitôt ce qui reste après tout – avec tableau, seuil de rentabilité, prévision et scénarios.
- **Paiement échelonné : les clients paient en plusieurs fois** (8 étapes, environ 5 min.) – Associer un plan d’échéances à un produit, le proposer sur la page d’achat et voir qui a payé jusqu’où.
- **Relances : impayés et factures en retard** (14 étapes, environ 8 min.) – Rattraper les paiements d’abonnement échoués, relancer les factures en retard et laisser les clients gérer eux-mêmes leur abonnement.
- **SEPA : prélèvement sans prestataire de paiement** (12 étapes, environ 7 min.) – Obtenir des mandats, encaisser les factures ouvertes par prélèvement, saisir les rejets de prélèvement et générer des fichiers de virement pour les fournisseurs.
- **Devis : de l’affaire à la signature** (11 étapes, environ 8 min.) – Postes sur l’affaire, un devis avec options et acompte, signature en ligne et facture.
- **Comptabilité : Lexware Office et sevDesk** (6 étapes, environ 4 min.) – Les factures figées partent d’elles-mêmes vers Lexware Office ou sevDesk, les encaissements reviennent – et les affaires gagnées vers Google Ads si vous le souhaitez.

### Réputation

- **Collecter des avis** (7 étapes, environ 4 min.) – Envoyer des demandes d’avis : 4–5★ vont vers Google, la critique reste interne – plus un widget pour le site web.
- **Profil d’entreprise Google** (5 étapes, environ 4 min.) – Connecter le profil : tous les avis, répondre directement, publier des posts Google.

### Service et support

- **Tickets : traiter les demandes clients** (14 étapes, environ 8 min.) – Filtrer, vues, créer un ticket, répondre ou annoter, SLA à l’œil – et vue d’ensemble et charge de l’équipe.
- **Base de connaissances et centre d’aide** (11 étapes, environ 6 min.) – Rédiger des articles d’aide par catégories, les publier et les afficher dans le centre d’aide public – aussi comme suggestion lors des réponses.
- **Sondages (CSAT et NPS) et score de santé** (9 étapes, environ 6 min.) – Satisfaction après les tickets résolus, recommandation via sondage NPS et le feu tricolore client à partir de tous les signaux.
- **Mettre en place le service : SLA, équipes et attribution** (12 étapes, environ 10 min.) – Objectifs SLA et heures ouvrables, pipelines de tickets, équipes et règles d’attribution, e-mail → ticket, réponses, CSAT, portail et score de santé.

### IA

- **Analyser les conversations : résumé, tâches, scorecards** (9 étapes, environ 6 min.) – Transcrire et analyser les appels enregistrés et les enregistrements de réunions : résumé, tâches, sentiment, temps de parole, mots de remplissage – et évaluer avec des scorecards.
- **Configurer l’assistant IA** (10 étapes, environ 6 min.) – Claude propose des réponses, résume, gère le chat du site web – avec clé propre et limite mensuelle.
- **Agent téléphonique IA** (6 étapes, environ 5 min.) – Claude prend les appels, réserve des rendez-vous, enregistre des messages et transfère.
- **Connecter des outils IA (Codex, ChatGPT, Claude)** (10 étapes, environ 5 min.) – Codex, Claude Code, Cursor, ChatGPT et Claude.ai travaillent directement avec HyperLevel – avec clé propre ou par connexion (OAuth).
- **Outils Claude (MCP)** (5 étapes, environ 4 min., agence) – Claude et consorts travaillent directement avec HyperLevel : contacts, affaires, boîte de réception, brouillons de blog, rapports.
- **L’agent IA** (10 étapes, environ 5 min.) – Un collaborateur IA sur chaque page : cherche, résume, crée et accomplit des tâches – avec confirmation avant les modifications.
- **Fournisseurs d’IA (BYOK)** (8 étapes, environ 4 min.) – Chaque modèle avec votre propre clé : OpenAI, Anthropic, Gemini, OpenRouter, Groq, modèles locaux, fal.ai, kie.ai et plus.
- **AI Studio : construire des applis dans le chat (bêta)** (5 étapes, environ 3 min.) – Avec votre propre clé Claude, OpenAI ou OpenRouter, construire de petites applis et sites web dans le chat, les vérifier en aperçu et les publier à une adresse propre.
- **Studio IA : images, vidéos et voix** (12 étapes, environ 5 min.) – Avec votre propre fournisseur d’IA (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs …), générer images, vidéos, musique et voix – avec n’importe quel modèle.
- **Atelier : faire construire ses souhaits** (15 étapes, environ 6 min.) – D’un souhait naît un plan, après votre confirmation une configuration ou un plugin propre – d’abord seulement pour vous.
- **Place de marché : découvrir et installer des plugins** (8 étapes, environ 4 min.) – Plugins avec catégories, recherche, aperçu en direct et avis – installation avec une liste d’autorisations claire.
- **Voix et reconnaissance vocale** (10 étapes, environ 6 min.) – Voix propre pour l’agent téléphonique et l’agent IA, touche micro, messagerie vocale en texte – avec votre fournisseur (ElevenLabs, OpenAI, Deepgram, local …).
- **Construire des workflows avec l’IA** (8 étapes, environ 5 min.) – Décrire un déroulement en langage courant, vérifier la proposition et l’enregistrer comme brouillon.

### Paramètres et canaux

- **Menu téléphonique, plannings et files d’attente** (9 étapes, environ 7 min.) – Accueillir les appelants avec une annonce, répartir par touche, respecter horaires d’ouverture et jours fériés, faire sonner dans des groupes et files d’attente – et tester le déroulement à l’avance.
- **Acheter des numéros, les attribuer et appels par source** (5 étapes, environ 6 min.) – Acheter et libérer des numéros chez Twilio, donner une destination à chaque numéro, numéros de suivi par campagne et numéros de pool pour le site web – avec analyse des appels par source.
- **Connecter la boîte mail : Gmail et Outlook** (12 étapes, environ 5 min.) – Connecter Gmail ou Outlook directement : e-mails dans la boîte de réception, répondre depuis HyperLevel dans le même fil, archiver, libellés, brouillons et envoi planifié.
- **Mode spatial et XR : travailler avec le regard, le pincement et un casque** (9 étapes, environ 5 min.) – De grandes cibles pour Vision Pro, Quest et Android XR, quatre pages côte à côte sur l’écran géant du casque – et des tableaux comme panneaux flottants dans l’espace.
- **Sécuriser votre compte** (6 étapes, environ 4 min.) – Mot de passe, connexion en deux étapes, appareils connectés et clair/sombre.
- **Adapter l’affichage** (11 étapes, environ 5 min.) – Thème, couleur d’accent, couleurs de zones, barre latérale étroite, pack d’icônes et quelles zones figurent dans le menu.
- **Appli et notifications push** (5 étapes, environ 3 min.) – Installer HyperLevel comme appli et push pour messages, pannes de sites web, tâches et paiements.
- **Paramètres : les bases** (11 étapes, environ 7 min.) – Données de l’entreprise, envoi d’e-mails et de SMS, données de facturation, champs personnalisés et tags, API.
- **Consentement et droit** (11 étapes, environ 8 min.) – Recueillir des consentements de façon vérifiable, bannière de cookies, textes juridiques et page de commande selon le droit allemand – comme brouillon, pas comme conseil juridique.
- **Canaux : WhatsApp, Messenger, Instagram** (5 étapes, environ 5 min.) – Connecter l’appli Meta pour que les messages WhatsApp, Messenger et Instagram arrivent dans la boîte de réception.
- **Autres canaux : Telegram, Discord, Slack, push** (7 étapes, environ 6 min.) – Connecter un bot Telegram, une communauté Discord, Slack pour l’équipe et le push navigateur aux contacts.
- **Téléphonie et téléphone navigateur** (5 étapes, environ 6 min.) – Connecter Twilio, renvoi, heures d’ouverture, messagerie vocale – et téléphoner dans le navigateur.
- **Chat du site web** (5 étapes, environ 3 min.) – Bulle de chat pour chaque site web – les messages arrivent dans la boîte de réception, l’assistant IA répond en option.
- **Équipe et accès** (6 étapes, environ 4 min., agence) – Créer des collaborateurs et des identifiants clients, attribuer des droits par zone, réinitialiser la 2FA.
- **Votre compte cloud** (11 étapes, environ 5 min.) – Uniquement pour les comptes hébergés : forfait et factures, équipe, consommation, export de données et suppression du compte.
- **Migration : de l’ancien outil vers ici** (14 étapes, environ 7 min.) – Reprendre contacts, affaires, tickets, projets, pages wiki, tableaux, formulaires, rendez-vous et plus de 24 outils – de Mailchimp à sevDesk – avec aperçu, essai à blanc et annulation.
- **Vérifier la délivrabilité des e-mails** (9 étapes, environ 5 min.) – Vérifier SPF, DKIM, DMARC et MX de votre domaine d’expédition et copier les enregistrements DNS manquants avec mode d’emploi – pour que les campagnes ne finissent pas dans les indésirables.
- **Mémoire de connaissances (Cognee)** (9 étapes, environ 5 min.) – Interroger un graphe de connaissances issu du wiki, des notes, tickets et consorts – uniquement avec ce que votre sous-compte autorise expressément, avec masquage et suppression.
- **Catalogue d’intégrations et applis** (7 étapes, environ 4 min.) – Ce qui est connecté et ce qui reste possible : toutes les intégrations avec statut, mode d’emploi et accès direct à la configuration.
- **Composio : connecter plus de 250 applis** (9 étapes, environ 6 min.) – Connecter Slack, HubSpot, Shopify, Google Sheets et consorts via Composio, les utiliser dans des workflows, recevoir des événements d’applis et les autoriser pour l’IA et MCP.
- **Nango : applis avec applis OAuth propres** (7 étapes, environ 5 min.) – Connecter des centaines d’API via Nango – l’agence configure une fois par fournisseur une appli OAuth, les sous-comptes cliquent seulement sur « Connecter ».
- **Serveurs MCP externes comme outils** (8 étapes, environ 6 min.) – Relier GitHub, Notion, Linear, Zapier et consorts via MCP : autoriser des outils, les utiliser dans les workflows et dans l’agent IA, les transmettre à Claude et Codex.
- **Zapier, Make et n8n (REST hooks)** (7 étapes, environ 5 min.) – Clé d’API par outil, déclencheurs instantanés par REST hook, journal de livraison et la référence d’API.
- **Migration depuis HubSpot** (8 étapes, environ 5 min.) – Récupérer contacts, entreprises, affaires, notes, tâches, activités et tickets depuis HubSpot – avec essai à blanc et progression.
- **Appli mobile et widgets** (7 étapes, environ 4 min.) – Installer et coupler l’appli Android, gérer les appareils couplés, widgets et notifications.
- **iPhone et iPad : HyperLevel comme appli** (9 étapes, environ 4 min.) – Ajouter à l’écran d’accueil, activer notifications et pastille numérique sur l’icône, vue iPad et raccourcis clavier.

### Agence et exploitation

- **Personnel : congés, absences, collaborateurs** (13 étapes, environ 7 min.) – Demander et approuver des congés, calendrier d’équipe, données des collaborateurs avec champs de salaire protégés et listes de contrôle pour arrivées et départs.
- **Vue d’ensemble de l’agence** (7 étapes, environ 5 min., agence) – Tous les projets avec indicateurs et statut du site web, contacts, affaires, tâches et documents tous projets confondus.
- **Clients et snapshots** (5 étapes, environ 4 min., agence) – De nouveaux clients en quelques secondes : sous-compte à partir d’un pack de démarrage, identifiant client, image de marque propre.
- **Mode SaaS** (5 étapes, environ 5 min., agence) – Vendre des sous-comptes en abonnement : forfaits, page d’inscription, limites, paiements via le Stripe de l’agence.
- **Exploitation cloud** (12 étapes, environ 7 min., agence) – Exploiter la version hébergée : indicateurs, clients, prix, fair use, impayés, Stripe et textes juridiques.
- **Marque blanche et domaines** (7 étapes, environ 5 min., agence) – Nom, logo, couleur et domaine d’appli propres – et domaines pour les sites web des clients.
- **Connexion : SSO, passkeys et règles** (7 étapes, environ 6 min., agence) – Comment l’équipe et les clients se connectent : Google, Microsoft, GitHub, Apple, fournisseur SSO propre, passkeys, lien par e-mail – avec règles pour les nouveaux comptes et la 2FA.
- **Intégrations : OAuth, boîtes mail, Postiz** (5 étapes, environ 5 min., agence) – Applis Google/Microsoft pour calendrier et profil Google, synchronisation IMAP des boîtes mail et le planificateur social.
- **Synchronisation Todoist** (5 étapes, environ 3 min., agence) – Synchroniser dans les deux sens les tâches de tous les projets avec votre Todoist.
- **Miroir Supabase** (5 étapes, environ 3 min., agence) – Projets, contacts, affaires, tâches, factures et documents en continu dans votre Supabase.
- **Exploitation : sauvegardes, journal, incidents** (6 étapes, environ 6 min., agence) – Récupérer des sauvegardes, lire le journal, vérifier les ressources du serveur – et que faire si un site web est en panne.
- **Liens partenaires** (5 étapes, environ 2 min., agence) – Liens « Créer un compte » vers des fournisseurs : remplacer les liens partenaires, les désactiver individuellement ou tous et voir les clics.
