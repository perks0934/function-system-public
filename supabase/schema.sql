-- function-system: the database, without data.
-- Run it once on a new Supabase project (SQL editor, or psql as the postgres user). It creates the tables of the site
-- and of the tools, the rules that decide who reads and writes what (row level security), the helpers they use, the
-- triggers that stamp each change and keep the activity log, the two storage buckets and the realtime publication.
-- It does not create any member: add the first one by hand (see INSTALL.md), the only way in.
-- Read from the running database on 17 Dec 2026.

set check_function_bodies = off;

create extension if not exists pgcrypto with schema extensions;
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;

create schema if not exists private;
grant usage on schema private to authenticated, supabase_auth_admin;

-- ---------------------------------------------------------------- helpers
-- who is asking: the email of the session, matched against members

create or replace function private.is_member() returns boolean
language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.members m where m.email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.members m where m.email = lower(coalesce(auth.jwt() ->> 'email', '')) and m.is_admin);
$$;

create or replace function private.my_person() returns text
language sql stable security definer set search_path to '' as $$
  select coalesce((select m.person from public.members m where m.email = lower(coalesce(auth.jwt() ->> 'email', ''))), '');
$$;

-- who is involved in a document: listed in visibleTo (or 'all'), owner, with, team of its branch, the funding team for
-- grants, the people of its project (tasks, events, grants, boards), the people of its tasks (projects)
create or replace function private.involved_for(who text, tbl text, doc_id text, d jsonb) returns boolean
language sql stable security definer set search_path to '' as $$
  select coalesce(who <> '' and (
       (jsonb_typeof(d -> 'visibleTo') = 'array' and ((d -> 'visibleTo') ? 'all' or (d -> 'visibleTo') ? who))
    or d ->> 'owner' = who
    or (jsonb_typeof(d -> 'with') = 'array' and (d -> 'with') ? who)
    or exists (select 1 from public.branches b where b.id = d ->> 'branch' and jsonb_typeof(b.data -> 'team') = 'array' and (b.data -> 'team') ? who)
    or (tbl = 'grants' and exists (select 1 from public.branches b where b.id = 'funding' and jsonb_typeof(b.data -> 'team') = 'array' and (b.data -> 'team') ? who))
    or (tbl in ('tasks','events','grants','boards') and exists (
          select 1 from public.projects p where p.id = d ->> 'project'
            and (p.data ->> 'owner' = who or (jsonb_typeof(p.data -> 'with') = 'array' and (p.data -> 'with') ? who))))
    or (tbl = 'projects' and exists (
          select 1 from public.tasks t where t.data ->> 'project' = doc_id
            and (t.data ->> 'owner' = who or (jsonb_typeof(t.data -> 'with') = 'array' and (t.data -> 'with') ? who))))
  ), false);
$$;

create or replace function private.can_see_doc(tbl text, doc_id text, d jsonb) returns boolean
language sql stable security definer set search_path to '' as $$
  select private.is_admin() or private.involved_for(private.my_person(), tbl, doc_id, d);
$$;

create or replace function private.can_see(d jsonb) returns boolean
language sql stable security definer set search_path to '' as $$
  select jsonb_array_length(case when jsonb_typeof(d -> 'visibleTo') = 'array' then d -> 'visibleTo' else '[]'::jsonb end) = 0
      or (d -> 'visibleTo') ? private.my_person()
      or private.is_admin();
$$;

create or replace function private.can_see_board(bid text) returns boolean
language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.boards b where b.id = bid and private.can_see_doc('boards', b.id, b.data));
$$;

-- the people who see an entry of the activity log
create or replace function private.audience(tbl text, doc_id text, d jsonb) returns jsonb
language sql stable security definer set search_path to '' as $$
  select case when tbl not in ('tasks','projects','grants','events','links') then '["all"]'::jsonb
    else coalesce((select jsonb_agg(p.id) from public.people p where private.involved_for(p.id, tbl, doc_id, d)), '[]'::jsonb) end;
$$;

-- every write: when and by whom
create or replace function private.stamp_row() returns trigger
language plpgsql set search_path to '' as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.jwt() ->> 'email', new.updated_by, '');
  return new;
end $$;

-- the activity log: what changed, in which fields, for whom
create or replace function private.log_activity() returns trigger
language plpgsql security definer set search_path to '' as $$
declare
  d jsonb; changed text[] := '{}';
