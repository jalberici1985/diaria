// Balance del panel de administración: gastos recurrentes, conversión a pesos, totales e importación desde Excel.
// Funciones puras (se prueban con vitest). Las fechas son textos AAAA-MM-DD (día de Argentina).

export const CATEGORIAS = {
  software: "Software y servicios",
  publicidad: "Publicidad",
  impuestos: "Impuestos y trámites",
  percepciones: "Percepciones (a favor)",
  comisiones: "Comisiones de cobro",
  otros: "Otros",
} as const;
export type Categoria = keyof typeof CATEGORIAS;
export const ES_CATEGORIA = (x: string): x is Categoria => x in CATEGORIAS;

export const FRECUENCIAS = { unica: "Única", mensual: "Mensual", anual: "Anual" } as const;
export type Frecuencia = keyof typeof FRECUENCIAS;
export type Moneda = "ARS" | "USD";

/** Día de hoy en Argentina como AAAA-MM-DD. */
export const hoyAr = (d: Date = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });

/** Suma meses a una fecha AAAA-MM-DD conservando el día (si el mes es más corto, el último día). */
export function sumarMesesDia(dia: string, meses: number): string {
  const [y, m, d] = dia.split("-").map(Number);
  const total = y * 12 + (m - 1) + meses;
  const ny = Math.floor(total / 12), nm = (total % 12) + 1;
  const ultimo = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  return `${ny}-${String(nm).padStart(2, "0")}-${String(Math.min(d, ultimo)).padStart(2, "0")}`;
}

export type Regla = { id: number; frequency: "mensual" | "anual"; startDate: string; endDate: string | null };

/** Fechas de un gasto recurrente desde su inicio hasta hoy (o hasta la baja). */
export function periodos(r: Regla, hoy: string): string[] {
  const fin = r.endDate && r.endDate < hoy ? r.endDate : hoy;
  const paso = r.frequency === "mensual" ? 1 : 12;
  const out: string[] = [];
  for (let i = 0; i < 600; i++) {
    const d = sumarMesesDia(r.startDate, i * paso);
    if (d > fin) break;
    out.push(d);
  }
  return out;
}

/** Períodos que todavía no tienen fila (las borradas cuentan como existentes: no se vuelven a generar). */
export function faltantes(reglas: Regla[], existentes: { ruleId: number | null; date: string }[], hoy: string) {
  const hay = new Set(existentes.filter((e) => e.ruleId !== null).map((e) => `${e.ruleId}|${e.date}`));
  return reglas.flatMap((r) => periodos(r, hoy).filter((d) => !hay.has(`${r.id}|${d}`)).map((date) => ({ ruleId: r.id, date })));
}

export type Cotizacion = { day: string; rate: number };

/** Cotización para un día: la de ese día o la última anterior; si no hay anterior, la primera que exista. */
export function cotizacionDel(cotizaciones: Cotizacion[], dia: string): number | null {
  if (!cotizaciones.length) return null;
  const orden = [...cotizaciones].sort((a, b) => a.day.localeCompare(b.day));
  let r = orden[0].rate;
  for (const c of orden) if (c.day <= dia) r = c.rate;
  return r;
}

export const aPesos = (monto: number, moneda: Moneda, cotizacion: number | null) =>
  moneda === "ARS" ? monto : cotizacion ? Math.round(monto * cotizacion * 100) / 100 : 0;

/** Lee la respuesta de la cotización oficial (precio de venta). */
export function leerCotizacion(json: unknown): number | null {
  const v = Number((json as { venta?: unknown } | null)?.venta);
  return Number.isFinite(v) && v > 0 ? v : null;
}

export type Movimiento = {
  tipo: "gasto" | "ingreso";
  fecha: string;
  detalle: string;
  /** Gastos: categoría. Ingresos: nombre del curso */
  grupo: string;
  monto: number;
  moneda: Moneda;
  pesos: number;
  frecuencia: Frecuencia;
  /** Gastos: id de la fila (para editarla o borrarla) */
  id?: number;
  /** Gastos generados por un gasto recurrente */
  recurrente?: boolean;
};

export type FiltroBalance = { mes?: string; desde?: string; hasta?: string; tipo?: string; categoria?: string; moneda?: string; frecuencia?: string };

