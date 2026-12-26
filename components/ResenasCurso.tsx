import { firmaPublica, promedioTexto } from "@/lib/campus/resenas";
import type { ResenaPublica } from "@/lib/campus/resenas-datos";

/** Estrellas en una línea: «★★★★★ 4,8 (23 reseñas)». */
export function Estrellas({ promedio, n, chico = false }: { promedio: number; n: number; chico?: boolean }) {
  const llenas = Math.round(promedio);
  return (
    <span className={`inline-flex items-center gap-1.5 ${chico ? "text-xs" : "text-sm"}`} aria-label={`${promedioTexto(promedio)} de 5 estrellas, ${n} reseñas`}>
      <span className="tracking-wide text-amber-500" aria-hidden="true">
        {"★".repeat(llenas)}
        <span className="text-slate-300">{"★".repeat(5 - llenas)}</span>
      </span>
      <span className="font-bold text-navy" aria-hidden="true">
        {promedioTexto(promedio)}
      </span>
      <span className="text-slate-500" aria-hidden="true">
        ({n} {n === 1 ? "reseña" : "reseñas"})
      </span>
    </span>
  );
}

/** Sección pública de reseñas en la página del curso. Solo reseñas aprobadas por DIARIA. */
export default function ResenasCurso({ promedio, n, resenas }: { promedio: number; n: number; resenas: ResenaPublica[] }) {
  return (
    <section id="resenas" className="scroll-mt-24 rounded-xl border border-line p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold text-navy">Lo que dicen quienes hicieron el curso</h2>
        <Estrellas promedio={promedio} n={n} />
      </div>
      {resenas.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {resenas.slice(0, 6).map((r) => (
            <li key={r.id} className="space-y-2 rounded-lg bg-surf p-3 text-sm">
              <p className="tracking-wide text-amber-500" aria-label={`${r.rating} de 5 estrellas`}>
                {"★".repeat(r.rating)}
                <span className="text-slate-300">{"★".repeat(5 - r.rating)}</span>
              </p>
              <p className="whitespace-pre-line text-slate-700">«{r.comment}»</p>
              <p className="text-xs font-semibold text-slate-500">{firmaPublica(r)}</p>
              {r.reply && (
                <p className="border-l-2 border-sage pl-2 text-xs text-slate-600">
                  <strong className="text-navy">Respuesta de DIARIA:</strong> {r.reply}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-[11px] text-slate-500">Reseñas de estudiantes que terminaron el curso y obtuvieron su certificado.</p>
    </section>
  );
}
