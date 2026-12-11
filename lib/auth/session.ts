import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { checkPassword, createToken, readToken, safeEqual, type Role } from "./token";

const COOKIE = "diaria_sesion";
const TTL = 60 * 60 * 12; // 12 horas

function secret() {
  const s = process.env.SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

function adminConfig() {
  const user = process.env.ADMIN_USER;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  return user && hash && secret() ? { user, hash } : null;
}

/** El ingreso al campus requiere SESSION_SECRET; el de administrador, además, sus dos variables. */
export const campusEnabled = () => secret() !== null;
export const adminEnabled = () => adminConfig() !== null;

export type SessionUser = { id: number; name: string; email: string; role: Role };

export async function getSessionUser(): Promise<SessionUser | null> {
  const s = secret();
  if (!s) return null;
  const p = readToken((await cookies()).get(COOKIE)?.value, s);
  if (!p) return null;
  const [u] = await db.select().from(schema.users).where(eq(schema.users.id, p.uid));
  if (!u || u.role !== p.role) return null;
  return { id: u.id, name: u.name, email: u.email, role: u.role };
}

/** Para páginas internas: devuelve el usuario o manda al ingreso. */
export async function requireUser() {
  const u = await getSessionUser();
  if (!u) redirect("/campus");
  return u;
}

export async function requireAdmin() {
  const u = await requireUser();
  if (u.role !== "admin") redirect("/campus");
  return u;
}

export async function startSession(uid: number, role: Role) {
  const s = secret();
  if (!s) throw new Error("Falta SESSION_SECRET");
  (await cookies()).set(COOKIE, createToken({ uid, role }, s, TTL), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/**
 * Ingreso con correo (estudiantes) o con el usuario de administrador.
 * Devuelve true si las credenciales son correctas y deja iniciada la sesión.
 */
export async function login(identifier: string, password: string): Promise<boolean> {
  if (!secret()) return false;
  const id = identifier.trim().toLowerCase();
  const admin = adminConfig();

  if (admin && safeEqual(id, admin.user.toLowerCase())) {
    if (!checkPassword(password, admin.hash)) return false;
    // el administrador tiene un registro propio para guardar su avance al recorrer los cursos
    const [row] = await db
      .insert(schema.users)
      // prefijo propio: nunca coincide con el correo de un estudiante
      .values({ email: `admin:${id}`, name: "Administrador", role: "admin" })
      .onConflictDoUpdate({ target: schema.users.email, set: { role: "admin" } })
      .returning({ id: schema.users.id });
    await startSession(row.id, "admin");
    return true;
  }

  const [u] = await db.select().from(schema.users).where(eq(schema.users.email, id));
  // se calcula el hash aunque el usuario no exista, para no revelar qué correos están registrados
  const ok = checkPassword(password, u?.passwordHash ?? "00:00");
  if (!u || u.role !== "student" || !u.passwordHash || !ok) return false;
  await startSession(u.id, "student");
  return true;
}
