import { createHmac, scryptSync, timingSafeEqual, randomBytes } from "node:crypto";

// Funciones puras (sin Next.js) para poder probarlas con vitest.

/** Genera "sal:hash" con scrypt para guardar en ADMIN_PASSWORD_HASH. */
export function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function checkPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(password, salt, 64);
  return a.length === b.length && timingSafeEqual(a, b);
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const sign = (data: string, secret: string) => createHmac("sha256", secret).update(data).digest("base64url");

/** Token de sesión firmado: rol y vencimiento, sin datos sensibles. */
export function createToken(role: "admin", secret: string, ttlSeconds: number, now = Date.now()) {
  const data = Buffer.from(JSON.stringify({ role, exp: Math.floor(now / 1000) + ttlSeconds })).toString("base64url");
  return `${data}.${sign(data, secret)}`;
}

export function readToken(token: string | undefined, secret: string, now = Date.now()) {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig || !safeEqual(sig, sign(data, secret))) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString()) as { role: string; exp: number };
    return p.exp > Math.floor(now / 1000) ? p : null;
  } catch {
    return null;
  }
}

export { safeEqual };
