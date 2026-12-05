-- Aros Trade : simulation du jour, version 2 (score avec risque, points de place, médailles de la semaine et du mois)
-- À coller dans Supabase > SQL Editor > Run, APRÈS sim.sql et recompenses.sql. Sans danger si relancé.
--
-- Changements :
--  * sim_scores garde aussi le rendement brut (ret) et la pire baisse (dd) ; la colonne pct contient le SCORE classé
--    (score = rendement - 0,5 x (pire baisse au-delà de 10 %)), calculé par l'appli, borné entre -100 et 300 ;
--  * classement du jour : meilleur score ;
--  * semaine et mois : points de place gagnés chaque jour (1er = 10 pts, 2e = 9 pts ... 10e = 1 pt), départage par la somme des scores ;
--  * my_rewards : ajoute 'simw' et 'simm' (médailles de semaine et de mois terminés, à partir de 2 joueurs)
--    et, pour 'sim', 'good' = nombre de jours avec un score positif (1 croquette chacun).

alter table public.sim_scores add column if not exists ret numeric(7,2);
alter table public.sim_scores add column if not exists dd numeric(6,2);
grant insert (pct, pseudo, ret, dd) on table public.sim_scores to authenticated;

create or replace function public.sim_board(p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, score numeric)
language plpgsql stable security definer set search_path = public as $$
declare
  ref date := coalesce(p_ref, (now() at time zone 'Europe/Paris')::date);
  a date;
  b date;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_period = 'day' then
    a := ref; b := ref;
  elsif p_period = 'week' then
    a := date_trunc('week', ref::timestamp)::date; b := a + 6;
  elsif p_period = 'month' then
    a := date_trunc('month', ref::timestamp)::date;
    b := (a + interval '1 month' - interval '1 day')::date;
  else
    raise exception 'bad period';
  end if;
  if p_period = 'day' then
    return query
      with ranked as (
        select row_number() over (order by s.pct desc, s.user_id)::int as r, s.user_id as uid, s.pseudo as nk, s.pct as sc
        from public.sim_scores s where s.day = a
      )
      select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), 1, x.sc
      from ranked x where x.r <= 50 or x.uid = auth.uid() order by x.r;
  else
    return query
      with d as (
        select s.user_id as uid, s.day, s.pct, s.pseudo,
               row_number() over (partition by s.day order by s.pct desc, s.user_id)::int as r
        from public.sim_scores s where s.day between a and b
      ), agg as (
        select d.uid, count(*)::int as nb, sum(greatest(0, 11 - d.r))::numeric as pts, sum(d.pct) as tot,
               (array_agg(d.pseudo order by d.day desc))[1] as nk
        from d group by d.uid
      ), ranked as (
        select row_number() over (order by g.pts desc, g.tot desc, g.uid)::int as r2, g.* from agg g
      )
      select x.r2, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.pts
      from ranked x where x.r2 <= 50 or x.uid = auth.uid() order by x.r2;
  end if;
end $$;

create or replace function public.my_rewards()
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'Europe/Paris')::date;
  res jsonb;
  per jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  with u as (
    select 'defi'::text as k, s.day, s.user_id, s.correct::numeric as a, s.time_ms::numeric as b, (s.correct >= 11) as perf, false as good
      from public.daily_scores s
    union all
    select s.kind, s.day, s.user_id, s.pts::numeric, s.time_ms::numeric, false, false
      from public.chrono_scores s
    union all
    select 'sim'::text, s.day, s.user_id, s.pct::numeric, 0::numeric, false, (s.pct > 0)
      from public.sim_scores s
  ), r as (
    select u.k, u.day, u.user_id, u.perf, u.good,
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
           'perfect', coalesce(x.pf, 0),
           'good',    coalesce(x.gd, 0)))
    into res
  from (values ('defi'), ('c'), ('m'), ('sim')) as kk(k)
  left join (
    select r.k,
           count(*)::int as played,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 1))::int as gld,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 2))::int as slv,
           (count(*) filter (where r.day < today and r.n >= 2 and r.rk = 3))::int as brz,
           (count(*) filter (where r.day < today and r.n >= 10 and r.rk <= ceil(r.n * 0.1)))::int as t10,
           (count(*) filter (where r.perf))::int as pf,
           (count(*) filter (where r.good))::int as gd
    from r where r.user_id = uid group by r.k
  ) x on x.k = kk.k;

  -- médailles de la simulation sur les semaines et les mois terminés (points de place)
  with d as (
    select s.user_id, s.day, s.pct,
           greatest(0, 11 - row_number() over (partition by s.day order by s.pct desc, s.user_id))::numeric as pts
    from public.sim_scores s
  ), p as (
    select 'simw'::text as k, date_trunc('week', d.day::timestamp)::date as p0, d.user_id, sum(d.pts) as pts, sum(d.pct) as tot
      from d where date_trunc('week', d.day::timestamp)::date + 7 <= today group by 2, d.user_id
    union all
    select 'simm', date_trunc('month', d.day::timestamp)::date, d.user_id, sum(d.pts), sum(d.pct)
      from d where (date_trunc('month', d.day::timestamp) + interval '1 month')::date <= today group by 2, d.user_id
  ), r as (
    select p.k, p.p0, p.user_id,
           row_number() over (partition by p.k, p.p0 order by p.pts desc, p.tot desc, p.user_id) as rk,
           count(*) over (partition by p.k, p.p0) as n
    from p
  )
  select jsonb_object_agg(kk.k, jsonb_build_object(
           'played', 0,
           'gold',   coalesce(x.gld, 0),
           'silver', coalesce(x.slv, 0),
           'bronze', coalesce(x.brz, 0),
           'top10',  0, 'perfect', 0, 'good', 0))
    into per
  from (values ('simw'), ('simm')) as kk(k)
  left join (
    select r.k,
           (count(*) filter (where r.n >= 2 and r.rk = 1))::int as gld,
           (count(*) filter (where r.n >= 2 and r.rk = 2))::int as slv,
           (count(*) filter (where r.n >= 2 and r.rk = 3))::int as brz
    from r where r.user_id = uid group by r.k
  ) x on x.k = kk.k;

  return coalesce(res, '{}'::jsonb) || coalesce(per, '{}'::jsonb);
end $$;

revoke all on function public.sim_board(text, date) from public, anon;
grant execute on function public.sim_board(text, date) to authenticated;
revoke all on function public.my_rewards() from public, anon;
grant execute on function public.my_rewards() to authenticated;
