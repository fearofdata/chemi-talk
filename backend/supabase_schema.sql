-- ============================================================================
-- 케미톡 (사주 × MBTI 케미 토크) — Supabase / PostgreSQL 15 스키마
-- 설계 원칙
--   1) 계산은 0원: 원국·일진은 manseryeok(KASI 정본) + 일진 시드 테이블로 계산/적재
--   2) 해석은 0원: 케미 문구는 chemi_module_pool 인덱스 조회만 (운영 중 LLM 0회)
--   3) 타인 개인정보 최소화: 생일·시간 원문 대신 만세력 변환 결과 + saju_hash만 저장
--   4) 문구는 prompt_version + qa_status로 무중단 교체(draft → live → retired)
-- ============================================================================

create extension if not exists pgcrypto;   -- gen_random_uuid()
create extension if not exists pg_trgm;    -- 닉네임 검색

-- ---------------------------------------------------------------------------
-- 1. people_profiles : 본인 + 등록된 타인 (연예인 프리셋 포함)
-- ---------------------------------------------------------------------------
create table if not exists public.people_profiles (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users (id) on delete cascade,
  kind              text not null default 'other' check (kind in ('self', 'other')),
  nickname          text not null check (char_length(nickname) between 1 and 24),
  relation          text check (relation in ('self', 'friend', 'lover', 'family', 'work', 'celebrity', 'etc')),

  -- MBTI (모르면 null, 프리셋은 mbti_source='sample')
  mbti              char(4) check (mbti ~ '^[EI][NS][TF][JP]$'),
  mbti_source       text not null default 'unknown' check (mbti_source in ('self_report', 'sample', 'unknown')),

  -- 만세력 변환 결과 (생일·출생시간 원문은 저장하지 않는다)
  year_pillar       char(2) not null,
  month_pillar      char(2) not null,
  day_pillar        char(2) not null,
  hour_pillar       char(2),                       -- 출생시간 모르면 null (3주 모드)
  day_master        char(1) not null,              -- 일간 한 글자
  day_master_element char(1) not null,             -- 목/화/토/금/수
  day_branch        char(1) not null,
  dominant_element  char(1),                       -- 원국에서 가장 많은 오행
  lacking_element   char(1),                       -- 가장 적은 오행(그룹 초대 훅에 사용)
  element_counts    jsonb not null default '{}'::jsonb,
  ten_god_summary   jsonb,
  time_unknown      boolean not null default true,

  saju_hash         char(64) not null,             -- 원국 8글자 + 성별 + 시 모름 정규화 SHA-256
  engine_version    text not null default 'manseryeok-2.0.0',
  calculated_at     timestamptz not null default now(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- 사용자당 본인 프로필 1개
create unique index if not exists uq_people_self
  on public.people_profiles (user_id) where kind = 'self';

-- 같은 사람 중복 등록 방지(닉네임 + 원국)
create unique index if not exists uq_people_other
  on public.people_profiles (user_id, saju_hash, lower(nickname)) where kind = 'other';

create index if not exists idx_people_user        on public.people_profiles (user_id, created_at desc);
create index if not exists idx_people_saju_hash   on public.people_profiles (saju_hash);
create index if not exists idx_people_nickname    on public.people_profiles using gin (nickname gin_trgm_ops);

-- ---------------------------------------------------------------------------
-- 2. daily_ganji_calendar : 1900-01-01 ~ 2100-12-31 일진·절기 시드 (약 73,414행)
--    원천: mtgmtg1/saju-calendar-data (CC BY 4.0) + manseryeok 절입표 대조
-- ---------------------------------------------------------------------------
create table if not exists public.daily_ganji_calendar (
  cal_date        date primary key,
  day_ganji       char(2) not null,
  day_index       smallint not null check (day_index between 1 and 60),
  day_stem        char(1) not null,
  day_branch      char(1) not null,
  day_element     char(1) not null,
  day_yin_yang    char(1) not null check (day_yin_yang in ('양', '음')),
  month_ganji     char(2) not null,
  year_ganji      char(2) not null,
  solar_term      text,
  solar_term_at   timestamptz,
  lunar_date      text,
  is_leap_month   boolean not null default false,
  weekday         smallint not null check (weekday between 0 and 6),
  is_holiday      boolean not null default false,
  branch_chung    char(1),
  branch_hab      char(1),
  branch_relations jsonb not null default '{}'::jsonb
);

create index if not exists idx_dgc_day_index on public.daily_ganji_calendar (day_index);
create index if not exists idx_dgc_solar_term on public.daily_ganji_calendar (solar_term) where solar_term is not null;

comment on table public.daily_ganji_calendar is '1900~2100 일진 시드. 회원 수와 무관하게 고정 크기.';

-- ---------------------------------------------------------------------------
-- 3. chemi_module_pool : 사전 생성 문구 풀 (사주 Primary · MBTI 톤 레이어)
--    module_type
--      self_pattern   : {일간10}_{MBTI16}                         = 160
--      pair_core      : {케미결9}_{톤6}_{상황3}                     = 162
--      pair_conflict  : 같은 키에 금지어/충돌 대사 분리 저장         = 162
--      pair_daily     : {일진오행5}_{관계톤3}_{상황3}               = 45  (일진 연동)
--      lens_translation:{케미결9}_{톤6}                            = 54
--    ※ 앱은 (module_type, combo_key, situation) 1건씩 인덱스 조회만 한다.
-- ---------------------------------------------------------------------------
create table if not exists public.chemi_module_pool (
  id              bigserial primary key,
  module_type     text not null check (module_type in
                    ('self_pattern', 'pair_core', 'pair_conflict', 'pair_daily', 'lens_translation')),
  combo_axis      text not null,          -- 예: archetype_x_tone, iljin_element_x_relation
  combo_key       text not null,          -- 예: bond__same__usual, bond__interpreter
  archetype       text,                   -- 케미 결 9종 키
  tone_key        text,                   -- MBTI 톤 6종 키
  situation       text not null default 'usual' check (situation in ('usual', 'fight', 'closer', 'none')),
  score_hint      smallint check (score_hint between 0 and 100),
  grade           text,
  headline        text,                   -- 별명/한 줄 팩트폭행
  body_text       text,                   -- 수다 본문
  payload         jsonb not null default '{}'::jsonb,  -- 상황별 대사 묶음(앱이 그대로 렌더)
  locale          text not null default 'ko',
  prompt_version  text not null default 'p1',
  model           text not null default 'gpt-4o-mini',
  batch_id        uuid,
  qa_status       text not null default 'draft' check (qa_status in ('draft', 'live', 'retired')),
  created_at      timestamptz not null default now()
);

create unique index if not exists uq_chemi_pool
  on public.chemi_module_pool (module_type, combo_key, situation, locale, prompt_version);

create index if not exists idx_chemi_lookup
  on public.chemi_module_pool (module_type, locale, prompt_version, qa_status, combo_key);

create index if not exists idx_chemi_axis
  on public.chemi_module_pool (module_type, combo_axis, qa_status);

comment on table public.chemi_module_pool is
  '3,000건 내외 배치 생성 풀(1회 500~1,500원). 운영 조회는 인덱스 1회라 DAU가 늘어도 LLM 변동비 0원.';

-- 폴백 체인: 1) 정확한 조합 → 2) 같은 결의 기본 상황 → 3) 기본 문구
create or replace function public.resolve_chemi_module(
  p_module_type text,
  p_combo_key   text,
  p_situation   text default 'usual',
  p_locale      text default 'ko',
  p_version     text default 'p1'
) returns public.chemi_module_pool
language sql stable as $$
  select * from public.chemi_module_pool
   where module_type = p_module_type and locale = p_locale
     and prompt_version = p_version and qa_status = 'live'
   order by
     case when combo_key = p_combo_key and situation = p_situation then 0
          when combo_key = p_combo_key and situation = 'usual'   then 1
          when split_part(combo_key, '__', 1) = split_part(p_combo_key, '__', 1) then 2
          else 3 end
   limit 1;
