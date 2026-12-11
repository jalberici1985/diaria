import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { courseForUser, doneSet, mediaFor, submissionsFor } from "./data";

/** Datos comunes de las páginas de un curso: usuario, curso, contenido y pasos hechos. */
export async function loadCourse(slug: string) {
  const user = await requireUser();
  const data = await courseForUser(user, slug);
  if (!data) notFound();
  const [done, media, subs] = await Promise.all([doneSet(user.id, data.course.id), mediaFor(slug), submissionsFor(user.id, data.course.id)]);
  return { user, ...data, done, media, subs, admin: user.role === "admin" };
}

export const minutesOf = (steps: { minutes: number }[]) => steps.reduce((s, x) => s + x.minutes, 0);
