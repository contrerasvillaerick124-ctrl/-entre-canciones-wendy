/* ==========================================================================
   ENTRE CANCIONES, WENDY - Configuracion y ajustes de la app
   ========================================================================== */

export const APP = {
  nombre: 'ENTRE CANCIONES, WENDY',
  nombreCorto: 'Wendy',
  version: '0.1.0',
  descripcion: 'Un pequeno universo digital dedicado a Wendy: musica, correspondencia, fotografias y mensajes personales.',
  lang: 'es',
};

/* Rutas de recursos publicos (ajustar segun el despliegue) */
export const RUTAS = {
  imagenes: '/images',
  fondos: '/images/backgrounds',
  flores: '/images/flowers',
  recuerdos: '/images/memories',
  portadas: '/covers',
  texturas: '/textures',
  fuentes: '/fonts',
};

/* Puntos de ruptura para consultas de medios en JS (mirror de CSS) */
export const PUNTOS_ROTURA = {
  movil: '(max-width: 640px)',
  tablet: '(max-width: 1024px)',
  escritorio: '(min-width: 1025px)',
};

/* Configuracion del reproductor de audio (abstraccion) */
export const AUDIO = {
  proveedor: 'nativo', /* 'nativo' | 'spotify' | 'youtube' */
  autoReproduccion: false, /* Nunca iniciar audio automaticamente */
  volumenDefecto: 0.7,
  conservarEstado: true,
};

/* Texto de la portada */
export const PORTADA = {
  titulo: 'WENDY',
  subtitulo: 'Entre canciones',
  bienvenida: 'Un espacio tranquilo de musica, cartas y recuerdos.',
  botonEntrar: 'Entrar',
};

/* Texto de navegacion */
export const NAVEGACION = {
  inicio: 'Inicio',
  musica: 'Mi musica',
  cartas: 'Mis cartas',
  recuerdos: 'Nuestros recuerdos',
  cartaFinal: 'Para ti',
  entrar: 'Entrar',
};
