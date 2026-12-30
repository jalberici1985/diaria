// Láminas de repaso: una infografía por módulo, con el título de cada una (sirve de texto alternativo).
// Archivos en public/laminas: <slug>-m<N>.jpg (alta resolución, para ampliar y descargar) y <slug>-m<N>-web.jpg (la que se ve en la página).
// Se muestran al final de la lectura de cada módulo (components/campus/Lamina.tsx). npm test revisa que estén todos los archivos.
export const LAMINAS: Record<string, [string, string, string, string]> = {
  "claude-docencia-investigacion": [
    "Diseñar una secuencia con Claude",
    "Materiales interactivos con artefactos",
    "De la rúbrica en tabla a la herramienta",
    "Un tutor que hace preguntas",
  ],
  "gemini-notebook-educacion-superior": [
    "El cuaderno vale lo que valen sus fuentes",
    "Preguntar entre documentos y verificar",
    "Guías que hacen practicar, no solo leer",
    "El resumen en audio como puerta de entrada",
  ],
  "indicadores-power-bi": [
    "Primero la pregunta, después el gráfico",
    "Datos ordenados, tableros confiables",
    "Medidas que responden y gráficos que se entienden",
    "Un tablero para decidir",
  ],
  "redaccion-academica-ia": [
    "Buscar bien y guardar mejor",
    "Fichar para pensar",
    "Del texto académico al apunte de clase",
    "Ninguna referencia sin verificar",
  ],
  "evaluacion-seguimiento-ia": [
    "Evaluar para aprender",
    "Casos que piden pensar",
    "Rúbricas que orientan y evalúan",
    "Ver a tiempo quién necesita ayuda",
  ],
  "simulacion-clinica-salud": [
    "La simulación, en una mirada",
    "Diseñar un escenario, de punta a punta",
    "Antes y durante el escenario",
    "Guía de bolsillo del debriefing",
  ],
  "diseno-cursos-virtuales-ia": [
    "Antes de diseñar, mirar",
    "Una secuencia que se recorre sola",
    "Evaluar a distancia sin perder de vista el aprendizaje",
    "Un aula que todos puedan recorrer",
  ],
  "tesis-trabajos-finales-ia": [
    "Un tema no es un problema",
    "Un estado del arte es un argumento",
    "El método se elige por la pregunta",
    "Escribir con voz propia",
  ],
  "herramientas-ia-video-audio-interactivos": [
    "De la idea a la imagen",
    "Escribir para el oído y darle voz con IA",
    "Tres caminos para un video corto con IA",
    "Actividades que responden",
  ],
  "pacientes-virtuales-gamificacion-salud": [
    "Jugar para aprender",
    "El paciente que conversa",
    "De la descripción en castellano a una aplicación",
    "Realidad virtual, aumentada y 360° en la formación en salud",
  ],
  "tutores-socraticos-ia": [
    "Un tutor que pregunta",
    "Instrucciones que se sostienen",
    "Cinco estudiantes de prueba",
    "El tutor en la clase",
  ],
  "ia-desde-cero": [
    "Pedir bien: las tres partes",
    "Escribir, resumir y organizar",
    "La IA en el celular",
    "Confiar, revisar o consultar",
  ],
  "etica-ia-docencia": [
    "Riesgos y principios",
    "Los datos de tus estudiantes",
    "Autoría y evaluación honesta",
    "El acuerdo de uso de IA",
  ],
  "tdah-tea-aula-ia": [
    "Mirar las barreras de la clase",
    "Anticipar y estructurar",
    "Consignas que bajan la carga",
    "Entorno, regulación y plan",
  ],
  "dua-diseno-universal-ia": [
    "Diseñar para todos",
    "Muchas formas de presentar",
    "Participar y expresar",
    "Evaluar con DUA",
  ],
  "brecha-digital-ia": [
    "Más allá de la conexión",
    "Diseñar para el peor caso",
    "Materiales accesibles",
    "IA para todos y plan de inclusión",
  ],
  "ecoe-evaluacion-clinica-ia": [
    "Bases y planificación",
    "Estaciones y casos con IA",
    "Instrumentos, evaluadores y logística",
    "Resultados y punto de corte",
  ],
  "educacion-salud-materiales-ia": [
    "Alfabetización en salud",
    "Comunicación clara y lectura fácil",
    "Producir materiales",
    "Enseñar, verificar y validar",
  ],
  "investigacion-educativa-basada-diseno-ia": [
    "El enfoque y el problema",
    "Diseñar la intervención",
    "Datos, instrumentos y ética",
    "Analizar, mejorar y comunicar",
  ],
  "articulo-cientifico-trabajo-final-ia": [
    "Del trabajo final al artículo",
    "Elegir la revista",
    "Escribir con IA sin perder la autoría",
    "Enviar y responder a los evaluadores",
  ],
};

export function lamina(slug: string, n: number) {
  const titulo = LAMINAS[slug]?.[n - 1];
  if (!titulo) return null;
  return { titulo, web: `/laminas/${slug}-m${n}-web.jpg`, grande: `/laminas/${slug}-m${n}.jpg` };
}
