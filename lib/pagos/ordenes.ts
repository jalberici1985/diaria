import "server-only";
import { nuevoVencimiento, renovarAcceso } from "@/lib/campus/inscripcion";
import { and, eq, isNull, ne } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { getActivePromos } from "@/lib/catalog";
import { itemsDelCarrito } from "@/lib/carrito-items";
import { GRACIAS_DIAS, GRACIAS_RATE, quote } from "@/lib/pricing";
import { hashToken, newAccessToken, readableCode } from "@/lib/auth/token";
import { avisarInscripcion } from "@/lib/email/avisos";
import { SITE_URL } from "@/lib/site";
import { consultarPago, pagoConfirmaOrden } from "./mercadopago";
import {
  capturarOrdenPayPal,
  codigoDeLaOrden,
  consultarOrdenPayPal,
  pagoPayPalConfirmaOrden,
  pagoPayPalRechazado,
  type OrdenPayPal,
} from "./paypal";

/** Cursos (id del curso) y guías (tipo "guia", id 0, slug de la guía) */
export type ItemOrden = { id: number; slug: string; title: string; price: number; tipo?: "guia" };

export type Moneda = "ARS" | "USD";

/**
 * Crea la orden con el total calculado en el servidor: en pesos (Mercado Pago) o en dólares (PayPal).
 * Devuelve el código y el secreto para el navegador.
 */
export async function crearOrden(d: { slugs: string[]; promo: string | null; name: string; email: string; moneda?: Moneda }) {
  const usd = d.moneda === "USD";
  const [rows, promos] = await Promise.all([itemsDelCarrito(d.slugs), getActivePromos()]);
  if (!rows.length) throw new Error("El carrito está vacío.");
  const q = quote(rows, d.promo, promos);
  const items: ItemOrden[] = rows.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    price: usd ? c.priceUsd : c.priceArs,
    ...(c.tipo === "guia" ? { tipo: "guia" as const } : {}),
  }));
  const code = readableCode("COM");
  const { token, hash } = newAccessToken();
  await db.insert(schema.orders).values({
    code,
    email: d.email,
    name: d.name,
    items,
    currency: usd ? "USD" : "ARS",
    subtotal: String(usd ? q.subtotalUsd : q.subtotalArs),
    discount: String(usd ? q.discountUsd : q.discountArs),
    total: String(usd ? q.totalUsd : q.totalArs),
    promoCode: q.promoCode,
    provider: usd ? "paypal" : "mercadopago",
    browserHash: hash,
  });
  return { code, token, items, total: usd ? q.totalUsd : q.totalArs };
}

/** Guarda el identificador de la orden de PayPal (para cobrarla al regreso del comprador). */
export async function guardarIdPayPal(code: string, id: string) {
  await db.update(schema.orders).set({ paymentId: id }).where(eq(schema.orders.code, code));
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
  if (!o || o.provider !== "mercadopago") return null;
  if (o.status === "pagada") return o;
  if (!pagoConfirmaOrden(p, { code: o.code, total: Number(o.total) })) {
    if (p.status === "rejected" || p.status === "cancelled")
      await db
        .update(schema.orders)
        .set({ status: "rechazada", paymentId: String(p.id) })
        .where(eq(schema.orders.id, o.id));
    return o;
  }
  return marcarPagadaEInscribir(o, String(p.id));
}

/**
 * Cobra (si el comprador ya la aprobó) y verifica una orden de PayPal. Si corresponde, marca pagada nuestra orden e inscribe.
 * Idempotente: se llama desde el regreso del comprador y desde los avisos de PayPal.
 */
export async function confirmarPagoPayPal(paypalOrderId: string) {
  let p: OrdenPayPal = await consultarOrdenPayPal(paypalOrderId);
  const code = codigoDeLaOrden(p);
  if (!code) return null;
  const o = await ordenPorCodigo(code);
  if (!o || o.provider !== "paypal") return null;
  if (o.status === "pagada") return o;
  // se cobra solo si la orden de PayPal es por el total exacto en dólares
  const monto = p.purchase_units?.[0]?.amount;
  const montoOk = monto?.currency_code === "USD" && Math.abs(Number(monto.value) - Number(o.total)) < 0.005;
  if (p.status === "APPROVED" && montoOk) p = await capturarOrdenPayPal(paypalOrderId);
  if (!pagoPayPalConfirmaOrden(p, { code: o.code, total: Number(o.total) })) {
    if (pagoPayPalRechazado(p)) await db.update(schema.orders).set({ status: "rechazada" }).where(eq(schema.orders.id, o.id));
    return o;
  }
  return marcarPagadaEInscribir(o, paypalOrderId);
}

