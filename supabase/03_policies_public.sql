-- Lectura pública solo de filas publicadas
create policy "public_read_canciones"
  on canciones for select
  to anon, authenticated
  using (publicado = true);

create policy "public_read_cartas"
  on cartas for select
  to anon, authenticated
  using (publicado = true);

create policy "public_read_recuerdos"
  on recuerdos for select
  to anon, authenticated
  using (publicado = true);

create policy "public_read_carta_final"
  on carta_final for select
  to anon, authenticated
  using (publicado = true);