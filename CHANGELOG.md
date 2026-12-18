# SmartStock NSI : journal des modifications

Version actuelle : **v30** du 18 décembre 2026. Le serveur affiche `"version":"v23"` sur `/health`.

---

## 1. État final du projet

**Stack :** base Supabase, serveur FastAPI sur Render (`backend/`) et site Netlify (`frontend/`).

| Domaine | Ce que fait l'application |
|---|---|
| **Stock** | Téléphones Tunisien, Parallèle ou Réparés. Chaque téléphone a une marque, la RAM/ROM, une couleur et un fournisseur, avec son numéro de téléphone. Filtres : type, marque, RAM, ROM, Sajalni, fournisseur, dates. |
| **Marques** | Liste gérée dans l'application : ajouter, renommer (renomme aussi les téléphones), supprimer si elle n'est plus utilisée. |
| **Vendre** | Recherche avec suggestions pendant la saisie (IMEI, n° de série, modèle). Vente normale ou en facilité. |
| **Vendus** | Prix et client modifiables, ventes sans prix repérées, annulation de vente (retour) avec avoir. |
| **Facturation** | Factures (série T, ou déclarées avec un numéro saisi à la main), devis (DV) et avoirs. TVA au choix. Timbre fiscal toujours sur une facture, jamais sur un devis. PDF d'environ 2 Ko, impression directe, noms arabes lisibles. |
| **Clients, Fournisseurs** | Fiche client avec son historique. Pour un fournisseur : achats, paiements et reste dû. Les deux sections peuvent être désactivées. |
| **Caisse, Facilités** | Caisse par jour, du plus récent au plus ancien, avec ventes, réparations, paiements de facilités et remboursements. Une vente en facilité compte dans le chiffre d'affaires le jour où elle est payée en entier. |
| **Sajalni** | 3 statuts : À vérifier, Autorisé, Non autorisé. Un téléphone Tunisien est toujours « Autorisé ». |
| **Réparations, Garantie, Outils** | Tickets de réparation, recherche de garantie, exports, modèles en double, rapport mensuel. |
| **Sauvegardes** | Excel avec une feuille par liste, copie JSON, envoi par WhatsApp (tu choisis le contact). |
| **Design (v28)** | Menu bleu nuit, police Fira Sans, ticket du jour, graphique en barres. Sur téléphone : barre flottante avec Vendre au centre. |

---

## 2. Modifications de la base de données

Toutes les migrations sont dans `database/migrations/`. Chacune **peut être relancée sans danger** et **ne supprime aucune ligne**.

Pour mettre à jour une base existante en une seule fois : ouvre `database/ALL_MIGRATIONS_002-013.sql`, copie tout, colle dans Supabase > SQL Editor, puis clique sur Run. Ce fichier a été testé deux fois de suite, sur une base vide et sur une base déjà à jour, sans erreur et sans perte de données.

| Migration | Version | Modification |
|---|---|---|
| `002_sajalni_status.sql` | v2 | Colonne `sajalni_status` sur les téléphones ; l'unicité de l'IMEI et du n° de série ne compte que pour les téléphones non supprimés |
| `003_status_repair_returns.sql` | v3 | Statuts du téléphone (en stock, vendu, retourné, défectueux, en réparation) avec leur raison ; un même téléphone peut être revendu après un retour |
| `004_color_ram_rom_client.sql` | v4 | Couleur, RAM, ROM et client de la vente |
| `005_repaired_phones.sql` | v5 | Téléphones réparés (`is_repair`, `owner_name`) |
| `006_repairs_and_sellable_repaired.sql` | v6 | Table `repairs` (tickets de réparation) ; un téléphone réparé peut être vendu |
| `007_performance.sql` | v8 | Index de recherche rapide (pg_trgm) et 2 fonctions en lecture seule. Facultative. |
| `008_stock_models.sql` | v12 | Liste des modèles en stock ; espaces en trop retirés des noms. Facultative. |
| `009_invoice_numbers.sql` | v16 | Numéros de facture T001, T002… donnés par la base, jamais en double |
| `010_documents.sql` | v17 | Table `documents` : factures, devis et PDF |
| `011_customers_cash_suppliers_instalments.sql` | v19 | `customers`, ventes annulées et avoirs, `supplier_payments`, `instalment_plans`, `instalment_payments` |
| `012_invoice_vat_declared_settings.sql` | v23 | Taux de TVA par document, factures déclarées (numéro manuel unique), suppression de la dernière facture, table `app_settings` |
| `013_brands_supplier_phone.sql` | v26 | Table `brands` avec 21 marques, colonnes `devices.brand` et `devices.supplier_phone`. La marque des téléphones existants est remplie d'après le modèle (Galaxy → Samsung, Redmi → Xiaomi…). |

