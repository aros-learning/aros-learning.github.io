-- Aros Trade : Chrono du jour (Chrono bougie et Chrono calcul), classements jour / semaine / mois
-- À coller dans Supabase > SQL Editor > Run, APRÈS daily.sql et sim.sql. Sans danger si relancé.
--
-- Règles :
--  * une seule partie classée par joueur, par jour et par type (jour = date de Paris, fixé par le serveur) ;
--  * type 'c' = Chrono bougie (niveaux 1 à 4), type 'm' = Chrono calcul ;
--  * les 10 questions du jour sont les mêmes pour tous (tirées de la date dans l'appli) ;
--  * classement : total de points d'abord, puis temps total le plus court ;
--  * le score est envoyé par l'appli (classement « simple »), borné par des contraintes.

create table if not exists public.chrono_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('c', 'm')),
  pts int not null check (pts between 0 and 400),
  correct int not null check (correct between 0 and 10),
  time_ms int not null check (time_ms between 0 and 400000),
  pseudo text,
  created_at timestamptz not null default now(),
  primary key (user_id, day, kind)
);
create index if not exists chrono_scores_day on public.chrono_scores (day, kind);

create or replace function public.chrono_scores_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  new.user_id := auth.uid();
  new.day := (now() at time zone 'Europe/Paris')::date;
  new.created_at := now();
  new.pseudo := nullif(left(btrim(coalesce(new.pseudo, '')), 20), '');
  return new;
end $$;

drop trigger if exists chrono_scores_bi on public.chrono_scores;
create trigger chrono_scores_bi before insert on public.chrono_scores
  for each row execute function public.chrono_scores_before_insert();

alter table public.chrono_scores enable row level security;
drop policy if exists "enregistrer son chrono" on public.chrono_scores;
create policy "enregistrer son chrono" on public.chrono_scores
  for insert to authenticated with check (user_id = auth.uid());

revoke all on table public.chrono_scores from anon, authenticated;
grant insert (kind, pts, correct, time_ms, pseudo) on table public.chrono_scores to authenticated;
grant all on table public.chrono_scores to service_role;

-- classement d'une période : p_kind = 'c' | 'm' ; p_period = 'day' | 'week' | 'month'
create or replace function public.chrono_board(p_kind text, p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, pts bigint, correct bigint, total_ms bigint)
language plpgsql stable security definer set search_path = public as $$
declare
  ref date := coalesce(p_ref, (now() at time zone 'Europe/Paris')::date);
  a date;
  b date;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_kind not in ('c', 'm') then raise exception 'bad kind'; end if;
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
      select s.user_id as uid, count(*)::int as nb, sum(s.pts)::bigint as sp,
             sum(s.correct)::bigint as sc, sum(s.time_ms)::bigint as st,
             (array_agg(s.pseudo order by s.day desc))[1] as nk
      from public.chrono_scores s
      where s.kind = p_kind and s.day between a and b
      group by s.user_id
    ),
    ranked as (
      select row_number() over (order by g.sp desc, g.st asc, g.uid)::int as r, g.*
      from agg g
    )
    select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.sp, x.sc, x.st
    from ranked x
    where x.r <= 50 or x.uid = auth.uid()
    order by x.r;
end $$;

-- le pseudo (ou l'anonymat) s'applique au défi du jour, à la simulation ET aux chronos
create or replace function public.set_daily_pseudo(p_pseudo text)
returns void
language plpgsql security definer set search_path = public as $$
declare
  n text := nullif(left(btrim(coalesce(p_pseudo, '')), 20), '');
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  update public.daily_scores set pseudo = n where user_id = auth.uid();
  update public.sim_scores set pseudo = n where user_id = auth.uid();
  update public.chrono_scores set pseudo = n where user_id = auth.uid();
end $$;

revoke all on function public.chrono_board(text, text, date) from public, anon;
grant execute on function public.chrono_board(text, text, date) to authenticated;
