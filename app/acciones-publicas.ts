"use server";
// Formularios públicos (sin cuenta): botón de arrepentimiento y pedido de contraseña nueva.
import { correoAutomatico, enviarCorreo } from "@/lib/email/enviar";
import { correoEnlaceNuevo } from "@/lib/email/plantillas";
import { enlaceDeActivacion } from "@/lib/pagos/ordenes";
import { SITE_URL } from "@/lib/site";
import { headers } from "next/headers";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { readableCode } from "@/lib/auth/token";

// Límite simple por dirección IP para evitar envíos masivos (en memoria).
const hits = new Map<string, { n: number; until: number }>();
async function limitado(clave: string, max = 5, ventanaMs = 60 * 60 * 1000) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const k = `${clave}:${ip}`;
  const now = Date.now();
  const h = hits.get(k);
  if (!h || h.until < now) {
    hits.set(k, { n: 1, until: now + ventanaMs });
    return false;
  }
  h.n++;
  return h.n > max;
}

const texto = (f: FormData, k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);
const correoValido = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export type ArrepentimientoResult = { ok: true; code: string } | { ok: false; error: string } | null;

export async function solicitarArrepentimiento(_prev: ArrepentimientoResult, form: FormData): Promise<ArrepentimientoResult> {
  const name = texto(form, "nombre", 120);
  const email = texto(form, "correo", 160).toLowerCase();
  const courses = texto(form, "cursos", 500);
  if (!name || !email || !courses) return { ok: false, error: "Faltan el nombre, el correo o los cursos comprados." };
  if (!correoValido(email)) return { ok: false, error: "El correo electrónico no es válido." };
  if (await limitado("arrepentimiento")) return { ok: false, error: "Se recibieron varias solicitudes desde esta conexión. Intentar más tarde o escribir por correo." };
  const code = readableCode("ARR");
  await db.insert(schema.revocations).values({
    code,
    name,
    email,
    courses,
    purchaseDate: texto(form, "fecha", 40) || null,
    reference: texto(form, "operacion", 80) || null,
    comment: texto(form, "comentario", 1000) || null,
  });
  return { ok: true, code };
}

export async function pedirAcceso(_prev: string | null, form: FormData): Promise<string | null> {
  const email = texto(form, "correo", 160).toLowerCase();
  if (!correoValido(email)) return "El correo electrónico no es válido.";
  const respuesta =
    "Listo. Si el correo está registrado en el campus, te enviaremos un enlace para crear una contraseña nueva. Revisá también la carpeta de correo no deseado.";
  if (await limitado("acceso")) return respuesta;
  const [u] = await db
    .select({ id: schema.users.id, role: schema.users.role, name: schema.users.name, testUntil: schema.users.testUntil })
    .from(schema.users)
    .where(eq(schema.users.email, email));
  if (!u || u.role !== "student" || u.testUntil) return respuesta; // misma respuesta: no revela qué correos existen
  // con el envío automático activo, el enlace sale solo y el pedido queda registrado como resuelto
  if (correoAutomatico()) {
    const link = await enlaceDeActivacion(u.id, SITE_URL);
    const ok = await enviarCorreo({ to: email, ...correoEnlaceNuevo({ name: u.name, link, siteUrl: SITE_URL }) });
    if (ok) {
      await db.insert(schema.accessRequests).values({ email, resolvedAt: new Date() });
      return respuesta;
    }
  }
  const desde = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const [pendiente] = await db
    .select({ id: schema.accessRequests.id })
    .from(schema.accessRequests)
    .where(and(eq(schema.accessRequests.email, email), isNull(schema.accessRequests.resolvedAt), gt(schema.accessRequests.createdAt, desde)));
  if (!pendiente) await db.insert(schema.accessRequests).values({ email });
  return respuesta;
}
