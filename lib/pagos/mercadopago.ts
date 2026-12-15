// Mercado Pago (Checkout Pro): preferencia de pago, consulta del pago y firma de las notificaciones.
// Credenciales solo en variables de entorno: MP_ACCESS_TOKEN y MP_WEBHOOK_SECRET.
import { createHmac, timingSafeEqual } from "node:crypto";

// MP_API_URL solo existe para las pruebas locales con un servidor simulado
const API = process.env.MP_API_URL || "https://api.mercadopago.com";

export type ItemCobro = { id: string; title: string; price: number };

export const mercadoPagoActivo = () => !!process.env.MP_ACCESS_TOKEN;

/** Reparte el total (ya con descuento) entre los cursos para que la suma dé exacto. Montos en pesos, sin centavos. */
export function itemsConDescuento(items: ItemCobro[], total: number) {
  const subtotal = items.reduce((a, i) => a + i.price, 0);
  let resto = total;
  return items.map((it, k) => {
    const monto = k === items.length - 1 ? resto : Math.round((it.price * total) / subtotal);
    resto -= monto;
    return { id: it.id, title: it.title, quantity: 1, unit_price: monto, currency_id: "ARS" };
  });
}

export function cuerpoPreferencia(o: { code: string; name: string; email: string; items: ItemCobro[]; total: number }, base: string) {
  return {
    items: itemsConDescuento(o.items, o.total),
    payer: { name: o.name, email: o.email },
    external_reference: o.code,
    back_urls: {
      success: `${base}/pago?orden=${o.code}`,
      pending: `${base}/pago?orden=${o.code}`,
      failure: `${base}/pago?orden=${o.code}`,
    },
    auto_return: "approved",
    notification_url: `${base}/api/mercadopago/webhook?source_news=webhooks`,
    statement_descriptor: "DIARIA",
    metadata: { orden: o.code },
  };
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) throw new Error("Falta MP_ACCESS_TOKEN");
  const r = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Mercado Pago respondió ${r.status} en ${path}`);
  return r.json() as Promise<T>;
}

/** Crea la preferencia y devuelve la dirección del checkout de Mercado Pago. */
export async function crearPreferencia(o: Parameters<typeof cuerpoPreferencia>[0], base: string) {
  const p = await api<{ init_point: string }>("/checkout/preferences", {
    method: "POST",
    body: JSON.stringify(cuerpoPreferencia(o, base)),
    headers: { "X-Idempotency-Key": o.code },
  });
  return p.init_point;
}

export type PagoMP = { id: number; status: string; transaction_amount: number; currency_id: string; external_reference: string | null };

export const consultarPago = (id: string) => api<PagoMP>(`/v1/payments/${encodeURIComponent(id)}`);

/**
 * Verifica la firma x-signature de una notificación (HMAC SHA-256 con la clave secreta del panel de Mercado Pago).
 * Plantilla: "id:<data.id>;request-id:<x-request-id>;ts:<ts>;" (se omiten las partes que no vienen).
 */
export function firmaValida(xSignature: string | null, xRequestId: string | null, dataId: string | null, secret: string) {
  if (!xSignature || !secret) return false;
  const partes = Object.fromEntries(
    xSignature.split(",").map((p) => {
      const [k, ...v] = p.split("=");
      return [k.trim(), v.join("=").trim()];
    }),
  );
  if (!partes.ts || !partes.v1) return false;
  let plantilla = "";
  if (dataId) plantilla += `id:${/^[a-z0-9]+$/i.test(dataId) ? dataId.toLowerCase() : dataId};`;
  if (xRequestId) plantilla += `request-id:${xRequestId};`;
  plantilla += `ts:${partes.ts};`;
  const esperado = createHmac("sha256", secret).update(plantilla).digest("hex");
  const a = Buffer.from(esperado);
  const b = Buffer.from(partes.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** El pago confirma la orden solo si está aprobado, en pesos, por el total exacto y con la referencia correcta. */
export function pagoConfirmaOrden(p: PagoMP, orden: { code: string; total: number }) {
  return (
    p.status === "approved" &&
    p.currency_id === "ARS" &&
    p.external_reference === orden.code &&
    Math.abs(Number(p.transaction_amount) - orden.total) < 0.01
  );
}
