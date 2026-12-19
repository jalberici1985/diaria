import { describe, expect, it } from "vitest";
import { cursosNuevosAsunto, cursosNuevosHtml, cursosNuevosTexto, nuevaContrasenaHtml, nuevaContrasenaTexto } from "./plantillas";

describe("correos del campus", () => {
  it("cursos nuevos: lleva al campus y no manda enlace de activación", () => {
    const d = { name: "Ana", email: "ana@example.com", courses: ["Curso A", "Curso B"], siteUrl: "https://x.test" };
    expect(cursosNuevosAsunto(d)).toContain("cursos nuevos");
    expect(cursosNuevosTexto(d)).toContain("· Curso B");
    expect(cursosNuevosTexto(d)).toContain("https://x.test/campus/recuperar");
    expect(cursosNuevosHtml(d)).toContain('href="https://x.test/campus"');
    expect(cursosNuevosTexto(d)).not.toContain("activar");
  });
  it("contraseña nueva: enlace personal y escape del nombre", () => {
    const d = { name: "Ana <Pérez>", link: "https://x.test/campus/activar/abc", siteUrl: "https://x.test" };
    expect(nuevaContrasenaTexto(d)).toContain(d.link);
    expect(nuevaContrasenaHtml(d)).toContain("Ana &lt;Pérez&gt;");
    expect(nuevaContrasenaHtml(d)).toContain("https://www.diariacapacitacion.com.ar/brand/logo-diaria-sobre-verde.png");
    expect(nuevaContrasenaHtml(d)).not.toContain("Leyes");
  });
});
