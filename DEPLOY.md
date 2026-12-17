# Déployer SmartStock (Supabase + Render + Netlify)

Ordre à suivre à chaque nouvelle version : **tester sur le PC → base de données → git push → Render → Netlify → vérifier**.

## 1. Tester sur le PC avant de déployer

Fenêtre 1, le backend :

```
cd "C:\Users\NSI\Desktop\SmartStockNSI\smartstock-nsi\backend"
.venv\Scripts\activate.bat
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Fenêtre 2, le frontend :

```
cd "C:\Users\NSI\Desktop\SmartStockNSI\smartstock-nsi\frontend"
python -m http.server 5500
```

Ouvrir http://localhost:5500, se connecter, puis faire Ctrl+F5.

Attention : en local, l'application utilise la vraie base Supabase. Ce que vous testez (vente, facture, suppression) arrive vraiment.

À vérifier :
- **Stock :** la RAM/ROM et la couleur sont sur la ligne du nom ; les filtres RAM et ROM fonctionnent.
- **Facturation :** créer une facture avec TVA 7 % puis un taux personnalisé ; créer une facture déclarée avec son numéro ; supprimer la dernière facture de test.
- **Menu profil (Sections) :** désactiver puis réactiver Fournisseurs et Clients.

## 2. Base de données (Supabase > SQL Editor)

Lancer, dans l'ordre, les migrations pas encore lancées. Chaque fichier peut être relancé sans danger :

| Fichier | Contenu |
|---|---|
| `database/migrations/008_stock_models.sql` | filtre modèles rapide |
| `database/migrations/009_invoice_numbers.sql` | numéros de facture T |
| `database/migrations/010_documents.sql` | Facturation |
| `database/migrations/011_customers_cash_suppliers_instalments.sql` | clients, caisse, fournisseurs, facilités |
| `database/migrations/012_invoice_vat_declared_settings.sql` | **v23** : TVA, factures déclarées, suppression, paramètres |
| `database/migrations/013_brands_supplier_phone.sql` | **v26** : marques (+ marque remplie pour les téléphones existants), téléphone du fournisseur |

Ouvrir le fichier, tout copier, le coller dans le SQL Editor, puis cliquer sur Run. Le message attendu est « Success ».

Si une migration est oubliée, l'application affiche un bandeau rouge qui indique laquelle lancer.

## 3. Envoyer le code (git push)

```
cd "C:\Users\NSI\Desktop\SmartStockNSI\smartstock-nsi"
git status
git add -A
git commit -m "v23: TVA, factures déclarées, suppression, sections, RAM/ROM"
git push
```

Dans `git status`, `backend/.env` et `backend/.venv` ne doivent **pas** apparaître (le fichier `.gitignore` les exclut).

## 4. Render (backend)

1. Render > votre service backend > **Environment**. Vérifier les variables :

   | Variable | Valeur sur Render |
   |---|---|
   | `SUPABASE_URL` | https://VOTRE-PROJET.supabase.co |
   | `SUPABASE_SERVICE_KEY` | clé service_role |
   | `CORS_ORIGINS` | https://VOTRE-SITE.netlify.app (**sans** localhost) |
   | `ALLOWED_EMAILS` | nidhalgsm2025@gmail.com |
   | `WHATSAPP_PHONE` | +21698151001 (facultatif) |

2. Le push lance le déploiement tout seul. Sinon : **Manual Deploy > Deploy latest commit**.
3. Attendre « Live », puis ouvrir `https://smartphone-manager.onrender.com/health`. La page doit afficher `"version":"v21"`.

## 5. Netlify (frontend)

Le push lance aussi le déploiement Netlify (dossier publié : `frontend`, voir `netlify.toml`). Sinon : Netlify > Deploys > **Trigger deploy > Deploy site**.

## 6. Vérifier en ligne

Ouvrir le site Netlify et faire **Ctrl+F5**. Vérifier :
- qu'aucun bandeau rouge n'est affiché ;
- que Facturation affiche le choix « Taux de TVA » et le « Type de facture » ;
- que les sauvegardes fonctionnent (Télécharger Excel).

## Paramètres (.env sur le PC, Environment sur Render)

La liste complète est dans `backend/.env.example`. Différences entre le PC et Render :
- **`CORS_ORIGINS` :** les adresses localhost sur le PC, l'adresse Netlify sur Render.
- **`backend/.env` :** il reste sur le PC et n'est jamais envoyé sur git.
