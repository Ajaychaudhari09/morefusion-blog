begin;
alter table public.orders
  add column checkout_url text,
  add column expires_at timestamptz not null default (now() + interval '30 minutes'),
  drop constraint orders_status_check,
  add constraint orders_status_check check (status in ('pending','paid','refunded','expired'));
create unique index orders_one_pending_attempt_idx on public.orders(user_id, product_id) where status = 'pending';
commit;
