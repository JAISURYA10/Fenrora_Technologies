-- Fenrora Technologies database setup
-- Run this in Supabase SQL Editor. Then create an Auth user and add that user's UUID to public.admin_users.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_fenrora_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admin_users where user_id = auth.uid()); $$;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Software Development',
  summary text not null default '',
  description text not null default '',
  technologies text[] not null default '{}',
  image_url text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  category text not null default 'Other',
  project text not null default '',
  budget text not null default '',
  message text not null,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new','contacted','in_progress','completed','closed')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.enquiries enable row level security;

-- Only existing admins can inspect the admin allow-list.
drop policy if exists "Admins can read admin list" on public.admin_users;
create policy "Admins can read admin list" on public.admin_users for select to authenticated using (public.is_fenrora_admin());

-- Public visitors can read published projects; admins can manage all projects.
drop policy if exists "Anyone can read published projects" on public.projects;
create policy "Anyone can read published projects" on public.projects for select to anon, authenticated using (published = true or public.is_fenrora_admin());
drop policy if exists "Admins can insert projects" on public.projects;
create policy "Admins can insert projects" on public.projects for insert to authenticated with check (public.is_fenrora_admin());
drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects" on public.projects for update to authenticated using (public.is_fenrora_admin()) with check (public.is_fenrora_admin());
drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects" on public.projects for delete to authenticated using (public.is_fenrora_admin());

-- Anyone may submit an enquiry. Only admins can read or update them.
drop policy if exists "Visitors can submit enquiries" on public.enquiries;
create policy "Visitors can submit enquiries" on public.enquiries for insert to anon, authenticated with check (length(trim(name)) > 0 and length(trim(email)) > 3 and length(trim(message)) > 0);
drop policy if exists "Admins can read enquiries" on public.enquiries;
create policy "Admins can read enquiries" on public.enquiries for select to authenticated using (public.is_fenrora_admin());
drop policy if exists "Admins can update enquiries" on public.enquiries;
create policy "Admins can update enquiries" on public.enquiries for update to authenticated using (public.is_fenrora_admin()) with check (public.is_fenrora_admin());

-- Public image bucket. Uploads and deletes are restricted to authenticated admins.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images','project-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public can view project images" on storage.objects;
create policy "Public can view project images" on storage.objects for select to public using (bucket_id = 'project-images');
drop policy if exists "Admins can upload project images" on storage.objects;
create policy "Admins can upload project images" on storage.objects for insert to authenticated with check (bucket_id = 'project-images' and public.is_fenrora_admin());
drop policy if exists "Admins can update project images" on storage.objects;
create policy "Admins can update project images" on storage.objects for update to authenticated using (bucket_id = 'project-images' and public.is_fenrora_admin()) with check (bucket_id = 'project-images' and public.is_fenrora_admin());
drop policy if exists "Admins can delete project images" on storage.objects;
create policy "Admins can delete project images" on storage.objects for delete to authenticated using (bucket_id = 'project-images' and public.is_fenrora_admin());

-- After creating the admin user in Supabase Authentication, replace the UUID below and run:
-- insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');

-- Explicit table grants for the browser client (RLS still controls each row).
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select, update on public.enquiries to authenticated;
grant select on public.admin_users to authenticated;
