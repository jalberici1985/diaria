import { describe, expect, it } from "vitest";
import { accesoHasta, estadoAcceso, sumarMeses } from "./vigencia";

describe("vigencia del acceso", () => {
  it("suma 6 meses sin desbordar a fin de mes", () => {
    expect(sumarMeses(new Date("2026-08-31T12:00:00Z"), 6).toISOString()).toBe("2027-02-28T12:00:00.000Z");
    expect(sumarMeses(new Date("2027-08-31T12:00:00Z"), 6).toISOString()).toBe("2028-02-29T12:00:00.000Z");
    expect(sumarMeses(new Date("2026-12-17T03:00:00Z"), 6).toISOString()).toBe("2027-06-17T03:00:00.000Z");
  });
  it("usa la fecha guardada si la hay", () => {
    const g = new Date("2030-01-01T00:00:00Z");
    expect(accesoHasta(new Date("2026-01-01T00:00:00Z"), g)).toBe(g);
    expect(accesoHasta(new Date("2026-01-01T00:00:00Z"), null).toISOString()).toBe("2026-07-01T00:00:00.000Z");
  });
  it("distingue vigente, por vencer y vencido", () => {
    const hasta = new Date("2027-06-17T00:00:00Z");
    expect(estadoAcceso(hasta, new Date("2027-01-01T00:00:00Z"))).toBe("vigente");
    expect(estadoAcceso(hasta, new Date("2027-06-01T00:00:00Z"))).toBe("por-vencer");
    expect(estadoAcceso(hasta, new Date("2027-06-17T00:00:00Z"))).toBe("vencido");
  });
});
