# ENTRE CANCIONES, WENDY — Checklist maestra de desarrollo

Estado: **FASE 6 completada** (carta final / sorpresa especial).  
Siguiente paso: **FASE 7 · Administración** (pendiente).

Marca cada tarea únicamente cuando esté implementada y comprobada.

---

## FASE 0 · Preparación
4/4 completado
- [x] Inspeccionar proyecto y archivos existentes
- [x] Verificar Node.js, npm y dependencias
- [x] Guardar referencias visuales (no hay en design/references/; se usa SVG provisional)
- [x] Definir arquitectura y estructura

## FASE 1 · Identidad visual
6/6 completado
- [x] Configurar paleta y tipografías (variables.css)
- [x] Crear estilos globales (global.css, animations.css)
- [x] Diseñar portada ilustrada de Wendy (SVG provisional, seccion Welcome)
- [x] Crear navegación principal (components/Navigation/Nav.tsx)
- [x] Implementar transición de entrada (components/Transition/EntranceTransition.tsx)
- [x] Verificar responsive y compilación (npm run build OK, lint OK)

## FASE 2 · Experiencia musical
6/6 completado
- [x] Diseñar tocadiscos y vinilo (VinylPlayer con SVG: base, plato, disco con surcos, etiqueta central, brazo)
- [x] Crear animación de rotación y brazo (CSS transform vinculada a estado real de audio; brazo reposo/reproduciendo)
- [x] Crear colección de canciones (seccion Music, datos de songs.ts, cada canción con portada/título/artista/dedicatoria/estado/acción)
- [x] Integrar fuente de audio real (useAudioPlayer con HTMLAudioElement para proveedor 'nativo')
- [x] Implementar controles funcionales (play/pause, volumen, barra de progreso, cambiar canción)
- [x] Crear reproductor persistente (comparte estado entre VinylPlayer y MusicPlayerBar inferior; no se desmonta al cambiar de sección)

## FASE 3 · Correspondencia
6/6 completado
- [x] Diseñar colección de sobres (LetterCollection, sobres rosa empolvado/marfil, tamaños variados)
- [x] Crear animación de apertura (LetterEnvelope, solapa rotación en X, hoja desplegada)
- [x] Crear visualización de cartas (LetterViewer, hoja marfil, título, fecha, contenido con saltos de párrafo, cierre)
- [x] Implementar cierre y regreso (btn-cerrar-carta, btn-cerrar-hoja, fondo-cerrar, Escape-ready)
- [x] Separar contenido editable (datos en src/data/letters.ts, IDs estables)
- [x] Probar en móvil (CSS responsive: colección vertical, sobres apilados, visor adaptable)

## FASE 4 · Integración musical
4/4 completado
- [x] Relacionar canciones y cartas mediante IDs (estructura de datos ya definida en songs.ts/letters.ts, IDs estables)
- [x] Abrir cartas desde canciones (botón "Leer su carta" en tocadiscos y en cada item de la colección musical)
- [x] Mostrar canciones relacionadas en cartas (referencia musical con portada, título, artista y botón "Escuchar esta canción")
- [x] Comprobar navegación independiente (canciones sin carta y cartas sin canción funcionan normalmente)

## FASE 5 · Recuerdos
4/4 completado
- [x] Crear galería fotográfica (MemoryAlbum con grid asimétrico, MemoryCard estilo Polaroid)
- [x] Implementar vista ampliada (MemoryViewer con imagen completa, navegación anterior/siguiente, teclado Escape)
- [x] Agregar anotaciones y fechas opcionales (titulo, descripcion, fecha, anotacion manuscrita en cada foto)
- [x] Optimizar imágenes (lazy loading, proporciones correctas, object-fit: cover/contain)

## FASE 6 · Carta final
4/4 completado
- [x] Diseñar sobre especial
- [x] Implementar animación
- [x] Agregar contenido personal editable
- [x] Verificar presentación

