/* ==========================================================================
   ENTRE CANCIONES, WENDY - Carta final / sorpresa especial
   
   ATENCION: Este archivo contiene un MARCADOR claramente identificado como
   contenido de demostracion. El propietario debe REEMPLAZAR esta entrada
   con la carta real para Wendy. No inventar mensajes ni fechas.
   
   La estructura permite editar facilmente todos los campos.
   ========================================================================== */

export interface CartaFinal {
  id: string;
  titulo: string;
  subtitulo?: string;
  fecha?: string; /* opcional, formato ISO o legible */
  contenido: string; /* texto completo con saltos de parrafo respetados */
  despedida?: string; /* frase de cierre diferenciada */
  firma?: string; /* opcional, nombre o firma manuscrita */
  publicada: boolean; /* controla si la experiencia esta disponible */
}

/* MARCADOR DE DEMOSTRACION - REEMPLAZAR POR CONTENIDO REAL DE WENDY */
export const CARTA_FINAL: CartaFinal = {
  id: 'carta-final-01',
  titulo: 'Para ti',
  subtitulo: 'El último capítulo de este pequeño universo',
  fecha: undefined,
  contenido:
    '[CONTENIDO PENDIENTE DE PERSONALIZACIÓN]\n\n' +
    'Escribe aquí la carta final para Wendy.\n\n' +
    'Este texto será el cierre narrativo y emocional de toda la experiencia.\n\n' +
    'Respeta los saltos de párrafo para una lectura natural.\n\n' +
    'No incluyas corazones excesivos, partículas decorativas ni efectos brillantes.\n' +
    'La belleza está en la simplicidad y la sinceridad de las palabras.',
  despedida: 'Con todo mi cariño,',
  firma: 'Tu nombre',
  publicada: true,
};

export const obtenerCartaFinal = (): CartaFinal | undefined =>
  CARTA_FINAL.publicada ? CARTA_FINAL : undefined;

export const hayCartaFinalDisponible = (): boolean =>
  CARTA_FINAL.publicada;