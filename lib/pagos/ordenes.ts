import "server-only";
import { correoAutomatico } from "@/lib/email/enviar";
import { enviarBienvenida } from "@/lib/email/bienvenida-envio";
import { SITE_URL } from "@/lib/site";
import { nuevoVencimiento, renovarAcceso } from "@/lib/campus/inscripcion";
import { and, eq, ne } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { getActivePromos, getCoursesBySlugs } from "@/lib/catalog";
import { quote } from "@/lib/pricing";
import { hashToken, newAccessToken, readableCode } from "@/lib/auth/token";
import { consultarPago, pagoConfirmaOrden } from "./mercadopago";

export type ItemOrden = { id: number; slug: string; title: string; price: number };

/** Crea la orden en pesos con el total calculado en el servidor. Devuelve el código y el secreto para el navegador. */
export async function crearOrden(d: { slugs: string[]; promo: string | null; name: string; email: string }) {
  const [rows, promos] = await Promise.all([getCoursesBySlugs(d.slugs), getActivePromos()]);
  if (!rows.length) throw new Error("El carrito está vacío.");
  const q = quote(
    rows.map((c) => ({ slug: c.slug, title: c.title, priceArs: c.priceArs, priceUsd: c.priceUsd })),
    d.promo,
    promos,
  );
  const items: ItemOrden[] = rows.map((c) => ({ id: c.id, slug: c.slug, title: c.title, price: c.priceArs }));
  const code = readableCode("COM");
  const { token, hash } = newAccessToken();
  await db.insert(schema.orders).values({
    code,
    email: d.email,
    name: d.name,
    items,
    currency: "ARS",
    subtotal: String(q.subtotalArs),
    discount: String(q.discountArs),
    total: String(q.totalArs),
    promoCode: q.promoCode,
    provider: "mercadopago",
    browserHash: hash,
  });
  return { code, token, items, total: q.totalArs };
}

export async function ordenPorCodigo(code: string) {
  const [o] = await db.select().from(schema.orders).where(eq(schema.orders.code, code));
  return o ?? null;
}

export const navegadorDeLaOrden = (o: { browserHash: string }, token: string | undefined) => !!token && hashToken(token) === o.browserHash;

/**
 * Consulta el pago en Mercado Pago y, si corresponde a la orden, la marca pagada, crea la cuenta del estudiante
 * (si no existe) y lo inscribe en los cursos. Es idempotente: se puede llamar desde el webhook y desde la página de regreso.
 */
export async function confirmarPago(paymentId: string) {
  const p = await consultarPago(paymentId);
  if (!p.external_reference) return null;
  const o = await ordenPorCodigo(p.external_reference);
  if (!o) return null;
  if (o.status === "pagada") return o;
  if (!pagoConfirmaOrden(p, { code: o.code, total: Number(o.total) })) {
    if (p.status === "rejected" || p.status === "cancelled")
      await db
        .update(schema.orders)
        .set({ status: "rechazada", paymentId: String(p.id) })
        .where(eq(schema.orders.id, o.id));
    return o;
  }
  let aviso: { userId: number; name: string; email: string; conCuenta: boolean } | null = null;
  const res = await db.transaction(async (tx) => {
    // solo el primer aviso que llega marca la orden; los siguientes no hacen nada
    const [marcada] = await tx
      .update(schema.orders)
      .set({ status: "pagada", paymentId: String(p.id), paidAt: new Date() })
      .where(and(eq(schema.orders.id, o.id), ne(schema.orders.status, "pagada")))
      .returning();
    if (!marcada) return o;
    const email = o.email.toLowerCase();
    const [existe] = await tx.select().from(schema.users).where(eq(schema.users.email, email));
    // un correo de administrador no se convierte en estudiante: la venta queda registrada y se resuelve a mano
    if (existe && existe.role !== "student") return marcada;
    const userId =
      existe?.id ??
      (await tx.insert(schema.users).values({ email, name: o.name, role: "student" }).returning({ id: schema.users.id }))[0].id;
    for (const it of o.items as ItemOrden[]) {
      await tx
        .insert(schema.enrollments)
        .values({ userId, courseId: it.id, source: "pago", accessUntil: nuevoVencimiento() })
        .onConflictDoUpdate(renovarAcceso);
    }
    const [final] = await tx.update(schema.orders).set({ userId }).where(eq(schema.orders.id, o.id)).returning();
    aviso = { userId, name: existe?.name ?? o.name, email, conCuenta: !!existe?.passwordHash };
    return final;
  });
  // correo de bienvenida con los datos de la compra (solo la primera vez y si el envío automático está activo)
  const a = aviso as { userId: number; name: string; email: string; conCuenta: boolean } | null;
  if (a && correoAutomatico()) {
    const items = o.items as ItemOrden[];
    const total = Number(o.total).toLocaleString("es-AR");
    await enviarBienvenida({
      name: a.name,
      email: a.email,
      courses: items.map((i) => i.title),
      activationLink: a.conCuenta ? null : await enlaceDeActivacion(a.userId, SITE_URL),
      siteUrl: SITE_URL,
      nota: `Recibimos tu pago de $${total} (código de compra ${o.code}).`,
    });
  }
  return res;
}

/** Enlace de activación para quien acaba de pagar (vence en 14 días, sirve una vez). */
export async function enlaceDeActivacion(userId: number, base: string) {
  const { token, hash } = newAccessToken();
  await db.insert(schema.accessTokens).values({ tokenHash: hash, userId, expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000) });
  return `${base}/campus/activar/${token}`;
}
