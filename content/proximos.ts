// Cursos en preparación: se muestran en la portada y en /cursos con el cartel "Próximamente".
// Orden: de lo más general (cualquier docente) a lo más especializado.
// No se venden ni tienen campus todavía. Cuando un curso esté listo, se pasa a content/courses.ts.
export type ProximoCurso = { title: string; category: string; summary: string; deliverable: string };

export const PROXIMOS: ProximoCurso[] = [
  {
    title: "Herramientas de IA para la Producción de Video, Audio y Recursos Interactivos",
    category: "IA en Docencia y Contenidos",
    summary:
      "Herramientas de IA específicas para crear videos, audios, animaciones y actividades interactivas para clases presenciales y virtuales.",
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
    title: "Creación con IA de Pacientes Virtuales, Gamificación y Entornos Inmersivos en Salud",
    category: "Educación en Salud",
    summary:
      "Creación de pacientes virtuales conversacionales con IA, casos clínicos ramificados, gamificación y recursos inmersivos para practicar el razonamiento clínico y la comunicación.",
    deliverable: "Paciente virtual interactivo con un caso ramificado y una actividad gamificada para tu materia o servicio.",
  },
];
