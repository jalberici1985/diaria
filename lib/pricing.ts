// Único lugar con las reglas de precio. Lo usan el carrito y, en la fase 3, el cobro.
// El servidor siempre recalcula: nunca se confía en montos enviados por el navegador.

export const BULK_MIN_ITEMS = 3;
export const BULK_RATE = 0.1;

/** tipo "guia": las Guías DIARIA tienen su propio descuento por cantidad (10% desde 3 guías) y no reciben códigos promocionales */
export type PricedItem = {
  slug: string;
  title: string;
  priceArs: number;
  priceUsd: number;
  banner?: string | null;
  tipo?: "curso" | "guia";
  href?: string;
};

export type Quote = {
  items: PricedItem[];
  subtotalArs: number;
  subtotalUsd: number;
  /** Descuento de los cursos (el mayor entre el descuento por cantidad y el código; no se suman) */
  rate: number;
  /** Descuento de las guías: por cantidad, contando solo guías */
  rateGuias: number;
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
  const discountArs = Math.round(suma(cursos, "priceArs") * rate) + Math.round(suma(guias, "priceArs") * rateGuias);
  const discountUsd = Math.round((suma(cursos, "priceUsd") * rate + suma(guias, "priceUsd") * rateGuias) * 100) / 100;

  return {
    items,
    subtotalArs,
    subtotalUsd,
    rate,
    rateGuias,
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
