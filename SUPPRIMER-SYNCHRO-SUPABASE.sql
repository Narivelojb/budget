-- ============================================================
-- SUPPRIMER LA SYNCHRO DU BUDGET DANS SUPABASE
-- À coller TOI-MÊME dans Supabase > SQL Editor > New query > Run
-- Ne donne JAMAIS ton email / mot de passe Supabase à quelqu'un.
-- ============================================================
-- ÉTAPE 1 (obligatoire) : regarde ce qu'il y a dedans AVANT de supprimer
-- Si tu veux garder une copie, fais d'abord : Table Editor > budget_data > Export
SELECT user_id, updated_at, length(payload::text) AS taille_payload FROM budget_data;

-- ÉTAPE 2 : supprimer la table budget_data (et ses règles avec)
-- ⚠️ Ça efface DÉFINITIVEMENT les chiffres qui étaient dans le cloud.
-- Tes chiffres LOCAUX sur chaque appareil ne sont PAS touchés.
DROP TABLE IF EXISTS public.budget_data CASCADE;

-- ÉTAPE 3 : vérifie que c'est bien parti (doit dire "relation does not exist" ou 0 ligne)
SELECT * FROM public.budget_data LIMIT 1;
