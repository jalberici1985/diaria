import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { certificatePdf, fechaLarga } from "./certificate-pdf";

describe("certificado PDF", () => {
  it("se genera aun con caracteres fuera de la fuente estándar", async () => {
    const bytes = await certificatePdf({
      fullName: "María Ñañez Łukasz 李",
      courseTitle: "Evaluación y Seguimiento del Estudiante con IA",
      duration: "20 horas reloj",
      modality: "Autogestionado · En línea",
      finalScore: 90,
      issuedAt: new Date(2026, 11, 11),
      code: "DIA-ABCD-2345",
      verifyUrl: "https://www.diariacapacitacion.com.ar/certificados/DIA-ABCD-2345",
      site: "https://www.diariacapacitacion.com.ar",
      email: "contacto@diariacapacitacion.com.ar",
    });
    writeFileSync(process.env.CERT_OUT ?? "/dev/null", bytes);
    expect(Buffer.from(bytes.slice(0, 5)).toString()).toBe("%PDF-");
    expect(bytes.length).toBeGreaterThan(2000);
  });
  it("fecha en castellano", () => {
    expect(fechaLarga(new Date(2026, 11, 11))).toBe("11 de diciembre de 2026");
  });
});
