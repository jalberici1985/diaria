// Enlaces de los videos y podcasts cargados desde el código (los pasa el director por el chat).
// Por curso y por número de módulo. Los archivos propios (/medios/..., en public/medios) ganan sobre los enlaces cargados en el campus.
// Cada enlace tiene que ser de YouTube, Vimeo, Google Drive, un archivo de audio o un archivo propio en public/medios (lo revisa npm test).
export const MEDIOS: Record<string, Record<number, string>> = {
  "claude-docencia-investigacion": {
    1: "/medios/claude-docencia-investigacion-m1.mp4",
    2: "/medios/claude-docencia-investigacion-m2.mp3",
    3: "/medios/claude-docencia-investigacion-m3.mp4",
    4: "/medios/claude-docencia-investigacion-m4.mp3",
  },
  "gemini-notebook-educacion-superior": {
    1: "/medios/gemini-notebook-educacion-superior-m1.mp4",
    2: "/medios/gemini-notebook-educacion-superior-m2.mp3",
    3: "/medios/gemini-notebook-educacion-superior-m3.mp4",
    4: "/medios/gemini-notebook-educacion-superior-m4.mp3",
  },
  "indicadores-power-bi": {
    1: "/medios/indicadores-power-bi-m1.mp4",
    2: "/medios/indicadores-power-bi-m2.mp3",
    3: "/medios/indicadores-power-bi-m3.mp4",
    4: "/medios/indicadores-power-bi-m4.mp3",
  },
  "redaccion-academica-ia": {
    1: "/medios/redaccion-academica-ia-m1.mp4",
    2: "/medios/redaccion-academica-ia-m2.mp3",
    3: "/medios/redaccion-academica-ia-m3.mp4",
    4: "/medios/redaccion-academica-ia-m4.mp3",
  },
};
