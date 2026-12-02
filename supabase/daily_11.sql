-- Défi du jour à 11 questions (une par niveau, 11 niveaux depuis le 02/12/2026).
-- À exécuter UNE fois dans le SQL Editor de Supabase, avant l'ouverture du niveau 11 aux joueurs.
-- La contrainte d'origine n'acceptait que des scores de 0 à 10.
alter table public.daily_scores drop constraint if exists daily_scores_correct_check;
alter table public.daily_scores add constraint daily_scores_correct_check check (correct between 0 and 11);