## FASE 7 · Administración
5/5 pendiente
- [x] S1 · Scaffold Supabase (instalar SDK, crear cliente singleton, tipos DB, .env.example, vercel.json)
- [x] S2 · Capa de datos y hooks (errores, API CRUD, hooks useAuth/useCanciones/useCartas/useRecuerdos/useCartaFinal/useUpload)
- [x] S3 · Autenticación y rutas admin (Magic Link, ProtectedRoute, Login, AdminLayout básico, Dashboard placeholder)
- [x] S4 · CRUD Canciones (AdminSidebar, AdminLayout con nested routes, Dashboard con stats, Canciones con tabla, modal form, ImageUploader, Toast, ConfirmDialog, ToggleSwitch, FormField, AdminTable, EmptyState, LoadingState)
- [x] S5 · CRUD Cartas (tabla, modal, asociación canción, published toggle)
- [x] S6 · CRUD Recuerdos (tabla, modal, upload bucket memories, orden, published toggle)
- [x] S7 · CRUD Carta Final (editor con preview, published toggle, singleton upsert)
- [ ] S8 · Conectar secciones públicas a Supabase (reemplazar data estática por hooks useCanciones/useCartas/useRecuerdos/useCartaFinal con incluirNoPublicados=false)
- [ ] S9 · Seguridad y pulido (RLS probado, Auth admin-only, Storage policies, error boundaries, accesibilidad, responsive admin)
- [ ] S10 · Deploy y configuración (Vercel env vars, Supabase project settings, dominio, tests E2E básicos)

## FASE 8 · Publicación
0/6 pendiente
- [ ] Subir proyecto a GitHub
- [ ] Configurar Vercel
- [ ] Configurar protección de contenido
- [ ] Probar URL publicada
- [ ] Verificar móvil y computadora
- [ ] Documentar mantenimiento y actualizaciones

---

### Notas de esta fase
- `src/hooks/useAudioPlayer.ts`: implementado con HTMLAudioElement real. Soporta proveedor 'nativo'. `esReproducible` indica si la canción tiene fuente válida (url no '#' y proveedor nativo). No hay autoplay. Errores de carga se capturan y muestran.
- `src/components/MusicPlayer/VinylPlayer.tsx`: tocadiscos SVG. Rotación via CSS `anim-girar-vinilo.activo` solo cuando estado === 'reproduciendo'. Brazo rotación reposo (-40deg) / reproduciendo (-8deg). Indicador de estado. No simula reproducción sin fuente válida.
- `src/components/MusicPlayer/MusicPlayerBar.tsx`: barra compacta inferior. Comparte el mismo estado que VinylPlayer (no es reproductor independiente). Portada, título, artista, play/pause, anterior/siguiente, volumen, barra de progreso.
- `src/sections/Music/Music.tsx`: sección Mi Música. Tocadiscos principal + colección de canciones desde songs.ts. Cada canción muestra portada (o placeholder), título, artista, dedicatoria, estado, botón play, y botón carta relacionada (deshabilitado visualmente hasta Fase 3).
- `src/App.tsx`: cableado del reproductor persistente. Renderiza Music cuando seccion === 'musica'. MusicPlayerBar siempre visible en la parte inferior.
- `src/styles/global.css`: añadidos estilos para sección música, VinylPlayer, MusicPlayerBar, responsive.
- Canción de demostración tiene url: '#', por lo que se muestra como "Contenido pendiente" y no es reproducible. Reemplazar por URL de audio real en songs.ts.
- Limitaciones: proveedores Spotify/YouTube definidos en la tipografía pero no implementados (requerirían API externa o uso del reproductor oficial).
- `npm run build` OK, `npx oxlint` OK.

