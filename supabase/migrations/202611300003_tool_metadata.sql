begin;
create table public.tool_metadata (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) between 1 and 180),
  short_description text not null check (length(trim(short_description)) between 1 and 320),
  featured boolean not null default false
);
alter table public.tool_metadata enable row level security;
revoke all on public.tool_metadata from anon, authenticated;
grant select on public.tool_metadata to anon, authenticated;
grant insert, update on public.tool_metadata to authenticated;
create policy "Tool metadata is public" on public.tool_metadata for select to anon, authenticated using (true);
create policy "Studio manages metadata" on public.tool_metadata for all to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
commit;
