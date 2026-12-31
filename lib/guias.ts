import { precioVigente } from "./pricing";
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
  /** true: guía en preparación, oculta al público (el administrador la ve y la descarga en «Mis guías»). */
  borrador?: boolean;
};

export const GUIA_PRECIO_ARS = 12000;
export const GUIA_PRECIO_USD = 10;

/** Precio de una guía hoy (con la rebaja, si rige) y el de lista para tacharlo. */
export const precioGuia = () => precioVigente(GUIA_PRECIO_ARS, GUIA_PRECIO_USD, "guia");
/** Prefijo de las guías en el carrito (los cursos van con su slug solo) */
export const PREFIJO_GUIA = "guia:";

/** Todas las guías, también las que están en borrador. */
export const GUIAS_TODAS: Guia[] = [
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
    muestras: [],
    archivo: "guia-01-crea.pdf",
  },
  {
    slug: "tutores-virtuales-ia",
    numero: "02",
    titulo: "Diseño de tutores virtuales con IA",
    subtitulo: "Guía paso a paso para crear tutores que explican y tutores que guían con preguntas",
    descripcion:
      "Presenta los dos tipos de tutor virtual que se pueden armar con IA: el que explica y el que guía con preguntas. Muestra qué dice la investigación reciente, las seis piezas de sus instrucciones y siete pasos para diseñarlo, ponerle límites, probarlo con estudiantes simulados y compartirlo, con dos tutores completos listos para adaptar.",
    logros: [
      "Elegir el tipo de tutor según el propósito de tu clase.",
      "Escribir las instrucciones de un tutor con las seis piezas que necesita.",
      "Ponerle límites claros para que no haga la tarea por tus estudiantes.",
      "Probarlo con casos difíciles antes de compartirlo.",
    ],
    contenido: [
      "Aprender con un tutor virtual",
      "Dos tutores, una misma base",
      "Pasos 1 y 2: propósito y material",
      "Pasos 3 y 4: el tutor que explica y el que guía",
      "Pasos 5 a 7: límites, prueba y uso en clase",
      "Dos tutores listos para adaptar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 17,
    curso: { slug: "tutores-socraticos-ia", titulo: "Tutores Socráticos con IA para Enseñar a Pensar" },
    portada: "/guias/portada-02.jpg",
    muestras: [],
    archivo: "guia-02-tutores.pdf",
  },
  {
    slug: "recursos-interactivos-artefactos-claude",
    numero: "03",
    titulo: "Creación de recursos interactivos con artefactos de Claude",
    subtitulo: "Guía paso a paso para convertir tus contenidos en materiales interactivos",
    descripcion:
      "Explica qué son los artefactos de Claude y por qué los recursos interactivos ayudan a aprender. Presenta cinco decisiones para cualquier pedido y siete pasos para convertir un contenido propio en un cuestionario, una línea de tiempo, unas tarjetas o un simulador probado y compartido, sin programar.",
    logros: [
      "Elegir el recurso interactivo que conviene a tu propósito.",
      "Pedir un artefacto a partir de un contenido propio.",
      "Ajustar el diseño y el funcionamiento conversando.",
      "Probarlo como estudiante y compartirlo con una consigna.",
    ],
    contenido: [
      "Aprender haciendo algo con el contenido",
      "Cinco decisiones para cualquier recurso",
      "Pasos 1 a 3: elegir, preparar y pedir",
      "Pasos 4 y 5: revisar y ajustar conversando",
      "Pasos 6 y 7: probar y compartir",
      "Cuatro recursos listos para adaptar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 17,
    curso: { slug: "claude-docencia-investigacion", titulo: "Claude para Docencia e Investigación" },
    portada: "/guias/portada-03.jpg",
    muestras: [],
    archivo: "guia-03-artefactos.pdf",
  },
  {
    slug: "rubricas-analiticas-ia",
    numero: "04",
    titulo: "Diseño de rúbricas analíticas con IA",
    subtitulo: "Guía paso a paso para evaluar con criterios claros y niveles de desempeño",
    descripcion:
      "Recorre el armado de una rúbrica analítica: objetivo, criterios, niveles, descriptores observables y pesos. Muestra qué dice la investigación sobre su efecto en el aprendizaje, cómo usar la IA para redactar y revisar cada parte y cómo calibrarla con trabajos reales, con una rúbrica completa de ejemplo.",
    logros: [
      "Definir criterios distintos y niveles de desempeño.",
      "Redactar descriptores observables con ayuda de la IA.",
      "Calibrar la rúbrica con trabajos reales antes de usarla.",
      "Compartirla con tus estudiantes para que se autoevalúen.",
    ],
    contenido: [
      "Evaluar con criterios a la vista",
      "Las cinco partes de una rúbrica",
      "Pasos 1 a 4: objetivo, criterios, niveles y descriptores",
      "Paso 5: de los niveles a la nota",
      "Pasos 6 y 7: calibrar y compartir",
      "Una rúbrica completa y pedidos para copiar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 16,
    curso: { slug: "evaluacion-seguimiento-ia", titulo: "Evaluación y Seguimiento del Estudiante con IA" },
    portada: "/guias/portada-04.jpg",
    muestras: [],
    archivo: "guia-04-rubricas.pdf",
  },
  {
    slug: "gestion-bibliografica-ia",
    numero: "05",
    titulo: "Gestión bibliográfica con IA",
    subtitulo: "Guía paso a paso para buscar, organizar y citar fuentes académicas",
    descripcion:
      "Muestra qué dice la investigación sobre las referencias que inventan las herramientas de IA y cómo aprovecharlas sin caer en ese error. Recorre siete pasos para buscar en bases académicas, verificar cada referencia, organizarla en Zotero, fichar y citar en normas APA declarando el uso de la IA.",
    logros: [
      "Convertir un tema en una estrategia de búsqueda.",
      "Verificar que cada referencia exista y diga lo que se le atribuye.",
      "Organizar tu biblioteca y fichar las lecturas.",
      "Citar en normas APA y declarar el uso de la IA.",
    ],
    contenido: [
      "Citas que parecen reales",
      "De la pregunta a la referencia verificada",
      "Pasos 1 a 3: pregunta, conceptos y fuentes",
      "Paso 4: protocolo de verificación",
      "Pasos 5 a 7: organizar, fichar y citar",
      "Pedidos y formatos APA listos para usar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 14,
    curso: { slug: "redaccion-academica-ia", titulo: "IA para la Elaboración de Apuntes y la Gestión Bibliográfica" },
    portada: "/guias/portada-05.jpg",
    muestras: [],
    archivo: "guia-05-bibliografia.pdf",
  },
  {
    slug: "preguntas-investigacion-ia",
    numero: "06",
    titulo: "Formulación de preguntas de investigación con IA",
    subtitulo: "Guía paso a paso para plantear preguntas factibles con los criterios FINER",
    descripcion:
      "Parte de un tema amplio y llega a una pregunta de investigación precisa y factible. Recorre siete pasos para encontrar el problema, delimitar, formular, evaluar con los criterios FINER, alinear la pregunta con los objetivos y validarla, con la IA como interlocutora que pregunta y no decide.",
    logros: [
      "Pasar de un tema amplio a una pregunta precisa.",
      "Evaluar tu pregunta con los criterios FINER.",
      "Usar la IA para detectar problemas en cada versión.",
      "Alinear la pregunta con el objetivo general y los específicos.",
    ],
    contenido: [
      "La pregunta ordena todo",
      "Del tema a la pregunta",
      "Pasos 1 a 3: problema, delimitación y primera versión",
      "Paso 4: los criterios FINER",
      "Pasos 5 a 7: la IA como interlocutora, objetivos y validación",
      "Pedidos listos para adaptar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 14,
    curso: { slug: "tesis-trabajos-finales-ia", titulo: "Desarrollo de Tesis y Trabajos Finales con Soporte de IA" },
    portada: "/guias/portada-06.jpg",
    muestras: [],
    archivo: "guia-06-preguntas.pdf",
  },
  {
    slug: "recursos-multimedia-ia",
    numero: "07",
    titulo: "Producción de recursos multimedia con IA",
    subtitulo: "Guía paso a paso para crear audio, video e imágenes para tus clases",
    descripcion:
      "Recorre la producción de imágenes, audio y videos breves con herramientas de IA a partir de un método que sirve para cualquier formato. Muestra qué dice la investigación sobre aprender con video, cómo escribir para el oído y cómo revisar calidad, accesibilidad y derechos antes de publicar.",
    logros: [
      "Elegir el formato que conviene a tu propósito.",
      "Escribir el guion de un audio o un video breve.",
      "Producir imágenes, audio y video con herramientas de IA.",
      "Revisar calidad, accesibilidad y derechos antes de publicar.",
    ],
    contenido: [
      "Aprender con imagen y sonido",
      "Un método para cualquier formato",
      "Pasos 1 y 2: formato y guion",
      "Pasos 3 a 5: imágenes, audio y video",
      "Pasos 6 y 7: revisar y publicar",
      "Pedidos listos para adaptar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 15,
    curso: { slug: "herramientas-ia-video-audio-interactivos", titulo: "Herramientas de IA para la Producción de Video, Audio y Recursos Interactivos" },
    portada: "/guias/portada-07.jpg",
    muestras: [],
    archivo: "guia-07-multimedia.pdf",
  },
  {
    slug: "debriefing-simulacion-clinica",
    numero: "08",
    titulo: "Conducción del debriefing en simulación clínica",
    subtitulo: "Guía paso a paso para guiar la reflexión después de cada escenario",
    descripcion:
      "Presenta las cuatro fases del debriefing, el clima de seguridad que necesita y las estrategias de análisis, como la defensa e indagación. Recorre siete pasos con un caso de ejemplo y cierra con una guía de bolsillo de preguntas para cada momento.",
    logros: [
      "Planificar el debriefing desde el diseño del escenario.",
      "Crear el clima de seguridad antes de empezar.",
      "Conducir las cuatro fases con preguntas abiertas.",
      "Cerrar con aprendizajes concretos para la práctica.",
    ],
    contenido: [
      "Donde la experiencia se vuelve aprendizaje",
      "La conversación en cuatro fases",
      "Pasos 1 y 2: planificar y crear el clima",
      "Pasos 3 a 6: reacciones, descripción, análisis y resumen",
      "Paso 7: el facilitador también aprende",
      "Guía de bolsillo del debriefing",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 14,
    curso: { slug: "simulacion-clinica-salud", titulo: "Simulación Clínica en la Formación en Salud" },
    portada: "/guias/portada-08.jpg",
    muestras: [],
    archivo: "guia-08-debriefing.pdf",
  },
  {
    slug: "apoyos-tdah-tea-ia",
    numero: "09",
    titulo: "Elaboración de apoyos con IA para estudiantes con TDAH y TEA",
    subtitulo: "",
    descripcion:
      "Propone pasar de la pregunta por el diagnóstico a la pregunta por las barreras de la clase. Recorre siete pasos con un caso de ejemplo para armar una agenda visual, una historia social, consignas claras, apoyos para el entorno y la regulación y un plan de apoyos en una página, con seis pedidos a la IA listos para copiar.",
    logros: [
      "Mirar las barreras de la clase y no solo el diagnóstico.",
      "Armar una agenda visual y una historia social con pictogramas.",
      "Reescribir una consigna en pasos claros sin bajar la exigencia.",
      "Ordenar todo en un plan de apoyos de una página.",
    ],
    contenido: [
      "Del diagnóstico a las barreras",
      "Un ciclo de cinco momentos",
      "Pasos 1 a 3 sobre barreras, agenda visual e historia social",
      "Pasos 4 y 5 sobre consignas claras, entorno y regulación",
      "Pasos 6 y 7 sobre seguimiento, familia y plan de apoyos",
      "Seis pedidos para copiar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 15,
    curso: { slug: "tdah-tea-aula-ia", titulo: "TDAH y TEA en el Aula: Apoyos Diseñados con IA" },
    portada: "/guias/portada-09.jpg",
    muestras: [],
    archivo: "guia-09-apoyos.pdf",
  },
  {
    slug: "planificacion-evaluacion-dua-ia",
    numero: "10",
    titulo: "Planificación y evaluación inclusivas con DUA e IA",
    subtitulo: "",
    descripcion:
      "Explica qué es el Diseño Universal para el Aprendizaje y sus tres principios. Recorre siete pasos con una unidad de ejemplo, desde encontrar las barreras y escribir una meta firme hasta presentar el tema en varios formatos, armar un menú de opciones y evaluar con una rúbrica común y autoevaluación.",
    logros: [
      "Encontrar las barreras de una unidad con los tres principios del DUA.",
      "Escribir una meta firme que no dependa de un solo medio.",
      "Armar un menú de opciones con exigencia equivalente.",
      "Evaluar la meta y no las barreras, con una rúbrica común.",
    ],
    contenido: [
      "La barrera está en el diseño",
      "Siete pasos para una unidad",
      "Pasos 1 y 2 sobre barreras y meta firme",
      "Pasos 3 y 4 sobre varios formatos y menú de opciones",
      "Pasos 5 a 7 sobre evaluación, rúbrica común y autoevaluación",
      "Seis pedidos para copiar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 15,
    curso: { slug: "dua-diseno-universal-ia", titulo: "Diseño Universal para el Aprendizaje (DUA) con IA" },
    portada: "/guias/portada-10.jpg",
    muestras: [],
    archivo: "guia-10-dua.pdf",
  },
  {
    slug: "ecoe-diseno-organizacion-ia",
    numero: "11",
    titulo: "Diseño y organización de una ECOE con IA",
    subtitulo: "",
    descripcion:
      "Explica qué evalúa una Evaluación Clínica Objetiva Estructurada y por qué funciona. Recorre siete pasos con una rotación de ejemplo, desde la tabla de especificaciones, las estaciones y el guion del paciente estandarizado hasta las listas de cotejo, la organización del circuito, el punto de corte y la devolución.",
    logros: [
      "Planificar una ECOE con una tabla de especificaciones.",
      "Escribir estaciones con consigna, caso y guion del paciente estandarizado.",
      "Armar listas de cotejo y escalas globales que se puedan usar.",
      "Fijar el punto de corte con un método defendible y devolver los resultados.",
    ],
    contenido: [
      "Evaluar lo que se sabe hacer",
      "Siete pasos para una ECOE",
      "Pasos 1 a 3 sobre la tabla, las estaciones y el paciente estandarizado",
      "Pasos 4 y 5 sobre los instrumentos, los evaluadores y el circuito",
      "Pasos 6 y 7 sobre el punto de corte, la calidad y la devolución",
      "Seis pedidos para copiar",
      "Errores frecuentes, lista de control y referencias",
    ],
    paginas: 16,
    curso: { slug: "ecoe-evaluacion-clinica-ia", titulo: "Diseño de la Evaluación Clínica Objetiva Estructurada (ECOE) con IA" },
    portada: "/guias/portada-11.jpg",
    muestras: [],
    archivo: "guia-11-ecoe.pdf",
    borrador: true,
  },
];

/** Guías visibles al público (sin las que están en borrador). */
export const GUIAS: Guia[] = GUIAS_TODAS.filter((g) => !g.borrador);
export const guiaPorSlug = (slug: string) => GUIAS.find((g) => g.slug === slug) ?? null;
/** Incluye las guías en borrador: solo para las descargas del campus, que ya controlan la compra o el rol de administrador. */
export const guiaPorSlugTodas = (slug: string) => GUIAS_TODAS.find((g) => g.slug === slug) ?? null;
export const guiaDisponible = (g: Guia) => !!g.archivo;
/** Guía relacionada con un curso (para el combo y la oferta del carrito); solo guías a la venta. */
export const guiaDelCurso = (cursoSlug: string) => GUIAS.find((g) => g.curso.slug === cursoSlug && !!g.archivo) ?? null;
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
