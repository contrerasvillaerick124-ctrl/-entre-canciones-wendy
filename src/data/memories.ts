/* ==========================================================================
   ENTRE CANCIONES, WENDY - Datos de recuerdos (CONTENIDO DE DEMOSTRACION)
   
   ATENCION: NO inventar fechas, fotografias ni recuerdos de Wendy.
   Este archivo contiene ejemplos claramente identificados como contenido
   de demostracion. El propietario debe REEMPLAZAR o AMPLIAR estas
   entradas con recuerdos reales de Wendy y sus propias fotografias.
   Las rutas de imagen deben apuntar a archivos en public/images/memories/.
   
   `destacado` permite marcar recuerdos relevantes sin depender de otros datos.
   ========================================================================== */

export interface Recuerdo {
  id: string;
  titulo: string;
  descripcion?: string;
  fecha?: string; /* opcional, formato ISO (YYYY-MM-DD) o legible */
  imagen: string; /* ruta obligatoria a la fotografia */
  alternativa?: string; /* texto alternativo para accesibilidad */
  anotacion?: string; /* pequena anotacion manuscrita */
  publicado: boolean;
}

/* Ejemplos de demostracion. REEMPLAZAR por recuerdos reales de Wendy. */
export const RECUERDOS: Recuerdo[] = [
  {
    id: 'recuerdo-demo-01',
    titulo: 'Primer amanecer',
    descripcion: 'Una manana tranquila juntos.',
    fecha: '2024-03-15',
    imagen: '/images/memories/recuerdo-01.jpg',
    alternativa: 'Foto de un amanecer con luz suave entre arboles',
    anotacion: 'Este dia empezo todo.',
    publicado: true,
  },
  {
    id: 'recuerdo-demo-02',
    titulo: 'Tarde de lluvia',
    descripcion: 'Escuchando la lluvia desde la ventana.',
    fecha: '2024-06-22',
    imagen: '/images/memories/recuerdo-02.jpg',
    alternativa: 'Gotas de lluvia en el cristal de una ventana',
    anotacion: 'Los mejores dias son los grises.',
    publicado: true,
  },
  {
    id: 'recuerdo-demo-03',
    titulo: 'Camino al mar',
    descripcion: 'Un paseo sin destino fijo.',
    fecha: '2024-08-10',
    imagen: '/images/memories/recuerdo-03.jpg',
    alternativa: 'Sendero de arena hacia el horizonte',
    anotacion: 'Aqui decidi quedarme.',
    publicado: true,
  },
  {
    id: 'recuerdo-demo-04',
    titulo: 'Noche de estrellas',
    descripcion: 'Contando estrellas en el jardin.',
    fecha: '2024-11-03',
    imagen: '/images/memories/recuerdo-04.jpg',
    alternativa: 'Cielo nocturno estrellado sobre un cesped',
    anotacion: 'Tu mano en la mia.',
    publicado: true,
  },
];

export const obtenerRecuerdoPorId = (id: string): Recuerdo | undefined =>
  RECUERDOS.find((r) => r.id === id);

export const obtenerRecuerdosPublicados = (): Recuerdo[] =>
  RECUERDOS.filter((r) => r.publicado);

export const obtenerRecuerdosConFecha = (): Recuerdo[] =>
  RECUERDOS.filter((r) => r.publicado && r.fecha)
    .sort((a, b) => (a.fecha ?? '').localeCompare(b.fecha ?? ''));