-- Run this in Supabase Dashboard -> SQL Editor.
-- It creates public.payment_orders for the mock payment flow.

create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text not null default '',
  plan text not null check (plan in ('pro', 'team')),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('monthly', 'yearly')),
  amount_cents integer not null check (amount_cents >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'canceled', 'failed')),
  provider text not null default 'mock',
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.payment_orders enable row level security;

create index if not exists payment_orders_user_created_idx
on public.payment_orders (user_id, created_at desc);

create index if not exists payment_orders_status_created_idx
on public.payment_orders (status, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists payment_orders_set_updated_at on public.payment_orders;
create trigger payment_orders_set_updated_at
before update on public.payment_orders
for each row execute function public.set_updated_at();

drop policy if exists "payment orders self read" on public.payment_orders;
create policy "payment orders self read"
on public.payment_orders
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "payment orders self insert" on public.payment_orders;
create policy "payment orders self insert"
on public.payment_orders
for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "payment orders self update" on public.payment_orders;
create policy "payment orders self update"
on public.payment_orders
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "payment orders admin read" on public.payment_orders;