### Notas Fase 3
- `src/components/Letters/LetterEnvelope.tsx`: sobre SVG con solapa animada (rotateX), hoja desplegada, estado cerrado/abierto, foco visible.
- `src/components/Letters/LetterViewer.tsx`: visor de carta a pantalla completa, hoja marfil, título, fecha, contenido con saltos de párrafo (white-space: pre-wrap), división floral sutil, anotación en Caveat corta, cierre.
- `src/components/Letters/LetterCollection.tsx`: colección de sobres desde letters.ts, IDs estables, solo publicados, tamaños variados (pequeno/mediano/grande) con desplazamientos editoriales, superposición de carta abierta.
- `src/sections/Letters/Letters.tsx`: sección Mis cartas, renderiza LetterCollection.
- `src/App.tsx`: renderiza Letters cuando seccion === 'cartas'; bloque reservado actualizado para excluir 'cartas'. Reproductor persistente sin desmontar.
- `src/components/Navigation/Nav.tsx`: ya contenía la entrada 'cartas' (sin cambios).
- `src/styles/global.css`: estilos para sección cartas, sobre, visor, responsive, reduced-motion.
- `design/references/` y `public/images/flowers/` vacías: no hay fotografías florales ni imágenes de sobres. Se usa composición tipográfica y CSS/SVG como recurso provisional claramente identificado.
- `npm run build` OK, `npx oxlint` OK.

### Notas Fase 4
- `src/App.tsx`: callbacks `manejarAbrirCartaDesdeMusica` (navega a 'cartas' y abre carta específica) y `manejarEscucharCancionDesdeCarta` (selecciona canción en reproductor y navega a 'musica'). Estado `cartaAAbriDesdeMusica` para auto-apertura.
- `src/sections/Music/Music.tsx`: prop `onAbrirCarta`, botón funcional "Leer su carta" en tocadiscos principal y botón carta (Mail) funcional en cada item de la colección. No muestra botones si no hay carta relacionada.
- `src/sections/Letters/Letters.tsx`: props `cartaInicialId`, `onCartaAbierta`, `onEscucharCancion`. Pasa a LetterCollection.
- `src/components/Letters/LetterCollection.tsx`: `cartaInicialId` abre automáticamente la carta al llegar desde música; `onEscucharCancion` pasado a LetterViewer.
- `src/components/Letters/LetterViewer.tsx`: referencia musical cuando `songId` existe (portada, título, artista), botón "Escuchar esta canción" que llama a `onEscucharCancion`. Estado "Contenido pendiente" si canción no tiene URL válida.
- `src/styles/global.css`: estilos para `.btn-ir-a-carta`, `.hoja-referencia-musical`, `.btn-escuchar-cancion` (incluye estado `.no-disponible`), responsive.
- Relación bidireccional `letterId` / `songId` respetada, opcional, sin dependencias rotas.
- Reproductor persistente no se desmonta: canción, estado, volumen y progreso conservados al navegar música ↔ cartas.
- `npm run build` OK, `npx oxlint` OK (warning advisory en useEffect LetterCollection, patrón legítimo de navegación).

### Notas Fase 5
- `src/data/memories.ts`: 4 recuerdos de demostración con IDs estables, campos opcionales (fecha, descripcion, anotacion), rutas a `/images/memories/`. Claramente identificados como contenido de demostración.
- `src/components/Memories/MemoryCard.tsx`: tarjeta estilo Polaroid (marco blanco, area imagen 1:1, caption con titulo/fecha/anotacion, clip decorativo). Rotación sutil variable por indice. Placeholder SVG cuando no hay imagen real.
- `src/components/Memories/MemoryViewer.tsx`: visor modal a pantalla completa con fondo semitransparente, imagen sin deformar (object-fit: contain), info (titulo, fecha, descripcion, anotacion), navegación lateral (anterior/siguiente), cierre por boton/fondo/Escape, foco visible.
- `src/components/Memories/MemoryAlbum.tsx`: colección con grid responsive (minmax 220px), rotaciones/traslaciones editoriales por item, linea temporal discreta con puntos clicables (solo items con fecha), estado vacío instructivo, integra MemoryViewer con navegación teclado (ArrowLeft/ArrowRight/Escape).
- `src/sections/Memories/Memories.tsx`: sección simple que renderiza MemoryAlbum.
- `src/App.tsx`: renderiza Memories cuando seccion === 'recuerdos'; reproductor persistente no se desmonta.
- `src/styles/global.css`: estilos para album, grid, cards Polaroid, visor, linea temporal, clip decorativo, responsive movil (stack vertical), reduced-motion.
- `public/images/memories/`: vacía — no hay fotos reales. Placeholders SVG usados en cards sin imagen. Documentado cómo agregar fotos reales.
- `npm run build` OK, `npx oxlint` OK (warnings advisory React Compiler en MemoryAlbum, useEffect en LetterCollection).

