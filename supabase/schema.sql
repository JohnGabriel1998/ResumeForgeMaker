-- ResumeForge database schema
-- Run this in the Supabase SQL editor after creating a project.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  email text not null default '',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Resumes
-- The editor treats `content` and `design` as the document source of truth.
-- Child tables below are kept in sync for querying, reporting, and integrity.
-- ---------------------------------------------------------------------------
create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null default 'Untitled Resume',
  slug text unique,
  template text not null default 'modern',
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_published boolean not null default false,
  allow_download boolean not null default true,
  content jsonb not null default '{}'::jsonb,
  design jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resumes_user_id_idx on public.resumes (user_id);
create index if not exists resumes_updated_at_idx on public.resumes (updated_at desc);
create index if not exists resumes_published_slug_idx on public.resumes (slug) where is_published = true;

create table if not exists public.resume_sections (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  section_key text not null,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (resume_id, section_key)
);

create table if not exists public.resume_experiences (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  company text not null default '',
  position text not null default '',
  location text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  is_current boolean not null default false,
  description text not null default '',
  achievements jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_education (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  school text not null default '',
  degree text not null default '',
  field text not null default '',
  location text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_skills (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  name text not null default '',
  level text not null default 'intermediate',
  category text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_projects (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  name text not null default '',
  description text not null default '',
  technologies jsonb not null default '[]'::jsonb,
  url text not null default '',
  github_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_certifications (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  name text not null default '',
  issuer text not null default '',
  issued_on text not null default '',
  url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_languages (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  name text not null default '',
  proficiency text not null default 'professional',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resume_awards (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes (id) on delete cascade,
  sort_order integer not null default 0,
  name text not null default '',
  organization text not null default '',
  awarded_on text not null default '',
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resume_experiences_resume_id_idx on public.resume_experiences (resume_id);
create index if not exists resume_education_resume_id_idx on public.resume_education (resume_id);
create index if not exists resume_skills_resume_id_idx on public.resume_skills (resume_id);
create index if not exists resume_projects_resume_id_idx on public.resume_projects (resume_id);
create index if not exists resume_certifications_resume_id_idx on public.resume_certifications (resume_id);
create index if not exists resume_languages_resume_id_idx on public.resume_languages (resume_id);
create index if not exists resume_awards_resume_id_idx on public.resume_awards (resume_id);
create index if not exists resume_sections_resume_id_idx on public.resume_sections (resume_id);

-- ---------------------------------------------------------------------------
-- Updated-at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_resumes_updated_at on public.resumes;
create trigger set_resumes_updated_at
before update on public.resumes
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Create a profile whenever a user signs up
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.email, '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Sync normalized child tables from the resume document
-- ---------------------------------------------------------------------------
create or replace function public.sync_resume_children(target_resume_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  doc jsonb;
  item jsonb;
  idx integer;
begin
  select content into doc from public.resumes where id = target_resume_id;
  if doc is null then
    return;
  end if;

  delete from public.resume_sections where resume_id = target_resume_id;
  delete from public.resume_experiences where resume_id = target_resume_id;
  delete from public.resume_education where resume_id = target_resume_id;
  delete from public.resume_skills where resume_id = target_resume_id;
  delete from public.resume_projects where resume_id = target_resume_id;
  delete from public.resume_certifications where resume_id = target_resume_id;
  delete from public.resume_languages where resume_id = target_resume_id;
  delete from public.resume_awards where resume_id = target_resume_id;

  insert into public.resume_sections (resume_id, section_key, sort_order, is_visible)
  select
    target_resume_id,
    elem,
    ord - 1,
    not coalesce(doc->'hiddenSections' ? elem, false)
  from jsonb_array_elements_text(coalesce(doc->'sectionOrder', '[]'::jsonb)) with ordinality as t(elem, ord);

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'experience', '[]'::jsonb))
  loop
    insert into public.resume_experiences (
      id, resume_id, sort_order, company, position, location, start_date, end_date, is_current, description, achievements
    ) values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'company', ''),
      coalesce(item->>'position', ''),
      coalesce(item->>'location', ''),
      coalesce(item->>'startDate', ''),
      coalesce(item->>'endDate', ''),
      coalesce((item->>'current')::boolean, false),
      coalesce(item->>'description', ''),
      coalesce(item->'achievements', '[]'::jsonb)
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'education', '[]'::jsonb))
  loop
    insert into public.resume_education (
      id, resume_id, sort_order, school, degree, field, location, start_date, end_date, description
    ) values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'school', ''),
      coalesce(item->>'degree', ''),
      coalesce(item->>'field', ''),
      coalesce(item->>'location', ''),
      coalesce(item->>'startDate', ''),
      coalesce(item->>'endDate', ''),
      coalesce(item->>'description', '')
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'skills', '[]'::jsonb))
  loop
    insert into public.resume_skills (id, resume_id, sort_order, name, level, category)
    values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'name', ''),
      coalesce(item->>'level', 'intermediate'),
      coalesce(item->>'category', '')
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'projects', '[]'::jsonb))
  loop
    insert into public.resume_projects (id, resume_id, sort_order, name, description, technologies, url, github_url)
    values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'name', ''),
      coalesce(item->>'description', ''),
      coalesce(item->'technologies', '[]'::jsonb),
      coalesce(item->>'url', ''),
      coalesce(item->>'githubUrl', '')
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'certifications', '[]'::jsonb))
  loop
    insert into public.resume_certifications (id, resume_id, sort_order, name, issuer, issued_on, url)
    values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'name', ''),
      coalesce(item->>'issuer', ''),
      coalesce(item->>'date', ''),
      coalesce(item->>'url', '')
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'languages', '[]'::jsonb))
  loop
    insert into public.resume_languages (id, resume_id, sort_order, name, proficiency)
    values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'name', ''),
      coalesce(item->>'proficiency', 'professional')
    );
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(coalesce(doc->'awards', '[]'::jsonb))
  loop
    insert into public.resume_awards (id, resume_id, sort_order, name, organization, awarded_on, description)
    values (
      coalesce((item->>'id')::uuid, gen_random_uuid()),
      target_resume_id,
      idx,
      coalesce(item->>'name', ''),
      coalesce(item->>'organization', ''),
      coalesce(item->>'date', ''),
      coalesce(item->>'description', '')
    );
    idx := idx + 1;
  end loop;
