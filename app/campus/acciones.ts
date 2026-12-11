"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { endSession, login, requireAdmin, requireUser, startSession } from "@/lib/auth/session";
import { certificateCode, hashPassword, hashToken, newAccessToken } from "@/lib/auth/token";
import { bestFinalScore, certificateFor, courseForUser, doneSet, markDone, saveAttempt } from "@/lib/campus/data";
import {
  DELIVERABLE_KEY, FINAL_KEY, FINAL_PASS, MODULE_PASS, canCertify, finalUnlocked, grade, moduleUnlocked, passed, stepKey, visibleSteps,
} from "@/lib/campus/rules";
import { SITE_URL } from "@/lib/site";

// ---------- Ingreso ----------

// Límite simple de intentos por dirección IP (en memoria; en producción conviene guardarlo en la base).
const attempts = new Map<string, { n: number; until: number }>();
const MAX = 5;
const WINDOW = 15 * 60 * 1000;

export async function ingresar(_prev: string | null, form: FormData): Promise<string | null> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const a = attempts.get(ip);
  if (a && a.until > now && a.n >= MAX) return "Demasiados intentos. Probá de nuevo en 15 minutos.";
  const ok = await login(String(form.get("usuario") ?? ""), String(form.get("contrasena") ?? ""));
  if (ok) {
    attempts.delete(ip);
    redirect("/campus");
  }
  attempts.set(ip, { n: (a && a.until > now ? a.n : 0) + 1, until: now + WINDOW });
  await new Promise((r) => setTimeout(r, 600));
  return "Correo o contraseña incorrectos.";
}

export async function salir() {
  await endSession();
  redirect("/campus");
}

/** Activación de cuenta (o nueva contraseña) con el enlace de un solo uso. */
export async function activarCuenta(_prev: string | null, form: FormData): Promise<string | null> {
  const token = String(form.get("token") ?? "");
  const pw = String(form.get("contrasena") ?? "");
  const pw2 = String(form.get("repetir") ?? "");
  if (pw.length < 10) return "La contraseña tiene que tener al menos 10 caracteres.";
  if (pw !== pw2) return "Las contraseñas no coinciden.";
  const [t] = await db
    .select()
    .from(schema.accessTokens)
    .where(and(eq(schema.accessTokens.tokenHash, hashToken(token)), isNull(schema.accessTokens.usedAt), gt(schema.accessTokens.expiresAt, new Date())));
  if (!t) return "El enlace venció o ya fue usado. Pedí uno nuevo a contacto@diariacapacitacion.com.ar.";
  await db.update(schema.users).set({ passwordHash: hashPassword(pw) }).where(eq(schema.users.id, t.userId));
  await db.update(schema.accessTokens).set({ usedAt: new Date() }).where(eq(schema.accessTokens.tokenHash, t.tokenHash));
  await startSession(t.userId, "student");
  redirect("/campus");
}

// ---------- Cursada ----------

async function load(slug: string) {
  const u = await requireUser();
  const data = await courseForUser(u, slug);
  if (!data) throw new Error("Curso no disponible");
  const done = await doneSet(u.id, data.course.id);
  return { u, ...data, done, admin: u.role === "admin" };
}

/** Marca un paso como hecho. Las evaluaciones no pasan por acá: se marcan solo al aprobar. */
export async function completarPaso(slug: string, key: string) {
  const { u, course, content, done, admin } = await load(slug);
  if (key === DELIVERABLE_KEY) {
    if (!finalUnlocked(content, done, admin)) return;
  } else {
    const m = key.match(/^m(\d+)\.(\w+)$/);
    if (!m) return;
    const n = Number(m[1]);
    const mod = content.modules[n - 1];
    if (!mod || !moduleUnlocked(n, done, admin)) return;
    if (!visibleSteps(mod.steps, admin).some((s) => stepKey(n, s.kind) === key)) return;
  }
  await markDone(u.id, course.id, key);
  revalidatePath(`/campus/${slug}`, "layout");
}

export type QuizResult = { score: number; total: number; passed: boolean; results: boolean[]; explanations?: string[] };

