import { describe, expect, it } from "vitest";
import type { CourseContent } from "@/content/campus/types";
import {
  allKeys,
  countWords,
  canCertify,
  finalUnlocked,
  grade,
  moduleUnlocked,
  ordenPasos,
  passed,
  percent,
  visibleSteps,
  MODULE_PASS,
  FINAL_PASS,
} from "./rules";

const q = { prompt: "p", options: ["a", "b"], correct: 1, explanation: "" };
const course: CourseContent = {
  slug: "x",
  welcome: "",
  outcomes: [],
  primerosPasos: "",
  herramientas: [],
  modules: [1, 2].map(() => ({
    title: "m",
    goal: "",
    steps: [
      { kind: "lectura", title: "", body: "" },
      { kind: "audiovisual", format: "podcast", title: "", minutes: 3, script: [] },
    ],
    bibliografia: [],
    quiz: [q],
  })),
  deliverable: { title: "", description: "", steps: [], criteria: [], integracion: { ask: "", maxWords: 100 } },
  final: [q],
};

describe("reglas del campus", () => {
  it("el video sin cargar no cuenta para el estudiante", () => {
    expect(visibleSteps(course.modules[0].steps, false)).toHaveLength(1);
    expect(visibleSteps(course.modules[0].steps, true)).toHaveLength(2);
    expect(allKeys(course)).toEqual(["m1.lectura", "m1.evaluacion", "m2.lectura", "m2.evaluacion", "final.entregable", "final.evaluacion"]);
    // con el enlace cargado, el estudiante lo ve y cuenta
    expect(visibleSteps(course.modules[0].steps, false, "https://youtu.be/abc")).toHaveLength(2);
    expect(allKeys(course, false, { 2: "https://youtu.be/abc" })).toContain("m2.audiovisual");
  });
  it("cuenta palabras", () => {
    expect(countWords("  hola   mundo\n docente ")).toBe(3);
    expect(countWords("")).toBe(0);
  });
  it("porcentaje de avance", () => {
    expect(percent(course, new Set())).toBe(0);
    expect(percent(course, new Set(["m1.lectura", "m1.evaluacion", "m2.lectura"]))).toBe(50);
  });
  it("cada módulo se habilita al aprobar el anterior; el administrador ve todo", () => {
    expect(moduleUnlocked(1, new Set())).toBe(true);
    expect(moduleUnlocked(2, new Set(["m1.lectura"]))).toBe(false);
    expect(moduleUnlocked(2, new Set(["m1.evaluacion"]))).toBe(true);
    expect(moduleUnlocked(2, new Set(), true)).toBe(true);
    expect(finalUnlocked(course, new Set(["m1.evaluacion"]))).toBe(false);
    expect(finalUnlocked(course, new Set(["m1.evaluacion", "m2.evaluacion"]))).toBe(true);
  });
  it("usuario de prueba: solo el módulo de muestra, nunca el cierre", () => {
    const todo = new Set(["m1.evaluacion", "m2.evaluacion"]);
    expect(moduleUnlocked(2, new Set(), false, 2)).toBe(true);
    expect(moduleUnlocked(1, todo, false, 2)).toBe(false);
    expect(finalUnlocked(course, todo, false, 2)).toBe(false);
  });
  it("certificado: evaluación final y entregable", () => {
    expect(canCertify(new Set(["final.evaluacion"]))).toBe(false);
    expect(canCertify(new Set(["final.evaluacion", "final.entregable"]))).toBe(true);
  });
  it("corrección y umbrales", () => {
    expect(grade([q, q, q], [1, 0, 1])).toEqual({ score: 2, total: 3, results: [true, false, true] });
    expect(passed(3, 5, MODULE_PASS)).toBe(true);
    expect(passed(2, 5, MODULE_PASS)).toBe(false);
    expect(passed(6, 10, FINAL_PASS)).toBe(true);
    expect(passed(5, 10, FINAL_PASS)).toBe(false);
  });
});

describe("orden de los pasos", () => {
  it("el video o el podcast abre el módulo", () => {
    const kinds = (steps: { kind: string; format?: string }[]) => steps.map((s) => s.format ?? s.kind);
    const base = [{ kind: "recursos" }, { kind: "lectura" }, { kind: "esquema" }, { kind: "practica" }, { kind: "repaso" }] as const;
    expect(kinds(ordenPasos([...base, { kind: "audiovisual", format: "podcast" }]))).toEqual([
      "podcast",
      "lectura",
      "esquema",
      "repaso",
      "practica",
      "recursos",
    ]);
    expect(kinds(ordenPasos([...base, { kind: "audiovisual", format: "video" }]))).toEqual([
      "video",
      "lectura",
      "esquema",
      "repaso",
      "practica",
      "recursos",
    ]);
  });
});
