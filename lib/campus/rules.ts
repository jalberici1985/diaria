// Reglas de avance del campus. Funciones puras: se prueban con vitest.
import type { CourseContent, Step, StepKind } from "@/content/campus/types";

export const MODULE_PASS = 3 / 5; // evaluación del módulo: 3 de 5
export const FINAL_PASS = 0.6; // evaluación final: 6 de 10

export const stepKey = (module: number, kind: StepKind | "evaluacion") => `m${module}.${kind}`;
export const FINAL_KEY = "final.evaluacion";
export const DELIVERABLE_KEY = "final.entregable";

/** Enlaces cargados de videos y podcasts, por número de módulo. */
export type MediaMap = Record<number, string>;

/** Pasos que ve el estudiante: un video o podcast sin enlace cargado solo lo ve el administrador. */
export function visibleSteps(steps: Step[], isAdmin: boolean, mediaUrl?: string) {
  return steps.filter((s) => s.kind !== "audiovisual" || mediaUrl || isAdmin);
}

/** Palabras de un texto (para el límite de las entregas). */
export const countWords = (t: string) => (t.trim().match(/\S+/g) ?? []).length;

/** Todas las claves que cuentan para el porcentaje de avance. */
export function allKeys(c: CourseContent, isAdmin = false, media: MediaMap = {}) {
  const keys: string[] = [];
  c.modules.forEach((m, i) => {
    for (const s of visibleSteps(m.steps, isAdmin, media[i + 1])) keys.push(stepKey(i + 1, s.kind));
    keys.push(stepKey(i + 1, "evaluacion"));
  });
  keys.push(DELIVERABLE_KEY, FINAL_KEY);
  return keys;
}

export function percent(c: CourseContent, done: Set<string>, isAdmin = false, media: MediaMap = {}) {
  const keys = allKeys(c, isAdmin, media);
  return Math.round((keys.filter((k) => done.has(k)).length / keys.length) * 100);
}

/** El módulo n (desde 1) se habilita cuando se aprobó la evaluación del anterior. */
/** muestra: usuario de prueba, solo ese módulo está abierto (y nunca el cierre). */
export function moduleUnlocked(n: number, done: Set<string>, isAdmin = false, muestra: number | null = null) {
  if (muestra !== null) return n === muestra;
  return isAdmin || n === 1 || done.has(stepKey(n - 1, "evaluacion"));
}

export function finalUnlocked(c: CourseContent, done: Set<string>, isAdmin = false, muestra: number | null = null) {
  if (muestra !== null) return false;
  return isAdmin || c.modules.every((_, i) => done.has(stepKey(i + 1, "evaluacion")));
}

export function canCertify(done: Set<string>) {
  return done.has(FINAL_KEY) && done.has(DELIVERABLE_KEY);
}

/** Corrige respuestas: devuelve aciertos y, por pregunta, si fue correcta. */
export function grade(questions: { correct: number }[], answers: number[]) {
  const results = questions.map((q, i) => answers[i] === q.correct);
  const score = results.filter(Boolean).length;
  return { score, total: questions.length, results };
}

export const passed = (score: number, total: number, threshold: number) => total > 0 && score / total >= threshold - 1e-9;

/** Etiqueta de un paso concreto (distingue video de podcast). */
export const stepLabel = (s: Step) => (s.kind === "audiovisual" ? (s.format === "video" ? "Video" : "Podcast") : STEP_LABEL[s.kind]);

export const STEP_LABEL: Record<StepKind | "evaluacion", string> = {
  lectura: "Lectura",
  esquema: "Esquema visual",
  audiovisual: "Video o podcast",
  infografia: "Mapa ilustrado",
  presentacion: "Presentación",
  recursos: "Para profundizar",
  practica: "Práctica y entrega",
  repaso: "Autoevaluación",
  evaluacion: "Evaluación del módulo",
};

/** Orden en que se muestran los pasos de un módulo: el video o el podcast abre el módulo, como introducción
 *  antes de la lectura, y «Para profundizar» va después de la evaluación. */
const ORDEN: StepKind[] = ["audiovisual", "lectura", "presentacion", "esquema", "infografia", "repaso", "practica", "recursos"];
export const ordenPasos = <T extends { kind: StepKind }>(steps: T[]) =>
  [...steps].sort((a, b) => ORDEN.indexOf(a.kind) - ORDEN.indexOf(b.kind));
