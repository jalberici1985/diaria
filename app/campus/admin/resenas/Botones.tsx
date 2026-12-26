"use client";
import { useTransition } from "react";
import { borrarResena, moderarResena, responderResena } from "./acciones";

type Estado = "pendiente" | "aprobada" | "rechazada";

/** Botones de moderación de una reseña. */
export function Moderar({ id, status }: { id: number; status: Estado }) {
  const [pending, start] = useTransition();
  const btn = "rounded-full px-3 py-1.5 text-xs font-semibold disabled:opacity-50";
  return (
    <div className="flex flex-wrap gap-2">
      {status !== "aprobada" && (
        <button type="button" disabled={pending} onClick={() => start(() => moderarResena(id, "aprobada"))} className={`${btn} bg-brand text-white hover:bg-navy`}>
          ✓ Aprobar y publicar
        </button>
      )}
      {status !== "rechazada" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => start(() => moderarResena(id, "rechazada"))}
          className={`${btn} border border-line bg-white text-navy hover:bg-surf`}
        >
          {status === "aprobada" ? "Quitar del sitio" : "No publicar"}
        </button>
      )}
      {status !== "pendiente" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => start(() => moderarResena(id, "pendiente"))}
          className={`${btn} border border-line bg-white text-slate-600 hover:bg-surf`}
        >
          Volver a pendiente
        </button>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={() => confirm("¿Borrar esta reseña del todo? No se puede deshacer.") && start(() => borrarResena(id))}
        className={`${btn} text-rose-700 underline`}
      >
        Borrar
      </button>
    </div>
  );
}

/** Respuesta pública de DIARIA (se ve debajo de la reseña cuando está aprobada). */
export function Responder({ id, reply }: { id: number; reply: string }) {
  const [pending, start] = useTransition();
  return (
    <details className="text-sm" open={!!reply}>
      <summary className="cursor-pointer font-semibold text-brand">{reply ? "Respuesta de DIARIA" : "Responder públicamente"}</summary>
      <form action={(f) => start(() => responderResena(id, f))} className="mt-2 space-y-2">
        <textarea
          name="respuesta"
          rows={2}
          maxLength={600}
          defaultValue={reply}
          placeholder="Por ejemplo: ¡Gracias por tu comentario! Ya sumamos más ejemplos en el módulo 3."
          className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand"
        />
        <button disabled={pending} className="rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand hover:bg-mint disabled:opacity-50">
          {pending ? "Guardando…" : "Guardar respuesta"}
        </button>
      </form>
    </details>
  );
}
