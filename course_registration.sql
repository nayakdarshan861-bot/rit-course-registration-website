-- Run this whole file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.course_registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  usn text not null check (usn = upper(usn) and usn ~ '^[1-4][A-Z]{2}[0-9]{2}[A-Z]{2,3}[0-9]{3}$'),
  email text not null check (email = lower(email) and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  mobile text not null check (mobile ~ '^[6-9][0-9]{9}$'),
  dob date not null check (dob < current_date),
  gender text not null check (gender in ('Male','Female','Other')),
  department text not null check (char_length(department) <= 60),
  year_of_study smallint not null check (year_of_study between 1 and 4),
  semester smallint not null check (semester between 1 and 8),
  course_id text not null check (char_length(course_id) <= 60),
  course_name text not null check (char_length(course_name) <= 100),
  course_mode text not null check (course_mode in ('Online','Offline')),
  preferred_batch text not null check (char_length(preferred_batch) <= 60),
  previous_knowledge text not null check (previous_knowledge in ('Beginner','Intermediate','Advanced')),
  address text not null check (char_length(address) <= 400),
  district text not null check (char_length(district) <= 80),
  state text not null check (char_length(state) <= 80),
  guardian_name text not null check (char_length(guardian_name) <= 100),
  guardian_contact text not null check (guardian_contact ~ '^[6-9][0-9]{9}$'),
  agreed boolean not null check (agreed = true),
  status text not null default 'Pending' check (status in ('Pending','Approved','Rejected')),
  created_at timestamptz not null default now(),
  constraint uq_usn_course unique (usn, course_id),
  constraint uq_email_course unique (email, course_id)
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 150),
  message text not null check (char_length(message) between 5 and 2000),
  created_at timestamptz not null default now()
);

-- Administrator allowlist: only emails listed here are admins.
create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;   -- no policies = nobody can read it directly

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));
$$;

-- Duplicate check without exposing any records. Returns 'USN', 'EMAIL' or 'NONE'.
create or replace function public.registration_exists(p_usn text, p_email text, p_course text) returns text
language sql stable security definer set search_path = public as $$
  select case
    when exists (select 1 from course_registrations where usn = upper(p_usn) and course_id = p_course) then 'USN'
    when exists (select 1 from course_registrations where email = lower(p_email) and course_id = p_course) then 'EMAIL'
    else 'NONE' end;
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.registration_exists(text,text,text) from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.registration_exists(text,text,text) to anon, authenticated;

alter table public.course_registrations enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "public can register" on public.course_registrations;
create policy "public can register" on public.course_registrations for insert to anon, authenticated
  with check (status = 'Pending' and agreed = true);
drop policy if exists "admin read" on public.course_registrations;
create policy "admin read" on public.course_registrations for select to authenticated using (public.is_admin());
drop policy if exists "admin update" on public.course_registrations;
create policy "admin update" on public.course_registrations for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete" on public.course_registrations;
create policy "admin delete" on public.course_registrations for delete to authenticated using (public.is_admin());

drop policy if exists "public can send message" on public.contact_messages;
create policy "public can send message" on public.contact_messages for insert to anon, authenticated with check (true);
drop policy if exists "admin read messages" on public.contact_messages;
create policy "admin read messages" on public.contact_messages for select to authenticated using (public.is_admin());

revoke all on public.course_registrations, public.contact_messages from anon, authenticated;
grant insert on public.course_registrations, public.contact_messages to anon, authenticated;
grant select, update, delete on public.course_registrations to authenticated;
grant select on public.contact_messages to authenticated;

-- AFTER creating your admin user in Authentication > Users, add the email here:
-- insert into public.admins (email) values ('your-admin@email.com');
