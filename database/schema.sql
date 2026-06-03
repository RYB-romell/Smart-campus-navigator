create extension if not exists pgcrypto;

do $$
begin
  create type user_role as enum ('student', 'lecturer', 'admin');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type user_status as enum ('active', 'suspended');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type cancellation_status as enum ('pending', 'approved', 'rejected');
exception
  when duplicate_object then null;
end $$;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  password_hash text not null,
  role user_role not null default 'student',
  status user_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists venues (
  id uuid primary key default gen_random_uuid(),
  venue_id text unique,
  venue_name text not null unique,
  building_guess text,
  room_type_guess text,
  capacity integer,
  map_x numeric,
  map_y numeric,
  description text,
  venue_type text,
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  course_id text unique,
  course_code text not null unique,
  course_prefix text,
  course_level text,
  course_name text,
  faculty_school text,
  department text,
  program text,
  created_at timestamptz not null default now()
);

create table if not exists schedules (
  id uuid primary key default gen_random_uuid(),
  schedule_id text unique,
  faculty_school text,
  department text,
  program text,
  course_code text not null,
  course_prefix text,
  course_level text,
  day text not null,
  day_order integer,
  start_time time not null,
  end_time time not null,
  time_range text,
  venue_name text not null,
  lecturer_name text,
  academic_year text,
  semester text,
  pdf_page integer,
  printed_page integer,
  document_date date,
  created_at timestamptz not null default now()
);

create table if not exists cancellations (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid references schedules(id) on delete cascade,
  requested_by uuid references users(id) on delete set null,
  reason text,
  cancellation_date date,
  status cancellation_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  action text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_schedules_venue_day_time on schedules (venue_name, day, start_time, end_time);
create index if not exists idx_schedules_course_code on schedules (course_code);
create index if not exists idx_cancellations_schedule_status on cancellations (schedule_id, status);

insert into users (full_name, email, password_hash, role)
values
  ('System Admin', 'admin@ubnavigator.com', crypt('Admin@123', gen_salt('bf')), 'admin'),
  ('Seed Lecturer', 'lecturer@ubnavigator.com', crypt('Lecturer@123', gen_salt('bf')), 'lecturer')
on conflict (email) do nothing;
