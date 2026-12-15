// Estructura del contenido de cursada. El texto de lectura usa un markdown reducido (ver components/campus/Markdown.tsx).

export type Question = {
  prompt: string;
  options: string[];
  /** Índice de la opción correcta. Nunca se envía al navegador antes de corregir. */
  correct: number;
  /** Se muestra después de responder */
  explanation: string;
};

/** Esquemas visuales propios, dibujados por el sitio con los colores de la marca. */
export type Diagram =
  | { type: "proceso"; steps: { title: string; text: string }[] }
  | { type: "ciclo"; center: string; steps: { title: string; text: string }[] }
  | { type: "comparacion"; left: { title: string; items: string[] }; right: { title: string; items: string[] } }
  | { type: "matriz"; xLabel: string; yLabel: string; cells: [Cell, Cell, Cell, Cell] }
  | { type: "capas"; layers: { title: string; text: string }[] };
type Cell = { title: string; text: string };

/** Mapa mental ilustrado: idea central y ramas con ideas breves. */
export type MindMap = { center: string; branches: { title: string; items: string[] }[] };

export type Resource = {
  title: string;
  url: string;
  /** Quién lo publica (Anthropic, Google, Microsoft, APA, etc.) */
  source: string;
  kind: "guía" | "artículo" | "curso" | "documentación" | "investigación" | "plantilla";
  note: string;
  /** en inglés: se indica para que nadie se sorprenda */
  lang?: "en";
};

/** Diapositiva de una mini presentación (instructivo visual que recorta el texto). */
export type Slide =
  | { tipo: "portada"; titulo: string; bajada?: string }
  | { tipo: "tarjetas"; titulo: string; tarjetas: { icono: string; titulo: string; texto: string }[]; nota?: string }
  | { tipo: "comparacion"; titulo: string; izq: { titulo: string; items: string[] }; der: { titulo: string; items: string[] } }
  /** Pedido de ejemplo anotado: cada fragmento con su etiqueta (las etiquetas se pintan de colores distintos) */
  | { tipo: "pedido"; titulo: string; fragmentos: { texto: string; etiqueta: string }[] }
  /** Maqueta de una pantalla de celular (ejemplo ilustrativo de cómo se ve un material) */
  | {
      tipo: "pantalla";
      titulo: string;
      encabezado: string;
      pregunta: string;
      opciones: string[];
      elegida: number;
      devolucion: string;
      nota?: string;
    }
  | { tipo: "lista"; titulo: string; items: string[]; nota?: string }
  /** Tabla breve (por ejemplo, una planilla antes y después de ordenarla) */
  | { tipo: "tabla"; titulo: string; columnas: string[]; filas: string[][]; nota?: string }
  | { tipo: "cierre"; frase: string; bajada?: string };

export type Step =
  | { kind: "lectura"; title: string; body: string }
  | { kind: "presentacion"; title: string; intro: string; slides: Slide[] }
  | { kind: "esquema"; title: string; intro: string; diagram: Diagram; caption?: string }
  | {
      /** Video o podcast generado en NotebookLM. El enlace lo carga el administrador desde el campus (tabla module_media);
       *  sin enlace, el paso solo lo ve el administrador, con los textos para NotebookLM. */
      kind: "audiovisual";
      format: "video" | "podcast";
      title: string;
      /** Duración aproximada que se le pide a NotebookLM (solo la ve el administrador) */
      minutes: number;
      /** Ideas en orden: base del documento fuente que se sube a NotebookLM (ver lib/campus/notebook.ts) */
      script: string[];
    }
  | { kind: "infografia"; title: string; intro: string; map: MindMap }
  | { kind: "recursos"; title: string; intro: string; items: Resource[] }
  | {
      kind: "practica";
      title: string;
      intro: string;
      /** Consigna lista para copiar en la herramienta */
      prompt?: string;
      steps: string[];
      /** Lista de control para revisar el resultado */
      checklist: string[];
      /** Parte del entregable final que se escribe y envía desde el campus */
      entrega: { title: string; ask: string; maxWords: number };
    }
  | { kind: "repaso"; title: string; cards: { front: string; back: string }[] };

export type StepKind = Step["kind"];

export type Module = {
  title: string;
  /** Qué va a poder hacer al terminar el módulo */
  goal: string;
  steps: Step[];
  /** Bibliografía citada en el módulo, en formato APA 7 (markdown: los enlaces van como [texto](url)) */
  bibliografia: string[];
  /** Tarjetas de evaluación (5 preguntas; se aprueba con 3) */
  quiz: Question[];
};

export type CourseContent = {
  slug: string;
  /** Presentación del curso dentro del campus */
  welcome: string;
  /** Lo que el estudiante va a poder hacer al terminar */
  outcomes: string[];
  /** Herramientas del curso, con su enlace oficial (verificado), para tener a mano desde la presentación */
  herramientas: { name: string; url: string; note: string }[];
  /** «Primeros pasos» en la presentación del curso: recuadro :::pasos para instalar o abrir la herramienta (markdown de las lecturas) */
  primerosPasos: string;
  modules: Module[];
  deliverable: {
    title: string;
    description: string;
    steps: string[];
    criteria: string[];
    /** Texto de integración que se escribe en el cierre, además de las cuatro entregas de los módulos */
    integracion: { ask: string; maxWords: number };
  };
  /** Evaluación final (10 preguntas; se aprueba con 6) */
  final: Question[];
};
