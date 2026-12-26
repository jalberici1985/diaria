"use server";
import { nuevoVencimiento, renovarAcceso } from "@/lib/campus/inscripcion";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq, gt, isNotNull, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { endSession, login, requireAdmin, requireUser, startSession } from "@/lib/auth/session";
import { certificateCode, hashPassword, hashToken, newAccessToken, testCredentials } from "@/lib/auth/token";
import { getContent } from "@/content/campus";
import { leerGrupo } from "@/lib/campus/grupo";
import { toCsv } from "@/lib/campus/admin-data";
import {
  bestFinalScore,
  certificateFor,
  courseForUser,
  doneSet,
  markDone,
  mediaFor,
  saveAttempt,
  saveSubmission,
  setMedia,
  submissionsFor,
} from "@/lib/campus/data";
import { mediaKind } from "@/lib/campus/media";
import {
  DELIVERABLE_KEY,
  FINAL_KEY,
  FINAL_PASS,
  MODULE_PASS,
  canCertify,
  countWords,
  finalUnlocked,
  grade,
  moduleUnlocked,
  passed,
  stepKey,
  visibleSteps,
} from "@/lib/campus/rules";
import { SITE_URL } from "@/lib/site";
import { leerEncuesta } from "@/lib/campus/encuesta";
import { firmaCorta, leerResena } from "@/lib/campus/resenas";
import { VISTA_COOKIE } from "@/lib/campus/vista";
import { bienvenidaAsunto, bienvenidaHtml, bienvenidaTexto } from "@/lib/email/bienvenida";
import { enviarCorreo } from "@/lib/email/enviar";
import { cursosNuevosAsunto, cursosNuevosHtml, cursosNuevosTexto } from "@/lib/email/plantillas";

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
    .where(
      and(
        eq(schema.accessTokens.tokenHash, hashToken(token)),
        isNull(schema.accessTokens.usedAt),
        gt(schema.accessTokens.expiresAt, new Date()),
      ),
    );
  if (!t) return "El enlace venció o ya fue usado. Pedí uno nuevo a contacto@diariacapacitacion.com.ar.";
  await db
    .update(schema.users)
    .set({ passwordHash: hashPassword(pw) })
    .where(eq(schema.users.id, t.userId));
  await db.update(schema.accessTokens).set({ usedAt: new Date() }).where(eq(schema.accessTokens.tokenHash, t.tokenHash));
  await startSession(t.userId, "student");
  redirect("/campus");
}

// ---------- Cursada ----------

async function load(slug: string) {
  const u = await requireUser();
  const data = await courseForUser(u, slug);
  if (!data) throw new Error("Curso no disponible");
  if (data.vencido) throw new Error("Tu acceso a este curso venció.");
  const done = await doneSet(u.id, data.course.id);
  return { u, ...data, done, admin: u.role === "admin" };
}

/**
 * Marca un paso como hecho. Las evaluaciones no pasan por acá (se marcan al aprobar),
 * ni la práctica ni el entregable (se marcan al enviar la entrega).
 */
export async function completarPaso(slug: string, key: string) {
  const { u, course, content, done, admin, muestra } = await load(slug);
  const m = key.match(/^m(\d+)\.(\w+)$/);
  if (!m || m[2] === "practica" || m[2] === "evaluacion") return;
  const n = Number(m[1]);
  const mod = content.modules[n - 1];
  if (!mod || !moduleUnlocked(n, done, admin, muestra)) return;
  const media = await mediaFor(slug);
  if (!visibleSteps(mod.steps, admin, media[n]).some((s) => stepKey(n, s.kind) === key)) return;
  await markDone(u.id, course.id, key);
  revalidatePath(`/campus/${slug}`, "layout");
}

export type EntregaResult = { ok: true; sent: boolean } | { ok: false; error: string };

