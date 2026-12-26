"use client";
import { useActionState, useState } from "react";
import { enviarResena } from "@/app/campus/acciones";
import { MAX_RESENA, ROLES_RESENA } from "@/lib/campus/resenas";

type Previa = { rating: number; comment: string; role: string; place: string; anonima: boolean; status: "pendiente" | "aprobada" | "rechazada" } | null;

const ESTADO = {
  pendiente: "Recibimos tu reseña. La revisamos antes de publicarla en la página del curso.",
  aprobada: "Tu reseña ya se ve en la página del curso. ¡Gracias!",
  rechazada: "Gracias por tu opinión. La tuvimos en cuenta para mejorar el curso.",
};

/** Reseña pública: estrellas, comentario optativo y cómo firmar. Se publica recién cuando DIARIA la aprueba. */
export default function Resena({ slug, firma, previa }: { slug: string; firma: string; previa: Previa }) {
  const [error, action, pending] = useActionState(async (prev: string | null, form: FormData) => {
    const r = await enviarResena(slug, prev, form);
    if (!r) setEditando(false);
    return r;
  }, null);
  const [editando, setEditando] = useState(!previa);
  const [estrellas, setEstrellas] = useState(previa?.rating ?? 0);
  const [hover, setHover] = useState(0);

  if (!editando && previa)
    return (
      <div className="space-y-2">
        <p className="text-2xl tracking-wide text-amber-500" aria-label={`${previa.rating} de 5 estrellas`}>
          {"★".repeat(previa.rating)}
          <span className="text-slate-300">{"★".repeat(5 - previa.rating)}</span>
        </p>
        <p className="text-sm text-slate-700">{ESTADO[previa.status]}</p>
        <button type="button" onClick={() => setEditando(true)} className="text-sm font-semibold text-brand hover:underline">
          Editar mi reseña
        </button>
      </div>
    );

  const activa = hover || estrellas;
  return (
    <form action={action} className="space-y-4">
      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-navy">¿Cuántas estrellas le das al curso?</legend>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((v) => (
            <label key={v} className="cursor-pointer" onMouseEnter={() => setHover(v)}>
              <input
                type="radio"
                name="estrellas"
                value={v}
                required
                checked={estrellas === v}
                onChange={() => setEstrellas(v)}
                className="peer sr-only"
              />
              <span
                className={`block text-4xl leading-none transition peer-focus-visible:rounded peer-focus-visible:ring-2 peer-focus-visible:ring-brand ${v <= activa ? "text-amber-500" : "text-slate-300"}`}
                aria-hidden="true"
              >
                ★
              </span>
              <span className="sr-only">{v === 1 ? "1 estrella" : `${v} estrellas`}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block space-y-1">
        <span className="text-sm font-semibold text-navy">
          Contales a otros docentes qué te llevaste del curso <span className="font-normal text-slate-500">(optativo)</span>
        </span>
        <textarea
          name="comentario"
          rows={4}
          maxLength={MAX_RESENA}
          defaultValue={previa?.comment ?? ""}
          className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-sm font-semibold text-navy">
            Tu rol <span className="font-normal text-slate-500">(optativo)</span>
          </span>
          <select
            name="rol"
            defaultValue={previa?.role ?? ""}
            className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand"
          >
            <option value="">Prefiero no decirlo</option>
            {ROLES_RESENA.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-semibold text-navy">
            Provincia o país <span className="font-normal text-slate-500">(optativo)</span>
          </span>
          <input
            name="lugar"
            maxLength={40}
            defaultValue={previa?.place ?? ""}
            placeholder="Por ejemplo: Córdoba"
            className="w-full rounded-lg border border-line bg-surf px-3 py-2 text-sm text-navy outline-none focus:border-brand"
          />
        </label>
      </div>
      <label className="flex items-start gap-2 text-sm text-slate-700">
        <input type="checkbox" name="anonima" value="si" defaultChecked={previa?.anonima ?? false} className="mt-0.5 accent-[#3B5948]" />
        <span>
          Publicarla sin mi nombre. Si no la marcás, se firma como <strong>{firma}</strong>.
        </span>
      </label>
      <p className="text-xs text-slate-500">Revisamos cada reseña antes de publicarla en la página del curso. Tu correo nunca se muestra.</p>
      {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-navy disabled:opacity-60">
          {pending ? "Enviando…" : previa ? "Guardar cambios" : "Enviar reseña"}
        </button>
        {previa && (
          <button type="button" onClick={() => setEditando(false)} className="text-sm font-semibold text-slate-600 hover:underline">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
