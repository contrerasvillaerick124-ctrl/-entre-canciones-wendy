-- Álbumes de recuerdos (idempotente)
-- Ejecutado en Supabase: tabla albumes + recuerdos.album_id (FK on delete set null).

create table if not exists albumes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  subtitulo text,
  portada_url text,
  orden int not null default 0,
  publicado boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table recuerdos
  add column if not exists album_id uuid references albumes(id) on delete set null;

create index if not exists idx_recuerdos_album_id on recuerdos(album_id);

drop trigger if exists trg_albumes_updated on albumes;
create trigger trg_albumes_updated
  before update on albumes
  for each row execute function set_updated_at();

alter table albumes enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on albumes to anon, authenticated;

-- Lectura pública solo de álbumes publicados
drop policy if exists "public_read_albumes" on albumes;
create policy "public_read_albumes"
  on albumes for select
  to anon, authenticated
  using (publicado = true);

-- Administración
drop policy if exists "admin_all_albumes" on albumes;
create policy "admin_all_albumes"
  on albumes for all
  to authenticated
  using (es_admin()) with check (es_admin());

-- Modo abierto temporal (revertir con 99_cerrar_admin.sql antes de publicar)
drop policy if exists tmp_open_albumes on albumes;
create policy tmp_open_albumes
  on albumes for all
  to anon
  using (true) with check (true);

drop policy if exists tmp_open_albumes_select on albumes;
create policy tmp_open_albumes_select
  on albumes for select
  to anon
  using (true);
