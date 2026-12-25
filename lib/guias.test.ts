import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { GUIAS, GUIA_PRECIO_ARS, PREFIJO_GUIA, separarCarrito } from "./guias";
import { quote, type PricedItem } from "./pricing";
import { guiasTexto } from "./email/plantillas";

const curso = (slug: string): PricedItem => ({ slug, title: slug, priceArs: 25000, priceUsd: 15 });
const guia: PricedItem = { slug: "g", title: "Guía", priceArs: GUIA_PRECIO_ARS, priceUsd: 10, tipo: "guia" };

describe("Guías DIARIA", () => {
  it("cada guía disponible tiene su PDF base y su portada; slugs y números únicos", () => {
    expect(new Set(GUIAS.map((g) => g.slug)).size).toBe(GUIAS.length);
    expect(new Set(GUIAS.map((g) => g.numero)).size).toBe(GUIAS.length);
    for (const g of GUIAS) {
      expect(existsSync(path.join("public", g.portada))).toBe(true);
      if (g.archivo) expect(existsSync(path.join("contenido", "guias", g.archivo))).toBe(true);
      for (const m of g.muestras) expect(existsSync(path.join("public", m))).toBe(true);
    }
  });

  it("el carrito separa cursos y guías disponibles (las próximas no se pueden comprar)", () => {
    const disponible = GUIAS.find((g) => g.archivo)!;
    const proxima = GUIAS.find((g) => !g.archivo);
    const claves = ["claude", PREFIJO_GUIA + disponible.slug, PREFIJO_GUIA + "no-existe", PREFIJO_GUIA + disponible.slug];
    if (proxima) claves.push(PREFIJO_GUIA + proxima.slug);
    const r = separarCarrito(claves);
    expect(r.cursos).toEqual(["claude"]);
    expect(r.guias.map((g) => g.slug)).toEqual([disponible.slug]);
  });

  it("las guías tienen su propio 10% desde 3 guías y no reciben códigos", () => {
    const q1 = quote([curso("a"), curso("b"), guia], null, {});
    expect(q1.rate).toBe(0);
    expect(q1.totalArs).toBe(50000 + GUIA_PRECIO_ARS);
    const q2 = quote([curso("a"), curso("b"), curso("c"), guia], null, {});
    expect(q2.discountArs).toBe(7500);
    expect(q2.totalArs).toBe(75000 - 7500 + GUIA_PRECIO_ARS);
    const q3 = quote([guia], "DIARIA30", { DIARIA30: 0.3 });
    expect(q3.totalArs).toBe(GUIA_PRECIO_ARS);
    const q4 = quote([guia, guia, guia, curso("a")], null, {});
    expect(q4.rateGuias).toBe(0.1);
    expect(q4.rate).toBe(0);
    expect(q4.totalArs).toBe(25000 + Math.round(GUIA_PRECIO_ARS * 3 * 0.9));
    expect(quote([guia, guia, guia], null, {}).totalUsd).toBe(27);
  });

  it("el correo menciona dónde descargar la guía", () => {
    expect(guiasTexto([])).toBe("");
    expect(guiasTexto(["Guía N.º 01: CREA"])).toContain("«Mis guías»");
  });
});
