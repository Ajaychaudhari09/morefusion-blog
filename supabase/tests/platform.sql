-- Run against an isolated Supabase database. Test rows are rolled back.
begin;

insert into auth.users (id) values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002');
insert into public.studio_admins values ('00000000-0000-0000-0000-000000000001');
insert into public.cms_posts (category, slug, title, body, publish_at) values
  ('news','visible','Visible','Visible body',now()),
  ('news','future','Future','Private body',now() + interval '1 day'),
  ('news','draft','Draft','Private body',null);
insert into public.products (id,slug,title,description,price_paise,publish_at)
values ('10000000-0000-0000-0000-000000000001','volume','Volume','Description',1000,now());
insert into public.product_files (product_id,object_name,filename)
values ('10000000-0000-0000-0000-000000000001','paid-file','volume.pdf');
insert into public.orders (id,user_id,product_id,amount)
values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001',1000);
insert into public.comic_series (id,slug,title,description,genre,publish_at)
values ('30000000-0000-0000-0000-000000000001','series','Series','Description','Fiction',now());
insert into public.comic_chapters (id,series_id,number,title,required_product_id,publish_at) values
  ('40000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001',1,'Free',null,now()),
  ('40000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000001',2,'Premium','10000000-0000-0000-0000-000000000001',now());
insert into public.comic_pages (chapter_id,position,object_name,width,height) values
  ('40000000-0000-0000-0000-000000000001',2,'free-2',200,300),
  ('40000000-0000-0000-0000-000000000001',1,'free-1',200,300),
  ('40000000-0000-0000-0000-000000000002',1,'premium-1',200,300);

insert into storage.objects (bucket_id,name) values
  ('products','paid-file'),('chapters','free-1'),('chapters','free-2'),('chapters','premium-1');

set local role anon;
do $$ begin
  if (select array_agg(slug) from public.cms_posts) is distinct from array['visible'] then
    raise exception 'Anonymous posts are incorrect';
  end if;
  if (select array_agg(object_name order by position) from public.comic_pages) is distinct from array['free-1','free-2'] then
    raise exception 'Anonymous comic access or page ordering is incorrect';
  end if;
  if (select array_agg(name order by name) from storage.objects
      where name in ('paid-file','free-1','free-2','premium-1')) is distinct from array['free-1','free-2'] then
    raise exception 'Anonymous storage access is incorrect';
  end if;
end $$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000001","aal":"aal1"}',true);
do $$ begin
  if public.is_studio_admin() then raise exception 'AAL1 was accepted'; end if;
  begin
    insert into public.cms_posts (category,slug,title,body) values ('news','blocked','Blocked','Blocked');
    raise exception 'AAL1 user wrote to CMS';
  exception when insufficient_privilege then null;
  end;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000001","aal":"aal2"}',true);
do $$ begin
  if not public.is_studio_admin() then raise exception 'AAL2 admin was denied'; end if;
  if (select count(*) from public.cms_posts) <> 3 then raise exception 'Admin cannot see drafts'; end if;
  update public.cms_posts set title = 'Updated' where slug = 'visible';
  if (select snapshot->>'title' from public.cms_revisions limit 1) is distinct from 'Visible' then
    raise exception 'Revision was not captured';
  end if;
end $$;

select set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000002","aal":"aal1"}',true);
do $$ begin
  if exists (select 1 from public.product_files) or exists (select 1 from public.comic_pages where object_name = 'premium-1') then
    raise exception 'Pending purchase grants access';
  end if;
end $$;
reset role;

update public.orders set status = 'paid', payment_id = 'test-payment'
where id = '20000000-0000-0000-0000-000000000001';
set local role authenticated;
do $$ begin
  if not exists (select 1 from public.product_files) or not exists (select 1 from public.comic_pages where object_name = 'premium-1') then
    raise exception 'Paid access was not granted';
  end if;
  if (select count(*) from storage.objects where name in ('paid-file','premium-1')) <> 2 then
    raise exception 'Paid access to private storage was not granted';
  end if;
end $$;
reset role;

update public.orders set status = 'refunded' where id = '20000000-0000-0000-0000-000000000001';
set local role authenticated;
do $$ begin
  if exists (select 1 from public.product_files) or exists (select 1 from public.comic_pages where object_name = 'premium-1') then
    raise exception 'Refunded access was retained';
  end if;
  if exists (select 1 from storage.objects where name in ('paid-file','premium-1')) then
    raise exception 'Refunded storage access was retained';
  end if;
end $$;
reset role;
rollback;
