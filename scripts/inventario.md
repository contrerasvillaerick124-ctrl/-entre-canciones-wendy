# Inventario — `C:\Users\jack\Downloads\wendy`

Generado por lectura de metadatos. **No** se copió, movió ni subió ningún archivo.
Solo se listan subcarpetas/archivos con extensión y tamaño.

## Resumen

| Tipo | Extensión | Cantidad | Tamaño total |
|------|-----------|----------|--------------|
| Audio (canciones) | .mp3 | 16 | ~117.6 MB |
| Video | .mp4 | 1 | ~2.9 MB |
| Imágenes | — | 0 | — |
| Textos | — | 0 | — |
| **Total** | | **17** | **~120.5 MB (~117.7 MB)** |

Estructura: todo está en la raíz de `wendy` (sin subcarpetas anidadas).

## Clasificación

### Audio (.mp3) — 16 archivos
Canciones de Pepe Aguilar, Siddhartha y Zoé (con variantes "Video Oficial",
"MTV Unplugged", "Letra", "Official Lyric Video" y bitrate 256kbps en el nombre).

### Video (.mp4) — 1 archivo
- `Julio Jaramillo Reminiscencias_720p.mp4` — video, no es canción para el sitio.

### Imágenes — 0
No se detectaron .jpg/.png/.webp/.gif.

### Textos — 0
No se detectaron .txt/.md/.pdf/.doc etc.

## Archivos (ruta relativa, extensión, tamaño KB)

| Ruta relativa | Ext | KB |
|---------------|-----|----|
| Julio Jaramillo Reminiscencias_720p.mp4 | .mp4 | 2900.8 |
| Pepe Aguilar - Directo Al Corazón (Visualizador Oficial)_256kbps.mp3 | .mp3 | 6271.9 |
| Pepe Aguilar - Me Estoy Acostumbrando A Ti_256kbps.mp3 | .mp3 | 7174.3 |
| Pepe Aguilar - Por Mujeres Como Tú (Video Oficial)_256kbps.mp3 | .mp3 | 8444.7 |
| Pepe Aguilar — Prometiste [Letra]_256kbps.mp3 | .mp3 | 6768.7 |
| Pepe Aguilar- Miedo (Letra)_256kbps.mp3 | .mp3 | 8647.9 |
| Siddhartha - 00_00 (Video Oficial)_256kbps.mp3 | .mp3 | 7123.4 |
| Siddhartha - Bacalar (Video Oficial)_256kbps.mp3 | .mp3 | 7797.8 |
| Siddhartha - Náufrago (Video Oficial)_256kbps.mp3 | .mp3 | 8408.4 |
| Siddhartha - Pedacito de Mi Corazón (Video Oficial)_256kbps.mp3 | .mp3 | 8620.8 |
| Siddhartha - Ser Parte (Video Oficial)_256kbps.mp3 | .mp3 | 8141.9 |
| Siddhartha - Únicos (Letra)_256kbps.mp3 | .mp3 | 7826.1 |
| Zoé - Arrullo De Estrellas (Official Video)_256kbps.mp3 | .mp3 | 7973 |
| Zoé - Labios Rotos (MTV Unplugged)_256kbps.mp3 | .mp3 | 8194.9 |
| Zoé - Luna (MTV Unplugged)_256kbps.mp3 | .mp3 | 9431.6 |
| Zoé - Soñé (MTV Unplugged)_256kbps.mp3 | .mp3 | 7269.2 |
| Zoé - Vía Láctea (Official Lyric Video)_256kbps.mp3 | .mp3 | 7643 |

## Notas para el importador

- `scripts/canciones.csv` prellena `titulo` y `artista` a partir del patrón
  `Artista - Título`, quitando etiquetas de tipo en paréntesis/corchetes
  (`(Video Oficial)`, `(Letra)`, `[Letra]`, etc.) y el sufijo `_256kbps`.
- Los títulos "00_00", "Miedo" y similares se conservan tal cual como en el
  archivo (no se inventan).
- **No** se rellenan enlaces, dedicatorias ni favoritas: quedan vacíos/false
  para que las completes. No hay audio alojado en el proyecto.
