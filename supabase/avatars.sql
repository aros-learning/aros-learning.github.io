-- Aros Trade : l'Aros de chaque joueur (avec ses habits portés) dans les classements
-- À coller dans Supabase > SQL Editor > Run. Sans danger si relancé.
-- Ajoute une colonne "wr" (habits portés) aux 3 classements. Les joueurs anonymes n'ont pas d'habits visibles.

drop function if exists public.daily_board(text, date);
create function public.daily_board(p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, score int, total_ms bigint, wr jsonb)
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
    select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.sc, x.ms,
           case when x.nk is null then null else (select p.data->'wr' from public.progress p where p.user_id = x.uid) end
    from ranked x
    where x.r <= 50 or x.uid = auth.uid()
    order by x.r;
end $$;

drop function if exists public.chrono_board(text, text, date);
create function public.chrono_board(p_kind text, p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, pts bigint, correct bigint, total_ms bigint, wr jsonb)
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
    select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.sp, x.sc, x.st,
           case when x.nk is null then null else (select p.data->'wr' from public.progress p where p.user_id = x.uid) end
    from ranked x
    where x.r <= 50 or x.uid = auth.uid()
    order by x.r;
end $$;

drop function if exists public.sim_board(text, date);
create function public.sim_board(p_period text, p_ref date default null)
returns table (rk int, is_me boolean, nick text, nb_days int, score numeric, wr jsonb)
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
      select x.r, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), 1, x.sc,
             case when x.nk is null then null else (select p.data->'wr' from public.progress p where p.user_id = x.uid) end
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
      select x.r2, (x.uid = auth.uid()), coalesce(x.nk, 'Anonyme'), x.nb, x.pts,
             case when x.nk is null then null else (select p.data->'wr' from public.progress p where p.user_id = x.uid) end
      from ranked x where x.r2 <= 50 or x.uid = auth.uid() order by x.r2;
  end if;
end $$;

revoke all on function public.daily_board(text, date) from public, anon;
revoke all on function public.chrono_board(text, text, date) from public, anon;
revoke all on function public.sim_board(text, date) from public, anon;
grant execute on function public.daily_board(text, date) to authenticated;
grant execute on function public.chrono_board(text, text, date) to authenticated;
grant execute on function public.sim_board(text, date) to authenticated;
