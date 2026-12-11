import "server-only";
import { cookies } from "next/headers";
import { checkPassword, createToken, readToken, safeEqual } from "./token";

const COOKIE = "diaria_admin";
const TTL = 60 * 60 * 12; // 12 horas

function config() {
  const user = process.env.ADMIN_USER;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  const secret = process.env.SESSION_SECRET;
  if (!user || !hash || !secret || secret.length < 32) return null;
  return { user, hash, secret };
}

/** El acceso de administrador existe solo si las tres variables de entorno están configuradas. */
export function adminEnabled() {
  return config() !== null;
}

export async function isAdmin() {
  const c = config();
  if (!c) return false;
  const jar = await cookies();
  return readToken(jar.get(COOKIE)?.value, c.secret)?.role === "admin";
}

export async function loginAdmin(user: string, password: string) {
  const c = config();
  if (!c) return false;
  // se verifican ambos siempre, para no revelar cuál de los dos falló
  const okUser = safeEqual(user, c.user);
  const okPass = checkPassword(password, c.hash);
  if (!okUser || !okPass) return false;
  const jar = await cookies();
  jar.set(COOKIE, createToken("admin", c.secret, TTL), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL,
  });
  return true;
}

export async function logoutAdmin() {
  (await cookies()).delete(COOKIE);
}
