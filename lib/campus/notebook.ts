// Textos para generar en NotebookLM el video o el podcast de cada módulo.
// Se arman a partir del contenido del módulo: el documento fuente (lo que NotebookLM "lee")
// y las instrucciones de personalización (cómo tiene que contarlo). Funciones puras.
import type { Module, Step } from "@/content/campus/types";

type Audiovisual = Extract<Step, { kind: "audiovisual" }>;

/** Tablas de markdown → una línea por fila ("Encabezado: valor; …"), legible para NotebookLM. */
function tablas(md: string) {
  const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const out: string[] = [];
  const lines = md.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*\|/.test(lines[i]) && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? "")) {
      const head = cells(lines[i]);
      i += 2;
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        const row = cells(lines[i]);
        out.push("- " + row.map((c, j) => (head[j] ? `${head[j]}: ${c}` : c)).join("; "));
        i++;
      }
      i--;
    } else out.push(lines[i]);
  }
  return out.join("\n");
}

/** Quita las marcas del markdown reducido para que la fuente quede como texto corrido. */
export function plain(md: string) {
  return tablas(md)
    .replace(/^:::(\w+)\s*(.*)$/gm, (_, _k, t) => (t ? `${t}:` : ""))
    .replace(/^:::\s*$/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(^|[^*\w])\*(\S(?:[^*\n]*?\S)?)\*(?=[^*\w]|$)/gm, "$1$2")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => (t === u ? u : `${t} (${u})`))
    .replace(/^#{2,3} /gm, "")
    .replace(/^\|?-{3,}.*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function notebookSource(courseTitle: string, n: number, mod: Module, step: Audiovisual) {
  const lectura = mod.steps.find((s) => s.kind === "lectura");
  const repaso = mod.steps.find((s) => s.kind === "repaso");
  const practica = mod.steps.find((s) => s.kind === "practica");
  const parts = [
    `DIARIA · Capacitación docente`,
    `Curso: ${courseTitle}`,
    `Módulo ${n}: ${mod.title}`,
    `Objetivo del módulo: ${mod.goal}`,
    `Destinatarios: docentes y equipos de gestión de nivel secundario y superior de Argentina, con poca o media experiencia en herramientas de IA.`,
    ``,
    `RECORRIDO DEL ${step.format === "video" ? "VIDEO" : "PODCAST"} (en este orden)`,
    ...step.script.map((l, i) => `${i + 1}. ${l}`),
  ];
  if (lectura?.kind === "lectura") parts.push(``, `CONTENIDO DE BASE`, plain(lectura.body));
  if (repaso?.kind === "repaso") parts.push(``, `IDEAS QUE TIENEN QUE QUEDAR CLARAS`, ...repaso.cards.map((c) => `- ${c.front} ${c.back}`));
  if (practica?.kind === "practica") parts.push(``, `PRÁCTICA QUE HACE EL DOCENTE DESPUÉS`, `${practica.title}: ${practica.entrega.ask}`);
  if (mod.bibliografia.length) parts.push(``, `BIBLIOGRAFÍA CITADA`, ...mod.bibliografia.map((b) => `- ${plain(b)}`));
  return parts.join("\n");
}

export function notebookInstructions(n: number, mod: Module, step: Audiovisual) {
  const comun = [
    `Idioma: español de Argentina, con un registro institucional, claro y cercano (tratamiento de "vos").`,
    `Público: docentes de secundario y de nivel superior. No des por sabido el vocabulario técnico: explicalo con ejemplos de aula.`,
    `Seguí el orden del apartado "Recorrido" de la fuente y terminá con la práctica que el docente tiene que hacer después.`,
    `Usá solo la información de la fuente: no agregues datos, estadísticas, autores ni herramientas que no estén ahí.`,
    `Explicá pasos generales y criterios, no la ubicación de botones o menús, que cambian con las actualizaciones de las herramientas.`,
    `No menciones precios, planes ni marcas comerciales que no figuren en la fuente.`,
  ];
  if (step.format === "video")
    return [
      `Generá un video explicativo de ${step.minutes} a ${step.minutes + 2} minutos sobre el módulo ${n}: "${mod.title}".`,
      `Objetivo: que quien lo mire pueda ${mod.goal.charAt(0).toLowerCase()}${mod.goal.slice(1)}`,
      ...comun,
      `Estilo visual: sobrio y profesional, fondos claros con verdes oscuros, esquemas y tablas simples. Sin imágenes de personas, sin cerebros digitales ni efectos de neón.`,
      `Incluí en pantalla un esquema que resuma las ideas centrales y, al final, una diapositiva con la consigna de práctica.`,
    ].join("\n");
  return [
    `Generá un resumen en audio, en formato de conversación entre dos voces, de ${step.minutes} a ${step.minutes + 4} minutos, sobre el módulo ${n}: "${mod.title}".`,
    `Objetivo: que quien lo escuche pueda ${mod.goal.charAt(0).toLowerCase()}${mod.goal.slice(1)}`,
    ...comun,
    `Que una voz plantee las dudas típicas de un docente y la otra las responda con ejemplos concretos de clase.`,
    `Cerrá con un repaso de tres ideas centrales y con la invitación a hacer la práctica del módulo.`,
  ].join("\n");
}
