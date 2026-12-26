import "server-only";
import { getCoursesBySlugs } from "@/lib/catalog";
import { GUIA_PRECIO_ARS, GUIA_PRECIO_USD, PREFIJO_GUIA, nombreGuia, separarCarrito } from "@/lib/guias";
import type { PricedItem } from "@/lib/pricing";

/** Lo elegido en el carrito (cursos y guías), en el orden del carrito, con precios del servidor. */
export async function itemsDelCarrito(claves: string[]) {
  const { cursos, guias } = separarCarrito(claves);
  const rows = await getCoursesBySlugs(cursos);
  const items: (PricedItem & { id: number; clave: string })[] = [
    ...rows.map((c) => ({
      id: c.id,
      clave: c.slug,
      slug: c.slug,
      title: c.title,
      priceArs: c.priceArs,
      priceUsd: c.priceUsd,
      banner: c.banner,
      tipo: "curso" as const,
      href: `/cursos/${c.slug}`,
    })),
    ...guias.map((g) => ({
      id: 0,
      clave: PREFIJO_GUIA + g.slug,
      slug: g.slug,
      title: nombreGuia(g),
      priceArs: GUIA_PRECIO_ARS,
      priceUsd: GUIA_PRECIO_USD,
      banner: g.portada,
      tipo: "guia" as const,
      href: `/biblioteca/${g.slug}`,
      cursoSlug: g.curso.slug,
    })),
  ];
  return items.sort((a, b) => claves.indexOf(a.clave) - claves.indexOf(b.clave));
}
