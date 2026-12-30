begin;
grant select on public.product_files to anon;
create policy "Studio previews chapter images" on storage.objects for select to authenticated
  using (bucket_id = 'chapters' and (select public.is_studio_admin()));
commit;