begin
  if tg_op = 'DELETE' then d := old.data; else d := new.data; end if;
  if tg_op = 'UPDATE' then
    select coalesce(array_agg(k), '{}') into changed
    from (select key as k from jsonb_each(new.data) union select key from jsonb_each(old.data)) keys
    where (new.data -> k) is distinct from (old.data -> k);
    if array_length(changed, 1) is null then return new; end if;
  end if;
  insert into public.activity (by_email, tbl, doc_id, action, name, fields, visible_to)
  values (coalesce(auth.jwt() ->> 'email', 'claude'), tg_table_name, coalesce(new.id, old.id), lower(tg_op),
          coalesce(d ->> 'name', ''), changed, private.audience(tg_table_name, coalesce(new.id, old.id), d));
  return coalesce(new, old);
end $$;

-- nobody signs up unless their address is in members
create or replace function private.only_members_sign_up() returns trigger
language plpgsql security definer set search_path to '' as $$
begin
  if not exists (select 1 from public.members m where m.email = lower(coalesce(new.email, ''))) then
    raise exception 'not invited';
  end if;
  return new;
end $$;

-- is there work for the scheduled functions (the cron jobs call them only then)
create or replace function private.desk_work() returns boolean
language sql stable set search_path to 'public' as $$
  select exists (
    select 1 from public.xn_plan p
     where p.data->>'state' = 'queued' and p.data->>'auto' = 'true' and coalesce(p.data->>'entry', '') <> '' and coalesce(p.data->>'date', '') <> ''
       and (p.data->>'date') || ' ' || coalesce(nullif(p.data->>'time', ''), '00:00') <= to_char(now() at time zone 'Europe/Rome', 'YYYY-MM-DD HH24:MI')
  )
$$;

create or replace function private.ig_work() returns boolean
language sql stable set search_path to 'public' as $$
  with f as (
    select id from public.xn_feeds
     where (data->'ig'->>'via' = 'buffer' and coalesce(data->'ig'->>'channel', '') <> '') or coalesce(data->'ig'->>'id', '') <> ''
  ), now_rome as (
    select to_char(now() at time zone 'Europe/Rome', 'YYYY-MM-DD HH24:MI') t,
           to_char(now() at time zone 'UTC' - interval '24 hours', 'YYYY-MM-DD"T"HH24:MI:SS') day_ago,
           to_char(now() at time zone 'UTC' - interval '5 minutes', 'YYYY-MM-DD"T"HH24:MI:SS') five_ago
  )
  select exists (
    select 1 from public.xn_feed_items i, now_rome n
     where i.data->>'feed' in (select id from f)
       and (
         i.data->'ig'->>'state' = 'queued'
         or (i.data->'ig'->>'state' = 'wait' and (
               coalesce(i.data->'ig'->>'via', '') <> 'buffer'
               or coalesce(i.data->'ig'->>'checked', '') = ''
               or i.data->'ig'->>'checked' < n.day_ago
               or (coalesce(i.data->>'date', '') <> '' and (i.data->>'date') || ' ' || coalesce(nullif(i.data->>'time', ''), '00:00') <= n.t and i.data->'ig'->>'checked' < n.five_ago)))
         or (coalesce(i.data->'ig'->>'post', '') <> '' and coalesce(i.data->'ig'->>'state', '') not in ('queued', 'wait', 'posted', 'error'))
       )
  ) or exists (select 1 from public.ig_meta where k like 'orphan:%')
$$;

revoke all on function private.log_activity() from public;
revoke all on function private.only_members_sign_up() from public;
grant execute on function private.only_members_sign_up() to supabase_auth_admin;
revoke all on function private.audience(text, text, jsonb), private.can_see(jsonb), private.can_see_doc(text, text, jsonb),
  private.involved_for(text, text, text, jsonb), private.is_admin(), private.is_member(), private.my_person() from public;
grant execute on function private.audience(text, text, jsonb), private.can_see(jsonb), private.can_see_doc(text, text, jsonb),
  private.involved_for(text, text, text, jsonb), private.is_admin(), private.is_member(), private.my_person() to authenticated;

-- ---------------------------------------------------------------- tables

-- who can enter: one row per email address; person is the id of the row in people
create table public.members (
  email text not null,
  person text default ''::text not null,
  is_admin boolean default false not null,
  added_at timestamp with time zone default now() not null,
  constraint members_pkey primary key (email),
  constraint members_email_check check ((email = lower(email)))
);

-- the branches of the group (lines of work), with their team
create table public.branches (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint branches_pkey primary key (id)
);

-- the people, by id
create table public.people (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint people_pkey primary key (id)
);

-- projects
create table public.projects (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint projects_pkey primary key (id)
);

