import type { CourseContent, Question } from "./types";
import claude from "./claude-docencia-investigacion";
import gemini from "./gemini-notebook-educacion-superior";
import evaluacion from "./evaluacion-seguimiento-ia";
import powerbi from "./indicadores-power-bi";
import apuntes from "./redaccion-academica-ia";
import diseno from "./diseno-cursos-virtuales-ia";
import tesis from "./tesis-trabajos-finales-ia";
import simulacion from "./simulacion-clinica-salud";
import herramientas from "./herramientas-ia-video-audio-interactivos";
import pacientes from "./pacientes-virtuales-gamificacion-salud";
import tutores from "./tutores-socraticos-ia";
import etica from "./etica-ia-docencia";
import tdahTea from "./tdah-tea-aula-ia";
import dua from "./dua-diseno-universal-ia";
import brecha from "./brecha-digital-ia";
import cero from "./ia-desde-cero";
import ecoe from "./ecoe-evaluacion-clinica-ia";
import dbr from "./investigacion-educativa-basada-diseno-ia";
import articulo from "./articulo-cientifico-trabajo-final-ia";
import eps from "./educacion-salud-materiales-ia";

// Las opciones se escriben con la correcta en cualquier lugar; acá se reordenan con una
// permutación fija por pregunta, para que la posición de la respuesta no sea predecible.
// Es determinista: la página y la corrección en el servidor ven siempre el mismo orden.
function seedOf(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function shuffleQuestion(q: Question, seed: string): Question {
  let s = seedOf(seed) || 1;
  const rand = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) ^ (s + 0x9e3779b9)) >>> 0) / 4294967296;
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, options: order.map((i) => q.options[i]), correct: order.indexOf(q.correct) };
}

const shuffleCourse = (c: CourseContent): CourseContent => ({
  ...c,
  modules: c.modules.map((m, n) => ({ ...m, quiz: m.quiz.map((q, i) => shuffleQuestion(q, `${c.slug}|m${n + 1}|${i}|${q.prompt}`)) })),
  final: c.final.map((q, i) => shuffleQuestion(q, `${c.slug}|final|${i}|${q.prompt}`)),
});

const ALL: CourseContent[] = [claude, gemini, evaluacion, powerbi, apuntes, diseno, tesis, simulacion, herramientas, pacientes, tutores, cero, etica, tdahTea, dua, brecha, ecoe, eps, dbr, articulo].map(shuffleCourse);
const BY_SLUG = new Map(ALL.map((c) => [c.slug, c]));

export const getContent = (slug: string) => BY_SLUG.get(slug) ?? null;
export const allContent = () => ALL;
