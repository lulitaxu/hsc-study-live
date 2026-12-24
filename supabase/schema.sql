create table if not exists public.materials(id uuid primary key default gen_random_uuid(),title text not null,url text not null,type text not null default 'material',note text default '',created_at timestamptz default now());
create table if not exists public.progress(device_id text primary key,progress jsonb not null,updated_at timestamptz default now());
alter table public.materials enable row level security;
alter table public.progress enable row level security;
