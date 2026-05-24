-- StreakForest Supabase Schema
-- Run this in your Supabase SQL Editor

create extension if not exists "uuid-ossp";

-- Users (extends Supabase auth.users)
create table public.users (
  id uuid primary key references auth.users on delete cascade,
  email text,
  name text,
  timezone text default 'UTC',
  day_reset_hour int default 0,
  week_start text default 'monday',
  notification_style text default 'motivational',
  created_at timestamptz default now()
);
alter table public.users enable row level security;
create policy "Users can manage own data" on public.users
  using (auth.uid() = id) with check (auth.uid() = id);

-- Habits
create table public.habits (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users on delete cascade not null,
  name text not null,
  icon text default '🌱',
  color text default '#4a9e5c',
  frequency text default 'daily',
  custom_days int[] default '{}',
  type text default 'binary',
  target_value float,
  unit text,
  difficulty text default 'medium',
  reminder_time time,
  why_text text,
  is_active bool default true,
  is_archived bool default false,
  streak_freeze_enabled bool default true,
  created_at timestamptz default now()
);
alter table public.habits enable row level security;
create policy "Users can manage own habits" on public.habits
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Completions
create table public.completions (
  id uuid primary key default uuid_generate_v4(),
  habit_id uuid references public.habits on delete cascade not null,
  user_id uuid references public.users on delete cascade not null,
  completed_at timestamptz default now(),
  value float,
  note text,
  is_freeze_used bool default false
);
alter table public.completions enable row level security;
create policy "Users can manage own completions" on public.completions
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Streaks
create table public.streaks (
  id uuid primary key default uuid_generate_v4(),
  habit_id uuid references public.habits on delete cascade unique not null,
  current_streak int default 0,
  best_streak int default 0,
  last_completed_date date,
  freeze_used_this_week bool default false,
  freeze_week_reset_date date,
  updated_at timestamptz default now()
);
alter table public.streaks enable row level security;
create policy "Users can manage own streaks" on public.streaks
  using (auth.uid() = (select user_id from public.habits where id = habit_id));

-- Indexes for performance
create index on public.completions (habit_id, completed_at);
create index on public.habits (user_id, is_active);
