"use client";
import { useActionState } from "react";
import { enviarEncuesta } from "@/app/campus/acciones";
import { ESCALA, MAX_COMENTARIO, PREGUNTA_ABIERTA, PREGUNTAS_ENCUESTA } from "@/lib/campus/encuesta";

export default function Encuesta({ slug }: { slug: string }) {
  const [error, action, pending] = useActionState(enviarEncuesta.bind(null, slug), null);
  return (
    <form action={action} className="space-y-4">
      {PREGUNTAS_ENCUESTA.map((p, i) => (
        <fieldset key={i} className="space-y-2">
          <legend className="text-sm font-semibold text-navy">
            {i + 1}. {p}
          </legend>
          <div className="grid grid-cols-5 gap-1.5">
            {ESCALA.map((e, v) => (
              <label key={v} className="cursor-pointer" title={e}>
                <input type="radio" name={`q${i + 1}`} value={v + 1} required className="peer sr-only" />
                <span className="flex h-10 items-center justify-center rounded-lg border border-line bg-white text-sm font-bold text-navy transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
                  {v + 1}
                </span>
              </label>
            ))}
          </div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>{ESCALA[0]}</span>
            <span>{ESCALA[4]}</span>
          </div>
        </fieldset>
      ))}
      <label className="block space-y-1">
        <span className="text-sm font-semibold text-navy">
          5. {PREGUNTA_ABIERTA} <span className="font-normal text-slate-500">(optativa)</span>
        </span>
        <textarea
          name="comentario"
          rows={4}
          maxLength={MAX_COMENTARIO}
          className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand"
        />
      </label>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      <button
        disabled={pending}
        className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60"
      >
        {pending ? "Enviando…" : "Enviar encuesta"}
      </button>
    </form>
  );
}
