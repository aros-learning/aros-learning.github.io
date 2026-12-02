-- Aros Trade : défi du jour, classements et trophées
-- À coller dans Supabase > SQL Editor > Run. Sans danger si relancé.
--
-- Règles :
--  * un seul score par joueur et par jour (jour = date de Paris, fixée par le serveur) ;
--  * classement : plus de bonnes réponses d'abord, puis temps total le plus court (départage les ex aequo) ;
--  * semaine (lundi à dimanche) et mois : somme des bonnes réponses, puis temps total ;
--  * trophées (or / argent / bronze) : places 1, 2, 3 d'une période TERMINÉE, s'il y avait au moins 2 joueurs
--    (changer min_players dans my_daily_profile pour modifier ce seuil).

create table if not exists public.daily_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  correct int not null check (correct between 0 and 11),
  time_ms int not null check (time_ms between 5000 and 700000),
  pseudo text,
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);
create index if not exists daily_scores_day on public.daily_scores (day);

-- le serveur impose le joueur, le jour (Paris) et nettoie le pseudo (null = anonyme)
create or replace function public.daily_scores_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  new.user_id := auth.uid();
  new.day := (now() at time zone 'Europe/Paris')::date;
  new.created_at := now();
  new.pseudo := nullif(left(btrim(coalesce(new.pseudo, '')), 20), '');
  return new;
end $$;

drop trigger if exists daily_scores_bi on public.daily_scores;
create trigger daily_scores_bi before insert on public.daily_scores
  for each row execute function public.daily_scores_before_insert();

alter table public.daily_scores enable row level security;
drop policy if exists "enregistrer son score" on public.daily_scores;
create policy "enregistrer son score" on public.daily_scores
  for insert to authenticated with check (user_id = auth.uid());

revoke all on table public.daily_scores from anon, authenticated;
grant insert (correct, time_ms, pseudo) on table public.daily_scores to authenticated;
grant all on table public.daily_scores to service_role;

-- classement d'une période : p_period = 'day' | 'week' | 'month' ; p_ref = un jour de la période voulue (aujourd'hui par défaut)
create or replace function public.daily_board(p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, score int, total_ms bigint)
language plpgsql stable security definer set search_path = public as $$
declare
  today date := (now() at time zone 'Europe/Paris')::date;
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
  return query
    with agg as (
      select s.user_id as uid, count(*)::int as nb, sum(s.correct)::int as sc, sum(s.time_ms)::bigint as ms,
             (array_agg(s.pseudo order by s.day desc))[1] as nk
      from public.daily_scores s
      where s.day between a and b
      group by s.user_id
    ),
    ranked as (
      select row_number() over (order by g.sc desc, g.ms asc, g.uid)::int as r, g.*
      from agg g
    )
    select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.sc, x.ms
    from ranked x
    where x.r <= 50 or x.uid = auth.uid()
    order by x.r;
end $$;

-- profil du joueur : série en cours, meilleure série, jours joués, score du jour, trophées
create or replace function public.my_daily_profile()
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'Europe/Paris')::date;
  min_players int := 2;
  cur int := 0;
  best int := 0;
  total int := 0;
  tr jsonb;
  td jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;

  select count(*)::int into total from public.daily_scores where user_id = uid;

  with d as (
    select day, day - (row_number() over (order by day))::int as grp
    from public.daily_scores where user_id = uid
  ), isl as (
    select grp, count(*)::int as n, max(day) as last_day from d group by grp
  )
  select coalesce(max(n), 0), coalesce(max(n) filter (where last_day >= today - 1), 0)
    into best, cur from isl;

  select jsonb_build_object('correct', correct, 'time_ms', time_ms) into td
    from public.daily_scores where user_id = uid and day = today;

  with u as (
    select 'day'::text as t, s.day as p, s.user_id, s.correct::int as c, s.time_ms::bigint as ms
      from public.daily_scores s where s.day < today
    union all
    select 'week', date_trunc('week', s.day::timestamp)::date, s.user_id, sum(s.correct)::int, sum(s.time_ms)::bigint
      from public.daily_scores s
      where date_trunc('week', s.day::timestamp)::date + 7 <= today
      group by 2, s.user_id
    union all
    select 'month', date_trunc('month', s.day::timestamp)::date, s.user_id, sum(s.correct)::int, sum(s.time_ms)::bigint
      from public.daily_scores s
      where (date_trunc('month', s.day::timestamp) + interval '1 month')::date <= today
      group by 2, s.user_id
  ), r as (
    select u.t, u.p, u.user_id,
           row_number() over (partition by u.t, u.p order by u.c desc, u.ms asc, u.user_id) as rk,
           count(*) over (partition by u.t, u.p) as n
    from u
  )
  select jsonb_object_agg(k.t, jsonb_build_object('gold', coalesce(x.gld, 0), 'silver', coalesce(x.slv, 0), 'bronze', coalesce(x.brz, 0)))
    into tr
  from (values ('day'), ('week'), ('month')) as k(t)
  left join (
    select r.t, count(*) filter (where r.rk = 1) as gld, count(*) filter (where r.rk = 2) as slv, count(*) filter (where r.rk = 3) as brz
    from r where r.user_id = uid and r.n >= min_players group by r.t
  ) x on x.t = k.t;

  return jsonb_build_object('streak', cur, 'best_streak', best, 'days', total,
                            'today', td, 'trophies', coalesce(tr, '{}'::jsonb));
end $$;

-- change le pseudo affiché sur tous mes scores (null = anonyme)
create or replace function public.set_daily_pseudo(p_pseudo text)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  update public.daily_scores
     set pseudo = nullif(left(btrim(coalesce(p_pseudo, '')), 20), '')
   where user_id = auth.uid();
end $$;

revoke all on function public.daily_board(text, date) from public, anon;
revoke all on function public.my_daily_profile() from public, anon;
revoke all on function public.set_daily_pseudo(text) from public, anon;
grant execute on function public.daily_board(text, date) to authenticated;
grant execute on function public.my_daily_profile() to authenticated;
grant execute on function public.set_daily_pseudo(text) to authenticated;
