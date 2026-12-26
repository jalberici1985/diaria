import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIAS, GUIA_PRECIO_ARS, GUIA_PRECIO_USD, guiaDelCurso } from "./guias";
import { KITS } from "./kits";
import { COMBO_GUIA_ARS, COMBO_GUIA_USD, quote, type PricedItem } from "./pricing";
import { codigoHtml, codigoTexto } from "./email/plantillas";

const curso = (slug: string): PricedItem => ({ slug, title: slug, priceArs: 25000, priceUsd: 15, tipo: "curso" });
const guia = (slug: string, cursoSlug: string): PricedItem => ({ slug: "guia:" + slug, title: slug, priceArs: GUIA_PRECIO_ARS, priceUsd: GUIA_PRECIO_USD, tipo: "guia", cursoSlug });

describe("combo curso + guía", () => {
  it("la guía de un curso que está en el carrito sale a precio de combo", () => {
    const q = quote([curso("claude"), guia("g3", "claude")], null, {});
    expect(q.totalArs).toBe(25000 + COMBO_GUIA_ARS);
    expect(q.totalUsd).toBe(15 + COMBO_GUIA_USD);
    expect(q.combos).toEqual(["guia:g3"]);
    expect(q.totalArs).toBeLessThan(25000 + GUIA_PRECIO_ARS);
  });

  it("sin su curso, la guía va a precio normal", () => {
    const q = quote([curso("otro"), guia("g3", "claude")], null, {});
    expect(q.totalArs).toBe(25000 + GUIA_PRECIO_ARS);
    expect(q.combos).toEqual([]);
  });

  it("el combo convive con el 10 % de los cursos y con los códigos (que siguen siendo solo para cursos)", () => {
    const q = quote([curso("a"), curso("b"), curso("claude"), guia("g3", "claude")], null, {});
    expect(q.totalArs).toBe(Math.round(75000 * 0.9) + COMBO_GUIA_ARS);
    const c = quote([curso("claude"), guia("g3", "claude")], "X", { X: 0.15 });
    expect(c.totalArs).toBe(Math.round(25000 * 0.85) + COMBO_GUIA_ARS);
  });

  it("cada guía a la venta tiene su curso para el combo y su kit de 10 recursos con el ZIP", () => {
    for (const g of GUIAS.filter((x) => x.archivo)) {
      expect(guiaDelCurso(g.curso.slug)?.slug).toBe(g.slug);
      const k = KITS[g.slug];
      expect(k?.recursos).toHaveLength(10);
      expect(existsSync(`contenido/kits/${k.archivo}`)).toBe(true);
    }
  });

  it("el código del correo aparece solo cuando hay código", () => {
    expect(codigoTexto(null)).toBe("");
    const c = { code: "GRACIAS-ABCD-EFGH", hasta: new Date("2027-01-31T12:00:00Z") };
    expect(codigoTexto(c, "https://x")).toContain("GRACIAS-ABCD-EFGH")
    expect(codigoHtml(c, "https://x")).toContain("/cursos?codigo=GRACIAS-ABCD-EFGH");
  });
});
