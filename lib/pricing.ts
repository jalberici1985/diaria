// Único lugar con las reglas de precio. Lo usan el carrito y, en la fase 3, el cobro.
// El servidor siempre recalcula: nunca se confía en montos enviados por el navegador.

export const BULK_MIN_ITEMS = 3;
export const BULK_RATE = 0.1;

/** tipo "guia": las Guías DIARIA tienen precio fijo (no cuentan para el descuento por cantidad ni reciben descuentos) */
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
  /** Descuento aplicado (el mayor entre el descuento por cantidad y el código; no se suman) */
  rate: number;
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

  const subtotalArs = items.reduce((a, c) => a + c.priceArs, 0);
  const subtotalUsd = items.reduce((a, c) => a + c.priceUsd, 0);
  const discountArs = Math.round(cursos.reduce((a, c) => a + c.priceArs, 0) * rate);
  const discountUsd = Math.round(cursos.reduce((a, c) => a + c.priceUsd, 0) * rate * 100) / 100;

  return {
    items,
    subtotalArs,
    subtotalUsd,
    rate,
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
