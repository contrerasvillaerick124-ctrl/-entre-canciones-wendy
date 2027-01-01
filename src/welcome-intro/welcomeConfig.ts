export const WI_STORAGE_KEY = 'wi-seen';

export const WI_PALETTE = {
  nightBlue: '#211D32',
  deepPurple: '#302842',
  lavender: '#89769E',
  lightLilac: '#C5B2D3',
  warmWhite: '#F5EDF0',
  softGold: '#D8BD91',
  moonPink: '#DCC5CE',
  lavenderGray: '#AAA0B8',
  nebulaBlue: '#55506F',
} as const;

export const WI_TIMINGS = {
  scene1AutoAdvanceMs: 5600,
  scene1StarWordsMs: 1800,
  scene5HoldMs: 3200,
  scene5FadeMs: 1200,
} as const;

export const WI_TEXT = {
  title: 'Wendy',
  subtitle: 'Hay pequeños detalles que hacen que un día sea diferente...',
  continue: 'Continuar',
  skip: 'Saltar',
  replay: 'Ver bienvenida de nuevo',
  postcardTitle: '¡Feliz Año Nuevo, Wendy!',
  postcardBody: [
    'Que este nuevo año llegue lleno de momentos bonitos, nuevas oportunidades, sonrisas inesperadas y razones para sentirte orgullosa de ti.',
    'Nunca olvides lo especial que eres y todo lo bonito que mereces.',
  ],
  question: '¿Te gustaría descubrir el pequeño regalo que preparé para ti?',
  questionHint: 'Es algo sencillo, pero está hecho con mucho cariño.',
  questionButton: 'Sí, quiero descubrirlo',
  finalTitle: 'Este pequeño universo es para ti.',
  finalBody: 'Espero que este año te regale muchísimas razones para sonreír.',
  finalSignature: 'Con mucho cariño',
  starWords: ['Sonríe', 'Brilla', 'Disfruta', 'Imagina'],
} as const;

export type IntroScene = 'awakening' | 'postcard' | 'question' | 'portal' | 'final' | 'done';