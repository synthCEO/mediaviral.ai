-- ============================================================
-- media.viral — Moduł 1: Fundament (auth + profil + wideo + AI review)
-- Projektowane dla pojedynczego twórcy, z zapasem na przyszłą
-- rozbudowę do multi-tenancy (agencje / zespoły).
-- ============================================================

-- Rozszerzenie do generowania UUID
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------
-- PROFILES
-- Rozszerza auth.users (zarządzane przez Supabase Auth)
-- ------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  niche text,                     -- np. "fitness", "e-commerce", "beauty"
  platform_focus text,            -- tiktok / instagram / youtube
  plan text not null default 'starter',   -- starter / creator_pro / agency
  -- Zadel na przyszłość: gdy dodamy agencje, to pole wskaże organizację
  organization_id uuid,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "Użytkownik widzi tylko swój profil"
  on profiles for select
  using (auth.uid() = id);

create policy "Użytkownik edytuje tylko swój profil"
  on profiles for update
  using (auth.uid() = id);

-- ------------------------------------------------------------
-- VIDEOS
-- ------------------------------------------------------------
create type video_status as enum (
  'idea',
  'script',
  'ready_to_record',
  'recorded',
  'editing',
  'review',
  'scheduled',
  'published'
);

create table videos (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  status video_status not null default 'idea',
  file_url text,
  thumbnail_url text,
  duration_seconds integer,
  platform text,                  -- tiktok / instagram / youtube
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table videos enable row level security;

create policy "Użytkownik widzi tylko swoje wideo"
  on videos for select
  using (auth.uid() = owner_id);

create policy "Użytkownik zarządza tylko swoim wideo"
  on videos for all
  using (auth.uid() = owner_id);

-- ------------------------------------------------------------
-- AI_REVIEWS
-- Wynik analizy AI dla danego wideo (Viral Score + feedback)
-- ------------------------------------------------------------
create table ai_reviews (
  id uuid primary key default uuid_generate_v4(),
  video_id uuid not null references videos(id) on delete cascade,
  viral_score integer check (viral_score >= 0 and viral_score <= 100),
  hook_quality integer check (hook_quality >= 0 and hook_quality <= 100),
  pacing_score integer check (pacing_score >= 0 and pacing_score <= 100),
  caption_feedback text,
  structure_feedback text,
  retention_risk text,
  suggestions jsonb,               -- lista konkretnych, actionable sugestii
  model_version text not null,     -- np. "claude-sonnet-5-v1" — do śledzenia zmian jakości
  created_at timestamptz not null default now()
);

alter table ai_reviews enable row level security;

create policy "Użytkownik widzi tylko recenzje swoich wideo"
  on ai_reviews for select
  using (
    exists (
      select 1 from videos
      where videos.id = ai_reviews.video_id
      and videos.owner_id = auth.uid()
    )
  );

-- ------------------------------------------------------------
-- PUBLISHED_METRICS
-- Dane realne z platform (oddzielone od ocen AI — zgodnie z zasadą
-- jasnego rozróżnienia danych z API vs insightów AI)
-- ------------------------------------------------------------
create table published_metrics (
  id uuid primary key default uuid_generate_v4(),
  video_id uuid not null references videos(id) on delete cascade,
  views bigint default 0,
  likes bigint default 0,
  comments bigint default 0,
  shares bigint default 0,
  fetched_at timestamptz not null default now()
);

alter table published_metrics enable row level security;

create policy "Użytkownik widzi tylko metryki swoich wideo"
  on published_metrics for select
  using (
    exists (
      select 1 from videos
      where videos.id = published_metrics.video_id
      and videos.owner_id = auth.uid()
    )
  );

-- ------------------------------------------------------------
-- META_ADS_CAMPAIGNS
-- Kampanie reklamowe skonfigurowane przez Meta Ads Autopilot.
-- Na tym etapie to rekord "intencji kampanii" tworzony przez AI;
-- realna publikacja na Meta Marketing API to osobna integracja
-- wymagająca konta reklamowego użytkownika (patrz TODO w API route).
-- ------------------------------------------------------------
create type campaign_status as enum ('draft', 'active', 'paused', 'ended');
create type campaign_goal as enum ('traffic', 'conversions', 'awareness');

create table meta_ads_campaigns (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references profiles(id) on delete cascade,
  video_id uuid references videos(id) on delete set null,
  name text not null,
  goal campaign_goal not null,
  status campaign_status not null default 'draft',
  daily_budget numeric,
  duration_days integer,
  target_age_min integer,
  target_age_max integer,
  target_location text,
  target_interests text,
  ad_copy text,                    -- treść reklamy (wygenerowana przez AI lub własna)
  ai_summary text,                 -- podsumowanie strategii wygenerowane przez AI
  meta_campaign_id text,           -- ID kampanii po stronie Meta, gdy zostanie opublikowana
  created_at timestamptz not null default now()
);

alter table meta_ads_campaigns enable row level security;

create policy "Użytkownik zarządza tylko swoimi kampaniami"
  on meta_ads_campaigns for all
  using (auth.uid() = owner_id);

-- ------------------------------------------------------------
-- Trigger: automatyczne tworzenie profilu po rejestracji
-- ------------------------------------------------------------
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
