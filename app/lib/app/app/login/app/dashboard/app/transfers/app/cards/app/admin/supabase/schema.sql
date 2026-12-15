
create table public.accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references auth.users(id) on delete cascade,
  currency text not null default 'USD',
  balance numeric(14,2) not null default 2500.00,
  created_at timestamptz default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id),
  kind text not null check (kind in ('credit', 'debit')),
  amount numeric(14,2) not null check (amount > 0),
  currency text not null default 'USD',
  note text,
  created_at timestamptz default now()
);

alter table public.accounts enable row level security;
alter table public.transactions enable row level security;

create policy "Read own account"
on public.accounts
for select
to authenticated
using (user_id = auth.uid());

create policy "Read own transactions"
on public.transactions
for select
to authenticated
using (
  account_id in (
    select id from public.accounts
    where user_id = auth.uid()
  )
);

create or replace function public.create_demo_account()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.accounts(user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created_demo
after insert on auth.users
for each row
execute procedure public.create_demo_account();
