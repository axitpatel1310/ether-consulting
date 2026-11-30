-- Consultation requests — run once in Supabase: SQL Editor → New query → paste → Run.
-- The website (publishable/anon key) may ONLY insert. Reading and updating needs the secret key (n8n).

create table if not exists public.consultation_requests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  status        text not null default 'new'
                check (status in ('new','processed','invalid','reviewed','pitched','won','lost')),

  -- form fields
  name          text not null check (length(name) between 1 and 200),
  email         text not null check (length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  company       text not null check (length(company) between 1 and 200),
  role          text check (length(role) <= 200),
  website       text check (length(website) <= 300),
  industry      text not null check (length(industry) between 1 and 200),
  country       text not null check (length(country) between 1 and 100),
  size          text not null check (size in ('1-10','11-50','51-200','200+')),
  business      text not null check (length(business) between 1 and 4000),
  tools         text check (length(tools) <= 1000),
  pain          text not null check (length(pain) between 1 and 4000),
  want_type     text not null check (want_type in ('automation','rag','chatbot','integration','unsure')),
  want          text check (length(want) <= 4000),
  goal          text check (length(goal) <= 4000),
  budget        text not null check (budget in ('under-5k','5-15k','15-50k','50k-plus','unsure')),
  timeline      text not null check (timeline in ('asap','1-3m','3-6m','exploring')),
  language      text not null default 'en' check (language in ('en','de')),
  site_language text check (site_language in ('en','de')),
  page          text check (length(page) <= 500),
  consent       boolean not null check (consent),

  -- filled in by n8n / by you
  processed_at  timestamptz,
  plan_file     text,
  notes         text
);

create index if not exists consultation_requests_status_idx on public.consultation_requests (status, created_at);

-- Security: Row Level Security on, and the public key can only INSERT the form columns.
alter table public.consultation_requests enable row level security;

revoke all on public.consultation_requests from anon, authenticated;
grant insert (name, email, company, role, website, industry, country, size, business, tools, pain,
              want_type, want, goal, budget, timeline, language, site_language, page, consent)
  on public.consultation_requests to anon;

drop policy if exists "website can submit" on public.consultation_requests;
create policy "website can submit" on public.consultation_requests
  for insert to anon
  with check (status = 'new' and processed_at is null and plan_file is null and notes is null);

-- n8n uses the secret (service_role) key, which bypasses RLS — no extra policy needed.
