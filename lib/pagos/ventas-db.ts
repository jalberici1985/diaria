// Consultas del panel de ventas.
import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";

/** Correo → cursos en los que ya está inscripto (para no repescar a quien ya tiene el curso). */
export async function inscripcionesPorCorreo() {
  const filas = await db
    .select({ email: schema.users.email, slug: schema.courses.slug })
    .from(schema.enrollments)
    .innerJoin(schema.users, eq(schema.users.id, schema.enrollments.userId))
    .innerJoin(schema.courses, eq(schema.courses.id, schema.enrollments.courseId));
  const m = new Map<string, Set<string>>();
  for (const f of filas) m.set(f.email.toLowerCase(), (m.get(f.email.toLowerCase()) ?? new Set()).add(f.slug));
  return m;
}