$$;

-- ---------------------------------------------------------------------------
-- 4. group_sessions : 그룹 토크(3명 이상) 조합 저장
-- ---------------------------------------------------------------------------
create table if not exists public.group_sessions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  title         text,
  member_ids    uuid[] not null check (array_length(member_ids, 1) between 2 and 12),
  avg_score     smallint,
  combo_key     text,           -- 정렬된 saju_hash 해시
  summary       jsonb not null default '{}'::jsonb,  -- mood_maker, conflict_pair, ranking, invitation_hook
  created_at    timestamptz not null default now()
);

create index if not exists idx_group_user on public.group_sessions (user_id, created_at desc);
create index if not exists idx_group_combo on public.group_sessions (combo_key);

-- ---------------------------------------------------------------------------
-- 5. invite_links : 케미 초대장 (/invite/{token})
-- ---------------------------------------------------------------------------
create table if not exists public.invite_links (
  id                 uuid primary key default gen_random_uuid(),
  token              text not null unique,          -- url-safe 12~22자
  owner_user_id      uuid references auth.users (id) on delete set null,
  owner_profile_id   uuid references public.people_profiles (id) on delete set null,
  payload            jsonb not null,                -- 초대자 사주 요약(닉네임/원국/일간/MBTI). 생년월일 원문 미포함
  group_session_id   uuid references public.group_sessions (id) on delete set null,
  open_count         integer not null default 0,
  accepted_count     integer not null default 0,
  expires_at         timestamptz not null default now() + interval '30 days',
  created_at         timestamptz not null default now()
);

