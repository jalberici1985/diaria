// Kits de recursos editables que acompañan a cada Guía DIARIA (diciembre 2026): diez archivos de Word y Excel en un ZIP.
// Se generan fuera del repositorio (entregas/kits, python3 base.py) y el ZIP vive en contenido/kits (nunca se sirve directo).
// Archivo generado a partir de los kits: si cambia un kit, volver a generarlo.

export type Kit = {
  titulo: string;
  descripcion: string;
  archivo: string;
  recursos: { nombre: string; formato: "Word" | "Excel" }[];
};

export const KITS: Record<string, Kit> = {
  "pedidos-ia-metodo-crea": {
    titulo: "Kit «Tu primer mes con IA»",
    descripcion:
      "Diez recursos para practicar el método CREA todos los días durante un mes: un calendario con un pedido por día, treinta pedidos listos, plantillas y listas de control.",
    archivo: "kit-01.zip",
    recursos: [
      {
        nombre: "Tu primer mes con IA: un pedido por día",
        formato: "Excel",
      },
      {
        nombre: "Treinta pedidos listos para copiar",
        formato: "Word",
      },
      {
        nombre: "Plantilla CREA para armar tu pedido",
        formato: "Word",
      },
      {
        nombre: "Mi biblioteca de pedidos",
        formato: "Excel",
      },
      {
        nombre: "Lista de control: revisar antes de usar",
        formato: "Word",
      },
      {
        nombre: "Quince frases para pedir cambios sin empezar de nuevo",
        formato: "Word",
      },
      {
        nombre: "Plantilla de consigna para estudiantes",
        formato: "Word",
      },
      {
        nombre: "Planificación de una clase con IA",
        formato: "Word",
      },
      {
        nombre: "Seis modelos de mensajes a familias",
        formato: "Word",
      },
      {
        nombre: "Acuerdos de uso de IA en el aula",
        formato: "Word",
      },
    ],
  },
  "tutores-virtuales-ia": {
    titulo: "Kit «Aula virtual y tutores listos para usar»",
    descripcion:
      "Diez recursos para montar tu aula virtual y sumar un tutor con IA: estructura por semanas, mensajes, foros modelo, instrucciones para dos tipos de tutor, preguntas socráticas y planillas de prueba.",
    archivo: "kit-02.zip",
    recursos: [
      {
        nombre: "Estructura de aula virtual por semanas",
        formato: "Excel",
      },
      {
        nombre: "Mensajes para el aula virtual",
        formato: "Word",
      },
      {
        nombre: "Tres modelos de foro con consigna",
        formato: "Word",
      },
      {
        nombre: "Instrucciones para un tutor que explica",
        formato: "Word",
      },
      {
        nombre: "Instrucciones para un tutor socrático",
        formato: "Word",
      },
      {
        nombre: "Banco de preguntas socráticas",
        formato: "Word",
      },
      {
        nombre: "Rúbrica para evaluar a tu tutor virtual",
        formato: "Excel",
      },
      {
        nombre: "Guion de prueba del tutor: doce casos",
        formato: "Word",
      },
      {
        nombre: "Registro de pruebas y ajustes del tutor",
        formato: "Excel",
      },
      {
        nombre: "Aviso a estudiantes: cómo usar el tutor con IA",
        formato: "Word",
      },
    ],
  },
  "recursos-interactivos-artefactos-claude": {
    titulo: "Kit «Recursos interactivos con IA»",
    descripcion:
      "Diez recursos para crear materiales interactivos: un catálogo de ideas, seis pedidos probados para distintos formatos, una ficha de diseño, una lista de accesibilidad y planillas para tu banco de preguntas y tus recursos publicados.",
    archivo: "kit-03.zip",
    recursos: [
      {
        nombre: "Doce ideas de recursos interactivos",
        formato: "Word",
      },
      {
        nombre: "Pedido: cuestionario autocorregible",
        formato: "Word",
      },
      {
        nombre: "Pedido: tarjetas de repaso",
        formato: "Word",
      },
      {
        nombre: "Pedido: línea de tiempo interactiva",
        formato: "Word",
      },
      {
        nombre: "Pedido: simulador de casos con decisiones",
        formato: "Word",
      },
      {
        nombre: "Pedido: juego de clasificación",
        formato: "Word",
      },
      {
        nombre: "Ficha de diseño del recurso interactivo",
        formato: "Word",
      },
      {
        nombre: "Lista de control de accesibilidad",
        formato: "Word",
      },
      {
        nombre: "Banco de preguntas",
        formato: "Excel",
      },
      {
        nombre: "Mis recursos interactivos publicados",
        formato: "Excel",
      },
    ],
  },
  "rubricas-analiticas-ia": {
    titulo: "Kit «Banco de rúbricas editables»",
    descripcion:
      "Ocho rúbricas analíticas listas para adaptar, una plantilla en blanco y una planilla de calificación con semáforo que calcula notas solas.",
    archivo: "kit-04.zip",
    recursos: [
      {
        nombre: "Rúbrica: exposición oral",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: informe escrito",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: proyecto",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: trabajo en grupo",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: debate",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: ensayo argumentativo",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: resolución de problemas",
        formato: "Word",
      },
      {
        nombre: "Rúbrica: portafolio",
        formato: "Word",
      },
      {
        nombre: "Plantilla de rúbrica en blanco",
        formato: "Word",
      },
      {
        nombre: "Planilla de calificación con rúbrica",
        formato: "Excel",
      },
    ],
  },
  "gestion-bibliografica-ia": {
    titulo: "Kit «Gestión bibliográfica»",
    descripcion:
      "Diez recursos para buscar, evaluar, organizar y citar fuentes: matriz de búsqueda, registro de fuentes, ficha de lectura, tabla de síntesis, lista de APA 7 con ejemplos, pedidos para la IA y un plan de lecturas.",
    archivo: "kit-05.zip",
    recursos: [
      {
        nombre: "Matriz de búsqueda bibliográfica",
        formato: "Excel",
      },
      {
        nombre: "Registro y evaluación de fuentes",
        formato: "Excel",
      },
      {
        nombre: "Ficha de lectura",
        formato: "Word",
      },
      {
        nombre: "Tabla de síntesis de la literatura",
        formato: "Excel",
      },
      {
        nombre: "Lista de control APA 7",
        formato: "Word",
      },
      {
        nombre: "Ejemplos de referencias en APA 7",
        formato: "Word",
      },
      {
        nombre: "Pedidos para trabajar fuentes con IA",
        formato: "Word",
      },
      {
        nombre: "Verificador de citas generadas por IA",
        formato: "Word",
      },
      {
        nombre: "Plantilla de estado del arte",
        formato: "Word",
      },
      {
        nombre: "Plan de lecturas",
        formato: "Excel",
      },
    ],
  },
  "preguntas-investigacion-ia": {
    titulo: "Kit «Tesis y trabajos finales»",
    descripcion:
      "Diez recursos para ordenar una tesis o trabajo final: plantilla de proyecto, evaluación FINER de la pregunta, matriz de consistencia, cronograma, objetivos, pedidos para la IA por capítulo, operacionalización de variables y modelos de consentimiento y de registro de reuniones.",
    archivo: "kit-06.zip",
    recursos: [
      {
        nombre: "Plantilla de proyecto de tesis o trabajo final",
        formato: "Word",
      },
      {
        nombre: "Evaluación FINER de tu pregunta de investigación",
        formato: "Excel",
      },
      {
        nombre: "Matriz de consistencia",
        formato: "Excel",
      },
      {
        nombre: "Cronograma de tesis",
        formato: "Excel",
      },
      {
        nombre: "Cómo escribir tus objetivos",
        formato: "Word",
      },
      {
        nombre: "Pedidos para usar la IA como copiloto, capítulo por capítulo",
        formato: "Word",
      },
      {
        nombre: "Lista de control del marco teórico",
        formato: "Word",
      },
      {
        nombre: "Operacionalización de variables o categorías",
        formato: "Excel",
      },
      {
        nombre: "Modelo de consentimiento informado",
        formato: "Word",
      },
      {
        nombre: "Registro de reuniones con la dirección de tesis",
        formato: "Word",
      },
    ],
  },
  "recursos-multimedia-ia": {
    titulo: "Kit «Producción multimedia»",
    descripcion:
      "Diez recursos para producir audio, video e imágenes para tus clases: guiones, guion gráfico, pedidos para imágenes y voces, planillas de producción, licencias y subtítulos, más listas de accesibilidad y una ficha de publicación.",
    archivo: "kit-07.zip",
    recursos: [
      {
        nombre: "Guion de video en dos columnas",
        formato: "Word",
      },
      {
        nombre: "Guion de podcast educativo",
        formato: "Word",
      },
      {
        nombre: "Guion gráfico (storyboard) de seis cuadros",
        formato: "Word",
      },
      {
        nombre: "Pedidos para generar imágenes educativas",
        formato: "Word",
      },
      {
        nombre: "Pedidos e indicaciones para voz y locución",
        formato: "Word",
      },
      {
        nombre: "Planilla de producción multimedia",
        formato: "Excel",
      },
      {
        nombre: "Registro de licencias y créditos",
        formato: "Excel",
      },
      {
        nombre: "Lista de control de accesibilidad multimedia",
        formato: "Word",
      },
      {
        nombre: "Plantilla de subtítulos con tiempos",
        formato: "Excel",
      },
      {
        nombre: "Ficha de publicación en el aula",
        formato: "Word",
      },
    ],
  },
  "debriefing-simulacion-clinica": {
    titulo: "Kit «Simulación clínica»",
    descripcion:
      "Diez recursos para diseñar y conducir una simulación completa: plantilla de escenario, guiones de prebriefing y debriefing, banco de preguntas, listas del simulador y la sala, rúbrica de desempeño, hoja del observador, acuerdo de confidencialidad, programación de escenarios y encuesta.",
    archivo: "kit-08.zip",
    recursos: [
      {
        nombre: "Plantilla de diseño de escenario",
        formato: "Word",
      },
      {
        nombre: "Guion de prebriefing",
        formato: "Word",
      },
      {
        nombre: "Guía de debriefing por fases",
        formato: "Word",
      },
      {
        nombre: "Banco de preguntas de debriefing",
        formato: "Word",
      },
      {
        nombre: "Lista de control del simulador y la sala",
        formato: "Excel",
      },
      {
        nombre: "Rúbrica de desempeño en simulación",
        formato: "Excel",
      },
      {
        nombre: "Hoja del observador",
        formato: "Word",
      },
      {
        nombre: "Acuerdo de confidencialidad y de ficción",
        formato: "Word",
      },
      {
        nombre: "Programación de escenarios del cuatrimestre",
        formato: "Excel",
      },
      {
        nombre: "Encuesta de satisfacción sobre la simulación",
        formato: "Word",
      },
    ],
  },
  "apoyos-tdah-tea-ia": {
    titulo: "Kit «Apoyos para TDAH y TEA»",
    descripcion:
      "Diez recursos para armar los apoyos de un estudiante en el aula. Mapa de barreras, agenda visual, historia social, tarjeta de pausa, termómetro de regulación, consigna en tres versiones, tarjeta de seguimiento, mensajes a la familia, plan de apoyos y pedidos a la IA.",
    archivo: "kit-09.zip",
    recursos: [
      {
        nombre: "Mapa de barreras de una actividad",
        formato: "Word",
      },
      {
        nombre: "Agenda visual",
        formato: "Word",
      },
      {
        nombre: "Historia social",
        formato: "Word",
      },
      {
        nombre: "Tarjeta de pausa",
        formato: "Word",
      },
      {
        nombre: "Termómetro de regulación",
        formato: "Word",
      },
      {
        nombre: "Consigna en tres versiones",
        formato: "Word",
      },
      {
        nombre: "Tarjeta de seguimiento diario",
        formato: "Excel",
      },
      {
        nombre: "Mensajes a la familia",
        formato: "Word",
      },
      {
        nombre: "Plan de apoyos en una página",
        formato: "Word",
      },
      {
        nombre: "Pedidos a la IA",
        formato: "Word",
      },
    ],
  },
  "planificacion-evaluacion-dua-ia": {
    titulo: "Kit «Planificación y evaluación con DUA»",
    descripcion:
      "Diez recursos para rediseñar una unidad con DUA. Planilla de barreras, meta firme, un tema en varios formatos, menú de opciones, hoja de planificación, evaluación sin barreras, rúbrica común, autoevaluación, registro de seguimiento y pedidos a la IA.",
    archivo: "kit-10.zip",
    recursos: [
      {
        nombre: "Planilla de barreras con los tres principios",
        formato: "Word",
      },
      {
        nombre: "Plantilla de meta firme",
        formato: "Word",
      },
      {
        nombre: "Un tema en varios formatos",
        formato: "Word",
      },
      {
        nombre: "Menú de opciones",
        formato: "Word",
      },
      {
        nombre: "Hoja de planificación del estudiante",
        formato: "Word",
      },
      {
        nombre: "Evaluación sin barreras innecesarias",
        formato: "Word",
      },
      {
        nombre: "Rúbrica común",
        formato: "Excel",
      },
      {
        nombre: "Autoevaluación del estudiante",
        formato: "Word",
      },
      {
        nombre: "Registro de seguimiento de la unidad",
        formato: "Excel",
      },
      {
        nombre: "Pedidos a la IA",
        formato: "Word",
      },
    ],
  },
  "ecoe-diseno-organizacion-ia": {
    titulo: "Kit «Diseño y organización de una ECOE»",
    descripcion:
      "Diez recursos para preparar una ECOE. Tabla de especificaciones, ficha de la estación, guion del paciente estandarizado, lista de cotejo con escala global, formación de evaluadores, cronograma de rotación, prueba piloto, punto de corte por grupo límite, revisión del circuito y pedidos a la IA.",
    archivo: "kit-11.zip",
    recursos: [
      {
        nombre: "Tabla de especificaciones",
        formato: "Excel",
      },
      {
        nombre: "Ficha de la estación",
        formato: "Word",
      },
      {
        nombre: "Guion del paciente estandarizado",
        formato: "Word",
      },
      {
        nombre: "Lista de cotejo y escala global",
        formato: "Word",
      },
      {
        nombre: "Formación de evaluadores",
        formato: "Excel",
      },
      {
        nombre: "Cronograma de rotación",
        formato: "Excel",
      },
      {
        nombre: "Prueba piloto y logística del día",
        formato: "Word",
      },
      {
        nombre: "Punto de corte por grupo límite",
        formato: "Excel",
      },
      {
        nombre: "Revisión del circuito",
        formato: "Word",
      },
      {
        nombre: "Pedidos a la IA",
        formato: "Word",
      },
    ],
  },
};

export const kitDeGuia = (slug: string): Kit | null => KITS[slug] ?? null;
