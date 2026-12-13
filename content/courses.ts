// Contenido inicial de los cursos (sale del prototipo original, ya retirado del proyecto).
// Se sincroniza con la base en cada publicación (scripts/preparar-base.ts) y con `npm run db:seed`.

export const CATEGORIES = [
  "IA en Docencia y Contenidos",
  "Investigación Académica",
  "Gestión y Analítica",
  "Evaluación y Seguimiento",
] as const;

export const ACCREDITATION =
  "Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).";

export type SeedCourse = {
  slug: string;
  category: (typeof CATEGORIES)[number];
  title: string;
  banner: string;
  purpose: string;
  deliverable: string;
  rationale: string;
  audience: string;
  objective: string;
  modules: [string, string][];
};

export const DEFAULTS = {
  duration: "20 horas reloj",
  modality: "Autogestionado · En línea",
  priceArs: 25000,
  priceUsd: 15,
};

export const SEED_COURSES: SeedCourse[] = [
  {
    slug: "claude-docencia-investigacion",
    category: "IA en Docencia y Contenidos",
    title: "Claude para Docencia e Investigación",
    banner: "/banners/claude-docencia-investigacion.jpg",
    purpose:
      "Un curso centrado en la tarea docente: proyectos por materia, secuencias didácticas, materiales interactivos, rúbricas automáticas con artefactos y asistentes de tutoría, siempre bajo criterio docente. Como complemento, el mismo método aplicado a la lectura de bibliografía para investigar.",
    deliverable: "Kit de planificación de una unidad: secuencia, material interactivo, rúbrica automática y asistente de tutoría probado.",
    rationale:
      "Las conversaciones aisladas con asistentes de IA producen resultados dispersos. Este curso organiza el trabajo en torno a la planificación, la evaluación y la tutoría de una asignatura concreta. La investigación aparece como una aplicación más de ese método, no como eje del curso.",
    audience: "Docentes de distintos niveles que quieran usar Claude en la planificación, los materiales, la evaluación y la tutoría de sus materias. También es útil para docentes que investigan.",
    objective:
      "Diseñar una unidad con Claude, crear materiales interactivos y rúbricas automáticas con artefactos y configurar un asistente de tutoría acotado al programa de la materia.",
    modules: [
      ["Diseño de secuencias didácticas", "Objetivos, actividades y tiempos de una unidad."],
      ["Materiales interactivos con artefactos", "Cuestionarios con devolución, simuladores de caso y exploradores de conceptos."],
      ["Rúbricas automáticas con artefactos", "Corrector docente y autoevaluación para estudiantes a partir de una rúbrica."],
      ["Asistentes de tutoría estructurada", "Instrucciones, fuentes y límites del asistente. El mismo criterio sirve para leer bibliografía al investigar."],
    ],
  },
  {
    slug: "gemini-notebook-educacion-superior",
    category: "IA en Docencia y Contenidos",
    title: "Gemini Notebook en Educación Superior",
    banner: "/banners/gemini-notebook-educacion-superior.jpg",
    purpose:
      "Cuadernos de trabajo por unidad, armados con las fuentes propias de la materia (bibliografía, programas y reglamentos). Sobre ese material cerrado se hacen consultas con citas verificables, notas de síntesis, guías de estudio, mapas mentales, tarjetas, cuestionarios y resúmenes en audio.",
    deliverable: "Cuaderno de trabajo curado de una unidad temática, con guía de estudio y resumen en audio.",
    rationale:
      "Gemini Notebook (ex NotebookLM) limita sus respuestas a las fuentes cargadas por el docente, lo que facilita el control de citas y la producción de material de estudio.",
    audience: "Docentes de nivel superior, coordinadores académicos y equipos de tutoría.",
    objective:
      "Armar cuadernos de trabajo acotados a bibliografía validada y producir con ellos guías de estudio, mapas mentales, cuestionarios y resúmenes en audio.",
    modules: [
      ["Curaduría de fuentes propias", "Selección y organización de documentos por unidad."],
      ["Síntesis cruzada de documentos", "Consultas con verificación de citas."],
      ["Guías de estudio", "Esquemas de lectura, mapas mentales, tarjetas y cuestionarios."],
      ["Resúmenes en audio", "Resúmenes en audio personalizados de una unidad."],
    ],
  },
  {
    slug: "indicadores-power-bi",
    category: "Gestión y Analítica",
    title: "Indicadores Académicos y Tableros de Control con Power BI",
    banner: "/banners/indicadores-power-bi.jpg",
    purpose:
      "Organización de planillas de cursada en un tablero visual con indicadores de retención, aprobación y abandono temprano.",
    deliverable: "Prototipo de tablero en Power BI con indicadores centrales para el seguimiento de cursadas.",
    rationale:
      "Los registros académicos suelen dispersarse en planillas individuales. Power BI permite estructurar tableros para una lectura de conjunto.",
    audience: "Directores de carrera, coordinadores académicos y docentes con funciones de gestión.",
    objective:
      "Definir indicadores de seguimiento académico y construir un prototipo de tablero interactivo.",
    modules: [
      ["Indicadores de gestión educativa", "Retención, aprobación, abandono temprano y rendimiento."],
      ["Ordenamiento de planillas", "Limpieza de registros con Power Query."],
      ["Tarjetas y gráficos", "Medidas, tarjetas y gráficos elegidos según la pregunta."],
      ["Prototipo de tablero", "Integración y presentación del tablero."],
    ],
  },
  {
    slug: "redaccion-academica-ia",
    category: "Investigación Académica",
    title: "IA para la Elaboración de Apuntes y la Gestión Bibliográfica",
    banner: "/banners/redaccion-academica-ia.jpg",
    purpose:
      "Elaboración de apuntes de clase, fichas de lectura y material didáctico propio para el dictado, con búsqueda y sistematización bibliográfica rigurosa.",
    deliverable: "Juego de apuntes y fichas de lectura de una unidad, con bibliografía sistematizada y verificada.",
    rationale:
      "Preparar clases exige material propio y fuentes controladas. Este curso ordena la búsqueda bibliográfica y la redacción de apuntes.",
    audience: "Docentes universitarios, tesistas y autores de materiales didácticos.",
    objective:
      "Sistematizar bibliografía y elaborar apuntes, fichas y material didáctico para el dictado de clases.",
    modules: [
      ["Búsqueda y sistematización bibliográfica", "Rastreo y organización de antecedentes."],
      ["Fichas de lectura", "Registro analítico de textos y citas."],
      ["Apuntes y material didáctico", "Redacción de materiales para el dictado."],
      ["Revisión y verificación de fuentes", "Control de referencias y autoría."],
    ],
  },
  {
    slug: "evaluacion-seguimiento-ia",
    category: "Evaluación y Seguimiento",
    title: "Evaluación y Seguimiento del Estudiante con IA",
    banner: "/banners/evaluacion-seguimiento-ia.jpg",
    purpose:
      "Diseño de evaluaciones formativas y sumativas, rúbricas y seguimiento del avance estudiantil, manteniendo el criterio docente.",
    deliverable: "Instrumento de evaluación con rúbrica completa y esquema de seguimiento del estudiante.",
    rationale:
      "La evaluación requiere consignas situadas y criterios explícitos frente a las herramientas digitales disponibles.",
    audience: "Docentes de todos los niveles, coordinadores de carrera y equipos docentes.",
    objective:
      "Diseñar instrumentos de evaluación formativa y sumativa con matrices de rúbrica y seguimiento del desempeño.",
    modules: [
      ["Evaluación formativa", "Chequeos breves y detección temprana de dificultades."],
      ["Consignas sumativas basadas en casos", "Situaciones problema con fundamentación propia."],
      ["Matrices de rúbricas", "Criterios observables por nivel de logro."],
      ["Seguimiento del avance", "Esquema de registro y retroalimentación."],
    ],
  },
];
