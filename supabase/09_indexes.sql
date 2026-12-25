create index if not exists idx_canciones_publicado_orden on canciones(publicado, orden);
create index if not exists idx_cartas_publicado_orden on cartas(publicado, orden);
create index if not exists idx_recuerdos_publicado_orden on recuerdos(publicado, orden);
create index if not exists idx_canciones_carta_id on canciones(carta_id);
create index if not exists idx_cartas_cancion_id on cartas(cancion_id);