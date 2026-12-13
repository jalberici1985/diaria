// Cursos en preparación: se muestran en la portada y en /cursos con el cartel "Próximamente".
// Orden: de lo más general (cualquier docente) a lo más especializado.
// No se venden ni tienen campus todavía. Cuando un curso esté listo, se pasa a content/courses.ts.
export type ProximoCurso = { title: string; category: string; summary: string; deliverable: string };

export const PROXIMOS: ProximoCurso[] = [
  {
    title: "Producción Audiovisual e Interactiva con IA para el Aula",
    category: "IA en Docencia y Contenidos",
    summary:
      "Diseño y producción de videos, audios, animaciones y actividades interactivas para clases presenciales y virtuales.",
    deliverable: "Microclase en video, audio y animación, integrados en una actividad interactiva.",
  },
  {
    title: "Asistentes Virtuales para el Aula: Agentes de IA con Copilot",
    category: "IA en Docencia y Contenidos",
    summary:
      "Configuración de agentes en Microsoft Copilot que trabajan con los materiales de la materia: responden consultas frecuentes, guían la práctica y agilizan tareas repetitivas. Recomendado con cuenta institucional de Microsoft 365.",
    deliverable: "Asistente virtual configurado para una materia, con instrucciones, fuentes y reglas de uso.",
  },
  {
    title: "IA para la Corrección y las Devoluciones Personalizadas",
    category: "Evaluación y Seguimiento",
    summary:
      "Organización de la corrección de muchos trabajos, bancos de comentarios y devoluciones que orientan la próxima entrega, con resguardo de los datos de los estudiantes.",
    deliverable: "Sistema de corrección y banco de devoluciones para una asignatura.",
  },
  {
    title: "Diseño de Cursos Virtuales con IA (Diseño Instruccional)",
    category: "Educación Virtual",
    summary:
      "Planificación de cursos en línea con apoyo de IA en cada etapa: objetivos, secuencia, actividades, evaluación y accesibilidad.",
    deliverable: "Unidad virtual completa, lista para cargar en el aula.",
  },
  {
    title: "Escritura de Tesis y Trabajos Finales con IA",
    category: "Investigación Académica",
    summary:
      "Del proyecto al primer capítulo: problema, objetivos, estado del arte y diseño metodológico, con la IA como apoyo y no como autora.",
    deliverable: "Proyecto de tesis o trabajo final y borrador del primer capítulo.",
  },
  {
    title: "Simulación Clínica en la Formación en Salud",
    category: "Educación en Salud",
    summary:
      "Diseño de escenarios de simulación para carreras y equipos de salud: briefing, desarrollo del caso y debriefing estructurado.",
    deliverable: "Escenario de simulación completo, con guía de briefing y de debriefing.",
  },
];
