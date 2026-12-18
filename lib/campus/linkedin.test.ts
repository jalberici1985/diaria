import { describe, expect, it } from "vitest";
import { linkedinAgregar, linkedinCompartir, textoPublicacion } from "./linkedin";

describe("LinkedIn", () => {
  it("arma el enlace para agregar el certificado al perfil", () => {
    const u = new URL(linkedinAgregar("Claude para Docencia e Investigación", "DIA-AB12-CD34", new Date("2026-12-31T23:30:00-03:00")));
    expect(u.origin + u.pathname).toBe("https://www.linkedin.com/profile/add");
    expect(u.searchParams.get("startTask")).toBe("CERTIFICATION_NAME");
    expect(u.searchParams.get("name")).toBe("Claude para Docencia e Investigación");
    expect(u.searchParams.get("organizationName")).toBe("DIARIA");
    expect(u.searchParams.get("issueYear")).toBe("2026");
    expect(u.searchParams.get("issueMonth")).toBe("12"); // en hora argentina, aunque en UTC ya sea enero
    expect(u.searchParams.get("certId")).toBe("DIA-AB12-CD34");
    expect(u.searchParams.get("certUrl")).toBe("https://www.diariacapacitacion.com.ar/certificados/DIA-AB12-CD34");
  });
  it("con el número de la página de empresa, la enlaza en lugar del nombre", () => {
    const u = new URL(linkedinAgregar("Curso", "DIA-AB12-CD34", new Date("2026-12-01T12:00:00-03:00"), "123456"));
    expect(u.searchParams.get("organizationId")).toBe("123456");
    expect(u.searchParams.get("organizationName")).toBeNull();
  });
  it("sugiere el texto de la publicación que nombra la página de DIARIA", () => {
    expect(textoPublicacion("Curso")).toContain("«Curso» de DIARIA Capacitación");
  });
  it("arma el enlace para compartir la página de verificación", () => {
    expect(linkedinCompartir("DIA-AB12-CD34")).toBe(
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.diariacapacitacion.com.ar%2Fcertificados%2FDIA-AB12-CD34",
    );
  });
});
