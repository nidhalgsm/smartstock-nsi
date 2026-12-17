# Base de données

* **Nouveau projet Supabase (base vide)** : lancer `01_schema_fresh_install.sql`, puis `ALL_MIGRATIONS_002-013.sql`.
* **Base existante (ton cas)** : lancer `ALL_MIGRATIONS_002-013.sql`, qui contient toutes les migrations de 002 à 013 dans l'ordre.
  Tu peux aussi lancer un par un les fichiers de `migrations/` qui manquent.
* Chaque migration peut être relancée sans danger et ne supprime aucune ligne.
* Le détail de chaque migration est dans `CHANGELOG.md`, section 2.
* Conseil : avant une migration, fais une sauvegarde (Supabase > Database > Backups, ou la page Sauvegardes de l'application).