/**
 * Guarda (borrador) o envía la entrega de un módulo (1 a 4) o el texto de integración del cierre (0).
 * Enviar la del módulo marca la práctica; enviar la integración marca el entregable final.
 * Mientras el entregable final no esté enviado, se puede corregir y volver a enviar.
 */
export async function guardarEntrega(slug: string, module: number, body: string, submit: boolean): Promise<EntregaResult> {
  const { u, course, content, done, admin, muestra } = await load(slug);
  if (admin) return { ok: false, error: "Como administrador ves la consigna. Las entregas las hacen los estudiantes." };
  if (done.has(DELIVERABLE_KEY)) return { ok: false, error: "Ya enviaste el entregable final: tus entregas quedaron cerradas." };
  const text = String(body ?? "")
    .replace(/\r\n/g, "\n")
    .trim();
  let max: number;
  if (module === 0) {
    if (!finalUnlocked(content, done, false, muestra)) return { ok: false, error: "Primero aprobá los cuatro módulos." };
    max = content.deliverable.integracion.maxWords;
  } else {
    const mod = content.modules[module - 1];
    const p = mod?.steps.find((s) => s.kind === "practica");
    if (!mod || !p || p.kind !== "practica" || !moduleUnlocked(module, done, false, muestra))
      return { ok: false, error: "Este módulo todavía no está habilitado." };
    max = p.entrega.maxWords;
  }
  const words = countWords(text);
  if (words > max) return { ok: false, error: `Tu texto tiene ${words} palabras: el máximo es ${max}.` };
  if (submit && words < 30) return { ok: false, error: "Para enviar, escribí al menos 30 palabras." };
  if (module === 0 && submit) {
    const subs = await submissionsFor(u.id, course.id);
    const missing = content.modules.map((_, i) => i + 1).filter((n) => !subs.get(n)?.submittedAt);
    if (missing.length)
      return { ok: false, error: `Antes enviá la entrega de ${missing.length > 1 ? "los módulos" : "el módulo"} ${missing.join(", ")}.` };
  }
  await saveSubmission(u.id, course.id, module, text, submit);
  if (submit) await markDone(u.id, course.id, module === 0 ? DELIVERABLE_KEY : stepKey(module, "practica"));
  revalidatePath(`/campus/${slug}`, "layout");
  return { ok: true, sent: submit };
}

/** El administrador carga (o borra) el enlace del video o podcast de un módulo. */
export async function guardarMedio(slug: string, module: number, url: string): Promise<string | null> {
  const u = await requireAdmin();
  const data = await courseForUser(u, slug);
  if (!data || !data.content.modules[module - 1]) return "Módulo inexistente.";
  const clean = url.trim();
  if (clean && !mediaKind(clean)) return "Pegá un enlace de YouTube, Vimeo, Google Drive o un archivo de audio (.mp3, .m4a, .wav).";
  await setMedia(slug, module, clean || null);
  revalidatePath(`/campus/${slug}`, "layout");
  return null;
}

export type QuizResult = { score: number; total: number; passed: boolean; results: boolean[]; explanations?: string[] };

