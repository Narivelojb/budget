-- Correction table budget_data : colle tout dans Supabase > SQL Editor > Run
create table if not exists public.budget_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.budget_data enable row level security;
drop policy if exists "budget_owner_all" on public.budget_data;
create policy "budget_owner_all" on public.budget_data
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant all on public.budget_data to authenticated;
