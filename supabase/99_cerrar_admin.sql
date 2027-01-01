-- Revertir el modo abierto temporal del admin.
-- Ejecutar manualmente en el SQL Editor de Supabase ANTES de publicar.
-- No se ejecuta automáticamente.

revoke insert, update, delete on canciones, cartas, recuerdos, carta_final, albumes from anon;

drop policy if exists tmp_open_canciones on canciones;
drop policy if exists tmp_open_cartas on cartas;
drop policy if exists tmp_open_recuerdos on recuerdos;
drop policy if exists tmp_open_carta_final on carta_final;
drop policy if exists tmp_open_albumes on albumes;

drop policy if exists tmp_open_storage_insert on storage.objects;
drop policy if exists tmp_open_storage_update on storage.objects;
drop policy if exists tmp_open_storage_delete on storage.objects;

drop policy if exists tmp_open_canciones_select on canciones;
drop policy if exists tmp_open_cartas_select on cartas;
drop policy if exists tmp_open_recuerdos_select on recuerdos;
drop policy if exists tmp_open_carta_final_select on carta_final;
drop policy if exists tmp_open_albumes_select on albumes;

drop policy if exists tmp_open_poemas_select on cartas;
drop policy if exists tmp_open_poemas_insert on storage.objects;
drop policy if exists tmp_open_poemas_update on storage.objects;
drop policy if exists tmp_open_poemas_delete on storage.objects;