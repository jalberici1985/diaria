import { describe, expect, it } from "vitest";
import { quote, type PricedItem } from "./pricing";

const c = (n: number): PricedItem => ({ slug: `c${n}`, title: `Curso ${n}`, priceArs: 25000, priceUsd: 25 });
const PROMOS = { BIENVENIDA10: 0.1 };

describe("quote", () => {
  it("sin descuento con 1 o 2 cursos", () => {
    const q = quote([c(1), c(2)], null, PROMOS);
    expect(q.totalArs).toBe(50000);
    expect(q.totalUsd).toBe(50);
    expect(q.reason).toBeNull();
  });

  it("10% desde 3 cursos", () => {
    const q = quote([c(1), c(2), c(3)], null, PROMOS);
    expect(q.discountArs).toBe(7500);
    expect(q.totalArs).toBe(67500);
    expect(q.totalUsd).toBe(67.5);
    expect(q.reason).toBe("cantidad");
  });

  it("código promocional con menos de 3 cursos", () => {
    const q = quote([c(1)], "bienvenida10", PROMOS);
    expect(q.totalArs).toBe(22500);
    expect(q.totalUsd).toBe(22.5);
    expect(q.promoCode).toBe("BIENVENIDA10");
    expect(q.reason).toBe("codigo");
  });

  it("los descuentos no se suman: gana el mayor", () => {
    const q = quote([c(1), c(2), c(3)], "VEINTE", { ...PROMOS, VEINTE: 0.2 });
    expect(q.rate).toBe(0.2);
    expect(q.reason).toBe("codigo");
  });

  it("código inválido", () => {
    const q = quote([c(1)], "NOEXISTE", PROMOS);
    expect(q.promoInvalid).toBe(true);
    expect(q.totalArs).toBe(25000);
  });
});

import { REBAJA, precioVigente, rebajaActiva } from "./pricing";
describe("rebaja por tiempo limitado", () => {
  const antes = new Date("2027-02-28T23:00:00-03:00");
  const despues = new Date("2027-03-01T00:00:01-03:00");
  it("baja cursos y guías hasta la fecha y muestra el precio de lista", () => {
    expect(rebajaActiva(antes)).toBe(true);
    expect(precioVigente(25000, 15, "curso", antes)).toEqual({ priceArs: REBAJA.cursoArs, priceUsd: REBAJA.cursoUsd, listArs: 25000, listUsd: 15 });
    expect(precioVigente(12000, 10, "guia", antes)).toEqual({ priceArs: REBAJA.guiaArs, priceUsd: REBAJA.guiaUsd, listArs: 12000, listUsd: 10 });
  });
  it("vuelve sola al precio de lista al terminar", () => {
    expect(rebajaActiva(despues)).toBe(false);
    expect(precioVigente(25000, 15, "curso", despues)).toEqual({ priceArs: 25000, priceUsd: 15, listArs: null, listUsd: null });
  });
  it("no sube un precio propio menor (por ejemplo, de prueba)", () => {
    expect(precioVigente(150, 0.3, "curso", antes)).toEqual({ priceArs: 150, priceUsd: 0.3, listArs: null, listUsd: null });
  });
});
