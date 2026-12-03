-- Aros Trade : récompenses (médailles, Top 10 %, croquettes)
-- À coller dans Supabase > SQL Editor > Run, APRÈS daily_11.sql, sim.sql et chrono.sql. Sans danger si relancé.
-- Ce fichier contient AUSSI « ma place du jour » (my_today) : si tu as déjà lancé ma_place.sql, ce n'est pas grave, il est simplement remplacé.
--
-- my_rewards() : pour le joueur connecté, un bilan par défi ('defi' = Défi du jour, 'c' = Chrono bougie, 'm' = Chrono calcul, 'sim' = Simulation) :
--   played  = nombre de jours joués (aujourd'hui compris)
--   gold / silver / bronze = médailles des jours TERMINÉS (hier et avant), à partir de 2 joueurs ce jour-là
--   top10   = jours terminés où tu étais dans les 10 % les mieux classés (à partir de 10 joueurs)
--   perfect = Défi du jour réussi 11/11
-- Même ordre de classement que les fonctions chrono_board, daily_board et sim_board.

create or replace function public.my_today()
returns table (kind text, rk int, total int)
language plpgsql stable security definer set search_path = public as $$
declare
  today date := (now() at time zone 'Europe/Paris')::date;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  return query
    with rc as (
      select s.kind as k, s.user_id as u,
             row_number() over (partition by s.kind order by s.pts desc, s.time_ms asc, s.user_id)::int as r,
             (count(*) over (partition by s.kind))::int as n
      from public.chrono_scores s
      where s.day = today
    ),
    rd as (
      select 'defi'::text as k, s.user_id as u,
             row_number() over (order by s.correct desc, s.time_ms asc, s.user_id)::int as r,
             (count(*) over ())::int as n
      from public.daily_scores s
      where s.day = today
    ),
    rs as (
      select 'sim'::text as k, s.user_id as u,
             row_number() over (order by s.pct desc, s.user_id)::int as r,
             (count(*) over ())::int as n
      from public.sim_scores s
      where s.day = today
    )
    select x.k, x.r, x.n from rc x where x.u = auth.uid()
    union all
    select x.k, x.r, x.n from rd x where x.u = auth.uid()
    union all
    select x.k, x.r, x.n from rs x where x.u = auth.uid();
end $$;

create or replace function public.my_rewards()
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'Europe/Paris')::date;
  res jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  with u as (
    select 'defi'::text as k, s.day, s.user_id, s.correct::numeric as a, s.time_ms::numeric as b, (s.correct >= 11) as perf
      from public.daily_scores s
    union all
    select s.kind, s.day, s.user_id, s.pts::numeric, s.time_ms::numeric, false
      from public.chrono_scores s
    union all
    select 'sim'::text, s.day, s.user_id, s.pct::numeric, 0::numeric, false
      from public.sim_scores s
  ), r as (
    select u.k, u.day, u.user_id, u.perf,
           row_number() over (partition by u.k, u.day order by u.a desc, u.b asc, u.user_id) as rk,
           count(*) over (partition by u.k, u.day) as n
    from u
  )
  select jsonb_object_agg(kk.k, jsonb_build_object(
           'played',  coalesce(x.played, 0),
           'gold',    coalesce(x.gld, 0),
           'silver',  coalesce(x.slv, 0),
           'bronze',  coalesce(x.brz, 0),
           'top10',   coalesce(x.t10, 0),
           'perfect', coalesce(x.pf, 0)))
    into res
  from (values ('defi'), ('c'), ('m'), ('sim')) as kk(k)
  left join (
    select r.k,
           count(*)::int as played,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 1))::int as gld,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 2))::int as slv,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 3))::int as brz,
           (count(*) filter (where r.day < today and r.n >= 10 and r.rk <= ceil(r.n * 0.1)))::int as t10,
           (count(*) filter (where r.perf))::int as pf
    from r where r.user_id = uid group by r.k
  ) x on x.k = kk.k;
  return coalesce(res, '{}'::jsonb);
end $$;

revoke all on function public.my_today() from public, anon;
revoke all on function public.my_rewards() from public, anon;
grant execute on function public.my_today() to authenticated;
grant execute on function public.my_rewards() to authenticated;
