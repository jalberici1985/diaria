import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIAS, GUIAS_TODAS, guiaDelCurso, guiaPorSlug, guiaPorSlugTodas } from "./guias";
import { KITS } from "./kits";

describe("guías en borrador", () => {
  const borradores = GUIAS_TODAS.filter((g) => g.borrador);

  it("no se muestran al público ni entran al carrito o al combo", () => {
    for (const g of borradores) {
      expect(GUIAS.some((x) => x.slug === g.slug)).toBe(false);
      expect(guiaPorSlug(g.slug)).toBeNull();
      expect(guiaDelCurso(g.curso.slug)?.slug).not.toBe(g.slug);
    }
  });

  it("el administrador las puede descargar con su PDF, su portada y su kit", () => {
    for (const g of borradores) {
      expect(guiaPorSlugTodas(g.slug)?.slug).toBe(g.slug);
      expect(existsSync(`contenido/guias/${g.archivo}`)).toBe(true);
      expect(existsSync(`public${g.portada}`)).toBe(true);
      expect(KITS[g.slug]?.recursos).toHaveLength(10);
      expect(existsSync(`contenido/kits/${KITS[g.slug].archivo}`)).toBe(true);
    }
  });
});
