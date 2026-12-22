import { describe, expect, it } from "vitest";
import {
  aPesos, cotizacionDel, faltantes, filtrarMovimientos, leerCategoria, leerCotizacion, leerFecha, leerImportacion, leerMonto,
  periodos, repartirOrden, resumenBalance, sumarMesesDia, type Movimiento,
} from "./balance";

describe("gastos recurrentes", () => {
  it("suma meses conservando el día", () => {
    expect(sumarMesesDia("2026-12-31", 2)).toBe("2027-02-28");
    expect(sumarMesesDia("2026-12-10", 1)).toBe("2027-01-10");
    expect(sumarMesesDia("2027-01-31", 13)).toBe("2028-02-29");
  });
  it("genera los períodos hasta hoy o hasta la baja", () => {
    expect(periodos({ id: 1, frequency: "mensual", startDate: "2026-10-10", endDate: null }, "2027-01-09")).toEqual(["2026-10-10", "2026-11-10", "2026-12-10"]);
    expect(periodos({ id: 1, frequency: "mensual", startDate: "2026-10-10", endDate: "2026-11-15" }, "2027-03-01")).toHaveLength(2);
    expect(periodos({ id: 2, frequency: "anual", startDate: "2025-12-13", endDate: null }, "2027-01-01")).toEqual(["2025-12-13", "2026-12-13"]);
  });
  it("no repite los existentes ni los borrados", () => {
    const reglas = [{ id: 1, frequency: "mensual" as const, startDate: "2026-11-10", endDate: null }];
    expect(faltantes(reglas, [{ ruleId: 1, date: "2026-11-10" }, { ruleId: null, date: "2026-12-10" }], "2027-01-20")).toEqual([
      { ruleId: 1, date: "2026-12-10" },
      { ruleId: 1, date: "2027-01-10" },
    ]);
  });
});

describe("dólar", () => {
  const c = [{ day: "2026-12-01", rate: 1000 }, { day: "2026-12-15", rate: 1050 }];
  it("usa la cotización del día o la anterior", () => {
    expect(cotizacionDel(c, "2026-12-10")).toBe(1000);
    expect(cotizacionDel(c, "2026-12-15")).toBe(1050);
    expect(cotizacionDel(c, "2027-01-01")).toBe(1050);
    expect(cotizacionDel(c, "2026-11-01")).toBe(1000);
    expect(cotizacionDel([], "2026-11-01")).toBeNull();
  });
  it("pasa a pesos", () => {
    expect(aPesos(18.59, "USD", 1050)).toBe(19519.5);
    expect(aPesos(8500, "ARS", null)).toBe(8500);
    expect(aPesos(20, "USD", null)).toBe(0);
  });
  it("lee la respuesta de la cotización", () => {
    expect(leerCotizacion({ compra: 1020, venta: 1060.5 })).toBe(1060.5);
    expect(leerCotizacion({ error: "x" })).toBeNull();
    expect(leerCotizacion(null)).toBeNull();
  });
});

describe("totales", () => {
  const m: Movimiento[] = [
    { tipo: "ingreso", fecha: "2026-12-20", detalle: "COM-1", grupo: "Claude", monto: 25000, moneda: "ARS", pesos: 25000, frecuencia: "unica" },
    { tipo: "gasto", fecha: "2026-12-10", detalle: "Dominio", grupo: "software", monto: 8500, moneda: "ARS", pesos: 8500, frecuencia: "anual" },
    { tipo: "gasto", fecha: "2026-12-21", detalle: "Percepción", grupo: "percepciones", monto: 881.83, moneda: "ARS", pesos: 881.83, frecuencia: "unica" },
    { tipo: "gasto", fecha: "2027-01-10", detalle: "Claude", grupo: "software", monto: 18.59, moneda: "USD", pesos: 19519.5, frecuencia: "mensual" },
  ];
  it("calcula ingresos, gastos y saldo", () => {
    const r = resumenBalance(filtrarMovimientos(m, { mes: "2026-12" }));
    expect([r.ingresos, r.gastos, r.saldo, r.percepciones]).toEqual([25000, 9381.83, 15618.17, 881.83]);
    expect(r.gastosPorCategoria[0]).toEqual({ clave: "software", valor: 8500 });
  });
  it("filtra por tipo, categoría, moneda y frecuencia", () => {
    expect(filtrarMovimientos(m, { tipo: "gasto" })).toHaveLength(3);
    expect(filtrarMovimientos(m, { categoria: "software" })).toHaveLength(2);
    expect(filtrarMovimientos(m, { moneda: "USD" })).toHaveLength(1);
    expect(filtrarMovimientos(m, { frecuencia: "mensual", desde: "2027-01-01" })).toHaveLength(1);
  });
  it("reparte el descuento entre los cursos", () => {
    expect(repartirOrden([{ title: "A", price: 25000 }, { title: "B", price: 25000 }, { title: "C", price: 25000 }], 67500)).toEqual([
      { title: "A", monto: 22500 }, { title: "B", monto: 22500 }, { title: "C", monto: 22500 },
    ]);
  });
});

describe("importación desde Excel", () => {
  it("lee fechas y montos", () => {
    expect(leerFecha("10/12/2026")).toBe("2026-12-10");
    expect(leerFecha("1/1/27")).toBe("2027-01-01");
    expect(leerFecha("31/02/2026")).toBeNull();
    expect(leerMonto("$7.484,58")).toBe(7484.58);
    expect(leerMonto("18,59")).toBe(18.59);
    expect(leerMonto("8500")).toBe(8500);
    expect(leerMonto("42.968")).toBe(42968);
    expect(leerMonto("-$881,83")).toBe(881.83);
  });
  it("deduce el tipo del detalle", () => {
    expect(leerCategoria("", "Pauta Linkedin")).toBe("publicidad");
    expect(leerCategoria("", "Registro INPI")).toBe("impuestos");
    expect(leerCategoria("", "Percep perc rg 5617")).toBe("percepciones");
    expect(leerCategoria("", "Mercapago Gestión")).toBe("comisiones");
    expect(leerCategoria("", "Git Hub")).toBe("software");
  });
  it("lee filas pegadas con encabezado y avisa errores", () => {
    const texto = "Fecha\tDetalle\tTipo\tMonto\tMoneda\tFrecuencia\n10/12/2026\tClaude\t\t18,59\tUSD\tMensual\n\n13/12/2026\tRegistro INPI\t\t42968\tARS\tAnual\n\tVercel\t\t20\tUSD\tMensual\n99/99/2026\tMal\t\t1\tARS\t\n19/12/2026\tSin monto\t\t\tARS\t";
    const r = leerImportacion(texto, "2026-12-22");
    expect(r.filas.map((f) => [f.date, f.detail, f.category, f.amount, f.currency, f.frequency])).toEqual([
      ["2026-12-10", "Claude", "software", 18.59, "USD", "mensual"],
      ["2026-12-13", "Registro INPI", "impuestos", 42968, "ARS", "anual"],
      ["2026-12-22", "Vercel", "software", 20, "USD", "mensual"],
    ]);
    expect(r.errores).toHaveLength(2);
  });
});
