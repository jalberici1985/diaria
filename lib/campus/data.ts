import "server-only";
import { and, asc, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import type { SessionUser } from "@/lib/auth/session";
import { getContent } from "@/content/campus";

const { courses, enrollments, progress, certificates, quizAttempts } = schema;

/** Cursos del usuario: el administrador ve todos (también los ocultos), el estudiante, los que tiene inscriptos. */
export async function myCourses(u: SessionUser) {
  if (u.role === "admin") return db.select().from(courses).orderBy(asc(courses.position));
  const rows = await db
    .select({ c: courses })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .where(eq(enrollments.userId, u.id))
    .orderBy(asc(courses.position));
  return rows.map((r) => r.c);
}

/** Curso con su contenido de cursada, solo si el usuario puede verlo. */
export async function courseForUser(u: SessionUser, slug: string) {
  const content = getContent(slug);
  if (!content) return null;
  const [course] = await db.select().from(courses).where(eq(courses.slug, slug));
  if (!course) return null;
  if (u.role !== "admin") {
    const [e] = await db
      .select({ id: enrollments.id })
      .from(enrollments)
      .where(and(eq(enrollments.userId, u.id), eq(enrollments.courseId, course.id)));
    if (!e) return null;
  }
  return { course, content };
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
    .where(and(eq(quizAttempts.userId, userId), eq(quizAttempts.courseId, courseId), eq(quizAttempts.quizKey, quizKey), eq(quizAttempts.passed, true)));
  return rows.reduce((m, r) => Math.max(m, Math.round((r.s / r.t) * 100)), 0);
}

export async function certificateFor(userId: number, courseId: number) {
  const [c] = await db
    .select()
    .from(certificates)
    .where(and(eq(certificates.userId, userId), eq(certificates.courseId, courseId)));
  return c ?? null;
}

export async function certificateByCode(code: string) {
  const [row] = await db
    .select({ cert: certificates, course: courses })
    .from(certificates)
    .innerJoin(courses, eq(certificates.courseId, courses.id))
    .where(eq(certificates.code, code.toUpperCase()));
  return row ?? null;
}
