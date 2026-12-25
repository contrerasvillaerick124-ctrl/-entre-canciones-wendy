/* ==========================================================================
   ENTRE CANCIONES, WENDY - Datos de canciones (CONTENIDO DE DEMOSTRACION)
   
   ATENCION: Este archivo contiene ejemplos claramente identificados como
   contenido de demostracion. El propietario debe REEMPLAZAR o AMPLIAR estas
   entradas con canciones reales de Wendy. No inventar canciones favoritas.
   
   Cada cancion usa un identificador estable. `letterId` relaciona opcionalmente
   con una carta de `letters.ts`. No crear dependencias que impidan reproducir
   la cancion de forma independiente.
   ========================================================================== */

export type ProveedorAudio = 'nativo' | 'spotify' | 'youtube';

export interface Cancion {
  id: string;
  titulo: string;
  artista: string;
  album?: string;
  /* URL de audio real o enlace al reproductor oficial (Spotify/YouTube). */
  url: string;
  proveedor: ProveedorAudio;
  /* Imagen de portada para la etiqueta central del vinilo. */
  portada?: string;
  /* Dedicacion personal (editable). */
  dedicatoria?: string;
  /* Identificador opcional de carta relacionada. */
  letterId?: string;
  publicada: boolean;
  duracion?: string; /* solo informativa, MM:SS */
}

/* Ejemplo de demostracion. Reemplazar por contenido real de Wendy. */
export const CANCIONES: Cancion[] = [
  {
    id: 'cancion-demo-01',
    titulo: 'Ejemplo de cancion',
    artista: 'Artista ejemplo',
    album: 'Album ejemplo',
    url: '#', /* Reemplazar por URL de audio real o enlace oficial */
    proveedor: 'nativo',
    portada: '/covers/demo-01.jpg',
    dedicatoria: 'Dedicacion de ejemplo para Wendy.',
    letterId: 'carta-demo-01',
    publicada: true,
  },
];

export const obtenerCancionPorId = (id: string): Cancion | undefined =>
  CANCIONES.find((c) => c.id === id);

export const obtenerCancionesPublicadas = (): Cancion[] =>
  CANCIONES.filter((c) => c.publicada);

export const obtenerCancionRelacionadaConCarta = (
  cartaId: string
): Cancion | undefined =>
  CANCIONES.find((c) => c.letterId === cartaId);
