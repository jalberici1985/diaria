"use server";
// Inicio del pago con Mercado Pago: crea la orden (el total lo calcula el servidor) y devuelve la dirección del checkout.
import { cookies, headers } from "next/headers";
import { SITE_URL } from "@/lib/site";
import { crearOrden } from "@/lib/pagos/ordenes";
import { crearPreferencia, mercadoPagoActivo } from "@/lib/pagos/mercadopago";

export type InicioPago = { ok: true; url: string } | { ok: false; error: string };

// Límite simple por dirección IP (en memoria) para evitar órdenes masivas.
const hits = new Map<string, { n: number; until: number }>();

export async function iniciarPagoMP(slugs: string[], promo: string, nombre: string, correo: string): Promise<InicioPago> {
  if (!mercadoPagoActivo()) return { ok: false, error: "El pago en línea todavía no está habilitado." };
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const hit = hits.get(ip);
  if (!hit || hit.until < now) hits.set(ip, { n: 1, until: now + 3600_000 });
  else if (++hit.n > 20) return { ok: false, error: "Demasiados intentos. Probá de nuevo más tarde." };

  const name = nombre.replace(/\s+/g, " ").trim().slice(0, 90);
  const email = correo.trim().toLowerCase().slice(0, 160);
  if (name.length < 5) return { ok: false, error: "Completá tu nombre y apellido." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Revisá el correo: ahí te llega el acceso al campus." };
  const lista = [...new Set(slugs.filter((s) => typeof s === "string"))].slice(0, 20);
  if (!lista.length) return { ok: false, error: "El carrito está vacío." };

  try {
    const o = await crearOrden({ slugs: lista, promo: promo.slice(0, 40) || null, name, email });
    // en Vercel, la dirección pública; en local, la del navegador
    const base = process.env.VERCEL ? SITE_URL : `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
    const url = await crearPreferencia(
      { code: o.code, name, email, items: o.items.map((i) => ({ id: i.slug, title: i.title, price: i.price })), total: o.total },
      base,
    );
    // este navegador puede ver el resultado de la compra y crear la contraseña sin esperar el correo
    (await cookies()).set(`compra_${o.code}`, o.token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 30 * 24 * 3600,
      path: "/",
    });
    return { ok: true, url };
  } catch (e) {
    console.error("Mercado Pago:", e);
    return { ok: false, error: "No pudimos conectar con Mercado Pago. Probá de nuevo en unos minutos." };
  }
}
