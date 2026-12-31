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
  "evaluacion-seguimiento-ia": {
    1: "/medios/evaluacion-seguimiento-ia-m1.mp4",
    2: "/medios/evaluacion-seguimiento-ia-m2.mp3",
    3: "/medios/evaluacion-seguimiento-ia-m3.mp4",
    4: "/medios/evaluacion-seguimiento-ia-m4.mp3",
  },
  "diseno-cursos-virtuales-ia": {
    1: "/medios/diseno-cursos-virtuales-ia-m1.mp4",
    2: "/medios/diseno-cursos-virtuales-ia-m2.mp3",
    3: "/medios/diseno-cursos-virtuales-ia-m3.mp4",
    4: "/medios/diseno-cursos-virtuales-ia-m4.mp3",
  },
  "tesis-trabajos-finales-ia": {
    1: "/medios/tesis-trabajos-finales-ia-m1.mp4",
    2: "/medios/tesis-trabajos-finales-ia-m2.mp3",
    3: "/medios/tesis-trabajos-finales-ia-m3.mp4",
    4: "/medios/tesis-trabajos-finales-ia-m4.mp3",
  },
  "simulacion-clinica-salud": {
    1: "/medios/simulacion-clinica-salud-m1.mp4",
    2: "/medios/simulacion-clinica-salud-m2.mp3",
    3: "/medios/simulacion-clinica-salud-m3.mp4",
    4: "/medios/simulacion-clinica-salud-m4.mp3",
  },
  "herramientas-ia-video-audio-interactivos": {
    1: "/medios/herramientas-ia-video-audio-interactivos-m1.mp4",
    2: "/medios/herramientas-ia-video-audio-interactivos-m2.mp3",
    3: "/medios/herramientas-ia-video-audio-interactivos-m3.mp4",
    4: "/medios/herramientas-ia-video-audio-interactivos-m4.mp3",
  },
  "pacientes-virtuales-gamificacion-salud": {
    1: "/medios/pacientes-virtuales-gamificacion-salud-m1.mp4",
    2: "/medios/pacientes-virtuales-gamificacion-salud-m2.mp3",
    3: "/medios/pacientes-virtuales-gamificacion-salud-m3.mp4",
    4: "/medios/pacientes-virtuales-gamificacion-salud-m4.mp3",
  },
  "tutores-socraticos-ia": {
    1: "/medios/tutores-socraticos-ia-m1.mp4",
    2: "/medios/tutores-socraticos-ia-m2.mp3",
    3: "/medios/tutores-socraticos-ia-m3.mp4",
    4: "/medios/tutores-socraticos-ia-m4.mp3",
  },
  "ia-desde-cero": {
    1: "/medios/ia-desde-cero-m1.mp4",
    2: "/medios/ia-desde-cero-m2.mp3",
    3: "/medios/ia-desde-cero-m3.mp4",
    4: "/medios/ia-desde-cero-m4.mp3",
  },
  "etica-ia-docencia": {
    1: "/medios/etica-ia-docencia-m1.mp4",
    2: "/medios/etica-ia-docencia-m2.mp3",
    3: "/medios/etica-ia-docencia-m3.mp4",
    4: "/medios/etica-ia-docencia-m4.mp3",
  },
  "tdah-tea-aula-ia": {
    1: "/medios/tdah-tea-aula-ia-m1.mp4",
    2: "/medios/tdah-tea-aula-ia-m2.mp3",
    3: "/medios/tdah-tea-aula-ia-m3.mp4",
    4: "/medios/tdah-tea-aula-ia-m4.mp3",
  },
  "dua-diseno-universal-ia": {
    1: "/medios/dua-diseno-universal-ia-m1.mp4",
    2: "/medios/dua-diseno-universal-ia-m2.mp3",
    3: "/medios/dua-diseno-universal-ia-m3.mp4",
    4: "/medios/dua-diseno-universal-ia-m4.mp3",
  },
  "brecha-digital-ia": {
    1: "/medios/brecha-digital-ia-m1.mp4",
    2: "/medios/brecha-digital-ia-m2.mp3",
    3: "/medios/brecha-digital-ia-m3.mp4",
    4: "/medios/brecha-digital-ia-m4.mp3",
  },
  "ecoe-evaluacion-clinica-ia": {
    1: "/medios/ecoe-evaluacion-clinica-ia-m1.mp4",
    2: "/medios/ecoe-evaluacion-clinica-ia-m2.mp3",
    3: "/medios/ecoe-evaluacion-clinica-ia-m3.mp4",
    4: "/medios/ecoe-evaluacion-clinica-ia-m4.mp3",
  },
  "educacion-salud-materiales-ia": {
    1: "/medios/educacion-salud-materiales-ia-m1.mp4",
    2: "/medios/educacion-salud-materiales-ia-m2.mp3",
    3: "/medios/educacion-salud-materiales-ia-m3.mp4",
    4: "/medios/educacion-salud-materiales-ia-m4.mp3",
  },
  "investigacion-educativa-basada-diseno-ia": {
    1: "/medios/investigacion-educativa-basada-diseno-ia-m1.mp4",
    2: "/medios/investigacion-educativa-basada-diseno-ia-m2.mp3",
    3: "/medios/investigacion-educativa-basada-diseno-ia-m3.mp4",
    4: "/medios/investigacion-educativa-basada-diseno-ia-m4.mp3",
  },
  "articulo-cientifico-trabajo-final-ia": {
    1: "/medios/articulo-cientifico-trabajo-final-ia-m1.mp4",
    2: "/medios/articulo-cientifico-trabajo-final-ia-m2.mp3",
    3: "/medios/articulo-cientifico-trabajo-final-ia-m3.mp4",
    4: "/medios/articulo-cientifico-trabajo-final-ia-m4.mp3",
  },
};
