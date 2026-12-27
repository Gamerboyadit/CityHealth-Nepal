-- CityHealth Nepal database starter (Supabase / PostgreSQL)
-- Run only in a new Supabase project after reviewing the schema.
-- Do not store clinical records or sensitive medical documents in this starter.

create extension if not exists pgcrypto;

create table if not exists public.facilities (
  id text primary key,
  name text not null,
  address text not null,
  official_url text,
  phone_admin text,
  phone_help text,
  phone_emergency text,
  email text,
  verified_source text,
  participation_status text not null default 'information_only'
    check (participation_status in ('information_only','onboarding','active','suspended')),
  created_at timestamptz not null default now()
);

insert into public.facilities
(id,name,address,official_url,phone_admin,phone_help,phone_emergency,email,verified_source,participation_status)
values
('lph','Lumbini Provincial Hospital','Butwal, Rupandehi, Lumbini Province, Nepal',
 'https://lphospital.lumbini.gov.np/en/','071-532248','071-535201','071-534010',
 'lzhospital@gmail.com','https://lphospital.lumbini.gov.np/en/', 'information_only')
on conflict (id) do update set
 name=excluded.name,address=excluded.address,official_url=excluded.official_url,
 phone_admin=excluded.phone_admin,phone_help=excluded.phone_help,
 phone_emergency=excluded.phone_emergency,email=excluded.email,verified_source=excluded.verified_source;

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null default '',
 phone text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table if not exists public.complaints (
 id uuid primary key default gen_random_uuid(),
 patient_id uuid not null references auth.users(id) on delete cascade,
 facility_id text not null references public.facilities(id),
 category text not null,
 location text,
 description text not null check (char_length(description) between 10 and 2000),
 contact_preference text not null default 'Email',
 status text not null default 'submitted'
   check (status in ('submitted','under_review','in_progress','resolved','closed')),
 admin_response text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table if not exists public.appointments (
 id uuid primary key default gen_random_uuid(),
 patient_id uuid not null references auth.users(id) on delete cascade,
 facility_id text not null references public.facilities(id),
 department text not null,
 preferred_date date not null,
 preferred_time text,
 reason text,
 status text not null default 'requested'
   check (status in ('requested','under_review','accepted','declined','cancelled')),
 hospital_reference text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

-- Profile created automatically for a new authenticated user.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
 insert into public.profiles (id, full_name, phone)
 values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.raw_user_meta_data->>'phone')
 on conflict (id) do nothing;
 return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.facilities enable row level security;
alter table public.profiles enable row level security;
alter table public.complaints enable row level security;
alter table public.appointments enable row level security;

-- Public can read facility contact data. Only a trusted backend/admin should modify facilities.
drop policy if exists "Facilities are publicly readable" on public.facilities;
create policy "Facilities are publicly readable" on public.facilities for select using (true);

drop policy if exists "Patients read own profile" on public.profiles;
create policy "Patients read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "Patients insert own profile" on public.profiles;
create policy "Patients insert own profile" on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists "Patients update own profile" on public.profiles;
create policy "Patients update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "Patients read own complaints" on public.complaints;
create policy "Patients read own complaints" on public.complaints for select to authenticated using (patient_id = auth.uid());
drop policy if exists "Patients submit own complaints" on public.complaints;
create policy "Patients submit own complaints" on public.complaints for insert to authenticated with check (patient_id = auth.uid());
-- Deliberately no patient update/delete policy: submitted reports cannot be altered by the submitter.

drop policy if exists "Patients read own appointments" on public.appointments;
create policy "Patients read own appointments" on public.appointments for select to authenticated using (patient_id = auth.uid());
drop policy if exists "Patients request own appointments" on public.appointments;
create policy "Patients request own appointments" on public.appointments for insert to authenticated with check (patient_id = auth.uid());

grant select on public.facilities to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert on public.complaints to authenticated;
grant select, insert on public.appointments to authenticated;

-- IMPORTANT:
-- This starter intentionally has no hospital-admin role or admin policies.
-- Add a reviewed role/authorization model and separate staff accounts before live hospital operation.
-- Do not use the Supabase service_role key in browser code.
