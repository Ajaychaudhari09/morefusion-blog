begin;

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) between 1 and 180),
  description text not null,
  price_paise integer not null check (price_paise between 100 and 50000000),
  publish_at timestamptz
);

create table public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  object_name text unique not null,
  filename text not null
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  product_id uuid not null references public.products(id),
  amount integer not null check (amount > 0),
  payment_link_id text unique,
  payment_id text unique,
  status text not null default 'pending' check (status in ('pending','paid','refunded')),
  created_at timestamptz not null default now()
);
create index orders_owner_idx on public.orders(user_id, product_id, status);

create table public.comic_series (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) between 1 and 180),
  description text not null,
  genre text not null,
  cover_url text,
  publish_at timestamptz
);

create table public.comic_chapters (
  id uuid primary key default gen_random_uuid(),
  series_id uuid not null references public.comic_series(id),
  number integer not null check (number > 0),
  title text not null,
  required_product_id uuid references public.products(id),
  publish_at timestamptz,
  unique(series_id, number)
);

create table public.comic_pages (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.comic_chapters(id),
  position integer not null check (position > 0),
  object_name text unique not null,
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  unique (chapter_id, position)
);

create table public.reading_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id uuid not null references public.comic_chapters(id) on delete cascade,
  position integer not null check (position > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter_id)
);

create table public.newsletter_subscribers (
  email text primary key check (length(email) between 3 and 254),
  subscribed_at timestamptz not null default now()
);

create function public.owns_product(product uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.orders
      where user_id = (select auth.uid()) and product_id = product and status = 'paid'
  )
$$;
revoke all on function public.owns_product(uuid) from public;
grant execute on function public.owns_product(uuid) to anon, authenticated;

alter table public.orders enable row level security;
alter table public.products enable row level security;
alter table public.product_files enable row level security;
alter table public.comic_series enable row level security;
alter table public.comic_chapters enable row level security;
alter table public.comic_pages enable row level security;
alter table public.reading_progress enable row level security;
alter table public.newsletter_subscribers enable row level security;

revoke all on public.orders, public.products, public.product_files, public.comic_series,
  public.comic_chapters, public.comic_pages, public.reading_progress, public.newsletter_subscribers
  from anon, authenticated;
grant select on public.products, public.comic_series, public.comic_chapters, public.comic_pages to anon, authenticated;
grant select on public.orders, public.product_files, public.newsletter_subscribers to authenticated;
grant select, insert, update, delete on public.reading_progress to authenticated;
grant insert, update on public.products, public.product_files, public.comic_series, public.comic_chapters, public.comic_pages to authenticated;
grant select, insert, update on public.orders, public.newsletter_subscribers to service_role;

create policy "Read available products" on public.products for select to anon, authenticated
  using (publish_at <= now() or public.owns_product(id));
create policy "Read own orders" on public.orders for select to authenticated using (user_id = (select auth.uid()));
create policy "Read purchased files" on public.product_files for select to authenticated using (public.owns_product(product_id));
create policy "Read available series" on public.comic_series for select to anon, authenticated using (publish_at <= now());
create policy "Read released chapters" on public.comic_chapters for select to anon, authenticated
  using (publish_at <= now() and exists (select 1 from public.comic_series s where s.id = series_id and s.publish_at <= now()));
create policy "Read accessible comic pages" on public.comic_pages for select to anon, authenticated
  using (exists (
    select 1 from public.comic_chapters c join public.comic_series s on s.id = c.series_id
      where c.id = chapter_id and c.publish_at <= now() and s.publish_at <= now()
        and (c.required_product_id is null or public.owns_product(c.required_product_id))
  ));
create policy "Manage own reading progress" on public.reading_progress for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and exists (
    select 1 from public.comic_pages p where p.chapter_id = reading_progress.chapter_id and p.position = reading_progress.position
  ));
create policy "Studio reads subscribers" on public.newsletter_subscribers for select to authenticated
  using ((select public.is_studio_admin()));

create policy "Studio manages products" on public.products for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
create policy "Studio manages product files" on public.product_files for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
create policy "Studio manages series" on public.comic_series for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
create policy "Studio manages chapters" on public.comic_chapters for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
create policy "Studio manages pages" on public.comic_pages for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('products', 'products', false, 41943040, null),
  ('chapters', 'chapters', false, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
create policy "Studio uploads private files" on storage.objects for insert to authenticated
  with check (bucket_id in ('products','chapters') and (select public.is_studio_admin()));
create policy "Authorized private downloads" on storage.objects for select to anon, authenticated
  using (
    (bucket_id = 'products' and exists (select 1 from public.product_files f where f.object_name = name))
    or (bucket_id = 'chapters' and exists (select 1 from public.comic_pages p where p.object_name = name))
  );

commit;
