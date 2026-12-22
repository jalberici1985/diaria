"use server";
import { revalidatePath } from "next/cache";
import { and, eq, gte, isNull } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/session";
import { db, schema } from "@/lib/db";
import { ES_CATEGORIA, hoyAr, leerFecha, leerImportacion, leerMonto, type Categoria, type Frecuencia, type Moneda } from "@/lib/balance/balance";
import { generarRecurrentes } from "@/lib/balance/datos";

export type Resultado = { ok?: string; error?: string };

const RUTA = "/campus/admin/balance";

function leerGasto(fd: FormData) {
  const date = leerFecha(String(fd.get("fecha") || "")) ?? (String(fd.get("fecha") || "") ? null : hoyAr());
  const detail = String(fd.get("detalle") || "").trim().slice(0, 200);
  const category = String(fd.get("categoria") || "");
  const amount = leerMonto(String(fd.get("monto") || ""));
  const currency = String(fd.get("moneda") || "ARS") as Moneda;
  const frequency = String(fd.get("frecuencia") || "unica") as Frecuencia;
  if (!date) return { error: "La fecha no es válida." };
  if (!detail) return { error: "Falta el detalle." };
  if (!ES_CATEGORIA(category)) return { error: "Elegí el tipo de gasto." };
  if (!amount) return { error: "Falta el monto." };
  if (currency !== "ARS" && currency !== "USD") return { error: "Moneda no válida." };
  if (!["unica", "mensual", "anual"].includes(frequency)) return { error: "Frecuencia no válida." };
  return { gasto: { date, detail, category: category as Categoria, amount: amount.toFixed(2), currency, frequency } };
}

/** Alta de un gasto. Si es mensual o anual, se crea también el gasto recurrente y se generan sus períodos hasta hoy. */
async function crear(g: { date: string; detail: string; category: Categoria; amount: string; currency: Moneda; frequency: Frecuencia }) {
  if (g.frequency === "unica") {
    await db.insert(schema.expenses).values(g);
    return;
  }
  await db
    .insert(schema.expenseRules)
    .values({ detail: g.detail, category: g.category, amount: g.amount, currency: g.currency, frequency: g.frequency, startDate: g.date });
  // las filas (la primera incluida) las crea el generador, solo hasta hoy: un gasto que arranca más adelante aparece en su fecha
  await generarRecurrentes();
}

export async function agregarGasto(_: Resultado, fd: FormData): Promise<Resultado> {
  await requireAdmin();
  const r = leerGasto(fd);
  if (!r.gasto) return { error: r.error };
  await crear(r.gasto);
  revalidatePath(RUTA);
  return { ok: r.gasto.frequency === "unica" ? "Gasto agregado." : "Gasto agregado. Se va a registrar solo cada período." };
}

/** Corrige una fila. Con «aplicar a los próximos», el gasto recurrente toma el nuevo monto, detalle y tipo para los períodos que vienen. */
export async function editarGasto(id: number, _: Resultado, fd: FormData): Promise<Resultado> {
  await requireAdmin();
  const r = leerGasto(fd);
  if (!r.gasto) return { error: r.error };
  const [fila] = await db.select().from(schema.expenses).where(eq(schema.expenses.id, id));
  if (!fila) return { error: "La fila ya no existe." };
  const { date, detail, category, amount, currency } = r.gasto;
  await db.update(schema.expenses).set({ date, detail, category, amount, currency }).where(eq(schema.expenses.id, id));
  if (fila.ruleId && fd.get("proximos") === "on") {
    await db.update(schema.expenseRules).set({ detail, category, amount, currency }).where(eq(schema.expenseRules.id, fila.ruleId));
    // también las filas futuras ya generadas (no debería haber, pero por las dudas)
    await db
      .update(schema.expenses)
      .set({ detail, category, amount, currency })
      .where(and(eq(schema.expenses.ruleId, fila.ruleId), gte(schema.expenses.date, fila.date), isNull(schema.expenses.deletedAt)));
  }
  revalidatePath(RUTA);
  return { ok: "Cambios guardados." };
}

/** Borra una fila (queda marcada para que un gasto recurrente no la vuelva a generar). */
export async function borrarGasto(id: number) {
  await requireAdmin();
  await db.update(schema.expenses).set({ deletedAt: new Date() }).where(eq(schema.expenses.id, id));
  revalidatePath(RUTA);
}

/** Da de baja un gasto recurrente: deja de registrarse desde hoy. Las filas ya registradas quedan. */
export async function bajaRecurrente(ruleId: number) {
  await requireAdmin();
  await db.update(schema.expenseRules).set({ endDate: hoyAr() }).where(eq(schema.expenseRules.id, ruleId));
  revalidatePath(RUTA);
}

export async function reactivarRecurrente(ruleId: number) {
  await requireAdmin();
  await db.update(schema.expenseRules).set({ endDate: null }).where(eq(schema.expenseRules.id, ruleId));
  await generarRecurrentes();
  revalidatePath(RUTA);
}

/** Importa filas pegadas desde Excel. Primero muestra la vista previa (sin guardar) y después confirma. */
export async function importarGastos(_: Resultado & { vista?: string[] }, fd: FormData): Promise<Resultado & { vista?: string[] }> {
  await requireAdmin();
  const { filas, errores } = leerImportacion(String(fd.get("texto") || ""), hoyAr());
  if (!filas.length) return { error: errores.length ? errores.join(" ") : "No encontré filas para importar." };
  if (fd.get("confirmar") !== "si") {
    return {
      vista: filas.map((f) => `${f.date.split("-").reverse().join("/")} · ${f.detail} · ${f.amount} ${f.currency} · ${f.frequency}`),
      error: errores.length ? `Estos renglones no se van a importar: ${errores.join(" ")}` : undefined,
    };
  }
  for (const f of filas) await crear({ ...f, amount: f.amount.toFixed(2) });
  revalidatePath(RUTA);
  return { ok: `Importé ${filas.length} ${filas.length === 1 ? "gasto" : "gastos"}.${errores.length ? ` Quedaron afuera: ${errores.join(" ")}` : ""}` };
}

/** Carga a mano la cotización del dólar oficial de un día (si la automática no está disponible o hay que corregirla). */
export async function guardarCotizacion(_: Resultado, fd: FormData): Promise<Resultado> {
  await requireAdmin();
  const day = leerFecha(String(fd.get("dia") || "")) ?? hoyAr();
  const rate = leerMonto(String(fd.get("cotizacion") || ""));
  if (!rate || rate < 1) return { error: "Escribí la cotización (por ejemplo 1.050,50)." };
  await db
    .insert(schema.exchangeRates)
    .values({ day, rate: rate.toFixed(2), source: "manual" })
    .onConflictDoUpdate({ target: schema.exchangeRates.day, set: { rate: rate.toFixed(2), source: "manual", updatedAt: new Date() } });
  revalidatePath(RUTA);
  return { ok: "Cotización guardada." };
}