-- tasks
create table public.tasks (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint tasks_pkey primary key (id)
);

-- grants and open calls
create table public.grants (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint grants_pkey primary key (id)
);

-- recurring deadlines
create table public.recurring (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint recurring_pkey primary key (id)
);

-- calls and events
create table public.events (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint events_pkey primary key (id)
);

-- date polls
create table public.polls (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint polls_pkey primary key (id)
);

-- intake: notes and the proposals made from them
create table public.inbox (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint inbox_pkey primary key (id)
);

-- docs and links
create table public.links (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now() not null,
  updated_by text default ''::text not null,
  constraint links_pkey primary key (id)
);

-- pictures of the people
create table public.avatars (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint avatars_pkey primary key (id)
);

-- the files of the tools (fling, x-nihil and the others)
create table public.boards (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint boards_pkey primary key (id)
);

-- talk
create table public.comments (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint comments_pkey primary key (id)
);

-- docs: blocks
create table public.docs_blocks (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint docs_blocks_pkey primary key (id)
);

-- docs: channels
create table public.docs_channels (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint docs_channels_pkey primary key (id)
);

-- goals of the week
create table public.goals (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint goals_pkey primary key (id)
);

-- preferences of each person (id = person)
create table public.prefs (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint prefs_pkey primary key (id)
);

-- bestand: posts
create table public.xn_feed_items (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_feed_items_pkey primary key (id)
);

-- bestand: grids
create table public.xn_feeds (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_feeds_pkey primary key (id)
);

-- x-nihil: fonts uploaded by the group
create table public.xn_fonts (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_fonts_pkey primary key (id)
);

-- x-nihil: shared library (stickers, palettes, styles, forms, templates)
create table public.xn_library (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_library_pkey primary key (id)
);

