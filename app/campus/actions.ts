"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { loginAdmin, logoutAdmin } from "@/lib/auth/admin";

// Límite simple de intentos por dirección IP (en memoria; en producción conviene sumarlo en la base).
const attempts = new Map<string, { n: number; until: number }>();
const MAX = 5;
const WINDOW = 15 * 60 * 1000;

export async function ingresar(_prev: string | null, form: FormData): Promise<string | null> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const a = attempts.get(ip);
  if (a && a.until > now && a.n >= MAX) return "Demasiados intentos. Probá de nuevo en 15 minutos.";

  const user = String(form.get("usuario") ?? "").trim();
  const password = String(form.get("contrasena") ?? "");
  if (await loginAdmin(user, password)) {
    attempts.delete(ip);
    redirect("/campus");
  }
  attempts.set(ip, { n: (a && a.until > now ? a.n : 0) + 1, until: now + WINDOW });
  await new Promise((r) => setTimeout(r, 600));
  return "Usuario o contraseña incorrectos.";
}

export async function salir() {
  await logoutAdmin();
  redirect("/campus");
}
