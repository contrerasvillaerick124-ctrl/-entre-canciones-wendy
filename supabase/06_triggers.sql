drop trigger if exists trg_canciones_updated on canciones;
create trigger trg_canciones_updated
  before update on canciones
  for each row execute function set_updated_at();

drop trigger if exists trg_cartas_updated on cartas;
create trigger trg_cartas_updated
  before update on cartas
  for each row execute function set_updated_at();

drop trigger if exists trg_recuerdos_updated on recuerdos;
create trigger trg_recuerdos_updated
  before update on recuerdos
  for each row execute function set_updated_at();

drop trigger if exists trg_carta_final_updated on carta_final;
create trigger trg_carta_final_updated
  before update on carta_final
  for each row execute function set_updated_at();