-- ax(be: scheduled publishing of site pieces
create table public.xn_plan (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_plan_pkey primary key (id)
);

-- thumbnails of the files of the tools
create table public.xn_thumbs (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_thumbs_pkey primary key (id)
);

-- fling: the drawing of each board (id = board)
create table public.board_scenes (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint board_scenes_pkey primary key (id),
  constraint board_scenes_id_fkey foreign key (id) references public.boards(id) on delete cascade
);

-- fling: the pictures of a board
create table public.board_files (
  id text not null,
  board text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint board_files_pkey primary key (id),
  constraint board_files_board_fkey foreign key (board) references public.boards(id) on delete cascade
);

-- x-nihil and the other tools: the document of a file (id = board)
create table public.xn_content (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_content_pkey primary key (id),
  constraint xn_content_id_fkey foreign key (id) references public.boards(id) on delete cascade
);

-- x-nihil: the layers of a file (the pictures are in storage, bucket xnihil-media)
create table public.xn_layers (
  id text not null,
  board text not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint xn_layers_pkey primary key (id),
  constraint xn_layers_board_fkey foreign key (board) references public.boards(id) on delete cascade
);

-- week: work blocks of each person
create table public.blocks (
  id text not null,
  owner text default private.my_person() not null,
  data jsonb default '{}'::jsonb not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint blocks_pkey primary key (id)
);

-- my day and personal to-dos, seen only by their owner
create table public.personal (
  id text not null,
  data jsonb default '{}'::jsonb not null,
  owner text default private.my_person() not null,
  updated_at timestamp with time zone default now(),
  updated_by text,
  constraint personal_pkey primary key (id)
);

-- the activity log, written by the trigger log_activity
create table public.activity (
  id bigint generated always as identity not null,
  at timestamp with time zone default now() not null,
  by_email text default ''::text not null,
  tbl text not null,
  doc_id text not null,
  action text not null,
  name text default ''::text not null,
  fields text[] default '{}'::text[] not null,
  visible_to jsonb default '[]'::jsonb not null,
  constraint activity_pkey primary key (id)
);

-- the secret address of each person's calendar feed (function ics)
create table public.cal_tokens (
  person text default private.my_person() not null,
  token text not null,
  created_at timestamp with time zone default now(),
  constraint cal_tokens_pkey primary key (person),
  constraint cal_tokens_token_key unique (token)
);

-- connections to outside services: read and written only by the functions (service role), never by the pages
create table public.dropbox_link (
  id integer default 1 not null,
  refresh text not null,
  access text,
  expires_at timestamp with time zone,
  account jsonb default '{}'::jsonb,
  roots jsonb default '{}'::jsonb,
  connected_by text,
  connected_at timestamp with time zone default now(),
  constraint dropbox_link_pkey primary key (id),
  constraint dropbox_link_id_check check ((id = 1))
);

create table public.dropbox_states (
  state text not null,
  person text not null,
  verifier text not null,
  created_at timestamp with time zone default now(),
  constraint dropbox_states_pkey primary key (state)
);

create table public.gcal_states (
  state text not null,
  person text not null,
  created_at timestamp with time zone default now(),
  constraint gcal_states_pkey primary key (state)
);

create table public.gcal_tokens (
  person text not null,
  refresh text not null,
  email text,
  connected_at timestamp with time zone default now(),
  constraint gcal_tokens_pkey primary key (person)
);

create table public.ig_accounts (
  ig_id text not null,
  username text default ''::text not null,
  token text not null,
  token_at timestamp with time zone default now() not null,
  expires_at timestamp with time zone,
  connected_by text,
  connected_at timestamp with time zone default now() not null,
  constraint ig_accounts_pkey primary key (ig_id)
);

-- key and value: cron_key (the secret the cron jobs send to the functions), orphan:<buffer post id>
create table public.ig_meta (
  k text not null,
  v text not null,
  constraint ig_meta_pkey primary key (k)
);

create table public.ig_states (
  state text not null,
  person text,
  feed text,
  created_at timestamp with time zone default now() not null,
  constraint ig_states_pkey primary key (state)
);

create index activity_at on public.activity using btree (at desc);
create index board_files_board on public.board_files using btree (board);
create index comments_updated on public.comments using btree (updated_at desc);
create index xn_feed_items_feed on public.xn_feed_items using btree (((data ->> 'feed'::text)));
create index xn_feed_items_ig_state on public.xn_feed_items using btree ((((data -> 'ig'::text) ->> 'state'::text)));
create index xn_layers_board on public.xn_layers using btree (board);
create index xn_plan_state on public.xn_plan using btree (((data ->> 'state'::text)));

revoke insert, update on public.activity from anon, authenticated;
revoke all on public.dropbox_link, public.dropbox_states, public.gcal_states, public.gcal_tokens, public.ig_accounts, public.ig_meta, public.ig_states from anon, authenticated;

-- ---------------------------------------------------------------- triggers

create trigger stamp before insert or update on public.avatars for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.blocks for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.board_files for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.board_scenes for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.boards for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.branches for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.comments for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.docs_blocks for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.docs_channels for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.events for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.goals for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.grants for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.inbox for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.links for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.people for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.personal for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.polls for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.prefs for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.projects for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.recurring for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.tasks for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_content for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_feed_items for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_feeds for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_fonts for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_layers for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_library for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_plan for each row execute function private.stamp_row();
create trigger stamp before insert or update on public.xn_thumbs for each row execute function private.stamp_row();

create trigger log_activity after insert or delete or update on public.events for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.grants for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.links for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.polls for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.projects for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.recurring for each row execute function private.log_activity();
create trigger log_activity after insert or delete or update on public.tasks for each row execute function private.log_activity();

create trigger only_members_sign_up before insert on auth.users for each row execute function private.only_members_sign_up();

-- ---------------------------------------------------------------- functions the pages call

-- change some fields of a document without rewriting it (the other fields stay as they are)
create or replace function public.patch_doc(tbl text, doc_id text, patch jsonb) returns void
language plpgsql set search_path to '' as $$
begin
  if tbl not in ('branches','people','projects','tasks','grants','recurring','events','polls','inbox','links','boards','xn_feed_items','xn_feeds') then
    raise exception 'unknown collection';
  end if;
  execute format('update public.%I set data = data || $1 where id = $2', tbl) using patch, doc_id;
end $$;

-- the dates of what a person cannot see, without the rest: the calendar shows them as blurred
create or replace function public.hidden_stubs() returns table(tbl text, id text, data jsonb)
language sql stable security definer set search_path to '' as $$
  with r as (
    select 'tasks'::text as tbl, x.id, x.data from public.tasks x
    union all select 'projects', x.id, x.data from public.projects x
    union all select 'grants', x.id, x.data from public.grants x
    union all select 'events', x.id, x.data from public.events x
  )
  select r.tbl, r.id, jsonb_strip_nulls(jsonb_build_object(
    'due', r.data -> 'due', 'date', r.data -> 'date', 'end', r.data -> 'end', 'deadline', r.data -> 'deadline',
    'target', r.data -> 'target', 'status', r.data -> 'status', 'stage', r.data -> 'stage', 'kind', r.data -> 'kind',
    'branch', r.data -> 'branch'))
  from r
  where private.is_member() and not private.can_see_doc(r.tbl, r.id, r.data);
$$;

-- a member who has the edit link of a board joins it
create or replace function public.join_board(bid text, tok text) returns boolean
language plpgsql security definer set search_path to '' as $$
declare me text := private.my_person();
begin
  if not private.is_member() or coalesce(me, '') = '' or length(coalesce(tok, '')) < 20 then return false; end if;
  update public.boards b set data = jsonb_set(b.data, '{with}', coalesce(b.data->'with', '[]'::jsonb) || to_jsonb(me))
   where b.id = bid and b.data->'share'->>'editToken' = tok and coalesce((b.data->'share'->>'editOn')::boolean, false)
     and not private.can_see_doc('boards', b.id, b.data);
  return exists (select 1 from public.boards b where b.id = bid and b.data->'share'->>'editToken' = tok and coalesce((b.data->'share'->>'editOn')::boolean, false));
end $$;

-- public read-only links of a board or of an x-nihil file (anyone with the token)
create or replace function public.shared_board(tok text) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('name', b.data->>'name', 'elements', coalesce(s.data->'elements', '[]'::jsonb), 'at', greatest(b.updated_at, s.updated_at))
  from public.boards b left join public.board_scenes s on s.id = b.id
  where length(coalesce(tok, '')) >= 20 and b.data->'share'->>'token' = tok and coalesce((b.data->'share'->>'on')::boolean, false)
  limit 1;
$$;

create or replace function public.shared_board_files(tok text) returns table(id text, data jsonb)
language sql stable security definer set search_path to '' as $$
  select f.id, f.data from public.board_files f join public.boards b on b.id = f.board
  where length(coalesce(tok, '')) >= 20 and b.data->'share'->>'token' = tok and coalesce((b.data->'share'->>'on')::boolean, false);
$$;

create or replace function public.shared_xn(tok text) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('id', b.id, 'name', b.data->>'name', 'doc', c.data, 'at', c.updated_at)
  from public.boards b join public.xn_content c on c.id = b.id
  where length(coalesce(tok, '')) >= 20 and b.data->>'tool' = 'xnihil' and b.data->'share'->>'token' = tok and coalesce((b.data->'share'->>'on')::boolean, false)
  limit 1;
$$;

create or replace function public.shared_xn_layers(tok text) returns table(id text, data jsonb)
language sql stable security definer set search_path to '' as $$
  select l.id, l.data from public.xn_layers l join public.boards b on b.id = l.board
  where length(coalesce(tok, '')) >= 20 and b.data->>'tool' = 'xnihil' and b.data->'share'->>'token' = tok and coalesce((b.data->'share'->>'on')::boolean, false);
$$;

-- bestand: the posts waiting to go to instagram (function ig, service role)
create or replace function public.ig_todo(feeds text[], only_id text default null::text) returns table(id text, data jsonb)
language sql stable set search_path to 'public' as $$
  select i.id, i.data - 'thumbs'
    from public.xn_feed_items i
   where i.data->'ig'->>'state' in ('queued', 'wait')
     and i.data->>'feed' = any(feeds)
     and (only_id is null or i.id = only_id)
$$;

revoke all on function public.patch_doc(text, text, jsonb), public.hidden_stubs(), public.join_board(text, text),
  public.ig_todo(text[], text) from public, anon;
grant execute on function public.patch_doc(text, text, jsonb), public.hidden_stubs(), public.join_board(text, text) to authenticated;
grant execute on function public.ig_todo(text[], text) to service_role;
grant execute on function public.shared_board(text), public.shared_board_files(text), public.shared_xn(text), public.shared_xn_layers(text) to anon, authenticated;

-- ---------------------------------------------------------------- who reads and writes what (row level security)

alter table public.activity enable row level security;
alter table public.avatars enable row level security;
alter table public.blocks enable row level security;
alter table public.board_files enable row level security;
alter table public.board_scenes enable row level security;
alter table public.boards enable row level security;
alter table public.branches enable row level security;
alter table public.cal_tokens enable row level security;
alter table public.comments enable row level security;
alter table public.docs_blocks enable row level security;
alter table public.docs_channels enable row level security;
alter table public.dropbox_link enable row level security;
alter table public.dropbox_states enable row level security;
alter table public.events enable row level security;
alter table public.gcal_states enable row level security;
alter table public.gcal_tokens enable row level security;
alter table public.goals enable row level security;
alter table public.grants enable row level security;
alter table public.ig_accounts enable row level security;
alter table public.ig_meta enable row level security;
alter table public.ig_states enable row level security;
alter table public.inbox enable row level security;
alter table public.links enable row level security;
alter table public.members enable row level security;
alter table public.people enable row level security;
alter table public.personal enable row level security;
alter table public.polls enable row level security;
alter table public.prefs enable row level security;
alter table public.projects enable row level security;
alter table public.recurring enable row level security;
alter table public.tasks enable row level security;
alter table public.xn_content enable row level security;
alter table public.xn_feed_items enable row level security;
alter table public.xn_feeds enable row level security;
alter table public.xn_fonts enable row level security;
alter table public.xn_layers enable row level security;
alter table public.xn_library enable row level security;
alter table public.xn_plan enable row level security;
alter table public.xn_thumbs enable row level security;
-- dropbox_link, dropbox_states, gcal_states, gcal_tokens, ig_accounts, ig_meta, ig_states have no policy: only the functions reach them.

create policy "members read" on public.branches as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members insert" on public.branches as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.branches as permissive for update to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members delete" on public.branches as permissive for delete to authenticated
  using ((select private.is_member()));
create policy "members read" on public.people as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members insert" on public.people as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.people as permissive for update to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members delete" on public.people as permissive for delete to authenticated
  using ((select private.is_member()));
create policy "members read" on public.polls as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members insert" on public.polls as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.polls as permissive for update to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members delete" on public.polls as permissive for delete to authenticated
  using ((select private.is_member()));
create policy "members read" on public.recurring as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members insert" on public.recurring as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.recurring as permissive for update to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members delete" on public.recurring as permissive for delete to authenticated
  using ((select private.is_member()));
create policy "members read" on public.goals as permissive for select to public
  using ((select private.is_member()));
create policy "members insert" on public.goals as permissive for insert to public
  with check ((select private.is_member()));
create policy "members update" on public.goals as permissive for update to public
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members delete" on public.goals as permissive for delete to public
  using ((select private.is_member()));
create policy "members read" on public.projects as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('projects'::text, id, data));
create policy "members insert" on public.projects as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.projects as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('projects'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.projects as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('projects'::text, id, data));
create policy "members read" on public.tasks as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('tasks'::text, id, data));
create policy "members insert" on public.tasks as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.tasks as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('tasks'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.tasks as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('tasks'::text, id, data));
create policy "members read" on public.grants as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('grants'::text, id, data));
create policy "members insert" on public.grants as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.grants as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('grants'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.grants as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('grants'::text, id, data));
create policy "members read" on public.events as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('events'::text, id, data));
create policy "members insert" on public.events as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.events as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('events'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.events as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('events'::text, id, data));
create policy "members read" on public.links as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('links'::text, id, data));
create policy "members insert" on public.links as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.links as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('links'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.links as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('links'::text, id, data));
create policy "members read" on public.boards as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_doc('boards'::text, id, data));
create policy "members insert" on public.boards as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.boards as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_doc('boards'::text, id, data))
  with check ((select private.is_member()));