create index if not exists idx_invite_owner  on public.invite_links (owner_user_id);
create index if not exists idx_invite_expire on public.invite_links (expires_at);

-- 초대장 열람 카운트 (익명 호출 허용)
create or replace function public.open_invite(p_token text)
returns public.invite_links
language sql volatile as $$
  update public.invite_links
     set open_count = open_count + 1
   where token = p_token and expires_at > now()
  returning *;
$$;

-- ---------------------------------------------------------------------------
-- 6. deep_qa_cache : Phase 3 유료 심화 리포트 캐시
-- ---------------------------------------------------------------------------
create table if not exists public.deep_qa_cache (
  id             bigserial primary key,
  pair_hash      char(64) not null,         -- 두 사람 saju_hash + MBTI 정규화
  question_type  text not null check (question_type in ('relation_flow', 'love', 'work', 'timing', 'custom')),
  question_norm  varchar(200),
  target_date    date,
  context_hash   char(64) not null unique,
  answer_text    text not null,
  answer_meta    jsonb,
  model          text not null,
  tokens_in      integer,
  tokens_out     integer,
  cost_usd       numeric(10, 6),
  hit_count      integer not null default 0,
  last_hit_at    timestamptz,
  expires_at     timestamptz,
  created_at     timestamptz not null default now()
);

create index if not exists idx_dqc_pair on public.deep_qa_cache (pair_hash, question_type);
create index if not exists idx_dqc_date on public.deep_qa_cache (target_date);

-- ---------------------------------------------------------------------------
-- RLS 예시 — 개인 데이터는 본인만, 문구 풀/일진은 읽기 공개
-- ---------------------------------------------------------------------------
alter table public.people_profiles     enable row level security;
alter table public.daily_ganji_calendar enable row level security;
alter table public.chemi_module_pool    enable row level security;
alter table public.group_sessions       enable row level security;
alter table public.invite_links         enable row level security;
alter table public.deep_qa_cache        enable row level security;

-- people_profiles: 본인 행만 CRUD
create policy "people_own_select" on public.people_profiles
  for select using (auth.uid() = user_id);
create policy "people_own_insert" on public.people_profiles
  for insert with check (auth.uid() = user_id);
create policy "people_own_update" on public.people_profiles
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "people_own_delete" on public.people_profiles
  for delete using (auth.uid() = user_id);

-- 일진/문구 풀: 로그인 없이 읽기 (쓰기는 service_role만)
create policy "calendar_public_read" on public.daily_ganji_calendar for select using (true);
create policy "pool_public_read" on public.chemi_module_pool
  for select using (qa_status = 'live');

-- 그룹 세션: 본인 것만
create policy "group_own_all" on public.group_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 초대장: 소유자는 전체, 익명은 유효한 토큰만 조회 (앱에서는 open_invite RPC 사용 권장)
create policy "invite_owner_all" on public.invite_links
  for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);
create policy "invite_public_read" on public.invite_links
  for select using (expires_at > now());

-- 심화 캐시: service_role 전용 (정책 없음 = anon/auth 차단)

-- ---------------------------------------------------------------------------
-- 유지보수: updated_at 트리거
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_people_touch on public.people_profiles;
create trigger trg_people_touch
  before update on public.people_profiles
  for each row execute function public.touch_updated_at();
