import { describe, expect, it } from "vitest";
import { bienvenidaAsunto, bienvenidaHtml, bienvenidaTexto } from "./bienvenida";

const d = { name: "Ana <Pérez>", email: "ana@example.com", courses: ["Curso A"], activationLink: "https://x.test/campus/activar/abc", siteUrl: "https://x.test" };

describe("correo de bienvenida", () => {
  it("incluye curso, enlace y datos de acceso, sin contraseña", () => {
    const t = bienvenidaTexto(d);
    expect(t).toContain("«Curso A»");
    expect(t).toContain(d.activationLink);
    expect(t).toContain("ana@example.com");
    expect(t).toContain("factura a nombre de una empresa o institución");
    expect(bienvenidaAsunto(d)).toBe("Bienvenida al curso Curso A · DIARIA");
  });
  it("escapa el HTML", () => {
    expect(bienvenidaHtml(d)).toContain("Ana &lt;Pérez&gt;");
  });
});