create policy "members delete" on public.boards as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_doc('boards'::text, id, data));
create policy "members read" on public.inbox as permissive for select to authenticated
  using ((select private.is_member()) and ((select private.is_admin()) or ((data ->> 'by'::text) = (select private.my_person()))));
create policy "members insert" on public.inbox as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "members update" on public.inbox as permissive for update to authenticated
  using ((select private.is_member()) and ((select private.is_admin()) or ((data ->> 'by'::text) = (select private.my_person()))))
  with check ((select private.is_member()));
create policy "members delete" on public.inbox as permissive for delete to authenticated
  using ((select private.is_member()) and ((select private.is_admin()) or ((data ->> 'by'::text) = (select private.my_person()))));
create policy "members read members" on public.members as permissive for select to authenticated
  using ((select private.is_member()));
create policy "admins add members" on public.members as permissive for insert to authenticated
  with check ((select private.is_admin()));
create policy "admins change members" on public.members as permissive for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy "admins remove members" on public.members as permissive for delete to authenticated
  using ((select private.is_admin()));
create policy "members read activity" on public.activity as permissive for select to authenticated
  using ((select private.is_member()) and ((select private.is_admin()) or (visible_to ? 'all'::text) or (visible_to ? (select private.my_person()))));
create policy "members read" on public.comments as permissive for select to public
  using ((select private.is_member()));
