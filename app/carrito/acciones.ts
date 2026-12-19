"use server";
// Inicio del pago: crea la orden (el total lo calcula el servidor) y devuelve la dirección del checkout.
// Mercado Pago cobra en pesos (Argentina); PayPal, en dólares (desde el exterior).
import { cookies, headers } from "next/headers";
import { SITE_URL } from "@/lib/site";
import { crearOrden, guardarIdPayPal, type Moneda } from "@/lib/pagos/ordenes";
import { crearPreferencia, mercadoPagoActivo } from "@/lib/pagos/mercadopago";
import { crearOrdenPayPal, paypalActivo } from "@/lib/pagos/paypal";

export type InicioPago = { ok: true; url: string } | { ok: false; error: string };

// Límite simple por dirección IP (en memoria) para evitar órdenes masivas.
const hits = new Map<string, { n: number; until: number }>();

type Datos = { lista: string[]; promo: string | null; name: string; email: string; base: string };

/** Valida los datos del comprador y el límite de intentos. Devuelve los datos limpios o el error para mostrar. */
async function validar(slugs: string[], promo: string, nombre: string, correo: string): Promise<Datos | { error: string }> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const hit = hits.get(ip);
  if (!hit || hit.until < now) hits.set(ip, { n: 1, until: now + 3600_000 });
  else if (++hit.n > 20) return { error: "Demasiados intentos. Probá de nuevo más tarde." };

  const name = nombre.replace(/\s+/g, " ").trim().slice(0, 90);
  const email = correo.trim().toLowerCase().slice(0, 160);
  if (name.length < 5) return { error: "Completá tu nombre y apellido." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Revisá el correo: ahí te llega el acceso al campus." };
  const lista = [...new Set(slugs.filter((s) => typeof s === "string"))].slice(0, 20);
  if (!lista.length) return { error: "El carrito está vacío." };
  // en Vercel, la dirección pública; en local, la del navegador
  const base = process.env.VERCEL ? SITE_URL : `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  return { lista, promo: promo.slice(0, 40) || null, name, email, base };
}

/** Este navegador puede ver el resultado de la compra y crear la contraseña sin esperar el correo. */
async function recordarCompra(code: string, token: string) {
  (await cookies()).set(`compra_${code}`, token, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 30 * 24 * 3600, path: "/" });
}

async function nuevaOrden(d: Datos, moneda: Moneda) {
  return crearOrden({ slugs: d.lista, promo: d.promo, name: d.name, email: d.email, moneda });
}

export async function iniciarPagoMP(slugs: string[], promo: string, nombre: string, correo: string): Promise<InicioPago> {
  if (!mercadoPagoActivo()) return { ok: false, error: "El pago en línea todavía no está habilitado." };
  const d = await validar(slugs, promo, nombre, correo);
  if ("error" in d) return { ok: false, error: d.error };
  try {
    const o = await nuevaOrden(d, "ARS");
    const url = await crearPreferencia(
      { code: o.code, name: d.name, email: d.email, items: o.items.map((i) => ({ id: i.slug, title: i.title, price: i.price })), total: o.total },
      d.base,
    );
    await recordarCompra(o.code, o.token);
    return { ok: true, url };
  } catch (e) {
    console.error("Mercado Pago:", e);
    return { ok: false, error: "No pudimos conectar con Mercado Pago. Probá de nuevo en unos minutos." };
  }
}

export async function iniciarPagoPayPal(slugs: string[], promo: string, nombre: string, correo: string): Promise<InicioPago> {
  if (!paypalActivo()) return { ok: false, error: "El pago desde el exterior todavía no está habilitado." };
  const d = await validar(slugs, promo, nombre, correo);
  if ("error" in d) return { ok: false, error: d.error };
  try {
    const o = await nuevaOrden(d, "USD");
    const pp = await crearOrdenPayPal({ code: o.code, items: o.items.map((i) => ({ id: i.slug, title: i.title, price: i.price })), total: o.total }, d.base);
    await guardarIdPayPal(o.code, pp.id);
    await recordarCompra(o.code, o.token);
    return { ok: true, url: pp.url };
  } catch (e) {
    console.error("PayPal:", e);
    return { ok: false, error: "No pudimos conectar con PayPal. Probá de nuevo en unos minutos." };
  }
}
