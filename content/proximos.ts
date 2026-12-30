// Ideas de cursos futuros: solo las ve el administrador, en «Cursos en preparación» (desde el 30/12/2026 ya no se muestran al público).
// Orden: primero los títulos que ocupan 3 renglones en la tarjeta y después los de 2, para que los recuadros queden alineados en cada fila.
// No se venden ni tienen campus todavía. Cuando un curso esté listo, se pasa a content/courses.ts.
export type ProximoCurso = { title: string; category: string; summary: string; deliverable: string };

export const PROXIMOS: ProximoCurso[] = [
  {
    title: "IA para Agilizar la Corrección y las Devoluciones Personalizadas",
    category: "Enseñanza, Evaluación y Gestión",
    summary:
      "Organización de la corrección de muchos trabajos, bancos de comentarios y devoluciones que orientan la próxima entrega, con resguardo de los datos de los estudiantes.",
    deliverable: "Sistema de corrección y banco de devoluciones para una asignatura.",
  },
  {
    title: "Gestión de Proyectos de Innovación en Instituciones Educativas",
    category: "Enseñanza, Evaluación y Gestión",
    summary:
      "Para equipos directivos y de gestión: diagnóstico institucional, diseño y planificación de proyectos de innovación, conducción del cambio con los equipos docentes y seguimiento con indicadores, con apoyo de IA.",
    deliverable: "Proyecto de innovación institucional con plan de implementación, indicadores y estrategia de comunicación.",
  },
  {
    title: "Integración de la IA con los Modelos TPACK y SAMR",
    category: "Enseñanza, Evaluación y Gestión",
    summary:
      "TPACK ayuda a decidir qué tecnología conviene según el contenido y la didáctica. SAMR muestra si la IA solo reemplaza una tarea o la transforma. Juntos sirven para planificar y fundamentar el uso de la IA en la enseñanza.",
    deliverable: "Unidad planificada y fundamentada con los modelos TPACK y SAMR.",
  },
  {
    title: "Investigación Educativa Basada en Diseño Asistida por IA",
    category: "Investigación Académica",
    summary:
      "De un problema de enseñanza a un proyecto de investigación: pregunta investigable, estado de la cuestión, diseño de una propuesta que se prueba y se mejora en ciclos, instrumentos, ética y análisis de datos con IA verificado.",
    deliverable: "Proyecto de investigación educativa basada en diseño, listo para presentar a una convocatoria o a un comité.",
  },
  {
    title: "Del Trabajo Final al Artículo Científico con Ayuda de la IA",
    category: "Investigación Académica",
    summary:
      "Convertir una tesis, un proyecto o una experiencia en un artículo: elegir la revista y evitar las no confiables, estructura del artículo, resumen y descriptores, envío, respuesta a los evaluadores y uso declarado de la IA.",
    deliverable: "Artículo listo para enviar, con la revista elegida y la carta al editor.",
  },  {
    title: "Diseño de la Evaluación Clínica Objetiva Estructurada (ECOE) con IA",
    category: "Educación en Salud",
    summary:
      "Planificación de una ECOE de punta a punta: tabla de especificaciones, estaciones, casos para pacientes estandarizados, listas de cotejo y escalas globales, formación de evaluadores, logística del circuito y análisis de resultados, con la IA como apoyo para redactar casos y rúbricas.",
    deliverable: "Circuito de ECOE completo para una asignatura o rotación, con estaciones, guiones, rúbricas y plan de análisis.",
  },
  {
    title: "Educación para la Salud: Materiales para Pacientes y Comunidad con IA",
    category: "Educación en Salud",
    summary:
      "Alfabetización en salud y comunicación clara: diagnóstico de la población, lectura fácil, folletos, videos e infografías para pacientes, técnica de enseñar y verificar (teach-back) y validación de los materiales con usuarios, con IA para producir y adaptar.",
    deliverable: "Kit de materiales de educación para la salud sobre un tema de la especialidad, validado con criterios de comprensión.",
  },
];
