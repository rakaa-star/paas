-- Supabase schema for the portfolio contact form.

create extension if not exists pgcrypto;

do $$
begin
  create type public.contact_message_status as enum ('new', 'in_review', 'replied', 'closed');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  service_interest text,
  budget_range text,
  status public.contact_message_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contact_messages_status_idx on public.contact_messages (status);
create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_contact_messages_updated_at on public.contact_messages;

create trigger set_contact_messages_updated_at
before update on public.contact_messages
for each row
execute function public.set_updated_at();

alter table public.contact_messages enable row level security;

drop policy if exists "Allow public insert to contact messages" on public.contact_messages;
create policy "Allow public insert to contact messages"
on public.contact_messages
for insert
to anon, authenticated
with check (true);

drop policy if exists "Allow authenticated read contact messages" on public.contact_messages;
create policy "Allow authenticated read contact messages"
on public.contact_messages
for select
to authenticated
using (true);

drop policy if exists "Allow authenticated update contact messages" on public.contact_messages;
create policy "Allow authenticated update contact messages"
on public.contact_messages
for update
to authenticated
using (true)
with check (true);

drop policy if exists "Allow authenticated delete contact messages" on public.contact_messages;
create policy "Allow authenticated delete contact messages"
on public.contact_messages
for delete
to authenticated
using (true);