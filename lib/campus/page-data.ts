import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { courseForUser, doneSet, mediaFor, submissionsFor } from "./data";
import { vistaEstudiante } from "./vista";

/**
 * Datos comunes de las páginas de un curso: usuario, curso, contenido y pasos hechos.
 * admin: muestra las herramientas de administración (falso en «vista estudiante»).
 * libre: el administrador recorre todos los módulos sin aprobarlos (también en «vista estudiante»).
 */
export async function loadCourse(slug: string) {
  const user = await requireUser();
  const data = await courseForUser(user, slug);
  if (!data) notFound();
  const [done, media, subs] = await Promise.all([
    doneSet(user.id, data.course.id),
    mediaFor(slug),
    submissionsFor(user.id, data.course.id),
  ]);
  const esAdmin = user.role === "admin";
  return { user, ...data, done, media, subs, admin: esAdmin && !(await vistaEstudiante()), libre: esAdmin, muestra: data.muestra };
}
