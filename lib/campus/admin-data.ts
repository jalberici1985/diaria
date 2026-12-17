// Consultas del panel de administración: registro de certificados, estudiantes y solicitudes.
import { accesoHasta } from "./vigencia";
import { and, asc, desc, eq, ilike, isNull, or } from "drizzle-orm";
import { db, schema } from "@/lib/db";

/** Todos los certificados emitidos, del más reciente al más antiguo. `q` filtra por código, nombre, correo o curso. */
export async function certificateRegistry(q?: string) {
  const base = db
    .select({
      code: schema.certificates.code,
      fullName: schema.certificates.fullName,
      finalScore: schema.certificates.finalScore,
      issuedAt: schema.certificates.issuedAt,
      email: schema.users.email,
      course: schema.courses.title,
      duration: schema.courses.duration,
    })
    .from(schema.certificates)
    .innerJoin(schema.users, eq(schema.certificates.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.certificates.courseId, schema.courses.id));
  const term = q?.trim();
  const rows = term
    ? await base.where(
        or(
          ilike(schema.certificates.code, `%${term}%`),
          ilike(schema.certificates.fullName, `%${term}%`),
          ilike(schema.users.email, `%${term}%`),
          ilike(schema.courses.title, `%${term}%`),
        ),
      )
    : await base;
  return rows.sort((a, b) => b.issuedAt.getTime() - a.issuedAt.getTime());
}

export type StudentRow = {
  name: string;
  email: string;
  createdAt: Date;
  active: boolean;
  courses: { title: string; enrolledAt: Date; accessUntil: Date; origin: string; certificate: string | null; completedAt: Date | null }[];
};

/** Origen de una inscripción, para el panel y la planilla. */
export function origenInscripcion(source: string, organization: string | null) {
  if (source === "pago") return "Pago en línea";
  if (source === "institucional") return `Institucional${organization ? `: ${organization}` : ""}`;
  if (source === "prueba") return "Usuario de prueba";
  return "Alta manual";
}

/** Estudiantes con sus cursos y certificados (para la planilla). */
export async function studentRegistry(): Promise<StudentRow[]> {
  // los usuarios de prueba no son estudiantes: no van a la planilla
  const users = await db
    .select()
    .from(schema.users)
    .where(and(eq(schema.users.role, "student"), isNull(schema.users.testUntil)))
    .orderBy(asc(schema.users.name));
  const enr = await db
    .select({
      userId: schema.enrollments.userId,
      courseId: schema.enrollments.courseId,
      createdAt: schema.enrollments.createdAt,
      source: schema.enrollments.source,
      organization: schema.enrollments.organization,
      accessUntil: schema.enrollments.accessUntil,
      title: schema.courses.title,
    })
    .from(schema.enrollments)
    .innerJoin(schema.courses, eq(schema.enrollments.courseId, schema.courses.id));
  const certs = await db.select().from(schema.certificates);
  return users.map((u) => ({
    name: u.name,
    email: u.email,
    createdAt: u.createdAt,
    active: !!u.passwordHash,
    courses: enr
      .filter((e) => e.userId === u.id)
      .map((e) => {
        const c = certs.find((c) => c.userId === u.id && c.courseId === e.courseId);
        return { title: e.title, enrolledAt: e.createdAt, accessUntil: accesoHasta(e.createdAt, e.accessUntil), origin: origenInscripcion(e.source, e.organization), certificate: c?.code ?? null, completedAt: c?.issuedAt ?? null };
      }),
  }));
}

export type SurveyRow = { course: string; slug: string; name: string; email: string; q: number[]; comment: string; createdAt: Date };

/** Encuestas de satisfacción, de la más reciente a la más antigua. */
export async function surveyList(): Promise<SurveyRow[]> {
  const rows = await db
    .select({
      s: schema.surveys,
      course: schema.courses.title,
      slug: schema.courses.slug,
      name: schema.users.name,
      email: schema.users.email,
    })
    .from(schema.surveys)
    .innerJoin(schema.users, eq(schema.surveys.userId, schema.users.id))
    .innerJoin(schema.courses, eq(schema.surveys.courseId, schema.courses.id))
    .orderBy(desc(schema.surveys.createdAt));
  return rows.map((r) => ({
    course: r.course,
    slug: r.slug,
    name: r.name,
    email: r.email,
    q: [r.s.q1, r.s.q2, r.s.q3, r.s.q4],
    comment: r.s.comment,
    createdAt: r.s.createdAt,
  }));
}

/** Promedio por pregunta y general de un grupo de encuestas (con un decimal). */
export function surveyAverages(rows: { q: number[] }[]) {
  const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : 0);
  const porPregunta = [0, 1, 2, 3].map((i) => avg(rows.map((r) => r.q[i])));
  return { porPregunta, general: avg(rows.flatMap((r) => r.q)), n: rows.length };
}

export async function revocationList() {
  return db.select().from(schema.revocations).orderBy(desc(schema.revocations.createdAt));
}

/** Pedidos de contraseña nueva, con el estudiante al que corresponden. */
export async function accessRequestList() {
  return db
    .select({
      id: schema.accessRequests.id,
      email: schema.accessRequests.email,
      createdAt: schema.accessRequests.createdAt,
      resolvedAt: schema.accessRequests.resolvedAt,
      userId: schema.users.id,
      name: schema.users.name,
    })
    .from(schema.accessRequests)
    .leftJoin(schema.users, eq(schema.accessRequests.email, schema.users.email))
    .orderBy(desc(schema.accessRequests.createdAt));
}

export async function pendingCounts() {
  const r = await db.select({ id: schema.revocations.id }).from(schema.revocations).where(isNull(schema.revocations.resolvedAt));
  const a = await db.select({ id: schema.accessRequests.id }).from(schema.accessRequests).where(isNull(schema.accessRequests.resolvedAt));
  return { revocations: r.length, access: a.length };
}

/** Planilla CSV compatible con Excel en castellano (separador ";" y BOM). */
export function toCsv(rows: (string | number)[][]) {
  const cell = (v: string | number) => {
    const s = String(v);
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // evita fórmulas al abrir en Excel
    return /[";\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  return "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
}

export const fecha = (d: Date) => d.toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" });
