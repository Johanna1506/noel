-- Site de vote de Noël : tables, règles de sécurité et fonctions.
-- À exécuter une fois dans l'éditeur SQL de Supabase.
-- Le site n'accède jamais directement aux votes : il passe par les fonctions ci-dessous.
-- Une fois une case fermée, day_votes montre à tous qui a voté quoi.

create table public.participants (
  id text primary key,
  name text not null,
  token text not null unique
);

create table public.votes (
  participant_id text not null references public.participants (id) on delete cascade,
  day smallint not null check (day between 1 and 9),
  answer text not null,
  voted_at timestamptz not null default now(),
  primary key (participant_id, day)
);

create table public.results (
  day smallint primary key check (day between 1 and 9),
  answer text not null
);

alter table public.participants enable row level security;
alter table public.votes enable row level security;
alter table public.results enable row level security;

-- Seuls les résultats sont lisibles par le site. Aucune règle sur participants et votes : personne ne les lit.
create policy "results are public" on public.results for select to anon using (true);

-- Case ouverte : le jour J à l'heure de Paris. La case 9 ferme à midi.
create or replace function public.day_is_open(p_day smallint)
returns boolean
language sql
stable
set search_path = ''
as $$
  select (now() at time zone 'Europe/Paris')::date = date '2026-12-25' + (p_day - 1)
     and (p_day < 9 or (now() at time zone 'Europe/Paris')::time < time '12:00');
$$;

create or replace function public.who_am_i(p_token text)
returns table (participant_id text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.id from public.participants p where p.token = p_token;
$$;

create or replace function public.my_votes(p_token text)
returns table (day smallint, answer text)
language sql
stable
security definer
set search_path = ''
as $$
  select v.day, v.answer
  from public.votes v
  join public.participants p on p.id = v.participant_id
  where p.token = p_token;
$$;

create or replace function public.cast_vote(p_token text, p_day smallint, p_answer text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_participant text;
begin
  select p.id into v_participant from public.participants p where p.token = p_token;
  if v_participant is null then
    raise exception 'unknown participant';
  end if;
  if not public.day_is_open(p_day) then
    raise exception 'day % is not open', p_day;
  end if;
  insert into public.votes (participant_id, day, answer)
  values (v_participant, p_day, p_answer)
  on conflict (participant_id, day) do update set answer = excluded.answer, voted_at = now();
end;
$$;

-- Qui a voté quoi, pour une case fermée. Tant que la case est ouverte, la fonction ne renvoie rien.
create or replace function public.day_votes(p_token text, p_day smallint)
returns table (participant_id text, answer text)
language sql
stable
security definer
set search_path = ''
as $$
  select v.participant_id, v.answer
  from public.votes v
  where v.day = p_day
    and exists (select 1 from public.participants p where p.token = p_token)
    and (now() at time zone 'Europe/Paris')::date >= date '2026-12-25' + (p_day - 1)
    and not public.day_is_open(p_day);
$$;

revoke execute on function public.day_is_open(smallint) from public, anon, authenticated;
revoke execute on function public.who_am_i(text) from public;
revoke execute on function public.my_votes(text) from public;
revoke execute on function public.cast_vote(text, smallint, text) from public;
grant execute on function public.who_am_i(text) to anon;
grant execute on function public.my_votes(text) to anon;
grant execute on function public.cast_vote(text, smallint, text) to anon;
revoke execute on function public.day_votes(text, smallint) from public;
grant execute on function public.day_votes(text, smallint) to anon;

-- Dépouillement, à lire depuis l'éditeur SQL. Invisible pour le site.
-- En case 1, une réponse peut contenir plusieurs dates (« 16-17-janv,30-31-janv ») : chaque date compte une voix.
create or replace view public.tally with (security_invoker = true) as
  select v.day, a.answer, count(*) as votes
  from public.votes v
  cross join lateral unnest(string_to_array(v.answer, ',')) as a(answer)
  group by v.day, a.answer
  order by v.day, votes desc;

revoke all on public.tally from anon, authenticated;

insert into public.participants (id, name, token) values
  ('jose', 'José', '7z8g2bbowo'),
  ('nathalie', 'Nathalie', 'cgx67b0tbg'),
  ('jonathan', 'Jonathan', 'ki6c8fckem'),
  ('hui', 'Hui', 'jeqv5t7yyo'),
  ('rose', 'Rose', '0dtqs4u5mp'),
  ('johanna', 'Johanna', 'pzb0mpzi6v');

-- Chaque matin, saisir le gagnant de la veille, par exemple :
-- insert into public.results (day, answer) values (1, '23-24-janv')
--   on conflict (day) do update set answer = excluded.answer;
