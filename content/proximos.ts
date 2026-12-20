// Cursos en preparación: se muestran en la portada y en /cursos con el cartel "Próximamente".
// Orden: primero los títulos que ocupan 3 renglones en la tarjeta y después los de 2, para que los recuadros queden alineados en cada fila.
// No se venden ni tienen campus todavía. Cuando un curso esté listo, se pasa a content/courses.ts.
export type ProximoCurso = { title: string; category: string; summary: string; deliverable: string };

export const PROXIMOS: ProximoCurso[] = [
  {
    title: "Clases Accesibles con Diseño Universal para el Aprendizaje (DUA) e IA",
    category: "IA en Docencia y Contenidos",
    summary:
      "Clases pensadas desde el inicio para la diversidad del aula: el contenido en varios formatos, distintas formas de participar y de mostrar lo aprendido, con materiales adaptados con IA.",
    deliverable: "Clase rediseñada con las pautas del DUA, con sus materiales en varios formatos.",
  },
  {
    title: "IA para Agilizar la Corrección y las Devoluciones Personalizadas",
    category: "Evaluación y Seguimiento",
    summary:
      "Organización de la corrección de muchos trabajos, bancos de comentarios y devoluciones que orientan la próxima entrega, con resguardo de los datos de los estudiantes.",
    deliverable: "Sistema de corrección y banco de devoluciones para una asignatura.",
  },
  {
    title: "Gestión de Proyectos de Innovación en Instituciones Educativas",
    category: "Gestión y Analítica",
    summary:
      "Para equipos directivos y de gestión: diagnóstico institucional, diseño y planificación de proyectos de innovación, conducción del cambio con los equipos docentes y seguimiento con indicadores, con apoyo de IA.",
    deliverable: "Proyecto de innovación institucional con plan de implementación, indicadores y estrategia de comunicación.",
  },
  {
    title: "Tutores Socráticos con IA para Enseñar a Pensar",
    category: "IA en Docencia y Contenidos",
    summary:
      "Asistentes que no dan la respuesta: preguntan, piden justificar y ofrecen pistas graduadas. Se arman en la herramienta que tenga tu institución, con GPT personalizados de ChatGPT, proyectos de Claude, Gems de Gemini, agentes de Copilot o NotebookLM.",
    deliverable: "Tutor socrático para un tema de tu materia, probado con estudiantes y con su guía de uso.",
  },
  {
    title: "Integración de la IA con los Modelos TPACK y SAMR",
    category: "IA en Docencia y Contenidos",
    summary:
      "TPACK ayuda a decidir qué tecnología conviene según el contenido y la didáctica. SAMR muestra si la IA solo reemplaza una tarea o la transforma. Juntos sirven para planificar y fundamentar el uso de la IA en la enseñanza.",
    deliverable: "Unidad planificada y fundamentada con los modelos TPACK y SAMR.",
  },
  {
    title: "Investigar en el Aula con Apoyo de IA para Mejorar la Enseñanza",
    category: "Investigación Académica",
    summary:
      "Investigación-acción sobre la propia práctica: de una inquietud del aula a una pregunta investigable, instrumentos y consentimiento, análisis de datos con IA verificado y escritura de un relato de experiencia o ponencia.",
    deliverable: "Proyecto de investigación en el aula con su análisis y un resumen listo para presentar en jornadas o congresos.",
  },
];
