-- Buckets públicos (deben crearse también desde UI si este SQL falla)
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('memories', 'memories', true)
on conflict (id) do nothing;

-- Lectura pública
create policy "public_read_covers"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'covers');

create policy "public_read_memories"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'memories');

-- Escritura solo admin
create policy "admin_write_covers"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'covers' and es_admin());

create policy "admin_update_covers"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'covers' and es_admin());

create policy "admin_delete_covers"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'covers' and es_admin());

create policy "admin_write_memories"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'memories' and es_admin());

create policy "admin_update_memories"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'memories' and es_admin());

create policy "admin_delete_memories"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'memories' and es_admin());