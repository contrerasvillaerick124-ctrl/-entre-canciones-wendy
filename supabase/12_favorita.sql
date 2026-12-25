-- Fase 3: audio local + favorita + bucket público de audio (idempotente)
alter table canciones add column if not exists audio_url text;
alter table canciones add column if not exists favorita boolean not null default false;

insert into storage.buckets (id, name, public)
values ('audio', 'audio', true)
on conflict (id) do update set public = true;

-- Lectura pública
drop policy if exists "audio_read" on storage.objects;
create policy "audio_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'audio');

-- Escritura solo admin
drop policy if exists "audio_write" on storage.objects;
create policy "audio_write"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'audio' and es_admin());

drop policy if exists "audio_update" on storage.objects;
create policy "audio_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'audio' and es_admin());

drop policy if exists "audio_delete" on storage.objects;
create policy "audio_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'audio' and es_admin());
