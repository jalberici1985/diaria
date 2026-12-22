import Link from "next/link";
import CampusBar from "@/components/campus/CampusBar";
import Torta, { Barras } from "@/components/campus/Torta";
import { requireAdmin } from "@/lib/auth/session";
import { CATEGORIAS, FRECUENCIAS, ES_CATEGORIA, filtrarMovimientos, hoyAr, resumenBalance, type FiltroBalance } from "@/lib/balance/balance";
import { asegurarCotizacionDeHoy, cotizaciones, generarRecurrentes, movimientos, reglasActivas } from "@/lib/balance/datos";
import { nombreMes } from "@/lib/pagos/ventas";
import { AccionesFila, BotonRecurrente, Cotizacion, Importar, NuevoGasto } from "./Formularios";

export const dynamic = "force-dynamic";
export const metadata = { title: "Balance", robots: { index: false } };

const campo = "rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-navy";

/** Color fijo por tipo de gasto (no cambia con los filtros). */
const COLOR: Record<string, string> = {
  software: "#257de0",
  publicidad: "#f47230",
  impuestos: "#00b894",
  percepciones: "#f2a600",
  comisiones: "#ee7fac",
  otros: "#8a948f",
};

const ars = (n: number) => `$${n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const monto = (n: number, m: string) => (m === "USD" ? `US$ ${n.toLocaleString("es-AR", { minimumFractionDigits: 2 })}` : ars(n));
const dma = (d: string) => d.split("-").reverse().join("/");

export default async function Balance({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireAdmin();
  const sp = await searchParams;
  const hoy = hoyAr();
  const elegido = (["mes", "desde", "hasta", "tipo", "categoria", "moneda", "frecuencia"] as const).map((k) => [k, typeof sp[k] === "string" ? sp[k] : ""] as const);
  const f: FiltroBalance = Object.fromEntries(elegido);
  // Sin filtros: el mes en curso. «todo» muestra todos los meses.
  if (!("mes" in sp) && !f.desde && !f.hasta) f.mes = hoy.slice(0, 7);
  if (f.mes === "todo") f.mes = "";

  await Promise.all([asegurarCotizacionDeHoy(), generarRecurrentes()]);
  const [{ lista: todos, sinCotizacion }, reglas, cot] = await Promise.all([movimientos(), reglasActivas(), cotizaciones()]);
  const lista = filtrarMovimientos(todos, f);
  const r = resumenBalance(lista);
  const ultima = cot.at(-1);
  const meses = [...new Set([hoy.slice(0, 7), ...todos.map((m) => m.fecha.slice(0, 7))])].sort().reverse();
  const filtrado = elegido.some(([, v]) => v);
  const periodo = f.mes ? nombreMes(f.mes) : f.desde || f.hasta ? `${f.desde ? dma(f.desde) : "el inicio"} a ${f.hasta ? dma(f.hasta) : "hoy"}` : "todos los meses";
  const recurrentesActivas = reglas.filter((x) => !x.endDate || x.endDate >= hoy);
  const mensualPesos = recurrentesActivas.reduce((a, x) => {
    const m = Number(x.amount) * (x.currency === "USD" ? (ultima?.rate ?? 0) : 1);
    return a + (x.frequency === "mensual" ? m : m / 12);
  }, 0);

  return (
    <>
      <CampusBar user={user} />
      <section className="px-4 py-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-navy">Balance</h1>
            <p className="text-sm text-slate-600">
              Ingresos (las ventas confirmadas, monto bruto antes de comisiones) y gastos. Todo se suma en pesos: lo que está en dólares se
              pasa con el dólar oficial del día de cada movimiento.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-surf p-3 text-sm text-navy">
            {ultima ? (
              <span>
                💵 Dólar oficial: <strong>{ars(ultima.rate)}</strong> ({ultima.day === hoy ? "hoy" : `del ${dma(ultima.day)}`}
                {ultima.source === "manual" ? ", cargado a mano" : ", Banco Nación vía dolarapi.com"})
              </span>
            ) : (
              <span className="text-amber-800">💵 Todavía no hay cotización del dólar: cargala abajo para pasar a pesos lo que está en dólares.</span>
            )}
            {sinCotizacion > 0 && <span className="text-amber-800">⚠️ {sinCotizacion} movimientos en dólares quedaron en $0 por falta de cotización.</span>}
          </div>

          <form className="flex flex-wrap items-end gap-2 rounded-xl border border-line bg-white p-3 text-xs text-slate-600">
            <label className="flex flex-col gap-1">
              Mes
              <select name="mes" defaultValue={f.mes || (filtrado && !f.mes ? "todo" : "")} className={campo}>
                <option value="todo">Todos</option>
                {meses.map((m) => (
                  <option key={m} value={m}>
                    {nombreMes(m)}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Desde
              <input type="date" name="desde" defaultValue={f.desde} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              Hasta
              <input type="date" name="hasta" defaultValue={f.hasta} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              Movimiento
              <select name="tipo" defaultValue={f.tipo} className={campo}>
                <option value="">Todos</option>
                <option value="ingreso">Ingresos</option>
                <option value="gasto">Gastos</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Tipo de gasto
              <select name="categoria" defaultValue={f.categoria} className={campo}>
                <option value="">Todos</option>
                {Object.entries(CATEGORIAS).map(([k, t]) => (
                  <option key={k} value={k}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Moneda
              <select name="moneda" defaultValue={f.moneda} className={campo}>
                <option value="">Todas</option>
                <option value="ARS">Pesos</option>
                <option value="USD">Dólares</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              Frecuencia
              <select name="frecuencia" defaultValue={f.frecuencia} className={campo}>
                <option value="">Todas</option>
                {Object.entries(FRECUENCIAS).map(([k, t]) => (
                  <option key={k} value={k}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <button className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">Filtrar</button>
            {filtrado && (
              <Link href="/campus/admin/balance" className="py-1.5 text-sm text-brand underline">
                Mes actual
              </Link>
            )}
          </form>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="block text-xs font-semibold text-slate-500">Ingresos · {periodo}</span>
              <span className="block text-2xl font-bold text-navy tabular-nums">{ars(r.ingresos)}</span>
            </div>
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="block text-xs font-semibold text-slate-500">Gastos · {periodo}</span>
              <span className="block text-2xl font-bold text-navy tabular-nums">{ars(r.gastos)}</span>
              {r.percepciones > 0 && <span className="block text-xs text-slate-500">Incluye {ars(r.percepciones)} de percepciones (a favor en ARCA)</span>}
            </div>
            <div className={`rounded-2xl border p-4 ${r.saldo < 0 ? "border-rose-200 bg-rose-50" : "border-line bg-mint"}`}>
              <span className="block text-xs font-semibold text-slate-500">Saldo · {periodo}</span>
              <span className={`block text-2xl font-bold tabular-nums ${r.saldo < 0 ? "text-rose-700" : "text-navy"}`}>
                {r.saldo < 0 ? "−" : ""}
                {ars(Math.abs(r.saldo))}
              </span>
              <span className="block text-xs text-slate-500">{r.saldo < 0 ? "Se gastó más de lo que entró" : "Ingresos menos gastos"}</span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mint text-navy">
                <tr>
                  <th className="px-4 py-2">Fecha</th>
                  <th className="px-4 py-2">Detalle</th>
                  <th className="px-4 py-2">Tipo</th>
                  <th className="px-4 py-2">Frecuencia</th>
                  <th className="px-4 py-2 text-right">Monto</th>
                  <th className="px-4 py-2 text-right">En pesos</th>
                  <th className="w-24 px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {!lista.length && (
                  <tr>
                    <td colSpan={7} className="px-4 py-4 text-slate-500">
                      No hay movimientos en {periodo}.
                    </td>
                  </tr>
                )}
                {lista.map((m, i) => (
                  <tr key={m.id ? `g${m.id}` : `i${i}`} className="border-t border-line align-top">
                    <td className="whitespace-nowrap px-4 py-2 text-slate-700">{dma(m.fecha)}</td>
                    <td className="px-4 py-2">
                      <span className="text-navy">{m.tipo === "ingreso" ? m.grupo : m.detalle}</span>
                      {m.tipo === "ingreso" && <span className="block text-xs text-slate-500">{m.detalle}</span>}
                      {m.recurrente && <span className="ml-2 rounded-full bg-surf px-2 py-0.5 text-[11px] text-slate-500">automático</span>}
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {m.tipo === "ingreso" ? (
                        <span className="rounded-full bg-mint px-2 py-0.5 font-semibold text-brand">Venta</span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-700">
                          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLOR[m.grupo] }} aria-hidden="true" />
                          {ES_CATEGORIA(m.grupo) ? CATEGORIAS[m.grupo] : m.grupo}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-xs text-slate-700">{FRECUENCIAS[m.frecuencia]}</td>
                    <td className="whitespace-nowrap px-4 py-2 text-right tabular-nums text-slate-700">{monto(m.monto, m.moneda)}</td>
                    <td className={`whitespace-nowrap px-4 py-2 text-right font-semibold tabular-nums ${m.tipo === "ingreso" ? "text-brand" : "text-navy"}`}>
                      {m.tipo === "ingreso" ? "+" : "−"}
                      {ars(m.pesos)}
                    </td>
                    <td className="px-2 py-1">
                      {m.tipo === "gasto" && m.id && (
                        <AccionesFila
                          id={m.id}
                          recurrente={!!m.recurrente}
                          v={{ fecha: m.fecha, detalle: m.detalle, categoria: m.grupo, monto: String(m.monto).replace(".", ","), moneda: m.moneda }}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Torta
              titulo={`Gastos por tipo · ${periodo}`}
              vacio="No hay gastos en este período."
              partes={r.gastosPorCategoria.map((p) => ({
                clave: p.clave,
                nombre: ES_CATEGORIA(p.clave) ? CATEGORIAS[p.clave] : p.clave,
                valor: p.valor,
                color: COLOR[p.clave] ?? COLOR.otros,
              }))}
            />
            <Barras
              titulo={`Ingresos por curso · ${periodo}`}
              vacio="No hay ventas confirmadas en este período."
              partes={r.ingresosPorCurso.map((p) => ({ clave: p.clave, nombre: p.clave, valor: p.valor }))}
            />
          </div>

          <details className="rounded-2xl border border-line bg-white p-4" open={!todos.some((m) => m.tipo === "gasto")}>
            <summary className="cursor-pointer text-sm font-bold text-navy">➕ Agregar un gasto</summary>
            <div className="mt-3">
              <NuevoGasto hoy={hoy} />
            </div>
          </details>

          <details className="rounded-2xl border border-line bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold text-navy">
              🔁 Gastos que se registran solos ({recurrentesActivas.length} activos
              {recurrentesActivas.length > 0 && ultima ? `, unos ${ars(Math.round(mensualPesos))} por mes` : ""})
            </summary>
            {!reglas.length ? (
              <p className="mt-3 text-sm text-slate-500">Todavía no hay. Al agregar un gasto mensual o anual aparece acá.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line text-sm">
                {reglas.map((x) => {
                  const activa = !x.endDate || x.endDate >= hoy;
                  return (
                    <li key={x.id} className={`flex flex-wrap items-center justify-between gap-2 py-2 ${activa ? "" : "opacity-60"}`}>
                      <span>
                        <span className="font-semibold text-navy">{x.detail}</span>{" "}
                        <span className="text-xs text-slate-500">
                          · {monto(Number(x.amount), x.currency)} {x.frequency === "mensual" ? "por mes" : "por año"} · desde el {dma(x.startDate)}
                          {x.endDate ? ` · de baja desde el ${dma(x.endDate)}` : ""}
                        </span>
                      </span>
                      <BotonRecurrente id={x.id} activa={activa} detalle={x.detail} />
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Para cambiar el precio de un gasto que se registra solo, editá su última fila con el lápiz y dejá marcado «Aplicar también a los
              próximos meses».
            </p>
          </details>

          <details className="rounded-2xl border border-line bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold text-navy">📋 Pegar varios gastos desde Excel</summary>
            <div className="mt-3">
              <Importar />
            </div>
          </details>

          <details className="rounded-2xl border border-line bg-white p-4">
            <summary className="cursor-pointer text-sm font-bold text-navy">💵 Cargar la cotización del dólar a mano</summary>
            <div className="mt-3 space-y-2">
              <p className="text-xs text-slate-600">
                La cotización se toma sola una vez por día. Si no estuvo disponible o querés corregir un día, cargala acá (precio de venta
                del dólar oficial del Banco Nación).
              </p>
              <Cotizacion hoy={hoy} />
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
