"use client";
import { useState, useTransition } from "react";
import { eliminarOrden, enviarRepesca } from "./acciones";

/** Tacho para borrar una compra del registro (pide confirmación). */
export function BorrarOrden({ id, code, pagada }: { id: number; code: string; pagada: boolean }) {
  const [pending, start] = useTransition();
  const aviso = pagada
    ? `¿Borrar la compra ${code} del registro? Está pagada: la inscripción del estudiante y su acceso al curso se mantienen.`
    : `¿Borrar la compra ${code}?`;
  return (
    <button
      type="button"
      disabled={pending}
      title="Borrar"
      aria-label={`Borrar la compra ${code}`}
      onClick={() => confirm(aviso) && start(() => eliminarOrden(id))}
      className="rounded-full p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-40"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
      </svg>
    </button>
  );
}

/** Correo de repesca: a una compra o a todas las pendientes reales de la lista. */
export function Repesca({ ids, texto, confirmar }: { ids: number[]; texto: string; confirmar: string }) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={pending || !ids.length}
        onClick={() =>
          confirm(confirmar) &&
          start(async () => {
            const r = await enviarRepesca(ids);
            setMsg(
              r.error ??
                ([r.enviados && `${r.enviados} ${r.enviados === 1 ? "correo enviado" : "correos enviados"}`, r.fallidos && `${r.fallidos} no se pudieron enviar`, r.omitidos && `${r.omitidos} ya tenían el curso`]
                  .filter(Boolean)
                  .join(" · ") || "Nada para enviar"),
            );
          })
        }
        className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand hover:bg-mint disabled:opacity-40"
      >
        {pending ? "Enviando…" : texto}
      </button>
      {msg && <span className="text-xs text-slate-600">{msg}</span>}
    </span>
  );
}
