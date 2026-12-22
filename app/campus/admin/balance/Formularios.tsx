"use client";
import { useActionState, useState, useTransition } from "react";
import { CATEGORIAS, FRECUENCIAS } from "@/lib/balance/balance";
import {
  agregarGasto,
  bajaRecurrente,
  borrarGasto,
  editarGasto,
  guardarCotizacion,
  importarGastos,
  reactivarRecurrente,
  type Resultado,
} from "./acciones";

const campo = "rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-navy";
const boton = "rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white disabled:opacity-60";

function Aviso({ r }: { r: Resultado }) {
  if (r.error) return <p className="text-sm text-rose-700">{r.error}</p>;
  if (r.ok) return <p className="text-sm text-brand">✅ {r.ok}</p>;
  return null;
}

type Valores = { fecha?: string; detalle?: string; categoria?: string; monto?: string; moneda?: string; frecuencia?: string };

function Campos({ v = {}, conFrecuencia = true }: { v?: Valores; conFrecuencia?: boolean }) {
  return (
    <>
      <label className="flex flex-col gap-1">
        Fecha
        <input type="date" name="fecha" defaultValue={v.fecha} required className={campo} />
      </label>
      <label className="flex min-w-48 flex-1 flex-col gap-1">
        Detalle
        <input name="detalle" defaultValue={v.detalle} required maxLength={200} placeholder="Ej.: Vercel" className={campo} />
      </label>
      <label className="flex flex-col gap-1">
        Tipo
        <select name="categoria" defaultValue={v.categoria ?? "software"} className={campo}>
          {Object.entries(CATEGORIAS).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Monto
        <input name="monto" defaultValue={v.monto} required inputMode="decimal" placeholder="0,00" className={`${campo} w-28`} />
      </label>
      <label className="flex flex-col gap-1">
        Moneda
        <select name="moneda" defaultValue={v.moneda ?? "ARS"} className={campo}>
          <option value="ARS">ARS</option>
          <option value="USD">USD</option>
        </select>
      </label>
      {conFrecuencia && (
        <label className="flex flex-col gap-1">
          Frecuencia
          <select name="frecuencia" defaultValue={v.frecuencia ?? "unica"} className={campo}>
            {Object.entries(FRECUENCIAS).map(([k, t]) => (
              <option key={k} value={k}>
                {t}
              </option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}

export function NuevoGasto({ hoy }: { hoy: string }) {
  const [r, accion, pend] = useActionState(agregarGasto, {});
  return (
    <form action={accion} className="space-y-2">
      <div className="flex flex-wrap items-end gap-2 text-xs text-slate-600">
        <Campos v={{ fecha: hoy }} />
        <button disabled={pend} className={boton}>
          {pend ? "Guardando…" : "Agregar"}
        </button>
      </div>
      <p className="text-xs text-slate-500">Los gastos mensuales y anuales se registran solos cada período desde la fecha que pongas.</p>
      <Aviso r={r} />
    </form>
  );
}

export function AccionesFila({ id, v, recurrente }: { id: number; v: Valores; recurrente: boolean }) {
  const [editando, setEditando] = useState(false);
  const [pend, start] = useTransition();
  const [r, accion, guardando] = useActionState(editarGasto.bind(null, id), {});
  if (editando)
    return (
      <form
        action={async (fd) => {
          await accion(fd);
        }}
        className="mt-2 space-y-2 rounded-xl bg-surf p-3"
      >
        <div className="flex flex-wrap items-end gap-2 text-xs text-slate-600">
          <Campos v={v} conFrecuencia={false} />
        </div>
        {recurrente && (
          <label className="flex items-center gap-2 text-xs text-slate-700">
            <input type="checkbox" name="proximos" defaultChecked /> Aplicar también a los próximos meses
          </label>
        )}
        <div className="flex items-center gap-3">
          <button disabled={guardando} className={boton}>
            Guardar
          </button>
          <button type="button" onClick={() => setEditando(false)} className="text-sm text-brand underline">
            Cerrar
          </button>
        </div>
        <Aviso r={r} />
      </form>
    );
  return (
    <span className="flex justify-end gap-1">
      <button type="button" onClick={() => setEditando(true)} title="Editar" aria-label={`Editar ${v.detalle}`} className="rounded-lg px-2 py-1 hover:bg-mint">
        ✏️
      </button>
      <button
        type="button"
        disabled={pend}
        title="Borrar"
        aria-label={`Borrar ${v.detalle}`}
        onClick={() => confirm(`¿Borrar «${v.detalle}» del ${v.fecha?.split("-").reverse().join("/")}?`) && start(() => borrarGasto(id))}
        className="rounded-lg px-2 py-1 hover:bg-rose-50"
      >
        🗑️
      </button>
    </span>
  );
}

export function BotonRecurrente({ id, activa, detalle }: { id: number; activa: boolean; detalle: string }) {
  const [pend, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pend}
      onClick={() =>
        activa
          ? confirm(`¿Dejar de registrar «${detalle}» desde hoy? Lo ya registrado queda.`) && start(() => bajaRecurrente(id))
          : start(() => reactivarRecurrente(id))
      }
      className="text-xs font-semibold text-brand underline disabled:opacity-60"
    >
      {activa ? "Dar de baja" : "Reactivar"}
    </button>
  );
}

export function Importar() {
  const [r, accion, pend] = useActionState(importarGastos, {});
  const [texto, setTexto] = useState("");
  return (
    <form action={accion} className="space-y-2 text-sm">
      <p className="text-xs text-slate-600">
        Copiá las filas de Excel y pegalas acá. Columnas en este orden: <strong>fecha, detalle, tipo, monto, moneda, frecuencia</strong>. El tipo
        puede quedar vacío: se deduce del detalle (pauta → publicidad, Vercel → software, ARCA → impuestos…).
      </p>
      <textarea
        name="texto"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={5}
        placeholder={"10/12/2026\tVercel\t\t20\tUSD\tMensual"}
        className={`${campo} w-full font-mono text-xs`}
      />
      {r.vista && (
        <div className="rounded-xl bg-surf p-3">
          <p className="mb-1 text-xs font-semibold text-navy">Se van a importar {r.vista.length} gastos:</p>
          <ul className="list-disc pl-5 text-xs text-slate-700">
            {r.vista.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex gap-2">
        <button disabled={pend || !texto.trim()} name="confirmar" value="no" className="rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand disabled:opacity-60">
          Revisar
        </button>
        {r.vista && (
          <button disabled={pend} name="confirmar" value="si" className={boton}>
            Importar
          </button>
        )}
      </div>
      <Aviso r={r} />
    </form>
  );
}

export function Cotizacion({ hoy }: { hoy: string }) {
  const [r, accion, pend] = useActionState(guardarCotizacion, {});
  return (
    <form action={accion} className="flex flex-wrap items-end gap-2 text-xs text-slate-600">
      <label className="flex flex-col gap-1">
        Día
        <input type="date" name="dia" defaultValue={hoy} className={campo} />
      </label>
      <label className="flex flex-col gap-1">
        Dólar oficial (venta)
        <input name="cotizacion" inputMode="decimal" placeholder="1.050,00" className={`${campo} w-28`} />
      </label>
      <button disabled={pend} className={boton}>
        Guardar
      </button>
      <Aviso r={r} />
    </form>
  );
}
