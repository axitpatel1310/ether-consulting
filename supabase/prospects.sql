-- Prospects found by the n8n "Lead finder" — run once in Supabase: SQL Editor → New query → paste → Run.
-- Only the secret key (n8n) can read/write this table. The website key has NO access.

create table if not exists public.prospects (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  status              text not null default 'new'
                      check (status in ('new','reviewed','contacted','replied','meeting','not_interested','converted','skip')),

  -- from Google Maps
  place_id            text not null unique,
  name                text not null,
  address             text,
  website             text,
  phone               text,
  maps_url            text,
  rating              numeric,
  review_count        integer,
  categories          text[],

  -- the search that found it
  search_niche        text,
  search_location     text,
  language            text check (language in ('en','de')),

  -- from the website
  website_ok          boolean,
  emails              text[],
  contact_name        text,
  contact_role        text,

  -- AI research (always review before using)
  summary             text,
  pain_points         text[],
  recommended_service text check (recommended_service in ('automation','rag','chatbot','integration','none')),
  fit_score           integer check (fit_score between 0 and 100),
  fit_reason          text,
  personal_hook       text,

  -- drafts — you send them yourself
  email_subject       text,
  email_body          text,
  linkedin_note       text,
  call_opener         text,

  -- your pipeline
  contacted_at        timestamptz,
  notes               text
);

create index if not exists prospects_status_score_idx on public.prospects (status, fit_score desc);

alter table public.prospects enable row level security;
revoke all on public.prospects from anon, authenticated;
-- no policies: only the secret/service_role key (n8n) can access this table
