// Balance: lectura y escritura en la base (servidor). La lógica pura está en ./balance.ts.
import "server-only";
import { and, asc, eq, isNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { diaAr } from "@/lib/pagos/ventas";
type ItemOrden = { title: string; price: number };
import { aPesos, cotizacionDel, faltantes, hoyAr, leerCotizacion, repartirOrden, type Cotizacion, type Movimiento } from "./balance";

/** Cotización del dólar oficial (venta) que publica dolarapi.com a partir de los datos del Banco Nación. */
const URL_DOLAR = process.env.DOLAR_API_URL || "https://dolarapi.com/v1/dolares/oficial";

/** Guarda la cotización de hoy si todavía no está (una consulta por día). Si falla, se usa la última guardada. */
export async function asegurarCotizacionDeHoy(): Promise<void> {
  const hoy = hoyAr();
  const [ya] = await db.select().from(schema.exchangeRates).where(eq(schema.exchangeRates.day, hoy));
  if (ya) return;
  try {
    const r = await fetch(URL_DOLAR, { cache: "no-store", signal: AbortSignal.timeout(4000) });
    const rate = r.ok ? leerCotizacion(await r.json()) : null;
    if (!rate) return;
    await db.insert(schema.exchangeRates).values({ day: hoy, rate: String(rate), source: "api" }).onConflictDoNothing();
  } catch {
    // sin conexión con la cotización: queda la última guardada o la carga manual
  }
}

export async function cotizaciones(): Promise<(Cotizacion & { source: string })[]> {
  const filas = await db.select().from(schema.exchangeRates).orderBy(asc(schema.exchangeRates.day));
  return filas.map((c) => ({ day: c.day, rate: Number(c.rate), source: c.source }));
}

/** Crea las filas de los gastos recurrentes que vencieron desde la última vez (mensuales y anuales). */
export async function generarRecurrentes(): Promise<number> {
  const reglas = await db.select().from(schema.expenseRules);
  if (!reglas.length) return 0;
  const existentes = await db.select({ ruleId: schema.expenses.ruleId, date: schema.expenses.date }).from(schema.expenses);
  const nuevos = faltantes(reglas, existentes, hoyAr());
  if (!nuevos.length) return 0;
  const porId = new Map(reglas.map((r) => [r.id, r]));
  await db
    .insert(schema.expenses)
    .values(
      nuevos.map(({ ruleId, date }) => {
        const r = porId.get(ruleId)!;
        return { date, ruleId, detail: r.detail, category: r.category, amount: r.amount, currency: r.currency, frequency: r.frequency };
      }),
    )
    .onConflictDoNothing();
  return nuevos.length;
}

export async function gastosVigentes() {
  return db.select().from(schema.expenses).where(isNull(schema.expenses.deletedAt)).orderBy(asc(schema.expenses.date));
}

export async function reglasActivas() {
  return db.select().from(schema.expenseRules).orderBy(asc(schema.expenseRules.detail));
}

/** Todos los movimientos en pesos: gastos registrados y cursos vendidos (compras pagadas, monto bruto). */
export async function movimientos(): Promise<{ lista: Movimiento[]; sinCotizacion: number }> {
  const [gastos, ordenes, cot] = await Promise.all([
    gastosVigentes(),
    db.select().from(schema.orders).where(and(eq(schema.orders.status, "pagada"))),
    cotizaciones(),
  ]);
  let sinCotizacion = 0;
  const pesos = (monto: number, moneda: "ARS" | "USD", dia: string) => {
    const c = moneda === "USD" ? cotizacionDel(cot, dia) : null;
    if (moneda === "USD" && !c) sinCotizacion++;
    return aPesos(monto, moneda, c);
  };
  const lista: Movimiento[] = gastos.map((g) => ({
    tipo: "gasto",
    id: g.id,
    fecha: g.date,
    detalle: g.detail,
    grupo: g.category,
    monto: Number(g.amount),
    moneda: g.currency,
    pesos: pesos(Number(g.amount), g.currency, g.date),
    frecuencia: g.frequency,
    recurrente: g.ruleId !== null,
  }));
  for (const o of ordenes) {
    const dia = diaAr(o.paidAt ?? o.createdAt);
    for (const it of repartirOrden(o.items as ItemOrden[], Number(o.total))) {
      lista.push({
        tipo: "ingreso",
        fecha: dia,
        detalle: `${o.code} · ${o.name}`,
        grupo: it.title,
        monto: it.monto,
        moneda: o.currency,
        pesos: pesos(it.monto, o.currency, dia),
        frecuencia: "unica",
      });
    }
  }
  lista.sort((a, b) => b.fecha.localeCompare(a.fecha) || a.tipo.localeCompare(b.tipo));
  return { lista, sinCotizacion };
}
