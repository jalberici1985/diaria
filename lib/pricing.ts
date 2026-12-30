// Único lugar con las reglas de precio. Lo usan el carrito y, en la fase 3, el cobro.
// El servidor siempre recalcula: nunca se confía en montos enviados por el navegador.

export const BULK_MIN_ITEMS = 3;
export const BULK_RATE = 0.1;

/**
 * Combo curso + guía: la guía relacionada con un curso que está en el mismo carrito se cobra a este precio
 * (en lugar de $12.000 / US$ 10). Curso + guía = $33.000 / US$ 22 en vez de $37.000 / US$ 25.
 */
export const COMBO_GUIA_ARS = 8000;
export const COMBO_GUIA_USD = 7;

/**
 * Rebaja por tiempo limitado (aprobada por el director el 30/12/2026): precio de lista tachado y precio promocional.
 * Rige hasta `hasta` (hora de Argentina) y después el sitio vuelve solo a los precios de lista.
 * Solo baja precios: un curso con precio propio menor (por ejemplo, de prueba) queda como está.
 * El descuento por cantidad y el combo curso + guía se calculan sobre el precio rebajado.
 */
export const REBAJA = {
  hasta: "2027-02-28T23:59:59-03:00",
  cursoArs: 19999,
  cursoUsd: 12.99,
  guiaArs: 9999,
  guiaUsd: 8.99,
};

export const rebajaActiva = (ahora: Date = new Date()) => ahora.getTime() <= new Date(REBAJA.hasta).getTime();

/** «28/02»: último día de la rebaja, para mostrar. */
export const finRebaja = () => {
  const [, m, d] = REBAJA.hasta.slice(0, 10).split("-");
  return `${d}/${m}`;
};

export type PrecioVigente = { priceArs: number; priceUsd: number; listArs: number | null; listUsd: number | null };

/** Precio que se cobra hoy y, si hay rebaja, el de lista para mostrarlo tachado. */
export function precioVigente(listArs: number, listUsd: number, tipo: "curso" | "guia" = "curso", ahora: Date = new Date()): PrecioVigente {
  if (!rebajaActiva(ahora)) return { priceArs: listArs, priceUsd: listUsd, listArs: null, listUsd: null };
  const ars = Math.min(listArs, tipo === "guia" ? REBAJA.guiaArs : REBAJA.cursoArs);
  const usd = Math.min(listUsd, tipo === "guia" ? REBAJA.guiaUsd : REBAJA.cursoUsd);
  return { priceArs: ars, priceUsd: usd, listArs: ars < listArs ? listArs : null, listUsd: usd < listUsd ? listUsd : null };
}

/** Código personal del correo de bienvenida: 15 % en el próximo curso, un solo uso, vale 30 días. */
export const GRACIAS_RATE = 0.15;
export const GRACIAS_DIAS = 30;

/** tipo "guia": las Guías DIARIA tienen su propio descuento por cantidad (10% desde 3 guías) y no reciben códigos promocionales */
export type PricedItem = {
  slug: string;
  title: string;
  priceArs: number;
  priceUsd: number;
  banner?: string | null;
  tipo?: "curso" | "guia";
  href?: string;
  /** Precio de lista, solo si hoy rige una rebaja (para mostrarlo tachado) */
  listArs?: number | null;
  listUsd?: number | null;
  /** Solo guías: slug del curso relacionado (para el combo curso + guía) */
  cursoSlug?: string;
};

export type Quote = {
  items: PricedItem[];
  subtotalArs: number;
  subtotalUsd: number;
  /** Descuento de los cursos (el mayor entre el descuento por cantidad y el código; no se suman) */
  rate: number;
  /** Descuento de las guías: por cantidad, contando solo guías */
  rateGuias: number;
  /** Guías con precio de combo (su curso relacionado está en el carrito) */
  combos: string[];
  /** Descuento de los cursos y de las guías por separado (para mostrar el detalle) */
  discountCursosArs: number;
  discountGuiasArs: number;
  reason: "cantidad" | "codigo" | null;
  discountArs: number;
  discountUsd: number;
  totalArs: number;
  totalUsd: number;
  promoCode: string | null;
  promoInvalid: boolean;
};

export function quote(items: PricedItem[], promoCode: string | null, promos: Record<string, number>): Quote {
  const code = promoCode?.trim().toUpperCase() || null;
  const promoRate = code ? promos[code] ?? 0 : 0;
  const cursos = items.filter((i) => i.tipo !== "guia");
  const bulkRate = cursos.length >= BULK_MIN_ITEMS ? BULK_RATE : 0;
  const rate = cursos.length ? Math.max(bulkRate, promoRate) : 0;
  const reason = rate === 0 ? null : bulkRate >= promoRate ? "cantidad" : "codigo";
  const guias = items.filter((i) => i.tipo === "guia");
  const rateGuias = guias.length >= BULK_MIN_ITEMS ? BULK_RATE : 0;

  const subtotalArs = items.reduce((a, c) => a + c.priceArs, 0);
  const subtotalUsd = items.reduce((a, c) => a + c.priceUsd, 0);
  const suma = (l: PricedItem[], k: "priceArs" | "priceUsd") => l.reduce((a, c) => a + c[k], 0);
  // cada guía recibe el mayor de sus descuentos: el combo (si su curso está en el carrito) o el 10 % por cantidad
  const enCarrito = new Set(cursos.map((c) => c.slug));
  const combos: string[] = [];
  let guiasArs = 0;
  let guiasUsd = 0;
  for (const g of guias) {
    const combo = !!g.cursoSlug && enCarrito.has(g.cursoSlug);
    const dArs = Math.max(combo ? Math.max(g.priceArs - COMBO_GUIA_ARS, 0) : 0, g.priceArs * rateGuias);
    const dUsd = Math.max(combo ? Math.max(g.priceUsd - COMBO_GUIA_USD, 0) : 0, g.priceUsd * rateGuias);
    if (combo && g.priceArs - COMBO_GUIA_ARS >= g.priceArs * rateGuias) combos.push(g.slug);
    guiasArs += dArs;
    guiasUsd += dUsd;
  }
  const discountCursosArs = Math.round(suma(cursos, "priceArs") * rate);
  const discountGuiasArs = Math.round(guiasArs);
  const discountArs = discountCursosArs + discountGuiasArs;
  const discountUsd = Math.round((suma(cursos, "priceUsd") * rate + guiasUsd) * 100) / 100;

  return {
    items,
    subtotalArs,
    subtotalUsd,
    rate,
    rateGuias,
    combos,
    discountCursosArs,
    discountGuiasArs,
    reason,
    discountArs,
    discountUsd,
    totalArs: subtotalArs - discountArs,
    totalUsd: Math.round((subtotalUsd - discountUsd) * 100) / 100,
    promoCode: code && promoRate ? code : null,
    promoInvalid: !!code && !promoRate,
  };
}

export const formatArs = (n: number) => `$${n.toLocaleString("es-AR")} ARS`;
export const formatUsd = (n: number) =>
  `US$ ${n.toLocaleString("es-AR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
