// Contenido inicial de los cursos (sale del prototipo original, ya retirado del proyecto).
// Se sincroniza con la base en cada publicación (scripts/preparar-base.ts) y con `npm run db:seed`.

export const CATEGORIES = [
  "Herramientas de IA",
  "Enseñanza, Evaluación y Gestión",
  "Investigación Académica",
  "Educación en Salud",
] as const;

/** Cursos con el cartel «NUEVO» en el carrusel y en las fichas de la portada. */
export const CURSOS_NUEVOS: string[] = ["ia-desde-cero", "tutores-socraticos-ia"];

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
  /** Precio propio del curso (si falta, rige DEFAULTS). Sirve, por ejemplo, para una compra de prueba. */
  priceArs?: number;
  priceUsd?: number;
};

export const DEFAULTS = {
  duration: "20 horas reloj",
  modality: "Autogestionado · En línea",
  priceArs: 25000,
  priceUsd: 15,
};

export const SEED_COURSES: SeedCourse[] = [
  {
    slug: "ia-desde-cero",
    category: "Herramientas de IA",
    title: "IA desde Cero: Primeros Pasos Prácticos",
    banner: "/banners/ia-desde-cero.jpg",
    purpose:
      "Para quien nunca usó una IA o la probó sin saber qué pedirle. Sin teoría: escribir, resumir, organizar, usarla desde el celular con la voz y la cámara, y hacerlo con criterio y con cuidado.",
    deliverable: "Tu kit personal de IA: pedidos probados para el día a día y tus reglas para usarla con cuidado.",
    rationale:
      "La IA ya está en el celular de todos, pero muchas personas no saben por dónde empezar o desconfían. Con práctica guiada se vuelve una ayuda cotidiana y segura.",
    audience: "Cualquier persona que quiera empezar a usar la inteligencia artificial en su vida diaria o en su trabajo, sin conocimientos previos.",
    objective:
      "Usar con confianza una herramienta de IA gratuita para resolver tareas cotidianas, revisando lo que responde y cuidando los datos personales.",
    modules: [
      ["Tu primera conversación con una IA", "Abrir la cuenta, la fórmula de tres partes y pedir cambios."],
      ["Escribir, resumir y organizar", "Mensajes y mails, corregir textos, resumir documentos y armar planes."],
      ["En el celular: voz, fotos y cámara", "Hablarle, preguntar con una foto, la cámara en vivo y crear imágenes."],
      ["Usarla con criterio y con cuidado", "Revisar datos, privacidad, estafas con voces falsas y tu kit personal."],
    ],
    borrador: false,
  },
  {
    slug: "tutores-socraticos-ia",
    category: "Enseñanza, Evaluación y Gestión",
    title: "Tutores Socráticos con IA para Enseñar a Pensar",
    banner: "/banners/tutores-socraticos-ia.jpg",
    purpose:
      "Asistentes que no dan la respuesta: preguntan, piden justificar y ofrecen pistas graduadas. Se arman en la herramienta que tenga tu institución, como Claude, Gemini, Gemini Notebook o Copilot, y se llevan al aula con su guía de uso.",
    deliverable: "Tutor socrático para un tema de tu materia, probado y con su guía de uso.",
    rationale:
      "Una IA que da la respuesta hace que el estudiante aprenda menos. Un tutor bien instruido sostiene el esfuerzo de pensar y muestra al docente dónde se traba cada estudiante.",
    audience: "Docentes de todos los niveles que quieren que sus estudiantes usen la IA para practicar y pensar, no para copiar.",
    objective:
      "Diseñar, construir y probar un tutor socrático con IA para un tema de la propia materia e integrarlo a una clase con su consigna y su guía de uso.",
    modules: [
      ["Un tutor que pregunta en lugar de responder", "Por qué ayuda a aprender, para qué temas conviene y la ficha del tutor."],
      ["Las instrucciones del tutor", "Las seis partes, las situaciones difíciles y dónde se guardan en cada herramienta."],
      ["Construir el tutor y ponerlo a prueba", "Compartirlo con un enlace y probarlo con cinco estudiantes simulados."],
      ["Llevar el tutor al aula", "Consigna, guía de uso, privacidad y mejora con las conversaciones."],
    ],
    borrador: false,
  },
  {
    slug: "claude-docencia-investigacion",
    category: "Herramientas de IA",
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
    category: "Herramientas de IA",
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
    category: "Enseñanza, Evaluación y Gestión",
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
    slug: "herramientas-ia-video-audio-interactivos",
    category: "Herramientas de IA",
    title: "Herramientas de IA para la Producción de Video, Audio y Recursos Interactivos",
    banner: "/banners/herramientas-ia-video-audio-interactivos.jpg",
    purpose:
      "Las mejores herramientas de IA para producir materiales de clase, un tipo de recurso por módulo: imágenes e infografías, audio con voz y música, video con avatares y actividades interactivas, con sus planes gratuitos y un paso a paso en cada una.",
    deliverable: "Kit de recursos para una clase: lámina, audio narrado, video corto y actividad interactiva.",
    rationale:
      "Hay herramientas nuevas cada mes y es fácil perderse probando: el curso las ordena por tipo de recurso y propone un método que sirve aunque cambien.",
    audience: "Docentes de todos los niveles que producen sus propios materiales para clases presenciales o virtuales.",
    objective:
      "Producir con IA los cuatro tipos de recurso de una clase, eligiendo la herramienta según el propósito y cuidando derechos, accesibilidad y calidad.",
    modules: [
      ["Imágenes, ilustraciones e infografías", "Gemini, ChatGPT, Ideogram, Napkin, Canva y Firefly."],
      ["Audio: narración, voces, podcasts y música", "ElevenLabs, voces de Gemini, NotebookLM, Suno y Audacity."],
      ["Video y avatares", "Veo, Kling, HeyGen, Synthesia, CapCut y Descript."],
      ["Recursos interactivos", "Artefactos de Claude, Canvas de Gemini, Genially y H5P."],
    ],
    borrador: false,
  },
  {
    slug: "evaluacion-seguimiento-ia",
    category: "Enseñanza, Evaluación y Gestión",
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
    slug: "diseno-cursos-virtuales-ia",
    category: "Enseñanza, Evaluación y Gestión",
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
    slug: "tesis-trabajos-finales-ia",
    category: "Investigación Académica",
    title: "Desarrollo de Tesis y Trabajos Finales con Soporte de IA",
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
    slug: "pacientes-virtuales-gamificacion-salud",
    category: "Educación en Salud",
    title: "Creación con IA de Pacientes Virtuales, Gamificación y Entornos Inmersivos en Salud",
    banner: "/banners/pacientes-virtuales-gamificacion-salud.jpg",
    purpose:
      "Crear con Claude y Claude Code los recursos de práctica que antes requerían programadores: juegos con historia y misiones, pacientes virtuales que conversan, simuladores y escenas de realidad virtual, sin saber programar.",
    deliverable: "Recurso de práctica clínica funcionando, con su guía de uso y su evaluación.",
    rationale:
      "Los simuladores comerciales son caros y poco adaptables: con IA, cada docente puede construir recursos a medida de su materia, probarlos y mejorarlos.",
    audience: "Docentes de carreras de salud, instructores de centros de simulación y equipos de formación en servicio. No hace falta saber programar.",
    objective:
      "Diseñar, construir y probar con Claude y Claude Code recursos de práctica clínica interactivos, con objetivos claros y contenido clínico revisado.",
    modules: [
      ["Gamificación y juegos serios en salud", "Viaje del héroe, misiones, recompensas y juego con artefactos de Claude."],
      ["Pacientes virtuales", "Ficha del caso, instrucciones del personaje y devolución final."],
      ["Simuladores y aplicaciones con Claude Code", "De la descripción en castellano a un simulador publicado."],
      ["Entornos inmersivos", "Realidad virtual, aumentada y 360° con escenas 3D en el navegador."],
    ],
    borrador: false,
  },
];
