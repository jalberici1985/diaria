// Reseñas: consultas a la base. Lo público solo lee reseñas «aprobada».
import "server-only";
import { and, desc, eq, gte, isNull, lte } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { correoActivo, enviarCorreo } from "@/lib/email/enviar";
import { pedidoResenaAsunto, pedidoResenaHtml, pedidoResenaTexto } from "@/lib/email/plantillas";
import { SITE_URL } from "@/lib/site";
import { DIAS_MAX_PEDIDO_RESENA, DIAS_PEDIDO_RESENA, resumenResenas } from "./resenas";

export async function reviewFor(userId: number, courseId: number) {
  const [r] = await db
    .select()
    .from(schema.reviews)
    .where(and(eq(schema.reviews.userId, userId), eq(schema.reviews.courseId, courseId)));
  return r ?? null;
}

export type ResenaPublica = { id: number; rating: number; comment: string; displayName: string; role: string; place: string; reply: string; createdAt: Date };

/** Reseñas aprobadas de un curso (las que tienen comentario primero, de la más reciente a la más antigua) y su resumen. */
export async function approvedReviews(courseId: number) {
  const rows: ResenaPublica[] = await db
    .select({
      id: schema.reviews.id,
      rating: schema.reviews.rating,
      comment: schema.reviews.comment,
      displayName: schema.reviews.displayName,
      role: schema.reviews.role,
      place: schema.reviews.place,
      reply: schema.reviews.reply,
      createdAt: schema.reviews.createdAt,
    })
    .from(schema.reviews)
    .where(and(eq(schema.reviews.courseId, courseId), eq(schema.reviews.status, "aprobada")))
    .orderBy(desc(schema.reviews.createdAt));
  return { resumen: resumenResenas(rows.map((r) => r.rating)), conComentario: rows.filter((r) => r.comment) };
}

/** Promedio y cantidad de reseñas aprobadas por curso (para el catálogo). Solo los cursos que ya llegaron al mínimo. */
export async function ratingsBySlug() {
  const rows = await db
    .select({ slug: schema.courses.slug, rating: schema.reviews.rating })
    .from(schema.reviews)
    .innerJoin(schema.courses, eq(schema.reviews.courseId, schema.courses.id))
    .where(eq(schema.reviews.status, "aprobada"));
  const por = new Map<string, number[]>();
  for (const r of rows) por.set(r.slug, [...(por.get(r.slug) ?? []), r.rating]);
  const out: Record<string, { n: number; promedio: number }> = {};
  for (const [slug, rs] of por) {
    const s = resumenResenas(rs);
    if (s.visible) out[slug] = { n: s.n, promedio: s.promedio };
  }
  return out;
}

export type ResenaAdmin = typeof schema.reviews.$inferSelect & { course: string; slug: string; name: string; email: string };

/** Todas las reseñas para el panel, de la más reciente a la más antigua. */
export async function adminReviewList(): Promise<ResenaAdmin[]> {
  const rows = await db
    .select({ r: schema.reviews, course: schema.courses.title, slug: schema.courses.slug, name: schema.users.name, email: schema.users.email })
    .from(schema.reviews)
    .innerJoin(schema.users, eq(schema.reviews.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.reviews.courseId, schema.courses.id))
    .orderBy(desc(schema.reviews.updatedAt));
  return rows.map((x) => ({ ...x.r, course: x.course, slug: x.slug, name: x.name, email: x.email }));
}

export async function pendingReviewCount() {
  const r = await db.select({ id: schema.reviews.id }).from(schema.reviews).where(eq(schema.reviews.status, "pendiente"));
  return r.length;
}

/**
 * Correo que pide la reseña: certificados emitidos hace entre 2 y 14 días, sin reseña y sin pedido previo.
 * Lo llama la tarea diaria (/api/cron/repesca). Sale una sola vez por certificado.
 */
export async function pedirResenas(ahora = new Date()) {
  if (!correoActivo()) return { enviados: 0, fallidos: 0 };
  const hasta = new Date(ahora.getTime() - DIAS_PEDIDO_RESENA * 86400_000);
  const desde = new Date(ahora.getTime() - DIAS_MAX_PEDIDO_RESENA * 86400_000);
  const certs = await db
    .select({
      id: schema.certificates.id,
      userId: schema.certificates.userId,
      courseId: schema.certificates.courseId,
      name: schema.users.name,
      email: schema.users.email,
      course: schema.courses.title,
      slug: schema.courses.slug,
      review: schema.reviews.id,
    })
    .from(schema.certificates)
    .innerJoin(schema.users, eq(schema.certificates.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.certificates.courseId, schema.courses.id))
    .leftJoin(schema.reviews, and(eq(schema.reviews.userId, schema.certificates.userId), eq(schema.reviews.courseId, schema.certificates.courseId)))
    .where(and(isNull(schema.certificates.reviewAskedAt), lte(schema.certificates.issuedAt, hasta), gte(schema.certificates.issuedAt, desde)));
  let enviados = 0;
  let fallidos = 0;
  for (const c of certs) {
    if (c.review) {
      await db.update(schema.certificates).set({ reviewAskedAt: ahora }).where(eq(schema.certificates.id, c.id));
      continue;
    }
    const d = { name: c.name.split(" ")[0], course: c.course, link: `${SITE_URL}/campus/${c.slug}/cierre#resena`, siteUrl: SITE_URL };
    const ok = await enviarCorreo({ to: c.email, subject: pedidoResenaAsunto(d), text: pedidoResenaTexto(d), html: pedidoResenaHtml(d), idempotencia: `resena-${c.id}` });
    if (ok) {
      enviados++;
      await db.update(schema.certificates).set({ reviewAskedAt: ahora }).where(eq(schema.certificates.id, c.id));
    } else fallidos++;
    if (certs.length > 1) await new Promise((r) => setTimeout(r, 600));
  }
  return { enviados, fallidos };
}
