"use client";
import { useActionState, useTransition } from "react";
import { guardarCurso, restaurarCurso } from "./acciones";

type Curso = { id: number; title: string; slug: string; priceArs: number; priceUsd: number; hidden: boolean; cambiado: boolean };

const campo = "w-28 rounded-lg border border-line bg-white px-2 py-1.5 text-sm text-navy";

export default function CursoForm({ c }: { c: Curso }) {
  const [msg, accion, guardando] = useActionState(guardarCurso, null);
  const [restaurando, start] = useTransition();
  return (
    <form action={accion} className="space-y-3 rounded-2xl border border-line bg-white p-4 text-sm">
      <input type="hidden" name="id" value={c.id} />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <a href={`/cursos/${c.slug}`} target="_blank" className="font-bold text-navy hover:underline">
          {c.title}
        </a>
        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${c.hidden ? "bg-slate-200 text-slate-700" : "bg-mint text-brand"}`}>
          {c.hidden ? "Oculto" : "Visible en el sitio"}
        </span>
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex items-center gap-2 py-1.5 font-semibold text-navy">
          <input type="checkbox" name="visible" defaultChecked={!c.hidden} className="h-4 w-4 accent-[#3B5948]" />
          Mostrar en el sitio
        </label>
        <label className="flex flex-col gap-1 text-xs text-slate-600">
          Precio en pesos
          <input name="priceArs" inputMode="numeric" defaultValue={c.priceArs} className={campo} />
        </label>
        <label className="flex flex-col gap-1 text-xs text-slate-600">
          Precio en dólares
          <input name="priceUsd" inputMode="decimal" defaultValue={c.priceUsd} className={campo} />
        </label>
        <button disabled={guardando} className="rounded-full bg-brand px-4 py-1.5 font-semibold text-white disabled:opacity-50">
          {guardando ? "Guardando…" : "Guardar"}
        </button>
        {c.cambiado && (
          <button
            type="button"
            disabled={restaurando}
            onClick={() => confirm("¿Volver a los valores originales del sitio para este curso?") && start(() => restaurarCurso(c.id))}
            className="py-1.5 text-xs font-semibold text-brand underline disabled:opacity-50"
          >
            Volver a los valores originales
          </button>
        )}
      </div>
      {msg === "ok" && <p className="text-xs font-semibold text-brand">Guardado. Ya se ve así en el sitio.</p>}
      {msg && msg !== "ok" && <p className="text-xs font-semibold text-rose-700">{msg}</p>}
      {c.cambiado && <p className="text-xs text-slate-500">Cambiado desde este panel.</p>}
    </form>
  );
}
