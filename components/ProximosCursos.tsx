import { PROXIMOS } from "@/content/proximos";
import CourseTitle from "./CourseTitle";
import { EMAIL } from "@/lib/site";

/** Cursos en preparación, con el cartel "Próximamente". `compacto` (portada): fila que se desliza en el celular y fichas sin «Lo que vas a construir». */
export default function ProximosCursos({ compacto = false }: { compacto?: boolean }) {
  return (
    // Franja de color a todo el ancho, con línea arriba, para separarla de los cursos disponibles.
    <section aria-labelledby="proximos" className={`border-t-4 border-sage bg-mint px-4 ${compacto ? "py-7" : "py-10"}`}>
      <div className="mx-auto max-w-6xl space-y-4">
        <div>
          <span className="block text-xs font-semibold text-brand">Nuevos cursos</span>
          <h2 id="proximos" className="text-xl font-bold text-navy sm:text-2xl">
            Próximamente
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">Nuevas propuestas para seguir ampliando tu formación.</p>
        </div>
        <p className="rounded-2xl border border-line bg-white px-4 py-3 text-sm text-slate-700">
          ¿Sos docente y querés proponer un curso? Escribinos a{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-brand underline hover:text-navy">
            {EMAIL}
          </a>
          .
        </p>
        <div
          className={
            compacto
              ? "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3"
              : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {PROXIMOS.map((c) => (
            <article
              key={c.title}
              className={`flex flex-col gap-3 rounded-2xl border border-dashed border-brand/40 bg-white ${compacto ? "w-[80%] shrink-0 snap-start p-4 sm:w-auto" : "p-5"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[0.7rem] font-semibold text-brand">{c.category}</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-amber-900">
                  Próximamente
                </span>
              </div>
              <CourseTitle>{c.title}</CourseTitle>
              <p className={`text-sm leading-relaxed text-slate-600 ${compacto ? "line-clamp-4" : ""}`}>{c.summary}</p>
              {!compacto && (
                <div className="mt-auto rounded-xl bg-surf px-3 py-2.5">
                  <span className="text-xs font-bold text-navy">Lo que vas a construir</span>
                  <p className="text-sm leading-snug text-slate-700">{c.deliverable}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
