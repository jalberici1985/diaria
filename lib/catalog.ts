import "server-only";
import { and, asc, eq, gt, inArray, isNull, or } from "drizzle-orm";
import { db, schema } from "./db";
import type { Course, CourseModule } from "./db/schema";
import { precioVigente } from "./pricing";

export type CourseWithModules = Course & { modules: CourseModule[]; listArs?: number | null; listUsd?: number | null };

/** Sitio público: aplica la rebaja vigente (priceArs y priceUsd pasan a ser lo que se cobra; listArs y listUsd, el precio tachado). */
function conPrecioVigente<T extends Course>(c: T): T & { listArs: number | null; listUsd: number | null } {
  return { ...c, ...precioVigente(c.priceArs, Number(c.priceUsd), "curso") };
}

const { courses, courseModules, promoCodes } = schema;

async function attachModules(list: Course[]): Promise<CourseWithModules[]> {
  if (!list.length) return [];
  const mods = await db
    .select()
    .from(courseModules)
    .where(inArray(courseModules.courseId, list.map((c) => c.id)))
    .orderBy(asc(courseModules.position));
  return list.map((c) => ({ ...c, modules: mods.filter((m) => m.courseId === c.id) }));
}

/** Cursos visibles en el sitio público, en el orden definido por el administrador. */
export async function getVisibleCourses() {
  const list = await db.select().from(courses).where(eq(courses.hidden, false)).orderBy(asc(courses.position));
  return attachModules(list.map(conPrecioVigente));
}

export async function getCourseBySlug(slug: string) {
  const [c] = await db
    .select()
    .from(courses)
    .where(and(eq(courses.slug, slug), eq(courses.hidden, false)));
  return c ? (await attachModules([conPrecioVigente(c)]))[0] : null;
}

export async function getCoursesBySlugs(slugs: string[]) {
  if (!slugs.length) return [];
  const list = await db
    .select()
    .from(courses)
    .where(and(inArray(courses.slug, slugs), eq(courses.hidden, false)));
  return list.map(conPrecioVigente);
}

export async function getActivePromos(): Promise<Record<string, number>> {
  const rows = await db
    .select()
    .from(promoCodes)
    .where(and(eq(promoCodes.active, true), isNull(promoCodes.usedAt), or(isNull(promoCodes.expiresAt), gt(promoCodes.expiresAt, new Date()))));
  return Object.fromEntries(rows.map((r) => [r.code, Number(r.rate)]));
}

/** Solo para el administrador: todos los cursos, incluidos los ocultos. */
export async function getAllCourses() {
  const list = await db.select().from(courses).orderBy(asc(courses.position));
  return attachModules(list);
}
