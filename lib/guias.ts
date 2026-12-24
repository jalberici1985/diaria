// Catálogo de las Guías DIARIA (sección Biblioteca). Son PDF de pago: el archivo base vive en contenido/guias
// (fuera de public, nunca se sirve directo) y se descarga desde el campus con los datos del comprador en cada página.

export type Guia = {
  slug: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  logros: string[];
  contenido: string[];
  paginas: number | null;
  /** Curso para profundizar (slug del catálogo) */
  curso: { slug: string; titulo: string };
  portada: string;
  muestras: string[];
  /** Archivo base en contenido/guias; sin archivo, la guía figura como «Próximamente» */
  archivo: string | null;
};

export const GUIA_PRECIO_ARS = 10000;
export const GUIA_PRECIO_USD = 6;
/** Prefijo de las guías en el carrito (los cursos van con su slug solo) */
export const PREFIJO_GUIA = "guia:";

export const GUIAS: Guia[] = [
  {
    slug: "pedidos-ia-metodo-crea",
    numero: "01",
    titulo: "Formulación de pedidos a la IA con el método CREA",
    subtitulo: "Guía paso a paso para obtener respuestas precisas en la tarea docente",
    descripcion:
      "Explica por qué un mismo pedido puede dar respuestas muy distintas y qué dice la investigación reciente sobre el uso de IA en el trabajo docente. Después presenta el método CREA (Contexto, Rol, Estructura y Acción) en siete pasos, con ejemplos del aula, doce pedidos listos para copiar y adaptar y una lista de control final.",
    logros: [
      "Entender por qué un mismo pedido puede dar respuestas muy distintas.",
      "Escribir pedidos completos con las cuatro partes del método CREA.",
      "Corregir una respuesta conversando, sin empezar de cero.",
      "Revisar lo que devuelve la IA antes de usarlo con tus estudiantes.",
    ],
    contenido: [
      "Por qué importa cómo pedimos",
      "CREA en una página",
      "Pasos 1 a 4: contexto, rol, estructura y acción",
      "Paso 5: el pedido completo, antes y después",
      "Paso 6: pedir cambios sin empezar de nuevo",
      "Paso 7: revisar antes de usar",
      "Biblioteca de doce pedidos para docentes",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 19,
    curso: { slug: "ia-desde-cero", titulo: "IA desde Cero: Primeros Pasos Prácticos" },
    portada: "/guias/portada-01.jpg",
    muestras: ["/guias/muestra-01-a.jpg", "/guias/muestra-01-b.jpg"],
    archivo: "guia-01-crea.pdf",
  },
  {
    slug: "tutores-virtuales-ia",
    numero: "02",
    titulo: "Diseño de tutores virtuales con IA",
    subtitulo: "Guía paso a paso para crear tutores que explican y tutores que guían con preguntas",
    descripcion:
      "Presenta los dos tipos de tutor virtual que se pueden armar con IA: el que explica y el que guía con preguntas. Muestra cuándo conviene cada uno, cómo escribir sus instrucciones, cómo ponerle límites y cómo probarlo antes de compartirlo con tus estudiantes.",
    logros: [
      "Elegir el tipo de tutor según el propósito de tu clase.",
      "Escribir las instrucciones de un tutor con límites claros.",
      "Probar el tutor con casos difíciles antes de compartirlo.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "tutores-socraticos-ia", titulo: "Tutores Socráticos con IA para Enseñar a Pensar" },
    portada: "/guias/portada-02.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "recursos-interactivos-artefactos-claude",
    numero: "03",
    titulo: "Creación de recursos interactivos con artefactos de Claude",
    subtitulo: "Guía paso a paso para convertir tus contenidos en materiales interactivos",
    descripcion:
      "Explica qué son los artefactos de Claude y cómo pedirlos para crear simuladores, cuestionarios, líneas de tiempo y otros recursos interactivos a partir de tus propios contenidos, sin programar.",
    logros: [
      "Pedir un recurso interactivo a partir de un contenido propio.",
      "Ajustar el diseño y el funcionamiento conversando.",
      "Compartir el recurso con tus estudiantes.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "claude-docencia-investigacion", titulo: "Claude para Docencia e Investigación" },
    portada: "/guias/portada-03.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "rubricas-analiticas-ia",
    numero: "04",
    titulo: "Diseño de rúbricas analíticas con IA",
    subtitulo: "Guía paso a paso para evaluar con criterios claros y niveles de desempeño",
    descripcion:
      "Recorre el armado de una rúbrica analítica: criterios, niveles de desempeño y descriptores observables. Muestra cómo usar la IA para redactar y revisar cada parte y cómo validar la rúbrica antes de aplicarla.",
    logros: [
      "Definir criterios y niveles de desempeño observables.",
      "Redactar descriptores claros con ayuda de la IA.",
      "Revisar la coherencia de la rúbrica antes de usarla.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "evaluacion-seguimiento-ia", titulo: "Evaluación y Seguimiento del Estudiante con IA" },
    portada: "/guias/portada-04.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "gestion-bibliografica-ia",
    numero: "05",
    titulo: "Gestión bibliográfica con IA",
    subtitulo: "Guía paso a paso para buscar, organizar y citar fuentes académicas",
    descripcion:
      "Muestra cómo buscar fuentes confiables con herramientas de IA, cómo verificar que existan, cómo organizarlas y cómo citarlas en normas APA sin caer en referencias inventadas.",
    logros: [
      "Buscar fuentes académicas con herramientas de IA.",
      "Verificar que cada referencia exista y diga lo que se le atribuye.",
      "Organizar y citar tus fuentes en normas APA.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "redaccion-academica-ia", titulo: "IA para la Elaboración de Apuntes y la Gestión Bibliográfica" },
    portada: "/guias/portada-05.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "preguntas-investigacion-ia",
    numero: "06",
    titulo: "Formulación de preguntas de investigación con IA",
    subtitulo: "Guía paso a paso para plantear preguntas factibles con los criterios FINER",
    descripcion:
      "Parte de un tema amplio y llega a una pregunta de investigación precisa y factible, usando los criterios FINER y la IA como interlocutora para revisar cada versión.",
    logros: [
      "Pasar de un tema amplio a una pregunta precisa.",
      "Evaluar tu pregunta con los criterios FINER.",
      "Usar la IA para detectar problemas en cada versión.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "tesis-trabajos-finales-ia", titulo: "Desarrollo de Tesis y Trabajos Finales con Soporte de IA" },
    portada: "/guias/portada-06.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "recursos-multimedia-ia",
    numero: "07",
    titulo: "Producción de recursos multimedia con IA",
    subtitulo: "Guía paso a paso para crear audio, video e imágenes para tus clases",
    descripcion:
      "Recorre la producción de podcasts, videos breves e imágenes con herramientas de IA: desde el guion hasta la publicación, con criterios de calidad y de uso responsable.",
    logros: [
      "Escribir el guion de un recurso multimedia.",
      "Producir audio, video e imágenes con herramientas de IA.",
      "Revisar calidad, accesibilidad y derechos antes de publicar.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "herramientas-ia-video-audio-interactivos", titulo: "Herramientas de IA para la Producción de Video, Audio y Recursos Interactivos" },
    portada: "/guias/portada-07.jpg",
    muestras: [],
    archivo: null,
  },
  {
    slug: "debriefing-simulacion-clinica",
    numero: "08",
    titulo: "Conducción del debriefing en simulación clínica",
    subtitulo: "Guía paso a paso para guiar la reflexión después de cada escenario",
    descripcion:
      "Presenta las fases del debriefing, el clima de seguridad que necesita y las preguntas que ayudan a reflexionar sobre lo ocurrido en el escenario, con guiones de ejemplo para cada momento.",
    logros: [
      "Preparar el clima de seguridad antes del escenario.",
      "Conducir las fases del debriefing con preguntas abiertas.",
      "Cerrar con aprendizajes concretos para la práctica.",
    ],
    contenido: [],
    paginas: null,
    curso: { slug: "simulacion-clinica-salud", titulo: "Simulación Clínica en la Formación en Salud" },
    portada: "/guias/portada-08.jpg",
    muestras: [],
    archivo: null,
  },
];

export const guiaPorSlug = (slug: string) => GUIAS.find((g) => g.slug === slug) ?? null;
export const guiaDisponible = (g: Guia) => !!g.archivo;
export const nombreGuia = (g: Guia) => `Guía N.º ${g.numero}: ${g.titulo}`;

/** Separa lo que hay en el carrito: cursos (slug solo) y guías disponibles (guia:slug). */
export function separarCarrito(claves: string[]) {
  const cursos: string[] = [];
  const guias: Guia[] = [];
  for (const k of claves) {
    if (k.startsWith(PREFIJO_GUIA)) {
      const g = guiaPorSlug(k.slice(PREFIJO_GUIA.length));
      if (g && guiaDisponible(g) && !guias.includes(g)) guias.push(g);
    } else cursos.push(k);
  }
  return { cursos, guias };
}
