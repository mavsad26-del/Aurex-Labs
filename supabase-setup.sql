-- AUREX LABS: Supabase schema
-- รันทั้งหมดใน Supabase > SQL Editor > New query > Run

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text default '',
  content text default '',
  image_url text default '',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  status text not null default 'In Development',
  category text default 'Game',
  image_url text default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.status_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  status text not null default 'In Progress',
  details text default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  alt_text text default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.team (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text default '',
  bio text default '',
  image_url text default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.news enable row level security;
alter table public.projects enable row level security;
alter table public.status_updates enable row level security;
alter table public.images enable row level security;
alter table public.team enable row level security;

-- ผู้ใช้ตรวจสอบสิทธิ์ของตัวเองได้เท่านั้น
drop policy if exists "Admins can read own admin record" on public.admin_users;
create policy "Admins can read own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- ข้อมูลที่เผยแพร่แล้วอ่านได้ทุกคน ผู้ดูแลจัดการได้
do $$
declare t text;
begin
  foreach t in array array['news','projects','status_updates','images','team'] loop
    execute format('drop policy if exists "Public can read published %1$s" on public.%1$I', t);
    execute format('create policy "Public can read published %1$s" on public.%1$I for select to anon, authenticated using (published = true)', t);
    execute format('drop policy if exists "Admins can manage %1$s" on public.%1$I', t);
    execute format(
      'create policy "Admins can manage %1$s" on public.%1$I for all to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))',
      t
    );
  end loop;
end $$;

-- Storage bucket สำหรับภาพเว็บไซต์ (public read)
insert into storage.buckets (id, name, public)
values ('aurex-images', 'aurex-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view Aurex images" on storage.objects;
create policy "Public can view Aurex images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'aurex-images');

drop policy if exists "Admins can upload Aurex images" on storage.objects;
create policy "Admins can upload Aurex images"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'aurex-images'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);

drop policy if exists "Admins can update Aurex images" on storage.objects;
create policy "Admins can update Aurex images"
on storage.objects for update to authenticated
using (
  bucket_id = 'aurex-images'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
)
with check (
  bucket_id = 'aurex-images'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);

drop policy if exists "Admins can delete Aurex images" on storage.objects;
create policy "Admins can delete Aurex images"
on storage.objects for delete to authenticated
using (
  bucket_id = 'aurex-images'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);
