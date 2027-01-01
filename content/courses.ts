// Contenido inicial de los cursos (sale del prototipo original, ya retirado del proyecto).
// Se sincroniza con la base en cada publicación (scripts/preparar-base.ts) y con `npm run db:seed`.

export const CATEGORIES = [
  "Herramientas de IA",
  "Enseñanza, Evaluación y Gestión",
  "Investigación Académica",
  "Educación en Salud",
  "Inclusión y Ética",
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
  // Investigación Académica: Investigación Educativa Basada en Diseño y Del Trabajo Final al Artículo (en borrador desde el 30/12/2026).
  {
    slug: "investigacion-educativa-basada-diseno-ia",
    category: "Investigación Académica",
    title: "Investigación Educativa Basada en Diseño Asistida por IA",
    banner: "/banners/investigacion-educativa-basada-diseno-ia.jpg",
    purpose:
      "De un problema de enseñanza a un proyecto de investigación: pregunta investigable, estado de la cuestión, una propuesta que se prueba y se mejora en ciclos, instrumentos, ética y análisis de datos con la IA como asistente verificado.",
    deliverable: "Proyecto de investigación educativa basada en diseño, listo para presentar a una convocatoria o a un comité.",
    rationale:
      "Muchas mejoras de la enseñanza se prueban en el aula y nunca se documentan: este enfoque las convierte en investigación con resultados y principios que otros pueden usar.",
    audience: "Docentes de todos los niveles, equipos de investigación educativa, tesistas de posgrado en educación y equipos de gestión que impulsan innovaciones.",
    objective:
      "Diseñar un proyecto de investigación basada en diseño coherente, desde el problema hasta el plan de análisis, usando la IA como asistente con cada resultado verificado.",
    modules: [
      ["La investigación basada en diseño y el problema de investigación", "Rasgos del enfoque, pregunta investigable y matriz de antecedentes."],
      ["Diseñar la intervención y sus principios", "Conjeturas de diseño, principios provisorios y plan de ciclos."],
      ["Datos, instrumentos y ética", "Instrumentos para cada eslabón, triangulación y consentimiento."],
      ["Analizar, mejorar y comunicar", "Análisis temático, la IA como segundo codificador y cierre de ciclos."],
    ],
    borrador: false,
  },
  {
    slug: "articulo-cientifico-trabajo-final-ia",
    category: "Investigación Académica",
    title: "Del Trabajo Final al Artículo Científico con Ayuda de la IA",
    banner: "/banners/articulo-cientifico-trabajo-final-ia.jpg",
    purpose:
      "Convertir una tesis, un proyecto o una experiencia en un artículo: recortar el aporte, elegir una revista confiable, escribir cada sección como la esperan los evaluadores, declarar el uso de la IA, enviar y responder.",
    deliverable: "Artículo listo para enviar, con la revista elegida, la carta al editor y la declaración de uso de IA.",
    rationale:
      "Muchos trabajos valiosos quedan sin publicar porque el paso al artículo parece otro trabajo entero: con un método claro y un uso íntegro de la IA se vuelve un camino conocido.",
    audience: "Tesistas y graduados de grado y posgrado, docentes que investigan y equipos que quieren publicar sus experiencias.",
    objective:
      "Escribir un artículo a partir de un trabajo propio y prepararlo para su envío a una revista adecuada y confiable, con la autoría y la responsabilidad en manos de sus autores.",
    modules: [
      ["Del trabajo final al artículo", "El aporte, los tipos de artículo, la estructura IMRyD y la autoría."],
      ["Elegir la revista", "Alcance, indexación, catálogos de la región y revistas no confiables."],
      ["Escribir con IA sin perder la autoría", "Cada sección, el resumen y la declaración de uso de IA."],
      ["Enviar y responder a los evaluadores", "Carta al editor, decisiones y carta de respuesta."],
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
  // Educación en Salud: ECOE y Educación para la Salud (en borrador desde el 30/12/2026).
  {
    slug: "ecoe-evaluacion-clinica-ia",
    category: "Educación en Salud",
    title: "Diseño de la Evaluación Clínica Objetiva Estructurada (ECOE) con IA",
    banner: "/banners/ecoe-evaluacion-clinica-ia.jpg",
    purpose:
      "Planificar una ECOE de punta a punta: tabla de especificaciones, estaciones, casos para pacientes estandarizados, listas de cotejo y escalas globales, formación de evaluadores, logística del circuito y análisis de resultados, con la IA como apoyo.",
    deliverable: "Circuito de ECOE completo para una asignatura o rotación, con estaciones, guiones, rúbricas y plan de análisis.",
    rationale:
      "La ECOE es la forma más difundida de evaluar lo que un estudiante de salud sabe hacer, pero solo es justa cuando se planifica, se escribe y se analiza con criterio.",
    audience: "Docentes de carreras de salud, coordinadores de rotaciones y residencias y equipos de evaluación.",
    objective:
      "Diseñar un circuito de ECOE completo, desde la tabla de especificaciones hasta el punto de corte, con estaciones revisadas y evaluadores preparados.",
    modules: [
      ["Bases y planificación de la ECOE", "Pirámide de Miller, recomendaciones y tabla de especificaciones."],
      ["Diseño de estaciones y casos con IA", "Ficha de la estación, consigna, caso y guion del paciente estandarizado."],
      ["Instrumentos, evaluadores y logística", "Listas de cotejo, escalas globales, formación y organización del circuito."],
      ["Resultados y punto de corte", "Grupo límite, regresión límite, estándares conjuntivos y devolución."],
    ],
    borrador: false,
  },
  {
    slug: "educacion-salud-materiales-ia",
    category: "Educación en Salud",
    title: "Educación para la Salud: Materiales para Pacientes y Comunidad con IA",
    banner: "/banners/educacion-salud-materiales-ia.jpg",
    purpose:
      "Alfabetización en salud y comunicación clara: diagnóstico de la población, lenguaje claro y lectura fácil, folletos, videos e infografías para pacientes, técnica de enseñar y verificar y validación de los materiales con usuarios, con IA para producir y adaptar.",
    deliverable: "Kit de materiales de educación para la salud sobre un tema de la especialidad, validado con criterios de comprensión.",
    rationale:
      "Buena parte de lo que pasa después de una consulta depende de que el paciente haya entendido: los materiales claros y validados mejoran la comprensión y el cuidado.",
    audience: "Profesionales y docentes de salud, equipos de atención primaria, promotores y agentes sanitarios.",
    objective:
      "Producir con apoyo de la IA un kit de materiales de educación para la salud claro, exacto y validado con el público destinatario.",
    modules: [
      ["Alfabetización en salud y educación para la salud", "Conceptos de la OMS y diagnóstico de la población destinataria."],
      ["Comunicación clara y lectura fácil con IA", "Pautas de lenguaje claro, lectura fácil y simplificación verificada."],
      ["Producir materiales: folletos, infografías y videos", "Elección del formato, imágenes y evaluación con el PEMAT."],
      ["Enseñar, verificar y validar", "Técnica de enseñar y verificar y validación con usuarios."],
    ],
    borrador: false,
  },
  // Sección Inclusión y Ética (lanzada el 28/12/2026): al final del catálogo.
  {
    slug: "etica-ia-docencia",
    category: "Inclusión y Ética",
    title: "IA Responsable en la Docencia: Ética, Datos y Autoría",
    banner: "/banners/etica-ia-docencia.jpg",
    purpose:
      "Criterios y herramientas para usar la IA en la escuela sin poner en riesgo a los estudiantes: sesgos y errores, datos personales, autoría, evaluación honesta y un acuerdo de uso claro para tu materia.",
    deliverable: "Acuerdo de uso de IA para tu materia, con protocolo de datos y una evaluación rediseñada.",
    rationale:
      "La IA ya está en las aulas, con o sin permiso. Sin criterios claros aparecen datos expuestos, acusaciones injustas por detectores poco confiables y desigualdades nuevas. El docente necesita reglas simples, justas y explicables.",
    audience: "Docentes y equipos directivos de todos los niveles que usan o quieren usar IA con sus estudiantes.",
    objective:
      "Identificar los riesgos éticos de la IA en educación, proteger los datos de los estudiantes, rediseñar la evaluación para una autoría honesta y acordar con el grupo las reglas de uso de la IA en la materia.",
    modules: [
      ["Riesgos y principios de la IA en educación", "Errores, sesgos y desigualdad, y los principios de UNESCO y de Argentina."],
      ["Los datos de tus estudiantes", "Datos sensibles, anonimización y la configuración de privacidad de cada herramienta."],
      ["Autoría, integridad y evaluación honesta", "Por qué fallan los detectores, la escala de uso de IA y la declaración de uso."],
      ["El acuerdo de uso de IA de tu materia", "Las ocho partes del acuerdo, la equidad y qué hacer cuando hay problemas."],
    ],
    borrador: false,
  },
  {
    slug: "tdah-tea-aula-ia",
    category: "Inclusión y Ética",
    title: "TDAH y TEA en el Aula: Apoyos Diseñados con IA",
    banner: "/banners/tdah-tea-aula-ia.jpg",
    purpose:
      "Estrategias con respaldo de la investigación para estudiantes con TDAH o dentro del espectro autista, y la IA como aliada del docente para producir en minutos agendas visuales, historias sociales, consignas claras y tarjetas de autorregulación.",
    deliverable: "Plan de apoyos para un caso de tu aula, con cinco materiales listos y revisados.",
    rationale:
      "Lo que más ayuda a estos estudiantes es una clase que anticipa, ordena y da consignas claras. Preparar esos materiales lleva tiempo y la IA lo acorta, siempre con datos anonimizados y con el criterio del docente y del equipo.",
    audience: "Docentes de todos los niveles, equipos de orientación y acompañantes que trabajan con estudiantes con TDAH o TEA.",
    objective:
      "Reconocer las barreras de la clase para estudiantes con TDAH o TEA, aplicar estrategias con evidencia y producir con IA los materiales de un plan de apoyos con seguimiento y trabajo con la familia.",
    modules: [
      ["Comprender el TDAH y el TEA en el aula", "Cómo se presentan, la mirada de las barreras y qué le toca al docente."],
      ["Anticipar y estructurar", "Agendas visuales con pictogramas, historias sociales y aviso de cambios."],
      ["Consignas y materiales que bajan la carga", "Tareas en pasos, lenguaje claro, estructura visual y opciones."],
      ["Entorno, regulación y trabajo en equipo", "Entorno sensorial, autorregulación, familias y el plan de apoyos."],
    ],
    borrador: false,
  },
  {
    slug: "dua-diseno-universal-ia",
    category: "Inclusión y Ética",
    title: "Diseño Universal para el Aprendizaje (DUA) con IA",
    banner: "/banners/dua-diseno-universal-ia.jpg",
    purpose:
      "El DUA en su versión 3.0 aplicado a tu materia: presentar un tema de varias maneras, ofrecer opciones para participar y expresar, y evaluar de forma justa y flexible, con la IA para generar en minutos las distintas versiones.",
    deliverable: "Una unidad de tu materia rediseñada con DUA, con su evaluación.",
    rationale:
      "Adaptar caso por caso cuando aparece la dificultad agota y llega tarde. Diseñar desde el inicio con opciones permite que más estudiantes aprendan y reduce los ajustes individuales. La IA hace posible ese trabajo sin sumar horas.",
    audience: "Docentes de todos los niveles y equipos de conducción que quieren planificar para la diversidad real de sus grupos.",
    objective:
      "Rediseñar una unidad con los tres principios del DUA, con metas firmes y medios flexibles, varios formatos de presentación, actividades con opciones y una evaluación sin barreras innecesarias.",
    modules: [
      ["Qué es el DUA y por qué diseñar para todos", "Los tres principios, la versión 3.0 y las metas firmes."],
      ["Muchas formas de presentar", "Texto claro, audio, esquemas y glosarios generados con IA."],
      ["Muchas formas de participar y expresar", "Elección, menú de opciones y apoyos para planificar."],
      ["Evaluar con DUA", "Barreras innecesarias, rúbrica común, devoluciones y autoevaluación."],
    ],
    borrador: false,
  },
  {
    slug: "brecha-digital-ia",
    category: "Inclusión y Ética",
    title: "Brecha Digital en el Aula: Enseñar con IA sin Dejar a Nadie Afuera",
    banner: "/banners/brecha-digital-ia.jpg",
    purpose:
      "Cómo usar la IA para enseñar sin ampliar las desigualdades: diagnosticar el acceso real del grupo, diseñar para el celular y la poca conexión, hacer accesibles los materiales y enseñar a usar la IA con criterio a todos.",
    deliverable: "Plan de inclusión digital para tu curso, basado en un diagnóstico real del grupo.",
    rationale:
      "Cada tecnología nueva la aprovechan primero quienes ya tienen más ventajas. Con la IA pasa lo mismo. El docente puede evitar que la brecha crezca si conoce a su grupo y diseña para quien tiene menos acceso.",
    audience: "Docentes de todos los niveles, en especial de escuelas con poca conectividad o grupos con acceso desigual a la tecnología.",
    objective:
      "Diagnosticar la brecha digital del grupo, diseñar actividades livianas y materiales accesibles, y planificar la alfabetización en IA de todos los estudiantes en un plan de inclusión digital.",
    modules: [
      ["Qué es la brecha digital y cómo es en tu aula", "Los tres niveles, las nuevas brechas con la IA y el diagnóstico."],
      ["Diseñar para el celular y la poca conexión", "Formatos livianos, recursos sin conexión y la IA del lado del docente."],
      ["Materiales digitales accesibles", "Pautas WCAG, texto alternativo, subtítulos, contraste y estructura."],
      ["Alfabetización en IA para todos", "Enseñar IA sin acceso en casa y el plan de inclusión digital."],
    ],
    borrador: false,
  },
];
