-- Run this in Supabase Dashboard -> SQL Editor.
-- It creates public.generations for AI copy generation history.

create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text not null,
  introduction text not null,
  target_user text not null,
  selling_points text[] not null default '{}',
  channels text[] not null default '{}',
  input_payload jsonb not null,
  output_payload jsonb,
  output_text text,
  status text not null default 'success' check (status in ('success', 'failed')),
  error_message text,
  created_at timestamptz not null default now()
);

alter table public.generations enable row level security;

create index if not exists generations_user_created_idx
on public.generations (user_id, created_at desc);

drop policy if exists "generations self read" on public.generations;
create policy "generations self read"
on public.generations
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "generations self insert" on public.generations;
create policy "generations self insert"
on public.generations
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "generations self delete" on public.generations;
create policy "generations self delete"
on public.generations
for delete
to authenticated
using (auth.uid() = user_id);
