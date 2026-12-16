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

export type Role = "student" | "admin";
export type SessionPayload = { uid: number; role: Role; exp: number };

/** Token de sesión firmado: usuario, rol y vencimiento, sin datos sensibles. */
export function createToken(user: { uid: number; role: Role }, secret: string, ttlSeconds: number, now = Date.now()) {
  const payload: SessionPayload = { uid: user.uid, role: user.role, exp: Math.floor(now / 1000) + ttlSeconds };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data, secret)}`;
}

export function readToken(token: string | undefined, secret: string, now = Date.now()) {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig || !safeEqual(sig, sign(data, secret))) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString()) as SessionPayload;
    if (typeof p.uid !== "number" || (p.role !== "student" && p.role !== "admin")) return null;
    return p.exp > Math.floor(now / 1000) ? p : null;
  } catch {
    return null;
  }
}

export { safeEqual };

/** Código aleatorio para enlaces de activación (se envía) y su hash (se guarda). */
export function newAccessToken() {
  const token = randomBytes(24).toString("base64url");
  return { token, hash: hashToken(token) };
}
export const hashToken = (token: string) => createHmac("sha256", "diaria-acceso").update(token).digest("hex");

/** Código legible PREFIJO-XXXX-XXXX (sin letras ambiguas). */
export function readableCode(prefix: string) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = randomBytes(8);
  const chars = Array.from(b, (x) => abc[x % abc.length]).join("");
  return `${prefix}-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

/** Código de certificado: DIA-XXXX-XXXX. */
export const certificateCode = () => readableCode("DIA");

/** Usuario y contraseña de un usuario de prueba (minúsculas y números, sin caracteres ambiguos). */
export function testCredentials() {
  const abc = "abcdefghjkmnpqrstuvwxyz23456789";
  const pick = (n: number) => Array.from(randomBytes(n), (x) => abc[x % abc.length]).join("");
  return { usuario: `prueba-${pick(4)}`, contrasena: `${pick(4)}-${pick(4)}-${pick(4)}` };
}
