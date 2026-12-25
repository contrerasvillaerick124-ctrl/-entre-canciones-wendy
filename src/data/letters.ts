/* ==========================================================================
   ENTRE CANCIONES, WENDY - Datos de cartas (CONTENIDO DE DEMOSTRACION)
   
   ATENCION: Este archivo contiene ejemplos claramente identificados como
   contenido de demostracion. El propietario debe REEMPLAZAR o AMPLIAR estas
   entradas con cartas reales de Wendy. No inventar mensajes ni fechas.
   
   `songId` relaciona opcionalmente con una cancion de `songs.ts`.
   `publicada` controla si la carta aparece en la coleccion de sobres.
   ========================================================================== */

import type { Cancion } from './songs.ts';
import { obtenerCancionPorId } from './songs.ts';

export interface Carta {
  id: string;
  titulo: string;
  descripcion?: string;
  /* Contenido de la carta (escritura manuscrita simulada). */
  contenido: string;
  fecha?: string; /* opcional, formato ISO o legible */
  imagen?: string; /* opcional, ruta a foto o decoracion */
  songId?: string; /* opcional, cancion relacionada */
  publicada: boolean;
}

/* Ejemplo de demostracion. Reemplazar por contenido real de Wendy. */
export const CARTAS: Carta[] = [
  {
    id: 'carta-demo-01',
    titulo: 'Ejemplo de carta',
    descripcion: 'Una dedicatoria de ejemplo.',
    contenido:
      'Querida Wendy:\n\nEste es un mensaje de demostracion. Reemplaza este texto con una carta escrita personalmente.\n\nCon cariño.',
    fecha: undefined,
    imagen: undefined,
    songId: 'cancion-demo-01',
    publicada: true,
  },
];

export const obtenerCartaPorId = (id: string): Carta | undefined =>
  CARTAS.find((c) => c.id === id);

export const obtenerCartasPublicadas = (): Carta[] =>
  CARTAS.filter((c) => c.publicada);

export const obtenerCancionRelacionada = (
  carta: Carta
): Cancion | undefined => {
  if (!carta.songId) return undefined;
  return obtenerCancionPorId(carta.songId);
};
