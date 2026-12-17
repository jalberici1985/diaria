import "server-only";
import { accesoHasta, estadoAcceso, type EstadoAcceso } from "./vigencia";
import { and, asc, desc, eq, inArray, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import type { SessionUser } from "@/lib/auth/session";
import { getContent } from "@/content/campus";
import { MEDIOS } from "@/content/campus/medios";

import type { MediaMap } from "./rules";

const { courses, enrollments, progress, certificates, quizAttempts, submissions, moduleMedia, users } = schema;

/** Cursos del usuario: el administrador ve todos (también los ocultos), el estudiante, los que tiene inscriptos. */
export async function myCourses(u: SessionUser) {
  if (u.role === "admin") {
    const all = await db.select().from(courses).orderBy(asc(courses.position));
    return all.map((c) => ({ ...c, muestra: null as number | null, hasta: null as Date | null, acceso: "vigente" as EstadoAcceso }));
  }
  const rows = await db
    .select({ c: courses, muestra: enrollments.sampleModule, createdAt: enrollments.createdAt, accessUntil: enrollments.accessUntil })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .where(eq(enrollments.userId, u.id))
    .orderBy(asc(courses.position));
  return rows.map((r) => {
    const hasta = accesoHasta(r.createdAt, r.accessUntil);
    return { ...r.c, muestra: r.muestra, hasta: hasta as Date | null, acceso: estadoAcceso(hasta) };
  });
}

/**
 * Curso con su contenido de cursada, solo si el usuario puede verlo.
 * muestra: para un usuario de prueba, el único módulo abierto (null para todos los demás).
 */
export async function courseForUser(u: SessionUser, slug: string) {
  const content = getContent(slug);
  if (!content) return null;
  const [course] = await db.select().from(courses).where(eq(courses.slug, slug));
  if (!course) return null;
  let muestra: number | null = null;
  // vigencia del acceso (el administrador no vence; el usuario de prueba vence por su cuenta)
  let hasta: Date | null = null;
  if (u.role !== "admin") {
    const [e] = await db
      .select({ id: enrollments.id, muestra: enrollments.sampleModule, createdAt: enrollments.createdAt, accessUntil: enrollments.accessUntil })
      .from(enrollments)
      .where(and(eq(enrollments.userId, u.id), eq(enrollments.courseId, course.id)));
    if (!e) return null;
    muestra = e.muestra;
    if (muestra === null) hasta = accesoHasta(e.createdAt, e.accessUntil);
  }
  const acceso = hasta ? estadoAcceso(hasta) : ("vigente" as const);
  return { course, content, muestra, hasta, acceso, vencido: acceso === "vencido" };
}

export async function doneSet(userId: number, courseId: number) {
  const rows = await db
    .select({ k: progress.stepKey })
    .from(progress)
    .where(and(eq(progress.userId, userId), eq(progress.courseId, courseId)));
  return new Set(rows.map((r) => r.k));
}

/** Avance de varios cursos de una vez (para el panel). */
export async function doneByCourse(userId: number, courseIds: number[]) {
  const map = new Map<number, Set<string>>(courseIds.map((id) => [id, new Set()]));
  if (!courseIds.length) return map;
  const rows = await db
    .select({ c: progress.courseId, k: progress.stepKey })
    .from(progress)
    .where(and(eq(progress.userId, userId), inArray(progress.courseId, courseIds)));
  for (const r of rows) map.get(r.c)?.add(r.k);
  return map;
}

export async function markDone(userId: number, courseId: number, stepKey: string) {
  await db.insert(progress).values({ userId, courseId, stepKey }).onConflictDoNothing();
}

export async function saveAttempt(v: typeof quizAttempts.$inferInsert) {
  await db.insert(quizAttempts).values(v);
}

export async function bestFinalScore(userId: number, courseId: number, quizKey: string) {
  const rows = await db
    .select({ s: quizAttempts.score, t: quizAttempts.total })
    .from(quizAttempts)
    .where(
      and(
        eq(quizAttempts.userId, userId),
        eq(quizAttempts.courseId, courseId),
        eq(quizAttempts.quizKey, quizKey),
        eq(quizAttempts.passed, true),
      ),
    );
  return rows.reduce((m, r) => Math.max(m, Math.round((r.s / r.t) * 100)), 0);
}

export async function certificateFor(userId: number, courseId: number) {
  const [c] = await db
    .select()
    .from(certificates)
    .where(and(eq(certificates.userId, userId), eq(certificates.courseId, courseId)));
  return c ?? null;
}

export async function surveyFor(userId: number, courseId: number) {
  const [s] = await db
    .select({ id: schema.surveys.id })
    .from(schema.surveys)
    .where(and(eq(schema.surveys.userId, userId), eq(schema.surveys.courseId, courseId)));
  return s ?? null;
}

export async function certificateByCode(code: string) {
  const [row] = await db
    .select({ cert: certificates, course: courses })
    .from(certificates)
    .innerJoin(courses, eq(certificates.courseId, courses.id))
    .where(eq(certificates.code, code.toUpperCase()));
  return row ?? null;
}

// ---------- Videos y podcasts ----------

/** Archivos propios (public/medios) de content/campus/medios.ts: son la versión final y ganan siempre. */
function propios(slug: string): MediaMap {
  return Object.fromEntries(Object.entries(MEDIOS[slug] ?? {}).filter(([, url]) => url.startsWith("/medios/")));
}

/** Enlaces de un curso: los de content/campus/medios.ts, encima los que cargó el administrador y, sobre todo, los archivos propios. */
export async function mediaFor(slug: string): Promise<MediaMap> {
  const rows = await db.select().from(moduleMedia).where(eq(moduleMedia.courseSlug, slug));
  return { ...MEDIOS[slug], ...Object.fromEntries(rows.map((r) => [r.module, r.url])), ...propios(slug) };
}

/** Todos los enlaces, por curso (para los paneles con varios cursos). */
export async function allMedia(): Promise<Record<string, MediaMap>> {
  const out: Record<string, MediaMap> = Object.fromEntries(Object.entries(MEDIOS).map(([k, v]) => [k, { ...v }]));
  for (const r of await db.select().from(moduleMedia)) (out[r.courseSlug] ??= {})[r.module] = r.url;
  for (const slug of Object.keys(MEDIOS)) Object.assign(out[slug], propios(slug));
  return out;
}

export async function setMedia(slug: string, module: number, url: string | null) {
  if (!url) {
    await db.delete(moduleMedia).where(and(eq(moduleMedia.courseSlug, slug), eq(moduleMedia.module, module)));
    return;
  }
  await db
    .insert(moduleMedia)
    .values({ courseSlug: slug, module, url })
    .onConflictDoUpdate({ target: [moduleMedia.courseSlug, moduleMedia.module], set: { url, updatedAt: new Date() } });
}

// ---------- Entregas ----------

export type Submission = typeof submissions.$inferSelect;

/** Entregas del estudiante en un curso, por módulo (0 = texto de integración del cierre). */
export async function submissionsFor(userId: number, courseId: number) {
  const rows = await db
    .select()
    .from(submissions)
    .where(and(eq(submissions.userId, userId), eq(submissions.courseId, courseId)));
  return new Map(rows.map((r) => [r.module, r]));
}

export async function saveSubmission(userId: number, courseId: number, module: number, body: string, submit: boolean) {
  const now = new Date();
  await db
    .insert(submissions)
    .values({ userId, courseId, module, body, submittedAt: submit ? now : null, updatedAt: now })
    .onConflictDoUpdate({
      target: [submissions.userId, submissions.courseId, submissions.module],
      set: { body, updatedAt: now, ...(submit ? { submittedAt: now } : {}) },
    });
}

/** Para el administrador: entregas enviadas, con estudiante y curso, de la más reciente a la más antigua. */
export async function sentSubmissions() {
  return db
    .select({
      s: submissions,
      user: { id: users.id, name: users.name, email: users.email },
      course: { id: courses.id, slug: courses.slug, title: courses.title },
    })
    .from(submissions)
    .innerJoin(users, eq(submissions.userId, users.id))
    .innerJoin(courses, eq(submissions.courseId, courses.id))
    .where(and(eq(users.role, "student"), isNull(users.testUntil)))
    .orderBy(desc(submissions.updatedAt));
}