### Notas Fase 6
- `src/data/finalLetter.ts`: estructura de datos independiente para la carta final (`CartaFinal`) con campos: `titulo`, `subtitulo` opcional, `fecha` opcional, `contenido` (texto completo con saltos de párrafo), `despedida` opcional, `firma` opcional, `publicada` (control de visibilidad). Contenido de demostración claramente identificado como `CONTENIDO PENDIENTE DE PERSONALIZACIÓN` — el propietario debe reemplazarlo.
- `src/components/FinalLetter/FinalEnvelope.tsx`: sobre especial SVG con papel marfil cálido, sello de cera elaborado (anillos concéntricos, brillo), etiqueta "Para ti" en tipografía manuscrita, pista de interacción sutil animada. Animación de solapa idle (rotateX suave en bucle) respetando `prefers-reduced-motion`.
- `src/components/FinalLetter/FinalLetterViewer.tsx`: visor de carta final a pantalla completa con hoja de proporciones editoriales, márgenes generosos, tipografía Cormorant Garamond para títulos, DM Sans para cuerpo, Caveat para firma. Párrafos respetados (`white-space: pre-wrap`), divisores florales sutiles (❦), despedida alineada a la derecha, firma en tipografía manuscrita. Sin referencia musical (es el cierre, no una carta más).
- `src/components/FinalLetter/FinalLetterExperience.tsx`: orquesta la experiencia completa en 4 estados: `envelope` (sobre cerrado con invitación "Hay algo preparado para ti"), `opening` (transición), `letter` (carta completa), `farewell` (despedida visual con símbolo y botón "Volver al inicio"). Transiciones Framer Motion con `AnimatePresence`, respeta `prefers-reduced-motion` (duraciones 0.1s, sin transformaciones 3D). Dispara evento `final-letter-volver-inicio` al cerrar.
- `src/sections/FinalLetter/FinalLetter.tsx`: sección simple que renderiza `FinalLetterExperience` si la carta está publicada, o estado vacío instructivo si no.
- `src/App.tsx`: import y renderizado de `FinalLetter` cuando `seccion === 'carta-final'`; listener para evento `final-letter-volver-inicio` que navega a `inicio`; bloque reservado actualizado para excluir `carta-final`. Reproductor persistente sin desmontar.
- `src/styles/global.css`: estilos completos para `.seccion-final-letter`, `.final-envelope`, `.final-hoja-carta`, `.final-letter-viewer`, `.final-despedida-completa`, responsive móvil (stack vertical, tipografías adaptadas, anchos 100%), `prefers-reduced-motion` (transiciones instantáneas, sin animaciones 3D).
- Navegación: la entrada "Para ti" (icono ArrowRight) ya existía en `Nav.tsx` — se usa sin cambios. No hay condiciones de desbloqueo ni recorrido obligatorio; la sorpresa está accesible pero visualmente distinguible como cierre.
- `npm run build` OK, `npx oxlint` OK (sin nuevos warnings; los existentes son de fases anteriores: React Compiler memoization en MemoryAlbum, useEffect en LetterCollection).

