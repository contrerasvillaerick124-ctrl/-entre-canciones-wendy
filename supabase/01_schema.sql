create extension if not exists "pgcrypto";

create table if not exists canciones (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  artista text not null,
  portada_url text,
  enlace_spotify text,
  enlace_youtube text,
  dedicatoria text,
  carta_id uuid,
  orden int not null default 0,
  publicado boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists cartas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  subtitulo text,
  contenido text not null,
  cancion_id uuid,
  orden int not null default 0,
  publicado boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists recuerdos (
  id uuid primary key default gen_random_uuid(),
  imagen_url text not null,
  caption text,
  fecha date,
  orden int not null default 0,
  publicado boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists carta_final (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  contenido text not null,
  publicado boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists perfiles_admin (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  nombre text not null,
  created_at timestamptz not null default now()
);

-- FKs bidireccionales canción ↔ carta
alter table canciones
  add constraint fk_canciones_carta
  foreign key (carta_id) references cartas(id) on delete set null;

alter table cartas
  add constraint fk_cartas_cancion
  foreign key (cancion_id) references canciones(id) on delete set null;