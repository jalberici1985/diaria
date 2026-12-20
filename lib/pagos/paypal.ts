// PayPal (Orders v2) para los pagos desde el exterior, en dólares: orden, consulta, captura y verificación de los avisos.
// Credenciales solo en variables de entorno: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET y PAYPAL_WEBHOOK_ID.
// PAYPAL_ENV=sandbox usa el entorno de prueba de PayPal (sin plata real); sin esa variable, el real.
import type { ItemCobro } from "./mercadopago";

// PAYPAL_API_URL solo existe para las pruebas locales con un servidor simulado
const API =
  process.env.PAYPAL_API_URL || (process.env.PAYPAL_ENV === "sandbox" ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com");

export const paypalActivo = () => !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);

const dolares = (centavos: number) => (centavos / 100).toFixed(2);

/** Reparte el total (ya con descuento) entre los cursos, en centavos, para que la suma dé exacto. */
export function itemsEnDolares(items: ItemCobro[], total: number) {
  const totalCent = Math.round(total * 100);
  const subtotal = items.reduce((a, i) => a + i.price, 0);
  let resto = totalCent;
  return items.map((it, k) => {
    const cent = k === items.length - 1 ? resto : Math.round((it.price * totalCent) / subtotal);
    resto -= cent;
    return { name: it.title.slice(0, 127), sku: it.id.slice(0, 127), quantity: "1", unit_amount: { currency_code: "USD", value: dolares(cent) } };
  });
}

export function cuerpoOrdenPayPal(o: { code: string; items: ItemCobro[]; total: number }, base: string) {
  const items = itemsEnDolares(o.items, o.total);
  const total = dolares(Math.round(o.total * 100));
  return {
    intent: "CAPTURE",
    purchase_units: [
      {
        reference_id: o.code,
        custom_id: o.code,
        invoice_id: o.code,
        description: "Cursos de capacitación docente en línea (DIARIA)",
        soft_descriptor: "DIARIA",
        items: items.map((i) => ({ ...i, category: "DIGITAL_GOODS" })),
        amount: { currency_code: "USD", value: total, breakdown: { item_total: { currency_code: "USD", value: total } } },
      },
    ],
    payment_source: {
      paypal: {
        experience_context: {
          brand_name: "DIARIA",
          locale: "es-XC",
          shipping_preference: "NO_SHIPPING",
          // abre primero el formulario de tarjeta, sin pedir cuenta de PayPal (requiere «Cuenta PayPal opcional» activada en la cuenta del vendedor)
          landing_page: "GUEST_CHECKOUT",
          user_action: "PAY_NOW",
          return_url: `${base}/pago?orden=${o.code}`,
          cancel_url: `${base}/carrito`,
        },
      },
    },
  };
}

let cache: { token: string; vence: number } | null = null;

async function token() {
  if (cache && cache.vence > Date.now()) return cache.token;
  const id = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error("Faltan PAYPAL_CLIENT_ID o PAYPAL_CLIENT_SECRET");
  const r = await fetch(`${API}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`PayPal respondió ${r.status} al pedir el token`);
  const d = (await r.json()) as { access_token: string; expires_in: number };
  cache = { token: d.access_token, vence: Date.now() + (d.expires_in - 120) * 1000 };
  return d.access_token;
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${await token()}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`PayPal respondió ${r.status} en ${path}`);
  return r.json() as Promise<T>;
}

export type OrdenPayPal = {
  id: string;
  status: string;
  links?: { href: string; rel: string }[];
  purchase_units?: {
    reference_id?: string;
    custom_id?: string;
    amount?: { currency_code: string; value: string };
    payments?: { captures?: { id: string; status: string; amount: { currency_code: string; value: string } }[] };
  }[];
};

/** Crea la orden en PayPal. Devuelve su identificador y la dirección donde paga el comprador. */
export async function crearOrdenPayPal(o: Parameters<typeof cuerpoOrdenPayPal>[0], base: string) {
  const r = await api<OrdenPayPal>("/v2/checkout/orders", {
    method: "POST",
    body: JSON.stringify(cuerpoOrdenPayPal(o, base)),
    headers: { "PayPal-Request-Id": o.code, Prefer: "return=minimal" },
  });
  const url = r.links?.find((l) => l.rel === "payer-action" || l.rel === "approve")?.href;
  if (!url) throw new Error("PayPal no devolvió la dirección de pago");
  return { id: r.id, url };
}

export const consultarOrdenPayPal = (id: string) => api<OrdenPayPal>(`/v2/checkout/orders/${encodeURIComponent(id)}`);

/** Cobra una orden que el comprador ya aprobó. Repetirla no cobra dos veces (mismo PayPal-Request-Id). */
export const capturarOrdenPayPal = (id: string) =>
  api<OrdenPayPal>(`/v2/checkout/orders/${encodeURIComponent(id)}/capture`, {
    method: "POST",
    body: "{}",
    headers: { "PayPal-Request-Id": `captura-${id}`, Prefer: "return=representation" },
  });

/** Código de la orden de DIARIA que lleva la orden de PayPal. */
export const codigoDeLaOrden = (p: OrdenPayPal) => p.purchase_units?.[0]?.custom_id ?? p.purchase_units?.[0]?.reference_id ?? null;

/** La orden de PayPal confirma la nuestra solo si está cobrada, en dólares, por el total exacto y con nuestro código. */
export function pagoPayPalConfirmaOrden(p: OrdenPayPal, orden: { code: string; total: number }) {
  const u = p.purchase_units?.[0];
  const captura = u?.payments?.captures?.[0];
  return (
    p.status === "COMPLETED" &&
    codigoDeLaOrden(p) === orden.code &&
    captura?.status === "COMPLETED" &&
    captura.amount.currency_code === "USD" &&
    Math.abs(Number(captura.amount.value) - orden.total) < 0.005
  );
}

/** El cobro fue rechazado o la orden se anuló: la compra queda rechazada. */
export const pagoPayPalRechazado = (p: OrdenPayPal) =>
  p.status === "VOIDED" || ["DECLINED", "FAILED"].includes(p.purchase_units?.[0]?.payments?.captures?.[0]?.status ?? "");

/**
 * Verifica con PayPal que el aviso sea auténtico (firma de PayPal sobre el cuerpo tal cual llegó).
 * El cuerpo se inserta sin volver a serializarlo, como pide PayPal.
 */
export async function avisoPayPalValido(h: Headers, cuerpo: string) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) return false;
  const campos = {
    auth_algo: h.get("paypal-auth-algo"),
    cert_url: h.get("paypal-cert-url"),
    transmission_id: h.get("paypal-transmission-id"),
    transmission_sig: h.get("paypal-transmission-sig"),
    transmission_time: h.get("paypal-transmission-time"),
    webhook_id: webhookId,
  };
  if (Object.values(campos).some((v) => !v)) return false;
  const body = `${JSON.stringify(campos).slice(0, -1)},"webhook_event":${cuerpo}}`;
  try {
    const r = await api<{ verification_status: string }>("/v1/notifications/verify-webhook-signature", { method: "POST", body });
    return r.verification_status === "SUCCESS";
  } catch {
    return false;
  }
}