export async function responderEvaluacion(slug: string, quizKey: string, answers: number[]): Promise<QuizResult | { error: string }> {
  const { u, course, content, done, admin } = await load(slug);
  let questions;
  let threshold;
  let isFinal = false;
  if (quizKey === FINAL_KEY) {
    if (!finalUnlocked(content, done, admin)) return { error: "Primero aprobá las evaluaciones de los cuatro módulos." };
    questions = content.final;
    threshold = FINAL_PASS;
    isFinal = true;
  } else {
    const m = quizKey.match(/^m(\d+)\.evaluacion$/);
    const n = m ? Number(m[1]) : 0;
    const mod = content.modules[n - 1];
    if (!mod || !moduleUnlocked(n, done, admin)) return { error: "Este módulo todavía no está habilitado." };
    questions = mod.quiz;
    threshold = MODULE_PASS;
  }
  if (!Array.isArray(answers) || answers.length !== questions.length || answers.some((a) => !Number.isInteger(a))) {
    return { error: "Respuestas incompletas." };
  }
  const g = grade(questions, answers);
  const ok = passed(g.score, g.total, threshold);
  await saveAttempt({ userId: u.id, courseId: course.id, quizKey, score: g.score, total: g.total, passed: ok, answers });
  if (ok) await markDone(u.id, course.id, quizKey);
  revalidatePath(`/campus/${slug}`, "layout");
  // en las tarjetas de módulo la devolución es siempre completa; en la final, solo al aprobar
  const explanations = !isFinal || ok ? questions.map((q) => q.explanation) : undefined;
  return { ...g, passed: ok, explanations };
}

export async function emitirCertificado(slug: string, _prev: string | null, form: FormData): Promise<string | null> {
  const { u, course, done } = await load(slug);
  if (u.role === "admin") return "El administrador ve una vista previa: los certificados se emiten a estudiantes.";
  if (!canCertify(done)) return "Para emitir el certificado tenés que aprobar la evaluación final y marcar el entregable.";
  const fullName = String(form.get("nombre") ?? "").replace(/\s+/g, " ").trim();
  if (fullName.length < 5 || fullName.length > 90) return "Escribí tu nombre y apellido completos.";
  if (!(await certificateFor(u.id, course.id))) {
    const score = await bestFinalScore(u.id, course.id, FINAL_KEY);
    await db.insert(schema.certificates).values({ code: certificateCode(), userId: u.id, courseId: course.id, fullName, finalScore: score }).onConflictDoNothing();
  }
  revalidatePath(`/campus/${slug}`, "layout");
  return null;
}

// ---------- Administración de estudiantes ----------

async function newLink(userId: number) {
  const { token, hash } = newAccessToken();
  await db.insert(schema.accessTokens).values({ tokenHash: hash, userId, expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000) });
  return `${SITE_URL}/campus/activar/${token}`;
}

export type AltaResult = { ok: true; link: string; name: string } | { ok: false; error: string } | null;

export async function crearAlumno(_prev: AltaResult, form: FormData): Promise<AltaResult> {
  await requireAdmin();
  const name = String(form.get("nombre") ?? "").replace(/\s+/g, " ").trim();
  const email = String(form.get("correo") ?? "").trim().toLowerCase();
  const courseIds = form.getAll("cursos").map(Number).filter(Number.isInteger);
  if (name.length < 3) return { ok: false, error: "Falta el nombre." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "El correo no es válido." };
  if (!courseIds.length) return { ok: false, error: "Elegí al menos un curso." };
  const [existing] = await db.select().from(schema.users).where(eq(schema.users.email, email));
  if (existing && existing.role !== "student") return { ok: false, error: "Ese correo no se puede usar." };
  const userId = existing?.id ?? (await db.insert(schema.users).values({ email, name, role: "student" }).returning({ id: schema.users.id }))[0].id;
  for (const courseId of courseIds) {
    await db.insert(schema.enrollments).values({ userId, courseId, source: "admin" }).onConflictDoNothing();
  }
  const link = await newLink(userId);
  revalidatePath("/campus/admin");
  return { ok: true, link, name };
}

export async function generarEnlace(userId: number): Promise<string> {
  await requireAdmin();
  const [u] = await db.select().from(schema.users).where(eq(schema.users.id, userId));
  if (!u || u.role !== "student") throw new Error("Estudiante no encontrado");
  return newLink(userId);
}