create policy "members write" on public.comments as permissive for all to public
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members read" on public.avatars as permissive for select to public
  using ((select private.is_member()));
create policy "members write" on public.avatars as permissive for all to public
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members read" on public.docs_blocks as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members write" on public.docs_blocks as permissive for all to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "members read" on public.docs_channels as permissive for select to authenticated
  using ((select private.is_member()));
create policy "members write" on public.docs_channels as permissive for all to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "own read" on public.prefs as permissive for select to authenticated
  using ((select private.is_member()) and ((id = (select private.my_person())) or (select private.is_admin())));
create policy "own insert" on public.prefs as permissive for insert to authenticated
  with check ((select private.is_member()) and (id = (select private.my_person())));
create policy "own update" on public.prefs as permissive for update to authenticated
  using ((select private.is_member()) and (id = (select private.my_person())))
  with check ((id = (select private.my_person())));
create policy "read own, and others' project blocks" on public.blocks as permissive for select to public
  using ((select private.is_member()) and ((owner = (select private.my_person())) or ((coalesce((data ->> 'private'::text), ''::text) <> 'true'::text) and (coalesce((data ->> 'project'::text), ''::text) <> ''::text))));
create policy "owner writes" on public.blocks as permissive for insert to public
  with check ((select private.is_member()) and (owner = (select private.my_person())));
