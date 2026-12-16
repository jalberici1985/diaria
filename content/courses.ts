// Contenido inicial de los cursos (sale del prototipo original, ya retirado del proyecto).
// Se sincroniza con la base en cada publicación (scripts/preparar-base.ts) y con `npm run db:seed`.

export const CATEGORIES = [
  "IA en Docencia y Contenidos",
  "Investigación Académica",
  "Gestión y Analítica",
  "Evaluación y Seguimiento",
  "Educación Virtual",
  "Educación en Salud",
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
  /** true: curso en preparación, oculto al público (el administrador lo ve en el campus). false: visible (lanzado). Sin el campo, se respeta lo que haya en la base. */
  borrador?: boolean;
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
      "Claude aplicado a la tarea docente: proyectos por materia, secuencias didácticas, materiales interactivos, rúbricas automáticas y asistentes de tutoría, siempre bajo el criterio del docente.",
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
      "Cuadernos por unidad con las fuentes propias de la materia. Sobre ese material cerrado se hacen consultas con citas verificables, guías de estudio, mapas mentales, cuestionarios y resúmenes en audio.",
    deliverable: "Cuaderno de trabajo curado de una unidad temática, con notas de síntesis, guía de estudio y resumen en audio.",
    rationale:
      "Gemini Notebook (ex NotebookLM) limita sus respuestas a las fuentes cargadas por el docente, lo que facilita el control de citas y la producción de material de estudio.",
    audience: "Docentes de nivel superior, coordinadores académicos y equipos de tutoría.",
    objective:
      "Armar cuadernos de trabajo acotados a bibliografía validada y producir con ellos guías de estudio, mapas mentales, cuestionarios y resúmenes en audio para los estudiantes.",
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
      "Las planillas de cursada convertidas en un tablero visual con indicadores de retención, aprobación y abandono temprano, para leer el estado de cada cohorte y tomar decisiones a tiempo.",
    deliverable: "Prototipo de tablero en Power BI con indicadores centrales para el seguimiento de cursadas y cohortes.",
    rationale:
      "Los registros académicos suelen dispersarse en planillas individuales. Power BI permite estructurar tableros para una lectura de conjunto.",
    audience: "Directores de carrera, coordinadores académicos y docentes con funciones de gestión.",
    objective:
      "Definir los indicadores de seguimiento académico de una carrera o materia y construir con Power BI un prototipo de tablero interactivo para compartir con el equipo de gestión.",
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
      "Elaboración de apuntes de clase, fichas de lectura y material didáctico propio para el dictado, con una búsqueda bibliográfica rigurosa y cada referencia verificada contra su fuente original.",
    deliverable: "Juego de apuntes y fichas de lectura de una unidad, con bibliografía sistematizada y verificada.",
    rationale:
      "Preparar clases exige material propio y fuentes controladas. Este curso ordena la búsqueda bibliográfica y la redacción de apuntes.",
    audience: "Docentes universitarios, tesistas y autores de materiales didácticos.",
    objective:
      "Sistematizar la bibliografía de una unidad y elaborar con IA apuntes, fichas de lectura y material didáctico para el dictado de clases, verificando cada fuente y cada cita.",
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
      "Diseño de evaluaciones formativas y sumativas, consignas basadas en casos, rúbricas con criterios observables y seguimiento del avance de cada estudiante, manteniendo siempre el criterio docente.",
    deliverable: "Instrumento de evaluación con rúbrica completa y esquema de seguimiento del avance de cada estudiante.",
    rationale:
      "La evaluación requiere consignas situadas y criterios explícitos frente a las herramientas digitales disponibles.",
    audience: "Docentes de todos los niveles, coordinadores de carrera y equipos docentes.",
    objective:
      "Diseñar instrumentos de evaluación formativa y sumativa con matrices de rúbrica y un esquema de seguimiento del desempeño que permita detectar dificultades e intervenir a tiempo.",
    modules: [
      ["Evaluación formativa", "Chequeos breves y detección temprana de dificultades."],
      ["Consignas sumativas basadas en casos", "Situaciones problema con fundamentación propia."],
      ["Matrices de rúbricas", "Criterios observables por nivel de logro."],
      ["Seguimiento del avance", "Esquema de registro y retroalimentación."],
    ],
  },
  {
    slug: "simulacion-clinica-salud",
    category: "Educación en Salud",
    title: "Simulación Clínica en la Formación en Salud",
    banner: "/banners/simulacion-clinica-salud.jpg",
    purpose:
      "Las bases y los estándares internacionales de la simulación clínica y cada una de sus etapas: diseño del escenario, prebriefing, conducción, debriefing estructurado y evaluación, con la IA como apoyo para preparar materiales.",
    deliverable: "Escenario de simulación completo, con guía de briefing y de debriefing.",
    rationale:
      "La simulación permite practicar sin riesgo para los pacientes, pero solo enseña cuando se diseña, se conduce y se analiza siguiendo estándares.",
    audience: "Docentes de carreras de salud, instructores de centros de simulación y equipos de formación en servicio.",
    objective:
      "Diseñar y planificar un escenario de simulación clínica fundamentado en la teoría y en los estándares internacionales, con su prebriefing, su debriefing y su evaluación.",
    modules: [
      ["Bases, estándares y referentes de la simulación clínica", "Aprendizaje experiencial, modalidades, realismo, estándares y referentes."],
      ["Diseño del escenario de simulación", "Objetivos, caso, progresión, roles y prueba piloto."],
      ["Prebriefing y desarrollo del escenario", "Contrato de ficción, seguridad psicológica y conducción."],
      ["Debriefing y evaluación", "Fases, PEARLS, buen juicio y evaluación del desempeño."],
    ],
    borrador: false,
  },
  {
    slug: "diseno-cursos-virtuales-ia",
    category: "Educación Virtual",
    title: "Diseño de Cursos Virtuales (Diseño Instruccional) con IA",
    banner: "/banners/diseno-cursos-virtuales-ia.jpg",
    purpose:
      "Diseño instruccional de punta a punta: el curso como proyecto, plataformas, objetivos, estrategias y recursos en línea, evaluación con devolución, accesibilidad y revisión de calidad, con apoyo de IA en cada etapa.",
    deliverable: "Unidad virtual completa, montada en Moodle o Google Classroom y revisada antes de abrirla.",
    rationale:
      "Un aula virtual que solo reúne archivos no sostiene el aprendizaje: la enseñanza en línea necesita un diseño explícito, accesible y revisado.",
    audience: "Docentes de todos los niveles, equipos de educación a distancia y coordinadores de carrera.",
    objective:
      "Diseñar y montar una unidad virtual con objetivos observables, actividades que generen interacción, evaluación con devolución y criterios de accesibilidad y calidad.",
    modules: [
      ["Proyecto, plataforma y objetivos del curso virtual", "Gestión del proyecto, plataformas, destinatarios y objetivos."],
      ["Secuencia y actividades en línea", "Estrategias, recursos, tipos de actividad y foros con consigna."],
      ["Evaluación y devolución en el aula virtual", "Instrumentos de evaluación en línea y cuestionarios que enseñan."],
      ["Accesibilidad, montaje y revisión de calidad", "Diseño universal, montaje del aula y prueba piloto."],
    ],
    borrador: false,
  },
  {
    slug: "tesis-trabajos-finales-ia",
    category: "Investigación Académica",
    title: "Armado y Redacción de Tesis y Trabajos Finales con Soporte de IA",
    banner: "/banners/tesis-trabajos-finales-ia.jpg",
    purpose:
      "Del tema al primer capítulo: tipos de tesis, pregunta con criterios FINER, estado del arte con matriz de antecedentes, diseño metodológico con sus cuidados éticos y escritura con voz propia, con la IA como copiloto.",
    deliverable: "Proyecto de tesis o trabajo final y borrador del primer capítulo, con declaración de uso de IA.",
    rationale:
      "Muchas tesis se demoran o se abandonan en el paso del tema al proyecto: un método claro y un uso íntegro de la IA ayudan a avanzar.",
    audience: "Tesistas de grado y posgrado, docentes que escriben su tesis y directores que acompañan trabajos finales.",
    objective:
      "Elaborar un proyecto de investigación coherente y el borrador de su primer capítulo, usando la IA como interlocutora y revisora con integridad académica.",
    modules: [
      ["Del tema al problema de investigación", "Tipos de tesis, criterios FINER, objetivos y la IA como copiloto."],
      ["Estado del arte y matriz de antecedentes", "Búsqueda registrada y escritura por ejes."],
      ["Diseño metodológico y ética de la investigación", "Enfoque, instrumentos y consentimiento informado."],
      ["Escritura del primer capítulo con integridad", "La IA como revisora y la declaración de uso."],
    ],
    borrador: false,
  },
];
