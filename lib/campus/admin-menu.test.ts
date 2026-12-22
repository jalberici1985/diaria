import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { MENU_ADMIN, grupoDeRuta } from "./admin-menu";

describe("menú del panel de administración", () => {
  it("cada sección tiene su página", () => {
    for (const g of MENU_ADMIN) for (const s of g.secciones) expect(existsSync(`app${s.href}/page.tsx`), s.href).toBe(true);
  });
  it("no repite rutas", () => {
    const rutas = MENU_ADMIN.flatMap((g) => g.secciones.map((s) => s.href));
    expect(new Set(rutas).size).toBe(rutas.length);
  });
  it("ubica el grupo de cada ruta", () => {
    expect(grupoDeRuta("/campus/admin/ventas")).toBe("dinero");
    expect(grupoDeRuta("/campus/admin/estudiantes")).toBe("estudiantes");
    expect(grupoDeRuta("/campus/admin/cursos")).toBe("cursos");
    expect(grupoDeRuta("/campus/admin")).toBeNull();
  });
});
