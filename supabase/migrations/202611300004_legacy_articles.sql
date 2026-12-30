begin;
alter table public.cms_posts
  add column legacy boolean not null default false,
  add column tags text[] not null default '{}',
  add constraint legacy_articles_stay_published
    check (not legacy or publish_at is not null);
grant select, insert on public.cms_posts to service_role;
commit;
