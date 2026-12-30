begin;
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null check (length(email) between 3 and 254),
  message text not null check (length(trim(message)) between 1 and 5000),
  received_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant select on public.contact_messages to authenticated;
grant insert on public.contact_messages to service_role;
create policy "Studio reads contact messages" on public.contact_messages for select to authenticated
  using ((select public.is_studio_admin()));
create policy "Studio reads order history" on public.orders for select to authenticated
  using ((select public.is_studio_admin()));
commit;