export async function responderEvaluacion(slug: string, quizKey: string, answers: number[]): Promise<QuizResult | { error: string }> {
  const { u, course, content, done, admin, muestra } = await load(slug);
  let questions;
  let threshold;
  let isFinal = false;
  if (quizKey === FINAL_KEY) {
    if (!finalUnlocked(content, done, admin, muestra)) return { error: "Primero aprobá las evaluaciones de los cuatro módulos." };
    questions = content.final;
    threshold = FINAL_PASS;
    isFinal = true;
  } else {
    const m = quizKey.match(/^m(\d+)\.evaluacion$/);
    const n = m ? Number(m[1]) : 0;
    const mod = content.modules[n - 1];
    if (!mod || !moduleUnlocked(n, done, admin, muestra)) return { error: "Este módulo todavía no está habilitado." };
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

/**
 * Devolución inmediata de una pregunta de la evaluación de un módulo: dice si la opción es correcta y por qué.
 * No revela cuál es la correcta si no la eligió. La aprobación se calcula igual al enviar todas las respuestas.
 */
export async function comprobarRespuesta(
  slug: string,
  quizKey: string,
  index: number,
  answer: number,
): Promise<{ correct: boolean; explanation: string } | { error: string }> {
  const { content, done, admin, muestra } = await load(slug);
  const m = quizKey.match(/^m(\d+)\.evaluacion$/);
  const n = m ? Number(m[1]) : 0;
  const mod = content.modules[n - 1];
  if (!mod || !moduleUnlocked(n, done, admin, muestra)) return { error: "Este módulo todavía no está habilitado." };
  const q = mod.quiz[index];
  if (!q || !Number.isInteger(answer) || answer < 0 || answer >= q.options.length) return { error: "Respuesta inválida." };
  return { correct: q.correct === answer, explanation: q.explanation };
}

export async function emitirCertificado(slug: string, _prev: string | null, form: FormData): Promise<string | null> {
  const { u, course, done } = await load(slug);
  if (u.role === "admin") return "El administrador ve una vista previa: los certificados se emiten a estudiantes.";
  if (!canCertify(done)) return "Para emitir el certificado tenés que enviar el entregable final y aprobar la evaluación final.";
  const fullName = String(form.get("nombre") ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (fullName.length < 5 || fullName.length > 90) return "Escribí tu nombre y apellido completos.";
  if (!(await certificateFor(u.id, course.id))) {
    const score = await bestFinalScore(u.id, course.id, FINAL_KEY);
    await db
      .insert(schema.certificates)
      .values({ code: certificateCode(), userId: u.id, courseId: course.id, fullName, finalScore: score })
      .onConflictDoNothing();
  }
  revalidatePath(`/campus/${slug}`, "layout");
  return null;
}

/** Encuesta de satisfacción optativa: solo con el certificado emitido, una vez por curso. */
export async function enviarEncuesta(slug: string, _prev: string | null, form: FormData): Promise<string | null> {
  const { u, course } = await load(slug);
  if (u.role === "admin") return "La encuesta la responden los estudiantes.";
  if (!(await certificateFor(u.id, course.id))) return "La encuesta se habilita al emitir el certificado.";
  const r = leerEncuesta((k) => form.get(k));
  if (!r) return "Respondé las cuatro preguntas.";
  await db
    .insert(schema.surveys)
    .values({ userId: u.id, courseId: course.id, ...r })
    .onConflictDoNothing();
  revalidatePath(`/campus/${slug}/cierre`);
  return null;
}

/**
 * Reseña pública del curso: solo con el certificado emitido, una por curso (se puede editar).
 * Toda reseña nueva o editada queda «pendiente» hasta que el director la aprueba: nada se publica solo.
 */
export async function enviarResena(slug: string, _prev: string | null, form: FormData): Promise<string | null> {
  const { u, course } = await load(slug);
  if (u.role === "admin") return "Las reseñas las dejan los estudiantes.";
  if (!(await certificateFor(u.id, course.id))) return "La reseña se habilita al emitir el certificado.";
  const r = leerResena((k) => form.get(k));
  if (!r) return "Elegí de 1 a 5 estrellas.";
  const values = {
    rating: r.rating,
    comment: r.comment,
    displayName: r.anonima ? "Estudiante de DIARIA" : firmaCorta(u.name),
    role: r.role,
    place: r.place,
    status: "pendiente" as const,
    reviewedAt: null,
    updatedAt: new Date(),
  };
  await db
    .insert(schema.reviews)
    .values({ userId: u.id, courseId: course.id, ...values })
    .onConflictDoUpdate({ target: [schema.reviews.userId, schema.reviews.courseId], set: values });
  revalidatePath(`/campus/${slug}/cierre`);
  revalidatePath("/campus/admin", "layout");
  return null;
}

/** El administrador alterna entre su vista y la del estudiante. */
export async function cambiarVista(modo: "estudiante" | "administrador") {
  await requireAdmin();
  const c = await cookies();
  if (modo === "estudiante")
    c.set(VISTA_COOKIE, "estudiante", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/campus" });
  else c.delete({ name: VISTA_COOKIE, path: "/campus" });
  revalidatePath("/campus", "layout");
}

// ---------- Administración de estudiantes ----------

/** Dirección desde la que se está usando el sitio (sirve antes de conectar el dominio propio). */
async function origin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host) return SITE_URL;
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return `${proto}://${host}`;
}

async function newLink(userId: number) {
  const { token, hash } = newAccessToken();
  await db.insert(schema.accessTokens).values({ tokenHash: hash, userId, expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000) });
  return `${await origin()}/campus/activar/${token}`;
}

export type AltaResult = { ok: true; link: string; name: string; email: string; subject: string; mail: string; enviado: boolean } | { ok: false; error: string } | null;

export async function crearAlumno(_prev: AltaResult, form: FormData): Promise<AltaResult> {
  await requireAdmin();
  const name = String(form.get("nombre") ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const email = String(form.get("correo") ?? "")
    .trim()
    .toLowerCase();
  const courseIds = form.getAll("cursos").map(Number).filter(Number.isInteger);
  if (name.length < 3) return { ok: false, error: "Falta el nombre." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "El correo no es válido." };
  if (!courseIds.length) return { ok: false, error: "Elegí al menos un curso." };
  const [existing] = await db.select().from(schema.users).where(eq(schema.users.email, email));
  if (existing && existing.role !== "student") return { ok: false, error: "Ese correo no se puede usar." };
  const userId =
    existing?.id ?? (await db.insert(schema.users).values({ email, name, role: "student" }).returning({ id: schema.users.id }))[0].id;
  for (const courseId of courseIds) {
    await db
      .insert(schema.enrollments)
      .values({ userId, courseId, source: "admin", accessUntil: nuevoVencimiento() })
      .onConflictDoUpdate(renovarAcceso);
  }
  const link = await newLink(userId);
  const titles = (await db.select({ id: schema.courses.id, title: schema.courses.title }).from(schema.courses))
    .filter((c) => courseIds.includes(c.id))
    .map((c) => c.title);
  const mailData = { name: existing?.name ?? name, email, courses: titles, activationLink: link, siteUrl: await origin() };
  revalidatePath("/campus/admin", "layout");
  const enviado = await enviarCorreo({ to: email, subject: bienvenidaAsunto(mailData), text: bienvenidaTexto(mailData), html: bienvenidaHtml(mailData) });
  return { ok: true, link, name, email, subject: bienvenidaAsunto(mailData), mail: bienvenidaTexto(mailData), enviado };
}

export async function generarEnlace(userId: number): Promise<string> {
  await requireAdmin();
  const [u] = await db.select().from(schema.users).where(eq(schema.users.id, userId));
  if (!u || u.role !== "student") throw new Error("Estudiante no encontrado");
  const link = await newLink(userId);
  // un enlace nuevo resuelve los pedidos de contraseña pendientes de ese estudiante
  await db
    .update(schema.accessRequests)
    .set({ resolvedAt: new Date() })
    .where(and(eq(schema.accessRequests.email, u.email), isNull(schema.accessRequests.resolvedAt)));
  return link;
}

// ---------- Solicitudes (administración) ----------

export async function resolverArrepentimiento(id: number) {
  await requireAdmin();
  await db.update(schema.revocations).set({ resolvedAt: new Date() }).where(eq(schema.revocations.id, id));
  revalidatePath("/campus/admin/solicitudes");
}

export async function resolverPedidoAcceso(id: number) {
  await requireAdmin();
  await db.update(schema.accessRequests).set({ resolvedAt: new Date() }).where(eq(schema.accessRequests.id, id));
  revalidatePath("/campus/admin/solicitudes");
}

// ---------- Alta en grupo (empresas e instituciones) ----------

export type GrupoFila = { name: string; email: string; link: string | null; estado: string };
export type GrupoResult = { ok: true; organization: string; courses: string[]; filas: GrupoFila[]; csv: string } | { ok: false; error: string } | null;

/**
 * Inscribe a una lista de personas sin pago (lo contrató su empresa o institución).
 * A quien todavía no tiene contraseña le genera su enlace de activación; quien ya tenía cuenta suma el curso.
 */
export async function altaGrupo(_prev: GrupoResult, form: FormData): Promise<GrupoResult> {
  await requireAdmin();
  const organization = String(form.get("institucion") ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const courseIds = form.getAll("cursos").map(Number).filter(Number.isInteger);
  if (organization.length < 2) return { ok: false, error: "Escribí el nombre de la empresa o institución." };
  if (!courseIds.length) return { ok: false, error: "Elegí al menos un curso." };
  const { filas, errores } = leerGrupo(String(form.get("lista") ?? ""));
  if (errores.length) return { ok: false, error: errores.slice(0, 8).join(" ") + (errores.length > 8 ? ` (y ${errores.length - 8} más)` : "") };
  if (!filas.length) return { ok: false, error: "Pegá la lista: una persona por renglón, con nombre y correo." };
  const cursos = (await db.select({ id: schema.courses.id, title: schema.courses.title }).from(schema.courses)).filter((c) =>
    courseIds.includes(c.id),
  );
  if (cursos.length !== courseIds.length) return { ok: false, error: "Curso inexistente." };
  const titulos = cursos.map((c) => c.title);
  const base = await origin();
  const out: GrupoFila[] = [];
  for (const f of filas) {
    const [existing] = await db.select().from(schema.users).where(eq(schema.users.email, f.email));
    if (existing && (existing.role !== "student" || existing.testUntil)) {
      out.push({ ...f, link: null, estado: "No inscripto: ese correo no se puede usar" });
      continue;
    }
    const userId =
      existing?.id ??
      (await db.insert(schema.users).values({ email: f.email, name: f.name, role: "student" }).returning({ id: schema.users.id }))[0].id;
    for (const courseId of courseIds) {
      await db
        .insert(schema.enrollments)
        .values({ userId, courseId, source: "institucional", organization, accessUntil: nuevoVencimiento() })
        .onConflictDoUpdate(renovarAcceso);
    }
    if (existing?.passwordHash) {
      const d = { name: existing.name, email: f.email, courses: titulos, siteUrl: base };
      const ok = await enviarCorreo({ to: f.email, subject: cursosNuevosAsunto(d), text: cursosNuevosTexto(d), html: cursosNuevosHtml(d) });
      out.push({ name: existing.name, email: f.email, link: null, estado: `Ya tenía cuenta: ingresa con su contraseña${ok ? " (aviso enviado)" : ""}` });
    } else {
      const link = await newLink(userId);
      const d = { name: existing?.name ?? f.name, email: f.email, courses: titulos, activationLink: link, siteUrl: base };
      const ok = await enviarCorreo({ to: f.email, subject: bienvenidaAsunto(d), text: bienvenidaTexto(d), html: bienvenidaHtml(d) });
      out.push({ ...f, link, estado: ok ? "Correo de bienvenida enviado (enlace válido 14 días)" : "Enlace de activación (vence en 14 días): enviarlo a mano" });
    }
    // Resend admite pocos envíos por segundo
    await new Promise((ok) => setTimeout(ok, 600));
  }
  revalidatePath("/campus/admin", "layout");
  const csv = toCsv([
    ["Nombre", "Correo", "Institución", "Cursos", "Estado", "Enlace de activación"],
    ...out.map((f) => [f.name, f.email, organization, titulos.join(" + "), f.estado, f.link ?? ""]),
  ]);
  return { ok: true, organization, courses: titulos, filas: out, csv };
}

// ---------- Usuario de prueba (vista previa de un curso) ----------

export type PruebaResult = { ok: true; usuario: string; contrasena: string; curso: string; modulo: number; vence: string } | { ok: false; error: string } | null;

/** Crea un usuario de prueba con un solo curso y un solo módulo abierto, que vence solo. */
export async function crearUsuarioPrueba(_prev: PruebaResult, form: FormData): Promise<PruebaResult> {
  await requireAdmin();
  const courseId = Number(form.get("curso"));
  const modulo = Number(form.get("modulo"));
  const dias = Number(form.get("dias"));
  const para = String(form.get("para") ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  const [course] = await db.select().from(schema.courses).where(eq(schema.courses.id, courseId));
  const content = course && getContent(course.slug);
  if (!course || !content) return { ok: false, error: "Elegí un curso." };
  if (!Number.isInteger(modulo) || modulo < 1 || modulo > content.modules.length) return { ok: false, error: "Elegí el módulo de muestra." };
  if (![1, 3, 7, 14, 30].includes(dias)) return { ok: false, error: "Elegí la duración." };
  const { usuario, contrasena } = testCredentials();
  const testUntil = new Date(Date.now() + dias * 24 * 3600 * 1000);
  const [u] = await db
    .insert(schema.users)
    .values({ email: usuario, name: para ? `Prueba · ${para}` : "Usuario de prueba", role: "student", passwordHash: hashPassword(contrasena), testUntil })
    .returning({ id: schema.users.id });
  await db.insert(schema.enrollments).values({ userId: u.id, courseId, source: "prueba", sampleModule: modulo });
  revalidatePath("/campus/admin/prueba");
  return { ok: true, usuario, contrasena, curso: course.title, modulo, vence: testUntil.toISOString() };
}

/** Termina el acceso de un usuario de prueba antes de que venza. */
export async function desactivarPrueba(userId: number) {
  await requireAdmin();
  await db
    .update(schema.users)
    .set({ testUntil: new Date() })
    .where(and(eq(schema.users.id, userId), isNotNull(schema.users.testUntil)));
  revalidatePath("/campus/admin/prueba");
}

/** El administrador extiende 6 meses el acceso a un curso (desde el vencimiento actual, o desde hoy si ya venció). */
export async function extenderAcceso(enrollmentId: number) {
  await requireAdmin();
  await db
    .update(schema.enrollments)
    .set(renovarAcceso.set)
    .where(eq(schema.enrollments.id, enrollmentId));
  revalidatePath("/campus/admin", "layout");
}

/** El administrador quita un curso a un estudiante: borra la inscripción y todo lo hecho en ese curso (avance, entregas, evaluaciones, encuesta y certificado). Las compras quedan en Ventas. */
export async function quitarInscripcion(enrollmentId: number) {
  await requireAdmin();
  const [e] = await db.select().from(schema.enrollments).where(eq(schema.enrollments.id, enrollmentId));
  if (!e) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const de = (t: { userId: any; courseId: any }) => and(eq(t.userId, e.userId), eq(t.courseId, e.courseId));
  await db.transaction(async (tx) => {
    await tx.delete(schema.progress).where(de(schema.progress));
    await tx.delete(schema.quizAttempts).where(de(schema.quizAttempts));
    await tx.delete(schema.submissions).where(de(schema.submissions));
    await tx.delete(schema.surveys).where(de(schema.surveys));
    await tx.delete(schema.reviews).where(de(schema.reviews));
    await tx.delete(schema.certificates).where(de(schema.certificates));
    await tx.delete(schema.enrollments).where(eq(schema.enrollments.id, enrollmentId));
  });
  revalidatePath("/campus/admin", "layout");
}

/** El administrador elimina a un estudiante con todos sus datos del campus (las compras quedan en Ventas, sin estudiante). Nunca a un administrador. */
export async function eliminarEstudiante(userId: number) {
  await requireAdmin();
  await db.delete(schema.users).where(and(eq(schema.users.id, userId), eq(schema.users.role, "student")));
  revalidatePath("/campus/admin", "layout");
}
