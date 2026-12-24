// Panel de ventas: filtros y «pendientes reales» (compras sin pagar de cursos que esa persona todavía no tiene).
// Funciones puras: la página y las acciones les pasan los datos de la base.

export type OrdenVenta = {
  id: number;
  email: string;
  status: "pendiente" | "pagada" | "rechazada";
  createdAt: Date;
  items: { slug: string; title: string; tipo?: "guia" }[];
};

export type FiltroVentas = { estado?: string; curso?: string; mes?: string; desde?: string; hasta?: string; q?: string };

const ZONA = "America/Argentina/Buenos_Aires";

/** Fecha en Argentina como AAAA-MM-DD (para comparar con los filtros del formulario). */
export const diaAr = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: ZONA });

export const mesAr = (d: Date) => diaAr(d).slice(0, 7);

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const nombreMes = (m: string) => `${MESES[Number(m.slice(5, 7)) - 1] ?? m} ${m.slice(0, 4)}`;

export function filtrarOrdenes<T extends OrdenVenta & { name: string; code: string }>(lista: T[], f: FiltroVentas): T[] {
  const q = (f.q || "").trim().toLowerCase();
  return lista.filter((o) => {
    if (f.estado && o.status !== f.estado) return false;
    if (f.curso && !o.items.some((i) => i.slug === f.curso)) return false;
    const dia = diaAr(o.createdAt);
    if (f.mes && dia.slice(0, 7) !== f.mes) return false;
    if (f.desde && dia < f.desde) return false;
    if (f.hasta && dia > f.hasta) return false;
    if (q && ![o.name, o.email, o.code].some((s) => s.toLowerCase().includes(q))) return false;
    return true;
  });
}

const clave = (email: string) => email.trim().toLowerCase();

/**
 * Cursos que cada correo ya tiene: los de sus compras pagadas más los de sus inscripciones
 * (`inscripciones`: correo → slugs, sale de la base).
 */
export function cursosComprados(lista: OrdenVenta[], inscripciones: Map<string, Set<string>> = new Map()) {
  const m = new Map<string, Set<string>>();
  for (const [email, slugs] of inscripciones) m.set(clave(email), new Set(slugs));
  for (const o of lista)
    if (o.status === "pagada") {
      const s = m.get(clave(o.email)) ?? new Set<string>();
      o.items.forEach((i) => s.add(i.slug));
      m.set(clave(o.email), s);
    }
  return m;
}

/** Cursos de una orden pendiente que esa persona todavía no tiene (vacío: ya los compró después o no hace falta repescar). Las guías no se repescan. */
export function cursosFaltantes(o: OrdenVenta, comprados: Map<string, Set<string>>) {
  if (o.status !== "pendiente") return [];
  const tiene = comprados.get(clave(o.email)) ?? new Set<string>();
  return o.items.filter((i) => i.tipo !== "guia" && !tiene.has(i.slug));
}

/**
 * Agrupa las órdenes pendientes por correo para mandar un solo recordatorio por persona,
 * con todos los cursos que le faltan (sin repetir).
 */
export function agruparRepesca<T extends OrdenVenta>(ordenes: T[], comprados: Map<string, Set<string>>) {
  const grupos = new Map<string, { email: string; ordenes: T[]; cursos: { slug: string; title: string }[] }>();
  for (const o of ordenes) {
    const faltan = cursosFaltantes(o, comprados);
    if (!faltan.length) continue;
    const k = clave(o.email);
    const g = grupos.get(k) ?? { email: o.email.trim(), ordenes: [], cursos: [] };
    g.ordenes.push(o);
    for (const c of faltan) if (!g.cursos.some((x) => x.slug === c.slug)) g.cursos.push(c);
    grupos.set(k, g);
  }
  return [...grupos.values()];
}