export function filtrarMovimientos(m: Movimiento[], f: FiltroBalance) {
  return m.filter((x) => {
    if (f.mes && x.fecha.slice(0, 7) !== f.mes) return false;
    if (f.desde && x.fecha < f.desde) return false;
    if (f.hasta && x.fecha > f.hasta) return false;
    if (f.tipo && x.tipo !== f.tipo) return false;
    if (f.categoria && !(x.tipo === "gasto" && x.grupo === f.categoria)) return false;
    if (f.moneda && x.moneda !== f.moneda) return false;
    if (f.frecuencia && x.frecuencia !== f.frecuencia) return false;
    return true;
  });
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Totales en pesos y partes para los gráficos (de mayor a menor). */
export function resumenBalance(m: Movimiento[]) {
  const sum = (xs: Movimiento[]) => r2(xs.reduce((a, x) => a + x.pesos, 0));
  const gastos = m.filter((x) => x.tipo === "gasto"), ingresos = m.filter((x) => x.tipo === "ingreso");
  const partes = (xs: Movimiento[]) => {
    const g = new Map<string, number>();
    for (const x of xs) g.set(x.grupo, (g.get(x.grupo) ?? 0) + x.pesos);
    return [...g.entries()].map(([clave, valor]) => ({ clave, valor: r2(valor) })).filter((p) => p.valor > 0).sort((a, b) => b.valor - a.valor);
  };
  const totalGastos = sum(gastos), totalIngresos = sum(ingresos);
  return {
    ingresos: totalIngresos,
    gastos: totalGastos,
    saldo: r2(totalIngresos - totalGastos),
    percepciones: sum(gastos.filter((x) => x.grupo === "percepciones")),
    gastosPorCategoria: partes(gastos),
    ingresosPorCurso: partes(ingresos),
  };
}

/** Reparte el total cobrado de una compra entre sus cursos (el descuento se reparte en proporción al precio). */
export function repartirOrden(items: { title: string; price: number }[], total: number) {
  const sub = items.reduce((a, i) => a + i.price, 0);
  if (!sub) return items.map((i) => ({ title: i.title, monto: r2(total / items.length) }));
  return items.map((i) => ({ title: i.title, monto: r2((i.price * total) / sub) }));
}

// ---------- Importación (pegar desde Excel) ----------

export type FilaImportada = { date: string; detail: string; category: Categoria; amount: number; currency: Moneda; frequency: Frecuencia };

const sinAcentos = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function leerFecha(s: string): string | null {
  const t = s.trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return valida(+m[1], +m[2], +m[3]);
  m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/);
  if (m) return valida(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]);
  return null;
}
function valida(y: number, mo: number, d: number) {
  const f = new Date(Date.UTC(y, mo - 1, d));
  if (f.getUTCFullYear() !== y || f.getUTCMonth() !== mo - 1 || f.getUTCDate() !== d) return null;
  return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** Monto con formato argentino o inglés: «$7.484,58», «8500», «18,59», «1,234.50». */
export function leerMonto(s: string): number | null {
  let t = s.replace(/[^\d.,-]/g, "");
  if (!t) return null;
  const coma = t.lastIndexOf(","), punto = t.lastIndexOf(".");
  if (coma > punto) t = t.replace(/\./g, "").replace(",", ".");
  else if (punto > coma && coma >= 0) t = t.replace(/,/g, "");
  else if (punto >= 0 && coma < 0 && /\.\d{3}$/.test(t) && (t.match(/\./g) || []).length >= 1 && !/\.\d{1,2}$/.test(t)) t = t.replace(/\./g, "");
  const n = Number(t);
  return Number.isFinite(n) ? Math.abs(n) : null;
}

export function leerCategoria(s: string, detalle = ""): Categoria {
  const t = sinAcentos(`${s} ${detalle}`);
  if (/percep/.test(t)) return "percepciones";
  if (/comision|mercadopago gestion|mercado pago gestion|mercapago/.test(t)) return "comisiones";
  if (/impuesto|arca|afip|inpi|tramite|monotributo|iibb|ingresos brutos/.test(t)) return "impuestos";
  if (/publicidad|pauta|anuncio|facebook|facebk|meta|instagram|linkedin|google ads/.test(t)) return "publicidad";
  if (/software|servicio|claude|git ?hub|vercel|workspace|google|dominio|nic|supabase|resend|hosting/.test(t)) return "software";
  return "otros";
}

export function leerMoneda(s: string): Moneda | null {
  const t = sinAcentos(s);
  if (!t || /^(ars|\$|pesos?|ar\$)$/.test(t)) return "ARS";
  if (/^(usd|us\$|u\$s|u\$d|dolar(es)?|us)$/.test(t)) return "USD";
  return null;
}

export function leerFrecuencia(s: string): Frecuencia | null {
  const t = sinAcentos(s);
  if (!t || t === "-" || /^unic|^una vez|^puntual/.test(t)) return "unica";
  if (/^mensual|^mes/.test(t)) return "mensual";
  if (/^anual|^ano/.test(t)) return "anual";
  return null;
}

/**
 * Lee filas pegadas desde Excel (columnas separadas por tabulación o punto y coma):
 * fecha, detalle, tipo, monto, moneda, frecuencia. El tipo puede quedar vacío (se deduce del detalle).
 * Se saltean los encabezados y los renglones vacíos.
 */
export function leerImportacion(texto: string, hoy: string) {
  const filas: FilaImportada[] = [];
  const errores: string[] = [];
  texto.split(/\r?\n/).forEach((linea, i) => {
    if (!linea.trim()) return;
    const c = (linea.includes("\t") ? linea.split("\t") : linea.split(";")).map((x) => x.trim());
    if (i === 0 && /fecha|detalle/i.test(linea)) return;
    const [f = "", detalle = "", tipo = "", monto = "", moneda = "", frec = ""] = c;
    const n = i + 1;
    const date = f ? leerFecha(f) : hoy;
    const amount = leerMonto(monto);
    const currency = leerMoneda(moneda);
    const frequency = leerFrecuencia(frec);
    if (!detalle) return errores.push(`Renglón ${n}: falta el detalle.`);
    if (!date) return errores.push(`Renglón ${n} (${detalle}): la fecha «${f}» no se entiende (usá dd/mm/aaaa).`);
    if (amount === null || amount === 0) return errores.push(`Renglón ${n} (${detalle}): falta el monto o es cero.`);
    if (!currency) return errores.push(`Renglón ${n} (${detalle}): la moneda tiene que ser ARS o USD.`);
    if (!frequency) return errores.push(`Renglón ${n} (${detalle}): la frecuencia tiene que ser única, mensual o anual.`);
    filas.push({ date, detail: detalle, category: ES_CATEGORIA(tipo) ? tipo : leerCategoria(tipo, detalle), amount, currency, frequency });
  });
  return { filas, errores };
}