create policy "owner updates" on public.blocks as permissive for update to public
  using ((select private.is_member()) and (owner = (select private.my_person())))
  with check ((owner = (select private.my_person())));
create policy "owner deletes" on public.blocks as permissive for delete to public
  using ((select private.is_member()) and (owner = (select private.my_person())));
create policy "only the owner" on public.personal as permissive for all to public
  using ((select private.is_member()) and (owner = (select private.my_person())))
  with check ((select private.is_member()) and (owner = (select private.my_person())));
create policy "own token" on public.cal_tokens as permissive for all to public
  using ((select private.is_member()) and (person = (select private.my_person())))
  with check ((select private.is_member()) and (person = (select private.my_person())) and (length(token) >= 32));
create policy "read" on public.board_scenes as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_board(id));
create policy "insert" on public.board_scenes as permissive for insert to authenticated
  with check ((select private.is_member()) and private.can_see_board(id));
create policy "update" on public.board_scenes as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_board(id))
  with check (private.can_see_board(id));
create policy "read" on public.board_files as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_board(board));
create policy "insert" on public.board_files as permissive for insert to authenticated
  with check ((select private.is_member()) and private.can_see_board(board));
create policy "update" on public.board_files as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_board(board))
  with check (private.can_see_board(board));
create policy "read" on public.xn_content as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_board(id));
create policy "insert" on public.xn_content as permissive for insert to authenticated
  with check ((select private.is_member()) and private.can_see_board(id));
create policy "update" on public.xn_content as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_board(id))
  with check (private.can_see_board(id));
create policy "read" on public.xn_layers as permissive for select to authenticated
  using ((select private.is_member()) and private.can_see_board(board));
create policy "insert" on public.xn_layers as permissive for insert to authenticated
  with check ((select private.is_member()) and private.can_see_board(board));
create policy "update" on public.xn_layers as permissive for update to authenticated
  using ((select private.is_member()) and private.can_see_board(board))
  with check (private.can_see_board(board));
create policy "delete" on public.xn_layers as permissive for delete to authenticated
  using ((select private.is_member()) and private.can_see_board(board));
create policy "read" on public.xn_thumbs as permissive for select to authenticated
  using ((select private.is_member()));
create policy "write" on public.xn_thumbs as permissive for all to authenticated
  using (private.can_see_board(id))
  with check (private.can_see_board(id));
create policy "read" on public.xn_feed_items as permissive for select to authenticated
  using ((select private.is_member()));
create policy "write" on public.xn_feed_items as permissive for all to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "read" on public.xn_feeds as permissive for select to authenticated
  using ((select private.is_member()));
create policy "write" on public.xn_feeds as permissive for all to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "read" on public.xn_plan as permissive for select to authenticated
  using ((select private.is_member()));
create policy "write" on public.xn_plan as permissive for all to authenticated
  using ((select private.is_member()))
  with check ((select private.is_member()));
create policy "read" on public.xn_fonts as permissive for select to authenticated
  using ((select private.is_member()));
create policy "insert" on public.xn_fonts as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "delete" on public.xn_fonts as permissive for delete to authenticated
  using ((select private.is_member()) and (((data ->> 'by'::text) = (select private.my_person())) or (select private.is_admin())));
create policy "read" on public.xn_library as permissive for select to authenticated
  using ((select private.is_member()));
create policy "insert" on public.xn_library as permissive for insert to authenticated
  with check ((select private.is_member()));
