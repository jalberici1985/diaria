// Correos automáticos del campus: inscripción (bienvenida o cursos nuevos) y contraseña nueva.
// Si Resend no está activo o el envío falla, devuelven false y queda la vía manual del panel.
import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { newAccessToken } from "@/lib/auth/token";
import { bienvenidaAsunto, bienvenidaHtml, bienvenidaTexto } from "./bienvenida";
import { correoActivo, enviarCorreo } from "./enviar";
import { type CodigoGracias, cursosNuevosAsunto, cursosNuevosHtml, cursosNuevosTexto, nuevaContrasenaAsunto, nuevaContrasenaHtml, nuevaContrasenaTexto } from "./plantillas";

const DIAS_ENLACE = 14;

export async function crearEnlaceActivacion(userId: number, base: string) {
  const { token, hash } = newAccessToken();
  await db.insert(schema.accessTokens).values({ tokenHash: hash, userId, expiresAt: new Date(Date.now() + DIAS_ENLACE * 24 * 3600 * 1000) });
  return `${base}/campus/activar/${token}`;
}

/**
 * Avisa la inscripción: si la persona todavía no creó su contraseña, bienvenida con enlace de activación;
 * si ya tenía cuenta, aviso de cursos nuevos. `idempotencia` evita correos repetidos si se reintenta.
 */
export async function avisarInscripcion(
  userId: number,
  courses: string[],
  base: string,
  idempotencia?: string,
  guides: string[] = [],
  codigo: CodigoGracias | null = null,
): Promise<boolean> {
  if (!correoActivo() || (!courses.length && !guides.length)) return false;
  const [u] = await db.select().from(schema.users).where(eq(schema.users.id, userId));
  if (!u || u.role !== "student" || u.testUntil) return false;
  if (u.passwordHash) {
    const d = { name: u.name, email: u.email, courses, guides, codigo, siteUrl: base };
    return enviarCorreo({ to: u.email, subject: cursosNuevosAsunto(d), text: cursosNuevosTexto(d), html: cursosNuevosHtml(d), idempotencia });
  }
  const d = { name: u.name, email: u.email, courses, guides, codigo, activationLink: await crearEnlaceActivacion(userId, base), siteUrl: base };
  return enviarCorreo({ to: u.email, subject: bienvenidaAsunto(d), text: bienvenidaTexto(d), html: bienvenidaHtml(d), idempotencia });
}

/** Correo con un enlace para crear una contraseña nueva. */
export async function enviarContrasenaNueva(u: { id: number; name: string; email: string }, base: string): Promise<boolean> {
  if (!correoActivo()) return false;
  const d = { name: u.name, link: await crearEnlaceActivacion(u.id, base), siteUrl: base };
  return enviarCorreo({ to: u.email, subject: nuevaContrasenaAsunto(), text: nuevaContrasenaTexto(d), html: nuevaContrasenaHtml(d) });
}
