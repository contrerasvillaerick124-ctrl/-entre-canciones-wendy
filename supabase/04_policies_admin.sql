-- Helper: ¿es admin?
create or replace function es_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from perfiles_admin
    where user_id = auth.uid()
  );
$$;

-- Canciones: admin CRUD
create policy "admin_all_canciones" on canciones
  for all to authenticated
  using (es_admin()) with check (es_admin());

-- Cartas
create policy "admin_all_cartas" on cartas
  for all to authenticated
  using (es_admin()) with check (es_admin());

-- Recuerdos
create policy "admin_all_recuerdos" on recuerdos
  for all to authenticated
  using (es_admin()) with check (es_admin());

-- Carta final
create policy "admin_all_carta_final" on carta_final
  for all to authenticated
  using (es_admin()) with check (es_admin());

-- Perfiles admin: cada admin puede leer su fila
create policy "admin_read_self_perfil" on perfiles_admin
  for select to authenticated
  using (user_id = auth.uid());