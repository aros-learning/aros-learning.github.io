-- Profils publics : recherche d'un joueur par pseudo et consultation de son profil
-- (niveau, médailles, badges, habits). Les joueurs « anonymes » (prefs.an = 1) et ceux
-- sans pseudo sont introuvables. Réservé aux comptes connectés. Aucune adresse e-mail n'est exposée.
-- À exécuter une fois dans l'éditeur SQL de Supabase (après les scripts précédents).

create or replace function public.player_search(p_q text)
returns table (uid uuid, nick text, lv int)
language plpgsql stable security definer set search_path = public, auth as $$
declare
  q text := btrim(coalesce(p_q, ''));
  pat text;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if length(q) < 2 then return; end if;
  pat := '%' || replace(replace(replace(q, '\', '\\'), '%', '\%'), '_', '\_') || '%';
  return query
    select x.id, x.pn, x.l
    from (
      select u.id,
             btrim(u.raw_user_meta_data->>'pseudo') as pn,
             coalesce(nullif(p.data->>'unlocked', '')::int, 1) as l
      from auth.users u
      left join public.progress p on p.user_id = u.id
      where btrim(coalesce(u.raw_user_meta_data->>'pseudo', '')) <> ''
        and coalesce(p.prefs->>'an', '0') <> '1'
        and (u.raw_user_meta_data->>'pseudo') ilike pat
    ) x
    order by (lower(x.pn) = lower(q)) desc, (lower(x.pn) like lower(q) || '%') desc, lower(x.pn), x.id
    limit 20;
end $$;

create or replace function public.player_profile(p_uid uuid)
returns jsonb
language plpgsql stable security definer set search_path = public, auth as $$
declare
  r jsonb;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select jsonb_build_object(
           'uid', u.id,
           'nick', btrim(u.raw_user_meta_data->>'pseudo'),
           'unlocked', coalesce(p.data->'unlocked', '1'::jsonb),
           'cr', coalesce(p.data->'cr', '0'::jsonb),
           'best', coalesce(p.data->'best', '0'::jsonb),
           'sessions', coalesce(p.data->'sessions', '0'::jsonb),
           'ddb', coalesce(p.data->'ddb', '0'::jsonb),
           'bd', coalesce(p.data->'bd', '{}'::jsonb),
           'wr', coalesce(p.data->'wr', '{}'::jsonb),
           'wo', coalesce(p.data->'wo', '{}'::jsonb),
           'rw', coalesce(p.data->'rw', '{}'::jsonb))
    into r
  from auth.users u
  left join public.progress p on p.user_id = u.id
  where u.id = p_uid
    and btrim(coalesce(u.raw_user_meta_data->>'pseudo', '')) <> ''
    and coalesce(p.prefs->>'an', '0') <> '1';
  return r;   -- null si le joueur n'existe pas ou est anonyme
end $$;

revoke all on function public.player_search(text) from public, anon;
revoke all on function public.player_profile(uuid) from public, anon;
grant execute on function public.player_search(text) to authenticated;
grant execute on function public.player_profile(uuid) to authenticated;