### Notas Fase 7 S1–S4
- **S1 Scaffold Supabase**: instalado `@supabase/supabase-js` y `react-router-dom`. `src/lib/supabase.ts` singleton con flujo PKCE, `src/types/database.ts` tipos completos (`Cancion`, `Carta`, `Recuerdo`, `CartaFinal`, `AdminProfile`, `Database` interface), `.env.example` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, `vercel.json` rewrite SPA. Build + lint OK.
- **S2 Capa datos/hooks**: `src/lib/errors.ts` (`mapSupabaseError` mensajes español), `src/lib/api.ts` (CRUD completo canciones, cartas, recuerdos, carta final + storage upload), hooks: `useAuth` (Magic Link, sesión, admin check via `perfiles_admin` + `es_admin()`), `useCanciones`, `useCartas`, `useRecuerdos`, `useCartaFinal`, `useUpload`. Tipos compuestos `CancionConCarta`, `CartaConCancion`. Build + lint OK.
- **S3 Auth/Rutas admin**: `src/pages/admin/Login.tsx` (Magic Link flow, validación email, estados éxito/error, auto-redirect), `src/components/ProtectedRoute.tsx` (loading → /admin/login si no hay sesión o no es admin), `src/pages/admin/AdminLayout.tsx` (placeholder inicial), `src/main.tsx` (BrowserRouter), `src/App.tsx` (rutas /admin/* anidadas). Estilos admin en `global.css`. Build + lint OK.
- **S4 CRUD Canciones**: componentes admin en `src/components/admin/`: `Toast`, `ConfirmDialog`, `FormField` (Input, Textarea, Select, ToggleSwitch), `ImageUploader`, `EmptyState`, `LoadingState`, `AdminPageHeader`, `AdminTable`, `AdminSidebar`. Layout: `AdminSidebar`, `AdminLayout` (nested routes), `Dashboard` (stats + quick actions). Feature: `Canciones.tsx` (tabla + modal form, ImageUploader bucket `covers`, carta asociación, ToggleSwitch `publicado`, ConfirmDialog delete, Toast notificaciones). Actualizado `src/App.tsx` para usar `AdminLayout`. Estilos admin completos en `global.css`. Build + lint OK (solo warnings advisory).

### Notas Fase 7 S5
- **S5 CRUD Cartas**: `src/pages/admin/Cartas.tsx` (CRUD completo siguiendo patrón de Canciones). Reutiliza componentes admin existentes: `AdminPageHeader`, `AdminTable`, `FormField` (Input, Textarea, Select, ToggleSwitch), `ConfirmDialog`, `Toast`, `AdminSidebar` (via AdminLayout). Vista lista con columnas: Título, Subtítulo, Contenido (truncado a 60 chars), Canción asociada (select con "Título — Artista"), Publicado (ToggleSwitch), Orden, Acciones. Modal form con validación (título y contenido obligatorios), 8 filas para contenido, select de canciones usando `useCanciones({ incluirNoPublicados: true })`.
- **Relación bidireccional**: Schema usa dos FK separadas: `canciones.carta_id → cartas.id` y `cartas.cancion_id → canciones.id`. Decisión: **no sincronizar automáticamente** la asociación inversa. Desde Cartas se asigna `cancion_id`; desde Canciones se asigna `carta_id`. El admin gestiona ambas direcciones por separado si quiere vincularlas en ambos sentidos. Esto evita bucles y respeta la independencia semántica (una carta puede referenciar una canción sin que la canción necesariamente referencie esa carta, y viceversa).
- **Archivos creados**: `src/pages/admin/Cartas.tsx`
- **Archivos modificados**: `src/pages/admin/AdminLayout.tsx` (import + ruta `/admin/cartas`)
- **Build + lint**: OK (0 warnings nuevos, solo warnings preexistentes advisory).
- **NO tocado**: Canciones, Dashboard, secciones públicas, hooks, api, types, supabase client.

### Notas Fase 7 S6
- **S6 CRUD Recuerdos**: `src/pages/admin/Recuerdos.tsx` (CRUD completo siguiendo patrón de Canciones/Cartas). Reutiliza componentes admin: `AdminPageHeader`, `AdminTable`, `FormField` (Input, Textarea, ToggleSwitch), `ConfirmDialog`, `Toast`, `ImageUploader` (bucket `memories`), `AdminSidebar` (via AdminLayout).
- **Vista lista**: columnas: Imagen (miniatura 60x60), Caption (truncado 40 chars), Fecha (formato DD MMM YYYY via Intl.DateTimeFormat), Publicado (ToggleSwitch), Orden, Acciones. Orden: `orden ASC`, `fecha DESC`.
- **Modal form**: Imagen (ImageUploader, bucket `memories`, requerida — validación bloquea guardado sin imagen), Caption (textarea 3 filas, opcional), Fecha (input type="date", opcional), Publicado (ToggleSwitch), Orden (number).
- **Comportamiento**: create/update/remove con toast, refetch. Eliminar muestra confirmación explicando que **la imagen NO se borra de Storage** (solo el registro en la tabla). No se implementa borrado de archivo en Storage (requeriría policy adicional y es destructivo).
- **Validaciones**: imagen obligatoria, archivo >5MB rechazado, solo JPG/PNG/WebP permitidos.
- **Fecha**: formateada con `Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })` sin librerías externas.
- **Archivos creados**: `src/pages/admin/Recuerdos.tsx`
- **Archivos modificados**: `src/pages/admin/AdminLayout.tsx` (import + ruta `/admin/recuerdos`)
- **Build + lint**: OK (0 warnings nuevos, solo warnings preexistentes advisory).
- **NO tocado**: Canciones, Cartas, Dashboard, secciones públicas, hooks, api, types, supabase client.

### Notas Fase 7 S7
- **S7 CRUD Carta Final**: `src/pages/admin/CartaFinal.tsx` (editor singleton con preview en vivo). Reutiliza: `AdminPageHeader`, `LoadingState`, `EmptyState`, `FormField` (Input, Textarea, ToggleSwitch), `Toast`, `AdminSidebar` (via AdminLayout).
- **Interfaz**: dos pestañas (desktop: paneles lado a lado; móvil: tabs) — "Editar" (formulario) y "Previsualizar" (vista previa en vivo con estética pública).
- **Formulario**: Título (input, requerido), Contenido (textarea 12 filas, requerido, respeta saltos de línea), Publicado (ToggleSwitch). Botones: "Guardar cambios" (deshabilitado sin cambios o campos vacíos), "Descartar cambios".
- **Comportamiento**: usa `useCartaFinal().update` (upsert) para crear/actualizar la única fila. Al montar: carga data existente o muestra empty state "Crear carta final".
- **Dirty state**: detecta cambios comparando form vs data original. Indicador visual "Cambios sin guardar" en header. **beforeunload** warning al salir de la pestaña con cambios sin guardar (cubre cierre de pestaña y navegación externa; simple y estándar).
- **Preview**: renderiza título (Cormorant Garamond vía CSS) + párrafos con mismo spacing que público. Banner "Vista previa — esta carta aún no está publicada" si `publicado=false`. No replica animaciones complejas, solo layout de lectura.
- **Dashboard**: verificado — tarjeta "Carta final" muestra correctamente: "0 total / 0 publicadas" si no existe, "1 total / 1 publicadas" o "1 total / 0 publicadas" si existe.
- **Archivos creados**: `src/pages/admin/CartaFinal.tsx`
- **Archivos modificados**: `src/pages/admin/AdminLayout.tsx` (import + ruta `/admin/carta-final` real)
- **Build + lint**: OK (solo warnings advisory preexistentes + 2 nuevos advisory en useEffect de sincronización de estado, patrón consistente con el resto del código).
- **NO tocado**: Canciones, Cartas, Recuerdos, Dashboard, secciones públicas, hooks, api, types, supabase client.
