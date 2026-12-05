-- Rejouer la simulation du jour pour UN compte (remplacer TON_EMAIL).
-- 1) fermer l'appli Trade avant ; 2) exécuter ce script ; 3) rouvrir Trade.
-- Efface le score d'aujourd'hui (heure de Paris) et pose un marqueur de remise à zéro
-- que l'appli lit au chargement (progress.data.dly.rs).
delete from public.sim_scores
 where day = (now() at time zone 'Europe/Paris')::date
   and user_id = (select id from auth.users where lower(email) = lower('TON_EMAIL'));

update public.progress
   set data = jsonb_set(
         coalesce(data, '{}'::jsonb) #- '{dly,r,sim}',
         '{dly}',
         coalesce(data->'dly', '{}'::jsonb) || jsonb_build_object('rs', jsonb_build_object(
           'day', to_char((now() at time zone 'Europe/Paris')::date, 'YYYY-MM-DD'),
           'k', jsonb_build_object('sim', (extract(epoch from now()) * 1000)::bigint)))
       )
 where user_id = (select id from auth.users where lower(email) = lower('TON_EMAIL'));
