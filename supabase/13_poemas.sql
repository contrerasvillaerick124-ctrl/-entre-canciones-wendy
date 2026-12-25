-- Fase 5: poema como imagen en cartas (idempotente)
-- Columna imagen_url en cartas y contenido nullable
alter table cartas add column if not exists imagen_url text;
alter table cartas alter column contenido drop not null;

-- Bucket público de poemas
insert into storage.buckets (id, name, public)
values ('poemas', 'poemas', true)
on conflict (id) do update set public = true;

-- Lectura pública
drop policy if exists "poemas_read" on storage.objects;
create policy "poemas_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'poemas');

-- Escritura solo admin
drop policy if exists "poemas_write" on storage.objects;
create policy "poemas_write"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'poemas' and es_admin());

drop policy if exists "poemas_update" on storage.objects;
create policy "poemas_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'poemas' and es_admin());

drop policy if exists "poemas_delete" on storage.objects;
create policy "poemas_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'poemas' and es_admin());
