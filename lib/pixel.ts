// Píxel de Meta (Facebook e Instagram): mide visitas y compras que vienen de los anuncios.
// Solo se carga si NEXT_PUBLIC_META_PIXEL_ID está cargada en Vercel y la persona aceptó las cookies de medición.
// Nunca en el campus.

export const PIXEL_ID = /^\d{6,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "") ? process.env.NEXT_PUBLIC_META_PIXEL_ID! : null;

/** Elección guardada en el navegador: "si", "no" o null (todavía no eligió). */
export const CONSENTIMIENTO = "diaria_cookies";
export const EVENTO_CONSENTIMIENTO = "diaria:cookies";

type Fbq = (...args: unknown[]) => void;

/** Registra un evento estándar de Meta (si el píxel está cargado; si no, no hace nada). */
export function pixel(evento: "AddToCart" | "InitiateCheckout" | "Purchase", datos?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (fbq) fbq("track", evento, datos);
}