**v27 et v28 : aucune modification de la base.**

Pour une base **vide** (nouveau projet Supabase) : lance `database/01_schema_fresh_install.sql`, puis `database/ALL_MIGRATIONS_002-013.sql`.

---

## 3. Variables d'environnement (Render, et `backend/.env` sur le PC)

| Variable | Obligatoire | Rôle |
|---|---|---|
| `SUPABASE_URL` | oui | Adresse du projet Supabase |
| `SUPABASE_SERVICE_KEY` | oui | Clé service_role. Secrète : jamais dans le site ni sur GitHub. |
| `CORS_ORIGINS` | oui | Sur Render : l'adresse Netlify. Sur le PC : `http://localhost:5500,http://127.0.0.1:5500` |
| `ALLOWED_EMAILS` | conseillé | Seul ce compte peut utiliser l'application : `nidhalgsm2025@gmail.com` |
| `WHATSAPP_PHONE` | non | `+21698151001` |
| `BACKUP_CRON_KEY`, `TEXTMEBOT_APIKEY`, `CALLMEBOT_APIKEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | non | Sauvegarde automatique du dimanche. Rien n'est envoyé si ces variables sont vides. |

---

## 4. Journal par version

### v30 : sauvegarde Excel complète, sur une seule feuille (18/12)
- **Tout dans le même fichier :** la sauvegarde Excel contient les 12 tables de la base, avec chaque colonne, sur **une seule feuille**. Elle ajoute les marques, le journal d'activité et les réglages.
- **Sommaire en haut :** les chiffres clés, puis la liste des tableaux ; un clic sur un nom amène au tableau.
- **Les tableaux, l'un sous l'autre**, chacun avec son titre et son nombre de lignes, en vrais tableaux Excel (filtres, tri, lignes alternées) :
  - Stock ; Téléphones vendus (le téléphone avec sa vente : date, facture, client, prix, marge, vendeur) ; Tous les téléphones ; Ventes, y compris les annulées ;
  - Factures et devis ; Lignes de factures ; Clients ;
  - Fournisseurs ; Paiements fournisseurs ; Facilités ; Paiements facilités ;
  - Réparations ; Sajalni ; Marques ; Activité ; Réglages.
- **Aucune donnée oubliée :** une colonne de la base sans colonne prévue est ajoutée à la fin de son tableau. Seuls les identifiants internes et les PDF n'y sont pas ; la copie `.json.gz` garde tout.
- **Base de données :** aucune migration.

### v29 : tableau de bord « comptoir », panneau de détail, Administration (18/12)
- **Tableau de bord :**
  - en haut, une grande recherche (scanner ou taper un IMEI, un modèle, un client) et des boutons rapides : Vendre, Ajouter un téléphone, Nouvelle facture, Nouvelle réparation ;
  - **Aujourd'hui :** caisse du jour comparée à hier, ventes, marge, atelier ;
  - **À traiter :** seulement ce qui demande une action, avec un bouton direct ;
  - **Stock :** nombre et valeur, par type, marques principales, stock lent ;
  - **Ventes :** période dans la carte ;
  - **Dernières ventes.**
- **Cloche :** la même liste que « À traiter ».
- **Panneau de détail :** un clic sur une ligne de Stock ou de Vendus ouvre un panneau à droite (en bas de l'écran sur téléphone) avec les infos, l'historique et toutes les actions. Chaque ligne garde un seul bouton (Vendre ou Facture).
- **Annuler au lieu de « Êtes-vous sûr ? » :** pour les suppressions (téléphone, marque, client, paiements, facilité, réparation, devis, dernière facture), l'action attend 6 secondes et le bouton « Annuler » la rattrape.
- **Ajouter un téléphone plus vite :**
  - **Remplissage auto :** un modèle déjà connu propose de remplir la marque, la RAM/ROM, la couleur, le fournisseur et les prix ;
  - **Saisie en série :** « Enregistrer et ajouter un autre » garde tout sauf les IMEI.
- **Pages vides utiles :** une phrase qui explique la page, avec le bouton pour commencer.
- **Page Administration** (menu Données) :
  - afficher ou masquer chaque page du menu, pour tous les appareils ;
  - coordonnées de la boutique imprimées sur les factures ;
  - TVA par défaut, durées de garantie, lignes par page ;
  - apparence.
- **Téléphone :** les listes deviennent des cartes simples (modèle, type et marque, prix, Sajalni).
- **Serveur :** `/system/settings` gère les pages, la boutique et les valeurs par défaut. Les alertes de garantie suivent les durées choisies.
- **Base de données :** aucune migration (table `app_settings` de la migration 012).

### v28 : design « Sidi Bou Saïd » (17/12)
- Menu bleu nuit avec ses sections, fond papier clair, police Fira Sans, bleu de Sidi Bou Saïd par défaut.
- Tableau de bord :
  - **ticket du jour** : téléphones vendus, ventes, réparations livrées, facilités encaissées, remboursements, caisse et marge du jour ;
  - graphique en barres, avec chiffre d'affaires, marge et stock en dessous ;
  - « À faire » en 6 cases cliquables ;
  - dernières ventes.
- Stock et Vendus : type, marque, RAM, ROM et Sajalni directement dans la barre ; « Plus » ouvre fournisseur et dates. « Ajouter un téléphone » est en haut à droite.
- Lignes du stock : Vendre, Voir, Modifier, Historique. **Statut** et **Supprimer** sont dans la fenêtre « Voir ».
- Téléphone : barre flottante Accueil, Stock, **Vendre** au centre, Factures, Plus.
- Fichiers modifiés : `frontend/app.js`, `frontend/styles.css`, `frontend/index.html`.

### v27 : design léger (17/12), remplacé par la v28
- Essai d'un design clair et aéré (DM Sans). La barre flottante du téléphone a été gardée dans la v28.

### v26 : marques, filtres, timbre, arabe, facilités (17/12)
- **Marques** : ajout de la marque à l'ajout d'un téléphone (devinée d'après le modèle), page Marques, filtre Marque à la place du filtre Modèle, choix « Sans marque ».
- Les filtres repartent à zéro après un rafraîchissement et à chaque changement de page.
- **Timbre fiscal** obligatoire sur une facture et jamais sur un devis. La règle est appliquée par le serveur.
- **Noms arabes dans les PDF** : plus de « ???? ».
- **Caisse** : le jour le plus récent en premier.
- **Facilités** : la vente compte dans le chiffre d'affaires seulement une fois payée en entier.
- **Vendre** : les champs facilité n'apparaissent que si « Vendre en facilité » est coché ; suggestions pendant la saisie.
- **Ajouter un téléphone** : numéro du fournisseur ; un téléphone Tunisien est verrouillé sur « Autorisé », seul un Parallèle se choisit.
- Base de données : **migration 013**.

### v25 : bandeau « base à mettre à jour » corrigé (08/12)
- Le bandeau n'apparaît que si une colonne ou une table manque vraiment, et plus à cause d'une erreur réseau.

### v24 : filtre Modèle sans doublons (08/12)
- « Honor play10 3/64 » et « HONOR PLAY10 3GB/64GB » forment un seul choix dans le filtre.

### v23 : TVA, factures déclarées, suppression, sections, RAM/ROM (08/12)
- TVA à 19, 13, 7 ou 0 %, ou un taux personnalisé avec son commentaire.
- Facture déclarée avec un numéro saisi à la main.
- Suppression d'un devis, ou de la dernière facture d'une série.
- Fournisseurs et Clients activables ou désactivables pour tous les appareils.
- RAM/ROM et couleur sur la ligne du nom ; filtres RAM et ROM.
- Base de données : **migration 012**. Ajout du guide `DEPLOY.md`.

### v22 : WhatsApp, tu choisis le contact (08/12)
- « Envoyer sur WhatsApp » ouvre la liste des contacts. Sur téléphone, le fichier Excel est joint ; sur ordinateur, le message contient un lien valable 7 jours.

### v21 : sauvegarde Excel (08/12)
- Un fichier `.xlsx` avec une feuille par liste, plus une copie JSON pour une restauration exacte.
- Envois automatiques possibles (TextMeBot, Telegram, CallMeBot).
- Nouveau paquet Python : `openpyxl`.

### v20 : français par défaut, sauvegardes, modèles en double, Imprimer (08/12)
- L'application s'ouvre en français.
- Page Sauvegardes corrigée (elle était blanche).
- Outils > Modèles en double : fusion en un clic.
- Bouton Imprimer : envoi direct à l'imprimante.
- `config.js` utilise le serveur local quand le site tourne en local (v20.1).

### v19 : sécurité, sauvegardes, retours, clients, caisse, fournisseurs, facilités (07/12)
- Accès limité à `ALLOWED_EMAILS`.
- Sauvegarde complète.
- Annulation d'une vente (retour) avec avoir.
- Ventes sans prix repérées.
- Nouvelles pages : Clients, Caisse, Fournisseurs, Facilités, Activité.
- Rapport mensuel en PDF.
- Base de données : **migration 011**.

### v18 : Outils (07/12)
- Un téléphone Tunisien est « Autorisé » par défaut.
- Page Outils : exports, plus 5 listes (parallèles jamais vérifiés, vérifications anciennes, stock lent, réparations, défectueux).

### v17 : Facturation (07/12)
- Page Facturation : factures, devis, transformation d'un devis en facture.
- Correction du total : les prix sont TTC.
- PDF d'environ 2 Ko enregistrés dans la base.
- Base de données : **migration 010**.

### v16 : BL-FACTURE (07/12)
- Facture A4 numérotée T001, T002… à la place du papier de garantie.
- Base de données : **migration 009**.

### v15 et v14 : tableau de bord simple, filtres partout (07/12)
- Tableau de bord : 4 chiffres, une courbe, À faire, dernières ventes.
- Filtres sur toutes les listes ; période du tableau de bord (aujourd'hui, 7 jours, 30 jours, mois, année).

### v13 et v12 : Sajalni simplifié, numéros de page, filtres du stock (07/12)
- Sajalni : 3 statuts et une seule source de vérité.
- Pages ‹ 1 2 3 … › et choix « Par page » sur toutes les listes.
- Bouton Filtres sur le stock.
- Base de données : **migration 008** (facultative).

### v10 et v11 (avant le 07/12)
- Le bouton Enregistrer des fenêtres ne fonctionnait pas : corrigé.
- Contrôle de ce qui a vraiment été enregistré après une modification.
- Bandeau rouge si une migration manque.
- Tests automatiques ajoutés (`tools/`).

---

## 5. Tests présents dans le projet

| Commande | Ce qu'elle vérifie |
|---|---|
| `node tools/smoke_test.js` | Ouvre chaque page de l'application sans serveur et vérifie les filtres, le tableau de bord, Sajalni, les pages et la facture |
| `python tools/check_contract.py` | Que chaque icône, chaque fonction appelée par un bouton et chaque classe CSS existent |
| `cd backend` puis `python -m pytest -q tests` | Les règles du serveur (19 tests) |
