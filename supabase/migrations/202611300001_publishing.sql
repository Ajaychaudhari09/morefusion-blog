begin;

create table public.studio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.studio_admins enable row level security;
revoke all on public.studio_admins from anon, authenticated;

create function public.is_studio_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce((select auth.jwt()) ->> 'aal' = 'aal2', false)
    and exists (
      select 1 from public.studio_admins where user_id = (select auth.uid())
    )
$$;
revoke all on function public.is_studio_admin() from public;
grant execute on function public.is_studio_admin() to authenticated;

create table public.cms_posts (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(category) <= 80),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 180),
  title text not null check (length(trim(title)) between 1 and 180),
  excerpt text not null default '' check (length(excerpt) <= 500),
  body text not null check (length(trim(body)) between 1 and 250000),
  cover_url text check (length(cover_url) <= 2000),
  cover_alt text not null default '' check (length(cover_alt) <= 300),
  seo_title text not null default '' check (length(seo_title) <= 180),
  seo_description text not null default '' check (length(seo_description) <= 320),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  publish_at timestamptz,
  unique (category, slug)
);
create index cms_posts_publish_idx on public.cms_posts (publish_at desc) where publish_at is not null;

create table public.cms_revisions (
  id bigint generated always as identity primary key,
  post_id uuid not null references public.cms_posts(id),
  editor_id uuid references auth.users(id) on delete set null,
  saved_at timestamptz not null default now(),
  snapshot jsonb not null
);
create index cms_revisions_post_idx on public.cms_revisions(post_id, id desc);

create function public.snapshot_cms_post()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and (old.slug, old.category) is distinct from (new.slug, new.category) then
    raise exception 'The article URL is immutable';
  end if;
  new.updated_at := statement_timestamp();
  if tg_op = 'UPDATE' then
    insert into public.cms_revisions (post_id, editor_id, snapshot)
      values (old.id, auth.uid(), to_jsonb(old));
  end if;
  return new;
end
$$;
revoke all on function public.snapshot_cms_post() from public;
create trigger cms_snapshot before update on public.cms_posts
  for each row execute function public.snapshot_cms_post();

alter table public.cms_posts enable row level security;
alter table public.cms_revisions enable row level security;
revoke all on public.cms_posts, public.cms_revisions from anon, authenticated;
grant select on public.cms_posts to anon, authenticated;
grant insert, update on public.cms_posts to authenticated;
grant select on public.cms_revisions to authenticated;

create policy "Read published articles" on public.cms_posts for select to anon, authenticated
  using (publish_at <= now());
create policy "Studio reads all articles" on public.cms_posts for select to authenticated
  using ((select public.is_studio_admin()));
create policy "Studio creates articles" on public.cms_posts for insert to authenticated
  with check ((select public.is_studio_admin()));
create policy "Studio edits articles" on public.cms_posts for update to authenticated
  using ((select public.is_studio_admin())) with check ((select public.is_studio_admin()));
create policy "Studio reads revisions" on public.cms_revisions for select to authenticated
  using ((select public.is_studio_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('editorial', 'editorial', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
create policy "Studio uploads editorial images" on storage.objects for insert to authenticated
  with check (bucket_id = 'editorial' and (select public.is_studio_admin()));

commit;
