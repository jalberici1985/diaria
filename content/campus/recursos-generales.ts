import type { Resource } from "./types";

// Recursos seleccionados que se muestran en la presentación de todos los cursos (recuadro «Para tener a mano»).
// Antes de agregar uno, verificar que la dirección exista y que sea la fuente original.
export const RECURSOS_GENERALES: Resource[] = [
  {
    title: "Servicios de IA aprobados",
    url: "https://uit.stanford.edu/ai/services/explore",
    source: "Universidad de Stanford",
    kind: "guía",
    note: "Catálogo institucional que clasifica servicios según sus usos y los riesgos asociados al tratamiento de datos. Muestra que adoptar IA también requiere decisiones sobre seguridad, acceso y responsabilidad institucional.",
    lang: "en",
  },
  {
    title: "AI Writing Tools: orientaciones para la enseñanza",
    url: "https://teaching.uic.edu/ai-writing-tools/",
    source: "Universidad de Illinois Chicago (CATE)",
    kind: "guía",
    note: "Orientaciones para revisar estrategias de enseñanza, rediseñar evaluaciones y establecer expectativas transparentes. Pone el aprendizaje, el pensamiento crítico y la participación del estudiante por encima de la tecnología.",
    lang: "en",
  },
  {
    title: "Creating AI Policies for Teaching and Learning",
    url: "https://teaching.uic.edu/cate-teaching-guides/digital-learning/creating-ai-policies-for-teaching-and-learning/",
    source: "Universidad de Illinois Chicago (CATE)",
    kind: "guía",
    note: "Guía para transformar decisiones de enseñanza en una política de uso de IA para tu materia: definición, usos permitidos, fundamentos, declaración de uso y diálogo con los estudiantes.",
    lang: "en",
  },
  {
    title: "Guía para el uso de IA generativa en educación e investigación",
    url: "https://unesdoc.unesco.org/ark:/48223/pf0000389227",
    source: "UNESCO",
    kind: "guía",
    note: "Primera guía global de UNESCO, en castellano: propone validar las herramientas, proteger los datos y repensar cómo se evalúa el aprendizaje.",
  },
];
