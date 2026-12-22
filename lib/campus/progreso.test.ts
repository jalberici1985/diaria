import { describe, expect, it } from "vitest";
import { armarFila, estadoAvance, filtrarProgreso, ordenarProgreso, resumenProgreso } from "./progreso";

const ahora = new Date("2027-01-20T12:00:00Z");
const dias = (n: number) => new Date(ahora.getTime() - n * 86_400_000);
const base = { nombre: "Ana", email: "ana@x.com", curso: "Claude", slug: "claude", inscripcion: dias(30), hasta: dias(-150), certificado: null };

describe("progreso de alumnos", () => {
  it("clasifica el avance", () => {
    expect(estadoAvance(0, null, null, ahora)).toBe("sin-empezar");
    expect(estadoAvance(40, dias(3), null, ahora)).toBe("en-curso");
    expect(estadoAvance(40, dias(15), null, ahora)).toBe("inactivo");
    expect(estadoAvance(100, dias(40), "CERT-1", ahora)).toBe("certificado");
  });
  it("marca el vencimiento y los días sin actividad", () => {
    const f = armarFila({ ...base, pct: 50, ultima: dias(20), hasta: dias(-10) }, ahora);
    expect(f.acceso).toBe("por-vencer");
    expect(f.diasSinActividad).toBe(20);
    expect(armarFila({ ...base, pct: 50, ultima: dias(1), hasta: dias(2) }, ahora).acceso).toBe("vencido");
  });
  it("filtra, resume y ordena", () => {
    const filas = [
      armarFila({ ...base, pct: 0, ultima: null }, ahora),
      armarFila({ ...base, email: "bo@x.com", nombre: "Bo", pct: 60, ultima: dias(20) }, ahora),
      armarFila({ ...base, email: "ce@x.com", nombre: "Ce", slug: "power-bi", pct: 100, ultima: dias(2), certificado: "C-1" }, ahora),
    ];
    expect(filtrarProgreso(filas, { estado: "inactivo" }).map((r) => r.nombre)).toEqual(["Bo"]);
    expect(filtrarProgreso(filas, { curso: "power-bi" })).toHaveLength(1);
    expect(filtrarProgreso(filas, { q: "BO@" })).toHaveLength(1);
    const r = resumenProgreso(filas);
    expect([r.alumnos, r.sinEmpezar, r.inactivos, r.certificados]).toEqual([3, 1, 1, 1]);
    expect(ordenarProgreso(filas).map((x) => x.nombre)).toEqual(["Bo", "Ana", "Ce"]);
  });
});
