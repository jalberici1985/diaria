import { describe, expect, it } from "vitest";
import { correoEnlaceNuevo, correoVencimiento } from "./plantillas";

describe("correos automáticos", () => {
  it("enlace nuevo con el enlace y escapado", () => {
    const c = correoEnlaceNuevo({ name: "Ana <P>", link: "https://x.test/campus/activar/abc", siteUrl: "https://x.test" });
    expect(c.text).toContain("https://x.test/campus/activar/abc");
    expect(c.html).toContain("Ana &lt;P&gt;");
  });
  it("aviso de vencimiento con curso y fecha", () => {
    const c = correoVencimiento({ name: "Ana", course: "Curso A", fecha: "17 de junio de 2027", courseUrl: "https://x.test/campus/a", siteUrl: "https://x.test" });
    expect(c.subject).toBe("Tu acceso al curso Curso A vence el 17 de junio de 2027 · DIARIA");
    expect(c.text).toContain("https://x.test/campus/a");
    expect(c.text).not.toMatch(/,\s+y\s/);
  });
});
