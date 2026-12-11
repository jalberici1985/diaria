import { describe, expect, it } from "vitest";
import { plain } from "./notebook";

describe("texto para NotebookLM", () => {
  it("convierte tablas, negritas, cursivas y enlaces en texto corrido", () => {
    const out = plain(
      "Intro **fuerte**\n\n| Material | Qué hace |\n|---|---|\n| Cuestionario | Responde |\n| Simulador | Decide |\n\nAnthropic. *Título* [Ayuda](https://x.y). 2 * 3 * 4",
    );
    expect(out).toContain("- Material: Cuestionario; Qué hace: Responde");
    expect(out).toContain("- Material: Simulador; Qué hace: Decide");
    expect(out).toContain("Anthropic. Título Ayuda (https://x.y). 2 * 3 * 4");
    expect(out).not.toMatch(/\*\*|\|/);
  });
});

describe("enlaces junto a corchetes", () => {
  it("no confunde [Curso en línea] con el texto del enlace", () => {
    expect(plain("Anthropic. (2025). *AI Fluency* [Curso en línea]. [https://a.b/c](https://a.b/c)")).toBe(
      "Anthropic. (2025). AI Fluency [Curso en línea]. https://a.b/c",
    );
  });
});