end;
$$;

create or replace function public.handle_resume_document_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.sync_resume_children(new.id);
  return new;
end;
$$;

drop trigger if exists sync_resume_children_on_change on public.resumes;
create trigger sync_resume_children_on_change
after insert or update of content on public.resumes
for each row execute function public.handle_resume_document_change();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Users can only access their own records. Published resumes are readable
-- by anyone so public profile URLs work without exposing drafts.
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.resume_sections enable row level security;
alter table public.resume_experiences enable row level security;
alter table public.resume_education enable row level security;
alter table public.resume_skills enable row level security;
alter table public.resume_projects enable row level security;
alter table public.resume_certifications enable row level security;
alter table public.resume_languages enable row level security;
alter table public.resume_awards enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "resumes_select_own_or_published" on public.resumes;
create policy "resumes_select_own_or_published" on public.resumes
  for select using (auth.uid() = user_id or is_published = true);

drop policy if exists "resumes_insert_own" on public.resumes;
create policy "resumes_insert_own" on public.resumes
  for insert with check (auth.uid() = user_id);

drop policy if exists "resumes_update_own" on public.resumes;
create policy "resumes_update_own" on public.resumes
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "resumes_delete_own" on public.resumes;
create policy "resumes_delete_own" on public.resumes
  for delete using (auth.uid() = user_id);

-- Child tables inherit access through the parent resume.
create or replace function public.can_read_resume(target_resume_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.resumes r
    where r.id = target_resume_id
      and (r.user_id = auth.uid() or r.is_published = true)
  );
$$;

create or replace function public.owns_resume(target_resume_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.resumes r
    where r.id = target_resume_id
      and r.user_id = auth.uid()
  );
$$;

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'resume_sections',
    'resume_experiences',
    'resume_education',
    'resume_skills',
    'resume_projects',
    'resume_certifications',
    'resume_languages',
    'resume_awards'
  ]
  loop
    execute format('drop policy if exists "%s_select" on public.%I', tbl, tbl);
    execute format(
      'create policy "%s_select" on public.%I for select using (public.can_read_resume(resume_id))',
      tbl, tbl
    );
    execute format('drop policy if exists "%s_write" on public.%I', tbl, tbl);
    execute format(
      'create policy "%s_write" on public.%I for all using (public.owns_resume(resume_id)) with check (public.owns_resume(resume_id))',
      tbl, tbl
    );
  end loop;
end;
$$;