type Orden = NonNullable<Awaited<ReturnType<typeof ordenPorCodigo>>>;

/** Marca la orden pagada, crea la cuenta del estudiante (si no existe) y lo inscribe. Solo el primer aviso hace algo. */
async function marcarPagadaEInscribir(o: Orden, paymentId: string) {
  let inscripto: number | null = null;
  let usoCodigoPersonal = false;
  const res = await db.transaction(async (tx) => {
    // solo el primer aviso que llega marca la orden; los siguientes no hacen nada
    const [marcada] = await tx
      .update(schema.orders)
      .set({ status: "pagada", paymentId, paidAt: new Date() })
      .where(and(eq(schema.orders.id, o.id), ne(schema.orders.status, "pagada")))
      .returning();
    if (!marcada) return o;
    // un código personal de un solo uso deja de valer con la primera compra pagada
    if (o.promoCode) {
      const usado = await tx
        .update(schema.promoCodes)
        .set({ usedAt: new Date() })
        .where(and(eq(schema.promoCodes.code, o.promoCode), eq(schema.promoCodes.singleUse, true), isNull(schema.promoCodes.usedAt)))
        .returning({ code: schema.promoCodes.code });
      usoCodigoPersonal = usado.length > 0;
    }
    const email = o.email.toLowerCase();
    const [existe] = await tx.select().from(schema.users).where(eq(schema.users.email, email));
    // un correo de administrador no se convierte en estudiante: la venta queda registrada y se resuelve a mano
    if (existe && existe.role !== "student") return marcada;
    const userId =
      existe?.id ??
      (await tx.insert(schema.users).values({ email, name: o.name, role: "student" }).returning({ id: schema.users.id }))[0].id;
    for (const it of o.items as ItemOrden[]) {
      if (it.tipo === "guia") {
        await tx.insert(schema.guidePurchases).values({ userId, guideSlug: it.slug, orderCode: o.code }).onConflictDoNothing();
        continue;
      }
      await tx
        .insert(schema.enrollments)
        .values({ userId, courseId: it.id, source: "pago", accessUntil: nuevoVencimiento() })
        .onConflictDoUpdate(renovarAcceso);
    }
    const [final] = await tx.update(schema.orders).set({ userId }).where(eq(schema.orders.id, o.id)).returning();
    inscripto = userId;
    return final;
  });
  // correo de bienvenida (o de cursos nuevos) una sola vez, cuando el pago recién se confirmó
  if (inscripto !== null) {
    const items = o.items as ItemOrden[];
    const cursos = items.filter((it) => it.tipo !== "guia").map((it) => it.title);
    const guias = items.filter((it) => it.tipo === "guia").map((it) => it.title);
    // 15 % para el próximo curso (no se encadena: quien pagó con un código personal no recibe otro)
    const codigo = usoCodigoPersonal ? null : await codigoGracias(o.code).catch(() => null);
    await avisarInscripcion(inscripto, cursos, SITE_URL, `orden-${o.code}`, guias, codigo).catch((e) => console.error("Correo de inscripción:", e));
  }
  return res;
}

/** Crea (una sola vez por compra) el código personal del 15 % que viaja en el correo de bienvenida. */
async function codigoGracias(orden: string) {
  const [ya] = await db.select().from(schema.promoCodes).where(eq(schema.promoCodes.originOrder, orden));
  if (ya) return { code: ya.code, hasta: ya.expiresAt! };
  const hasta = new Date(Date.now() + GRACIAS_DIAS * 86400_000);
  const code = readableCode("GRACIAS");
  await db.insert(schema.promoCodes).values({ code, rate: String(GRACIAS_RATE), expiresAt: hasta, singleUse: true, originOrder: orden });
  return { code, hasta };
}

/** Enlace de activación para quien acaba de pagar (vence en 14 días, sirve una vez). */
export async function enlaceDeActivacion(userId: number, base: string) {
  const { token, hash } = newAccessToken();
  await db.insert(schema.accessTokens).values({ tokenHash: hash, userId, expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000) });
  return `${base}/campus/activar/${token}`;
}
