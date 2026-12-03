-- Aros Trade : « Ma place du jour » (rang et nombre de joueurs pour chacun des 4 défis du jour)
-- À coller dans Supabase > SQL Editor > Run, APRÈS daily_11.sql, sim.sql et chrono.sql. Sans danger si relancé.
-- Renvoie, pour le joueur connecté, une ligne par défi déjà joué aujourd'hui (jour de Paris) :
--   kind = 'c' (Chrono bougie), 'm' (Chrono calcul), 'defi' (Défi du jour), 'sim' (Simulation) ; rk = rang ; total = nombre de joueurs.
-- Mêmes règles de classement que les fonctions chrono_board, daily_board et sim_board.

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

revoke all on function public.my_today() from public, anon;
grant execute on function public.my_today() to authenticated;