create policy "update" on public.xn_library as permissive for update to authenticated
  using ((select private.is_member()) and (((data ->> 'by'::text) = (select private.my_person())) or (select private.is_admin())))
  with check ((select private.is_member()));
create policy "delete" on public.xn_library as permissive for delete to authenticated
  using ((select private.is_member()) and (((data ->> 'by'::text) = (select private.my_person())) or (select private.is_admin())));

-- ---------------------------------------------------------------- storage
-- docs: pictures and files of docs; xnihil-media: the layers of x-nihil files (folder = board id) and the posts of bestand (folder feed/)
insert into storage.buckets (id, name, public) values ('docs', 'docs', false), ('xnihil-media', 'xnihil-media', false)
  on conflict (id) do nothing;

create policy "docs read" on storage.objects as permissive for select to authenticated
  using ((bucket_id = 'docs'::text) and (select private.is_member()));
create policy "docs add" on storage.objects as permissive for insert to authenticated
  with check ((bucket_id = 'docs'::text) and (select private.is_member()));
create policy "docs remove" on storage.objects as permissive for delete to authenticated
  using ((bucket_id = 'docs'::text) and (select private.is_member()));
create policy "xn feed media read" on storage.objects as permissive for select to authenticated
  using ((bucket_id = 'xnihil-media'::text) and (split_part(name, '/'::text, 1) = 'feed'::text) and (select private.is_member()));
create policy "xn feed media add" on storage.objects as permissive for insert to authenticated
  with check ((bucket_id = 'xnihil-media'::text) and (split_part(name, '/'::text, 1) = 'feed'::text) and (select private.is_member()));
create policy "xn feed media update" on storage.objects as permissive for update to authenticated
  using ((bucket_id = 'xnihil-media'::text) and (split_part(name, '/'::text, 1) = 'feed'::text) and (select private.is_member()))
  with check ((bucket_id = 'xnihil-media'::text) and (split_part(name, '/'::text, 1) = 'feed'::text) and (select private.is_member()));
create policy "xn feed media remove" on storage.objects as permissive for delete to authenticated
  using ((bucket_id = 'xnihil-media'::text) and (split_part(name, '/'::text, 1) = 'feed'::text) and (select private.is_member()));
create policy "xn media read" on storage.objects as permissive for select to authenticated
  using ((bucket_id = 'xnihil-media'::text) and private.can_see_board(split_part(name, '/'::text, 1)));
create policy "xn media add" on storage.objects as permissive for insert to authenticated
  with check ((bucket_id = 'xnihil-media'::text) and private.can_see_board(split_part(name, '/'::text, 1)));
create policy "xn media remove" on storage.objects as permissive for delete to authenticated
  using ((bucket_id = 'xnihil-media'::text) and private.can_see_board(split_part(name, '/'::text, 1)));

-- ---------------------------------------------------------------- realtime: the pages hear these tables change
alter publication supabase_realtime add table public.activity, public.avatars, public.blocks, public.board_scenes, public.boards, public.branches, public.comments, public.docs_blocks, public.docs_channels, public.events, public.goals, public.grants, public.inbox, public.links, public.members, public.people, public.personal, public.polls, public.projects, public.recurring, public.tasks, public.xn_feed_items, public.xn_feeds, public.xn_plan;

-- ---------------------------------------------------------------- scheduled work (optional)
-- Only if you use bestand's instagram publishing (function ig) or ax(be's scheduled publishing (function desk).
-- Put a long random secret in ig_meta as cron_key and give the same value to the functions (they compare it), then
-- replace <project-ref> with the reference of your Supabase project and run the two schedules:
--
-- insert into public.ig_meta (k, v) values ('cron_key', encode(extensions.gen_random_bytes(32), 'hex'));
--
-- select cron.schedule('ig-tick', '* * * * *', $$
--   select net.http_post(
--     url := 'https://<project-ref>.supabase.co/functions/v1/ig',
--     headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-key', (select v from public.ig_meta where k = 'cron_key')),
--     body := '{"action":"tick"}'::jsonb,
--     timeout_milliseconds := 120000)
--   where private.ig_work() or extract(minute from now())::int = 0;
-- $$);
--
-- select cron.schedule('desk-tick', '* * * * *', $$
--   select net.http_post(
--     url := 'https://<project-ref>.supabase.co/functions/v1/desk',
--     headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-key', (select v from public.ig_meta where k = 'cron_key')),
--     body := '{"action":"tick"}'::jsonb,
--     timeout_milliseconds := 120000)
--   where private.desk_work();
-- $$);
