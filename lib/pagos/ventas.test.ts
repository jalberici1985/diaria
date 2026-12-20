import { describe, expect, it } from "vitest";
import { agruparRepesca, cursosComprados, cursosFaltantes, filtrarOrdenes, nombreMes } from "./ventas";

const o = (id: number, email: string, status: "pendiente" | "pagada" | "rechazada", fecha: string, slugs: string[]) => ({
  id,
  email,
  status,
  name: `Persona ${id}`,
  code: `COM-${id}`,
  createdAt: new Date(fecha),
  items: slugs.map((s) => ({ slug: s, title: s.toUpperCase() })),
});

const lista = [
  o(1, "ana@x.com", "pendiente", "2026-12-19T15:00:00Z", ["claude"]),
  o(2, "Ana@X.com", "pagada", "2026-12-20T15:00:00Z", ["claude"]),
  o(3, "beto@x.com", "pendiente", "2026-11-30T23:30:00Z", ["claude", "gemini"]),
  o(4, "beto@x.com", "pendiente", "2026-12-01T12:00:00Z", ["gemini", "power"]),
  o(5, "caro@x.com", "rechazada", "2026-12-05T12:00:00Z", ["power"]),
];

describe("filtros de ventas", () => {
  it("filtra por estado, curso, mes (hora argentina), rango y búsqueda", () => {
    expect(filtrarOrdenes(lista, { estado: "pendiente" }).map((x) => x.id)).toEqual([1, 3, 4]);
    expect(filtrarOrdenes(lista, { curso: "power" }).map((x) => x.id)).toEqual([4, 5]);
    // 30/11 23:30 UTC es 30/11 en Argentina
    expect(filtrarOrdenes(lista, { mes: "2026-11" }).map((x) => x.id)).toEqual([3]);
    expect(filtrarOrdenes(lista, { desde: "2026-12-01", hasta: "2026-12-05" }).map((x) => x.id)).toEqual([4, 5]);
    expect(filtrarOrdenes(lista, { q: "BETO" }).map((x) => x.id)).toEqual([3, 4]);
    expect(nombreMes("2026-12")).toBe("diciembre 2026");
  });
});

describe("repesca", () => {
  it("solo cuenta los cursos que la persona todavía no tiene", () => {
    const comprados = cursosComprados(lista, new Map([["BETO@x.com", new Set(["power"])]]));
    expect(cursosFaltantes(lista[0], comprados)).toEqual([]); // Ana pagó después
    expect(cursosFaltantes(lista[3], comprados).map((c) => c.slug)).toEqual(["gemini"]);
    const grupos = agruparRepesca(lista, comprados);
    expect(grupos).toHaveLength(1);
    expect(grupos[0].ordenes.map((x) => x.id)).toEqual([3, 4]);
    expect(grupos[0].cursos.map((c) => c.slug)).toEqual(["claude", "gemini"]);
  });
});
