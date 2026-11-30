-- Aros Trade : classement des meilleurs investisseurs (simulation du jour)
-- À coller dans Supabase > SQL Editor > Run, APRÈS daily.sql. Sans danger si relancé.
--
-- Règles :
--  * une seule simulation classée par joueur et par jour (jour = date de Paris, fixé par le serveur) ;
--  * le scénario du jour est le même pour tous les joueurs (tiré de la date dans l'appli) ;
--  * jour : meilleur rendement ; semaine (lundi à dimanche) et mois : somme des rendements journaliers ;
--  * le rendement est envoyé par l'appli (classement « simple »), borné entre -100 % et +300 %.

create table if not exists public.sim_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  pct numeric(7,2) not null check (pct between -100 and 300),
  pseudo text,
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);
create index if not exists sim_scores_day on public.sim_scores (day);

create or replace function public.sim_scores_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  new.user_id := auth.uid();
  new.day := (now() at time zone 'Europe/Paris')::date;
  new.created_at := now();
  new.pseudo := nullif(left(btrim(coalesce(new.pseudo, '')), 20), '');
  return new;
end $$;

drop trigger if exists sim_scores_bi on public.sim_scores;
create trigger sim_scores_bi before insert on public.sim_scores
  for each row execute function public.sim_scores_before_insert();

alter table public.sim_scores enable row level security;
drop policy if exists "enregistrer sa simulation" on public.sim_scores;
create policy "enregistrer sa simulation" on public.sim_scores
  for insert to authenticated with check (user_id = auth.uid());

revoke all on table public.sim_scores from anon, authenticated;
grant insert (pct, pseudo) on table public.sim_scores to authenticated;
grant all on table public.sim_scores to service_role;

-- classement d'une période : p_period = 'day' | 'week' | 'month'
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
  return query
    with agg as (
      select s.user_id as uid, count(*)::int as nb, sum(s.pct) as sc,
             (array_agg(s.pseudo order by s.day desc))[1] as nk
      from public.sim_scores s
      where s.day between a and b
      group by s.user_id
    ),
    ranked as (
      select row_number() over (order by g.sc desc, g.uid)::int as r, g.*
      from agg g
    )
    select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.sc
    from ranked x
    where x.r <= 50 or x.uid = auth.uid()
    order by x.r;
end $$;

-- le pseudo (ou l'anonymat) s'applique au défi du jour ET à la simulation
create or replace function public.set_daily_pseudo(p_pseudo text)
returns void
language plpgsql security definer set search_path = public as $$
declare
  n text := nullif(left(btrim(coalesce(p_pseudo, '')), 20), '');
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  update public.daily_scores set pseudo = n where user_id = auth.uid();
  update public.sim_scores set pseudo = n where user_id = auth.uid();
end $$;

revoke all on function public.sim_board(text, date) from public, anon;
grant execute on function public.sim_board(text, date) to authenticated;
