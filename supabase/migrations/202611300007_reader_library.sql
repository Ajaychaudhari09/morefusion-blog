begin;
create table public.comic_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  series_id uuid not null references public.comic_series(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, series_id)
);
alter table public.comic_bookmarks enable row level security;
revoke all on public.comic_bookmarks from anon, authenticated;
grant select, insert, delete on public.comic_bookmarks to authenticated;
create policy "Read own bookmarks" on public.comic_bookmarks for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Save own bookmarks" on public.comic_bookmarks for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (
    select 1 from public.comic_series s where s.id = series_id and s.publish_at <= now()
  ));
create policy "Remove own bookmarks" on public.comic_bookmarks for delete to authenticated
  using (user_id = (select auth.uid()));
commit;
