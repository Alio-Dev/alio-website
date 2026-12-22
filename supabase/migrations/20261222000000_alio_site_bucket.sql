-- Media library moved to the public "alio-site" bucket (the old "alio" bucket is private, so its public
-- links never loaded). Run once in the Supabase SQL editor. Only Alio authorised users may write, under media/.
drop policy if exists alio_site_media_manage on storage.objects;
create policy alio_site_media_manage on storage.objects for all to authenticated
  using (bucket_id = 'alio-site' and name like 'media/%' and alio_is_authorized_viewer())
  with check (bucket_id = 'alio-site' and name like 'media/%' and alio_is_authorized_viewer());
